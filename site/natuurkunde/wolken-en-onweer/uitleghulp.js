/* Hulpteksten bij Uitleg van Wolken en onweer (gedeeld/uitleghulp.js, regels: LABSTIJL.md §7a). */
import './hulpbeelden.js';
const beeld = n => `<div data-uh-anim="${n}"></div>`;
export const HULP = {
  vervolg: [
    { naar: '../luchtdruk/index.html', tekst: 'Luchtdruk', waarom: 'Daar zie je hoe hoge en lage druk het weer maken.' },
    { naar: '../../aardrijkskunde/weerlab/index.html', tekst: 'Weer en klimaat', waarom: 'Daar volg je lucht die over een berg gaat.' },
    { naar: '../geluidlab.html', tekst: 'Geluid', waarom: 'Daar reken je verder met afstand, tijd en geluidssnelheid.' }
  ],
  'grens': { voorkennis: [{ naar: '../waterlab/index.html', tekst: 'Water', waarom: 'Daar zie je het verschil tussen water en waterdamp.' }], snap: `<p>Denk aan twee emmers. Warme lucht is een grote emmer, koude lucht een kleine. In de grote past meer waterdamp. Een emmer hoeft niet vol te zijn: vaak zit er minder in dan erin past.</p>${beeld('wo-emmer')}` },
  'procent': { snap: `<p>Het gaat om hoe vol het is, niet om hoeveel erin zit. Denk aan een zaal met 20 stoelen en 10 mensen: 50 % bezet. Haal je 10 stoelen weg, dan is dezelfde groep 100 %. Zo stijgt ook de luchtvochtigheid als lucht afkoelt.</p>${beeld('wo-zaal')}`,
    meer: '<p>In de winter is de lucht in huis vaak droog. In lucht van 0 °C past hoogstens 4,8 gram waterdamp per m³. Warm je die lucht op tot 20 °C, dan zit er nog steeds 4,8 gram in. Er past nu 17,2 gram in. De luchtvochtigheid is dan maar 28 %.</p>' },
  'dauwpunt': { snap: `<p>Zet een ijskoud glas in een warme kamer. De buitenkant wordt nat. Dat water komt niet uit het glas, maar uit de lucht. Het glas is kouder dan het dauwpunt.</p>${beeld('wo-glas')}`,
    meer: '<p>Het dauwpunt hangt alleen af van hoeveel waterdamp er in de lucht zit. Warmt dezelfde lucht op, dan blijft het dauwpunt dus gelijk. Weerkundigen gebruiken het daarom graag. Bij een hoog dauwpunt voelt een zomerdag benauwd.</p>' },
  'druppels': { snap: `<p>De emmer krimpt als de lucht afkoelt. Wat er niet meer in past, loopt eruit. Trek dus af: wat erin zat, min wat er nog in past.</p>${beeld('wo-over')}` },
  'dauw': { meer: '<p>Is het dauwpunt lager dan 0 °C, dan wordt waterdamp meteen ijs op het gras. Dat heet rijp. Bij bewolking zie je minder dauw. De wolken houden warmte vast, waardoor het gras minder afkoelt.</p>' },
  'stijgt': { snap: `<p>Laat de lucht uit een harde fietsband lopen en houd je vinger erbij. De lucht voelt koud. Lucht die uitzet, koelt af. Stijgende lucht zet ook uit, want hoger drukt er minder lucht op. Daarom wordt hij kouder.</p>${beeld('wo-band')}` },
  'basis': { meer: '<p>Waarom 125 meter per graad en niet 100? De lucht zet uit als hij stijgt. De waterdamp raakt dan verdeeld over meer ruimte. Het dauwpunt daalt daardoor zelf ook een beetje. In het beeld is het op 1500 m nog 9 °C in plaats van 12 °C.</p><p>Waarom vallen wolken niet naar beneden? De druppels zijn heel klein, ongeveer 0,02 mm. Ze vallen maar een paar centimeter per seconde. De stijgende lucht houdt ze boven. Pas als veel druppels samen één grote druppel worden, valt er regen.</p>' },
  'bui': { meer: '<p>Op ongeveer 10 km hoogte stopt het stijgen. Daarboven is de lucht niet meer kouder dan de lucht in de wolk. De wolk kan niet verder omhoog en spreidt zich uit. Zo ontstaat het platte aambeeld.</p>' },
  'botsing': { snap: `<p>Wrijf met een ballon over je haar. Er gaat lading over van het ene naar het andere. De ballon wordt negatief, je haar positief. Bij botsend ijs en hagel gebeurt ook zoiets, maar dan miljarden keren.</p>${beeld('wo-haar')}`,
    meer: '<p>Wetenschappers weten nog niet precies hoe de lading bij een botsing overgaat. Wel zien ze dat de temperatuur meetelt. Onder ongeveer −15 °C wordt de hagel negatief. Is het warmer, dan kan het andersom zijn. Daarom zit er onderin de wolk soms ook een klein positief stukje.</p>' },
  'lading': { geen: 'Het beeld laat zien waar plus en min zitten; de stap hiervoor legt uit waardoor.' },
  'bliksem': { snap: `<p>Je loopt over tapijt en pakt een deurklink. Tik: een vonkje. Jouw lading springt door de lucht naar het metaal. Bliksem is precies zo’n vonk, maar dan kilometers lang.</p>${beeld('wo-vonk')}`,
    meer: '<p>Bliksem flikkert soms. Dan gaat er een paar keer vlak na elkaar lading door hetzelfde spoor. Een bliksemafleider is een metalen punt met een dikke draad naar de grond. De lading gaat dan door de draad en niet door het huis.</p>' },
  'donder': { snap: `<p>Flits en donder ontstaan tegelijk. Het licht is er meteen. Het geluid is langzamer: 3 seconden voor elke kilometer. Tel je 9 seconden, dan heeft het geluid 3 keer een kilometer gelopen.</p>${beeld('wo-tellen')}`,
    meer: '<p>Geluid gaat ongeveer 340 m/s. In 3 seconden is dat 340 · 3 = 1020 m, dus ongeveer 1 km. Een bliksem is kilometers lang. Het geluid van het verste stuk komt later aan. Daarom rommelt donder vaak lang na.</p>' },
  'veilig': { snap: `<p>Denk aan een kooi van metaal. De lading volgt het metaal aan de buitenkant naar de grond. Binnen ben je beschermd. Het metalen dak en de zijkanten van een auto werken net zo. Een open cabrio of een tent doet dat niet.</p>${beeld('wo-kooi')}`,
    meer: '<p>Waarom niet liggen? Slaat de bliksem dichtbij in, dan loopt er stroom door de grond. Lig je, dan raak je de grond op plekken die ver uit elkaar zijn. Er kan dan stroom door je lichaam gaan. Met je voeten tegen elkaar is dat verschil klein. Hurken is noodoplossing: een gebouw of auto is altijd beter.</p>' },
  'wind': { snap: `<p>Soep koelt sneller af als je blaast. Je blaast de warme lucht weg en er komt koelere lucht voor terug. Wind doet hetzelfde met het warme laagje lucht om je huid.</p>${beeld('wo-soep')}` },
  'tabel': { meer: '<p>De tabel geldt voor een volwassene die in de kou wandelt, met de wind in het gezicht. In de zon of uit de wind voelt het minder koud. Boven 10 °C gebruik je deze tabel niet.</p>' },
  'zweet': { snap: `<p>Hang een natte handdoek buiten. In droge lucht is hij zo droog. In vochtige lucht blijft hij nat, want er kan weinig waterdamp bij. Met het zweet op je huid gaat het net zo.</p>${beeld('wo-doek')}` }
};
