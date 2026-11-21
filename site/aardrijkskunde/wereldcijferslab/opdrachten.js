import {formatNumber, history} from './berekeningen.js';
import {getIndicator} from './data.js';

const choice = (id, prompt, correct, distractors, hint, explanation, indicator) =>
  ({id, prompt, correct, distractors, hint, explanation, indicator});

const vmbo = [
  choice('voorraad', 'Welke indicator geeft een voorraad op één peildatum?', 'Totale bevolking', ['Geboorten in een jaar', 'CO₂-uitstoot in een jaar'], 'Zoek het cijfer waarvoor je de inwoners op één moment telt.', 'De totale bevolking is een stand op een peildatum. Geboorten en CO₂-uitstoot tellen op over een periode.', 'population'),
  choice('stroom', 'Welke vraag gaat over een jaarlijkse stroom?', 'Hoeveel mensen emigreerden in 2024?', ['Hoeveel inwoners waren er medio 2024?', 'Welk aandeel was in 2024 65 jaar of ouder?'], 'Een stroom telt gebeurtenissen in een periode.', 'Emigranten verhuizen in de loop van het jaar. Hun aantal is een uitstroom.', 'emigration'),
  choice('teller', 'Wat kun je concluderen als de geschatte geboortenteller oploopt?', 'Er is meer tijd verstreken in het rekenmodel.', ['Een ziekenhuis heeft zojuist een geboorte gemeld.', 'Het jaartotaal uit de bron is net bijgewerkt.'], 'Lees het label onder de teller en de rekenmethode.', 'De teller verdeelt een bronjaartotaal over de tijd. Een stijging komt door het verstrijken van tijd in het model.', 'births'),
  choice('percentage', 'Wat betekent 20% inwoners van 65 jaar of ouder?', '20 op elke 100 inwoners zijn 65 jaar of ouder.', ['Het gebied heeft 20 oudere inwoners.', 'De oudere bevolking is met 20% gestegen.'], 'Procent betekent per honderd.', 'Bij 20% zijn 20 op elke 100 inwoners 65 jaar of ouder. Dat is een aandeel.', 'age65'),
  choice('bbp', 'Wat betekent 5% van het bbp aan onderwijsuitgaven?', 'De uitgaven zijn 5 per 100 van de waarde van de productie.', ['Elke leerling betaalt 5 euro per 100 lessen.', 'Er zijn 5 leraren per 100 leerlingen.'], 'Het bbp is de waarde van de productie in een gebied.', 'De maat deelt overheidsuitgaven aan onderwijs door de waarde van de productie.', 'education'),
  choice('co2', 'Wat lees je af aan een CO₂-grafiek met de eenheid Mt CO₂?', 'Hoeveel megaton CO₂ er in een jaar is uitgestoten.', ['Hoeveel CO₂ er nu in de lucht zit in ppm.', 'Hoe groot het percentage zuurstof in de lucht is.'], 'Mt betekent megaton. Ppm is een maat voor concentratie.', 'Uitstoot telt hoeveel CO₂ erbij komt. Concentratie geeft de verhouding in de lucht aan.', 'co2'),
  choice('water', 'Welk cijfer telt hoeveel zoetwater uit bronnen zoals rivieren en grondwater wordt gehaald?', 'Zoetwateronttrekking', ['Verlies van boombedekking', 'Primair energieverbruik'], 'Onttrekken betekent weghalen.', 'Zoetwateronttrekking gaat over water dat wordt afgevoerd of opgepompt. Een deel kan weer terugstromen.', 'water'),
  choice('bos', 'Waardoor kan boombedekking tijdelijk verdwijnen?', 'Een productiebos wordt gekapt en groeit later terug.', ['Een kaart verandert van kleur door een nieuwe legenda.', 'Het gemeten gebied krijgt een andere naam.'], 'Denk aan tijdelijk verlies van de bomen zelf.', 'Satellietbeelden zien verlies van boombedekking. Ook kap waarbij bomen later teruggroeien kan meetellen.', 'forest'),
  choice('ondergrens', 'De bron geeft ondervoeding aan als minder dan 2,5%. Hoeveel mensen zijn het precies?', 'Dat kun je met dit cijfer niet vaststellen.', ['Precies 2,5% van de bevolking.', 'Minder dan 2,5 personen.'], 'De bron geeft een grens in plaats van een precies aandeel.', 'De werkelijke waarde kan overal onder 2,5% liggen. Een exacte telling volgt daar niet uit.', 'undernourishment'),
  choice('peildatum', 'Waar zie je voor welk jaar een cijfer geldt?', 'Bij de meetperiode of peildatum.', ['Bij het kaartplaatje op de startpagina.', 'Bij de datum waarop je zelf de pagina opent.'], 'Open het informatiepaneel. Zoek de tijdsaanduiding van het broncijfer.', 'De meetperiode of peildatum gaat over wanneer iets gemeten of geschat is.', 'population'),
  choice('simulatie', 'Wat verandert als je in de bevolkingssimulatie het aantal geboorten verhoogt?', 'De eindstand van het gekozen scenario.', ['De historische broncijfers voor Nederland.', 'De geregistreerde geboorten van dit jaar.'], 'Een simulatie laat zien wat er gebeurt onder jouw aannames.', 'De modelberekening gebruikt jouw invoer. De broncijfers komen uit een afzonderlijke momentopname.', 'births'),
];

