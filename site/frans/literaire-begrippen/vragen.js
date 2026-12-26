// Vragen van Literaire begrippen, los van de pagina zodat ze te testen zijn (bronnen/literaire-begrippen/test.mjs).
import { TEKSTEN, BEGRIPPEN, GREPEN, KLIK, VERTEL } from './inhoud.js';
export const ROUND_LEN = 10, MASTER = 8, SUPPORT = ['full', 'medium', 'none'];
export const schud = a => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
export const B = Object.fromEntries(BEGRIPPEN.map(b => [b.id, b]));
// Een los leesteken (Franse spatie vóór ; ! ? :) hoort bij het woord ervoor.
export const woorden = regel => regel.replace(/ ([;:!?])/g, '\u00a0$1').split(' ');
// Rijmletters zijn vrij te kiezen zolang gelijk gelijk blijft: BAAB is hetzelfde schema als ABBA.
export const gelijkrijm = s => { const m = {}; let n = 0; return [...s].map(c => m[c] ??= 'ABCDEFG'[n++]).join(''); };
const stuk = (t, van, n) => ({ t, regels: Array.from({ length: n }, (_, i) => van + i), schema: gelijkrijm(TEKSTEN[t].rijm.slice(van, van + n)) });
export const RIJM = [stuk('hugo', 0, 4), stuk('verlaine', 0, 4), stuk('baudelaire', 0, 4), stuk('fontaine', 0, 4), stuk('phedre', 0, 4), stuk('bellay', 0, 4), stuk('bellay', 4, 4), stuk('bellay', 8, 6)];
const SOORT = { AABB: 'plates', ABAB: 'croisees', ABBA: 'embrassees' };
const kies = (lijst, sleutel, gehad) => { const vers = lijst.filter(x => !gehad.has(sleutel(x))); const x = schud(vers.length ? vers : lijst)[0]; gehad.add(sleutel(x)); return x; };
const naam = b => `${b.nl} (<i lang="fr">${b.fr}</i>)`;
const regelTekst = r => `<span lang="fr">${r.regels.map(i => TEKSTEN[r.t].regels[i]).join('<br>')}</span>`;
const van = t => `${TEKSTEN[t].wie}, <i lang="fr">${TEKSTEN[t].werk}</i>`;
const MAAK = {
  rijm(gehad) {
    const [r, soort] = kies(RIJM.flatMap(r => [[r, 0], ...(SOORT[r.schema] ? [[r, 1]] : [])]), x => x[0].t + x[0].regels[0] + x[1], gehad), eind = r.regels.map(i => woorden(TEKSTEN[r.t].regels[i]).at(-1).replace(/[\s\u00a0.,;:!?]+$/, ''));
    if (soort) { const b = B[SOORT[r.schema]]; return { type: 'kies', begrip: b.id, toon: { t: r.t, regels: r.regels, letters: true }, vraag: 'Hoe heet dit rijm?', groot: regelTekst(r), opties: schud(Object.values(SOORT)).map(x => [x, B[x].nl]), antwoord: b.id, hintTekst: `De laatste woorden zijn: <span lang="fr">${eind.join(', ')}</span>.`, uitleg: `Het schema is <b>${r.schema}</b>: ${naam(b)}. ${b.def}`, samen: `rijm bij ${TEKSTEN[r.t].wie}: ${b.nl}` }; }
    return { type: 'rijm', toon: { t: r.t, regels: r.regels, letters: true }, vraag: 'Geef elke regel een rijmletter.', regels: r.regels.map(i => TEKSTEN[r.t].regels[i]), antwoord: r.schema, hintTekst: 'Zeg de laatste woorden hardop. Een nieuwe klank krijgt een nieuwe letter.', uitleg: `Het rijmschema is <b>${r.schema}</b>. De rijmwoorden: <span lang="fr">${eind.join(', ')}</span>.`, samen: `rijmschema bij ${TEKSTEN[r.t].wie}: ${r.schema}` };
  },
  grepen(gehad) {
    const g = kies(GREPEN, x => x[0] + x[1], gehad), n = g[2].split('-').length;
    return { type: 'kies', toon: { t: g[0], regels: [g[1]], grepen: g[2] }, vraag: 'Hoeveel lettergrepen heeft deze versregel?', groot: `<span lang="fr">${TEKSTEN[g[0]].regels[g[1]]}</span>`, opties: [6, 8, 10, 12].map(x => [String(x), String(x)]), antwoord: String(n), hintTekst: 'Een stomme e telt mee vóór een medeklinker. Hij telt niet mee vóór een klinker en niet aan het eind van de regel.', uitleg: `Het zijn er <b>${n}</b>: <span lang="fr">${g[2].replace(/-/g, ' · ')}</span>.${n === 12 ? ' Dit is een alexandrijn.' : ''}`, samen: `lettergrepen bij ${TEKSTEN[g[0]].wie}: ${n}` };
  },
  klik(gehad) {
    const k = kies(KLIK, x => KLIK.indexOf(x), gehad);
    return { type: 'klik', begrip: k[0], toon: { t: k[1], regels: k[2], goed: k[4] }, vraag: k[3], regels: k[2].map(i => woorden(TEKSTEN[k[1]].regels[i])), antwoord: [...k[4]].sort((a, b) => a - b).join(), hintTekst: k[5], uitleg: k[6], samen: `${B[k[0]].nl} bij ${TEKSTEN[k[1]].wie}` };
  },
  vertel(gehad) {
    const v = kies(VERTEL, x => x[1], gehad);
    return { type: 'kies', begrip: v[0], toon: { eigen: [v[1], v[2]] }, vraag: 'Welk perspectief is dit?', groot: `<span lang="fr">${v[1]}</span>`, opties: ['ikverteller', 'intern', 'alwetend', 'extern'].map(x => [x, B[x].nl]), antwoord: v[0], hintTekst: `Vertaling: ${v[2]}`, uitleg: `Dit is een <b>${B[v[0]].nl}</b>. ${v[3]}`, samen: `perspectief: ${B[v[0]].nl}` };
  },
  term(gehad) {
    const b = kies(BEGRIPPEN, x => x.id, gehad), anders = schud(BEGRIPPEN.filter(x => x.g === b.g && x !== b)).slice(0, 3);
    return { type: 'kies', begrip: b.id, toon: { begrip: b.id }, vraag: 'Welk begrip hoort hierbij?', groot: b.def, opties: schud([b, ...anders]).map(x => [x.id, x.fr, 1]), antwoord: b.id, hintTekst: `In het Nederlands heet het: ${b.nl}.`, uitleg: `Het is ${naam(b)}. ${b.bij}`, samen: b.fr, audio: b.id };
  }
};
export function maakVraag(soort, gehad = new Set()) { return MAAK[soort === 'mix' ? schud(Object.keys(MAAK))[0] : soort](gehad); }
export { van };
