/* Hulpteksten bij Uitleg van Sterrenlicht (gedeeld/uitleghulp.js, regels: LABSTIJL.md §7a). */
import './hulpbeelden.js';
const beeld = n => `<div data-uh-anim="${n}"></div>`;
export const HULP = {
  vervolg: [
    { naar: '../gravitatielab/index.html', tekst: 'Gravitatie', waarom: 'Daar zie je hoe sterren en planeten elkaar in hun baan houden.' }
  ],
  'licht': { snap: `<p>Een dokter kijkt ook niet overal in. Die meet je temperatuur, luistert en kijkt naar je kleur. Een sterrenkundige doet dat met licht. Hij splitst het licht in kleuren en vergelijkt hoeveel licht van elke kleur aankomt.</p>${beeld('sl-dokter')}`,
    meer: '<p>Licht heeft tijd nodig. Het licht dat je nu van Sirius ziet, is ruim 8 jaar geleden vertrokken. Je kijkt dus altijd terug in de tijd.</p>' },
  'planck': { voorkennis: [{ naar: '../kleur-en-spectrum/index.html', tekst: 'Kleur en spectrum', waarom: 'Daar leer je wat een spectrum en een golflengte zijn.' }], snap: '<p>Denk aan een drukke straat. Tel hoeveel mensen er zijn van elke lengte. Er zijn weinig heel kleine mensen, veel gemiddelde en weinig heel lange. Een planckkromme telt zo de straling per golflengte.</p>',
    meer: '<p>Een ster wordt hier behandeld als een <b>zwart lichaam</b>. Dat is een voorwerp dat alle straling opneemt die erop valt. Het klinkt gek, maar de zon lijkt daar sterk op. In het echt is de kromme van een ster een beetje hobbelig.</p>' },
  'kleur': { snap: `<p>Leg een spijker in een vlam. Eerst wordt hij donkerrood, dan oranje, dan geelwit. Hoe heter, hoe meer kleuren meedoen. Ook een rode ster zendt blauw licht uit. Vergelijk de verhouding tussen blauw en rood om de temperatuur te schatten.</p>${beeld('sl-spijker')}`,
    meer: '<p>Er bestaan geen groene sterren. Ligt de top bij groen, dan straalt de ster ook veel rood en blauw uit. Samen zie je dat als wit. Daarom lijkt de zon vanuit de ruimte wit.</p>' },
  'wien': { snap: '<p>Heter betekent een kortere golflengte. Wordt de ene 2 keer zo groot, dan wordt de andere 2 keer zo klein. Het product blijft hetzelfde. Dat product is kW.</p>',
    meer: '<p>Ook jij straalt. Je huid is ongeveer 305 K. Dan is λmax = 2,898·10⁻³/305 = 9,5·10⁻⁶ m. Dat is infrarood. Een warmtecamera ziet precies die straling.</p>' },
  'lijnen': { voorkennis: [{ naar: '../spectrumlab/index.html', tekst: 'Spectrum van waterstof', waarom: 'Daar zie je hoe een spectraallijn ontstaat.' }], snap: `<p>Zet een kind op een schommel. Duw je in het goede tempo, dan neemt de schommel je energie op. Duw je in een ander tempo, dan gebeurt er bijna niets. Een atoom neemt ook alleen het licht op dat precies past.</p>${beeld('sl-schommel')}`,
    meer: '<p>De energie van een lichtdeeltje is E = h·f. Die moet gelijk zijn aan het verschil tussen twee energieniveaus. Bij waterstof hoort 656,3 nm bij de sprong tussen niveau 2 en 3.</p>' },
  'stof': { snap: `<p>In de winkel leest de scanner een streepjescode. De streepjes vertellen welk pak het is. Zo leest een sterrenkundige de lijnen. Vergelijk het patroon van meerdere lijnen met dat van een bekend gas. Eén overeenkomst kan toeval zijn.</p>${beeld('sl-code')}`,
    meer: '<p>Niet elke stof die in een ster zit, geeft duidelijke lijnen. De temperatuur bepaalt in welk energieniveau de atomen zitten. Heel hete en heel koele sterren laten daarom weinig van waterstof zien, terwijl er wel veel in zit.</p>' },
  'hr': { snap: `<p>Zet van alle mensen de lengte en het gewicht in een diagram. De meeste punten liggen op een band. Een sumoworstelaar valt erbuiten. Bij sterren zijn dat de reuzen en de dwergen.</p>${beeld('sl-band')}`,
    meer: '<p>Een ster blijft het grootste deel van zijn leven op de hoofdreeks. Hij maakt dan helium uit waterstof. Is het waterstof in de kern op, dan zwelt hij op tot reus. De zon doet dat over ongeveer 5 miljard jaar.</p>' },
  'groot': { snap: '<p>Eén kaars geeft weinig licht. Een heel veld met kaarsen geeft veel licht. Elke kaars is nog even zwak. Zo is een rode reus: per vierkante meter zwak, maar heel veel vierkante meters.</p>',
    meer: '<p>Betelgeuze zou, op de plek van de zon, voorbij de baan van Mars komen. De straal is lastig te meten en verandert ook. Bronnen geven daarom verschillende getallen.</p>' },
  'stefan': { voorkennis: [{ naar: '../schaallab/index.html', tekst: 'Machten van 10', waarom: 'Daar oefen je met machten van 10.' }], snap: '<p>Kijk eerst alleen naar één vierkante meter. Die straalt σ·T⁴ uit. Doe dat keer het aantal vierkante meters. Meer is het niet.</p><p>Tik T⁴ in met haakjes of met de machtsknop. Vergeet het kwadraat in 4πR² niet.</p>',
    meer: '<p>Is een ster 3 keer zo groot en 2 keer zo koel als een andere? Dan is P 3² · (½)⁴ = 9/16 keer zo groot. Met verhoudingen heb je σ en π niet nodig.</p>' },
  'kwadraat': { snap: `<p>Blaas een ballon op. Het rubber blijft evenveel, maar moet een steeds groter oppervlak bedekken. Het wordt dunner. Zo wordt licht ook dunner verdeeld. Op dubbele afstand verdeelt dezelfde hoeveelheid licht zich over vier keer zoveel oppervlak.</p>${beeld('sl-ballon')}`,
    meer: '<p>Bij de aarde is de intensiteit van zonlicht ongeveer 1,37·10³ W/m², boven de dampkring. Mars staat 1,5 keer zo ver. Daar is het 1,5² = 2,3 keer zo weinig.</p>' },
  'keten': { snap: '<p>Schrijf op wat je weet en wat je zoekt. Kleur geeft T. T en P geven A. A geeft R. Werk van links naar rechts en reken elke stap apart uit.</p>',
    meer: '<p>De afstand van dichtbije sterren meten we met <b>parallax</b>. Kijk je in januari en in juli, dan staat een dichtbije ster een klein beetje verschoven. Dat komt doordat de aarde zelf is verplaatst.</p>' },
  'doppler': { voorkennis: [{ naar: '../golven/index.html', tekst: 'Golven', waarom: 'Daar zie je het dopplereffect eerst bij golven op water.' }], snap: `<p>Een eend zwemt en maakt golfjes. Vóór de eend zitten de golfjes dicht op elkaar. Achter de eend zijn ze uitgerekt. Sta jij achter de eend, dan komen er lange golven aan.</p>${beeld('sl-eend')}`,
    meer: '<p>Bij een ster met een planeet verschuiven de lijnen heen en weer. De planeet trekt een beetje aan de ster. Zo zijn veel planeten bij andere sterren ontdekt.</p>' }
};
