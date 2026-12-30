(() => {
  'use strict';
  const byId = id => document.getElementById(id);
  const demo = byId('demo');
  if (!demo) return;
  // Same static demo and viewer on the home and Android pages. Never interpolate visitor data.
  demo.innerHTML = `
        <div class="demo-head">
          <h2 id="demo-heading">Try NoiseLog</h2><span>Demo only · no recording</span>
        </div>
        <div class="demo-tabs" role="group" aria-label="Choose a demo">
          <button type="button" data-scene="clip" aria-controls="clip" aria-pressed="true">Video</button>
          <button type="button" data-scene="capture" aria-controls="capture" aria-pressed="false">Audio</button>
          <button type="button" data-scene="schedule" aria-controls="schedule" aria-pressed="false">Timer</button>
          <button type="button" data-scene="log" aria-controls="log" aria-pressed="false">Log</button>
          <button type="button" data-scene="report" aria-controls="report" aria-pressed="false">Report</button>
        </div>
        <div class="demo-scene" id="clip">
          <div class="clip-screen">
            <video id="door-film" src="/en/assets/video/door.mp4" poster="/en/assets/video/door-000.jpg" preload="none" playsinline muted aria-label="Simulated door closing with time and levels. Muted by default."></video>
            <img id="still" src="/en/assets/video/door-072.jpg" alt="At 22:30:08 the sound reaches 68.4 dB(A), 23 dB above the reference." hidden>
            <span id="scene-badge">Listening · 45 dB</span>
          </div>
          <p class="hint" id="clip-hint" role="status">Try the demo to see the video watermark change and the event appear in the log.</p>
          <div class="clip-actions">
            <button type="button" class="try" id="record-demo">Simulate a door slam ↗</button>
            <button type="button" id="see-log" class="try" hidden>View video log →</button>
          </div>
        </div>
        <div class="demo-scene" id="log" hidden>
          <div class="demo-line"><strong>Dec 14</strong><span id="log-status" class="state">Sample log</span></div>
          <div class="log-card">
            <div class="demo-line"><strong>22:30:08 · Video</strong><b>Peak 68.4 dB</b></div>
            <div class="log-summary">11 seconds · 3 before + 8 after</div>
            <div class="clip-screen">
              <video id="playback" src="/en/assets/video/door.mp4" poster="/en/assets/video/door-072.jpg" preload="none" playsinline muted aria-label="Door closes at 3 seconds. Peak 68.4 dB." hidden></video>
              <button type="button" id="play-clip">
                <img src="/en/assets/video/door-072.jpg" alt="">
                <span>▶ Play video</span>
              </button>
            </div>
            <div class="play-actions">
              <button type="button" id="sound-toggle" hidden>Unmute</button>
              <button type="button" id="retry-clip">Replay demo</button>
            </div>
            <a id="play-fallback" href="/en/assets/video/door.mp4" hidden>Playback failed. Open the clip ↗</a>
          </div>
          <div id="voice-log" hidden><div class="demo-line"><strong>02:17:36 · Audio</strong><b>Peak 62.4 dB</b></div><div class="log-summary">23 seconds · Sample event</div></div>
          <p class="hint">Keep the video screen open and awake. Replay clips in the log after monitoring.</p>
        </div>
        <div class="demo-scene" id="capture" hidden>
          <div class="demo-line"><div class="reading"><strong id="db">34.2</strong> dB</div><span class="state" id="event-state">Listening</span></div>
          <div class="wave-box">
            <div class="demo-line"><span>Simulated waveform</span><span id="stamp">02:17:33</span></div>
            <svg viewBox="0 0 360 75" id="wave" aria-hidden="true"></svg>
            <div class="demo-line"><span>Includes 3s before</span><span>Trigger: 45 dB</span></div>
          </div>
          <p class="hint" id="capture-hint" role="status">Simulate a burst of noise, then check the log.</p>
          <button type="button" class="try" id="simulate">Simulate noise <span aria-hidden="true">↗</span></button>
        </div>
        <div class="demo-scene" id="schedule" hidden>
          <div class="demo-line"><strong>Overnight</strong><div class="mode-picker"><button type="button" id="sound" aria-pressed="true">Audio</button><button type="button" id="timer-video" aria-pressed="false">Video</button></div></div>
          <div class="demo-times"><label>Start<input type="time" id="from" value="22:00"></label><label>End<input type="time" id="until" value="07:00"></label></div>
          <p class="hint" id="time-hint" role="status"></p>
          <button type="button" class="try" id="preview-time">Simulate timer <span aria-hidden="true">↗</span></button>
        </div>
        <div class="demo-scene" id="report" hidden>
          <div class="demo-line"><strong>Sample audio report</strong><span class="state">3 events · 51s total</span></div>
          <div class="demo-events">
            <div><time>00:36:11</time><span>12s</span><b>57.8 dB</b></div>
            <div><time>02:17:36</time><span>23s</span><b>62.4 dB</b></div>
            <div><time>04:52:08</time><span>16s</span><b>54.9 dB</b></div>
          </div>
          <p class="hint">See how three sound events appear in a report.</p>
          <a href="/en/assets/report/NoiseLog-Sample.pdf" class="try" data-sample>Sample report <span aria-hidden="true">↗</span></a>
        </div>`;
  document.body.insertAdjacentHTML('beforeend', `
    <dialog id="pdf-preview" aria-labelledby="pdf-title">
      <div class="viewer-line"><strong id="pdf-title">Sample report</strong><button type="button" id="zoom" aria-pressed="false">Zoom in</button><button type="button" id="dismiss">Close</button></div>
      <div class="sheets" tabindex="0" aria-label="Sample report, three pages">
        <img data-src="/en/assets/report/page-1.jpg" width="1216" height="1720" alt="Page 1. Three events, 51 seconds, peak 62.4 dB">
        <img data-src="/en/assets/report/page-2.jpg" width="1216" height="1720" alt="Page 2. Sound levels, timing and key events">
        <img data-src="/en/assets/report/page-3.jpg" width="1216" height="1720" alt="Page 3. Details of the three events">
      </div>
      <div class="viewer-line"><span>Sample data · 3 pages</span><a href="/en/assets/report/NoiseLog-Sample.pdf" download="NoiseLog-Sample.pdf">Download PDF</a></div>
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
    byId('event-state').textContent = fired ? 'Logged' : 'Listening';
    byId('capture-hint').textContent = fired ? '02:17:36 · Peak 62.4 dB · Duration 23s' : 'Simulate a burst of noise, then check the log.';
    byId('simulate').textContent = fired ? 'Try again ↻' : 'Simulate noise ↗';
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
    byId('simulate').textContent = 'Playing…';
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
      triggerButton.textContent = 'Simulate a door slam ↗';
      badge.textContent = 'Listening · 45 dB';
      hintBox.textContent = initialHint;
      if (film.readyState) film.currentTime = 0;
    }
  }
  function noteTrigger() {
    if (phase !== 'waiting') return;
    phase = 'recording';
    badge.textContent = 'Triggered · Recording';
    badge.classList.add('over');
    hintBox.textContent = '22:30:08 · Peak 68.4 dB. Includes 3 seconds before the door closed.';
    byId('log-status').textContent = 'Saved to demo log';
    demo.querySelector('[data-scene="log"]').classList.add('new-event');
    logButton.hidden = false;
    triggerButton.disabled = false;
    triggerButton.classList.add('again');
    triggerButton.textContent = 'Try again';
  }
  function finishClip(fallback) {
    clearTimeout(loadTimeout);
    noteTrigger();
    phase = 'done';
    film.pause();
    still.hidden = false;
    badge.textContent = fallback ? 'Trigger preview' : 'Saved · 11s';
    hintBox.textContent = fallback
      ? 'Playback unavailable. See the 68.4 dB event in the log.'
      : 'Open the log to replay the 11-second clip.';
  }
  function simulateVideo() {
    leaveClip();
    const run = sequence;
    phase = 'waiting';
    still.hidden = logButton.hidden = true;
    badge.classList.remove('over');
    badge.textContent = 'Listening · 45 dB';
    triggerButton.classList.remove('again');
    triggerButton.disabled = true;
    triggerButton.textContent = 'Waiting for sound…';
    hintBox.textContent = 'Watch the top left turn red when the sound exceeds 45 dB.';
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
  replay.onvolumechange = () => { audioButton.textContent = replay.muted ? 'Unmute' : 'Mute'; };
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
    const info = video ? 'Keep the video screen open and awake. ' : 'Audio works with the screen locked if background use is allowed. ';
    const day = end.value < start.value ? 'next day at ' : '';
    const shift = value => value >= '22:00' || value < '07:00' ? 'Night 45 dB' : 'Day 55 dB';
    if (!valid) hint.textContent = 'Choose different start and end times.';
    else if (showResult) hint.textContent = start.value + ' start (' + shift(start.value) + '), ' + day + end.value + ' stop. ' + info;
    else hint.textContent = info + 'Demo threshold: 55 dB by day and 45 dB at night.';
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
    zoom.textContent = big ? 'Fit' : 'Zoom in';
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
        img.onerror = () => { img.removeAttribute('height'); img.alt = 'Preview unavailable. Download the PDF below.'; };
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
