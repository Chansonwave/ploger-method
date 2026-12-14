// Ploger Method — Kapitel-Erweiterungen: Ziel, Beispiele, Vorgehen + ausführliche Einführung.
// Wird beim Rendern über die Kapitel aus content.js gelegt (nur die hier gesetzten Felder ersetzen).

const CHAPTER_EXTRAS = {

  // ---------------------------------------------------------------- 0
  start: {
    title: { de: 'Einführung: warum das alles', en: 'Introduction: what this is for' },
    body: {
      de: [
        '**Das Problem, das die Methode löst.** In normaler Gehörbildung hörst du einen Klang, überlegst, überlegst nochmal — und erfährst erst danach, was es war. In echter Musik gibt es dieses „danach“ nicht: Die Musik läuft weiter, egal ob du mitgekommen bist. Genau da bricht die übliche Ausbildung ab. Ploger trainiert deshalb **Echtzeit**: benennen, während es klingt.',
        '**Warum du das nicht mit Eselsbrücken lernst.** Die klassische Methode ist „Ton-Bit“: reine Quart = „Here comes the bride“. Das klingt praktisch, ist aber ein Zirkelschluss — du erkennst die Quart nur, wenn du die Melodie sicher singen kannst, und dafür brauchst du genau die Fähigkeit, die du lernen willst. Schlimmer: dieselbe Quart klingt in einer Tonart völlig anders als in einer anderen. Die Eselsbrücke funktioniert also nur in einem Spezialfall.',
        '**Die gute Nachricht: der Vorrat ist winzig.** Es gibt **12 Töne** in jeder Oktave und daraus **11 Di-Chords** (Töne-Paare). Mehr nicht. Du lernst also nicht tausende Vokabeln, sondern 11 Gegenstände — und die kann man wirklich kennen.',
        '**Ein „Di-Chord“ ist ein Paar, kein Abstand.** Ploger lehnt das Wort „Intervall“ ab, weil es nur die *Strecke* beschreibt („von C nach E“). Was du hörst, ist aber ein *Klang* — das Zusammenspiel zweier Töne. Deshalb: Di-Chord („dai-kord“), analog zu Dreiklang = Tri-Chord.',
        '**Das Herzstück: drei Merkmale statt einer Zahl.** Ploger hat gefunden, dass man jeden Di-Chord an drei **voneinander unabhängigen** Sinneseindrücken erkennt. Du musst nichts raten, du musst nur drei Fragen stellen — in dieser Reihenfolge:',
        '**1. Wie schnell pulsiert es?** (8 / 4 / 2 pro Sekunde) → sagt die *Familie*: dissonant, modal, perfect. · **2. Verschmilzt es oder reibt es?** → sagt die *Farbe*: harmonisch (grün, öffnet) oder nicht-harmonisch (rot, zieht zusammen). · **3. Zieht es nach unten oder nach oben?** → sagt die *Richtung*, und damit bei den letzten Zweifelsfällen, ob es Terz oder Sexte ist.',
        '**Ein Beispiel, das alles zeigt: C + E.** Zähle den Puls: es flirrt ruhig, etwa **4** mal pro Sekunde → *modal*. Prüfe das Verschmelzen: das E liegt in der Obertonreihe des C (es ist dessen 5. Oberton) → *grün, harmonisch, offen*. Prüfe die Richtung: das E „schaut“ zum C darunter → *nach unten*. Drei Antworten, ein Ergebnis: **modal, grün, nach unten = Di-Chord 4 (große Terz)**. Genau so funktioniert jedes Kapitel dieser App.',
        '**So ist die App aufgebaut.** Jedes Übungskapitel hat vier Teile: (1) eine kurze Erklärung, (2) „Worauf du hörst“ — **ein** Merkmal, auf das du dich konzentrierst, (3) die Übung mit 8–10 Aufgaben, (4) zwei bis vier Textfragen zur Kontrolle. Mehr nicht — Ploger hält wenig von Stoffbergen.',
        '**Was hier NICHT verlangt wird.** Kein absolutes Gehör. Keine Notenkenntnis (für die Kapitel 1–6 reicht Hören). Kein Instrument. Und vor allem: **keine Trefferquote als Selbstwert**. Ploger behandelt Fehler als Zustand, nicht als Talentfrage — dazu gibt es Kapitel 8.'
      ],
      en: [
        '**The problem this method solves.** In ordinary ear training you hear a sound, think, think again — and only afterwards learn what it was. Real music has no "afterwards": it keeps going whether or not you kept up. That is exactly where conventional training breaks down. Ploger therefore trains **real time**: naming while it sounds.',
        '**Why mnemonics do not work.** The classic route is the "tune byte": perfect fourth = "Here comes the bride". It sounds practical but is circular — you only recognise the fourth if you can sing the melody reliably, and that needs precisely the skill you want to learn. Worse: the same fourth sounds completely different in another key. The mnemonic only works in one special case.',
        '**The good news: the vocabulary is tiny.** There are **12 pitches** in every octave and **11 di-chords** (pairs of pitches). Nothing more. So you are not learning thousands of words, you are learning 11 objects — and those you can genuinely know.',
        '**A "di-chord" is a pair, not a distance.** Ploger rejects the word "interval", because it only names the *distance* ("from C to E"). What you hear is a *sound* — the interaction of two pitches. Hence di-chord ("die chord"), analogous to triad = tri-chord.',
        '**The core: three features instead of one number.** Ploger found that every di-chord is recognised by three **independent** sensory impressions. You never have to guess, only ask three questions — in this order:',
        '**1. How fast does it pulse?** (8 / 4 / 2 per second) → the *family*: dissonant, modal, perfect. · **2. Does it blend or rub?** → the *colour*: harmonic (green, opening) or non-harmonic (red, contracting). · **3. Does it pull down or up?** → the *direction*, and with it the last remaining doubts about third vs sixth.',
        '**One example that shows everything: C + E.** Count the pulse: it flutters calmly, about **4** times per second → *modal*. Check the blend: the E lies in the overtone series of C (it is its 5th overtone) → *green, harmonic, open*. Check the direction: the E "looks" at the C below it → *downward*. Three answers, one result: **modal, green, downward = di-chord 4 (major third)**. That is exactly how every chapter of this app works.',
        '**How the app is built.** Every exercise chapter has four parts: (1) a short explanation, (2) "what you listen for" — **one** feature to focus on, (3) the exercise with 8–10 items, (4) two to four written questions to check yourself. Nothing more — Ploger has little use for piles of material.',
        '**What is NOT required here.** No absolute pitch. No note-reading (chapters 1–6 only need listening). No instrument. And above all: **no score as a measure of self-worth**. Ploger treats mistakes as a state, not a talent question — that is chapter 8.'
      ]
    },
    goal: {
      de: [
        '**Ziel:** Du sollst verstehen, *wofür* du die folgenden Kapitel übst, und den Ablauf der App kennen: Erklärung lesen → auf **ein** Merkmal hören → Übung → Textfragen.',
        '**Warum eine Einführung statt sofort Üben:** Wer weiß, wofür er übt, übt ruhiger — und ruhiges Hören ist bei Ploger die halbe Miete, weil die Fehlerursachen (Kapitel 8) alle aus Anspannung entstehen.',
        '**Erfolgskriterium:** Du kannst in eigenen Worten sagen, was ein Di-Chord ist, warum man ihn über drei Merkmale erkennt und was du in den nächsten Kapiteln tust.'
      ],
      en: [
        '**Goal:** understand *what for* the following chapters are — and how the app works: read the explanation → listen for **one** feature → exercise → written questions.',
        '**Why an introduction instead of practising right away:** whoever knows what they are practising for practises more calmly — and calm listening is half the battle with Ploger, because all the causes of error (chapter 8) come from tension.',
        '**Criterion for success:** you can say in your own words what a di-chord is, why it is recognised by three features, and what you will do in the next chapters.'
      ]
    },
    examples: {
      de: [
        '**Beispiel 1 — warum Eselsbrücken täuschen.** Die reine Quart C–F erinnert an „Here comes the bride“. Nimm die Quart von Stufe 2 nach 5 in G-Dur: sie klingt völlig anders. Dieselben 5 Halbtöne, andere Wirkung — weil die Tonart ein Magnetfeld aufbaut.',
        '**Beispiel 2 — der winzige Vorrat.** Zähle die Paare über C: 1 Halbton (C–Des), 2 (C–D), 3 (C–Es), 4 (C–E), 5 (C–F), 6 (C–Fis), 7 (C–G), 8 (C–As), 9 (C–A), 10 (C–B), 11 (C–H). Das sind alle. Jedes Paar in jeder Tonart, in jeder Lage ist eine dieser elf Sorten.',
        '**Beispiel 3 — die Kette.** C + A: Puls ruhig (= 4) → modal. Der obere Ton trifft keinen Oberton des C → rot. Er zeigt nach oben → große Sexte (9). Frage: Wie unterscheidest du das von C + E (4)? Gleiche Familie, andere Farbe, andere Richtung — drei Merkmale, null Raten.',
        '**Beispiel 4 — Hören ist Arbeit, nicht Talent.** Ploger lässt Menschen die „Star-Spangled Banner“-Quarte singen, die angeblich kein Gehör haben: fast alle singen sie richtig, nur minimal daneben. Das Gehör stimmt — nur das Benennen fehlt.',
        '**Beispiel 5 — wie ein Kapitel abläuft.** Kapitel 1: Du hörst einen Klang, zählst 4 Pulse, tippst „modal“. Falsch gedacht? Egal — das Feedback sagt dir „Puls: 8 pro Sekunde → dissonant“. Beim nächsten Mal hörst du genauer, weil du jetzt weißt, *wonach* du horchst.'
      ],
      en: [
        '**Example 1 — why mnemonics mislead.** The perfect fourth C–F recalls "Here comes the bride". Now take the fourth from degree 2 to 5 in G major: it sounds completely different. Same 5 semitones, other effect — because the key builds a magnetic field.',
        '**Example 2 — the tiny vocabulary.** Count the pairs above C: 1 semitone (C–D♭), 2 (C–D), 3 (C–E♭), 4 (C–E), 5 (C–F), 6 (C–F♯), 7 (C–G), 8 (C–A♭), 9 (C–A), 10 (C–B♭), 11 (C–B). That is all of them. Any pair, in any key, in any register, is one of these eleven kinds.',
        '**Example 3 — the chain.** C + A: calm pulse (= 4) → modal. The upper pitch hits no overtone of C → red. It points upward → major sixth (9). Question: how do you separate that from C + E (4)? Same family, other colour, other direction — three features, zero guessing.',
        '**Example 4 — hearing is work, not talent.** Ploger has people with allegedly "no ear" sing the Star-Spangled Banner fourth: almost everybody sings it correctly, only slightly off. The ear is fine — only the naming is missing.',
        '**Example 5 — how a chapter runs.** Chapter 1: you hear a sound, count 4 pulses, tap "modal". Wrong? Doesn\u2019t matter — the feedback says "pulse: 8 per second → dissonant". Next time you listen more closely, because now you know *what* you are listening for.'
      ]
    },
    howto: {
      de: [
        'Blockiere 10 Minuten pro Tag, ein Kapitel. Das ist mehr wert als eine Stunde pro Woche.',
        'Lies die Erklärung einmal. Du musst sie nicht auswendig können — die Übung lehrt sie dich.',
        'In der Übung: **ein** Merkmal pro Aufgabe, Antwort sofort, ohne nachträgliches Prüfen.',
        'Falsch ist Information, kein Urteil. Nach einer Runde: nochmal — Ploger nennt das Spiral-Lernen.',
        'Erst wenn ein Kapitel leicht ist, weitergehen. Kapitel 1 (Familien) ist der Schlüssel für alles Weitere.'
      ],
      en: [
        'Block out 10 minutes a day, one chapter. That is worth more than an hour once a week.',
        'Read the explanation once. You do not need to memorise it — the exercise will teach it to you.',
        'During the exercise: **one** feature per item, answer at once, without afterwards checking.',
        'Wrong is information, not a verdict. After a round: again — Ploger calls it spiral learning.',
        'Only move on once a chapter feels easy. Chapter 1 (families) is the key to everything after it.'
      ]
    }
  },

  // ---------------------------------------------------------------- 1
  category: {
    goal: {
      de: [
        '**Ziel:** Statt einer Zahl zuerst die *Familie* bestimmen. Damit schrumpfen die 11 Di-Chords auf 3 Gruppen — der erste Filter, und der wichtigste.',
        '**Warum zuerst?** Die Familie ist der lauteste und verlässlichste Eindruck. Wer sie sicher hört, liegt bei jedem Di-Chord schon zu einem Drittel richtig, ohne eine einzige Note benannt zu haben.',
        '**Erfolgskriterium:** 10 von 10 Items richtig, ohne Pause zwischen Hören und Antwort — und bei einer Verwechslung kannst du sagen, *welche* Rate du gehört hast.'
      ],
      en: [
        '**Goal:** instead of a number, determine the *family* first. That shrinks 11 di-chords to 3 groups — the first and most important filter.',
        '**Why first?** The family is the loudest and most reliable impression. Whoever hears it securely is a third of the way right on every di-chord without having named a single note.',
        '**Criterion for success:** 10 out of 10 correct, with no pause between hearing and answering — and when you mix one up you can say *which* rate you heard.'
      ]
    },
    examples: {
      de: [
        '**C + D (2):** schnelles Flattern, etwa 8 pro Sekunde → dissonant. Nebenbei: dieser Klang ist *zugleich* grün (das D ist der 9. Oberton des C) — dissonant und harmonisch schließen sich nicht aus.',
        '**C + Es (3):** ruhiger, gleichmäßiger Puls, 4 pro Sekunde → modal. Es ist „bewegt, aber balanciert“ — Plogers Bild: der Trab eines Hundes.',
        '**C + G (7):** kaum Puls, fast still, 2 pro Sekunde → perfect. Das ist der ruhigste Zustand, den Di-Chords haben.',
        '**C + Fis (6, Tritonus):** klingt furchtbar scharf — und pulsiert trotzdem nur zweimal pro Sekunde → **perfect**. Die Schärfe kommt von der roten Farbe (Kapitel 2), nicht vom Puls. Wenn du hier „dissonant“ sagst, hast du die Farbe gehört und die Familie geraten.',
        '**Gegenprobe in der Tiefe:** dieselben drei Di-Chords eine Oktave tiefer. Alles klingt dumpfer, aber 8 bleibt 8, 4 bleibt 4, 2 bleibt 2. Wer mitzählt, merkt: die Rate ist der stabile Teil des Klangs.'
      ],
      en: [
        '**C + D (2):** fast fluttering, about 8 per second → dissonant. By the way: this sound is *also* green (the D is the 9th overtone of C) — dissonant and harmonic do not exclude each other.',
        '**C + E♭ (3):** calm, even pulse, 4 per second → modal. It is "moving but balanced" — Ploger\u2019s image: a dog\u2019s trot.',
        '**C + G (7):** barely a pulse, almost still, 2 per second → perfect. The calmest state a di-chord can have.',
        '**C + F♯ (6, tritone):** sounds terribly sharp — and still pulses only twice per second → **perfect**. The sharpness comes from the red colour (chapter 2), not the pulse. If you say "dissonant" here, you heard the colour and guessed the family.',
        '**Low-register check:** the same three di-chords an octave lower. Everything sounds duller, but 8 stays 8, 4 stays 4, 2 stays 2. If you count along you notice: the rate is the stable part of the sound.'
      ]
    },
    howto: {
      de: [
        'Höre den Di-Chord. Zähle innerlich **eine Sekunde lang** mit: „1, 2, 3, 4 …“ — oder tippe mit dem Finger.',
        'Ordne die gezählte Rate zu: viele Pulse → dissonant · mittel → modal · kaum welche → perfect.',
        'Antworte sofort, auch wenn du unsicher bist. Der erste Eindruck ist meist der richtige; Nachdenken erzeugt Fehler (Kapitel 8).',
        'Bei Unsicherheit: „Wiederholen“ ist erlaubt — aber zähle dabei weiter, statt nur zu lauschen.',
        'Tipp: dissonant ist am leichtesten; modal gegen perfect ist der schwere Teil. Genau darum geht es hier.'
      ],
      en: [
        'Hear the di-chord. Count along **for one second**: "1, 2, 3, 4 …" — or tap with your finger.',
        'Assign the rate you counted: many pulses → dissonant · medium → modal · hardly any → perfect.',
        'Answer at once, even if unsure. The first impression is usually right; thinking produces errors (chapter 8).',
        'If unsure: "Repeat" is allowed — but keep counting while you listen, do not just listen harder.',
        'Tip: dissonant is easiest; telling modal from perfect is the hard part. That is exactly what this chapter is for.'
      ]
    }
  },

  // ---------------------------------------------------------------- 2
  harmonicity: {
    goal: {
      de: [
        '**Ziel:** Hören, ob der obere Ton auf einem Oberton des unteren liegt. Das ist der zweite Filter — und der Grund, warum „rein“ und „verstimmt“ später zusammenpassen.',
        '**Warum wichtig?** Dieses Merkmal erklärt zwei Dinge, die sonst mysteriös bleiben: warum die große Terz immer zu hoch gestimmt wird (harmonisch → wirkt zu klein, also wird sie gedehnt) und warum die reine Quart in der Theorie als Dissonanz gilt — obwohl sie in Akkorden völlig normal klingt.',
        '**Erfolgskriterium:** Du hörst bei einem beliebigen Paar „öffnet“ oder „reibt“ — und kannst die Handbewegung machen, bevor du das Wort denkst.'
      ],
      en: [
        '**Goal:** hear whether the upper pitch sits on an overtone of the lower one. That is the second filter — and the reason "pure" and "out of tune" later belong together.',
        '**Why it matters:** this feature explains two otherwise mysterious things — why the major third is always tuned too high (harmonic → feels too small, so it gets stretched) and why the perfect fourth counts as a dissonance in theory, even though it sounds perfectly normal in chords.',
        '**Criterion for success:** on any pair you hear "opens" or "rubs" — and can make the hand gesture before thinking the word.'
      ]
    },
    examples: {
      de: [
        '**C + G (7):** das G ist der **3. Oberton** des C → grün. Es blendet sich ein, wie eine Kerze im selben Licht.',
        '**C + E (4):** das E ist der **5. Oberton** → grün, offen. Deshalb klingt die große Terz in einem Bläsersatz so selbstverständlich.',
        '**C + F (5):** das F trifft **keinen** Oberton des C → rot, es reibt. Beweis: Setze ein F eine Quint tiefer darunter (F im Bass, C–F darüber) — plötzlich liegen beide Töne in der Obertonreihe des F und der Klang kippt sofort. Ploger: „ein rotes Ornament, aber ein Ornament — nicht der Baum.“',
        '**C + H (11):** rot, maximal — der obere Ton ist einen Halbton von der Oktave entfernt, also direkt neben einem Oberton. Deshalb klingt die große Septime „spitz“, obwohl sie im Akkord wunderbar funktioniert.',
        '**C + B (10):** grün! Die kleine Septime trifft den **7. Oberton** — sie klingt rau, aber sie verschmilzt. Der Mahler-Klang: dissonant *und* harmonisch gleichzeitig.',
        '**Hörhilfe:** Willst du prüfen, ob dein „grün/rot“ stimmt, spiele den Grundton mit vielen Obertönen (Einstellungen → Oberton-Reichtum auf 6) und dann den oberen Ton dazu. Beim grünen Paar verschwindet die Naht, beim roten bleibt sie.'
      ],
      en: [
        '**C + G (7):** the G is the **3rd overtone** of C → green. It blends in, like a candle in the same light.',
        '**C + E (4):** the E is the **5th overtone** → green, open. Which is why the major third sounds so obvious in a wind section.',
        '**C + F (5):** the F hits **no** overtone of C → red, it rubs. Proof: put an F a fifth below it (F in the bass, C–F above) — suddenly both pitches lie in the overtone series of F and the sound flips at once. Ploger: "a red ornament, but an ornament — not the tree".',
        '**C + B (11):** red, maximally so — the upper pitch is a semitone away from the octave, i.e. right beside an overtone. That is why the major seventh sounds "pointed", although it works beautifully inside a chord.',
        '**C + B♭ (10):** green! The minor seventh hits the **7th overtone** — it sounds rough, but it blends. The Mahler sound: dissonant *and* harmonic at once.',
        '**Listening aid:** to check your "green/red", play the fundamental with many overtones (settings → overtone richness 6) and then add the upper pitch. With a green pair the seam vanishes, with a red one it stays.'
      ]
    },
    howto: {
      de: [
        'Höre den Di-Chord und frage **nur**: „Verschmilzt das oder reibt es?“',
        'Unterstütze mit der Hand: Faust (zusammen) = rot · Hand öffnet sich = grün. Erst Geste, dann Wort.',
        'Wenn du schwankst: empfindest du den oberen Ton als „fremd“ (rot) oder als „gehört dazu“ (grün)?',
        'Mit dem Oberton-Demo unten nachprüfen: Grundton mit sechs Obertönen, dann ein Halbton daneben, schließlich der echte Oberton.',
        'Denk daran: Farbe ist unabhängig von der Familie — ein rotes Ornament kann 2 Pulse haben (Tritonus) oder 4 (kleine Terz).'
      ],
      en: [
        'Hear the di-chord and ask **only**: "does this blend or rub?"',
        'Support it with the hand: fist (together) = red · opening hand = green. Gesture first, word second.',
        'If you waver: does the upper pitch feel "foreign" (red) or does it "belong" (green)?',
        'Check with the overtone demo below: the fundamental with six overtones, then a semitone beside it, then the real overtone.',
        'Remember: colour is independent of the family — a red ornament can have 2 pulses (tritone) or 4 (minor third).'
      ]
    }
  },

  // ---------------------------------------------------------------- 3
  polarity: {
    goal: {
      de: [
        '**Ziel:** Die Richtung hören — und damit den letzten Filter, der die 11 Di-Chords eindeutig macht.',
        '**Warum erst jetzt?** Vorher hättest du die Polarität mit der Familie verwechselt. Sie ist der feinste Eindruck und braucht die beiden anderen als Grundlage.',
        '**Erfolgskriterium:** Du unterscheidest 3 von 9 und 2 von 11 sicher — und weißt sonst sofort, dass du die Polarität gar nicht brauchst.'
      ],
      en: [
        '**Goal:** hear direction — and with it the last filter that makes all 11 di-chords unambiguous.',
        '**Why only now?** Earlier you would have confused polarity with family. It is the subtlest impression and needs the other two as a foundation.',
        '**Criterion for success:** you reliably tell 3 from 9 and 2 from 11 — and otherwise immediately know you do not need polarity at all.'
      ]
    },
    examples: {
      de: [
        '**C + E (4) gegen C + A (9):** gleiche Familie (modal), aber verschiedene Farbe (4 grün, 9 rot) — der sichere Unterschied ist jedoch die Richtung: E zeigt nach unten, A nach oben. Deshalb „Terz gegen Sexte“.',
        '**C + D (2) gegen C + H (11):** beide dissonant. Das D sitzt direkt über dem C → zeigt nach unten. Das H sitzt einen Halbton unter der Oktave → es „will“ hinauf. Deshalb klingt die Sekunde eng und die Septime weit, obwohl beide fast gleich weit von C entfernt sind.',
        '**C + G (7):** Quint — zeigt nach oben. Merke: bis 5 Halbtöne zeigt der Klang nach unten, ab 7 nach oben, dazwischen (6) bleibt er neutral.',
        '**Die Party-Demo:** erst C + H, dann zusätzlich C′ (eine Oktave über C, einen Halbton über H). Du hörst kaum einen Unterschied — das Ohr hatte die Oktave schon ergänzt. Polarität wird also daran hörbar, dass eine Ergänzung *nicht* auffällt.',
        '**Warum Komponisten das ausnutzen:** eine Sexte „strebt nach oben“, eine Terz „ruht nach unten“ — gleiche Familie, entgegengesetzte Dramatik. Genau das unterscheidet große von kleinen Gesten in einer Arie.'
      ],
      en: [
        '**C + E (4) vs C + A (9):** same family (modal), but different colour (4 green, 9 red) — the reliable difference, however, is direction: E looks down, A looks up. Hence "third versus sixth".',
        '**C + D (2) vs C + B (11):** both dissonant. The D sits right above C → looks down. The B sits a semitone under the octave → it "wants" to rise. That is why the second sounds narrow and the seventh wide, although both are nearly the same distance from C.',
        '**C + G (7):** a fifth — points up. Note: up to 5 semitones the sound points down, from 7 upward it points up, in between (6) it stays neutral.',
        '**The party demo:** first C + B, then add C′ (an octave above C, a semitone above B). You hear hardly any difference — the ear had already supplied the octave. Polarity becomes audible in an addition that *does not* stand out.',
        '**Why composers exploit this:** a sixth "strains upward", a third "rests downward" — same family, opposite drama. That is exactly what separates large from small gestures in an aria.'
      ]
    },
    howto: {
      de: [
        'Höre den Di-Chord und stelle dir die beiden Töne als zwei Punkte vor.',
        'Frage: „Wo ist der nächste Anker (der nächste untere Ton) — unter mir oder über mir?“',
        'Antworte „nach unten“ oder „nach oben“ — und prüfe innerlich: will der obere Ton fallen oder steigen?',
        'Bei 5 und 7 ist die Richtung eindeutig; beim Tritonus (6) liegt sie in der Mitte — der wird hier nicht abgefragt.',
        'Wenn du unsicher bist, summe den unteren Ton leise mit: das macht den Anker hörbar.'
      ],
      en: [
        'Hear the di-chord and imagine the two pitches as two points.',
        'Ask: "where is the nearest anchor — below me or above me?"',
        'Answer "down" or "up" — and check inwardly: does the upper pitch want to fall or rise?',
        'With 5 and 7 direction is clear; with the tritone (6) it lies in the middle — which is why it is not asked here.',
        'If unsure, hum the lower pitch softly: that makes the anchor audible.'
      ]
    }
  },

  // ---------------------------------------------------------------- 4
  numbers: {
    goal: {
      de: [
        '**Ziel:** Die drei Merkmale zu einer Zahl zusammensetzen — langsam, bewusst, mit Begründung.',
        '**Warum jetzt?** Erst wenn Familie, Farbe und Richtung einzeln sitzen, ist die Zahl keine Ratesache mehr. Dieses Kapitel baut zusammen, es führt nichts Neues ein.',
        '**Erfolgskriterium:** Bei richtigen Antworten kannst du sagen, *warum* — und bei falschen, welches Merkmal dich getäuscht hat.'
      ],
      en: [
        '**Goal:** combine the three features into a number — slowly, deliberately, with a reason.',
        '**Why now?** Only once family, colour and direction sit separately is the number no longer a guess. This chapter assembles; it introduces nothing new.',
        '**Criterion for success:** on correct answers you can say *why* — and on wrong ones, which feature misled you.'
      ]
    },
    examples: {
      de: [
        '**C + E (4):** Puls 4 → modal · E ist 5. Oberton → grün · zeigt nach unten → **4**. Ein Satz: „modal, grün, runter — also 4.“',
        '**C + F (5):** Puls 2 → perfect · F trifft keinen Oberton → rot · zeigt nach unten → **5** (reine Quart).',
        '**C + G (7):** Puls 2 → perfect · G ist 3. Oberton → grün · zeigt nach oben → **7** (reine Quint).',
        '**C + A (9):** Puls 4 → modal · rot · nach oben → **9**. Damit ist die Verwechslung mit der Terz ausgeschlossen: die hätte dieselbe Familie, aber andere Farbe *und* andere Richtung.',
        '**C + B (10):** Puls 8 → dissonant · B ist 7. Oberton → grün · nach oben → **10**. Der Klang, der „rau, aber zugehörig“ klingt.',
        '**Die Kontrollfrage:** Bleiben zwei Kandidaten übrig, nimm die Richtung. Bleiben immer noch zwei (etwa 5 gegen 6), trennt die Farbe.'
      ],
      en: [
        '**C + E (4):** pulse 4 → modal · E is the 5th overtone → green · points down → **4**. One sentence: "modal, green, down — so 4."',
        '**C + F (5):** pulse 2 → perfect · F hits no overtone → red · points down → **5** (perfect fourth).',
        '**C + G (7):** pulse 2 → perfect · G is the 3rd overtone → green · points up → **7** (perfect fifth).',
        '**C + A (9):** pulse 4 → modal · red · up → **9**. That rules out confusion with the third: it would share the family but differ in colour *and* direction.',
        '**C + B♭ (10):** pulse 8 → dissonant · B♭ is the 7th overtone → green · up → **10**. The sound that feels "rough but belonging".',
        '**The control question:** if two candidates remain, use direction. If two still remain (say 5 against 6), colour separates them.'
      ]
    },
    howto: {
      de: [
        'Zähle zuerst den Puls. Notiere innerlich die Familie (dissonant / modal / perfect).',
        'Dann die Farbe: verschmilzt es (grün) oder reibt es (rot)?',
        'Dann die Richtung — nur wenn noch zwei Kandidaten übrig sind.',
        'Antworte mit der Zahl. Das Feedback nennt alle drei Merkmale: prüfe, an welcher Stelle du abgewichen bist.',
        'Nicht auswendig lernen! Wenn du die Kette dreimal richtig gelaufen bist, sitzt die Zahl von selbst.'
      ],
      en: [
        'Count the pulse first. Note the family inwardly (dissonant / modal / perfect).',
        'Then the colour: does it blend (green) or rub (red)?',
        'Then direction — only if two candidates remain.',
        'Answer with the number. The feedback names all three features: check where you diverged.',
        'Do not memorise! Once you have run the chain correctly three times, the number sits by itself.'
      ]
    }
  },

  // ---------------------------------------------------------------- 5
  melody: {
    goal: {
      de: [
        '**Ziel:** Den Schritt zwischen zwei aufeinanderfolgenden Tönen benennen — mit dem Gedächtnis als zusätzlicher Hürde.',
        '**Warum das trainiert wird:** Musik ist meist melodisch. Wer nur Akkorde hört, kann im Stück nichts benennen. Und das Halten des ersten Tons ist die Grundlage für Diktat, Transkription und Improvisation.',
        '**Erfolgskriterium:** 10 von 10 richtige Familien in atonalen Melodien — und du kannst den Unterschied zu vorher beschreiben („ich muss den ersten Ton festhalten“).'
      ],
      en: [
        '**Goal:** name the step between two successive pitches — with memory as the extra hurdle.',
        '**Why train it:** most music is melodic. Whoever only hears chords can name nothing in a real piece. And holding the first pitch is the basis for dictation, transcription and improvisation.',
        '**Criterion for success:** 10 of 10 correct families in atonal melodies — and you can describe the difference from before ("I have to hold the first pitch").'
      ]
    },
    examples: {
      de: [
        '**C → D:** zwei Töne direkt nebeneinander, 8 Pulse, „wohin geht es?“ → Sekunde. Der klassische Anfang einer Tonleiter — deshalb klingt es wie „weiter“.',
        '**C → E:** Terz. Wärme, Zuneigung; dieselben drei Merkmale wie beim Zweiklang, nur nacheinander. Hier hörst du keine Zahl, nur die Familie.',
        '**C → F:** Quart — „denken“. Plogers Beispiel: die Star-Trek-Quart hat genau diesen prüfenden, schwebenden Charakter.',
        '**Warum atonal leichter ist:** in C-Dur klingt C→F wie ein Zitat, in Fis-Dur wie eine Ausnahme. Ohne Tonart bleibt nur der Schritt selbst — und der ist immer gleich.',
        '**Der Gedächtnis-Test:** höre C → E und summe dabei das C weiter. Wenn du das C hältst, hörst du beim zweiten Ton beide — und bestimmst die Familie sicherer.'
      ],
      en: [
        '**C → D:** two pitches right next to each other, 8 pulses, "where is it going?" → second. The classic start of a scale — which is why it sounds like "onward".',
        '**C → E:** a third. Warmth, affection; the same three features as the simultaneous chord, only in sequence. Here you hear no number, just the family.',
        '**C → F:** a fourth — "thinking". Ploger\u2019s example: the Star Trek fourth has exactly that checking, hovering character.',
        '**Why atonal is easier:** in C major C→F sounds like a quotation, in F♯ major like an exception. Without a key only the step itself remains — and it is always the same.',
        '**The memory test:** hear C → E while humming the C on. If you hold the C, you hear both pitches on the second note — and identify the family more securely.'
      ]
    },
    howto: {
      de: [
        'Höre die beiden Töne. Der erste ist der Anker, den du innerlich weitersummst.',
        'Sobald der zweite klingt: wie weit ist er weg? Klein (Sekunde) · mittel (Terz) · größer (Quart).',
        'Antworte sofort — nicht rechnen, sondern die Größe hören.',
        'Nach der Antwort „Wiederholen“ und prüfen, ob du das Summen des ersten Tons halten konntest.',
        'Wenn es noch nicht klappt: Tempo in den Einstellungen reduzieren. Langsamer heißt hier mehr Zeit für das Gedächtnis.'
      ],
      en: [
        'Hear both pitches. The first is the anchor you keep humming inwardly.',
        'Once the second sounds: how far away is it? Small (second) · medium (third) · larger (fourth).',
        'Answer at once — do not calculate, hear the size.',
        'After answering press "Repeat" and check whether you could hold the humming of the first pitch.',
        'If it does not work yet: lower the tempo in the settings. Slower means more time for memory here.'
      ]
    }
  },

  // ---------------------------------------------------------------- 6
  tonality: {
    goal: {
      de: [
        '**Ziel:** Einen Ton über einem klingenden Grundton (Drone) als Skalenstufe benennen — und damit das Magnetfeld hören lernen.',
        '**Warum das der wichtigste Praxisschritt ist:** In echter Musik bekommst du nie „nur einen Di-Chord“, sondern immer einen Bezug zur Tonika. Wer Stufen hört, kann Melodien, Akkorde und Modulationen einordnen.',
        '**Erfolgskriterium:** Du bestimmst die Stufe über dem Drone zuverlässig — und du hörst, ob die Melodie nach oben oder unten „gezogen“ wird.'
      ],
      en: [
        '**Goal:** name a pitch above a sounding fundamental (drone) as a scale degree — and thereby learn to hear the magnetic field.',
        '**Why this is the most important practical step:** in real music you never get "just a di-chord", always a relation to the tonic. Whoever hears degrees can place melodies, chords and modulations.',
        '**Criterion for success:** you determine the degree above the drone reliably — and you hear whether the melody is pulled up or down.'
      ]
    },
    examples: {
      de: [
        '**Drone C, Melodie E:** Terz über dem Grundton = **Stufe 3**. Sie zieht nach unten und ist modal — sie fühlt sich „warm, aber nicht ganz zu Hause“ an.',
        '**Drone C, Melodie G:** **Stufe 5** — die einzige Stufe, die deutlich **nach oben** will. Darum klingt die Quint über dem Grundton so weit und strahlend.',
        '**Drone C, Melodie F:** **Stufe 4**. Sie liegt einen Halbton über der 3 und zieht nach unten zur 3 — deshalb ist sie der klassische Vorhalt und der Grund für den Intonationsspalt zwischen 4 und 5.',
        '**Drone C, Melodie H:** **Stufe 7**, Leitton: will eindeutig zur Oktave hinauf. Das ist der stärkste Zug im ganzen Magnetfeld.',
        '**Funktionsbeispiel:** Du hörst Stufe 3 über einem Durakkord. Welcher? Nur I enthält die 3 als Terz → Funktion I. Hörst du Stufe 2 über einem Durakkord, kann es nur V sein.'
      ],
      en: [
        '**Drone C, melody E:** a third above the fundamental = **degree 3**. It pulls down and is modal — it feels "warm, but not quite at home".',
        '**Drone C, melody G:** **degree 5** — the only degree that clearly wants to go **up**. That is why the fifth above the fundamental sounds so wide and bright.',
        '**Drone C, melody F:** **degree 4**. It sits a semitone above 3 and pulls down to it — hence it is the classic suspension and the reason for the intonation gap between 4 and 5.',
        '**Drone C, melody B:** **degree 7**, leading tone: unambiguously wants the octave. The strongest pull in the whole field.',
        '**Function example:** you hear degree 3 over a major chord. Which one? Only I contains 3 as its third → function I. Hear degree 2 over a major chord and it can only be V.'
      ]
    },
    howto: {
      de: [
        'Starte die Übung: der Drone läuft, darüber kommt ein Ton. Der Drone ist immer die **Stufe 1**.',
        'Frage zuerst: „Ist der Ton über oder unter meinem Gefühl von zu Hause?“ — nicht: „welche Note?“',
        'Zähle dann in Stufen: 1 (zuhause) · 2 (einen Schritt weg) · 3 (Terz) … bis 7.',
        'Nutze das Tendenz-Gefühl als Kontrolle: zieht es nach oben (5, 6, 7) oder nach unten (2, 3, 4)?',
        'Nach der Antwort: vergleiche mit dem Feedback. Der Text nennt die Tendenz der Stufe — sie ist der eigentliche Lerninhalt.'
      ],
      en: [
        'Start the exercise: the drone runs, a pitch appears above it. The drone is always **degree 1**.',
        'Ask first: "is this pitch above or below my sense of home?" — not "which note?"',
        'Then count in degrees: 1 (home) · 2 (one step away) · 3 (third) … up to 7.',
        'Use the pull as a check: does it strain up (5, 6, 7) or down (2, 3, 4)?',
        'After answering, compare with the feedback. The text names the tendency of that degree — that is the real content of this chapter.'
      ]
    }
  },

  // ---------------------------------------------------------------- 7
  tracking: {
    goal: {
      de: [
        '**Ziel:** Lesen, Benennen und Singen im selben Takt zusammenbringen — und dabei alle sieben Modi durchlaufen.',
        '**Warum das die Verbindung zur Praxis ist:** Hier wird aus Hören ein Werkzeug: Du kannst nachher ein Notenblatt anschauen und gleichzeitig wissen, wie es klingt.',
        '**Erfolgskriterium:** Eine Zeile fehlerfrei im Takt durch — in mindestens zwei Schlüsseln. (Für den Anfang: ein Schlüssel, halbes Tempo.)'
      ],
      en: [
        '**Goal:** bring reading, naming and singing together on the same beat — running through all seven modes on the way.',
        '**Why this connects to practice:** here hearing becomes a tool: afterwards you can look at a page and know how it sounds.',
        '**Criterion for success:** one line through without a slip, in time — in at least two clefs. (To start: one clef, half tempo.)'
      ]
    },
    examples: {
      de: [
        '**Zeile 1 im Violinschlüssel:** Noten Fa, Sol, La, Sol, Fa, Mi, Re. Schritt 1: „Fa – Sol – La – Sol – Fa – Mi – Re“ sprechen, ohne zu singen.',
        '**Schritt 2 (Melodie-Zahlen):** „Fa – hoch 2 – hoch 2 – runter 2 – runter 2 – runter 1 – runter 2“. Die Zahlen sind Halbtöne, keine Intervallnamen.',
        '**Schritt 3 (harmonisch, mit Fa als Drone):** 0 · 2 · 4 · 2 · 0 · 11 · 9 — dieselben Töne, jetzt als Di-Chord über dem ersten Ton gedacht.',
        '**Schritte 4–6:** dieselbe Tonfolge singen — einmal die Zahlen sprechend, einmal die Di-Chord-Beschreibung, einmal die Solfège-Namen. Drei Wörter, ein Klang.',
        '**Clef-Wechsel:** dieselbe Zeile im Bassschlüssel mit Si als Startton. Du singst denselben Verlauf, aber in einem anderen Modus. Nach sieben Schlüsseln hast du alle sieben Modi gesungen, ohne einen einzigen Halbton zu ändern.'
      ],
      en: [
        '**Line 1 in treble clef:** notes Fa, Sol, La, Sol, Fa, Mi, Re. Step 1: speak "Fa – Sol – La – Sol – Fa – Mi – Re" without singing.',
        '**Step 2 (melodic numbers):** "Fa – up 2 – up 2 – down 2 – down 2 – down 1 – down 2". The numbers are semitones, not interval names.',
        '**Step 3 (harmonic, with Fa as drone):** 0 · 2 · 4 · 2 · 0 · 11 · 9 — the same pitches, now conceived as di-chords over the first note.',
        '**Steps 4–6:** sing the same sequence — once speaking the numbers, once the di-chord description, once the solfège names. Three words, one sound.',
        '**Clef switch:** the same line in bass clef with Si as the starting pitch. You sing the same shape, but in another mode. After seven clefs you have sung all seven modes without changing a single semitone.'
      ]
    },
    howto: {
      de: [
        'Nimm eine einzige Zeile — nicht das ganze Blatt. Ein Ton pro Schlag, Metronom oder Fußklopfen bei ca. 80.',
        'Schritt 1 zuerst nur sprechen, im Takt. Wenn du stockst: langsamer, nicht lauter.',
        'Dann Schritt 2, dann 3 — jeder Schritt erst sprechen, bevor du singst.',
        'Beim Singen (4–6): nicht auf Schönheit achten, sondern auf den Takt. Wer im Takt bleibt, darf schief singen.',
        'Erst wenn eine Zeile in einem Schlüssel sitzt, nimm den nächsten Schlüssel — gleiche Zeile, neuer Startton.'
      ],
      en: [
        'Take a single line — not the whole sheet. One note per beat, metronome or foot tap at about 80.',
        'Step 1: speak only, in rhythm. If you stall: slower, not louder.',
        'Then step 2, then 3 — speak each step before singing it.',
        'While singing (4–6): do not aim for beauty, aim for the beat. Whoever stays in time is allowed to sing out of tune.',
        'Only once a line sits in one clef, take the next clef — same line, new starting pitch.'
      ]
    }
  },

  // ---------------------------------------------------------------- 8
  errors: {
    goal: {
      de: [
        '**Ziel:** Deine eigenen Fehler *klassifizieren* statt sie zu bereuen. Wer weiß, welche der drei Ursachen gerade aktiv ist, kann sie abstellen — sofort.',
        '**Warum das wichtiger ist als mehr Übung:** Derselbe Mechanismus, der hier einen Ton verpatzt, lässt im Konzert eine Passage scheitern. Die Ursachen sind identisch, nur die Bühne ist größer.',
        '**Erfolgskriterium:** Nach einer falschen Antwort kannst du sagen, welche Ursache es war — und nicht nur, was die richtige Antwort gewesen wäre.'
      ],
      en: [
        '**Goal:** *classify* your own mistakes instead of regretting them. Whoever knows which of the three causes is active can switch it off — immediately.',
        '**Why this matters more than more practice:** the same mechanism that misses a pitch here makes a passage collapse on stage. The causes are identical, only the stage is bigger.',
        '**Criterion for success:** after a wrong answer you can name the cause — not merely what the right answer would have been.'
      ]
    },
    examples: {
      de: [
        '**Reaktion:** Du hörst zum ersten Mal einen Di-Chord in sehr tiefer Lage. Es klingt fremd, du „kannst nicht mehr“ und antwortest gar nicht. → Adlerblick: Es ist derselbe Vorrat, nur dumpfer. Rate zählen, antworten.',
        '**Antizipation:** Dreimal war die Antwort „modal“, beim vierten Mal tippst du „modal“, ohne zu hören — und es war „dissonant“. → Das Ohr war ausgeschaltet, der Kopf hat prognostiziert.',
        '**Zurückblicken:** Du hörst 8 Pulse, tippst „dissonant“ — richtig — und denkst sofort „war das nicht doch modal?“. → Der Coach ist im Becken. Einmal tief atmen, „Coach raus“, nächstes Item.',
        '**Alltagsform:** Du spielst ein Stück, eine Seite wird umgeblättert, und du bist draußen. Das ist Reaktion auf eine Status-quo-Änderung — kein technisches Problem. Boulanger dazu: „steig nicht aus dem Zug aus.“',
        '**Warum das in eine App gehört:** Alle drei Ursachen hinterlassen Spuren — Zögern, verfrühte Antwort, nachträgliche Korrektur. Deshalb kann man sie messen und zurückspiegeln, statt nur „falsch“ zu sagen.'
      ],
      en: [
        '**Reaction:** you hear a di-chord in a very low register for the first time. It sounds foreign, you "cannot go on" and do not answer at all. → Eagle vision: it is the same vocabulary, just duller. Count the rate, answer.',
        '**Anticipation:** three times the answer was "modal", on the fourth you tap "modal" without listening — and it was "dissonant". → The ear was switched off, the head was predicting.',
        '**Looking back:** you hear 8 pulses, tap "dissonant" — correct — and immediately think "was that not modal after all?". → The coach is in the pool. Breathe once, "coach out", next item.',
        '**Everyday form:** you play a piece, a page turns, and you are out. That is reaction to a change of status quo — not a technical problem. Boulanger on it: "do not step off the train".',
        '**Why this belongs in an app:** all three causes leave traces — hesitation, premature answer, post-hoc correction. Which means they can be measured and mirrored back, instead of just saying "wrong".'
      ]
    },
    howto: {
      de: [
        'Antworte sofort — auch wenn du unsicher bist. Zögern ist das Symptom, das wir sehen wollen.',
        'Nach einer falschen Antwort frage dich **eine** Sache: „Habe ich gezögert, geraten oder korrigiert?“',
        'Wenn gezögert (Reaktion): den Vorrat im Kopf durchgehen — 12 / 11 / 2-3 — und einmal ausatmen.',
        'Wenn geraten (Antizipation): beim nächsten Item bewusst **nicht** vorwegnehmen, sondern warten, bis der Klang da ist.',
        'Wenn korrigiert (Zurückblicken): „Coach raus“ — und die Antwort stehen lassen. Die erste war meist richtig.'
      ],
      en: [
        'Answer at once — even if unsure. Hesitation is the symptom we want to see.',
        'After a wrong answer ask yourself **one** thing: "did I hesitate, guess or correct?"',
        'If you hesitated (reaction): run the vocabulary through your head — 12 / 11 / 2-3 — and breathe out once.',
        'If you guessed (anticipation): on the next item deliberately do **not** run ahead; wait until the sound is there.',
        'If you corrected (looking back): "coach out" — and leave the answer standing. The first one was usually right.'
      ]
    }
  },

  // ---------------------------------------------------------------- 9
  tuning: {
    goal: {
      de: [
        '**Ziel:** Obertöne bewusst wahrnehmen und daraus das Stimmverhalten der Di-Chords verstehen (harmonisch → zu groß, nicht-harmonisch → zu eng).',
        '**Warum am Ende?** Dieses Kapitel ist Erklärung, kein Drill. Es ist da, damit du Kapitel 2 und die Intonationsphänomene aus Kapitel 6 *verstehst* — und im Ensemble damit arbeiten kannst.',
        '**Erfolgskriterium:** Du hörst am Demo, dass der Halbton „dahin will“ — und du kannst erklären, warum ein reiner Unison wie ein Chor klingt.'
      ],
      en: [
        '**Goal:** perceive overtones deliberately and derive the tuning behaviour of di-chords from them (harmonic → too large, non-harmonic → too tight).',
        '**Why last?** This chapter is explanation, not drill. It exists so that you *understand* chapter 2 and the intonation phenomena of chapter 6 — and can work with them in an ensemble.',
        '**Criterion for success:** on the demo you can hear that the semitone "wants to go there" — and you can explain why a pure unison sounds like a choir.'
      ]
    },
    examples: {
      de: [
        '**Grundton C, 3. Partial = G:** die Quint ist im Einzelton schon enthalten. Deshalb ist die Quint „grün“ — und deshalb klingt ein C-Dur-Dreiklang ohne Zutun vollständig.',
        '**5. Partial = E:** die große Terz steckt im Klang. Daraus folgt: in reiner Stimmung ist die Terz **tiefer** als in gleichstufiger — und Bläser spielen sie fast immer zu hoch.',
        '**7. Partial = B (zwischen B und H):** deshalb klingt die kleine Septime rau, aber zugehörig. Auf dem Klavier ist dieser Ton nie ganz rein — der Partial liegt „dazwischen“.',
        '**Halbton-Trick:** Du hörst C mit sechs Obertönen, dann Cis (einen Halbton über dem E-Partial). Es entsteht ein deutliches „Ziehen“ — nimm das Cis weg, und die Quint steht plötzlich offen und rein.',
        '**Unison-Chor:** Zwei Instrumente spielen exakt dasselbe C. Plötzlich sind Obertöne hörbar, die einzeln nicht auffielen — es klingt wie eine ganze Gruppe. Eine kleine Verstimmung lässt diesen Chor verschwinden.'
      ],
      en: [
        '**Fundamental C, 3rd partial = G:** the fifth is already contained in the single pitch. Which is why the fifth is "green" — and why a C major triad sounds complete on its own.',
        '**5th partial = E:** the major third is inside the sound. It follows that in pure tuning the third is **lower** than in equal temperament — and wind players almost always play it too high.',
        '**7th partial = B♭ (between B♭ and B):** which is why the minor seventh sounds rough but belonging. On a piano this pitch is never quite pure — the partial sits "in between".',
        '**Semitone trick:** you hear C with six overtones, then C♯ (a semitone above the E partial). A clear "pull" appears — remove the C♯ and the fifth stands open and pure.',
        '**Unison choir:** two instruments play exactly the same C. Suddenly overtones become audible that never stood out alone — it sounds like a whole group. A tiny detuning makes that choir vanish.'
      ]
    },
    howto: {
      de: [
        'Drücke im Demo „Grundton + 5. Oberton“ und höre auf den **Kern** des Klangs, nicht auf die Ränder.',
        'Achte in der zweiten Hälfte darauf, dass etwas „einrastet“ — das ist der Moment, in dem der Halbton durch den echten Partial ersetzt wird.',
        'Zum Vergleich: „Nur Halbton daneben“ — es bleibt ein Reiben, nichts rastet ein. Der Unterschied ist das ganze Kapitel.',
        'Im Alltag: Stimme im Ensemble immer vom tiefsten Ton aus und höre auf Schwebungen, nicht auf ein Stimmgerät.',
        'Wenn du mutig bist: spiele zwei Töne auf deinem Instrument und versuche, den Unison so rein zu machen, dass du die Obertöne „singen“ hörst.'
      ],
      en: [
        'In the demo press "Fundamental + 5th overtone" and listen to the **core** of the sound, not the edges.',
        'In the second half notice something "clicking in" — that is the moment the semitone is replaced by the real partial.',
        'For comparison: "Semitone only" — the rub remains, nothing clicks. That difference is the whole chapter.',
        'In daily life: tune from the lowest pitch in an ensemble and listen for beats, not to a tuner.',
        'If you are brave: play two pitches on your instrument and try to make the unison so pure that you hear the overtones "sing".'
      ]
    }
  }
};
