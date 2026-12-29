/* Hulpteksten bij Uitleg van Luchtdruk (gedeeld/uitleghulp.js, regels: LABSTIJL.md §7a). */
import './hulpbeelden.js';
const beeld = n => `<div data-uh-anim="${n}"></div>`;
export const HULP = {
  vervolg: [
    { naar: '../gaslab.html', tekst: 'Gassen en druk', waarom: 'Daar zie je hoe gasdeeltjes druk maken.' },
    { naar: '../../aardrijkskunde/weerlab/index.html', tekst: 'Weer en klimaat', waarom: 'Daar volg je lucht die over een berg gaat, en zie je hoe wolken en regen ontstaan.' }
  ],
  'overal': { snap: `<p>Twee even sterke mensen duwen tegen een deur, elk aan een kant. De deur beweegt niet. Toch duwen ze allebei hard. Ook tegen een raam duwt aan beide kanten lucht. Je ziet vooral het verschil tussen die twee krachten.</p>${beeld('ld-deur')}`,
    meer: '<p>Op je hand van ongeveer 100 cm² drukt de lucht met 1000 N. Dat is het gewicht van 100 kg. Aan de onderkant drukt hij even hard omhoog. Ook je lichaam zelf drukt terug.</p>' },
  'leeg': { snap: `<p>Dezelfde deur. Eén persoon loopt weg. Nu zie je pas hoe hard de ander duwt. Haal je lucht uit een afgesloten verpakking, dan duwt de buitenlucht de verpakking naar binnen.</p>${beeld('ld-weg')}`,
    meer: '<p>In de zeventiende eeuw liet Otto von Guericke twee holle halve bollen tegen elkaar zetten en leegpompen. Twee groepen paarden konden ze niet uit elkaar trekken. De buitenlucht hield ze samen.</p>' },
  'hoogte': { snap: `<p>Leg tien kussens op elkaar. Het onderste is het platst, want daar rust alles op. Zo is lucht bij de grond ook het meest samengeperst.</p>${beeld('ld-kussens')}`,
    meer: '<p>Bij een lagere druk ontstaan dampbellen makkelijker. Water kookt daarom op een berg van 5,5 km al bij ongeveer 82 °C. Aardappels worden daar langzamer gaar.</p>' },
  'kwik': { snap: `<p>Zie het als een wip. Links duwt de lucht. Rechts duwt het gewicht van het kwik. Ze houden elkaar in evenwicht. Daalt de luchtdruk, dan is een kortere kolom kwik al zwaar genoeg voor evenwicht.</p>${beeld('ld-wip')}`,
    meer: '<p>De Italiaan Torricelli deed deze proef als eerste, in 1643. Een dunne of dikke buis maakt niet uit. Ook een schuine buis geeft dezelfde hoogte, recht omhoog gemeten.</p>' },
  'doos': { snap: `<p>Duw op het deksel van een blikje. Het gaat een klein beetje naar binnen. De lucht doet dat ook met het doosje. Een lange hefboom maakt de beweging groot.</p>${beeld('ld-hefboom')}`,
    meer: '<p>In je telefoon zit vaak ook een drukmeter. Die is zo gevoelig dat hij merkt of je een verdieping hoger bent. Per meter omhoog daalt de druk ongeveer 0,12 hPa.</p>' },
  'over': { snap: `<p>Vergelijk het met een zwembad. Het gewone waterpeil is de druk buiten. Een berg water steekt erboven uit: overdruk. Een kuil ligt eronder: onderdruk. Op het gewone peil geeft een meter voor overdruk dus nul aan, ook al is er nog lucht.</p>${beeld('ld-peil')}`,
    meer: '<p>Een band op 4,0 bar volgens de meter heeft binnen een druk van ongeveer 5,0 bar. De meter telt de buitenlucht niet mee. Voor de absolute druk tel je de plaatselijke luchtdruk erbij op. Die is op een berg lager dan aan zee.</p>' },
  'zuignap': { snap: `<p>Knijp de lucht eruit. Binnen zijn er dan minder deeltjes die terugduwen. Buiten zijn er nog evenveel. Til de rand een beetje op. Zodra lucht naar binnen kan, verdwijnt het drukverschil en laat de nap los.</p>${beeld('ld-nap')}`,
    meer: '<p>Komt er langzaam lucht onder het rubber, dan wordt het drukverschil kleiner. Op een ruwe muur gebeurt dat meteen. Daarom werkt een zuignap alleen op iets glads.</p>' },
  'rietje': { snap: `<p>Prik een gaatje in een rietje, boven het drinken. Je zuigt nu alleen lucht naar binnen. De druk in het rietje wordt niet laag en het drinken blijft staan.</p>${beeld('ld-gaatje')}`,
    meer: '<p>Een stofzuiger werkt net zo. De ventilator maakt binnen onderdruk. De lucht uit de kamer stroomt naar binnen en neemt het stof mee. Sluit je de opening helemaal af, dan kan er een drukverschil blijven terwijl er geen lucht meer stroomt.</p>' },
  'kolom': { voorkennis: [{ naar: '../druk.html', tekst: 'Druk', waarom: 'Daar leer je rekenen met druk.' }], snap: '<p>De luchtdruk kan een vast gewicht per cm² dragen. Dat is ongeveer 1 kg per cm². Een kolom water van 1 cm² en 10 m hoog heeft een massa van 1 kg. Kwik is 13,6 keer zo zwaar. Dus is die kolom 13,6 keer zo laag.</p>',
    meer: '<p>Bomen worden soms hoger dan 100 m. Toch komt het water boven. Het wordt dan niet geduwd door de luchtdruk, maar getrokken doordat watermoleculen aan elkaar vastzitten.</p>' },
  'hooglaag': { snap: `<p>Warme lucht stijgt op, net als een luchtballon. Onder die lucht wordt de druk bij de grond lager. Hoog in de lucht is het koud. Daar worden waterdamp en stofjes samen druppels.</p>${beeld('ld-ballon')}`,
    meer: '<p>Dalende lucht wordt samengeperst en daardoor warmer, net als lucht in een fietspomp. Warme lucht kan meer waterdamp bevatten. Druppels verdampen dan. In de winter kan er bij hoge druk toch dagenlang mist hangen.</p>' },
  'wind': { snap: `<p>Een bal rolt een helling af. Hoe steiler de helling, hoe sneller hij gaat. Isobaren dicht bij elkaar zijn zo’n steile helling. Vergelijk op dezelfde kaart twee plekken met hetzelfde drukverschil. Bij de kortste afstand is de drukverandering per kilometer het grootst.</p>${beeld('ld-helling')}`,
    meer: '<p>Op het zuidelijk halfrond draait de lucht precies andersom. Wil je meer weten over luchtstromen, kijk dan bij <a href="../../aardrijkskunde/weerlab/index.html">Weer en klimaat</a>. De draaiing van de aarde laat bewegende lucht op het zuidelijk halfrond naar links afbuigen en op het noordelijk halfrond naar rechts.</p>' },
  'voorspel': { snap: `<p>Kijk naar de pijl, niet alleen naar de stand. Een trein die remt, komt eraan. Een dalende barometer vertelt ook wat er komt. Vergelijk twee dagen met dezelfde luchtdruk. Op de ene dag stijgt die, op de andere daalt die. De trend geeft een aanwijzing, geen zekerheid.</p>${beeld('ld-wijzer')}`,
    meer: '<p>Weerstations rekenen hun meting om naar zeeniveau. Anders zou het in Limburg altijd lagere druk lijken dan in Zeeland. Een barometer thuis stel je daarom ook in op jouw hoogte.</p>' }
};
