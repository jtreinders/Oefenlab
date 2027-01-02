/* Presentatie Sterrenlicht (natuurkunde, havo/vwo). Leerdoelen en vragen komen uit de vragenbank, de bewegende beelden uit het lab.
   Hier staat alleen de korte tekst voor op het bord. Uitleg over de opbouw: LEESMIJ.txt, onder "Uit het lab en de vragenbank". */
(function () {
var b = function (stap, alt, hulp) { return { lab: '../natuurkunde/sterrenlicht/index.html', stap: stap, alt: alt, hulp: hulp }; };
var V = ['vwo'];
PRESENTATIELAB.add({
  id: 'sterrenlicht', vak: 'natuurkunde', titel: 'Sterrenlicht', jaren: [4, 5, 6], bank: 'sterrenlicht', toets: 'sterrenlicht',
  lab: ['../natuurkunde/sterrenlicht/index.html?tab=oefen', 'Oefen bij Sterrenlicht'],
  omschrijving: 'Planckkrommen, de wet van Wien, lijnen in het spectrum en het HR-diagram. Voor vwo ook Stefan-Boltzmann, intensiteit en afstand, en roodverschuiving. Met de bewegende beelden uit het lab.',
  niveaus: [['havo', 'havo', 'havo'], ['vwo', 'vwo', 'vwo']],
  leerdoelen: [{ id: 'kromme' }, { id: 'wien' }, { id: 'lijnen' }, { id: 'hr' }, { id: 'stefan' }, { id: 'kwadraat' }, { id: 'doppler' }],
  dias: [
    { ld: 'kromme', titel: 'Niet alle sterren zijn wit', stap: true, punten: ['Kijk naar de <b>kleuren</b>.', 'Blauwwit, geel, oranje en rood.', 'De kleur vertelt hoe <b>heet</b> een ster is.'],
      foto: { src: '../natuurkunde/sterrenlicht/foto/omega-centauri.webp', w: 960, h: 556, alt: 'Duizenden sterren in de sterrenhoop Omega Centauri. Ze zijn blauwwit, geel, oranje en rood.', bron: 'Foto: NASA, Hubble Space Telescope, publiek domein' } },
    { ld: 'kromme', titel: 'Alles komt uit het licht', stap: true, punten: ['Een ster is te ver weg om erheen te gaan.', 'Uit het licht halen we temperatuur, grootte en stoffen.', 'We meten de straling per <b>golflengte</b>.'],
      beeld: b('licht', 'Licht van een ster komt bij een telescoop op aarde. Uit dat licht lees je eigenschappen af.', 'sl-dokter') },
    { ld: 'kromme', titel: 'De planckkromme', stap: true, punten: ['Elk heet voorwerp straalt bij veel golflengtes.', 'De vorm hangt alleen af van de <b>temperatuur</b>.', 'De zon straalt het meest rond <b>500 nm</b>.'],
      beeld: b('planck', 'Een planckkromme: een bult met de top in het zichtbare licht.') },
    { ld: 'kromme', titel: 'Heet is blauw, koel is rood', stap: true, punten: ['Heter: de kromme wordt <b>hoger</b>.', 'De top schuift naar <b>kortere</b> golflengtes.', '3500 K: oranjerood. 10 000 K: blauwwit.'],
      beeld: b('kleur', 'Bij een hetere ster is de kromme hoger en ligt de top bij een kortere golflengte.') },
    { ld: 'kromme', titel: 'Een spijker in een vlam', stap: true, punten: ['Eerst rood, dan oranje, dan geelwit.', 'Hoe heter, hoe <b>witter</b>.', 'Een ster doet precies hetzelfde.'],
      beeld: b('kleur', 'Een spijker in een vlam wordt eerst rood, dan oranje en dan geelwit.', 'sl-spijker') },
    { ld: 'kromme', bankvraag: 'sl03' },

    { ld: 'wien', titel: 'De wet van Wien', stap: true, punten: ['<b>λ<sub>max</sub> · T = k<sub>W</sub></b>', 'k<sub>W</sub> = 2,898 · 10⁻³ m·K', 'λ in <b>meter</b>, T in <b>kelvin</b>.', 'T twee keer zo hoog: λ<sub>max</sub> half zo groot.'],
      beeld: b('wien', 'Een planckkromme met de golflengte van de top aangegeven.') },
    { ld: 'wien', titel: 'Zo reken je', stap: true, tekst: 'Een ster straalt het meest bij 620 nm. Bereken de temperatuur.', som: [['λ<sub>max</sub> = 620 · 10⁻⁹ m', '', 'Eerst naar meter.'], ['T = k<sub>W</sub>/λ<sub>max</sub> = 2,898·10⁻³/620·10⁻⁹', '', ''], ['T = 4,67 · 10³ K', '', 'Koeler dan de zon.']] },
    { ld: 'wien', bankvraag: 'bij16' },

    { ld: 'lijnen', titel: 'Donkere lijnen', stap: true, punten: ['Gas in de buitenste laag neemt <b>bepaalde</b> golflengtes op.', 'Het zendt dat licht weer uit, maar <b>alle kanten</b> op.', 'In onze richting blijft er weinig over.'],
      beeld: b('lijnen', 'Licht gaat door een gaslaag. In het spectrum ontstaan smalle donkere lijnen.') },
    { ld: 'lijnen', titel: 'Alleen het goede tempo', stap: true, punten: ['Een schommel reageert alleen op het goede tempo.', 'Een atoom neemt alleen licht op dat past bij een <b>sprong</b> tussen energieniveaus.'],
      beeld: b('lijnen', 'Een hand duwt tegen een schommel, eerst in het verkeerde tempo en dan in het goede.', 'sl-schommel') },
    { ld: 'lijnen', titel: 'Een streepjescode', stap: true, punten: ['Elke stof heeft zijn <b>eigen lijnen</b>.', 'Vergelijk met lijnen uit het lab.', '<b>Alle</b> lijnen van een stof moeten terugkomen.'],
      beeld: b('stof', 'Het spectrum van een ster boven de lijnen van verschillende stoffen uit het lab.') },
    { ld: 'lijnen', bankvraag: 'bij6' },

    { ld: 'hr', titel: 'Het HR-diagram', stap: true, punten: ['Let op: <b>heet staat links</b>.', 'De meeste sterren, ook de zon: <b>hoofdreeks</b>.', 'Rechtsboven reuzen, linksonder witte dwergen.'],
      beeld: b('hr', 'Een diagram met sterren. De meeste liggen op een schuine band, de hoofdreeks.') },
    { ld: 'hr', titel: 'Groot of klein?', stap: true, punten: ['Koel, maar toch veel vermogen? Dan is de ster heel <b>groot</b>.', 'Heet, maar weinig vermogen? Dan is hij <b>klein</b>.', 'Een witte dwerg is ongeveer zo groot als de aarde.'],
      beeld: b('groot', 'Een grote koele ster en een kleine hete ster vergeleken.') },
    { ld: 'hr', bankvraag: 'sl12' },

    { ld: 'stefan', lv: V, titel: 'Hoeveel straalt een ster uit?', stap: true, punten: ['<b>P = σ · A · T⁴</b>, met A = 4πR²', 'σ = 5,67 · 10⁻⁸ W/(m²·K⁴)', '2 × zo heet: 2⁴ = <b>16 ×</b> zoveel per m².'],
      beeld: b('stefan', 'Twee sterren van verschillende temperatuur. De hete ster straalt per vierkante meter veel meer uit.') },
    { ld: 'stefan', lv: V, titel: 'Van licht naar grootte', stap: true, punten: ['Kleur → T, met <b>Wien</b>.', 'Intensiteit en afstand → P, met de <b>kwadratenwet</b>.', 'P en T → A, met <b>Stefan-Boltzmann</b>.', 'A → straal R.'],
      beeld: b('keten', 'Een rij stappen: van de kleur en de intensiteit van een ster naar zijn straal.') },
    { ld: 'stefan', lv: V, bankvraag: 'bij10' },

    { ld: 'kwadraat', lv: V, titel: 'Verder weg is zwakker', stap: true, punten: ['Het licht verdeelt zich over een steeds grotere bol.', '<b>I = P/(4πr²)</b>, in W/m²', '2 × zo ver: <b>4 ×</b> zo zwak.'],
      beeld: b('kwadraat', 'Licht van een ster verdeelt zich op twee keer de afstand over een vier keer zo groot oppervlak.') },
    { ld: 'kwadraat', lv: V, titel: 'Zo reken je', stap: true, tekst: 'Een lamp straalt 60 W uit, naar alle kanten evenveel. Bereken de intensiteit op 2,0 m.', som: [['A = 4π · 2,0² = 50,3 m²', '', 'Oppervlakte van de bol.'], ['I = 60/50,3 = 1,2 W/m²', '', 'I = P/A']] },
    { ld: 'kwadraat', lv: V, bankvraag: 'sl18' },

    { ld: 'doppler', lv: V, titel: 'Lijnen die verschuiven', stap: true, punten: ['Van ons af: naar <b>rood</b>.', 'Naar ons toe: naar <b>blauw</b>.', '<b>Δλ/λ = v/c</b>, als v veel kleiner is dan c.'],
      beeld: b('doppler', 'De lijnen in het spectrum van een bewegende ster zijn verschoven.') },
    { ld: 'doppler', lv: V, titel: 'Het heelal dijt uit', stap: true, punten: ['Bij verre stelsels zie je bijna altijd <b>roodverschuiving</b>.', 'Hoe verder weg, hoe groter de verschuiving.', 'Net als stippen op een ballon die je opblaast.'],
      beeld: b('kwadraat', 'Een ballon met stippen wordt opgeblazen. De stippen komen verder uit elkaar.', 'sl-ballon') },
    { ld: 'doppler', lv: V, bankvraag: 'sl21' },
  ]
});
})();
