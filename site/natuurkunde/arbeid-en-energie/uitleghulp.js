/* Hulpteksten bij Uitleg van Arbeid en energie (gedeeld/uitleghulp.js, regels: LABSTIJL.md §7a). */
import './hulpbeelden.js';
const beeld = n => `<div data-uh-anim="${n}"></div>`;
export const HULP = {
  vervolg: [
    { naar: '../impuls-botsingen/index.html', tekst: 'Impuls en botsingen', waarom: 'Daar onderzoek je wat er bij een botsing gelijk blijft.' },
    { naar: '../trillingen/index.html', tekst: 'Trillingen', waarom: 'Daar zie je hoe energie bij een trilling heen en weer gaat.' },
    { naar: '../gravitatielab/index.html', tekst: 'Gravitatie', waarom: 'Daar reken je met energie ver van de aarde.' },
    { naar: '../../hoger-onderwijs/potentiele-energie/index.html', tekst: 'Potentiële energie en stabiliteit', waarom: 'Hoger onderwijs: arbeid als integraal en het energiediagram.' }
  ],
  'arbeid': { voorkennis: [{ naar: '../krachten/krachten-samenstellen.html', tekst: 'Krachten samenstellen', waarom: 'Daar leer je een schuine kracht ontbinden.' }], snap: `<p>Denk aan een koffer op wieltjes. Trek je schuin, dan helpt alleen een deel van je kracht vooruit. Trek je recht omhoog, dan komt de koffer niet vooruit. Hoe platter je trekt, hoe meer je kracht helpt.</p>${beeld('ae-koffer')}`,
    meer: '<p>Verandert de kracht onderweg, dan mag je niet zomaar F·s gebruiken. Maak dan een (F,s)-diagram. De oppervlakte onder de lijn is de arbeid. Loopt de kracht in de bewegingsrichting gelijkmatig op van nul tot 10 N over 2 m, dan geeft de driehoek 10 J.</p>' },
  'teken': { snap: '<p>Vraag je bij elke kracht af: helpt deze kracht de beweging, werkt hij tegen, of doet hij geen van beide?</p><ul><li>Helpt mee: positieve arbeid.</li><li>Werkt tegen: negatieve arbeid.</li><li>Staat er loodrecht op: geen arbeid.</li></ul>',
    meer: '<p>Draag je een zware tas over een vlakke weg, dan verrichten je armen in de natuurkunde geen arbeid op de tas. Je wordt wel moe: je spieren spannen steeds aan en zetten energie om in warmte.</p>' },
  'beweging': { voorkennis: [{ naar: '../kracht-en-beweging/index.html', tekst: 'Kracht, beweging en energie', waarom: 'Daar maak je kennis met arbeid en bewegingsenergie.' }], snap: '<ol><li>Bereken de bewegingsenergie: ½·m·v².</li><li>Die energie moet er helemaal uit.</li><li>Elke meter remmen haalt F joule weg.</li><li>Deel dus de energie door F.</li></ol> <p>Bij 600 joule en een constante remkracht van 200 newton is de remweg dus 3 meter.</p>',
    meer: '<p>Daarom maakt een kreukelzone zoveel uit. De energie bij een botsing staat vast. Is de afstand waarover je stopt tien keer zo groot, dan is de kracht tien keer zo klein.</p>' },
  'behoud': { snap: `<p>Denk aan munten in potjes. Boven zitten alle munten in het potje hoogte. Onderweg verhuizen ze naar het potje snelheid. Er komen geen munten bij en er verdwijnen er geen.</p>${beeld('ae-potjes')}`,
    meer: '<p>Je mag zelf kiezen waar de hoogte nul is. Alleen het verschil in hoogte telt. Kies liefst het laagste punt, dan heb je geen negatieve getallen.</p>' },
  'warmte': { snap: `<p>Bij wrijving is er een derde potje: warmte. Munten die daarin komen, krijg je niet meer terug. Tel je alle potjes op, dan klopt het totaal nog steeds.</p>${beeld('ae-potjes')}`,
    meer: '<p>De warmte zit in de rails, de wielen en de lucht. Die worden een klein beetje warmer. De deeltjes bewegen daar sneller, maar allemaal in willekeurige richtingen. Daarom kun je er geen karretje meer mee voortduwen.</p>' },
  'veer': { voorkennis: [{ naar: '../krachten/veren-krachtmeters.html', tekst: 'Veren en krachtmeters', waarom: 'Daar zie je hoe de kracht van een veer groeit als je hem uitrekt.' }], snap: `<p>De eerste centimeter gaat makkelijk, de laatste is zwaar. De kracht loopt op van nul tot F. Gemiddeld duw je met de helft van F. Daarom staat er ½ in de formule.</p>${beeld('ae-veer')}`,
    meer: '<p>Druk je een veer twee keer zo ver in, dan zit er vier keer zoveel energie in. Het karretje gaat dan twee keer zo snel, want in de bewegingsenergie staat v ook in het kwadraat. De formule geldt zolang de veer niet blijvend vervormt.</p>' },
  'vermogen': { snap: `<p>Twee liften tillen dezelfde doos even hoog. Ze verrichten evenveel arbeid. De snelste heeft het grootste vermogen. Doet de ene lift er half zo lang over, dan levert hij twee keer zoveel nuttig vermogen.</p>${beeld('ae-dozen')}`,
    meer: '<p>Van P = W/t naar P = F·v: de arbeid is F·s. Deel je door t, dan krijg je F·s/t. En s/t is de snelheid. Het vermogen van auto’s staat soms in pk. Eén pk is ongeveer 735 W.</p>' },
  'top': { snap: '<p>Steek bij het fietsen je hand uit. Bij 10 km/h voel je weinig. Bij 30 km/h duwt de lucht veel harder. Je moet dan harder trappen én je doet elke seconde meer meters. Dat telt dubbel op.</p>',
    meer: '<p>De luchtweerstand is ongeveer evenredig met v². Het vermogen dat daarvoor nodig is, is dus evenredig met v³. Voor twee keer zo snel heb je dan bijna acht keer zoveel vermogen nodig.</p>' },
  'worp': { voorkennis: [{ naar: '../bewegingslab/index.html', tekst: 'Bewegingsdiagrammen', waarom: 'Daar kijk je eerst naar een constante snelheid en naar vallen.' }], snap: `<p>Laat één bal vallen en rol tegelijk een andere van de tafel. Kijk alleen naar de hoogte: ze zijn steeds even hoog. Opzij gaan verandert niets aan het vallen.</p>${beeld('ae-samen')}`,
    meer: '<p>De baan is een halve parabool. Vul t = x/v in bij h = ½·g·t² en je krijgt h = g·x²/(2·v²). De hoogte hangt dus af van het kwadraat van x.</p>' },
  'kogel': { snap: `<p>Doe het in twee stappen. Omhoog en omlaag gaat net als bij een bal die je recht omhoog gooit. Vooruit gaat de bal steeds even snel. De tijd is voor allebei hetzelfde.</p>${beeld('ae-samen')}`,
    meer: '<p>In het echt is er luchtweerstand. De baan is dan niet symmetrisch: de bal valt steiler dan hij omhoogging. Je komt dan het verst met een hoek die kleiner is dan 45°.</p>' }
};
