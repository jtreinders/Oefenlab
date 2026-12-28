import { ONDERDELEN } from '../warmtepomplab/kern.js';

const slider = (key, label, unit, min, max, step = 1) => ({ key, label, unit, min, max, step });
const select = (key, label, options) => ({ key, label, options });
const meter = (key, label, unit, digits = 1) => ({ key, label, unit, digits });
const series = (key, label) => ({ key, label });
const step = (title, text, part, p = {}) => ({ title, text, part, p });
const question = (prompt, hint, good, wrong, why) => ({ prompt, hint, good, wrong, why });
const numbers = (prompt, hint, good, unit, why) => ({ prompt, hint, good, unit, why });

export const modules = {
  cv: {
    title: 'Cv-ketel',
    goal: 'Volg het cv-water van de ketel naar de radiator en terug.',
    terms: '<strong>Rendement</strong> zegt welk deel van de energie uit het gas nuttig in het cv-water komt. Een HR-ketel (hoog rendement) haalt ook warmte uit de waterdamp in het rookgas.',
    prediction: 'Vergelijk 45 °C met 75 °C aanvoer. Bij welke instelling verwacht je meer condensatie?',
    help: 'Laat de ketel draaien en lees aanvoer en retour af. Bij dezelfde kamerstand kun je zien wat het debiet en de radiatorkraan doen met de retour.',
    defaults: { hr: true, supply: 65, flow: 0.18, target: 21, outside: 5, valve: 0.9 },
    controls: [
      select('hr', 'Type ketel', [[true, 'HR-ketel'], [false, 'Oude ketel (geen HR)']]),
      slider('supply', 'Ingestelde aanvoer', '°C', 35, 75),
      slider('flow', 'Pompdebiet', 'kg/s', 0.06, 0.32, 0.01),
      slider('valve', 'Radiatorkraan open', '%', 0, 1, 0.05),
      slider('target', 'Thermostaat', '°C', 16, 24),
      slider('outside', 'Buitenlucht', '°C', -10, 15),
    ],
    presets: [['Gewone winterdag', {}], ['Lage aanvoer', { supply: 45 }], ['Hoge retour', { supply: 75, flow: 0.31 }]],
    meters: [meter('supply', 'Aanvoerwater', '°C'), meter('ret', 'Retourwater', '°C'), meter('room', 'Kamer', '°C'),
      meter('flow', 'Werkelijk debiet', 'kg/s', 2), meter('heat', 'Radiatorwarmte', 'kW'), meter('gas', 'Gasvermogen', 'kW'),
      meter('loss', 'Verlies kamer', 'kW'), meter('efficiency', 'Rendement', '%')],
    charts: [
      { title: 'Cv-water en kamer', y: 'Temperatuur (°C)', curves: [series('supply', 'Aanvoer'), series('ret', 'Retour'), series('room', 'Kamer')] },
      { title: 'Warmte en verlies', y: 'Vermogen (kW)', curves: [series('heat', 'Radiator'), series('loss', 'Verlies kamer'), series('gas', 'Gas')] },
    ],
    stapIds: ['cv-vraag', 'cv-ketel', 'cv-radiator', 'cv-condens'],   // horen bij uitleghulp.js, in dezelfde volgorde als steps
    steps: [
      step('Thermostaat vraagt warmte', 'De thermostaat vergelijkt de kamertemperatuur met de ingestelde temperatuur. Bij warmtevraag start de pomp.', 'thermostaat'),
      step('Ketel verwarmt het water', 'Verbrandingsgassen geven warmte af door de wand van de warmtewisselaar. Het water blijft in een gesloten kring.', 'ketel'),
      step('Radiator verwarmt de kamer', 'De pomp laat water stromen. De radiator geeft warmte af aan de lucht. Bij een gedeeltelijk gesloten kraan geeft de radiator minder af.', 'radiator', { valve: 0.45 }),
      step('Koude retour helpt de HR-ketel', 'Bij een voldoende koude retour condenseert waterdamp uit het rookgas op de warmtewisselaar. Daarbij komt extra warmte vrij.', 'condens', { supply: 45 }),
    ],
    fault: {
      id: 'pump', prompt: 'De radiator geeft minder warmte. Welke oorzaak past bij het gemeten debiet?',
      good: 'De pomp levert minder debiet', wrong: ['De thermostaat staat hoger', 'Het is buiten warmer'],
      hint: 'Vergelijk het werkelijke debiet bij dezelfde pompinstelling en warmtevraag.',
      why: 'Het werkelijke debiet is lager terwijl het ingestelde debiet en de warmtevraag gelijk zijn. Dat past binnen deze proef bij een pomp met minder capaciteit.',
    },
    questions: n => [
      question('Wat zet het water in de cv-kring in beweging?', 'Volg de leiding van radiator naar ketel.', 'De pomp', ['De thermostaat', 'De rookgasafvoer'], 'De pomp zorgt voor stroming. De thermostaat vraagt warmte.'),
      question('Waarom is de retour kouder dan de aanvoer als de radiator warmte afgeeft?', 'Waar blijft de warmte die het water verliest?', 'De radiator geeft warmte af aan de kamer', ['De pomp maakt koude', 'Het water mengt met buitenlucht'], 'Het water levert warmte aan de radiator en koelt daardoor af.'),
      question('Waar komt de extra warmte in een HR-ketel vandaan?', 'Denk aan de druppels in de rookgaswisselaar.', 'Uit waterdamp die condenseert', ['Uit de druk van de pomp', 'Uit het verdampen van retourwater'], 'Condenserende rookgasdamp geeft latente warmte af.'),
      numbers(`Een radiator heeft ${n + 4} kW aan warmteafgifte. De kamer verliest 3 kW. Hoe groot is het netto verwarmingsvermogen?`, 'Netto = afgifte − verlies.', n + 1, 'kW', `Er blijft ${n + 4} − 3 = ${n + 1} kW over om de kamer op te warmen.`),
      question('Een pomp verplaatst per seconde evenveel water. Het temperatuurverschil tussen aanvoer en retour verdubbelt. Wat gebeurt er met het radiatorvermogen?', 'Gebruik P = ṁ · c · ΔT.', 'Het verdubbelt', ['Het halveert', 'Het blijft gelijk'], 'Bij gelijk massadebiet is het vermogen evenredig met ΔT.'),
    ],
    summary: 'P = ṁ · c · (T aanvoer − T retour). Voor water is c ≈ 4,18 kJ/(kg·K). De thermostaat bepaalt de warmtevraag. Een koele retour kan het rendement van een HR-ketel verhogen.',
    extension: 'Zet de pomp op 0,18 kg/s en meet ΔT over de radiator bij 65 °C aanvoer. Een verschil van 19,6 K geeft ongeveer 0,18 × 4,18 × 19,6 = 14,7 kW. Test daarna of een hogere pompsnelheid meer of minder condensatiewinst geeft. Houd de kamer op dezelfde begintemperatuur.',
    limit: 'De ketel reageert direct op warmtevraag en levert maximaal 20 kW aan cv-water. Het model gebruikt een vaste condensatiegrens van 55 °C en een vereenvoudigd rendement op bovenwaarde. Werkelijk dauwpunt, opstart, pendelen, beveiligingen en verbrandingsregeling vallen buiten dit model.',
  },
  wisselaar: {
    title: 'Warmtewisselaars',
    goal: 'Vergelijk vijf manieren om warmte tussen twee watercircuits over te dragen.',
    prediction: 'Kies bij hetzelfde debiet eerst meestroom en daarna tegenstroom. Welke richting draagt meer warmte over?',
    help: 'Lees de grafiek van links naar rechts langs de warme leiding. Bij tegenstroom gaat de koude vloeistof juist van rechts naar links.',
    defaults: { kind: 'parallel', hot: 75, cold: 18, hotFlow: 0.12, coldFlow: 0.10, ua: 0.9 },
    controls: [
      select('kind', 'Wisselaar', [['parallel', 'Meestroom'], ['counter', 'Tegenstroom'], ['plate', 'Platenwisselaar (tegenstroom)'], ['shell','Mantel-buis'], ['cross','Kruisstroom']]),
      slider('hot', 'Warme ingang', '°C', 45, 90), slider('cold', 'Koude ingang', '°C', 5, 35),
      slider('hotFlow', 'Warm debiet', 'kg/s', 0.05, 0.3, 0.01),
      slider('coldFlow', 'Koud debiet', 'kg/s', 0.05, 0.3, 0.01),
      slider('ua', 'Warmtedoorgang UA vóór plaatfactor', 'kW/K', 0.1, 1.5, 0.05),
    ],
    presets: [['Meestroom', {}], ['Tegenstroom', { kind: 'counter' }], ['Platenwisselaar', { kind: 'plate' }], ['Mantel-buis',{kind:'shell'}], ['Kruisstroom',{kind:'cross'}]],
    meters: [meter('hotOut', 'Warme uitgang', '°C'), meter('coldOut', 'Koude uitgang', '°C'), meter('heat', 'Overgedragen warmte', 'kW'),
      meter('coldHeat', 'Warmte opgenomen door koude stroom', 'kW'), meter('effect', 'Effectiviteit', '%'), meter('ua', 'Werkelijke UA', 'kW/K', 2), meter('ntu', 'Overdrachtsgetal NTU', '', 2), meter('lmtd', 'Logaritmisch gemiddeld temperatuurverschil', 'K', 2), meter('correction', 'LMTD-correctiefactor F', '', 3)],
    charts: [{ title: 'Temperaturen langs de wisselaar', x: 'Afstand vanaf warme ingang (%)', y: 'Temperatuur (°C)',
      curves: [series('hot', 'Warme stroom'), series('cold', 'Koude stroom')], labels: ['Warme ingang', 'Warme uitgang'] }],
    stapIds: ['wis-wand', 'wis-meestroom', 'wis-tegenstroom', 'wis-mantelbuis', 'wis-kruisstroom', 'wis-platen'],   // horen bij uitleghulp.js, in dezelfde volgorde als steps
    steps: [
      step('Twee gescheiden stromen', 'De vloeistoffen stromen langs een metalen wand. Door de wand gaat warmte van warm naar koud.', 'wand'),
      step('Meestroom', 'Beide stromen gaan naar rechts. Dicht bij de ingang is het temperatuurverschil groot. Verderop komen de temperaturen bij elkaar.', 'warm'),
      step('Tegenstroom', 'Het koude water komt van rechts. Over de lengte blijft er een temperatuurverschil. De koude uitgang links kan warmer zijn dan de warme uitgang rechts.', 'koud', { kind: 'counter' }),
      step('Mantel en twee buispassen', 'Het koude water gaat in de buis heen en terug. Warme vloeistof gaat langs de schotten in de mantel. Door de buiswand gaat energie naar het koude water.', 'wand', {kind:'shell'}),
      step('Kruisstroom', 'De twee stromen kruisen elkaar in aparte kanalen. Een koude buis neemt onderweg warmte op. Buizen aan de warme ingang krijgen daarbij het warmste water langs zich heen.', 'wand', {kind:'cross'}),
      step('Platenwisselaar', 'Tussen dunne platen lopen om en om warme en koude kanalen. Met meer oppervlak kan de wisselaar meer warmte overdragen.', 'wand', { kind: 'plate' }),
    ],
    fault: {
      id: 'fouling', prompt: 'Beide debieten zijn hetzelfde gebleven. Welke oorzaak past bij minder warmteoverdracht?',
      good: 'Een afzetting op de wand remt de warmteoverdracht',
      wrong: ['Het koude debiet is verdubbeld', 'De warme ingang is warmer geworden'],
      hint: 'Controleer in- en uitgangen. Vergelijk ook de warmtedoorgang UA.',
      why: 'De ingangen en debieten zijn gelijk. Een lagere UA past bij een extra warmtetegenstand op de wand.',
    },
    questions: n => [
      question('Welke richting heeft de koude stroom bij tegenstroom?', 'Kijk naar de naam van de opstelling.', 'Tegengesteld aan de warme stroom', ['Gelijk aan de warme stroom', 'Loodrecht op de warme stroom'], 'Bij tegenstroom liggen de ingangen aan verschillende uiteinden.'),
      question('Waarom gebruikt een platenwisselaar veel dunne platen?', 'Wat gebeurt er met het contactoppervlak?', 'Om veel oppervlak voor warmteoverdracht te maken', ['Om de vloeistoffen te mengen', 'Om zonder temperatuurverschil warmte te krijgen'], 'Veel platen maken veel warmteoverdragend oppervlak in een kleine ruimte.'),
      question('Kan bij tegenstroom de koude uitgang warmer zijn dan de warme uitgang?', 'De twee uitgangen liggen op andere plekken.', 'Ja, als warm lokaal overal warmer blijft dan koud', ['Nee, uitgangen moeten altijd gelijk zijn', 'Ja, want warmte gaat van koud naar warm'], 'Vergelijk op dezelfde plek. Lokaal gaat warmte steeds van warm naar koud.'),
      numbers(`Per seconde passeert ${n < 3 ? '0,2' : '0,4'} kg water. Het water warmt 10 K op. Gebruik c = 4,2 kJ/(kg·K). Bereken het vermogen.`, 'Vermenigvuldig het massadebiet, de soortelijke warmte en ΔT.', n < 3 ? 8.4 : 16.8, 'kW', 'Gebruik P = ṁ · c · ΔT. Een kJ per seconde is een kW.'),
      question('Wat betekent een effectiviteit van 80%?', 'Vergelijk met het maximaal mogelijke vermogen bij deze ingangen en debieten.', 'De wisselaar draagt 80% van het theoretisch maximum over', ['De wisselaar raakt 20% warmte kwijt aan de ruimte', 'Het koude water wordt precies 80 °C'], 'Het maximum is Cmin maal het temperatuurverschil tussen beide ingangen.'),
    ],
    summary: 'Vermogen warm kwijt = vermogen koud erbij. Voor hbo: NTU = UA/Cmin en ε = P/(Cmin · ΔT ingang). Vergelijk bij gelijke Cmin en UA het effect van de stromingsrichting. Gebruik ook P = UA × F × ΔTlm. Bij mantel-buis en kruisstroom gebruiken we de tegenstroom-eindverschillen als referentie en volgt F uit de berekende overdracht. Hierin is ΔTlm = (ΔT links − ΔT rechts) / ln(ΔT links / ΔT rechts). Zijn beide lokale verschillen gelijk, dan is dat verschil ook de ΔTlm.',
    extension: 'Kies voor beide kanten 0,10 kg/s en zet UA op 0,90 kW/K. Dan is Cmin 0,418 kW/K en NTU ongeveer 2,15. Bij tegenstroom en gelijke C is ε = NTU/(1 + NTU), dus ongeveer 68%. Vergelijk met de grafiek bij meestroom en verklaar het verschil.',
    limit: 'Stationaire ε-NTU-wisselaar met water, zonder omgevingsverlies en met vaste UA per proef. Het plaatpakket is tegenstroom met 1,65 maal de ingestelde UA. Deze factor is een voorbeeld. Mantel-buis gebruikt één mantelpas en twee buispassen. Het model mengt de mantel per doorsnede. Kruisstroom gebruikt ongemengde stroken in twee loodrechte richtingen. De grafiek middelt daar per stroomrichting. Drukverlies en omgevingsverlies zijn weggelaten.',
  },
  warmtenet: {
    title: 'Warmtenet',
    goal: 'Volg warmte vanaf een centrale bron naar de huizen in een wijk.',
    prediction: 'Verleng het leidingtraject. Wat gebeurt er met de temperatuur vlak vóór de wijk?',
    help: 'De afleverset scheidt het netwater van het water in huis. De vraag is het gewenste vermogen van de hele wijk in het schema.',
    defaults: { source: 75, flow: 0.65, length: 1.5, loss: 0.20, ground: 12, demand: 65 },
    controls: [
      slider('source', 'Aanvoer bij bron', '°C', 50, 95), slider('flow', 'Netdebiet', 'kg/s', 0.25, 1.5, 0.05),
      slider('length', 'Lengte enkele leiding', 'km', 0.25, 4, 0.25),
      slider('loss', 'Warmtedoorgang per kilometer per leiding', 'kW/(K·km)', 0.05, 0.45, 0.05),
      slider('ground', 'Bodem', '°C', 5, 18), slider('demand', 'Warmtevraag woningen', 'kW', 10, 120, 5),
    ],
    presets: [['Wijk dichtbij', { length: 0.5 }], ['Wijk op afstand', {}], ['Hoge warmtevraag', { demand: 115, length: 2.5 }]],
    meters: [meter('arrival', 'Aanvoer bij wijk', '°C'), meter('remoteReturn', 'Retour bij wijk', '°C'), meter('sourceReturn', 'Retour bij bron', '°C'),
      meter('delivered', 'Geleverd aan woningen', 'kW'), meter('loss', 'Leidingverlies samen', 'kW'), meter('sourceHeat', 'Vermogen bron', 'kW'),
      meter('shortage', 'Tekort', 'kW'), meter('fraction', 'Aandeel nuttig geleverd', '%')],
    charts: [{ title: 'Temperaturen langs het net', x: 'Afstand vanaf warmtebron (%)', y: 'Temperatuur (°C)',
      curves: [series('supply', 'Aanvoer'), series('return', 'Retour')], labels: ['Warmtebron', 'Woningen'] }],
    stapIds: ['net-bron', 'net-leidingen', 'net-afleverset', 'net-retour'],   // horen bij uitleghulp.js, in dezelfde volgorde als steps
    steps: [
      step('De warmtebron', 'Een centrale bron verwarmt netwater. Het water neemt energie mee in de aanvoerleiding.', 'bron'),
      step('Twee transportleidingen', 'De pomp laat water heen en terug stromen. Door de isolatie ontsnapt onderweg nog steeds een deel van de warmte.', 'leiding', { length: 3 }),
      step('De afleverset', 'Een warmtewisselaar in de afleverset draagt warmte over naar de installatie in huis. Beide waterkringen blijven gescheiden.', 'afleverset'),
      step('De retour', 'Na de afleverset gaat het afgekoelde netwater terug naar de bron. Reken het warmteverlies van de heen- én terugweg mee.', 'retour', { demand: 110 }),
    ],
    fault: {
      id: 'insulation', prompt: 'De wijk krijgt kouder aanvoerwater. Welke oorzaak past bij de metingen tussen bron en wijk?',
      good: 'De leidingisolatie werkt minder goed', wrong: ['De bron levert heter water', 'De afleverset heeft geen warmtevraag'],
      hint: 'Blijven brontemperatuur en debiet gelijk terwijl het verlies in de aanvoer stijgt?',
      why: 'Bij dezelfde brontemperatuur en hetzelfde debiet is de aanvoer bij de wijk kouder. Binnen deze proef is het leidingverlies toegenomen.',
    },
    questions: n => [
      question('Wat doet de afleverset?', 'Zoek de scheiding tussen netwater en huiswater.', 'Warmte doorgeven aan de woning', ['Netwater mengen met tapwater', 'De leidingen in de grond isoleren'], 'Een warmtewisselaar draagt de warmte over zonder het netwater te mengen met de huisinstallatie.'),
      question('Welke ingreep verlaagt bij gelijk debiet en gelijke ingangen het leidingverlies?', 'Hoe gemakkelijk komt warmte door de isolatie heen?', 'Betere isolatie rond de leiding', ['Een langer traject', 'Een grotere warmtedoorgang'], 'Betere isolatie geeft een kleinere warmtedoorgang.'),
      question('Welke stroom gaat de bron weer in?', 'Volg de kring na de afleverset.', 'Het afgekoelde retourwater', ['Het warme water uit de aanvoer vóór de wijk', 'Het drinkwater van de bewoners'], 'Het net vormt een gesloten kring. De bron warmt het retourwater weer op.'),
      numbers(`De bron geeft ${n * 5 + 65} kW af. De woningen ontvangen 60 kW. Bereken het gezamenlijke leidingverlies.`, 'Bron = geleverd + verlies.', n * 5 + 5, 'kW', `Het verschil is ${n * 5 + 65} − 60 = ${n * 5 + 5} kW.`),
      question('Is een groter netdebiet bij dezelfde bron en leiding automatisch zuiniger?', 'Denk ook aan pompenergie en de temperatuur onderweg.', 'Nee, je moet warmteverlies en pompenergie beide meewegen', ['Ja, de leidingen verliezen dan niets', 'Ja, het retourwater wordt altijd kouder'], 'Meer debiet kan de temperatuurdaling verkleinen. Het energiegebruik van de pomp en de warmteverliezen kunnen wel veranderen.'),
    ],
    summary: 'Bronvermogen = geleverd vermogen + warmteverlies in beide leidingen. Voor hbo: T uit − T bodem = (T in − T bodem) · exp(−UA/C), met C = ṁ · c.',
    extension: 'Neem 1,5 km, 0,20 kW/(K·km) per leiding en 0,65 kg/s. Deel UA = 0,30 kW/K door C = 2,72 kW/K. Bij een bron van 75 °C en bodem van 12 °C verwacht je bij de wijk 12 + 63 × exp(−0,30/2,72) ≈ 68,4 °C. Bereken het retourverlies apart.',
    limit: 'Stationair net met één samengenomen wijk, vaste bodemtemperatuur en een ideale afleverset met minimumretour van 32 °C zolang de aanvoer daarboven ligt. Transportvertraging, warmte-uitwisseling tussen leidingen, drukverlies en pompenergie zijn weggelaten.',
  },
  zonneboiler: {
    title: 'Zonneboiler',
    goal: 'Volg de warmte van zon via collector en spiraal naar het voorraadvat.',
    prediction: 'Zet de zoninstraling laag. Kan de pomp dan nog nuttige warmte naar het vat brengen?',
    help: 'Een stap duurt 10 s in het model. Gebruik afspelen om het vat langzaam warmer of kouder te zien worden. Opnieuw zet het vat op de beginsituatie.',
    defaults: { sun: 720, area: 5, outside: 17, flow: 0.075, volume: 160, start: 35, draw: 0.4 },
    controls: [
      slider('sun', 'Zoninstraling', 'W/m²', 0, 1000, 20), slider('area', 'Collectoroppervlak', 'm²', 2, 8),
      slider('outside', 'Buitenlucht', '°C', 0, 30), slider('flow', 'Kringsdebiet', 'kg/s', 0.03, 0.15, 0.005),
      slider('volume', 'Inhoud vat', 'L', 80, 240, 20), slider('start', 'Begintemperatuur vat', '°C', 20, 65),
      slider('draw', 'Gevraagde warmte uit vat', 'kW', 0, 3, 0.1),
    ],
    presets: [['Zon en warmtevraag', {}], ['Bewolkt', { sun: 160 }], ['Volle zon, weinig afname', { sun: 940, draw: 0 }]],
    meters: [meter('collector', 'Collector', '°C'), meter('ret', 'Retour naar collector', '°C'), meter('tank', 'Voorraadvat', '°C'),
      meter('flow', 'Werkelijk debiet', 'kg/s', 3), meter('absorbed', 'Opgenomen zonvermogen', 'kW'),
      meter('collected', 'Warmte naar vat', 'kW'), meter('draw', 'Warmteafname', 'kW'), meter('standingLoss', 'Vatverlies', 'kW', 2),
      meter('stored', 'Netto opslag', 'kW')],
    charts: [
      { title: 'Collector en voorraadvat', y: 'Temperatuur (°C)', curves: [series('collector', 'Collector'), series('tank', 'Vat')] },
      { title: 'Warmte in en uit het vat', y: 'Vermogen (kW)', curves: [series('collected', 'Van collector'), series('draw', 'Afname'), series('stored', 'Netto opslag')] },
    ],
    stapIds: ['zon-collector', 'zon-pomp', 'zon-spiraal', 'zon-vat'],   // horen bij uitleghulp.js, in dezelfde volgorde als steps
    steps: [
      step('De collector vangt zonlicht', 'Een donkere plaat neemt zonnestraling op. De vloeistof in de buizen krijgt een deel van de warmte.', 'collector'),
      step('Pomp aan als het zin heeft', 'De pomp voert warmte van de collector naar het vat. Bij weinig zon kan de collector kouder zijn dan het vat. De pomp blijft dan uit.', 'pomp', { sun: 100 }),
      step('De spiraal verwarmt het vat', 'In de spiraal loopt collectorvloeistof door het vat. Warmte gaat door de wand naar het water in het vat.', 'spiraal', { sun: 940 }),
      step('Warmte bewaren en afnemen', 'Het vat slaat warmte op in het water. Het koelt af als afname en vatverlies samen groter zijn dan de toevoer.', 'vat', { sun: 0, draw: 2.5 }),
    ],
    fault: {
      id: 'circulation', prompt: 'De collector staat in de zon, maar het vat krijgt geen warmte. Wat past bij deze metingen?',
      good: 'De circulatie is uitgevallen', wrong: ['De zoninstraling is te laag', 'Er wordt geen warm water afgenomen'],
      hint: 'Vergelijk collectortemperatuur, vattemperatuur en werkelijk debiet.',
      why: 'De collector is veel warmer dan het vat, maar het debiet is nul. Bij deze instellingen hoort er circulatie te zijn.',
    },
    questions: n => [
      question('Wat doet een zonnecollector?', 'Volg het zonlicht in het schema.', 'Zonlicht omzetten in warmte', ['Water omzetten in elektriciteit', 'Warmte naar de zon terugpompen'], 'Een collector neemt zonnestraling op en draagt warmte over aan vloeistof.'),
      question('Waarom stopt de pomp als de collector veel kouder is dan het vat?', 'Denk aan de richting van warmteoverdracht.', 'Om te voorkomen dat het vat via de collector afkoelt', ['Om het vat sneller te verwarmen', 'Omdat koud water niet kan stromen'], 'Bij omgekeerd temperatuurverschil kan het vat warmte kwijtraken door de collectorspiraal.'),
      question('De spiraal lekt in het model nooit. Welke stof gaat door de spiraalwand?', 'Denk aan de functie van de wisselaar.', 'Geen stof. Alleen warmte gaat door de wand.', ['Het vatwater gaat naar de collector', 'De collectorvloeistof gaat naar de kraan'], 'De spiraal scheidt het voorraadwater van de collectorvloeistof.'),
      numbers(`De spiraal geeft ${n + 1} kW aan het vat. Afname en verlies zijn samen 0,5 kW. Bereken het netto opslagvermogen.`, 'Opslag = toevoer − afname − verlies.', n + 0.5, 'kW', `Netto resteert ${n + 1} − 0,5 = ${n + 0.5} kW.`),
      question('Twee vaten krijgen hetzelfde netto vermogen. Met welk vat stijgt de temperatuur sneller?', 'Denk aan de hoeveelheid water.', 'Met het vat met minder water', ['Met het vat met meer water', 'De temperatuur stijgt in beide altijd even snel'], 'Bij dezelfde toegevoerde energie geeft minder water een grotere temperatuurstijging.'),
    ],
    summary: 'Netto opslag is warmte uit de spiraal min afname en vatverlies. Voor mbo/hbo: M · c · ΔT/Δt = P netto. Vergelijk halvering van de vatinhoud bij gelijke begintoestand.',
    extension: 'Reken bij 160 L water en 1,0 kW netto opslag uit hoeveel de temperatuur in tien minuten stijgt. ΔT = 1,0 × 600/(160 × 4,18) ≈ 0,90 K. In de simulatie verandert het netto vermogen tijdens het opwarmen. Vergelijk je schatting met de eerste minuten.',
    limit: 'Het vat is volledig gemengd. Collectorverlies is lineair en de collector reageert direct. De afname is begrensd door de beschikbare temperatuur. De pomp stopt vanaf 80 °C vattemperatuur. Geen model voor kookgrenzen, bevriezing, drinkwaterhygiëne of installatiebeveiliging.',
  },
  airco: {
    title: 'Airconditioning',
    goal: 'Bekijk hoe een split-airco warmte uit de kamer naar buiten brengt. Hoe de kringloop van het koudemiddel werkt, leer je stap voor stap bij <a href="../warmtepomplab/index.html">Warmtepomp en koelkast</a>.',
    prediction: 'Verhoog de buitentemperatuur. Kan de airco bij hetzelfde elektrische vermogen meer of minder warmte afvoeren?',
    help: 'Volg het koudemiddel met de pijlen. De ventilatoren laten lucht over de twee warmtewisselaars stromen. Bekijk binnenkoeling en buitenafgifte in de vermogensgrafiek.',
    defaults: { outside: 33, target: 22, power: 0.8, load: 0.8 },
    controls: [
      slider('outside', 'Buitentemperatuur', '°C', 25, 43), slider('target', 'Doeltemperatuur kamer', '°C', 18, 28),
      slider('power', 'Compressorvermogen bij inschakelen', 'kW', 0.3, 1.4, 0.05),
      slider('load', 'Interne warmtelast', 'kW', 0, 2.5, 0.1),
    ],
    presets: [['Zomerdag', {}], ['Hete dag', { outside: 40 }], ['Drukke kamer', { load: 2.3 }]],
    meters: [meter('room', 'Kamer', '°C'), meter('evaporator', 'Verdamping', '°C'), meter('condenser', 'Condensatie', '°C'),
      meter('heatIn', 'Koelvermogen kamer', 'kW', 2), meter('heatOut', 'Warmteafgifte buiten', 'kW', 2), meter('power', 'Elektrisch vermogen', 'kW', 2),
      meter('load', 'Warmtelast kamer', 'kW'), meter('cop', 'Koel-COP (compressor aan)', '', 2),
      meter('maxCop', 'Ideale COP-grens', '', 2)],
    charts: [
      { title: 'Kamer en koudemiddel', y: 'Temperatuur (°C)', curves: [series('room', 'Kamer'), series('evaporator', 'Verdamper'), series('condenser', 'Condensor')] },
      { title: 'Energiebalans airco', y: 'Vermogen (kW)', curves: [series('heatIn', 'Koeling binnen'), series('power', 'Stroom'), series('heatOut', 'Warmte buiten')] },
    ],
    stapIds: ['airco-verdamper', 'airco-compressor', 'airco-condensor', 'airco-ventiel'],   // horen bij uitleghulp.js, in dezelfde volgorde als steps
    steps: [
      step('Verdamper in de kamer', ONDERDELEN.verdamper.wat, 'verdamper'),
      step('Compressor buiten', ONDERDELEN.compressor.wat, 'compressor'),
      step('Condensor buiten', ONDERDELEN.condensor.wat, 'condensor'),
      step('Expansieventiel en energiebalans', 'Na het ventiel daalt de druk en is het koudemiddel weer koud genoeg om warmte op te nemen. Buiten komt de warmte uit de kamer plus het elektrische vermogen vrij.', 'expansieventiel'),
    ],
    fault: {
      id: 'airflow', prompt: 'Bij hetzelfde elektrische vermogen koelt de airco minder goed. Welke oorzaak past bij de hogere condensatietemperatuur?',
      good: 'Te weinig lucht langs de buitenwisselaar', wrong: ['De kamerlamp staat uit', 'Het ingestelde compressorvermogen is lager'],
      hint: 'Vergelijk condensatietemperatuur, koelvermogen en elektrisch vermogen met de normale meting.',
      why: 'Door minder lucht langs de buitenwisselaar is een grotere temperatuursprong nodig om warmte af te geven. De COP en het koelvermogen dalen.',
    },
    questions: n => [
      question('Waar neemt een split-airco warmte uit de kamer op?', 'Zoek waar het koudemiddel verdampt.', 'In de verdamper binnen', ['In de condensor buiten', 'In het expansieventiel'], 'Verdampend koudemiddel neemt warmte op uit de binnenlucht.'),
      question('Wat stijgt in de compressor?', 'Samenpersen vraagt energie.', 'Druk en temperatuur', ['Alleen het volume', 'Geen van beide'], 'De compressor brengt de damp op hoge druk en temperatuur.'),
      question('Wat gebeurt er vlak na het expansieventiel?', 'Het koudemiddel stroomt door een nauwe opening naar de lagedrukkant.', 'De druk en temperatuur dalen', ['De druk stijgt', 'Het koudemiddel geeft warmte af aan de kamer'], 'Daling van de druk laat een deel verdampen. Daardoor koelt het mengsel af.'),
      numbers(`De airco haalt ${n + 1} kW uit de kamer. Hij gebruikt 1 kW stroom. Hoeveel warmte geeft hij buiten af?`, 'Tel binnen opgenomen warmte en stroom bij elkaar op.', n + 2, 'kW', `Buiten komt ${n + 1} + 1 = ${n + 2} kW vrij.`),
      question('Waarom daalt de COP op een hetere dag bij dezelfde kamertemperatuur?', 'Voor warmteafgifte moet de condensor warmer zijn dan buiten.', 'Het verschil tussen verdampings- en condensatietemperatuur wordt groter', ['Verdampen levert dan warmte op', 'De compressor maakt dan stroom'], 'Een grotere temperatuursprong verlaagt de haalbare COP voor koelen.'),
    ],
    summary: 'P buiten = P koeling + P elektrisch. COP koelen = P koeling / P elektrisch. Voor hbo: vergelijk met de Carnotgrens T koud / (T warm − T koud) in kelvin.',
    extension: 'Begin bij 27 °C binnen en 33 °C buiten. De modeltemperaturen zijn 21 °C en 39 °C voor verdamping en condensatie. De ideale koel-COP is dan ongeveer 294/18 = 16,3. Het onderwijsmodel gebruikt 30% daarvan. Vergelijk bij 40 °C buiten opnieuw beide getallen.',
    limit: 'Het model gebruikt de bestaande ideale koelkringloop met 6 K benadering aan weerszijden en 30% van de berekende Carnotgrens als fictieve prestatie. Bij verminderde luchtstroom buiten komt er 8 K bij de warme kant. Getoonde kringtemperaturen bij uitstand zijn berekende inschakelwaarden. Geen vocht, ontdooien, drukdiagram, deellast of apparaatspecifieke meetkaarten.',
  },
};

export function questions(module, variant) {
  const { fault } = module;
  return [...module.questions(variant), { ...fault, diagnosis: true }];
}
