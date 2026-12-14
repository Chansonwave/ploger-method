// Ploger Method — Inhalte (zweisprachig)
// Alle Erklärungen absichtlich kurz und bildhaft: Ploger arbeitet mit Körperbildern,
// Geschmäckern und Magneten, nicht mit Fachjargon.

const SEMI_NAMES = {
  de: { 0: 'Prime', 1: 'kl. Sekunde', 2: 'gr. Sekunde', 3: 'kl. Terz', 4: 'gr. Terz', 5: 'reine Quart', 6: 'Tritonus', 7: 'reine Quint', 8: 'kl. Sexte', 9: 'gr. Sexte', 10: 'kl. Septime', 11: 'gr. Septime' },
  en: { 0: 'unison', 1: 'min 2nd', 2: 'maj 2nd', 3: 'min 3rd', 4: 'maj 3rd', 5: 'perf 4th', 6: 'tritone', 7: 'perf 5th', 8: 'min 6th', 9: 'maj 6th', 10: 'min 7th', 11: 'maj 7th' }
};

// Funktionsnamen der Skalenstufen — sprachabhängig, genutzt von App und Trainer
const DEGREE_NAMES = {
  de: ['Tonika', 'Supertonika', 'Mediante', 'Subdominante', 'Dominante', 'Submediante', 'Leitton'],
  en: ['Tonic', 'Supertonic', 'Mediant', 'Subdominant', 'Dominant', 'Submediant', 'Leading tone']
};

// Di-Chord-Fakten (verifiziert an den Primärquellen)
const DICHORD = {
  1:  { cat: 'dissonant', harm: false, pol: 'down' },
  2:  { cat: 'dissonant', harm: true,  pol: 'down' },
  3:  { cat: 'modal',     harm: false, pol: 'down' },
  4:  { cat: 'modal',     harm: true,  pol: 'down' },
  5:  { cat: 'perfect',   harm: false, pol: 'down' },
  6:  { cat: 'perfect',   harm: false, pol: 'mid'  },
  7:  { cat: 'perfect',   harm: true,  pol: 'up'   },
  8:  { cat: 'modal',     harm: false, pol: 'up'   },
  9:  { cat: 'modal',     harm: false, pol: 'up'   },
  10: { cat: 'dissonant', harm: true,  pol: 'up'   },
  11: { cat: 'dissonant', harm: false, pol: 'up'   }
};

const UI = {
  de: {
    appName: 'Ploger Method',
    appTag: 'Hören in Echtzeit',
    nav: 'Kapitel',
    start: 'Start',
    settings: 'Einstellungen',
    close: 'Schließen',
    lang: 'Sprache',
    tempo: 'Tempo (Töne pro Minute)',
    partials: 'Oberton-Reichtum',
    pulse: 'Puls-Hilfe (8 / 4 / 2 Hz)',
    pulseHint: 'Lernhilfe: macht die Puls-Rate hörbar. Echte Instrumente erzeugen sie durch ihre Schwebung.',
    volume: 'Lautstärke',
    newRound: 'Neue Runde',
    playAgain: 'Nochmal hören',
    repeat: 'Wiederholen',
    next: 'Weiter',
    listen: 'Worauf du hörst',
    goal: 'Ziel dieser Übung',
    examples: 'Beispiele zum Mitdenken',
    howto: 'So gehst du vor',
    playSeq: 'Sequenz abspielen',
    stopSeq: 'Stopp',
    randomTitle: 'Zufällig üben',
    randomHint: 'Ein Tipp spielt genau ein zufälliges Beispiel. Erst hören und selbst benennen — die Auflösung erscheint direkt danach.',
    randomBtn: 'Zufällig',
    randomDone: 'Auflösung ↓',
    rndListening: 'Hör zu …',
    randomCount: 'geübt',
    startSeq: 'Start',
    glossary: 'Begriffe kurz erklärt',
    totalProgress: 'Fortschritt gesamt',
    chapterProgress: 'Fortschritt in diesem Kapitel',
    chaptersDone: 'Kapitel geschafft',
    quizTitle: 'Quiz: hast du es verstanden?',
    quizShort: 'Quiz',
    quizResult: 'Quiz-Ergebnis',
    quizPerfect: 'Alles richtig — das Kapitel sitzt.',
    quizRetryHint: 'Lies den Abschnitt nochmal, auf den die Erklärung zeigt — dann nochmal probieren.',
    quizRetry: 'Quiz nochmal',
    questionN: 'Frage',
    trainerNav: 'Stufen-Trainer',
    iosHintTitle: 'Als App auf dem iPhone',
    iosHintBody: 'Tippe unten auf <b>Teilen</b> (□↑) und dann auf <b>„Zum Home-Bildschirm“</b>. Danach startet die App ohne Safari-Leisten, ohne Zoom und bildschirmfüllend.',
    androidHintBody: 'Tippe oben rechts auf <b>Menü (⋮)</b> und dann auf <b>„Zum Startbildschirm hinzufügen“</b>. Danach startet die App bildschirmfüllend und ohne Zoom.',
    iosHintClose: 'Verstanden',
    why: 'Warum das so ist',
    exercise: 'Übung',
    questions: 'Textfragen',
    showAnswer: 'Antwort zeigen',
    correct: 'Richtig',
    wrong: 'Nicht ganz',
    roundDone: 'Runde fertig',
    score: 'Treffer',
    answerAll: 'Beantworte alle Fragen, dann kommt die Auswertung.',
    progress: 'Fortschritt',
    reset: 'Fortschritt zurücksetzen',
    resetDone: 'Fortschritt gelöscht.',
    yourAnswer: 'Deine Antwort',
    solution: 'Lösung',
    back: 'Zurück zur Übersicht',
    rt: 'Antwortzeit',
    sec: 's',
    items: 'Aufgaben',
    startExercise: 'Übung starten',
    stopExercise: 'Stopp',
    categoryQ: 'Welche Familie?',
    harmonQ: 'Harmonisch oder nicht-harmonisch?',
    polarQ: 'Zeigt der Di-Chord nach unten oder nach oben?',
    numberQ: 'Welcher Di-Chord (Zahl)?',
    melodicQ: 'Was ist das für ein Schritt?',
    anker: 'Anker',
    done: 'Fertig'
  },
  en: {
    appName: 'Ploger Method',
    appTag: 'Hearing in real time',
    nav: 'Chapters',
    start: 'Start',
    settings: 'Settings',
    close: 'Close',
    lang: 'Language',
    tempo: 'Tempo (sounds per minute)',
    partials: 'Overtone richness',
    pulse: 'Pulse aid (8 / 4 / 2 Hz)',
    pulseHint: 'Learning aid: makes the pulse rate audible. Real instruments create it through their beating.',
    volume: 'Volume',
    newRound: 'New round',
    playAgain: 'Hear it again',
    repeat: 'Repeat',
    next: 'Next',
    listen: 'What you listen for',
    goal: 'Goal of this exercise',
    examples: 'Worked examples',
    howto: 'How to go about it',
    playSeq: 'Play sequence',
    stopSeq: 'Stop',
    randomTitle: 'Random practice',
    randomHint: 'One tap plays exactly one random example. Listen and name it yourself — the answer appears right after.',
    randomBtn: 'Random',
    randomDone: 'Answer ↓',
    rndListening: 'Listen …',
    randomCount: 'practised',
    startSeq: 'Start',
    glossary: 'Terms in one line',
    totalProgress: 'Overall progress',
    chapterProgress: 'Progress in this chapter',
    chaptersDone: 'chapters done',
    quizTitle: 'Quiz: did you get it?',
    quizShort: 'Quiz',
    quizResult: 'Quiz result',
    quizPerfect: 'All correct — this chapter sits.',
    quizRetryHint: 'Re-read the section the explanation points to — then try again.',
    quizRetry: 'Retry quiz',
    questionN: 'Question',
    trainerNav: 'Degree trainer',
    iosHintTitle: 'Install on iPhone',
    iosHintBody: 'Tap <b>Share</b> (□↑) below, then <b>“Add to Home Screen”</b>. The app then opens without Safari bars, without zoom and full-screen.',
    androidHintBody: 'Tap <b>Menu (⋮)</b> at the top right, then <b>“Add to Home screen”</b>. The app then opens full-screen and without zoom.',
    iosHintClose: 'Got it',
    why: 'Why this is so',
    exercise: 'Exercise',
    questions: 'Written questions',
    showAnswer: 'Show answer',
    correct: 'Correct',
    wrong: 'Not quite',
    roundDone: 'Round finished',
    score: 'Correct',
    answerAll: 'Answer every question, then the result follows.',
    progress: 'Progress',
    reset: 'Reset progress',
    resetDone: 'Progress cleared.',
    yourAnswer: 'Your answer',
    solution: 'Answer',
    back: 'Back to overview',
    rt: 'Response time',
    sec: 's',
    items: 'items',
    startExercise: 'Start exercise',
    stopExercise: 'Stop',
    categoryQ: 'Which family?',
    harmonQ: 'Harmonic or non-harmonic?',
    polarQ: 'Does the di-chord point down or up?',
    numberQ: 'Which di-chord (number)?',
    melodicQ: 'Which step is that?',
    anker: 'Anchor',
    done: 'Done'
  }
};

