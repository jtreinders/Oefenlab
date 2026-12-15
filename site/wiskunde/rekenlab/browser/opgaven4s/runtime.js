// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
import { kandidaten as tijdEnOppervlakte } from './a/index.js';
import { kandidaten as metenEnKans } from './b/index.js';

const makers = new Map([...tijdEnOppervlakte, ...metenEnKans].map(maker => [maker.id, maker]));
const definities = [
  ['rk.m.020', 'Kloktijd lezen en noteren', 'M', ['rk.g.002'],
    ['Hele uren', 'Halve uren', 'Kwartieren', 'Vijfminutenstappen', 'Losse minuten'],
    { aflezen: [1, 0], instellen: [1, 1] }],
  ['rk.m.022', 'Kalender en dienstregeling gebruiken', 'M', ['rk.m.020', 'rk.m.021'],
    ['Kolommen aflezen', 'Dagen en minuten tellen', 'Weekgrens en ritkeuze', 'Maandgrens en middernacht', 'Februari en twee tijdgrenzen'],
    { kalenderlezen: [1, 0], dienstregeling: [1, 1], wachttijd: [2, 1] }],
  ['rk.m.013', 'Oppervlakte van driehoek en parallellogram', 'M', ['rk.m.012', 'rk.m.026'],
    ['Horizontale grondlijn', 'Gedraaide grondlijn', 'Een passende maat', 'Uitwendige hoogte', 'Halve lengtematen'],
    { 'hoogte-herkennen': [1, 0], 'oppervlakte-driehoek': [1, 0], 'oppervlakte-parallellogram': [1, 1] }],
  ['rk.m.014', 'Oppervlakte van samengestelde figuren', 'M', ['rk.m.012', 'rk.g.009'],
    ['Vakjes verdelen', 'Groter rooster', 'Spiegeling', 'Omklappen', 'Rekenen zonder rooster'],
    { 'oppervlakte-ontleden': [1, 0], 'uitsparing-aftrekken': [1, 1] }],
  ['rk.m.017', 'Inhoud van balk en kubus', 'M', ['rk.m.007', 'rk.m.012'],
    ['Eenheidsblokjes', 'Drie richtingen', 'Kubieke decimeters en liter', 'Een maat afleiden', 'Omrekenen uit milliliters'],
    { 'blokjes-tellen': [1, 0], 'inhoud-berekenen': [1, 1], 'inhoud-omzetten': [3, 1], 'maat-terugrekenen': [4, 1] }],
  ['rk.v.019', 'Rekenen met schaalafstanden', 'V', ['rk.v.003', 'rk.m.003'],
    ['Schaal en centimeters', 'Centimeters en meters', 'Schaalbalk', 'Kilometers', 'Lengtefactor en oppervlaktefactor'],
    { 'naar-werkelijkheid': [1, 0], 'naar-kaart': [1, 1], schaalbalk: [3, 0], 'lengte-versus-oppervlakte': [5, 1] }],
  ['rk.m.030', 'Ruimtelijke vormen herkennen', 'M', ['rk.m.025'],
    ['Bekende lichamen', 'Grondvlakken en mantels', 'Rechte ribben en hoekpunten', 'Andere aanzichten', 'Inclusieve categorieën'],
    { 'lichaam-herkennen': [1, 0], 'lichaam-eigenschappen': [1, 1], 'inclusief-classificeren': [5, 0] }],
  ['rk.b.030', 'Waarschijnlijkheid duiden en noteren', 'C', ['rk.v.010'],
    ['Onmogelijk en zeker', 'Vergelijken met de helft', 'Breuk, kommagetal en procent', 'Fijnere kansstappen', 'Gelijkwaardige notaties'],
    { 'kans-duiden': [1, 0], 'kans-als-breuk': [1, 1], kansnotaties: [3, 1] }],
];

export const round4sRows = definities.map(([id, label, module, prerequisites, tiers]) => ({
  id, label, module, prerequisites, tiers, variants: makers.get(id).vormen,
}));
export const round4sIds = [...makers.keys()];
export const round4sPolicies = Object.fromEntries(definities.map(([id, , , , , signalen]) => {
  const variants = makers.get(id).vormen;
  const signals = Object.fromEntries(Object.entries(signalen).map(([key, [tier, index]]) =>
    [key, { minTier: tier, tier, variant: variants[index] }]));
  return [id, { minContents: 4, minStructures: 2, allowedStructures: variants,
    signalPolicy: { minContents: 2, maxAgeDays: 7, requireFreshIssue: true, signals } }];
}));

function inhoud(vraag) {
  const { visual: v } = vraag;
  switch (v.soort) {
    case 'klok': return [v.stand ?? v.digitaal, vraag.prompt];
    case 'tabellen': return [v.start, v.dagen, v.gereed, v.grens, v.gereed === undefined ? null : v.tafels[0].rows];
    case 'hoogte': return v.figuur;
    case 'inkeping': return [v.geheel, v.uitsparing, v.eenheid];
    case 'lagen': return [v.maten, v.eenheid, v.inhoud];
    case 'schaalkaart': return vraag.prompt;
    case 'lichaam': return v.model;
    case 'kanslijn': return [v.uitkomsten.length, v.uitkomsten.filter(item => item === 'Ster').length];
    default: throw Error('Onbekende 4S-weergave');
  }
}

export function makeRound4sQuestion(skillId, tier, variant, trek, herzien) {
  const { vraag, oplossingen, fouten, signalen, hints, uitleg } = makers.get(skillId).make(tier, variant, trek, herzien);
  const { velden, ...weergave } = vraag;
  const fields = velden.map(({ id, label, options, notation, kind }) => ({
    id, label, options, notation, kind: id === 'stand' ? 'klokstand' : options ? 'keuze' : kind === 'choice' ? 'tekst' : 'decimaal',
  }));
  return {
    prompt: vraag.prompt,
    instruction: vraag.visual.soort === 'klok' && variant === 'instellen'
      ? 'Gebruik de uur- en minuutknoppen om de wijzers in te stellen.' : 'Vul de gevraagde velden in.',
    presentation: 'structured-fields',
    data: { round4s: weergave, fields },
    answer: { kind: 'round4s-fields', hints, explanation: uitleg, oplossingen, fouten, velden },
    features: {
      contentKey: JSON.stringify([variant, inhoud(vraag)]),
      coverageKey: variant, coverageSignals: signalen, operations: signalen,
      primaryEvidenceEligible: true, steps: fields.length, conceptualComplexity: `t${tier}`, contextComplexity: 1,
    },
    patterns: [],
  };
}
