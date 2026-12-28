// Leerstof en oefenvragen voor Grenzen door de tijd. Alleen gegevens: geen pagina-code.
// Vragen die een peiljaar of gebied nodig hebben dat niet (meer) in atlas.js staat, vallen vanzelf weg.
import {snapshots} from './atlas.js';

export const at = (index,view='europa',theme='all',compare=-1,place='') => ({index,view,theme,compare,place});
const find = year => snapshots.findIndex(item => item.year === year);
const region = (year,name) => snapshots[find(year)]?.regions.find(([label]) => label === name)?.[1];
const has = (...years) => years.every(year => find(year) >= 0);

export const tijdvakken = [
  'Tijd van jagers en boeren','Tijd van Grieken en Romeinen','Tijd van monniken en ridders','Tijd van steden en staten',
  'Tijd van ontdekkers en hervormers','Tijd van regenten en vorsten','Tijd van pruiken en revoluties',
  'Tijd van burgers en stoommachines','Tijd van wereldoorlogen','Tijd van televisie en computer'
];
const vakJaren = ['tot 3000 v.C.','3000 v.C. – 500','500 – 1000','1000 – 1500','1500 – 1600','1600 – 1700','1700 – 1800','1800 – 1900','1900 – 1950','1950 – nu'];

const aanwijzing = {
  125:'Je ziet één rijk rond de hele Middellandse Zee, met de noordgrens bij de Rijn. Dat is het Romeinse Rijk.',
  1000:'Je ziet West-Francië en het Ottoonse rijk. Die rijken ontstonden toen het rijk van Karel de Grote werd verdeeld.',
  1579:'Je ziet twee unies: één in het noorden en één in het zuiden. Zo kozen de gewesten in 1579 een kant in de Opstand tegen Filips II.',
  1648:'Je ziet de Republiek naast de Spaanse Nederlanden. Spanje erkende de Republiek in 1648.',
  1815:'Noord en zuid vormen samen één koninkrijk. Dat gebeurde na de val van Napoleon in 1815.',
  1923:'Polen staat weer op de kaart en Oost-Pruisen ligt los van Duitsland. Zo zag Europa eruit na de Eerste Wereldoorlog.',
  1993:'Duitsland is één land en de oostgrens ligt bij de rivier de Oder. Dat is na de hereniging van 1990.'
};
const kijkUitsnede = {125:'europa',1000:'europa',1579:'lage',1648:'lage',1815:'lage',1923:'europa',1993:'europa'};

// Perioden uit de examenstof vmbo GS/K/10: de staatkundige kaart van Europa per periode.
export const perioden = [
  ['Voor 1914','Voor 1914 bestond Polen niet als eigen staat. Het gebied was verdeeld tussen Duitsland, Rusland en Oostenrijk-Hongarije.',1900,1914],
  ['1918 – 1939: het interbellum','In het interbellum (de tijd tussen de twee wereldoorlogen) lag Oost-Pruisen los van de rest van Duitsland. Polen lag ertussen.',1918,1939],
  ['1939 – 1945: de Tweede Wereldoorlog','In de Tweede Wereldoorlog bezette Duitsland grote delen van Europa. Polen bestond toen niet als vrije staat.',1939,1945],
  ['1945 – 1989: de Koude Oorlog','In de Koude Oorlog was Duitsland in tweeën gedeeld: West-Duitsland en Oost-Duitsland.',1945,1989],
  ['Na 1990','Na 1990 is Duitsland weer één land en is de Koude Oorlog voorbij.',1990,2100]
];

const cover = text => ({x:8,y:5,w:396,h:40,text});
const opt = (text,mis) => [text,mis];

function tijdvakVraag(data,index) {
  const vak = tijdvakken.indexOf(data.period);
  if (vak < 0) return null;
  const choices = [vak-1,vak,vak+1].filter(n => n >= 0 && n < tijdvakken.length);
  const clue = aanwijzing[data.year] ?? `De kaart toont: ${data.title}.`;
  return {
    title:'Welk tijdvak hoort bij deze kaart?', blind:true,
    setup:'Het jaartal is afgedekt. Bekijk de gekleurde gebieden. Bedenk welke staten er bestaan.',
    state:at(index,kijkUitsnede[data.year] ?? 'europa','power'), cover:cover('Welk jaar? · Kijk naar de gebieden'),
    steps:[{kind:'keuze',prompt:'In welk tijdvak hoort deze kaart?',
      answers:choices.map(n => opt(`${tijdvakken[n]} (${vakJaren[n]})`, n < vak ? `Te vroeg. ${clue}` : `Te laat. ${clue}`)),
      correct:choices.indexOf(vak),
      hint:'Zoek één staat die je kent. Wanneer bestond die staat?',
      why:`${clue} Het peiljaar is ${data.year}.`}]
  };
}

