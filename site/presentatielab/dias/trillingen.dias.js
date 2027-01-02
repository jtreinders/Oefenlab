/* Presentatie Trillingen (natuurkunde, havo/vwo). Leerdoelen en vragen komen uit de vragenbank, de bewegende beelden uit het lab.
   Hier staat alleen de korte tekst voor op het bord. Uitleg over de opbouw: LEESMIJ.txt, onder "Uit het lab en de vragenbank". */
(function () {
var b = function (stap, alt, hulp) { return { lab: '../natuurkunde/trillingen/index.html', stap: stap, alt: alt, hulp: hulp }; };
var V = ['vwo'];
PRESENTATIELAB.add({
  id: 'trillingen', vak: 'natuurkunde', titel: 'Trillingen', jaren: [4, 5], bank: 'trillingen', toets: 'trillingen',
  lab: ['../natuurkunde/trillingen/index.html?tab=oefen', 'Oefen bij Trillingen'],
  omschrijving: 'Trillingstijd en frequentie, (u,t)-diagrammen, massa aan een veer, demping en resonantie. Voor vwo ook de slinger, fase en energie. Met de bewegende beelden uit het lab.',
  niveaus: [['havo', 'havo', 'havo'], ['vwo', 'vwo', 'vwo']],
  leerdoelen: [{ id: 'aflezen' }, { id: 'kracht' }, { id: 'veer' }, { id: 'resonantie' }, { id: 'slinger' }, { id: 'fase' }, { id: 'energie' }],
  dias: [
    { ld: 'aflezen', titel: 'Wat is een trilling?', stap: true, punten: ['Steeds heen en weer om de <b>evenwichtsstand</b>.', 'De afstand tot die stand is de <b>uitwijking u</b>.', 'De grootste uitwijking is de <b>amplitude A</b>.'],
      beeld: b('trilling', 'Een massa aan een veer beweegt op en neer om de evenwichtsstand.') },
    { ld: 'aflezen', titel: 'Heen én terug', stap: true, punten: ['Van voor naar achter is een <b>halve</b> trilling.', 'Pas als je terug bent, is het één hele.', 'Die tijd is de <b>trillingstijd T</b>.'],
      beeld: b('trilling', 'Een schommel gaat heen en terug. Pas dan is het één hele trilling.', 'tr-schommel') },
    { ld: 'aflezen', titel: 'Frequentie', stap: true, punten: ['Het aantal trillingen <b>per seconde</b>.', 'Eenheid: <b>hertz (Hz)</b>.', '<b>f = 1/T</b>', 'T = 0,5 s → f = 2 Hz'],
      beeld: b('tijd', 'Een massa aan een veer trilt. De tijd van één hele trilling is aangegeven.') },
    { ld: 'aflezen', titel: 'Een (u,t)-diagram', stap: true, punten: ['<b>A</b>: van het midden tot een top.', '<b>T</b>: van top tot top.', 'Neem veel trillingen en deel door het aantal.'],
      beeld: b('diagram', 'Een diagram van de uitwijking tegen de tijd. De amplitude en de trillingstijd staan erin.') },
    { ld: 'aflezen', titel: 'Het cardiogram', stap: true, punten: ['Je hart geeft bij elke slag een kleine spanning.', 'T is de tijd van <b>piek tot piek</b>.', 'Slagen per minuut: <b>60/T</b>.'],
      beeld: b('hart', 'Een cardiogram met scherpe pieken. De tijd tussen twee pieken is T.') },
    { ld: 'aflezen', bankvraag: 'tr03' },

    { ld: 'kracht', titel: 'De kracht wijst terug', stap: true, punten: ['Altijd naar de <b>evenwichtsstand</b>.', 'Verder weg: grotere kracht.', 'In het midden is de resulterende kracht <b>nul</b>.'],
      beeld: b('kracht', 'Een massa aan een veer met een krachtpijl. De pijl wijst steeds naar de evenwichtsstand.') },
    { ld: 'kracht', titel: 'Een bal in een kuil', stap: true, punten: ['Hoe steiler, hoe harder de bal terug wil.', 'Onderin duwt niets hem terug.', 'Toch schiet hij door: hij heeft <b>snelheid</b>.'],
      beeld: b('kracht', 'Een bal rolt heen en weer in een kuil. Verder van het midden is de kuil steiler.', 'tr-kuil') },
    { ld: 'kracht', titel: 'Waar gaat het snelst?', stap: true, punten: ['Keerpunt: snelheid <b>nul</b>, kracht het grootst.', 'Midden: snelheid <b>het grootst</b>, kracht nul.', 'Kracht evenredig met de uitwijking? Dan is de trilling <b>harmonisch</b>.'],
      beeld: b('snelheid', 'Een trillende massa met een snelheidspijl. In het midden is de pijl het langst.') },
    { ld: 'kracht', bankvraag: 'tr06' },

    { ld: 'veer', titel: 'Massa aan een veer', stap: true, punten: ['<b>T = 2π·√(m/C)</b>', 'Zwaardere massa: langzamer.', 'Stuggere veer: sneller.', 'De amplitude staat er <b>niet</b> in.'],
      beeld: b('veer', 'Twee massa’s aan een veer. De zware massa trilt langzamer dan de lichte.') },
    { ld: 'veer', titel: 'Vier keer zo zwaar', stap: true, punten: ['Door de wortel: 4 × massa geeft <b>2 × T</b>.', '9 × massa geeft 3 × T.'],
      beeld: b('veer', 'Een kar aan een elastiek. Met vier keer zoveel lading gaat hij twee keer zo langzaam.', 'tr-kar') },
    { ld: 'veer', titel: 'Zo reken je', stap: true, tekst: 'm = 0,50 kg en C = 20 N/m. Bereken de trillingstijd.', som: [['T = 2π·√(m/C)', '', 'Schrijf de formule op.'], ['T = 2π·√(0,50/20)', '', 'Vul in: kg en N/m.'], ['T = 0,99 s', '', 'Twee significante cijfers.']] },
    { ld: 'veer', bankvraag: 'tr11' },

    { ld: 'resonantie', titel: 'Demping', stap: true, punten: ['Wrijving zet energie om in <b>warmte</b>.', 'De amplitude wordt kleiner.', 'T blijft vrijwel <b>gelijk</b>.'],
      beeld: b('demping', 'Een trilling waarvan de toppen steeds lager worden. De tijd tussen de toppen blijft gelijk.') },
    { ld: 'resonantie', titel: 'Eigenfrequentie', stap: true, punten: ['Laat je hem los, dan trilt hij met zijn <b>eigenfrequentie</b>.', 'Duw je met dezelfde frequentie, dan wordt de amplitude heel groot.', 'Dat heet <b>resonantie</b>.'],
      beeld: b('resonantie', 'Een hand beweegt een massa aan een veer op en neer. Bij de eigenfrequentie wordt de uitslag heel groot.') },
    { ld: 'resonantie', titel: 'Duwen op het goede moment', stap: true, punten: ['Elke duw helpt mee: de schommel komt <b>hoger</b>.', 'Op het verkeerde moment rem je juist af.'],
      beeld: b('resonantie', 'Een schommel krijgt steeds op het goede moment een duw en komt hoger.', 'tr-duwen') },
    { ld: 'resonantie', titel: 'Ribbels in de weg', stap: true, punten: ['Elke ribbel is een duwtje.', 'Bij één snelheid schudt de auto het hardst.', '<b>v = afstand tussen ribbels · f₀</b>'],
      beeld: b('ribbels', 'Een auto op veren rijdt over ribbels. Bij één snelheid schudt hij het hardst.') },
    { ld: 'resonantie', bankvraag: 'tr15' },

    { ld: 'slinger', lv: V, titel: 'De slinger', stap: true, punten: ['<b>T = 2π·√(ℓ/g)</b>, voor kleine hoeken.', 'ℓ loopt tot het <b>midden</b> van het gewicht.', 'De massa staat er niet in.', '4 × zo lang: 2 × zo langzaam.'],
      beeld: b('slinger', 'Twee slingers. De slinger die vier keer zo lang is, beweegt twee keer zo langzaam.') },
    { ld: 'slinger', lv: V, titel: 'Zo reken je', stap: true, tekst: 'Een slinger heeft T = 1,5 s. Bereken de lengte.', som: [['T² = 4π²·ℓ/g', '', 'Kwadrateer links en rechts.'], ['ℓ = g·T²/(4π²)', '', 'Maak ℓ vrij.'], ['ℓ = 9,81 · 1,5²/(4π²) = 0,56 m', '', 'Invullen.']] },
    { ld: 'slinger', lv: V, bankvraag: 'bij5' },

    { ld: 'fase', lv: V, titel: 'Fase', stap: true, punten: ['Het aantal trillingen sinds de start: <b>φ = t/T</b>.', 'Achter de komma: de <b>gereduceerde fase</b>.', '<b>u = A·sin(2π·t/T)</b>', 'Rekenmachine op <b>radialen</b>.'],
      beeld: b('cirkel', 'Een draaiende wijzer naast een trillende massa. De punt van de wijzer en de massa staan steeds even hoog.') },
    { ld: 'fase', lv: V, titel: 'Rondjes op een baan', stap: true, punten: ['Na 2,25 ronde sta je op een kwart.', 'Hele rondjes tellen niet mee voor je <b>plek</b>.', 'Fase 2,25 → gereduceerde fase 0,25.'],
      beeld: b('cirkel', 'Een loper op een ronde baan. Hele rondjes tellen niet mee voor de plek op de baan.', 'tr-baan') },
    { ld: 'fase', lv: V, titel: 'Faseverschil', stap: true, punten: ['<b>Δφ = Δt/T</b>', 'Δφ = 0: <b>in fase</b>, ze bewegen gelijk.', 'Δφ = 0,5: <b>in tegenfase</b>, precies tegengesteld.'],
      beeld: b('faseverschil', 'Twee massa’s trillen met dezelfde trillingstijd, maar niet gelijk.') },
    { ld: 'fase', lv: V, bankvraag: 'tr20' },

    { ld: 'energie', lv: V, titel: 'Energie wisselt', stap: true, punten: ['Keerpunt: alles in de veer, <b>½·C·A²</b>.', 'Midden: alles beweging, <b>½·m·v<sub>max</sub>²</b>.', 'Zonder wrijving blijft de som gelijk.'],
      beeld: b('energie', 'Twee staven: veerenergie en bewegingsenergie. Samen zijn ze steeds even hoog.') },
    { ld: 'energie', lv: V, titel: 'De grootste snelheid', stap: true, punten: ['<b>v<sub>max</sub> = 2π·A/T</b>', 'Amplitude half zo groot? Dan is de energie een <b>kwart</b>: A staat in het kwadraat.'],
      som: [['A = 0,030 m, T = 0,60 s', '', 'Gegeven.'], ['v<sub>max</sub> = 2π · 0,030/0,60 = 0,31 m/s', '', 'In de evenwichtsstand.']] },
    { ld: 'energie', lv: V, bankvraag: 'tr23' },
  ]
});
})();
