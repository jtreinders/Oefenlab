/* Presentatie Impuls en botsingen (natuurkunde, havo/vwo). Leerdoelen en vragen komen uit de vragenbank, de bewegende beelden uit het lab.
   Hier staat alleen de korte tekst voor op het bord. Uitleg over de opbouw: LEESMIJ.txt, onder "Uit het lab en de vragenbank". */
(function () {
var b = function (stap, alt, hulp) { return { lab: '../natuurkunde/impuls-botsingen/index.html', stap: stap, alt: alt, hulp: hulp }; };
PRESENTATIELAB.add({
  id: 'impuls-botsingen', vak: 'natuurkunde', titel: 'Impuls en botsingen', jaren: [4, 5, 6], bank: 'impuls-botsingen', toets: 'impuls-botsingen',
  lab: ['../natuurkunde/impuls-botsingen/index.html?tab=oefen', 'Oefen bij Impuls en botsingen'],
  omschrijving: 'Impuls, botsen, afstoten, de stoot en de ballistische slinger. Met de bewegende beelden uit het lab.',
  niveaus: [['havo', 'havo', 'havo'], ['vwo', 'vwo', 'vwo']],
  leerdoelen: [{ id: 'impuls' }, { id: 'samen' }, { id: 'uiteen' }, { id: 'stoot' }, { id: 'elastisch' }, { id: 'combineren' }],
  dias: [
    { ld: 'impuls', titel: 'Massa maal snelheid', stap: true, punten: ['Alles wat beweegt, heeft <b>impuls</b>.', '<b>p = m · v</b>, in kg m/s.', 'Zwaar en langzaam kan evenveel zijn als licht en snel.'],
      beeld: b('im-mv', 'Een winkelwagen gaat langzaam maar is zwaar. Een kogeltje gaat snel maar is licht.', 'im-winkelwagen') },
    { ld: 'impuls', titel: 'Impuls heeft een richting', stap: true, punten: ['Kies zelf: naar rechts is <b>plus</b>.', 'Naar links is dan <b>min</b>.', 'Tel de impulsen op <b>met hun teken</b>.'],
      beeld: b('im-totaal', 'Twee karretjes rijden naar elkaar toe. De ene impulspijl wijst naar rechts, de andere naar links.') },
    { ld: 'impuls', bankvraag: 'bij1' },

    { ld: 'samen', titel: 'Behoud van impuls', stap: true, punten: ['Bij een botsing duwen A en B <b>even hard</b> en <b>even lang</b>.', 'Wat A verliest, krijgt B.', 'De <b>totale impuls</b> blijft gelijk.'],
      beeld: b('bo-behoud', 'Karretje A botst op karretje B. Blokjes impuls gaan van A naar B.', 'overboeking') },
    { ld: 'samen', titel: 'Samen verder', stap: true, punten: ['Ze blijven aan elkaar zitten.', '<b>m<sub>A</sub>·v<sub>A</sub> + m<sub>B</sub>·v<sub>B</sub> = (m<sub>A</sub> + m<sub>B</sub>)·u</b>', 'u is de snelheid <b>na</b> de botsing.'],
      beeld: b('bo-samen', 'Een karretje botst op een stilstaand karretje. Ze rijden samen langzamer verder.') },
    { ld: 'samen', titel: 'Zo reken je', stap: true, tekst: 'Een winkelwagen (20 kg, 1,5 m/s) rijdt tegen een stilstaande wagen van 10 kg. Ze haken in elkaar.', som: [['p vóór = 20 · 1,5 + 10 · 0 = 30 kg m/s', '', 'De tweede wagen stond stil.'], ['(20 + 10) · u = 30', '', 'Impuls na is impuls vóór.'], ['u = 30/30 = 1,0 m/s', '', 'Langzamer, want er beweegt meer massa.']] },
    { ld: 'samen', bankvraag: 'bij4' },

    { ld: 'uiteen', titel: 'Uit elkaar', stap: true, punten: ['Eerst staat alles stil: de impuls is <b>nul</b>.', 'Daarna is de totale impuls <b>nog steeds nul</b>.', '<b>m<sub>A</sub>·v<sub>A</sub> = −m<sub>B</sub>·v<sub>B</sub></b>'],
      beeld: b('ue-stilstand', 'Twee karretjes met een veer ertussen gaan na het loslaten uit elkaar.') },
    { ld: 'uiteen', titel: 'Wie gaat het snelst?', stap: true, punten: ['De impulsen zijn even groot.', 'De <b>lichtste</b> krijgt dus de grootste snelheid.', '2 × zo licht: 2 × zo snel.'],
      beeld: b('ue-ongelijk', 'Twee mensen op skateboards duwen elkaar weg. De lichtste gaat twee keer zo snel.', 'im-skateboards') },
    { ld: 'uiteen', titel: 'Terugslag', stap: true, punten: ['Kogel naar voren, kanon naar <b>achteren</b>.', 'Een raket duwt <b>gas</b> naar achteren.', 'Daarvoor is geen lucht nodig.'],
      beeld: b('ue-terugslag', 'Een raket stoot gas naar achteren uit en gaat zelf naar voren.', 'im-raket') },
    { ld: 'uiteen', bankvraag: 'bij6' },

    { ld: 'stoot', titel: 'Kracht maal tijd', stap: true, punten: ['Een kracht die even werkt, verandert de impuls.', '<b>F · Δt = Δp</b>: de <b>stoot</b>, in N s.', 'Kort en hard, of lang en zacht: dat kan dezelfde stoot zijn.'],
      beeld: b('st-ft', 'Een racket duwt heel kort tegen een tennisbal. De impuls van de bal verandert.', 'im-racket') },
    { ld: 'stoot', titel: 'De oppervlakte telt', stap: true, punten: ['De kracht verandert tijdens de klap.', 'De <b>oppervlakte</b> onder het (F,t)-diagram is Δp.', 'De gemiddelde kracht geeft dezelfde oppervlakte.'],
      beeld: b('st-oppervlakte', 'Een grafiek van kracht en tijd met een bult. De bult wordt platgestreken tot een rechthoek met dezelfde oppervlakte.', 'platstrijken') },
    { ld: 'stoot', titel: 'Waarom helpt een airbag?', stap: true, punten: ['Je moet stoppen: <b>Δp ligt vast</b>.', 'De airbag maakt Δt <b>groter</b>.', 'Dus wordt de kracht <b>kleiner</b>.', 'Zo werken ook een helm en een kreukelzone.'],
      beeld: b('st-airbag', 'De remtijd wordt steeds langer. De bult in de grafiek wordt lager en breder, met dezelfde oppervlakte.', 'breder-en-lager') },
    { ld: 'stoot', titel: 'Terugkaatsen', stap: true, punten: ['De snelheid keert om.', 'Δp = m · (v<sub>heen</sub> + v<sub>terug</sub>)', 'Dat is <b>meer</b> dan bij alleen stoppen.'],
      beeld: b('st-terugkaatsen', 'Een bal kaatst terug. De snelheid gaat van plus naar min.', 'im-stoppen-terug') },
    { ld: 'stoot', bankvraag: 'bij15' },

    { ld: 'elastisch', titel: 'Elastisch botsen', stap: true, punten: ['Ook de <b>bewegingsenergie</b> blijft gelijk.', 'Bijna zo bij stalen kogels of een veer.', 'Even zwaar? Dan <b>ruilen</b> ze van snelheid.'],
      beeld: b('bo-veer', 'Twee gelijke karretjes met een veer ertussen. Na de botsing staat A stil en rijdt B verder.') },
    { ld: 'elastisch', titel: 'Niet elastisch', stap: true, punten: ['Een deel van de bewegingsenergie wordt <b>warmte</b> en <b>vervorming</b>.', 'Bij samen verder gaat er het meest verloren.', 'De impuls blijft <b>wel</b> behouden.'],
      beeld: b('en-niet-elastisch', 'De impuls blijft gelijk, maar de staaf van de bewegingsenergie wordt korter.', 'im-lekken') },
    { ld: 'elastisch', titel: 'De wieg van Newton', stap: true, punten: ['Eén kogel los: er schiet er één weg.', 'Twee los: er schieten er <b>twee</b> weg.', 'Alleen dan kloppen impuls <b>én</b> energie.'],
      beeld: b('en-wieg', 'Een wieg van Newton. Een kogel valt tegen de rij en aan de andere kant schiet er een weg.') },
    { ld: 'elastisch', bankvraag: 'bij9' },

    { ld: 'combineren', titel: 'De ballistische slinger', stap: true, punten: ['Inslag: <b>impulsbehoud</b>. Veel energie gaat verloren.', 'Omhoog zwaaien: <b>energiebehoud</b>.', 'Uit de hoogte vind je de snelheid van de kogel.'],
      beeld: b('en-slinger', 'Een kogel schiet in een hangend blok. Het blok zwaait met de kogel omhoog.', 'im-ballistisch') },
    { ld: 'combineren', titel: 'Zo reken je', stap: true, tekst: 'Een kogel (10 g) schiet in een blok van 0,99 kg. Het blok zwaait 0,20 m omhoog. Hoe snel was de kogel?', som: [['½·m·u² = m·g·h → u = √(2·g·h)', '', 'Begin bij het einde: energiebehoud.'], ['u = √(2 · 9,81 · 0,20) = 1,98 m/s', '', 'Snelheid net na de inslag.'], ['0,010 · v = 1,00 · 1,98', '', 'Nu impulsbehoud bij de inslag.'], ['v = 2,0 · 10² m/s', '', '']] },
    { ld: 'combineren', titel: 'Schuin botsen', stap: true, punten: ['Impuls is een <b>vector</b>.', 'Leg de pijlen kop aan staart.', 'Samen zijn ze gelijk aan de pijl van <b>vóór</b> de botsing.', 'x en y mag je apart optellen.'],
      beeld: b('td-vector', 'Een witte bal raakt een gele bal schuin. De twee impulspijlen vormen samen de pijl van voor de botsing.', 'kop-aan-staart') },
    { ld: 'combineren', bankvraag: 'ib17' },
  ]
});
})();
