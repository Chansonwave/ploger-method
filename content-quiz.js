// Ploger Method — zusätzliche Quizfragen pro Kapitel (Verständnis-Check zum Gelesenen).
// Wird beim Start an die vorhandenen Fragen aus content.js angehängt.
// Prinzip: jede Frage prüft einen Begriff oder ein Missverständnis aus dem Kapiteltext,
// nicht das Gehör — das Hören prüft die Übung.

const QUIZ_EXTRA = {
  start: [
    {
      q: { de: 'Was ist ein Halbton?', en: 'What is a semitone?' },
      options: [
        { de: 'Der kleinste Schritt auf dem Klavier — eine Taste weiter, weiß oder schwarz', en: 'The smallest step on the piano — one key further, white or black' },
        { de: 'Zwei Töne, die zusammen klingen', en: 'Two pitches sounding together' },
        { de: 'Eine ganze Tonleiter', en: 'A whole scale' }
      ],
      correct: 0,
      explain: { de: 'Vom C zum Cis ist ein Halbton, ebenso von E zum F. Zwölf Halbtöne = eine Oktave.', en: 'From C to C♯ is one semitone, likewise E to F. Twelve semitones = one octave.' }
    },
    {
      q: { de: 'Was bedeutet „Quart“ genau?', en: 'What exactly does "fourth" mean?' },
      options: [
        { de: 'Der vierte Ton der Tonleiter — C–F sind 5 Halbtöne', en: 'The fourth note of the scale — C–F is 5 semitones' },
        { de: 'Vier Töne gleichzeitig', en: 'Four pitches at once' },
        { de: 'Der vierte Ton einer Melodie', en: 'The fourth note of a melody' }
      ],
      correct: 0,
      explain: { de: 'Zähle C(1) D(2) E(3) F(4): F ist der vierte Ton → Quart. In Halbtönen sind es 5 → Di-Chord 5.', en: 'Count C(1) D(2) E(3) F(4): F is the fourth note → fourth. In semitones that is 5 → di-chord 5.' }
    },
    {
      q: { de: 'C–G: welche Di-Chord-Zahl und welcher Name?', en: 'C–G: which di-chord number and which name?' },
      options: [
        { de: '7 · reine Quint', en: '7 · perfect fifth' },
        { de: '5 · reine Quart', en: '5 · perfect fourth' },
        { de: '9 · große Sexte', en: '9 · major sixth' }
      ],
      correct: 0,
      explain: { de: 'C(1) D(2) E(3) F(4) G(5): G ist der fünfte Ton → Quint; in Halbtönen 7.', en: 'C(1) D(2) E(3) F(4) G(5): G is the fifth note → fifth; in semitones 7.' }
    }
  ],

  category: [
    {
      q: { de: 'Du hörst 4 Pulse pro Sekunde, der Klang reibt aber. Was ist die Familie?', en: 'You hear 4 pulses per second, but the sound rubs. What is the family?' },
      options: [
        { de: 'modal — der Puls entscheidet die Familie, nicht die Farbe', en: 'modal — the pulse decides the family, not the colour' },
        { de: 'dissonant, weil es reibt', en: 'dissonant, because it rubs' },
        { de: 'perfect, weil 4 Pulse zu 2 gehören', en: 'perfect, because 4 pulses belong to 2' }
      ],
      correct: 0,
      explain: { de: 'Familie und Farbe sind zwei getrennte Merkmale. „Es reibt“ ist die Farbe (Kapitel 2), nicht die Familie.', en: 'Family and colour are two separate features. "It rubs" is the colour (chapter 2), not the family.' }
    },
    {
      q: { de: 'Warum bleibt die Pulsrate in jeder Lage gleich?', en: 'Why does the pulse rate stay the same in every register?' },
      options: [
        { de: 'Weil sie zur Familie des Klangs gehört, nicht zu seiner Tonhöhe', en: 'Because it belongs to the family of the sound, not to its pitch' },
        { de: 'Weil die App alles gleich laut abspielt', en: 'Because the app plays everything equally loud' },
        { de: 'Weil tiefe Töne immer langsamer schwingen', en: 'Because low pitches always vibrate more slowly' }
      ],
      correct: 0,
      explain: { de: 'Die Rate ist der stabile Teil des Klangs — nur die Deutlichkeit ändert sich mit der Lage. Deshalb ist Zählen verlässlicher als Schätzen.', en: 'The rate is the stable part of the sound — only clarity changes with register. Which is why counting beats estimating.' }
    }
  ],

  harmonicity: [
    {
      q: { de: 'Welcher Oberton des Grundtons ist die große Terz?', en: 'Which overtone of the fundamental is the major third?' },
      options: [
        { de: 'Der 5. Partial', en: 'The 5th partial' },
        { de: 'Der 3. Partial', en: 'The 3rd partial' },
        { de: 'Der 7. Partial', en: 'The 7th partial' }
      ],
      correct: 0,
      explain: { de: '3. Partial = Quint, 4. = Doppeloktave, 5. = große Terz darüber. Darum ist die große Terz grün.', en: '3rd partial = fifth, 4th = double octave, 5th = major third above. That is why the major third is green.' }
    },
    {
      q: { de: 'C + B (kleine Septime) ist dissonant. Ist es auch grün oder rot?', en: 'C + B♭ (minor seventh) is dissonant. Is it also green or red?' },
      options: [
        { de: 'Grün — das B ist der 7. Oberton des C', en: 'Green — the B♭ is the 7th overtone of C' },
        { de: 'Rot, weil dissonante Klänge immer reiben', en: 'Red, because dissonant sounds always rub' },
        { de: 'Das kann man nicht hören', en: 'That cannot be heard' }
      ],
      correct: 0,
      explain: { de: 'Dissonanz und Farbe sind unabhängig: Die kleine Septime reibt nicht, sie rauht nur. Mahler-Klang: dissonant *und* harmonisch.', en: 'Dissonance and colour are independent: the minor seventh does not rub, it is merely rough. The Mahler sound: dissonant *and* harmonic.' }
    }
  ],

  polarity: [
    {
      q: { de: 'Was ist mit dem „Anker“ gemeint?', en: 'What is meant by the "anchor"?' },
      options: [
        { de: 'Die nächste Oktave des unteren Tons — dorthin zeigt der Klang', en: 'The nearest octave of the lower pitch — that is where the sound points' },
        { de: 'Der Grundton einer Tonart', en: 'The tonic of a key' },
        { de: 'Der lauteste Ton im Klang', en: 'The loudest pitch in the sound' }
      ],
      correct: 0,
      explain: { de: 'Das Ohr ortet immer den nächstgelegenen Bezugston des unteren Tons — unter oder über dem oberen Ton.', en: 'The ear always locates the nearest reference of the lower pitch — below or above the upper pitch.' }
    },
    {
      q: { de: 'C–D und C–H liegen fast gleich nah am C. Warum klingt C–H weiter?', en: 'C–D and C–B are almost equally close to C. Why does C–B sound wider?' },
      options: [
        { de: 'Weil das H zur Oktave hinaufgezogen wird — die Richtung täuscht die Größe', en: 'Because the B is pulled up to the octave — direction deceives the size' },
        { de: 'Weil es mehr Halbtöne sind', en: 'Because there are more semitones' },
        { de: 'Weil hohe Töne immer lauter sind', en: 'Because high pitches are always louder' }
      ],
      correct: 0,
      explain: { de: 'Der obere Ton einen Halbton unter der Oktave magnetisiert nach oben und wirkt dadurch weit, obwohl er nah liegt.', en: 'An upper pitch a semitone under the octave is magnetised upward and therefore feels wide although it lies close.' }
    }
  ],

  numbers: [
    {
      q: { de: 'In welcher Reihenfolge prüfst du einen Di-Chord?', en: 'In which order do you check a di-chord?' },
      options: [
        { de: 'Familie → Farbe → Richtung', en: 'Family → colour → direction' },
        { de: 'Farbe → Familie → Richtung', en: 'Colour → family → direction' },
        { de: 'Richtung → Familie → Farbe', en: 'Direction → family → colour' }
      ],
      correct: 0,
      explain: { de: 'Die Familie reduziert 11 auf 3, die Farbe meist auf 1, die Richtung löst die letzten Paare. Andersherum musst du raten.', en: 'The family reduces 11 to 3, colour usually to 1, direction settles the last pairs. The other way round you are guessing.' }
    },
    {
      q: { de: 'Warum rechnet Ploger in Zahlen statt in Namen?', en: 'Why does Ploger count in numbers instead of names?' },
      options: [
        { de: 'Weil Zahlen eindeutig, kurz und sprachunabhängig sind', en: 'Because numbers are unambiguous, short and language-independent' },
        { de: 'Weil Namen verboten sind', en: 'Because names are forbidden' },
        { de: 'Weil Zahlen leichter zu singen sind', en: 'Because numbers are easier to sing' }
      ],
      correct: 0,
      explain: { de: '„Große Terz“ sagt Größe und Abstand gleichzeitig und klingt in jeder Sprache anders. Die Zahl ist eindeutig.', en: '"Major third" says size and distance at once and differs per language. The number is unambiguous.' }
    }
  ],

  melody: [
    {
      q: { de: 'Welche Familie klingt in einer Melodie wie „wohin geht es?“', en: 'Which family in a melody sounds like "where is this going?"' },
      options: [
        { de: 'Die Sekunde', en: 'The second' },
        { de: 'Die Quart', en: 'The fourth' },
        { de: 'Die Terz', en: 'The third' }
      ],
      correct: 0,
      explain: { de: 'Sekunden = Bewegung/Unruhe (Bauch), Terzen = Zuneigung (Herz), Quarten = Denken (Kopf).', en: 'Seconds = motion (gut), thirds = affection (heart), fourths = thinking (head).' }
    },
    {
      q: { de: 'Was ist ein „melodischer“ Di-Chord?', en: 'What is a "melodic" di-chord?' },
      options: [
        { de: 'Zwei Töne direkt nacheinander statt gleichzeitig', en: 'Two pitches in direct succession instead of together' },
        { de: 'Ein besonders schöner Klang', en: 'An especially beautiful sound' },
        { de: 'Ein Dreiklang ohne Grundton', en: 'A triad without a root' }
      ],
      correct: 0,
      explain: { de: 'Ploger nennt auch Melodieschritte so — dieselben drei Merkmale gelten, nur nacheinander und mit Gedächtnis.', en: 'Ploger also calls melody steps that — the same three features apply, only in sequence and with memory.' }
    }
  ],

  tonality: [
    {
      q: { de: 'Welche Stufe zieht am stärksten nach oben?', en: 'Which degree pulls up most strongly?' },
      options: [
        { de: 'Die 7 (Leitton) — sie will zur Oktave', en: 'The 7 (leading tone) — it wants the octave' },
        { de: 'Die 5', en: 'The 5' },
        { de: 'Die 1', en: 'The 1' }
      ],
      correct: 0,
      explain: { de: 'Die 7 liegt einen Halbton unter der Oktave und wird am stärksten nach oben magnetisiert; die 5 folgt.', en: 'The 7 sits a semitone under the octave and is magnetised upward most strongly; the 5 comes next.' }
    },
    {
      q: { de: 'Was ist ein „Drone“?', en: 'What is a "drone"?' },
      options: [
        { de: 'Ein Ton, der dauerhaft klingt und als „zu Hause“ (Tonika) dient', en: 'A pitch that keeps sounding and serves as "home" (tonic)' },
        { de: 'Ein besonders schneller Rhythmus', en: 'An especially fast rhythm' },
        { de: 'Ein Ton, der zu tief ist', en: 'A pitch that is too low' }
      ],
      correct: 0,
      explain: { de: 'Über dem Drone hörst du Melodietöne und bestimmst ihre Stufe — so übt Kapitel 6.', en: 'Above the drone you hear melody notes and determine their degree — that is how chapter 6 practises.' }
    }
  ],

  tracking: [
    {
      q: { de: 'Was machen die Schritte 4, 5 und 6 der Tracking Page?', en: 'What do steps 4, 5 and 6 of the tracking page do?' },
      options: [
        { de: 'Sie singen dieselben Töne — nur mit jeweils anderem Benennungssystem', en: 'They sing the same pitches — only with a different naming system each time' },
        { de: 'Sie transponieren die Zeile', en: 'They transpose the line' },
        { de: 'Sie fügen neue Töne hinzu', en: 'They add new pitches' }
      ],
      correct: 0,
      explain: { de: 'Einmal Zahlen, einmal Di-Chord-Beschreibung, einmal Solfège-Namen: drei Schichten über demselben Tonmaterial.', en: 'Once numbers, once the di-chord description, once solfège names: three layers over the same material.' }
    },
    {
      q: { de: 'Welches Benennungssystem lehnt Ploger ab?', en: 'Which naming system does Ploger reject?' },
      options: [
        { de: 'Movable do (wechselndes Do)', en: 'Movable do' },
        { de: 'Fix-do-Silben', en: 'Fixed-do syllables' },
        { de: 'Zahlen für Skalenstufen', en: 'Numbers for scale degrees' }
      ],
      correct: 0,
      explain: { de: 'Sie arbeitet mit fixem Do: ein Tonname muss immer derselbe sein, sonst entsteht Verwirrung.', en: 'She works with fixed do: a pitch name must always be the same, otherwise confusion follows.' }
    }
  ],

  errors: [
    {
      q: { de: 'Was ist der „Adlerblick“?', en: 'What is "eagle vision"?' },
      options: [
        { de: 'Den ganzen Vorrat überblicken: 12 Töne, 11 Di-Chords — dann überrascht nichts', en: 'Surveying the whole vocabulary: 12 pitches, 11 di-chords — then nothing surprises you' },
        { de: 'Möglichst laut hören', en: 'Listening as loudly as possible' },
        { de: 'Die Augen schließen', en: 'Closing your eyes' }
      ],
      correct: 0,
      explain: { de: 'Der Adler steigt höher, statt näher heranzugehen — Abstand statt Anspannung. Gegenmittel zur Reaktion.', en: 'The eagle gains altitude instead of moving closer — distance instead of tension. The antidote to reaction.' }
    },
    {
      q: { de: 'Du antwortest, bevor der Klang zu Ende ist — und falsch. Welche Ursache?', en: 'You answer before the sound ends — and wrongly. Which cause?' },
      options: [
        { de: 'Antizipation', en: 'Anticipation' },
        { de: 'Reaktion', en: 'Reaction' },
        { de: 'Zurückblicken', en: 'Looking back' }
      ],
      correct: 0,
      explain: { de: 'Zu früh = der Kopf hat den Sinnen zuvorgegriffen. Gegenmittel: das Ohr führen lassen.', en: 'Too early = the head ran ahead of the senses. Antidote: let the ear lead.' }
    }
  ],

  tuning: [
    {
      q: { de: 'Warum klingt ein perfekt reiner Unison wie ein ganzer Chor?', en: 'Why does a perfectly pure unison sound like a whole choir?' },
      options: [
        { de: 'Weil Grundton und alle Obertöne exakt zusammenfallen', en: 'Because fundamental and all overtones coincide exactly' },
        { de: 'Weil zwei Instrumente doppelt so laut sind', en: 'Because two instruments are twice as loud' },
        { de: 'Weil das Mikrofon übersteuert', en: 'Because the microphone clips' }
      ],
      correct: 0,
      explain: { de: 'Sind die Obertöne deckungsgleich, treten sie hörbar hervor — Ploger nennt das „Musik der Sphären“. Vibrato zerstört den Effekt.', en: 'When the overtones coincide they step forward audibly — Ploger calls it "music of the spheres". Vibrato destroys the effect.' }
    },
    {
      q: { de: 'Was macht der „Halbton-Trick“?', en: 'What does the "semitone trick" do?' },
      options: [
        { de: 'Er macht einen Oberton hörbar, indem man einen Halbton daneben spielt und ihn dann wegnimmt', en: 'It makes an overtone audible by playing a semitone beside it and then removing it' },
        { de: 'Er stimmt das Klavier', en: 'It tunes the piano' },
        { de: 'Er verdoppelt die Lautstärke', en: 'It doubles the volume' }
      ],
      correct: 0,
      explain: { de: 'Der Halbton „will“ zum Oberton — nimmt man ihn weg, rastet der Partial hörbar ein. Wie ein Laserpointer neben dem Objekt.', en: 'The semitone "wants" to go to the overtone — remove it and the partial clicks into place audibly. Like a laser pointer held beside the object.' }
    }
  ]
};

if (typeof CHAPTER_EXTRAS !== 'undefined') {
  Object.keys(QUIZ_EXTRA).forEach((id) => {
    if (!CHAPTER_EXTRAS[id]) CHAPTER_EXTRAS[id] = {};
    CHAPTER_EXTRAS[id].extraQuestions = QUIZ_EXTRA[id];
  });
}
