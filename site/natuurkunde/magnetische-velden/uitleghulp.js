/* Hulpteksten bij Uitleg van Magnetische velden (gedeeld/uitleghulp.js, regels: LABSTIJL.md §7a). */
import './hulpbeelden.js';
const beeld = n => `<div data-uh-anim="${n}"></div>`;
export const HULP = {
  vervolg: [
    { naar: '../elektriciteitsnetlab/index.html', tekst: 'Stroomnet en transformator', waarom: 'Daar zie je hoe een transformator inductie gebruikt.' },
    { naar: '../../techniek/elektromotorlab/index.html', tekst: 'Elektromotoren', waarom: 'Daar zie je hoe de kracht op een spoel een motor laat draaien.' },
    { naar: '../kern-deeltjesprocessen/index.html', tekst: 'Kern- en deeltjesprocessen', waarom: 'Voor vwo: daar herken je deeltjes aan hun baan in een magneetveld.' }
  ],
  'draad': { voorkennis: [{ naar: '../magnetismelab/index.html', tekst: 'Magnetisme', waarom: 'Daar zie je het veld van een magneet en van een spoel.' }], snap: `<p>Denk aan een schroef. Draai je hem rond, dan gaat hij vooruit. Vooruit en rond horen bij elkaar. Zo horen ook de stroom (vooruit) en het veld (rond) bij elkaar.</p>${beeld('mv-schroef')}`,
    meer: '<p>De veldlijnen hebben geen begin en geen eind. Bij een elektrisch veld is dat anders: daar beginnen de lijnen op een plus en eindigen ze op een min. Losse magnetische polen heeft nog nooit iemand gevonden.</p>' },
  'spoel': { snap: '<p>Kijk naar één winding. Vooraan gaat de stroom omhoog en achteraan omlaag. Allebei maken ze binnen in de winding een veld dezelfde kant op. Zet je veel windingen naast elkaar, dan tel je al die velden op.</p>',
    meer: '<p>Van buiten lijkt het veld van een spoel precies op dat van een staafmagneet. Het grote verschil: een spoel kun je uitzetten. Een ijzeren kern maakt het veld honderden keren sterker, omdat het ijzer zelf magnetisch wordt.</p>' },
  'sterkte': { snap: '<p>Bij een draad: twee keer zo ver weg is twee keer zo zwak. Dat is anders dan bij een puntlading, waar het vier keer zo zwak wordt.</p><p>Bij een spoel telt hoe dicht de windingen op elkaar zitten. 400 windingen op 20 cm is net zo sterk als 200 windingen op 10 cm.</p>',
    meer: '<p>De formule voor de spoel geldt binnenin, als hij veel langer is dan breed. Aan de uiteinden is het veld ongeveer half zo sterk. Een MRI-scanner haalt met een supergeleidende spoel 1,5 tot 3 T.</p>' },
  'kracht': { snap: '<p>Een stroomdraad maakt zelf ook een veld. Aan de ene kant van de draad werken de twee velden samen. Aan de andere kant werken ze elkaar tegen. De draad wordt van de sterke kant naar de zwakke kant geduwd.</p>',
    meer: '<p>Loopt de draad evenwijdig aan het veld, dan is de kracht nul. Staat hij schuin, dan telt alleen het deel dat loodrecht op het veld staat. In een luidspreker duwt deze kracht een spoeltje heen en weer. Zo hoor je geluid.</p>' },
  'richting': { snap: '<ol><li>Teken de stroom en het veld.</li><li>Leg je vingers in de richting van de stroom.</li><li>Buig ze naar het veld toe. Lukt dat niet, draai je hand dan om.</li><li>Je duim is de kracht.</li></ol><p>Controleer: de kracht staat altijd loodrecht op de stroom. Ligt je duim langs de draad, dan is er iets misgegaan.</p>',
    meer: '<p>Er zijn meer regels in gebruik, bijvoorbeeld de linkerhandregel of de FBI-regel. Ze geven allemaal hetzelfde antwoord. Kies er één en gebruik steeds dezelfde. Controleer je uitkomst door alleen de stroomrichting om te keren. De kracht moet dan ook omkeren.</p>' },
  'deeltje': { voorkennis: [{ naar: '../elektrische-velden/index.html', tekst: 'Elektrische velden', waarom: 'Daar zie je hoe een geladen deeltje snelheid krijgt.' }], snap: `<p>Denk aan een bal aan een touw. Het touw trekt steeds naar het midden, dwars op de beweging. De bal gaat niet sneller, maar wel steeds een andere kant op. Hier is de lorentzkracht het touw.</p>${beeld('mv-bal')}`,
    meer: '<p>Met een massaspectrometer weeg je zo atomen. Deeltjes met dezelfde lading en snelheid, maar een grotere massa, maken een grotere cirkel. Je leest de massa dus af aan de plek waar ze neerkomen.</p>' },
  'flux': { snap: `<p>Houd een plank in de regen. Plat vangt hij veel druppels. Schuin gaan er meer langs. Rechtop vangt hij bijna niets.</p><p>De regen is het veld, de plank is de winding en het aantal druppels is de flux. Plat betekent: de normaal wijst langs de regen, dus α = 0°.</p>${beeld('mv-regen')}`,
    meer: '<p>Let goed op welke hoek gegeven is. Soms krijg je de hoek tussen het veld en het vlak van de winding. Dan is α gelijk aan 90° min die hoek.</p>' },
  'inductie': { snap: `<p>Vergelijk het met een bad dat volloopt. De flux is de hoeveelheid water. De spanning is hoe snel het water stijgt. Een vol bad waar niets verandert, geeft dus geen spanning.</p>${beeld('mv-bad')}`,
    meer: '<p>Trek je de magneet weer weg, dan is de spanning omgekeerd. Zo werkt ook een draadloze oplader. Een spoel in de oplader maakt een veld dat steeds verandert. In de telefoon zit een tweede spoel waarin dan een spanning ontstaat.</p>' },
  'wet': { snap: `<p>De spanning is de snelheid waarmee de flux verandert, keer het aantal windingen. Denk aan het bad: hoe sneller het water stijgt, hoe hoger de staaf.</p><ol><li>Bereken ΔΦ in weber.</li><li>Deel door Δt.</li><li>Vermenigvuldig met N.</li></ol>${beeld('mv-bad')}`,
    meer: '<p>Laat een magneet door een koperen buis vallen en hij valt heel langzaam. In het koper ontstaan stromen die de verandering tegenwerken. De buis is zelf niet magnetisch.</p><p>Verandert de flux niet gelijkmatig, dan bepaal je de spanning met een raaklijn in het (Φ,t)-diagram.</p>' },
  'dynamo': { snap: `<p>Denk aan de plank in de regen, maar nu draait hij rond. Als hij plat ligt, verandert er even weinig: je vangt een moment lang het maximum. Als hij bijna rechtop staat, verandert de hoeveelheid juist het snelst.</p>${beeld('mv-regen')}`,
    meer: '<p>Draai je twee keer zo snel, dan wordt de frequentie twee keer zo groot en de hoogste spanning ook. In Nederland draait een centrale zo dat de frequentie 50 Hz is.</p>' }
};
