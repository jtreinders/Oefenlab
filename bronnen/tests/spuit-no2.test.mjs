/* De spuit met NO₂: het rekenmodel achter de animatie in de hulpknoppen (issue #2266), en elk getal in elk beeld. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { STANDAARD, FASEN, DRAAIBOEK, volume, reactietijd, snelheden, Q, evenwicht, begin, mengsel, bollen, plekken, toestand, teksten, beeld, molL, dekking, zuigerX } from '../../site/scheikunde/evenwicht/spuit.js';
import * as LAB from '../../site/scheikunde/evenwicht/model.js';
import { HULP } from '../../site/scheikunde/evenwicht/uitleghulp.js';

const bijna = (a, b, e = 1e-9) => assert.ok(Math.abs(a - b) < e, `${a} ≠ ${b}`);
const getal = s => +s.replace(',', '.');
const VARIANTEN = [
  undefined,                                                         // zoals in Chemisch evenwicht, stap Volume kleiner
  { model: { K: 60, no2: .02, volume: 50, factor: .55, bol: .15 } }   // een variant: andere getallen, en een oneven aantal NO₂
];
const model = inst => ({ ...STANDAARD, ...(inst && inst.model) });
const STIL = Array.from({ length: FASEN }, (_, i) => i / (FASEN - 1));   // de beelden bij "minder beweging"
const TIJDEN = [...STIL, .05, .14, .18, .25, .3, .33, .38, .43, .46, .5, .55, .6, .64, .7, .73, .76, .8, .85, .9, .95, .99];

test('het begin is een evenwicht: Q = K en heen is even snel als terug', () => {
  for (const inst of VARIANTEN) {
    const m = model(inst), B = begin(m), M0 = mengsel(0, m);
    bijna(Q(B.no2, B.n2o4), m.K, 1e-9); bijna(M0.Q, m.K, 1e-9); bijna(M0.heen, M0.terug, 1e-12);
    assert.equal(M0.no2, m.no2); assert.equal(M0.V, m.volume);
    const E = evenwicht(B.no2 + 2 * B.n2o4, m); bijna(E.no2, B.no2, 1e-12); bijna(E.n2o4, B.n2o4, 1e-12);
  }
});
test('indrukken: er reageert nog niets, dus de hoeveelheden blijven gelijk en de concentraties stijgen met 1/V', () => {
  for (const inst of VARIANTEN) {
    const m = model(inst), B = begin(m), [a, b] = DRAAIBOEK.duw;
    assert.equal(volume(a, m), m.volume); bijna(volume(b, m), m.volume * m.factor, 1e-9); assert.equal(volume(1, m), volume(b, m));
    for (let i = 0; i <= 43; i++) {
      const x = Math.min(i / 100, DRAAIBOEK.eerst[0]), M = mengsel(x, m);
      assert.equal(reactietijd(x, m), 0);
      bijna(M.mmol.no2, B.no2 * m.volume, 1e-9); bijna(M.mmol.n2o4, B.n2o4 * m.volume, 1e-9);
      bijna(M.Q, m.K * M.V / m.volume, 1e-6);                      // Q daalt even hard als het volume
      if (x > a && x < b) assert.ok(volume(x + .005, m) < volume(x, m), 'de zuiger gaat alleen naar binnen');
    }
    const na = mengsel(b, m); bijna(na.no2, m.no2 / m.factor, 1e-12); assert.ok(na.Q < m.K && na.heen > na.terug, 'Q is kleiner dan K: heen wint');
  }
});
test('het model volgt zijn vergelijking: per botsing verdwijnen twee NO₂ en ontstaat één N₂O₄', () => {
  for (const inst of VARIANTEN) {
    const m = model(inst), B = begin(m), stikstof = (B.no2 + 2 * B.n2o4) * m.volume, [x0, x1] = DRAAIBOEK.eerst, h = 1e-4;
    for (const f of [.1, .3, .5, .7, .9]) {
      const x = x0 + (x1 - x0) * f, M = mengsel(x, m), ds = reactietijd(x + h, m) - reactietijd(x - h, m);
      bijna((mengsel(x + h, m).n2o4 - mengsel(x - h, m).n2o4) / ds, M.heen - M.terug, 2e-3 * (M.heen - M.terug) + 1e-9);
      bijna((mengsel(x + h, m).no2 - mengsel(x - h, m).no2) / ds, -2 * (M.heen - M.terug), 4e-3 * (M.heen - M.terug) + 1e-9);
    }
    for (const t of TIJDEN) { const M = mengsel(t, m); bijna(M.mmol.no2 + 2 * M.mmol.n2o4, stikstof, 1e-9); bijna(M.heen, snelheden(M.no2, M.n2o4, m).heen); }
    let vorig = Infinity; for (let x = DRAAIBOEK.eerst[0]; x <= 1; x += .005) { const c = mengsel(x, m).no2; assert.ok(c <= vorig + 1e-15, '[NO₂] daalt na het indrukken alleen nog'); vorig = c; }
  }
});
test('het eind is het nieuwe evenwicht: Q is weer K, met meer NO₂ per liter dan aan het begin en minder dan vlak na het indrukken', () => {
  for (const inst of VARIANTEN) {
    const m = model(inst), B = begin(m), E = evenwicht((B.no2 + 2 * B.n2o4) / m.factor, m), M1 = mengsel(1, m);
    bijna(M1.no2, E.no2, 2e-6); bijna(M1.n2o4, E.n2o4, 2e-6); bijna(M1.Q / m.K, 1, 1e-3); bijna(M1.heen / M1.terug, 1, 1e-3);
    assert.ok(B.no2 < M1.no2 && M1.no2 < B.no2 / m.factor, 'de verschuiving werkt de verandering voor een deel tegen, niet helemaal');
    assert.ok(M1.mmol.no2 < B.no2 * m.volume && M1.mmol.n2o4 > B.n2o4 * m.volume, 'het evenwicht is naar N₂O₄ verschoven');
  }
});
test('de standaardgetallen: de afgesproken beelden, dezelfde getallen als het rekenvoorbeeld in de hulptekst', () => {
  assert.deepEqual(STIL.map(x => [molL(mengsel(x).no2), molL(mengsel(x).n2o4)]), [['0,0100', '0,0170'], ['0,0200', '0,0340'], ['0,0163', '0,0359'], ['0,0147', '0,0367']]);
  assert.deepEqual(STIL.map(x => Math.round(mengsel(x).V)), [60, 30, 30, 30]);
  const snap = HULP['ev-volume'].snap, meer = HULP['ev-volume'].meer;
  for (const g of ['[NO₂] = 0,010 mol/L', '[N₂O₄] = 0,017 mol/L', 'K = 170', '0,034 / 0,020²', '= 85']) assert.ok(snap.includes(g), `de hulptekst rekent met ${g}`);
  bijna(mengsel(1 / 3).Q, 85, 1e-9); assert.equal(STANDAARD.K, 170);
  assert.ok(meer.includes('data-uh-anim="spuit-no2"') && !snap.includes('data-uh-anim'));
});
test('eigen getallen: niet de concentraties die het lab zelf bij deze stap toont', () => {
  const r = LAB.REACTIES.no2, lab = [25, r.T.start].flatMap(graden => {                       // de stap kan op 25 °C of op de starttemperatuur staan
    const T = LAB.kelvin(graden), voor = LAB.evenwicht(r, { ...r.start }, 1, T), na = LAB.evenwicht(r, { ...r.start }, .5, T);
    return [[voor, 1], [na, .5], [voor, .5]].flatMap(([a, V]) => [LAB.conc(r, a.no2, V), LAB.conc(r, a.n2o4, V)]);
  });
  for (const x of STIL) for (const c of [mengsel(x).no2, mengsel(x).n2o4]) for (const l of lab) assert.ok(Math.abs(c - l) > .05 * l, `${molL(c)} lijkt op ${l} uit het lab`);
  /* de oefenvraag bij deze verstoring vraagt alleen de richting; de animatie noemt geen richting (links of rechts) */
  assert.ok(LAB.VERSTORINGEN.no2.some(v => v.id === 'v-klein' && v.antwoord === 'rechts'));
  for (const z of teksten()) assert.ok(!/rechts|links/.test(z), z);
  for (const t of TIJDEN) assert.ok(!/rechts|links/.test(beeld(t).svg.replace(/<[^>]+>/g, ' ')));
});
test('de stilstaande beelden tonen elk een eigen fase en een af beeld', () => {
  for (const inst of VARIANTEN) {
    assert.deepEqual(STIL.map(t => toestand(t, inst).fase), [0, 1, 2, 3]);
    assert.deepEqual(STIL.map(t => toestand(t, inst).stand), ['begin', 'ingedrukt', 'verschuift', 'nieuw']);
    for (const t of STIL) { const S = toestand(t, inst); assert.ok(!S.duwt && S.bollen.naar === 0, 'niets halverwege een beweging'); }
    /* na elk stilstaand beeld staat de film even stil, en elke fase begint op haar beeld */
    const D = DRAAIBOEK; assert.ok(D.duw[0] > .1 && D.duw[1] === STIL[1] && D.eerst[0] - STIL[1] > .05 && D.eerst[1] === STIL[2] && D.dan[0] - STIL[2] > .05 && D.dan[1] === 1);
    for (const [a, b] of [[0, D.duw[0]], [STIL[1], D.eerst[0]], [STIL[2], D.dan[0]]]) assert.equal(beeld(a, inst).svg, beeld(b - 1e-6, inst).svg);
    assert.deepEqual([.2, .5, .8].map(t => toestand(t, inst).stand), ['duwen', 'verschuift', 'verschuift']);
  }
});
test('de moleculen: aantallen uit het model, geen atoom erbij of eraf, en alles binnen de spuit', () => {
  for (const inst of VARIANTEN) {
    const m = model(inst), B = begin(m), b0 = bollen(0, m), atomen = b0.no2 + 2 * b0.n2o4;
    assert.equal(b0.no2, Math.round(B.no2 * m.volume / m.bol)); assert.equal(b0.n2o4, Math.round(B.n2o4 * m.volume / m.bol)); assert.equal(b0.samen, 0);
    assert.ok(bollen(1, m).totaal >= 1 && bollen(1, m).samen === bollen(1, m).totaal);
    bijna(bollen(1, m).totaal, (b0.no2 * m.bol - mengsel(1, m).mmol.no2) / (2 * m.bol), .5 + 1e-9);
    const P = plekken(m); assert.equal(P.paren.length * 2 + P.los.length, b0.no2); assert.equal(P.dubbel.length, b0.n2o4);
    let vorig = 0;
    for (const t of TIJDEN.slice().sort((a, c) => a - c)) {
      const b = bollen(t, m), { svg } = beeld(t, inst), xp = zuigerX(mengsel(t, m).V, m);
      assert.equal(b.no2 + 2 * b.n2o4, atomen, `t = ${t}`); assert.ok(b.samen >= vorig && b.naar >= 0 && b.naar <= 1 && b.gloed >= 0 && b.gloed <= 1); vorig = b.samen;
      if (t <= DRAAIBOEK.eerst[0]) assert.equal(b.samen + b.naar, 0, 'vóór de reactie loopt, beweegt er geen molecuul naar een ander');
      assert.equal((svg.match(/data-mol="no2"/g) || []).length, b.no2); assert.equal((svg.match(/data-mol="n2o4"/g) || []).length, b.n2o4);
      assert.equal((svg.match(/data-nieuw/g) || []).length, b.samen); assert.equal(svg.includes('data-gloed'), b.gloed > 0); assert.equal((svg.match(/data-naar/g) || []).length, b.naar > 0 ? 2 : 0);
      const gas = svg.slice(svg.indexOf('data-gas'), svg.indexOf('<rect x="6"')), middens = [...gas.matchAll(/<circle cx="([\d.]+)" cy="([\d.]+)" r="4\.2"/g)].map(c => [+c[1], +c[2]]);
      assert.equal(middens.length, atomen);
      for (const [x, y] of middens) assert.ok(x - 4.2 > 28 + 1.5 && x + 4.2 < xp - 1 && y - 4.2 > 36 + 1.5 && y + 4.2 < 36 + 96 - 1.5, `t = ${t}: een molecuul steekt door de wand of de zuiger`);
      if (!b.naar) middens.forEach(([x, y], i) => middens.slice(i + 1).forEach(([x2, y2]) => assert.ok(Math.hypot(x - x2, y - y2) > 6.5, `t = ${t}: twee bolletjes liggen over elkaar`)));
    }
  }
});
test('elk getal in elk beeld komt uit het model, in alle fasen en voor beide varianten', () => {
  for (const inst of VARIANTEN) for (const t of TIJDEN) {
    const m = model(inst), { svg, tekst } = beeld(t, inst), M = mengsel(t, m), S = toestand(t, inst);
    assert.ok(svg.startsWith('<svg') && svg.endsWith('</svg>') && tekst && !/NaN|undefined/.test(svg));
    assert.equal(S.no2, M.no2); assert.equal(S.n2o4, M.n2o4);
    /* de twee concentraties onder de spuit */
    const gezien = Object.fromEntries([...svg.matchAll(/data-conc="(no2|n2o4)"[^>]*>([\d,]+)</g)].map(x => [x[1], x[2]]));
    assert.deepEqual(gezien, { no2: molL(M.no2), n2o4: molL(M.n2o4) }, `t = ${t}`);
    bijna(getal(gezien.no2), M.no2, .5001e-4); bijna(getal(gezien.n2o4), M.n2o4, .5001e-4);
    /* verder staan er alleen de twee maatstreepjes met een getal: het halve en het hele volume */
    assert.deepEqual([...svg.matchAll(/data-ml>(\d+)</g)].map(x => +x[1]), [Math.round(m.volume * .5), Math.round(m.volume)]);
    assert.deepEqual([...svg.matchAll(/>([^<]*\d[^<]*)</g)].map(x => x[1]).filter(x => !/^\d,\d{4}$/.test(x) && !/^\d+$/.test(x)), []);
    /* de zuiger staat op de plek van het volume, en het gas is zo bruin als [NO₂] zegt */
    bijna(+svg.match(/data-zuiger x="([\d.]+)"/)[1], zuigerX(M.V, m), .06);
    const gas = svg.match(/data-gas="([\d,]+)" x="28" y="36" width="([\d.]+)" height="96" fill="rgb\(139,69,19\)" fill-opacity="([\d.]+)"/);
    assert.equal(gas[1], molL(M.no2)); bijna(28 + +gas[2], zuigerX(M.V, m), .06); bijna(+gas[3], dekking(M.no2, m), 6e-4);
    bijna(zuigerX(m.volume * .5, m), 28 + 170 * .5); bijna(zuigerX(m.volume, m), 28 + 170);                      // de maatstreepjes kloppen met de zuiger
    /* titel en duwpijl volgen de stand; de kleurstalen tonen de [NO₂] van hun moment en verschijnen pas als dat moment er is */
    assert.ok(svg.includes(`data-stand="${S.stand}"`)); assert.equal(svg.includes('data-duw'), S.duwt);
    const stalen = [...svg.matchAll(/data-staal="(\d)" data-no2="([\d,]+)"[^>]*fill-opacity="([\d.]+)"/g)].map(x => [+x[1], x[2], +x[3]]);
    assert.equal(stalen.length, 1 + (t >= 1 / 3) + (t >= 1));
    for (const [i, c, dek] of stalen) { const moment = mengsel([0, 1 / 3, 1][i], m).no2; assert.equal(c, molL(moment)); bijna(dek, dekking(moment, m), 6e-4); }
  }
  /* de drie kleuren zijn goed uit elkaar te houden, en geen ervan loopt tegen het eind van de schaal */
  const d = [0, 1 / 3, 1].map(x => dekking(mengsel(x).no2)); assert.ok(d[1] - d[2] > .15 && d[2] - d[0] > .15 && d[1] < .95 && d[0] > .25);
});
test('letters in het beeld zijn minstens 14 px, getallen 19 px', () => {
  const svg = beeld(.5).svg, maten = [...svg.matchAll(/font-size="(\d+)"/g)].map(x => +x[1]);
  assert.ok(maten.length >= 10 && maten.every(x => x >= 14)); for (const x of svg.matchAll(/data-conc="[a-z0-9]+" font-size="(\d+)"/g)) assert.equal(+x[1], 19);
});
test('elke fase heeft één vaste zin, met alleen getallen uit het model', () => {
  for (const inst of VARIANTEN) {
    const m = model(inst), T = teksten(inst); assert.equal(T.length, FASEN); assert.equal(new Set(T).size, FASEN);
    const mag = new Set(STIL.map(x => molL(mengsel(x, m).no2)));
    T.forEach((z, i) => {
      assert.ok(z.length > 60 && z.length < 215 && !/undefined|NaN/.test(z), z);
      const g = z.replace(/[₂₄]/g, '').match(/\d+(,\d+)?/g) || []; assert.ok(g.length >= 1, `fase ${i} noemt [NO₂]`); for (const x of g) assert.ok(mag.has(x), `fase ${i}: ${x}`);
      assert.ok(z.includes(molL(mengsel(STIL[i], m).no2)), `fase ${i} noemt de [NO₂] van het stilstaande beeld`);
      assert.equal(beeld(STIL[i], inst).tekst, z);
      /* de zin verandert niet binnen een fase: het bijschrift wordt alleen bij een nieuwe fase voorgelezen */
      if (i < FASEN - 1) for (const f of [.01, .5, .99]) assert.equal(beeld(STIL[i] + (STIL[i + 1] - STIL[i]) * f, inst).tekst, z);
    });
    assert.ok(/lichtbruin/.test(T[0]) && /zuiger erin\.$/.test(T[0]) && /donkerder/.test(T[1]) && /wordt lichter\.$/.test(T[2]) && /blijft donkerder dan aan het begin\.$/.test(T[3]));
    const tijdens = mengsel(STIL[2], m); assert.ok(tijdens.heen > tijdens.terug, 'fase 2 zegt: dat gebeurt nu vaker dan andersom');
  }
});
test('een instelling die niet past, wordt geweigerd', () => {
  assert.throws(() => beeld(0, { model: { factor: 1.5 } }), /zuiger/);
  assert.throws(() => beeld(0, { model: { bol: 1 } }), /botsing/);
  assert.throws(() => beeld(0, { model: { bol: .01 } }), /passen niet/);
  assert.throws(() => beeld(0, { model: { factor: .3 } }), /passen niet/);
});
