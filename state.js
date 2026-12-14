// Ploger Method — Lernstand sichern
// 1) Auto-Backup: jede Änderung an pm.* wird (entprellt) in einen Ring von
//    5 Sicherungen geschrieben — liegt im selben localStorage, gleicher Origin.
// 2) Auto-Wiederherstellung: sind die Fortschrittsdaten weg (neue Domain,
//    gelöschte Website-Daten, versehentlicher Reset), wird beim Start die
//    letzte Sicherung automatisch zurückgeholt.
// 3) Manuell: Sicherung als Datei herunterladen / einlesen, oder als Code
//    kopieren / einfügen (praktisch fürs iPhone).
(function () {
  'use strict';

  const PREFIX = 'pm.';
  const BK_PREFIX = 'pm.bk.';
  const BK_SLOTS = 'pm.bk.slots';
  const BK_META = 'pm.bk.meta';
  const MAX_SLOTS = 5;
  const DEBOUNCE = 1200;

  // Rohzugriff, bevor wir setItem umleiten
  const proto = Object.getPrototypeOf(localStorage);
  const rawSet = proto.setItem;
  const rawGet = proto.getItem;

  const lang = () => (rawGet.call(localStorage, 'pm.lang') === 'en' ? 'en' : 'de');

  const TXT = {
    de: {
      title: 'Lernstand',
      hint: 'Fortschritt und Statistiken werden automatisch gesichert. Für ein neues Gerät oder nach einem Reset: Sicherung laden oder Code einfügen.',
      export: 'Sicherung herunterladen',
      import: 'Datei laden',
      copy: 'Code kopieren',
      paste: 'Code einfügen',
      apply: 'Einlesen',
      cancel: 'Abbrechen',
      none: 'Noch keine Sicherung vorhanden.',
      last: 'Zuletzt gesichert',
      chapters: 'Kapitel',
      answers: 'Trainer-Antworten',
      restored: 'Lernstand aus Sicherung wiederhergestellt.',
      copied: 'Code kopiert — z. B. in Notizen sichern.',
      fail: 'Das hat nicht geklappt: ',
      done: 'Lernstand übernommen. Seite wird neu geladen …'
    },
    en: {
      title: 'Progress',
      hint: 'Progress and statistics are saved automatically. For a new device or after a reset: load a backup or paste a code.',
      export: 'Download backup',
      import: 'Load file',
      copy: 'Copy code',
      paste: 'Paste code',
      apply: 'Restore',
      cancel: 'Cancel',
      none: 'No backup yet.',
      last: 'Last saved',
      chapters: 'chapters',
      answers: 'trainer answers',
      restored: 'Progress restored from backup.',
      copied: 'Code copied — save it in Notes for example.',
      fail: 'That did not work: ',
      done: 'Progress restored. Reloading …'
    }
  };
  const S = () => TXT[lang()];

  /* -------------------------------------------------- Datensammeln ----- */
  function collect() {
    const data = {};
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (!k || k.indexOf(PREFIX) !== 0 || k.indexOf(BK_PREFIX) === 0) continue;
      data[k] = rawGet.call(localStorage, k);
    }
    return data;
  }

  function counters(data) {
    let chapters = 0;
    let answers = 0;
    const prog = data || {};
    try {
      const p = JSON.parse(prog['pm.progress'] || '{}');
      chapters = Object.keys(p).filter((id) => {
        const c = p[id] || {};
        return (c.quiz || 0) > 0 || (c.drill || 0) > 0;
      }).length;
    } catch (e) { /* egal */ }
    try {
      const f = JSON.parse(prog['pm.fet'] || '{}');
      answers = Object.keys(f.stats || {}).reduce((n, k) => n + ((f.stats[k] && f.stats[k].n) || 0), 0);
    } catch (e) { /* egal */ }
    return { chapters: chapters, answers: answers };
  }

  function slots() {
    try { return JSON.parse(rawGet.call(localStorage, BK_SLOTS) || '[]'); } catch (e) { return []; }
  }

  /* -------------------------------------------------- Auto-Backup ------ */
  let timer = null;

  function writeSnapshot(force) {
    const data = collect();
    if (!Object.keys(data).length) return;
    const list = slots();
    const json = JSON.stringify(data);
    if (!force && list[0] && JSON.stringify(list[0].data) === json) return;
    const snap = { v: 1, at: Date.now(), data: data };
    list.unshift(snap);
    rawSet.call(localStorage, BK_SLOTS, JSON.stringify(list.slice(0, MAX_SLOTS)));
    const c = counters(data);
    rawSet.call(localStorage, BK_META, JSON.stringify({ at: snap.at, chapters: c.chapters, answers: c.answers }));
  }

  function schedule() {
    if (timer) clearTimeout(timer);
    timer = setTimeout(() => { timer = null; writeSnapshot(false); }, DEBOUNCE);
  }

  // Jede Änderung an pm.* lösen eine Sicherung aus (aber keine Rekursion)
  proto.setItem = function (key, value) {
    rawSet.call(this, key, value);
    if (this === window.localStorage && typeof key === 'string' &&
        key.indexOf(PREFIX) === 0 && key.indexOf(BK_PREFIX) !== 0) {
      schedule();
    }
  };

  /* ------------------------------------- Wiederherstellung beim Start -- */
  function restoreFromSlots() {
    const prog = rawGet.call(localStorage, 'pm.progress');
    let empty = true;
    if (prog) {
      try { empty = Object.keys(JSON.parse(prog)).length === 0; } catch (e) { empty = true; }
    }
    if (!empty) return null;
    const list = slots();
    const best = list.find((s) => s && s.data && s.data['pm.progress']);
    if (!best) return null;
    Object.keys(best.data).forEach((k) => rawSet.call(localStorage, k, best.data[k]));
    const c = counters(best.data);
    // Nur melden, wenn wirklich etwas zurückgeholt wurde (nicht bei leerem Reset-Stand)
    if (!c.chapters && !c.answers) return null;
    return { at: best.at, chapters: c.chapters, answers: c.answers };
  }

  let autoRestored = null;
  try { autoRestored = restoreFromSlots(); } catch (e) { autoRestored = null; }

  /* -------------------------------------------------- Export/Import ---- */
  function exportObject() {
    return { app: 'Ploger Method', schema: 1, at: Date.now(), data: collect() };
  }

  function download() {
    const json = JSON.stringify(exportObject(), null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'ploger-lernstand-' + new Date().toISOString().slice(0, 10) + '.json';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 5000);
  }

  function toCode() {
    return btoa(encodeURIComponent(JSON.stringify(exportObject())));
  }

  function apply(data, at) {
    if (!data || typeof data !== 'object') throw new Error('keine Daten');
    const keys = Object.keys(data).filter((k) => k.indexOf(PREFIX) === 0 && k.indexOf(BK_PREFIX) !== 0);
    if (!keys.length) throw new Error('keine pm.* Daten');
    // Erst die aktuelle Lage sichern, dann überschreiben
    writeSnapshot(true);
    keys.forEach((k) => rawSet.call(localStorage, k, data[k]));
    writeSnapshot(true);
    return { at: at || Date.now(), keys: keys.length, chapters: counters(data).chapters };
  }

  function fromCode(str) {
    const clean = String(str || '').trim().replace(/\s+/g, '');
    if (!clean) throw new Error('leer');
    let json;
    try { json = decodeURIComponent(atob(clean)); } catch (e) { json = clean; }
    const obj = JSON.parse(json);
    return apply(obj.data || obj, obj.at);
  }

  function importFile(file, cb) {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const obj = JSON.parse(String(reader.result));
        apply(obj.data || obj, obj.at);
        cb(null);
      } catch (e) { cb(e); }
    };
    reader.onerror = () => cb(new Error('Datei nicht lesbar'));
    reader.readAsText(file);
  }

  /* -------------------------------------------------- UI -------------- */
  function fmtDate(ts) {
    try {
      return new Date(ts).toLocaleString(lang() === 'de' ? 'de-DE' : 'en-GB',
        { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' });
    } catch (e) { return '—'; }
  }

  function statusText() {
    let meta = null;
    try { meta = JSON.parse(rawGet.call(localStorage, BK_META) || 'null'); } catch (e) { meta = null; }
    const t = S();
    if (!meta) return t.none;
    return `${t.last}: ${fmtDate(meta.at)} · ${meta.chapters} ${t.chapters} · ${meta.answers} ${t.answers}`;
  }

  function ensureUI() {
    const card = document.querySelector('#settingsModal .modal-card');
    if (!card || card.querySelector('#stateField')) return;
    const t = S();
    const box = document.createElement('div');
    box.className = 'field';
    box.id = 'stateField';
    box.innerHTML = `
      <label>${t.title}</label>
      <p class="hint" id="stateStatus"></p>
      <div class="state-actions">
        <button class="ghost small" id="btnBackupDown">${t.export}</button>
        <button class="ghost small" id="btnBackupFile">${t.import}</button>
        <button class="ghost small" id="btnBackupCode">${t.copy}</button>
        <button class="ghost small" id="btnBackupPaste">${t.paste}</button>
      </div>
      <input type="file" id="stateFile" accept="application/json,.json" hidden>
      <div class="code-box hidden" id="codeBox">
        <textarea id="codeArea" spellcheck="false" placeholder="Code …"></textarea>
        <div class="state-actions">
          <button class="primary small" id="btnCodeApply">${t.apply}</button>
          <button class="ghost small" id="btnCodeCancel">${t.cancel}</button>
        </div>
      </div>`;
    // hinter das Reset-Feld hängen
    const resetRow = card.querySelector('#btnReset');
    const anchor = resetRow ? resetRow.closest('.field') : null;
    if (anchor && anchor.parentNode === card) card.insertBefore(box, anchor.nextSibling);
    else card.appendChild(box);

    const status = box.querySelector('#stateStatus');
    status.textContent = statusText();

    const codeBox = box.querySelector('#codeBox');
    const area = box.querySelector('#codeArea');

    box.querySelector('#btnBackupDown').onclick = () => download();

    box.querySelector('#btnBackupFile').onclick = () => box.querySelector('#stateFile').click();
    box.querySelector('#stateFile').onchange = (e) => {
      const f = e.target.files && e.target.files[0];
      if (!f) return;
      importFile(f, (err) => {
        if (err) { status.textContent = S().fail + err.message; return; }
        status.textContent = S().done;
        setTimeout(() => location.reload(), 700);
      });
    };

    box.querySelector('#btnBackupCode').onclick = () => {
      const code = toCode();
      codeBox.classList.remove('hidden');
      area.value = code;
      area.select();
      const done = () => { status.textContent = S().copied; };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(code).then(done).catch(done);
      } else { done(); }
    };

    box.querySelector('#btnBackupPaste').onclick = () => {
      codeBox.classList.remove('hidden');
      area.value = '';
      area.focus();
    };

    box.querySelector('#btnCodeApply').onclick = () => {
      try {
        fromCode(area.value);
        status.textContent = S().done;
        setTimeout(() => location.reload(), 700);
      } catch (err) {
        status.textContent = S().fail + err.message;
      }
    };
    box.querySelector('#btnCodeCancel').onclick = () => codeBox.classList.add('hidden');

    // Status aktuell halten, wenn neue Daten dazukommen
    window.PMState.refreshStatus = () => { status.textContent = statusText(); };
  }

  window.PMState = {
    snapshot: () => writeSnapshot(true),
    download: download,
    code: toCode,
    restoreCode: fromCode,
    restoreObject: apply,
    exportObject: exportObject,
    status: statusText,
    refreshStatus: () => {},
    autoRestored: autoRestored,
    _collect: collect
  };

  // UI nach dem App-Start einhängen
  document.addEventListener('DOMContentLoaded', () => setTimeout(ensureUI, 300));
  // und beim Öffnen der Einstellungen aktualisieren
  document.addEventListener('click', (e) => {
    const b = e.target && e.target.closest ? e.target.closest('#btnSettings') : null;
    if (b) setTimeout(() => {
      ensureUI();
      if (window.PMState.refreshStatus) window.PMState.refreshStatus();
    }, 30);
  });

  // Beim Verlassen / Verstecken der Seite noch einmal sichern
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') writeSnapshot(false);
  });
  window.addEventListener('pagehide', () => writeSnapshot(false));
})();
