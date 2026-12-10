// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
import { kandidaten as pakketA } from './a/index.js';
import { kandidaten as pakketB } from './b/index.js';
import { meetassen } from './b/rk-b-005.js';

const makers = new Map([...pakketA, ...pakketB].map(maker => [maker.id, maker]));
const definities = [
  ['rk.g.001', 'Aantallen en nul begrijpen', 'G', [],
    ['Tot vijf', 'Tot negen', 'Afleiders', 'Groter rooster', 'Andere vormen en hoogstens 24'],
    {tellen: [1, 0], samenstellen: [1, 1]}],
  ['rk.g.018', 'Eigenschappen van bewerkingen gebruiken', 'G', ['rk.g.008', 'rk.g.009', 'rk.g.010', 'rk.g.013'],
    ['Optellen of aftrekken', 'Factoren verwisselen', 'Anders groeperen', 'Een product verdelen', 'Compenseren via een product'],
    {'herschrijven-wisselen': [1, 0], 'herschrijven-groeperen': [3, 0], 'herschrijven-verdelen': [4, 0], 'verwisselen-beoordelen': [1, 1]}],
  ['rk.g.050', 'Een berekening schatten', 'G', ['rk.g.006', 'rk.g.008', 'rk.g.010'],
    ['Tientallen optellen', 'Grotere sommen', 'Honderdtallen en tientallen vermenigvuldigen', 'Honderdtallen vermenigvuldigen', 'Duizendtallen vermenigvuldigen'],
    {benaderen: [1, 0], 'grootte-controleren': [1, 1]}],
  ['rk.v.006', 'Een breuk van een hoeveelheid bepalen', 'V', ['rk.g.024', 'rk.g.014', 'rk.g.012'],
    ['Eén gelijk deel', 'Halve eenheden', 'Meer delen', 'Grotere noemers', 'Fijnere meetwaarden'],
    {'losse-voorwerpen': [1, 0], 'doorlopende-maat': [1, 1], eenheidsbreuk: [1, 0], 'meer-delen': [3, 1]}],
  ['rk.m.018', 'Inhoud van prisma en samengestelde lichamen', 'M', ['rk.m.017', 'rk.m.013'],
    ['Driehoekig prisma of twee blokken', 'Grotere maten', 'Schuine doorsnede en uitsparing', 'Formulevoorwaarde', 'Halve maten'],
    {'prisma-berekenen': [1, 0], formulevoorwaarde: [3, 0], 'inhoud-samenstellen': [1, 1], 'inhoud-uitsparing': [3, 1], 'inhoud-samenvoegen': [1, 1]}],
  ['rk.m.031', 'Aanzichten en kijklijnen interpreteren', 'M', ['rk.m.030'],
    ['Van voren', 'Van links', 'Ook van boven', 'Andere kijkrichting', 'Hogere stapels'],
    {'aanzicht-voor': [1, 0], 'aanzicht-links': [2, 0], 'aanzicht-boven': [3, 0], kijklijn: [1, 1], 'verborgen-blokjes': [2, 1]}],
  ['rk.b.005', 'Assen en schaalverdeling interpreteren', 'C', ['rk.g.005'],
    ['Asstappen tellen', 'Verschillende schalen', 'Ontbrekend label', 'Negatief bereik', 'Schalen met verschillende beginwaarden'],
    {'stappen-aflezen': [1, 0], 'onafhankelijke-asschalen': [1, 1], 'bereik-aflezen': [4, 0], 'schaal-kiezen': [1, 1]}],
  ['rk.b.031', 'Eenvoudige kansen uit uitkomsten', 'C', ['rk.b.030', 'rk.g.024'],
    ['Eenvoudige uitkomsten', 'Vergelijken met een grens', 'Gelijkkansigheid uitleggen', 'Twee worpen of eigenschappen', 'Grotere modelruimte'],
    {dobbelsteen: [1, 0], kaartjes: [1, 1], 'gelijkkansigheid-verantwoorden': [3, 0]}],
];

export const round4tRows = definities.map(([id, label, module, prerequisites, tiers]) => ({
  id, label, module, prerequisites, tiers, variants: makers.get(id).vormen,
}));
export const round4tIds = [...makers.keys()];
export const round4tPolicies = Object.fromEntries(definities.map(([id, , , , , handelingen]) => {
  const variants = makers.get(id).vormen;
  const signals = Object.fromEntries(Object.entries(handelingen).map(([key, [tier, index]]) =>
    [key, {minTier: tier, tier, variant: variants[index]}]));
  return [id, {minContents: 4, minStructures: 2, allowedStructures: variants,
    signalPolicy: {minContents: 2, maxAgeDays: 7, requireFreshIssue: true, signals}}];
}));

function inhoud(vraag, herzien) {
  const v = vraag.visual;
  switch (v.soort) {
    case 'verzameling': return [v.opdracht ?? v.objecten.filter(x => x === v.doelSymbool).length, v.doelSymbool];
    case 'uitdrukkingen': return [v.links, v.rechts];
    case 'breukstrook': return [v.teller, v.noemer, v.geheel, v.eenheid];
    case 'prisma': return [v.voorkant, v.lengte];
    case 'delen': return [v.a, v.b, v.weghalen];
    case 'aanzichten': return [v.stapels, v.kant, v.kolom, v.zichtHoogte, v.vanAchter];
    case 'assen': return v.meetgrafiek ? [vraag.prompt,v.x,v.y,v.punt] : [v.x, v.y, v.basis, v.minimum, v.punt];
    case 'uitkomsten': return herzien && vraag.variant === 'kaartjes' ? [vraag.prompt, v.uitkomsten] : vraag.prompt;
    default: throw Error('Onbekende 4T-weergave');
  }
}

export function makeRound4tQuestion(skillId, tier, variant, trek, {metMeetgrafiek=false,herzien=false}={}) {
  const maker = metMeetgrafiek && skillId===meetassen.id && variant==='as-lezen' ? meetassen : makers.get(skillId);
  const {vraag, oplossingen, fouten, signalen, hints, uitleg} = maker.make(tier, variant, trek, herzien);
  const {velden, ...weergave} = vraag;
  const fields = velden.map(({id, label, options, notation}) => ({
    id, label, options, notation, kind: variant === 'samenstellen' ? 'verzameling' : options ? 'keuze' : 'decimaal',
  }));
  return {
    prompt: vraag.prompt,
    instruction: variant === 'samenstellen' ? 'Vul de vakjes en leg de verzameling vast.' : 'Vul de gevraagde velden in.',
    presentation: 'structured-fields',
    data: {round4t: weergave, fields},
    // Het benoemde exacte veldencontract is in 4S ingevoerd.
    answer: {kind: 'round4s-fields', hints, explanation: uitleg, oplossingen, fouten, velden},
    features: {
      contentKey: JSON.stringify([variant, inhoud(vraag, herzien)]),
      coverageKey: variant, coverageSignals: signalen, operations: signalen,
      primaryEvidenceEligible: true, steps: fields.length, conceptualComplexity: `t${tier}`, contextComplexity: 1,
    },
    patterns: [],
  };
}
