/* Getaltheorie: elke vraagsoort nagerekend met een andere methode dan het lab, de voorbeelden uit Uitleg en hulp, en elke animatie.
   Draai: node --test bronnen/tests/getaltheorie.test.mjs */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { keur } from './animatie-keuring.mjs';
const lees = p => readFileSync(new URL('../../' + p, import.meta.url), 'utf8'), map = 'bronnen/wiskundelab/labs/getaltheorie/';
globalThis.window = globalThis; window.UitlegHulp = { animaties: {} };
(0, eval)(lees('site/wiskunde/uitlegbeeld.js'));
// Uit de motor alleen de rekenhulpjes en foutBeeld; opslag is een gewoon object, zodat ook kapotte opslag te testen is.
const motor = lees('bronnen/wiskundelab/motor.js'), stuk = (a, b) => motor.slice(motor.indexOf(a), motor.indexOf(b));
const laad = opslag => new Function('document', 'lees', 'bewaar', stuk('const esc=', 'const lees=') + stuk('const rnd=', '/* ---------- het beeld') + stuk('function foutBeeld', 'function caption') +
  'let speel=null;const stopSpeel=()=>{};' + lees(map + 'hulp.js') + lees(map + 'lab.js') + ';return {LAB,LEVELS,VRAGEN,WALKS,HULP,UX,X:GTANIM,V,leesVrij,klok,rechthoek,telraam,cijfersVan,euclides,VRIJ0};')({ addEventListener() {} }, (k, f) => opslag ?? f, () => {});
