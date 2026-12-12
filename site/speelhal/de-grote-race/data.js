/* De Grote Race — parcours, organen en weetjes. Tekst op taalniveau B1.
   Alle coördinaten zijn in "plaatcoördinaten": ze volgen de doorsnede van de man (zijaanzicht, penis naar links)
   en het vooraanzicht van de vrouw uit het onderdeel Voortplanting. Het spel vergroot ze met SCHAAL.
   Steunpunt: [x, y, halve breedte in de wereld (px), zone]. */
window.GR = {
  SCHAAL: 5.5,      // 2,5× groter dan eerst: de race duurt nu ruim twee minuten
  VROUW_DX: 2600,     // de vrouw staat rechts naast de man in dezelfde wereld

  /* Man: bijbal → zaadleider (omhoog, met een boog over de blaas, achter de blaas weer omlaag)
     → langs de zaadblaasjes → door de prostaat → urinebuis tot de basis van de penis. */
  deel1: [
    [798, 1500, 46, 'bijbal'], [826, 1545, 46, 'bijbal'], [840, 1600, 46, 'bijbal'], [836, 1660, 46, 'bijbal'], [818, 1712, 46, 'bijbal'],
    [850, 1742, 50, 'zaadleider'], [896, 1690, 50, 'zaadleider'], [908, 1590, 50, 'zaadleider'], [900, 1480, 50, 'zaadleider'],
    [866, 1400, 50, 'zaadleider'], [790, 1340, 50, 'zaadleider'], [680, 1275, 50, 'zaadleider'], [590, 1205, 50, 'zaadleider'],
    [540, 1100, 50, 'zaadleider'], [522, 980, 50, 'zaadleider'], [532, 860, 50, 'zaadleider'], [565, 750, 50, 'zaadleider'],
    [630, 668, 50, 'zaadleider'], [730, 622, 50, 'zaadleider'], [832, 618, 50, 'zaadleider'], [925, 650, 50, 'zaadleider'],
    [995, 712, 50, 'zaadleider'], [1030, 795, 50, 'zaadleider'],
    [1022, 870, 56, 'zaadblaasje'], [992, 935, 56, 'zaadblaasje'], [958, 995, 56, 'zaadblaasje'], [920, 1050, 56, 'zaadblaasje'],
    [868, 1092, 95, 'prostaat'], [810, 1118, 95, 'prostaat'], [782, 1160, 80, 'prostaat'],
    [774, 1205, 48, 'urinebuis'], [770, 1250, 48, 'urinebuis']
  ],
  /* Urinebuis door de penis: hier schieten alle zaadcellen vanzelf doorheen (zaadlozing). */
  penis: [[770, 1250], [745, 1290], [650, 1302], [520, 1250], [380, 1192], [230, 1130], [110, 1080], [42, 1058]],

  /* Vrouw (vooraanzicht): vagina vlak voor de baarmoedermond → baarmoedermond → baarmoeder.
     Alle zaadcellen komen hier bijna tegelijk aan. */
  deel2: [
    [555, 1610, 192, 'vagina'], [555, 1555, 192, 'vagina'], [555, 1500, 176, 'vagina'],
    [555, 1462, 30, 'baarmoedermond'], [555, 1410, 26, 'baarmoedermond'], [555, 1350, 26, 'baarmoedermond'],
    [555, 1295, 126, 'baarmoeder'], [555, 1215, 270, 'baarmoeder'], [555, 1135, 396, 'baarmoeder'], [555, 1070, 450, 'baarmoeder']
  ],
  /* Eileiders: vanuit de hoeken van de baarmoeder naar buiten, met een boog omlaag naar de eierstok. */
  links: [[470, 1052, 60, 'eileider'], [395, 1000, 52, 'eileider'], [320, 948, 52, 'eileider'], [240, 918, 52, 'eileider'],
          [160, 918, 52, 'eileider'], [92, 958, 52, 'eileider'], [56, 1030, 56, 'eileider'], [76, 1100, 64, 'eileider']],
  ampulla: 0.6,      // daar wacht de eicel (deel van de lengte van de eileider)

  zones: {
    bijbal:        { naam: 'Bijbal', wand: '#8b7fd0', holte: '#2b2553',
      weetje: 'Zaadcellen worden gemaakt in de teelbal. In de bijbal rijpen ze en worden ze bewaard.',
      tip: 'Tik in een rustig ritme: één zweepslag tegelijk. Te snel tikken geeft kramp.' },
    zaadleider:    { naam: 'Zaadleider', wand: '#4f72c8', holte: '#1f2a52',
      weetje: 'De zaadleider gaat vanuit de balzak omhoog, met een boog over de blaas, en achter de blaas weer omlaag.',
      tip: 'Pak de ?-bolletjes: daar zit een sprint, fructose of een slijmbom in.' },
    zaadblaasje:   { naam: 'Zaadblaasje', wand: '#d4895a', holte: '#3d2618',
      weetje: 'De zaadblaasjes maken zaadvocht. Daarin zit suiker (fructose): brandstof voor je zweepstaart.',
      tip: 'Pitstop! Pak fructose om je energie aan te vullen.' },
    prostaat:      { naam: 'Prostaat', wand: '#b383c4', holte: '#35213f',
      weetje: 'De prostaat voegt ook zaadvocht toe. Hier komen zaadleider en urinebuis samen.',
      tip: 'Bijna bij de penis. Daar gaat het vanzelf!' },
    urinebuis:     { naam: 'Urinebuis', wand: '#e2c95a', holte: '#3b3416',
      weetje: 'Via de urinebuis in de penis verlaat het sperma het lichaam. Bij een zaadlozing komen miljoenen zaadcellen tegelijk vrij.',
      tip: 'Hou je vast… zaadlozing!' },
    vagina:        { naam: 'Vagina', wand: '#d67d92', holte: '#4a1f2c',
      weetje: 'Het milieu in de vagina is zuur. Daardoor sterven veel zaadcellen. Zaadvocht beschermt even.',
      tip: 'Snel naar de smalle doorgang: de baarmoedermond!' },
    baarmoedermond:{ naam: 'Baarmoedermond', wand: '#c25a72', holte: '#4a2a35',
      weetje: 'De baarmoedermond is afgesloten met slijm. Rond de eisprong is dat slijm dun. Daarbuiten is het taai. Veel zaadcellen komen hier niet voorbij.',
      tip: 'Smalle doorgang! Kijk of het slijm dun of taai is.' },
    baarmoeder:    { naam: 'Baarmoeder', wand: '#c7485f', holte: '#3f1d2a',
      weetje: 'In de baarmoeder ruimen witte bloedcellen zaadcellen op. Maar een paar honderd halen de eileiders.',
      tip: 'Ontwijk de witte bloedcellen. Kies daarna een eileider.' },
    eileider:      { naam: 'Eileider', wand: '#de8fa0', holte: '#3a2440',
      weetje: 'De bevruchting gebeurt in de eileider. Meestal komt er maar één eicel vrij, uit één van de twee eierstokken.',
      tip: 'Is de eicel hier? Zo niet: keer om!' }
  },

  weetjes: {
    zaadlozing: 'Zaadlozing! Alle zaadcellen schieten met grote snelheid door de penis naar buiten.',
    geenEicel: 'Geen eicel in deze eileider. Keer om en probeer de andere!',
    wachten: 'Er is nog geen eicel. Zaadcellen kunnen een paar dagen in de eileider leven. Overleef tot de eisprong!',
    eisprong: 'Eisprong! De eicel komt uit de eierstok en schuift de eileider in.',
    geenEisprong: 'Er kwam geen eisprong. Dan kan er ook geen bevruchting zijn: niemand wint.',
    bevruchting: 'Bevruchting! Eén zaadcel dringt de eicel binnen. Daarna sluit de eicel zich voor alle andere zaadcellen.',
    condoomLozing: 'Zaadlozing in een condoom. Alle zaadcellen schieten in het topje van het condoom.',
    condoom: 'Het condoom vangt alle zaadcellen op. Er komt geen zaadcel bij de eicel: geen bevruchting. Een condoom beschermt ook tegen soa’s.',
    geluk: 'In het echt wint niet automatisch de snelste zaadcel. Toeval telt mee: zit de eicel in de eileider die je kiest? Valt de eisprong op het goede moment? Kom je door het slijm? Ontloop je de witte bloedcellen?',
    pechSlijm: 'blijft vooraan steken in een slijmprop. Pech!',
    pechWbc: 'wordt vooraan opgeruimd door een witte bloedcel. Pech!',
    slijm: 'blijft steken in het slijm'
  },

  /* ai: tempo van de anderen · wbc: aantal witte bloedcellen · schade: energie per botsing
     pech: kans per seconde dat de koploper (als die vóór jou ligt) uitvalt door slijm of een witte bloedcel.
     Rustig: trager, minder straf, je valt niet af door een witte bloedcel, hoogstens 1 ster. */
  standen: {
    rustig:  { naam: 'Rustig',  ai: 0.78, wbc: 0.6, schade: 15, pech: 0.06 },
    normaal: { naam: 'Normaal', ai: 0.9,  wbc: 1.0, schade: 30, pech: 0.04 },
    snel:    { naam: 'Turbo',   ai: 1.0,  wbc: 1.4, schade: 30, pech: 0.03 }
  },

  kleuren: ['#ffffff', '#ffd23f', '#3ee8ff', '#5dff8f', '#ff9b3d', '#b38cff', '#ff6b9a', '#9be15d'],
  namen: ['Jij', 'Snelle Sjaak', 'Zwiep', 'Kwik', 'Turbo Tim', 'Flits', 'Zoef', 'Spurt']
};
