/* Hulpknoppen van #2277: de animaties en elk rekenvoorbeeld in de hulpteksten van de zes klassieke rekenlabs en Machten van 10.
   Draai: node --test bronnen/tests/uitleghulp-klassiek-rekenen.test.mjs */
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { keur } from './animatie-keuring.mjs';
globalThis.window = globalThis;
globalThis.document = { addEventListener() {} };
const url = p => new URL('../../site/' + p, import.meta.url), lees = p => readFileSync(url(p), 'utf8');
const K = await import(url('rekenen/klassiek-uitleghulp.js')), S = await import(url('natuurkunde/schaallab/uitleghulp.js'));
const { routes } = await import(url('natuurkunde/schaallab/werkvormen.js'));
const A = globalThis.UitlegHulp.animaties, X = K.MODEL, Y = S.MODEL;
const bijna = (a, b, e = 1e-9) => assert.ok(Math.abs(a - b) <= e, `${a} ≠ ${b}`), maal = r => r.reduce((a, b) => a * b, 1);
const ggd = (a, b) => b ? ggd(b, a % b) : a, waarde = ([t, n]) => t / n;
const LABS = [...Object.entries(K.HULP).map(([id, h]) => [id, h, 'rekenen/']), ['schaallab', S.HULP, 'natuurkunde/schaallab/']];

