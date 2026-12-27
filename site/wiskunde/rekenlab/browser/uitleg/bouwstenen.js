// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Bouwstenen voor uitgebreide animaties in Rekenen: een geheel snijden, stukken schuiven en tellen.
// Gebruikt door de stappenbeelden (beelden-breuken.js) en de animaties onder de knop (hulp-animaties.js).
// De tekenfuncties staan in beelden.js. Hoe het moet: bronnen/uitleghulp/README.md, Animaties in Rekenen.

import {tekenScene, mengScenes} from './beelden.js';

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

/** Een som als losse delen op een rij, zodat ze kunnen schuiven: [[id, tekst, extra], …]. x is het midden. */
export function somrij(delen, {x = 200, y = 44, grootte = 32, ruimte = .42} = {}){
 const breed = t => String(t).length * grootte * .56, gat = grootte * ruimte;
 let nu = x - (delen.reduce((n, [, t]) => n + breed(t), 0) + gat * (delen.length - 1)) / 2;
 return delen.map(([id, t, extra = {}]) => { const b = breed(t), it = tekst(id, nu + b / 2, y, String(t), {grootte, ...extra}); nu += b + gat; return it; });
}
/** Som op een rij met breuken: een deel [id, [teller, noemer], extra] wordt een breuk, elk ander deel gewone tekst. */
export function breuksom(delen, {x = 200, y = 200, grootte = 28, gat = .4} = {}){
 const breed = t => Array.isArray(t) ? Math.max(...t.map(c => String(c).length)) * grootte * .56 + 14 : String(t).length * grootte * .56;
 let nu = x - (delen.reduce((n, [, t]) => n + breed(t), 0) + gat * grootte * (delen.length - 1)) / 2;
 return delen.map(([id, t, extra = {}]) => { const b = breed(t), m = nu + b / 2; nu += b + gat * grootte; return Array.isArray(t) ? breuk(id, m, y, t[0], t[1], {grootte:grootte * .9, ...extra}) : tekst(id, m, y + grootte * .33, String(t), {grootte, ...extra}); });
}
/** Zet de maat van het tekenvel op de eerste scène. */
export const metMaat = (maat, scenes) => { scenes[0].maat = maat; return scenes; };
/** Stippellijn om een groep. */
export const kader = (id, x, y, b, h, extra = {}) => ({soort:'kader', id, x, y, b, h, ...extra});
/** Rechte lijn; laat hem groeien met groei: true. */
export const streep = (id, x1, y1, x2, y2, {groei = false, ...extra} = {}) => ({soort:'snede', id, x1, y1, x2, y2, ...(groei ? {begin:{x2:x1, y2:y1, zicht:1}} : {}), ...extra});
/** Vlakjes achter de getallen in een som: kleur 1, 2 of 3 (LABSTIJL.md §8.5). */
export const V1 = {vlak:1}, V2 = {vlak:2}, V3 = {vlak:3};
export const NADRUK = {nadruk:true};
/** Getallenlijn van min tot max op hoogte y: {pos, items}. per: om de hoeveel een getal; kort: om de hoeveel een streepje. */
export function getallenlijn({x = 24, b = 352, y = 140, min = 0, max = 10, per = 1, kort = 1, grootte = 18, schrijf = v => String(Math.round(v * 1000) / 1000).replace('-', '−').replace('.', ',')} = {}){
 const pos = v => x + (v - min) / (max - min) * b, uit = [streep('as', x - 8, y, x + b + 8, y)];
 const n = Math.round((max - min) / kort), m = Math.round(per / kort), nul = Math.round(-min / kort);
 for(let i = 0; i <= n; i++){ const v = min + i * kort, groot = (i - nul) % m === 0; uit.push(streep('as-' + i, pos(v), y - (groot ? 9 : 5), pos(v), y + (groot ? 9 : 5))); if(groot) uit.push(tekst('asl-' + i, pos(v), y + 30, schrijf(v), {grootte, vet:false})); }
 return {pos, items:uit, y};
}

/** Grafiek met assen: {X, Y, items, punt, lijn}. X(v) en Y(v) geven de plek op het vel; de rest staat bij `grafiek` in beelden.js. */
export function assenstelsel({x = 50, y = 24, b = 300, h = 150, minx = 0, maxx = 10, miny = 0, maxy = 10, id = 'as', ...rest} = {}){
 const X = v => x + (v - minx) / (maxx - minx) * b, Y = v => y + h - (v - miny) / (maxy - miny) * h;
 return {X, Y, items:[{soort:'grafiek', id, x, y, b, h, minx, maxx, miny, maxy, letter:16, ...rest}],
  punt:(pid, px, py, extra = {}) => stip(pid, X(px), Y(py), {straal:7, ...extra}),
  lijn:(lid, [ax, ay], [bx, by], {groei = false, ...extra} = {}) => ({soort:'lijn', id:lid, x1:X(ax), y1:Y(ay), x2:X(bx), y2:Y(by), ...(groei ? {begin:{x2:X(ax), y2:Y(ay), zicht:1}} : {}), ...extra})};
}
/** Tabel van losse cellen: rijen = [[kop, w1, w2, …], …]. f(rij, kolom) geeft per cel de extra's (kleur, tint, fase). */
export function tabel(id, x, y, rijen, {kop = 44, cel = 48, h = 34, letter = 18, f = () => ({})} = {}){
 return rijen.flatMap((rij, r) => rij.map((t, k) => ({soort:'stuk', id:`${id}${r}-${k}`, x:x + (k ? kop + (k - 1) * cel : 0), y:y + r * h, b:k ? cel : kop, h, lijn:1.5, kleur:k ? 0 : .35, t:String(t), letter, ...f(r, k)})));
}

