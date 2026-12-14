// Ploger Method — Begriffserklärungen als Popup
// Begriffe, die in der Einführung erklärt werden, werden in allen Kapiteln
// markiert: am Mac erscheint die Erklärung beim Darüberfahren, am Handy beim
// Gedrückt-Halten (oder Antippen). Quelle der Texte: INTRO_EXTRA.glossary.
(function () {
  'use strict';

  const lang = () => (window.PM && window.PM.lang ? window.PM.lang() : 'de');

  function slug(s) {
    return String(s)
      .toLowerCase()
      .replace(/ä/g, 'a').replace(/ö/g, 'o').replace(/ü/g, 'u').replace(/ß/g, 'ss')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
  }
  window.__gslug = slug;

  // Suchformen je Begriff (Schlüssel = Slug des deutschen Labels), pro Sprache
  const FORMS = {
    'ton-pitch': {
      de: ['Pitch', 'Töne', 'Tönen'],
      en: ['pitch', 'pitches']
    },
    halbton: {
      de: ['Halbton', 'Halbtons', 'Halbtöne', 'Halbtönen', 'Halbtonschritt', 'Halbtonschritte'],
      en: ['semitone', 'semitones']
    },
    oktave: {
      de: ['Oktave', 'Oktaven'],
      en: ['octave', 'octaves']
    },
    'di-chord-zahl': {
      de: ['Di-Chord-Zahl', 'Di-Chord-Zahlen'],
      en: ['di-chord number', 'di-chord numbers']
    },
    'di-chord': {
      de: ['Di-Chord', 'Di-Chords'],
      en: ['di-chord', 'di-chords']
    },
    'terz-quart-quint': {
      de: ['Terz', 'Terzen', 'Quart', 'Quarten', 'Quint', 'Quinten',
        'Sexte', 'Sexten', 'Septime', 'Septimen', 'Sekunde', 'Sekunden', 'Prime'],
      en: ['major third', 'minor third', 'perfect fourth', 'perfect fifth',
        'minor sixth', 'major sixth', 'minor seventh', 'major seventh',
        'major second', 'minor second', 'unison', 'tritone']
    },
    'eselsbrucke-ton-bit': {
      de: ['Eselsbrücke', 'Eselsbrücken', 'Ton-Bit', 'Ton-Bits', 'Tune Byte', 'Merk-Melodie'],
      en: ['mnemonic', 'mnemonics', 'tune byte', 'tune bytes']
    },
    'puls-kategorie': {
      de: ['Puls', 'Pulse', 'Pulsen', 'Kategorie', 'Kategorien'],
      en: ['pulse', 'pulses', 'category', 'categories']
    },
    'harmonisch-nicht-harmonisch': {
      de: ['nicht-harmonisch', 'nicht harmonisch', 'Harmonizität',
        'harmonisch', 'harmonische', 'harmonischen', 'harmonischer'],
      en: ['non-harmonic', 'nonharmonic', 'harmonicity', 'harmonic']
    },
    'polaritat-richtung': {
      de: ['Polarität', 'polar'],
      en: ['polarity', 'polar']
    },
    obertone: {
      de: ['Oberton', 'Obertons', 'Obertöne', 'Obertönen'],
      en: ['overtone', 'overtones']
    },
    'drone-orgelpunkt': {
      de: ['Drone', 'Drones', 'Orgelpunkt', 'Orgelpunkts'],
      en: ['drone', 'drones', 'pedal point']
    },
    'tonika-stufe': {
      de: ['Tonika', 'Stufe', 'Stufen', 'Leitton', 'Leittons'],
      en: ['tonic', 'degree', 'degrees', 'leading tone']
    }
  };

  /* ------------------------------------------------------ Index ------- */
  function buildIndex(l) {
    const src = (typeof INTRO_EXTRA !== 'undefined' && INTRO_EXTRA.glossary && INTRO_EXTRA.glossary[l])
      ? INTRO_EXTRA.glossary[l] : [];
    return src.map((it) => {
      const deLabel = it.term.de;
      const label = it.term[l] || deLabel;
      const id = slug(deLabel);
      const perLang = FORMS[id] || {};
      return {
        id: id,
        label: label,
        short: label.split(' / ')[0].split(' …')[0],
        text: it.text[l] || it.text.de,
        forms: perLang[l] || perLang.de || [label]
      };
    });
  }

  let indexCache = { lang: null, list: [], byId: {}, formMap: {}, re: null };

  function esc(s) {
    return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  function getIndex() {
    const l = lang();
    if (indexCache.lang === l) return indexCache;
    const list = buildIndex(l);
    const byId = {};
    const formMap = {};
    const forms = [];
    list.forEach((e) => {
      byId[e.id] = e;
      e.forms.forEach((f) => {
        const key = f.toLowerCase();
        if (!formMap[key]) { formMap[key] = e; forms.push(f); }
      });
    });
    forms.sort((a, b) => b.length - a.length);
    const re = forms.length
      ? new RegExp(`(?<![\\p{L}\\p{N}-])(${forms.map(esc).join('|')})(?![\\p{L}\\p{N}-])`, 'giu')
      : null;
    indexCache = { lang: l, list, byId, formMap, re };
    return indexCache;
  }

  /* ------------------------------------------------------ Linking ----- */
  const SKIP = '.quiz-card, .trainer, .fet-root, .rnd-log, .glossary dt, button, input, select, textarea, script, style, .gterm';
  const PER_TERM = 3;      // pro Kapitel höchstens 3 Verweise je Begriff
  const TOTAL_MAX = 60;

  function linkGlossaryTerms(root) {
    if (!root) return 0;
    const idx = getIndex();
    if (!idx.re) return 0;

    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        const text = node.nodeValue;
        if (!text || !text.trim()) return NodeFilter.FILTER_REJECT;
        const p = node.parentElement;
        if (!p || p.closest(SKIP)) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });

    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);

    const seen = {};
    let total = 0;

    nodes.forEach((node) => {
      if (total >= TOTAL_MAX) return;
      const text = node.nodeValue;
      const re = idx.re;
      re.lastIndex = 0;
      const frag = document.createDocumentFragment();
      let last = 0;
      let m;
      let changed = false;

      while ((m = re.exec(text)) !== null) {
        if (total >= TOTAL_MAX) break;
        const word = m[1];
        const entry = idx.formMap[word.toLowerCase()];
        if (!entry) continue;
        const used = seen[entry.id] || 0;
        if (used >= PER_TERM) continue;

        if (m.index > last) frag.appendChild(document.createTextNode(text.slice(last, m.index)));
        const span = document.createElement('span');
        span.className = 'gterm';
        span.dataset.gterm = entry.id;
        span.setAttribute('role', 'button');
        span.setAttribute('tabindex', '0');
        span.textContent = word;
        frag.appendChild(span);
        last = m.index + word.length;
        seen[entry.id] = used + 1;
        total += 1;
        changed = true;
      }

      if (!changed) return;
      if (last < text.length) frag.appendChild(document.createTextNode(text.slice(last)));
      node.parentNode.replaceChild(frag, node);
    });

    return total;
  }
  window.linkGlossaryTerms = linkGlossaryTerms;

  /* ------------------------------------------------------ Popup ------- */
  let pop = null;
  let current = null;
  let showTimer = null;
  let hideTimer = null;
  let holdTimer = null;
  let downPoint = null;

  function ensurePop() {
    if (pop) return pop;
    pop = document.createElement('div');
    pop.className = 'gpop';
    pop.setAttribute('role', 'dialog');
    pop.innerHTML = `
      <div class="gpop-head">
        <span class="gpop-term"></span>
        <button class="gpop-x" aria-label="Schließen">✕</button>
      </div>
      <div class="gpop-body"></div>
      <button class="gpop-more"></button>`;
    document.body.appendChild(pop);
    pop.querySelector('.gpop-x').onclick = (e) => { e.stopPropagation(); hide(); };
    pop.querySelector('.gpop-more').onclick = () => {
      const id = pop.dataset.id;
      hide();
      if (window.PM && window.PM.goToTerm) window.PM.goToTerm(id);
    };
    pop.addEventListener('pointerenter', () => clearTimeout(hideTimer));
    pop.addEventListener('pointerleave', () => { hideTimer = setTimeout(hide, 260); });
    return pop;
  }

  function show(termEl) {
    clearTimeout(hideTimer);
    const idx = getIndex();
    const entry = idx.byId[termEl.dataset.gterm];
    if (!entry) return;
    // Installations-Hinweis nicht mit dem Popup kollidieren lassen
    const hint = document.querySelector('.ios-hint');
    if (hint) hint.remove();
    const p = ensurePop();
    current = termEl;
    p.dataset.id = entry.id;
    p.querySelector('.gpop-term').textContent = termEl.textContent.trim();
    p.querySelector('.gpop-body').textContent = entry.text;
    p.querySelector('.gpop-more').textContent = lang() === 'de'
      ? 'In der Einführung nachlesen ▸' : 'Read it in the introduction ▸';

    p.classList.add('on');
    p.style.visibility = 'hidden';
    p.style.left = '0px';
    p.style.top = '0px';

    place(termEl.getBoundingClientRect());
    termEl.classList.add('gterm-on');
  }

  // Popup an ein Rechteck setzen (bleibt im Viewport)
  function place(r) {
    if (!pop) return;
    const pr = pop.getBoundingClientRect();
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    let left = r.left + r.width / 2 - pr.width / 2;
    left = Math.max(12, Math.min(left, vw - pr.width - 12));
    let top = r.bottom + 10;
    if (top + pr.height > vh - 12) top = Math.max(12, r.top - pr.height - 10);
    pop.style.left = `${Math.round(left)}px`;
    pop.style.top = `${Math.round(top)}px`;
    pop.style.visibility = '';
  }

  function hide() {
    clearTimeout(showTimer);
    clearTimeout(holdTimer);
    if (current) current.classList.remove('gterm-on');
    current = null;
    if (pop) pop.classList.remove('on');
  }
  window.hideGlossaryPopup = hide;

  function closestTerm(el) {
    return el && el.closest ? el.closest('.gterm') : null;
  }

  function init() {
    // Desktop: Hover
    document.addEventListener('pointerover', (e) => {
      if (e.pointerType && e.pointerType !== 'mouse') return;
      const t = closestTerm(e.target);
      if (!t) return;
      clearTimeout(hideTimer);
      clearTimeout(showTimer);
      showTimer = setTimeout(() => show(t), 140);
    });
    document.addEventListener('pointerout', (e) => {
      if (e.pointerType && e.pointerType !== 'mouse') return;
      const t = closestTerm(e.target);
      if (!t) return;
      clearTimeout(showTimer);
      hideTimer = setTimeout(hide, 260);
    });

    // Handy: gedrückt halten
    document.addEventListener('pointerdown', (e) => {
      const t = closestTerm(e.target);
      if (!t) {
        if (pop && pop.classList.contains('on') && !(pop.contains(e.target))) hide();
        return;
      }
      downPoint = { x: e.clientX, y: e.clientY, el: t };
      clearTimeout(holdTimer);
      holdTimer = setTimeout(() => show(t), 380);
    }, true);

    document.addEventListener('pointermove', (e) => {
      if (!downPoint) return;
      if (Math.hypot(e.clientX - downPoint.x, e.clientY - downPoint.y) > 12) {
        clearTimeout(holdTimer);
        downPoint = null;
      }
    }, true);

    document.addEventListener('pointerup', () => {
      clearTimeout(holdTimer);
      downPoint = null;
    }, true);
    document.addEventListener('pointercancel', () => {
      clearTimeout(holdTimer);
      downPoint = null;
    }, true);

    // Antippen / Tastatur
    document.addEventListener('click', (e) => {
      const t = closestTerm(e.target);
      if (!t) return;
      e.preventDefault();
      if (current === t && pop && pop.classList.contains('on')) hide();
      else show(t);
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') hide();
      const t = closestTerm(e.target);
      if (t && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); show(t); }
    });

    // iOS-Kontextmenü beim langen Drücken unterdrücken
    document.addEventListener('contextmenu', (e) => {
      if (closestTerm(e.target)) e.preventDefault();
    });

    // Beim Scrollen mitwandern (nicht schließen) — nur ausblenden, wenn der Begriff rausläuft
    let rafId = null;
    const onScroll = () => {
      if (!pop || !pop.classList.contains('on') || !current) return;
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        rafId = null;
        if (!current) return;
        const r = current.getBoundingClientRect();
        if (r.bottom < 4 || r.top > window.innerHeight - 4) { hide(); return; }
        place(r);
      });
    };
    window.addEventListener('scroll', onScroll, true);
    const mainEl = document.getElementById('main');
    if (mainEl) mainEl.addEventListener('scroll', onScroll, { passive: true });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
