/* Presentatie Spectrum van waterstof (natuurkunde, vwo). Leerdoelen en vragen komen uit de vragenbank, de bewegende beelden uit het lab.
   Hier staat alleen de korte tekst voor op het bord. Uitleg over de opbouw: LEESMIJ.txt, onder "Uit het lab en de vragenbank". */
(function () {
var b = function (stap, alt, hulp) { return { lab: '../natuurkunde/spectrumlab/index.html', stap: stap, alt: alt, hulp: hulp }; };
PRESENTATIELAB.add({
  id: 'spectrum', vak: 'natuurkunde', titel: 'Spectrum van waterstof', jaren: [5, 6], bank: 'spectrum', toets: 'spectrum',
  lab: ['../natuurkunde/spectrumlab/index.html?tab=oefen', 'Oefen bij Spectrum van waterstof'],
  omschrijving: 'Energieniveaus, fotonen, golflengte en kleur, de reeksen van Lyman, Balmer en Paschen, en donkere lijnen. Met de bewegende beelden uit het lab.',
  niveaus: [['vwo', 'vwo', 'vwo']],
  leerdoelen: [{ id: 'eenheden' }, { id: 'golflengte' }, { id: 'gebied' }, { id: 'niveaus' }, { id: 'foton' }, { id: 'reeksen' }, { id: 'absorptie' }],
  dias: [
    { ld: 'eenheden', titel: 'De elektronvolt', stap: true, punten: ['Een atoom werkt met heel kleine energieën.', '<b>1 eV = 1,60 · 10⁻¹⁹ J</b>', 'Van eV naar J: <b>keer</b> 1,60 · 10⁻¹⁹.', 'Van J naar eV: <b>delen</b> door 1,60 · 10⁻¹⁹.', '1 nm = 10⁻⁹ m'] },
    { ld: 'eenheden', titel: 'Zo reken je', stap: true, tekst: 'Een foton heeft een energie van 2,55 eV. Hoeveel joule is dat?', som: [['E = 2,55 · 1,60 · 10⁻¹⁹', '', 'Van eV naar J: vermenigvuldigen.'], ['E = 4,08 · 10⁻¹⁹ J', '', 'Heel klein, dus dat klopt.']] },
    { ld: 'eenheden', bankvraag: 'bij11' },

    { ld: 'golflengte', titel: 'Licht is een golf', stap: true, punten: ['<b>c = λ · f</b>', 'c = 3,00 · 10⁸ m/s', 'Korte golf: <b>hoge</b> frequentie.'],
      beeld: b('golf', 'Golven van licht met verschillende golflengtes.') },
    { ld: 'golflengte', titel: 'Licht komt in pakketjes', stap: true, punten: ['Eén pakketje heet een <b>foton</b>.', '<b>E = h · f = h · c / λ</b>', 'Blauw foton: <b>meer</b> energie dan rood.', 'Feller licht: meer fotonen, niet sterkere.'],
      beeld: b('fotonen', 'Licht komt in hele pakketjes, zoals eieren. Fel rood licht heeft veel pakketjes, blauw licht zwaardere.', 'sp-eieren') },
    { ld: 'golflengte', titel: 'Zo reken je', stap: true, tekst: 'Een foton heeft een energie van 2,55 eV. Gebruik h · c = 1240 eV · nm.', som: [['λ = h · c / E', '', 'Omgeschreven uit E = h · c / λ.'], ['λ = 1240 / 2,55 = 486 nm', '', 'Dit is blauwgroen licht.']] },
    { ld: 'golflengte', bankvraag: 'bij15' },

    { ld: 'gebied', titel: 'Wat kun je zien?', stap: true, tabel: { kop: ['Golflengte', 'Gebied'], rijen: [['korter dan 380 nm', 'ultraviolet (uv)'], ['380 tot 750 nm', 'zichtbaar: violet, blauw, groen, geel, rood'], ['langer dan 750 nm', 'infrarood (ir)']] }, na: 'Ultraviolet heeft de <b>meeste</b> energie per foton.' },
    { ld: 'gebied', bankvraag: 'bij4' },

    { ld: 'niveaus', titel: 'Vaste niveaus', stap: true, punten: ['Een elektron kan alleen op <b>vaste niveaus</b> zitten.', '<b>E<sub>n</sub> = −13,6 / n²</b>, in eV', 'n = 1 heet de <b>grondtoestand</b>.'],
      beeld: b('niveaus', 'Een waterstofatoom met banen voor het elektron op vaste niveaus.') },
    { ld: 'niveaus', titel: 'Waarom negatief?', stap: true, punten: ['Het elektron zit in een <b>kuil</b>.', 'De rand van de kuil is 0 eV: dan is het los.', 'Eruit komen kost energie: <b>ioniseren</b>.'],
      beeld: b('niveaus', 'Een elektron in een atoom zit in een kuil. De rand is 0 elektronvolt.', 'sp-kuil') },
    { ld: 'niveaus', bankvraag: 'bij13' },

    { ld: 'foton', titel: 'Vallen geeft licht', stap: true, punten: ['Het elektron valt naar een lager niveau.', 'Het <b>verschil</b> gaat weg als één foton.', '<b>ΔE = h · f</b>', 'n = 3 naar n = 2: 1,89 eV, rood licht.'],
      beeld: b('terugvallen', 'Een elektron valt van een hoog naar een laag niveau. De energie die het verliest, wordt een foton.', 'sp-sprong') },
    { ld: 'foton', titel: 'Zo reken je', stap: true, tekst: 'Een elektron in waterstof valt van n = 5 naar n = 2. Hoeveel energie heeft het foton?', som: [['E₅ = −13,6/25 = −0,544 eV', '', ''], ['E₂ = −13,6/4 = −3,40 eV', '', ''], ['ΔE = −0,544 − (−3,40) = 2,86 eV', '', 'Hoog min laag.']] },
    { ld: 'foton', bankvraag: 'bij12' },

    { ld: 'reeksen', titel: 'Lijnen in reeksen', stap: true, punten: ['Elke sprong geeft <b>één lijn</b>.', 'Zelfde eindniveau: dezelfde <b>reeks</b>.', 'Lyman: naar n = 1, <b>uv</b>.', 'Balmer: naar n = 2, vooral <b>zichtbaar</b>.', 'Paschen: naar n = 3, <b>ir</b>.'],
      beeld: b('reeksen', 'Een waterstofatoom met sprongen naar n is 2. Elke sprong geeft een lijn in het spectrum.') },
    { ld: 'reeksen', titel: 'Waarom verschillen ze zo?', stap: true, punten: ['Tussen n = 1 en n = 2 zit een <b>groot</b> gat: 10,2 eV.', 'Hogere niveaus liggen dicht bij elkaar.', 'Grote sprong: korte golflengte.'],
      beeld: b('reeksen', 'De energieniveaus met de sprongen naar n is 1, naar n is 2 en naar n is 3.', 'sp-reeksen') },
    { ld: 'reeksen', bankvraag: 'sp17' },

    { ld: 'absorptie', titel: 'Donkere lijnen', stap: true, punten: ['Wit licht gaat door gas.', 'Alleen fotonen die <b>precies</b> passen, worden opgenomen.', 'Die kleuren missen: <b>donkere lijnen</b>.', 'Ze liggen op dezelfde plek als de lichte lijnen.'],
      beeld: b('absorptie', 'Wit licht gaat door waterstofgas. In het spectrum staan donkere lijnen.') },
    { ld: 'absorptie', titel: 'Alleen gepast betalen', stap: true, punten: ['Te weinig energie: het foton gaat door.', 'Te veel, maar niet genoeg om te ioniseren: ook.', 'Alleen het <b>juiste</b> verschil werkt.'],
      beeld: b('absorptie', 'Een atoom neemt alleen een foton op dat precies past bij een sprong.', 'sp-gepast') },
    { ld: 'absorptie', titel: 'Een vingerafdruk', stap: true, punten: ['Elk element heeft <b>eigen</b> niveaus.', 'Dus ook eigen lijnen.', 'Zo weet je welke elementen in een <b>ster</b> zitten.', 'De formule van Bohr klopt alleen bij één elektron.'],
      beeld: b('andere-elementen', 'Spectra van verschillende elementen. Elk element heeft zijn eigen lijnen.') },
    { ld: 'absorptie', bankvraag: 'bij9' },
  ]
});
})();
