/* Hulpteksten bij Uitleg van Kleur en spectrum (gedeeld/uitleghulp.js, regels: LABSTIJL.md §7a). */
import './hulpbeelden.js';
const beeld = n => `<div data-uh-anim="${n}"></div>`;
export const HULP = {
  vervolg: [
    { naar: '../../scheikunde/broeikaseffect/index.html', tekst: 'Broeikaseffect', waarom: 'Daar zie je wat infrarode straling met het klimaat te maken heeft.' },
    { naar: '../sterrenlicht/index.html', tekst: 'Sterrenlicht', waarom: 'Voor havo en vwo: daar lees je uit licht hoe heet een ster is.' }
  ],
  'wit': { voorkennis: [{ naar: '../breking/index.html', tekst: 'Breking', waarom: 'Daar zie je hoe een prisma wit licht splitst.' }], snap: `<p>Denk aan een koor. Je hoort één klank, maar er zingen veel stemmen. Laat je ze na elkaar zingen, dan hoor je ze apart. Een prisma doet dat met licht.</p>${beeld('ks-koor')}`,
    meer: '<p>Je kunt het ook omkeren. Vang het hele spectrum op met een lens en laat het samenkomen. Dan zie je weer wit. De lens verandert de kleuren zelf niet. Ze vallen op dezelfde plek en je oog neemt de combinatie waar.</p>' },
  'golflengte': { snap: `<p>Zwaai een touw langzaam op en neer. De golven zijn lang. Zwaai je snel, dan worden ze kort. Rood licht heeft lange golven, violet korte.</p>${beeld('ks-touw')}`,
    meer: '<p>Een haar is ongeveer 70 000 nm dik. Daar passen 100 golven rood licht in. De grens van wat je ziet is niet scherp. Meestal houdt men 380 tot 780 nm aan.</p>' },
  'mengen': { snap: `<p>Elke lamp doet er licht bij. Meer licht is altijd lichter. Daarom eindig je bij wit. Daarvoor moeten rood, groen en blauw wel in de juiste verhouding op dezelfde plek vallen.</p>${beeld('ks-lampen')}`,
    meer: '<p>Geel licht van 580 nm en een mengsel van rood en groen licht zien er voor jou hetzelfde uit. Een prisma ziet het verschil wel: het mengsel valt uiteen, het echte geel niet.</p>' },
  'scherm': { snap: `<p>Van dichtbij zie je losse stippen. Van ver weg lopen ze in elkaar over. Brandt naast een rode stip een groene, dan zie je op afstand geel zonder dat er een gele stip brandt.</p>${beeld('ks-stippen')}`,
    meer: '<p>Elk lampje heeft meestal 256 standen, van 0 tot 255. Samen geeft dat 256 × 256 × 256: ruim 16 miljoen kleuren. Zwart is: alle lampjes uit.</p>' },
  'voorwerp': { voorkennis: [{ naar: '../licht-en-schaduw/index.html', tekst: 'Licht en schaduw', waarom: 'Daar zie je dat je iets ziet als er licht van dat voorwerp in je oog komt.' }], snap: `<p>Zie de tomaat als een muur met gaten. De groene en blauwe ballen vliegen in de gaten. Alleen de rode ballen stuiteren terug. Die teruggekaatste rode lichtstralen bereiken je ogen. De tomaat neemt het meeste groene en blauwe licht op.</p>${beeld('ks-ballen')}`,
    meer: '<p>Echte voorwerpen kaatsen van elke kleur een beetje terug. Een echte tomaat kaatst ook wat oranje terug. In dit lab rekenen we met drie zuivere hoofdkleuren.</p>' },
  'gekleurd': { snap: '<p>Stel jezelf twee vragen. Welke kleur kan het voorwerp terugkaatsen? Zit die kleur in het licht dat erop valt?</p><p>Is het antwoord nee, dan zie je zwart.</p>',
    meer: '<p>Daarom bekijk je kleren in de winkel het best bij de deur. In daglicht zitten alle kleuren. Ontbreekt rood in het winkellicht, dan kan zelfs felrode stof nauwelijks rood licht terugkaatsen en oogt ze donker.</p>' },
  'filter': { snap: `<p>Een filter is een zeef. De rode ballen kunnen erdoor. De andere blijven liggen. Een zeef maakt geen nieuwe ballen. Valt alleen groen licht op een ideaal rood filter, dan komt er dus geen licht door.</p>${beeld('ks-zeef')}`,
    meer: '<p>Een geel filter laat rood én groen door. Zet er een cyaan filter achter. Dat laat groen en blauw door. Alleen groen komt door allebei.</p>' },
  'inkt': { snap: `<p>Elke laag inkt haalt één kleur uit het licht. Bij lampen komt er steeds licht bij, bij inkt gaat er steeds licht af. Op wit papier passeert het licht de inkt zelfs twee keer, eerst naar het papier en daarna terug naar je oog.</p>${beeld('ks-lagen')}`,
    meer: '<p>Verf mengen met rood, geel en blauw lijkt hierop. Met cyaan, magenta en geel krijg je meer en helderder kleuren. Daarom gebruiken printers die inkten.</p>' },
  'lampen': { snap: '<p>Kijk eerst of de lijn overal boven nul is. Zoek daarna de hoogste plek. Zo herken je de lamp.</p><p>Is de lijn één smalle piek? Dan geeft de lamp maar één kleur.</p>',
    meer: '<p>Een warmwitte led heeft een lagere blauwe piek en een hogere bult bij geel en rood. Op de verpakking staat de kleurtemperatuur: 2700 K is warm, 6500 K lijkt op daglicht.</p>' },
  'soorten': { snap: `<p>Denk aan een piano met heel veel toetsen. Je oog hoort er als het ware maar één octaaf van. De rest is er wel, maar je merkt het niet.</p>${beeld('ks-piano')}`,
    meer: '<p>Richt een afstandsbediening op de camera van een telefoon en druk op een knop. Bij veel telefoons zie je op het scherm een lichtje. De camera is een beetje gevoelig voor infrarood, je oog niet.</p>' },
  'energie': { snap: `<p>Gooi met watten of met knikkers. Van duizend watten merkt een blikje niets. Eén knikker stoot het om. Zo werkt ultraviolet: één pakketje kan al schade doen.</p>${beeld('ks-knikker')}`,
    meer: '<p>Een magnetron verwarmt je eten met heel veel pakketjes met weinig energie. Het eten wordt daar niet radioactief van. Het aantal pakketjes bepaalt mee hoeveel warmte ontstaat. Voor ionisatie door één foton telt juist de energie van dat ene foton.</p>' },
  'formule': { voorkennis: [{ naar: '../schaallab/index.html', tekst: 'Machten van 10', waarom: 'Daar oefen je met machten van 10 en met heel kleine getallen.' }], snap: '<p>Per seconde komen er f golven langs. Elke golf is λ meter lang. Samen is dat f × λ meter in één seconde. Dat is de snelheid.</p>',
    meer: '<p>In glas gaat licht langzamer. De frequentie blijft gelijk en de golflengte wordt korter. De kleur hangt dus eigenlijk aan de frequentie. Gebruik in glas dus de lichtsnelheid in dat glas bij het berekenen van de golflengte.</p>' }
};
