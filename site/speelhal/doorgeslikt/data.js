/* Doorgeslikt — gegevens: onderdelen, enzymen en de zes delen van het spijsverteringskanaal.
   Tekst op taalniveau B1. 'eenvoudig' = vmbo, 'havo' = havo/vwo (meer vaktermen). */
window.DG = {
  delen: {
    K: { naam: 'koolhydraat', stof: 'zetmeel', bouw: 'glucose', naar: 'bloed', kleur: '#ffd23f' },
    E: { naam: 'eiwit', stof: 'eiwit', bouw: 'aminozuren', naar: 'bloed', kleur: '#ff6b9a' },
    V: { naam: 'vet', stof: 'vet', bouw: 'vetzuren', naar: 'lymfe', kleur: '#8fd3ff' }
  },

  /* doel: welk onderdeel dit enzym afbreekt ('*' = alle drie, darmsap kiest er één). */
  enzymen: {
    amylase:  { doel: 'K', eenvoudig: 'zetmeel-enzym', havo: 'amylase' },
    pepsine:  { doel: 'E', eenvoudig: 'eiwit-enzym',   havo: 'pepsine' },
    trypsine: { doel: 'E', eenvoudig: 'eiwit-enzym',   havo: 'trypsine' },
    lipase:   { doel: 'V', eenvoudig: 'vet-enzym',     havo: 'lipase' },
    darmsap:  { doel: '*', eenvoudig: 'darmsap',       havo: 'darmsap-enzym' }
  },

  /* breed = halve breedte van de buis (px), golf = [hoogte, golflengte-factor].
     enzymen = aantal per seconde (bij Normaal). */
  zones: [
    {
      id: 'mond', naam: 'Mond', lengte: 2800, breed: 190, golf: [30, 0.0035],
      kleur: '#5a1426', wand: '#d0566b', tanden: true, enzymen: { amylase: 0.9 },
      weetje: {
        eenvoudig: 'Je tanden maken voedsel kleiner: mechanische vertering. Speeksel bevat een enzym dat zetmeel afbreekt.',
        havo: 'Tanden zorgen voor mechanische vertering. Speeksel bevat amylase: dat breekt zetmeel af tot kleinere suikers.'
      },
      tip: 'Schild op K. Tegen tanden helpt geen schild: ontwijken!',
      opdracht: 'Kauw (1) en geef daarna speeksel (2) aan happen met koolhydraten (K).'
    },
    {
      id: 'slokdarm', naam: 'Slokdarm', lengte: 1500, breed: 95, golf: [18, 0.006], snel: 1.35,
      kleur: '#6b1d33', wand: '#c24a62', peristaltiek: true, enzymen: {},
      weetje: {
        eenvoudig: 'De slokdarm knijpt je naar de maag. Dat heet peristaltiek. Het strotklepje sluit de luchtpijp af, dus je gaat de goede kant op.',
        havo: 'Kringspieren knijpen je naar de maag: peristaltiek. Het strotklepje sluit de luchtpijp af. In de slokdarm wordt niets verteerd.'
      },
      tip: 'Even rust. Hier wordt niets verteerd.',
      opdracht: 'Hier wordt niets verteerd. Kies alvast een hap voor de maag.'
    },
    {
      id: 'maag', naam: 'Maag', lengte: 3400, breed: 220, golf: [45, 0.0025],
      kleur: '#4d1a3a', wand: '#b8507a', kneden: true, zuur: 0.7, slijm: 0.12, enzymen: { pepsine: 1.0 },
      weetje: {
        eenvoudig: 'Maagsap bevat zoutzuur en een enzym dat eiwit afbreekt. Het zuur doodt bacteriën. De maagwand kneedt je.',
        havo: 'Maagsap bevat zoutzuur (pH ongeveer 2) en pepsine, dat eiwitten afbreekt. In dit zure sap werkt amylase niet meer. De maagwand kneedt.'
      },
      tip: 'Schild op E. Zuurdruppels? Pak een slijmlaag. Blijf weg van de kneedende wand.',
      opdracht: 'Geef maagsap (3) aan happen met eiwit (E) of een bacterie. De maag kneedt alles fijn.'
    },
    {
      id: 'twaalfvinger', naam: 'Twaalfvingerige darm', lengte: 2900, breed: 150, golf: [35, 0.004],
      kleur: '#4a2a1a', wand: '#c9823f', gal: 0.8, enzymen: { amylase: 0.45, trypsine: 0.45, lipase: 0.45 },
      weetje: {
        eenvoudig: 'Gal maakt vet tot kleine druppeltjes. Gal is géén enzym. Alvleessap bevat enzymen voor zetmeel, eiwit én vet.',
        havo: 'Gal emulgeert vet: het wordt fijne druppeltjes. Gal is geen enzym. Alvleessap bevat amylase, trypsine en lipase, en maakt het maagzuur onschadelijk.'
      },
      tip: 'Alle drie worden aangevallen en je hebt maar twee schilden. Wissel slim! Tegen gal helpt geen schild.',
      opdracht: 'Eerst gal (4) op het vet (V). Daarna alvleessap (5): dat werkt op K, E én V.'
    },
    {
      id: 'dunnedarm', naam: 'Dunne darm', lengte: 4000, breed: 150, golf: [60, 0.003],
      kleur: '#5a2234', wand: '#e07a8e', vlokken: true, enzymen: { darmsap: 1.0 },
      weetje: {
        eenvoudig: 'Darmsap maakt de vertering af. De darmvlokken nemen de kleine bouwstenen op in het bloed. Vet gaat naar de lymfe.',
        havo: 'Darmsap maakt de vertering af. Glucose en aminozuren gaan via de darmvlokken naar het bloed (en de lever). Vetzuren en glycerol gaan naar de lymfevaten.'
      },
      tip: 'Losse stukjes worden opgenomen: goed zo! Maar ben je beschadigd? Blijf weg van de vlokken, die zuigen je op.',
      opdracht: 'Kijk mee: alleen helemaal afgebroken stoffen gaan door de darmvlokken naar bloed of lymfe.'
    },
    {
      id: 'dikkedarm', naam: 'Dikke darm', lengte: 2400, breed: 185, golf: [25, 0.0025],
      kleur: '#3d2a1a', wand: '#a9784e', water: true, enzymen: {},
      weetje: {
        eenvoudig: 'In de dikke darm wordt water opgenomen. Er leven veel bacteriën. Wat overblijft, vooral vezels, wordt ontlasting.',
        havo: 'De dikke darm neemt water en zouten op. Darmbacteriën breken een deel van de vezels af. De rest wordt ontlasting en verlaat je via de endeldarm en de anus.'
      },
      tip: 'Je droogt uit en wordt trager. Pak waterdruppels en haal de uitgang!',
      opdracht: 'Water wordt opgenomen. Wat over is, wordt ontlasting.'
    }
  ],

  standen: {
    rustig:   { naam: 'Rustig',   enzym: 0.6, tempo: 0.9, hp: 5, brokken: 4, stelsel: 1.25, tussen: 2.2 },
    normaal:  { naam: 'Normaal',  enzym: 1.0, tempo: 1.0, hp: 4, brokken: 6, stelsel: 1.6, tussen: 1.4 },
    vreetbui: { naam: 'Vreetbui', enzym: 1.6, tempo: 1.15, hp: 4, brokken: 8, stelsel: 1.9, tussen: 0.9 }
  },

  /* Stand 'Jij bent de spijsvertering': de middelen (toets 1 t/m 5) en het orgaan waar ze werken.
     Spelregel: K en E hebben twee goede stappen nodig (speeksel of maagsap, daarna alvleessap).
     Vet heeft eerst gal nodig (emulgeren, geen enzym) en daarna lipase uit alvleessap.
     Half afgebroken K en E maakt darmsap in de dunne darm nog voor de helft af. */
  middelen: [
    { id: 'kauwen',     naam: 'Kauwen',     plek: 'mond',         kleur: '#f6f1e4' },
    { id: 'speeksel',   naam: 'Speeksel',   plek: 'mond',         kleur: '#ffd23f' },
    { id: 'maagsap',    naam: 'Maagsap',    plek: 'maag',         kleur: '#ff6b9a' },
    { id: 'gal',        naam: 'Gal',        plek: 'twaalfvinger', kleur: '#9be15d' },
    { id: 'alvleessap', naam: 'Alvleessap', plek: 'twaalfvinger', kleur: '#ffffff' }
  ],

  /* Happen: hoeveel eenheden koolhydraat (zetmeel), eiwit en vet. vezel = onverteerbare rest. */
  voedsel: [
    { naam: 'brood',     K: 3, E: 1, V: 0, vezel: true },
    { naam: 'kaas',      K: 0, E: 2, V: 2 },
    { naam: 'friet',     K: 2, E: 0, V: 2 },
    { naam: 'ei',        K: 0, E: 2, V: 1 },
    { naam: 'aardappel', K: 3, E: 0, V: 0, vezel: true },
    { naam: 'kip',       K: 0, E: 3, V: 1 },
    { naam: 'pasta',     K: 3, E: 1, V: 0 },
    { naam: 'pinda',     K: 1, E: 2, V: 2, vezel: true },
    { naam: 'bonen',     K: 2, E: 2, V: 0, vezel: true }
  ]
};
