// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Bouwstenen voor uitgebreide animaties in Rekenen: een geheel snijden, stukken schuiven en tellen.
// Gebruikt door de stappenbeelden (beelden-breuken.js) en de animaties onder de knop (hulp-animaties.js).
// De tekenfuncties staan in beelden.js. Hoe het moet: bronnen/uitleghulp/README.md, Animaties in Rekenen.

export const MAAT = [400, 240];
export const reeks = n => Array.from({length: n}, (_, i) => i);
/** Deel van de overgang waarin nummer i van n aan de beurt is; van en tot begrenzen de hele groep. */
export const beurt = (i, n, van = 0, tot = 1) => { const w = (tot - van) / n; return [van + i * w, van + (i + 1) * w]; };
export const tekst = (id, x, y, t, extra = {}) => ({soort:'tekst', id, x, y, t, vet:true, ...extra});
export const breuk = (id, x, y, teller, noemer, extra = {}) => ({soort:'breuk', id, x, y, teller, noemer, ...extra});

/** Eén stuk i van n uit een geheel op `plek`: een strook {x,y,b,h} of een taart {cx,cy,straal}. op: stukje omhoog of naar buiten. */
export function deel(id, plek, i, n, {op = 0, ...extra} = {}){
 if(plek.straal) return {soort:'taartpunt', id, cx:plek.cx, cy:plek.cy, straal:plek.straal, van:i * 360 / n, tot:(i + 1) * 360 / n, uit:op, kleur:0, ...extra};
 const b = plek.b / n;
 return {soort:'stuk', id, x:plek.x + i * b, y:plek.y - op, b, h:plek.h, kleur:0, ...extra};
}
/** Alle n stukken; f(i) geeft per stuk de extra's (kleur, op, fase, …). */
export const delen = (id, plek, n, f = () => ({})) => reeks(n).map(i => deel(id + i, plek, i, n, f(i)));
/** Snijlijnen om een geheel van `oud` stukken in n stukken te snijden, na elkaar. */
export function sneden(id, plek, n, oud = 1, extra = {}, van = 0, tot = 1){
 const nieuw = reeks(n).filter(i => i % (n / oud) !== 0 || (plek.straal && oud === 1));
 return nieuw.map((i, k) => {
  let lijn;
  if(plek.straal){ const g = i * 2 * Math.PI / n; lijn = {x1:plek.cx, y1:plek.cy, x2:plek.cx + plek.straal * Math.sin(g), y2:plek.cy - plek.straal * Math.cos(g)}; }
  else { const x = plek.x + i * plek.b / n; lijn = {x1:x, y1:plek.y, x2:x, y2:plek.y + plek.h}; }
  return {soort:'snede', id:id + i, ...lijn, nadruk:1, begin:{x2:lijn.x1, y2:lijn.y1, zicht:1}, fase:beurt(k, nieuw.length, van, tot), ...extra};
 });
}
/** Midden van stuk i van n, voor een getal in het stuk. */
export function midden(plek, i, n, op = 0){
 if(plek.straal){ const g = (i + .5) * 2 * Math.PI / n, s = plek.straal * .66 + op; return [plek.cx + s * Math.sin(g), plek.cy - s * Math.cos(g) + 8]; }
 return [plek.x + (i + .5) * plek.b / n, plek.y + plek.h / 2 + 8 - op];
}
/** Telgetallen 1, 2, 3 … die na elkaar in de stukken verschijnen. */
export const tel = (id, plek, n, aantal, {op = 0, van = 0, tot = 1, eerste = 1, nieuw = true} = {}) => reeks(aantal).map(i => {
 const [x, y] = midden(plek, i, n, op);
 return tekst(id + i, x, y, String(i + eerste), nieuw ? {fase:beurt(i, aantal, van, tot)} : {});
});