test('elke animatie: eigen zin per beeld, letters minstens 14 px, geen NaN, en ze wordt gebruikt', () => {
  const alles = JSON.stringify(LABS.map(l => l[1])), eigen = Object.entries(A).filter(([k]) => /^(kl|mt)-/.test(k));
  assert.equal(eigen.length, 53);
  for (const [k, a] of eigen) {
    const T = Array.from({ length: a.fasen }, (_, i) => a.teken(i / (a.fasen - 1)).tekst);
    keur({ FASEN: a.fasen, teksten: () => T, beeld: a.teken });
    assert.ok(alles.includes(`data-uh-anim=\\"${k}\\"`), `${k} staat in geen hulptekst`);
  }
  for (const [, k] of alles.matchAll(/data-uh-anim=\\"([^"\\]+)/g)) assert.ok(A[k], `${k} bestaat niet`);
});
test('de hulpteksten blijven kort en elke link bestaat', () => {
  for (const [id, hulp, map] of LABS) {
    for (const [k, v] of Object.entries(hulp)) for (const w of ['snap', 'meer']) if (v[w]) {
      const n = v[w].replace(/<[^>]+>/g, ' ').trim().split(/\s+/).length;
      assert.ok(n >= 25 && n <= 80, `${id} ${k}: ${n} woorden`);
    }
    for (const v of [...(hulp.vervolg || []), ...Object.values(hulp).flatMap(h => h.voorkennis || [])]) if (v.naar) assert.ok(existsSync(url(map + v.naar.split(/[?#]/)[0])), `${id}: ${v.naar}`);
  }
});
test('Machten van 10: elke stap van elke route heeft hulp of een reden', () => {
  const ids = Object.entries(routes).flatMap(([r, st]) => st.map((_, i) => `${r}-${i}`));
  assert.deepEqual(Object.keys(S.HULP).filter(k => k !== 'vervolg').sort(), ids.sort());
  for (const k of ids) assert.ok(S.HULP[k].snap || S.HULP[k].geen, k);
});
test('staartdelen en priemgetallen: elk voorbeeld nagerekend', () => {
  let rest = 0, uit = ''; [...String(X.geld.deeltal)].forEach((c, i) => { const n = rest * 10 + Number(c), q = Math.floor(n / X.geld.deler); rest = n % X.geld.deler; uit += q; assert.deepEqual(X.geld.rij[i], [n, q, rest]); });
  assert.equal(Number(uit), X.geld.deeltal / X.geld.deler);
  assert.equal(X.past.q * X.past.deler + X.past.rest, X.past.deel); assert.ok(X.past.rest < X.past.deler);
  assert.equal(X.nul.deeltal / X.nul.deler, X.nul.goed); bijna(X.komma.deeltal / X.komma.deler, X.komma.uit); assert.equal(X.terug.uit * X.terug.deler + X.terug.rest, X.terug.deeltal);
  assert.equal(3 + 4, X.negen.som); assert.equal(X.negen.n % 9, X.negen.som % 9); assert.equal(X.vier.n % 4, X.vier.twee % 4); assert.equal(100 % 4, 0);
  for (const [k, n] of [['zes', 6], ['zeven', 7]]) assert.deepEqual(X.tegels[k], [1, 2, 3, 4].filter(d => d * d <= n && n % d === 0).map(d => [d, n / d]));
  assert.deepEqual(X.paren.p.map(maal), X.paren.p.map(() => X.paren.n)); assert.equal(maal(X.breek.factoren), X.breek.n);
  for (const r of [X.bomen.een, X.bomen.twee, X.bomen.blad]) assert.equal(maal(r), X.bomen.n);
  X.trap.delers.forEach((d, i) => assert.equal(X.trap.rij[i] / d, X.trap.rij[i + 1])); assert.equal(maal(X.macht.factoren), X.macht.uit);
  assert.equal(ggd(X.touw.a, X.touw.b), X.touw.ggd); assert.deepEqual([maal(X.venn.a), maal(X.venn.b), maal(X.venn.samen)], [12, 18, ggd(12, 18)]);
  assert.equal(X.toren.a * X.toren.b / ggd(X.toren.a, X.toren.b), X.toren.kgv); assert.equal(ggd(X.vierkanten.a, X.vierkanten.b), X.vierkanten.ggd);
});
test('cijferen, getalproeven, breuken en worteltrekken: elk voorbeeld nagerekend', () => {
  assert.equal(X.wissel.a + X.wissel.b, X.wissel.uit); assert.equal(X.leen.a - X.leen.b, X.leen.uit); assert.equal(X.nullen.a - X.nullen.b, X.nullen.uit);
  assert.deepEqual([X.tuin.a * 4, X.tuin.a * 10], X.tuin.delen); assert.equal(X.tuin.a * X.tuin.b, X.tuin.uit); assert.equal(X.tuin.delen[0] + X.tuin.delen[1], X.tuin.uit);
  assert.equal(X.klok.a + X.klok.b, X.klok.som); assert.equal((X.klok.rest(X.klok.a) + X.klok.rest(X.klok.b)) % 9, X.klok.rest(X.klok.som));
  assert.equal(X.elf.n % 11, X.elf.rest); assert.equal(X.rond.goed % 9, X.rond.fout % 9); assert.notEqual(X.rond.goed, X.rond.fout);
  assert.equal(X.dozen.deeltal / X.dozen.deler, X.dozen.uit); assert.equal(X.streep.a * X.streep.b / ggd(X.streep.a, X.streep.b), X.streep.kgv);
  bijna(waarde(X.pizza.a) + waarde(X.pizza.b), waarde(X.pizza.uit)); bijna(waarde(X.plak.a) * waarde(X.plak.b), waarde(X.plak.uit)); bijna(X.bekers.liter / X.bekers.beker, X.bekers.uit);
  bijna(waarde(X.vergelijk.a), X.vergelijk.tellers[0] / X.vergelijk.noemer); bijna(waarde(X.vergelijk.b), X.vergelijk.tellers[1] / X.vergelijk.noemer);
  assert.equal(X.brood.prijs / X.brood.n, X.brood.een); assert.equal(X.brood.een * X.brood.vraag, X.brood.uit);
  const P = X.plein; assert.equal((P.tien + P.een) ** 2, P.opp); assert.equal(P.opp - P.tien ** 2, P.rest); assert.equal(2 * P.tien * P.een + P.een ** 2, P.rest);
  const R = X.rand; assert.equal((R.a + 2) ** 2, R.opp); assert.equal(R.opp - R.a ** 2, R.over); assert.equal(R.twee, R.over); assert.equal(R.tien, (R.a + 10) ** 2 - R.a ** 2); assert.ok(R.tien > R.over);
  for (const [a, b] of X.zoom) assert.ok(a * a < 3 && b * b > 3); bijna(X.honderd.zijde ** 2, X.honderd.opp);
});
test('Machten van 10: elk voorbeeld nagerekend', () => {
  for (const [e, g] of Y.rij) assert.equal(10 ** e, g); Y.groei.forEach((v, i) => assert.equal(v, 10 ** i)); Y.klein.forEach((v, i) => bijna(v, 10 ** -i)); Y.schuif.forEach((v, i) => bijna(v, 10 ** -i));
  bijna(Y.nota.voor * 10 ** Y.nota.exp, Y.nota.getal); assert.equal(Y.stapel.flat / Y.stapel.bus, Y.stapel.keer); assert.equal(Y.eenheid.cm * 10 / Y.eenheid.mm, Y.eenheid.keer);
  bijna(.3 * 1000, 300); bijna(.3 / 1000, .0003); bijna(Y.klei.r ** 3, Y.klei.a ** 2 * Y.klei.b, 1e-6);
  assert.equal(Math.round(Y.maan.afstand / Y.maan.aarde), 30); assert.equal(Math.floor(.24 * Y.maan.afstand / Y.maan.aarde), 7);
  bijna(299792458 * 365.25 * 86400 / 1e15, 9.46, .01);
});