function periodeVraag(data,index) {
  const correct = perioden.findIndex(([, ,from,to]) => data.year >= from && data.year <= to);
  if (correct < 0) return null;
  return {
    title:'Welke periode van de twintigste eeuw?', blind:true,
    setup:'Het jaartal is afgedekt. Op het examen moet je de staatkundige kaart van Europa per periode herkennen.',
    state:at(index,'europa','power'), cover:cover('Welk jaar? · Europa'),
    steps:[{kind:'keuze',prompt:'Bij welke periode hoort deze kaart?',
      answers:perioden.map(([label,mis]) => opt(label,mis)), correct,
      hint:'Kijk naar Duitsland. Is het één land, is het gedeeld, of ligt er een stuk los?',
      why:`${aanwijzing[data.year] ?? data.title} Het peiljaar is ${data.year}.`}]
  };
}

function klik(year,view,theme,{title,setup,prompt,targets,correct,mis,hint,why,compare=-1}) {
  if (!has(year) || targets.some(target => target.area === undefined && target.needsArea)) return null;
  return {title,setup,blind:true,state:at(find(year),view,theme,compare),
    steps:[{kind:'klik',prompt,targets,correct,mis,hint,why}]};
}

const area = (year,name) => region(year,name) ?? null;

const kaartLezen = [
  has(1648) && area(1648,'Republiek') && klik(1648,'lage','power',{
    title:'De Republiek in 1648',setup:'Je ziet de Lage Landen in 1648. Er staan drie letters op de kaart.',
    prompt:'Klik het gebied dat in 1648 bij de Republiek hoorde.',
    targets:[{id:'republiek',at:[5.9,52.6],area:area(1648,'Republiek')},
      {id:'spaans',at:[3.9,50.75],area:area(1648,'Spaanse Nederlanden')},
      {id:'luik',at:[5.35,50.6],area:area(1648,'Prinsbisdom Luik')}],
    correct:'republiek',
    mis:{spaans:'Dit gebied bleef onder de Spaanse koning. Daar liggen Brussel en Antwerpen. De Republiek lag noordelijker.',
      luik:'Dit is het prinsbisdom Luik. Een bisschop bestuurde het. Het hoorde niet bij de Republiek en niet bij Spanje.'},
    hint:'De Republiek lag in het noorden, aan de Noordzee en de Zuiderzee.',
    why:'De Republiek der Zeven Verenigde Nederlanden lag in het noorden. Spanje erkende haar in 1648 bij de Vrede van Münster.'}),
  has(1579) && area(1579,'Unie van Atrecht') && klik(1579,'lage','power',{
    title:'Twee unies in 1579',setup:'Je ziet de Lage Landen in 1579. Er staan drie letters op de kaart.',
    prompt:'Klik het gebied van de Unie van Atrecht.',
    targets:[{id:'atrecht',at:[3.7,50.42],area:area(1579,'Unie van Atrecht')},
      {id:'utrecht',at:[5.7,52.15],area:area(1579,'Unie van Utrecht')},{id:'brabant',at:[5.2,51.45]}],
    correct:'atrecht',
    mis:{utrecht:'Dit is de Unie van Utrecht. Deze gewesten in het noorden wilden verder strijden tegen Filips II.',
      brabant:'Dit is Brabant. Brabant als geheel hoorde in 1579 bij geen van beide unies. Wel sloten Brabantse steden als Antwerpen en Breda zich aan bij Utrecht.'},
    hint:'Atrecht heet in het Frans Arras. Die stad ligt in het zuiden, in Artesië.',
    why:'De Unie van Atrecht lag in het zuiden: Artesië, Henegouwen en Waals-Vlaanderen. Deze gewesten verzoenden zich in 1579 met Filips II.'}),
  has(1579,1648) && region(1579,'Breda (Unie van Utrecht)') && {
    title:'Welke stad bleef?',setup:'De gekleurde vlakken tonen 1579. De streeplijnen tonen 1648. Zoom in om de gearceerde cirkels goed te zien.',
    state:at(find(1579),'lage','power',find(1648)),alternate:{label:'Bekijk alleen 1648',state:at(find(1648),'lage','power')},
    steps:[{kind:'keuze',prompt:'De gearceerde cirkels zijn steden die in 1579 kort bij de Unie van Utrecht hoorden. Welke van deze steden lag in 1648 in de Republiek?',
      answers:[opt('Breda'),opt('Antwerpen','Antwerpen ligt buiten de streeplijn om de Republiek. In 1648 was de stad Spaans.'),
        opt('Venlo','Venlo lag in 1648 in Opper-Gelre. Dat gebied bleef Spaans. Kijk naar de streeplijn langs de Maas.')],correct:0,
      hint:'Zoek de streeplijn van 1648 om de Republiek. Welke cirkel ligt daarbinnen?',
      why:'Breda lag in 1648 in de Republiek. Antwerpen, Gent, Brugge, Ieper en Venlo hoorden in 1648 bij de Spaanse Nederlanden.'}]
  },
  has(1648) && region(1648,'Mogolrijk') && {
    title:'Tegelijk in de wereld',setup:'Je ziet de wereld in 1648, het jaar van de Vrede van Münster.',
    state:at(find(1648),'wereld','power'),
    steps:[{kind:'keuze',prompt:'In hetzelfde jaar werd in India een nieuwe hoofdstad klaar. In welk rijk lag die stad?',
      answers:[opt('Het Mogolrijk'),opt('Het Ottomaanse Rijk','Het Ottomaanse Rijk lag rond de Middellandse Zee en in het Midden-Oosten, niet in India.'),
        opt('Het Perzië van de Safaviden','Perzië lag ten westen van India. Kijk naar het vlak over India.')],correct:0,
      hint:'Zoek India op de wereldkaart. Welk vlak ligt daar?',
      why:'In 1648 was Shahjahanabad in Delhi klaar: de nieuwe hoofdstad van het Mogolrijk.'}]
  },
  has(125) && klik(125,'lage','power',{
    title:'De Romeinse grens',setup:'Je ziet de Lage Landen rond het jaar 125. Er staan drie letters op de kaart.',
    prompt:'Klik het gebied dat rond 125 binnen het Romeinse Rijk lag.',
    targets:[{id:'binnen',at:[4.4,50.9],area:area(125,'Romeinse Rijk')},{id:'noord',at:[6.4,53.05]},{id:'oost',at:[8.3,52.4]}],
    correct:'binnen',
    mis:{noord:'Dit gebied lag ten noorden van de Rijn. Daar woonden Friezen, buiten het rijk.',
      oost:'Dit gebied lag ten oosten van de Rijn, in Germania. Dat hoorde niet bij het rijk.'},
    hint:'De Rijn was de noordgrens. Het rijk lag ten zuiden van de rivier.',
    why:'De noordgrens van het Romeinse Rijk, de limes, liep langs de Rijn. Alles ten zuiden ervan hoorde bij het rijk.'}),
  has(1815) && klik(1815,'lage','power',{
    title:'Een nieuw koninkrijk in 1815',setup:'Je ziet de Lage Landen in 1815, na de val van Napoleon.',
    prompt:'Klik het Verenigd Koninkrijk der Nederlanden van koning Willem I.',
    targets:[{id:'vkn',at:[5.0,51.6],area:area(1815,'Verenigd Koninkrijk der Nederlanden')},
      {id:'frankrijk',at:[3.0,49.4],area:area(1815,'Koninkrijk Frankrijk')},{id:'duits',at:[7.9,51.5]}],
    correct:'vkn',
    mis:{frankrijk:'Dit is Frankrijk. Na Napoleon kreeg Frankrijk weer een koning, maar het werd kleiner.',
      duits:'Dit gebied lag in de Duitse staten, onder meer Pruisen. Het hoorde niet bij het koninkrijk van Willem I.'},
    hint:'Het koninkrijk van Willem I bestond uit het huidige Nederland én België.',
    why:'In 1815 werden noord en zuid samen één koninkrijk. In 1830 scheidde België zich af.'}),
  has(1993) && klik(1993,'lage','all',{
    title:'Maastricht in 1993',setup:'In 1993 richtte het Verdrag van Maastricht de Europese Unie op. Zoek Maastricht op de kaart.',
    prompt:'Klik het land waarin Maastricht ligt.',
    targets:[{id:'nl',at:[5.9,52.6],area:area(1993,'Nederland')},{id:'be',at:[4.4,50.7],area:area(1993,'België')},
      {id:'de',at:[8.0,52.4],area:area(1993,'Duitsland')}],
    correct:'nl',
    mis:{be:'Maastricht ligt vlak bij de Belgische grens, maar niet in België. Kijk in welk vlak de stip ligt.',
      de:'Maastricht ligt vlak bij Duitsland, maar niet in Duitsland. Kijk in welk vlak de stip ligt.'},
    hint:'Zoek de stip van Maastricht. Kijk in welk gekleurd vlak hij ligt.',
    why:'Maastricht ligt in het zuiden van Nederland, in Limburg. Daar werd het verdrag in 1992 getekend.'}),
  has(1923) && klik(1923,'europa','power',{
    title:'Een nieuw land na de Eerste Wereldoorlog',setup:'Je ziet Europa in 1923.',
    prompt:'Klik het land dat na de Eerste Wereldoorlog weer onafhankelijk werd.',
    targets:[{id:'polen',at:[23.5,52.2],area:area(1923,'Polen')},{id:'duits',at:[10.3,51.2],area:area(1923,'Duitsland')},
      {id:'oostpruisen',at:[21.3,54.3],area:area(1923,'Oost-Pruisen (Duitsland)')}],
    correct:'polen',
    mis:{duits:'Dit is Duitsland. Duitsland verloor juist gebied na de oorlog.',
      oostpruisen:'Dit is Oost-Pruisen. Het lag los van de rest van Duitsland, maar hoorde wel bij Duitsland.'},
    hint:'Dit land werd in 1918 weer onafhankelijk. De hoofdstad is Warschau.',
    why:'Polen was meer dan honderd jaar verdeeld geweest. In 1918 werd het weer een eigen staat.'}),
  has(1000) && {
    title:'Utrecht rond het jaar 1000',setup:'Je ziet Europa rond 1000. Zoek Utrecht en lees de legenda.',
    state:at(find(1000),'lage','all',-1,'Utrecht'),
    steps:[{kind:'keuze',prompt:'Onder welk rijk viel Utrecht rond 1000?',
      answers:[opt('Het Ottoonse rijk'),opt('West-Francië','West-Francië lag ten westen van de Schelde. Utrecht ligt oostelijker. Kijk naar de kleur.'),
        opt('De Republiek','De Republiek ontstond pas rond 1588. Rond 1000 bestond die nog niet.')],correct:0,
      hint:'Zoek de stip van Utrecht. Kijk in welk gekleurd vlak hij ligt en lees de legenda.',
      why:'Utrecht lag in het Ottoonse rijk. De bisschop van Utrecht kreeg daar ook wereldlijke macht.'}]
  }
].filter(Boolean);

