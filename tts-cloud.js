// Ploger Method — Cloud-Stimme (Google Cloud Text-to-Speech)
// Der API-Key bleibt ausschließlich auf diesem Gerät (localStorage) und geht
// direkt an googleapis.com — es gibt keinen Server dazwischen.
// Erzeugte Sätze werden als MP3 in IndexedDB zwischengespeichert: einmal
// gehört = sofort wieder abspielbar, auch ohne Netz.
(function () {
  'use strict';

  const KEY_STORE = 'pm.tts.key';
  const VOICE_STORE = 'pm.tts.cloudvoice';
  const API = 'https://texttospeech.googleapis.com/v1/text:synthesize';

  const lang = () => (window.PM && window.PM.lang ? window.PM.lang() : 'de');

  const TXT = {
    de: {
      title: 'Vorlese-Stimme (Cloud)',
      intro: 'Für eine wirklich natürliche Stimme wird der Satz bei Google in Sprache umgewandelt (Neural). Gratis-Kontingent: 1 Mio. Zeichen pro Monat.',
      keyLabel: 'Google API-Key',
      keyHint: 'Key nur auf diesem Gerät gespeichert. Anlegen: console.cloud.google.com → „Text-to-Speech API" aktivieren → Anmeldedaten → API-Key.',
      save: 'Speichern',
      saved: 'Key gespeichert.',
      cleared: 'Key gelöscht — es wird wieder die Systemstimme genutzt.',
      voiceLabel: 'Stimme',
      test: 'Stimme testen',
      testing: 'Lädt …',
      testText: 'Hörst du, wie dieser Ton nach oben zieht? Er will zur Oktave.',
      ok: 'Cloud-Stimme aktiv.',
      fail: 'Fehler: ',
      noKey: 'Noch kein Key hinterlegt — die App nutzt die Systemstimme.',
      remove: 'Key löschen',
      pre: 'Neural2',
      premium: 'Studio (beste Qualität, kleines Gratis-Kontingent)',
      usage: 'Zeichen im Zwischenspeicher'
    },
    en: {
      title: 'Reading voice (cloud)',
      intro: 'For a truly natural voice each sentence is converted to speech by Google (Neural). Free tier: 1M characters per month.',
      keyLabel: 'Google API key',
      keyHint: 'Key is stored on this device only. Create one: console.cloud.google.com → enable “Text-to-Speech API” → Credentials → API key.',
      save: 'Save',
      saved: 'Key saved.',
      cleared: 'Key removed — the system voice is used again.',
      voiceLabel: 'Voice',
      test: 'Test voice',
      testing: 'Loading …',
      testText: 'Do you hear how this note pulls upward? It wants to reach the octave.',
      ok: 'Cloud voice active.',
      fail: 'Error: ',
      noKey: 'No key yet — the app uses the system voice.',
      remove: 'Delete key',
      pre: 'Neural2',
      premium: 'Studio (best quality, small free quota)',
      usage: 'characters cached'
    }
  };
  const T = () => TXT[lang()];

  // Kuratierte Stimmen (Neural2 + WaveNet sind im Gratis-Kontingent, Studio nicht)
  const VOICES = [
    { id: 'de-DE-Neural2-F', lang: 'de-DE', label: 'Anna-artig · weiblich (Neural2-F)', tier: 'pre' },
    { id: 'de-DE-Neural2-A', lang: 'de-DE', label: 'männlich (Neural2-A)', tier: 'pre' },
    { id: 'de-DE-Neural2-C', lang: 'de-DE', label: 'weiblich (Neural2-C)', tier: 'pre' },
    { id: 'de-DE-Neural2-D', lang: 'de-DE', label: 'männlich (Neural2-D)', tier: 'pre' },
    { id: 'de-DE-Wavenet-F', lang: 'de-DE', label: 'weiblich (WaveNet-F)', tier: 'pre' },
    { id: 'de-DE-Wavenet-B', lang: 'de-DE', label: 'männlich (WaveNet-B)', tier: 'pre' },
    { id: 'de-DE-Studio-B', lang: 'de-DE', label: 'Studio · männlich', tier: 'studio' },
    { id: 'de-DE-Studio-C', lang: 'de-DE', label: 'Studio · weiblich', tier: 'studio' },
    { id: 'en-US-Neural2-F', lang: 'en-US', label: 'female (Neural2-F)', tier: 'pre' },
    { id: 'en-US-Neural2-J', lang: 'en-US', label: 'male (Neural2-J)', tier: 'pre' },
    { id: 'en-GB-Neural2-A', lang: 'en-GB', label: 'British, male (Neural2-A)', tier: 'pre' },
    { id: 'en-GB-Neural2-F', lang: 'en-GB', label: 'British, female (Neural2-F)', tier: 'pre' },
    { id: 'en-US-Studio-O', lang: 'en-US', label: 'Studio · female', tier: 'studio' }
  ];

  const getKey = () => {
    try { return localStorage.getItem(KEY_STORE) || ''; } catch (e) { return ''; }
  };
  const setKey = (k) => {
    try {
      if (k) localStorage.setItem(KEY_STORE, k);
      else localStorage.removeItem(KEY_STORE);
    } catch (e) { /* egal */ }
  };
  const getVoicePref = () => {
    try { return localStorage.getItem(VOICE_STORE) || ''; } catch (e) { return ''; }
  };
  const setVoicePref = (v) => {
    try {
      if (v) localStorage.setItem(VOICE_STORE, v);
      else localStorage.removeItem(VOICE_STORE);
    } catch (e) { /* egal */ }
  };

  function defaultVoice() {
    const l = lang();
    const list = VOICES.filter((v) => v.lang.indexOf(l === 'de' ? 'de' : 'en') === 0 && v.tier === 'pre');
    return (list[0] || VOICES[0]).id;
  }

  function currentVoice() {
    const pref = getVoicePref();
    const hit = VOICES.find((v) => v.id === pref);
    if (hit) return hit;
    const id = defaultVoice();
    return VOICES.find((v) => v.id === id) || VOICES[0];
  }

  function configured() {
    return !!(getKey() && currentVoice());
  }

  /* ------------------------------------------------ Cache (IndexedDB) -- */
  let dbPromise = null;
  const memCache = new Map();

  function db() {
    if (dbPromise) return dbPromise;
    dbPromise = new Promise((resolve) => {
      try {
        const req = indexedDB.open('pm-audio', 1);
        req.onupgradeneeded = () => {
          const d = req.result;
          if (!d.objectStoreNames.contains('clips')) d.createObjectStore('clips');
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => resolve(null);
      } catch (e) { resolve(null); }
    });
    return dbPromise;
  }

  async function cacheGet(k) {
    if (memCache.has(k)) return memCache.get(k);
    const d = await db();
    if (!d) return null;
    return new Promise((resolve) => {
      try {
        const tx = d.transaction('clips', 'readonly');
        const r = tx.objectStore('clips').get(k);
        r.onsuccess = () => {
          const blob = r.result;
          if (!blob) return resolve(null);
          const url = URL.createObjectURL(blob);
          memCache.set(k, url);
          resolve(url);
        };
        r.onerror = () => resolve(null);
      } catch (e) { resolve(null); }
    });
  }

  async function cachePut(k, blob) {
    const url = URL.createObjectURL(blob);
    memCache.set(k, url);
    const d = await db();
    if (!d) return url;
    try {
      const tx = d.transaction('clips', 'readwrite');
      tx.objectStore('clips').put(blob, k);
    } catch (e) { /* egal */ }
    return url;
  }

  const cacheKey = (text, voice, rate) => `${voice.id}|${rate}|${text}`;

  /* ---------------------------------------------------- Synthese ------- */
  async function synthesize(text, voice, rate) {
    const key = getKey();
    if (!key) throw new Error(T().noKey);
    const body = {
      input: { text: String(text).slice(0, 4800) },
      voice: { languageCode: voice.lang, name: voice.id },
      audioConfig: { audioEncoding: 'MP3', speakingRate: Math.min(1.6, Math.max(0.6, Number(rate) || 1)), pitch: 0 }
    };
    const res = await fetch(`${API}?key=${encodeURIComponent(key)}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    });
    let data = null;
    try { data = await res.json(); } catch (e) { data = null; }
    if (!res.ok || !data || !data.audioContent) {
      const msg = (data && data.error && data.error.message) || ('HTTP ' + res.status);
      throw new Error(msg);
    }
    const bin = atob(data.audioContent);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return new Blob([bytes], { type: 'audio/mpeg' });
  }

  const inflight = new Map();

  async function audioFor(text, rate) {
    const voice = currentVoice();
    const k = cacheKey(text, voice, rate);
    const hit = await cacheGet(k);
    if (hit) return hit;
    if (inflight.has(k)) return inflight.get(k);
    const p = synthesize(text, voice, rate)
      .then((blob) => {
        inflight.delete(k);
        return cachePut(k, blob);
      })
      .catch((err) => { inflight.delete(k); throw err; });
    inflight.set(k, p);
    return p;
  }

  function prefetch(text, rate) {
    if (!configured()) return;
    const voice = currentVoice();
    const k = cacheKey(text, voice, rate);
    if (memCache.has(k)) return;
    audioFor(text, rate).catch(() => { /* still */ });
  }

  /* ---------------------------------------------------- Einstellungen -- */
  function buildUI() {
    const card = document.querySelector('#settingsModal .modal-card');
    if (!card || card.querySelector('#cloudField')) return;
    const t = T();
    const box = document.createElement('div');
    box.className = 'field';
    box.id = 'cloudField';
    box.innerHTML = `
      <label>${t.title}</label>
      <p class="hint">${t.intro}</p>
      <div class="cloud-row">
        <input type="password" id="cloudKey" placeholder="AIza…" autocomplete="off" spellcheck="false">
        <button class="ghost small" id="cloudSave">${t.save}</button>
      </div>
      <p class="hint" id="cloudStatus"></p>
      <div class="cloud-row">
        <select id="cloudVoice" class="scale-select"></select>
        <button class="ghost small" id="cloudTest">${t.test}</button>
      </div>
      <p class="hint">${t.keyHint}</p>`;
    const anchor = card.querySelector('#stateField') || card.lastElementChild;
    card.insertBefore(box, anchor.nextSibling);

    const keyInput = box.querySelector('#cloudKey');
    const status = box.querySelector('#cloudStatus');
    const sel = box.querySelector('#cloudVoice');
    const testBtn = box.querySelector('#cloudTest');

    const fillVoices = () => {
      sel.innerHTML = '';
      const l = lang();
      VOICES.filter((v) => v.lang.indexOf(l === 'de' ? 'de' : 'en') === 0).forEach((v) => {
        const o = document.createElement('option');
        o.value = v.id;
        o.textContent = v.label;
        if (v.id === currentVoice().id) o.selected = true;
        sel.appendChild(o);
      });
    };
    fillVoices();

    const refresh = () => {
      const has = !!getKey();
      status.textContent = has ? T().ok : T().noKey;
      status.style.color = has ? 'var(--accent2)' : '';
      testBtn.disabled = !has;
    };
    refresh();

    keyInput.value = getKey();
    box.querySelector('#cloudSave').onclick = () => {
      const v = keyInput.value.trim();
      setKey(v);
      status.textContent = v ? T().saved : T().cleared;
      refresh();
      if (window.PMReader && window.PMReader.refreshVoices) window.PMReader.refreshVoices();
    };
    sel.onchange = () => {
      setVoicePref(sel.value);
      if (window.PMReader && window.PMReader.refreshVoices) window.PMReader.refreshVoices();
    };
    testBtn.onclick = async () => {
      const old = testBtn.textContent;
      testBtn.textContent = T().testing;
      testBtn.disabled = true;
      try {
        const url = await audioFor(T().testText, 1);
        const a = new Audio(url);
        a.play().catch(() => {});
        status.textContent = T().ok;
      } catch (err) {
        status.textContent = T().fail + err.message;
        status.style.color = 'var(--red)';
      }
      testBtn.textContent = old;
      testBtn.disabled = !getKey();
    };
    window.PMCloud._refreshUI = refresh;
  }

  window.PMCloud = {
    configured: configured,
    key: getKey,
    setKey: setKey,
    voice: currentVoice,
    voices: () => VOICES,
    audioFor: audioFor,
    prefetch: prefetch,
    synthesize: synthesize,
    label: () => currentVoice().label,
    _refreshUI: () => {},
    _buildUI: buildUI
  };

  document.addEventListener('DOMContentLoaded', () => setTimeout(buildUI, 350));
  document.addEventListener('click', (e) => {
    const b = e.target && e.target.closest ? e.target.closest('#btnSettings') : null;
    if (b) setTimeout(buildUI, 40);
  });
})();
