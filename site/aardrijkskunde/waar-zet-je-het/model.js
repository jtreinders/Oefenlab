// Waar zet je het neer? Spelregels. Opbrengst per GW: zelfde afgeronde waarden als in Energietransitie. Kosten zijn afgeronde aannames.
import { VAKKEN } from './kaart.js';
export const V = VAKKEN.map(([c, r, t, naam], i) => ({ i, c, r, t, naam, x: 21 * (c + (r % 2 ? .5 : 0)), y: 21 * .866 * r }));
V.forEach(v => { v.buur = V.filter(q => q !== v && Math.hypot(q.x - v.x, q.y - v.y) < 23); });
const land = v => 'lnshk'.includes(v.t);
export const BOUW = {
  zee: { naam: 'Windpark op zee', twh: 4, euro: 3.5, gw: 1, op: 'z' }, molen: { naam: 'Windmolens op land', twh: 1.25, euro: .7, gw: .5, op: 'lnwk' },
  zon: { naam: 'Zonnepark', twh: .9, euro: .7, gw: 1, op: 'lnwk' }, dak: { naam: 'Zon op daken', twh: .9, euro: 1, gw: 1, op: 's' }, kern: { naam: 'Kerncentrale', twh: 11.7, euro: 14, gw: 1.5, op: 'h' }
};
export const MENSEN = { dorp: { naam: 'Bewoner', start: 74 }, visser: { naam: 'Visser', start: 80 }, boer: { naam: 'Boerin', start: 74 }, natuur: { naam: 'Boswachter', start: 68 }, fabriek: { naam: 'Fabriek', start: 28 }, student: { naam: 'Student', start: 26 } };
export const MID = Object.keys(MENSEN), DOEL = { vmbo: { twh: 35, euro: 38, min: 40 }, hv: { twh: 42, euro: 40, min: 45 } };
export function mag(b, v) { // null als het mag, anders de reden
  if (BOUW[b].op.includes(v.t)) return b === 'kern' && !['Borssele', 'Maasvlakte', 'Eemshaven'].includes(v.naam) ? 'Hier is geen plek bekeken voor een grote kerncentrale. Zoek een haven aan zee met veel koelwater.' : null;
  if (v.t === 'v') return 'Hier varen grote schepen. In een vaarroute mag je niet bouwen.'; if (v.t === 'd') return 'De Waddenzee is werelderfgoed. Hier mag je niet bouwen.';
  return { zee: 'Een windpark op zee hoort in de Noordzee.', molen: v.t === 'z' ? 'Dit zijn molens voor op land.' : 'Te dicht op huizen. Zoek een leeg vak.', zon: v.t === 'z' ? 'De golven zijn hier te hoog voor een zonnepark.' : 'Hier is geen ruimte. Leg ze op de daken!', dak: 'Zoek een stad met veel daken.', kern: 'Een kerncentrale heeft veel koelwater nodig. Zoek een haven aan zee.' }[b];
}
// wat elk bouwwerk met de mensen doet
export function effect(b, v, staat) {
  const st = v.buur.filter(q => q.t === 's').length, kust = v.t === 'z' && v.buur.some(land), naast = v.buur.some(q => staat[q.i] === b), e = {};
  if (b === 'zee') { e.visser = naast ? -5 : -8; e.natuur = -2; if (kust) e.dorp = -8; }
  if (b === 'molen') { e.dorp = v.t === 'w' ? -2 : -6 - 4 * st; if (v.t === 'l') e.boer = 3; e.natuur = v.t === 'n' ? -24 : v.t === 'w' ? -7 : -1; if (v.t === 'w') e.visser = -4; }
  if (b === 'zon') { if (v.t !== 'w') { e.boer = -9; e.dorp = -2; } else e.visser = -5; e.natuur = v.t === 'n' ? -20 : -2; }
  if (b === 'dak') e.dorp = 3;
  if (b === 'kern') { e.dorp = -16; e.natuur = -4; e.fabriek = 14; e.student = -8; }
  return e;
}
export function stand(staat) {
  let twh = 0, euro = 0; const m = Object.fromEntries(MID.map(i => [i, MENSEN[i].start]));
  for (const [i, b] of Object.entries(staat)) { twh += BOUW[b].twh; euro += BOUW[b].euro; for (const [k, d] of Object.entries(effect(b, V[i], staat))) m[k] += d; }
  m.fabriek += twh * .75; m.student += twh * 1.1; m.natuur += twh * .15; const ruw = { ...m }; for (const k of MID) m[k] = Math.max(0, Math.min(100, m[k])); return { twh, euro, m, ruw };
}
export const WEER = [{ id: 'storm', kop: 'Storm op zee', wind: .9, zon: .1 }, { id: 'zomer', kop: 'Zomerse middag', wind: .12, zon: .75 }, { id: 'donker', kop: 'Donker en windstil', wind: .05, zon: .02 }];
export function dekking(staat, w, twh) { let gw = 0; for (const b of Object.values(staat)) gw += BOUW[b].gw * (b === 'kern' ? .95 : b === 'zee' || b === 'molen' ? w.wind : w.zon); return gw / (twh / 8.76); }