const volgorde = (title,setup,prompt,items,why) => ({title,setup,blind:true,cover:cover('Tijdlijn · zet in de goede volgorde'),state:at(0,'europa','power'),
  steps:[{kind:'volgorde',prompt,items,ends:'Bovenaan staat het oudste.',
    reversed:'Je hebt de volgorde omgedraaid. Zet het oudste bovenaan.',
    mis:'Bedenk bij elk item in welk tijdvak het hoort.',hint:'Nummer de tijdvakken van 1 tot 10. Romeinen horen bij tijdvak 2, wereldoorlogen bij tijdvak 9.',why}]});

const tijdHerkennen = [
  ...snapshots.map(tijdvakVraag),
  ...snapshots.map((data,index) => data.year >= 1900 ? periodeVraag(data,index) : null),
  volgorde('Kaarten op volgorde','Elke regel beschrijft een kaart uit dit lab.','Zet de kaarten op volgorde van oud naar nieuw.',
    [125,1648,1815,1993].filter(year => find(year) >= 0).map(year => snapshots[find(year)].title),
    'Romeinen (tijdvak 2), de Republiek (6), het koninkrijk van Willem I (8) en samenwerking na 1990 (10).'),
  volgorde('Tijdvakken op volgorde','De tien tijdvakken helpen je om gebeurtenissen te ordenen.','Zet deze tijdvakken op volgorde van oud naar nieuw.',
    [2,5,7,8].map(n => tijdvakken[n]),'Monniken en ridders (3), regenten en vorsten (6), burgers en stoommachines (8), wereldoorlogen (9).')
].filter(Boolean);

