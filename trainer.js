// Ploger Method — Stufen-Trainer (Functional Ear Training)
// Prinzip: Kadenz setzt die Tonika ("zu Hause"), danach klingt EIN Ton; der Nutzer benennt
// dessen Stufe über ihre Funktion/Tendenz, nicht über den Abstand.
// Vorbild der Idee: "Functional Ear Trainer" (App von Serhii Korchan, Methode Alain Benbassat).
// Hier eigenständig neu gebaut — kein fremder Code, keine fremden Assets.
//
// Enthält: Dur/Moll + 5 Kirchentonarten + Chromatik, Lern-/Quiz-/Sing-Modus,
// Statistik als Balken-Diagramm mit Stärken/Schwächen.
(function () {
  'use strict';

  const KEY = 'pm.fet';
  const SCALES = {
    major:      { de: 'Dur (Ionisch)', en: 'Major (Ionian)',      semis: [0, 2, 4, 5, 7, 9, 11] },
    minor:      { de: 'Moll (Äolisch)', en: 'Minor (Aeolian)',    semis: [0, 2, 3, 5, 7, 8, 10] },
    dorian:     { de: 'Dorisch', en: 'Dorian',                    semis: [0, 2, 3, 5, 7, 9, 10] },
    phrygian:   { de: 'Phrygisch', en: 'Phrygian',                semis: [0, 1, 3, 5, 7, 8, 10] },
    lydian:     { de: 'Lydisch', en: 'Lydian',                    semis: [0, 2, 4, 6, 7, 9, 11] },
    mixolydian: { de: 'Mixolydisch', en: 'Mixolydian',            semis: [0, 2, 4, 5, 7, 9, 10] },
    locrian:    { de: 'Lokrisch', en: 'Locrian',                  semis: [0, 1, 3, 5, 6, 8, 10] }
  };
  const CHROM_SEMIS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
  const CHROM_LABEL = ['1', '♭2', '2', '♭3', '3', '4', '♯4', '5', '♭6', '6', '♭7', '7'];
  const SOLFEGE = ['Do', 'Re', 'Mi', 'Fa', 'Sol', 'La', 'Ti'];
  const TENDENCY = { 1: '—', 2: '↓', 3: '↓', 4: '↓', 5: '↑', 6: '↑', 7: '↑' };
  const TONIC = 60; // C4 als Tonika

  const S = {
    de: {
      title: 'Stufen-Trainer',
      sub: 'Funktionales Gehörtraining: nicht „welcher Abstand?“, sondern „welche Aufgabe hat der Ton in der Tonart?“',
      credit: 'Idee nach dem „Functional Ear Trainer“ (App von Serhii Korchan, Methode von Alain Benbassat) — hier eigenständig für diese App gebaut.',
      settings: 'Einstellungen',
      mode: 'Modus',
      modeLearn: 'Lernen',
      modeQuiz: 'Quiz',
      modeSing: 'Singen',
      modeLearnHint: 'zeigt die Stufe während des Tons',
      modeQuizHint: 'ohne Hilfe',
      modeSingHint: 'du singst die Stufe, die App vergleicht',
      scale: 'Tonleiter',
      chroma: 'Chromatik (Zwischenstufen)',
      chromaHint: '12 Töne statt 7 — die Zwischenstufen ♭2, ♭3, ♯4 … werden mit abgefragt.',
      degrees: 'Stufen',
      degreesHint: 'Fang mit 1 · 3 · 5 an. Kommen dir die leicht vor, nimm die anderen dazu.',
      per: 'Fragen pro Runde',
      cadence: 'Kadenz',
      cadenceShort: 'kurz (V–I)',
      cadenceLong: 'lang (I–IV–V–I)',
      start: '▶ Runde starten',
      again: '↻ Nochmal',
      next: 'Weiter',
      listen: 'Hör zu …',
      askQuestion: 'Welche Stufe war das?',
      singQuestion: 'Singe diese Stufe',
      singDo: 'Singe die',
      compareBtn: '▶ Vergleich hören',
      hitBtn: 'Getroffen',
      missBtn: 'Daneben',
      correct: 'Richtig',
      wrong: 'Nicht ganz',
      wasDegree: 'Das war die',
      resolves: 'Der Ton löst sich zur 1 auf.',
      roundDone: 'Runde fertig',
      score: 'Treffer',
      streak: 'Serie',
      best: 'Beste Serie',
      chart: 'Trefferquote pro Stufe',
      chartEmpty: 'Noch keine Daten — starte eine Runde.',
      moreData: 'Für Stärken/Schwächen fehlen noch Daten (mindestens 3 Antworten pro Stufe).',
      strengths: 'Stärken',
      weaknesses: 'Schwächen',
      none: 'noch keine',
      resetStats: 'Statistik zurücksetzen',
      rounds: 'Runden',
      needDegrees: 'Wähle mindestens zwei Stufen.',
      timesX: '×'
    },
    en: {
      title: 'Degree trainer',
      sub: 'Functional ear training: not “which distance?” but “what job does this note have in the key?”',
      credit: 'Inspired by “Functional Ear Trainer” (app by Serhii Korchan, method by Alain Benbassat) — independently rebuilt for this app.',
      settings: 'Settings',
      mode: 'Mode',
      modeLearn: 'Learn',
      modeQuiz: 'Quiz',
      modeSing: 'Sing',
      modeLearnHint: 'shows the degree while it sounds',
      modeQuizHint: 'no help',
      modeSingHint: 'you sing the degree, the app compares',
      scale: 'Scale',
      chroma: 'Chromatic (in-between steps)',
      chromaHint: '12 pitches instead of 7 — the steps ♭2, ♭3, ♯4 … are included.',
      degrees: 'Degrees',
      degreesHint: 'Start with 1 · 3 · 5. Once those feel easy, add the others.',
      per: 'Questions per round',
      cadence: 'Cadence',
      cadenceShort: 'short (V–I)',
      cadenceLong: 'long (I–IV–V–I)',
      start: '▶ Start round',
      again: '↻ Again',
      next: 'Next',
      listen: 'Listen …',
      askQuestion: 'Which degree was that?',
      singQuestion: 'Sing this degree',
      singDo: 'Sing the',
      compareBtn: '▶ Hear the comparison',
      hitBtn: 'Hit it',
      missBtn: 'Missed',
      correct: 'Correct',
      wrong: 'Not quite',
      wasDegree: 'That was the',
      resolves: 'The note resolves to the 1.',
      roundDone: 'Round finished',
      score: 'Correct',
      streak: 'Streak',
      best: 'Best streak',
      chart: 'Accuracy per degree',
      chartEmpty: 'No data yet — start a round.',
      moreData: 'Not enough data yet for strengths/weak spots (at least 3 answers per degree).',
      strengths: 'Strengths',
      weaknesses: 'Weak spots',
      none: 'none yet',
      resetStats: 'Reset statistics',
      rounds: 'Rounds',
      needDegrees: 'Pick at least two degrees.',
      timesX: '×'
    }
  };

  const lang = () => (window.PM && window.PM.lang ? window.PM.lang() : 'de');
  const L = (k) => (S[lang()] || S.de)[k] || k;

  /* ---------------------------------------------------------- state -- */
  const defaults = () => ({
    mode: 'quiz', scale: 'major', chromatic: false,
    degrees: [1, 3, 5], per: 10, cadence: 'short',
    stats: {}, streak: 0, best: 0, rounds: 0
  });
  function loadState() {
    let raw = {};
    try { raw = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { raw = {}; }
    const s = Object.assign(defaults(), raw);
    if (!Array.isArray(s.degrees) || !s.degrees.length) s.degrees = [1, 3, 5];
    return s;
  }
  function saveState() {
    try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) { /* ignore */ }
  }
  let st = loadState();

  const round = { queue: [], idx: 0, score: 0, cur: 0, playing: false, answered: false };
  let timers = [];
  const clearTimers = () => { timers.forEach(clearTimeout); timers = []; };
  const later = (fn, ms) => { const t = setTimeout(fn, ms); timers.push(t); return t; };

  /* -------------------------------------------------- Tonleiter/Stufen -- */
  const semisNow = () => (st.chromatic ? CHROM_SEMIS : SCALES[st.scale].semis);
  const maxDegree = () => semisNow().length;
  const degreeLabel = (d) => (st.chromatic ? CHROM_LABEL[d - 1] : String(d));
  const degreeSol = (d) => SOLFEGE[(d - 1) % 7];
  // Funktionsname der Stufe in der aktuellen Sprache (Tonika/Tonic …)
  const degreeName = (d) => {
    if (st.chromatic) return '';
    const list = (typeof DEGREE_NAMES !== 'undefined' && DEGREE_NAMES[lang()]) ? DEGREE_NAMES[lang()] : [];
    return list[d - 1] || '';
  };
  // Untertitel der Stufe: Funktionsname, bei Chromatik das Solfège
  const degreeSub = (d) => degreeName(d) || degreeSol(d);
  const degreeMidi = (d) => TONIC + semisNow()[d - 1];
  const statKey = (d) => `${st.chromatic ? 'chrom' : st.scale}:${d}`;

  function cadenceChords() {
    const sc = SCALES[st.scale].semis;
    const i = [0, sc[2], sc[4]];
    const iv = [sc[3], sc[5], 12];
    const V = [sc[4], sc[6], 14]; // Dur-Terz auf der 5: Leitton zur Tonika
    const map = (ch) => ch.map((s) => TONIC + s);
    const last = [...map(i), TONIC - 12]; // Bass erdet die Tonika
    return st.cadence === 'short' ? [map(V), last] : [map(i), map(iv), map(V), last];
  }

  /* ---------------------------------------------------------- audio -- */
  function playQuestion() {
    clearTimers();
    if (!round.queue.length) return;
    const chords = cadenceChords();
    const note = degreeMidi(round.cur);
    const perChord = st.cadence === 'short' ? 0.7 : 0.58;
    round.playing = true;
    round.answered = false;
    const t = AudioEngine.fetQuestion(chords, perChord, note, 1.15);
    showStatus(L('listen'), 'muted');
    later(() => {
      round.playing = false;
      if (st.mode === 'learn') {
        showStatus(`${L('wasDegree')} ${degreeLabel(round.cur)} (${degreeSub(round.cur)}) ${TENDENCY[round.cur] || ''}`, 'hint');
      } else if (st.mode === 'sing') {
        showStatus(`${L('singDo')} ${degreeLabel(round.cur)} (${degreeSub(round.cur)}) ${TENDENCY[round.cur] || ''}`, 'ask');
      } else {
        showStatus(L('askQuestion'), 'ask');
      }
      renderQuestionCard();
      if (st.mode !== 'sing') setAnswerEnabled(true);
    }, t.noteStart * 1000 + 120);
  }

  function resolveAnswer() {
    AudioEngine.playResolve(degreeMidi(round.cur), TONIC, { dur: 0.42 });
  }

  /* ---------------------------------------------------------- round -- */
  function buildQueue() {
    const pool = st.degrees.slice();
    const q = [];
    let prev = 0;
    for (let i = 0; i < st.per; i++) {
      let d = pool[Math.floor(Math.random() * pool.length)];
      if (pool.length > 1) {
        let guard = 0;
        while (d === prev && guard++ < 20) d = pool[Math.floor(Math.random() * pool.length)];
      }
      q.push(d);
      prev = d;
    }
    return q;
  }

  function startRound() {
    if (st.degrees.length < 2) { showStatus(L('needDegrees'), 'bad'); return; }
    round.queue = buildQueue();
    round.idx = 0;
    round.score = 0;
    round.answered = false;
    st.rounds += 1;
    saveState();
    advance();
  }

  function askNext() {
    if (round.idx >= round.queue.length) return finishRound();
    round.cur = round.queue[round.idx];
    playQuestion();
    renderRoundBar();
  }

  function advance() {
    clearTimers();
    if (!round.queue.length || round.idx >= round.queue.length) return finishRound();
    askNext();
  }

  function finishRound() {
    round.playing = false;
    const box = document.getElementById('fetFeedback');
    if (box && round.queue.length) {
      const pct = Math.round((round.score / round.queue.length) * 100);
      box.className = 'feedback ' + (pct >= 70 ? 'ok' : 'bad');
      box.innerHTML = `<div class="fb-title">${L('roundDone')}</div>
        <div class="big-score">${round.score} / ${round.queue.length} · ${pct}%</div>
        <div class="muted" style="margin-top:6px">${L('best')}: ${st.best}</div>`;
    }
    renderChart();
    renderRoundBar();
  }

  function registerResult(ok) {
    if (ok) {
      round.score += 1;
      st.streak = (st.streak || 0) + 1;
      if (st.streak > (st.best || 0)) st.best = st.streak;
    } else {
      st.streak = 0;
    }
    const k = statKey(round.cur);
    if (!st.stats[k]) st.stats[k] = { n: 0, ok: 0 };
    st.stats[k].n += 1;
    if (ok) st.stats[k].ok += 1;
    saveState();
  }

  function feedback(ok) {
    const box = document.getElementById('fetFeedback');
    if (!box) return;
    box.className = 'feedback ' + (ok ? 'ok' : 'bad');
    box.innerHTML = `<div class="fb-title">${ok ? '✓ ' + L('correct') : '✕ ' + L('wrong')}</div>
      <div>${L('wasDegree')} <strong>${degreeLabel(round.cur)} (${degreeSub(round.cur)})</strong> ${TENDENCY[round.cur] || ''} — ${L('resolves')}</div>`;
  }

  function answer(given) {
    if (round.playing || round.answered || !round.queue.length) return;
    if (round.idx >= round.queue.length) return;
    round.answered = true;
    const ok = given === round.cur;
    registerResult(ok);
    feedback(ok);
    resolveAnswer();
    round.idx += 1;
    renderChart();
    renderRoundBar();
    later(advance, ok ? 1700 : 2400);
  }

  // Sing-Modus: Selbsteinschätzung nach dem Vergleichston
  function singSelf(ok) {
    if (round.answered || !round.queue.length) return;
    if (round.idx >= round.queue.length) return;
    round.answered = true;
    registerResult(ok);
    feedback(ok);
    resolveAnswer();
    round.idx += 1;
    renderChart();
    renderRoundBar();
    later(advance, 1500);
  }

  /* ---------------------------------------------------------- render -- */
  function showStatus(text, kind) {
    const el = document.getElementById('fetStatus');
    if (!el) return;
    el.textContent = text;
    el.className = 'fet-status ' + (kind || '');
  }

  function renderRoundBar() {
    const bar = document.getElementById('fetRoundBar');
    const cnt = document.getElementById('fetRoundCount');
    const sc = document.getElementById('fetRoundScore');
    const startBtn = document.getElementById('fetStart');
    if (!bar) return;
    const total = round.queue.length || st.per;
    const active = round.queue.length > 0 && round.idx < round.queue.length;
    bar.querySelector('i').style.width = `${(round.idx / total) * 100}%`;
    if (cnt) cnt.textContent = active ? `${Math.min(round.idx + 1, total)}/${total}` : `0/${total}`;
    if (sc) sc.textContent = `${L('score')}: ${round.score} · ${L('streak')}: ${st.streak} · ${L('best')}: ${st.best}`;
    if (startBtn) startBtn.textContent = !active ? L('start') : (round.answered ? L('next') : L('again'));
  }

  function renderQuestionCard() {
    const card = document.getElementById('fetQuestion');
    if (!card) return;
    if (st.mode !== 'sing') { card.innerHTML = ''; return; }
    card.innerHTML = `
      <div class="sing-card">
        <div class="sing-target">${L('singDo')} <strong>${degreeLabel(round.cur)} (${degreeSub(round.cur)})</strong></div>
        <div class="sing-actions">
          <button class="ghost" id="fetCompare">${L('compareBtn')}</button>
          <button class="primary" id="fetHit">${L('hitBtn')}</button>
          <button class="ghost" id="fetMiss">${L('missBtn')}</button>
        </div>
        <div class="muted" style="font-size:12.5px;margin-top:8px">${L('resolves')}</div>
      </div>`;
    card.querySelector('#fetCompare').onclick = () => {
      AudioEngine.playChord([degreeMidi(round.cur), TONIC], { dur: 1.0 });
    };
    card.querySelector('#fetHit').onclick = () => singSelf(true);
    card.querySelector('#fetMiss').onclick = () => singSelf(false);
  }

  function statOf(d) {
    const s = st.stats[statKey(d)] || { n: 0, ok: 0 };
    return { n: s.n, ok: s.ok, pct: s.n ? Math.round((s.ok / s.n) * 100) : null };
  }

  function renderChart() {
    const box = document.getElementById('fetChart');
    const sum = document.getElementById('fetSummary');
    const foot = document.getElementById('fetFooter');
    if (foot) foot.textContent = `${L('rounds')}: ${st.rounds} · ${L('best')}: ${st.best}`;
    if (!box) return;
    const degs = st.degrees.slice().sort((a, b) => a - b);
    const rows = degs.map((d) => {
      const s = statOf(d);
      const pct = s.pct === null ? 0 : s.pct;
      const cls = s.pct === null ? 'none' : pct >= 80 ? 'good' : pct >= 50 ? 'mid' : 'low';
      return `<div class="chart-row">
          <span class="chart-label">${degreeLabel(d)}<small>${degreeSub(d)}</small></span>
          <span class="chart-track"><i class="chart-bar ${cls}" style="width:${pct}%"></i></span>
          <span class="chart-val">${s.pct === null ? '—' : s.pct + ' %'}${s.n ? ` <small>${s.n}${L('timesX')}</small>` : ''}</span>
        </div>`;
    }).join('');
    box.innerHTML = rows || `<div class="muted" style="font-size:13px">${L('chartEmpty')}</div>`;

    if (!sum) return;
    const withData = degs.map((d) => Object.assign({ d }, statOf(d))).filter((x) => x.n >= 3);
    if (!withData.length) {
      const anyData = degs.some((d) => statOf(d).n > 0);
      sum.innerHTML = `<span class="muted" style="font-size:12.5px">${anyData ? L('moreData') : L('chartEmpty')}</span>`;
      return;
    }
    const fmt = (list) => (list.length
      ? list.map((x) => `${degreeLabel(x.d)}${degreeName(x.d) ? ' ' + degreeName(x.d) : ''} (${x.pct} %)`).join(' · ')
      : L('none'));
    const sorted = withData.slice().sort((a, b) => b.pct - a.pct);
    const strong = sorted.filter((x) => x.pct >= 70).slice(0, 3);
    const weak = sorted.slice().reverse().filter((x) => x.pct < 70).slice(0, 3);
    sum.innerHTML = `
      <div class="chart-sum"><span class="pill good">${L('strengths')}</span><span>${fmt(strong)}</span></div>
      <div class="chart-sum"><span class="pill low">${L('weaknesses')}</span><span>${fmt(weak)}</span></div>`;
  }

  function chip(label, active, onClick) {
    const b = document.createElement('button');
    b.className = 'chip' + (active ? ' on' : '');
    b.textContent = label;
    b.onclick = onClick;
    return b;
  }

  function seg(options, current, onPick) {
    const wrap = document.createElement('div');
    wrap.className = 'seg';
    options.forEach((o) => {
      const b = document.createElement('button');
      b.textContent = o.label;
      if (o.title) b.title = o.title;
      if (o.value === current) b.classList.add('on');
      b.onclick = () => { onPick(o.value); render(); };
      wrap.appendChild(b);
    });
    return wrap;
  }

  function render() {
    const root = document.getElementById('fetRoot');
    if (!root) return;

    const modeHint = st.mode === 'learn' ? L('modeLearnHint') : st.mode === 'sing' ? L('modeSingHint') : L('modeQuizHint');

    root.innerHTML = `
      <h1>${L('title')}</h1>
      <p class="lead">${L('sub')}</p>

      <div class="card">
        <h3 style="margin-top:0">${L('settings')}</h3>
        <div class="fet-row"><span>${L('mode')}</span>
          <div><div id="segMode"></div><div class="demo-note">${modeHint}</div></div></div>
        <div class="fet-row"><span>${L('scale')}</span><div id="scaleWrap"></div></div>
        <div class="fet-row"><span>${L('chroma')}</span>
          <div><label class="switch"><input type="checkbox" id="chromaToggle" ${st.chromatic ? 'checked' : ''}><span></span></label>
          <div class="demo-note">${L('chromaHint')}</div></div></div>
        <div class="fet-row"><span>${L('cadence')}</span><div id="segCad"></div></div>
        <div class="fet-row"><span>${L('per')}</span><div id="segPer"></div></div>
        <div class="fet-row" style="align-items:flex-start"><span>${L('degrees')}</span>
          <div><div id="degChips" class="chips"></div><div class="demo-note">${L('degreesHint')}</div></div></div>
      </div>

      <div class="demo-trigger">
        <button class="primary" id="fetStart">${L('start')}</button>
        <span class="fet-status" id="fetStatus"></span>
      </div>

      <div class="card">
        <div class="drill-head">
          <div class="drill-q">${st.mode === 'sing' ? L('singQuestion') : L('askQuestion')}</div>
          <span class="muted" id="fetRoundCount">0/${st.per}</span>
        </div>
        <div class="progress drill-bar" id="fetRoundBar"><i></i></div>
        <div id="fetQuestion"></div>
        <div class="fet-grid ${st.chromatic ? 'n12' : 'n7'}" id="degButtons"></div>
        <div class="muted" id="fetRoundScore" style="font-size:12px;margin-top:8px"></div>
        <div id="fetFeedback" style="margin-top:14px"></div>
      </div>

      <h3>${L('chart')}</h3>
      <div class="card chart-card">
        <div class="chart" id="fetChart"></div>
        <div class="chart-summary" id="fetSummary"></div>
        <div class="transport" style="margin-top:12px">
          <button class="ghost small" id="fetReset">${L('resetStats')}</button>
          <span class="muted" id="fetFooter">${L('rounds')}: ${st.rounds} · ${L('best')}: ${st.best}</span>
        </div>
      </div>

      <p class="demo-note">${L('credit')}</p>
    `;

    root.querySelector('#segMode').appendChild(seg(
      [{ label: L('modeLearn'), value: 'learn' },
       { label: L('modeQuiz'), value: 'quiz' },
       { label: L('modeSing'), value: 'sing' }],
      st.mode, (v) => { st.mode = v; saveState(); }));

    const sel = document.createElement('select');
    sel.className = 'scale-select';
    Object.keys(SCALES).forEach((k) => {
      const o = document.createElement('option');
      o.value = k;
      o.textContent = SCALES[k][lang()] || SCALES[k].de;
      if (k === st.scale) o.selected = true;
      sel.appendChild(o);
    });
    sel.onchange = () => {
      st.scale = sel.value;
      const max = maxDegree();
      st.degrees = st.degrees.filter((d) => d <= max);
      if (st.degrees.length < 2) st.degrees = [1, 3, 5].filter((d) => d <= max);
      saveState();
      render();
    };
    root.querySelector('#scaleWrap').appendChild(sel);

    const ct = root.querySelector('#chromaToggle');
    ct.onchange = () => {
      st.chromatic = ct.checked;
      const max = maxDegree();
      st.degrees = st.degrees.filter((d) => d <= max);
      if (st.degrees.length < 2) st.degrees = [1, 3, 5].filter((d) => d <= max);
      saveState();
      render();
    };

    root.querySelector('#segCad').appendChild(seg(
      [{ label: L('cadenceShort'), value: 'short' }, { label: L('cadenceLong'), value: 'long' }],
      st.cadence, (v) => { st.cadence = v; saveState(); }));
    root.querySelector('#segPer').appendChild(seg(
      [{ label: '10', value: 10 }, { label: '20', value: 20 }],
      st.per, (v) => { st.per = v; saveState(); }));

    const chips = root.querySelector('#degChips');
    const max = maxDegree();
    for (let d = 1; d <= max; d++) {
      chips.appendChild(chip(`${degreeLabel(d)} ${degreeSub(d)}`, st.degrees.includes(d), () => {
        if (st.degrees.includes(d)) st.degrees = st.degrees.filter((x) => x !== d);
        else st.degrees = st.degrees.concat(d).sort((a, b) => a - b);
        saveState();
        render();
      }));
    }

    const grid = root.querySelector('#degButtons');
    grid.style.display = st.mode === 'sing' ? 'none' : '';
    for (let d = 1; d <= max; d++) {
      const b = document.createElement('button');
      b.className = 'fet-btn' + (st.degrees.includes(d) ? '' : ' off');
      b.innerHTML = `<span class="fet-num">${degreeLabel(d)}</span><span class="fet-nm">${degreeSub(d)}</span>` +
        (st.chromatic ? '' : `<span class="fet-tend">${TENDENCY[d] || ''}</span>`);
      b.disabled = true;
      b.onclick = () => answer(d);
      grid.appendChild(b);
    }

    root.querySelector('#fetStart').onclick = () => {
      const active = round.queue.length > 0 && round.idx < round.queue.length;
      if (!active) { startRound(); return; }
      if (!round.answered) { playQuestion(); return; }   // Kadenz + Ton nochmal hören
      advance();
    };

    const reset = root.querySelector('#fetReset');
    if (reset) reset.onclick = () => {
      st.stats = {}; st.streak = 0; st.best = 0; st.rounds = 0;
      saveState(); render();
    };

    renderRoundBar();
    renderChart();
    setAnswerEnabled(round.queue.length > 0 && round.idx < round.queue.length);
    if (round.queue.length && round.idx < round.queue.length && !round.answered) renderQuestionCard();
  }

  function setAnswerEnabled(on) {
    document.querySelectorAll('.fet-btn').forEach((b) => { b.disabled = !on; });
  }

  window.renderTrainerView = function () {
    const box = document.createElement('div');
    box.className = 'trainer';
    box.id = 'fetRoot';
    // erst einhängen, dann füllen (render() greift per ID)
    setTimeout(() => render(), 0);
    return box;
  };

  window.__stopTrainer = function () {
    clearTimers();
    round.playing = false;
  };
})();