// Antwort-Optionen (Piktogramm: alle gleichzeitig sichtbar)
const CATEGORY_OPTIONS = [
  { id: 'dissonant', label: { de: 'dissonant', en: 'dissonant' }, hint: { de: '8 pro Sekunde', en: '8 per second' }, icon: 'zigzag' },
  { id: 'modal', label: { de: 'modal', en: 'modal' }, hint: { de: '4 pro Sekunde', en: '4 per second' }, icon: 'round' },
  { id: 'perfect', label: { de: 'perfect', en: 'perfect' }, hint: { de: '2 pro Sekunde', en: '2 per second' }, icon: 'straight' }
];

const HARMONICITY_OPTIONS = [
  { id: 'harmonic', label: { de: 'harmonisch', en: 'harmonic' }, hint: { de: 'öffnet sich · alkalisch', en: 'opens up · alkaline' }, icon: 'open' },
  { id: 'nonharmonic', label: { de: 'nicht-harmonisch', en: 'non-harmonic' }, hint: { de: 'zieht zusammen · sauer', en: 'contracts · acidic' }, icon: 'closed' }
];

const POLARITY_OPTIONS = [
  { id: 'down', label: { de: 'nach unten', en: 'downward' }, hint: { de: 'zum tieferen Anker', en: 'to the lower anchor' }, icon: 'arrowdown' },
  { id: 'up', label: { de: 'nach oben', en: 'upward' }, hint: { de: 'zur nächsten Oktave', en: 'to the next octave' }, icon: 'arrowup' }
];

const MELODIC_OPTIONS = [
  { id: 'second', label: { de: 'Sekunde', en: 'second' }, hint: { de: '1–2 Halbtöne', en: '1–2 semitones' }, icon: 'small' },
  { id: 'third', label: { de: 'Terz', en: 'third' }, hint: { de: '3–4 Halbtöne', en: '3–4 semitones' }, icon: 'mid' },
  { id: 'fourth', label: { de: 'Quart', en: 'fourth' }, hint: { de: '5 Halbtöne', en: '5 semitones' }, icon: 'big' }
];

