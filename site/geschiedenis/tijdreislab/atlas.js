import {gebieden} from './grenzen.js';

// Gebieden: zie bronnen/geschiedenis-ontwikkelronde/kaartdata (Natural Earth en eigen intekening).
export const snapshots = [
  {
    year: 125, period: 'Tijd van Grieken en Romeinen',
    title: 'Het Romeinse Rijk rond de Noordzee',
    regions: gebieden[125],
    places: [
      ['Nijmegen',5.86,51.84,'Bij Nijmegen lag een Romeinse legerplaats. De Rijn maakte deel uit van de noordgrens van het rijk.','canon-limes'],
      ['Rome',12.5,41.9,'Vanuit Rome bestuurden keizers een rijk rond de Middellandse Zee.','brit-rome'],
      ['Alexandrië',29.92,31.2,'Graan uit Egypte was belangrijk voor de bevoorrading van Rome.','brit-rome']
    ],
    canon: ['canon-limes'],
    route: {name:'Graan uit Egypte', van:'Alexandrië', naar:'Rome', points:[[29.92,31.2],[24,34],[16,36],[12,39],[12.5,41.9]], context:'Vervoer over de Middellandse Zee verbond Egypte met Italië.'}
  },
  {
    year: 1000, period: 'Tijd van monniken en ridders',
    title: 'De Lage Landen in een netwerk van rijken',
    regions: gebieden[1000],
    places: [
      ['Utrecht',5.12,52.09,'De bisschop van Utrecht kreeg wereldlijke macht. Grote delen van de huidige Lage Landen lagen in het Ottoonse rijk.','canon-willibrord'],
      ['Brugge',3.22,51.21,'Vlaanderen lag grotendeels onder de Franse kroon. Het gezag werd gedeeld met plaatselijke machthebbers.','brit-flanders'],
      ['Constantinopel',28.98,41,'Constantinopel was het centrum van het Oost-Romeinse Rijk en een belangrijk knooppunt tussen Europa en Azië.','brit-byz'],
      ['Aken',6.08,50.78,'Karel de Grote woonde aan het eind van zijn leven in Aken. Hij stierf er in 814. Na zijn dood werd zijn rijk verdeeld. West-Francië en het Ottoonse rijk op deze kaart komen uit die verdeling voort.','canon-karel']
    ],
    canon: ['canon-willibrord','canon-karel'],
    route: {name:'Noordzeehandel', van:'Utrecht', naar:'York', points:[[5.12,52.09],[4,53],[3,54],[0,54],[-1.08,53.96]], context:'Rivieren en kustvaart verbonden de Lage Landen met onder meer York. De lijn toont een mogelijke verbinding.'}
  },
  {
    year: 1648, period: 'Tijd van regenten en vorsten',
    title: 'De Republiek wordt erkend',
    regions: gebieden[1648],
    places: [
      ['Amsterdam',4.9,52.37,'De Amsterdamse haven was verbonden met de Oostzee en met koloniale handelsnetwerken.','canon-voc'],
      ['Münster',7.63,51.96,'Spanje erkende bij de Vrede van Münster de Republiek der Zeven Verenigde Nederlanden.','canon-munster'],
      ['Batavia',106.85,-6.18,'Batavia was een machtscentrum van de VOC in Azië. De VOC gebruikte ook geweld en dwang om handel te beheersen.','canon-voc'],
      ['Beemster',4.91,52.55,'De Beemster was een groot meer in Noord-Holland. Rond 1612 was het drooggelegd. Boeren kregen zo nieuw land om voedsel te verbouwen.','canon-beemster'],
      ['Elmina',-1.35,5.08,'Fort Elmina, in het huidige Ghana, was de belangrijkste Nederlandse handelspost aan de Afrikaanse kust. Nederlandse handelaren kochten daar tot slaaf gemaakte mensen, in ruil voor onder meer stof, metaal en wapens.','canon-slavernij']
    ],
    canon: ['canon-voc','canon-beemster','canon-slavernij','canon-atlasmaior'],
    route: {name:'VOC-verbinding met Java', van:'Amsterdam', naar:'Java', points:[[4.9,52.37],[5.15,52.62],[4.82,53.03],[4.0,52.6],[2.3,51.35],[1.5,51.0],[-1.5,50.2],[-5.5,49.3],[-12,35],[-19,6],[-15,-24],[19,-37],[63,-33],[93,-15],[106.85,-6.18]], context:'Deze schematische zeeverbinding loopt via de Zuiderzee, Texel en het Kanaal om Kaap de Goede Hoop. De VOC combineerde handel met koloniale macht.'}
  },
  {
    year: 1815, period: 'Tijd van burgers en stoommachines',
    title: 'Een koninkrijk na Napoleon',
    regions: gebieden[1815],
    places: [
      ['Brussel',4.35,50.85,'Het noorden en zuiden hoorden bij één koninkrijk onder Willem I. België riep in 1830 de onafhankelijkheid uit.','canon-willem'],
      ['Wenen',16.37,48.2,'Tijdens het Congres van Wenen herschikten Europese mogendheden de macht na de Napoleontische oorlogen.','brit-vienna'],
      ['Port-au-Prince',-72.34,18.54,'Haïti was sinds 1804 onafhankelijk na een revolutie van tot slaaf gemaakte mensen.','brit-haiti'],
      ['Waterloo',4.4,50.68,'Napoleon kwam in 1815 nog even terug aan de macht in Frankrijk. Bij Waterloo werd hij definitief verslagen.','canon-napoleon']
    ],
    canon: ['canon-napoleon','canon-willem'],
    route: {name:'Noordzee en Rijn', van:'Rotterdam', naar:'Keulen', points:[[4.48,51.92],[5.4,51.88],[6.1,51.85],[6.76,51.44],[6.96,50.94]], context:'Riviervervoer verbond Rotterdam met het Duitse achterland. De lijn geeft de verbinding aan.'}
  },
  {
    year: 1923, period: 'Tijd van wereldoorlogen',
    title: 'Europa na de Eerste Wereldoorlog',
    regions: gebieden[1923],
    places: [
      ['Den Haag',4.3,52.08,'Nederland was neutraal in de Eerste Wereldoorlog. Oorlog, vluchtelingen en schaarste hadden wel gevolgen.','canon-wo1'],
      ['Versailles',2.13,48.8,'Het vredesverdrag met Duitsland werd in Versailles ondertekend. Polen was sinds 1918 weer onafhankelijk.','brit-versailles'],
      ['Warschau',21.01,52.23,'Polens grenzen werden na 1918 in verschillende verdragen en conflicten bepaald. De kaart toont een grof beeld van die naoorlogse herschikking.','brit-versailles'],
      ['Parijs',2.35,48.86,'De vredesconferentie ging ook over Duitse koloniën. Volkenbondmandaten brachten gebieden onder bestuur van andere mogendheden.','brit-mandate']
    ],
    canon: ['canon-wo1'],
    route: {name:'Havens aan de Noordzee', van:'Rotterdam', naar:'Londen', points:[[4.48,51.92],[3.4,52],[2,52.35],[.4,51.7],[-.12,51.5]], context:'Rotterdam en Londen lagen aan een drukke vaarverbinding. De kaart toont geen gemeten goederenstroom.'}
  },
  {
    year: 1993, period: 'Tijd van televisie en computer',
    title: 'Samenwerken over grenzen',
    regions: gebieden[1993],
    places: [
      ['Maastricht',5.69,50.85,'Het Verdrag van Maastricht werd in 1992 getekend. Het trad in 1993 in werking en richtte de Europese Unie op.','eu-maastricht'],
      ['Berlijn',13.4,52.52,'Duitsland werd in 1990 één staat. Berlijn had tijdens de Koude Oorlog een muur tussen oost en west.','brit-berlin'],
      ['Jakarta',106.85,-6.18,'Jakarta was de hoofdstad van het onafhankelijke Indonesië. Batavia was de vroegere koloniale naam.','canon-indonesie'],
      ['Srebrenica',19.3,44.1,'In 1993 riep de VN-Veiligheidsraad Srebrenica in Bosnië uit tot veilig gebied. Vanaf 1994 moesten Nederlandse VN-militairen dat bewaken. In 1995 veroverden Bosnisch-Servische troepen de stad. Zij vermoordden duizenden moslimmannen en -jongens.','canon-srebrenica'],
      ['Willemstad',-68.93,12.11,'Curaçao hoorde in 1993 bij de Nederlandse Antillen, een land binnen het Koninkrijk der Nederlanden. De Nederlandse Antillen bestonden tot 2010.','canon-caribisch']
    ],
    canon: ['canon-europa','canon-rotterdam','canon-caribisch','canon-srebrenica','canon-indonesie'],
    route: {name:'Rotterdam en het Europese achterland', van:'Rotterdam', naar:'Bazel', points:[[4.48,51.92],[5.4,51.88],[6.1,51.85],[6.76,51.44],[6.96,50.94],[7.59,47.56]], context:'De Rijn blijft een belangrijke handelsverbinding. Economische samenwerking laat staatsgrenzen bestaan.'}
  }
];

export const views = {
  europa:{label:'Europa', bounds:[-16,30,46,62]},
  lage:{label:'Lage Landen', bounds:[1,48.9,9,54.6]},
  wereld:{label:'Wereld', bounds:[-179,-62,179,79]}
};

export function inView([lon,lat], [west,south,east,north]) {
  return lon >= west && lon <= east && lat >= south && lat <= north;
}

export function visiblePlaces(snapshot, view) {
  return snapshot.places.filter(([, lon, lat]) => inView([lon,lat],views[view].bounds));
}