const advanced = [
  choice('noemer', 'De totale uitstoot stijgt, terwijl de uitstoot per inwoner daalt. Hoe kan dat?', 'De bevolking groeit procentueel sneller dan de uitstoot.', ['De bevolking groeit procentueel langzamer dan de uitstoot.', 'De bevolking blijft gelijk en de uitstoot stijgt.'], 'Uitstoot per inwoner is totale uitstoot gedeeld door de bevolking.', 'Als de noemer procentueel sneller groeit dan de teller, daalt het quotiënt.', 'co2'),
  choice('energiebevolking', 'De bevolking groeit, maar het totale energieverbruik blijft gelijk. Wat gebeurt er met het verbruik per inwoner?', 'Het daalt.', ['Het stijgt.', 'Het blijft gelijk.'], 'Deel hetzelfde verbruik door een groter aantal inwoners.', 'Een groter aantal inwoners deelt hetzelfde totaal. Daardoor daalt het verbruik per inwoner.', 'energy'),
  choice('jaarmix', 'Welke onderwijsvergelijking is het best onderbouwd?', 'Nederland en de EU-27 in hetzelfde jaar, beide in % van het bbp.', ['Nederland in 2022 in % van het bbp en de wereld in 2023 in % van het bbp.', 'Nederlandse euro’s per leerling tegenover het wereldgemiddelde in % van het bbp.'], 'Controleer jaar, eenheid en definitie.', 'Een bruikbare vergelijking gebruikt één jaar, één eenheid en dezelfde afbakening.', 'education'),
  choice('optellen', 'Twee landen geven 4% en 6% van hun bbp uit aan onderwijs. Hoe bereken je het gezamenlijke aandeel?', 'Deel hun totale onderwijsuitgaven door hun totale bbp.', ['Tel 4% en 6% op tot 10%.', 'Neem altijd het ongewogen gemiddelde van 5%.'], 'Het land met het grootste bbp weegt zwaarder mee.', 'Een aandeel voor de groep is de som van de uitgaven gedeeld door de som van de bbp’s.', 'education'),
  choice('eu', 'Waarom is ‘geografisch Europa’ geen geschikte bron voor een EU-27-cijfer?', 'De EU-27 omvat alleen de 27 lidstaten.', ['Geografisch Europa telt alle EU-inwoners dubbel.', 'De EU-27 bevat alleen landen die met euro’s betalen.'], 'Denk aan landen zoals Noorwegen en het Verenigd Koninkrijk.', 'De regio Europa bevat ook landen buiten de EU. Het gaat om een andere groep landen.', 'population'),
  choice('markt', 'Waarom verdient een grote daling in de OICA-productiereeks extra controle?', 'De reeks kan een andere dekking van producenten hebben.', ['Een procentuele daling is wiskundig onmogelijk.', 'Productie omvat per definitie alleen verkochte auto’s.'], 'Lees de onzekerheid bij de bron.', 'Bij wijzigingen in de dekking kun je een verschil maar deels aan productie toeschrijven.', 'cars'),
  choice('migratie', 'Waarom geeft de optelsom van nationale immigratie in 27 lidstaten geen EU-buitengrenscijfer?', 'Verhuizingen tussen lidstaten tellen nationaal ook mee.', ['Alle nationale immigratie is al meegerekend bij sterfte.', 'De optelsom verandert vanzelf in een wereldcijfer.'], 'Denk aan een verhuizing van België naar Nederland.', 'Nederland telt deze verhuizing als immigratie. Daarbij passeert iemand geen buitengrens van de EU-27.', 'immigration'),
  choice('tijdseenheid', 'Welke berekening geeft energie in joule uit een constant vermogen?', 'Watt × seconden', ['Watt ÷ seconden', 'Watt × meters'], 'Een watt is één joule per seconde.', 'Vermenigvuldig J/s met seconden. Je houdt een hoeveelheid in joule over.', 'solar'),
  choice('grafiek', 'Waarom begint de verticale as van een staafdiagram bij nul?', 'De lengte van elke staaf moet overeenkomen met de hele waarde.', ['Elk historisch cijfer moet ooit nul zijn geweest.', 'Dan krijgt een grafiek automatisch een procentas.'], 'Met een afgekapte as kun je kleine verschillen groot laten lijken.', 'De lengte van een staaf vanaf nul geeft de waarde weer. Een hogere start vervormt de verhoudingen.', 'population'),
  choice('bewijs', 'Welke stap helpt het meest om een verrassende stijging in boombedekkingsverlies te beoordelen?', 'Controleer jaar, brondefinitie en veranderingen in de detectiemethode.', ['Lees alleen het grootste getal in de grafiek.', 'Tel de cijfers voor de EU en de wereld op om zekerheid te krijgen.'], 'De satellieten en verwerking kunnen in de loop der tijd zijn veranderd.', 'Een andere detectiemethode kan de meetreeks beïnvloeden. Gebruik de broninformatie voordat je het verschil verklaart.', 'forest'),
  choice('marge', 'Twee schattingen hebben sterk overlappende onzekerheidsmarges. Welke conclusie past daarbij?', 'Op basis van deze marges alleen is een duidelijk verschil niet vastgesteld.', ['De twee werkelijke waarden zijn zeker gelijk.', 'Het gebied met de hoogste puntschatting scoort zeker hoger.'], 'Een puntschatting is een waarde binnen een interval van onzekerheid.', 'Overlap vraagt om voorzichtigheid. Een verdere toets is nodig voor een sterke conclusie.', 'obesity'),
];