const M = laad(null), A = window.UitlegHulp.animaties;
// Onafhankelijke rekenhulp: BigInt en domweg proberen.
const rest = (a, n) => { let r = a; while (r < 0) r += n; while (r >= n) r -= n; return r; };
const machtRest = (a, k, n) => Number(BigInt(a) ** BigInt(k) % BigInt(n));
const grootsteDeler = (a, b) => { for (let d = Math.min(a, b); ; d--) if (a % d === 0 && b % d === 0) return d; };
const kleinsteX = (n, ok) => { for (let x = 0; x < n; x++) if (ok(x)) return x; return null; };
const inTal = (s, g) => { let t = 0n; for (const c of s) t = t * BigInt(g) + BigInt('0123456789ABCDEF'.indexOf(c)); return Number(t); };
const getal = s => Number(String(s).replace('−', '-'));
const DAG = ['maandag', 'dinsdag', 'woensdag', 'donderdag', 'vrijdag', 'zaterdag', 'zondag'];
const NAKIJK = {
  naarTien: (c, a) => assert.equal(a, inTal(c.s, c.g)),
  vanTien: (c, a) => assert.equal(inTal(a, c.g), c.N),
  binHex: (c, a) => assert.equal(inTal(a, 16), inTal(c.b, 2)),
  hexBin: (c, a) => assert.equal(inTal(a, 2), inTal(c.h, 16)),
  rest: (c, a) => assert.equal(a, rest(c.a, c.n)),
  dag: (c, a) => { let d = DAG.indexOf(c.d); for (let i = 0; i < c.k; i++) d = c.terug ? (d || 7) - 1 : d === 6 ? 0 : d + 1; assert.equal(a, DAG[d]); },
  uur: (c, a) => { let u = c.u; for (let i = 0; i < c.k; i++) u = c.terug ? (u || 24) - 1 : u === 23 ? 0 : u + 1; assert.equal(a, u); },
  congruent: (c, a, s) => { for (const o of s.opts) assert.equal(rest(getal(o.t), c.n) === rest(c.a, c.n), o.ok, `${o.t} bij ${c.a} mod ${c.n}`); },
  reken: (c, a) => assert.equal(a, rest({ '+': c.a + c.b, '−': c.a - c.b, '·': c.a * c.b }[c.op], c.n)),
  macht: (c, a) => assert.equal(a, machtRest(c.a, c.k, c.n)),
  groteMacht: (c, a) => assert.equal(a, machtRest(c.a, c.k, c.n)),
  ggd: (c, a) => assert.equal(a, grootsteDeler(c.a, c.b)),
  kgv: (c, a) => { let k = c.a; while (k % c.b) k += c.a; assert.equal(a, k); },
  relatief: (c, a) => assert.equal(a, grootsteDeler(c.a, c.b) === 1 ? 'Ja' : 'Nee'),
  oplosbaar: (c, a) => { let ja = false; for (let x = 0; x < c.b; x++) if ((c.c - c.a * x) % c.b === 0) ja = true; assert.equal(a, ja ? 'Ja' : 'Nee'); },
  uitgebreid: (c, a, s) => { const g = grootsteDeler(c.a, c.b), [vx, vy] = s.velden, f = n => String(n).replace('-', '−'); assert.equal(c.a * vx.a + c.b * vy.a, g);
    for (const t of [-2, -1, 0, 1, 2]) { const x = vx.a + t * c.b / g, y = vy.a - t * c.a / g; assert.ok(vx.check(f(x)) && vy.check(f(y)), 'elk goed paar telt'); assert.ok(!(vx.check(f(x)) && vy.check(f(y + 1)))); } assert.ok(!vx.check('0,5')); },
  alle: (c, a, s) => { const [p, q] = s.velden.map(v => v.a); assert.equal(c.a * c.x0 + c.b * c.y0, c.c); assert.equal(c.a * p, c.b * q); assert.equal(p, kleinsteX(c.b + 1, x => x > 0 && c.a * x % c.b === 0), 'kleinste stap');
    assert.ok(s.velden[0].check(String(p)) && s.velden[1].check(String(q))); assert.ok(s.velden[0].check('−' + p) && s.velden[1].check('−' + q)); assert.ok(!(s.velden[0].check('−' + p) && s.velden[1].check(String(q)))); },
  kaartjes: (c, a) => { let k = 0; for (let x = 0; x <= c.c; x++) for (let y = 0; y <= c.c; y++) if (c.a * x + c.b * y === c.c) k++; assert.equal(a, k); },
  inverse: (c, a) => assert.equal(a, kleinsteX(c.n, x => c.a * x % c.n === 1)),
  heeftInverse: (c, a, s) => { for (const o of s.opts) assert.equal(kleinsteX(c.n, x => +o.t * x % c.n === 1) != null, o.ok); },
  congruentie: (c, a) => assert.equal(a, kleinsteX(c.n, x => c.a * x % c.n === c.b % c.n)),
  aantal: (c, a) => assert.equal(a, Array.from({ length: c.n }, (_, x) => x).filter(x => c.a * x % c.n === c.b % c.n).length),
  chinees: (c, a) => assert.equal(a, kleinsteX(c.mod.reduce((p, [, m]) => p * m, 1), x => c.mod.every(([r, m]) => x % m === r))),
  volgende: (c, a) => { let x = c.x + 1; while (x % c.m !== c.x % c.m || x % c.n !== c.x % c.n) x++; assert.equal(a, x); },
  kanHet: (c, a) => assert.equal(a, kleinsteX(c.m * c.n, x => x % c.m === c.a && x % c.n === c.b) == null ? 'Nee' : 'Ja'),
  phi: (c, a) => assert.equal(a, Array.from({ length: c.n }, (_, i) => i + 1).filter(i => grootsteDeler(i, c.n) === 1).length),
};
const MIS = /NaN|undefined|Infinity|null|\[object|\+ −|− −|<b>/;
function keurVraag(q, naam) {
  const st = q.steps, laatste = st.at(-1), antw = s => s.type === 'keuze' ? s.opts.find(o => o.ok).t : s.velden[0].check ? s.velden[0].toon : s.velden[0].a;
  assert.ok(st.length >= 1 && st.length <= 4 && !laatste.tussen, naam); NAKIJK[q.chk.soort](q.chk, antw(laatste), laatste);
  for (const v of Object.values(q.chk).flat(3)) if (typeof v === 'number') assert.ok(!Number.isNaN(v));
  const tekst = [q.tag, q.ask, q.big, ...q.cap, q.res];
  st.forEach((s, i) => {
    assert.ok(s.t && s.hint && s.uit, `${naam}: stap ${i + 1} is compleet`); tekst.push(s.t, s.hint, s.uit, s.tip || '');
    if (s.type === 'keuze') { assert.equal(s.opts.filter(o => o.ok).length, 1, naam); assert.equal(new Set(s.opts.map(o => o.t)).size, s.opts.length, naam); assert.ok(s.opts.length >= 2); s.opts.forEach(o => { tekst.push(o.t); if (!o.ok) { assert.ok(o.f, `${naam}: feedback bij ${o.t}`); tekst.push(o.f); } }); }
    else { assert.ok(s.tip, naam); for (const v of s.velden) { if (v.check) { if (s.velden.every(w => w.check)) assert.ok(v.check(v.toon ?? String(v.a).replace('-', '−')), `${naam}: ${v.l} eigen antwoord`); } else assert.ok(Number.isInteger(v.a), `${naam}: ${v.l} = ${v.a}`); }
      for (const [w, t] of s.diag || []) { assert.notEqual(w, s.velden[0].a, `${naam}: melding bij het goede antwoord`); tekst.push(t); }
      if (s.diagFn) for (const w of [-3, 0, 1, 2, 7, 13, 40]) tekst.push(s.diagFn(s.velden.map(() => w), s.velden.map(() => String(w))) || ''); }
  });
  tekst.forEach(t => assert.ok(!MIS.test(t), `${naam}: ${t}`));
  for (let f = 0; f <= st.length; f++) { const b = q.scene(f); assert.ok(!/NaN|undefined|Infinity|null/.test(b.svg + b.alt), `${naam}: beeld ${f}`); assert.ok(b.alt); }
}
test('elke vraagsoort: 300 vragen nagerekend, geen kapotte tekst of beeld', () => { for (const [naam, f] of Object.entries(M.VRAGEN)) for (let i = 0; i < 300; i++) keurVraag(f(), naam); });
test('elk onderdeel: 300 vragen, en in een ronde van 6 komt elke soort aan bod', () => {
  assert.equal(M.LEVELS.length, 8); assert.equal(M.LEVELS.at(-1).title, 'Alles door elkaar');
  for (const l of M.LEVELS) { const s = []; for (let i = 0; i < 300; i++) { const q = l.maak(); keurVraag(q, l.title); s.push(q.tag); } assert.ok(new Set(s.slice(0, 6)).size >= 3, l.title); }
});
test('een beeld verklapt het laatste antwoord niet: alt-tekst en pad blijven leeg tot de stap klaar is', () => {
  for (let i = 0; i < 300; i++) {
    for (const [f, re] of [['vInverse', q => `na ${q.steps.at(-1).velden[0].a}`], ['vCongruentie', q => `na ${q.steps.at(-1).velden[0].a}`], ['vGgd', () => 'ggd ='], ['vKgv', () => 'samen bij'], ['vPhi', () => 'φ('], ['vChinees', q => `daar staat ${q.steps.at(-1).velden[0].a}`], ['vRest', () => 'Gekleurd'], ['vVanTien', q => q.steps.at(-1).velden[0].toon + '₂'], ['vNaarTien', () => 'samen'], ['vOplosbaar', () => 'lijn '], ['vKaartjes', () => 'Gemarkeerd']]) {
      const q = M.VRAGEN[f]();
      for (let fa = 0; fa < q.steps.length; fa++) { const b = q.scene(fa); assert.ok(!(b.svg + b.alt).includes(re(q)), `${f} fase ${fa}: ${re(q)}`); }
    }
  }
});
test('cijferinvoer: spaties, voorloopnullen, kleine letters en 0x mogen; verkeerde cijfers niet', () => {
  let hex, bin; while (!hex) { const q = M.VRAGEN.vVanTien(); if (q.chk.g === 16) hex = q; } while (!bin) { const q = M.VRAGEN.vVanTien(); if (q.chk.g === 2) bin = q; }
  const h = hex.steps.at(-1).velden[0], b = bin.steps.at(-1).velden[0];
  for (const t of [h.toon.toLowerCase(), '0x' + h.toon, '0' + h.toon, h.toon + '₁₆']) assert.ok(h.check(t), t); for (const t of ['0000' + b.toon, b.toon[0] + ' ' + b.toon.slice(1)]) assert.ok(b.check(t), t); assert.ok(!b.check(b.toon.replace('0', '2'))); assert.ok(!h.check('G')); assert.ok(!h.check(''));
});
test('Uitleg: elk voorbeeld nagerekend en teruggevonden in de tekst', () => {
  const u = M.UX, alle = M.WALKS.flatMap(w => w.s), p = id => alle.find(s => s.id === id).p.replace(/<[^>]+>/g, '');
  assert.equal(inTal('10110', 2), u.plaats[0]); assert.equal(inTal('100101', 2), u.delen[0]); assert.equal(inTal('B6', 16), u.hex); assert.equal(inTal('10110110', 2), u.hex);
  assert.equal(rest(17, 5), 2); assert.equal(rest(-8, 5), 2); assert.equal(rest(23 * 14, 5), 2); assert.equal(machtRest(3, 2, 11), 9); assert.equal(machtRest(3, 4, 11), 4); assert.equal(machtRest(3, 8, 11), 5);
  assert.equal(grootsteDeler(68, 28), 4); assert.equal(68 * -2 + 28 * 5, 4); assert.equal(12 * 18 / grootsteDeler(12, 18), 36);
  for (let t = -5; t < 6; t++) assert.equal(6 * (3 + 5 * t) + 10 * (-1 - 3 * t), 8);
  assert.equal(5 * 7 % 17, 1); assert.equal(5 * 4 % 17, 3); assert.deepEqual([...Array(15).keys()].filter(x => 6 * x % 15 === 9), u.meer[3]); assert.ok([...Array(15).keys()].every(x => 6 * x % 15 !== 8));
  assert.equal(kleinsteX(36, x => x % 4 === 3 && x % 9 === 2), 11); assert.deepEqual([2, 11, 20, 29].map(x => x % 4), [2, 3, 0, 1]); assert.equal(kleinsteX(30, x => x % 2 === 1 && x % 3 === 2 && x % 5 === 3), 23);
  assert.deepEqual([0, 1, 2, 3, 4, 5, 6].map(k => machtRest(3, k, 7)), [1, 3, 2, 6, 4, 5, 1]); assert.equal(machtRest(3, 100, 7), 4); assert.equal(machtRest(2, 50, 15), 4); assert.equal([...Array(15).keys()].filter(i => i && grootsteDeler(i, 15) === 1).length, 8);
  assert.equal(machtRest(4, 3, 33), 31); assert.equal(machtRest(31, 7, 33), 4); assert.equal(3 * 7 % 20, 1);
  assert.equal(rest(-7, 5), 3); assert.equal(grootsteDeler(45, 27), 9); assert.deepEqual([...Array(12).keys()].filter(x => 4 * x % 12 === 8), [2, 5, 8, 11]); assert.equal(machtRest(2, 10, 7), 2);
  for (const [id, t] of [['gt-ggd', '= 4'], ['gt-rsa', '31'], ['gt-euler', '2² = 4'], ['gt-alle', 'x = 3 + 5t, y = −1 − 3t'], ['gt-kgv', '36']]) assert.ok(p(id).includes(t), id);
  for (const s of alle) { const b = s.sc(); assert.ok(!/NaN|undefined|Infinity|null/.test(b.svg + b.alt), s.id); assert.ok(b.alt); }
});
test('Hulp: elk voorbeeld nagerekend', () => {
  const x = M.X; assert.equal(x.dozen.dozen.reduce((s, d, i) => s + d * x.dozen.vol[i], 0), 26); assert.equal(inTal('1101', 2), 13); assert.equal(inTal('212', 3), 23); assert.equal(x.wikkel[0] % x.wikkel[1], x.wikkel[2]); assert.equal(rest(x.halte.a, x.halte.n), x.halte.r);
  assert.equal(13 * 12 % 5, x.vlak[5]); assert.equal(rest(572, 9), 5); assert.equal(grootsteDeler(20, 12), 4); assert.equal(2 * 12 - 20, 4); assert.equal(grootsteDeler(12, 8), 4); assert.equal(4 * 6 / grootsteDeler(4, 6), 12);
  x.even.pad.slice(1).forEach((v, i) => assert.equal(v - x.even.pad[i], i % 2 ? -4 : 6)); assert.equal(2 * 3 + 5 * 3, 21); assert.equal(2 * 8 + 5, 21); assert.equal(20 * -5 + 12 * 10, 20);
  const T = x.terugweg; assert.equal(T.x * T.a % T.n, T.y); assert.equal(T.y * T.i % T.n, T.x); assert.equal(T.a * T.i % T.n, 1); assert.deepEqual([...Array(12).keys()].filter(v => 4 * v % 12 === 8), x.overslaan.x); assert.ok([...Array(12).keys()].every(v => 4 * v % 12 !== 6)); assert.equal(3 * 6 % 7, 4);
  assert.ok(![...Array(20).keys()].some(a => [...Array(20).keys()].some(b => 3 * a + 5 * b === 7))); for (let c = 8; c < 60; c++) assert.ok([...Array(20).keys()].some(a => [...Array(20).keys()].some(b => 3 * a + 5 * b === c)));
  assert.equal(kleinsteX(15, v => v % 3 === 1 && v % 5 === 2), x.ritme.x); assert.equal(x.ritme.x + 15, x.ritme.volgende); assert.equal(kleinsteX(21, v => v % 3 === 2 && v % 7 === 4), 11); assert.equal(kleinsteX(105, v => v % 3 === 1 && v % 5 === 2 && v % 7 === 3), x.grotestap.uit); assert.equal(kleinsteX(105, v => v % 3 === 2 && v % 5 === 3 && v % 7 === 2), 23);
  assert.deepEqual([1, 2, 3, 4, 5, 6].map(v => 3 * v % 7), x.kaarten.onder); assert.deepEqual([0, 1, 2, 3].map(k => machtRest(2, k, 5)), x.rondje.waarden); assert.equal(machtRest(2, 14, 5), x.rondje.uit); assert.equal(machtRest(2, 340, 341), 1); assert.equal(11 * 31, 341); assert.equal(machtRest(3, 5, 7), 5);
  assert.deepEqual([...Array(13).keys()].filter(v => v && grootsteDeler(v, 12) === 1), x.streep.over); assert.equal(machtRest(3, 26, 10), 9); assert.equal(machtRest(2, 4, 10), 6); assert.deepEqual([...Array(8).keys()].filter(v => 2 * v % 8 === 6), x.dubbel.x); assert.equal(x.isbnSom(x.isbn.goed), 100); assert.equal(x.isbnSom(x.isbn.fout), 103);
});
test('elke uitlegstap heeft hulp of een reden; elke animatie wordt gebruikt en is in orde; elke link bestaat', () => {
  const ids = M.WALKS.flatMap(w => w.s.map(s => s.id)), eigen = Object.keys(A).filter(k => k.startsWith('gt-')), tekst = JSON.stringify(M.HULP);
  assert.equal(new Set(ids).size, ids.length); assert.deepEqual(Object.keys(M.HULP).filter(k => k !== 'vervolg').sort(), ids.slice().sort());
  for (const id of ids) { const h = M.HULP[id]; assert.ok(h.snap || h.meer || h.geen, id); assert.ok(!(h.geen && (h.snap || h.meer)), id); }
  assert.ok(eigen.length >= 8); const zinnen = [];
  for (const k of eigen) { const a = A[k], T = Array.from({ length: a.fasen }, (_, i) => a.teken(i / (a.fasen - 1)).tekst); zinnen.push(...T); try { keur({ FASEN: a.fasen, teksten: () => T, beeld: a.teken }); } catch (e) { e.message = k + ': ' + e.message; throw e; } assert.equal(tekst.split(`data-uh-anim=\\"${k}\\"`).length, 2, `${k} staat in één hulptekst`); }
  assert.equal(new Set(zinnen).size, zinnen.length); for (const [, k] of tekst.matchAll(/data-uh-anim=\\"([^"\\]+)/g)) assert.ok(A[k], k);
  const links = [...ids.flatMap(i => M.HULP[i].voorkennis || []), ...M.HULP.vervolg]; for (const l of links) { assert.ok(l.waarom); if (l.stap) assert.ok(ids.includes(l.stap), l.stap); else assert.ok(existsSync(new URL('../../site/wiskunde/' + l.naar, import.meta.url)), l.naar); }
});
test('Vrij proberen: kapotte of oude opslag geeft een geldige stand; beelden kloppen in de uitersten', () => {
  for (const o of ['x', 5, [], { mode: 'weg', n: 'a', a: -3, k: 1e9, g: 7, N: 9999, p: 0, q: .5 }, { n: 2, a: 29 }]) { const { V } = laad(o); assert.ok(['klok', 'euclides', 'stelsel'].includes(V.mode) && V.n >= 2 && V.n <= 30 && V.a >= 1 && V.p >= 1 && V.q >= 1 && V.N <= 255 && [2, 3, 5, 8, 10, 16].includes(V.g)); }
  for (const g of [2, 3, 5, 8, 10, 16]) for (const N of [0, 1, 45, 255]) { const d = M.cijfersVan(N, g); assert.equal(d.reduce((s, c) => s * g + c, 0), N); assert.ok(!/NaN|undefined/.test(M.telraam(g, d, 2).svg)); }
  for (const [a, b] of [[1, 1], [60, 1], [60, 60], [55, 34], [7, 60]]) { const [p, q] = [Math.max(a, b), Math.min(a, b)], opp = M.euclides(p, q).reduce((s, [, z, k]) => s + k * z * z, 0); assert.equal(opp, a * b, 'de vierkanten vullen de rechthoek'); assert.ok(!/NaN/.test(M.rechthoek(p, q, 9).svg)); }
});
test('het gebouwde bestand laadt de tekenhulp', () => assert.ok(lees('site/wiskunde/getaltheorie.html').includes('src="uitlegbeeld.js"')));
