/* Hulpknoppen ronde 8 (issue #2275): de animaties en elk getal in de hulpteksten van Enzymen, Poolvorm en Euler,
   Vergelijkingen met complexe oplossingen, Stereochemie, Conformaties en Substitutie en eliminatie. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import * as KAS from '../../site/scheikunde/enzymen/kassas.js';
import * as PAS from '../../site/scheikunde/enzymen/bergpas.js';
import * as GLAS from '../../site/hoger-onderwijs/stereolab/glasplaat.js';
import * as LANGS from '../../site/hoger-onderwijs/conformaties/langs-de-binding.js';
import * as PARA from '../../site/hoger-onderwijs/reactiemechanismen/paraplu.js';
import * as POORT from '../../site/hoger-onderwijs/reactiemechanismen/poortjes.js';
import * as CONF from '../../site/hoger-onderwijs/conformaties/kern.js';
import * as MECH from '../../site/hoger-onderwijs/reactiemechanismen/kern.js';
import { MOLECULEN } from '../../site/hoger-onderwijs/stereolab/kern.js';
import { HULP as H_CONF } from '../../site/hoger-onderwijs/conformaties/uitleghulp.js';
import { HULP as H_STEREO } from '../../site/hoger-onderwijs/stereolab/uitleghulp.js';
import { HULP as H_MECH } from '../../site/hoger-onderwijs/reactiemechanismen/uitleghulp.js';
import { HULP as H_ENZ } from '../../site/scheikunde/enzymen/uitleghulp.js';
import { keur, lees, tel, tijden } from './animatie-keuring.mjs';

['uitlegbeeld.js', 'uitlegvlak.js'].forEach(p => (0, eval)(readFileSync(new URL(`../../site/wiskunde/${p}`, import.meta.url), 'utf8')));   // tekenhulp van de andere animaties in hulp.js
const bron = (lab, wat) => new Function(readFileSync(new URL(`../wiskundelab/labs/${lab}/hulp.js`, import.meta.url), 'utf8') + `;return {HULP,${wat}};`)();
const { HULP: H_POOL, POOLANIM } = bron('poolvorm-euler', 'POOLANIM'), { HULP: H_VERG, LOSLATEN } = bron('complexe-vergelijkingen', 'LOSLATEN');
const los = o => ({ FASEN: o.FASEN, teksten: () => o.teksten(), beeld: t => o.beeld(t) });
const plat = h => h.replace(/<br>/g, ' ').replace(/<\/?su[bp]>/g, '').replace(/<[^>]+>/g, '');
const staat = (hulp, id, k, ...stukken) => stukken.forEach(s => assert.ok(plat(hulp[id][k]).includes(s), `${id} ${k}: "${s}" staat er niet`));
const bijna = (a, b, e) => assert.ok(Math.abs(a - b) <= e, `${a} ≠ ${b}`);
const G = Math.PI / 180, R = 8.315, T = 298;

test('zinnen en beelden van alle animaties', () => { for (const m of [KAS, PAS, GLAS, LANGS, PARA, POORT, los(POOLANIM.wijzers), los(POOLANIM.stapjes), los(LOSLATEN)]) keur(m); });

test("kassa's: geholpen = het kleinste van komen en kunnen; de klanten in beeld kloppen", () => {
  assert.deepEqual(KAS.STANDAARD.beelden.map(b => KAS.winkel(b, 2)).map(w => [w.geholpen, w.bezet, w.wacht]), [[2, 1, 0], [6, 3, 0], [6, 3, 4], [10, 5, 0]]);
  KAS.STANDAARD.beelden.forEach((b, i) => { const w = KAS.winkel(b, 2), s = KAS.beeld(i / 3).svg; assert.equal(+lees(s, 'data-geholpen'), w.geholpen); assert.equal(tel(s, 'data-klant'), w.bezet + w.wacht); assert.equal(tel(s, 'data-kassa="open"'), b.open); });
});
test('bergpas: de klim telt vanaf het begin en het hoogteverschil is op beide routes gelijk', () => {
  assert.deepEqual(PAS.klim(), { zonder: 600, met: 200, verschil: -100 });
  for (const h of [900, 500]) { assert.equal(PAS.route(0, h), 300); assert.equal(PAS.route(1, h), 200); bijna(Math.max(...tijden().map(x => PAS.route(x, h))), h, 1e-9); }
});
test('glasplaat: van achteren loopt 1 → 2 → 3 andersom, en de letter blijft gelijk', () => {
  assert.equal(GLAS.richting(0), 'met'); assert.equal(GLAS.richting(180), 'tegen');
  assert.ok(GLAS.vier(0).z < 0 && GLAS.vier(180).z > 0); for (const st of [0, 40, 89, 91, 140, 180]) assert.equal(GLAS.label(st), 'R');
  // onafhankelijk: het teken van het tripelproduct van 1, 2, 3 (rechtshandig: x rechts, y omhoog, z naar de kijker) verandert niet bij omlopen
  const det = st => { const [a, b, c] = [0, 1, 2].map(k => { const p = GLAS.plek(k, st), v = GLAS.vier(st); return [p.x - v.x, -(p.y - v.y), p.z - v.z]; }); return a[0] * (b[1] * c[2] - b[2] * c[1]) - a[1] * (b[0] * c[2] - b[2] * c[0]) + a[2] * (b[0] * c[1] - b[1] * c[0]); };
  for (const st of [0, 60, 120, 180]) bijna(det(st) / det(0), 1, 1e-9);
});
test('langs de binding: tetraëderhoeken, gestaffeld, en het voorste C-atoom valt over het achterste', () => {
  const A = Object.fromEntries(LANGS.ATOMEN.map(a => [a.id, a])), min = (p, q) => p.map((x, i) => x - q[i]), hoek = (u, v) => Math.acos(u.reduce((s, x, i) => s + x * v[i], 0) / Math.hypot(...u) / Math.hypot(...v)) / G;
  for (const [c, o, k] of [['C1', 'C2', 'voor'], ['C2', 'C1', 'achter']]) for (let i = 0; i < 3; i++) { const h = min(A[`H${k}${i}`].p, A[c].p); bijna(hoek(h, min(A[o].p, A[c].p)), 109.47, .01); bijna(hoek(h, min(A[`H${k}${(i + 1) % 3}`].p, A[c].p)), 109.47, .01); }
  for (let i = 0; i < 3; i++) assert.equal((A[`Hachter${i}`].h - A[`Hvoor${i}`].h), 60);
  const p = LANGS.projectie(A.C1.p, 0), q = LANGS.projectie(A.C2.p, 0); bijna(p.x, q.x, 1e-9); assert.ok(p.z > q.z);
  const s = LANGS.beeld(1).svg; assert.equal(tel(s, 'data-streep="voor"'), 3); assert.equal(tel(s, 'data-streep="achter"'), 3);
});
test('paraplu: groepen wijzen eerst van X af, dan plat, dan van Nu af; vormen en breken gaan gelijk op', () => {
  const dx = t => +PARA.beeld(t).svg.match(/data-groep="R¹" data-dx="([-\d.]+)"/)[1];
  assert.ok(dx(0) < 0); bijna(dx(1 / 3), 0, 1e-9); assert.ok(dx(2 / 3) > 0); assert.equal(dx(1), dx(2 / 3));   // X staat rechts
  for (const t of tijden()) { const S = PARA.toestand(t); bijna(S.bindNu + S.bindX, 1, 1e-12); }
});
test('poortjes: alleen de rij telt mee', () => { const [a, b, c] = POORT.STANDAARD.beelden.map(x => POORT.tempo(x).uit); assert.equal(a, b); assert.equal(c, 2 * a); [1, 2, 3].forEach(i => assert.equal(+lees(POORT.beeld(i / 3).svg, 'data-uit'), [a, b, c][i - 1])); });
test('drie wijzers en kleine stapjes', () => {
  const W = POOLANIM.wijzers.wortels(); assert.deepEqual(W.map(w => w.hoek), [45, 165, 285]); for (const w of W) assert.equal(w.totaal % 360, 135);
  const S = POOLANIM.stapjes, ver = S.STAPPEN.map(n => { const [a, b] = S.baan(n).at(-1); return Math.hypot(a - Math.cos(120 * G), b - Math.sin(120 * G)); });
  ver.slice(1).forEach((v, i) => assert.ok(v < ver[i], 'elke keer dichter bij het doel')); assert.ok(ver.at(-1) < .05);
});
test('loslaten: de punten zijn echt oplossingen', () => { for (const h of [-4, -1, 0, 1, 4, .3, -2.2]) for (const [a, b] of LOSLATEN.oplossingen(h)) { const x = a - LOSLATEN.P; bijna(x * x - b * b + h, 0, 1e-12); bijna(2 * x * b, 0, 1e-12); } });

/* ---------- de getallen in de teksten ---------- */
test('Enzymen: getallen', () => {
  bijna(Math.exp(5700 / R / T), 10, .1); bijna(Math.log10(Math.exp(40000 / R / T)), 7, .05); staat(H_ENZ, 'ez-energie', 'meer', '5,7 kJ/mol', '10 keer', '10 miljoen');
  const f = 10 ** .5; bijna(f, 3.2, .05); bijna(100 * f / (1 + f), 76, .5); staat(H_ENZ, 'ez-zijgroepen', 'meer', '3,2 op 1', '76 %');
  assert.equal(9 / 12, .75); staat(H_ENZ, 'ez-snelheid', 'snap', '0,75 mL per seconde'); assert.equal(9 / 10, .9);
});
test('Poolvorm: getallen', () => {
  bijna(Math.hypot(8, 15), 17, 1e-9); bijna(Math.atan2(15, 8) / G, 61.9, .05); bijna(Math.atan2(15, 8), 1.08, .005); bijna(61.9 + 360, 421.9, 1e-9); bijna(61.9 - 360, -298.1, 1e-9);
  bijna(5 * Math.cos(20 * G), 4.70, .005); bijna(5 * Math.sin(20 * G), 1.71, .005); bijna(5 * Math.cos(110 * G), -1.71, .005); bijna(5 * Math.sin(110 * G), 4.70, .005);
  assert.equal(180 / 20, 9); assert.equal(2 * 180 / 5, 72); assert.equal(50 / 180, 5 / 18); bijna(180 / Math.PI, 57.3, .05);
  bijna(Math.cos(25 * G), .91, .005); bijna(Math.sin(25 * G), .42, .005); assert.equal(3 ** 4, 81); assert.equal(7 * 80 - 360, 200); assert.equal(4 ** 3, 64);
  assert.equal(2 ** 8, 256); const H = [...Array(9)].map((_, k) => 40 / 8 + k * 360 / 8); assert.equal(H[8] % 360, H[0]); staat(H_POOL, 'pe-nhoek', 'snap', H.slice(0, 8).map(h => h + '°').join(', ')); H.slice(0, 8).forEach(h => assert.equal((h * 8) % 360, 40));
  const m = ([a, b], [c, d]) => [a * c - b * d, a * d + b * c], z = [-1, Math.sqrt(3)], z2 = m(z, z), z3 = m(z2, z); bijna(z2[0], -2, 1e-9); bijna(z2[1], -2 * Math.sqrt(3), 1e-9); bijna(z3[0], 8, 1e-9); bijna(z3[1], 0, 1e-9);
  bijna(2 * Math.cos(120 * G), -1, 1e-9); bijna(2 * Math.sin(120 * G), Math.sqrt(3), 1e-9);
  for (const n of [2, 3, 8]) { let a = 0, b = 0; for (let k = 0; k < n; k++) { a += Math.cos(k * 360 / n * G); b += Math.sin(k * 360 / n * G); } bijna(a, 0, 1e-9); bijna(b, 0, 1e-9); }
});
test('Complexe vergelijkingen: getallen', () => {
  const m = ([a, b], [c, d]) => [a * c - b * d, a * d + b * c], vul = (a, b, c, z) => { const k = m(z, z); return [a * k[0] + b * z[0] + c, a * k[1] + b * z[1]]; };
  assert.deepEqual(vul(1, -8, 41, [4, 5]), [0, 0]); assert.deepEqual(vul(1, -8, 41, [4, -5]), [0, 0]); assert.deepEqual(vul(2, -16, 82, [4, 5]), [0, 0]); assert.equal(64 - 164, -100);
  assert.deepEqual(m([4, 5], [4, 5]), [-9, 40]); assert.deepEqual(m([4, 5], [4, -5]), [41, 0]); assert.equal(4 * 4 - 8 * 4 + 41, 25); assert.equal(2 * 16 - 64 + 82, 50);
  assert.deepEqual(m([1, 1], [1, 1]), [0, 2]); assert.deepEqual(m([-1, -1], [-1, -1]), [0, 2]); assert.deepEqual(m([0, 20], [0, 20]), [-400, 0]);
  for (const x of [3, -7]) assert.equal(x * x + 4 * x - 21, 0); const q = m([0, 5], [0, 5]); assert.deepEqual(m(q, q).map(Math.abs), [625, 0]);
  for (const t of [0, 1, 5]) { const [re, im] = vul(1, -8, 41, [4, t]); assert.equal(re, 25 - t * t); assert.equal(im, 0); } bijna(Math.sqrt(.01), .1, 1e-12); bijna(Math.sqrt(.0001) / .0001, 100, 1e-9);
});
test('Conformaties: getallen uit de tabel van het lab', () => {
  const E = (id, phi) => CONF.tabelEnergie(CONF.keten(id), phi), kan = dE => Math.exp(-dE * 1000 / R / T), perSec = dE => 1.380649e-23 * T / 6.62607e-34 * kan(dE);
  assert.deepEqual([0, 120, 240].map(p => E('ethaan', p)), [12, 12, 12]); assert.deepEqual([60, 180, 300].map(p => E('ethaan', p)), [0, 0, 0]);
  assert.equal(1 * CONF.KOSTEN.HH + 2 * CONF.KOSTEN.HCH3, 16); assert.equal(12 * CONF.KOSTEN.HH, 48);
  const paren = phi => CONF.interacties(CONF.keten('butaan'), phi).map(x => x.paar).sort(); assert.deepEqual(paren(0), ['CH3CH3', 'HH', 'HH']); assert.deepEqual(paren(120), ['HCH3', 'HCH3', 'HH']);
  bijna(kan(3.8), .22, .005); bijna(2 * kan(3.8), .43, .005); bijna(100 / (1 + 2 * kan(3.8)), 70, .5);
  assert.ok(perSec(12) > 2e10 && perSec(12) < 1e11, 'tientallen miljarden'); assert.ok(perSec(19) > 1e9 && perSec(19) < 1e10, 'miljarden'); assert.ok(perSec(45) > 5e4 && perSec(45) < 2e5, 'honderdduizend'); bijna(Math.log10(kan(23)), -4, .1);
  for (const [dE, p] of [[0, 50], [2, 69], [4, 83], [6, 92]]) { bijna(CONF.percentage(dE), p, .5); staat(H_CONF, 'cf-diaxiaal', 'meer', `${p} %`); }
  // cis-1,3: na één ring-plek overslaan staat boven weer axiaal; op de plek ernaast niet
  assert.equal(CONF.isAxiaal(1, 0, 'boven'), CONF.isAxiaal(1, 2, 'boven')); assert.notEqual(CONF.isAxiaal(1, 0, 'boven'), CONF.isAxiaal(1, 1, 'boven')); assert.equal(2 * CONF.DIAXIAAL.CH3, 7.6);
});
test('de voorbeelden in de hulp komen niet uit de oefenvragen', () => {
  const alles = H => plat(Object.values(H).flat().map(h => (h.snap || '') + (h.meer || '')).join(' ')).toLowerCase();
  const verboden = [...MECH.SUBSTRATEN.map(s => s.kort || s.naam), ...MECH.HALOGENIDEN.map(h => h.naam), ...MECH.ZAITSEV.flatMap(z => [z.naam, z.neven])], t = alles(H_MECH); verboden.forEach(n => assert.ok(!t.includes(n.toLowerCase()), n));
  const s = alles(H_STEREO); MOLECULEN.filter(m => !['serine', 'cysteine'].includes(m.id)).forEach(m => assert.ok(!new RegExp(`(^|[^a-z0-9-])${m.naam.toLowerCase().replace(/^l-/, '')}([^a-z]|$)`).test(s), m.naam));
  for (const x of ['z² = −64', 'z⁴ = 16', '6 + 8i']) assert.ok(!alles(H_POOL).includes(x) && !alles(H_VERG).includes(x), x + ' staat in de oefentoets');
  assert.ok(!alles(H_POOL).includes('undefined') && !alles(H_VERG).includes('undefined'));
});
