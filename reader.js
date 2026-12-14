// Ploger Method — Vorlese-Modus
// Liest ausschließlich Volltext-Sätze des aktuellen Kapitels vor (keine Buttons,
// Tabellen, Quizfragen). Stimme = System-Stimme (Web Speech API), also ohne
// API-Key, ohne Kosten, offline. Stimmenwahl + Tempo bleiben gespeichert.
(function () {
  'use strict';

  const KEY = 'pm.tts';
  const synth = window.speechSynthesis;

  const lang = () => (window.PM && window.PM.lang ? window.PM.lang() : 'de');

  const TXT = {
    de: {
      btn: 'Vorlesen',
      title: 'Vorlese-Modus',
      voice: 'Stimme',
      rate: 'Tempo',
      play: '▶ Vorlesen',
      pause: '❚❚ Pause',
      resume: '▶ Weiter',
      stop: '■ Stop',
      prev: '−1 Satz',
      next: '+1 Satz',
      sentence: 'Satz',
      of: 'von',
      chapters: 'Kapitel',
      autoNext: 'automatisch weiter',
      nextChapter: 'Weiter mit',
      done: 'Kapitel fertig',
      noVoice: 'Keine Systemstimme gefunden.',
      hint: 'Deine Stimme kommt vom Gerät. Am iPhone klingen „Premium“-Stimmen deutlich natürlicher: Einstellungen → Bedienungshilfen → Gesprochene Inhalte → Stimmen.',
      unavailable: 'Dieses Gerät unterstützt keine Sprachausgabe.',
      voiceAuto: 'Automatisch (beste Stimme)',
      speed: '×'
    },
    en: {
      btn: 'Read aloud',
      title: 'Reading mode',
      voice: 'Voice',
      rate: 'Speed',
      play: '▶ Read',
      pause: '❚❚ Pause',
      resume: '▶ Resume',
      stop: '■ Stop',
      prev: '−1 sentence',
      next: '+1 sentence',
      sentence: 'Sentence',
      of: 'of',
      chapters: 'chapters',
      autoNext: 'continue automatically',
      nextChapter: 'Continue with',
      done: 'Chapter finished',
      noVoice: 'No system voice found.',
      hint: 'The voice comes from your device. On iPhone the “Premium” voices sound far more natural: Settings → Accessibility → Spoken Content → Voices.',
      unavailable: 'This device does not support speech output.',
      voiceAuto: 'Automatic (best voice)',
      speed: '×'
    }
  };
  const T = () => TXT[lang()];

  /* -------------------------------------------------- Zustand --------- */
  const loadPrefs = () => {
    try { return Object.assign({ voice: '', rate: 1 }, JSON.parse(localStorage.getItem(KEY) || '{}')); }
    catch (e) { return { voice: '', rate: 1 }; }
  };
  const prefs = loadPrefs();
  const savePrefs = () => {
    try { localStorage.setItem(KEY, JSON.stringify({ voice: prefs.voice, rate: prefs.rate })); }
    catch (e) { /* egal */ }
  };

  /* ------------------------------------------------ Stimmenwahl ------- */
  // Roboter-/Spaßstimmen aussortieren, „Premium/Enhanced/Siri“ nach oben
  const ROBOTIC = /(albert|bad news|bells|boing|bubbles|cellos|jester|organ|superstar|trinoids|whisper|wobble|zarvox|grandma|grandpa|rocko|sandy|shelley|reed|bahh|deranged|hysterical|bruce|fred|ralph|junior|kathy|agnes|princess|pipe organ)/i;
  const PREMIUM = /(premium|enhanced|erweitert|siri|neural|natural|hochwertig)/i;

  let voicesCache = [];

  function voices() {
    if (!synth) return [];
    const all = synth.getVoices() || [];
    if (!all.length) return voicesCache;
    voicesCache = all;
    return all;
  }

  function voiceScore(v, want) {
    let s = 0;
    const n = v.name || '';
    if ((v.lang || '').toLowerCase().indexOf(want) === 0) s += 100;
    else if ((v.lang || '').toLowerCase().indexOf(want.split('-')[0]) === 0) s += 60;
    if (PREMIUM.test(n)) s += 40;
    if (ROBOTIC.test(n)) s -= 80;
    if (v.localService) s += 10;
    // Apples neuere, deutlich natürlichere Stimmen bevorzugen
    if (/^(flo|eddy|reed|sandy|kathy|nathan|joelle|noelle|tom|zoe)\b/i.test(n)) s += 30;
    if (/^(anna|petra|markus|yannick|samantha|alex|daniel|karen|moira|serena)$/i.test(n)) s += 12;
    return s;
  }

  function voicesForLang() {
    const want = lang() === 'de' ? 'de' : 'en';
    return voices()
      .filter((v) => (v.lang || '').toLowerCase().indexOf(want) === 0)
      .sort((a, b) => voiceScore(b, want) - voiceScore(a, want));
  }

  function pickVoice() {
    const list = voicesForLang();
    if (!list.length) return null;
    if (prefs.voice) {
      const hit = list.find((v) => v.name === prefs.voice);
      if (hit) return hit;
    }
    return list[0];
  }

  /* ------------------------------------------ Sätze aus dem Kapitel --- */
  const BLOCK = 'p, li, dd, blockquote, .lead';
  const SKIP_SEL = '.quiz-card, .trainer, .random-card, .glossary, .demo-trigger, .transport, .state-actions, table, .rnd-log, .gpop, script, style, button, .fet-root';

  let items = [];      // { el, text, sentEl }
  let idx = -1;
  let playing = false;
  let paused = false;
  let currentUtt = null;
  let wakeLock = null;
  let audioEl = null;
  let cloudError = null;
  let rootEl = null;
  let chapter = null;
  let autoNext = true;

  function splitSentences(text) {
    const clean = String(text).replace(/\s+/g, ' ').trim();
    if (!clean) return [];
    // Grobe, aber robuste Satztrennung inkl. Abkürzungen/„…“
    const parts = clean.split(/(?<=[.!?…])\s+(?=[A-ZÄÖÜ„"'’(])/);
    const out = [];
    let buf = '';
    parts.forEach((p) => {
      buf = buf ? buf + ' ' + p : p;
      if (buf.length >= 28 || /[.!?…]$/.test(buf)) { out.push(buf.trim()); buf = ''; }
    });
    if (buf.trim()) out.push(buf.trim());
    return out.filter((s) => s.replace(/[^\p{L}]/gu, '').length > 8);
  }

  function wrapTextNode(node) {
    const sentences = splitSentences(node.nodeValue);
    if (!sentences.length) return [];
    const frag = document.createDocumentFragment();
    const made = [];
    sentences.forEach((s) => {
      const span = document.createElement('span');
      span.className = 'tts-sent';
      span.textContent = s + ' ';
      frag.appendChild(span);
      made.push({ el: span, text: s });
    });
    node.parentNode.replaceChild(frag, node);
    return made;
  }

  function extract(view) {
    const list = [];
    const blocks = Array.from(view.querySelectorAll(BLOCK));
    blocks.forEach((block) => {
      if (block.closest(SKIP_SEL)) return;
      // Block mit eigenem Markup (strong/em/links) → als ein Stück lesen
      const hasElements = Array.from(block.childNodes).some((n) => n.nodeType === 1);
      if (hasElements) {
        const text = block.textContent.replace(/\s+/g, ' ').trim();
        const sentences = splitSentences(text);
        if (sentences.length) {
          block.classList.add('tts-block');
          list.push({ el: block, text: sentences.join(' ') });
        }
        return;
      }
      // Reiner Text → satzweise markieren
      Array.from(block.childNodes).forEach((n) => {
        if (n.nodeType === 3) list.push(...wrapTextNode(n));
      });
    });
    return list;
  }

  /* -------------------------------------------------- Wiedergabe ------ */
  function chunk(text) {
    if (text.length <= 180) return [text];
    const parts = text.split(/(?<=[,;:])\s+/);
    const out = [];
    let buf = '';
    parts.forEach((p) => {
      if ((buf + ' ' + p).trim().length > 180) { if (buf) out.push(buf.trim()); buf = p; }
      else buf = buf ? buf + ' ' + p : p;
    });
    if (buf.trim()) out.push(buf.trim());
    return out;
  }

  function highlight(i) {
    items.forEach((it, k) => {
      it.el.classList.toggle('tts-now', k === i);
    });
    updateUI();   // Zähler mitziehen
    const cur = items[i];
    if (!cur) return;
    const scroller = document.getElementById('main');
    if (!scroller) return;
    const r = cur.el.getBoundingClientRect();
    const inView = r.top > 70 && r.bottom < window.innerHeight - 120;
    if (!inView) {
      const top = r.top + scroller.scrollTop - 140;
      scroller.scrollTop = Math.max(0, top);
    }
  }

  function updateUI() {
    const bar = document.getElementById('ttsBar');
    if (!bar) return;
    const btnPlay = bar.querySelector('#ttsPlay');
    btnPlay.textContent = !playing && !paused ? T().play : (paused ? T().resume : T().pause);
    bar.querySelector('#ttsCount').textContent = items.length
      ? `${T().sentence} ${Math.max(1, idx + 1)} ${T().of} ${items.length}`
      : '—';
    bar.classList.toggle('paused', paused);
    bar.classList.toggle('playing', playing && !paused);

    const eng = bar.querySelector('#ttsEngine');
    const vBtn = bar.querySelector('#ttsVoiceBtn');
    const cloud = !!(window.PMCloud && window.PMCloud.configured() && !cloudError);
    if (eng) {
      if (cloud) eng.textContent = '☁ ' + window.PMCloud.label();
      else {
        const v = pickVoice();
        eng.textContent = v ? '⌂ ' + v.name : '';
      }
      eng.title = cloudError && window.PMCloud && window.PMCloud.configured()
        ? 'Cloud-Fehler: ' + cloudError : '';
    }
    if (vBtn) vBtn.textContent = cloud ? 'Stimme wechseln' : 'Cloud-Stimme einrichten';
    const openBtn = document.getElementById('ttsOpen');
    if (openBtn) openBtn.classList.toggle('active', playing || paused);
  }

  function cloudReady() {
    return !!(window.PMCloud && window.PMCloud.configured() && !cloudError);
  }

  function systemSpeak(text, done) {
    const voice = pickVoice();
    const u = new SpeechSynthesisUtterance(text);
    if (voice) u.voice = voice;
    u.lang = voice ? voice.lang : (lang() === 'de' ? 'de-DE' : 'en-US');
    u.rate = Number(prefs.rate) || 1;
    u.pitch = 1;
    currentUtt = u;
    u.onend = () => { if (playing) done(); };
    u.onerror = (e) => {
      if (e && (e.error === 'interrupted' || e.error === 'canceled')) return;
      if (playing) done();
    };
    synth.speak(u);
  }

  function cloudSpeak(text, done) {
    window.PMCloud.audioFor(text, prefs.rate).then((url) => {
      if (!playing) return;
      if (!audioEl) {
        audioEl = new Audio();
        audioEl.preload = 'auto';
        audioEl.crossOrigin = 'anonymous';
      }
      audioEl.pause();
      audioEl.src = url;
      let started = false;
      let watch = null;
      const clearWatch = () => { if (watch) { clearTimeout(watch); watch = null; } };
      audioEl.onplaying = () => { started = true; clearWatch(); };
      audioEl.onended = () => { clearWatch(); if (playing) done(); };
      audioEl.onerror = () => { clearWatch(); cloudError = 'audio'; systemSpeak(text, done); };
      const p = audioEl.play();
      if (p && p.catch) p.catch(() => { clearWatch(); systemSpeak(text, done); });
      // Sicherheitsnetz: startet die Cloud-Datei nicht, Systemstimme nutzen
      watch = setTimeout(() => {
        if (!started && audioEl && audioEl.currentTime === 0 && audioEl.readyState < 2) {
          audioEl.pause();
          systemSpeak(text, done);
        }
      }, 2200);
      const nx = items[idx + 1];
      if (nx) window.PMCloud.prefetch(nx.text, prefs.rate);
    }).catch((err) => {
      cloudError = err && err.message ? err.message : 'cloud';
      if (window.PMCloud && window.PMCloud._refreshUI) window.PMCloud._refreshUI();
      updateUI();
      systemSpeak(text, done);
    });
  }

  function speakCurrent() {
    const item = items[idx];
    if (!item) return finishChapter();
    const parts = chunk(item.text);
    let pi = 0;

    const step = () => {
      if (!playing) return;
      const text = parts[pi];
      const next = () => {
        if (!playing) return;
        pi += 1;
        if (pi < parts.length) { step(); return; }
        idx += 1;
        if (idx >= items.length) { finishChapter(); return; }
        highlight(idx);
        speakCurrent();
      };
      if (cloudReady()) cloudSpeak(text, next);
      else if (synth) systemSpeak(text, next);
      else next();
    };
    step();
  }

  function play() {
    if (!synth || !items.length) return;
    if (paused) {
      paused = false; playing = true; updateUI(); keepAwake(true);
      if (audioEl && audioEl.src && audioEl.currentTime > 0) {
        const p = audioEl.play();
        if (p && p.catch) p.catch(() => speakCurrent());
      } else speakCurrent();
      return;
    }
    if (playing) { pause(); return; }
    playing = true;
    paused = false;
    if (idx < 0) idx = 0;
    highlight(idx);
    updateUI();
    keepAwake(true);
    updateMediaSession();
    speakCurrent();
  }

  function pause() {
    playing = false;
    paused = true;
    if (audioEl && !audioEl.paused) {
      audioEl.pause();            // echte Pause, Resume macht an gleicher Stelle weiter
    } else if (synth) {
      try { synth.cancel(); } catch (e) { /* egal */ }
    }
    keepAwake(false);
    updateUI();
  }

  function stop() {
    if (audioEl) { try { audioEl.pause(); audioEl.removeAttribute('src'); audioEl.load(); } catch (e) { /* egal */ } }
    if (synth) { try { synth.cancel(); } catch (e) { /* egal */ } }
    playing = false;
    paused = false;
    currentUtt = null;
    keepAwake(false);
    items.forEach((it) => it.el.classList.remove('tts-now'));
    updateUI();
  }

  function jump(delta) {
    if (!items.length) return;
    const wasPlaying = playing;
    if (audioEl) { try { audioEl.pause(); } catch (e) { /* egal */ } }
    try { synth.cancel(); } catch (e) { /* egal */ }
    idx = Math.min(items.length - 1, Math.max(0, idx + delta));
    highlight(idx);
    if (wasPlaying) { playing = true; speakCurrent(); } else updateUI();
  }

  function finishChapter() {
    playing = false;
    paused = false;
    keepAwake(false);
    items.forEach((it) => it.el.classList.remove('tts-now'));
    updateUI();
    const bar = document.getElementById('ttsBar');
    if (!bar) return;
    if (autoNext && window.PM && window.PM.nextChapter) {
      const nextId = window.PM.nextChapter(chapter.id);
      if (nextId) {
        bar.querySelector('#ttsCount').textContent = `${T().nextChapter} …`;
        setTimeout(() => {
          window.PM.route(nextId);
          setTimeout(() => { if (items.length) play(); }, 700);
        }, 900);
        return;
      }
    }
    bar.querySelector('#ttsCount').textContent = T().done;
  }

  function updateMediaSession() {
    try {
      if (!('mediaSession' in navigator)) return;
      const title = chapter && chapter.title
        ? (window.PM && window.PM.tx ? window.PM.tx(chapter.title) : chapter.id) : 'Ploger Method';
      navigator.mediaSession.metadata = new MediaMetadata({
        title: title,
        artist: 'Ploger Method',
        album: 'Hören in Echtzeit'
      });
      navigator.mediaSession.setActionHandler('pause', () => pause());
      navigator.mediaSession.setActionHandler('play', () => play());
      navigator.mediaSession.setActionHandler('stop', () => stop());
      navigator.mediaSession.setActionHandler('nexttrack', () => jump(1));
      navigator.mediaSession.setActionHandler('previoustrack', () => jump(-1));
    } catch (e) { /* nicht überall vorhanden */ }
  }

  /* -------------------------------------------------- Wake Lock ------- */
  async function keepAwake(on) {
    try {
      if (on && 'wakeLock' in navigator && !wakeLock) {
        wakeLock = await navigator.wakeLock.request('screen');
        wakeLock.addEventListener('release', () => { wakeLock = null; });
      } else if (!on && wakeLock) {
        await wakeLock.release();
        wakeLock = null;
      }
    } catch (e) { /* nicht schlimm */ }
  }

  /* -------------------------------------------------- Aufbau ---------- */
  function buildBar() {
    if (document.getElementById('ttsBar')) return document.getElementById('ttsBar');
    const bar = document.createElement('div');
    bar.id = 'ttsBar';
    bar.className = 'tts-bar';
    bar.innerHTML = `
      <div class="tts-top">
        <span class="tts-count" id="ttsCount">—</span>
        <span class="tts-engine" id="ttsEngine"></span>
        <button class="tts-x" id="ttsClose" aria-label="Schließen">✕</button>
      </div>
      <div class="tts-controls">
        <button class="ghost small" id="ttsPrev">⏮</button>
        <button class="primary" id="ttsPlay">${T().play}</button>
        <button class="ghost small" id="ttsNext">⏭</button>
        <button class="ghost small" id="ttsStop">■</button>
      </div>
      <div class="tts-rows">
        <label class="tts-row">
          <span>${T().voice}</span>
          <select id="ttsVoice"></select>
        </label>
        <label class="tts-row">
          <span>${T().rate}</span>
          <input type="range" id="ttsRate" min="0.7" max="1.5" step="0.05" value="${prefs.rate}">
          <b id="ttsRateVal">${Number(prefs.rate).toFixed(2)}${T().speed}</b>
        </label>
        <label class="tts-row">
          <span></span>
          <button class="ghost small" id="ttsVoiceBtn" type="button"></button>
        </label>
        <label class="tts-row tts-check">
          <input type="checkbox" id="ttsAutoNext" ${autoNext ? 'checked' : ''}>
          <span>${T().autoNext} (${T().chapters})</span>
        </label>
      </div>
      <div class="tts-hint">${T().hint}</div>`;
    document.body.appendChild(bar);

    bar.querySelector('#ttsClose').onclick = () => {
      stop();
      bar.classList.remove('on');
      document.body.classList.remove('tts-active');
    };
    bar.querySelector('#ttsPlay').onclick = () => play();
    bar.querySelector('#ttsStop').onclick = () => { stop(); };
    bar.querySelector('#ttsPrev').onclick = () => jump(-1);
    bar.querySelector('#ttsNext').onclick = () => jump(1);
    bar.querySelector('#ttsAutoNext').onchange = (e) => { autoNext = e.target.checked; };
    bar.querySelector('#ttsVoiceBtn').onclick = () => {
      const s2 = document.getElementById('btnSettings');
      if (s2) s2.click();
      setTimeout(() => {
        const f = document.getElementById('cloudField');
        if (f) f.scrollIntoView({ block: 'center' });
      }, 200);
    };

    const sel = bar.querySelector('#ttsVoice');
    const list = voicesForLang();
    const auto = document.createElement('option');
    auto.value = '';
    auto.textContent = T().voiceAuto;
    sel.appendChild(auto);
    list.forEach((v) => {
      const o = document.createElement('option');
      o.value = v.name;
      o.textContent = `${v.name} · ${v.lang}${PREMIUM.test(v.name) ? ' ★' : ''}`;
      if (prefs.voice === v.name) o.selected = true;
      sel.appendChild(o);
    });
    if (!list.length) {
      sel.innerHTML = `<option>${T().noVoice}</option>`;
    }
    sel.onchange = () => { prefs.voice = sel.value; savePrefs(); };

    const rate = bar.querySelector('#ttsRate');
    rate.oninput = () => {
      prefs.rate = Number(rate.value);
      bar.querySelector('#ttsRateVal').textContent = prefs.rate.toFixed(2) + T().speed;
      savePrefs();
    };
    return bar;
  }

  function openBar() {
    const bar = buildBar();
    const sel = bar.querySelector('#ttsVoice');
    if (sel && sel.options.length <= 1) {
      // Stimmen können spät kommen (Safari)
      setTimeout(() => {
        if (sel.options.length <= 1) buildVoiceOptions(sel);
      }, 400);
    }
    bar.classList.add('on');
    document.body.classList.add('tts-active');
    updateUI();
  }

  function buildVoiceOptions(sel) {
    sel.innerHTML = '';
    const auto = document.createElement('option');
    auto.value = '';
    auto.textContent = T().voiceAuto;
    sel.appendChild(auto);
    voicesForLang().forEach((v) => {
      const o = document.createElement('option');
      o.value = v.name;
      o.textContent = `${v.name} · ${v.lang}${PREMIUM.test(v.name) ? ' ★' : ''}`;
      if (prefs.voice === v.name) o.selected = true;
      sel.appendChild(o);
    });
  }

  /* -------------------------------------------------- API ------------- */
  function prepare(view, ch) {
    stop();
    rootEl = view;
    chapter = ch || chapter;
    idx = -1;
    items = [];
    if (!view || !synth) return 0;
    items = extract(view);

    // Vorlese-Knopf im Kapitel
    const host = view.querySelector('.demo-trigger') || view;
    if (host && !view.querySelector('#ttsOpen')) {
      const btn = document.createElement('button');
      btn.className = 'ghost tts-open';
      btn.id = 'ttsOpen';
      btn.innerHTML = `🎧 ${T().btn}`;
      btn.onclick = () => {
        openBar();
        if (!items.length) {
          const c = document.getElementById('ttsCount');
          if (c) c.textContent = '—';
        }
      };
      if (host.classList && host.classList.contains('demo-trigger')) host.appendChild(btn);
      else view.insertBefore(btn, view.firstChild);
    }
    updateUI();
    return items.length;
  }

  window.PMReader = {
    prepare: prepare,
    play: play,
    pause: pause,
    stop: stop,
    open: openBar,
    count: () => items.length,
    current: () => (items[idx] ? items[idx].text : ''),
    available: () => !!synth,
    voices: voicesForLang,
    refreshVoices: () => {
      const sel = document.getElementById('ttsVoice');
      if (sel) buildVoiceOptions(sel);
      updateUI();
    },
    _items: () => items,
    _debug: () => ({
      playing, paused, idx, cloudError,
      ready: cloudReady(),
      hasCloud: !!(window.PMCloud && window.PMCloud.configured()),
      audio: audioEl ? { src: !!audioEl.src, paused: audioEl.paused, t: audioEl.currentTime } : null
    })
  };

  // Stimmen nachladen (Safari liefert sie asynchron)
  if (synth) {
    synth.onvoiceschanged = () => {
      const sel = document.getElementById('ttsVoice');
      if (sel) buildVoiceOptions(sel);
      updateUI();
    };
  }
})();
