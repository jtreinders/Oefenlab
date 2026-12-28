import { phaseLoad, powerFactor, distortion } from './wisselstroom.js';
import { transformer, transport, threePhase, charging, balancingDay, congestionDay } from './model.js';

const range = (key, label, unit, min, max, step, value) => ({ key, label, unit, min, max, step, value });
const select = (key, label, value, options) => ({ key, label, value, options });
const toggle = (key, label, value) => select(key, label, value, [[true, 'Aan'], [false, 'Uit']]);

export const modules = {
  transformator: {
    title: 'Transformator',
    intro: 'Vergelijk een open uitgang met een aangesloten belasting. Onderzoek hoe de wikkelverhouding en de verliezen samen de uitgangsspanning bepalen.',
    controls: [
      range('primary', 'Primaire windingen', '', 200, 800, 50, 500),
      range('secondary', 'Secundaire windingen', '', 50, 1000, 50, 250),
      select('voltage', 'Ingangsspanning (effectief)', 230, [[115, '115 V'], [230, '230 V']]),
      select('load', 'Belasting', 50, [[0, 'Open kring'], [20, '20 Ω'], [50, '50 Ω'], [100, '100 Ω']]),
      toggle('losses', 'Koper- en kernverlies', true),
    ],
    solve: transformer,
    caption: 'De lading beweegt lokaal heen en weer in elke spoel. De veranderende magnetische flux in de kern koppelt de twee kringen.',
    help: 'Magnetische flux geeft aan hoeveel magnetisch veld door een oppervlak gaat. De eenheid is weber (Wb). De pijlen in de kern slaan om op het ritme van de vertraagde animatie.',
    formulas: ["U₂/U₁ = N₂/N₁ voor de ideale transformator.", "Ideaal geldt U₁ × I₁ = U₂ × I₂. Met verlies geldt Pᵢₙ = Pᵤᵢₜ + Pkoper + Pkern.", "Piekflux = √2 × Uᵢₙd / (2π × f × N₁), met de effectieve spanning over de ideale primaire spoel."],
    limits: '50 Hz en effectieve spanningen en stromen. Ideale koppeling met 0,8 Ω primair, 0,4 Ω secundair en 2 W kernverlies bij 230 V (evenredig met U₁²). Kernverlies ligt als een aparte parallelle tak aan de ingang. Lekflux, verzadiging en reactieve magnetiseerstroom tellen niet mee.',
    examples: [
      ['Spanning omlaag', [
        ['Volg de flux', 'De wisselspanning over de primaire spoel houdt de magnetische flux in de kern in beweging. Bij een open uitgang zie je de flux veranderen terwijl de secundaire stroom nul blijft.', { load: 0, losses: false }, 'tf-flux'],
        ['Tel de windingen', 'Eén getekende lus staat voor 50 windingen. De tweede spoel heeft half zoveel windingen. In de open kring is U₂ dan half zo groot als U₁.', {}, 'tf-windingen'],
        ['Sluit een belasting aan', 'Er gaat stroom lopen in beide spoelen. Schakel verliezen in en vergelijk het ingaande en uitgaande vermogen.', { load: 50, losses: true }, 'tf-belasting'],
      ]],
      ['Spanning omhoog', [
        ['Meer windingen', 'De secundaire spoel krijgt tweemaal zoveel windingen. Onbelast is de effectieve spanning tweemaal zo groot.', { primary: 400, secondary: 800, load: 0, losses: false }, 'tf-omhoog'],
        ['Stroom omlaag', 'In het ideale model geldt I₁/I₂ = N₂/N₁. Een hogere spanning gaat bij hetzelfde vermogen samen met een kleinere stroom.', { load: 100 }, 'tf-stroom'],
        ['Verlies berekenen', 'Het koperverlies is I₁,spoel²R₁ + I₂²R₂. Kernverlies treedt ook bij open uitgang op.', { losses: true }, 'tf-verlies'],
      ]],
    ],
  },
  transport: {
    title: 'Elektriciteitstransport',
    intro: 'Houd het afgenomen vermogen gelijk. Vergelijk de stroom en het warmteverlies op verschillende spanningsniveaus.',
    controls: [
      select('voltage', 'Transportspanning bij ontvangst', 150, [[110, '110 kV'], [150, '150 kV'], [220, '220 kV'], [380, '380 kV']]),
      range('power', 'Afgenomen vermogen', 'MW', 20, 200, 10, 100),
      range('distance', 'Lengte hoogspanningstraject', 'km', 25, 200, 25, 100),
      range('factor', 'Arbeidsfactor bij ontvangst', '', 0.8, 1, 0.05, 0.95),
    ],
    solve: transport,
    caption: 'De pijltjes volgen de energie. In de kabel trillen de elektronen heen en weer: meer stroom betekent een grotere uitwijking en meer warmte. De uitwijking is sterk vergroot.',
    help: 'Arbeidsfactor is hier het deel van schijnbaar vermogen dat als werkzaam vermogen wordt geleverd. Bij dezelfde spanning en hetzelfde werkzame vermogen vraagt een lagere arbeidsfactor om meer stroom.',
    formulas: ["P = √3 × U × I × cos φ. Gebruik de lijnspanning bij ontvangst.", "Pverlies = 3 × I² × R, met R de weerstand van één lijn.", "E = P × t. Bij 1 MW warmteverlies gaat elk uur 1 MWh verloren."],
    limits: 'Symmetrisch driefasenmodel met 0,08 Ω/km per lijn. Alleen serieweerstand van de hoogspanningslijn telt mee. Ontvangstspanning blijft vast. De zendspanning wordt uit P, Q en I berekend. Lijnreactantie, capacitieve effecten en transformator- en distributieverliezen tellen niet mee. De spanningen na het hoogspanningstraject zijn voorbeelden.',
    examples: [
      ['Dezelfde vraag, andere spanning', [
        ['Start bij de centrale', 'De opwek levert het afgenomen vermogen plus het warmteverlies op de hoogspanningslijn.', { voltage: 110, factor: 1 }, 'tr-centrale'],
        ['Verhoog de spanning', 'Voor hetzelfde vermogen is minder lijnstroom nodig. Doordat verlies afhangt van I², daalt het extra snel.', { voltage: 220 }, 'tr-hoog'],
        ['Verlaag de spanning bij de wijk', 'Onderstations en wijktransformatoren brengen de spanning in stappen terug. Een stopcontact gebruikt 230 V tussen fase en nul.', { voltage: 380 }, 'tr-laag'],
      ]],
      ['Langere lijn', [
        ['Korte afstand', 'Tel de weerstand per kilometer op voor één lijn. De drie lijnen voeren elk dezelfde effectieve stroom.', { distance: 25 }, 'tr-kort'],
        ['Langere afstand', 'Dezelfde vraag op een viermaal langere lijn geeft in dit model viermaal zoveel warmteverlies.', { distance: 100 }, 'tr-lang'],
        ['Meer stroom', 'Bij een lagere arbeidsfactor is voor dezelfde afname meer stroom nodig. Dit vergroot het warmteverlies.', { factor: 0.8 }, 'tr-factor'],
      ]],
    ],
  },
  driefasen: {
    title: 'Driefasennet',
    intro: 'Verschuif het tijdstip op de grafiek. Schakel van ster naar driehoek met dezelfde drie weerstanden.',
    controls: [
      select('voltage', 'Lijnspanning (effectief)', 400, [[230, '230 V'], [400, '400 V'], [690, '690 V']]),
      select('connection', 'Schakeling', 'ster', [['ster', 'Ster (Y)'], ['driehoek', 'Driehoek (Δ)']]),
      range('resistance', 'Weerstand per tak', 'Ω', 20, 160, 10, 80),
    ],
    solve: threePhase,
    caption: 'De drie fasespanningen lopen elk een derde periode achter op de vorige. Links draait een magneet langs drie spoelen, sterk vertraagd. Rechts staat bij elke tak een pijl voor de stroom op dit moment.',
    help: 'Meet een fasespanning tussen één fase en het denkbeeldige nulpunt van de bron. Meet een lijnspanning tussen twee fasen. De grafiek toont momentwaarden ten opzichte van het nulpunt.',
    formulas: ["Ster: Utak = Ulijn/√3 en Ilijn = Itak.", "Driehoek: Utak = Ulijn en Ilijn = √3 × Itak.", "Itak = Utak/R. Met gelijke weerstanden is P = 3 × Utak × Itak."],
    limits: 'Symmetrische sinusbron van 50 Hz met drie identieke zuiver ohmse takken. De nulleider voert bij ster geen stroom. In driehoek bestaat geen gemeenschappelijk sterpunt. De belasting is ideaal en kent geen thermische begrenzing.',
    examples: [
      ['Ster en driehoek', [
        ['Meet tussen fase en nul', 'Bij een lijnspanning van 400 V is de fasespanning ongeveer 231 V effectief. De sinus bereikt ongeveer 327 V.', { connection: 'ster' }, 'df-nul'],
        ['Verbind de takken in ster', 'Elke tak ligt tussen één fase en het sterpunt. De takstroom is gelijk aan de stroom in de bijbehorende lijn.', {}, 'df-ster'],
        ['Verbind de takken in driehoek', 'Elke tak ligt tussen twee fasen en krijgt de volle 400 V. Bij gelijke weerstanden wordt het totale vermogen driemaal zo groot.', { connection: 'driehoek' }, 'df-driehoek'],
      ]],
      ['Een periode volgen', [
        ['Lees het tijdstip af', 'Bij 50 Hz duurt één periode 20 ms. Zoek een top van L1.', { voltage: 230, time: 5 }, 'df-tijdstip'],
        ['Vergelijk de toppen', 'L2 bereikt zijn top 6⅔ ms later. Dat is een verschuiving van 120°.', { time: 11.667 }, 'df-toppen'],
        ['Tel de fasen op', 'Op elk moment is de som van de drie symmetrische fasespanningen nul. Met gelijke stertakken geldt dat ook voor de stromen.', { time: 18.333 }, 'df-som'],
      ]],
    ],
  },
  faseverschil: {
    title: 'Faseverschil tussen spanning en stroom',
    intro: 'Vergelijk een weerstand, spoel en condensator. Volg een periode en zoek wanneer de belasting energie teruggeeft.',
    controls: [
      select('load', 'Ideale belasting', 'weerstand', [['weerstand', 'Weerstand (R)'], ['spoel', 'Spoel (L)'], ['condensator', 'Condensator (C)']]),
      range('voltage', 'Bronspanning (effectief)', 'V', 10, 100, 5, 50),
      range('impedance', 'Grootte van de impedantie', 'Ω', 10, 100, 5, 25),
    ],
    solve: phaseLoad,
    caption: 'De twee fasoren draaien in dezelfde richting. Hun hoek blijft gelijk. De tijdstippen in de figuur en de vermogensgrafiek vallen samen.',
    help: 'De lengte van elke fasor is hier genormaliseerd op de eigen piekwaarde. In de grafiek heeft spanning een V-schaal en stroom een A-schaal. Tijd is uitvergroot.',
    formulas: ['I = U / |Z|. Gebruik effectieve waarden.', 'p(t) = u(t) × i(t). Bij p < 0 levert de belasting op dat moment energie terug.', 'P = U × I × cos φ. φ is positief als stroom achterloopt op spanning.'],
    limits: 'Vaste frequentie 50 Hz. De ideale R, L en C worden elk ingesteld via de grootte van de impedantie bij deze frequentie. De spoel heeft geen koperverlies. De condensator heeft geen lekstroom.',
    examples: [['Drie ideale belastingen', [
      ['Weerstand', 'Stroom en spanning bereiken hun top tegelijk. Het product p is nooit negatief.', { load: 'weerstand', time: 5 }, 'fv-weerstand'],
      ['Spoel', 'De stroom bereikt zijn top een kwart periode ná de spanning. Bij 2,5 ms levert de spoel in deze gekozen periode energie terug.', { load: 'spoel', time: 2.5 }, 'fv-spoel'],
      ['Condensator', 'De stroom bereikt zijn top een kwart periode vóór de spanning. De condensator geeft opgenomen veldenergie weer terug.', { load: 'condensator', time: 7.5 }, 'fv-condensator'],
    ]]],
  },
  arbeidsfactor: {
    title: 'Arbeidsfactor corrigeren',
    intro: 'Sluit een condensatorbank parallel aan een inductieve installatie. Kijk welke stroom de netkabel dan voert.',
    controls: [
      range('power', 'Werkelijk vermogen van de last', 'kW', 1, 5, 0.1, 2.3),
      range('factor', 'Arbeidsfactor van de last', '', 0.5, 0.95, 0.05, 0.8),
      range('capacitor', 'Parallelcapaciteit', 'µF', 0, 360, 5, 0),
    ],
    solve: powerFactor,
    caption: 'De condensator staat parallel aan de last. De platen krijgen afwisselend een tegengestelde lading. De driehoek gebruikt Q positief voor inductief.',
    help: 'De pijlen tonen de momentane conventionele stroomrichting. De borden boven de platen tonen hun lading. De deeltjes gaan niet door het diëlektricum.',
    formulas: ['Qₗ = P × tan(arccos arbeidsfactor last). Qc = 2πfCU².', 'Qnet = Qₗ − Qc. S = √(P² + Qnet²). Arbeidsfactor = P / S.', 'Inet = S / U. Een kleinere kabelstroom verlaagt I²R in de kabel. Het gekozen werkelijke vermogen van de last blijft gelijk.'],
    limits: 'Eén 230 V-fase op 50 Hz met ideale sinusspanning, een last met constant werkelijk en blindvermogen en een verliesvrije parallelcondensator. De kabelweerstand van 0,18 Ω dient om het warmteverlies apart te schatten. Spanningsval, schakeltransiënten en harmonischen vallen buiten het model.',
    examples: [['Van inductief tot capacitief', [
      ['Zonder condensator', 'De netstroom bestaat uit een component voor P en een component voor Q. De arbeidsfactor is 0,80.', { capacitor: 0 }, 'af-zonder'],
      ['Bijna gecompenseerd', 'Bij ongeveer 104 µF naderen Qnet en het faseverschil nul. De last neemt nog steeds 2,3 kW op.', { capacitor: 105 }, 'af-bijna'],
      ['Te veel capaciteit', 'Bij verdere vergroting wordt Qnet negatief. De stroom loopt voor op de spanning. Lees de stroom weer af.', { capacitor: 240 }, 'af-teveel'],
    ]]],
  },
  harmonischen: {
    title: 'Harmonischen en vervorming',
    intro: 'Stel een stroomgolf samen en vergelijk een sinus met de pulsstroom van een vereenvoudigde niet-lineaire belasting.',
    controls: [
      select('waveform', 'Stroomgolf', 'som', [['sinus', 'Sinus'], ['som', 'Zelf samenstellen'], ['puls', 'Stroompulsen rond spanningstoppen']]),
      range('frequency', 'Grondfrequentie', 'Hz', 40, 60, 5, 50),
      range('fundamental', 'Grondgolf (effectief)', 'A', 1, 20, 1, 10),
      range('third', 'Derde harmonische', '% van I₁', 0, 90, 5, 30),
      range('fifth', 'Vijfde harmonische', '% van I₁', 0, 90, 5, 15),
      range('seventh', 'Zevende harmonische', '% van I₁', 0, 90, 5, 0),
    ],
    solve: distortion,
    caption: 'Boven zie je de effectieve stroom per frequentie. Onder staat de som in de tijd, naast de grondgolf. De vervormingsschuiven werken bij Zelf samenstellen.',
    help: 'De derde harmonische heeft driemaal de grondfrequentie. Het spectrum toont grootte als effectieve stroom. De somgolf gebruikt vaste fasen.',
    formulas: ['fₙ = n × f₁.', 'THD = √(I₃² + I₅² + I₇² + …) / I₁ × 100% in deze signalen met halve-golfsymmetrie.', 'Irms = √(I₁² + I₃² + I₅² + …).'],
    limits: 'Een symmetrisch voorbeeld van gepulste stroom rond beide spanningstoppen. De pulsbreedte is 36 elektrische graden. De THD bij dit voorbeeld gebruikt ook hogere harmonischen boven 7, via de effectieve stroom en de grondgolf. Het spectrum toont alleen 1, 3, 5 en 7. Netimpedantie, spanningsvervorming en laadtransiënten vallen buiten het model.',
    examples: [['Van sinus naar pulsen', [
      ['Eén frequentie', 'Een zuivere sinus heeft hier alleen een staaf op f₁. THD is nul.', { waveform: 'sinus' }, 'ha-een'],
      ['Voeg harmonischen toe', 'Verhoog de derde harmonische en vergelijk de pieken en de effectieve stroom.', { waveform: 'som', third: 60 }, 'ha-som'],
      ['Smalle stroompulsen', 'De pulsstroom lijkt op die van een eenvoudige gelijkrichter met buffercondensator. Ook boven de zevende harmonische zijn er bijdragen.', { waveform: 'puls' }, 'ha-puls'],
    ]]],
  },
  laadpalen: {
    title: 'Laadpalen',
    intro: 'Voeg auto’s toe. Hoe verandert de laadtijd als alle auto’s tegelijk aan dezelfde aansluiting laden?',
    controls: [
      select('phases', 'Fasen per auto', 3, [[1, 'Eenfasig · alle auto’s op L1'], [3, 'Driefasig · L1, L2 en L3']]),
      select('amps', 'Gevraagde stroom per fase', 16, [[8, '8 A'], [16, '16 A'], [32, '32 A']]),
      range('cars', 'Auto’s tegelijk', '', 1, 6, 1, 3),
      select('limit', 'Stroomlimiet per aansluitfase', 40, [[40, '40 A'], [63, '63 A'], [80, '80 A']]),
      range('energy', 'Gewenste energie per auto', 'kWh', 10, 70, 5, 35),
      range('efficiency', 'Laadrendement', '', 0.8, 1, 0.05, 0.9),
    ],
    solve: charging,
    caption: 'Het schema volgt energie van aansluiting naar de auto’s. In de auto zet de boordlader wisselstroom om voor de accu.',
    help: 'Vermogen in kW vertelt hoeveel energie per uur wordt overgedragen. Energie in kWh deelt door het vermogen in kW om een tijd in uren te krijgen.',
    formulas: ["Pnet = aantal fasen × 230 V × stroom per fase.", "Paccu = Pnet × rendement.", "Laadtijd in uur = benodigde kWh / accuvermogen in kW."],
    limits: 'Op elke gebruikte fase staat 230 V tegen nul, cos φ = 1. Identieke auto’s delen de limiet gelijk. Bij één fase gebruiken alle auto’s L1. Constant laadvermogen zonder afbouw bij hoge laadtoestand. Fractionele stroomverdeling is geïdealiseerd. De aangeboden instellingen laten ten minste 6 A per auto toe.',
    examples: [
      ['Eén auto', [
        ['Gebruik één fase', 'Bij 16 A vraagt een eenfasige auto 230 × 16 ≈ 3,7 kW.', { phases: 1, cars: 1 }, 'la-een'],
        ['Verdeel over drie fasen', 'Met 16 A op elke fase neemt dezelfde auto ongeveer 11 kW op.', { phases: 3 }, 'la-drie'],
        ['Reken met rendement', 'Slechts een deel van het netvermogen bereikt de accu. Gebruik voor de laadtijd het accuvermogen.', { efficiency: 0.85 }, 'la-rendement'],
      ]],
      ['Deel de aansluiting', [
        ['Laat drie auto’s starten', 'Elke auto wil 16 A per fase. Samen vragen ze 48 A per fase.', {}, 'la-drieautos'],
        ['Begrens op 40 A', 'Met drie identieke auto’s verdeelt de regeling 40 A in drie gelijke delen. Elke auto krijgt daardoor minder vermogen.', {}, 'la-grens'],
        ['Vergelijk een zwaardere aansluiting', 'Bij een limiet van 63 A per fase is er ruimte voor de volle 48 A. De laadtijd daalt.', { limit: 63 }, 'la-zwaar'],
      ]],
    ],
  },
  netbalancering: {
    title: 'Netbalancering',
    intro: 'Volg productie en vraag gedurende een dag. Zoek een uur met een tekort en probeer het op te vangen.',
    controls: [
      range('base', 'Vaste productie', 'MW', 20, 120, 5, 65),
      range('variable', 'Piek extra dagproductie', 'MW', 0, 100, 5, 65),
      range('demand', 'Referentievraag', 'MW', 50, 150, 5, 100),
      select('weather', 'Verloop dagproductie', 'wisselend', [['wisselend', 'Wisselend'], ['rustig', 'Geleidelijk']]),
      range('capacity', 'Opslagcapaciteit', 'MWh', 0, 150, 10, 60),
      range('exchange', 'Maximale import of export', 'MW', 0, 70, 5, 20),
      range('response', 'Deel van verschil gevraagd aan opslag', '', 0, 1, 0.25, 1),
    ],
    solve: balancingDay,
    caption: 'De pijlen volgen het teken van opslag en uitwisseling. Het restverschil blijft zichtbaar als tekort of overschot. Bij een tekort draaien de generatoren trager en zakt de frequentie; bij een overschot stijgt die.',
    help: 'Het model rekent per kwartier. Een import van 20 MW gedurende één kwartier levert 5 MWh.',
    formulas: ["Verschil = vraag − productie. De opslag probeert het gekozen deel van dit verschil op te vangen.", "Resterend verschil = verschil − opslagvermogen − importvermogen. Bij opladen of export krijgt het bijbehorende vermogen een minteken.", "Voorraad verandert met vermogen × 0,25 uur, met rendement apart meegerekend."],
    limits: 'Per kwartier: verschil = vraag − productie. Vraag een instelbare fractie aan opslag, begrensd door ±25 MW en beschikbare MWh. Start halfvol, 95% rendement per richting. Vraag daarna het resterende vermogen aan de buurregio, tot de uitwisselingslimiet. Een positief restverschil is tekort, een negatief restverschil is overschot. Dit is een vermogensboekhouding zonder frequentiedynamiek of stabiliteitsanalyse. De frequentiemeter toont alleen de richting, geen berekende waarde.',
    time: 76,
    examples: [
      ['Van middagsurplus naar avondtekort', [
        ['Vergelijk productie met vraag', 'Rond het middaguur kan er meer productie zijn dan vraag. Kijk of de opslag oplaadt en of de regio exporteert.', { time: 48, weather: 'rustig', exchange: 5 }, 'nb-vergelijk'],
        ['Vang een deel van het tekort op', 'De productie valt terug en de avondvraag stijgt. Opslag en import vullen het verschil aan voor zover hun grenzen toelaten.', { time: 76 }, 'nb-tekort'],
        ['Vergroot de interconnectie', 'Meer ruimte voor import verkleint het resttekort op dezelfde avondpiek.', { exchange: 40 }, 'nb-inter'],
      ]],
      ['Opslag loopt tegen grenzen aan', [
        ['Vul de opslag', 'Bij hoge productie bereikt een kleine opslag snel haar maximale energie-inhoud.', { capacity: 20, time: 48, weather: 'rustig' }, 'nb-vul'],
        ['Ontlaad tijdens de piek', 'Ook bij een hoge gewenste bijdrage kan opslag alleen leveren wat er nog in zit en wat de vermogenslimiet toelaat.', { time: 76 }, 'nb-ontlaad'],
        ['Laat minder werk over aan opslag', 'Met een kleinere regelfactor start import eerder terwijl de voorraad langer meegaat.', { response: 0.25 }, 'nb-regelfactor'],
      ]],
    ],
  },
  netcongestie: {
    title: 'Netcongestie',
    intro: 'Bouw een wijkprofiel. Vergelijk de kabelbelasting met en zonder slim laden of lokale opslag.',
    controls: [
      range('homes', 'Woningen', '', 40, 160, 10, 100),
      range('solar', 'PV-installaties van 3 kW', '', 0, 160, 10, 80),
      range('pumps', 'Warmtepompen', '', 0, 160, 10, 40),
      range('cars', 'Elektrische auto’s', '', 0, 80, 5, 25),
      select('limit', 'Kabelgrens per fase', 250, [[160, '160 A'], [250, '250 A'], [400, '400 A']]),
      toggle('smart', 'Slim laden', false),
      range('capacity', 'Lokale opslag', 'kWh', 0, 160, 20, 0),
    ],
    solve: congestionDay,
    caption: 'Import is positief, teruglevering negatief. De kabel telt beide richtingen mee voor de stroomgrens.',
    help: 'Congestie kan optreden als de kabel te veel vermogen moet aanvoeren of afvoeren. Slim laden spreidt de autovraag over de beschikbare uren.',
    formulas: ["Netto kabelvermogen = woningen + pompen + auto’s − PV − levering uit opslag.", "I = 1000 × |P in kW| / (√3 × 400 V). De absolute waarde telt import én teruglevering.", "De laadruimte zonder opslag is de kabelgrens in kW min de netto basisvraag. De regeling begrenst die ruimte op minimaal nul."],
    limits: '400 V lijnspanning, symmetrisch en cos φ = 1. Eén kabel met vaste stroomgrens. Bij aankomst 17:00 vraagt elke auto 24 kWh tot vertrek om 07:00, maximaal 11 kW. Slim laden benut vrije ruimte na woningen, warmtepompen en PV. Opslag start leeg om 12:00, laadt bij teruglevering en ontlaadt boven de importgrens (40 kW, 95% per richting). Bij overschrijding rekent het model door om de piek te tonen. Spanningsval, fasenonbalans, temperatuur en afschakeling tellen niet mee.',
    time: 24,
    examples: [
      ['Avondpiek', [
        ['Auto’s komen thuis', 'Na 17:00 vallen laden, verwarming en huishoudelijk verbruik samen. Vergelijk de kabelstroom met de grens.', { time: 24 }, 'nc-avond'],
        ['Spreid het laden', 'Slim laden vult de ruimte die op de kabel vrij is. Bekijk het verschoven laadprofiel in de grafiek.', { smart: true }, 'nc-spreid'],
        ['Controleer de deadline', 'Kijk hoeveel laadenergie om 07:00 nog ontbreekt. Minder piekbelasting betekent alleen een goed resultaat als er ook genoeg tijd is om te laden.', { time: 76 }, 'nc-deadline'],
      ]],
      ['Teruglevering in de middag', [
        ['Verhoog de opwek', 'Rond 12:00 kan de wijk meer produceren dan verbruiken. Ook deze teruglevering kan de kabelgrens overschrijden.', { solar: 100, time: 2 }, 'nc-opwek'],
        ['Vang een deel lokaal op', 'De opslag neemt overschot op totdat het vermogen of de energie-inhoud de grens bereikt.', { capacity: 120 }, 'nc-opslag'],
        ['Gebruik voorraad bij de piek', 'Bij hoge import levert de opslag een deel van het tekort. Ze kan door haar vermogenslimiet niet elke piek afvlakken.', { time: 24 }, 'nc-voorraad'],
      ]],
    ],
  },
};

export function defaults(module) {
  return Object.fromEntries([...module.controls.map(c => [c.key, c.value]), ['time', module.time ?? 0]]);
}
