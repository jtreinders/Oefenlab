const slider = (key, label, min, max, step, value, unit = '') => ({ key, label, min, max, step, value, unit });
const choice = (key, label, value, options) => ({ key, label, value, options });
// De hulpteksten bij een stap-ID staan in uitleghulp.js.
const step = (id, title, text, settings) => ({ id, title, text, settings });

export const proeven = {
  transitie: {
    title: 'Hoe een bevolking verandert', group: 'Bevolking', level: 'Havo/vwo',
    intro: 'Gezinnen krijgen eerst veel en later weinig kinderen. Kies zelf wanneer dat verandert. Hoe groeit de bevolking?',
    controls: [
      slider('jaar', 'Jaar in de proef', 0, 80, 1, 38), slider('sterfte', 'Kans om te sterven, later', .5, 2, .1, .8, '× begin'),
      slider('uitstel', 'Gezinnen worden later kleiner', 0, 35, 1, 14, 'jaar'),
      slider('kindertal', 'Kinderen per vrouw, later', 1, 3, .1, 1.8, '')
    ],
    presets: [['Snelle overgang', { uitstel: 0, kindertal: 2.1 }], ['Late geboortedaling', { uitstel: 30, kindertal: 1.5 }], ['Langer leven', { sterfte: .5, kindertal: 1.6 }]],
    steps: [
      step('transitie-hoog', 'Hoge geboorte en sterfte', 'Vrouwen krijgen veel kinderen. Er sterven ook veel mensen, vooral jonge kinderen. De leeftijdspiramide is onderaan heel breed.', { jaar: 0 }),
      step('transitie-sterfte', 'De sterfte daalt eerst', 'Er komt schoon water, meer eten en betere zorg. Minder mensen sterven. Gezinnen blijven nog groot. Daardoor groeit de bevolking snel.', { jaar: 25, uitstel: 30 }),
      step('transitie-klein', 'Kleinere nieuwe generaties', 'Gezinnen krijgen minder kinderen. De onderkant van de piramide wordt smal. Het deel ouderen groeit: vergrijzing. Dit hele verloop heet de demografische transitie.', { jaar: 80, uitstel: 4, kindertal: 1.2 })
    ],
    limits: 'De cohortkern van het Bevolkingslab rekent met een fictieve startpopulatie en zonder migratie. Sterfte daalt vanaf jaar 4 in 24 jaar. Het kindertal daalt vanaf jaar 12 plus uitstel in 25 jaar. De uitkomst illustreert een mechanisme.',
    sources: [['Verenigde Naties · World Population Prospects', 'https://population.un.org/wpp/']],
    links: [['Bevolking', '../bevolkingslab/index.html'], ['Gemeten bevolking (CBS)', '../bevolkingslab/gemeten.html']]
  },
  migratie: {
    title: 'Verhuizen naar de stad', group: 'Bevolking', level: 'Vmbo-TL · havo/vwo', photo: 4,
    intro: 'Mensen verhuizen tussen dorp, stad en stadsrand. Wat gebeurt er als de stad geen huizen bijbouwt?',
    controls: [
      slider('jaar', 'Jaar in de proef', 1, 20, 1, 12), slider('push', 'Gebrek aan werk in het dorp', 0, 100, 1, 40, 'van 100'),
      slider('banen', 'Banen in de stad', 0, 100, 1, 65, 'van 100'),
      slider('wonen', 'Nieuwe huizen in de stad', 0, 3000, 100, 800, 'plaatsen/jaar'),
      slider('dichtheid', 'Hoe dicht de stadsrand is bebouwd', 25, 100, 5, 45, 'inwoners/ha')
    ],
    presets: [['Krappe woningmarkt', { wonen: 0, banen: 80 }], ['Stad bouwt veel huizen', { wonen: 2300, dichtheid: 90 }], ['Veel banen in de stad', { banen: 100, push: 20 }]],
    steps: [
      step('migratie-dorp', 'Weg uit het dorp, naar de stad', 'Weinig werk duwt mensen weg uit het dorp: een pushfactor. Banen trekken mensen naar de stad: een pullfactor.', { jaar: 5, push: 70, banen: 75 }),
      step('migratie-rand', 'Wonen aan de stadsrand', 'Is de stad vol of te duur, dan gaan mensen in plaatsen vlak bij de stad wonen. Dat heet suburbanisatie. De stadsrand groeit.', { wonen: 0, jaar: 16 }),
      step('migratie-reizen', 'Meer reizen en minder groen', 'Veel mensen uit de stadsrand reizen elke dag naar hun werk in de stad. Bouw je dichter op elkaar, dan is er minder grond nodig.', { wonen: 0, jaar: 16, dichtheid: 90 })
    ],
    limits: 'Een fictieve gesloten regio met 100.000 inwoners en vaste terugkeerfractie. Alleen beweging en eenvoudige capaciteit tellen mee. De kaart toont geen adressen, gedwongen migratie, woningprijzen of echte pendelstromen.',
    sources: [['Verenigde Naties · World Urbanization Prospects', 'https://population.un.org/wup/'], ['Eurostat · Cities and greater cities', 'https://ec.europa.eu/eurostat/web/cities']],
    links: [['Wereld in cijfers', '../wereldcijferslab/index.html']]
  },
  weer: {
    title: 'Fronten, wolken en wind', group: 'Weer en klimaat', level: 'Vmbo-TL · havo/vwo', photo: 5,
    intro: 'Laat een front overkomen. Waar stijgt de lucht? Waar komen wolken en regen?',
    controls: [
      choice('front', 'Weersituatie', 'koud', { koud: 'Koufront', warm: 'Warmtefront', hoog: 'Hogedrukgebied' }),
      slider('rv', 'Hoe vochtig de lucht is', 25, 100, 1, 74, '%'), slider('druk', 'Verschil in luchtdruk', 0, 25, 1, 12, 'hPa'),
      slider('passage', 'Hoe ver het front is', 0, 100, 1, 44, '%')
    ],
    presets: [['Vochtig koufront', { front: 'koud', rv: 85, passage: 50 }], ['Warmtefront nadert', { front: 'warm', rv: 78, passage: 28 }], ['Rustig hogedrukgebied', { front: 'hoog', rv: 62, druk: 4 }]],
    steps: [
      step('weer-druk', 'Druk zet lucht in beweging', 'Lucht stroomt van hoge naar lage druk. Is het verschil groot, dan waait het hard. Omdat de aarde draait, buigt de wind af.', { front: 'hoog', druk: 20 }),
      step('weer-warmtefront', 'Wolken bij een warmtefront', 'Warme lucht schuift langzaam omhoog over koude lucht. De lucht koelt af en er ontstaat een breed wolkendek. Het kan lang zacht regenen.', { front: 'warm', rv: 82, passage: 27 }),
      step('weer-koufront', 'Een koufront kan buien geven', 'Koude lucht is zwaar en schuift onder de warme lucht. De warme lucht gaat snel omhoog. Er ontstaan hoge buienwolken en korte, felle buien.', { front: 'koud', rv: 90, passage: 50 })
    ],
    limits: 'De doorsnede gebruikt een vaste uitgangstemperatuur en een vuistregel voor de condensatiehoogte. De oriëntatie van het front en de drukkaart zijn schematisch. Wolken en landschap zijn AI-illustraties, geen waarnemingen of wolkenclassificatie door het model. Het model levert geen windkracht, neerslaghoeveelheid of weersverwachting.',
    sources: [['KNMI · Luchtdruk', 'https://www.knmi.nl/kennis-en-datacentrum/uitleg/luchtdruk'], ['Met Office · Weather fronts', 'https://weather.metoffice.gov.uk/learn-about/weather/how-weather-works/weather-fronts']],
    links: [['Weer en klimaat', '../weerlab/index.html'], ['Klimaatwereldkaart', '../weerlab/wereld.html']]
  },
  klimaat: {
    title: 'Klimaatverandering', group: 'Weer en klimaat', level: 'Havo/vwo',
    intro: 'Verander de hoeveelheid CO₂. Wat gebeurt er met de temperatuur en de zeespiegel?',
    controls: [
      slider('jaar', 'Jaar in de proef', 0, 100, 1, 55),
      slider('co2', 'CO₂ aan het einde van jaar 50', 280, 840, 10, 560, 'ppm'),
      slider('reflectie', 'Zonlicht dat de aarde terugkaatst', -1, 1, .1, 0, '% meer'),
      slider('terugkoppeling', 'Hoe sterk opwarming zichzelf versterkt', 0, 2.5, .1, 1.9, 'W/m² per °C')
    ],
    presets: [['Geen extra CO₂', { co2: 280, reflectie: 0, terugkoppeling: 1.9 }], ['CO₂ verdubbelt', { co2: 560, reflectie: 0 }], ['Minder ijs en sneeuw', { co2: 560, reflectie: -.7, terugkoppeling: 2.2 }]],
    steps: [
      step('klimaat-evenwicht', 'In evenwicht', 'De aarde krijgt energie van de zon en straalt warmte uit. Hier is dat evenveel. De temperatuur blijft gelijk.', { jaar: 0, co2: 280 }),
      step('klimaat-broeikasgas', 'Meer broeikasgas', 'CO₂ houdt een deel van de warmte tegen. De aarde houdt energie over en warmt op. Een warmere aarde straalt weer meer uit, tot er een nieuw evenwicht is.', { jaar: 35, co2: 560 }),
      step('klimaat-zee', 'Zeespiegel reageert langer', 'Warm water zet uit. Smeltend ijs van land maakt extra water. Dat gaat langzaam. De zee stijgt dus nog door als de temperatuur bijna niet meer verandert.', { jaar: 100, co2: 560, terugkoppeling: 2.1 })
    ],
    limits: 'Eén wereldwijd energievak. Forcering = 5,35·ln(CO₂/280) − 340·Δalbedo. Lineaire terugstraling met netto λ = 3,2 − terugkoppeling. De effectieve warmtecapaciteit is 28 W·jaar/(m²·°C). Alle zeespiegelcoëfficiënten zijn illustratief. De berekening bevat geen regionale projecties, oceaancirculatie of instabiliteit van ijskappen.',
    sources: [['IPCC AR6 · Stralingsforcering en terugkoppelingen', 'https://www.ipcc.ch/report/ar6/wg1/chapter/chapter-7/'], ['IPCC AR6 · Oceaan, ijs en zeeniveau', 'https://www.ipcc.ch/report/ar6/wg1/chapter/chapter-9/']],
    links: [['Zonnepanelen, wind en waterstof', '../../techniek/duurzame-energielab/index.html'], ['Klimaatwereldkaart', '../weerlab/wereld.html']]
  },
  rivier: {
    title: 'De rivier', group: 'Landschappen', level: 'Vmbo-TL · havo/vwo', photo: 0,
    intro: 'Reis mee van de bergen naar de zee. Waar neemt de rivier zand mee en waar laat hij het liggen?',
    controls: [
      choice('zone', 'Deel van de rivier', 'midden', { boven: 'Bovenloop', midden: 'Middenloop', beneden: 'Benedenloop en delta' }),
      slider('debiet', 'Hoeveel water er stroomt', 30, 1500, 10, 420, 'm³/s'), slider('sediment', 'Hoeveel zand en stenen er meekomen', 0, 100, 1, 63, 'van 100'),
      slider('helling', 'Hoe steil de rivier is', 30, 180, 5, 100, '%')
    ],
    presets: [['Steile bovenloop', { zone: 'boven', sediment: 35, debiet: 300 }], ['Hoogwater in de middenloop', { zone: 'midden', debiet: 1120, sediment: 70 }], ['Delta aangroei', { zone: 'beneden', debiet: 350, sediment: 87 }]],
    steps: [
      step('rivier-bovenloop', 'Bovenloop: erosie', 'In de bergen is de helling steil. Het water stroomt snel en maakt stenen los van de bodem. Dat heet erosie.', { zone: 'boven', sediment: 18 }),
      step('rivier-middenloop', 'Middenloop: meanders en uiterwaarden', 'In de buitenbocht stroomt het water snel en slaat het grond weg. In de binnenbocht blijft zand liggen. Bij hoogwater lopen de uiterwaarden onder.', { zone: 'midden', debiet: 1040 }),
      step('rivier-benedenloop', 'Benedenloop: sedimentatie en delta', 'Het land is vlak en het water stroomt langzaam. Zand en klei zakken naar de bodem: sedimentatie. Bij de monding kan zo een delta ontstaan.', { zone: 'beneden', sediment: 90, debiet: 340 })
    ],
    limits: 'Stroomvermogen per oppervlakte = ρg × debiet × verhang / breedte. Transport, afzetting en erosie zijn onderwijsindices. De kaart laat typische vormen zien en voorspelt geen geulverlegging, waterstand of overstroming.',
    sources: [['Rijkswaterstaat · Rivieren', 'https://www.rijkswaterstaat.nl/water/vaarwegenoverzicht'], ['USGS · Sediment and suspended sediment', 'https://www.usgs.gov/special-topics/water-science-school/science/sediment-and-suspended-sediment']],
    links: [['Sluizen, dijken en polders · waterbeheer', '../waterbouwlab/index.html'], ['Platentektoniek en aardbevingen', '../platentektonieklab/index.html']]
  },
  kust: {
    title: 'De kust', group: 'Landschappen', level: 'Vmbo-TL · havo/vwo', photo: 1,
    intro: 'Draai de golven. Waar gaat het zand heen? En wat doet een dam op het strand?',
    controls: [
      slider('golf', 'Hoogte van de golven', .5, 3.5, .1, 1.8, 'm'), slider('hoek', 'Hoe schuin de golven aankomen', -45, 45, 1, 26, '°'),
      choice('bescherming', 'Maatregel', 'geen', { geen: 'Geen maatregel', strandhoofd: 'Strandhoofd (dam op het strand)', suppletie: 'Zandsuppletie (extra zand)' }),
      slider('zand', 'Extra zand', 0, 8000, 100, 3600, 'm³')
    ],
    presets: [['Golven recht op de kust', { hoek: 0, bescherming: 'geen' }], ['Schuin, met strandhoofd', { hoek: 35, bescherming: 'strandhoofd' }], ['Extra zand op het strand', { hoek: 35, bescherming: 'suppletie', zand: 4500 }]],
    steps: [
      step('kust-golven', 'Golven komen schuin aan', 'Schuine golven duwen het zand langs de kust. Komen de golven van de andere kant, dan gaat het zand ook de andere kant op.', { hoek: 35, bescherming: 'geen' }),
      step('kust-dam', 'Een dam houdt zand tegen', 'Een strandhoofd is een dam op het strand. Aan de ene kant blijft zand liggen. Verderop komt minder zand aan. Daar wordt het strand smaller.', { hoek: 35, bescherming: 'strandhoofd' }),
      step('kust-duin', 'Van strand naar duin', 'Wind blaast droog zand naar de duinen. Helmgras houdt het vast. Met zandsuppletie brengen schepen extra zand naar het strand.', { hoek: 25, bescherming: 'suppletie', zand: 5200 })
    ],
    limits: 'Twee strandvakken en een duinvoorraad. Transport schaalt kwalitatief met H^2,5·sin(2θ). Alle beginvoorraden en volumes zijn modelkeuzes. Dwarsstroming, getij, stormafslag en werkelijke suppletiehoeveelheden zijn buiten het model.',
    sources: [['Rijkswaterstaat · Kustonderhoud', 'https://www.rijkswaterstaat.nl/water/waterbeheer/bescherming-tegen-het-water/maatregelen-om-overstromingen-te-voorkomen/kustonderhoud']],
    links: [['Sluizen, dijken en polders · waterveiligheid', '../waterbouwlab/index.html']]
  },
  gletsjer: {
    title: 'Gletsjers en ijstijden', group: 'Landschappen', level: 'Vmbo-TL · havo/vwo', photo: 2,
    intro: 'Maak het warmer of laat het meer sneeuwen. Wordt de gletsjer langer of korter?',
    controls: [
      slider('jaar', 'Jaar in de proef', 0, 80, 1, 38), slider('sneeuw', 'Sneeuw per jaar', .2, 3, .1, 1.4, 'm/jaar'),
      slider('zomer', 'Temperatuur in de zomer', 0, 8, .2, 4.4, '°C'),
      slider('helling', 'Hoe steil het dal is', 3, 25, 1, 12, '°')
    ],
    presets: [['Koude, sneeuwrijke fase', { sneeuw: 2.4, zomer: 1.8 }], ['Warme fase', { sneeuw: 1.4, zomer: 6.4 }], ['Steiler dal', { helling: 24 }]],
    steps: [
      step('gletsjer-ijs', 'Sneeuw wordt ijs', 'Hoog in de bergen smelt niet alle sneeuw. Elk jaar komt er een laag bij. Die drukt de oude sneeuw samen tot ijs.', { jaar: 22, sneeuw: 2.3, zomer: 2 }),
      step('gletsjer-tong', 'Het ijs stroomt, de tong krimpt', 'IJs is zwaar en stroomt langzaam naar beneden. Onderaan is het warmer en smelt het. Smelt er meer dan er aankomt, dan wordt de tong korter.', { jaar: 46, sneeuw: 1.2, zomer: 5.2 }),
      step('gletsjer-sporen', 'Sporen van vroegere ijstijden', 'Een gletsjer schuurt een breed dal uit, met de vorm van een U. Stenen die het ijs meenam, blijven liggen als een heuvel: een morene.', { jaar: 70, sneeuw: .8, zomer: 6.6 })
    ],
    limits: 'Een fictieve dalgletsjer met een gemiddelde massabalans en vertraagde tonglengte. Evenwichtslijn en stromingsindex zijn didactische benaderingen. Het model bevat geen echte ijsdynamica, dateringen van ijstijden of plaatsgebonden hoogtemodel.',
    sources: [['World Glacier Monitoring Service · Glacier mass balance', 'https://wgms.ch/latest-glacier-mass-balance-data/'], ['NSIDC · Glaciers', 'https://nsidc.org/learn/parts-cryosphere/glaciers']],
    links: [['Klimaatatlas · Groenland', '../weerlab/wereld.html#regio=groenland'], ['Platentektoniek en aardbevingen · gebergtevorming', '../platentektonieklab/index.html']]
  },
  bodem: {
    title: 'Bodem en landbouw', group: 'Landschappen', level: 'Vmbo-TL · havo/vwo', photo: 3,
    intro: 'Laat het regenen op zand, leem en klei. Waar zakt het water weg en waar spoelt de grond mee?',
    controls: [
      choice('grond', 'Grondsoort', 'leem', { zand: 'Zand', leem: 'Leem', klei: 'Klei' }),
      choice('beheer', 'Wat er groeit', 'bouwland', { kaal: 'Kale akker', bouwland: 'Akker met gewas', gras: 'Grasland' }),
      slider('regen', 'Bui van één uur', 0, 65, 1, 35, 'mm'), slider('nat', 'Hoe nat de grond al is', 0, 100, 1, 42, '%')
    ],
    presets: [['Zandgrond na droogte', { grond: 'zand', nat: 10, beheer: 'bouwland' }], ['Natte klei', { grond: 'klei', nat: 85, beheer: 'kaal' }], ['Leem met grasbedekking', { grond: 'leem', beheer: 'gras', regen: 43 }]],
    steps: [
      step('bodem-vormt', 'Een bodem vormt zich langzaam', 'Water en vorst breken gesteente in kleine stukjes. Dat heet verwering. Bovenin komen resten van planten erbij: humus. Die maakt de grond donker en vruchtbaar.', { regen: 0, beheer: 'gras' }),
      step('bodem-water', 'Water in de grond', 'Regen zakt in de gaatjes tussen de korrels. In zand gaat dat snel, in klei langzaam. Is de grond vol, dan stroomt het water weg.', { regen: 45, grond: 'zand', nat: 80 }),
      step('bodem-planten', 'Planten beschermen de grond', 'Wortels houden de grond vast en bladeren vangen de regen op. Zo spoelt er minder grond weg. Humus helpt om water en voedingsstoffen vast te houden.', { regen: 45, grond: 'leem', beheer: 'gras', nat: 40 })
    ],
    limits: 'Een waterbak over één uur. Texturen hebben illustratieve capaciteiten. De horizonten staan schematisch voor humushoudende bovengrond, ondergrond, verweerd moedermateriaal en gesteente. De vruchtbaarheidsindex is geen bodemadvies.',
    sources: [['FAO · Soils Portal', 'https://www.fao.org/soils-portal/en/'], ['WUR · Bodem', 'https://www.wur.nl/nl/onderzoek-resultaten/onderzoeksinstituten/environmental-research/onderzoeksthemas/bodem.htm']],
    links: [['Boer in Groningen', '../boerenlab-groningen.html'], ['Boer in de Sahel', '../boerenlab-sahel.html'], ['Sluizen, dijken en polders · grondwater', '../waterbouwlab/index.html']]
  },
  handel: {
    title: 'Grondstoffen en wereldhandel', group: 'Wereldhandel', level: 'Vmbo-TL · havo/vwo',
    intro: 'Volg een grondstof van de mijn naar jouw telefoon. Wat gebeurt er als het in één land misgaat?',
    controls: [
      choice('grondstof', 'Grondstof', 'kobalt', { kobalt: 'Kobalt', lithium: 'Lithium', koper: 'Koper' }),
      slider('concentratie', 'Deel dat uit het grootste land komt', 40, 100, 1, 75, '%'),
      slider('uitval', 'Hoeveel daar uitvalt', 0, 100, 1, 35, '%'),
      slider('hergebruik', 'Uit recycling in Nederland', 0, 65, 1, 15, 'eenheden'),
      choice('route', 'Zeeroute naar Nederland', 'suez', { suez: 'Via Suezkanaal', kaap: 'Via Kaap de Goede Hoop' })
    ],
    presets: [['Eén grote leverancier', { concentratie: 95, uitval: 50 }], ['Kopen bij meer landen', { concentratie: 50, uitval: 50 }], ['Omvaren en meer recycling', { hergebruik: 45, route: 'kaap' }]],
    steps: [
      step('handel-mijn', 'Van mijn naar fabriek', 'Een grondstof komt uit een mijn. In een ander land wordt hij gezuiverd. Daarna gaat hij naar de plek waar we hem gebruiken. De hoeveelheden in deze proef zijn verzonnen.', { uitval: 0, grondstof: 'lithium' }),
      step('handel-afhankelijk', 'Afhankelijk van één land', 'Komt bijna alles uit één land? Dan is er een groot tekort als het daar misgaat. Ook als alle fabrieken in één land staan, is dat een risico.', { uitval: 65, concentratie: 90, grondstof: 'kobalt' }),
      step('handel-omvaren', 'Recyclen en omvaren', 'Door recycling is minder nieuw erts nodig. Kunnen schepen niet door het Suezkanaal, dan varen ze om Afrika heen. Dat is veel verder.', { hergebruik: 50, route: 'kaap', grondstof: 'koper' })
    ],
    limits: 'Vaste fictieve vraag van 100 eenheden. Plaatsen zijn voorbeelden uit de mineralenketen. Alle aandelen en transportvolumes zijn scenario-invoer. Afstanden zijn afgeronde routeaannames. Eenheid·km is geen CO₂-uitstoot. De kaart toont geen handelsstatistiek of advies.',
    sources: [['USGS · Mineral Commodity Summaries', 'https://www.usgs.gov/centers/national-minerals-information-center/mineral-commodity-summaries'], ['IEA · Global Critical Minerals Outlook', 'https://www.iea.org/reports/global-critical-minerals-outlook-2025']],
    links: [['Handelsroutes · handel in historisch perspectief', '../../geschiedenis/handelslab/index.html'], ['Zonnepanelen, wind en waterstof', '../../techniek/duurzame-energielab/index.html']]
  }
};

export const defaults = proef => Object.fromEntries(proef.controls.map(control => [control.key, control.value]));
