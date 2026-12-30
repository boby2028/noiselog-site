/* Shared by the Chinese and English website demos. All data is precomputed.
   Visitors never grant a permission, choose a local file or submit a recording. */
window.mountNoiseLogDemo = function mountNoiseLogDemo(demo, select) {
  'use strict';
  const en = document.documentElement.lang.startsWith('en');
  const t = (zh, english) => en ? english : zh;
  const el = id => demo.querySelector('#' + id);
  const many = q => Array.from(demo.querySelectorAll(q));
  const makeButton = (page, label, extra = '') =>
    '<button type="button" data-go="' + page + '" aria-controls="' + page + '" ' + extra + '>' + label + '</button>';
  const reportPath = (en ? '/en' : '') + '/assets/report/NoiseLog-Import.pdf';
  const tabs = demo.querySelector('.demo-tabs');
  tabs.prepend(tabs.querySelector('[data-scene="capture"]'));
  const logTab = tabs.querySelector('[data-scene="log"]');
  const reportTab = tabs.querySelector('[data-scene="report"]');
  const header = demo.querySelector('.demo-head');
  header.innerHTML = `<div class="nl-name"><img src="/assets/noiselog-icon.png" alt="" width="34" height="34">
    <div><h2 id="demo-heading">${t('邻证 NoiseLog','NoiseLog')}</h2>
    <span>${t('互动演示 · 不录音录像','Demo · No recording')}</span></div></div>
    ${makeButton('import', '<svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5"/></svg>'+t('导入录音','Import audio'))}`;
  const items = [
    ['00:36:11',12,57.8],['02:17:36',23,62.4],['04:52:08',16,54.9]
  ];
  const log = el('log'), report = el('report');
  const sample = report.querySelector('[data-sample]');
  const body = `<div class="nl-count" id="selected-summary" role="status"></div>
    <div class="nl-list">${items.map(([when,sec,db],i)=>`
      <label class="nl-entry"><input type="checkbox" data-i="${i}" checked>
        <time>${when}</time><span>${sec}${t(' 秒','s')}</span><strong>${db} dB</strong></label>`).join('')}</div>
    <p class="hint" id="report-note"></p>
    <button class="try" id="print-choice" type="button" hidden>${t('打印所选记录 / 存为 PDF','Print selection / Save PDF')}</button>`;
  report.innerHTML = `<div class="nl-row"><strong>${t('导出分析','Export analysis')}</strong>
    <button type="button" id="check-all"></button></div>${body}`;
  report.append(sample);
  const selected = () => many('#report input:checked').map(x=>items[Number(x.dataset.i)]);
  function updateReport() {
    const picked = selected(), n = picked.length;
    const seconds = picked.reduce((s, row) => s + row[1],0);
    const peak = n ? Math.max(...picked.map(row => row[2])).toFixed(1) : '—';
    const summary = t('已选 '+n+' 条 · 共 '+seconds+' 秒 · 峰值 '+peak+' dB',
      n+' selected · '+seconds+'s total · Peak '+peak+' dB');
    el('selected-summary').textContent = n ? summary : t('未选择记录','No events selected');
    el('check-all').textContent = n === items.length ? t('清空选择','Clear all') : t('全选','Select all');
    sample.hidden = n !== items.length;
    el('print-choice').hidden = !n || !sample.hidden;
    el('report-note').textContent = !n ? t('请至少选择一条记录。','Choose at least one event.') :
      sample.hidden ? t('网页简报仅包含勾选的示例记录。','The web summary includes your selection only.') :
        t('三条均为模拟音频记录。取消勾选，看看汇总如何变化。','Uncheck an event to see how the summary changes.');
  }
  el('check-all').onclick = () => {
    const all = selected().length === items.length;
    many('#report input').forEach(x=>{x.checked=!all;});
    updateReport();
  };
  report.onchange=updateReport;
  updateReport();
  // A subset gets its own clearly marked print view, never the full three-event PDF.
  const printSheet = document.createElement('article');
  printSheet.id='nl-print-sheet';
  document.body.append(printSheet);
  function endPrint() {document.body.classList.remove('nl-print');printSheet.replaceChildren();}
  window.addEventListener('afterprint',endPrint);
  el('print-choice').onclick=()=>{
    if(!selected().length) return;
    printSheet.innerHTML=`<strong>${t('邻证 NoiseLog · 官网演示','NoiseLog · Website demo')}</strong>
      <h1>${t('噪音记录简报','Noise log summary')}</h1>
      <p>${el('selected-summary').textContent}</p>
      <table><thead><tr><th>${t('时间','Time')}</th><th>${t('事件时长','Event duration')}</th><th>${t('峰值','Peak')}</th></tr></thead>
      <tbody>${selected().map(([when,sec,db])=>`<tr><td>${when}</td><td>${sec} s</td><td>${db} dB</td></tr>`).join('')}</tbody></table>
      <p>${t('模拟数据，仅供了解功能。','Sample data for demonstration only.')}</p>`;
    document.body.classList.add('nl-print');
    try { window.print(); } catch { endPrint(); }
  };

  const logActions=document.createElement('div');
  logActions.className='nl-actions';
  logActions.append(reportTab);
  reportTab.textContent=t('导出分析','Export analysis');
  logActions.insertAdjacentHTML('beforeend',makeButton('import',t('导入录音','Import audio')));
  log.insertBefore(logActions,log.querySelector('.log-card'));
  const isAudio=el('capture');
  isAudio.insertAdjacentHTML('beforeend',makeButton('log',t('查看音频日志 →','View audio log →'),'id="audio-log" hidden'));
  el('voice-log').classList.add('nl-event');
  log.querySelector('.hint').textContent=t('视频监听需亮屏并停留在监听页。','For video, stay on the monitoring screen with the display on.');
  const levels=[-2,0,-5,-6.7,-9.8,-14.3,-17], labels=['125','250','500','1k','2k','4k','8k'];
  demo.insertAdjacentHTML('beforeend',`
    <div id="import" class="demo-scene" hidden>
      <div class="nl-row"><strong>${t('录音分析','Recording analysis')}</strong>
        ${makeButton('log',t('返回日志','Back to log'))}</div>
      <div id="import-start" class="nl-block">
        <div class="nl-file"><svg aria-hidden="true" viewBox="0 0 32 32" width="30" height="30" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h13l7 7v19H6zM19 3v8h7M11 18v3m5-7v11m5-8v5"/></svg>
          <div><strong>${t('夜间关门声.wav','Door closing.wav')}</strong><small>${t('示例录音','Sample audio')} · 00:00:11</small></div></div>
        <p>${t('安卓官网版停止监听后，点「日志 → 导入录音」，可分析手机或录音笔里的 MP3、PCM WAV 文件。','In NoiseLog for Android from this site, stop monitoring and open Log → Import audio. Choose an MP3 or PCM WAV from your phone or recorder.')}</p>
        <p class="nl-dim">${t('这里只演示关门声样本，不读取你的文件。','This demo only uses a sample. It cannot access your files.')}</p>
        <button class="try" id="load-sample" type="button">${t('分析示例录音','Analyze sample')}</button>
      </div>
      <div id="import-result" hidden>
        <div class="nl-dim" role="status">${t('11 秒 · 1 处突发 · 未发现持续低频嗡声','11 s · 1 sudden sound · No sustained hum')}</div>
        <div class="nl-block">
          <div class="nl-event-title"><strong>00:00:03.0</strong><span>+32 dB</span></div>
          <p>${t('第 3 秒有一声突响，比前后背景声高约 32 dB。','A sudden sound at 3 seconds is about 32 dB above the surrounding audio.')}</p>
          <button type="button" class="nl-listen" id="listen-moment"></button>
          <div id="listen-error" role="status" hidden>${t('暂时无法播放，请重试。','Could not play the sample. Try again.')}</div>
          <details id="bands"><summary>${t('查看频谱','View spectrum')}</summary>
            <div class="nl-bars" role="img" aria-label="${t('示例频谱，250 赫兹频段最突出','Sample spectrum. Strongest band at 250 Hz')}">${levels.map((db,i)=>`<div><i style="height:${Math.round(64*Math.pow(10,db/20))}px"></i>${labels[i]}</div>`).join('')}</div>
            <div class="nl-dim">${t('250 Hz 附近更突出，听起来偏低沉。','The 250 Hz band stands out, suggesting a low sound.')}</div>
          </details>
        </div>
        <p class="nl-dim">${t('只比较文件里的声音变化，不能还原现场分贝或判定来源。','The recording shows relative changes only. It cannot establish the room’s sound level or the source.')}</p>
        <a class="try" id="import-pdf" href="${reportPath}" target="_blank" rel="noopener">${t('查看导入分析 PDF ↗','Open sample analysis PDF ↗')}</a>
        <button type="button" id="import-again">${t('重新体验','Start over')}</button>
      </div>
    </div>
    <div id="tools" class="demo-scene" hidden>
      <div class="nl-row"><strong>${t('麦克风','Microphone')}</strong><span>${t('模拟连接 USB','Simulated USB')}</span></div>
      <div class="nl-source" role="group" aria-label="${t('模拟选择输入','Demo audio input')}">
        ${[t('自动','Auto'),t('手机内置','Built-in'),t('USB 外接','USB')].map((x,i)=>`<button type="button" data-mic="${i}" aria-pressed="${!i}">${x}</button>`).join('')}
      </div>
      <div class="nl-block">
        <strong id="mic-status" role="status"></strong>
        <p id="mic-note"></p>
        <details><summary>${t('怎样对照分贝仪校准？','How do I calibrate?')}</summary>
          <p>${t('在安卓官网版先开始音频监听。把分贝仪放在当前麦头旁，选 A 计权和 Fast 快档。打开「设置 → 分贝校正」，输入分贝仪实时读数，点「一键校准」，让声音保持稳定 5 秒。','In the Android website edition, start audio monitoring. Place the meter beside the active mic. Select A weighting and Fast response on the meter. In calibration settings, enter the live reading and start calibration. Keep the sound steady for five seconds.')}</p>
        </details>
      </div>
      ${makeButton('capture',t('试试音频监听 →','Try audio monitoring →'),'class="try"')}
    </div>
    <div class="nl-nav" role="group" aria-label="${t('模拟应用导航','Demo navigation')}">
      ${makeButton('monitor',t('实时监听','Monitor'),'id="back-monitor"')}
      ${makeButton('tools',t('设置','Settings'))}
    </div>`);
  const nav=demo.querySelector('.nl-nav');
  // The existing log button keeps the pending-event indicator.
  nav.insertBefore(logTab,nav.lastElementChild);
  const micWidget=document.createElement('div');
  micWidget.className='nl-mic';
  tabs.after(micWidget);
  function inputMode(n) {
    many('[data-mic]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.mic===n)));
    const usb=n!=='1';
    const label=usb?t('USB 外接','USB mic'):t('手机内置','Built-in mic');
    el('mic-status').textContent=t('模拟使用 ','Demo input · ')+label;
    micWidget.textContent=t('示例输入 · ','Demo input · ')+label;
    el('mic-note').textContent=usb?t('安卓官网版在开始监听前接好麦克风。自动模式优先使用可用的 USB 麦克风。','Connect a USB mic before monitoring. Auto prefers an available USB mic in the Android website edition.'):t('请确认手机壳没有挡住麦克风，远离风扇和出风口。','Keep your phone’s mic clear of the case, fans and air vents.');
  }
  many('[data-mic]').forEach(b=>b.onclick=()=>inputMode(b.dataset.mic));
  inputMode('1');

  // One bounded, local excerpt. Pause on every exit, even while play() is still pending.
  const player = new Audio();
  player.preload='none';
  player.src='/assets/report/door-excerpt.wav';
  let generation=0,playing=false,monitor='clip';
  const listen=el('listen-moment');
  function resetAudio() {
    generation++;
    playing=false;
    player.pause();
    listen.textContent=t('▶ 回听突发声','▶ Replay the sound');
    listen.setAttribute('aria-pressed','false');
  }
  resetAudio();
  listen.onclick=async()=>{
    if(playing){resetAudio();return;}
    const run=++generation;
    el('listen-error').hidden=true;
    playing=true;
    listen.textContent=t('■ 停止播放','■ Stop playback');
    listen.setAttribute('aria-pressed','true');
    try {
      player.currentTime=0;
      await player.play();
      if(run!==generation&&!playing)player.pause();
    } catch {
      if(run===generation){resetAudio();el('listen-error').hidden=false;}
    }
  };
  player.onended=resetAudio;
  demo.addEventListener('nl:silence',resetAudio);
  window.addEventListener('pagehide',resetAudio);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)resetAudio();});
  window.addEventListener('beforeprint', resetAudio);
  el('import-pdf').addEventListener('click',resetAudio);
  function importStep(loaded) {
    resetAudio();
    el('import-start').hidden=loaded;
    el('import-result').hidden=!loaded;
    el('listen-error').hidden=true;
    el('bands').open=false;
    (loaded?listen:el('load-sample')).focus({preventScroll:true});
  }
  el('load-sample').onclick=()=>importStep(true);
  el('import-again').onclick=()=>importStep(false);
  many('[data-go]').forEach(b=>b.onclick=()=>select(b.dataset.go==='monitor'?monitor:b.dataset.go));
  return function onSelect(scene) {
    resetAudio();
    endPrint();
    const live=['clip','capture','schedule'].includes(scene);
    if(live) monitor=scene;
    tabs.hidden=!live;
    micWidget.hidden=!live||scene==='schedule';
    el('back-monitor').setAttribute('aria-controls',monitor);
    el('back-monitor').setAttribute('aria-pressed',String(live));
    logTab.setAttribute('aria-pressed',String(['log','report','import'].includes(scene)));
    nav.lastElementChild.setAttribute('aria-pressed',String(scene==='tools'));
    // A single entry per screen. The log has its own pair of actions.
    header.querySelector('button').hidden=scene==='log'||scene==='import';
    if (scene==='import') el('listen-error').hidden=true;
    if(scene==='log') {
      const audio=el('voice-log');
      const card=log.querySelector('.log-card');
      if(!audio.hidden && monitor==='capture') card.before(audio);
      else card.after(audio);
    }
  };
};
