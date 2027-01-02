/* Presentatie Gravitatie (natuurkunde, vwo). Leerdoelen en vragen komen uit de vragenbank, de bewegende beelden uit het lab.
   Hier staat alleen de korte tekst voor op het bord. Uitleg over de opbouw: LEESMIJ.txt, onder "Uit het lab en de vragenbank". */
(function () {
var b = function (stap, alt, hulp) { return { lab: '../natuurkunde/gravitatielab/index.html', stap: stap, alt: alt, hulp: hulp }; };
PRESENTATIELAB.add({
  id: 'gravitatie', vak: 'natuurkunde', titel: 'Gravitatie', jaren: [5, 6], bank: 'gravitatie', toets: 'gravitatie',
  lab: ['../natuurkunde/gravitatielab/index.html?tab=oefen', 'Oefen bij Gravitatie'],
  omschrijving: 'Gravitatiekracht, valversnelling, cirkelbanen, satellieten, ontsnappen en ellipsbanen. Met de bewegende beelden uit het lab.',
  niveaus: [['vwo', 'vwo', 'havo']],
  leerdoelen: [{ id: 'fg' }, { id: 'g' }, { id: 'paren' }, { id: 'energie' }, { id: 'cirkel' }, { id: 'satelliet' }, { id: 'ellips' }],
  dias: [
    { ld: 'fg', titel: 'Alles trekt aan alles', stap: true, punten: ['Elke massa trekt elke andere massa aan: <b>gravitatie</b>.', '<b>F<sub>g</sub> = G · m · M / r²</b>', 'r is de afstand tussen de <b>middelpunten</b>.', 'G = 6,67 · 10⁻¹¹ N m² kg⁻²'],
      beeld: b('gk-alles', 'Twee massa’s trekken elkaar aan. De krachtpijlen wijzen naar elkaar toe.') },
    { ld: 'fg', titel: 'Waarom merk je dat niet?', stap: true, punten: ['G is heel klein.', 'Tussen twee bowlingballen is de kracht bijna niet te meten.', 'Pas bij een <b>enorme massa</b>, zoals de aarde, merk je hem.'],
      beeld: b('gk-alles', 'Twee bowlingballen trekken elkaar heel zwak aan.', 'gv-bowling') },
    { ld: 'fg', titel: 'Twee keer zo ver weg', stap: true, punten: ['r staat <b>in het kwadraat</b> onder de streep.', '2 × zo ver: kracht <b>4 ×</b> zo klein.', '3 × zo ver: kracht <b>9 ×</b> zo klein.'],
      beeld: b('gk-kwadraat', 'Twee keer zo ver weg geeft een vier keer zo kleine kracht, drie keer zo ver een negen keer zo kleine kracht.', 'gv-factor') },
    { ld: 'fg', bankvraag: 'bij1' },

    { ld: 'g', titel: 'Zwaartekracht is gravitatie', stap: true, punten: ['Aan het oppervlak: m·g = G·m·M/R²', 'De massa m valt weg: <b>g = G · M / R²</b>.', 'Daarom valt alles even snel, zonder lucht.'],
      beeld: b('gk-g', 'Twee formules voor dezelfde kracht. De massa van het voorwerp valt weg.', 'gv-valversnelling') },
    { ld: 'g', titel: 'Hoger boven de aarde', stap: true, punten: ['Reken met <b>r = R + h</b>.', 'Bij het ISS (410 km hoog) is g nog 8,7 m/s².', 'Astronauten zweven dus niet omdat de zwaartekracht weg is.', 'Ze zijn steeds in <b>vrije val</b>.'],
      beeld: b('gk-g', 'De aarde en het ISS, met de gravitatiekracht op het ISS.') },
    { ld: 'g', titel: 'Zo reken je', stap: true, tekst: 'De maan heeft een massa van 7,35 · 10²² kg en een straal van 1,74 · 10⁶ m. Hoe groot is g op de maan?', som: [['g = G · M / R²', '', 'Schrijf de formule op.'], ['g = 6,67 · 10⁻¹¹ · 7,35 · 10²² / (1,74 · 10⁶)²', '', 'Vergeet het kwadraat niet.'], ['g = 1,62 m/s²', '', 'Ongeveer zes keer zo klein als op aarde.']] },
    { ld: 'g', bankvraag: 'gr07' },

    { ld: 'paren', titel: 'Even groot, tegengesteld', stap: true, punten: ['De aarde trekt aan de appel.', 'De appel trekt <b>even hard</b> aan de aarde.', 'a = F/m: de aarde is zo zwaar dat je haar niet ziet bewegen.'],
      beeld: b('gk-derde-wet', 'Een appel en de aarde trekken even hard aan elkaar. Alleen de appel beweegt zichtbaar.', 'gv-appel') },
    { ld: 'paren', titel: 'Krachtenpaar of evenwicht?', stap: true, punten: ['<b>Krachtenpaar</b>: op <b>twee</b> voorwerpen, van dezelfde soort.', '<b>Evenwicht</b>: op <b>één</b> voorwerp, samen 0 N.', 'Een paar kan elkaar dus nooit opheffen.'],
      beeld: b('gk-derde-wet', 'Twee massa’s met even grote, tegengestelde krachten. Elke kracht werkt op een andere massa.') },
    { ld: 'paren', bankvraag: 'bij3' },

    { ld: 'energie', titel: 'Gravitatie-energie', stap: true, punten: ['<b>E<sub>g</sub> = −G · m · M / r</b>', 'Ver weg is E<sub>g</sub> nul, dichterbij <b>negatief</b>.', 'Net een put: eruit komen kost energie.'],
      beeld: b('gk-energie', 'De gravitatie-energie als een put. Ver weg is de energie nul, dicht bij de planeet is hij het laagst.', 'gv-put') },
    { ld: 'energie', titel: 'Gebonden of vrij?', stap: true, punten: ['Zonder lucht blijft <b>E<sub>k</sub> + E<sub>g</sub></b> gelijk.', 'Totaal <b>kleiner dan 0</b>: hij keert om.', 'Totaal <b>0 of meer</b>: hij ontsnapt.'],
      beeld: b('eb-omhoog', 'Een raket gaat recht omhoog en keert om op het punt waar de bewegingsenergie nul is.') },
    { ld: 'energie', titel: 'De ontsnappingssnelheid', stap: true, punten: ['Precies ontsnappen: ½·m·v² − G·m·M/R = 0', '<b>v = √(2 · G · M / R)</b>', 'Voor de aarde: 11,2 km/s.', 'De massa van de raket valt weg.'],
      beeld: b('nk-ontsnappen', 'Hoe harder de kogel gaat, hoe verder het verste punt. Vanaf een bepaalde snelheid komt hij niet meer terug.', 'gv-ontsnappen') },
    { ld: 'energie', bankvraag: 'bij5' },

    { ld: 'cirkel', titel: 'Een rondje draaien', stap: true, punten: ['In één omlooptijd T leg je de omtrek af.', '<b>v = 2π · r / T</b>', 'De snelheid wijst langs de <b>raaklijn</b>.'],
      beeld: b('cb-eenparig', 'Een steen draait rond. De snelheidspijl wijst langs de raaklijn.') },
    { ld: 'cirkel', titel: 'Een kracht naar het midden', stap: true, punten: ['<b>F<sub>mpz</sub> = m · v² / r</b>, naar het midden.', 'Het is geen extra kracht.', 'Hier levert het <b>touw</b> hem.'],
      beeld: b('cb-fmpz', 'Een steen aan een touw. De spankracht wijst naar het midden van de cirkel.') },
    { ld: 'cirkel', titel: 'Een auto in de bocht', stap: true, punten: ['De <b>wrijving</b> met de weg levert F<sub>mpz</sub>.', '2 × zo snel: <b>4 ×</b> zoveel kracht nodig.', 'Gladde weg? Dan gaat de auto rechtdoor.'],
      beeld: b('cb-auto', 'De wrijving met de weg houdt de auto in de bocht.', 'gv-bocht') },
    { ld: 'cirkel', bankvraag: 'bij10' },

    { ld: 'satelliet', titel: 'Van kogel tot satelliet', stap: true, punten: ['Een kogel valt terug op aarde.', 'Schiet je harder, dan buigt de aarde onder hem weg.', 'Precies snel genoeg: hij blijft <b>rondvallen</b>.'],
      beeld: b('nk-cirkel', 'Een kogel in een cirkelbaan. Hij gaat een stuk rechtdoor en valt steeds een stuk naar de aarde.', 'vallen-en-wegbuigen') },
    { ld: 'satelliet', titel: 'Rekenen aan een satelliet', stap: true, punten: ['De gravitatiekracht <b>is</b> de F<sub>mpz</sub>.', 'G·m·M/r² = m·v²/r', 'Dus <b>v = √(G · M / r)</b>.', 'Met v = 2π·r/T: <b>r³/T² = G·M/4π²</b>'],
      beeld: b('cb-satelliet', 'Een satelliet draait om de aarde. De gravitatiekracht wijst naar het middelpunt.') },
    { ld: 'satelliet', titel: 'Altijd boven dezelfde plek', stap: true, punten: ['<b>Geostationair</b>: T = 24 uur, boven de evenaar.', 'Dat kan maar op één hoogte: 36 000 km.', 'Handig voor een schotelantenne.'],
      beeld: b('cb-geo', 'Een satelliet draait precies met de aarde mee en blijft boven hetzelfde punt.') },
    { ld: 'satelliet', bankvraag: 'bij7' },

    { ld: 'ellips', titel: 'Een ellipsbaan', stap: true, punten: ['De zon staat in een <b>brandpunt</b>, niet in het midden.', 'Dichtbij gaat een komeet het snelst.', 'In gelijke tijden zijn de <b>oppervlakken</b> gelijk.'],
      beeld: b('ke-perken', 'Een komeet in een ellips om de zon. De lijn van de zon naar de komeet veegt in gelijke tijden gelijke vlakken.') },
    { ld: 'ellips', titel: 'Energie in de ellips', stap: true, punten: ['Dichtbij: E<sub>g</sub> laag, E<sub>k</sub> groot.', 'Ver weg: E<sub>g</sub> hoog, E<sub>k</sub> klein.', 'De <b>som</b> blijft gelijk en is negatief.'],
      beeld: b('eb-ellips', 'Een satelliet in een ellipsbaan met de energie in een diagram.') },
    { ld: 'ellips', titel: 'Een baan uitrekenen', stap: true, punten: ['Een <b>computermodel</b> rekent in kleine stapjes dt.', 'Kracht → versnelling → snelheid → plaats.', 'Te grote stap? Dan klopt de baan niet.'],
      beeld: b('ke-tijdstap', 'Dezelfde baan drie keer doorgerekend, met steeds meer stapjes. Met weinig stapjes klopt de baan niet.', 'tijdstap') },
    { ld: 'ellips', bankvraag: 'gr24' },
  ]
});
})();
