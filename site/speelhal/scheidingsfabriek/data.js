/* Scheidingsfabriek — machines, mengsels en levels.
   Elk mengsel heeft routes: per machine die werkt de producten (p), hun kleuren (kl) en eventueel
   een mengsel dat terug op de band komt (terug) voor een tweede stap.
   fout: uitleg per verkeerde machine; anders geldt nietVoor van die machine. tip: wat wél werkt. */
window.SF_DATA = (function () {
  'use strict';
  const WATER = '#8fc7ff';

  const MACHINES = {
    filter:   { naam: 'Filtreren',     wat: 'houdt korrels tegen',   kleur: '#3ee8ff',
                nietVoor: 'Een filter houdt alleen vaste korrels tegen die niet zijn opgelost.' },
    indamp:   { naam: 'Indampen',      wat: 'water verdampt',        kleur: '#ff9b3d',
                nietVoor: 'Indampen gebruik je om een opgeloste vaste stof terug te winnen.' },
    bezink:   { naam: 'Bezinken',      wat: 'en afschenken',         kleur: '#c7a26b',
                nietVoor: 'Bezinken werkt alleen als er vaste korrels in zitten die naar de bodem zakken.' },
    destil:   { naam: 'Destilleren',   wat: 'verschil in kookpunt',  kleur: '#ff6b9a',
                nietVoor: 'Destilleren scheidt een vloeistof van wat erin is opgelost, door verschil in kookpunt.' },
    centri:   { naam: 'Centrifugeren', wat: 'snel bezinken',         kleur: '#b38cff',
                nietVoor: 'Een centrifuge laat zwevende deeltjes snel zakken. Opgeloste stoffen zakken niet.' },
    magneet:  { naam: 'Magneet',       wat: 'trekt ijzer aan',       kleur: '#ff5a5a',
                nietVoor: 'Een magneet trekt alleen ijzer (en nikkel en kobalt) aan.' },
    kool:     { naam: 'Actieve kool',  wat: 'kleurstof hecht',       kleur: '#9aa3b2',
                nietVoor: 'Aan actieve kool hechten kleurstoffen en geurstoffen (adsorberen).' },
    extract:  { naam: 'Extraheren',    wat: 'oplosmiddel trekt',     kleur: '#5dff8f',
                nietVoor: 'Bij extraheren haal je met een oplosmiddel een stof uit een vaste stof.' },
    trechter: { naam: 'Scheitrechter', wat: 'twee lagen',            kleur: '#ffe14d',
                nietVoor: 'Een scheitrechter scheidt twee vloeistoffen die niet mengen en twee lagen vormen.' },
    chroma:   { naam: 'Chromatografie', wat: 'kleurstoffen lopen',   kleur: '#3ef0c8',
                nietVoor: 'Chromatografie scheidt een paar kleurstoffen, bijvoorbeeld in inkt.' }
  };

  /* teken: vl = kleur vloeistof, a = dekking, korrels = kleur vaste korrels, fijn = troebeling,
     lagen = [boven, onder], vlokken = ijzervijlsel, blaadjes = theeblad, droog = geen vloeistof. */
  const MENGSELS = {
    zandwater: { naam: 'Zand in water', soort: 'suspensie', teken: { vl: WATER, a: 0.45, korrels: '#e0b25e' },
      routes: {
        filter: { p: ['residu: zand', 'filtraat: water'], kl: ['#e0b25e', WATER] },
        bezink: { p: ['bezinksel: zand', 'afgeschonken: water'], kl: ['#e0b25e', WATER] },
        centri: { p: ['onderin: zand', 'bovenin: water'], kl: ['#e0b25e', WATER] } },
      tip: 'Filtreer het zand eruit of laat het bezinken.',
      fout: { indamp: 'Zand is niet opgelost. Al het water verdampen kost veel energie, en het water ben je kwijt.',
              destil: 'Zand is niet opgelost. Destilleren is veel te veel werk voor losse korrels.' } },

    krijtwater: { naam: 'Krijt in water', soort: 'suspensie', teken: { vl: '#e8eef5', a: 0.75, korrels: '#ffffff', fijn: '#f4f6fa' },
      routes: {
        filter: { p: ['residu: krijt', 'filtraat: water'], kl: ['#f4f6fa', WATER] },
        bezink: { p: ['bezinksel: krijt', 'afgeschonken: water'], kl: ['#f4f6fa', WATER] },
        centri: { p: ['onderin: krijt', 'bovenin: water'], kl: ['#f4f6fa', WATER] } },
      tip: 'Troebel = niet opgelost. Filtreer of laat bezinken.',
      fout: { indamp: 'Krijt is niet opgelost. Je hoeft niet al het water te verdampen: filtreer het krijt eruit.',
              destil: 'Krijt is niet opgelost. Destilleren is veel te veel werk voor losse korrels.' } },

    modderwater: { naam: 'Modderwater', soort: 'suspensie', teken: { vl: '#8a6a3c', a: 0.85, korrels: '#5a4022', fijn: '#7a5a30' },
      routes: {
        filter: { p: ['residu: modder', 'filtraat: helder water'], kl: ['#6b4c26', WATER] },
        centri: { p: ['onderin: modder', 'bovenin: helder water'], kl: ['#6b4c26', WATER] } },
      tip: 'Filtreer: het filter houdt de kleideeltjes tegen.',
      fout: { bezink: 'Fijne kleideeltjes zakken heel langzaam. Het water blijft lang troebel.',
              indamp: 'Dan blijft de modder in je schaaltje achter en ben je het water kwijt.' } },

    zoutwater: { naam: 'Zout water', soort: 'oplossing', teken: { vl: '#a8d8ff', a: 0.4 },
      routes: {
        indamp: { p: ['damp: water', 'blijft over: zout'], kl: ['#e8f4ff', '#ffffff'] },
        destil: { p: ['destillaat: water', 'blijft over: zout'], kl: [WATER, '#ffffff'] } },
      tip: 'Dampen in! (Of destilleer, als je ook het water wilt.)',
      fout: { filter: 'Zout is opgelost: dat gaat door het filter.',
              bezink: 'Opgelost zout zakt nooit naar de bodem.',
              centri: 'Opgelost zout zakt ook in een centrifuge niet.' } },

    suikerwater: { naam: 'Suikerwater', soort: 'oplossing', teken: { vl: '#fff1c4', a: 0.4 },
      routes: {
        indamp: { p: ['damp: water', 'blijft over: suiker'], kl: ['#e8f4ff', '#fff6dc'] },
        destil: { p: ['destillaat: water', 'blijft over: suiker'], kl: [WATER, '#fff6dc'] } },
      tip: 'Dampen in! (Of destilleer, als je ook het water wilt.)',
      fout: { filter: 'Suiker is opgelost: dat gaat door het filter.',
              bezink: 'Opgeloste suiker zakt nooit naar de bodem.',
              centri: 'Opgeloste suiker zakt ook in een centrifuge niet.' } },

    zeewater: { naam: 'Zeewater', soort: 'oplossing', teken: { vl: '#4fb3c8', a: 0.5 },
      routes: {
        indamp: { p: ['damp: water', 'blijft over: zeezout'], kl: ['#e8f4ff', '#ffffff'],
                  noot: 'Indampen geeft zout. Het water verdwijnt als damp. Wil je ook het water? Dan destilleer je.' },
        destil: { p: ['destillaat: zuiver water', 'blijft over: zout'], kl: [WATER, '#ffffff'],
                  noot: 'Destilleren geeft zuiver water (het destillaat). Zo maak je drinkwater van zeewater.' } },
      tip: 'Wil je het zout? Dampen in. Wil je het water? Destilleren.',
      fout: { filter: 'Zout is opgelost: dat gaat door het filter.',
              bezink: 'Opgelost zout zakt nooit naar de bodem.' } },

    alcoholwater: { naam: 'Alcohol en water', soort: 'oplossing', teken: { vl: '#d6f0ff', a: 0.35 },
      routes: {
        destil: { p: ['destillaat: vooral alcohol', 'blijft over: water'], kl: ['#e6f6ff', WATER],
                  noot: 'Alcohol kookt bij 78 °C, water bij 100 °C. De alcohol verdampt eerst.' } },
      tip: 'Alcohol en water hebben een ander kookpunt: destilleren!',
      fout: { indamp: 'Alcohol en water verdampen allebei. Je houdt niets over.',
              filter: 'Alcohol is opgelost in water: alles gaat door het filter.',
              trechter: 'Alcohol en water mengen helemaal: er zijn geen twee lagen.',
              bezink: 'Er zijn geen korrels die kunnen zakken. Alcohol en water mengen helemaal.' } },

    wijn: { naam: 'Wijn', soort: 'oplossing', teken: { vl: '#9b1f3a', a: 0.8 },
      routes: {
        destil: { p: ['destillaat: vooral alcohol', 'blijft over: water + kleur'], kl: ['#e6f6ff', '#9b1f3a'],
                  noot: 'De alcohol kookt eerst (78 °C). Kleur- en smaakstoffen blijven achter in de kolf.' } },
      tip: 'In wijn zit alcohol. Die kookt eerder dan water: destilleren!',
      fout: { indamp: 'Alcohol en water verdampen allebei. Er blijft alleen wat kleurstof over.',
              filter: 'Alles in wijn is opgelost: het gaat door het filter.',
              bezink: 'In wijn zitten geen korrels die zakken.' } },

    bloed: { naam: 'Bloed', soort: 'suspensie', teken: { vl: '#b3122e', a: 0.95 },
      routes: {
        centri: { p: ['onderin: bloedcellen', 'bovenin: bloedplasma'], kl: ['#8f0c22', '#f2d36b'] } },
      tip: 'Centrifugeer: de zware bloedcellen gaan snel naar de bodem.',
      fout: { filter: 'Bloedcellen zijn heel klein en zacht. Een gewoon filter werkt niet goed.',
              bezink: 'Bloed bezinkt wel, maar dat duurt uren. Een centrifuge doet het in een paar minuten.',
              indamp: 'Dan verdampt het water en blijft er een korst over. De bloedcellen gaan kapot.',
              destil: 'Bij verwarmen gaan de bloedcellen kapot. Je wilt ze juist apart houden.' } },

    melk: { naam: 'Volle melk', soort: 'emulsie', teken: { vl: '#fbfaf3', a: 0.95 },
      routes: {
        centri: { p: ['onderin: magere melk', 'bovenin: room (vet)'], kl: ['#f2f6ff', '#fff4cf'],
                  noot: 'Melk is een emulsie: kleine vetdruppels in water. Vet is lichter en komt bovenop.' } },
      tip: 'Centrifugeer: het lichte vet (room) komt bovenop.',
      fout: { filter: 'De vetdruppeltjes zijn veel te klein: ze gaan door het filter.',
              trechter: 'De vetdruppeltjes zijn te klein. Melk vormt niet snel twee lagen.',
              bezink: 'De vetdruppeltjes stijgen heel langzaam. Een centrifuge gaat veel sneller.',
              indamp: 'Dan verdampt het water. Vet en melkpoeder blijven samen achter.' } },

    ijzerzand: { naam: 'IJzervijlsel en zand', soort: 'mengsel van vaste stoffen', teken: { droog: true, korrels: '#e0b25e', vlokken: '#4a4f5a' },
      routes: {
        magneet: { p: ['aan de magneet: ijzer', 'blijft liggen: zand'], kl: ['#5a606c', '#e0b25e'] } },
      tip: 'IJzer is magnetisch: gebruik de magneet!',
      fout: { filter: 'Er zit geen vloeistof in. IJzer en zand blijven allebei op het filter.',
              bezink: 'Er zit geen vloeistof in: er valt niets af te schenken.',
              indamp: 'Er zit geen water in om te verdampen.',
              destil: 'Er zit geen vloeistof in om te destilleren.' } },

    kleurwater: { naam: 'Kleurstof in water', soort: 'oplossing', teken: { vl: '#2fd06e', a: 0.7 },
      routes: {
        kool: { p: ['aan de kool: kleurstof', 'filtraat: helder water'], kl: ['#2b2f36', WATER],
                noot: 'De kleurstof hecht aan het oppervlak van de kool. Dat heet adsorberen.' },
        destil: { p: ['destillaat: helder water', 'blijft over: kleurstof'], kl: [WATER, '#2fd06e'] } },
      tip: 'Kleurstof hecht aan actieve kool: adsorberen!',
      fout: { filter: 'De kleurstof is opgelost: die gaat door een gewoon filter.',
              indamp: 'Dan ben je het water kwijt. Je wilt juist helder water.',
              bezink: 'Opgeloste kleurstof zakt nooit naar de bodem.',
              centri: 'Opgeloste kleurstof zakt ook in een centrifuge niet.' } },

    thee: { naam: 'Theeblad en heet water', soort: 'vaste stof + oplosmiddel', teken: { vl: '#f2dca0', a: 0.3, blaadjes: '#4f6b2a' },
      routes: {
        extract: { p: ['thee: opgeloste smaakstoffen', 'blijft over: theeblad'], kl: ['#b5651d', '#4f6b2a'],
                   noot: 'Het hete water is het oplosmiddel. Het haalt kleur- en smaakstoffen uit het blad.' } },
      tip: 'Heet water trekt smaakstoffen uit het blad: extraheren!',
      fout: { filter: 'Dan houd je alleen blad en kraanwater over. Eerst moeten de smaakstoffen in het water komen.',
              indamp: 'Dan verdampt het water en blijft het blad droog achter. Er is nog geen thee.',
              destil: 'Dan krijg je alleen water. De smaakstoffen moeten juist het water in.',
              bezink: 'De blaadjes zakken wel, maar dan heb je nog geen thee.' } },

    oliewater: { naam: 'Olie en water', soort: 'twee vloeistoffen die niet mengen', teken: { lagen: ['#f2c94c', WATER], a: 0.75 },
      routes: {
        trechter: { p: ['onder: water (eruit)', 'boven: olie'], kl: [WATER, '#f2c94c'],
                    noot: 'Olie en water mengen niet. Na schudden is het een emulsie; na een tijdje vormen ze twee lagen.' } },
      tip: 'Twee lagen? Gebruik de scheitrechter.',
      fout: { filter: 'Olie en water zijn allebei vloeibaar: ze gaan allebei door het filter.',
              bezink: 'Afschenken lukt niet netjes: je giet altijd wat water mee. Gebruik de scheitrechter.',
              indamp: 'Het water verdampt en de olie blijft vies achter. Dat kost veel energie.',
              centri: 'Ze liggen al in twee lagen. Je moet ze nog apart opvangen: scheitrechter!' } },

    inkt: { naam: 'Zwarte inkt', soort: 'oplossing van kleurstoffen', teken: { vl: '#1d2440', a: 0.92 },
      routes: {
        chroma: { p: ['vlekken: blauw, rood, geel', 'loopvloeistof: water'], kl: ['#2b59ff', '#ff4a6b'],
                  noot: 'Zwarte inkt is een mengsel van kleurstoffen. Elke kleurstof loopt even ver mee met het water.' } },
      tip: 'Inkt bevat meerdere kleurstoffen: chromatografie!',
      fout: { filter: 'De kleurstoffen zijn opgelost: alles gaat door het filter.',
              destil: 'Dan krijg je water en blijft alle kleurstof samen achter. Je ziet niet welke kleurstoffen erin zitten.',
              indamp: 'Dan blijven alle kleurstoffen samen achter als een zwarte korst.',
              trechter: 'Er zijn geen twee lagen: de kleurstoffen zijn opgelost.' } },

    /* ---- tweestaps-mengsels ---- */
    zandzoutwater: { naam: 'Zand, zout en water', soort: 'suspensie + oplossing', teken: { vl: '#a8d8ff', a: 0.5, korrels: '#e0b25e' },
      routes: {
        filter: { p: ['residu: zand', 'filtraat: zout water'], kl: ['#e0b25e', '#a8d8ff'], terug: 'zoutwater',
                  noot: 'Het zout is opgelost en gaat door het filter. Het filtraat komt terug op de band.' } },
      tip: 'Eerst het zand eruit filtreren. Daarna het zout indampen.',
      fout: { indamp: 'Dan zit het zand door je zout. Filtreer eerst het zand eruit.',
              destil: 'Dan blijven zand en zout samen achter. Filtreer eerst het zand eruit.',
              bezink: 'Het zand zakt, maar het water is nog zout. Filtreer: dan gaat het zoute filtraat verder.' } },

    zeezand: { naam: 'Zeewater met zand', soort: 'suspensie + oplossing', teken: { vl: '#4fb3c8', a: 0.55, korrels: '#e0b25e' },
      routes: {
        filter: { p: ['residu: zand', 'filtraat: zeewater'], kl: ['#e0b25e', '#4fb3c8'], terug: 'zeewater',
                  noot: 'Het zand blijft op het filter. Het zeewater gaat terug op de band.' } },
      tip: 'Eerst het zand eruit filtreren. Daarna indampen of destilleren.',
      fout: { indamp: 'Dan zit het zand door je zout. Filtreer eerst het zand eruit.',
              destil: 'Het zand blijft dan in de kolf en kan aanbranden. Filtreer eerst het zand eruit.' } },

    ijzerzandwater: { naam: 'IJzer, zand en water', soort: 'suspensie', teken: { vl: WATER, a: 0.45, korrels: '#e0b25e', vlokken: '#4a4f5a' },
      routes: {
        magneet: { p: ['aan de magneet: ijzer', 'over: zand in water'], kl: ['#5a606c', '#e0b25e'], terug: 'zandwater',
                   noot: 'Het ijzer is eruit. Zand en water gaan terug op de band.' },
        filter: { p: ['residu: ijzer + zand', 'filtraat: water'], kl: ['#8a7a5a', WATER], terug: 'ijzerzand',
                  noot: 'Het water is eruit. IJzer en zand gaan droog terug op de band.' } },
      tip: 'Haal het ijzer eruit met de magneet, of filtreer eerst het water eraf.',
      fout: { indamp: 'IJzer en zand zijn niet opgelost. Filtreer ze eruit of gebruik de magneet.',
              destil: 'IJzer en zand zijn niet opgelost. Destilleren is veel te veel werk.' } },

    oliezandwater: { naam: 'Olie, water en zand', soort: 'twee lagen + korrels', teken: { lagen: ['#f2c94c', WATER], a: 0.75, korrels: '#e0b25e' },
      routes: {
        filter: { p: ['residu: zand', 'filtraat: olie en water'], kl: ['#e0b25e', '#f2c94c'], terug: 'oliewater',
                  noot: 'Olie en water gaan allebei door het filter. Ze komen terug op de band.' } },
      tip: 'Filtreer eerst het zand eruit. Daarna de scheitrechter.',
      fout: { trechter: 'Het zand verstopt de kraan van de scheitrechter. Filtreer eerst het zand eruit.',
              indamp: 'Dan blijven olie en zand vies achter. Filtreer eerst het zand eruit.',
              destil: 'Olie en zand in de kolf: dat brandt aan. Filtreer eerst het zand eruit.' } }
  };

  const LEVELS = [
    { naam: 'Ochtenddienst', machines: ['filter', 'indamp', 'bezink'], aantal: 12, band: 40, tussen: 3.6,
      mengsels: ['zandwater', 'zoutwater', 'modderwater', 'suikerwater', 'krijtwater', 'zeewater'],
      uitleg: 'Is de vaste stof opgelost (helder)? Dan dampen in. Zie je korrels (troebel)? Dan filtreren of bezinken.' },
    { naam: 'Kookpunt en toerental', machines: ['filter', 'indamp', 'bezink', 'destil', 'centri'], aantal: 14, band: 48, tussen: 3.2,
      mengsels: ['zandwater', 'zoutwater', 'modderwater', 'alcoholwater', 'wijn', 'bloed', 'melk', 'zeewater'],
      uitleg: 'Nieuw: destilleren (verschil in kookpunt) en centrifugeren (heel snel bezinken).' },
    { naam: 'Kool, magneet en thee', machines: ['filter', 'indamp', 'destil', 'magneet', 'kool', 'extract'], aantal: 15, band: 54, tussen: 2.9,
      mengsels: ['ijzerzand', 'kleurwater', 'thee', 'alcoholwater', 'zoutwater', 'zandwater', 'suikerwater', 'modderwater'],
      uitleg: 'Nieuw: de magneet, actieve kool (adsorberen) en extraheren met een oplosmiddel.' },
    { naam: 'Twee stappen', machines: ['filter', 'indamp', 'destil', 'magneet', 'trechter', 'chroma'], aantal: 14, band: 56, tussen: 3.1,
      mengsels: ['zandzoutwater', 'zeezand', 'ijzerzandwater', 'oliezandwater', 'oliewater', 'inkt', 'alcoholwater', 'zoutwater'],
      uitleg: 'Sommige mengsels moeten twee keer door de fabriek. Het filtraat komt terug op de band.' }
  ];

  return { MACHINES, MENGSELS, LEVELS };
})();
