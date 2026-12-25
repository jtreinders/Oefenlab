/* De klepregel: het rekenmodel achter de animatie in de hulpknoppen (issue #2266), en elk getal in elk beeld. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { STANDAARD, FASEN, voorDruk, stroom, helling, drukken, momenten, grenzen, toestand, teksten, beeld, kpa, opSchaal } from '../../site/biologie/klepregel.js';
import * as HART from '../../site/biologie/hart-en-bloeddruk/model.js';

const bijna = (a, b, e = 1e-9) => assert.ok(Math.abs(a - b) < e, `${a} ≠ ${b}`);
const getal = s => +s.replace(',', '.');
const VARIANTEN = [
  undefined,                                                                                                   // zoals in Hart en bloeddruk, stap Diastole
  { voor: 'onder de klep', achter: 'boven de klep', klep: 'de aderklep', model: { top: 6, achter0: 3, max: 8 } }   // een variant: andere namen en getallen
];
const model = inst => ({ ...STANDAARD, ...(inst && inst.model) });
const STIL = Array.from({ length: FASEN }, (_, i) => i / (FASEN - 1));   // de beelden bij "minder beweging"
const TIJDEN = [...STIL, .03, .06, .1, .15, .25, .28, .285, .29, .3, .35, .45, .5, .55, .58, .65, .67, .675, .68, .7, .75, .9, .94, .97];

test('de druk vóór de klep: rust, een vloeiende heuvel, weer rust', () => {
  const m = STANDAARD;
  for (const x of [0, m.begin, m.eind, 1]) assert.equal(voorDruk(x), m.laag);
  bijna(voorDruk(m.piek), m.top);
  for (let x = m.begin; x < m.piek - .01; x += .01) assert.ok(voorDruk(x + .01) > voorDruk(x), 'stijgt tot de piek');
  for (let x = m.piek; x < m.eind - .01; x += .01) assert.ok(voorDruk(x + .01) < voorDruk(x), 'daalt na de piek');
});
test('het model volgt zijn vergelijking: erbij door de klep, eraf door wegstromen', () => {
  for (const inst of VARIANTEN) {
    const m = model(inst), h = 1e-3, K = momenten(m);
    for (const x of [.03, .12, .2, .33, .4, .5, .6, .63, .72, .8, .9, .97]) {
      if ([m.begin, m.piek, m.eind, K.open.x, K.dicht.x].some(k => Math.abs(k - x) < .01)) continue;   // niet over een knik heen meten
      const D = drukken(x, m);
      bijna((drukken(x + h, m).achter - drukken(x - h, m).achter) / (2 * h), helling(D.voor, D.achter, m), .02);
      bijna((drukken(x + h, m).door - drukken(x - h, m).door) / (2 * h), D.stroom, .02);
      bijna(helling(D.voor, D.achter, m), stroom(D.voor, D.achter, m) - D.achter / m.lek);
    }
    /* de balans over de hele tijd: verandering achter de klep = wat erdoor kwam − wat wegstroomde */
    const n = 2000; let weg = 0; for (let i = 0; i < n; i++) weg += (drukken(i / n, m).achter + drukken((i + 1) / n, m).achter) / 2 / n / m.lek;
    bijna(drukken(1, m).achter - drukken(0, m).achter, drukken(1, m).door - weg, 1e-3);
    bijna(drukken(0, m).achter, m.achter0); assert.equal(drukken(0, m).door, 0);
  }
});
test('de klepregel: open als de druk ervóór hoger is, anders dicht, en er stroomt nooit iets terug', () => {
  for (const inst of VARIANTEN) {
    const m = model(inst); let vorig = 0, wasDicht = true;
    for (let i = 0; i <= 1000; i++) {
      const D = drukken(i / 1000, m);
      assert.equal(D.open, D.voor > D.achter); assert.equal(D.stroom > 0, D.open); assert.ok(D.stroom >= 0 && D.door >= vorig - 1e-12);
      if (!D.open && wasDicht) bijna(D.door, vorig, 1e-9);   // klep dicht gebleven: er komt niets bij
      vorig = D.door; wasDicht = !D.open;
    }
  }
});
test('de klep klapt precies twee keer om: één keer open en één keer dicht, als de wijzers elkaar passeren', () => {
  for (const inst of VARIANTEN) {
    const m = model(inst), K = momenten(m); let wissels = 0, was = drukken(0, m).open;
    assert.equal(was, false);
    for (let i = 1; i <= 4000; i++) { const nu = drukken(i / 4000, m).open; if (nu !== was) wissels++; was = nu; }
    assert.equal(wissels, 2); assert.equal(was, false);
    assert.ok(K.open.x > m.begin && K.open.x < m.piek && K.dicht.x > m.piek && K.dicht.x < m.eind, 'open tijdens het stijgen, dicht tijdens het dalen');
    for (const k of [K.open, K.dicht]) { const D = drukken(k.x, m); bijna(D.voor, D.achter, 2e-3); bijna(k.druk, D.achter, 1e-9); }
    assert.ok(!drukken(K.open.x - .002, m).open && drukken(K.open.x + .002, m).open && drukken(K.dicht.x - .002, m).open && !drukken(K.dicht.x + .002, m).open);
    assert.ok(drukken(m.piek + .02, m).open, 'de klep sluit niet zodra de druk daalt, maar pas als hij lager is dan erachter');
  }
});
test('de standaardgetallen: de afgesproken beelden, en na afloop staat alles weer als aan het begin', () => {
  const K = momenten(), S = STIL.map(x => drukken(x));
  assert.deepEqual(S.map(d => [kpa(d.voor), kpa(d.achter)]), [['1,0', '9,0'], ['3,6', '7,6'], ['12,0', '8,1'], ['14,4', '11,8'], ['5,0', '10,6'], ['1,0', '9,0']]);
  assert.equal(kpa(K.open.druk), '7,1'); assert.equal(kpa(K.dicht.druk), '11,7');
  bijna(drukken(1).achter, STANDAARD.achter0, .05);                                // de slag kan zo opnieuw beginnen
  for (const d of S) assert.ok(Math.abs(d.voor - d.achter) > 2, 'in een stilstaand beeld is het verschil goed te zien');
  for (let i = 0; i <= 200; i++) { const d = drukken(i / 200); assert.ok(d.voor >= 0 && d.voor <= STANDAARD.max && d.achter >= 0 && d.achter <= STANDAARD.max, 'past op de schaal'); }
});
test('eigen getallen: niet de drukken uit het lab of uit de oefenvragen', () => {
  const lab = [HART.OA, HART.SA, HART.SK, HART.OK].flatMap(t => Object.values(HART.druk(t))).map(kpa), K = momenten();
  for (const g of [kpa(K.open.druk), kpa(K.dicht.druk), kpa(STANDAARD.top)]) assert.ok(!lab.includes(g), `${g} is een schakeldruk uit het lab`);
  assert.ok(Math.max(...Array.from({ length: 161 }, (_, i) => HART.druk(i / 200).kamer)) > STANDAARD.top + 1);
});
test('het lab Hart en bloeddruk volgt dezelfde regel', () => {
  for (const t of [.1, .4, .7]) {
    const d = HART.druk(t), s = HART.stand(t);
    assert.equal(s.hart.links > 0, d.boezem > d.kamer, `hartklep bij t = ${t}`); assert.equal(s.slagader.links > 0, d.kamer > d.slagader, `slagaderklep bij t = ${t}`);
  }
});
test('de stilstaande beelden tonen elk een eigen fase', () => {
  const g = grenzen(); assert.equal(g.length, FASEN - 1); g.reduce((a, b) => (assert.ok(b > a), b));
  assert.deepEqual(STIL.map(t => toestand(t).fase), [0, 1, 2, 3, 4, 5]);
  STIL.forEach((t, i) => { if (i > 0) assert.ok(t - g[i - 1] > .04, `beeld ${i} ligt ruim na de grens`); if (i < FASEN - 1) assert.ok(g[i] - t > .04, `beeld ${i} ligt ruim voor de grens`); });
  assert.deepEqual(STIL.map(t => toestand(t).open), [false, false, true, true, false, false]);
  assert.deepEqual(STIL.map(t => toestand(t).klep), [0, 0, 1, 1, 0, 0]);
  assert.ok(toestand(.4).voor > toestand(.2).voor && toestand(.6).voor < STANDAARD.top && toestand(.6).voor > toestand(.8).voor);   // stijgt, daalt al, daalt verder
});
test('elk getal in elk beeld komt uit het model, in alle fasen en voor beide varianten', () => {
  for (const inst of VARIANTEN) for (const t of TIJDEN) {
    const m = model(inst), { svg, tekst } = beeld(t, inst), S = toestand(t, inst), D = drukken(t, m);
    assert.ok(svg.startsWith('<svg') && svg.endsWith('</svg>') && tekst);
    assert.equal(S.voor, D.voor); assert.equal(S.achter, D.achter);
    /* de twee getallen onder de meters */
    const gezien = Object.fromEntries([...svg.matchAll(/data-druk="(voor|achter)"[^>]*>([\d,]+)</g)].map(x => [x[1], x[2]]));
    assert.deepEqual(gezien, { voor: kpa(D.voor), achter: kpa(D.achter) }, `t = ${t}`);
    bijna(getal(gezien.voor), D.voor, .0501); bijna(getal(gezien.achter), D.achter, .0501);
    /* er staat geen ander getal in het beeld (viewBox, maten en kleuren staan in attributen) */
    assert.deepEqual([...svg.matchAll(/>([^<]*\d[^<]*)</g)].map(x => x[1]).filter(x => !/^\d+,\d$/.test(x)), []);
    /* wijzers en merkjes staan op de plek van hun druk: de wijzer op de eigen druk, het merkje op de druk aan de andere kant */
    for (const [k, ander, cx] of [['voor', 'achter', 96], ['achter', 'voor', 264]]) {
      const w = svg.match(new RegExp(`data-wijzer="${k}" d="M[\\d.]+ [\\d.]+L([\\d.]+) ([\\d.]+)"`)), p = opSchaal(D[k], 47, cx, m);
      bijna(+w[1], p[0], .06); bijna(+w[2], p[1], .06);
      const mk = svg.match(new RegExp(`data-merk="${k}" d="M([\\d.]+) ([\\d.]+)L`)), q = opSchaal(D[ander], 59, cx, m);
      bijna(+mk[1], q[0], .06); bijna(+mk[2], q[1], .06);
    }
    /* titel, teken, duwpijl, stroming en klepstand volgen allemaal hetzelfde verschil */
    const hoger = D.voor > D.achter;
    assert.ok(svg.includes(`data-klep="${hoger ? 'open' : 'dicht'}"`) && svg.includes(hoger ? 'is open<' : 'is dicht<'));
    assert.ok(svg.includes(`data-teken x="180" y="148" font-size="22" font-weight="700" text-anchor="middle" fill="#c2410c">${hoger ? '&gt;' : '&lt;'}<`));
    if (Math.abs(D.voor - D.achter) >= .05) assert.ok(svg.includes(`data-duw="${hoger ? 'open' : 'dicht'}"`)); else assert.ok(!svg.includes('data-duw'));
    assert.equal(svg.includes('data-stroom'), hoger, `t = ${t}: pijlpunten alleen als er iets door de klep gaat`);
    assert.equal((svg.match(/data-slip/g) || []).length, 2);
    assert.ok(S.klep >= 0 && S.klep <= 1 && (S.klep > 0) === hoger);
    const I = { voor: 'vóór de klep', achter: 'achter de klep', ...inst }; assert.ok(svg.includes(`>${I.voor}<`) && svg.includes(`>${I.achter}<`));
  }
});
test('letters in het beeld zijn minstens 14 px, getallen 19 px', () => {
  const svg = beeld(.4).svg, maten = [...svg.matchAll(/font-size="(\d+)"/g)].map(x => +x[1]);
  assert.ok(maten.length >= 6 && maten.every(x => x >= 14)); for (const x of svg.matchAll(/data-druk="[a-z]+" font-size="(\d+)"/g)) assert.equal(+x[1], 19);
});
test('elke fase heeft één vaste zin, met alleen getallen uit het model', () => {
  for (const inst of VARIANTEN) {
    const m = model(inst), T = teksten(inst), K = momenten(m); assert.equal(T.length, FASEN); assert.equal(new Set(T).size, FASEN);
    const mag = new Set([kpa(K.open.druk), kpa(K.dicht.druk), ...STIL.flatMap(x => [kpa(drukken(x, m).voor), kpa(drukken(x, m).achter)])]);
    T.forEach((z, i) => {
      assert.ok(z.length > 60 && z.length < 190 && !/undefined|NaN/.test(z), z);
      const g = z.match(/\d+(,\d+)?/g) || []; assert.ok(g.length >= 2, `fase ${i} noemt de drukken`); for (const x of g) assert.ok(mag.has(x), `fase ${i}: ${x}`);
      const D = drukken(STIL[i], m); assert.ok(z.includes(kpa(D.voor)) && z.includes(kpa(D.achter)), `fase ${i} noemt de drukken van het stilstaande beeld`);
      assert.equal(beeld(STIL[i], inst).tekst, z);
      /* de zin verandert niet binnen een fase: het bijschrift wordt alleen bij een nieuwe fase voorgelezen */
      const g2 = grenzen(m), van = i ? g2[i - 1] : 0, tot = i < FASEN - 1 ? g2[i] : 1; for (const f of [.01, .5, .99]) assert.equal(beeld(van + (tot - van) * f, inst).tekst, z);
    });
    assert.ok(T[2].includes(kpa(K.open.druk)) && T[4].includes(kpa(K.dicht.druk)));
    assert.ok(/dicht\.$/.test(T[0]) && /blijft dicht\.$/.test(T[1]) && /open en stroomt erdoor\.$/.test(T[2]) && /blijft open\.$/.test(T[3]) && /dicht\.$/.test(T[4]));
  }
  assert.ok(teksten(VARIANTEN[1])[0].startsWith('De druk onder de klep is') && teksten(VARIANTEN[1])[2].includes('de aderklep open'));
});
