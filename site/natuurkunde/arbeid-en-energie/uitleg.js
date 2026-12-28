/* Arbeid en energie – stap voor stap. De beelden komen uit beeld.js, de getallen uit kern.js. */
export const WALK = [
  {id: 'arbeid', t: 'Wat is arbeid?', p: 'Een kracht verricht <b>arbeid</b> als iets door die kracht verplaatst. De formule is <b>W = F·s·cos α</b>, met W in joule. De hoek α zit tussen de kracht en de verplaatsing. Alleen het deel van de kracht langs de beweging telt mee: F·cos α.',
    b: {scene: 'slee', F: 80, hoek: 30, Fw: 0, s: 10}, zie: 'Van de 80 N werkt er 69 N langs de grond. Over 10 m is dat 693 J.'},
  {id: 'teken', t: 'Positief, negatief of nul', p: 'Trek je in de richting van de beweging, dan is de arbeid <b>positief</b>. De weerstand wijst tegen de beweging in. Die arbeid is <b>negatief</b>: er wordt energie omgezet in warmte. Een kracht loodrecht op de beweging verricht <b>geen arbeid</b>.',
    b: {scene: 'slee', F: 80, hoek: 30, Fw: 40, s: 10}, zie: 'De trekkracht levert 693 J. Daarvan wordt 400 J warmte. De rest wordt bewegingsenergie.'},
  {id: 'beweging', t: 'Arbeid verandert de snelheid', p: 'De arbeid van alle krachten samen is de verandering van de <b>bewegingsenergie</b>: <b>E_k = ½·m·v²</b>. Bij remmen zet de remkracht alle bewegingsenergie om in warmte. Dan geldt <b>F·s = ½·m·v²</b>. Rijd je twee keer zo snel, dan is de remweg vier keer zo lang.',
    b: {scene: 'rem', m: 1000, v: 20, F: 5000}, zie: '200 kJ gedeeld door 5 kN geeft een remweg van 40 m.'},
  {id: 'behoud', t: 'Energie gaat niet verloren', p: 'Een karretje op een heuvel heeft <b>zwaarte-energie</b>: <b>E_z = m·g·h</b>. Rijdt het naar beneden, dan wordt dat bewegingsenergie. Zonder wrijving blijft de som gelijk. Dat is de wet van <b>behoud van energie</b>. Onderaan geldt dan <b>v = √(2·g·h)</b>. De massa valt weg.',
    b: {scene: 'heuvel', h1: 20, h2: 11, m: 250, Fw: 0}, zie: 'Beneden is alles bewegingsenergie. Op de tweede heuvel komt er weer zwaarte-energie bij.'},
  {id: 'warmte', t: 'Met wrijving ontstaat warmte', p: 'In het echt is er altijd wrijving. Een deel van de energie wordt <b>warmte</b>: <b>Q = Fw·s</b>. De som van zwaarte-energie, bewegingsenergie en warmte blijft gelijk. Er blijft minder over voor de beweging. Een karretje komt daarom nooit hoger dan waar het begon.',
    b: {scene: 'heuvel', h1: 20, h2: 18, m: 250, Fw: 300}, zie: 'De warmte neemt steeds toe. Er is te weinig energie over voor de tweede heuvel.'},
  {id: 'veer', t: 'Energie in een veer', p: 'Hoe verder je een veer indrukt, hoe harder je moet duwen: <b>F = C·u</b>. Daarin is C de <b>veerconstante</b> in N/m en u de indrukking of uitrekking in m. In het (F,u)-diagram is de arbeid de oppervlakte van een driehoek. De <b>veerenergie</b> is dus <b>E_v = ½·C·u²</b>.',
    b: {scene: 'veer', C: 400, u: .1, m: .2}, zie: '½ · 400 · 0,10² = 2 J. Het karretje van 0,2 kg krijgt daarmee 4,47 m/s.'},
  {id: 'vermogen', t: 'Vermogen: arbeid per seconde', p: 'Het <b>vermogen</b> zegt hoeveel arbeid er per seconde wordt verricht: <b>P = W/t</b>, in watt. Rijdt iets met een snelheid v, dan is de arbeid in één seconde F·v. Dus ook <b>P = F·v</b>. Bij een constante snelheid is de motorkracht even groot als de weerstand.',
    b: {scene: 'auto', v: 20, Fw: 400}, zie: '400 N · 20 m/s = 8000 W = 8 kW.'},
  {id: 'top', t: 'De topsnelheid', p: 'Rijd je harder, dan wordt de luchtweerstand veel groter. Het nodige vermogen stijgt daardoor nog sneller. De <b>topsnelheid</b> is de snelheid waarbij de motor zijn hele vermogen nodig heeft om de weerstand te overwinnen.',
    b: {scene: 'auto', v: 35, lijn: true, P: 6e4}, zie: 'Bij 60 kW is de topsnelheid van deze auto ongeveer 49 m/s.'},
  {id: 'worp', t: 'Een horizontale worp', min: 'vwo', p: 'Een bal rolt van een tafel. Bekijk de beweging in twee richtingen apart. <b>Horizontaal</b> werkt er geen kracht: x = v·t. <b>Verticaal</b> is het een vrije val: h = ½·g·t². De valtijd hangt alleen af van de hoogte. Een bal die je laat vallen, komt dus tegelijk op de grond.',
    b: {scene: 'worp', v: 4, hoek: 0, h: 1.8}, zie: 'De blauwe pijl blijft gelijk. De groene pijl wordt steeds langer.'},
  {id: 'kogel', t: 'De kogelbaan', min: 'vwo', p: 'Gooi je schuin omhoog, dan splits je de beginsnelheid: <b>v_x = v·cos α</b> en <b>v_y = v·sin α</b>. In het hoogste punt is v_y nul, maar v_x niet. De hoogte volgt uit v_y² = 2·g·h. Zonder luchtweerstand kom je op vlakke grond het verst bij 45°.',
    b: {scene: 'worp', v: 15, hoek: 50, h: 0}, zie: 'De bal komt 6,73 m hoog. Boven is de groene pijl verdwenen.'}
];