const vergelijken = [
  has(1923,1993) && klik(1993,'europa','power',{
    title:'Duitsland wordt kleiner',setup:'De gekleurde vlakken tonen 1993. De streeplijnen tonen 1923.',compare:find(1923),
    prompt:'Klik een gebied dat in 1923 bij Duitsland hoorde, maar in 1993 niet meer.',
    targets:[{id:'verloren',at:[16.6,53.2]},{id:'berlijn',at:[12.6,52.3]},{id:'beieren',at:[11.4,48.9]}],
    correct:'verloren',
    mis:{berlijn:'Dit gebied hoort in beide jaren bij Duitsland. Zoek een plek tussen de streeplijn en het gekleurde vlak.',
      beieren:'Dit gebied hoort in beide jaren bij Duitsland. Zoek een plek tussen de streeplijn en het gekleurde vlak.'},
    hint:'Volg de oostgrens. Waar ligt de streeplijn verder naar het oosten dan het gekleurde vlak?',
    why:'Na de Tweede Wereldoorlog verloor Duitsland zijn oostelijke gebieden aan Polen. De nieuwe grens volgde de Oder en de Neisse.'}),
  has(1648,1815) && {
    title:'Van Republiek naar koninkrijk',setup:'De gekleurde vlakken tonen 1815. De streeplijnen tonen 1648. Let op het gebied bij Brussel.',
    state:at(find(1815),'lage','all',find(1648),'Brussel'),alternate:{label:'Bekijk alleen 1648',state:at(find(1648),'lage','power')},
    steps:[{kind:'keuze',prompt:'Wat is er tussen 1648 en 1815 veranderd in het bestuur?',
      answers:[opt('Noord en zuid liggen in 1815 in één koninkrijk.'),
        opt('Brussel hoorde in beide jaren bij de Republiek.','In 1648 lag Brussel in de Spaanse Nederlanden, niet in de Republiek. Bekijk de streeplijnen.'),
        opt('In 1815 werd al de Europese Unie opgericht.','De Europese Unie ontstond pas in 1993. Kijk naar de legenda van 1815.')],correct:0,
      hint:'De streeplijnen horen bij 1648. De kleurvlakken horen bij 1815.',
      why:'In 1648 waren noord en zuid gescheiden. In 1815 vormden ze samen één koninkrijk onder Willem I.'}]
  },
  has(1923,1993) && {
    title:'De oostgrens van Duitsland',setup:'De gekleurde vlakken tonen 1993. De streeplijnen tonen 1923.',
    state:at(find(1993),'europa','power',find(1923)),
    steps:[{kind:'keuze',prompt:'Hoe is de oostgrens van Duitsland veranderd tussen 1923 en 1993?',
      answers:[opt('De grens ligt in 1993 verder naar het westen.'),
        opt('De grens ligt in 1993 verder naar het oosten.','Kijk goed: het gekleurde vlak van 1993 stopt eerder dan de streeplijn van 1923.'),
        opt('De grens is niet veranderd.','Vergelijk de streeplijn met de rand van het gekleurde vlak. Ze liggen niet op dezelfde plek.')],correct:0,
      hint:'Vergelijk de rand van het gekleurde vlak met de streeplijn aan de oostkant.',
      why:'Duitsland verloor na 1945 gebied in het oosten. De grens met Polen kwam bij de Oder en de Neisse te liggen.'}]
  },
  has(1648) && {
    title:'Kies de passende schaal',setup:'Bekijk de verbinding Amsterdam–Java op de wereldkaart.',
    state:at(find(1648),'wereld','trade',-1,'Batavia'),alternate:{label:'Bekijk de route vanuit Europa',state:at(find(1648),'europa','trade',-1,'Amsterdam')},
    steps:[{kind:'keuze',prompt:'Wat laat deze wereldkaart goed zien?',
      answers:[opt('Via welke zeeën en langs welke continenten de verbinding ongeveer liep.'),
        opt('Bij welk Amsterdams pakhuis het schip laadde.','Zo veel detail past niet op een wereldkaart. Daarvoor heb je een stadskaart nodig.'),
        opt('Hoeveel mensen op Java onder dwang werkten.','Een routekaart toont geen aantallen mensen. Daarvoor heb je andere bronnen nodig.')],correct:0,
      hint:'Een wereldkaart heeft een kleine schaal: weinig detail, veel gebied.',
      why:'De wereldkaart maakt de lange zeeverbinding zichtbaar. Lokale en sociale details vragen andere bronnen.'}],
    extra:[{kind:'keuze',prompt:'Welke extra bron helpt om de macht van de VOC buiten Batavia te onderzoeken?',
      answers:[opt('Een bron over de gedwongen productie van nootmuskaat op Banda.'),opt('Een kaart van de huidige EU.','Die kaart gaat over een veel latere tijd.'),
        opt('De coördinaten van Amsterdam.','Die vertellen alleen waar de stad ligt, niet hoe de VOC macht uitoefende.')],correct:0,
      hint:'Zoek bewijs over productie en dwang buiten de havenstad.',
      why:'De productie op Banda laat zien hoe handelsmacht en geweld ook buiten de havenstad samenhingen.'}]
  },
  has(1648,1993) && {
    title:'Wat bleef ongeveer gelijk?',setup:'De gekleurde vlakken tonen 1993. De streeplijnen tonen 1648.',
    state:at(find(1993),'lage','power',find(1648)),
    steps:[{kind:'keuze',prompt:'Welke grens van 1648 lijkt op een grens van 1993?',
      answers:[opt('De grens tussen de Republiek en de Spaanse Nederlanden lijkt op de grens tussen Nederland en België.'),
        opt('De grens van de Republiek lijkt op de grens van Duitsland.','De Republiek lag niet in Duitsland. Kijk naar de zuidgrens van de Republiek.'),
        opt('Er lijkt geen enkele grens op elkaar.','Kijk naar de streeplijn ten noorden van Antwerpen. Ligt daar in 1993 ook een grens?')],correct:0,
      hint:'Volg de streeplijn ten noorden van Antwerpen en vergelijk die met de rand van Nederland.',
      why:'De grens tussen noord en zuid uit de Tachtigjarige Oorlog is grotendeels de grens tussen Nederland en België gebleven.'}]
  },
  has(1000,1648) && {
    title:'Wat gebeurde er met de grens bij de Schelde?',setup:'De gekleurde vlakken tonen 1648. De streeplijnen tonen het jaar 1000. Zoek de rivier de Schelde bij Gent en Antwerpen.',
    state:at(find(1648),'lage','power',find(1000)),alternate:{label:'Bekijk alleen het jaar 1000',state:at(find(1000),'lage','power')},
    steps:[{kind:'keuze',prompt:'In 1000 lag er een grens langs de Schelde. Wat zie je in 1648 op die plek?',
      answers:[opt('Daar ligt geen grens meer: beide oevers horen bij de Spaanse Nederlanden.'),
        opt('De grens van de Republiek volgt precies de Schelde.','De Republiek ligt noordelijker. Bij Gent en Antwerpen hebben beide oevers dezelfde kleur.'),
        opt('Het Ottoonse rijk bestaat in 1648 nog steeds.','Het Ottoonse rijk staat niet in de legenda van 1648. De streeplijn hoort bij het jaar 1000.')],correct:0,
      hint:'Zoek de streeplijn bij Gent en Antwerpen. Welke kleur hebben de vlakken aan beide kanten?',
      why:'Een oude grens kan verdwijnen. In 1648 vielen Vlaanderen en Brabant aan beide kanten van de Schelde onder de Spaanse koning.'}]
  }
].filter(Boolean);

