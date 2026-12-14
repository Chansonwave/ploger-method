// Ploger Method — App-Logik
(() => {
  'use strict';

  const $ = (s, r = document) => r.querySelector(s);
  const L = () => store.lang;
  const t = (k) => (UI[store.lang] && UI[store.lang][k]) || k;
  const tx = (o) => (o && (o[store.lang] != null ? o[store.lang] : o)) || '';

  /* ------------------------------------------------- state ---------- */
  const store = {
    lang: localStorage.getItem('pm.lang') || 'de',
    progress: {},
    save() {
      localStorage.setItem('pm.progress', JSON.stringify(this.progress));
      localStorage.setItem('pm.lang', this.lang);
    },
    chapter(id) {
      if (!this.progress[id]) this.progress[id] = { drill: 0, drillTotal: 0, quiz: 0, quizTotal: 0 };
      return this.progress[id];
    }
  };
  try { store.progress = JSON.parse(localStorage.getItem('pm.progress') || '{}'); } catch (e) { store.progress = {}; }

  // Für Zusatzmodule (trainer.js) bereitstellen
  window.PM = { t, tx, lang: () => store.lang, store };
  // Sprung aus dem Begriffs-Popup in die Einführung
  window.PM.goToTerm = function (id) {
    if (window.hideGlossaryPopup) window.hideGlossaryPopup();
    route(CHAPTERS[0].id);
    setTimeout(() => {
      const mainEl = document.getElementById('main');
      const el = document.getElementById('g-' + id) || document.querySelector('.glossary');
      if (!el) return;
      const top = el.getBoundingClientRect().top + (mainEl ? mainEl.scrollTop : 0) - 140;
      // sofort springen (smooth wird von Safari/Headless teils ignoriert)
      if (mainEl) {
        mainEl.scrollTop = Math.max(0, top);
        if (Math.abs(mainEl.scrollTop - Math.max(0, top)) > 4) {
          el.scrollIntoView({ block: 'start' });
        }
      }
      el.classList.add('gterm-flash');
      setTimeout(() => el.classList.remove('gterm-flash'), 1800);
    }, 220);
  };

  // Für den Vorlese-Modus: Kapitelwechsel von außen
  window.PM.route = function (id) { route(id); };
  window.PM.nextChapter = function (id) {
    const i = CHAPTERS.findIndex((c) => c.id === id);
    if (i < 0 || i + 1 >= CHAPTERS.length) return null;
    return CHAPTERS[i + 1].id;
  };

  /* ------------------------------------------------- helpers -------- */
  function mdInline(text) {
    return String(text)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.+?)\*/g, '<em>$1</em>');
  }
  const shuffle = (a) => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
  const randInt = (n) => Math.floor(Math.random() * n);
  const pick = (a) => a[randInt(a.length)];
  const isMobile = () => window.matchMedia('(max-width: 820px)').matches;

  /* ------------------------------------------------- progress ------- */
  // Ein Kapitel gilt als geschafft, wenn Übungs-Bestwert und Textfragen voll sind.
  function chapterStat(ch) {
    const p = store.progress[ch.id] || {};
    const dTotal = ch.drill ? (ch.drill.count || 10) : 0;
    const dBest = Math.min(p.drill || 0, dTotal);
    const qTotal = (ch.questions && ch.questions.length) || 0;
    const qBest = Math.min(p.quiz || 0, qTotal);

    const parts = [];
    if (dTotal) parts.push({ v: dBest / dTotal, w: qTotal ? 0.75 : 1 });
    if (qTotal) parts.push({ v: qBest / qTotal, w: dTotal ? 0.25 : 1 });
    const wSum = parts.reduce((s, x) => s + x.w, 0) || 1;
    const pct = parts.reduce((s, x) => s + x.v * x.w, 0) / wSum;

    const done = (dTotal ? dBest === dTotal : true) && (qTotal ? qBest === qTotal : true);
    return { pct, done, dBest, dTotal, qBest, qTotal };
  }

  function statSub(st) {
    const bits = [];
    if (st.dTotal) bits.push(`${st.dBest}/${st.dTotal} ${t('exercise')}`);
    if (st.qTotal) bits.push(`${st.qBest}/${st.qTotal} ${t('questions')}`);
    return bits.join(' · ');
  }

  function progressBlock(label, pct, sub) {
    const box = document.createElement('div');
    box.className = 'chapter-progress';
    box.innerHTML = `
      <div class="progress-head"><span>${label}</span><span>${Math.round(pct * 100)}%</span></div>
      <div class="progress"><i style="width:${(pct * 100).toFixed(1)}%"></i></div>
      ${sub ? `<div class="progress-sub muted" style="font-size:11px;margin-top:6px">${sub}</div>` : ''}
    `;
    return box;
  }

  function refreshChapterProgress(ch) {
    const blk = document.querySelector('.chapter-progress');
    if (!blk || !ch) return;
    const st = chapterStat(ch);
    blk.replaceWith(progressBlock(t('chapterProgress'), st.pct, statSub(st)));
  }

  function renderGlobalProgress() {
    const el = $('#globalProgress');
    if (!el) return;
    const stats = CHAPTERS.map(chapterStat);
    const pct = stats.reduce((s, x) => s + x.pct, 0) / stats.length;
    const doneCount = stats.filter((s) => s.done).length;
    el.innerHTML = `
      <div class="progress-head"><span>${t('totalProgress')}</span><span>${Math.round(pct * 100)}%</span></div>
      <div class="progress"><i style="width:${(pct * 100).toFixed(1)}%"></i></div>
      <div class="progress-sub muted">${doneCount}/${CHAPTERS.length} ${t('chaptersDone')}</div>
    `;
  }


  const GLYPH = {
    dissonant: '<svg class="glyph" viewBox="0 0 26 26"><path d="M2 20 L7 6 L12 20 L17 6 L22 20" fill="none" stroke="#e2725b" stroke-width="2" stroke-linejoin="round"/></svg>',
    modal: '<svg class="glyph" viewBox="0 0 26 26"><circle cx="13" cy="13" r="7" fill="none" stroke="#e8b04b" stroke-width="2"/><path d="M13 6 v7" stroke="#e8b04b" stroke-width="1.6"/></svg>',
    perfect: '<svg class="glyph" viewBox="0 0 26 26"><path d="M3 15 h20" stroke="#6fd3a6" stroke-width="2"/><path d="M3 9 h20" stroke="#6fd3a6" stroke-width="1" opacity=".45"/></svg>',
    harmonic: '<svg class="glyph" viewBox="0 0 26 26"><path d="M6 13 H20" stroke="#6fd3a6" stroke-width="1.6"/><path d="M6 13 l-3 -3 M6 13 l-3 3" stroke="#6fd3a6" stroke-width="1.6" fill="none"/><path d="M20 13 l3 -3 M20 13 l3 3" stroke="#6fd3a6" stroke-width="1.6" fill="none"/></svg>',
    nonharmonic: '<svg class="glyph" viewBox="0 0 26 26"><path d="M4 13 H22" stroke="#9b8cd6" stroke-width="1.6"/><path d="M8 13 l3 -3 M8 13 l3 3 M18 13 l-3 -3 M18 13 l-3 3" stroke="#9b8cd6" stroke-width="1.6" fill="none"/></svg>',
    down: '<svg class="glyph" viewBox="0 0 26 26"><path d="M13 4 v14" stroke="#e8b04b" stroke-width="2"/><path d="M7 13 l6 7 6 -7" fill="none" stroke="#e8b04b" stroke-width="2"/></svg>',
    up: '<svg class="glyph" viewBox="0 0 26 26"><path d="M13 22 v-14" stroke="#e8b04b" stroke-width="2"/><path d="M7 13 l6 -7 6 7" fill="none" stroke="#e8b04b" stroke-width="2"/></svg>',
    small: '<svg class="glyph" viewBox="0 0 26 26"><circle cx="11" cy="13" r="2.6" fill="#e8b04b"/><circle cx="15" cy="13" r="2.6" fill="#e8b04b"/></svg>',
    mid: '<svg class="glyph" viewBox="0 0 26 26"><circle cx="8" cy="13" r="2.6" fill="#e8b04b"/><circle cx="18" cy="13" r="2.6" fill="#e8b04b"/></svg>',
    big: '<svg class="glyph" viewBox="0 0 26 26"><circle cx="4" cy="13" r="2.6" fill="#e8b04b"/><circle cx="22" cy="13" r="2.6" fill="#e8b04b"/></svg>'
  };
  // Aliase: die Options-Definitionen nutzen andere Namen als die SVG-Schlüssel
  GLYPH.zigzag = GLYPH.dissonant;
  GLYPH.round = GLYPH.modal;
  GLYPH.straight = GLYPH.perfect;
  GLYPH.open = GLYPH.harmonic;
  GLYPH.closed = GLYPH.nonharmonic;
  GLYPH.arrowdown = GLYPH.down;
  GLYPH.arrowup = GLYPH.up;

  /* ------------------------------------------------- chrome ---------- */
  function renderChrome() {
    $('#brandTag').textContent = t('appTag');
    $('#navTitle').textContent = t('nav');
    $('#btnSettingsLabel').textContent = t('settings');
    $('#settingsTitle').textContent = t('settings');
    $('#lblLang').textContent = t('lang');
    $('#lblTempo').textContent = t('tempo');
    $('#lblPartials').textContent = t('partials');
    $('#lblVolume').textContent = t('volume');
    $('#lblPulse').textContent = t('pulse');
    $('#pulseHint').textContent = t('pulseHint');
    $('#lblReset').textContent = t('progress');
    $('#btnReset').textContent = t('reset');
    document.querySelectorAll('#langSeg button').forEach((b) => {
      b.classList.toggle('on', b.dataset.lang === store.lang);
    });
    document.documentElement.lang = store.lang;
  }

  function renderNav(activeId) {
    const nav = $('#nav');
    nav.innerHTML = '';

    const trainerButton = () => {
      const b = document.createElement('button');
      b.className = 'nav-item' + (currentChapterId === 'trainer' ? ' active' : '');
      b.innerHTML = `<span class="nav-dot"></span><span class="nav-label">${t('trainerNav')}</span>`;
      b.onclick = () => route('trainer');
      return b;
    };

    CHAPTERS.forEach((ch) => {
      const p = store.progress[ch.id] || {};
      const done = p.drillTotal > 0 && p.drill === p.drillTotal && p.quiz > 0;
      const btn = document.createElement('button');
      btn.className = 'nav-item' + (ch.id === activeId ? ' active' : '') + (done ? ' done' : '');
      const scoreTxt = p.drillTotal ? `${p.drill}/${p.drillTotal}` : '';
      btn.innerHTML = `<span class="nav-dot"></span><span class="nav-label">${mdInline(tx(ch.title))}</span><span class="nav-score">${scoreTxt}</span>`;
      btn.onclick = () => route(ch.id);
      nav.appendChild(btn);
    });

    const navT = document.getElementById('navTrainer');
    if (navT) navT.innerHTML = '';

    if (isMobile()) {
      // Auf dem Handy: eine einzige scrollbare Chip-Reihe
      nav.appendChild(trainerButton());
    } else if (navT) {
      navT.appendChild(trainerButton());
    }

    renderGlobalProgress();
  }

  /* ------------------------------------------------- routing -------- */
  const activeDrills = [];
  let currentChapterId = null;

  function route(id) {
    openMobileMenu(false);
    if (window.PMReader) window.PMReader.stop();
    activeDrills.forEach((d) => { if (d && d.__stop) d.__stop(); });
    activeDrills.length = 0;
    if (typeof demoState !== 'undefined' && demoState.playing) stopDemo(null, null);
    if (window.__stopTrainer) window.__stopTrainer();

    // Zusatzmodul: Stufen-Trainer (eigener Bereich, keine Kapitel-Navigation)
    if (id === 'trainer') {
      currentChapterId = 'trainer';
      renderNav('trainer');
      const v = $('#view');
      v.innerHTML = '';
      $('#main').scrollTop = 0;
      v.appendChild(window.renderTrainerView ? window.renderTrainerView() : document.createTextNode('Trainer nicht geladen'));
      return;
    }

    const ch = CHAPTERS.find((c) => c.id === id) || CHAPTERS[0];
    currentChapterId = ch.id;
    renderNav(ch.id);
    const view = $('#view');
    view.innerHTML = '';
    view.scrollTop = 0;
    $('#main').scrollTop = 0;
    view.appendChild(renderChapter(ch));
    // Vorlese-Modus: Sätze aus dem Volltext markieren (vor dem Begriff-Linking)
    if (window.PMReader) {
      try { window.PMReader.prepare(view, ch); } catch (e) { /* nicht kritisch */ }
    }
    // Begriffe aus der Einführung als Popup verlinken
    if (window.linkGlossaryTerms) {
      try { window.linkGlossaryTerms(view); } catch (e) { /* nicht kritisch */ }
    }
  }

  /* ------------------------------------------------- chapter view ---- */
  /* Play-Trigger pro Kapitel: spielt eine kurze, benannte Beispiel-Sequenz */
  const DEMO_SEQ = {
    start: {
      label: { de: 'Drei Familien im Vergleich', en: 'Three families for comparison' },
      items: [
        { chord: [48, 2], cat: 'dissonant', tag: { de: 'dissonant · 8 Pulse', en: 'dissonant · 8 pulses' } },
        { chord: [48, 3], cat: 'modal', tag: { de: 'modal · 4 Pulse', en: 'modal · 4 pulses' } },
        { chord: [48, 7], cat: 'perfect', tag: { de: 'perfect · 2 Pulse', en: 'perfect · 2 pulses' } }
      ]
    },
    category: {
      label: { de: 'Familien inkl. Tritonus-Falle', en: 'Families incl. the tritone trap' },
      items: [
        { chord: [48, 2], cat: 'dissonant', tag: { de: '2 → dissonant', en: '2 → dissonant' } },
        { chord: [48, 3], cat: 'modal', tag: { de: '3 → modal', en: '3 → modal' } },
        { chord: [48, 7], cat: 'perfect', tag: { de: '7 → perfect', en: '7 → perfect' } },
        { chord: [48, 6], cat: 'perfect', tag: { de: '6 Tritonus → perfect (klingt nur scharf)', en: '6 tritone → perfect (just sounds sharp)' } }
      ]
    },
    harmonicity: {
      label: { de: 'Grün gegen Rot', en: 'Green against red' },
      items: [
        { chord: [48, 7], cat: 'perfect', tag: { de: '7 → grün (G = 3. Oberton)', en: '7 → green (G = 3rd overtone)' } },
        { chord: [48, 5], cat: 'perfect', tag: { de: '5 → rot (F trifft keinen Oberton)', en: '5 → red (F hits no overtone)' } },
        { chord: [48, 4], cat: 'modal', tag: { de: '4 → grün (E = 5. Oberton)', en: '4 → green (E = 5th overtone)' } },
        { chord: [48, 3], cat: 'modal', tag: { de: '3 → rot (Es)', en: '3 → red (E♭)' } }
      ]
    },
    polarity: {
      label: { de: 'Unten gegen oben', en: 'Down against up' },
      items: [
        { chord: [48, 4], cat: 'modal', tag: { de: '4 → zeigt nach unten', en: '4 → points down' } },
        { chord: [48, 9], cat: 'modal', tag: { de: '9 → zeigt nach oben', en: '9 → points up' } },
        { chord: [48, 2], cat: 'dissonant', tag: { de: '2 → zeigt nach unten', en: '2 → points down' } },
        { chord: [48, 11], cat: 'dissonant', tag: { de: '11 → zeigt nach oben', en: '11 → points up' } }
      ]
    },
    numbers: {
      label: { de: 'Sechs Zahlen zum Hören', en: 'Six numbers to hear' },
      items: [
        { chord: [48, 4], cat: 'modal', tag: { de: '4 · gr. Terz', en: '4 · maj 3rd' } },
        { chord: [48, 5], cat: 'perfect', tag: { de: '5 · reine Quart', en: '5 · perf 4th' } },
        { chord: [48, 7], cat: 'perfect', tag: { de: '7 · reine Quint', en: '7 · perf 5th' } },
        { chord: [48, 9], cat: 'modal', tag: { de: '9 · gr. Sexte', en: '9 · maj 6th' } },
        { chord: [48, 10], cat: 'dissonant', tag: { de: '10 · kl. Septime', en: '10 · min 7th' } },
        { chord: [48, 11], cat: 'dissonant', tag: { de: '11 · gr. Septime', en: '11 · maj 7th' } }
      ]
    },
    melody: {
      label: { de: 'Melodische Schritte', en: 'Melodic steps' },
      items: [
        { melodic: [48, 3], tag: { de: 'Terz — Zuneigung', en: 'third — affection' } },
        { melodic: [48, 2], tag: { de: 'Sekunde — „wohin?“', en: 'second — “where to?”' } },
        { melodic: [48, 5], tag: { de: 'Quart — Denken', en: 'fourth — thinking' } }
      ]
    },
    tonality: {
      label: { de: 'Stufen über dem Drone', en: 'Degrees above the drone' },
      items: [
        { chord: [41, 4], cat: 'modal', tag: { de: 'Stufe 3 (zieht nach unten)', en: 'degree 3 (pulls down)' } },
        { chord: [41, 7], cat: 'perfect', tag: { de: 'Stufe 5 (zieht nach oben)', en: 'degree 5 (pulls up)' } },
        { chord: [41, 5], cat: 'perfect', tag: { de: 'Stufe 4 (Vorhalt)', en: 'degree 4 (suspension)' } },
        { chord: [41, 11], cat: 'dissonant', tag: { de: 'Stufe 7 (Leitton)', en: 'degree 7 (leading tone)' } }
      ]
    },
    tracking: {
      label: { de: 'Tracking-Page-Zeile (Fa Sol La Sol Fa Mi Re)', en: 'Tracking page line (Fa Sol La Sol Fa Mi Re)' },
      items: [{ notes: [72, 74, 76, 74, 72, 71, 69], tag: { de: 'eine Zeile, im Takt', en: 'one line, in time' } }]
    },
    errors: {
      label: { de: 'Dieselben Familien, tief gespielt (Reaktions-Test)', en: 'Same families, played low (reaction test)' },
      items: [
        { chord: [48, 2], cat: 'dissonant', tag: { de: '2 — mittlere Lage', en: '2 — middle register' } },
        { chord: [36, 2], cat: 'dissonant', tag: { de: '2 — tief (klingt fremd?)', en: '2 — low (sounds foreign?)' } },
        { chord: [36, 3], cat: 'modal', tag: { de: '3 — tief', en: '3 — low' } },
        { chord: [36, 7], cat: 'perfect', tag: { de: '7 — tief', en: '7 — low' } }
      ]
    },
    tuning: {
      label: { de: 'Oberton-Demo', en: 'Overtone demo' },
      items: [{ overtone: true, tag: { de: 'Grundton + Halbton neben dem 5. Oberton', en: 'fundamental + semitone beside the 5th overtone' } }]
    }
  };

  const demoState = { timer: null, playing: false };

  function stopDemo(btn, status) {
    demoState.playing = false;
    if (demoState.timer) { clearTimeout(demoState.timer); demoState.timer = null; }
    if (btn) btn.textContent = '▶ ' + t('playSeq');
    if (status) status.dataset.idle = '1';
  }

  function playDemo(ch, btn, status) {
    const def = DEMO_SEQ[ch.id];
    if (!def) return;
    if (demoState.playing) { stopDemo(btn, status); return; }

    demoState.playing = true;
    btn.textContent = '■ ' + t('stopSeq');
    const beat = 60 / AudioEngine.settings.tempo;
    let i = 0;

    const step = () => {
      if (!demoState.playing) return;
      if (i >= def.items.length) {
        demoState.playing = false;
        btn.textContent = '▶ ' + t('playSeq');
        status.textContent = tx(def.label) + ' ✓';
        return;
      }
      const it = def.items[i];
      if (it.chord) AudioEngine.playDiChord(it.chord[0], it.chord[1], { dur: beat * 0.85, category: it.cat });
      else if (it.melodic) AudioEngine.playMelodic(it.melodic[0], it.melodic[1], { dur: beat * 0.36 });
      else if (it.notes) AudioEngine.playMany(it.notes, { dur: beat * 0.5 });
      else if (it.overtone) AudioEngine.playOvertoneDemo(48, 5, { dur: 3.0 });
      status.textContent = `${i + 1}/${def.items.length} · ${tx(it.tag)}`;
      i++;
      demoState.timer = setTimeout(step, beat * 1000 * 1.15);
    };
    step();
  }

  function renderDemoTrigger(ch) {
    const def = DEMO_SEQ[ch.id];
    if (!def) return null;
    const box = document.createElement('div');
    box.className = 'demo-trigger';
    box.innerHTML = `<button class="primary" id="demoSeqBtn">▶ ${t('playSeq')}</button>
      <span class="muted" id="demoSeqStatus">${tx(def.label)}</span>`;
    const btn = box.querySelector('#demoSeqBtn');
    const status = box.querySelector('#demoSeqStatus');
    btn.onclick = () => playDemo(ch, btn, status);
    return box;
  }

  function paraList(items, cls) {
    const box = document.createElement('div');
    box.className = cls || 'card';
    (items || []).forEach((par) => {
      const p = document.createElement('p');
      p.innerHTML = mdInline(par);
      if (par === items[items.length - 1]) p.style.marginBottom = '0';
      box.appendChild(p);
    });
    return box;
  }

  function block(title, items) {
    const wrap = document.createElement('div');
    const h = document.createElement('h3');
    h.textContent = title;
    wrap.appendChild(h);
    wrap.appendChild(paraList(items, 'card'));
    return wrap;
  }

  function renderTable(spec) {
    const wrap = document.createElement('div');
    const table = document.createElement('table');
    table.className = 'term-table';
    const thead = document.createElement('thead');
    const htr = document.createElement('tr');
    tx(spec.head).forEach((h) => {
      const th = document.createElement('th');
      th.innerHTML = mdInline(h);
      htr.appendChild(th);
    });
    thead.appendChild(htr);
    table.appendChild(thead);
    const tbody = document.createElement('tbody');
    spec.rows.forEach((row) => {
      const tr = document.createElement('tr');
      row.forEach((cell) => {
        const td = document.createElement('td');
        td.innerHTML = mdInline(typeof cell === 'string' ? cell : tx(cell));
        tr.appendChild(td);
      });
      tbody.appendChild(tr);
    });
    table.appendChild(tbody);
    wrap.appendChild(table);
    if (spec.note) {
      const p = document.createElement('p');
      p.className = 'demo-note';
      p.innerHTML = mdInline(tx(spec.note));
      wrap.appendChild(p);
    }
    return wrap;
  }

  function renderGlossary(items) {
    const box = document.createElement('div');
    box.className = 'card glossary';
    const dl = document.createElement('dl');
    (items || []).forEach((it) => {
      const dt = document.createElement('dt');
      dt.innerHTML = mdInline(tx(it.term));
      if (window.__gslug) {
        const id = 'g-' + window.__gslug(it.term.de);
        dt.id = id;
        dt.dataset.gterm = id.slice(2);
      }
      const dd = document.createElement('dd');
      dd.innerHTML = mdInline(tx(it.text));
      dl.appendChild(dt);
      dl.appendChild(dd);
    });
    box.appendChild(dl);
    return box;
  }

  function renderChapter(ch) {
    // Kapitel-Erweiterungen (Ziel, Beispiele, Vorgehen, ggf. neue Einführung)
    if (typeof CHAPTER_EXTRAS !== 'undefined' && CHAPTER_EXTRAS[ch.id]) {
      Object.assign(ch, CHAPTER_EXTRAS[ch.id]);
    }

    const wrap = document.createElement('div');
    wrap.innerHTML = `
      <h1>${mdInline(tx(ch.title))}</h1>
      <p class="lead">${mdInline(tx(ch.lead))}</p>
    `;

    // Play-Trigger direkt unter dem Einstiegssatz — erreichbar ohne Scrollen
    const trig = renderDemoTrigger(ch);
    if (trig) wrap.appendChild(trig);

    // Fortschritt dieses Kapitels (bester Wert, nicht die laufende Runde)
    if (ch.drill || (ch.questions && ch.questions.length)) {
      const st = chapterStat(ch);
      wrap.appendChild(progressBlock(t('chapterProgress'), st.pct, statSub(st)));
    }

    (tx(ch.body) || []).forEach((par) => {
      const p = document.createElement('p');
      p.innerHTML = mdInline(par);
      wrap.appendChild(p);
    });

    if (ch.table) wrap.appendChild(renderTable(ch.table));

    if (ch.goal) wrap.appendChild(block(t('goal'), tx(ch.goal)));

    if (ch.listen) {
      const box = document.createElement('div');
      box.className = 'listen';
      box.innerHTML = `<div class="kicker">${t('listen')}</div><p>${mdInline(tx(ch.listen))}</p>`;
      wrap.appendChild(box);
    }

    if (ch.examples) wrap.appendChild(block(t('examples'), tx(ch.examples)));

    if (ch.glossary) {
      const h = document.createElement('h3');
      h.textContent = t('glossary');
      wrap.appendChild(h);
      wrap.appendChild(renderGlossary(tx(ch.glossary)));
    }

    // Sprungmarke zur Übung (die Kapiteltexte sind lang)
    if (ch.drill) {
      const jump = document.createElement('button');
      jump.className = 'ghost small';
      jump.style.marginTop = '2px';
      jump.textContent = '↓ ' + t('exercise');
      jump.onclick = () => {
        const a = document.querySelector('#drillAnchor');
        if (a) a.scrollIntoView({ behavior: 'smooth', block: 'center' });
      };
      wrap.appendChild(jump);
    }

    if (ch.questions && ch.questions.length) {
      const jq = document.createElement('button');
      jq.className = 'ghost small';
      jq.style.marginTop = '2px';
      jq.style.marginLeft = '8px';
      jq.textContent = '↓ ' + t('quizShort');
      jq.onclick = () => {
        const a = document.querySelector('#quizAnchor');
        if (a) a.scrollIntoView({ behavior: 'smooth', block: 'center' });
      };
      wrap.appendChild(jq);
    }

    if (ch.demo === 'overtones') wrap.appendChild(renderOvertoneDemo());

    if (ch.drill) {
      const sec = document.createElement('div');
      sec.id = 'drillAnchor';
      sec.innerHTML = `<h2>${t('exercise')}</h2>`;
      if (ch.howto) {
        const hw = document.createElement('div');
        hw.appendChild(block(t('howto'), tx(ch.howto)));
        sec.appendChild(hw);
      }
      const mount = document.createElement('div');
      sec.appendChild(mount);
      wrap.appendChild(sec);
      const d = makeDrill(ch);
      activeDrills.push(d);
      mount.appendChild(d);
    }

    // Zufalls-Übung direkt im Kapitel (vor dem Quiz) — erst auf Tipp, nie automatisch
    const rnd = renderRandomSeq(ch);
    if (rnd) {
      activeDrills.push(rnd);
      wrap.appendChild(rnd);
    }

    if (ch.questions && ch.questions.length) {
      const sec = document.createElement('div');
      const h = document.createElement('h2');
      h.id = 'quizAnchor';
      h.textContent = t('quizTitle');
      sec.appendChild(h);
      const mount = document.createElement('div');
      sec.appendChild(mount);
      mount.appendChild(makeQuiz(ch, mount));
      wrap.appendChild(sec);
    }

    return wrap;
  }

  /* ------------------------------------------------- overtone demo -- */
  function renderOvertoneDemo() {
    const box = document.createElement('div');
    box.className = 'demo';
    box.innerHTML = `
      <h3 style="margin-top:0">${L() === 'de' ? 'Hör-Demo: Obertöne' : 'Listening demo: overtones'}</h3>
      <p style="margin-bottom:0">${L() === 'de'
        ? 'Der Grundton klingt mit 6 Obertönen. Ab der Mitte kommt ein Halbton <em>neben</em> dem 5. Oberton dazu — hörst du, wie er „dahin will“? Danach der echte Oberton.'
        : 'The fundamental sounds with 6 overtones. From the middle a semitone <em>beside</em> the 5th overtone is added — do you hear how it wants to go there? Then the real overtone.'}</p>
      <div class="demo-row">
        <button class="primary" id="demoPlay">▶ ${L() === 'de' ? 'Grundton + 5. Oberton' : 'Fundamental + 5th overtone'}</button>
        <button class="ghost" id="demoGhost">${L() === 'de' ? 'Nur Halbton daneben' : 'Semitone only'}</button>
      </div>
      <div class="demo-note">${L() === 'de'
        ? 'Hinweis: Der Oberton selbst wird bewusst erst spät gespielt — Ploger spielt nie den Partial selbst, sondern immer einen Halbton daneben, wie ein Laserpointer, den man neben das Objekt hält.'
        : 'Note: the overtone itself is deliberately played late — Ploger never plays the partial itself, always a semitone beside it, like a laser pointer held next to the object.'}</div>
    `;
    box.querySelector('#demoPlay').onclick = () => AudioEngine.playOvertoneDemo(48, 5, { dur: 3.2 });
    box.querySelector('#demoGhost').onclick = () => AudioEngine.playOvertoneDemo(48, 5, { dur: 1.6 });
    return box;
  }

  /* ------------------------------------------------- random practice - */
  // Spielt fünf zufällige Beispiele des Kapitels — ohne Antwortdruck,
  // die Auflösung erscheint erst nach der Sequenz.
  function playDrillItem(type, item) {
    const beat = 60 / AudioEngine.settings.tempo;
    if (item.kind === 'melodic') {
      AudioEngine.playMelodic(item.root, item.semis, { dur: beat * 0.36 });
    } else if (item.kind === 'degree') {
      AudioEngine.playDiChord(item.droneMidi, item.noteMidi - item.droneMidi, { dur: beat * 1.6, category: null });
    } else {
      const cat = type === 'category' ? item.answer : (DICHORD[item.semisUsed] || {}).cat;
      AudioEngine.playDiChord(item.root, item.semis, { dur: beat * 0.85, category: cat });
    }
  }

  function randomLabel(item, type) {
    const de = L() === 'de';
    if (item.kind === 'degree') {
      const names = (typeof DEGREE_NAMES !== 'undefined' && DEGREE_NAMES[store.lang]) ? DEGREE_NAMES[store.lang] : [];
      const nm = names[item.answer - 1] || '';
      return `${de ? 'Stufe' : 'Degree'} ${item.answer}${nm ? ' · ' + nm : ''}`;
    }
    if (item.kind === 'melodic') return `${item.semis} ${de ? 'Halbtöne' : 'semitones'} · ${item.answer}`;
    const s = item.semisUsed;
    if (s != null) return `${s} · ${SEMI_NAMES[store.lang][s]}`;
    return '';
  }

  function renderRandomSeq(ch) {
    if (!ch.drill) return null;
    const type = ch.drill.type;
    const box = document.createElement('div');
    box.className = 'card random-card';
    box.innerHTML = `
      <div class="drill-head">
        <div class="drill-q">🎲 ${t('randomTitle')}</div>
        <span class="muted" id="rndCount">0 ${t('randomCount')}</span>
      </div>
      <p class="muted" style="margin:0 0 12px;font-size:13.5px">${t('randomHint')}</p>
      <div class="transport">
        <button class="primary" id="rndPlay">🎲 ${t('randomBtn')}</button>
        <span class="muted" id="rndStatus"></span>
      </div>
      <div class="rnd-log" id="rndLog"></div>`;

    const btn = box.querySelector('#rndPlay');
    const status = box.querySelector('#rndStatus');
    const counter = box.querySelector('#rndCount');
    const log = box.querySelector('#rndLog');
    let timer = null;
    let done = 0;
    let busy = false;

    function stop() {
      busy = false;
      if (timer) { clearTimeout(timer); timer = null; }
      btn.disabled = false;
      btn.textContent = '🎲 ' + t('randomBtn');
    }

    // Ein Tipp = EIN zufälliges Beispiel, danach direkt die Auflösung
    btn.onclick = () => {
      if (busy) return;
      busy = true;
      btn.disabled = true;
      status.textContent = t('rndListening');
      log.innerHTML = '';

      const item = makeItem(type);
      playDrillItem(type, item);

      const beat = 60 / AudioEngine.settings.tempo;
      const wait = Math.max(900, beat * 1000 * 0.9 + 550);
      timer = setTimeout(() => {
        done += 1;
        counter.textContent = `${done} ${t('randomCount')}`;
        log.innerHTML = `<span class="rnd-tag"><b>${done}</b> ${randomLabel(item, type)}</span>`;
        status.textContent = t('randomDone');
        busy = false;
        btn.disabled = false;
        btn.textContent = '🎲 ' + t('randomBtn');
      }, wait);
    };

    box.__stop = stop;
    return box;
  }

  /* ------------------------------------------------- drill --------- */
  const DRILL_OPTIONS = {
    category: () => CATEGORY_OPTIONS,
    harmonicity: () => HARMONICITY_OPTIONS,
    polarity: () => POLARITY_OPTIONS,
    melody: () => MELODIC_OPTIONS
  };

  function makeItem(type) {
    const root = 45 + randInt(10); // A2 .. F#3
    switch (type) {
      case 'category': {
        const s = 1 + randInt(11);
        return { kind: 'chord', root, semis: s, answer: DICHORD[s].cat, semisUsed: s };
      }
      case 'harmonicity': {
        const harm = Math.random() < 0.5;
        const pool = harm ? [2, 4, 7, 10] : [1, 3, 5, 6, 8, 9, 11];
        const s = pick(pool);
        return { kind: 'chord', root, semis: s, answer: harm ? 'harmonic' : 'nonharmonic', semisUsed: s };
      }
      case 'polarity': {
        const pair = pick([[2, 'down'], [11, 'up'], [3, 'down'], [9, 'up']]);
        return { kind: 'chord', root, semis: pair[0], answer: pair[1], semisUsed: pair[0] };
      }
      case 'number': {
        const s = 1 + randInt(11);
        const others = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].filter((x) => x !== s)).slice(0, 3);
        return { kind: 'chord', root, semis: s, answer: s, semisUsed: s, options: shuffle([s, ...others]) };
      }
      case 'melody': {
        const pair = pick([[1, 'second'], [2, 'second'], [3, 'third'], [4, 'third'], [5, 'fourth']]);
        return { kind: 'melodic', root, semis: pair[0], answer: pair[1], semisUsed: pair[0] };
      }
      case 'degree': {
        const deg = 1 + randInt(7);
        const offsets = [0, 2, 4, 5, 7, 9, 11];
        return { kind: 'degree', answer: deg, noteMidi: 60 + offsets[deg - 1], droneMidi: 41 };
      }
      default:
        return null;
    }
  }

  function questionFor(type) {
    return DRILL_OPTIONS[type] ? t(type === 'category' ? 'categoryQ' : type === 'harmonicity' ? 'harmonQ' : type === 'polarity' ? 'polarQ' : 'melodicQ') : t('numberQ');
  }

  function optionsFor(item) {
    if (item.kind === 'degree') {
      return [1, 2, 3, 4, 5, 6, 7].map((d) => ({ id: d, label: { de: String(d), en: String(d) }, hint: { de: '', en: '' }, icon: null }));
    }
    return DRILL_OPTIONS[item.drillType || ''] ? DRILL_OPTIONS[item.drillType]() : [];
  }

  function makeDrill(ch) {
    const type = ch.drill.type;
    const total = ch.drill.count || 10;
    const root = document.createElement('div');
    root.className = 'card';

    const state = { i: 0, score: 0, results: [], answered: false, stopped: false, timer: null };
    let drone = null;

    root.innerHTML = `
      <div class="drill-head">
        <div class="drill-q">${type === 'degree' ? (L() === 'de' ? 'Welche Stufe?' : 'Which degree?') : questionFor(type)}</div>
        <div class="pips" id="pips"></div>
      </div>
      <div class="progress drill-bar"><i id="drillBar"></i></div>
      <div class="opts" id="opts"></div>
      <div id="fb"></div>
      <div class="transport">
        <button class="ghost" id="btnRepeat">↻ ${t('repeat')}</button>
        <span class="muted" id="meta"></span>
      </div>
    `;
    const optsBox = root.querySelector('#opts');
    const fbBox = root.querySelector('#fb');
    const pips = root.querySelector('#pips');
    const meta = root.querySelector('#meta');
    const btnRepeat = root.querySelector('#btnRepeat');

    function drawPips() {
      pips.innerHTML = '';
      for (let i = 0; i < total; i++) {
        const d = document.createElement('span');
        d.className = 'pip' + (i < state.results.length ? (state.results[i] ? ' ok' : ' bad') : (i === state.i ? ' now' : ''));
        pips.appendChild(d);
      }
      const bar = root.querySelector('#drillBar');
      if (bar) bar.style.width = `${(state.results.length / total) * 100}%`;
    }

    function currentOptions(item) {
      if (item.kind === 'degree') return [1, 2, 3, 4, 5, 6, 7].map((n) => ({ id: n, cls: 'num' }));
      if (type === 'number') return item.options.map((n) => ({ id: n }));
      return DRILL_OPTIONS[type]().map((o) => ({ id: o.id, def: o }));
    }

    function play(item) {
      const beat = 60 / AudioEngine.settings.tempo;
      if (item.kind === 'melodic') {
        AudioEngine.playMelodic(item.root, item.semis, { dur: beat * 0.36 });
      } else if (item.kind === 'degree') {
        AudioEngine.playDiChord(item.droneMidi, item.noteMidi - item.droneMidi, { dur: beat * 1.6, category: null });
      } else {
        const cat = type === 'category' ? item.answer : DICHORD[item.semisUsed].cat;
        AudioEngine.playDiChord(item.root, item.semis, { dur: beat * 0.85, category: cat });
      }
    }

    function feedbackText(item, correct) {
      const de = L() === 'de';
      const s = item.semisUsed;
      const info = s != null ? DICHORD[s] : null;
      const nameStr = s != null ? SEMI_NAMES[store.lang][s] : '';
      if (item.kind === 'degree') {
        const deg = item.answer;
        const tend = de
          ? { 1: 'die Tonika — das Zentrum', 2: 'zieht nach unten zur 1', 3: 'zieht nach unten', 4: 'zieht nach unten (nicht-harmonisch)', 5: 'zieht nach OBEN (harmonisch)', 6: 'zieht nach oben', 7: 'Leitton, zieht nach oben zur Oktave' }
          : { 1: 'the tonic — the centre', 2: 'pulls down to 1', 3: 'pulls down', 4: 'pulls down (non-harmonic)', 5: 'pulls UP (harmonic)', 6: 'pulls up', 7: 'leading tone, pulls up to the octave' };
        return `${de ? 'Stufe' : 'Degree'} ${deg}: ${tend[deg]}.`;
      }
      if (type === 'category') {
        const rate = AudioEngine.CATEGORY_RATE[info.cat];
        let extra = '';
        if (s === 6) extra = de ? ' Achtung: der Tritonus ist ein Sonderfall — er klingt scharf, gehört aber zu perfect.' : ' Note: the tritone is the exception — it sounds sharp but belongs to perfect.';
        return `${de ? 'Puls' : 'Pulse'}: ${rate} ${de ? 'pro Sekunde' : 'per second'} → ${info.cat}. ${de ? `Di-Chord ${s} = ${nameStr}.` : `Di-chord ${s} = ${nameStr}.`}${extra}`;
      }
      if (type === 'harmonicity') {
        return de
          ? `${nameStr} (${s}): der obere Ton ${info.harm ? 'trifft' : 'trifft keinen'} Oberton des unteren → ${info.harm ? 'grün / harmonisch' : 'rot / nicht-harmonisch'}.`
          : `${nameStr} (${s}): the upper pitch ${info.harm ? 'hits' : 'hits no'} overtone of the lower one → ${info.harm ? 'green / harmonic' : 'red / non-harmonic'}.`;
      }
      if (type === 'polarity') {
        return de
          ? `${nameStr} (${s}): zeigt ${info.pol === 'up' ? 'nach oben' : 'nach unten'} — deshalb ${s}${s < 6 ? ' (wirkt wie eine Terz/Sekunde)' : ' (wirkt wie eine Sexte/Septime)'}.`
          : `${nameStr} (${s}): points ${info.pol === 'up' ? 'up' : 'down'} — which is why ${s}${s < 6 ? ' (reads as a third/second)' : ' (reads as a sixth/seventh)'}.`;
      }
      if (type === 'number') {
        return de
          ? `Zahl ${s} = ${nameStr}. Familie: ${info.cat} · Farbe: ${info.harm ? 'grün' : 'rot'} · Richtung: ${info.pol === 'up' ? 'oben' : 'unten'}.`
          : `Number ${s} = ${nameStr}. Family: ${info.cat} · colour: ${info.harm ? 'green' : 'red'} · direction: ${info.pol === 'up' ? 'up' : 'down'}.`;
      }
      if (type === 'melody') {
        return de
          ? `${item.semis} Halbtöne = ${item.answer === 'second' ? 'Sekunde' : item.answer === 'third' ? 'Terz' : 'Quart'}. ${item.answer === 'second' ? 'Klingt wie „wohin geht es?“' : item.answer === 'third' ? 'Klingt wie Zuneigung.' : 'Klingt wie ein Gedanke.'}`
          : `${item.semis} semitones = ${item.answer}. ${item.answer === 'second' ? 'Sounds like “where is this going?”' : item.answer === 'third' ? 'Sounds like affection.' : 'Sounds like a thought.'}`;
      }
      return '';
    }

    function next(autoplay) {
      if (state.stopped) return;
      if (state.i >= total) return finish();
      state.answered = false;
      fbBox.innerHTML = '';
      const item = makeItem(type);
      state.item = item;
      drawPips();

      const opts = currentOptions(item);
      optsBox.className = 'opts ' + (type === 'degree' ? 'seven' : type === 'number' ? 'four' : opts.length === 2 ? 'two' : 'three');
      optsBox.innerHTML = '';
      opts.forEach((o) => {
        const def = o.def;
        const b = document.createElement('button');
        b.className = 'opt';
        b.dataset.id = String(o.id);
        if (def) {
          b.innerHTML = `${def.icon ? (GLYPH[def.icon] || '') : ''}<span class="opt-t">${tx(def.label)}</span><span class="opt-h">${tx(def.hint) || ''}</span>`;
        } else {
          const nm = (type === 'degree' && typeof DEGREE_NAMES !== 'undefined')
            ? ((DEGREE_NAMES[store.lang] || [])[o.id - 1] || '') : '';
          b.innerHTML = `<span class="opt-t" style="font-size:20px">${o.id}</span>` + (nm ? `<span class="opt-h">${nm}</span>` : '');
        }
        b.onclick = () => answer(item, String(o.id), b, optsBox);
        optsBox.appendChild(b);
      });

      meta.textContent = `${state.i + 1} / ${total}`;

      // Antworten erst freischalten, wenn der Ton gelaufen ist
      const enable = (on) => Array.from(optsBox.children).forEach((c) => { c.disabled = !on; });
      const playNow = () => {
        play(item);
        enable(true);
        btnRepeat.textContent = '↻ ' + t('repeat');
      };
      btnRepeat.onclick = playNow;

      // Beim Öffnen eines Kapitels NICHT automatisch losspielen
      if (autoplay === false) {
        enable(false);
        btnRepeat.textContent = '▶ ' + t('startSeq');
      } else {
        playNow();
      }
    }

    function answer(item, given, btn, box) {
      if (state.answered) return;
      state.answered = true;
      const correctId = String(item.answer);
      const ok = given === correctId;
      state.results.push(ok);
      if (ok) state.score++;

      Array.from(box.children).forEach((c) => {
        if (c.dataset.id === correctId) c.classList.add('right');
        else if (c === btn) c.classList.add('wrong');
        c.disabled = true;
      });

      const fb = document.createElement('div');
      fb.className = 'feedback ' + (ok ? 'ok' : 'bad');
      fb.innerHTML = `<div class="fb-title">${ok ? '✓ ' + t('correct') : '✕ ' + t('wrong')}</div><div>${mdInline(feedbackText(item, ok))}</div>`;
      fbBox.innerHTML = '';
      fbBox.appendChild(fb);

      drawPips();
      state.i++;
      meta.textContent = `${state.i} / ${total}`;
      state.timer = setTimeout(next, ok ? 950 : 2100);
    }

    function finish() {
      const p = store.chapter(ch.id);
      p.drill = Math.max(p.drill || 0, state.score);
      p.drillTotal = total;
      store.save();
      renderNav(ch.id);
      refreshChapterProgress(ch);

      optsBox.innerHTML = '';
      optsBox.className = 'opts';
      meta.textContent = '';
      const de = L() === 'de';
      fbBox.innerHTML = `
        <div class="feedback ok">
          <div class="fb-title">${t('roundDone')}</div>
          <div class="big-score">${state.score} / ${total}</div>
          <div class="muted" style="margin-top:6px">${de
            ? (state.score === total ? 'Perfekt. Neue Runde mischt andere Di-Chords — genau das ist „Spiral Learning“.' : 'Nochmal ist hier Programm, nicht Strafe: dieselben Merkmale, andere Beispiele.')
            : (state.score === total ? 'Perfect. A new round mixes other di-chords — that is exactly "spiral learning".' : 'Repeating is the programme here, not a punishment: same features, other examples.')}</div>
        </div>`;
      const btn = document.createElement('button');
      btn.className = 'primary';
      btn.style.marginTop = '14px';
      btn.textContent = t('newRound');
      btn.onclick = () => { state.i = 0; state.score = 0; state.results = []; next(); };
      fbBox.appendChild(btn);
    }

    next(false);

    root.__stop = () => {
      state.stopped = true;
      if (state.timer) clearTimeout(state.timer);
      if (drone) { drone.stop(); drone = null; }
    };
    return root;
  }

  /* ------------------------------------------------- quiz ---------- */
  // Verständnis-Quiz: nummerierte Fragen, Live-Fortschritt, Ergebnis + Wiederholen.
  function makeQuiz(ch, mount) {
    const box = document.createElement('div');
    box.className = 'card quiz-card';
    const qs = ch.questions || [];
    const total = qs.length;
    const state = { answered: 0, score: 0 };

    const head = document.createElement('div');
    head.className = 'quiz-head';
    head.innerHTML = `<span class="quiz-title">${t('quizShort')}</span><span class="muted quiz-count">0/${total}</span>`;
    box.appendChild(head);

    const bar = document.createElement('div');
    bar.className = 'progress drill-bar';
    bar.innerHTML = '<i></i>';
    box.appendChild(bar);

    const body = document.createElement('div');
    box.appendChild(body);

    function updateHead() {
      head.querySelector('.quiz-count').textContent = `${state.answered}/${total}`;
      bar.querySelector('i').style.width = `${(state.answered / total) * 100}%`;
    }
    updateHead();

    function finish() {
      const p = store.chapter(ch.id);
      p.quiz = Math.max(p.quiz || 0, state.score);
      p.quizTotal = total;
      store.save();
      renderNav(ch.id);
      refreshChapterProgress(ch);

      const pct = Math.round((state.score / total) * 100);
      const res = document.createElement('div');
      res.className = 'feedback ' + (pct >= 70 ? 'ok' : 'bad');
      res.style.marginTop = '18px';
      res.innerHTML = `<div class="fb-title">${t('quizResult')}</div>
        <div class="big-score">${state.score} / ${total} · ${pct}%</div>
        <div class="muted" style="margin-top:6px">${pct === 100 ? t('quizPerfect') : t('quizRetryHint')}</div>`;
      const again = document.createElement('button');
      again.className = 'primary';
      again.style.marginTop = '12px';
      again.textContent = t('quizRetry');
      again.onclick = () => {
        mount.innerHTML = '';
        mount.appendChild(makeQuiz(ch, mount));
      };
      res.appendChild(again);
      body.appendChild(res);
    }

    qs.forEach((q, qi) => {
      const item = document.createElement('div');
      item.className = 'q';

      const num = document.createElement('div');
      num.className = 'q-num';
      num.textContent = `${t('questionN')} ${qi + 1} / ${total}`;
      item.appendChild(num);

      const qt = document.createElement('div');
      qt.className = 'q-text';
      qt.innerHTML = mdInline(tx(q.q));
      item.appendChild(qt);

      const opts = document.createElement('div');
      opts.className = 'q-opts';
      q.options.forEach((o, oi) => {
        const b = document.createElement('button');
        b.className = 'q-opt';
        b.innerHTML = mdInline(tx(o));
        b.onclick = () => {
          if (item.dataset.done) return;
          item.dataset.done = '1';
          state.answered++;
          const ok = oi === q.correct;
          if (ok) state.score++;
          Array.from(opts.children).forEach((c, ci) => {
            c.disabled = true;
            if (ci === q.correct) c.classList.add('right');
            else if (ci === oi) c.classList.add('wrong');
          });
          const ex = document.createElement('div');
          ex.className = 'q-explain';
          ex.innerHTML = mdInline(tx(q.explain));
          item.appendChild(ex);
          updateHead();
          if (state.answered === total) finish();
        };
        opts.appendChild(b);
      });
      item.appendChild(opts);
      body.appendChild(item);
    });

    return box;
  }

  /* ------------------------------------------------- settings ------ */
  function wireSettings() {
    const modal = $('#settingsModal');
    $('#btnSettings').onclick = () => {
      const h = document.querySelector('.ios-hint');
      if (h) h.remove();
      modal.classList.remove('hidden');
    };
    $('#btnCloseSettings').onclick = () => modal.classList.add('hidden');
    modal.addEventListener('click', (e) => { if (e.target === modal) modal.classList.add('hidden'); });

    document.querySelectorAll('#langSeg button').forEach((b) => {
      b.onclick = () => {
        store.lang = b.dataset.lang;
        store.save();
        renderChrome();
        route(currentChapterId || CHAPTERS[0].id);
      };
    });

    const tempo = $('#tempo');
    tempo.value = AudioEngine.settings.tempo;
    $('#tempoVal').textContent = tempo.value;
    tempo.oninput = () => {
      AudioEngine.settings.tempo = Number(tempo.value);
      $('#tempoVal').textContent = tempo.value;
    };

    const partials = $('#partials');
    partials.value = AudioEngine.settings.partials;
    $('#partialsVal').textContent = partials.value;
    partials.oninput = () => {
      AudioEngine.settings.partials = Number(partials.value);
      $('#partialsVal').textContent = partials.value;
    };

    const vol = $('#volume');
    vol.value = AudioEngine.settings.volume;
    vol.oninput = () => AudioEngine.setVolume(Number(vol.value));

    const pulse = $('#pulse');
    pulse.checked = AudioEngine.settings.pulseAssist;
    pulse.onchange = () => { AudioEngine.settings.pulseAssist = pulse.checked; };

    $('#btnReset').onclick = () => {
      store.progress = {};
      store.save();                                   // schreibt pm.progress = {}
      if (window.PMState) window.PMState.snapshot();   // Zurücksetzen sofort sichern
      renderNav(null);
      route(CHAPTERS[0].id);
    };
  }

  /* ------------------------------------------------- boot ---------- */
  function initInstallHint() {
    if (document.querySelector('.ios-hint')) return;
    const ua = navigator.userAgent || '';
    const isIOS = /iPhone|iPad|iPod/.test(ua);
    const isAndroid = /Android/.test(ua);
    const standalone = window.navigator.standalone === true ||
      window.matchMedia('(display-mode: standalone)').matches;
    if (standalone || !isMobile()) return;
    if (localStorage.getItem('pm.iosHint') === '1') return;

    const body = isIOS ? t('iosHintBody') : (isAndroid ? t('androidHintBody') : t('iosHintBody'));
    const el = document.createElement('div');
    el.className = 'ios-hint';
    el.innerHTML = `<b>${t('iosHintTitle')}</b><div style="margin-top:4px">${body}</div>
      <button class="ghost small">${t('iosHintClose')}</button>`;
    el.querySelector('button').onclick = () => {
      localStorage.setItem('pm.iosHint', '1');
      el.remove();
    };
    document.body.appendChild(el);
    setTimeout(() => { if (el.parentNode) el.remove(); }, 25000);
  }

  function mergeExtras() {
    if (typeof CHAPTER_EXTRAS === 'undefined') return;
    CHAPTERS.forEach((ch) => {
      const ex = CHAPTER_EXTRAS[ch.id];
      if (!ex) return;
      Object.assign(ch, ex);
      if (ex.extraQuestions && ex.extraQuestions.length) {
        ch.questions = (ch.questions || []).concat(ex.extraQuestions);
        delete ex.extraQuestions; // nur einmal anhängen
      }
    });
  }

  /* ------------------------------------------------- Handy-Menü ------- */
  let menuOpen = false;
  function openMobileMenu(open) {
    const bar = $('#sidebar');
    const scrim = $('#scrim');
    const btn = $('#btnMenu');
    menuOpen = !!open && isMobile();
    if (bar) bar.classList.toggle('menu-open', menuOpen);
    if (scrim) scrim.classList.toggle('on', menuOpen);
    if (btn) btn.setAttribute('aria-expanded', menuOpen ? 'true' : 'false');
    // Installations-Hinweis nicht über dem offenen Menü liegen lassen
    if (menuOpen) {
      const hint = document.querySelector('.ios-hint');
      if (hint) hint.remove();
    }
  }

  function initMobileMenu() {
    const btn = $('#btnMenu');
    if (btn) {
      btn.onclick = (e) => { e.stopPropagation(); openMobileMenu(!menuOpen); };
    }
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && menuOpen) { e.stopPropagation(); openMobileMenu(false); }
    }, true);

    // Tippen (nicht Wischen!) außerhalb schließt; Scrollen bleibt erlaubt
    let start = null;
    document.addEventListener('pointerdown', (e) => {
      if (!menuOpen) return;
      start = { x: e.clientX, y: e.clientY, t: Date.now() };
    }, true);
    document.addEventListener('pointerup', (e) => {
      if (!menuOpen || !start) return;
      const dist = Math.hypot(e.clientX - start.x, e.clientY - start.y);
      const dt = Date.now() - start.t;
      const inBar = e.target && e.target.closest && e.target.closest('#sidebar');
      start = null;
      if (!inBar && dist < 12 && dt < 600) openMobileMenu(false);
    }, true);
    document.addEventListener('pointercancel', () => { start = null; }, true);
  }

  document.addEventListener('DOMContentLoaded', () => {
    mergeExtras();
    renderChrome();
    wireSettings();
    initMobileMenu();
    route(CHAPTERS[0].id);
    initInstallHint();

    // Wurde der Lernstand aus einer Sicherung zurückgeholt?
    if (window.PMState && window.PMState.autoRestored) {
      const at = new Date(window.PMState.autoRestored.at || Date.now());
      const el = document.createElement('div');
      el.className = 'restore-toast';
      el.textContent = store.lang === 'de'
        ? `Lernstand wiederhergestellt (Sicherung vom ${at.toLocaleDateString('de-DE')})`
        : `Progress restored (backup from ${at.toLocaleDateString('en-GB')})`;
      document.body.appendChild(el);
      setTimeout(() => { if (el.parentNode) el.remove(); }, 8000);
    }

    // Handy/Desktop-Wechsel: Navigation neu aufbauen (und Installations-Hinweis nachziehen)
    let lastMobile = isMobile();
    if (lastMobile) setTimeout(initInstallHint, 400);
    window.addEventListener('resize', () => {
      const m = isMobile();
      if (m !== lastMobile) {
        lastMobile = m;
        renderNav(currentChapterId);
        if (m) setTimeout(initInstallHint, 200);
      }
      if (!m) openMobileMenu(false);
    });
  });
  window.addEventListener('keydown', (e) => {
    if (e.key === ' ' && !e.target.matches('input, button')) {
      e.preventDefault();
      const r = document.querySelector('#btnRepeat');
      if (r) r.click();
    }
  });
})();
