/* Bouwstenen voor de animaties onder de hulpknoppen van Reactiesnelheid, Chemisch rekenen, Zuren en basen en Titreren (issue #2276).
   Bouwt op uitlegbeeld.js: elke functie geeft scènes of registreert een animatie onder een eigen naam. Geen DOM.
   Getest met: node --test bronnen/tests/uitleghulp-ronde-14.test.mjs */
import './uitlegbeeld.js';
export const { maak, zet, INKT, KLEUR } = globalThis.UitlegBeeld;
export const rij = (n, f) => Object.fromEntries(Array.from({ length: n }, (_, i) => f(i)));
export const T = (x, y, t, m = 17, extra = {}) => ['tekst', x, y, { t, m, ...extra }];
export const bol = (x, y, r, k, t, extra = {}) => ['bol', x, y, { r, k, ...(t ? { t } : {}), ...extra }];
export const blok = (x, y, b, h, k, t, extra = {}) => ['blok', x, y, { b, h, k, ...(t ? { t } : {}), ...extra }];
export const teken = (naam, titel, hoog, scenes, soorten = {}, achter = '') => zet(naam, maak({ naam: titel, hoog, soorten, achter, scenes: scenes.map(([tekst, items]) => ({ tekst, items })) }));
/* Atoomkleuren volgens LABSTIJL §8.2. */
export const ATOOM = { H: '#ffffff', O: '#ef6a6a', N: '#7aa3d8', Cl: '#8fd07a', rest: '#c4b5fd' };

/* Ballen over een hek: de hoogte van een worp staat voor de energie van een botsing, het hek voor de energie die minstens nodig is.
   beelden: [zin, fase ('grond', 'top' of 'neer'), hoogte van het hek, hoogtes van de worpen, onderschrift]. */
export const WORPEN = [20, 32, 40, 46, 54, 62, 84, 104], HARDER = WORPEN.map(h => Math.round(h * 1.45));
export const over = (hek, worpen) => worpen.filter(h => h > hek).length;
export function hekAnimatie(naam, titel, beelden) {
  const G = 178, plek = (i, fase, hek, h) => fase === 'grond' ? [18 + 19 * i, G - 8] : fase === 'top' ? [18 + 19 * i, G - 8 - h] : h > hek ? [212 + 18 * i, G - 8] : [18 + 19 * i, G - 8];
  return teken(naam, titel, 214, beelden.map(([tekst, fase, hek, worpen, onder]) => [tekst, {
    grond: ['lijn', 8, G, { dx: 344, dy: 0, d: 3 }], hek: ['hek', 184, G, { h: hek }],
    ...rij(8, i => ['b' + i, bol(...plek(i, fase, hek, worpen[i]), 8, worpen[i] > hek && fase !== 'grond' ? 2 : 1)]), u: T(180, 206, onder, 16) }]),
  { hek: r => `<rect x="-5" y="${(-r.h - 8).toFixed(1)}" width="10" height="${(r.h + 8).toFixed(1)}" fill="#8a5a00" stroke="${INKT}" stroke-width="1.5"/>` });
}

/* Een glas met deeltjes: water erbij verandert het aantal niet. v is de hoogte van de vloeistof in px. */
export const GLAS = { glas: r => `<rect x="${-r.w / 2}" y="${(-r.v).toFixed(1)}" width="${r.w}" height="${r.v.toFixed(1)}" fill="${r.kleur || '#dcecfb'}"/><path d="M${-r.w / 2} -140V0H${r.w / 2}V-140" fill="none" stroke="${INKT}" stroke-width="3"/>` };
export function inGlas(x, y, v, n, k, t, { w = 150, id = 'p', r = 12, per = 4 } = {}) {
  const rijen = Math.ceil(n / per); return rij(n, i => [id + i, bol(x - w / 2 + w * (i % per + .5) / per, y - v * (Math.floor(i / per) + .5) / rijen, r, k, t, { m: 14 })]);
}

/* Gooien en vangen: het zuur geeft een H⁺ (de bal) aan de base. `ballen` is 1 of 2; `links` en `rechts`: de naam mét en zonder bal, en zonder en mét bal. */
export function vangAnimatie(naam, titel, zinnen, { ballen = 1, links = ['zuur', 'zuur'], rechts = ['base', 'base'] } = {}) {
  const G = 150, man = (x, k, op) => ['man', x, G, { k, op }], B = (i, p) => p === 0 ? bol(ballen > 1 ? 50 + 60 * i : 80, 52, 15, 'wit', 'H⁺', { m: 14 }) : p === 1 ? bol(160 + 44 * i, 26 + 10 * i, 15, 'wit', 'H⁺', { m: 14 }) : bol(ballen > 1 ? 250 + 60 * i : 280, 52, 15, 'wit', 'H⁺', { m: 14 });
  const mensen = ballen > 1 ? { a0: man(50, 1, 1), a1: man(110, 1, 1), b: man(280, 4, 1) } : { a0: man(80, 1, 1), b: man(280, 4, 1) };
  return teken(naam, titel, 202, zinnen.map(([tekst, p]) => [tekst, { grond: ['lijn', 20, G, { dx: 320, dy: 0, d: 3 }], ...mensen, ...rij(ballen, i => ['h' + i, B(i, p)]), l: T(80, 182, links[p ? 1 : 0], 16), r: T(280, 182, rechts[p === 2 ? 1 : 0], 16) }]),
    { man: r => `<path d="M-10 0L0 -34L10 0M0 -34V-62M-26 -84L0 -56L26 -84" fill="none" stroke="${INKT}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cy="-73" r="11" fill="${KLEUR[r.k]}" stroke="${INKT}" stroke-width="2"/>` });
}

/* Paren vormen: z keer H⁺ en b keer OH⁻. Elk paar wordt water; wat geen paar heeft, blijft over. beelden: [zin, aantal OH⁻, onderschrift]. */
export function parenAnimatie(naam, titel, z, beelden, zuur = 'H⁺') {
  const X = i => 180 + (i - (z - 1) / 2) * (z > 5 ? 56 : 64), r = zuur.length > 2 ? 23 : 19;
  return teken(naam, titel, 196, beelden.map(([tekst, b, onder]) => [tekst, { ...rij(z, i => ['h' + i, bol(X(i), i < b ? 84 : 52, r, 'wit', zuur, { m: 14 })]), ...rij(b, i => ['o' + i, bol(X(i), 84 + r + 19, 21, ATOOM.O, 'OH⁻', { m: 14 })]), ...rij(b, i => ['w' + i, T(X(i), 168, zuur.length > 2 ? '2 H₂O' : 'H₂O', 14)]), u: T(180, 190, onder, 16) }]));
}

/* n knikkers in een rooster; de laatste `weg` zijn doorzichtig. Eén tekening, geen n losse dingen. */
export const KNIKKERS = { knikkers: r => { const s = r.stap, weg = Math.round(r.weg); let d = '', e = ''; for (let i = 0; i < r.n; i++) { const c = `M${(i % r.per) * s - s * .36} ${Math.floor(i / r.per) * s}a${s * .36} ${s * .36} 0 1 0 ${s * .72} 0a${s * .36} ${s * .36} 0 1 0 ${-s * .72} 0`; if (i >= r.n - weg) e += c; else d += c; } return `<path data-vol="${r.n - weg}" d="${d}" fill="${KLEUR[1]}" stroke="${INKT}" stroke-width=".7"/><path d="${e}" fill="${KLEUR[2]}" stroke="#b3261e" stroke-width="2"/>`; } };
