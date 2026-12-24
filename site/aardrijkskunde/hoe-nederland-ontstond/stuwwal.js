// Doorsnede: landijs duwt vlakke lagen op tot een stuwwal. p loopt van 0 (vlakke lagen) via 0,6 (ijs op zijn verst) naar 1 (gesmolten).
// Schematisch en in de hoogte uitgerekt; het beeld laat het principe zien, geen gemeten heuvel.
import { INKT, WATER, stip, toeval, tekst } from '../beweging.js';
const LAGEN = ['#e2c27a', '#b98f62', '#d8b06a', '#8f9a86', '#c9a05c'], DIK = 32, VLAK = 262, BREED = 290;
const klem = x => Math.max(0, Math.min(1, x)), glad = x => { x = klem(x); return x * x * (3 - 2 * x); }, f1 = v => v.toFixed(1);
/** Stand van de tekening bij tijd p: ijsfront, diepte van het dal, hoogte van de heuvel en helling van de schollen. */
export function stand(p) {
  const duw = glad(p / .6), smelt = glad((p - .62) / .36), front = -70 + 400 * duw;
  return { duw, smelt, front, dal: 78 * duw, hoogte: 116 * duw, helling: 38 * duw, ijs: 190 * (1 - smelt), rand: front + 14 - 260 * smelt };
}
/** Hoogte van de grond (y in het beeld) op plek x; de heuvel is steiler aan de kant van het ijs. */
export function maaiveld(x, p) {
  const s = stand(p), u = (x - s.front + 40) / BREED, vlak = VLAK + s.dal * glad((s.front + 40 - x) / 170);
  return u > 0 && u < 1 ? vlak - s.hoogte * Math.sin(Math.PI * u ** .8) ** 1.15 : vlak;
}
export function stuwwal(p, t) {
  const { duw, smelt, front, dal, hoogte, helling, ijs, rand } = stand(p), bodem = VLAK + dal;
  let s = `<defs><clipPath id="stuwheuvel"><path d="M${Array.from({ length: 59 }, (_, i) => { const x = front - 40 + i * 5; return f1(x) + ' ' + f1(maaiveld(x, p)); }).join('L')}Q${f1(front + 150)} ${f1(VLAK + 170)} ${f1(front - 40)} ${f1(maaiveld(front - 40, p))}Z"/></clipPath></defs><rect width="900" height="430" fill="#dcebf5"/>`;
  if (smelt > .25) s += `<rect x="0" y="${f1(bodem - 26)}" width="${f1(Math.max(0, front + 20))}" height="60" fill="${WATER}" opacity="${klem((smelt - .25) / .4).toFixed(2)}"/>`;
  // Het ijs: een dikke massa die naar rechts stroomt en later dunner wordt. De grond wordt eroverheen getekend.
  if (ijs > 4 && rand > -60) {
    s += `<path d="M-4 ${f1(bodem - ijs - 50 * (1 - smelt))}C${f1(rand * .5)} ${f1(bodem - ijs - 40 * (1 - smelt))} ${f1(rand - 20)} ${f1(bodem - ijs * .8)} ${f1(rand + 16)} ${f1(bodem - ijs * .2)}V${f1(bodem + 40)}H-4Z" fill="#eef7fc" stroke="#6b9fbe" stroke-width="3"/>`;
    for (let i = 0; i < 16; i++) { const u = (t * .05 * (p > .05 && p < .62 ? 1 : .15) + toeval(i, 2)) % 1, x = u * (rand - 50), y = bodem - 12 - toeval(i, 4) * ijs * .6; if (x > 6) s += toeval(i, 5) > .55 ? stip(x, y, 4.5, '#7a6a58') : `<path d="M${f1(x)} ${f1(y)}h22" stroke="#b7d6e6" stroke-width="3" stroke-linecap="round"/>`; }
    if (p > .04 && p < .62 && rand > 150) s += `<path d="M${f1(rand - 142)} ${f1(bodem - ijs * .42)}h92m-18 -13l19 13l-19 13" fill="none" stroke="#b3261e" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`;
    if (rand > 120) s += tekst(24, bodem - ijs * .8, 'landijs', { m: 25 });
  }
  // Vlakke lagen; links zakt de grond onder het ijs weg.
  const laag = (x, k) => VLAK + k * DIK + dal * glad((front + 40 - x) / 170) * (1 - k * .13);
  LAGEN.forEach((kleur, k) => { s += `<path d="M${Array.from({ length: 46 }, (_, i) => f1(i * 20) + ' ' + f1(laag(i * 20, k))).join('L')}V430H0Z" fill="${kleur}" stroke="${INKT}" stroke-opacity=".35" stroke-width="1.5"/>`; });
  // Opgeduwde schollen: elk heeft dezelfde lagen, maar ze hellen naar het ijs toe en liggen als dakpannen tegen elkaar.
  if (duw > .04) {
    const tan = Math.tan(helling * Math.PI / 180), D = 17, S = D * LAGEN.length; let g = '';
    for (let i = -4; i < 6; i++) { LAGEN.forEach((kleur, k) => { const y = VLAK - 40 + i * S + k * D, l = front - 60, r = front + 270; g += `<path d="M${f1(l)} ${f1(y + tan * 165)}L${f1(r)} ${f1(y - tan * 165)}v${D + .8}L${f1(l)} ${f1(y + D + .8 + tan * 165)}Z" fill="${kleur}"/>`; }); const y = VLAK - 40 + i * S; g += `<path d="M${f1(front - 60)} ${f1(y + tan * 165)}L${f1(front + 270)} ${f1(y - tan * 165)}" stroke="${INKT}" stroke-width="3"/>`; }
    s += `<g clip-path="url(#stuwheuvel)">${g}</g><path d="M${Array.from({ length: 59 }, (_, i) => { const x = front - 40 + i * 5; return f1(x) + ' ' + f1(maaiveld(x, p)); }).join('L')}" fill="none" stroke="${INKT}" stroke-width="2.5"/>`;
  }
  // Na het ijs groeit er bos op de heuvel.
  if (smelt > .7) { s += `<g opacity="${klem((smelt - .7) / .3).toFixed(2)}">`; for (let i = 0; i < 9; i++) { const x = front + 14 + i * 24, y = maaiveld(x, p); s += `<path d="M${f1(x)} ${f1(y + 2)}v-13" stroke="#5a3f28" stroke-width="4"/><circle cx="${f1(x)}" cy="${f1(y - 19)}" r="${f1(9 + toeval(i, 1) * 4)}" fill="#4f7d3a" stroke="${INKT}" stroke-width="1.5"/>`; } s += '</g>'; }
  if (duw < .15) s += tekst(560, VLAK - 14, 'vlakke lagen', { a: 'middle', m: 23 });
  if (duw > .85) s += tekst(front + 90, VLAK - hoogte - (smelt > .7 ? 44 : 16), smelt > .7 ? 'stuwwal' : 'opgeduwde grond', { a: 'middle', m: 25 });
  if (smelt > .8) s += tekst(24, bodem - 40, 'laag dal', { m: 23 });
  return s + tekst(884, 418, 'lagen van zand, grind en klei', { a: 'end', m: 21 });
}
