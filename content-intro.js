// Ploger Method — Einführung in Klardeutsch (überschreibt Kapitel 0 aus content-extra.js).
// Ziel: kein Vorwissen. Jeder Begriff wird erklärt, bevor er benutzt wird.
// Wird nach content-extra.js geladen und in CHAPTER_EXTRAS.start eingemischt.

const INTRO_EXTRA = {
  title: { de: 'Einführung: worum es überhaupt geht', en: 'Introduction: what this is all about' },

  lead: {
    de: 'Du willst hören, was du hörst — und es sofort benennen können. Diese Seite erklärt alle Wörter, die dafür nötig sind. Kein Vorwissen.',
    en: 'You want to hear what you hear — and name it at once. This page explains every word you need for that. No prior knowledge.'
  },

  body: {
    de: [
      '**1. Worum es geht — in drei Sätzen.** In Musik gibt es kein „Moment mal, ich überlege noch“: Sie läuft weiter, ob du mitgekommen bist oder nicht. Normale Gehörbildung übt genau das Falsche — erst hören, dann lange nachdenken, dann nachträglich benennen. Hier übst du **benennen, während es klingt**. Das ist der einzige Unterschied, aber er ist entscheidend.',

      '**2. Die Töne: 12 Stück, dann wiederholt sich alles.** Nimm eine Klaviertaste, egal welche. Zähle 12 Tasten nach oben (7 weiße und 5 schwarze) — dann bist du beim selben Tonname angelangt, nur höher. Ein einzelner Schritt von Taste zu Taste (auch von weiß nach schwarz) heißt **Halbton**. Zwölf Halbtöne bis zum nächsten gleichen Ton heißen **Oktave**. Beispiel: vom C nach oben sind es 12 Halbtöne bis zum nächsten C. Mehr Töne gibt es nicht — nur diese 12, in jeder Lage wieder.',

      '**3. Zwei Töne gleichzeitig: der „Di-Chord“.** Wenn zwei Töne zusammen klingen, nennen wir das hier **Di-Chord** (gesprochen: *dai-kord*, von „di“ = zwei, wie „Dreiklang“ = drei Töne). Beispiel: C und E gleichzeitig. Es gibt genau **11** solcher Paare pro Oktave, wenn man vom unteren Ton nach oben zählt. Das ist der ganze Lernstoff dieser App — 11 Gegenstände, keine Vokabelflut.',

      '**4. Wie man Paare abzählt: in Halbtönen.** Vom unteren Ton aus Schritt für Schritt nach oben: C → Cis = **1** · C → D = **2** · C → Dis = **3** · C → E = **4** · C → F = **5** · C → Fis = **6** · C → G = **7** · C → As = **8** · C → A = **9** · C → B = **10** · C → H = **11**. Bei Ploger ist diese Zahl der **Name** des Klangs: „C + E ist ein Vierer“. Vorteil: kurz, eindeutig, in jeder Sprache gleich.',

      '**5. Die alten Namen (Quart, Terz, …) — einfach erklärt.** Die klassische Musiklehre zählt nicht Halbtöne, sondern **Stufen der Tonleiter**. Beispiel C–F: Zähle in der Tonleiter C, D, E, F — F ist der **vierte** Ton. „Quart“ heißt also nichts anderes als „der vierte Ton“ (lateinisch *quartus* = vierter). Genauso: **Sekunde** = zweiter Ton · **Terz** = dritter · **Quart** = vierter · **Quint** = fünfter · **Sexte** = sechster · **Septime** = siebter · **Oktave** = achter (und wieder derselbe Tonname). Das sind keine Fremdwörter für etwas Neues, sondern nur Ordnungszahlen.',

      '**6. Achtung, zwei Zählweisen für dieselbe Sache.** C–F ist die **Quart** (der 4. Ton der Tonleiter) und gleichzeitig der **Di-Chord 5** (5 Halbtöne). Beides ist richtig — es sind zwei verschiedene Zählungen. In dieser App rechnen wir mit **Halbtönen**, weil das eindeutig ist. Merkregel: Quart = 5 Halbtöne, Quint = 7 Halbtöne. Wenn du beide Zahlen im Kopf hast, bist du nie verwirrt. (Die Tabelle unter diesem Text zeigt alles auf einen Blick.)',

      '**7. Was eine „Eselsbrücke“ ist.** Eine Eselsbrücke ist eine Merkhilfe — ein Spruch oder eine bekannte Melodie, an der man etwas wiedererkennt. Im Gehörtraining ist das sehr verbreitet: Man lernt zum Beispiel „eine Quart klingt wie der Anfang von *Here comes the bride*“ (der Hochzeitsmarsch). Dann hört man die zwei Töne und singt innerlich die Melodie mit, um zu merken, dass es eine Quart war.',

      '**8. Warum dieses Verfahren nicht funktioniert.** Drei Gründe, alle ganz praktisch: **(a)** Um die Melodie richtig zu singen, musst du die Quart schon hören können — du brauchst also genau die Fähigkeit, die du gerade lernen willst. Das ist ein Kreislauf. **(b)** Dieselbe Quart klingt in verschiedenen Tonarten völlig unterschiedlich; die Melodie hilft nur in einem einzigen Spezialfall. **(c)** Bei zwei gleichzeitig angeschlagenen Tönen gibt es gar keine Melodie, an der du dich festhalten könntest. Ploger nennt diese Merk-Melodien **„Ton-Bits“** und lehnt sie deshalb ab — nicht weil sie dumm sind, sondern weil sie den Lernschritt überspringen.',

      '**9. Was wir stattdessen tun: drei Merkmale statt einer Eselsbrücke.** Ploger hat beobachtet, dass man jeden Di-Chord an drei Dingen direkt hören kann. Du musst nichts auswendig wissen und nichts rechnen — du beantwortest nur drei Fragen:',
      '**(1) Der Puls.** Manche Klänge flirren schnell (etwa **8** mal pro Sekunde, wie ein Tamburin), manche ruhig (**4**), manche fast gar nicht (**2**). Dieses Zählen ist das Erste, was du lernst — es ist am leichtesten zu hören und teilt die 11 Klänge in nur drei Gruppen.',
      '**(2) Die Farbe.** Verschmelzen die beiden Töne, als gehörten sie zusammen? Das heißt **harmonisch** (Bild: grün, offen, wie Sahne). Oder reiben sie sich, als wäre etwas Fremdes dabei? Das heißt **nicht-harmonisch** (Bild: rot, sauer, wie Zitrone).',
      '**(3) Die Richtung.** Zieht der obere Ton nach **unten** zum unteren hin, oder nach **oben** zur nächsten Oktave? Das brauchst du nur selten — nämlich um Terz von Sexte und Sekunde von Septime zu unterscheiden.',

      '**10. Ein Beispiel komplett durchgerechnet: C + E.** Puls: ruhig, etwa **4** mal pro Sekunde → *modal*. Farbe: E passt in die Obertöne von C → *grün, es verschmilzt*. Richtung: E zieht nach **unten** zum C. Alles zusammen: ein modaler, grüner Di-Chord mit Zug nach unten — das ist der **Di-Chord 4**, klassisch „große Terz“. Genau so läuft jedes Kapitel dieser App. Kein Raten, keine Eselsbrücke.',

      '**11. So ist die App aufgebaut.** Jedes Kapitel hat vier Teile: Erklärung lesen → **▶ Sequenz abspielen** (du hörst zuerst, worum es geht) → Übung mit 8–10 Aufgaben → zwei bis vier Textfragen zur Kontrolle. Unter jedem Kapiteltext findest du außerdem „Ziel dieser Übung“ (wofür das gut ist) und „Beispiele zum Mitdenken“ (durchgerechnete Fälle).',

      '**12. Was du hier nicht brauchst.** Kein absolutes Gehör (das ist etwas anderes und viel seltener). Keine Notenkenntnis für die Kapitel 1–6. Kein Instrument. Keine Theorieprüfung. Und keine Trefferquote, die über deinen Wert entscheidet.',

      '**13. Und wenn du etwas (noch) nicht hörst?** Das ist normal und so vorgesehen. Ploger hat in 40 Jahren Unterricht keinen Menschen mit „schlechtem Ohr“ getroffen — nur mit fehlender Benennung. Wenn eine Antwort danebengeht, sagt dir die App, *welches Merkmal* du gehört hast. Das ist der Lernstoff, nicht der Beweis, dass du es nicht kannst.'
    ],
    en: [
      '**1. What this is about — in three sentences.** Music has no "hold on, let me think": it keeps going whether or not you kept up. Ordinary ear training practises exactly the wrong thing — hear first, think for a while, name it afterwards. Here you practise **naming while it sounds**. That is the only difference, but it is the decisive one.',

      '**2. The pitches: twelve of them, then it repeats.** Take any piano key. Count twelve keys upward (seven white, five black) — you arrive at the same note name, only higher. One single step from key to key (white to black too) is a **semitone**. Twelve semitones up to the next identical note is an **octave**. Example: from C upward it is twelve semitones to the next C. There are no more pitches than that — just these twelve, in every register.',

      '**3. Two pitches at once: the "di-chord".** When two pitches sound together we call it a **di-chord** (say *die-chord*; "di" = two, like "triad" = three pitches). Example: C and E at the same time. There are exactly **11** such pairs per octave when you count upward from the lower pitch. That is the entire material of this app — eleven objects, not a flood of vocabulary.',

      '**4. How to count pairs: in semitones.** From the lower pitch, step by step upward: C → C♯ = **1** · C → D = **2** · C → D♯ = **3** · C → E = **4** · C → F = **5** · C → F♯ = **6** · C → G = **7** · C → A♭ = **8** · C → A = **9** · C → B♭ = **10** · C → B = **11**. For Ploger this number is the **name** of the sound: "C + E is a four". The advantage: short, unambiguous, the same in every language.',

      '**5. The old names (fourth, third, …) — simply explained.** Classical theory does not count semitones, it counts **steps of the scale**. Example C–F: count in the scale C, D, E, F — F is the **fourth** note. So "fourth" means nothing other than "the fourth note" (Latin *quartus* = fourth). Likewise: **second** = second note · **third** = third · **fourth** = fourth · **fifth** = fifth · **sixth** = sixth · **seventh** = seventh · **octave** = eighth (and the same note name again). These are not exotic terms for something new — just ordinal numbers.',

      '**6. Careful: two counting systems for the same thing.** C–F is the **fourth** (the 4th step of the scale) and at the same time **di-chord 5** (5 semitones). Both are correct — two different ways of counting. In this app we use **semitones**, because they are unambiguous. Rule of thumb: fourth = 5 semitones, fifth = 7 semitones. If you keep both numbers in mind you will never be confused. (The table below this text shows it all at a glance.)',

      '**7. What a "mnemonic" is.** A mnemonic is a memory aid — a phrase or a well-known melody in which you recognise something. In ear training this is very common: people learn "a fourth sounds like the beginning of *Here comes the bride*". Then, hearing two pitches, they sing the melody inwardly to notice that it was a fourth.',

      '**8. Why that method does not work.** Three practical reasons: **(a)** to sing the melody correctly you must already hear the fourth — that is precisely the skill you want to learn. It is a circle. **(b)** The same fourth sounds entirely different in different keys; the melody only helps in one single special case. **(c)** With two pitches struck together there is no melody to hold on to at all. Ploger calls these memory melodies **"tune bytes"** and rejects them — not because they are silly, but because they skip the learning step.',

      '**9. What we do instead: three features instead of a mnemonic.** Ploger observed that every di-chord can be heard directly through three things. You need no memorised knowledge and no calculation — you answer three questions:',
      '**(1) The pulse.** Some sounds flutter quickly (about **8** times per second, like a tambourine), some calmly (**4**), some hardly at all (**2**). Counting this is the first thing you learn — it is the easiest to hear and it divides the 11 sounds into just three groups.',
      '**(2) The colour.** Do the two pitches blend, as if they belonged together? That is **harmonic** (image: green, open, like cream). Or do they rub, as if something foreign were in there? That is **non-harmonic** (image: red, acidic, like lemon).',
      '**(3) The direction.** Does the upper pitch pull **down** to the lower one, or **up** toward the next octave? You need this only rarely — to tell third from sixth, and second from seventh.',

      '**10. One example worked through completely: C + E.** Pulse: calm, about **4** per second → *modal*. Colour: E fits into the overtones of C → *green, it blends*. Direction: E pulls **down** to C. All together: a modal, green di-chord with a downward pull — that is **di-chord 4**, classically a "major third". Every chapter of this app works exactly like this. No guessing, no mnemonic.',

      '**11. How the app is built.** Each chapter has four parts: read the explanation → **▶ play sequence** (you hear what it is about first) → an exercise with 8–10 items → two to four written questions. Under every chapter text you also find "goal of this exercise" (what it is good for) and "worked examples" (fully reasoned cases).',

      '**12. What you do not need here.** No absolute pitch (that is something else and far rarer). No note-reading for chapters 1–6. No instrument. No theory exam. And no hit rate that decides your worth.',

      '**13. And if you cannot hear something (yet)?** That is normal and intended. In 40 years of teaching Ploger has never met a person with a "bad ear" — only with missing naming. When an answer misses, the app tells you *which feature* you heard. That is the material, not proof that you cannot do it.'
    ]
  },

  table: {
    head: { de: ['Name', 'Stufe der Tonleiter', 'Halbtöne', 'Beispiel ab C', 'Di-Chord-Zahl'], en: ['Name', 'Scale step', 'Semitones', 'Example from C', 'Di-chord number'] },
    rows: [
      [{ de: 'Prime', en: 'unison' }, '1', '0', 'C – C', '0'],
      [{ de: 'kleine Sekunde', en: 'minor second' }, '2', '1', 'C – Cis', '1'],
      [{ de: 'große Sekunde', en: 'major second' }, '2', '2', 'C – D', '2'],
      [{ de: 'kleine Terz', en: 'minor third' }, '3', '3', 'C – Es', '3'],
      [{ de: 'große Terz', en: 'major third' }, '3', '4', 'C – E', '4'],
      [{ de: 'reine Quart', en: 'perfect fourth' }, '4', '5', 'C – F', '5'],
      [{ de: 'Tritonus', en: 'tritone' }, '4/5', '6', 'C – Fis', '6'],
      [{ de: 'reine Quint', en: 'perfect fifth' }, '5', '7', 'C – G', '7'],
      [{ de: 'kleine Sexte', en: 'minor sixth' }, '6', '8', 'C – As', '8'],
      [{ de: 'große Sexte', en: 'major sixth' }, '6', '9', 'C – A', '9'],
      [{ de: 'kleine Septime', en: 'minor seventh' }, '7', '10', 'C – B', '10'],
      [{ de: 'große Septime', en: 'major seventh' }, '7', '11', 'C – H', '11'],
      [{ de: 'Oktave', en: 'octave' }, '8', '12', 'C – C (höher)', '12']
    ],
    note: {
      de: 'Zwei Spalten sagen dasselbe: links der alte Name, rechts die Halbton-Zahl. Die Terz kann klein oder groß sein — deshalb zwei Zeilen. In dieser App rechnen wir mit der rechten Spalte.',
      en: 'Two columns say the same thing: the old name on the left, the semitone number on the right. A third can be minor or major — hence two rows. This app uses the right-hand column.'
    }
  },

  glossary: {
    de: [
      { term: { de: 'Ton / Pitch', en: 'pitch' }, text: { de: 'Eine Höhe, die man hört — nicht die geschriebene Note, sondern der Klang selbst.', en: 'A height you hear — not the written note, but the sound itself.' } },
      { term: { de: 'Halbton', en: 'semitone' }, text: { de: 'Der kleinste Schritt auf dem Klavier: eine Taste weiter, weiß oder schwarz. Vom C zum Cis ist ein Halbton.', en: 'The smallest step on the piano: one key further, white or black. From C to C♯ is one semitone.' } },
      { term: { de: 'Oktave', en: 'octave' }, text: { de: '12 Halbtöne. Danach beginnt alles von vorn — derselbe Tonname, nur höher oder tiefer.', en: '12 semitones. After that everything starts again — the same note name, one register higher or lower.' } },
      { term: { de: 'Di-Chord', en: 'di-chord' }, text: { de: 'Zwei Töne, die zusammen klingen (oder direkt nacheinander). Plogers Wort für das, was andere „Intervall“ nennen. Gesprochen: dai-kord.', en: 'Two pitches sounding together (or directly after each other). Ploger\u2019s word for what others call an "interval". Pronounced die-chord.' } },
      { term: { de: 'Di-Chord-Zahl', en: 'di-chord number' }, text: { de: 'Die Anzahl der Halbtöne vom unteren zum oberen Ton: 1 bis 11. C–E = 4, C–F = 5, C–G = 7.', en: 'The number of semitones from the lower to the upper pitch: 1 to 11. C–E = 4, C–F = 5, C–G = 7.' } },
      { term: { de: 'Terz, Quart, Quint …', en: 'third, fourth, fifth …' }, text: { de: 'Ordnungszahlen der Tonleiter: Terz = 3. Ton, Quart = 4. Ton, Quint = 5. Ton. Sie beschreiben dieselbe Sache wie die Di-Chord-Zahl, nur anders gezählt.', en: 'Ordinal numbers of the scale: third = 3rd note, fourth = 4th note, fifth = 5th note. They describe the same thing as the di-chord number, counted differently.' } },
      { term: { de: 'Eselsbrücke / Ton-Bit', en: 'mnemonic / tune byte' }, text: { de: 'Merk-Melodie wie „Here comes the bride“ für die Quart. Ploger lehnt sie ab: Sie setzt die Fähigkeit voraus, die sie vermitteln soll.', en: 'A memory melody such as "Here comes the bride" for the fourth. Ploger rejects it: it presupposes the skill it is meant to teach.' } },
      { term: { de: 'Puls / Kategorie', en: 'pulse / category' }, text: { de: 'Wie oft der Klang pro Sekunde flirrt: 8 (dissonant), 4 (modal) oder 2 (perfect). Die erste und leichteste Frage.', en: 'How often the sound flutters per second: 8 (dissonant), 4 (modal) or 2 (perfect). The first and easiest question.' } },
      { term: { de: 'harmonisch / nicht-harmonisch', en: 'harmonic / non-harmonic' }, text: { de: 'Harmonisch (grün): der obere Ton passt in die Obertöne des unteren, es verschmilzt. Nicht-harmonisch (rot): er passt nicht, es reibt.', en: 'Harmonic (green): the upper pitch fits into the overtones of the lower one, it blends. Non-harmonic (red): it does not fit, it rubs.' } },
      { term: { de: 'Polarität / Richtung', en: 'polarity / direction' }, text: { de: 'Zeigt der Klang nach unten (zum Anker darunter) oder nach oben (zur nächsten Oktave)? Unterscheidet Terz von Sexte.', en: 'Does the sound point down (to the anchor below) or up (to the next octave)? Separates third from sixth.' } },
      { term: { de: 'Obertöne', en: 'overtones' }, text: { de: 'Jeder Ton enthält leisere Töne mit: Oktave, Quint, große Terz … Sie entscheiden, ob ein Di-Chord grün oder rot ist.', en: 'Every pitch contains quieter pitches: octave, fifth, major third … They decide whether a di-chord is green or red.' } },
      { term: { de: 'Drone / Orgelpunkt', en: 'drone' }, text: { de: 'Ein Ton, der dauerhaft liegen bleibt. Die Übung in Kapitel 6 nutzt ihn als „zu Hause“ (Tonika).', en: 'A pitch that keeps sounding. The exercise in chapter 6 uses it as "home" (the tonic).' } },
      { term: { de: 'Tonika / Stufe', en: 'tonic / degree' }, text: { de: 'Die Tonika ist der Grundton einer Tonart („zu Hause“). Die Stufen 1–7 sind die Töne der Tonleiter darüber.', en: 'The tonic is the home note of a key. Degrees 1–7 are the notes of the scale above it.' } }
    ],
    en: [
      { term: { de: 'Ton / Pitch', en: 'pitch' }, text: { de: 'Eine Höhe, die man hört — nicht die geschriebene Note, sondern der Klang selbst.', en: 'A height you hear — not the written note, but the sound itself.' } },
      { term: { de: 'Halbton', en: 'semitone' }, text: { de: 'Der kleinste Schritt auf dem Klavier: eine Taste weiter. Vom C zum Cis ist ein Halbton.', en: 'The smallest step on the piano: one key further. From C to C♯ is one semitone.' } },
      { term: { de: 'Oktave', en: 'octave' }, text: { de: '12 Halbtöne. Danach beginnt alles von vorn — derselbe Tonname, nur höher oder tiefer.', en: '12 semitones. After that everything starts again — same note name, other register.' } },
      { term: { de: 'Di-Chord', en: 'di-chord' }, text: { de: 'Zwei Töne zusammen. Plogers Wort für „Intervall“. Gesprochen: dai-kord.', en: 'Two pitches together. Ploger\u2019s word for "interval". Pronounced die-chord.' } },
      { term: { de: 'Di-Chord-Zahl', en: 'di-chord number' }, text: { de: 'Halbtöne vom unteren zum oberen Ton: 1–11. C–E = 4, C–F = 5, C–G = 7.', en: 'Semitones from the lower to the upper pitch: 1–11. C–E = 4, C–F = 5, C–G = 7.' } },
      { term: { de: 'Terz, Quart, Quint …', en: 'third, fourth, fifth …' }, text: { de: 'Ordnungszahlen der Tonleiter (3., 4., 5. Ton) — dieselbe Sache, andere Zählung.', en: 'Ordinal numbers of the scale (3rd, 4th, 5th note) — same thing, different counting.' } },
      { term: { de: 'Eselsbrücke / Ton-Bit', en: 'mnemonic / tune byte' }, text: { de: 'Merk-Melodie wie „Here comes the bride“. Wird hier nicht benutzt — sie setzt die gesuchte Fähigkeit voraus.', en: 'Memory melody such as "Here comes the bride". Not used here — it presupposes the very skill being sought.' } },
      { term: { de: 'Puls / Kategorie', en: 'pulse / category' }, text: { de: 'Flirren pro Sekunde: 8 (dissonant), 4 (modal), 2 (perfect).', en: 'Flutter per second: 8 (dissonant), 4 (modal), 2 (perfect).' } },
      { term: { de: 'harmonisch / nicht-harmonisch', en: 'harmonic / non-harmonic' }, text: { de: 'Grün (verschmilzt) oder rot (reibt).', en: 'Green (blends) or red (rubs).' } },
      { term: { de: 'Polarität / Richtung', en: 'polarity / direction' }, text: { de: 'Zieht der Klang nach unten oder nach oben?', en: 'Does the sound pull down or up?' } },
      { term: { de: 'Obertöne', en: 'overtones' }, text: { de: 'Leisere Töne im Ton selbst: Oktave, Quint, große Terz … Sie entscheiden grün oder rot.', en: 'Quieter pitches inside the pitch itself: octave, fifth, major third … They decide green or red.' } },
      { term: { de: 'Drone / Orgelpunkt', en: 'drone' }, text: { de: 'Ein dauerhaft klingender Ton — das „zu Hause“ in Kapitel 6.', en: 'A continuously sounding pitch — "home" in chapter 6.' } },
      { term: { de: 'Tonika / Stufe', en: 'tonic / degree' }, text: { de: 'Grundton einer Tonart und die Stufen 1–7 darüber.', en: 'The home note of a key and degrees 1–7 above it.' } }
    ]
  },

  goal: {
    de: [
      '**Ziel:** Du sollst jedes Wort kennen, das in den Kapiteln vorkommt — Ton, Halbton, Oktave, Di-Chord, Quart & Co., Eselsbrücke — und wissen, warum wir es anders machen.',
      '**Warum so ausführlich:** Die meisten Kursunterlagen setzen diese Wörter stillschweigend voraus. Danach hängt man an genau einer Vokabel und gibt auf. Hier wird sie vorher erklärt.',
      '**Erfolgskriterium:** Du kannst (a) sagen, was eine Quart ist, (b) erklären, was eine Eselsbrücke ist und warum sie hier nicht hilft, (c) die drei Merkmale in eigenen Worten nennen.'
    ],
    en: [
      '**Goal:** know every word used in the chapters — pitch, semitone, octave, di-chord, fourth & co., mnemonic — and why we do it differently.',
      '**Why so detailed:** most course materials silently presuppose these words. Later you get stuck on exactly one of them and give up. Here it is explained beforehand.',
      '**Criterion for success:** you can (a) say what a fourth is, (b) explain what a mnemonic is and why it does not help here, (c) name the three features in your own words.'
    ]
  },

  examples: {
    de: [
      '**Beispiel: C–F ist die Quart.** Zähle in der Tonleiter: C(1), D(2), E(3), F(4). F ist der vierte Ton, also Quart. Zähle in Halbtönen: C→Cis(1), →D(2), →Dis(3), →E(4), →F(5). Also Di-Chord **5**. Zwei Zahlen, eine Sache.',
      '**Beispiel: die Eselsbrücke in Aktion.** Du hörst zwei Töne und denkst „das ist der Anfang von Here comes the bride — also eine Quart“. Problem: Du hast die Melodie erkannt, nicht den Klang. Ein Kollege mit anderer Melodie-Erfahrung hört denselben Klang und denkt nichts.',
      '**Beispiel: warum die Tonart die Eselsbrücke kippt.** Dieselben 5 Halbtöne (C–F) klingen in C-Dur vertraut, in Fis-Dur fremd. Die Eselsbrücke gilt also nur für einen Spezialfall, nicht für den Di-Chord selbst.',
      '**Beispiel: die drei Fragen bei C + A.** Puls 4 → modal · A trifft keinen Oberton von C → rot · A zieht zur Oktave hinauf → oben. Ergebnis: Di-Chord **9** (große Sexte). Drei Antworten, kein Merkspruch.',
      '**Beispiel: Was „drone“ bedeutet.** Ein Ton läuft dauerhaft, darüber spielst du Melodietöne. Der liegende Ton ist dein „zu Hause“ — Kapitel 6 fragt: Welche Stufe ist der Ton darüber?'
    ],
    en: [
      '**Example: C–F is the fourth.** Count in the scale: C(1), D(2), E(3), F(4). F is the fourth note, hence "fourth". Count in semitones: C→C♯(1), →D(2), →D♯(3), →E(4), →F(5). So di-chord **5**. Two numbers, one thing.',
      '**Example: the mnemonic in action.** You hear two pitches and think "that is the start of Here comes the bride — so it is a fourth". The problem: you recognised the melody, not the sound. A colleague with different melody experience hears the same sound and thinks nothing.',
      '**Example: why the key breaks the mnemonic.** The same 5 semitones (C–F) sound familiar in C major, foreign in F♯ major. The mnemonic holds only for one special case, not for the di-chord itself.',
      '**Example: the three questions on C + A.** Pulse 4 → modal · A hits no overtone of C → red · A pulls up to the octave → up. Result: di-chord **9** (major sixth). Three answers, no memory phrase.',
      '**Example: what "drone" means.** One pitch runs continuously while you play melody notes above it. The lying pitch is your "home" — chapter 6 asks: which degree is the note above it?'
    ]
  },

  howto: {
    de: [
      'Lies die 13 Absätze **einmal in Ruhe** — du musst sie nicht auswendig können. Wenn ein Wort unklar ist: unten ins Glossar schauen, dort steht jeder Begriff in einem Satz.',
      'Schau dir die Tabelle an: links der alte Name, rechts die Halbtöne. Nur die rechte Spalte brauchst du zum Üben.',
      'Drücke dann oben **▶ Sequenz abspielen**: du hörst die drei Familien direkt hintereinander, jeweils mit Beschriftung. So klingt es also.',
      'Beantworte die vier Textfragen unter diesem Kapitel — sie prüfen genau die Begriffe, die hier neu sind.',
      'Dann weiter mit Kapitel 1 (Drei Familien). Das ist der Einstieg, ab dem du nur noch hörst — nicht mehr liest.'
    ],
    en: [
      'Read the 13 paragraphs **once, calmly** — you do not need to memorise them. If a word is unclear: look it up in the glossary below, every term is there in one sentence.',
      'Look at the table: the old name on the left, semitones on the right. You only need the right-hand column for practice.',
      'Then press **▶ play sequence** at the top: you hear the three families in a row, each labelled. So this is what it sounds like.',
      'Answer the four written questions under this chapter — they check exactly the terms that are new here.',
      'Then continue with chapter 1 (Three families). That is the entry point where you only listen — no more reading.'
    ]
  }
};

if (typeof CHAPTER_EXTRAS !== 'undefined') {
  Object.assign(CHAPTER_EXTRAS.start, INTRO_EXTRA);
}
