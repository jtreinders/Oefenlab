/* De halve draai: het rekenmodel achter de animatie in de hulpknoppen van Rekenen met complexe getallen (issue #2266),
   en elk getal in elk beeld. De animatie staat in hulp.js van het lab en wordt door bouw.py in de pagina gezet. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const lees = p => readFileSync(fileURLToPath(new URL('../../' + p, import.meta.url)), 'utf8');
['uitlegbeeld.js', 'uitlegvlak.js'].forEach(p => (0, eval)(lees('site/wiskunde/' + p)));   // tekenhulp van de andere animaties in hulp.js
const BRON = lees('bronnen/wiskundelab/labs/complexe-getallen/hulp.js');
const { HULP, HALVEDRAAI: A } = new Function(BRON + ';return {HULP,HALVEDRAAI};')();

const bijna = (a, b, e = 1e-9) => assert.ok(Math.abs(a - b) < e, `${a} ≠ ${b}`);
const VARIANTEN = [undefined, { punt: [5, 2] }, { punt: [2, 3] }, { punt: [4, -1] }];   // de eerste staat in het lab
const STIL = Array.from({ length: A.FASEN }, (_, i) => i / (A.FASEN - 1));              // de beelden bij "minder beweging"
const TIJDEN = [...STIL, .03, .06, .09, .13, .17, .26, .3, .33, .37, .46, .5, .57, .66, .7, .72, .77, .86, .9, .94, .97, .99];
const zelfdeRichting = (g, h) => bijna(Math.cos((g - h) * Math.PI / 180), 1, 1e-12);
const gs = svg => Object.fromEntries([...svg.matchAll(/data-g="([^"]+)">([^<]*)</g)].map(x => [x[1], x[2]]));

test('het model: dezelfde breuk, dus dezelfde hoek uit tan⁻¹, terwijl de punten recht tegenover elkaar liggen', () => {
  for (const inst of VARIANTEN) {
    const { rechts: R, links: L } = A.punten(inst);
    assert.ok(R.a > 0 && L.a === -R.a && L.b === -R.b, 'het tweede punt is het tegenoverliggende punt');
    assert.equal(A.breuk(R), A.breuk(L)); assert.equal(A.machine(R), A.machine(L));
    bijna(Math.tan(A.machine(R) * Math.PI / 180), A.breuk(R));                              // tan⁻¹ is echt de omgekeerde van tan
    assert.ok(A.machine(R) > -90 && A.machine(R) < 90, 'tan⁻¹ geeft altijd een hoek aan de rechterkant');
    bijna(Math.abs(A.richting(R) - A.richting(L)), 180);                                    // de punten zelf: een halve draai uit elkaar
    assert.equal(A.erbij(R), 0); assert.equal(A.erbij(L), A.DRAAI); assert.equal(A.DRAAI, 180);
    bijna(A.hoek(R), A.machine(R)); bijna(A.hoek(L), A.machine(L) + 180);
    for (const p of [R, L]) zelfdeRichting(A.hoek(p), A.richting(p));                       // de regel geeft de echte richting van het punt
    zelfdeRichting(A.machine(R), A.richting(R));                                            // tan⁻¹ wijst naar het punt rechts …
    bijna(Math.cos((A.machine(L) - A.richting(L)) * Math.PI / 180), -1, 1e-12);             // … en voor het punt links precies de andere kant op
  }
  for (const [a, b] of [[1, 1], [3, -2], [2, 4], [5, -3], [4, 4]]) for (const p of [{ a, b }, { a: -a, b: -b }]) zelfdeRichting(A.hoek(p), A.richting(p));
});
test('de standaardgetallen: de afgesproken punten en hoeken', () => {
  const { rechts: R, links: L } = A.punten();
  assert.deepEqual([A.naam(R), A.kwadrant(R), A.naam(L), A.kwadrant(L)], ['5 − 4i', 'rechtsonder', '−5 + 4i', 'linksboven']);
  assert.deepEqual([A.deling(R), A.deling(L), A.getal(A.breuk(R))], ['−4 / 5', '4 / −5', '−0,8']);
  assert.deepEqual([A.graden(A.machine(R)), A.graden(A.hoek(L))], ['−38,7', '141,3']);
});
test('een instelling die niet past, wordt geweigerd', () => {
  for (const punt of [[0, 2], [-3, 2], [6, 1], [3, 0], [2, 5], [2.5, 1], [3, 1], [3, 2]]) assert.throws(() => A.punten({ punt }), /halve draai/, String(punt));
  for (const punt of [[5, -4], [1, 1], [4, 3], [5, 2]]) assert.doesNotThrow(() => A.punten({ punt }));
});
test('eigen getallen: niet de punten, breuken of hoeken uit de oefenvragen, de toets of de uitleg', () => {
  /* Oefenen, niveau Argument: a en b zijn hele getallen van −4 tot 4, niet 0. Verandert dat, dan moet deze test mee. */
  const lab = lees('bronnen/wiskundelab/labs/complexe-getallen/lab.js');
  assert.match(lab, /function vArg\(\)\{\s*const z=C\(nz\(-4,4\),nz\(-4,4\)\),/, 'vArg trekt a en b niet meer uit −4 … 4');
  const breuken = new Set(), hoeken = new Set();
  for (let a = -4; a <= 4; a++) for (let b = -4; b <= 4; b++) if (a && b) {
    breuken.add(A.getal(b / a));
    for (const g of [Math.atan2(b, a), Math.atan(b / a)]) for (const k of [0, 360, -360, 180, -180]) hoeken.add(A.graden(g * 180 / Math.PI + k));
  }
  /* het Toetslab: alle arg(…)-vragen en hun antwoorden en foutantwoorden */
  const bank = lees('site/toetslab/banken/complexe-getallen.vragen.js'), argvragen = bank.split('\n').filter(r => /ld:'arg'/.test(r));
  assert.ok(argvragen.length >= 3);
  for (const r of argvragen) for (const x of r.match(/-?\d+(\.\d+)?/g)) hoeken.add(A.graden(+x));
  const { rechts: R, links: L } = A.punten(), tekst = lab + bank + BRON.slice(BRON.indexOf('const HULP=')).replace(/\$\{[^}]*\}/g, '');
  assert.ok(Math.abs(R.a) > 4, 'het punt kan geen oefenvraag zijn');
  assert.ok(!breuken.has(A.getal(A.breuk(R))), 'de breuk komt voor in de oefenvragen');
  for (const g of [A.machine(R), A.hoek(L), A.hoek(L) - 360]) {
    assert.ok(!hoeken.has(A.graden(g)), `${A.graden(g)}° is een antwoord uit de oefenvragen of de toets`);
    assert.ok(!tekst.includes(A.graden(Math.abs(g))), `${A.graden(Math.abs(g))} staat al in het lab, de toets of een hulptekst`);
  }
  for (const p of [R, L]) assert.ok(!tekst.includes(A.naam(p)), `${A.naam(p)} staat al in het lab, de toets of een hulptekst`);
});
test('de hulptekst toont de animatie bij de stap Let op het kwadrant, met de punten uit het model', () => {
  const snap = HULP['cg-kwadrant'].snap, { rechts: R, links: L } = A.punten();
  assert.ok(snap.includes('<div data-uh-anim="halve-draai"></div>') && snap.includes(`${A.naam(R)} en ${A.naam(L)}`));
  assert.equal(Object.values(HULP).filter(h => /data-uh-anim="halve-draai"/.test((h.snap || '') + (h.meer || ''))).length, 1);
  assert.match(BRON, /HALVEDRAAI\.registreer\('halve-draai'\);/);
});
test('de stilstaande beelden tonen elk een eigen, af beeld', () => {
  for (const inst of VARIANTEN) {
    assert.deepEqual(STIL.map(t => A.toestand(t, inst).fase), [0, 1, 2, 3, 4, 5]);
    STIL.forEach((t, i) => {
      assert.ok(A.toestand(t, inst).af, `beeld ${i} is af`);
      if (i > 0) assert.ok(t - (A.begin(i) + A.LOOP) > .02, `beeld ${i} ligt ruim na de beweging`);
      if (i < A.FASEN - 1) assert.ok(A.begin(i + 1) - t > .04, `beeld ${i} ligt ruim voor de volgende fase`);
    });
    const [, , s2, s3, s4, s5] = STIL.map(t => A.toestand(t, inst)), { rechts: R, links: L } = A.punten(inst);
    assert.equal(s2.wijzer, A.machine(R)); assert.equal(s2.wijzer2, null); assert.ok(s3.oordeel && !s3.draai);
    assert.equal(s4.wijzer2, A.hoek(L)); assert.ok(s4.draai && !s4.eind); assert.equal(s5.boog, A.hoek(L)); assert.ok(s5.eind);
  }
});
test('de beweging: de wijzers draaien zonder sprong van en naar de hoeken uit het model', () => {
  for (const inst of VARIANTEN) {
    const { rechts: R, links: L } = A.punten(inst), m = A.machine(R); let vorig = A.toestand(0, inst);
    for (let i = 1; i <= 2000; i++) {
      const S = A.toestand(i / 2000, inst);
      assert.ok(S.fase === vorig.fase || S.fase === vorig.fase + 1);
      if (S.wijzer !== null) { assert.ok(Math.abs(S.wijzer) <= Math.abs(m) + 1e-9 && S.wijzer * m >= 0); if (vorig.wijzer !== null) assert.ok(Math.abs(S.wijzer - vorig.wijzer) < 1.5); else assert.ok(Math.abs(S.wijzer) < 1); }
      if (S.wijzer2 !== null) { assert.ok(S.wijzer2 >= m - 1e-9 && S.wijzer2 <= A.hoek(L) + 1e-9); if (vorig.wijzer2 !== null) assert.ok(S.wijzer2 >= vorig.wijzer2 && S.wijzer2 - vorig.wijzer2 < 4); else assert.ok(S.wijzer2 - m < 2); assert.equal(S.wijzer, m); }
      assert.ok(S.boog >= vorig.boog - 1e-9 && S.boog - vorig.boog < 6); if (S.fase < 5) assert.equal(S.boog, 0);
      vorig = S;
    }
  }
});
test('elk getal in elk beeld komt uit het model, in alle fasen en voor alle varianten', () => {
  for (const inst of VARIANTEN) for (const t of TIJDEN) {
    const { svg, tekst } = A.beeld(t, inst), S = A.toestand(t, inst), { rechts: R, links: L } = A.punten(inst), m = A.machine(R), G = gs(svg), waar = `t = ${t}`;
    assert.ok(svg.startsWith('<svg') && svg.endsWith('</svg>') && tekst && !/NaN|undefined|Infinity/.test(svg));
    const hoort = { kop: G.kop, 'punt-rechts': A.naam(R), 'punt-links': A.naam(L), 'tabel-punt-rechts': A.naam(R), 'tabel-punt-links': A.naam(L),
      'tabel-breuk-rechts': S.breuk ? `${A.deling(R)} = ${A.getal(A.breuk(R))}` : '?', 'tabel-breuk-links': S.breuk ? `${A.deling(L)} = ${A.getal(A.breuk(L))}` : '?',
      'tabel-hoek-rechts': S.oordeel ? `${A.graden(A.hoek(R))}°` : '?', 'tabel-hoek-links': S.draai ? `${A.graden(A.hoek(L))}°` : '?' };
    if (S.fase === 1) { hoort['been-rechts-a'] = A.getal(R.a); hoort['been-links-a'] = A.getal(L.a); if (S.benen > .5) { hoort['been-rechts-b'] = A.getal(R.b); hoort['been-links-b'] = A.getal(L.b); } }
    if (S.machine) hoort['hoek-machine'] = `${A.graden(m)}°`;
    if (S.draai) hoort['hoek-draai'] = '+ 180°';
    if (S.eind) hoort['hoek-links'] = `${A.graden(A.hoek(L))}°`;
    assert.deepEqual(G, hoort, waar);
    assert.ok(G.kop && !/\d/.test(G.kop));
    /* de getallen kloppen ook als getal, niet alleen als tekst */
    const num = s => +s.replace('−', '-').replace(',', '.').replace('°', '');
    if (S.breuk) for (const [k, p] of [['rechts', R], ['links', L]]) { const [b, a, uit] = G[`tabel-breuk-${k}`].split(/ \/ | = /).map(num); assert.deepEqual([b, a], [p.b, p.a]); bijna(uit, b / a, .0051); }
    if (S.draai) { bijna(num(G['tabel-hoek-links']), num(G['hoek-machine']) + 180, .0001); bijna(num(G['tabel-hoek-links']), Math.atan2(L.b, L.a) * 180 / Math.PI + (L.b < 0 ? 360 : 0), .0501); }
    if (S.oordeel) bijna(num(G['tabel-hoek-rechts']), Math.atan2(R.b, R.a) * 180 / Math.PI, .0501);
    /* er staat geen ander getal in het beeld (viewBox, maten en kleuren staan in attributen) */
    assert.deepEqual([...svg.matchAll(/<text(?![^>]*data-g=)[^>]*>([^<]*\d[^<]*)</g)].map(x => x[1]), [], waar);
    /* de punten staan op hun plek in het vlak, recht tegenover elkaar ten opzichte van 0 */
    const { OX, OY, U } = A.maten;
    for (const [k, p] of [['rechts', R], ['links', L]]) { const c = svg.match(new RegExp(`data-punt="${k}" cx="([\\d.]+)" cy="([\\d.]+)"`)); bijna(+c[1], OX + U * p.a, .06); bijna(+c[2], OY - U * p.b, .06); }
    /* de wijzers staan op de hoek uit het model en eindigen vlak voor hun punt */
    const W = Object.fromEntries([...svg.matchAll(/data-wijzer="(\w+)" data-graden="([-\d.]+)"><line[^>]*\/><path d="M([\d.]+) ([\d.]+)L/g)].map(x => [x[1], x.slice(2).map(Number)]));
    assert.deepEqual(Object.keys(W), [...(S.wijzer !== null ? ['machine'] : []), ...(S.wijzer2 !== null ? ['draai'] : [])], waar);
    for (const [k, g] of [['machine', S.wijzer], ['draai', S.wijzer2]]) if (W[k]) {
      bijna(W[k][0], g, .001); const [x, y] = A.opCirkel(g, A.lengte(R)); bijna(W[k][1], x, .06); bijna(W[k][2], y, .06);
    }
    if (S.machine) { const [px, py] = A.plek(R); bijna(Math.hypot(W.machine[1] - px, W.machine[2] - py), 12, .1); }       // de eerste wijzer wijst naar het punt rechts
    if (S.draai) { const [px, py] = A.plek(L); bijna(Math.hypot(W.draai[1] - px, W.draai[2] - py), 12, .1); }             // de tweede naar het punt links
    /* bogen, spoor en oordeel volgen de toestand */
    assert.equal(svg.includes('data-boog="machine"'), S.wijzer !== null && S.wijzer !== 0, waar);
    assert.equal(svg.includes('data-boog="draai"'), S.wijzer2 !== null && S.wijzer2 !== m, waar);
    assert.equal(svg.includes('data-boog="links"'), S.fase >= 5 && S.boog !== 0, waar);
    assert.equal(svg.includes('data-spoor'), S.fase === 3, waar);
    assert.equal(svg.includes('data-oordeel="rechts"'), S.oordeel, waar); assert.equal(svg.includes('data-oordeel="links"'), S.oordeel, waar);
    if (S.oordeel) { assert.ok(/data-oordeel="rechts"[^>]*>✓ hier wijst hij heen</.test(svg)); assert.ok(new RegExp(`data-oordeel="links"[^>]*>${S.draai ? '✓ hier wijst hij heen' : '✗ hier wijst hij niet heen'}<`).test(svg), waar); }
  }
});
test('de bogen eindigen op de hoek van hun wijzer', () => {
  for (const inst of VARIANTEN) for (const t of [.4, .6, .74, .8, .93, 1]) {
    const svg = A.beeld(t, inst).svg, S = A.toestand(t, inst), { R1, R2, R3 } = A.maten;
    for (const [k, g, straal] of [['machine', S.wijzer, R1], ['draai', S.wijzer2, R2], ['links', S.fase >= 5 ? S.boog : null, R3]]) {
      const b = svg.match(new RegExp(`data-boog="${k}" points="([^"]+)"`)); if (!b) continue;
      const pts = b[1].split(' ').map(p => p.split(',').map(Number)), [x, y] = A.opCirkel(g, straal), [bx, by] = A.opCirkel(k === 'draai' ? A.machine(S.P.rechts) : 0, straal);
      bijna(pts.at(-1)[0], x, .06); bijna(pts.at(-1)[1], y, .06); bijna(pts[0][0], bx, .06); bijna(pts[0][1], by, .06);
      for (const [px, py] of pts) bijna(Math.hypot(px - A.maten.OX, py - A.maten.OY), straal, .1);
    }
  }
});
test('letters in het beeld zijn minstens 14 px, de hoeken 19 px', () => {
  for (const t of STIL) {
    const svg = A.beeld(t).svg, maten = [...svg.matchAll(/font-size="(\d+)"/g)].map(x => +x[1]);
    assert.ok(maten.length >= 10 && maten.every(x => x >= 14));
    for (const x of svg.matchAll(/<text[^>]*font-size="(\d+)"[^>]*data-g="(?:hoek-|tabel-hoek-)/g)) assert.equal(+x[1], 19);
  }
});
test('elke fase heeft één vaste zin, met alleen getallen uit het model', () => {
  for (const inst of VARIANTEN) {
    const T = A.teksten(inst), { rechts: R, links: L } = A.punten(inst), m = A.graden(A.machine(R)), h = A.graden(A.hoek(L));
    assert.equal(T.length, A.FASEN); assert.equal(new Set(T).size, A.FASEN);
    const mag = new Set([m, h, '180', A.getal(A.breuk(R)), ...[R, L].flatMap(p => [A.getal(p.a), A.getal(p.b), A.getal(Math.abs(p.a)), A.getal(Math.abs(p.b))])].map(x => x.replace('−', '')));
    T.forEach((z, i) => {
      assert.ok(z.length > 60 && z.length < 190 && !/undefined|NaN/.test(z), z);
      for (const x of z.replace(/tan⁻¹/g, 'tan').match(/\d+(,\d+)?/g) || []) assert.ok(mag.has(x), `fase ${i}: ${x}`);
      assert.equal(A.beeld(STIL[i], inst).tekst, z);
      /* de zin verandert niet binnen een fase: het bijschrift wordt alleen bij een nieuwe fase voorgelezen */
      const van = i ? A.begin(i) : 0, tot = i < A.FASEN - 1 ? A.begin(i + 1) : 1; for (const f of [0, .01, .5, .99]) assert.equal(A.beeld(van + (tot - van) * f, inst).tekst, z);
    });
    assert.ok(T[0].includes(A.naam(R)) && T[0].includes(A.naam(L)) && T[0].includes(A.kwadrant(R)) && T[0].includes(A.kwadrant(L)));
    assert.ok(T[1].includes(`${A.deling(R)} = ${A.getal(A.breuk(R))}`) && T[1].includes(`${A.deling(L)} = ${A.getal(A.breuk(L))}`));
    assert.ok(T[2].includes(`tan⁻¹(${A.getal(A.breuk(R))}) = ${m}°`)); assert.ok(T[4].includes(`${m}° + 180° = ${h}°`)); assert.ok(T[5].includes(`${m}°`) && T[5].includes(`${h}°`));
  }
});
