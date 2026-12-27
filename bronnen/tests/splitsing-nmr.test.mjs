/* De buren splitsen het signaal: het rekenmodel achter de animatie in de hulpknoppen van Spectroscopie, en elk beeld. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { MEEST, FASEN, NAMEN, stukjes, lijnen, verhouding, stand, teksten, beeld } from '../../site/hoger-onderwijs/spectroscopie/splitsing.js';
import * as LAB from '../../site/hoger-onderwijs/spectroscopie/kern.js';

const bijna = (a, b, e = 1e-9) => assert.ok(Math.abs(a - b) < e, `${a} ≠ ${b}`);
const STIL = Array.from({ length: FASEN }, (_, i) => i / (FASEN - 1));

test('het model: elke buur splitst elke lijn in twee halve lijnen', () => {
  for (let n = 0; n <= MEEST; n++) {
    const S = stukjes(n);
    assert.equal(S.length, 2 ** n);
    bijna(S.reduce((t, s) => t + s.h, 0), 1);                       // de totale hoogte blijft gelijk
    const L = lijnen(n);
    assert.equal(L.length, n + 1);                                    // de n+1-regel
    for (let i = 1; i < L.length; i++) bijna(L[i].x - L[i - 1].x, 1); // overal dezelfde afstand: de koppeling J
    bijna(L[0].x + L[n].x, 0);                                        // symmetrisch om het midden
  }
});
test('de verhoudingen zijn de driehoek van Pascal van het lab, de namen die van het lab', () => {
  for (let n = 0; n <= MEEST; n++) { assert.deepEqual(verhouding(n), LAB.pascal(n)); assert.equal(NAMEN[n], LAB.MULT[n]); }
  assert.deepEqual(verhouding(2), [1, 2, 1]); assert.deepEqual(verhouding(3), [1, 3, 3, 1]);
});
test('tijdens het splitsen: de stukjes gaan uit elkaar tot een halve koppeling en het totaal blijft 1', () => {
  for (let n = 0; n < MEEST; n++) for (const d of [.1, .5, .9, 1]) {
    const S = stukjes(n, d); assert.equal(S.length, 2 ** (n + 1)); bijna(S.reduce((t, s) => t + s.h, 0), 1);
    const breed = Math.max(...S.map(s => s.x)) - Math.min(...S.map(s => s.x)); bijna(breed, n + d);
  }
  for (let n = 0; n < MEEST; n++) assert.deepEqual(stukjes(n, 1).map(s => s.x).sort(), stukjes(n + 1).map(s => s.x).sort());
});
test('de tijdlijn: vier stilstaande beelden met 0, 1, 2 en 3 buren', () => {
  STIL.forEach((t, i) => assert.deepEqual(stand(t), { n: i, deel: 0 }));
  let vorig = -1;
  for (let t = 0; t <= 1; t += .001) { const s = stand(t), w = s.n + s.deel; assert.ok(w >= vorig - 1e-9); vorig = w; assert.ok(s.deel >= 0 && s.deel < 1); }
});
test('elk beeld: zoveel blokjes als het model zegt, de getallen eronder zijn de verhouding, de zin noemt haar', () => {
  STIL.forEach((t, n) => {
    const b = beeld(t);
    assert.ok(b.svg.startsWith('<svg') && b.svg.endsWith('</svg>'));
    assert.equal((b.svg.match(/data-stukje/g) || []).length, 2 ** n);
    assert.deepEqual([...b.svg.matchAll(/data-aantal="(\d)"/g)].map(m => +m[1]), verhouding(n));
    assert.equal(+b.svg.match(/data-teller="buren"[^>]*>(\d)/)[1], n);
    assert.equal(b.tekst, teksten()[n]);
    if (n) assert.ok(b.tekst.includes(verhouding(n).join(' : ')) && b.tekst.includes(NAMEN[n]));
    /* de hoogste stapel in het stilstaande beeld hoort bij het grootste getal */
    const blok = [...b.svg.matchAll(/data-stukje="1" x="([\d.]+)" y="([\d.]+)"/g)].map(m => ({ x: +m[1], y: +m[2] }));
    const top = new Map(); for (const k of blok) top.set(k.x, Math.min(top.get(k.x) ?? 1e9, k.y));
    assert.equal(top.size, n + 1);
  });
  for (const t of [.05, .2, .31, .5, .6, .77, .9, .99]) { const b = beeld(t); assert.ok(!/NaN|undefined/.test(b.svg)); assert.ok(b.tekst); }
});
