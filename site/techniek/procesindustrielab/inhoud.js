const range = (id, label, unit, min, max, step, value, level = 0) => ({ id, label, unit, min, max, step, value, level });
const select = (id, label, value, options, level = 0) => ({ id, label, value, options, level });
const feed = (...bounds) => range('feed', 'Voedingsdebiet', 'kg/h', ...bounds);
const concentration = range('concentration', 'Concentratie A in voeding', 'mol/L', 0.1, 2, 0.1, 0.8, 1);

export const groups = [
  'Warmte en destillatie', 'Reactortechniek', 'Scheiden en terugwinnen', 'Procesinstallaties'
];

export const modules = [
  {
    id: 'destillatie', group: 0, name: 'Destillatiekolom',
    photo: {
        "file": "destillatiekolommen.webp",
        "width": 675,
        "height": 900,
        "alt": "Twee hoge, koperen destillatiekolommen met ronde kijkvensters in een distilleerderij.",
        "caption": "Aan de buitenkant zie je de hoge kolommen, ronde kijkvensters en leidingen. In de doorsnede ernaast zie je wat de damp en vloeistof binnenin doen.",
        "author": "Thomas Quine",
        "source": "https://commons.wikimedia.org/wiki/File:Distillation_columns.jpg",
        "license": "CC BY 2.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/2.0/"
    },
    intro: 'Volg opstijgende damp en teruglopende vloeistof, van de ketel onderaan tot de condensor bovenaan.',
    controls: [range('trays', 'Aantal schotels', '', 3, 12, 1, 8), range('reflux', 'Refluxverhouding', '', 0, 5, 0.25, 2),
      range('light', 'Lichte stof in voeding', '%', 15, 85, 1, 45, 1), feed(60, 220, 5, 140, 1),
      range('split', 'Destillaatdeel van voeding', '%', 20, 75, 1, 42, 2)],
    fault: ['koeling', 'Minder terugvoer uit de condensor', 'De terugvoerklep laat minder condensaat teruglopen. Minder vloeistof ontmoet de damp, waardoor de productsamenstellingen dichter bij elkaar komen.'],
    parts: ['Voedingsleiding', 'Schotels', 'Condensor'],
    stapIds: ['dest-voeding', 'dest-schotels', 'dest-reflux'],
    steps: [
      'De voeding (1) stroomt vanuit een voorraadvat op de middenschotel. Vloeistof uit de kolombodem (6) gaat naar de verdamper (3). Stoom verwarmt de vloeistof door een afgesloten buis (4) en condenseert daarin tot water. De procesdamp stijgt vanuit de verdamper (2) terug naar de kolom. De twee vloeistoffen mengen niet.',
      'De procesdamp stroomt omhoog door de openingen in de schotels; de procesvloeistof loopt via de neerlaatkanalen naar beneden. Op elke schotel raken ze elkaar. In de damp zit bij evenwicht meer lichte stof dan in de vloeistof op diezelfde schotel.',
      'Bovenaan koelt de procesdamp af in de condensor en wordt vloeistof. Koelwater uit een apart koelsysteem (5) neemt warmte op en stroomt terug zonder met het procesmengsel te mengen. Het condensaat verzamelt in het refluxvat. Via een verdeling gaat een deel terug naar de bovenste schotel als reflux; de rest verlaat de installatie als destillaat (7). Een hogere reflux kost extra warmte. Het bodemproduct gaat via de aparte leiding (8) weg.'
    ],
    formula: 'y = αx / [1 + (α − 1)x] met α = 2,2. De twee producten voldoen aan Fz = Dxᴅ + Bxʙ. De effectieve scheiding groeit met 0,32 N R/(1+R) als exponent.',
    limit: 'Een fictief binair mengsel op vaste druk. Het schotelprofiel is een interpolatie tussen productpunten. Ketelvermogen en condensorwarmte zijn schattingen. Geen hydrauliek, azeotroop of rigoureuze schotelberekening.',
    task: ['Verdubbel de reflux en houd het destillaatdeel gelijk. Wat gebeurt er met de topzuiverheid en de warmtevraag?', 'Topzuiverheid en warmtevraag stijgen.', 'Bij meer reflux verdampt de ketel per uur meer vloeistof. Meer contact helpt de lichte stof bovenaan te concentreren.'],
    concept: ['Waar bevat de damp meer lichte stof dan de vloeistof?', 'Op dezelfde schotel', 'Alleen vóór de verhitter', 'Alleen in de bodemtank'],
    measure: ['Lichte stof in destillaat', 'Lichte stof in bodemproduct'],
    source: 'destillatie'
  },
  {
    id: 'raffinage', group: 0, name: 'Aardolieraffinage',
    intro: 'Volg ruwe olie door de oven naar zeven productstromen. Bekijk waar de kooktrajecten elkaar overlappen.',
    controls: [range('heater', 'Ovenuitlaat ingesteld', '°C', 230, 405, 5, 350), feed(300, 1400, 20, 800),
      range('cut', 'Bovengrens kerosinesnede', '°C', 210, 275, 5, 240),
      range('recovery', 'Teruggewonnen voelbare warmte', '%', 0, 65, 5, 35, 2)],
    fault: ['oven', 'Oven levert minder warmte', 'De voeding komt 70 °C kouder binnen. Minder zware bestanddelen bereiken de gasoliesnede. Meer blijft in het residu.'],
    parts: ['Verhittingsoven', 'Fractioneerkolom', 'Productstromen', 'Verder verwerken', 'Kooktrajecten'],
    stapIds: ['raff-oven', 'raff-kolom', 'raff-producten', 'raff-kraken', 'raff-kooktraject'],
    steps: [
      'Ruwe aardolie stroomt door gesloten buizen in de oven. De olie raakt de vlammen niet. De verhitte voeding komt onder in de kolom: een deel verdampt, een deel blijft vloeibaar. In de praktijk kunnen hete producten de voeding vooraf verwarmen.',
      'In de kolom stijgt damp op en loopt vloeistof omlaag over schotels. Bovenin is het koeler. De topdamp gaat naar een koeler en scheiding voor gas en de benzinefractie. Lager volgen nafta, kerosine, gasolie en zware destillaten. Wat niet verdampt, gaat onderaan weg als residu.',
      'Gas kan bijvoorbeeld worden verwerkt tot LPG. De benzinefractie kan na behandeling autobenzine leveren; kerosine is een grondstof voor vliegtuigbrandstof. Uit gasolie kan diesel worden gemaakt. Zware destillaten leveren na verwerking bijvoorbeeld smeerolie en was; het residu kan worden verwerkt tot bitumen.',
      'Destilleren is scheiden. Bij kraken splits je juist grote moleculen in kleinere moleculen. Zo kan nafta via kraken etheen en propeen leveren. Bij polymerisatie verbind je veel kleine moleculen tot lange ketens: kunststof. Reformeren is een ander proces waarbij de structuur van moleculen verandert.',
      'Elke fractie is een mengsel van stoffen met een kooktraject. Kooktrajecten kunnen elkaar overlappen. Verhoog bij Vrij proberen de bovengrens van de kerosinesnede. Een ruimere snede kan meer materiaal opleveren, maar een lager aandeel kerosinefamilie.'
    ],
    formula: 'Verdeel elke pseudofractie uniform over haar kooktraject. Qᵥ = ṁ cₚ ΔT en Qₗ = ṁᵈ λ. De balans van de oven gebruikt de netto warmte na terugwinning.',
    limit: 'Fictieve ruwe olie met zeven overlappende kooktrajecten en één verdampingswarmte. De waarden zijn modelwaarden, geen universele kooktrajecten of BINAS-tabel. Topkoeling, reflux, warmtewisselaars en eventuele verdere scheiding zijn vereenvoudigd of niet afzonderlijk getekend. Kraken, reformeren en nabehandeling zijn aparte processen; de fracties zijn geen kant-en-klare brandstoffen.',
    task: ['Verhoog de bovengrens van de kerosinesnede boven 250 °C. Volg het kerosinedebiet en de kerosinefamilie daarin.', 'Het debiet groeit en de zuiverheid daalt.', 'Boven 250 °C levert het model geen extra kerosinefamilie. Er komt wel meer gasolie in de snede.'],
    concept: ['Waarom heeft een aardoliefractie een kooktraject?', 'De fractie bevat verschillende stoffen.', 'Een zuivere stof heeft altijd vijf kookpunten.', 'De kolom houdt de druk overal op nul.'],
    measure: ['Warmteterugwinning', 'Ovenuitlaat'],
    source: 'raffinage'
  },
  {
    id: 'mengreactor', group: 1, name: 'Mengreactor',
    intro: 'Voed een continu geroerde tank. Vergelijk debiet, verblijftijd en de concentratie van de uitlaat.',
    controls: [range('rpm', 'Toerental roerwerk', 'omw/min', 0, 800, 20, 420), range('flow', 'Toevoer en afvoer', 'L/min', 5, 45, 1, 18),
      range('temp', 'Vattemperatuur', '°C', 25, 80, 1, 48), range('volume', 'Werkvolume', 'L', 40, 200, 5, 120, 1), concentration],
    fault: ['roerder', 'Toerentalverlies roerwerk', 'Het roerwerk draait trager. Het onderwijsmodel vertaalt slechter mengen in een lagere effectieve reactiesnelheid. De verblijftijd verandert niet.'],
    parts: ['Toevoer', 'Roerwerk', 'Afvoer'],
    stapIds: ['meng-toevoer', 'meng-roeren', 'meng-tijd'],
    steps: [
      'Voeding met stof A komt continu binnen. Bij vaste vatinhoud loopt evenveel mengsel weg als er binnenkomt.',
      'Het roerwerk verdeelt het mengsel. In een ideale mengtank is de concentratie overal gelijk en heeft de afvoer diezelfde concentratie.',
      'Een lagere doorstroming geeft elke liter gemiddeld meer tijd om te reageren. Bij dezelfde tankinhoud duurt het langer voordat A de uitlaat bereikt.'
    ],
    formula: 'τ = V/q. Bij stationair bedrijf geldt Cₐ = Cₐ₀ / (1 + kτ) en r = kCₐ. De factor n/(n+125) verlaagt k bij traag roeren.',
    limit: 'Ideale mengtank met een empirische roercorrectie op k en één temperatuur. Verwaarloost reactiewarmte, volumeverandering en lokale concentratieverschillen.',
    task: ['Verdubbel het debiet en houd volume en temperatuur gelijk. Vergelijk de verblijftijd en omzetting.', 'De verblijftijd halveert en de omzetting daalt.', 'Meer mengsel passeert in dezelfde tijd. Daardoor blijft de voeding gemiddeld korter in het vat.'],
    concept: ['Waar is de concentratie gelijk aan die van de uitlaat?', 'Overal in de ideaal gemengde tank', 'Alleen bij de toevoerbuis', 'Nergens in de tank'],
    measure: ['Verblijftijd', 'Reactiesnelheid'],
    source: 'reactor'
  },
  {
    id: 'buisreactor', group: 1, name: 'Buisreactor',
    intro: 'Volg een vloeistof door een verwarmde buis. Meet hoe temperatuur en concentratie veranderen met de afstand.',
    controls: [range('length', 'Buislengte', 'm', 4, 30, 1, 16), range('flow', 'Volumedebiet', 'L/min', 5, 32, 1, 13),
      range('jacket', 'Temperatuur warmtemantel', '°C', 55, 100, 1, 76), concentration],
    fault: ['verwarming', 'Warmtemantel te koud', 'De mantel wordt 25 °C kouder. De vloeistof warmt minder op, waardoor A langzamer verdwijnt langs de buis.'],
    parts: ['Inlaat', 'Mantel en reactiebuis', 'Uitlaat'],
    stapIds: ['buis-inlaat', 'buis-verder', 'buis-lengte'],
    steps: [
      'De vloeistof komt de buis in bij 25 °C. De warmtemantel voert warmte toe door de buiswand.',
      'Verderop is de vloeistof warmer. De reactie versnelt wanneer de temperatuur stijgt, maar ondertussen raakt A op.',
      'Bij een langere buis blijft de vloeistof langer in het verwarmde deel. Lees de eindconcentratie bij de uitlaat af.'
    ],
    formula: 'T = Tⱼ − (Tⱼ−T₀) exp(−0,9t) en dCₐ/dt = −k(T)Cₐ. In elk segment gebruikt het model k van de temperatuur halverwege.',
    limit: 'Propstroom zonder axiale menging. Constante manteltemperatuur, uniforme radiale temperatuur en geen reactiewarmte.',
    task: ['Vergelijk een korte en een lange buis bij hetzelfde debiet. Bewaar beide metingen.', 'De lange buis levert een lagere concentratie A uit.', 'De vloeistof blijft langer in de buis. Er is meer tijd om op te warmen en te reageren.'],
    concept: ['Waar is de verblijftijd van een vloeistofportie het langst?', 'Aan de uitlaat', 'Aan de inlaat', 'Overal even lang gerekend vanaf instroom'],
    measure: ['Concentratie A uit', 'Uitlaattemperatuur'],
    source: 'reactor'
  },
  {
    id: 'batchreactor', group: 1, name: 'Batchreactor',
    intro: 'Bedien de tijdlijn van één lading. Volg vullen, verwarmen, reageren, koelen en legen.',
    controls: [range('load', 'Batchlading', 'kg', 50, 210, 5, 150), range('temp', 'Temperatuur tijdens reactie', '°C', 45, 85, 1, 62),
      range('hold', 'Reactietijd op temperatuur', 'min', 5, 35, 1, 18), concentration],
    fault: ['verwarming', 'Verwarming haalt doel niet', 'De batch bereikt een lagere temperatuur. De reactiefase duurt even lang, maar de omzetting blijft lager.'],
    parts: ['Vullen en verwarmen', 'Reageren op temperatuur', 'Koelen en legen'],
    stapIds: ['batch-vullen', 'batch-reageren', 'batch-legen'],
    steps: [
      'De inlaat opent tijdens het vullen. Daarna stijgt de temperatuur door warmte uit de mantel.',
      'Tijdens de houdtijd blijft het model op de ingestelde reactietemperatuur. Stof A wordt in product B omgezet.',
      'Koel de batch af en open de afvoer. Vergelijk ingevulde massa, massa in het vat en afgetapte massa.'
    ],
    formula: 'Tijdens de houdtijd geldt Cₐ = Cₐ₀ exp(−k(T)t). De voelbare warmtevraag is m cₚ ΔT.',
    limit: 'Vullen en legen verlopen lineair. Opwarming en koeling duren elk acht modelminuten. Alleen tijdens de houdtijd reageert de stof. Een vaste dichtheid van 1 kg/L benadert de batch.',
    task: ['Speel de batch af. Kies daarna een kortere houdtijd en vergelijk de eindomzetting.', 'Een kortere houdtijd geeft minder omzetting.', 'Bij gelijke temperatuur verwerkt de reactie in minder tijd een kleiner deel van A.'],
    concept: ['In welke fase verandert de omzetting in dit recept?', 'Tijdens de houdtijd', 'Tijdens het vullen', 'Tijdens het legen'],
    measure: ['Omzetting A', 'Temperatuur'],
    source: 'reactor'
  },
  {
    id: 'centrifuge', group: 2, name: 'Centrifuge',
    intro: 'Scheid vaste deeltjes van een vloeistof in een draaiende trommel. Volg de grotere deeltjes naar de buitenwand.',
    controls: [range('rpm', 'Toerental ingesteld', 'omw/min', 400, 4400, 100, 2200), range('particle', 'Deeltjesdiameter', 'µm', 2, 40, 1, 7),
      range('density', 'Dichtheidsverschil', 'kg/m³', 40, 550, 10, 160, 1), feed(300, 1400, 20, 900, 1),
      range('solids', 'Vaste stof in voeding', '%', 2, 12, 1, 6, 2)],
    fault: ['aandrijving', 'Aandrijving verliest toerental', 'De centrifuge bereikt slechts 58% van het ingestelde toerental. De versnelling valt sterker terug, omdat die afhangt van het kwadraat van het toerental.'],
    parts: ['Voeding langs de as', 'Trommel en schroef', 'Uitlaten'],
    stapIds: ['cent-voeding', 'cent-deeltjes', 'cent-schroef'],
    steps: [
      'De toevoer loopt langs de draai-as de trommel in. De trommel brengt het mengsel op hoge snelheid.',
      'Zwaardere deeltjes bewegen door de vloeistof naar de buitenwand. Een grotere diameter of een groter dichtheidsverschil helpt ze sneller naar buiten.',
      'De schroef voert vaste stof langs het conische deel af. De vloeistof verlaat de trommel aan de andere kant.'
    ],
    formula: 'a = ω²r. De Stokes-schatting is v = Δρ d² a/(18μ). De afvang volgt 1−exp(−vτ/ℓ).',
    limit: 'Model voor zwaardere bolvormige deeltjes in een verdunde suspensie. Vaste procesviscositeit en een empirische afvangcurve. Grote snelheden komen buiten het geldigheidsgebied van Stokes.',
    task: ['Vergelijk de kleinste en grootste deeltjes bij gelijk toerental. Lees de afvangcurve af.', 'Grotere deeltjes worden beter afgevangen.', 'De radiale snelheidschatting groeit met het kwadraat van de diameter. Meer deeltjes bereiken op tijd de wand.'],
    concept: ['Welke richting bewegen zwaardere deeltjes in de trommel?', 'Naar de buitenwand', 'Naar de draai-as', 'Ongeacht de rotatie alleen omhoog'],
    measure: ['Afvang vaste stof', 'Versnelling'],
    source: 'ops'
  },
  {
    id: 'filtratie', group: 2, name: 'Filtratie',
    intro: 'Vergelijk een korrelig filterbed met een filterpers. Meet hoe druk en koekgroei het filtraatdebiet bepalen.',
    controls: [select('type', 'Filteropstelling', 'Filterpers', ['Filterpers', 'Filterbed']),
      range('pressure', 'Drukverschil', 'kPa', 20, 240, 5, 95), range('time', 'Filtertijd', 'min', 1, 85, 1, 25),
      range('solids', 'Vaste stof per m³ filtraatwater', 'kg/m³', 3, 65, 1, 21, 1)],
    fault: ['verstopping', 'Filtermedium verstopt', 'Het medium heeft viermaal zoveel beginweerstand. Bij gelijk drukverschil levert het minder filtraat per minuut.'],
    parts: ['Suspensie-inlaat', 'Filtermedium en koek', 'Filtraatuitlaat'],
    stapIds: ['filt-druk', 'filt-koek', 'filt-debiet'],
    steps: [
      'Druk stuwt de suspensie naar het filtermedium. Een filterpers gebruikt kamers tussen platen. Een filterbed gebruikt lagen korrels.',
      'Deeltjes blijven achter in en op het medium. De achtergebleven laag heet filterkoek. Die laag verhoogt de weerstand.',
      'Vloeistof verlaat het filter als filtraat. Meet het momentane debiet tegen de tijd, terwijl de druk gelijk blijft.'
    ],
    formula: 'dV/dt = Δp A/[μ(Rₘ + αcV/A)]. Integreer bij constante Δp. In het model telt c alleen de afgevangen stof.',
    limit: 'Constante viscositeit, druk, afvang en specifieke koekweerstand. Filterkoek is als droge massa geboekt. Geen samendrukking, terugspoeling of invulling van het porievolume.',
    task: ['Volg het momentane debiet terwijl je de filtertijd verhoogt. Laat het drukverschil gelijk.', 'Het momentane debiet daalt naarmate meer koek ontstaat.', 'De druk blijft gelijk, maar wordt verdeeld over een steeds grotere weerstand.'],
    concept: ['Wat is het filtraat?', 'De vloeistof die het filter verlaat', 'De vaste koek in de kamers', 'De suspensie vóór de filterplaat'],
    measure: ['Actueel filtraatdebiet', 'Filterkoek'],
    source: 'ops'
  },
  {
    id: 'kristallisatie', group: 2, name: 'Kristallisatie',
    intro: 'Koel een oplossing en laat kristallen groeien op entkristallen. Vergelijk oplosbaarheid met werkelijk opgeloste massa.',
    controls: [range('cool', 'Temperatuur koelmiddel', '°C', 5, 48, 1, 18), range('time', 'Koeltijd', 'min', 1, 120, 1, 35),
      range('solute', 'Beginmassa opgeloste stof', 'kg', 15, 39, 1, 36, 1), range('seed', 'Entkristallen', 'kg', 1, 8, 1, 3, 1)],
    fault: ['koeling', 'Koelmiddel te warm', 'Warm koelmiddel verlaagt de oplosbaarheid minder sterk. Daardoor ontstaat minder oververzadiging en groeien er minder kristallen.'],
    parts: ['Koelmantel', 'Entkristallen in oplossing', 'Kristalafvoer'],
    stapIds: ['krist-afkoelen', 'krist-entkristal', 'krist-moederloog'],
    steps: [
      'In warm water kan meer van de fictieve stof oplossen. Tijdens afkoeling daalt de oplosbaarheid.',
      'De oplossing raakt oververzadigd zodra er meer stof in zit dan bij die temperatuur oplosbaar is. Stof slaat neer op de al aanwezige entkristallen.',
      'Scheid de kristallen van de moederloog, de vloeistof die na de groei overblijft. Wat moederloog aan het kristaloppervlak verlaagt de zuiverheid.'
    ],
    formula: 's(T) = 0,16 + 0,0038T kg/kg water. S = c/s(T). De groeisnelheid is evenredig met de overmaat boven s(T) en de entmassa.',
    limit: 'Fictief lineair oplosbaarheidsprofiel, beperkte aanhangende vloeistof, geen nucleatie, oplossnelheid, deeltjesgrootteverdeling of kristallisatiewarmte.',
    task: ['Koel langer met dezelfde instellingen. Vergelijk kristalmassa en de verhouding tussen concentratie en oplosbaarheid.', 'Kristalmassa kan toenemen terwijl de verzadigingsverhouding naar 1 terugkeert.', 'De oplossing raakt aanvankelijk oververzadigd. Daarna trekt groei opgeloste stof uit de vloeistof.'],
    concept: ['Wanneer is de oplossing oververzadigd?', 'Als de opgeloste concentratie boven de oplosbaarheid ligt.', 'Als de opgeloste concentratie nul is.', 'Zodra de oplossing roert, ongeacht temperatuur.'],
    measure: ['Nieuwe kristallen', 'Verzadigingsverhouding'],
    source: 'ops'
  },
  {
    id: 'indampen', group: 0, name: 'Indampen en drogen',
    intro: 'Verdamp water in een vacuümverdamper. Droog het concentraat verder op een geventileerde band.',
    controls: [range('pressure', 'Absolute druk verdamper', 'kPa', 20, 95, 1, 45),
      range('dryer', 'Verwarmingsvermogen droger', 'kW', 0, 95, 1, 35), feed(160, 620, 10, 400, 1),
      range('solids', 'Droge stof in voeding', '%', 10, 40, 1, 22, 1),
      range('ua', 'Warmtedoorgang verdamper', 'kW/K', 0.45, 3, 0.05, 2.2, 2)],
    fault: ['aanslag', 'Aanslag op verwarmingsbuizen', 'Aanslag verlaagt de warmtedoorgang. Bij dezelfde druk en hetzelfde drogervermogen verlaat meer vocht de lijn in het product.'],
    parts: ['Verwarmingsbundel', 'Dampafvoer', 'Banddroger'],
    stapIds: ['damp-druk', 'damp-afvoer', 'damp-band'],
    steps: [
      'Verwarmingsstoom gaat door één gesloten buizentraject. Op de buiswand condenseert de stoom en stroomt als vloeibaar condensaat verder door dezelfde buis; het condensaat verlaat het vat apart. De warmte gaat door de buiswand naar de voeding, zonder dat beide stromen mengen. Bij lagere absolute druk kookt water op lagere temperatuur.',
      'Waterdamp uit de voeding verlaat de verdamper bovenaan, apart van het condensaat uit de verwarmingsbuizen. De droge stof blijft in het concentraat. De vacuüm- en condensatie-installatie buiten het vat is niet getekend.',
      'De pomp voert concentraat naar de bewegende band. Koude lucht passeert de verwarmingsweerstand, wordt warm en komt onder de band. De lucht gaat door openingen in de band en langs de natte productkorrels. Water verdampt uit de korrels en verlaat bovenlangs de droger met de vochtige lucht. De band voert het product af. Bij 0 kW droogt het product in dit model niet verder.'
    ],
    formula: 'Q = UAΔT. De Antoine-relatie uit Pompen geeft de waterdampdruk. Voor verdamping geldt ṁᵥ = Qₗ/λ.',
    limit: 'Kookpunt van zuiver water, vaste latente warmte en vaste beschikbare fractie van het drogervermogen. Geen kookpuntsverhoging, condensorkring of droogcurve. Stoom, condensaat en lucht zijn hulpstromen: het model berekent hun debieten niet. De luchtpijlen tonen het verwarmen/drogen kwalitatief.',
    task: ['Verlaag de absolute druk. Bekijk de kooktemperatuur en de waterdamp uit de verdamper.', 'De kooktemperatuur daalt. In dit model kan de verdamper meer water afvoeren.', 'Bij een lagere kooktemperatuur is het temperatuurverschil met de buizen groter en kost de voorverwarming minder warmte.'],
    concept: ['Welke massa blijft bij beide stappen in het product?', 'De droge stof uit de voeding', 'Al het voedingswater', 'Alle damp uit de verdamper'],
    measure: ['Productvocht (natte basis)', 'Kooktemperatuur water'],
    source: 'verdamping'
  },
  {
    id: 'gaswassing', group: 2, name: 'Absorptie en gaswassing',
    intro: 'Laat gas omhoog en wasvloeistof omlaag stromen. Meet hoeveel gascomponent achterblijft in het waswater.',
    controls: [range('gas', 'Gasdragerdebiet', 'kg/h', 150, 750, 10, 410), range('liquid', 'Waswaterdebiet', 'kg/h', 80, 700, 10, 290),
      range('stages', 'Effectieve contacttrappen', '', 1, 8, 1, 4, 1), range('load', 'Gascomponent in voeding', 'g/kg dragergas', 3, 40, 1, 24, 1)],
    fault: ['verdeling', 'Sproeier verdeelt water slecht', 'Een deel van de pakking wordt slecht bevochtigd. Minder contact verlaagt de effectieve absorptiefactor en laat meer gascomponent ontsnappen.'],
    parts: ['Gas onderaan', 'Bevochtigde pakking', 'Schoon gas en waswater'],
    stapIds: ['gas-toevoer', 'gas-pakking', 'gas-boven'],
    steps: [
      'Verontreinigd gas komt onderin. Schoon waswater wordt boven over de pakking verdeeld.',
      'Pakking geeft een groot nat contactoppervlak. Een deel van de gascomponent gaat naar het water. Het gas en water stromen tegen elkaar in.',
      'Boven komt het schoonste gas bij het schoonste water. Onder verlaat het beladen waswater de kolom.'
    ],
    formula: 'Per kg draagstof geldt y* = mx. De absorptiefactor A = L/(mG). Met vers waswater geldt yᵤᵢₜ/yᵢₙ = 1/(1+A+…+Aᴺ).',
    limit: 'Fictieve verdunde gascomponent en lineair evenwicht zonder reactie. De pakking wordt benaderd als evenwichtstrappen. Vermogen en drukverlies zijn onderwijswaarden.',
    task: ['Verdubbel het waswaterdebiet zonder het gasdebiet te wijzigen. Vergelijk gasuitlaat en belading van het water.', 'Er blijft minder gascomponent in het uitlaatgas achter.', 'Er is meer vloeistof voor dezelfde gasstroom. Daardoor kan het water in totaal meer opnemen.'],
    concept: ['Waar gaan gas en waswater de kolom in?', 'Gas onderin en waswater bovenin', 'Beide bovenin', 'Beide onderin'],
    measure: ['Uitlaatconcentratie', 'Belading vloeistof uit'],
    source: 'ops'
  },
  {
    id: 'extractie', group: 2, name: 'Extractie',
    intro: 'Meng twee vloeistoffen en scheid hun lagen. Verdeel vers oplosmiddel over één tot vier contacttrappen.',
    controls: [select('solventType', 'Oplosmiddel', 'Oplosmiddel B', ['Oplosmiddel A', 'Oplosmiddel B', 'Oplosmiddel C']),
      range('stages', 'Contacttrappen', '', 1, 4, 1, 3), range('solvent', 'Totaal vers oplosmiddel', 'kg/h', 60, 570, 10, 250),
      feed(180, 680, 10, 410, 1), range('load', 'Doelstof in voeding', 'g/kg drager', 3, 35, 1, 22, 1)],
    fault: ['contact', 'Mengers maken weinig contact', 'De vloeistoffen bereiken minder verdeling in de mengers. De effectieve verdelingscoëfficiënt is lager en meer doelstof blijft in het raffinaat.'],
    parts: ['Menger', 'Bezinkkamer', 'Volgende contacttrap'],
    stapIds: ['extr-menger', 'extr-lagen', 'extr-trappen'],
    steps: [
      'De voeding bevat een kleine hoeveelheid doelstof. De menger brengt de voedende vloeistof in contact met vers oplosmiddel.',
      'De vloeistoffen vormen twee lagen in de bezinkkamer. De oplosmiddellaag met opgenomen doelstof heet extract. De andere laag heet raffinaat.',
      'Elke nieuwe trap ontmoet nieuw oplosmiddel. Bij dezelfde totale hoeveelheid kan verdelen over trappen meer doelstof terugwinnen.'
    ],
    formula: 'K = cₑ/cᵣ op soluutvrije basis. Per ideale kruisstroomtrap blijft F/(F + KSᵢ) van de aangeboden doelstof in het raffinaat.',
    limit: 'Fictieve, volledig onmengbare vloeistoffen, constante draagmassastromen en concentratie-onafhankelijke verdeling. Verwaarloost emulsie, oplosmiddelterugwinning en stromingslimieten.',
    task: ['Vergelijk één met vier trappen terwijl de totale hoeveelheid oplosmiddel gelijk blijft.', 'Met vier trappen wordt meer doelstof uit de voeding teruggewonnen.', 'Elke trap krijgt een portie vers oplosmiddel. Het raffinaat komt daardoor herhaaldelijk bij schoon oplosmiddel.'],
    concept: ['Welke stroom vormt samen met de opgenomen doelstof het extract?', 'Het oplosmiddel', 'Het raffinaat', 'Een dampstroom boven de menger'],
    measure: ['Terugwinning doelstof', 'Raffinaatconcentratie'],
    source: 'ops'
  },
  {
    id: 'fabriek', group: 3, name: 'Geïntegreerde procesinstallatie',
    intro: 'Volg een ontvangstsysteem en een productielijn met pomp, warmtewisselaar, filter en producttank. Onderzoek hoe een storing doorwerkt.',
    controls: [select('mode', 'Niveauregelaar', 'PI', ['PI', 'P', 'Open']), range('level', 'Gewenst niveau', 'm', 0.45, 1.05, 0.01, 0.78),
      range('rpm', 'Toerental productiepomp', 'omw/min', 600, 1650, 25, 1250),
      select('route', 'Route productstroom', 'Via warmtewisselaar', ['Via warmtewisselaar', 'Omloop om warmtewisselaar']),
      range('gain', 'Versterking niveauregelaar', '1/m', 0.6, 6, 0.1, 3.4, 1),
      range('ua', 'Warmtedoorgang wisselaar', 'kW/K', 2, 30, 1, 14, 2),
      range('solids', 'Vaste stof in productvoeding', '%', 2, 10, 1, 6, 1)],
    fault: ['afvoer', 'Extra afvoer na 12 s', 'De tank verliest sneller vloeistof. De sensor meet een daling. Een gesloten regelkring vergroot de aanvoer zolang de klep nog verder open kan.'],
    faults: [
      ['zware-afvoer', 'Extreem hoge afvoer na 12 s', 'De aanvoerklep loopt tegen 100% aan. Zelfs met PI kan het peil beneden het doel blijven. Vergelijk het niveau met de klepstand.'],
      ['wisselaar', 'Warmtewisselaar vervuild', 'De uitlaattemperatuur van de productstroom daalt. Het pompwerkpunt en de tankmeting reageren op hun eigen circuit.'],
      ['filter', 'Filterweerstand stijgt', 'Het pompwerkpunt verschuift naar lager debiet en een hogere drukstijging. Vergelijk FT en PT vóórdat je een conclusie trekt.']
    ],
    parts: ['Tank, LT en LIC', 'Pomp, wisselaar en omloop', 'Filter en producttank'],
    stapIds: ['fabriek-peil', 'fabriek-buffer', 'fabriek-meten'],
    steps: [
      'LT meet het peil van de buffertank. LIC vergelijkt het peil met het doel en stuurt de aanvoerklep. Een extra afvoer opent na twaalf seconden bij de bijbehorende storing.',
      'Een tweede tank ontkoppelt de ontvangst van de productie. De productiepomp levert druk en debiet. Zet de omloopklep open om de warmtewisselaar over te slaan.',
      'Het filter vangt vaste deeltjes af. Product en koek wegen samen evenveel als de voeding van deze lijn. Volg PT voor druk, FT voor debiet en TT voor temperatuur.'
    ],
    formula: 'A dh/dt = Qᵢₙ−Qᵤᵢₜ. Het bestaande pompmodel snijdt H₀−bQ² met kQ². Warmtewisselaar: ε-NTU, tegenstroom.',
    limit: 'De twee circuits zijn ontkoppeld door een idealiserende buffervoorraad. De tijdsimulatie behandelt het ontvangstniveau. De productielijn rekent per instelling stationair. De filterweerstand verandert alleen met de storingskeuze.',
    task: ['Vergelijk Open en PI met extra afvoer. Speel tot 60 s en vergelijk het eindniveau met 0,78 m.', 'PI herstelt het niveau dichter bij het ingestelde doel.', 'PI gebruikt het gemeten peil. Bij open sturing houdt de aanvoerklep dezelfde stand ondanks de extra afvoer.'],
    concept: ['Welke sensor staat in de niveauregelkring?', 'LT, de niveausensor', 'TT, de temperatuursensor', 'PT, de druksensor'],
    measure: ['Niveau ontvangstsysteem', 'Temperatuur na wisselaar', 'Drukstijging productiepomp'],
    source: 'regeling'
  },
  {
    id: 'appelsap', group: 3, name: 'Appelsaplijn',
    intro: 'Pers appelmoes, scheid pulp en win warmte terug uit de hete sapstroom in een platenwisselaar.',
    controls: [feed(300, 1200, 20, 800), range('fruit', 'Grove pulp in voeding', '%', 8, 25, 1, 15),
      range('target', 'Temperatuur na verwarmen', '°C', 40, 88, 1, 68), range('ua', 'Warmtedoorgang plaatpakket', 'kW/K', 0.1, 4, 0.1, 0.9, 1)],
    fault: ['wisselaar', 'Platenwisselaar vervuild', 'De wisselaar draagt minder warmte over naar koud sap. De naverwarmer moet het tekort aanvullen.'],
    faults: [['zeef', 'Fijner zeefpakket geplaatst', 'Er komt minder grove pulp in het sap. De natte perskoek voert tegelijk meer vloeistof mee.']],
    parts: ['Pers en zeef', 'Regeneratief plaatpakket', 'Naverwarmer en sapafvoer'],
    stapIds: ['sap-pers', 'sap-platen', 'sap-naverwarmer'],
    steps: [
      'Appelmoes gaat door de pers. Vloeibaar sap gaat verder door de zeef. De uitgeworpen pulp neemt aanhangend sap mee.',
      'Koud sap stroomt langs platen met heet sap aan de andere kant. Warmte gaat door de plaat. De twee stromen blijven gescheiden.',
      'Een naverwarmer overbrugt het resterende temperatuurverschil. Het hete sap geeft daarna een deel van zijn warmte af aan de volgende koude sapstroom.'
    ],
    formula: 'ṁᵥ = ṁₛ + ṁₚ. Qₑₓₜ = [ṁₛ cₚ(Tdoel−Tvoeding) − Qₜₑᵣᵤg]/0,90. Warmteterugwinning volgt het bestaande ε-NTU-platenmodel.',
    limit: 'Onderwijsmodel van sapbereiding en warmteterugwinning. Waterwaarden benaderen sap. Het model voorspelt geen microbiologische veiligheid, houdbaarheid of pasteurisatie.',
    task: ['Schakel vervuiling van de platen in. Houd de gewenste saptemperatuur vast en meet het externe vermogen.', 'Het externe vermogen stijgt.', 'Er gaat minder warmte van heet naar koud sap. De naverwarmer moet meer warmte toevoegen om hetzelfde doel te halen.'],
    concept: ['Wat steken de platen in de wisselaar over?', 'Warmte van de hete naar de koude stroom', 'Stukjes pulp uit de pers', 'De hete sapstroom zelf'],
    measure: ['Teruggewonnen opwarmwarmte', 'Na voorverwarming'],
    source: 'ops'
  }
];

export const sources = {
  destillatie: ['LearnChemE, Distillation', 'https://learncheme.com/simulations/separations/'],
  raffinage: ['EIA, Refining crude oil', 'https://www.eia.gov/energyexplained/oil-and-petroleum-products/refining-crude-oil-the-refining-process.php'],
  reactor: ['University of Michigan, Elements of Chemical Reaction Engineering', 'https://websites.umich.edu/~elements/'],
  ops: ['LearnChemE, Separations', 'https://learncheme.com/simulations/separations/'],
  verdamping: ['GEA, steam-heated evaporation', 'https://www.gea.com/en/campaigns/thermal-separation-heating-options/'],
  regeling: ['Åström en Murray, Feedback Systems', 'https://fbsbook.org/']
};

export function parameters(module) {
  return Object.fromEntries(module.controls.map(control => [control.id, control.value]));
}