/** Een fiche op (x, y). */
export const stip = (id, x, y, extra = {}) => ({soort:'fiche', id, x, y, straal:9, kleur:1, ...extra});

/** Klok met middelpunt (cx, cy): uren in kleur 1, minuten in kleur 2. */
export function klok(cx, cy, r, uur, min){
 const p = (g, l) => [cx + l * Math.sin(g * Math.PI / 180), cy - l * Math.cos(g * Math.PI / 180)], wijzer = (id, g, l, extra) => { const [x2, y2] = p(g, l); return {soort:'lijn', id, x1:cx, y1:cy, x2, y2, ...extra}; };
 return [{soort:'cirkel', id:'klk', cx, cy, straal:r, vul:false}, ...reeks(12).map(i => { const [x, y] = p((i + 1) * 30, r - 15); return tekst('klk' + (i + 1), x, y + 6, String(i + 1), {grootte:17, vet:false}); }),
  wijzer('klku', (uur % 12) * 30 + min / 2, r * .48, {dik:7}), wijzer('klkm', min * 6, r * .7, {dik:5, tint:2}), stip('klkp', cx, cy, {straal:4})];
}

/** Balk in scheve projectie, x y = hoek linksonder voor. d: hoe ver hij naar achteren loopt. Drie vlakken met de ids <id>v, <id>b en <id>z. */
export function doos(id, x, y, l, h, d, {tint = 1, kleur = [.75, .35, .55], vlak = {}, ...extra} = {}){
 const a = d * .55, o = d * .45, v = (naam, punten, k) => ({soort:'veelhoek', id:id + naam, punten, kleur:kleur[k], tint, ...extra, ...vlak[naam]});
 return [v('v', [[x, y], [x + l, y], [x + l, y - h], [x, y - h]], 0), v('b', [[x, y - h], [x + l, y - h], [x + l + a, y - h - o], [x + a, y - h - o]], 1), v('z', [[x + l, y], [x + l + a, y - o], [x + l + a, y - h - o], [x + l, y - h]], 2)];
}
/** Ovaal als veelhoek: grondvlak van een cilinder, kegel of bol. */
export const ovaal = (id, cx, cy, rx, ry, extra = {}) => ({soort:'veelhoek', id, punten:reeks(48).map(i => [cx + rx * Math.cos(i * Math.PI / 24), cy + ry * Math.sin(i * Math.PI / 24)]), kleur:.35, ...extra});

// ---- animatie onder de knop ----
const STAP = 4200;       // ms per scène
const STIL = .5;         // eerste deel van een scène staat het beeld stil, daarna volgt de overgang

/** Maakt van scènes [{tekst, items}] een animatie voor UitlegHulp. Fase k toont precies scène k. */
export function animatie(naam, scenes, {maat = MAAT, stap = STAP} = {}){
 const n = scenes.length;
 return {duur:(n - 1) * stap, fasen:n, naam, scenes, teken(t){
  const p = Math.max(0, Math.min(1, t)) * (n - 1), i = Math.min(n - 1, Math.floor(p + 1e-9)), f = Math.max(0, p - i);
  const bezig = i < n - 1 && f > STIL, q = bezig ? (f - STIL) / (1 - STIL) : 0;
  const zacht = q < .5 ? 2 * q * q : 1 - Math.pow(-2 * q + 2, 2) / 2;
  return {
   svg:`<svg viewBox="0 0 ${maat.join(' ')}" aria-hidden="true">${tekenScene(bezig ? mengScenes(scenes[i], scenes[i + 1], zacht) : scenes[i])}</svg>`,
   tekst:scenes[bezig ? i + 1 : i].tekst
  };
 }};
}

// ---- honderdveld: 10 bij 10 hokjes, in vier kwarten van 25 ----
export const VELD = {x:16, y:18, cel:19};
/** Plek van hokje k (0-99). Hokje 0-24 is het eerste kwart, 25-49 het tweede, … gat: ruimte tussen de kwarten. */
export function hokje(k, gat = 0, veld = VELD){
 const q = Math.floor(k / 25), n = k % 25;
 return {x:veld.x + (q % 2) * (5 * veld.cel + gat) + (n % 5) * veld.cel, y:veld.y + (q > 1 ? 1 : 0) * (5 * veld.cel + gat) + Math.floor(n / 5) * veld.cel, b:veld.cel, h:veld.cel};
}
/** Hokjes van tot (niet meegerekend) tot; f(k) geeft per hokje de extra's. */
export const hokjes = (f = () => ({}), {van = 0, tot = 100, gat = 0} = {}) => reeks(tot - van).map(i => ({soort:'stuk', id:'h' + (van + i), ...hokje(van + i, gat), lijn:1, kleur:0, ...f(van + i)}));
