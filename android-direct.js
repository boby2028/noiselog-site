(() => {
  'use strict';
  const byId = id => document.getElementById(id);
  const demo = byId('demo');
  const buttons = [...demo.querySelectorAll('[data-scene]')];
  const scenes = buttons.map(button => button.dataset.scene);
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  let pending = 0;

  function wave(event) {
    const chart = byId('wave');
    const bars = document.createDocumentFragment();
    for (let i = 0; i < 90; i++) {
      const impulse = at => Math.exp(-Math.abs(i - at) / 5);
      const peak = event ? 64 * impulse(33) + 29 * impulse(43) + 18 * impulse(64) : 9 * impulse(21) + 12 * impulse(58);
      const h = 4 + (peak + 4) * (0.35 + 0.65 * Math.cos(i * 2.1) ** 2);
      const bar = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
      for (const [key, value] of Object.entries({x:4*i, y:37.5-h/2, width:2.5, height:h, rx:1.25})) bar.setAttribute(key, value);
      bars.appendChild(bar);
    }
    chart.replaceChildren(bars);
  }
  function capture(fired) {
    byId('capture').classList.toggle('hit', fired);
    byId('db').textContent = fired ? '62.4' : '34.2';
    byId('stamp').textContent = fired ? '02:17:36' : '02:17:33';
    byId('event-state').textContent = fired ? '已触发' : '等待触发';
    byId('capture-hint').textContent = fired ? '02:17:36 触发，峰值 62.4 dB，事件持续 23 秒。' : '模拟一次关门声，看看日志会记下什么。';
    byId('simulate').textContent = fired ? '再试一次 ↻' : '模拟关门声 ↗';
    wave(fired);
  }
  function cancelSequence() {
    clearTimeout(pending);
    byId('simulate').disabled = false;
  }
  byId('simulate').onclick = () => {
    cancelSequence();
    capture(false);
    if (reduced.matches) return capture(true);
    byId('simulate').disabled = true;
    byId('simulate').textContent = '模拟中…';
    pending = setTimeout(() => { capture(true); cancelSequence(); }, 450);
  };

  let video = false;
  const start = byId('from'), end = byId('until'), hint = byId('time-hint');
  function times(showResult) {
    const valid = start.value && end.value && start.value !== end.value;
    byId('preview-time').disabled = !valid;
    const info = video ? '视频需亮屏，离开监听页即结束。' : '音频可锁屏，请允许后台运行。';
    const day = end.value < start.value ? '次日 ' : '';
    const shift = value => value >= '22:00' || value < '07:00' ? '夜间 45 dB' : '昼间 55 dB';
    if (!valid) hint.textContent = '请设置两个不同的起止时间。';
    else if (showResult) hint.textContent = start.value + ' 启动（' + shift(start.value) + '），' + day + end.value + ' 停止。' + info;
    else hint.textContent = info + '示例触发值随时段切换，昼间 55 dB，夜间 45 dB。';
  }
  for (const id of ['sound','video']) byId(id).onclick = () => {
    video = id === 'video';
    byId('sound').setAttribute('aria-pressed', String(!video));
    byId('video').setAttribute('aria-pressed', String(video));
    times(false);
  };
  start.oninput = end.oninput = () => times(false);
  byId('preview-time').onclick = () => times(true);

  function select(scene) {
    cancelSequence();
    buttons.forEach(button => {
      const active = button.dataset.scene === scene;
      byId(button.dataset.scene).hidden = !active;
      button.setAttribute('aria-pressed', String(active));
    });
    if (scene === 'capture') capture(false);
  }
  buttons.forEach(button => button.onclick = () => select(button.dataset.scene));
  function deepLink() {
    const scene = location.hash.slice(1);
    if (scenes.includes(scene) || scene === 'demo') {
      select(scene === 'demo' ? 'capture' : scene);
      demo.scrollIntoView({block:'start', behavior:'instant'});
    }
  }
  times(false);
  wave(false);
  demo.hidden = false;
  deepLink();
  window.addEventListener('hashchange', deepLink);

  const modal = byId('pdf-preview'), sheets = modal.querySelector('.sheets'), zoom = byId('zoom');
  function scale(big) {
    const fraction = sheets.scrollTop / Math.max(1, sheets.scrollHeight);
    sheets.classList.toggle('big', big);
    sheets.scrollTop = fraction * sheets.scrollHeight;
    zoom.textContent = big ? '适宽' : '放大';
    zoom.setAttribute('aria-pressed', String(big));
  }
  if (typeof modal.showModal === 'function') {
    document.querySelectorAll('[data-sample]').forEach(link => link.onclick = event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      modal.querySelectorAll('img[data-src]').forEach(img => {
        img.onerror = () => { img.removeAttribute('height'); img.alt = '预览加载失败，请点击下方「下载 PDF」查看。'; };
        img.src = img.dataset.src;
      });
      modal.showModal();
      scale(false);
      sheets.scrollTop = sheets.scrollLeft = 0;
      document.documentElement.classList.add('viewing');
    });
    modal.onclose = () => document.documentElement.classList.remove('viewing');
    zoom.onclick = () => scale(!sheets.classList.contains('big'));
    byId('dismiss').onclick = () => modal.close();
  }
})();
