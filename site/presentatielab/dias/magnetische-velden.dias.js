/* Presentatie Magnetische velden en inductie (natuurkunde, havo/vwo). Leerdoelen en vragen komen uit de vragenbank, de bewegende beelden uit het lab.
   Hier staat alleen de korte tekst voor op het bord. Uitleg over de opbouw: LEESMIJ.txt, onder "Uit het lab en de vragenbank". */
(function () {
var b = function (stap, alt, hulp) { return { lab: '../natuurkunde/magnetische-velden/index.html', stap: stap, alt: alt, hulp: hulp }; };
var V = ['vwo'];
PRESENTATIELAB.add({
  id: 'magnetische-velden', vak: 'natuurkunde', titel: 'Magnetische velden en inductie', jaren: [4, 5, 6], bank: 'magnetische-velden', toets: 'magnetische-velden',
  lab: ['../natuurkunde/magnetische-velden/index.html?tab=oefen', 'Oefen bij Magnetische velden'],
  omschrijving: 'Het veld van een draad en een spoel, de lorentzkracht, inductie en de dynamo. Voor vwo ook geladen deeltjes, flux en de inductiewet. Met de bewegende beelden uit het lab.',
  niveaus: [['havo', 'havo', 'havo'], ['vwo', 'vwo', 'vwo']],
  leerdoelen: [{ id: 'draad' }, { id: 'spoel' }, { id: 'lorentz' }, { id: 'inductie' }, { id: 'deeltje' }, { id: 'flux' }, { id: 'inductiewet' }],
  dias: [
    { ld: 'draad', titel: 'Stroom maakt een veld', stap: true, punten: ['De veldlijnen zijn <b>cirkels</b> om de draad.', 'Rechterhand: duim met de stroom mee.', 'Je gekromde vingers wijzen het <b>veld</b> aan.'],
      beeld: b('draad', 'Een draad met stroom. De veldlijnen zijn cirkels om de draad.') },
    { ld: 'draad', titel: 'Net als een schroef', stap: true, punten: ['Draai met de klok mee: hij gaat <b>van je af</b>.', 'Zo horen stroom en veld bij elkaar.', 'In een tekening: een <b>punt</b> komt naar je toe, een <b>kruis</b> gaat van je af.'],
      beeld: b('draad', 'Een schroef draait met de klok mee en gaat van je af het hout in.', 'mv-schroef') },
    { ld: 'draad', titel: 'Hoe sterk is het veld?', lv: V, stap: true, punten: ['Magnetische veldsterkte <b>B</b>, in tesla (T).', 'Draad: <b>B = μ₀·I/(2π·r)</b>', 'Lange spoel: <b>B = μ₀·N·I/ℓ</b>', 'μ₀ = 1,257 · 10⁻⁶ H/m'],
      beeld: b('sterkte', 'Een spoel met stroom en een meter die de sterkte van het veld laat zien.') },
    { ld: 'draad', bankvraag: 'mv01' },

    { ld: 'spoel', titel: 'Van draad naar spoel', stap: true, punten: ['Alle windingen werken <b>samen</b>.', 'Binnenin is het veld sterk en bijna <b>homogeen</b>.', 'Vingers met de stroom mee: je duim wijst naar de <b>noordpool</b>.'],
      beeld: b('spoel', 'Een spoel met stroom. Binnenin lopen de veldlijnen evenwijdig, bij de noordpool komen ze naar buiten.') },
    { ld: 'spoel', titel: 'Zo maak je het veld sterker', stap: true, punten: ['Meer <b>stroom</b>.', 'Meer <b>windingen</b> op dezelfde lengte.', 'Een kern van <b>weekijzer</b>: die wordt zelf magnetisch.'],
      beeld: b('spoel', 'Een spoel met stroom en veldlijnen.') },
    { ld: 'spoel', bankvraag: 'bij18' },

    { ld: 'lorentz', titel: 'Kracht op een stroomdraad', stap: true, punten: ['In een magnetisch veld werkt de <b>lorentzkracht</b>.', 'Draad loodrecht op het veld: <b>F = B · I · ℓ</b>.', 'De kracht staat loodrecht op de stroom én op het veld.', 'Zo draait een elektromotor.'],
      beeld: b('kracht', 'Een draad met stroom hangt in een magnetisch veld en krijgt een kracht opzij.') },
    { ld: 'lorentz', titel: 'Welke kant op?', stap: true, punten: ['Strek je vingers langs de <b>stroom</b>.', 'Buig ze naar het <b>veld</b>.', 'Je duim wijst de <b>kracht</b> aan.', 'Keer je één van de twee om, dan keert de kracht om.'],
      beeld: b('richting', 'De stroom, het magnetische veld en de kracht staan loodrecht op elkaar.') },
    { ld: 'lorentz', titel: 'Zo reken je', stap: true, tekst: 'Van een draad zit 8,0 cm in een veld van 0,15 T. De stroom is 2,5 A.', som: [['ℓ = 0,080 m', '', 'Alleen het stuk in het veld.'], ['F = B · I · ℓ = 0,15 · 2,5 · 0,080', '', ''], ['F = 0,030 N', '', '']] },
    { ld: 'lorentz', bankvraag: 'mv09' },

    { ld: 'inductie', titel: 'Inductie', stap: true, punten: ['Het veld in een spoel <b>verandert</b>: er ontstaat een <b>inductiespanning</b>.', 'Magneet stil: geen spanning.', 'Sneller of meer windingen: hogere spanning.'],
      beeld: b('inductie', 'Een magneet beweegt een spoel in. De meter slaat alleen uit als de magneet beweegt.') },
    { ld: 'inductie', titel: 'De dynamo', stap: true, punten: ['Een spoel draait in een magnetisch veld.', 'Het veld door de spoel verandert steeds.', 'Er ontstaat <b>wisselspanning</b>.', 'Sneller draaien: hogere spanning én frequentie.'],
      beeld: b('dynamo', 'Een spoel draait rond in een magnetisch veld. De spanning gaat steeds op en neer.') },
    { ld: 'inductie', bankvraag: 'bij19' },

    { ld: 'deeltje', lv: V, titel: 'Een geladen deeltje buigt af', stap: true, punten: ['<b>F = B · q · v</b>', 'De kracht staat loodrecht op de snelheid.', 'Het deeltje gaat niet sneller, maar draait een <b>cirkel</b>.', '<b>r = m·v/(B·q)</b>'],
      beeld: b('deeltje', 'Een geladen deeltje maakt een cirkel in een magnetisch veld.') },
    { ld: 'deeltje', lv: V, titel: 'Een bal aan een touw', stap: true, punten: ['Het touw trekt naar het <b>midden</b>.', 'De bal blijft even snel.', 'De lorentzkracht doet hier hetzelfde.'],
      beeld: b('deeltje', 'Een bal draait rond aan een touw. Het touw trekt naar het midden, de bal blijft even snel.', 'mv-bal') },
    { ld: 'deeltje', lv: V, bankvraag: 'mv15' },

    { ld: 'flux', lv: V, titel: 'Magnetische flux', stap: true, punten: ['Hoeveel veld gaat er door een winding?', '<b>Φ = B · A · cos α</b>, in weber (Wb).', 'α: tussen het veld en de <b>normaal</b>.', 'Dwars op het veld: α = 0°, de grootste flux.'],
      beeld: b('flux', 'Een winding draait in een magnetisch veld. Het aantal veldlijnen erdoor verandert.') },
    { ld: 'flux', lv: V, titel: 'Een plank in de regen', stap: true, punten: ['Plat: <b>veel</b> druppels.', 'Scheef: minder.', 'Rechtop: geen.'],
      beeld: b('flux', 'Een plank in de regen. Plat vangt hij veel druppels, scheef minder en rechtop geen.', 'mv-regen') },
    { ld: 'flux', lv: V, bankvraag: 'mv21' },

    { ld: 'inductiewet', lv: V, titel: 'De inductiewet', stap: true, punten: ['<b>U = N · ΔΦ/Δt</b>', 'N keer de <b>steilheid</b> van het (Φ,t)-diagram.', 'De stroom werkt de verandering <b>tegen</b>: de wet van Lenz.'],
      beeld: b('wet', 'Een magneet beweegt door een spoel. Diagrammen tonen de flux en de inductiespanning.') },
    { ld: 'inductiewet', lv: V, titel: 'Een bad dat volloopt', stap: true, punten: ['Het gaat er niet om hoe <b>vol</b> het bad is.', 'Het gaat erom hoe <b>snel</b> het water stijgt.', 'Zo is het ook met flux en spanning.'],
      beeld: b('wet', 'Een bad vult zich snel of langzaam. De staaf laat zien hoe snel het water stijgt.', 'mv-bad') },
    { ld: 'inductiewet', lv: V, bankvraag: 'mv18' },
  ]
});
})();