const CHAPTERS = [
  // ---------------------------------------------------------------- 0
  {
    id: 'start',
    title: { de: 'Los geht’s', en: 'Getting started' },
    lead: {
      de: 'Dein Ohr kann das schon. Du musst nur lernen, was du hörst.',
      en: 'Your ear already can do this. You only have to learn what you are hearing.'
    },
    body: {
      de: [
        'Die Ploger Method sagt: Dein Ohr ist wie ein Teleskop. Es sieht alles — nur die Software, die sagt, *was* es sieht, fehlt noch.',
        'Deshalb übst du hier nicht „besser hören“, sondern *benennen*. Es gibt nur **12 Töne** und **11 Di-Chords**. Mehr nicht.',
        'Ein **Di-Chord** („dai-kord" ausgesprochen) ist einfach ein Paar aus zwei Tönen. Ploger nennt es nicht „Intervall“, weil „Intervall“ nur den Abstand beschreibt — du hörst aber einen Klang, keine Strecke.',
        'Das Wichtigste: Du erkennst jeden Di-Chord nicht an *einer* Sache, sondern an **drei** Merkmalen — wie Puls, Richtung und Oberton-Farbe. Jedes Merkmal lernst du in einem eigenen Kapitel.'
      ],
      en: [
        'The Ploger Method says: your ear is like a telescope. It sees everything — only the software that tells you *what* it sees is missing.',
        'So here you do not practise "hearing better", you practise *naming*. There are only **12 pitches** and **11 di-chords**. Nothing more.',
        'A **di-chord** is simply a pair of two pitches. Ploger does not call it an "interval", because "interval" only names the distance — but what you hear is a sound, not a distance.',
        'The key point: you recognise every di-chord not by *one* thing, but by **three** features — pulse, direction and overtone colour. You learn each feature in its own chapter.'
      ]
    },
    listen: {
      de: 'Einstellung: Antworten dürfen falsch sein. Fehler sind hier Daten, kein Urteil.',
      en: 'Setting: answers are allowed to be wrong. Errors are data here, not a verdict.'
    },
    questions: [
      {
        q: { de: 'Wie viele Töne und wie viele Di-Chords gibt es?', en: 'How many pitches and how many di-chords are there?' },
        options: [
          { de: '12 Töne, 11 Di-Chords', en: '12 pitches, 11 di-chords' },
          { de: '12 Töne, 12 Di-Chords', en: '12 pitches, 12 di-chords' },
          { de: '7 Töne, 6 Di-Chords', en: '7 pitches, 6 di-chords' }
        ],
        correct: 0,
        explain: {
          de: 'Genau: 12 Töne pro Oktave, 11 mögliche Paare darüber. Das ist der ganze Vorrat — deshalb ist die Angst unbegründet.',
          en: 'Exactly: 12 pitches per octave, 11 possible pairs above them. That is the whole vocabulary — which is why the fear is unfounded.'
        }
      },
      {
        q: { de: 'Warum sagt Ploger nicht „Intervall“?', en: 'Why does Ploger not say "interval"?' },
        options: [
          { de: 'Weil „Intervall“ nur den Abstand beschreibt, nicht den Klang', en: 'Because "interval" only names the distance, not the sound' },
          { de: 'Weil das Wort zu lang ist', en: 'Because the word is too long' },
          { de: 'Weil es in Frankreich verboten ist', en: 'Because it is forbidden in France' }
        ],
        correct: 0,
        explain: {
          de: '„Intervall“ beschreibt eine Strecke. Du hörst aber die Wechselwirkung zweier Töne — deshalb: Di-Chord.',
          en: '"Interval" describes a distance. What you hear is the interaction of two pitches — hence: di-chord.'
        }
      }
    ]
  },

  // ---------------------------------------------------------------- 1
  {
    id: 'category',
    title: { de: '1 · Drei Familien', en: '1 · Three families' },
    lead: {
      de: 'Jeder Di-Chord gehört zu einer von drei Familien. Du hörst es am Puls.',
      en: 'Every di-chord belongs to one of three families. You hear it as a pulse.'
    },
    body: {
      de: [
        'Statt über Abstände zu grübeln, zählst du einen **Puls** — wie ein Metronom. Drei Raten, drei Familien:',
        '**dissonant** = 8 Puls pro Sekunde (klingt wie ein Tamburin oder schnelles Flattern) · **modal** = 4 (ruhig, wie ein Trab) · **perfect** = 2 (fast still, nur ein leises Wogen).',
        'Ploger betont: Die Rate bleibt **in jeder Lage gleich** — hoch gespielt, tief gespielt, immer 8, 4 oder 2. Was sich ändert, ist nur die Deutlichkeit.',
        'Und: dissonant heißt **nicht** „schlecht“. Es heißt nur „in Bewegung“. „Orange ist Orange, Zitrone ist Zitrone.“',
        'Sonderfall, den fast alle falsch machen: Der **Tritonus** (6 Halbtöne) gehört zu **perfect** (2 Pulse) — er klingt nur scharf, weil er nicht-harmonisch ist. Das kommt im nächsten Kapitel.'
      ],
      en: [
        'Instead of thinking about distances, you count a **pulse** — like a metronome. Three rates, three families:',
        '**dissonant** = 8 pulses per second (like a tambourine or fast fluttering) · **modal** = 4 (calm, like a trot) · **perfect** = 2 (almost still, just a soft sway).',
        'Ploger stresses: the rate stays **the same in every register** — played high or low, always 8, 4 or 2. Only the clarity changes.',
        'And: dissonant does **not** mean "bad". It only means "in motion". "Orange is orange, lemon is lemon."',
        'The exception almost everybody gets wrong: the **tritone** (6 semitones) belongs to **perfect** (2 pulses) — it only sounds sharp because it is non-harmonic. That comes in the next chapter.'
      ]
    },
    listen: { de: 'Zähle den Puls, nicht die Tonhöhe.', en: 'Count the pulse, not the pitch.' },
    drill: { type: 'category', count: 10 },
    questions: [
      {
        q: { de: 'Wie viele Pulse pro Sekunde hat die Familie „modal“?', en: 'How many pulses per second does the "modal" family have?' },
        options: [
          { de: '4', en: '4' }, { de: '8', en: '8' }, { de: '2', en: '2' }
        ],
        correct: 0,
        explain: { de: 'modal = 4 Hz. dissonant = 8, perfect = 2.', en: 'modal = 4 Hz. dissonant = 8, perfect = 2.' }
      },
      {
        q: { de: 'Zu welcher Familie gehört der Tritonus?', en: 'Which family does the tritone belong to?' },
        options: [
          { de: 'perfect (2 Hz)', en: 'perfect (2 Hz)' },
          { de: 'dissonant (8 Hz)', en: 'dissonant (8 Hz)' },
          { de: 'modal (4 Hz)', en: 'modal (4 Hz)' }
        ],
        correct: 0,
        explain: {
          de: 'Ploger zählt den Tritonus zu den „perfect consonances“ (Quart, Tritonus, Quint). Scharf klingt er, weil er nicht-harmonisch ist — nicht, weil er schnell pulsiert.',
          en: 'Ploger counts the tritone among the "perfect consonances" (4th, tritone, 5th). It sounds sharp because it is non-harmonic — not because it pulses fast.'
        }
      },
      {
        q: { de: 'Was ist an „dissonant“ dran?', en: 'What is "dissonant" about?' },
        options: [
          { de: 'Bewegung — der Klang ist unterwegs, nicht schlecht', en: 'Motion — the sound is on its way, not bad' },
          { de: 'Der Klang ist falsch gespielt', en: 'The chord is played wrongly' },
          { de: 'Der Klang ist zu leise', en: 'The chord is too quiet' }
        ],
        correct: 0,
        explain: {
          de: 'Ploger lehnt gut/schlecht ab: Dissonanz ist eine eigene Bewegung, kein Defekt. (Körperbild: Bauch/gut.)',
          en: 'Ploger rejects good/bad: dissonance is its own motion, not a defect. (Body image: gut.)'
        }
      }
    ]
  },

  // ---------------------------------------------------------------- 2
  {
    id: 'harmonicity',
    title: { de: '2 · Rot oder grün', en: '2 · Red or green' },
    lead: {
      de: 'Liegt der obere Ton in der Obertonreihe des unteren? Dann ist der Di-Chord „grün“.',
      en: 'Does the upper pitch lie in the overtone series of the lower one? Then the di-chord is "green".'
    },
    body: {
      de: [
        'Bild von Ploger: Stell dir einen **Weihnachtsbaum** vor. Der Stamm ist der untere Ton, die Zweige sind seine Obertöne.',
        'Ein Ton, der auf einem Zweig sitzt, **verschmilzt** — das ist ein „grünes Ornament“. Er fühlt sich **weit und offen** an, wie Sahne, Milchreis, Kartoffelpüree: alkalisch.',
        'Ein Ton, der keinen Zweig trifft, **reibt** — „rotes Ornament“. Er zieht sich zusammen, wie Zitrone, Ananas, Essig: sauer.',
        'Körper-Test: Bei grün wollen die Hände **auseinander** (zwei Magnete gleicher Polarität, die sich abstoßen). Bei rot wollen sie **zusammen** (entgegengesetzte Magnete).',
        'Konkret grün: 2, 4, 7, 10. Rot: 1, 3, 5, 6, 8, 9, 11. Merke: Die reine Quart (5) ist rot — deshalb gilt sie Theoretikern als Dissonanz.'
      ],
      en: [
        'Ploger\u2019s image: imagine a **Christmas tree**. The trunk is the lower pitch, the branches are its overtones.',
        'A pitch sitting on a branch **blends** — a "green ornament". It feels **wide and open**, like cream, rice pudding, mashed potatoes: alkaline.',
        'A pitch that hits no branch **rubs** — a "red ornament". It contracts, like lemon, pineapple, vinegar: acidic.',
        'Body test: with green the hands want to move **apart** (two magnets of equal polarity repelling). With red they want to come **together** (opposite magnets).',
        'Concretely green: 2, 4, 7, 10. Red: 1, 3, 5, 6, 8, 9, 11. Note: the perfect fourth (5) is red — which is why theorists call it a dissonance.'
      ]
    },
    listen: { de: 'Hörst du Öffnen (grün) oder Zusammenziehen (rot)?', en: 'Do you hear opening (green) or contracting (red)?' },
    demo: 'overtones',
    drill: { type: 'harmonicity', count: 10 },
    questions: [
      {
        q: { de: 'Welche Di-Chords sind harmonisch (grün)?', en: 'Which di-chords are harmonic (green)?' },
        options: [
          { de: '2, 4, 7, 10', en: '2, 4, 7, 10' },
          { de: '1, 3, 5, 8', en: '1, 3, 5, 8' },
          { de: '5, 6, 7', en: '5, 6, 7' }
        ],
        correct: 0,
        explain: {
          de: 'Ihre oberen Töne treffen Obertöne des unteren Tons: 2 → 9. Partial, 4 → 5., 7 → 3., 10 → 7.',
          en: 'Their upper pitches hit overtones of the lower pitch: 2 → 9th partial, 4 → 5th, 7 → 3rd, 10 → 7th.'
        }
      },
      {
        q: { de: 'Warum ist die reine Quart (5) „rot“, obwohl sie in der Musik so normal klingt?', en: 'Why is the perfect fourth (5) "red", even though it sounds so normal in music?' },
        options: [
          { de: 'Weil ihr oberer Ton keinen Oberton des unteren trifft — sie gehört nicht zur Obertonreihe', en: 'Because its upper pitch does not hit an overtone of the lower one — it is not in the series' },
          { de: 'Weil sie zu leise ist', en: 'Because it is too quiet' },
          { de: 'Weil sie nur in Moll vorkommt', en: 'Because it only occurs in minor' }
        ],
        correct: 0,
        explain: {
          de: 'Beweis: Setzt man eine Quint darunter, liegen plötzlich beide Töne in der Obertonreihe — der Klang kippt sofort. Deshalb sagte Ploger: „ein rotes Ornament, aber ein Ornament — nicht der Baum“.',
          en: 'Proof: put a fifth below it and both pitches suddenly lie in the overtone series — the sound flips instantly. Hence Ploger: "a red ornament, but an ornament — not the tree".'
        }
      }
    ]
  },

  // ---------------------------------------------------------------- 3
  {
    id: 'polarity',
    title: { de: '3 · Rauf oder runter', en: '3 · Up or down' },
    lead: {
      de: 'Jeder Di-Chord zeigt auf einen Anker: die nächste Oktave des unteren Tons.',
      en: 'Every di-chord points to an anchor: the nearest octave of the lower pitch.'
    },
    body: {
      de: [
        'Dein Ohr ortet immer, **wo der untere Ton am nächsten liegt** — unterhalb oder oberhalb des oberen Tons.',
        'C + E: das E liegt nah über dem C → der Klang „schaut **nach unten**“. C + A: das nächste C liegt **über** dem A → „schaut nach oben“.',
        'Der Trick der ganzen Methode: **Stell dich zwischen die beiden Töne.** Von dort hörst du, wohin es zieht.',
        'Dieses Merkmal brauchst du fast nie — nur für zwei Paare, die sonst gleich klingen: Terz (3) gegen Sexte (9), Sekunde (2) gegen Septime (11). Alles andere trennst du schon über Familie und Farbe.',
        'Plogers Partytrick: C + H spielen, dann das C eine Oktave höher dazu. Du **hörst das zusätzliche C nicht** — dein Ohr hat es längst selbst erzeugt. So stark ist die Polarität.'
      ],
      en: [
        'Your ear always locates **where the lower pitch is nearest** — below or above the upper pitch.',
        'C + E: the E sits close above the C → the sound looks **down**. C + A: the nearest C lies **above** the A → it looks **up**.',
        'The trick of the whole method: **put yourself between the two pitches.** From there you hear where it pulls.',
        'You rarely need this feature — only for two pairs that otherwise sound alike: third (3) vs sixth (9), second (2) vs seventh (11). Everything else you already separate by family and colour.',
        'Ploger\u2019s party trick: play C + B, then add the C an octave higher. You **do not hear the added C** — your ear produced it long ago. That is how strong polarity is.'
      ]
    },
    listen: { de: 'Zieht es nach unten oder nach oben?', en: 'Does it pull down or up?' },
    drill: { type: 'polarity', count: 10 },
    questions: [
      {
        q: { de: 'Du hörst einen Di-Chord, der nach oben zeigt. Ist es eher eine Sexte oder eine Terz?', en: 'You hear a di-chord pointing upward. Is it a sixth or a third?' },
        options: [
          { de: 'Sexte (9)', en: 'sixth (9)' },
          { de: 'Terz (3)', en: 'third (3)' },
          { de: 'Kann man nicht sagen', en: 'Impossible to tell' }
        ],
        correct: 0,
        explain: {
          de: 'Terzen (3, 4) zeigen nach unten, Sexten (8, 9) nach oben. Polarität ist der einzige Unterschied zwischen den beiden.',
          en: 'Thirds (3, 4) point down, sixths (8, 9) point up. Polarity is the only difference between them.'
        }
      },
      {
        q: { de: 'Plogers Partytrick: C + H, plus C eine Oktave höher. Was passiert?', en: 'Ploger\u2019s party trick: C + B, plus C an octave higher. What happens?' },
        options: [
          { de: 'Man hört das hinzugefügte C kaum — das Ohr erzeugt es selbst', en: 'You barely hear the added C — the ear creates it itself' },
          { de: 'Der Akkord klingt plötzlich dissonant', en: 'The chord suddenly sounds dissonant' },
          { de: 'Es klingt eine Quarte', en: 'It sounds like a fourth' }
        ],
        correct: 0,
        explain: {
          de: 'Belegt in „Lesson Four: Fundamental Octave Polarity Factor“. Das Ohr referenziert den oberen Ton immer auf die nächste Oktave des unteren.',
          en: 'Documented in "Lesson Four: Fundamental Octave Polarity Factor". The ear always references the upper pitch to the nearest octave of the lower one.'
        }
      }
    ]
  },

  // ---------------------------------------------------------------- 4
  {
    id: 'numbers',
    title: { de: '4 · Die 11 Zahlen', en: '4 · The eleven numbers' },
    lead: {
      de: 'Ploger zählt Di-Chords in Halbtönen: 0 bis 11. Keine Namen, nur Zahlen.',
      en: 'Ploger counts di-chords in semitones: 0 to 11. No names, only numbers.'
    },
    body: {
      de: [
        'Warum Zahlen? Weil Namen wie „große Terz“ zwei Dinge auf einmal sagen (Größe + Abstand) und in jeder Sprache anders klingen. Die Zahl ist eindeutig.',
        'Die Skala: 1 kl. Sekunde · 2 gr. Sekunde · 3 kl. Terz · 4 gr. Terz · **5 reine Quart** · 6 Tritonus · **7 reine Quint** · 8 kl. Sexte · 9 gr. Sexte · 10 kl. Septime · 11 gr. Septime.',
        'Achtung, beliebter Stolperstein: die reine Quart ist die **5**, die reine Quint die **7** — nicht 4 und 5. Es sind Halbtöne, keine Intervall-Nummern.',
        'Jetzt hast du alle drei Merkmale: Familie (Puls), Farbe (Oberton), Richtung (Polarität). Damit ist jede Zahl eindeutig — du musst nie raten.'
      ],
      en: [
        'Why numbers? Because names like "major third" say two things at once (size + distance) and differ per language. The number is unambiguous.',
        'The scale: 1 min 2nd · 2 maj 2nd · 3 min 3rd · 4 maj 3rd · **5 perfect 4th** · 6 tritone · **7 perfect 5th** · 8 min 6th · 9 maj 6th · 10 min 7th · 11 maj 7th.',
        'Careful, a very common trap: the perfect fourth is **5**, the perfect fifth is **7** — not 4 and 5. These are semitones, not interval numbers.',
        'Now you have all three features: family (pulse), colour (overtones), direction (polarity). Together they make every number unambiguous — you never have to guess.'
      ]
    },
    listen: { de: 'Erst Familie, dann Farbe, dann Richtung — in dieser Reihenfolge.', en: 'First family, then colour, then direction — in that order.' },
    drill: { type: 'number', count: 8 },
    questions: [
      {
        q: { de: 'Welche Zahl hat die reine Quint?', en: 'Which number is the perfect fifth?' },
        options: [{ de: '7', en: '7' }, { de: '5', en: '5' }, { de: '4', en: '4' }],
        correct: 0,
        explain: { de: '7 Halbtöne = reine Quint. Die 5 ist die reine Quart.', en: '7 semitones = perfect fifth. 5 is the perfect fourth.' }
      },
      {
        q: { de: 'Welches Merkmal brauchst du zusätzlich, um 3 (kl. Terz) von 9 (gr. Sexte) zu trennen?', en: 'Which extra feature separates 3 (min 3rd) from 9 (maj 6th)?' },
        options: [
          { de: 'Die Polarität (nach unten / nach oben)', en: 'Polarity (down / up)' },
          { de: 'Die Familie', en: 'The family' },
          { de: 'Keines — die klingen identisch', en: 'None — they sound identical' }
        ],
        correct: 0,
        explain: { de: 'Beide sind modal und beide rot. Nur die Richtung unterscheidet sie.', en: 'Both are modal and both red. Only direction separates them.' }
      }
    ]
  },

  // ---------------------------------------------------------------- 5
  {
    id: 'melody',
    title: { de: '5 · Melodie', en: '5 · Melody' },
    lead: {
      de: 'Jetzt nacheinander statt gleichzeitig — und das ist schwerer, nicht leichter.',
      en: 'Now one after the other instead of together — and that is harder, not easier.'
    },
    body: {
      de: [
        'Viele Kurse sagen: „Melodien hört man leichter als Akkorde.“ Ploger sagt das Gegenteil. Beim Akkord klingen beide Töne gleichzeitig — du musst nichts behalten.',
        'Bei einer Melodie musst du den ersten Ton **im Kopf halten**, während der zweite klingt. Das ist die eigentliche Arbeit.',
        'Für Melodien reichen die **Familien**, keine Zahlen: Sekunde (1–2) klingt wie „wohin geht es?“, Terz (3–4) wie Zuneigung, Quart (5) wie ein Gedanke.',
        'Und die Tonart verändert alles: Dieselbe Quart klingt in einer Tonart völlig anders als in einer anderen. Deshalb übst du hier **ohne Tonart** (atonal) — das ist der leichtere Einstieg.'
      ],
      en: [
        'Many courses say: "melodies are easier to hear than chords." Ploger says the opposite. In a chord both pitches sound together — you have nothing to hold.',
        'In a melody you must **keep the first pitch in mind** while the second sounds. That is the real work.',
        'For melodies the **families** are enough, no numbers: a second (1–2) sounds like "where is this going?", a third (3–4) like affection, a fourth (5) like a thought.',
        'And the key changes everything: the same fourth sounds entirely different in another key. So you practise **without a key** (atonal) here — that is the easier entry.'
      ]
    },
    listen: { de: 'Halte den ersten Ton innerlich, während der zweite kommt.', en: 'Hold the first pitch inwardly while the second arrives.' },
    drill: { type: 'melody', count: 10 },
    questions: [
      {
        q: { de: 'Warum ist Melodiehören schwerer als Akkordhören?', en: 'Why is hearing melody harder than hearing chords?' },
        options: [
          { de: 'Weil man den ersten Ton im Kopf halten muss', en: 'Because you must hold the first pitch in mind' },
          { de: 'Weil Melodien schneller sind', en: 'Because melodies are faster' },
          { de: 'Weil Melodien mehr Töne haben', en: 'Because melodies have more pitches' }
        ],
        correct: 0,
        explain: { de: 'Beim Akkord ist beides gleichzeitig da — beim Melodischen musst du das Gedächtnis dazuschalten.', en: 'In a chord both are present at once — melodically you need memory.' }
      },
      {
        q: { de: 'Warum übt man zuerst atonal?', en: 'Why practise atonal first?' },
        options: [
          { de: 'Weil die Tonart die Wahrnehmung verzerrt — ohne Tonart hört man den Di-Chord pur', en: 'Because the key distorts perception — without a key you hear the di-chord purely' },
          { de: 'Weil atonale Musik leiser ist', en: 'Because atonal music is quieter' },
          { de: 'Weil Ploger atonale Musik bevorzugt', en: 'Because Ploger prefers atonal music' }
        ],
        correct: 0,
        explain: {
          de: 'In einer Tonart gibt es sieben verschieden klingende Terzen. Erst der atonale Schritt macht die reine Wahrnehmung möglich.',
          en: 'Within a key there are seven differently sounding thirds. Only the atonal step makes pure perception possible.'
        }
      }
    ]
  },

  // ---------------------------------------------------------------- 6
  {
    id: 'tonality',
    title: { de: '6 · Der Magnet Tonika', en: '6 · The tonic magnet' },
    lead: {
      de: 'In einer Tonart zieht die Tonika an allen Tönen — und zwar symmetrisch.',
      en: 'Inside a key the tonic pulls on every pitch — symmetrically.'
    },
    body: {
      de: [
        'Bis hierher waren alle Di-Chords „frei“. In einer Tonart kommen sie in ein **Magnetfeld**: die Tonika ist die Sonne, die anderen Töne kreisen.',
        'Deshalb klingt dieselbe Quart je nach Tonart völlig anders. „Here comes the bride“ funktioniert nur als Quart von Stufe 4 nach 1 — von 2 nach 5 klingt sie fremd.',
        'Plogers Befund widerspricht der Schullehre (5-4-3-2-1, alles fällt): **2, 3 und 4 ziehen nach unten**, **5, 6 und 7 nach oben**. Die Mitte ist die Tonika — ein symmetrisches Magnetfeld.',
        'Daraus folgt direkt die Intonation: die 5 wird gern zu hoch, die 4 zu tief. Der „Spalt“ zwischen 4 und 5 ist kein Fehler, sondern Struktur.',
        'Funktion folgt aus der Obertonreihe: In einer Dur-Skala gibt es nur **drei** Durakkorde — I, IV, V. Und diese Harmonisierung ist eindeutig: 1→I/IV · 2→V · 3→I · 4→IV · 5→I/IV · 6→IV · 7→V.'
      ],
      en: [
        'So far all di-chords were "free". In a key they enter a **magnetic field**: the tonic is the sun, the other pitches orbit.',
        'That is why the same fourth sounds completely different per key. "Here comes the bride" works only as a fourth from degree 4 to 1 — from 2 to 5 it sounds foreign.',
        'Ploger\u2019s finding contradicts textbook theory (5-4-3-2-1, everything falls): **2, 3 and 4 pull down**, **5, 6 and 7 pull up**. The centre is the tonic — a symmetrical magnetic field.',
        'This directly explains intonation: the 5 tends to sit high, the 4 low. The "gap" between 4 and 5 is not a mistake, it is structure.',
        'Function follows the overtone series: a major scale contains only **three** major chords — I, IV, V. And the harmonisation is unambiguous: 1→I/IV · 2→V · 3→I · 4→IV · 5→I/IV · 6→IV · 7→V.'
      ]
    },
    listen: { de: 'Hörst du den Drone als Tonika? Alles andere ist relativ dazu.', en: 'Do you hear the drone as the tonic? Everything else is relative to it.' },
    drill: { type: 'degree', count: 8 },
    questions: [
      {
        q: { de: 'Welche Stufen ziehen im Magnetfeld nach oben?', en: 'Which degrees pull upward in the magnetic field?' },
        options: [
          { de: '5, 6 und 7', en: '5, 6 and 7' },
          { de: '2, 3 und 4', en: '2, 3 and 4' },
          { de: 'Alle außer der 1', en: 'All except 1' }
        ],
        correct: 0,
        explain: { de: 'Die obere Hälfte des Baums wird nach oben magnetisiert, die untere nach unten. Daher kommt auch die Leitton-Führung der 7.', en: 'The upper half of the tree is magnetised upward, the lower half downward. That is also where the leading tone of 7 comes from.' }
      },
      {
        q: { de: 'Welchen Akkord bekommt Stufe 2 in einer Dur-Skala?', en: 'Which chord does degree 2 get in a major scale?' },
        options: [{ de: 'V', en: 'V' }, { de: 'I', en: 'I' }, { de: 'IV', en: 'IV' }],
        correct: 0,
        explain: { de: '2 gehört nur zu V — sie ist ein Akkordton von V und in keinem der beiden anderen Durakkorde enthalten.', en: '2 belongs only to V — it is a chord tone of V and appears in neither of the other two major chords.' }
      },
      {
        q: { de: 'Warum wird die 5 gern zu hoch gespielt?', en: 'Why does the 5 tend to sit too high?' },
        options: [
          { de: 'Weil sie im oberen Magnetfeld nach oben gezogen wird und harmonisch ist (3. Partial)', en: 'Because it is pulled up in the upper field and is harmonic (3rd partial)' },
          { de: 'Weil sie zu leise ist', en: 'Because it is too quiet' },
          { de: 'Weil Bläser schlecht atmen', en: 'Because wind players breathe badly' }
        ],
        correct: 0,
        explain: { de: 'Harmonische Di-Chords neigen dazu, zu groß zu werden; die 5 zusätzlich nach oben magnetisiert.', en: 'Harmonic di-chords tend to become too large; the 5 is additionally magnetised upward.' }
      }
    ]
  },

  // ---------------------------------------------------------------- 7
  {
    id: 'tracking',
    title: { de: '7 · Die Tracking Page', en: '7 · The tracking page' },
    lead: {
      de: 'Ein Blatt, sieben Schlüssel, sechs Schritte — alles im Takt.',
      en: 'One page, seven clefs, six steps — all in time.'
    },
    body: {
      de: [
        'Die „Tracking Page“ ist Plogers Übungsblatt für Schlüssel, Di-Chords und Modi **gleichzeitig**. Eine Notenzeile, alle sieben Schlüssel (Bass, Alt, Tenor, Mezzosopran, Sopran, Bariton … als Starttöne do–si).',
        'Sechs Schritte pro Zeile, alle **im Rhythmus**: ein Ton pro Schlag, etwa ♩ = 80:',
        '**1** Notennamen in fixem Do sprechen (ohne Tonhöhe). **2** Melodie-Di-Chords als Zahlen 0–11 sprechen. **3** Harmonische Di-Chords als Zahlen, mit dem ersten Ton als Drone. **4** Schritt 3 singen. **5** Schritt 2 singen. **6** Schritt 1 singen.',
        'Schritte 4, 5 und 6 sind **dieselben Töne** — nur mit einem anderen „Wort“ darüber. Genau das ist die Methode: dasselbe Material in drei Benennungsschichten.',
        'Weil du nur weiße Tasten benutzt und den Startton durch alle sieben Töne schiebst, singst du automatisch **alle sieben Modi**.'
      ],
      en: [
        'The "tracking page" is Ploger\u2019s sheet for clefs, di-chords and modes **at once**. One staff line, all seven clefs (bass, alto, tenor, mezzo-soprano, soprano, baritone … using do–si as starting pitches).',
        'Six steps per line, all **in rhythm**: one note per beat, roughly ♩ = 80:',
        '**1** speak note names in fixed do (no pitch). **2** speak melodic di-chords as numbers 0–11. **3** speak harmonic di-chords as numbers, first note as a drone. **4** sing step 3. **5** sing step 2. **6** sing step 1.',
        'Steps 4, 5 and 6 are **the same pitches** — only with a different "word" on top. That is the method: the same material in three naming layers.',
        'Because you use only white keys and shift the starting pitch through all seven notes, you automatically sing **all seven modes**.'
      ]
    },
    listen: { de: 'Takt halten ist wichtiger als richtig sein. Wer stockt, ist aus der Zeit.', en: 'Keeping the beat matters more than being right. Whoever stalls is out of time.' },
    questions: [
      {
        q: { de: 'Wie viele Schritte hat die Tracking Page, und was ist der Unterschied zwischen Schritt 2 und 5?', en: 'How many steps does the tracking page have, and what differs between steps 2 and 5?' },
        options: [
          { de: 'Sechs Schritte; 2 wird gesprochen, 5 gesungen — gleiche Töne', en: 'Six steps; 2 is spoken, 5 is sung — same pitches' },
          { de: 'Vier Schritte; 2 ist Dur, 5 ist Moll', en: 'Four steps; 2 is major, 5 is minor' },
          { de: 'Sechs Schritte; 5 ist eine andere Tonleiter', en: 'Six steps; 5 is a different scale' }
        ],
        correct: 0,
        explain: { de: 'Schritt 4, 5, 6 singen dieselben Töne, nur mit anderem Benennungssystem (Zahlen / Di-Chord-Beschreibung / Solfège).', en: 'Steps 4, 5, 6 sing the same pitches, only with a different naming system (numbers / di-chord description / solfège).' }
      },
      {
        q: { de: 'Warum singt man dabei alle sieben Modi?', en: 'Why does this make you sing all seven modes?' },
        options: [
          { de: 'Weil man nur weiße Tasten nutzt und den Startton durch alle sieben Töne schiebt', en: 'Because you use only white keys and shift the start through all seven notes' },
          { de: 'Weil man siebenmal wiederholt', en: 'Because you repeat seven times' },
          { de: 'Weil man alle Schlüssel braucht', en: 'Because you need all clefs' }
        ],
        correct: 0,
        explain: { de: 'Weiße Tasten + wechselnder Startton = genau die sieben Modi.', en: 'White keys + shifting start = exactly the seven modes.' }
      }
    ]
  },

  // ---------------------------------------------------------------- 8
  {
    id: 'errors',
    title: { de: '8 · Warum du Fehler machst', en: '8 · Why you make mistakes' },
    lead: {
      de: 'Es gibt nur drei Ursachen — und alle drei sind Zustände, keine Wissenslücken.',
      en: 'There are only three causes — and all are states, not gaps in knowledge.'
    },
    body: {
      de: [
        'Ploger fand in 40 Jahren Unterricht: Fehler kommen fast nie vom Können. Sie kommen vom **zu hart arbeitenden Wachbewusstsein**.',
        '**1 Reaktion** — etwas überrascht dich (neuer Klang, andere Lage), du erstarrst. Gegenmittel: **Adlerblick**. Du kennst den Vorrat: 12 Töne, 11 Di-Chords, immer dieselben. Nichts kann dich überraschen.',
        '**2 Antizipation** — du antwortest pünktlich und falsch, weil dein Kopf woanders ist (Tagträumen oder „ich weiß schon, was jetzt kommt“). Gegenmittel: **das Ohr führen lassen**, die anderen Sinne zurücktreten.',
        '**3 Zurückblicken** — du antwortest richtig und zweifelst sofort („das war bestimmt falsch“). Gegenmittel: **Coach raus**. Der Trainer im Kopf verlässt das Becken und schweigt.',
        'Für diese App heißt das: keine Überraschungen, keine Zeitprügel, keine Wertung. Wer entspannt hört, hört genauer.'
      ],
      en: [
        'Ploger found in 40 years of teaching: mistakes almost never come from skill. They come from the **over-working conscious mind**.',
        '**1 Reaction** — something surprises you (a new sound, another register) and you freeze. Antidote: **eagle vision**. You know the vocabulary: 12 pitches, 11 di-chords, always the same. Nothing can surprise you.',
        '**2 Anticipation** — you answer on time and wrongly because your mind is elsewhere (daydreaming, or "I know what is coming"). Antidote: **let your ear lead**, the other senses step back.',
        '**3 Looking back** — you answer correctly and immediately doubt it ("that must be wrong"). Antidote: **coach out**. The coach in your head leaves the pool and goes quiet.',
        'For this app that means: no surprises, no time pressure, no grading. Whoever listens relaxed hears more precisely.'
      ]
    },
    listen: { de: 'Merke dir, welcher der drei Zustände bei dir auftaucht — nicht nur das Ergebnis.', en: 'Notice which of the three states shows up in you — not just the result.' },
    questions: [
      {
        q: { de: 'Du antwortest sofort richtig — und zweifelst dann. Welche Ursache?', en: 'You answer correctly at once — and then doubt it. Which cause?' },
        options: [
          { de: 'Zurückblicken (Coach raus)', en: 'Looking back (coach out)' },
          { de: 'Reaktion (Adlerblick)', en: 'Reaction (eagle vision)' },
          { de: 'Antizipation (Ohr führen lassen)', en: 'Anticipation (let the ear lead)' }
        ],
        correct: 0,
        explain: { de: 'Selbstzweifel nach der richtigen Antwort ist das Markenzeichen von „looking back“.', en: 'Self-doubt after the right answer is the hallmark of "looking back".' }
      },
      {
        q: { de: 'Was ist das Gegenmittel gegen Reaktion?', en: 'What is the antidote to reaction?' },
        options: [
          { de: 'Adlerblick: den ganzen Vorrat überblicken (12 Töne, 11 Di-Chords)', en: 'Eagle vision: survey the whole vocabulary (12 pitches, 11 di-chords)' },
          { de: 'Schneller antworten', en: 'Answer faster' },
          { de: 'Lauter hören', en: 'Listen louder' }
        ],
        correct: 0,
        explain: { de: 'Wer den endlichen Vorrat kennt, wird nicht überrascht — und bleibt im hörenden Teil des Gehirns.', en: 'Whoever knows the finite vocabulary is not surprised — and stays in the hearing part of the brain.' }
      }
    ]
  },

  // ---------------------------------------------------------------- 9
  {
    id: 'tuning',
    title: { de: '9 · Obertöne & Stimmung', en: '9 · Overtones & tuning' },
    lead: {
      de: 'Warum ein Unison wie ein ganzer Chor klingt — und warum das Klavier „sauer“ ist.',
      en: 'Why a unison sounds like a whole choir — and why the piano sounds "sour".'
    },
    body: {
      de: [
        'Jeder Ton bringt eine ganze Familie mit: die **Obertonreihe**. 1. Partial = Grundton, 2. = Oktave, 3. = Quint, 4. = Doppeloktave, 5. = große Terz, 7. = kleine Septime, 9. = große Sekunde.',
        'Ein perfekt gestimmter Unison lässt alle Obertöne zusammenfallen — dann klingt es, als sänge ein ganzer Chor mit. Vibrato zerstört diesen Effekt, weil die Obertöne kommen und gehen.',
        'Die gleichstufige Stimmung (Klavier) ist ein Kompromiss: Nur Prime und Oktave sind rein, alles andere ist leicht unrein — „diese leicht saure Qualität“. Nötig ist sie wegen des **pythagoreischen Kommas**: 12 reine Quinten landen nicht exakt auf der Ausgangsoktave.',
        'Deshalb gilt: erst **rein** stimmen lernen, dann temperiert. Und: immer auf den **tiefsten klingenden Ton** hören — er ist das Fundament.',
        'Hör-Trick aus dem Unterricht: Spielt man nicht den Oberton selbst, sondern einen **Halbton daneben**, hört man, wie der Ton „dahin will“. Probier es unten aus.'
      ],
      en: [
        'Every pitch brings a whole family along: the **overtone series**. 1st partial = fundamental, 2nd = octave, 3rd = fifth, 4th = double octave, 5th = major third, 7th = minor seventh, 9th = major second.',
        'A perfectly tuned unison makes all overtones coincide — then it sounds as if a whole choir joins in. Vibrato destroys this effect, because the overtones come and go.',
        'Equal temperament (the piano) is a compromise: only unison and octave are pure, everything else is slightly impure — "that slightly sour quality". It is needed because of the **Pythagorean comma**: twelve pure fifths do not land exactly on the starting octave.',
        'Hence: learn to tune **purely** first, then tempered. And always listen from the **lowest sounding pitch** — it is the foundation.',
        'A listening trick from her teaching: instead of playing the overtone itself, play a **semitone beside it** — you hear how the pitch wants to go there. Try it below.'
      ]
    },
    listen: { de: 'Hör auf den Kern des Klangs, nicht auf die Ränder.', en: 'Listen to the core of the sound, not the edges.' },
    demo: 'overtones',
    questions: [
      {
        q: { de: 'Welches Intervall ist der 5. Partial über dem Grundton?', en: 'Which interval is the 5th partial above the fundamental?' },
        options: [
          { de: 'Große Terz (zwei Oktaven höher)', en: 'Major third (two octaves up)' },
          { de: 'Reine Quint', en: 'Perfect fifth' },
          { de: 'Kleine Septime', en: 'Minor seventh' }
        ],
        correct: 0,
        explain: { de: '3. Partial = Quint, 4. = Doppeloktave, 5. = große Terz darüber. Deshalb sind harmonische Di-Chords „grün“.', en: '3rd partial = fifth, 4th = double octave, 5th = major third above that. Which is why harmonic di-chords are "green".' }
      },
      {
        q: { de: 'Warum ist in gleichstufiger Stimmung fast alles unrein?', en: 'Why is almost everything impure in equal temperament?' },
        options: [
          { de: 'Weil sonst das pythagoreische Komma das Spiel in allen Tonarten unmöglich macht', en: 'Because otherwise the Pythagorean comma makes playing in all keys impossible' },
          { de: 'Weil Klaviere schlecht gebaut sind', en: 'Because pianos are badly built' },
          { de: 'Weil die Musiker zu ungenau spielen', en: 'Because musicians play imprecisely' }
        ],
        correct: 0,
        explain: { de: 'Zwölf reine Quinten ergeben nicht die Oktave. Die Temperatur verteilt diesen Rest — und macht alle Tonarten brauchbar, aber unrein.', en: 'Twelve pure fifths do not reach the octave. Temperament spreads the remainder — making all keys usable, but impure.' }
      }
    ]
  }
];
