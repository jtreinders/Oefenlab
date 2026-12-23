const slider = (key, label, min, max, step, value, unit = '') => ({ key, label, min, max, step, value, unit });
const choice = (key, label, value, options) => ({ key, label, value, options });
const q = (ask, correct, wrong, hint, feedback) => ({ ask, correct, wrong, hint, feedback });
const step = (title, text, settings) => ({ title, text, settings });

export const proeven = {
  transitie: {
    title: 'Demografische transitie', group: 'Bevolking', level: 'Havo/vwo',
    intro: 'Verander het moment waarop gezinnen kleiner worden. Hoe verandert de leeftijdspiramide?',
    controls: [
      slider('jaar', 'Modeljaar', 0, 80, 1, 38), slider('sterfte', 'Sterfte na de daling', .5, 2, .1, .8, '× basissterfte'),
      slider('uitstel', 'Uitstel geboortedaling', 0, 35, 1, 14, 'jaar'),
      slider('kindertal', 'Kindertal na de daling', 1, 3, .1, 1.8, 'kinderen per vrouw')
    ],
    presets: [['Snelle overgang', { uitstel: 0, kindertal: 2.1 }], ['Late geboortedaling', { uitstel: 30, kindertal: 1.5 }], ['Langer leven', { sterfte: .5, kindertal: 1.6 }]],
    steps: [
      step('Hoge geboorte en sterfte', 'In de uitgangssituatie staan hoge vruchtbaarheid en hoge leeftijdsspecifieke sterftekansen tegenover elkaar. Kijk vooral naar de brede basis.', { jaar: 0 }),
      step('De sterfte daalt eerst', 'De kansen op sterfte dalen in dit scenario eerder dan de vruchtbaarheid. Het verschil tussen geboorten en sterfgevallen verklaart de natuurlijke groei.', { jaar: 25, uitstel: 30 }),
      step('Kleinere nieuwe generaties', 'De vruchtbaarheid daalt. Eerder geboren generaties verouderen ondertussen. Vergelijk het aandeel 65-plussers en de vorm van de basis.', { jaar: 80, uitstel: 4, kindertal: 1.2 })
    ],
    questions: [
      q('Welke verandering opent de groeifase?', 'De sterftekansen dalen terwijl het kindertal hoog blijft.', 'De leeftijd van alle inwoners daalt.', 'Vergelijk geboorte met sterfte.', 'Er overleven meer mensen terwijl er nog veel kinderen worden geboren.'),
      q('Wat gebeurt er eerst bij een dalend kindertal?', 'Er komen kleinere nieuwe cohorten bij.', 'De bestaande groepen ouderen verdwijnen.', 'Kijk naar de basis van de piramide.', 'Een lager kindertal werkt eerst door bij de geboorte.'),
      q('Wat betekent 15 geboorten per 1.000 inwoners?', 'Per 1.000 inwoners worden in dat modeljaar 15 kinderen geboren.', 'Elke vrouw krijgt gemiddeld 15 kinderen.', 'Let op de noemer.', 'Het geboortecijfer heeft de hele bevolking als noemer.'),
      q('Kan het aandeel ouderen stijgen zonder dat het aantal ouderen stijgt?', 'Ja, als het totale inwonertal daalt.', 'Nee, een aandeel en een aantal veranderen altijd evenveel.', 'Denk aan de noemer van het percentage.', 'Een gelijk aantal ouderen vormt een groter aandeel van een kleinere bevolking.'),
      q('Waarom kan de totale bevolking nog doorgroeien bij minder kinderen per vrouw?', 'Grote cohorten bereiken de leeftijd waarop veel mensen kinderen krijgen.', 'Alleen immigratie kan daarvoor zorgen.', 'Kijk naar de grootte van de oudergeneratie.', 'De geboorte hangt af van vruchtbaarheid én het aantal mensen op vruchtbare leeftijd.'),
      q('Wat kun je uit deze simulatie afleiden?', 'Wat de gekozen aannames doen met een fictieve bevolking.', 'In welk jaar ieder land dezelfde fase bereikt.', 'Lees wat het model vasthoudt.', 'Landen volgen verschillende trajecten. Het model laat een mogelijk mechanisme zien.')
    ],
    limits: 'De cohortkern van het Bevolkingslab rekent met een fictieve startpopulatie en zonder migratie. Sterfte daalt vanaf jaar 4 in 24 jaar. Het kindertal daalt vanaf jaar 12 plus uitstel in 25 jaar. De uitkomst illustreert een mechanisme.',
    sources: [['Verenigde Naties · World Population Prospects', 'https://population.un.org/wpp/']],
    links: [['Bevolking', '../bevolkingslab/index.html'], ['Gemeten bevolking (CBS)', '../bevolkingslab/gemeten.html']]
  },
  migratie: {
    title: 'Migratie en verstedelijking', group: 'Bevolking', level: 'Vmbo-TL · havo/vwo', photo: 4,
    intro: 'Volg verhuizingen tussen dorp, stad en stadsrand. Wat doet woningbouw met ruimtegebruik en pendel?',
    controls: [
      slider('jaar', 'Modeljaar', 1, 20, 1, 12), slider('push', 'Gebrek aan werk in het dorp', 0, 100, 1, 40, 'index'),
      slider('banen', 'Aantrekkingskracht van banen in de stad', 0, 100, 1, 65, 'index'),
      slider('wonen', 'Nieuwe woonruimte in de stad', 0, 3000, 100, 800, 'plaatsen/jaar'),
      slider('dichtheid', 'Dichtheid stadsrand', 25, 100, 5, 45, 'inwoners/ha')
    ],
    presets: [['Krappe woningmarkt', { wonen: 0, banen: 80 }], ['Verdichte stad', { wonen: 2300, dichtheid: 90 }], ['Sterke pull', { banen: 100, push: 20 }]],
    steps: [
      step('Push en pull', 'Verlies van werk kan vertrek uit het dorp stimuleren. Werkgelegenheid in de stad kan mensen aantrekken. Beide krachten tellen hier mee.', { jaar: 5, push: 70, banen: 75 }),
      step('Wonen aan de stadsrand', 'Als er weinig plaats is in de kern, belandt een deel van de instroom in de rand. Dit is suburbanisatie: groei rond de stad.', { wonen: 0, jaar: 16 }),
      step('De ruimtelijke gevolgen', 'Bij dezelfde bevolkingsstroom gebruikt een wijk met een hoge dichtheid minder grond. Veel mensen aan de rand pendelen naar hun werk in de stad.', { wonen: 0, jaar: 16, dichtheid: 90 })
    ],
    questions: [
      q('Wat is een pushfactor vanuit het dorp?', 'Minder werk in het dorp.', 'De universiteit in de stad.', 'Push werkt op de plek van vertrek.', 'Een pushfactor maakt blijven minder aantrekkelijk.'),
      q('Wat is een pullfactor van een stad?', 'Veel banen in de stad.', 'Droogte op het platteland.', 'Pull trekt naar de bestemming.', 'Banen trekken mensen naar de stad.'),
      q('Wat betekent suburbanisatie in deze kaart?', 'De stadsrand groeit.', 'De regio krijgt meer inwoners door geboorte.', 'Volg de pijl naar de buitenkant.', 'Suburbanisatie gaat over groei rondom de kernstad.'),
      q('Wat verandert bij dezelfde instroom als de rand dichter wordt gebouwd?', 'De extra wijk gebruikt minder hectare.', 'De stad krijgt automatisch meer verhuizingen.', 'Inwoners per hectare verandert.', 'Voor dezelfde inwoners zijn minder hectares nodig.'),
      q('Verandert het totaal van dorp, stad en rand door deze verhuizingen?', 'Nee, iedereen verhuist binnen de regio.', 'Ja, iedere verhuizing telt als een extra inwoner.', 'Volg beide uiteinden van elke pijl.', 'Een vertrek uit de ene zone is een aankomst in een andere zone.'),
      q('Waar zie je pendel in het model?', 'Bij bewoners van de stadsrand die voor werk naar de kern reizen.', 'Bij alle mensen die naar een andere regio verhuizen.', 'Pendel gaat over een terugkerende reis.', 'Woon-werkverkeer verandert iemands woonplaats niet.')
    ],
    limits: 'Een fictieve gesloten regio met 100.000 inwoners en vaste terugkeerfractie. Alleen beweging en eenvoudige capaciteit tellen mee. De kaart toont geen adressen, gedwongen migratie, woningprijzen of echte pendelstromen.',
    sources: [['Verenigde Naties · World Urbanization Prospects', 'https://population.un.org/wup/'], ['Eurostat · Cities and greater cities', 'https://ec.europa.eu/eurostat/web/cities']],
    links: [['Wereld in cijfers', '../wereldcijferslab/index.html']]
  },
  weer: {
    title: 'Weersystemen', group: 'Weer en klimaat', level: 'Vmbo-TL · havo/vwo', photo: 5,
    intro: 'Laat een front passeren. Ontdek waar lucht stijgt, wolken vormen en neerslag kan vallen.',
    controls: [
      choice('front', 'Weersituatie', 'koud', { koud: 'Koufront', warm: 'Warmtefront', hoog: 'Hogedrukgebied' }),
      slider('rv', 'Relatieve vochtigheid bij 16 °C', 25, 100, 1, 74, '%'), slider('druk', 'Drukverschil per 1.000 km', 0, 25, 1, 12, 'hPa'),
      slider('passage', 'Passage bij de waarnemer', 0, 100, 1, 44, '%')
    ],
    presets: [['Vochtig koufront', { front: 'koud', rv: 85, passage: 50 }], ['Warmtefront nadert', { front: 'warm', rv: 78, passage: 28 }], ['Rustig hogedrukgebied', { front: 'hoog', rv: 62, druk: 4 }]],
    steps: [
      step('Druk zet lucht in beweging', 'Hoe groter het drukverschil over dezelfde afstand, hoe sterker de drukgradiënt. Draaiing van de aarde buigt de wind op het noordelijk halfrond af.', { front: 'hoog', druk: 20 }),
      step('Wolken bij een warmtefront', 'Warme lucht schuift schuin omhoog over koude lucht. De lucht koelt af. Bij verzadiging ontstaat een uitgestrekt wolkendek; langdurige regen kan uit een brede laag nimbostratus vallen.', { front: 'warm', rv: 82, passage: 27 }),
      step('Een koufront kan buien geven', 'Koude lucht schuift onder warme lucht. De stijging is steiler. Bij voldoende vocht maakt dat een smalle zone met vaak fellere buien. De hoge buienwolk in het beeld is een cumulonimbus.', { front: 'koud', rv: 90, passage: 50 })
    ],
    questions: [
      q('Waarom ontstaat wind?', 'Een drukverschil oefent een kracht uit op lucht.', 'Wolken trekken de lucht altijd omhoog.', 'Vergelijk de druk op twee plaatsen.', 'Een grotere drukgradiënt geeft sterkere aandrijving.'),
      q('Waarom zie je vaak minder wolken bij hogedruk?', 'Dalende lucht warmt op, waardoor de relatieve vochtigheid daalt.', 'Dalende lucht wordt altijd kouder.', 'Denk aan wat samendrukken met lucht doet.', 'Opwarmende lucht raakt verder van verzadiging.'),
      q('Welke lucht wordt opgetild aan een koufront?', 'De warmere lucht vóór het front.', 'De koude lucht onder het front.', 'Koude lucht is dichter.', 'Koude lucht schuift als een wig onder de warme lucht.'),
      q('Welk front heeft meestal een minder steile helling?', 'Het warmtefront.', 'Het koufront.', 'Vergelijk de twee doorsneden.', 'Warme lucht schuift aan een warmtefront geleidelijk omhoog.'),
      q('Wat gebeurt met de wolkenbasis bij dezelfde temperatuur en hogere vochtigheid?', 'De wolkenbasis komt lager.', 'De wolkenbasis komt hoger.', 'Het dauwpunt nadert de luchttemperatuur.', 'Er is minder afkoeling en dus minder stijging nodig voor verzadiging.'),
      q('Hoe teken je de stroming rond een depressie op het noordelijk halfrond?', 'Tegen de klok in en aan de grond iets naar binnen.', 'Met de klok mee en van de kern weg.', 'Een depressie is een lagedrukgebied.', 'Aardrotatie buigt de wind af. Wrijving laat aan de grond een component naar de kern toe.')
    ],
    limits: 'De doorsnede gebruikt een vaste uitgangstemperatuur en een vuistregel voor de condensatiehoogte. De oriëntatie van het front en de drukkaart zijn schematisch. Wolken en landschap zijn AI-illustraties, geen waarnemingen of wolkenclassificatie door het model. Het model levert geen windkracht, neerslaghoeveelheid of weersverwachting.',
    sources: [['KNMI · Luchtdruk', 'https://www.knmi.nl/kennis-en-datacentrum/uitleg/luchtdruk'], ['Met Office · Weather fronts', 'https://weather.metoffice.gov.uk/learn-about/weather/how-weather-works/weather-fronts']],
    links: [['Weer en klimaat', '../weerlab/index.html'], ['Klimaatwereldkaart', '../weerlab/wereld.html']]
  },
  klimaat: {
    title: 'Klimaatverandering', group: 'Weer en klimaat', level: 'Havo/vwo',
    intro: 'Verken hoe CO₂, weerkaatsing en terugkoppeling de stralingsbalans en het zeeniveau beïnvloeden.',
    controls: [
      slider('jaar', 'Modeljaar', 0, 100, 1, 55),
      slider('co2', 'CO₂ aan het einde van jaar 50', 280, 840, 10, 560, 'ppm'),
      slider('reflectie', 'Verandering weerkaatsing', -1, 1, .1, 0, 'procentpunt'),
      slider('terugkoppeling', 'Versterkende terugkoppeling', 0, 2.5, .1, 1.9, 'W/m² per °C')
    ],
    presets: [['Referentie', { co2: 280, reflectie: 0, terugkoppeling: 1.9 }], ['CO₂ verdubbelt', { co2: 560, reflectie: 0 }], ['Minder weerkaatsing', { co2: 560, reflectie: -.7, terugkoppeling: 2.2 }]],
    steps: [
      step('Evenwicht in jaar nul', 'Gemiddeld over de aarde gaat evenveel energie terug naar de ruimte als het aardesysteem opneemt. De netto straling is nul.', { jaar: 0, co2: 280 }),
      step('Meer broeikasgas', 'Meer CO₂ absorbeert meer uitgaande langgolvige straling. Er blijft tijdelijk meer energie in het systeem. Terwijl de aarde opwarmt, neemt de uitgaande straling weer toe.', { jaar: 35, co2: 560 }),
      step('Zeespiegel reageert langer', 'Water zet uit bij opwarming. Smeltend landijs voegt water toe aan zee. Zelfs bij ongeveer dezelfde temperatuur kan het zeeniveau in dit model verder stijgen.', { jaar: 100, co2: 560, terugkoppeling: 2.1 })
    ],
    questions: [
      q('Wat doet meer CO₂ in het stralingsschema?', 'Meer uitgaande infrarode straling wordt geabsorbeerd.', 'Meer zonlicht wordt rechtstreeks naar de ruimte gespiegeld.', 'Kijk naar de uitgaande warmtestraling.', 'Dit is het versterkte broeikaseffect.'),
      q('Welke verandering versterkt opwarming via albedo?', 'Donker water vervangt helder ijs.', 'Een helderder oppervlak kaatst meer zonlicht terug.', 'Albedo is het deel dat terugkaatst.', 'Donker water absorbeert meer zonlicht dan helder ijs.'),
      q('Wat betekent een positief stralingsoverschot?', 'Het aardesysteem neemt netto energie op.', 'Het aardesysteem verliest netto energie.', 'Trek uitgaand af van opgenomen.', 'Bij een positief saldo komt meer energie binnen dan eruit gaat.'),
      q('Waaraan draagt smeltend landijs bij?', 'Meer water in de oceaan.', 'Minder water in de oceaan.', 'Volg het smeltwater.', 'Van land stroomt extra water naar zee.'),
      q('Waardoor kan warmer oceaanwater de zeespiegel verhogen?', 'Thermische uitzetting.', 'Het water krijgt een hogere dichtheid.', 'Denk aan het volume van dezelfde massa water.', 'Opwarming kan het volume doen toenemen.'),
      q('Waarom ligt er in de simulatie geen kalenderjaar bij de uitkomst?', 'De invoer geeft een zelfgekozen traject en het model is schematisch.', 'De simulatie geeft ieder jaar dezelfde uitkomst.', 'Kijk welke waarden je zelf mag wijzigen.', 'De grafiek vergelijkt aannames en geeft geen regionale prognose.')
    ],
    limits: 'Eén wereldwijd energievak. Forcering = 5,35·ln(CO₂/280) − 340·Δalbedo. Lineaire terugstraling met netto λ = 3,2 − terugkoppeling. De effectieve warmtecapaciteit is 28 W·jaar/(m²·°C). Alle zeespiegelcoëfficiënten zijn illustratief. De berekening bevat geen regionale projecties, oceaancirculatie of instabiliteit van ijskappen.',
    sources: [['IPCC AR6 · Stralingsforcering en terugkoppelingen', 'https://www.ipcc.ch/report/ar6/wg1/chapter/chapter-7/'], ['IPCC AR6 · Oceaan, ijs en zeeniveau', 'https://www.ipcc.ch/report/ar6/wg1/chapter/chapter-9/']],
    links: [['Zonnepanelen, wind en waterstof', '../../techniek/duurzame-energielab/index.html'], ['Klimaatwereldkaart', '../weerlab/wereld.html']]
  },
  rivier: {
    title: 'Rivierenlandschappen', group: 'Landschappen', level: 'Vmbo-TL · havo/vwo', photo: 0,
    intro: 'Volg sediment van bovenloop tot delta. Bekijk hoe waterkracht, sedimentaanvoer en hoogwater het landschap veranderen.',
    controls: [
      choice('zone', 'Deel van de rivier', 'midden', { boven: 'Bovenloop', midden: 'Middenloop', beneden: 'Benedenloop en delta' }),
      slider('debiet', 'Debiet', 30, 1500, 10, 420, 'm³/s'), slider('sediment', 'Sedimentaanvoer', 0, 100, 1, 63, 'index'),
      slider('helling', 'Relatief verhang', 30, 180, 5, 100, '% van beginsituatie')
    ],
    presets: [['Steile bovenloop', { zone: 'boven', sediment: 35, debiet: 300 }], ['Hoogwater in de middenloop', { zone: 'midden', debiet: 1120, sediment: 70 }], ['Delta aangroei', { zone: 'beneden', debiet: 350, sediment: 87 }]],
    steps: [
      step('Bovenloop: erosie', 'Een groot verhang maakt het water krachtiger. Als de rivier ruimte heeft om méér sediment mee te nemen, kan ze materiaal uit de bedding losmaken.', { zone: 'boven', sediment: 18 }),
      step('Middenloop: meanders en uiterwaarden', 'In de buitenbocht is de stroming vaak sneller en slijt de oever. Aan de binnenbocht kan zand bezinken. Bij hoogwater overstromen soms de uiterwaarden.', { zone: 'midden', debiet: 1040 }),
      step('Benedenloop: sedimentatie en delta', 'Bij minder transportkracht zet water materiaal af. Aan de monding kan zich een delta vormen als aanvoer en afzetting opwegen tegen afvoer door zee.', { zone: 'beneden', sediment: 90, debiet: 340 })
    ],
    questions: [
      q('Welke factor verhoogt het stroomvermogen bij gelijk debiet en gelijke breedte?', 'Meer verhang.', 'Minder verhang.', 'Verhang is het hoogteverschil per afstand.', 'Een steilere helling geeft in deze vergelijking meer energie per oppervlakte.'),
      q('Waar schuurt een meander meestal het sterkst?', 'In de buitenbocht.', 'In de binnenbocht.', 'Waar stroomt het water doorgaans sneller?', 'De buitenbocht heeft vaak de hoogste stroomsnelheid langs de oever.'),
      q('Wat kan gebeuren op de binnenbocht?', 'Zand vormt een afzettingsbank.', 'De sterkste buitenbochterosie treedt op.', 'Kijk naar de langzame kant van de bocht.', 'Bij lagere stroomsnelheid kan sediment bezinken.'),
      q('Wat zijn uiterwaarden?', 'Het gebied tussen de gewone rivier en de winterdijk dat bij hoogwater kan overstromen.', 'De diepste geul midden in de rivier.', 'Zoek de ruimte naast de gewone rivierloop.', 'Uiterwaarden geven hoogwater extra ruimte.'),
      q('Wanneer laat dit model meer sediment bezinken?', 'Wanneer de aanvoer de transportcapaciteit overstijgt.', 'Wanneer de aanvoer nul is en de capaciteit hoog blijft.', 'Vergelijk aanvoer met de grens.', 'Het deel boven de capaciteit zet af.'),
      q('Welke voorwaarde helpt bij de vorming van een delta?', 'Er blijft sediment bij de monding achter.', 'Alle afzettingen worden direct volledig weggevoerd.', 'Denk aan de balans tussen opbouw en afbraak.', 'Langdurige netto afzetting kan een delta opbouwen.')
    ],
    limits: 'Stroomvermogen per oppervlakte = ρg × debiet × verhang / breedte. Transport, afzetting en erosie zijn onderwijsindices. De kaart laat typische vormen zien en voorspelt geen geulverlegging, waterstand of overstroming.',
    sources: [['Rijkswaterstaat · Rivieren', 'https://www.rijkswaterstaat.nl/water/vaarwegenoverzicht'], ['USGS · Sediment and suspended sediment', 'https://www.usgs.gov/special-topics/water-science-school/science/sediment-and-suspended-sediment']],
    links: [['Sluizen, dijken en polders · waterbeheer', '../waterbouwlab/index.html'], ['Platentektoniek en aardbevingen', '../platentektonieklab/index.html']]
  },
  kust: {
    title: 'Kustvorming', group: 'Landschappen', level: 'Vmbo-TL · havo/vwo', photo: 1,
    intro: 'Draai de golfrichting. Onderzoek zandtransport langs de kust, duingroei en het effect van kustbescherming.',
    controls: [
      slider('golf', 'Golfhoogte in de proef', .5, 3.5, .1, 1.8, 'm'), slider('hoek', 'Hoek met de kustnormaal', -45, 45, 1, 26, '°'),
      choice('bescherming', 'Maatregel', 'geen', { geen: 'Geen maatregel', strandhoofd: 'Strandhoofd', suppletie: 'Zandsuppletie' }),
      slider('zand', 'Aanvulling bij suppletie', 0, 8000, 100, 3600, 'm³')
    ],
    presets: [['Golven recht op de kust', { hoek: 0, bescherming: 'geen' }], ['Schuin, met strandhoofd', { hoek: 35, bescherming: 'strandhoofd' }], ['Extra zand op het strand', { hoek: 35, bescherming: 'suppletie', zand: 4500 }]],
    steps: [
      step('Golven komen schuin aan', 'Schuine golven voeren zand langs de kust. Draai de hoek om en kijk hoe de langsrichting omkeert.', { hoek: 35, bescherming: 'geen' }),
      step('Transport wordt onderbroken', 'Een strandhoofd kan zand aan de aanvoerzijde vasthouden. Verderop komt dan minder zand aan. Vergelijk met dezelfde golven zonder strandhoofd.', { hoek: 35, bescherming: 'strandhoofd' }),
      step('Van strand naar duin', 'Wind blaast droog zand richting duinen. Helmgras helpt het zand vasthouden. Een suppletie vergroot de voorraad die strand en duin delen.', { hoek: 25, bescherming: 'suppletie', zand: 5200 })
    ],
    questions: [
      q('Wanneer is het langstransport in dit schema nul?', 'Als golven recht op de kust aankomen.', 'Als golven schuin op de kust aankomen.', 'Let op de hoek met de kustnormaal.', 'Bij een hoek van 0° ontbreekt de component langs de kust.'),
      q('Wat gebeurt er als je alleen het teken van de hoek omdraait?', 'Het zandtransport keert om.', 'De golfhoogte verdubbelt.', 'Volg de pijl langs de kust.', 'Even schuine golven uit de andere richting keren het transport om.'),
      q('Wat kan een strandhoofd doen?', 'Zand vasthouden aan de aanvoerzijde.', 'Zand toevoegen vanuit het niets.', 'Een strandhoofd onderbreekt transport.', 'Aanwas op één plek kan samengaan met minder aanvoer verderop.'),
      q('Wat is zandsuppletie?', 'Zand toevoegen aan strand of vooroever.', 'Een dam bouwen die alle golven tegenhoudt.', 'Suppletie betekent aanvulling.', 'Door aanvulling neemt de zandvoorraad toe.'),
      q('Wat helpt bij de vorming van een duin?', 'Wind voert droog zand aan en helmgras houdt een deel vast.', 'Golven duwen de bodem van de diepe zee omhoog.', 'Kijk wat er achter het strand gebeurt.', 'Biologische begroeiing remt de wind en houdt zand vast.'),
      q('Waarom moet je de buurstrandvakken mee bekijken?', 'Een maatregel kan transport naar een aangrenzend vak veranderen.', 'De stroom stopt altijd bij een administratieve grens.', 'Tel de zandvoorraad van beide vakken.', 'Zand verplaatst zich tussen vakken langs dezelfde kust.')
    ],
    limits: 'Twee strandvakken en een duinvoorraad. Transport schaalt kwalitatief met H^2,5·sin(2θ). Alle beginvoorraden en volumes zijn modelkeuzes. Dwarsstroming, getij, stormafslag en werkelijke suppletiehoeveelheden zijn buiten het model.',
    sources: [['Rijkswaterstaat · Kustonderhoud', 'https://www.rijkswaterstaat.nl/water/waterbeheer/bescherming-tegen-het-water/maatregelen-om-overstromingen-te-voorkomen/kustonderhoud']],
    links: [['Sluizen, dijken en polders · waterveiligheid', '../waterbouwlab/index.html']]
  },
  gletsjer: {
    title: 'Gletsjers en ijstijden', group: 'Landschappen', level: 'Vmbo-TL · havo/vwo', photo: 2,
    intro: 'Verschuif de sneeuwgrens en volg de gletsjertong. Verklaar het verschil tussen ijsstroming en terugtrekking.',
    controls: [
      slider('jaar', 'Modeljaar', 0, 80, 1, 38), slider('sneeuw', 'Sneeuwval als waterlaag', .2, 3, .1, 1.4, 'm/jaar'),
      slider('zomer', 'Zomertemperatuur op referentiehoogte', 0, 8, .2, 4.4, '°C'),
      slider('helling', 'Dalhelling', 3, 25, 1, 12, '°')
    ],
    presets: [['Koude, sneeuwrijke fase', { sneeuw: 2.4, zomer: 1.8 }], ['Warme fase', { sneeuw: 1.4, zomer: 6.4 }], ['Steiler dal', { helling: 24 }]],
    steps: [
      step('Accumulerende sneeuw', 'In de accumulatiezone boven de evenwichtslijn blijft over het jaar sneeuw over. Sneeuw drukt samen tot firn en uiteindelijk ijs.', { jaar: 22, sneeuw: 2.3, zomer: 2 }),
      step('Stromend ijs en terugtrekkend front', 'Het ijs stroomt door zwaartekracht dalwaarts. De rand trekt toch terug als onderaan meer ijs verdwijnt dan er door de stroming bijkomt.', { jaar: 46, sneeuw: 1.2, zomer: 5.2 }),
      step('Sporen van vroegere ijstijden', 'Langdurige erosie kan een breed U-dal vormen. Stenen en puin die het ijs heeft vervoerd, blijven bijvoorbeeld achter als een morene.', { jaar: 70, sneeuw: .8, zomer: 6.6 })
    ],
    questions: [
      q('Wat betekent accumulatie?', 'Sneeuw en ijs worden toegevoegd.', 'IJs verliest massa door smelten.', 'Denk aan een toename van de voorraad.', 'Accumulerende sneeuw kan overgaan in firn en ijs.'),
      q('Wat betekent ablatie?', 'De gletsjer verliest massa, bijvoorbeeld door smelten.', 'Alle sneeuw blijft bewaard.', 'Kijk naar de balans bij zomerse warmte.', 'Ablatie is massaverlies.'),
      q('Welke kant stroomt het ijs in het dal?', 'Naar beneden, met de zwaartekracht mee.', 'Naar boven wanneer de tong krimpt.', 'IJsbeweging en positie van de rand verschillen.', 'Een terugtrekkende rand kan samengaan met ijs dat dalafwaarts blijft stromen.'),
      q('Welke dalvorm past vaak bij gletsjererosie?', 'Een breed U-dal.', 'Een smal V-dal dat alleen door een beek is ingesneden.', 'Vergelijk de breedte van de dalbodem.', 'Een gletsjer schuurt niet alleen de bodem maar ook de dalwanden.'),
      q('Wat is een morene?', 'Een afzetting van materiaal dat door ijs is meegevoerd.', 'Een lijn op een weerkaart met gelijke luchtdruk.', 'Kijk naar het puin bij de ijsrand.', 'Puinafzettingen bewaren sporen van een vroegere gletsjer.'),
      q('Wat verwacht je bij langdurig negatieve massabalans?', 'Minder ijsvolume. De tong reageert met vertraging.', 'Onmiddellijk meer volume en een langere tong.', 'Er verdwijnt netto ijs.', 'De voorraad reageert meteen, de vorm en lengte hebben tijd nodig.')
    ],
    limits: 'Een fictieve dalgletsjer met een gemiddelde massabalans en vertraagde tonglengte. Evenwichtslijn en stromingsindex zijn didactische benaderingen. Het model bevat geen echte ijsdynamica, dateringen van ijstijden of plaatsgebonden hoogtemodel.',
    sources: [['World Glacier Monitoring Service · Glacier mass balance', 'https://wgms.ch/latest-glacier-mass-balance-data/'], ['NSIDC · Glaciers', 'https://nsidc.org/learn/parts-cryosphere/glaciers']],
    links: [['Klimaatatlas · Groenland', '../weerlab/wereld.html#regio=groenland'], ['Platentektoniek en aardbevingen · gebergtevorming', '../platentektonieklab/index.html']]
  },
  bodem: {
    title: 'Bodem en landbouw', group: 'Landschappen', level: 'Vmbo-TL · havo/vwo', photo: 3,
    intro: 'Vergelijk zand, leem en klei na dezelfde bui. Bekijk bodemlagen, waterhuishouding en het effect van bodembedekking.',
    controls: [
      choice('grond', 'Bodemtextuur', 'leem', { zand: 'Zand', leem: 'Leem', klei: 'Klei' }),
      choice('beheer', 'Landgebruik', 'bouwland', { kaal: 'Kale akker', bouwland: 'Akker met gewas', gras: 'Grasland' }),
      slider('regen', 'Bui van één uur', 0, 65, 1, 35, 'mm'), slider('nat', 'Bodem al gevuld vóór de bui', 0, 100, 1, 42, '%')
    ],
    presets: [['Zandgrond na droogte', { grond: 'zand', nat: 10, beheer: 'bouwland' }], ['Natte klei', { grond: 'klei', nat: 85, beheer: 'kaal' }], ['Leem met grasbedekking', { grond: 'leem', beheer: 'gras', regen: 43 }]],
    steps: [
      step('Een bodem vormt zich langzaam', 'Gesteente verweert door bijvoorbeeld water, vorst en chemische reacties. In de bovengrond mengen wortels en organisch materiaal zich met verweerde deeltjes.', { regen: 0, beheer: 'gras' }),
      step('Water door het profiel', 'Water dat binnendringt heet infiltratie. Een deel vult poriën. Overtollig water zakt verder of stroomt aan het oppervlak weg.', { regen: 45, grond: 'zand', nat: 80 }),
      step('Bedekking en vruchtbaarheid', 'Wortels en gewasresten beschermen tegen erosie. Organische stof helpt bij bodemstructuur, waterberging en beschikbaarheid van voedingsstoffen.', { regen: 45, grond: 'leem', beheer: 'gras', nat: 40 })
    ],
    questions: [
      q('Wat is verwering?', 'Gesteente valt uiteen of verandert op zijn plaats.', 'Een rivier voert alle korrels meteen naar zee.', 'Transport kan pas daarna volgen.', 'Water, vorst en chemische reacties kunnen vast gesteente afbreken.'),
      q('Waar vind je in dit profiel de meeste humus?', 'In de donkere bovengrond.', 'In het onverweerde moedergesteente.', 'Humus ontstaat uit organisch materiaal.', 'Blad en wortelresten worden vooral bovenin afgebroken.'),
      q('Wat is infiltratie?', 'Water gaat vanaf het oppervlak de bodem in.', 'Water verdampt direct uit een wolk.', 'Volg het water richting poriën.', 'Infiltratie is de eerste stap naar bodemwater.'),
      q('Wat gebeurt er als alle beschikbare berging al gevuld is?', 'Nieuw geïnfiltreerd water kan verder wegzakken.', 'De bodem krijgt vanzelf onbeperkte extra berging.', 'Vergelijk berging met drainage.', 'In dit schema verlaat overtollig geïnfiltreerd water de gemodelleerde laag.'),
      q('Welk beheer beschermt het meest tegen erosie in de proef?', 'Een doorlopende grasbedekking.', 'Een kale, onbedekte akker.', 'Denk aan wortels en regendruppels.', 'Bedekking vangt druppels op en helpt de grond vasthouden.'),
      q('Bepaalt bodemtextuur alleen hoe geschikt grond is voor landbouw?', 'Nee, onder meer organische stof, water, pH en beheer tellen mee.', 'Ja, het percentage klei beslist altijd.', 'Kijk welke factoren de proef vereenvoudigt.', 'Vruchtbaarheid en gebruik hangen van meerdere eigenschappen en het gewas af.')
    ],
    limits: 'Een waterbak over één uur. Texturen hebben illustratieve capaciteiten. De horizonten staan schematisch voor humushoudende bovengrond, ondergrond, verweerd moedermateriaal en gesteente. De vruchtbaarheidsindex is geen bodemadvies.',
    sources: [['FAO · Soils Portal', 'https://www.fao.org/soils-portal/en/'], ['WUR · Bodem', 'https://www.wur.nl/nl/onderzoek-resultaten/onderzoeksinstituten/environmental-research/onderzoeksthemas/bodem.htm']],
    links: [['Boer in Groningen', '../boerenlab-groningen.html'], ['Boer in de Sahel', '../boerenlab-sahel.html'], ['Sluizen, dijken en polders · grondwater', '../waterbouwlab/index.html']]
  },
  handel: {
    title: 'Grondstoffen en wereldhandel', group: 'Wereldhandel', level: 'Vmbo-TL · havo/vwo',
    intro: 'Volg grondstoffen van winning via verwerking naar gebruik. Onderzoek wat er gebeurt bij uitval, omvaren en recycling.',
    controls: [
      choice('grondstof', 'Grondstof', 'kobalt', { kobalt: 'Kobalt', lithium: 'Lithium', koper: 'Koper' }),
      slider('concentratie', 'Aandeel grootste leverancier in de proef', 40, 100, 1, 75, '%'),
      slider('uitval', 'Uitval bij grootste leverancier', 0, 100, 1, 35, '%'),
      slider('hergebruik', 'Vraag gedekt door lokaal hergebruik', 0, 65, 1, 15, 'eenheden'),
      choice('route', 'Zeeroute naar Nederland', 'suez', { suez: 'Via Suezkanaal', kaap: 'Via Kaap de Goede Hoop' })
    ],
    presets: [['Eén grote leverancier', { concentratie: 95, uitval: 50 }], ['Gespreide winning', { concentratie: 50, uitval: 50 }], ['Omvaren en meer hergebruik', { hergebruik: 45, route: 'kaap' }]],
    steps: [
      step('Een geografische keten', 'Winning, verwerking en gebruik zijn aparte stappen. De kaart gebruikt waar de grondstoffen echt voorkomen, met voorbeeldroutes en fictieve volumes.', { uitval: 0, grondstof: 'lithium' }),
      step('Afhankelijkheid van een leverancier', 'Hoe groter het gekozen aandeel van één regio, hoe groter het tekort bij dezelfde uitval. Ook raffinage op één plek kan een knelpunt zijn.', { uitval: 65, concentratie: 90, grondstof: 'kobalt' }),
      step('Meer kringloop, langere route', 'Hergebruik vermindert de primaire vraag. Omvaren vergroot de transportafstand. Beide veranderingen zijn tegelijk te vergelijken.', { hergebruik: 50, route: 'kaap', grondstof: 'koper' })
    ],
    questions: [
      q('Welke stap zet erts om in bruikbaar materiaal?', 'Verwerking en raffinage.', 'Verkoop in de winkel.', 'Kijk tussen winning en gebruik.', 'Raffinage scheidt en zuivert de gewenste grondstof.'),
      q('Waarom maakt één grote leverancier de keten kwetsbaar?', 'Uitval daar raakt een groot deel van de aanvoer tegelijk.', 'Een grote leverancier voorkomt alle verstoringen.', 'Vergelijk gelijke uitval bij twee aandelen.', 'Bij meer concentratie groeit het verloren aandeel van de totale vraag.'),
      q('Wat gebeurt er in het model bij meer lokaal hergebruik?', 'Er zijn minder eenheden uit primaire winning nodig.', 'Er moet automatisch meer erts worden gewonnen.', 'De totale vraag blijft 100.', 'Secundaire aanvoer vult een deel van dezelfde vraag.'),
      q('Welke route is voor deze proef langer?', 'Via Kaap de Goede Hoop.', 'Via het Suezkanaal.', 'Volg beide routes op de kaart.', 'Om zuidelijk Afrika varen voegt afstand toe.'),
      q('Waarom kan de plaats van raffinage anders zijn dan de plaats van winning?', 'Fabrieken, energie, infrastructuur en kennis zijn ongelijk verdeeld.', 'Erts kan alleen verwerkt worden op de vindplaats.', 'Kijk naar de twee soorten knooppunten.', 'De factoren die een raffinaderij aantrekkelijk maken verschillen van de geologische vindplaats.'),
      q('Waarvoor staat een dikke lijn op deze kaart?', 'Voor een grotere stroom binnen het gekozen scenario.', 'Voor een gemeten actuele handelsstroom.', 'Lees welk gegevenslabel bij het model staat.', 'De kaart laat berekende voorbeeldvolumes zien.')
    ],
    limits: 'Vaste fictieve vraag van 100 eenheden. Plaatsen zijn voorbeelden uit de mineralenketen. Alle aandelen en transportvolumes zijn scenario-invoer. Afstanden zijn afgeronde routeaannames. Eenheid·km is geen CO₂-uitstoot. De kaart toont geen handelsstatistiek of advies.',
    sources: [['USGS · Mineral Commodity Summaries', 'https://www.usgs.gov/centers/national-minerals-information-center/mineral-commodity-summaries'], ['IEA · Global Critical Minerals Outlook', 'https://www.iea.org/reports/global-critical-minerals-outlook-2025']],
    links: [['Handelsroutes · handel in historisch perspectief', '../../geschiedenis/handelslab/index.html'], ['Zonnepanelen, wind en waterstof', '../../techniek/duurzame-energielab/index.html']]
  }
};

export const defaults = proef => Object.fromEntries(proef.controls.map(control => [control.key, control.value]));