const numbers = [
  {id: 'renewable-calc', level: 'vmbo', indicator: 'renewable', digits: 1, answer: () => 25,
    prompt: 'Rekenvoorbeeld. Een gebied gebruikt 800 PJ finale energie. Daarvan is 200 PJ hernieuwbaar. Hoeveel procent is hernieuwbaar?',
    hint: 'Deel hernieuwbaar door totaal en vermenigvuldig met 100.', unit: '%', explanation: '200 ÷ 800 × 100 = 25%. Gebruik het totale finale verbruik als noemer.'},
  {id: 'net-migration', level: 'vmbo', indicator: 'immigration', digits: 0, answer: ([a, b]) => a - b,
    refs: [['immigration', 'NLD', 2024, 'absolute', 0], ['emigration', 'NLD', 2024, 'absolute', 0]],
    prompt: ([a, b]) => `Nederland telde in 2024 ${a} immigranten en ${b} emigranten. Bereken het migratiesaldo.`,
    hint: 'Trek het aantal emigranten af van het aantal immigranten.', unit: 'personen', explanation: 'Een positief saldo betekent meer instroom dan uitstroom bij deze definitie. Geboorten en sterfte tellen apart mee.'},
  {id: 'co2-compare', level: 'advanced', indicator: 'co2', digits: 1, answer: ([a, b]) => a - b,
    refs: [['co2', 'NLD', 2024, 'relative', 1], ['co2', 'EUU', 2024, 'relative', 1]],
    prompt: ([a, b]) => `In 2024 stootte Nederland ${a} ton CO₂ per inwoner uit en de EU-27 ${b}. Hoeveel ton per inwoner was het verschil?`,
    hint: 'Trek de twee getoonde waarden van elkaar af.', unit: 'ton CO₂ per inwoner', explanation: 'De waarden gebruiken hetzelfde jaar, dezelfde eenheid en dezelfde EDGAR-definitie.'},
  {id: 'internet-gap', level: 'advanced', indicator: 'internet', digits: 1, answer: ([a, b]) => a - b,
    refs: [['internet', 'NLD', 2024, 'relative', 1], ['internet', 'WLD', 2024, 'relative', 1]],
    prompt: ([a, b]) => `In 2024 gebruikte ${a}% van de inwoners in Nederland internet. Wereldwijd was dat ${b}%. Bereken het verschil in procentpunten.`,
    hint: 'Een verschil in procentpunten bereken je rechtstreeks uit de twee percentages.', unit: 'procentpunt', explanation: 'Procentpunten geven het absolute verschil tussen twee percentages.'},
  {id: 'population-change', level: 'advanced', indicator: 'population', digits: 2, answer: ([a, b]) => (b - a) / a * 100,
    refs: [['population', 'NLD', 2020, 'absolute', 0], ['population', 'NLD', 2024, 'absolute', 0]],
    prompt: ([a, b]) => `Nederland telde medio 2020 ${a} inwoners en medio 2024 ${b}. Met hoeveel procent groeide de bevolking?`,
    hint: 'Bereken het verschil, deel door de stand van 2020 en vermenigvuldig met 100.', unit: '%', explanation: 'Voor de procentuele verandering deel je door de beginstand.'},
];

