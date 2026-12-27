/* Latch en flipflop naast elkaar: het rekenmodel achter de animatie in de hulpknoppen van Digitale techniek, en elk beeld. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { DUUR, FASEN, FLANKEN, D_WISSELS, MOMENTEN, klok, dIn, latch, flipflop, SIGNALEN, TEKSTEN, zinNr, pad, beeld } from '../../site/techniek/logische-schakelingen/latch-flipflop.js';

const TIJDEN = []; for (let x = 0; x <= DUUR * 100; x++) TIJDEN.push(x / 100);

test('de klok: vier keer hoog, met een flank op 1, 5, 9 en 13', () => {
  const flanken = []; let vorig = klok(0);
  for (const x of TIJDEN) { const k = klok(x); if (k && !vorig) flanken.push(x); vorig = k; }
  assert.deepEqual(flanken, FLANKEN);
  assert.equal(klok(0), 0); assert.equal(klok(2), 1); assert.equal(klok(3), 0);
});
test('de latch: gelijk aan D zolang de klok hoog is, anders onveranderd', () => {
  let vorig = latch(0);
  for (const x of TIJDEN) {
    const q = latch(x);
    if (klok(x)) assert.equal(q, dIn(x), `latch volgt D op ${x}`);
    else if (klok(x - .01) === 0 && x > 0) assert.equal(q, vorig, `latch onthoudt op ${x}`);
    vorig = q;
  }
});
test('de flipflop: verandert alleen op een flank en is dan gelijk aan D op dat moment', () => {
  let vorig = flipflop(0); const wissels = [];
  for (const x of TIJDEN) { const q = flipflop(x); if (q !== vorig) wissels.push(x); vorig = q; }
  for (const w of wissels) assert.ok(FLANKEN.includes(w), `flipflop wisselt op ${w}`);
  for (const f of FLANKEN) assert.equal(flipflop(f), dIn(f));
  for (let i = 0; i < FLANKEN.length; i++) { const eind = FLANKEN[i + 1] ?? DUUR; for (const x of TIJDEN) if (x >= FLANKEN[i] && x < eind) assert.equal(flipflop(x), dIn(FLANKEN[i])); }
});
test('de vijf zinnen kloppen met het model', () => {
  assert.equal(TEKSTEN.length, FASEN);
  /* zin 1 (0 tot 4): de klok was hoog, D was 0, beide uitgangen 0; D wordt 1 terwijl de klok laag is */
  for (const x of TIJDEN) if (x <= 4) { assert.equal(latch(x), 0); assert.equal(flipflop(x), 0); }
  assert.equal(dIn(4), 1); assert.equal(klok(3.5), 0);
  /* zin 2 (4 tot 8): op de flank beide 1; D wordt 0 terwijl de klok hoog is; latch volgt, flipflop blijft 1 */
  assert.equal(latch(5), 1); assert.equal(flipflop(5), 1);
  assert.equal(klok(6), 1); assert.equal(dIn(6), 0); assert.equal(latch(6), 0); assert.equal(flipflop(6), 1); assert.equal(flipflop(8), 1);
  /* zin 3 (8 tot 12): flipflop neemt 0 over; een korte puls: de latch laat hem door, de flipflop niet */
  assert.equal(flipflop(9), 0);
  assert.equal(dIn(10.3), 1); assert.equal(klok(10.3), 1); assert.equal(latch(10.3), 1); assert.equal(latch(10.7), 0);
  for (const x of TIJDEN) if (x >= 9 && x < 13) assert.equal(flipflop(x), 0);
  /* zin 4 (12 tot 16): D werd 1 terwijl de klok laag was; pas op de flank beide 1 */
  assert.equal(dIn(12), 1); assert.equal(klok(11.5), 0); assert.equal(latch(12.9), 0); assert.equal(flipflop(12.9), 0);
  assert.equal(latch(13), 1); assert.equal(flipflop(13), 1); assert.equal(latch(DUUR), 1); assert.equal(flipflop(DUUR), 1);
  /* de korte puls valt tussen twee flanken */
  assert.ok(D_WISSELS.some(([m, v]) => v === 1 && FLANKEN.every(f => !(f >= m && f < m + .6))));
});
test('de tijdlijn en elk beeld', () => {
  assert.equal(zinNr(0), 0);
  for (let i = 1; i < FASEN; i++) { assert.equal(zinNr(i / (FASEN - 1)), i); assert.equal(zinNr(i / (FASEN - 1) - .01), i); assert.equal(zinNr((i - 1) / (FASEN - 1) + .01), i); }
  assert.ok(MOMENTEN.every((m, i) => !i || m > MOMENTEN[i - 1]));
  for (const t of [0, .25, .5, .75, 1, .07, .33, .41, .62, .66, .9]) {
    const b = beeld(t), nu = t * DUUR;
    assert.ok(b.svg.startsWith('<svg') && !/NaN|undefined/.test(b.svg));
    assert.equal(b.tekst, TEKSTEN[zinNr(t)]);
    assert.equal((b.svg.match(/data-flank=/g) || []).length, FLANKEN.filter(f => f <= nu).length);
    for (const s of SIGNALEN) {
      assert.equal(+b.svg.match(new RegExp(`data-waarde="${s.id}"[^>]*>(\\d)<`))[1], s.f(nu));
      assert.ok(b.svg.includes(`d="${pad(s.f, nu, 44 + SIGNALEN.indexOf(s) * 50)}"`));
    }
  }
  /* het pad heeft een sprong op elk moment dat het signaal verandert, en nergens anders */
  for (const s of SIGNALEN) { let n = 0, v = s.f(0); for (const m of MOMENTEN) { if (s.f(m) !== v) { n++; v = s.f(m); } } assert.equal((pad(s.f, DUUR, 100).match(/V/g) || []).length, n); }
});
