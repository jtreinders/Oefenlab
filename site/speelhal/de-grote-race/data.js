/* De Grote Race — parcours, zones en weetjes. Tekst op taalniveau B1.
   Het parcours bestaat uit twee delen: het lichaam van de man (bijbal → urinebuis) en het lichaam van de vrouw
   (vagina → eileiders). De punten zijn ruwe steunpunten; het spel maakt er vloeiende bochten van.
   p: [x, y, halve breedte, zone] */
window.GR = {
  deel1: [
    [0, 0, 70, 'bijbal'], [180, 120, 70, 'bijbal'], [360, -20, 70, 'bijbal'], [540, 130, 70, 'bijbal'],
    [720, -10, 70, 'bijbal'], [900, 110, 70, 'bijbal'],
    [1080, -60, 62, 'zaadleider'], [1250, -320, 62, 'zaadleider'], [1520, -560, 62, 'zaadleider'],
    [1880, -600, 62, 'zaadleider'], [2200, -440, 62, 'zaadleider'],
    [2420, -150, 120, 'zaadblaasje'], [2560, 120, 120, 'zaadblaasje'], [2620, 360, 90, 'zaadblaasje'],
    [2640, 640, 58, 'urinebuis'], [2560, 960, 58, 'urinebuis'], [2620, 1300, 58, 'urinebuis'], [2600, 1600, 58, 'urinebuis']
  ],
  deel2: [
    [6000, 1500, 120, 'vagina'], [5940, 1200, 125, 'vagina'], [6040, 900, 120, 'vagina'], [6000, 700, 90, 'vagina'],
    [6000, 600, 40, 'baarmoedermond'], [6000, 500, 40, 'baarmoedermond'],
    [6000, 380, 150, 'baarmoeder'], [6000, 180, 210, 'baarmoeder'], [6000, -20, 190, 'baarmoeder'], [6000, -140, 110, 'baarmoeder']
  ],
  /* De twee eileiders beginnen bij het laatste punt van deel 2. */
  links:  [[5880, -220, 60, 'eileider'], [5660, -300, 55, 'eileider'], [5420, -260, 55, 'eileider'], [5240, -120, 60, 'eileider']],
  rechts: [[6120, -220, 60, 'eileider'], [6340, -300, 55, 'eileider'], [6580, -260, 55, 'eileider'], [6760, -120, 60, 'eileider']],

  zones: {
    bijbal:        { naam: 'Bijbal', kleur: '#3b1a3f', wand: '#a35a9e',
      weetje: 'Zaadcellen worden gemaakt in de teelballen. In de bijbal rijpen ze en worden ze bewaard.',
      tip: 'Tik in een rustig ritme: één zweepslag tegelijk. Te snel tikken geeft kramp.' },
    zaadleider:    { naam: 'Zaadleider', kleur: '#2f1d47', wand: '#7d63c7',
      weetje: 'De zaadleider brengt de zaadcellen naar de urinebuis. Hij loopt met een boog over de blaas heen.',
      tip: 'Pak de ?-bolletjes: daar zit een voorwerp in.' },
    zaadblaasje:   { naam: 'Zaadblaasje en prostaat', kleur: '#2a3350', wand: '#6f8fcf',
      weetje: 'Zaadblaasjes en prostaat maken zaadvocht. Daarin zit suiker (fructose): brandstof voor je zweepstaart.',
      tip: 'Pitstop! Pak fructose om je energie aan te vullen.' },
    urinebuis:     { naam: 'Urinebuis', kleur: '#2d2440', wand: '#9a7fb8',
      weetje: 'Via de urinebuis in de penis verlaat het sperma het lichaam. Bij een zaadlozing komen miljoenen zaadcellen vrij.',
      tip: 'Rechtdoor! Maak snelheid.' },
    vagina:        { naam: 'Vagina', kleur: '#4a1f2c', wand: '#d0607a',
      weetje: 'Het milieu in de vagina is zuur. Daardoor sterven veel zaadcellen. Zaadvocht beschermt even.',
      tip: 'Het zuur kost energie. Snel door!' },
    baarmoedermond:{ naam: 'Baarmoedermond', kleur: '#4a2a35', wand: '#c97d8e',
      weetje: 'De baarmoedermond is afgesloten met slijm. Rond de eisprong is dat slijm dun. Daarbuiten is het taai.',
      tip: 'Smalle doorgang! Kijk of het slijm dun of taai is.' },
    baarmoeder:    { naam: 'Baarmoeder', kleur: '#3f1d2a', wand: '#b8526b',
      weetje: 'In de baarmoeder ruimen witte bloedcellen zaadcellen op. Maar een paar honderd halen de eileiders.',
      tip: 'Ontwijk de witte bloedcellen. Kies daarna een eileider.' },
    eileider:      { naam: 'Eileider', kleur: '#3a2440', wand: '#c27bb0',
      weetje: 'De bevruchting gebeurt in de eileider. Meestal komt er maar één eicel vrij, uit één van de twee eierstokken.',
      tip: 'Is de eicel hier? Zo niet: keer om!' }
  },

  weetjes: {
    zaadlozing: 'Zaadlozing! Miljoenen zaadcellen beginnen aan de race.',
    geenEicel: 'Geen eicel in deze eileider. Keer om en probeer de andere!',
    wachten: 'Er is nog geen eicel. Zaadcellen kunnen een paar dagen in de eileider leven. Overleef tot de eisprong!',
    eisprong: 'Eisprong! Een eicel komt de eileider in.',
    geenEisprong: 'Er kwam geen eisprong. Dan kan er ook geen bevruchting zijn: niemand wint.',
    bevruchting: 'Bevruchting! Eén zaadcel dringt de eicel binnen. Daarna sluit de eicel zich voor alle andere zaadcellen.',
    condoom: 'Een condoom vangt het sperma op. Zo komen er geen zaadcellen bij de eicel (en het beschermt ook tegen soa’s).'
  },

  standen: {
    rustig:  { naam: 'Rustig',  ai: 0.78, condoomAi: 0,    wbc: 0.6 },
    normaal: { naam: 'Normaal', ai: 0.9,  condoomAi: 0.25, wbc: 1.0 },
    snel:    { naam: 'Turbo',   ai: 1.0,  condoomAi: 0.45, wbc: 1.4 }
  },

  kleuren: ['#ffffff', '#ffd23f', '#3ee8ff', '#5dff8f', '#ff9b3d', '#b38cff', '#ff6b9a', '#9be15d'],
  namen: ['Jij', 'Snelle Sjaak', 'Zwiep', 'Kwik', 'Turbo Tim', 'Flits', 'Zoef', 'Spurt']
};