const round = (value, digits) => Number(value.toFixed(digits));

function prepareNumeric(data, task) {
  const values = (task.refs ?? []).map(([code, area, year, mode, digits]) => {
    const found = history(data, getIndicator(data, code), area, mode).find(point => point.year === year);
    if (!found) throw new Error(`Bronmeetpunt ontbreekt voor opdracht ${task.id}.`);
    return round(found.value, digits);
  });
  const labels = values.map((number, i) => formatNumber(number, task.refs[i][4]));
  return {
    ...task,
    prompt: typeof task.prompt === 'function' ? task.prompt(labels) : task.prompt,
    solution: round(task.answer(values), task.digits),
  };
}

export function buildQuestions(data) {
  return {
    vmbo: [...vmbo, ...numbers.filter(task => task.level === 'vmbo').map(task => prepareNumeric(data, task))],
    advanced: [...advanced, ...numbers.filter(task => task.level === 'advanced').map(task => prepareNumeric(data, task))],
  };
}

export function checkAnswer(task, answer) {
  if (typeof answer !== 'string' || !answer.trim()) return 'empty';
  if (!('solution' in task)) return answer === task.correct ? 'correct' : 'incorrect';
  const cleaned = answer.trim().replace(/\s/g, '');
  if (!/^-?(?:\d{1,3}(?:\.\d{3})+(?:,\d+)?|\d+(?:[,.]\d+)?)$/.test(cleaned)) return 'invalid';
  const number = /^-?\d{1,3}(?:\.\d{3})+(?:,\d+)?$/.test(cleaned)
    ? Number(cleaned.replaceAll('.', '').replace(',', '.'))
    : Number(cleaned.replace(',', '.'));
  return Math.abs(number - task.solution) < 0.5 / 10 ** task.digits ? 'correct' : 'incorrect';
}
