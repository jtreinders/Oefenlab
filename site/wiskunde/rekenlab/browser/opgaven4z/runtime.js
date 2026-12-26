// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
import { kandidaten as pakketA } from './a/index.js';
import { kandidaten as pakketB } from './b/index.js';
import uitlegA from './a/uitleg.js';
import uitlegB from './b/uitleg.js';

const makers = new Map([...pakketA, ...pakketB].map(maker => [maker.id, maker]));
export const meetkundeUitleg = { ...uitlegA, ...uitlegB };
export const meetkundeIds = [...makers.keys()];

const definities = [
  ['rk.m.009', 'Temperatuur en temperatuurverschil', [], ['Boven nul', 'Ook onder nul', 'Twee graden per streepje', 'Grotere veranderingen', 'Vijf graden per streepje']],
  ['rk.m.015', 'Afmetingen uit oppervlakte of omtrek', ['rk.m.011', 'rk.m.012'], ['Kleine gehele afmetingen', 'Grotere gehele afmetingen', 'Haast gelijke kandidaten', 'Halve centimeters', 'Halve centimeters en grotere maten']],
  ['rk.m.016', 'Oppervlakte en omtrek vergelijken', ['rk.m.011', 'rk.m.012'], ['Kleine rechthoeken', 'Meer maatcombinaties', 'Grotere rechthoeken', 'Ongelijkere zijden', 'Grotere vergelijkingen']],
  ['rk.m.019', 'Buitenoppervlak van een lichaam', ['rk.m.012'], ['Kubussen en eenvoudige balken', 'Balken en volledige contactvlakken', 'Contactvlak op een deel van de onderbalk', 'Grotere samengestelde balken', 'Ruimer maatbereik']],
  ['rk.m.024', 'Budget: inkomsten en uitgaven', ['rk.m.023'], ['Kleine hele bedragen', 'Grotere hele bedragen', 'Ook eurocenten', 'Meer variatie in geldstromen', 'Grotere begrotingen']],
  ['rk.m.027', 'Hoeken meten en construeren', ['rk.m.026'], ['Tientallen graden vanaf rechts', 'Beide nulrichtingen', 'Streepjes per vijf graden', 'Bijna gestrekte hoeken', 'Ook heel kleine hoeken']],
  ['rk.m.028', 'Hoekrelaties gebruiken', ['rk.m.026'], ['Veelvouden van vijf graden', 'Gestrekte en volle hoeken', 'Graden en een extra hoek rond een punt', 'Resthoeken met een verhouding', 'Resthoeken met een gegeven verschil']],
  ['rk.m.029', 'Cirkeldelen en eigenschappen', ['rk.m.025'], ['Cirkelonderdelen en hele maten', 'Cirkelonderdelen en grotere maten', 'Herkennen en berekenen of omrekenen', 'Straal en diameter in dezelfde eenheid vergelijken', 'Twee diameters berekenen en het verschil bepalen']],
  ['rk.m.039', 'Omtrek en oppervlakte van een cirkel', ['rk.m.029'], ['Gegeven straal, één decimaal', 'Ook gegeven diameter', 'Halve stralen, twee decimalen', 'Grotere diameters', 'Grotere cirkels']],
];

export const meetkundeRows = definities.map(([id, label, prerequisites, tiers]) => ({
  id, module: 'M', label, prerequisites, tiers, variants: makers.get(id).vormen,
}));

export const meetkundePolicies = Object.fromEntries(meetkundeRows.map(({ id, variants }) => [
  id, { minContents: 4, minStructures: 2, allowedStructures: variants },
]));

export function makeMeetkundeQuestion(id, tier, variant, trek, herzien, verdiept) {
  return maakVeldOpgave(makers.get(id), tier, variant, trek, ['rk.m.009', 'rk.m.024'].includes(id) ? 1 : 0, herzien, verdiept);
}

export function maakVeldOpgave(maker, tier, variant, trek, contextComplexity, herzien, verdiept) {
  const { vraag, oplossingen, fouten, signalen, hints, uitleg } = maker.make(tier, variant, trek, herzien, verdiept);
  const fields = vraag.velden.map(({ id, label, options }) => ({
    id, label, options, kind: options ? 'keuze' : 'decimaal',
  }));
  const meetbeeld = vraag.visual && vraag.visual.soort !== 'tabellen' ? vraag.visual : null;
  return {
    prompt: vraag.prompt,
    instruction: 'Vul het antwoord in.',
    presentation: 'structured-fields',
    data: {
      fields,
      ...(meetbeeld ? { meetbeeld } : vraag.visual ? { round4xVisual: vraag.visual } : {}),
    },
    answer: {
      kind: 'round4s-fields', hints: [hints[0], hints[1] ?? vraag.velden[0].feedback, uitleg],
      explanation: uitleg, oplossingen, fouten, velden: vraag.velden,
    },
    features: {
      contentKey: JSON.stringify([vraag.prompt, vraag.visual]),
      coverageKey: variant,
      coverageSignals: signalen,
      operations: signalen,
      steps: fields.length,
      conceptualComplexity: 't' + tier,
      contextComplexity,
    },
    patterns: [],
  };
}
