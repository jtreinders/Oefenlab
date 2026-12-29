/* Hulpteksten bij Uitleg van Mayonaise, room en schuim (gedeeld/uitleghulp.js, regels: LABSTIJL.md §7a). */
import './hulpbeelden.js';
const beeld = n => `<div data-uh-anim="${n}"></div>`;
export const HULP = {
  vervolg: [
    {naar: '../../scheikunde/schoonmaak/index.html', tekst: 'Schoonmaken', waarom: 'Zeep is ook een emulgator. Daar zie je hoe zeep vet van je bord haalt.'},
    {naar: '../ei/index.html', tekst: 'Het ei', waarom: 'Daar houden eiwitten de luchtbellen vast in plaats van vet.'}
  ],
  nietmengen: {snap: `<p>Stel je een plein voor met twee groepen. De ene groep houdt elkaars handen stevig vast. Dat zijn de watermoleculen. De anderen krijgen geen hand en worden naar de rand geduwd. Zo eindigt de olie bij elkaar.</p>${beeld('em-plein')}`,
    meer: '<p>Watermoleculen zijn <strong>polair</strong>. Ze vormen waterstofbruggen met elkaar. Oliemoleculen zijn apolair en kunnen dat niet. Elke oliedruppel verstoort de bruggen eromheen. Hoe kleiner het grensvlak, hoe minder verstoring. Daarom vloeien druppels samen tot één laag.</p>'},
  emulsie: {snap: `<p>Een schone ruit laat licht recht door. Sla je hem in duizend stukjes, dan ligt er een wit hoopje. Elk stukje kaatst het licht een andere kant op. In melk doen de druppeltjes vet hetzelfde.</p>${beeld('em-glas')}`,
    meer: '<p>In 1 mL volle melk zitten miljarden vetbolletjes. In de fabriek perst men de melk door heel kleine gaatjes. De bolletjes worden dan kleiner dan een duizendste millimeter. Dat heet <strong>homogeniseren</strong>. Kleine bolletjes stijgen veel langzamer op, dus er komt geen laag room op de melk.</p>'},
  emulgator: {snap: `<p>Twee mensen spreken elk een andere taal. Een tolk spreekt ze allebei en gaat ertussen staan. Een emulgator is zo'n tolk. De ene kant past bij water, de andere kant bij olie.</p>${beeld('em-tolk')}`,
    voorkennis: [{naar: '../../scheikunde/bindingen/index.html', tekst: 'Bindingen', waarom: 'Daar zie je waarom watermoleculen elkaar aantrekken.'}],
    meer: '<p>De kop van lecithine heeft een positieve en een negatieve lading. De twee staarten zijn lange vetzuurketens. Hetzelfde soort moleculen vormt het <strong>celmembraan</strong> van al je cellen. Ook eiwitten uit de dooier gaan op de grens zitten. Ze maken het laagje dikker en sterker.</p>'},
  mayo: {snap: `<p>In een bijna lege ballenbak kun je makkelijk lopen. Zit de bak helemaal vol, dan kom je er niet meer doorheen. De ballen zelf zijn niet harder geworden. Er is alleen geen ruimte meer om opzij te gaan.</p>${beeld('em-ballenbak')}`,
    meer: '<p>Even grote bollen kun je stapelen tot ze 74% van de ruimte vullen. In mayonaise zit vaak 70 tot 80% olie. De druppels zijn niet even groot, dus kleine passen tussen de grote. Bij nog meer olie worden de druppels platgedrukt, zoals bellen in een schuim.</p>'},
  schiften: {snap: `<p>Een inpakker doet papier om doosjes. Komen ze één voor één, dan lukt het. Komen ze allemaal tegelijk, dan blijft de helft kaal. Kale oliedruppels vloeien samen. Dan schift de saus.</p>${beeld('em-inpakken')}`,
    meer: '<p>Kloppen verdeelt de olie in druppels. Hoe dikker de saus al is, hoe harder de garde aan de druppels trekt en hoe kleiner ze worden. Daarom gaat het begin het moeilijkst en mag de olie er later sneller bij. Ook in de vriezer schift mayonaise: ijskristallen prikken door de laagjes heen.</p>'},
  soort: {snap: `<p>Vergelijk eilanden in zee met meren op het land. Bij eilanden kun je overal varen. Bij meren kun je overal lopen. Het gaat erom wat er één geheel vormt. In melk is dat het water, in boter het vet.</p>${beeld('em-eilanden')}`,
    meer: '<p>Welke soort je krijgt, hangt vooral af van de emulgator. De vloeistof waarin hij het best oplost, wordt meestal de buitenste stof. Lecithine uit ei geeft olie in water. De hoeveelheid is minder belangrijk. Mayonaise is voor driekwart olie, en toch is water de buitenste stof.</p>'},
  room: {snap: `<p>Metselaars zetten stenen om een ruimte heen en plakken ze aan elkaar. Dan blijft de muur staan. In slagroom zijn de vetbolletjes de stenen. Ze plakken aan elkaar om elke luchtbel.</p>${beeld('em-muur')}`,
    meer: '<p>Om elk vetbolletje zit een dun vliesje. Door het kloppen gaat dat op sommige plekken stuk. Twee bolletjes raken elkaar en smelten voor een deel samen. Dat heet <strong>gedeeltelijke samenvloeiing</strong>. Er is minstens 30% vet nodig om alle bellen te bedekken.</p>'},
  koud: {snap: `<p>Maak een sneeuwbal. Droge poedersneeuw valt uit elkaar. Water kun je niet kneden. Sneeuw die een beetje smelt, plakt precies goed. Vet in room van 5 °C is net als die sneeuw: deels vast, deels vloeibaar.</p>${beeld('em-sneeuw')}`,
    voorkennis: [{naar: '../../scheikunde/stoffenlab.html?onderdeel=zm', tekst: 'Stoffen', waarom: 'Daar zie je het verschil tussen een vaste stof en een vloeistof.'}],
    meer: '<p>Melkvet is een mengsel van honderden vetten. Elk vet smelt bij een andere temperatuur, tussen ongeveer −40 en 40 °C. Er is dus geen smeltpunt, maar een <strong>smelttraject</strong>. Daarom is boter uit de koelkast hard, op tafel smeerbaar en in de pan vloeibaar.</p>'},
  etiket: {snap: `<p>Lees een etiket als een lijst met rollen. Vraag bij elke stof: wat doet die hier? Staan er olie of vet én water in, dan zoek je een emulgator. Zonder die stof zou het product in de pot in twee lagen uit elkaar gaan.</p>${beeld('em-etiket')}`,
    meer: '<p>In chocolade zit geen water. Toch zit er vaak lecithine in. Daar bedekt het de suikerkorrels. De gesmolten chocolade stroomt dan makkelijker. In brood zorgt E471 dat het kruim langer zacht blijft. Eén stof kan dus verschillende taken hebben.</p>'}
};
