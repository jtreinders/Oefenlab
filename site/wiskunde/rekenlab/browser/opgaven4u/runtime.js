// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
import { kandidaten as pakketA } from './a/index.js';
import { kandidaten as pakketB } from './b/index.js';

const makers = new Map([...pakketA, ...pakketB].map(maker => [maker.id, maker]));
const definities = [
  ['rk.g.019', 'Bewerkingsvolgorde toepassen', 'G', ['rk.g.008', 'rk.g.009', 'rk.g.012', 'rk.g.014'],
    ['Vermenigvuldigen voor optellen', 'Haakjes lezen', 'Optellen en aftrekken van links naar rechts', 'Delen en vermenigvuldigen van links naar rechts', 'Meerdere bewerkingen met haakjes'],
    {'eerste-bewerking': [1, 0], 'haakjes-vergelijken': [1, 1]}],
  ['rk.g.020', 'Een bewerking bij een situatie kiezen', 'G', ['rk.g.008', 'rk.g.009', 'rk.g.010', 'rk.g.013'],
    ['Totaal of verschil', 'Verschil of product', 'Product of verdelen', 'Verdelen of groeperen', 'Alle bewerkingen door elkaar'],
    {'situatie-naar-bewerking': [1, 0], 'bewerking-naar-situatie': [1, 1], optellen: [1, 0], aftrekken: [1, 1],
      vermenigvuldigen: [2, 0], 'delen-verdelen': [3, 0], 'delen-groeperen': [4, 1]}],
  ['rk.v.022', 'Recepten en mengverhoudingen aanpassen', 'V', ['rk.v.003', 'rk.v.001'],
    ['Verdubbelen', 'Halveren', 'Niet-gehele factor', 'Geheel in liters of recept schalen', 'Uit één ingrediënt terugrekenen of recept schalen'],
    {'recept-schalen': [1, 0], 'deel-deel-mengen': [1, 1]}],
  ['rk.b.001', 'Een waarde uit een tabel lezen', 'C', ['rk.g.002'],
    ['Eén meetkolom', 'Twee meetkolommen', 'Kommagetallen in de tabel', 'Grotere tabel', 'Meer onregelmatige tijden'],
    {opzoeken: [1, 0], terugzoeken: [1, 1], 'eenheid-uit-kop': [1, 0]}],
  ['rk.m.032', 'Uitslagen en ruimtelijk bouwen', 'M', ['rk.m.030'],
    ['Eerste uitslagen en twee stapels', 'Draaien en twee rijen', 'Spiegelen en drie kolommen', 'Meer uitslagen en drie rijen', 'Stapel tot vier blokjes'],
    {'passende-uitslag': [1, 0], 'blokken-bouwen': [1, 1]}],
  ['rk.b.032', 'Verwachte aantallen en opbrengst', 'C', ['rk.b.031', 'rk.g.040'],
    ['Eerste verwachte aantallen', 'Meer uitkomsten', 'Meer gewogen bijdragen', 'Niet-gehele gemiddelde aantallen', 'Kosten per draai'],
    {'verwacht-aantal': [1, 0], 'kansgewogen-opbrengst': [1, 1], 'verwachting-duiden': [1, 0]}],
  ['rk.b.039', 'Dataverzameling en conclusiebereik beoordelen', 'C', ['rk.b.003'],
    ['Groep en antwoorden', 'Verschillende groepen', 'Onbeantwoorde formulieren', 'Meer voorkeuren', 'Conclusie scherp afbakenen'],
    {'tellen-in-context': [1, 0], 'conclusie-beoordelen': [1, 1]}],
];

export const round4uIds = [...makers.keys()];
export const round4uRows = definities.map(([id, label, module, prerequisites, tiers]) => ({
  id, label, module, prerequisites, tiers, variants: makers.get(id).vormen,
}));
export const round4uPolicies = Object.fromEntries(definities.map(([id, , , , , handelingen]) => {
  const variants = makers.get(id).vormen;
  const signals = Object.fromEntries(Object.entries(handelingen).map(([key, [tier, index]]) =>
    [key, {minTier: tier, tier, variant: variants[index]}]));
  return [id, {minContents: 4, minStructures: 2, allowedStructures: variants,
    signalPolicy: {minContents: 2, maxAgeDays: 7, requireFreshIssue: true, signals}}];
}));

function netSleutel(cellen) {
  const standen = [];
  for (const spiegel of [1, -1]) {
    for (let kwart = 0; kwart < 4; kwart++) {
      const punten = cellen.map(([x, y]) => [[spiegel*x, y], [-y, spiegel*x], [-spiegel*x, -y], [y, -spiegel*x]][kwart]);
      const links = Math.min(...punten.map(([x]) => x));
      const boven = Math.min(...punten.map(([, y]) => y));
      standen.push(punten.map(([x, y]) => (x-links) + ':' + (y-boven)).sort().join(','));
    }
  }
  return standen.sort()[0];
}

export function makeRound4uQuestion(skillId, tier, variant, trek, verdiept) {
  const {vraag, oplossingen, fouten, signalen, hints, uitleg} = makers.get(skillId).make(tier, variant, trek, false, verdiept);
  const {velden, ...weergave} = vraag;
  const fields = velden.map(({id, label, options, notation}) => ({
    id, label, options, notation,
    kind: id === 'model' && variant === 'bewerking-naar-situatie' ? 'enkele-keuze' : options ? 'keuze'
      : (skillId === 'rk.b.032' || id === 'factor' && skillId === 'rk.v.022') ? 'tekst' : 'decimaal',
  }));
  const {visual} = vraag;
  const inhoud = visual.soort === 'netten'
    ? visual.opties.map(optie => netSleutel(optie.cellen)).sort()
    : variant === 'haakjes-vergelijken' ? [visual.links, visual.rechts].sort() : [vraag.prompt, visual];
  return {
    prompt: vraag.prompt,
    instruction: fields.some(field => field.kind === 'tekst') ? 'Schrijf een exact getal. Je mag een breuk gebruiken.' : 'Vul de gevraagde velden in.',
    presentation: 'structured-fields',
    data: {round4u: weergave, fields},
    answer: {kind: 'round4s-fields', hints, explanation: uitleg, oplossingen, fouten, velden},
    features: {
      contentKey: JSON.stringify([variant, inhoud]), coverageKey: variant, coverageSignals: signalen, operations: signalen,
      primaryEvidenceEligible: true, steps: fields.length, conceptualComplexity: `t${tier}`, contextComplexity: 1,
    },
    patterns: [],
  };
}
