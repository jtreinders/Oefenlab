/* Hulpteksten bij Uitleg van Golven (gedeeld/uitleghulp.js, regels: LABSTIJL.md §7a). */
import './hulpbeelden.js';
const beeld = n => `<div data-uh-anim="${n}"></div>`;
export const HULP = {
  vervolg: [
    { naar: '../sterrenlicht/index.html', tekst: 'Sterrenlicht', waarom: 'Daar gebruik je het dopplereffect om de snelheid van een ster te vinden.' },
    { naar: '../spectrumlab/index.html', tekst: 'Spectrum van waterstof', waarom: 'Voor vwo: daar zie je dat licht een golf is, maar ook uit pakketjes bestaat.' }
  ],
  'golf': { voorkennis: [{ naar: '../trillingen/index.html', tekst: 'Trillingen', waarom: 'Elk punt van een golf trilt. Daar leer je wat T, f en de amplitude zijn.' }], snap: `<p>Denk aan een wave in een stadion. Iedereen gaat even staan en weer zitten. De wave gaat het stadion rond, maar niemand loopt mee. Volg één toeschouwer met je ogen en vergelijk zijn beweging met de richting van de wave.</p>${beeld('go-wave')}`,
    meer: '<p>Een kurk op het water gaat bijna alleen op en neer als er een golf langskomt. De golf brengt wel energie over. Dat merk je als een grote golf op het strand slaat.</p>' },
  'longitudinaal': { voorkennis: [{ naar: '../geluidlab.html', tekst: 'Geluid', waarom: 'Daar zie je hoe geluid door de lucht gaat.' }], snap: `<p>Stel je een rij mensen voor. De eerste geeft een duwtje, en iedereen geeft dat door. Iedereen gaat even naar voren en weer terug. Het duwtje loopt door tot het eind van de rij.</p>${beeld('go-duw')}`,
    meer: '<p>In een vacuüm zijn er geen deeltjes om het duwtje door te geven. Daarom gaat geluid daar niet door. Licht heeft geen deeltjes nodig en komt wel door de ruimte.</p>' },
  'snelheid': { snap: `<p>Denk aan een trein die langs een paal rijdt. De snelheid is het aantal wagons per seconde keer de lengte van één wagon. Bij een golf is één golflengte een wagon.</p>${beeld('go-trein')}`,
    meer: '<p>De golfsnelheid hangt af van de stof waar de golf doorheen gaat. De frequentie hangt af van de bron. Gaat geluid van lucht naar water, dan blijft f gelijk en wordt v groter. De golflengte wordt dan dus ook groter.</p>' },
  'deeltje': { snap: `<p>Denk weer aan de wave in het stadion. Je weet of je gaat opstaan door te kijken naar je buur aan de kant waar de wave vandaan komt. Staat die hoger dan jij, dan ga jij ook omhoog.</p>${beeld('go-wave')}`,
    meer: '<p>In een top of een dal staat een deeltje even stil. In de evenwichtsstand gaat het het snelst. Dat is hetzelfde als bij een gewone trilling.</p>' },
  'fase': { snap: '<p>Leg de golflengte als een maatlat langs de golf. Hoe vaak past hij tussen P en Q? Dat getal is het faseverschil.</p><p>Past hij er 2 keer in, dan ben je weer bij hetzelfde punt van de golf. Bij 1,5 keer zit je op een top terwijl de ander in een dal zit.</p>',
    meer: '<p>Je kunt het ook met tijd zeggen. Q begint Δt = Δx/v later dan P. Dan is Δφ = Δt/T. Omdat λ = v·T, komt er hetzelfde uit.</p>' },
  'staand': { snap: `<p>Twee mensen gaan op en neer. Gaan ze gelijk op, dan is het samen een grote beweging. Gaan ze om de beurt, dan heffen ze elkaar op.</p><p>In een buik doen de twee golven steeds hetzelfde. In een knoop doen ze steeds het tegengestelde.</p>${beeld('go-samen')}`,
    meer: '<p>Bij een vast uiteinde keert de golf om als hij terugkaatst. Een berg komt terug als een dal. Daardoor is de som bij het uiteinde steeds nul en zit daar een knoop.</p>' },
  'snaar': { snap: `<p>Denk aan een springtouw. De uiteinden zitten vast in de handen. In het midden is de boog het grootst. Je ziet één boog. Dat is een halve golf: een hele golf heeft ook nog een dal.</p>${beeld('go-touw')}`,
    meer: '<p>De golfsnelheid in een snaar hangt af van de spankracht en de massa per meter. Draai je de snaar strakker, dan wordt v groter en de toon hoger. Een dikke snaar geeft een lagere toon.</p>' },
  'boventoon': { snap: `<p>Draai een springtouw twee keer zo snel, dan krijg je twee bogen. Draai drie keer zo snel, dan zijn het er drie. Daartussen lukt het niet, want de uiteinden moeten stil blijven.</p>${beeld('go-touw')}`,
    meer: '<p>Een piano en een gitaar kunnen dezelfde grondtoon spelen. Toch hoor je het verschil. De boventonen zijn bij de een sterker dan bij de ander.</p>' },
  'buis': { snap: '<p>Kijk of de lucht kan bewegen. Bij een dichte wand kan dat niet: knoop. Bij een open eind kan de lucht vrij naar buiten en naar binnen: buik.</p><p>Tel daarna in kwarten. Van knoop naar buik is steeds ¼λ. Tel alle kwarten tussen de uiteinden op.</p>',
    meer: '<p>Is één kant dicht, dan zijn de frequenties 1, 3, 5 … keer de grondtoon. De even tonen ontbreken. Een buis die aan één kant dicht is, klinkt ook lager dan een open buis van dezelfde lengte. λ is dan 4ℓ in plaats van 2ℓ.</p><p>In het echt ligt de buik net buiten het open eind. Dat stukje laten we hier weg.</p>' },
  'interferentie': { snap: `<p>Twee mensen gaan op en neer. Gelijk op: samen een grote beweging. Om de beurt: samen niets. Zo komen ook twee golven in P aan.</p><p>Het wegverschil bepaalt of ze gelijk aankomen. Eén golflengte verder is weer gelijk. Een halve golflengte verder is om de beurt.</p>${beeld('go-samen')}`,
    meer: '<p>Een koptelefoon met ruisonderdrukking gebruikt dit. Een microfoon meet het geluid van buiten. De koptelefoon maakt hetzelfde geluid in tegenfase. Samen blijft er weinig over.</p>' },
  'tralie': { voorkennis: [{ naar: '../../wiskunde/goniometrielab.html', tekst: 'Sinus, cosinus, tangens', waarom: 'Daar oefen je rekenen met de sinus.' }], snap: `<p>Schuin naar voren lopen de golven niet meer gelijk. Elke spleet loopt een stukje achter op zijn buur. Bij één hoek is dat stukje precies één golflengte. Dan lopen ze weer gelijk en versterken ze elkaar.</p>${beeld('go-samen')}`,
    meer: '<p>Rood licht heeft een grotere golflengte dan blauw en wordt daarom verder afgebogen. Wit licht valt zo uiteen in kleuren. Zo onderzoek je het licht van een ster of een lamp.</p><p>De grootste orde vind je met sin α = 1: n kan niet groter zijn dan d/λ.</p>' },
  'doppler': { snap: `<p>Kijk naar een zwemmende eend. Hij gaat zijn eigen golven achterna. Voor hem liggen de golven dicht op elkaar. Achter hem liggen ze ver uit elkaar.</p>${beeld('go-eend')}`,
    meer: '<p>De golven zelf gaan niet sneller. Alleen de afstand ertussen verandert. Een flitspaal met radar en een echo van de bloedstroom gebruiken dit om een snelheid te meten.</p>' },
  'ster': { snap: `<p>Het is hetzelfde als bij de eend. Zwemt hij van je af, dan komen de golven verder uit elkaar bij je aan. Bij licht betekent dat: een langere golflengte, dus een verschuiving naar rood.</p>${beeld('go-eend')}`,
    meer: '<p>De lijn hoeft niet echt rood te worden. Hij schuift maar een heel klein stukje op, vaak minder dan een nanometer. Je herkent hem omdat alle lijnen van een stof samen opschuiven.</p>' }
};