const verklaren = [
  has(1648) && region(1648,'Maastricht (gedeeld bestuur)') && {
    title:'Twee heren in Maastricht',setup:'Bekijk de Lage Landen in 1648. Maastricht is gearceerd. Zoom in met + om het goed te zien.',
    state:at(find(1648),'lage','power'),
    steps:[{kind:'keuze',prompt:'Wat betekent de arcering in twee kleuren bij Maastricht?',
      answers:[opt('De Republiek en de prinsbisschop van Luik bestuurden de stad samen.'),
        opt('Maastricht hoorde alleen bij de Republiek.','Kijk naar de legenda: in de arcering zitten twee kleuren. Eén ervan hoort bij Luik.'),
        opt('Maastricht hoorde bij de Spaanse Nederlanden.','De kleur van de Spaanse Nederlanden zit niet in de arcering. Lees de legenda.')],correct:0,
      hint:'Lees de legenda onder de kaart. Welke twee kleuren zie je in de strepen?',
      why:'Maastricht had twee heren. Na 1632 deelden de Staten-Generaal van de Republiek en de prinsbisschop van Luik het bestuur. Dat heet tweeherigheid.'}],
    extra:[{kind:'keuze',prompt:'Waarom past gedeeld bestuur slecht op een kaart met gekleurde vlakken?',
      answers:[opt('Een vlak geeft één heer per gebied. Gedeelde rechten en rechtspraak passen daar niet in.'),
        opt('Maastricht was te klein om te besturen.','De grootte is niet het probleem. Het gaat om wie de macht had.'),
        opt('In 1648 bestonden er nog geen kaarten.','Er waren in 1648 wel kaarten. Het probleem zit in hoe je macht tekent.')],correct:0,
      hint:'Hoeveel heren kan één kleurvlak laten zien?',
      why:'Een kaart vereenvoudigt. Voor gedeelde macht heb je een aparte arcering of een tekst nodig.'}]
  },
  has(1648) && {
    title:'Waar is Flevoland?',setup:'Bekijk de Lage Landen in 1648. Lees het bijschrift onder de kaart.',
    state:at(find(1648),'lage','all',-1,'Amsterdam'),alternate:{label:'Bekijk 1993',state:at(find(1993),'lage','all')},
    steps:[{kind:'keuze',prompt:'Waarom staat Flevoland niet op de kaart van 1648?',
      answers:[opt('Flevoland was toen nog water: de Zuiderzee. Het land is pas in de twintigste eeuw drooggelegd.'),
        opt('De kaartmaker is Flevoland vergeten.','Het bijschrift zegt dat het water de kust van toen toont. Flevoland bestond nog niet.'),
        opt('Flevoland hoorde in 1648 bij een ander land.','Er was daar helemaal geen land. Kijk naar de kleur: het is zee.')],correct:0,
      hint:'Vergelijk met 1993. Wat is er tussen Amsterdam en Urk veranderd?',
      why:'Tot de Afsluitdijk (1932) lag hier de Zuiderzee. De Flevopolders vielen droog in 1957 en 1968.'}]
  },
  has(125) && {
    title:'Een grens bij de Rijn',setup:'Bekijk de kaart van rond 125 en lees de informatie bij Nijmegen.',
    state:at(find(125),'lage','all',-1,'Nijmegen'),
    steps:[{kind:'keuze',prompt:'Wat kun je verdedigen met de kaart en de bron bij Nijmegen?',
      answers:[opt('De Rijn lag in een Romeinse grenszone.'),
        opt('Rond 125 bestond het Koninkrijk der Nederlanden al.','Een koninkrijk der Nederlanden bestond pas vanaf 1815. Kijk naar het jaartal.'),
        opt('Romeinen gebruikten de rivieren niet.','De bron zegt dat er bij Nijmegen een legerplaats aan de Rijn lag. Romeinen gebruikten de rivier juist.')],correct:0,
      hint:'Zoek Nijmegen bij de noordrand van het Romeinse gebied.',
      why:'De Rijn vormde een grenszone. Bij Nijmegen lag een legerplaats.'}],
    extra:[{kind:'keuze',prompt:'Waarom is een grenslijn op de kaart een vereenvoudiging?',
      answers:[opt('Een grens kon tegelijk een verdedigingszone en een plek voor handel en contact zijn.'),
        opt('De Romeinen hadden geen grenzen.','Ze hadden wel een grens: de limes. Maar die was meer dan een lijn.'),
        opt('Rivieren veranderen nooit van loop.','Rivieren veranderen juist wel van loop. Dat is niet waarom de lijn vereenvoudigt.')],correct:0,
      hint:'Denk aan wat er langs de limes gebeurde: soldaten, maar ook handel.',why:'Langs de limes lagen forten, maar er werd ook gehandeld met mensen aan de overkant.'}]
  },
  has(1923) && {
    title:'Europa na de oorlog',setup:'Bekijk de gebieden in 1923. Lees de informatie bij Warschau.',
    state:at(find(1923),'europa','all',-1,'Warschau'),
    steps:[{kind:'keuze',prompt:'Welke conclusie kun je verdedigen?',
      answers:[opt('Polen was weer onafhankelijk. De grenzen ontstonden in verschillende stappen.'),
        opt('Alle grenzen lagen in 1918 meteen vast.','De bron zegt dat de grenzen in verschillende verdragen en conflicten werden bepaald.'),
        opt('De oorlog veranderde nergens het bestuur.','Polen bestond in 1914 niet als staat. In 1923 wel. Dat is een grote verandering.')],correct:0,
      hint:'Lees wat de bron vertelt over de periode ná 1918.',
      why:'Verdragen en conflicten bepaalden samen de uiteindelijke grenzen.'}]
  },
  has(1993) && {
    title:'Samenwerken en grenzen',setup:'Bekijk Maastricht en de grenzen in 1993.',
    state:at(find(1993),'lage','all',-1,'Maastricht'),
    steps:[{kind:'keuze',prompt:'Wat volgt uit het verdrag en de kaart?',
      answers:[opt('De EU ontstond terwijl de lidstaten hun landsgrenzen hielden.'),
        opt('Nederland en België werden één land.','De kaart toont Nederland en België als aparte vlakken.'),
        opt('De landsgrenzen verdwenen uit Europa.','Op de kaart staan in 1993 nog steeds landsgrenzen.')],correct:0,
      hint:'De gekleurde vlakken tonen afzonderlijke staten.',
      why:'Landen gingen meer samenwerken, maar bleven aparte staten.'}],
    extra:[{kind:'keuze',prompt:'Waarom geeft een kaart met staatsgrenzen een onvolledig beeld van de EU?',
      answers:[opt('Staatsgrenzen tonen niet welke regels en bevoegdheden landen delen.'),
        opt('De kaart bewijst dat alle Europese landen in 1993 lid waren.','Een kaart met grenzen zegt niets over lidmaatschap.'),
        opt('De kaart toont dat er geen regeringen meer waren.','Elk land had nog zijn eigen regering.')],correct:0,
      hint:'Denk aan afspraken die over grenzen heen gaan.',
      why:'Je hebt een bron over het verdrag nodig om te zien welke regels en bevoegdheden landen deelden.'}]
  },
  has(1815) && {
    title:'Een koninkrijk dat uit elkaar ging',setup:'Bekijk 1815 en lees de informatie bij Brussel.',
    state:at(find(1815),'lage','all',-1,'Brussel'),
    steps:[{kind:'keuze',prompt:'Wat vertelt de bron over de kaart na 1830?',
      answers:[opt('Het zuiden scheidde zich af. De kaart van 1815 klopte daarna niet meer.'),
        opt('Het koninkrijk groeide na 1830 verder naar het zuiden.','De bron zegt dat België zich in 1830 onafhankelijk verklaarde. Het koninkrijk werd dus kleiner.'),
        opt('Na 1830 hoorde Brussel bij Frankrijk.','België werd een eigen land, niet een deel van Frankrijk.')],correct:0,
      hint:'Lees het laatste zinnetje van de bron bij Brussel.',
      why:'Een kaart is een momentopname. In 1830 riep België de onafhankelijkheid uit.'}]
  }
].filter(Boolean);

