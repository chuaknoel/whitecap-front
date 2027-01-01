(() => {
  'use strict';
  const root = document.getElementById('radio');
  if (!root || root.querySelector('.rx-bay')) return;
  const routes = [
    ['아군 중계', '“소란, 검문정은 그대로 둬. 가용 부표 하나로 4번 말뚝에 회선을 이어 줘. 저쪽에서 먼저 하는 말을 듣고 싶어.”'],
    ['검문정 교섭', '“물비늘 제4혼성전대다. 바늘여 쪽 검문정, 잠시 정선을 요청한다. 배 이름부터 확인하고 같이 들어가자.”'],
    ['직접 탑승', '두루미의 보조석에 오른다. “해온, 오른쪽 봉만 열자. 내가 회선을 볼게. 네가 듣던 소리랑 어디가 다른지 짚어 줘.”']
  ];
  // Twelve beats. On the quay recording, replace the final two beats with knocks.
  const beat = 0.4, duration = 12 * beat;
  const tones = [[1, 3, 293.66], [5, 3, 220], [9, 3, 246.94]];
  const chart = (quay) => {
    const strokes = [];
    for (let i = 0; i < 300; i++) {
      const tick = (i + 0.5) / 25, phase = (tick + 3) % 4;
      const wobble = Math.sin(i * 4.23) * Math.sin(i * 0.129);
      const wave = Math.min(1, phase * 9) * Math.max(0, 1 - phase / 3);
      const knock = quay && tick >= 10;
      const decay = knock ? Math.exp(-6 * (tick % 1)) : wave;
      const h = 0.7 + Math.abs(wobble) + (knock ? 30 : 26) * decay * (0.81 + wobble * 0.23);
      strokes.push('M' + (i * 2 + 1) + ' ' + (32 - h).toFixed(1) + 'v' + (2 * h).toFixed(1));
    }
    return '<svg class="rx-wave" viewBox="0 0 600 64" preserveAspectRatio="none" aria-hidden="true">' +
      '<path d="' + strokes.join('') + '" stroke="currentColor" stroke-width="1.45" fill="none"/></svg>';
  };
  const btnPlay = '<svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><path d="M3 1l11 7L3 15Z"/></svg>';
  const btnStop = '<svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><path d="M2 2h12v12H2z"/></svg>';
  const track = (name, n) => '<div class="rx-line">' +
    '<button class="rx-play" type="button" aria-label="' + name + ' 재생" data-rx="' + n + '"><span>' + btnPlay + '</span>' + name + '</button>' +
    '<div class="rx-strip">' + chart(n) + '<span class="rx-head" hidden></span></div></div>';
  root.setAttribute('aria-labelledby', 'rx-title');
  root.innerHTML = `
  <div class="rx-bay">
    <header class="rx-titlebar">
      <div>
        <div class="rx-flag">SIGNAL ROOM</div>
        <h2 id="rx-title">세 번째 음</h2>
      </div>
      <p>가라앉은 기함의 이름으로 신호가 들어왔다.<br>해온의 귀항음과 4번 말뚝의 녹음을 대조해 보자.</p>
    </header>
    <div class="rx-console">
      <div class="rx-meta">
        <span>물비늘 관제실　·　10:20</span>
        <span id="rx-clock">00.0 / 04.8 s</span>
      </div>
      ${track('해온 원본', 0)}
      ${track('4번 말뚝 수신', 1)}
      <div class="rx-axis" aria-hidden="true"><span>0</span><span>1.2</span><span>2.4</span><span>3.6</span><span>4.8 s</span></div>
      <div class="rx-controls">
        <button type="button" class="rx-tap" aria-describedby="rx-help"><i></i><i></i>두드리기</button>
        <p id="rx-help" role="status">수신음 끝의 짧은 두 소리를 따라 두 번 눌러 보세요.</p>
      </div>
      <span class="rx-sr" aria-live="polite" id="rx-announce"></span>
      <details class="rx-hint">
        <summary>소리 없이 단서 읽기</summary>
        <p>첫 음은 길게, 두 번째는 조금 낮게. 세 번째 음이 두 박자 일찍 끊긴다. 그 자리에 0.4초 간격으로 금속을 두드리는 소리가 두 번 들어 있다. 배의 이름은 같지만 그 소리가 어디서 났는지는 아직 모른다.</p>
      </details>
    </div>
    <div class="rx-out">
      <div><h3>첫 무전</h3><p>접근 방식을 고른 뒤 무전 내용을 직접 고쳐 크랙에 붙여 넣을 수 있어요.</p></div>
      <div class="rx-draft">
        <div class="rx-choices" role="group" aria-label="접근 방식">${routes.map(([label],i)=>'<button type="button" aria-pressed="'+(i===0)+'">'+label+'</button>').join('')}</div>
        <textarea aria-label="크랙에 붙여 넣을 무전 내용" rows="3" spellcheck="false"></textarea>
        <div class="rx-copyrow"><span role="status" id="rx-copied"></span><button class="rx-copy" type="button">무전 복사</button></div>
      </div>
    </div>
  </div>`;
  const pick = q => root.querySelector(q);
  const plays = Array.from(root.querySelectorAll('.rx-play'));
  const heads = root.querySelectorAll('.rx-head');
  const names = plays.map(b => b.textContent);
  const clock = pick('#rx-clock'), announce = pick('#rx-announce');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  let ctx = null, bus = null, token = 0, current = -1, frame, deadline;
  function stop() {
    ++token;
    clearTimeout(deadline);
    cancelAnimationFrame(frame);
    if (bus) bus.disconnect();
    bus = null;
    if (current >= 0) {
      const b = plays[current];
      b.querySelector('span').innerHTML = btnPlay;
      b.setAttribute('aria-label', names[current] + ' 재생');
      b.parentElement.classList.remove('rx-live');
      heads[current].hidden = true;
    }
    current = -1;
    clock.textContent = '00.0 / 04.8 s';
  }
  function note(time, hz, len, volume, decay) {
    const osc = ctx.createOscillator(), envelope = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.value = hz;
    envelope.gain.setValueAtTime(0, time);
    envelope.gain.linearRampToValueAtTime(volume, time + (decay ? 0.003 : 0.035));
    envelope.gain.exponentialRampToValueAtTime(decay ? 0.00001 : volume * 0.2, time + len - 0.035);
    envelope.gain.linearRampToValueAtTime(0, time + len);
    osc.connect(envelope).connect(bus);
    osc.start(time);
    osc.stop(time + len + 0.01);
  }
  async function play(n) {
    const same = current === n;
    stop();
    if (same) { announce.textContent = '재생을 멈췄습니다.'; return }
    current = n;
    const key = token;
    const button = plays[n];
    button.querySelector('span').innerHTML = btnStop;
    button.setAttribute('aria-label', names[n] + ' 정지');
    button.parentElement.classList.add('rx-live');
    let silent = false, startDate;
    try {
      if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
      if (ctx.state !== 'running') await ctx.resume();
      if (token !== key) return;
      bus = ctx.createGain();
      bus.gain.value = 0.65;
      bus.connect(ctx.destination);
      const start = ctx.currentTime;
      for (const [offset, units, hz] of tones) {
        const len = beat * ((n && offset === 9) ? 1 : units);
        note(start + offset * beat, hz, len, 0.19, false);
        note(start + offset * beat, hz * 2.01, len, 0.029, false);
        note(start + offset * beat, hz * 3, len * 0.55, 0.014, false);
      }
      if (n) for (const offset of [10, 11]) {
        note(start + beat * offset, 550, 0.22, 0.25, true);
        note(start + beat * offset, 1410, 0.17, 0.14, true);
        note(start + beat * offset, 2490, 0.1, 0.04, true);
      }
    } catch {
      if (token !== key) return;
      silent = true;
      pick('.rx-hint').open = true;
    }
    startDate = performance.now();
    announce.textContent = silent ? '소리가 지원되지 않아 단서를 열었습니다.' : names[n] + ' 재생 중';
    const refresh = () => {
      if (token !== key) return;
      const elapsed = Math.min((performance.now() - startDate) / 1000, duration);
      clock.textContent = '0' + elapsed.toFixed(1) + ' / 04.8 s';
      heads[n].hidden = reduced.matches;
      heads[n].style.left = elapsed / duration * 100 + '%';
      if (elapsed < duration) frame = requestAnimationFrame(refresh);
    };
    refresh();
    deadline = setTimeout(() => {
      if (token === key) {
        stop();
        announce.textContent = names[n] + ' 재생 완료';
        clock.textContent = '04.8 / 04.8 s';
      }
    }, duration * 1000);
  }
  plays.forEach((b, i) => b.addEventListener('click', () => play(i)));
  document.addEventListener('visibilitychange', () => { if (document.hidden) stop() });
  window.addEventListener('pagehide', stop);
  let first = null, reset;
  const tap = pick('.rx-tap'), info = pick('#rx-help');
  tap.addEventListener('click', () => {
    const now = performance.now();
    clearTimeout(reset);
    if (first === null || now - first > 1800) {
      first = now;
      tap.dataset.beats = '1';
      info.textContent = '한 번 더.';
      reset = setTimeout(() => {
        first = null;
        tap.dataset.beats = '0';
        info.textContent = '두 번의 간격을 0.4초로 맞춰 보세요.';
      }, 1800);
      return;
    }
    const delta = now - first;
    first = null;
    tap.dataset.beats = '2';
    info.textContent = (delta / 1000).toFixed(2) + '초　' + (Math.abs(delta - 400) <= 100
      ? '수신음과 같은 간격입니다. 두 소리가 빈 박자를 채웁니다.'
      : (delta < 400 ? '조금 더 천천히' : '조금 더 빠르게') + ' 두 번 두드려 보세요.');
  });
  const choices = Array.from(root.querySelectorAll('.rx-choices button'));
  const draft = pick('.rx-draft textarea'), status = pick('#rx-copied');
  let mode = 0;
  draft.value = routes[0][1];
  choices.forEach((b, i) => b.addEventListener('click', () => {
    routes[mode][1] = draft.value;
    mode = i;
    choices.forEach((el, j) => el.setAttribute('aria-pressed', String(i === j)));
    draft.value = routes[i][1];
    status.textContent = '';
  }));
  draft.addEventListener('input', () => { status.textContent = '' });
  pick('.rx-copy').addEventListener('click', async () => {
    if (!draft.value.trim()) {
      status.textContent = '복사할 내용을 입력해 주세요.';
      draft.focus();
      return;
    }
    try {
      await navigator.clipboard.writeText(draft.value);
      status.textContent = '무전을 복사했어요.';
    } catch {
      draft.focus();
      draft.select();
      status.textContent = '선택한 무전을 직접 복사해 주세요.';
    }
  });
})();
