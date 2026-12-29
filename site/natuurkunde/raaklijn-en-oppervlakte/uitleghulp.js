/* Hulpteksten bij Uitleg van Raaklijn en oppervlakte (gedeeld/uitleghulp.js, regels: LABSTIJL.md §7a). */
import './hulpbeelden.js';
const beeld = n => `<div data-uh-anim="${n}"></div>`;
export const HULP = {
  vervolg: [
    { naar: '../videometen/index.html', tekst: 'Videometen', waarom: 'Daar maak je zulke diagrammen van je eigen filmpje.' },
    { naar: '../arbeid-en-energie/index.html', tekst: 'Arbeid en energie', waarom: 'Daar kijk je naar de energie bij een beweging.' },
    { naar: '../../wiskunde/differentieren.html', tekst: 'Differentiëren', waarom: 'Daar bereken je de helling van een raaklijn met een formule.' }
  ],
  'steil': { voorkennis: [{ naar: '../bewegingslab/index.html', tekst: 'Bewegingsdiagrammen', waarom: 'Daar leer je eerst een (s,t)-diagram lezen.' }], snap: '<p>Kijk naar één stap van een seconde op de tijdas. Hoeveel meter gaat de lijn in die seconde omhoog? Dat getal is de snelheid. Gaat hij 12 meter omhoog, dan is de snelheid 12 m/s.</p>',
    meer: '<p>Gaat de lijn omlaag, dan rijdt de auto terug. Bij afstand kan dat niet, want een afstand wordt nooit kleiner. Dan staat er plaats of positie langs de as: het (x,t)-diagram.</p>' },
  'gemiddeld': { snap: '<ol><li>Lees s af op het eerste moment.</li><li>Lees s af op het tweede moment.</li><li>Trek de twee waarden van elkaar af: Δs.</li><li>Deel door het verschil in tijd: Δt.</li></ol><p>Deel dus niet zomaar s door t. Dat mag alleen als je bij nul begint.</p>',
    meer: '<p>Bij trajectcontrole op de snelweg gebeurt dit ook. Een camera legt vast wanneer je het traject oprijdt en een tweede wanneer je eraf gaat. Zo kennen ze Δs en Δt en dus je gemiddelde snelheid.</p>' },
  'raaklijn': { snap: `<p>Denk aan een karretje op een heuvel. Leg een plank onder de wielen. De plank staat precies zo schuin als de heuvel op die plek. Zo ligt ook een raaklijn tegen de kromme lijn.</p>${beeld('ro-heuvel')}`,
    meer: '<p>In de wiskunde heet de steilheid van de raaklijn de <b>afgeleide</b>. Snelheid is de afgeleide van de plaats naar de tijd. Je kunt een raaklijn ook met een spiegeltje tekenen: zet het dwars op de lijn en draai tot de lijn zonder knik doorloopt in het spiegelbeeld.</p>' },
  'mee': { snap: `<p>Volg de plank onder het karretje. Onderaan ligt hij vlak, halverwege staat hij het schuinst en bovenaan ligt hij weer vlak. Zo gaat het ook met de snelheid van een auto die optrekt en weer remt.</p>${beeld('ro-heuvel')}`,
    meer: '<p>Het moment waarop de lijn het steilst is, is het moment met de hoogste snelheid. Daar gaat de lijn van steeds steiler over in steeds vlakker. In de wiskunde heet dat een buigpunt.</p>' },
  'oppervlakte': { snap: `<p>Leg voor elke seconde een stapel tegels neer. De stapel is zo hoog als de snelheid. Elke tegel is 1 meter. Alle tegels samen zijn de afstand.</p>${beeld('ro-tegels')}`,
    meer: '<p>Let op de eenheden: m/s keer s is m. Zo zie je dat de oppervlakte een afstand is en geen gewone oppervlakte in m². In de wiskunde heet dit integreren.</p>' },
  'hokjes': { snap: '<ol><li>Bepaal hoeveel meter één hokje waard is.</li><li>Tel de hele hokjes onder de lijn.</li><li>Neem twee halve hokjes samen als één heel hokje.</li><li>Vermenigvuldig met de waarde van één hokje.</li></ol>',
    meer: '<p>Kleinere hokjes geven een nauwkeuriger antwoord. Een computer doet het ook zo: hij deelt de tijd in heel kleine stapjes en telt duizenden smalle strookjes op.</p>' },
  'versnelling': { voorkennis: [{ naar: '../kracht-en-beweging/index.html', tekst: 'Kracht, beweging en energie', waarom: 'Daar zie je hoe een kracht een versnelling geeft.' }], snap: '<p>Een versnelling van 2 m/s² betekent: elke seconde komt er 2 m/s bij. Na één seconde ga je 2 m/s, na twee seconden 4 m/s en na drie seconden 6 m/s. In het diagram gaat de lijn dan elke seconde 2 hokjes van 1 m/s omhoog.</p>',
    meer: '<p>Het minteken zegt alleen iets over de richting. Rijd je achteruit en ga je steeds sneller, dan is de versnelling ook negatief. Kijk dus altijd eerst welke kant je positief noemt.</p>' },
  'lucht': { snap: '<p>Steek je hand uit het raam van een auto. Hoe harder je rijdt, hoe harder de lucht duwt. Bij een parachutist is dat ook zo. Op een gegeven moment duwt de lucht net zo hard omhoog als de zwaartekracht omlaag trekt. De snelheid verandert dan niet meer.</p>',
    meer: '<p>Aan het begin is er nog geen luchtweerstand. De raaklijn op t = 0 s zou bij een echte sprong dus een versnelling van 9,81 m/s² geven. In dit lab is een eenvoudiger model gebruikt, waarin de weerstand evenredig is met de snelheid.</p>' },
  'samen': { snap: '<p>Werk in stukken. Zoek eerst in het bovenste diagram de rechte stukken: daar is de snelheid constant en is de lijn onder vlak. Zoek dan de kromme stukken. Wordt de lijn steiler, dan gaat de lijn onder omhoog. Wordt hij vlakker, dan gaat de lijn onder omlaag.</p>',
    meer: '<p>Je kunt nog een stap verder gaan. De steilheid van het (v,t)-diagram geeft het (a,t)-diagram. De oppervlakte onder het (a,t)-diagram is de verandering van de snelheid.</p>' },
  'formules': { snap: `<p>Onthoud alleen de driehoek. De basis is de tijd en de hoogte is de eindsnelheid. De oppervlakte is ½ · basis · hoogte = ½ · t · a·t. Zo kom je zelf op ½·a·t².</p>${beeld('ro-tegels')}`,
    meer: '<p>Rijd je al voordat je versnelt, dan staat de driehoek op een rechthoek. De afstand is dan s = v₀·t + ½·a·t². Rijd je twee keer zo snel en rem je even hard, dan is de remweg vier keer zo lang: de driehoek is twee keer zo hoog én twee keer zo breed.</p>' },
  'film': { snap: `<p>Leg de stok van 1 meter in gedachten naast de beweging. Hoe vaak past hij erin? Zo reken je pixels om naar meters. Meet je voor de stok 40 pixels, dan stelt een verplaatsing van 60 pixels dus 1,5 meter voor.</p>${beeld('ro-schaal')}`,
    meer: '<p>Staat de stok dichter bij de camera dan de bal, dan lijkt de stok te groot en komt je snelheid te laag uit. Beweegt iets snel, kies dan een camera met meer beeldjes per seconde. In het onderdeel <a href="../videometen/index.html">Videometen</a> meet je in je eigen filmpje.</p>' }
};