export const levels = [
  {id:'lezen',title:'Kaart lezen',text:'Wijs gebieden aan en lees de legenda. 6 vragen, 5 in één keer goed = beheerst.',tasks:kaartLezen},
  {id:'tijd',title:'Tijd herkennen',text:'Welk tijdvak of welke periode hoort bij de kaart? Zet kaarten op volgorde.',tasks:tijdHerkennen},
  {id:'vergelijken',title:'Kaarten vergelijken',text:'Leg twee kaarten over elkaar en beschrijf de verandering.',tasks:vergelijken},
  {id:'verklaren',title:'Verklaren met bronnen',text:'Combineer de kaart met de informatie bij een plaats.',tasks:verklaren}
];

export const lessons = [
  {id:'gt-legenda',short:'Kaart lezen',title:'Zo lees je een historische kaart',
    text:'Kijk eerst naar de <strong>titel</strong> en het <strong>jaartal</strong>. Lees dan de <strong>legenda</strong>: welke kleur hoort bij welk gebied? Kijk ten slotte naar de <strong>schaal</strong>: zie je een land, Europa of de hele wereld?',
    look:'Linksboven staat 1648 en de uitsnede Lage Landen. Onder het beeld staat de legenda met drie gebieden.',
    term:['Legenda','de uitleg van de kleuren en tekens op een kaart.'],state:at(Math.max(0,find(1648)),'lage','power')},
  {id:'gt-peiljaar',short:'Peiljaar',title:'Een peiljaar is een momentopname',
    text:'Een kaart laat zien hoe het er in één jaar uitzag. Dat jaar heet het <strong>peiljaar</strong>. Je deelt de geschiedenis in tien <strong>tijdvakken</strong> in. Zo weet je welke periode bij een kaart hoort.',
    look:'Rond 125 ligt het Romeinse Rijk rond de hele Middellandse Zee. Dat is de Tijd van Grieken en Romeinen (tijdvak 2).',
    term:['Tijdvak','een periode met een eigen naam, zoals de Tijd van regenten en vorsten (1600–1700).'],state:at(Math.max(0,find(125)),'europa','power'),
    advanced:'Een peiljaar zegt niets over wat ervoor of erna gebeurde. Grenzen veranderden vaak geleidelijk of door oorlogen tussen twee peiljaren.'},
  {id:'gt-limes',short:'Romeinse grens',title:'De Rijn als grens',
    text:'Rond 125 liep de noordgrens van het Romeinse Rijk langs de Rijn. Die grens heet de <strong>limes</strong>. Bij Nijmegen lag een Romeinse legerplaats.',
    look:'Nijmegen ligt net binnen het gekleurde vlak. Ten noorden van de Rijn ligt het gebied buiten het rijk.',
    term:['Limes','de grens van het Romeinse Rijk, met forten en wachttorens.'],state:at(Math.max(0,find(125)),'lage','all',-1,'Nijmegen'),
    advanced:'Een grens kon tegelijk een verdedigingszone en een plek voor handel en contact zijn.'},
  {id:'gt-republiek',short:'Republiek',title:'Een verdrag verandert het bestuur',
    text:'In 1648 erkende Spanje bij de Vrede van Münster de <strong>Republiek</strong>. Het zuiden bleef Spaans. Luik was een apart gebied: een <strong>prinsbisdom</strong>.',
    look:'Je ziet drie gekleurde vlakken: de Republiek in het noorden, de Spaanse Nederlanden en het prinsbisdom Luik. Maastricht is gearceerd: die stad had twee heren tegelijk.',
    term:['Prinsbisdom','een gebied waar een bisschop ook de wereldlijke vorst was.'],state:at(Math.max(0,find(1648)),'lage','power'),
    advanced:'De kaart gebruikt vlakken voor gezag. Plaatselijke rechten en gedeelde macht pasten vaak niet in één vlak.'},
  {id:'gt-vergelijken',short:'Vergelijken',title:'Leg twee kaarten over elkaar',
    text:'In 1815 vormen noord en zuid samen één <strong>koninkrijk</strong> onder Willem I. Vergelijk het gekleurde vlak met de streeplijn van 1648. Zo zie je wat er veranderd is.',
    look:'De streeplijnen tonen 1648. Het gekleurde vlak toont 1815. Het zuiden hoort er nu bij.',
    term:['Vergelijken','dezelfde plek op dezelfde schaal in twee jaren bekijken en het verschil beschrijven.'],state:at(Math.max(0,find(1815)),'lage','power',find(1648)),
    advanced:'Vergelijk pas nadat je hetzelfde gebied op dezelfde schaal hebt bekeken.'},
  {id:'gt-interbellum',short:'Na 1918',title:'Europa na de Eerste Wereldoorlog',
    text:'Na 1918 veranderde de kaart van Europa sterk. <strong>Polen</strong> werd weer een eigen staat. Duitsland verloor gebied. Oost-Pruisen lag los van de rest van Duitsland. Deze periode heet het <strong>interbellum</strong>.',
    look:'Polen ligt tussen Duitsland en Oost-Pruisen. Oost-Pruisen heeft dezelfde kleur als Duitsland: het hoorde erbij.',
    term:['Interbellum','de tijd tussen de twee wereldoorlogen (1918–1939).'],state:at(Math.max(0,find(1923)),'europa','power')},
  {id:'gt-eu',short:'Na 1990',title:'Eén Duitsland en de Europese Unie',
    text:'In 1990 werd Duitsland weer één land. Het verloor na 1945 wel gebied in het oosten. In 1993 trad het Verdrag van Maastricht in werking: de <strong>Europese Unie</strong> ontstond. De landen bleven wel aparte staten.',
    look:'De streeplijn toont Duitsland in 1923. Het gekleurde vlak van 1993 stopt veel eerder in het oosten.',
    term:['Europese Unie','een samenwerking van landen met gedeelde regels, opgericht met het Verdrag van Maastricht.'],state:at(Math.max(0,find(1993)),'europa','power',find(1923)),
    advanced:'Op het vmbo-examen herken je de kaart van Europa per periode: voor 1914, het interbellum, de Tweede Wereldoorlog, de Koude Oorlog en na 1990.'},
  {id:'gt-schaal',short:'Wereldroute',title:'Volg de verbinding naar Java',
    text:'Rond 1648 verbond de VOC de Republiek met Azië over zee. Op een <strong>wereldkaart</strong> zie je hoe ver Java van Nederland lag. Details zoals havens zie je dan niet.',
    look:'De lijn buigt om Afrika heen naar Batavia op Java.',
    term:['Schaal','hoe sterk een kaart verkleint. Een wereldkaart toont veel gebied met weinig detail.'],state:at(Math.max(0,find(1648)),'wereld','trade',-1,'Batavia'),
    advanced:'De lijn staat voor een handelsnetwerk. De VOC controleerde sommige havens en productiegebieden met geweld.'}
];
