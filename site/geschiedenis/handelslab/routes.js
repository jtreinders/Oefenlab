// Snelheid in km per reisdag (gemiddeld, inclusief rustige dagen) en lading in ton per vertrek.
// Onderbouwing en bronnen: zie 'Transportmodel' in Voor de docent (app.js).
export const means = {
  kogge:{name:'Kogge onder zeil',speed:100,capacity:100},
  caravan:{name:'Karavaan (ongeveer 100 kamelen)',speed:27,capacity:18},
  zeilschip:{name:'Oceaanzeilschip',speed:100,capacity:880},
  stoomschip:{name:'Stoomschip',speed:420,capacity:950}
};

export const routes = [
  {
    id:'hanze', title:'Hanze aan Noordzee en Oostzee', period:'ca. 1400', mode:'kogge',
    alternatives:[], view:[-2,49,26,61],
    fact:'Hanzesteden maakten afspraken over handel en bescherming van kooplieden. Kampen hoorde bij dit netwerk.',
    sources:['canon-hanze','hansemuseum'],
    legs:[
      {label:'Kampen → Lübeck',points:[[5.9,52.56],[5.3,52.85],[4.75,53],[4.3,53.35],[7.5,54.2],[7.6,55.6],[7.9,57.1],[10.6,57.95],[11.4,57.2],[12.65,56.05],[12.8,55.4],[12.6,54.9],[11.3,54.3],[10.69,53.87]],km:1400,cargo:'Laken en zout',flow:'goederen'},
      {label:'Lübeck → Gdańsk',points:[[10.69,53.87],[11.52,54.48],[13.2,55.04],[17.6,55.1],[18.65,54.35]],km:650,cargo:'Zout en laken oostwaarts. Graan en hout voeren ook westwaarts.',flow:'goederen'}
    ],
    perspectives:[
      ['Kooplieden','Afspraken en stapelplaatsen gaven aangesloten kooplieden toegang tot nieuwe markten.'],
      ['Producenten','Vraag naar graan en hout verbond het Oostzeegebied met steden verder naar het westen.'],
      ['Macht','Handelsprivileges golden selectief. Sommige steden en groepen hadden daardoor betere toegang tot markten.']
    ]
  },
  {
    id:'zijde', title:'Zijderoutes door Azië', period:'ca. 1300', mode:'caravan',
    alternatives:[], view:[23,23,113,51],
    fact:'De Zijderoutes waren een netwerk van land- en zeeroutes. Goederen wisselden vaak meerdere keren van eigenaar.',
    sources:['unesco-silk'],
    legs:[
      {label:'Xi’an → Kashgar',points:[[108.9,34.3],[103.8,36.1],[94.7,40.1],[89.2,42.9],[80.3,41.2],[76,39.5]],km:3700,cargo:'Onder meer zijde en keramiek',flow:'goederen'},
      {label:'Kashgar → Samarkand',points:[[76,39.5],[73.1,40.5],[70.7,40.3],[66.96,39.65]],km:1000,cargo:'Onder meer textiel en specerijen',flow:'goederen'},
      {label:'Samarkand → Tabriz',points:[[66.96,39.65],[64.4,39.8],[62.2,37.7],[59.6,36.3],[51.4,35.7],[46.3,38.1]],km:2350,cargo:'Onder meer textiel en metalen',flow:'goederen'}
    ],
    perspectives:[
      ['Handelaren','Een traject tussen twee handelsplaatsen kon één schakel zijn in een reis van duizenden kilometers.'],
      ['Reizigers','Reizigers namen talen, kennis en religieuze ideeën mee. De kaart laat plekken van uitwisseling zien.'],
      ['Macht','Lokale en regionale machthebbers beheersten doorgangen. Veiligheid en tol konden per gebied verschillen.']
    ]
  },
  {
    id:'voc', title:'VOC-netwerk naar Indonesië', period:'ca. 1650–1750', mode:'zeilschip',
    alternatives:[], view:[-26,-44,138,62],
    fact:'De VOC kreeg van de Republiek het recht om onder meer oorlog te voeren en verdragen te sluiten. In de Banda-eilanden gebruikte zij geweld om de handel in nootmuskaat te beheersen.',
    sources:['canon-voc','rijks-banda','rijks-slavernij'],
    legs:[
      {label:'Amsterdam → Kaap de Goede Hoop',points:[[4.9,52.37],[-5,48],[-18,23],[-22,-6],[-12,-35],[18.4,-34]],km:11500,cargo:'Onder meer zilver, proviand en uitrusting',flow:'goederen'},
      {label:'Kaap de Goede Hoop → Batavia',points:[[18.4,-34],[41,-38],[78,-36],[101,-12],[106.85,-6.18]],km:11000,cargo:'Goederen en voorraden. Op de terugreis onder meer textiel, thee en specerijen.',flow:'goederen'},
      {label:'Banda → Batavia',points:[[129.9,-4.5],[124,-5.7],[118,-6.8],[106.85,-6.18]],km:2750,cargo:'Onder meer nootmuskaat en foelie',flow:'goederen'}
    ],
    perspectives:[
      ['VOC','Een opgelegd monopolie moest concurrentie uitsluiten en gaf de VOC invloed op prijzen.'],
      ['Bandanezen','In 1621 doodden of verdreven VOC-troepen veel Bandanezen. Overlevenden vluchtten of werden tot slaaf gemaakt.'],
      ['Gedwongen arbeid','De VOC liet plantages op Banda draaien met arbeid van tot slaaf gemaakte mensen. Slavernij bestond ook in andere gebieden van het VOC-netwerk.']
    ]
  },
  {
    id:'atlantic', title:'Atlantische handel en slavernij', period:'ca. 1700–1800', mode:'zeilschip',
    alternatives:[], view:[-87,-13,15,59],
    fact:'Europese handelaren vervoerden goederen naar Afrika. Europese schepen dwongen gevangengenomen Afrikanen over de Atlantische Oceaan. Plantages produceerden onder dwang onder meer suiker en koffie.',
    sources:['slavevoyages','canon-slavernij','archief-mcc','canon-anton'],
    legs:[
      {label:'Middelburg → Elmina',points:[[3.61,51.5],[-5,48],[-13,31],[-21,14],[-15,5],[-1.35,5.08]],km:7200,cargo:'Onder meer textiel en metaalwaren',flow:'goederen'},
      {label:'Elmina → Paramaribo',points:[[-1.35,5.08],[-14,1],[-32,3],[-45,5],[-55.2,5.83]],km:6300,cargo:'Gevangengenomen Afrikanen onder dwang vervoerd. Velen overleefden de reis niet.',flow:'dwang'},
      {label:'Paramaribo → Middelburg',points:[[-55.2,5.83],[-59,15],[-52,31],[-29,42],[-9,47],[3.61,51.5]],km:8500,cargo:'Onder meer suiker en koffie, geproduceerd op plantages',flow:'goederen'}
    ],
    perspectives:[
      ['Tot slaaf gemaakte mensen','Gevangenen werden van families en gemeenschappen gescheiden. Ook op schepen en plantages kwamen mensen in verzet.'],
      ['Handelaren en eigenaren','Kooplieden, financiers en plantage-eigenaren verdienden aan een systeem dat steunde op geweld en gedwongen arbeid. Opbrengsten waren ongelijk verdeeld.'],
      ['Vrijheid en verzet','In Suriname ontvluchtten mensen plantages en vormden marrons eigen gemeenschappen. De afschaffing van 1863 werd voor veel vrijgemaakten gevolgd door tien jaar verplicht staatstoezicht.']
    ]
  },
  {
    id:'suez', title:'Stoomvaart via het Suezkanaal', period:'ca. 1870–1900', mode:'stoomschip',
    alternatives:['zeilschip'], view:[-23,-43,83,59],
    fact:'Het Suezkanaal ging in 1869 open. Voor de scheepvaart tussen Europa en delen van Azië werd de route via de Middellandse Zee en Rode Zee korter dan de omweg rond Afrika.',
    sources:['brit-suez','brit-steam'],
    legs:[
      {label:'Londen → Bombay via Suez',points:[[-.12,51.5],[-6,47],[-10,37],[-5.6,35.9],[14.5,35],[32.5,30],[38,20],[45,12],[61,17],[72.84,18.96]],km:11600,cargo:'Onder meer Britse industrieproducten en katoen uit Brits-Indië',flow:'goederen'},
      {label:'Londen → Bombay rond de Kaap',points:[[-.12,51.5],[-7,46],[-15,23],[-21,-8],[-14,-35],[18.45,-36],[52,-35],[69,-11],[72.84,18.96]],km:20000,cargo:'Omweg zonder gebruik van het Suezkanaal',flow:'goederen'}
    ],
    perspectives:[
      ['Rederijen','Een kortere route kon tijd besparen. Een stoomschip had kolen en bevoorradingshavens nodig.'],
      ['Kanaalarbeiders','Egyptische arbeiders bouwden een groot deel van het kanaal. In de eerste bouwjaren gebeurde dat ook met gedwongen arbeid.'],
      ['Macht','De verbinding had strategische waarde. In 1882 bezette Groot-Brittannië Egypte.']
    ]
  }
];

export function estimate(leg, mode, interruption) {
  if (leg.flow === 'dwang') return null;
  const {speed,capacity} = means[mode];
  const days = Math.ceil(leg.km / speed * (1 + interruption / 100));
  return {days,capacity,throughput:Math.round(capacity/days*100)/100};
}
