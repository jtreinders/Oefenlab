/* Hulpknoppen ronde 3 van #2276: de animaties en elk rekenvoorbeeld in de hulpteksten van Atomen en ionen, Materiaaleigenschappen,
   Formules en namen, Reactievergelijkingen, Verbranden en blussen en Ontleden en aantonen. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { keur, tel } from './animatie-keuring.mjs';
globalThis.window = globalThis; window.UitlegHulp = { animaties: {} };
await import('../../site/scheikunde/uitlegbeeld.js'); await import('../stoffenlab/src/uitleghulp.js');
const F = await import('../../site/scheikunde/formulelab-uitleghulp.js'), RV = await import('../../site/scheikunde/reactielab-uitleghulp.js');
const V = await import('../../site/scheikunde/verbranding/uitleghulp.js'), O = await import('../../site/scheikunde/ontleden/uitleghulp.js');
const A = window.UitlegHulp.animaties, HS = window.HULP_STOFFEN, bij = (k, i) => A[k].teken(i / (A[k].fasen - 1)).svg;
const lees = p => readFileSync(new URL('../../' + p, import.meta.url), 'utf8');
const plat = h => h.replace(/<\/?su[bp]>/g, '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
const staat = (h, ...s) => s.forEach(x => assert.ok(plat(h).includes(x), `"${x}" staat er niet`));
const plek = (svg, id) => { const m = svg.match(new RegExp(`data-id="${id}"[^>]*translate\\(([-\\d.]+) ([-\\d.]+)\\)`)); assert.ok(m, id); return [+m[1], +m[2]]; };

test('elke animatie: eigen zin per beeld, letters minstens 14 px, geen NaN', () => {
  const eigen = Object.keys(A).filter(k => /^(sv|ps|at|io|gam|sz|co|spa|fn|rv|vb)-/.test(k) && k !== 'vb-oppervlak'); assert.ok(eigen.length >= 18);
  for (const k of eigen) { const a = A[k], T = Array.from({ length: a.fasen }, (_, i) => a.teken(i / (a.fasen - 1)).tekst); keur({ FASEN: a.fasen, teksten: () => T, beeld: a.teken }); }
});
test('zoomen: knikker : atoom = 1 : 100 000 en het veld past er 10 keer in', () => {
  const s = bij('at-zoom', 3), r = +s.match(/data-maat="atoom"[^>]* r="([\d.]+)"/)[1], b = +s.match(/data-maat="veld"[^>]* width="([\d.]+)"/)[1];
  assert.ok(Math.abs(2 * r / b - 10) < .01); assert.equal(100000 * 1 / 100 / 1000, 1);
  const k = +bij('at-zoom', 0).match(/data-maat="kern"[^>]* r="([\d.]+)"/)[1]; assert.ok(Math.abs(2 * r * 10 ** 3.27 / (2 * k * 10 ** -1.2) - 1e5) / 1e5 < .001);
});
test('theater 2, 8, 1; fiches 5 − 3 = 2+; wip in balans bij 7', () => {
  assert.deepEqual([0, 1, 2, 3].map(i => tel(bij('at-theater', i), 'data-id="m')), [0, 2, 10, 11]);
  assert.equal(tel(bij('io-fiches', 2), 'data-id="p'), 5); assert.equal((bij('io-fiches', 2).match(/data-id="m\d" data-soort="bol" opacity="1.00"/g) || []).length, 3);
  assert.equal((3 * 8 + 4) / 4, 7); assert.equal(3 * (8 - 7), 7 - 4); assert.equal(.75 * 8 + .25 * 4, 7); staat(HS['gam-gewogen'].snap, '0,75 × 8 + 0,25 × 4 = 7');
  const s = bij('gam-wip', 2); assert.equal(plek(s, 'vier')[1], plek(s, 'a0')[1]); assert.ok(plek(bij('gam-wip', 1), 'vier')[1] < plek(bij('gam-wip', 1), 'a0')[1]);
});
test('zout breekt: eerst plus boven min, na één plek schuiven gelijk boven gelijk', () => {
  const teken = i => { const L = [{}, {}]; for (const [, r, x, t] of bij('sz-barst', i).matchAll(/data-id="i(\d)\d"[^>]*translate\(([-\d.]+) [-\d.]+\)">.*?>([+−])</g)) L[r][x] = t; return Object.keys(L[0]).filter(x => x in L[1]).map(x => L[0][x] === L[1][x]); };
  assert.ok(teken(0).length === 6 && teken(0).every(x => !x)); assert.ok(teken(1).length === 5 && teken(1).every(Boolean));
});
test('torens: kleinste gemeenschappelijke veelvoud, en de blokken staan er echt', () => {
  assert.deepEqual(F.LADING.stand.at(-1), [3, 4]); assert.deepEqual(RV.PAKKEN.stand.at(-1), [2, 3]);
  for (const [t, a, b] of [[F.LADING, 4, 3], [RV.PAKKEN, 6, 4]]) { const s = t.beeld(1).svg, [x, y] = t.stand.at(-1); assert.equal(x * a, y * b); assert.equal(tel(s, 'data-id="a'), x); assert.equal(tel(s, 'data-id="b'), y); for (let h = 1; h < x * a; h++) assert.ok(h % a || h % b); }
});
test('tasjes 3 B en 6 A, dambord 1 : 1, recept 2 : 3 : 4', () => {
  const s = F.TASJES.beeld(1).svg; assert.equal(tel(s, '>B<'), 3); assert.equal(tel(s, '>A<'), 6);
  [2, 4, 8].forEach((n, i) => { const b = F.BORD.beeld(i / 2).svg; assert.equal(tel(b, 'data-id="v'), n * n); assert.equal(tel(b, 'fill="#fff"'), n * n / 2); });
  const r = RV.RECEPT.beeld(1).svg; assert.equal(tel(r, 'data-soort="kop"'), 2); assert.equal(tel(r, 'data-soort="ei"') + tel(r, 'data-soort="half"') / 2, 3); assert.equal(tel(r, 'data-soort="koek"'), 4);
});
test('verbranden: 2, 1 en 0 O-atomen; de bus houdt één stoel over', () => {
  assert.deepEqual([0, 1, 2, 3].map(i => tel(V.DRIE_C.beeld(i / 3).svg, '>O<')), [0, 2, 3, 3]); assert.equal(tel(V.BUS.beeld(1).svg, '>CO<'), 3);
  assert.ok(!V.KRUK.beeld(1).svg.includes('data-poot="zuurstof"')); assert.equal(tel(V.KRUK.beeld(0).svg, 'data-poot'), 3);
});
test('rekenvoorbeelden in de teksten', () => {
  assert.equal(28 - 13, 15); staat(HS['at-neutronen'].snap, '28 − 13 = 15'); assert.equal(.75 * 20 + .25 * 22, 20.5);
  const los = 17 * 1.007276 + 18 * 1.008665 + 17 * .000549; assert.equal(los.toFixed(2), '35.29'); assert.ok((los - 34.969) / los < .01 && (los - 34.969) / los > .008); staat(HS['gam-isotopenmassa'].meer, '35,29 u');
  assert.equal((Math.PI * .002 ** 2).toExponential(1), '1.3e-5'); staat(HS['spa-doorsnede'].snap, '1,3·10⁻⁵ m²'); assert.deepEqual([4, 2, 1].map(n => 200 / n), [50, 100, 200]);
  staat(RV.HULP['rv-tellen'].snap, '3 × 2 = 6'); staat(F.HULP['fn-rom-nul'].snap, '12 : 3 = 4'); staat(O.HULP['on-producten'].snap, 'CH₄S');
});
test('voorbeelden komen niet in Oefenen voor', () => {
  const kern = lees('site/scheikunde/ontleden/kern.js'); assert.ok(!kern.includes("'CH₄S'")); assert.ok(!/kaars(vet)? (smelt|brandt)/i.test(kern));
  assert.ok(!/\['(P4|C3H8O)'/.test(lees('bronnen/stoffenlab/src/deeltjes.js'))); assert.ok(!/\['Zr'/.test(lees('bronnen/stoffenlab/src/deeltjes.js').match(/const MASSAGETAL=.*/)[0]));
  assert.ok(!/D=.*4\.0/.test(lees('bronnen/stoffenlab/src/items3.js').match(/GEN\.spa=[\s\S]*?const v=.*\n.*/)[0].match(/d=pick\(\[[^\]]*\]/)[0]));
});
test('een zelfgekozen stof of reactie gebruikt alleen stap-ID’s met hulp of een reden', () => {
  for (const [p, re, H] of [['formulelab', /uid:'(fn-[^']+)'/g, F.HULP], ['reactielab', /'(rv-[a-z0-9-]+)'/g, RV.HULP]]) for (const [, id] of lees(`site/scheikunde/${p}.html`).matchAll(re)) assert.ok(H[id], id);
});
test('elke uitlegstap van Atomen en ionen en Materiaaleigenschappen heeft een stap-ID', () => {
  const html = p => lees(`site/${p}.html`);
  for (const [p, n] of [['scheikunde/deeltjeslab', /uid:'(?:sv|ps|at|iso|gam|io|sz)-/g], ['natuurkunde/materialenlab', /uid:'(?:co|rek|spa|emod)-/g]]) assert.ok((html(p).match(n) || []).length > 15);
  for (const f of ['deeltjes', 'deel3d', 'isotopen']) { const b = lees(`bronnen/stoffenlab/src/${f}.js`), w = b.slice(b.indexOf('buildWalks=function')); assert.deepEqual([...w.matchAll(/\n\s*(?:\w+:\[)?\{h:'([^']+)'/g)].map(m => m[1]).filter(h => !['Zouten zijn vast', 'En dan de formule'].includes(h)), []); }
});
