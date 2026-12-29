/* Terugkoppeling: het rekenmodel achter de animatie in de hulpknoppen (issue #2266), en elk getal in elk beeld. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { STANDAARD, RONDJES, FASEN, GRENS, ROUTE, rondje, verloop, toestand, teksten, beeld, getal, inBeeld, opRoute, opLijn } from '../../site/biologie/terugkoppeling.js';
import { LEVELS } from '../../site/biologie/hormonen/vragen.js';
import { HULP } from '../../site/biologie/hormonen/uitleghulp.js';

const bijna = (a, b, e = 1e-9) => assert.ok(Math.abs(a - b) < e, `${a} ≠ ${b}`);
const VARIANTEN = [
  undefined,                                  // zoals in Hormonen, stappen Negatieve en Positieve terugkoppeling
  { model: { start: 84 } },                   // een variant: de waarde begint onder de norm
  { model: { norm: 40, start: 104, sterkte: .25 } }
];
const model = inst => ({ ...STANDAARD, ...(inst && inst.model) });
const STIL = Array.from({ length: FASEN }, (_, i) => i / (FASEN - 1));   // de beelden bij "minder beweging"
const TIJDEN = [...STIL, .02, .05, .06, .09, .1, .12, .13, .16, .2, .22, .25, .27, .31, .34, .4, .45, .46, .5, .55, .6, .62, .66, .7, .74, .78, .8, .83, .88, .92, .95, .98];

test('één rondje: meten, vergelijken met de norm, reageren', () => {
  for (const inst of VARIANTEN) for (const omkering of [true, false]) for (const w of [model(inst).start, model(inst).norm + 7, model(inst).norm - 12]) {
    const m = model(inst), r = rondje(w, omkering, m);
    assert.equal(r.gemeten, w); assert.equal(r.afwijking, w - m.norm); bijna(r.reactie, m.sterkte * (w - m.norm));
    bijna(r.verandering, omkering ? -r.reactie : r.reactie); bijna(r.nieuw, w + r.verandering);
    /* met omkering gaat de verandering tegen de afwijking in, zonder omkering gaat ze mee */
    assert.equal(Math.sign(r.verandering), omkering ? -Math.sign(r.afwijking) : Math.sign(r.afwijking));
  }
  bijna(rondje(STANDAARD.norm, true).verandering, 0); assert.equal(rondje(STANDAARD.norm, false).nieuw, STANDAARD.norm);   // op de norm gebeurt er niets
});
test('het enige verschil tussen de twee delen is het teken van de reactie', () => {
  for (const inst of VARIANTEN) {
    const m = model(inst), a = rondje(m.start, true, m), b = rondje(m.start, false, m);
    assert.deepEqual([a.gemeten, a.afwijking, a.reactie], [b.gemeten, b.afwijking, b.reactie]); bijna(a.verandering, -b.verandering);
  }
});
test('de rondjes achter elkaar volgen de formule: afwijking × (1 ∓ sterkte) per rondje', () => {
  for (const inst of VARIANTEN) for (const omkering of [true, false]) {
    const m = model(inst), V = verloop(omkering, m, 8), f = omkering ? 1 - m.sterkte : 1 + m.sterkte;
    assert.equal(V[0].gemeten, m.start); assert.equal(verloop(omkering, m).length, RONDJES);
    V.forEach((r, i) => { bijna(r.gemeten - m.norm, (m.start - m.norm) * f ** i, 1e-9); if (i) assert.equal(r.gemeten, V[i - 1].nieuw); });
  }
});
test('met omkering komt de waarde terug bij de norm, zonder omkering loopt ze steeds verder weg', () => {
  for (const inst of VARIANTEN) {
    const m = model(inst), met = verloop(true, m, 30), zonder = verloop(false, m, 30), afst = r => Math.abs(r.nieuw - m.norm);
    for (let i = 1; i < 30; i++) {
      assert.ok(afst(met[i]) < afst(met[i - 1]), 'dichter bij de norm'); assert.ok(Math.abs(met[i].verandering) < Math.abs(met[i - 1].verandering), 'de reactie wordt kleiner');
      assert.ok(afst(zonder[i]) > afst(zonder[i - 1]), 'verder weg'); assert.ok(Math.abs(zonder[i].verandering) > Math.abs(zonder[i - 1].verandering), 'de reactie wordt groter');
      assert.equal(Math.sign(met[i].nieuw - m.norm), Math.sign(m.start - m.norm), 'schiet niet door de norm heen');
    }
    assert.ok(afst(met.at(-1)) < 1e-3 * Math.abs(m.start - m.norm)); assert.ok(afst(zonder.at(-1)) > 1e2 * Math.abs(m.start - m.norm));
  }
});
test('de standaardgetallen: de afgesproken beelden', () => {
  assert.deepEqual(verloop(true).map(r => [r.gemeten, r.afwijking, r.verandering, r.nieuw]), [[140, 40, -20, 120], [120, 20, -10, 110], [110, 10, -5, 105]]);
  assert.deepEqual(verloop(false).map(r => [r.gemeten, r.afwijking, r.verandering, r.nieuw]), [[140, 40, 20, 160], [160, 60, 30, 190], [190, 90, 45, 235]]);
  assert.deepEqual(STIL.map(t => toestand(t).waarde), [140, 120, 110, 105, 140, 160, 190, 235]);
  for (const inst of VARIANTEN) for (const o of [true, false]) for (const r of verloop(o, model(inst))) for (const x of Object.values(r)) assert.ok(Number.isInteger(x), 'hele getallen in beeld');
});
test('eigen getallen: de animatie staat in de hulp en verklapt geen oefenvraag', () => {
  for (const id of ['r-negatief', 'r-positief']) assert.ok(HULP[id].snap.includes('<div data-uh-anim="terugkoppeling"></div>'), id);
  assert.equal(Object.values(HULP).filter(h => /data-uh-anim="terugkoppeling"/.test((h.snap || '') + (h.meer || ''))).length, 2);
  const vragen = JSON.stringify(LEVELS), mijn = [true, false].flatMap(o => verloop(o).flatMap(r => [r.gemeten, r.nieuw]));
  for (const g of new Set(mijn)) assert.ok(!new RegExp(`(^|[^\\d,.])${g}([^\\d,.]|$)`).test(vragen), `${g} komt voor in vragen.js`);
});
test('de stilstaande beelden tonen elk een eigen fase, en elk is af', () => {
  assert.equal(FASEN, 8); assert.equal(GRENS.length, FASEN - 1); GRENS.reduce((a, b) => (assert.ok(b > a), b));
  for (const inst of VARIANTEN) {
    assert.deepEqual(STIL.map(t => toestand(t, inst).fase), [0, 1, 2, 3, 4, 5, 6, 7]);
    assert.deepEqual(STIL.map(t => toestand(t, inst).omkering), [true, true, true, true, false, false, false, false]);
    assert.deepEqual(STIL.map(t => toestand(t, inst).ronde), [0, 1, 2, 3, 0, 1, 2, 3]);
    STIL.forEach((t, i) => {
      if (i > 0) assert.ok(t - GRENS[i - 1] > .03, `beeld ${i} ligt ruim na de grens`); if (i < FASEN - 1) assert.ok(GRENS[i] - t > .03, `beeld ${i} ligt ruim voor de grens`);
      const S = toestand(t, inst), m = model(inst);
      assert.equal(S.onderweg, false, 'het signaal is rond'); assert.equal(S.p, 1);
      if (S.ronde) { assert.deepEqual(S.toon, { meten: true, centrum: true, reactie: true }); assert.equal(S.waarde, S.R.nieuw); assert.deepEqual(S.R, verloop(S.omkering, m)[S.ronde - 1]); assert.equal(S.spoor.length, S.ronde); }
      else { assert.deepEqual(S.toon, { meten: false, centrum: false, reactie: false }); assert.equal(S.waarde, m.start); assert.deepEqual(S.spoor, []); }
      assert.ok(!beeld(t, inst).svg.includes('data-signaal') && !beeld(t, inst).svg.includes('data-halte'));
    });
  }
});
test('tijdens een rondje: het signaal gaat de kring rond en de vakken vullen zich in die volgorde', () => {
  for (let f = 1; f < FASEN; f++) {
    if (f === 4) continue; const van = GRENS[f - 1], tot = (f - .08) / (FASEN - 1); let vorigP = -1, vorigToon = 0;
    for (let i = 0; i <= 200; i++) {
      const t = van + (tot - van) * i / 200, S = toestand(t), n = S.toon.meten + S.toon.centrum + S.toon.reactie;
      assert.equal(S.fase, f); assert.ok(S.p >= vorigP && n >= vorigToon); vorigP = S.p; vorigToon = n;
      assert.deepEqual([S.toon.meten, S.toon.centrum, S.toon.reactie], [S.p >= .25, S.p >= .5, S.p >= .75]);
      if (S.p < .86) assert.equal(S.waarde, S.R.gemeten, 'de waarde verandert pas als de reactie aankomt');
      assert.ok((S.waarde - S.R.gemeten) * (S.waarde - S.R.nieuw) <= 0, 'de waarde ligt tussen oud en nieuw');
    }
    assert.equal(toestand(van).p, 0); bijna(toestand(tot).p, 1); assert.equal(toestand(tot).waarde, toestand(tot).R.nieuw);
  }
  /* het signaal begint en eindigt bij de waarde en is op de haltes bij het juiste vak; het loopt over de getekende lijnen */
  assert.deepEqual(opRoute(0), ROUTE[0][0]); assert.deepEqual(opRoute(1), ROUTE[3][2]);
  for (let i = 0; i <= 400; i++) { const [x, y] = opRoute(i / 400), stuk = ROUTE[Math.min(3, Math.floor(i / 100))]; assert.ok(stuk.slice(1).some((b, j) => { const a = stuk[j]; return (x === a[0] && x === b[0] && (y - a[1]) * (y - b[1]) <= 1e-9) || (y === a[1] && y === b[1] && (x - a[0]) * (x - b[0]) <= 1e-9); }), `p = ${i / 400}: naast de lijn`); }
});
test('elk getal in elk beeld komt uit het model, in alle fasen en voor alle varianten', () => {
  for (const inst of VARIANTEN) for (const t of TIJDEN) {
    const m = model(inst), { svg, tekst } = beeld(t, inst), S = toestand(t, inst), fase = GRENS.filter(g => t >= g).length;
    assert.ok(svg.startsWith('<svg') && svg.endsWith('</svg>') && tekst); assert.equal(S.fase, fase);
    const omkering = fase < 4, R = fase % 4 ? verloop(omkering, m)[fase % 4 - 1] : null;
    assert.deepEqual(S.R, R); assert.equal(S.omkering, omkering);
    const gezien = Object.fromEntries([...svg.matchAll(/data-getal="([a-z]+)"[^>]*>([\d,]+)</g)].map(x => [x[1], x[2]]));
    const moet = { waarde: inBeeld(S), norm: getal(m.norm) };
    if (S.toon.meten) moet.gemeten = getal(R.gemeten); if (S.toon.centrum) moet.afwijking = getal(Math.abs(R.afwijking)); if (S.toon.reactie) moet.reactie = getal(Math.abs(R.verandering));
    assert.deepEqual(gezien, moet, `t = ${t}`);
    /* de waarde in het vak: oud, nieuw of er (afgerond) tussenin */
    const w = +gezien.waarde.replace(',', '.'); if (R) assert.ok((w - R.gemeten) * (w - R.nieuw) <= 0); else assert.equal(w, m.start); bijna(w, S.waarde, .5001);
    /* er staat geen ander getal in het beeld (viewBox, maten en kleuren staan in attributen) */
    assert.deepEqual([...svg.matchAll(/>([^<]*\d[^<]*)</g)].map(x => x[1]).filter(x => !/^\d+(,\d)?$/.test(x)), []);
    assert.equal((svg.match(/data-getal=/g) || []).length, Object.keys(moet).length);
    /* de woorden bij de getallen volgen het teken uit het model */
    if (S.toon.centrum) assert.ok(svg.includes(`> ${R.afwijking > 0 ? 'boven' : 'onder'} de norm<`));
    if (S.toon.reactie) { assert.ok(svg.includes(`> ${R.verandering < 0 ? 'eraf' : 'erbij'}<`)); assert.equal(R.verandering < 0, omkering === R.afwijking > 0); }
    /* titel, teken op de kring en de woorden in het midden zeggen alle drie hetzelfde */
    assert.ok(svg.includes(`data-deel="${omkering ? 'met' : 'zonder'}"`) && svg.includes(`data-omkering="${omkering ? 'ja' : 'nee'}"`) && svg.includes(omkering ? '>werkt tegen<' : '>versterkt<'));
    assert.equal(svg.includes('M62 54v14'), !omkering, 'een − met omkering, een + zonder');
    /* de lijn onderaan: norm, waarde van nu en de eerdere waarden staan op hun plek */
    bijna(+svg.match(/data-norm x1="([\d.]+)"/)[1], opLijn(m.norm, m), .06); bijna(+svg.match(/data-punt cx="([\d.]+)"/)[1], opLijn(S.waarde, m), .06);
    const spoor = [...svg.matchAll(/data-spoor="\d" cx="([\d.]+)"/g)].map(x => +x[1]); assert.equal(spoor.length, fase % 4);
    spoor.forEach((x, i) => bijna(x, opLijn(verloop(omkering, m)[i].gemeten, m), .06));
    for (const x of [opLijn(m.norm, m), opLijn(S.waarde, m), ...spoor]) assert.ok(x >= 24 && x <= 336, 'past op de lijn');
    /* het signaal en het ingekleurde vak */
    assert.equal(svg.includes('data-signaal'), S.onderweg); assert.equal(svg.includes('data-halte'), S.onderweg);
    if (S.onderweg) { const [x, y] = opRoute(S.p), c = svg.match(/data-signaal cx="([\d.]+)" cy="([\d.]+)"/); bijna(+c[1], x, .06); bijna(+c[2], y, .06); assert.ok(svg.includes(`data-halte="${S.toon.reactie ? 'reactie' : S.toon.centrum ? 'centrum' : S.toon.meten ? 'meten' : 'waarde'}"`)); }
    for (const naam of ['waarde', 'meten', 'regelcentrum', 'reactie']) assert.ok(svg.includes(`>${naam}<`), naam);
  }
});
test('de waarde op de lijn: verder van de norm is verder op de lijn, voor beide delen dezelfde schaal', () => {
  for (const inst of VARIANTEN) { const m = model(inst); for (const [a, b] of [[m.norm, m.start], [m.norm - 1, m.norm + 1]]) assert.equal(Math.sign(opLijn(b, m) - opLijn(a, m)), Math.sign(b - a)); bijna(opLijn(m.norm + 10, m) - opLijn(m.norm, m), opLijn(m.start + 10, m) - opLijn(m.start, m)); }
  assert.ok(opLijn(105) - opLijn(100) > 8, 'ook de laatste stap is te zien');
});
test('letters in het beeld zijn minstens 14 px, getallen 19 px', () => {
  for (const t of [0, .25, 3 / 7, 1]) {
    const svg = beeld(t).svg, maten = [...svg.matchAll(/font-size="(\d+)"/g)].map(x => +x[1]);
    assert.ok(maten.length >= 8 && maten.every(x => x >= 14)); for (const x of svg.matchAll(/data-getal="[a-z]+" font-size="(\d+)"/g)) assert.equal(+x[1], 19);
  }
});
test('elke fase heeft één vaste zin, met alleen getallen uit het model', () => {
  for (const inst of VARIANTEN) {
    const m = model(inst), T = teksten(inst); assert.equal(T.length, FASEN); assert.equal(new Set(T).size, FASEN);
    T.forEach((z, i) => {
      const omkering = i < 4, n = i % 4, R = n ? verloop(omkering, m)[n - 1] : null;
      assert.ok(z.length > 60 && z.length < 150 && !/undefined|NaN/.test(z), z);
      const mag = new Set(R ? [String(n), getal(R.gemeten), getal(Math.abs(R.afwijking)), getal(Math.abs(R.verandering)), getal(R.nieuw)] : [getal(m.norm), getal(m.start)]);
      const g = z.match(/\d+(,\d+)?/g) || []; for (const x of g) assert.ok(mag.has(x), `fase ${i}: ${x}`); for (const x of mag) assert.ok(g.includes(x), `fase ${i} noemt ${x}`);
      if (R) { assert.ok(z.startsWith(`Rondje ${n}. Gemeten: ${getal(R.gemeten)}.`) && z.includes(`De waarde wordt ${getal(R.nieuw)}.`)); assert.ok(z.includes(`${getal(Math.abs(R.afwijking))} ${R.afwijking > 0 ? 'boven' : 'onder'} de norm`) && z.includes(`${getal(Math.abs(R.verandering))} ${R.verandering < 0 ? 'eraf' : 'erbij'}`)); }
      assert.equal(beeld(STIL[i], inst).tekst, z);
      /* de zin verandert niet binnen een fase: het bijschrift wordt alleen bij een nieuwe fase voorgelezen */
      const van = i ? GRENS[i - 1] : 0, tot = i < FASEN - 1 ? GRENS[i] : 1; for (const f of [0, .01, .5, .99]) assert.equal(beeld(van + (tot - van) * f, inst).tekst, z);
    });
    assert.ok(T[0].startsWith('Met omkering.') && T[4].startsWith('Zonder omkering.') && /werkt dat tegen/.test(T[1]) && /versterkt dat/.test(T[5]));
    assert.ok(/kleiner/.test(T[2]) && /groter/.test(T[6]) && /dichter bij de norm\.$/.test(T[3]) && /verder weg\.$/.test(T[7]));
  }
  assert.ok(teksten(VARIANTEN[1])[1].includes('16 onder de norm') && teksten(VARIANTEN[1])[1].includes('8 erbij') && teksten(VARIANTEN[1])[5].includes('8 eraf'));
});
