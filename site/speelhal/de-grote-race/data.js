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
    condoom: 'Het condoom vangt alle zaadcellen op. Er komt geen zaadcel bij de eicel: geen bevruchting. Een condoom maakt ook de kans op een soa veel kleiner.',
    geluk: 'In het echt wint niet automatisch de snelste zaadcel. Toeval telt mee: zit de eicel in de eileider die je kiest? Valt de eisprong op het goede moment? Kom je door het slijm? Ontloop je de witte bloedcellen?',
    pechSlijm: 'blijft vooraan steken in een slijmprop. Pech!',
    pechWbc: 'wordt vooraan opgeruimd door een witte bloedcel. Pech!',
    slijm: 'blijft steken in het slijm'
  },

  /* ai: tempo van de anderen · wbc: aantal witte bloedcellen · schade: energie per botsing
     wbcAi: kans dat een ander bij een botsing met een witte bloedcel uitvalt.
     slagKost: energie per zweepslag van jou.
     pech: kans per seconde dat de koploper (als die vóór jou ligt) uitvalt door slijm of een witte bloedcel.
     aantal: aantal zaadcellen met een naam · massa: extra zaadcellen zonder naam (alleen beeld) · slim: kans dat een ander de goede eileider kiest.
     Rustig: trager, minder straf, je valt niet af door een witte bloedcel, hoogstens 1 ster. */
  standen: {
    rustig:   { naam: 'Rustig',   ai: 0.78, wbc: 0.6, wbcAi: 0.3, slagKost: 0.2, schade: 15, pech: 0.06,  aantal: 8,  massa: 0,   slim: 0.5 },
    normaal:  { naam: 'Normaal',  ai: 0.88, wbc: 1.0, wbcAi: 0.2, slagKost: 0.22, schade: 30, pech: 0.04,  aantal: 8,  massa: 0,   slim: 0.5 },
    snel:     { naam: 'Turbo',    ai: 0.96, wbc: 1.4, wbcAi: 0.15, slagKost: 0.3, schade: 30, pech: 0.03,  aantal: 8,  massa: 0,   slim: 0.6 },
    moeilijk: { naam: 'Moeilijk', ai: 1.02, wbc: 1.7, wbcAi: 0.1, slagKost: 0.32, schade: 35, pech: 0.015, aantal: 16, massa: 300, slim: 0.75 }
  },

  kleuren: ['#ffffff', '#ffd23f', '#3ee8ff', '#5dff8f', '#ff9b3d', '#b38cff', '#ff6b9a', '#9be15d'],
  /* In Moeilijk ben jij geel; de anderen krijgen dan geen geel. */
  kleurenMoeilijk: ['#ffffff', '#3ee8ff', '#5dff8f', '#ff9b3d', '#b38cff', '#ff6b9a', '#9be15d', '#8fd3ff', '#ffb3d9', '#c9f2ff'],
  namen: ['Jij', 'Snelle Sjaak', 'Zwiep', 'Kwik', 'Turbo Tim', 'Flits', 'Zoef', 'Spurt',
          'Raket', 'Bliksem', 'Schicht', 'Komeet', 'Pijl', 'Storm', 'Wervel', 'Vlam'],

  /* Spelvorm "Niet zwanger worden": keuze vlak voor de zaadlozing. Teksten voor het eindscherm. */
  methoden: {
    geen: { naam: 'Geen anticonceptie', soaVeilig: false,
      uitleg: 'Zonder anticonceptie kan de vrouw zwanger worden. Er is ook geen bescherming tegen soa’s.' },
    condoom: { naam: 'Condoom', soaVeilig: true,
      afloop: 'Het condoom vangt alle zaadcellen op, in het topje. Er komt geen zaadcel bij de eicel: geen bevruchting.',
      uitleg: 'Een condoom zit om de penis. Het vangt het sperma op. Een condoom beschermt tegen zwangerschap én tegen de meeste soa’s.' },
    vrouwencondoom: { naam: 'Vrouwencondoom', soaVeilig: true,
      afloop: 'Het vrouwencondoom vangt alle zaadcellen op in de vagina. Ze komen niet bij de baarmoedermond: geen bevruchting.',
      uitleg: 'Een vrouwencondoom is een zakje dat de vagina bekleedt. De ring binnenin houdt het op zijn plek. De ring bij de ingang blijft buiten de vagina. Het sperma blijft in het zakje. Een vrouwencondoom beschermt tegen zwangerschap én maakt de kans op een soa kleiner.' },
    pessarium: { naam: 'Pessarium', soaVeilig: false,
      afloop: 'De zaadcellen komen tot de baarmoedermond. Daar houdt het pessarium ze tegen: geen bevruchting.',
      uitleg: 'Een pessarium is een zacht kapje van siliconen vóór de baarmoedermond. Je gebruikt het altijd met een zaaddodende gel. Na de seks blijft het minstens 6 uur zitten. Een pessarium is iets minder betrouwbaar dan de pil, want je moet het goed inbrengen. Het wordt nog maar weinig gebruikt.' },
    spiraal: { naam: 'Spiraal', soaVeilig: false,
      uitleg: 'Een arts of verpleegkundige plaatst een spiraal in de baarmoeder. Een koperspiraal maakt zaadcellen minder beweeglijk. Zo voorkomt hij de bevruchting. Lukt een bevruchting toch, dan voorkomt hij de innesteling in de baarmoeder. Een hormoonspiraal maakt het slijm in de baarmoederhals dikker. Dan komen zaadcellen er moeilijk door. In dit spel zit er een koperspiraal: in de baarmoeder zwemmen alle zaadcellen trager.' },
    pil: { naam: 'De pil', soaVeilig: false,
      uitleg: 'De pil bevat hormonen. Die houden de eisprong tegen. Zonder eisprong is er geen eicel, dus ook geen bevruchting. De pil werkt alleen als je hem goed slikt. Ben je een pil vergeten of heb je overgegeven? Dan werkt hij misschien niet.' }
  },
  geenSoaBescherming: 'Beschermt níet tegen soa’s.',

  /* Optie "Kans op soa". Kort en feitelijk (bronnen: Soa Aids Nederland, sense.info, RIVM). */
  soaKans: 0.4,
  soas: [
    { naam: 'Chlamydia', wat: 'Een bacterie.',
      klachten: 'Vaak geen klachten. Soms branderig plassen of meer afscheiding.',
      doen: 'Laat je testen bij de huisarts of het Centrum Seksuele Gezondheid van de GGD. Chlamydia is te genezen met antibiotica. Zonder behandeling kan een vrouw soms onvruchtbaar worden.' },
    { naam: 'Gonorroe (druiper)', wat: 'Een bacterie.',
      klachten: 'Branderig plassen en afscheiding uit penis of vagina. Soms geen klachten.',
      doen: 'Laat je testen. Gonorroe is te genezen met antibiotica.' },
    { naam: 'Syfilis', wat: 'Een bacterie.',
      klachten: 'Eerst een pijnloos zweertje op de plek van besmetting. Zonder behandeling kan syfilis later ernstige schade geven.',
      doen: 'Laat je testen. Syfilis is te genezen met antibiotica.' },
    { naam: 'Herpes genitalis', wat: 'Een virus.',
      klachten: 'Pijnlijke blaasjes bij de geslachtsdelen. De blaasjes kunnen steeds terugkomen.',
      doen: 'Herpes is niet te genezen. Medicijnen helpen wel tegen de klachten. Ga naar de huisarts.' },
    { naam: 'Hiv', wat: 'Een virus. Het tast je afweersysteem aan.',
      klachten: 'Vaak eerst geen klachten, of klachten als bij griep.',
      doen: 'Hiv is niet te genezen. Met medicijnen kun je goed leven en geef je hiv niet meer door. Heb je risico gelopen? Bel meteen de GGD. Is die dicht, bel dan de spoedeisende hulp. PEP-medicijnen kunnen besmetting voorkomen. Begin liefst binnen 2 uur en uiterlijk binnen 72 uur.' },
    { naam: 'Hpv (genitale wratten)', wat: 'Een virus.',
      klachten: 'Sommige typen geven wratjes bij de geslachtsdelen. Andere typen kunnen later kanker geven, zoals baarmoederhalskanker.',
      doen: 'Wratten zijn te behandelen. Er is een vaccin tegen hpv.' },
    { naam: 'Trichomonas', wat: 'Een eencellige parasiet.',
      klachten: 'Jeuk en afscheiding. Mannen hebben vaak geen klachten.',
      doen: 'Laat je testen. Trichomonas is te behandelen met medicijnen.' },
    { naam: 'Hepatitis B', wat: 'Een virus. Het geeft een ontsteking van de lever.',
      klachten: 'Vaak geen klachten. Soms moe, misselijk of een gele huid.',
      doen: 'Laat je testen. Er is een vaccin tegen hepatitis B.' }
  ],
  soaAlgemeen: 'Veel soa’s geven geen klachten. Laat je testen als je onveilig seks hebt gehad: bij de huisarts of bij de GGD. Ben je jonger dan 25, dan is de test bij de GGD gratis. Info: sense.info.',
  soaGeen: 'Deze keer geen soa, maar zonder condoom is er altijd een kans. Van deze middelen helpt alleen een condoom (of vrouwencondoom) tegen soa’s.',
  soaVeilig: 'Goed gedaan: je hebt geen soa opgelopen. Een condoom beschermt tegen zwangerschap én tegen de meeste soa’s.',
  soaVeiligKlein: 'Tegen herpes en hpv beschermt een condoom niet helemaal: die gaan ook over via huidcontact.',

  /* Spelvorm "Wel zwanger worden": cyclus van 28 dagen. */
  cyclus: {
    eisprongVan: 11, eisprongTot: 17, kansGeen: 0.05,
    disclaimer: 'Je weet nooit precies wanneer de eisprong is. Cycli verschillen en kunnen per maand verschuiven. Ook buiten de ‘vruchtbare dagen’ kun je zwanger raken.'
  }
};
