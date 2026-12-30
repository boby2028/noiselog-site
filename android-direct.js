(() => {
  'use strict';
  const byId = id => document.getElementById(id);
  const demo = byId('demo');
  if (!demo) return;
  // Same static demo and viewer on the home and Android pages. Never interpolate visitor data.
  demo.innerHTML = `
        <div class="demo-head">
          <h2 id="demo-heading">点一点，试试邻证</h2><span>模拟演示 · 不录音录像</span>
        </div>
        <div class="demo-tabs" role="group" aria-label="选择模拟功能">
          <button type="button" data-scene="clip" aria-controls="clip" aria-pressed="true">视频</button>
          <button type="button" data-scene="capture" aria-controls="capture" aria-pressed="false">音频</button>
          <button type="button" data-scene="schedule" aria-controls="schedule" aria-pressed="false">定时</button>
          <button type="button" data-scene="log" aria-controls="log" aria-pressed="false">日志</button>
          <button type="button" data-scene="report" aria-controls="report" aria-pressed="false">报告</button>
        </div>
        <div class="demo-scene" id="clip">
          <div class="clip-screen">
            <video id="door-film" src="assets/video/door.mp4" poster="assets/video/door-000.jpg" preload="none" playsinline muted aria-label="模拟关门，画面记录触发时间和分贝变化，演示默认静音"></video>
            <img id="still" src="assets/video/door-072.jpg" alt="模拟关门时视频水印显示 22:30:08，68.4 dB(A)，超参考值 23 dB" hidden>
            <span id="scene-badge">等待触发 · 45 dB</span>
          </div>
          <p class="hint" id="clip-hint" role="status">试试关门声，看看水印和日志如何变化。</p>
          <div class="clip-actions">
            <button type="button" class="try" id="record-demo">模拟关门，触发录像 ↗</button>
            <button type="button" id="see-log" class="try" hidden>查看视频日志 →</button>
          </div>
        </div>
        <div class="demo-scene" id="log" hidden>
          <div class="demo-line"><strong>12 月 14 日</strong><span id="log-status" class="state">示例日志</span></div>
          <div class="log-card">
            <div class="demo-line"><strong>22:30:08 · 视频</strong><b>峰值 68.4 dB</b></div>
            <div class="log-summary">片段 11 秒 · 触发前 3 秒 + 触发后 8 秒</div>
            <div class="clip-screen">
              <video id="playback" src="assets/video/door.mp4" poster="assets/video/door-072.jpg" preload="none" playsinline muted aria-label="11 秒模拟日志，第三秒关门触发，峰值 68.4 分贝" hidden></video>
              <button type="button" id="play-clip">
                <img src="assets/video/door-072.jpg" alt="">
                <span>▶　播放视频</span>
              </button>
            </div>
            <div class="play-actions">
              <button type="button" id="sound-toggle" hidden>打开声音</button>
              <button type="button" id="retry-clip">再模拟一次</button>
            </div>
            <a id="play-fallback" href="assets/video/door.mp4" hidden>播放器未能启动，点此查看原始样片 ↗</a>
          </div>
          <div id="voice-log" hidden><div class="demo-line"><strong>02:17:36 · 音频</strong><b>峰值 62.4 dB</b></div><div class="log-summary">事件持续 23 秒 · 模拟记录</div></div>
          <p class="hint">实际录制请保持亮屏，停留在监听页。停止监听后可在日志里回放。</p>
        </div>
        <div class="demo-scene" id="capture" hidden>
          <div class="demo-line"><div class="reading"><strong id="db">34.2</strong> dB</div><span class="state" id="event-state">等待触发</span></div>
          <div class="wave-box">
            <div class="demo-line"><span>模拟波形</span><span id="stamp">02:17:33</span></div>
            <svg viewBox="0 0 360 75" id="wave" aria-hidden="true"></svg>
            <div class="demo-line"><span>保留前 3 秒</span><span>触发值 45 dB</span></div>
          </div>
          <p class="hint" id="capture-hint" role="status">试试一阵响声，看看日志会记下什么。</p>
          <button type="button" class="try" id="simulate">模拟一阵响声 <span aria-hidden="true">↗</span></button>
        </div>
        <div class="demo-scene" id="schedule" hidden>
          <div class="demo-line"><strong>跨夜监听</strong><div class="mode-picker"><button type="button" id="sound" aria-pressed="true">音频</button><button type="button" id="timer-video" aria-pressed="false">视频</button></div></div>
          <div class="demo-times"><label>开始时间<input type="time" id="from" value="22:00"></label><label>结束时间<input type="time" id="until" value="07:00"></label></div>
          <p class="hint" id="time-hint" role="status"></p>
          <button type="button" class="try" id="preview-time">模拟定时启停 <span aria-hidden="true">↗</span></button>
        </div>
        <div class="demo-scene" id="report" hidden>
          <div class="demo-line"><strong>音频报告样例</strong><span class="state">3 次 · 共 51 秒</span></div>
          <div class="demo-events">
            <div><time>00:36:11</time><span>12 秒</span><b>57.8 dB</b></div>
            <div><time>02:17:36</time><span>23 秒</span><b>62.4 dB</b></div>
            <div><time>04:52:08</time><span>16 秒</span><b>54.9 dB</b></div>
          </div>
          <p class="hint">看看这三条模拟音频记录如何汇总成一份报告。</p>
          <a href="assets/report/NoiseLog-Sample.pdf" class="try" data-sample>预览报告样例 · PDF <span aria-hidden="true">↗</span></a>
        </div>`;
  document.body.insertAdjacentHTML('beforeend', `
    <dialog id="pdf-preview" aria-labelledby="pdf-title">
      <div class="viewer-line"><strong id="pdf-title">报告样例</strong><button type="button" id="zoom" aria-pressed="false">放大</button><button type="button" id="dismiss">关闭</button></div>
      <div class="sheets" tabindex="0" aria-label="报告样例，共三页">
        <img data-src="assets/report/page-1.jpg" width="1216" height="1720" alt="第 1 页，3 次事件，共 51 秒，最高 62.4 dB">
        <img data-src="assets/report/page-2.jpg" width="1216" height="1720" alt="第 2 页，声级、时段分布、主要事件和建议">
        <img data-src="assets/report/page-3.jpg" width="1216" height="1720" alt="第 3 页，三次事件的记录明细">
      </div>
      <div class="viewer-line"><span>模拟数据 · 共 3 页</span><a href="assets/report/NoiseLog-Sample.pdf" download="邻证-分析报告样例.pdf">下载 PDF</a></div>
    </dialog>`);
  const buttons = [...demo.querySelectorAll('[data-scene]')];
  const onSelect = typeof window.mountNoiseLogDemo === 'function'
    ? window.mountNoiseLogDemo(demo, select) : () => {};
  const panels = [...demo.querySelectorAll('.demo-scene')];
  const scenes = panels.map(panel => panel.id);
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
    if (byId('audio-log')) byId('audio-log').hidden = !fired;
    byId('capture').classList.toggle('hit', fired);
    byId('db').textContent = fired ? '62.4' : '34.2';
    byId('stamp').textContent = fired ? '02:17:36' : '02:17:33';
    byId('event-state').textContent = fired ? '已记入日志' : '等待触发';
    byId('capture-hint').textContent = fired ? '02:17:36 触发，峰值 62.4 dB，事件持续 23 秒。' : '试试一阵响声，看看日志会记下什么。';
    byId('simulate').textContent = fired ? '再试一次 ↻' : '模拟一阵响声 ↗';
    if (fired) {
      byId('voice-log').hidden = false;
      demo.querySelector('[data-scene="log"]').classList.add('new-event');
    }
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

  // The shared example is pre-rendered. No microphone, camera, or persistent user data.
  const film = byId('door-film');
  const replay = byId('playback');
  const triggerButton = byId('record-demo');
  const logButton = byId('see-log');
  const openReplay = byId('play-clip');
  const audioButton = byId('sound-toggle');
  const still = byId('still');
  const hintBox = byId('clip-hint');
  const badge = byId('scene-badge');
  const initialHint = hintBox.textContent;
  let phase = 'idle', sequence = 0, loadTimeout;

  function leaveClip() {
    sequence++;
    clearTimeout(loadTimeout);
    film.pause();
    replay.pause();
    replay.muted = true;
    replay.hidden = audioButton.hidden = byId('play-fallback').hidden = true;
    openReplay.hidden = false;
    if (phase === 'recording') finishClip(false);
    if (phase === 'waiting') {
      phase = 'idle';
      triggerButton.disabled = false;
      triggerButton.textContent = '模拟关门，触发录像 ↗';
      badge.textContent = '等待触发 · 45 dB';
      hintBox.textContent = initialHint;
      if (film.readyState) film.currentTime = 0;
    }
  }
  function noteTrigger() {
    if (phase !== 'waiting') return;
    phase = 'recording';
    badge.textContent = '已触发 · 续录中';
    badge.classList.add('over');
    hintBox.textContent = '22:30:08 触发，峰值 68.4 dB。日志保留关门前 3 秒的画面。';
    byId('log-status').textContent = '已生成模拟日志';
    demo.querySelector('[data-scene="log"]').classList.add('new-event');
    logButton.hidden = false;
    triggerButton.disabled = false;
    triggerButton.classList.add('again');
    triggerButton.textContent = '再试一次';
  }
  function finishClip(fallback) {
    clearTimeout(loadTimeout);
    noteTrigger();
    phase = 'done';
    film.pause();
    still.hidden = false;
    badge.textContent = fallback ? '触发示意图' : '已记录 · 11 秒';
    hintBox.textContent = fallback
      ? '当前无法播放，已切到示意图。点日志查看 68.4 dB 的触发记录。'
      : '模拟录像已完成。点开日志，回看触发前后的 11 秒。';
  }
  function simulateVideo() {
    leaveClip();
    const run = sequence;
    phase = 'waiting';
    still.hidden = logButton.hidden = true;
    badge.classList.remove('over');
    badge.textContent = '监听中 · 触发值 45 dB';
    triggerButton.classList.remove('again');
    triggerButton.disabled = true;
    triggerButton.textContent = '等待关门声…';
    hintBox.textContent = '留意左上角的读数。关门后超过 45 dB，水印会标红。';
    film.muted = true;
    const failed = () => {
      if (sequence === run && phase === 'waiting') finishClip(true);
    };
    loadTimeout = setTimeout(failed, 9000);
    try {
      if (film.error) film.load();
      film.currentTime = 0;
      film.play()?.catch(failed);
    } catch { failed(); }
  }
  film.ontimeupdate = () => {
    if (phase === 'waiting' && !film.seeking && film.currentTime >= 3) noteTrigger();
  };
  film.onended = () => { if (phase === 'recording' || phase === 'waiting') finishClip(false); };
  film.onerror = () => { if (phase === 'recording' || phase === 'waiting') finishClip(true); };
  triggerButton.onclick = simulateVideo;
  logButton.onclick = () => { select('log'); openReplay.focus({preventScroll:true}); };
  byId('retry-clip').onclick = () => { select('clip'); simulateVideo(); };
  openReplay.onclick = () => {
    const run = ++sequence;
    openReplay.hidden = true;
    replay.hidden = audioButton.hidden = false;
    replay.muted = true;
    replay.controls = true;
    replay.currentTime = 0;
    replay.focus({preventScroll:true});
    const fallback = () => {
      if (run === sequence) byId('play-fallback').hidden = false;
    };
    try { replay.play()?.catch(fallback); } catch { fallback(); }
  };
  audioButton.onclick = () => { replay.muted = !replay.muted; };
  replay.onvolumechange = () => { audioButton.textContent = replay.muted ? '打开声音' : '静音'; };
  window.addEventListener('pagehide', leaveClip);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      if (byId('simulate').disabled) { cancelSequence(); capture(false); }
      replay.pause();
      if (phase === 'recording') finishClip(false);
      else if (phase === 'waiting') leaveClip();
    }
  });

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
  for (const id of ['sound','timer-video']) byId(id).onclick = () => {
    video = id === 'timer-video';
    byId('sound').setAttribute('aria-pressed', String(!video));
    byId('timer-video').setAttribute('aria-pressed', String(video));
    times(false);
  };
  start.oninput = end.oninput = () => times(false);
  byId('preview-time').onclick = () => times(true);

  function select(scene) {
    leaveClip();
    if (scene === 'log') demo.querySelector('[data-scene="log"]').classList.remove('new-event');
    cancelSequence();
    panels.forEach(panel => { panel.hidden = panel.id !== scene; });
    buttons.forEach(button => button.setAttribute('aria-pressed', String(scene === button.dataset.scene)));
    onSelect(scene);
    if (scene === 'capture') capture(false);
  }
  buttons.forEach(button => button.onclick = () => select(button.dataset.scene));
  function deepLink() {
    const scene = location.hash === '#video' ? 'clip' : location.hash.slice(1);
    if (scenes.includes(scene) || scene === 'demo') {
      select(scene === 'demo' ? 'clip' : scene);
      demo.scrollIntoView({block:'start', behavior:'instant'});
    }
  }
  times(false);
  wave(false);
  demo.hidden = false;
  select('clip');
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
      leaveClip();
      if (byId('simulate').disabled) { cancelSequence(); capture(false); }
      demo.dispatchEvent(new Event('nl:silence'));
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
