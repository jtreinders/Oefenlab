// Vragen van Franse teksten door de eeuwen, los van de pagina zodat ze te testen zijn (bronnen/franse-teksten/test.mjs).
import { TEKSTEN, PERIODEN } from './inhoud.js';
export const ROUND_LEN = 10, MASTER = 8, SUPPORT = ['full', 'medium', 'none'];
export const schud = a => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
export const T = Object.fromEntries(TEKSTEN.map(t => [t.id, t]));
// Een los leesteken hoort bij het woord ervoor, een los aanhalingsteken of streepje bij het woord erna.
export const woorden = r => r.replace(/ ([;:!?»])/g, '\u00a0$1').replace(/ \[…\]/g, '\u00a0[…]').replace(/([«–]) /g, '$1\u00a0').split(' ').filter(Boolean);
export const letters = s => s.toLowerCase().replace(/[^\p{L}-]/gu, '').replace(/^-+|-+$/g, '');
const kaalWoord = w => letters(w.replace(/^[^\p{L}]*(?:[a-z]{1,2})’(?=\p{L})/iu, ''));
export const zelfde = (inTekst, woord) => letters(inTekst) === letters(woord) || kaalWoord(inTekst) === letters(woord);
// Volgnummers (over alle alinea's heen) van woorden in de tekst; een rijtje woorden moet op volgorde staan, van achteren gezocht.
export function plek(t, lijst) {
  const alle = t.tekst.flatMap(woorden), uit = []; let i = alle.length - 1;
  for (const w of [...lijst].reverse()) { while (i >= 0 && !zelfde(alle[i], w)) i--; if (i < 0) return null; uit.unshift(i--); }
  return uit;
}
const kies = (lijst, sleutel, gehad) => { const vers = lijst.filter(x => !gehad.has(sleutel(x))), x = schud(vers.length ? vers : lijst)[0]; gehad.add(sleutel(x)); return x; };
const naam = t => `${t.wie}, <i lang="fr">${t.kort || t.werk}</i>`;
const WOORD = TEKSTEN.flatMap(t => t.woorden.map(w => ({ t, w }))), INHOUD = TEKSTEN.flatMap(t => t.vragen.map(v => ({ t, v })));
const zin = (t, w) => { const r = t.tekst.find(x => woorden(x).some(y => zelfde(y, w))); return t.vers ? t.tekst.filter(Boolean).join('<br>') : r; };
const MAAK = {
  woord(gehad) {
    const { t, w } = kies(WOORD, x => x.t.id + x.w[0], gehad), anders = schud([...new Set(WOORD.filter(x => x.w[1] !== w[1]).map(x => x.w[1]))]).slice(0, 3);
    return { type: 'kies', toon: { t: t.id, m: [w[0]] }, vraag: `Wat betekent <span lang="fr">${w[0]}</span> hier?`, groot: `<span lang="fr">${zin(t, w[0])}</span>`, opties: schud([w[1], ...anders]).map(x => [x, x]), antwoord: w[1], hintTekst: t.over, uitleg: `<i lang="fr">${w[0]}</i> betekent hier: <b>${w[1]}</b>.`, samen: `${w[0]} = ${w[1]}` };
  },
  inhoud(gehad) {
    const { t, v } = kies(INHOUD, x => x.v[0] + x.t.id, gehad);
    return { type: 'kies', lees: t.id, toon: { t: t.id }, vraag: v[0], opties: schud(v.slice(1, 4)).map(x => [x, x]), antwoord: v[1], hintTekst: t.over, uitleg: `<b>${v[1]}</b>. ${v[4]}`, samen: `${t.wie}: ${v[1].toLowerCase()}` };
  },
  klik(gehad) {
    const t = kies(TEKSTEN, x => x.id, gehad), g = plek(t, t.klik[1]);
    return { type: 'klik', toon: { t: t.id, goed: g }, vraag: t.klik[0], regels: t.tekst.filter(Boolean).map(woorden), antwoord: g.join(), hintTekst: t.klik[2], uitleg: t.klik[3], samen: `${t.wie}: ${t.klik[1].join(' ')}` };
  },
  tijd(gehad) {
    const t = kies(TEKSTEN, x => x.id, gehad), anders = schud(Object.keys(PERIODEN).filter(p => p !== t.per && !t.niet?.includes(p))).slice(0, 3);
    return { type: 'kies', lees: t.id, anoniem: true, toon: { t: t.id }, vraag: 'Uit welke periode komt deze tekst?', opties: Object.keys(PERIODEN).filter(p => p === t.per || anders.includes(p)).map(p => [p, PERIODEN[p]]), antwoord: t.per, hintTekst: t.tijd, uitleg: `Het is <b>${PERIODEN[t.per]}</b> (${t.jaar}): ${naam(t)}. ${t.tijd}`, samen: `${t.wie}: ${PERIODEN[t.per]}` };
  },
  taal(gehad) {
    const t = kies(TEKSTEN, x => x.id, gehad), anders = schud(TEKSTEN.filter(x => x !== t)).slice(0, 3);
    return { type: 'kies', toon: { t: t.id, m: t.taal[0].split(' ') }, vraag: 'Hoe zeg je dit in modern Frans?', groot: `<span lang="fr">${t.taal[0]}</span>`, opties: schud([t, ...anders]).map(x => [x.id, x.taal[1], 1]), antwoord: t.id, hintTekst: `Het komt uit ${naam(t)} (${t.jaar}).`, uitleg: `<i lang="fr">${t.taal[0]}</i> is nu <b lang="fr">${t.taal[1]}</b>. ${t.taal[2]}`, samen: `${t.taal[0]} → ${t.taal[1]}` };
  }
};
export function maakVraag(soort, gehad = new Set()) { return MAAK[soort === 'mix' ? schud(Object.keys(MAAK))[0] : soort](gehad); }
