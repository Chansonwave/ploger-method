// Ploger Method — Audio-Engine
// Additiver Synth: Grundton mit Obertonreihe (keine Klavier-Samples, weil Samples die
// Obertöne maskieren — siehe Ploger, "3 Intervals, Dichords and the Overtone Series").
const AudioEngine = (() => {
  let ctx = null;
  let master = null;

  const settings = {
    partials: 4,      // Oberton-Reichtum 1..6
    pulseAssist: true, // Puls-Hilfe: 8/4/2 Hz Amplituden-Modulation als Lernhilfe
    tempo: 60,
    volume: 0.8
  };

  const CATEGORY_RATE = { dissonant: 8, modal: 4, perfect: 2 };

  function ensure() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      ctx = new AC();
      master = ctx.createGain();
      master.gain.value = settings.volume * 0.5;
      master.connect(ctx.destination);
    }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }

  function setVolume(v) {
    settings.volume = v;
    if (master) master.gain.value = v * 0.5;
  }

  const midiToFreq = (m) => 440 * Math.pow(2, (m - 69) / 12);

  // Ein Ton = Sinus-Stack (1..n Partialtöne), abfallende Amplitude.
  function makeTone(freq, t0, dur, level, partials) {
    const g = ctx.createGain();
    g.gain.setValueAtTime(0, t0);
    g.gain.linearRampToValueAtTime(level, t0 + 0.012);
    g.gain.setValueAtTime(level, t0 + Math.max(0.02, dur - 0.09));
    g.gain.linearRampToValueAtTime(0, t0 + dur);
    g.connect(master);

    const oscs = [];
    const n = Math.max(1, partials | 0);
    let norm = 0;
    for (let i = 1; i <= n; i++) norm += 1 / Math.pow(i, 1.3);
    for (let i = 1; i <= n; i++) {
      const o = ctx.createOscillator();
      o.type = 'sine';
      o.frequency.value = freq * i;
      const og = ctx.createGain();
      og.gain.value = (1 / Math.pow(i, 1.3)) / norm;
      o.connect(og).connect(g);
      o.start(t0);
      o.stop(t0 + dur + 0.02);
      oscs.push(o);
    }
    return { gain: g, oscs, end: t0 + dur };
  }

  // Di-Chord spielen.
  // lowerMidi: unterer Ton, semis: Halbtöne nach oben (0..11)
  // opts: { dur, category (für Puls-Hilfe), partials, upperPartials }
  function playDiChord(lowerMidi, semis, opts = {}) {
    ensure();
    const dur = opts.dur != null ? opts.dur : 0.75;
    const partials = opts.partials != null ? opts.partials : settings.partials;
    const t0 = ctx.currentTime + 0.03;
    const lower = midiToFreq(lowerMidi);
    const upper = midiToFreq(lowerMidi + semis);

    // Summen-Bus; hier sitzt ggf. die Puls-Hilfe.
    const bus = ctx.createGain();
    bus.connect(master);
    let amGain = null, lfo = null;

    const rate = opts.category ? CATEGORY_RATE[opts.category] : null;
    if (rate && settings.pulseAssist) {
      amGain = ctx.createGain();
      amGain.gain.value = 0.5;
      amGain.connect(bus);
      lfo = ctx.createOscillator();
      lfo.type = 'sine';
      lfo.frequency.value = rate;
      const depth = ctx.createGain();
      depth.gain.value = 0.5;
      lfo.connect(depth).connect(amGain.gain);
      lfo.start(t0);
      lfo.stop(t0 + dur + 0.1);
    }
    const target = amGain || bus;

    const lowerPartials = partials;
    const upperPartials = opts.upperPartials != null ? opts.upperPartials : Math.max(1, Math.min(2, partials));

    const t1 = makeTone(lower, t0, dur, 0.42, lowerPartials);
    const t2 = semis === 0 ? null : makeTone(upper, t0, dur, 0.34, upperPartials);
    t1.gain.disconnect();
    t1.gain.connect(target);
    if (t2) { t2.gain.disconnect(); t2.gain.connect(target); }

    return dur;
  }

  // Zwei Töne nacheinander (melodischer Di-Chord)
  function playMelodic(lowerMidi, semis, opts = {}) {
    ensure();
    const beat = opts.dur || 0.38;
    const t0 = ctx.currentTime + 0.03;
    const partials = opts.partials != null ? opts.partials : settings.partials;
    const f1 = midiToFreq(lowerMidi), f2 = midiToFreq(lowerMidi + semis);
    makeTone(f1, t0, beat, 0.4, partials);
    makeTone(f2, t0 + beat + 0.02, beat, 0.4, partials);
    return beat * 2 + 0.02;
  }

  // Oberton-Demo: Grundton mit n Partialtönen; optional ein Halbton neben einem Partial.
  function playOvertoneDemo(lowerMidi, partialIndex, opts = {}) {
    ensure();
    const t0 = ctx.currentTime + 0.03;
    const dur = opts.dur || 2.4;
    const f = midiToFreq(lowerMidi);
    const partials = opts.partials || 6;
    makeTone(f, t0, dur, 0.34, partials);

    if (partialIndex) {
      // Partial-Frequenz und den Halbton darüber
      const pf = f * partialIndex;
      const off = ctx.createOscillator();
      off.type = 'sine';
      off.frequency.value = pf * Math.pow(2, 1 / 12);
      const og = ctx.createGain();
      og.gain.setValueAtTime(0, t0 + 1.0);
      og.gain.linearRampToValueAtTime(0.16, t0 + 1.15);
      og.gain.setValueAtTime(0.16, t0 + dur - 0.25);
      og.gain.linearRampToValueAtTime(0, t0 + dur);
      off.connect(og).connect(master);
      off.start(t0 + 1.0);
      off.stop(t0 + dur + 0.02);

      // Partial selbst, erst zum Schluss (damit man den Unterschied hört)
      const pure = ctx.createOscillator();
      pure.type = 'sine';
      pure.frequency.value = pf;
      const pg = ctx.createGain();
      pg.gain.setValueAtTime(0, t0 + dur * 0.55);
      pg.gain.linearRampToValueAtTime(0.14, t0 + dur * 0.62);
      pg.gain.linearRampToValueAtTime(0, t0 + dur);
      pure.connect(pg).connect(master);
      pure.start(t0 + dur * 0.55);
      pure.stop(t0 + dur + 0.02);
    }
    return dur;
  }

  // Mehrere Einzeltöne nacheinander (Tonfolgen, Tracking-Page-Zeile)
  function playMany(notes, opts = {}) {
    ensure();
    const dur = opts.dur || 0.34;
    const partials = opts.partials != null ? opts.partials : settings.partials;
    const t0 = ctx.currentTime + 0.03;
    notes.forEach((m, i) => makeTone(midiToFreq(m), t0 + i * (dur + 0.02), dur, 0.36, partials));
    return notes.length * (dur + 0.02);
  }

  // Akkord (mehrere Töne gleichzeitig), z. B. Kadenz-Akkorde
  function playChord(midis, opts = {}) {
    ensure();
    const dur = opts.dur || 0.6;
    const t0 = ctx.currentTime + 0.02;
    const level = opts.level || 0.14;
    midis.forEach((m) => makeTone(midiToFreq(m), t0, dur, level, Math.min(3, settings.partials)));
    return dur;
  }

  // Kadenz + Zielton für den Funktions-Trainer, absolut getaktet
  // chords: Array von Akkorden (jeweils Array von MIDI-Tönen), per: Dauer pro Akkord
  function fetQuestion(chords, per, noteMidi, noteDur, opts = {}) {
    ensure();
    const t0 = ctx.currentTime + 0.05;
    chords.forEach((ch, i) => {
      const start = t0 + i * per;
      ch.forEach((m) => makeTone(midiToFreq(m), start, per * 0.92, 0.13, Math.min(3, settings.partials)));
    });
    const noteStart = t0 + chords.length * per + 0.06;
    makeTone(midiToFreq(noteMidi), noteStart, noteDur, 0.34, settings.partials);
    return { noteStart: noteStart - t0, end: noteStart - t0 + noteDur };
  }

  // Ton + Auflösung (Funktion hörbar machen)
  function playResolve(noteMidi, tonicMidi, opts = {}) {
    ensure();
    const dur = opts.dur || 0.42;
    const t0 = ctx.currentTime + 0.03;
    makeTone(midiToFreq(noteMidi), t0, dur, 0.32, settings.partials);
    makeTone(midiToFreq(tonicMidi), t0 + dur + 0.03, dur, 0.34, settings.partials);
    return dur * 2 + 0.03;
  }

  // Drone (Orgelpunkt)
  function startDrone(midi, opts = {}) {
    ensure();
    const t0 = ctx.currentTime + 0.02;
    const f = midiToFreq(midi);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0, t0);
    g.gain.linearRampToValueAtTime(0.16, t0 + 0.4);
    g.connect(master);
    const oscs = [];
    for (let i = 1; i <= 4; i++) {
      const o = ctx.createOscillator();
      o.type = 'sine';
      o.frequency.value = f * i;
      const og = ctx.createGain();
      og.gain.value = 1 / (i * i);
      o.connect(og).connect(g);
      o.start(t0);
      oscs.push(o);
    }
    return {
      stop() {
        const t = ctx.currentTime;
        g.gain.cancelScheduledValues(t);
        g.gain.setValueAtTime(g.gain.value, t);
        g.gain.linearRampToValueAtTime(0, t + 0.3);
        oscs.forEach((o) => o.stop(t + 0.35));
      }
    };
  }

  return { ensure, playDiChord, playMelodic, playOvertoneDemo, startDrone, setVolume, settings, midiToFreq, CATEGORY_RATE, playMany, playChord, fetQuestion, playResolve };
})();
