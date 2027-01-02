/* Presentatie Reactiesnelheid (havo/vwo) (scheikunde). Leerdoelen en vragen komen uit de vragenbank, de bewegende beelden uit het lab.
   Hier staat alleen de korte tekst voor op het bord. Uitleg over de opbouw: LEESMIJ.txt, onder "Uit het lab en de vragenbank". */
(function () {
var b = function (stap, alt, hulp, deel) { return { lab: '../scheikunde/reactiesnelheid/vwo.html', stap: stap, alt: alt, hulp: hulp, deel: deel || (hulp ? undefined : '#stage,#legenda'), niveau: 'havo' }; };
PRESENTATIELAB.add({
  id: 'reactiesnelheid-vwo', vak: 'scheikunde', titel: 'Reactiesnelheid (havo/vwo)', jaren: [4, 5], bank: 'reactiesnelheid-vwo', toets: 'reactiesnelheid-vwo',
  lab: ['../scheikunde/reactiesnelheid/vwo.html?tab=oefen', 'Oefen bij Reactiesnelheid'],
  omschrijving: 'Snelheid uitrekenen, botsende deeltjes, activeringsenergie en de energieverdeling. Met het bewegende deeltjesvat uit het lab.',
  niveaus: [['havo','havo/vwo','havo']],
  leerdoelen: [{ id: 'snelheid' }, { id: 'botsing' }, { id: 'factoren' }, { id: 'verdeling' }],
  dias: [
    { ld: 'snelheid', titel: 'Wat is reactiesnelheid?', stap: true, punten: ['Hoeveel <b>mol</b> per <b>liter</b> per <b>seconde</b>', 'Eenheid: mol L⁻¹ s⁻¹', '[I₂] daalt, [HI] stijgt.'],
      beeld: b('rh-wat', 'Een vat met waterstof, jood en waterstofjodide.') },
    { ld: 'snelheid', titel: 'Gemiddelde snelheid', stap: true, punten: ['De accu gaat in 2 uur van 80 naar 50 %.', '30 : 2 = <b>15 % per uur</b>', 'Net zo: <b>s = Δ[stof] : Δt</b>', 'Beginstof: zet er een min voor.'],
      beeld: b('rh-gemiddeld', 'De accu van een telefoon gaat in twee uur van 80 naar 50 procent.', 'rh-accu') },
    { ld: 'snelheid', titel: 'Let op de coëfficiënten', stap: true, punten: ['H₂ + I₂ → 2 HI', '3 I₂ minder, <b>6</b> HI meer', 'HI ontstaat dus <b>twee keer</b> zo snel.'],
      beeld: b('rh-gemiddeld', 'Drie moleculen I₂ en drie moleculen H₂ worden samen zes moleculen HI.', 'rh-twee') },
    { ld: 'snelheid', titel: 'Snelheid op één moment', stap: true, punten: ['Teken de <b>raaklijn</b>.', 'De helling is de snelheid.', 'Steiler is sneller.'],
      beeld: b('rh-neemt-af', 'Een dalende grafiek met een lijn tussen twee punten. De punten komen steeds dichter bij elkaar.', 'rh-raaklijn') },
    { ld: 'snelheid', titel: 'Steeds langzamer', stap: true, punten: ['De beginstoffen raken <b>op</b>.', 'Dan zijn er minder botsingen.', 'Net als eieren zoeken: de laatste duren het langst.'],
      beeld: b('rh-neemt-af', 'In een tuin liggen zestien paaseieren. Elke minuut vind je er minder.', 'rh-eieren') },
    { ld: 'snelheid', bankvraag: 'rs04' },
    { ld: 'botsing', titel: 'Botsende deeltjes', stap: true, punten: ['Deeltjes reageren alleen als ze <b>botsen</b>.', 'De meeste botsingen doen <b>niets</b>.', 'Genoeg energie? Dan is de botsing <b>effectief</b>.'],
      beeld: b('rh-botsen', 'Een vat met bewegende moleculen. Bij een effectieve botsing verschijnt een geel kringetje.') },
    { ld: 'botsing', titel: 'Ook de stand telt', stap: true, punten: ['Een sleutel past maar op <b>één</b> manier.', 'Moleculen moeten elkaar goed raken.'],
      beeld: b('rh-botsen', 'Een sleutel en een slot. Verkeerd om past hij niet, goed om gaat het slot open.', 'rh-sleutel') },
    { ld: 'botsing', titel: 'Over het hek', stap: true, punten: ['De <b>activeringsenergie Eₐ</b> is het hek.', 'Alleen ballen met genoeg energie komen eroverheen.'],
      beeld: b('rh-ea', 'Acht ballen vliegen naar een hek. Twee komen er overheen.', 'rh-hek') },
    { ld: 'botsing', bankvraag: 'bij2' },
    { ld: 'factoren', titel: 'Concentratie hoger', stap: true, punten: ['Meer deeltjes per liter', 'Meer <b>botsingen per seconde</b>', 'Het deel dat effectief is, blijft gelijk.'],
      beeld: b('rh-conc', 'Een vat met meer deeltjes. De reactie gaat sneller.') },
    { ld: 'factoren', titel: 'Verdelingsgraad', stap: true, punten: ['Alleen deeltjes aan het <b>oppervlak</b> botsen.', 'Kleiner snijden geeft meer oppervlak.', 'Poeder reageert sneller.'],
      beeld: b('rh-verdeling', 'Een blokje zink wordt in 8 en daarna in 64 blokjes gesneden. Het oppervlak groeit.', 'rh-oppervlak') },
    { ld: 'factoren', titel: 'In het echt', stap: true, punten: ['Bruistablet in stukjes en als poeder', 'Poeder bruist het <b>hardst</b>.', 'De hoeveelheid gas is gelijk.'],
      foto: { src: '../img/proefopstellingen/fotos/reactiesnelheid-bruistablet-stukjes-poeder.webp', w: 880, h: 1280, alt: 'Bruistablet in stukjes en als poeder bij een proef over reactiesnelheid.', bron: 'Beeld: afbeeldingenbank van Oefenlab' } },
    { ld: 'factoren', bankvraag: 'rs12' },
    { ld: 'verdeling', titel: 'Temperatuur hoger', stap: true, punten: ['De ballen vliegen <b>hoger</b>.', 'Nu komen er meer over hetzelfde hek.'],
      beeld: b('rh-temp', 'Acht ballen gaan bij een hogere temperatuur hoger. Er komen er meer over hetzelfde hek.', 'rh-warm') },
    { ld: 'verdeling', titel: 'Waarom zo veel sneller?', stap: true, punten: ['10 graden erbij: maar 2 % meer botsingen', 'Het deel met genoeg energie wordt ongeveer <b>twee keer</b> zo groot.', 'Dat tweede effect is het grootst.'],
      beeld: b('rh-temp', 'Twee staven. Het aantal botsingen groeit nauwelijks, het deel met genoeg energie verdubbelt.', 'rh-winst') },
    { ld: 'verdeling', titel: 'Een katalysator', stap: true, punten: ['Het <b>hek</b> wordt lager.', 'De energie van de deeltjes verandert <b>niet</b>.', 'De katalysator raakt niet op.'],
      beeld: b('rh-kat', 'Acht ballen gaan even hoog, maar het hek wordt lager. Er komen er meer overheen.', 'rh-laag') },
    { ld: 'verdeling', titel: 'In de grafiek', stap: true, punten: ['Oppervlak rechts van Eₐ: <b>effectieve</b> botsingen', 'Hogere T: de <b>kromme</b> schuift naar rechts.', 'Katalysator: de <b>lijn van Eₐ</b> schuift naar links.'],
      beeld: b('rh-kat', 'De energieverdeling van de deeltjes met de lijn van de activeringsenergie.', '', '#graf') },
    { ld: 'verdeling', bankvraag: 'rs15' },
  ]
});
})();
