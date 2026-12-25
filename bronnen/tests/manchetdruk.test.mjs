/* De manchetdruk zakt door de drukgolf: het rekenmodel achter de animatie in de hulpknoppen (issue #2266), en elk getal in elk beeld. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { STANDAARD, FASEN, stoot, helling, manchet, stroom, drukken, golf, momenten, grenzen, toestand, teksten, beeld, kpa, opGrafiek, halveHoogte } from '../../site/biologie/manchetdruk.js';
import * as HART from '../../site/biologie/hart-en-bloeddruk/model.js';
import { readFileSync } from 'node:fs';

const bijna = (a, b, e = 1e-9) => assert.ok(Math.abs(a - b) < e, `${a} ≠ ${b}`);
const getal = s => +s.replace(',', '.');
const VARIANTEN = [
  undefined,                                                                       // zoals in Hart en bloeddruk, stap Kloppen
  { model: { instroom: 52, start: 22, einddruk: 10.5, hoog: 23 } }                 // een variant: een hogere bloeddruk
];
const model = inst => ({ ...STANDAARD, ...(inst && inst.model) });
const STIL = Array.from({ length: FASEN }, (_, i) => i / (FASEN - 1));   // de beelden bij "minder beweging"
const TIJDEN = [...STIL, .02, .04, .1, .149, .156, .16, .2, .3, .33, .4, .41, .45, .55, .6, .62, .66, .67, .7, .8, .87, .9, .97];

test('de stoot van het hart: alleen tijdens de systole, elke slag gelijk', () => {
  const m = STANDAARD;
  for (const s of [0, .1, .29, 3.15, 14.2]) assert.ok(stoot(s) >= 0);
  for (const s of [.3, .5, .99, 7.6]) assert.equal(stoot(s), 0);
  bijna(stoot(m.systole / 2), m.instroom); bijna(stoot(.12), stoot(9.12), 1e-9);
});
test('de bloeddruk volgt zijn vergelijking: erbij door het hart, eraf door wegstromen', () => {
  for (const inst of VARIANTEN) {
    const m = model(inst), h = 1e-4, s = x => x * m.slagen;
    for (const x of [.013, .05, .21, .333, .47, .61, .78, .93]) {
      const u = s(x) % 1; if (Math.min(u, Math.abs(u - m.systole), 1 - u) < .02) continue;   // niet over een knik heen meten
      bijna((drukken(x + h, m).bloed - drukken(x - h, m).bloed) / (2 * h) / m.slagen, helling(s(x), drukken(x, m).bloed, m), .15);
    }
    bijna(helling(2.1, 12, m), stoot(2.1, m) - 12 / m.rek);
    /* elke slag is gelijk aan de vorige, en over één slag komt er evenveel bij als er wegstroomt */
    for (const x of [.03, .2, .5]) bijna(drukken(x, m).bloed, drukken(x + 1 / m.slagen, m).bloed, 1e-6);
    const n = 3000; let bij = 0, weg = 0; for (let i = 0; i < n; i++) { const x = (i + .5) / n / m.slagen; bij += stoot(s(x), m) / n; weg += drukken(x, m).bloed / m.rek / n; }
    bijna(bij, weg, 2e-3);
  }
});
test('de golf: een top en een dal, en de manchet begint erboven en eindigt eronder', () => {
  for (const inst of VARIANTEN) {
    const m = model(inst), G = golf(m);
    assert.ok(G.boven > G.onder + 3 && G.onder > m.laag && m.start < m.hoog);
    for (let i = 0; i <= 600; i++) { const b = drukken(i / 600, m).bloed; assert.ok(b >= G.onder - 1e-9 && b <= G.boven + 1e-9); }
    assert.ok(m.start > G.boven + .5 && m.einddruk < G.onder - .5 && m.einddruk > m.laag);
    assert.equal(manchet(0, m), m.start); assert.equal(manchet(m.begin, m), m.start); bijna(manchet(m.eind, m), m.einddruk); assert.equal(manchet(1, m), m.einddruk);
    for (let i = 0; i < 200; i++) assert.ok(manchet((i + 1) / 200, m) <= manchet(i / 200, m), 'de manchetdruk stijgt nooit');
    bijna(manchet((m.begin + m.eind) / 2, m), (m.start + m.einddruk) / 2);   // gelijkmatig
  }
});
test('de regel: de slagader is open als de bloeddruk hoger is dan de manchetdruk, en alleen dan stroomt er bloed', () => {
  for (const inst of VARIANTEN) {
    const m = model(inst), K = momenten(m); let vorig = 0;
    for (let i = 0; i <= 3000; i++) {
      const D = drukken(i / 3000, m);
      assert.equal(D.open, D.bloed > D.manchet); assert.equal(D.stroom > 0, D.open); bijna(D.stroom, stroom(D.bloed, D.manchet)); assert.ok(D.door >= vorig - 1e-12);
      if (i && !D.open && !drukken((i - 1) / 3000, m).open && !K.kloppen.some(x => x > (i - 1) / 3000 && x <= i / 3000)) bijna(D.door, vorig, 1e-4);   // dicht en niet opengegaan: er komt niets bij (op één rekenstap na)
      vorig = D.door;
    }
    assert.equal(drukken(0, m).open, false); assert.equal(drukken(0, m).door, 0); assert.equal(drukken(1, m).open, true);
  }
});
test('het kloppen begint bij de top van de golf en stopt bij het dal', () => {
  for (const inst of VARIANTEN) {
    const m = model(inst), K = momenten(m), G = golf(m), perSlag = (m.start - m.einddruk) / (m.eind - m.begin) / m.slagen;
    assert.ok(perSlag < 1, 'de manchet loopt langzaam leeg: minder dan 1 kPa per hartslag');
    /* vóór de eerste klop is de slagader steeds dicht, na het laatste dal steeds open, ertussen gaat hij elke slag open en dicht */
    for (let i = 0; i < 400; i++) { const x = i / 400; if (x < K.begin.x - 1e-4) assert.ok(!drukken(x, m).open); if (x > K.einde.x) assert.ok(drukken(x, m).open); }
    assert.equal(K.kloppen[0], K.begin.x); assert.ok(K.kloppen.length >= 6 && K.kloppen.length === K.sluiten.length + 1);
    K.kloppen.forEach((x, i) => { bijna(drukken(x, m).bloed, drukken(x, m).manchet, 5e-3); if (i) { bijna(x - K.kloppen[i - 1], 1 / m.slagen, .3 / m.slagen); assert.ok(K.sluiten[i - 1] > K.kloppen[i - 1] && K.sluiten[i - 1] < x); } });
    for (let i = 1; i < K.sluiten.length; i++) assert.ok(K.sluiten[i] - K.kloppen[i] > K.sluiten[i - 1] - K.kloppen[i - 1], 'de slagader is per slag langer open');
    /* de arts leest bij de eerste klop bijna de top af en bij het einde bijna het dal: hoogstens één hartslag leeglopen ernaast */
    assert.ok(K.begin.druk <= G.boven && G.boven - K.begin.druk < perSlag);
    assert.ok(K.einde.druk < G.onder && G.onder - K.einde.druk < perSlag);
    bijna(drukken(K.einde.x, m).bloed, G.onder, 1e-6); assert.ok(K.einde.x > K.kloppen[K.kloppen.length - 1] && K.einde.x - K.kloppen[K.kloppen.length - 1] < 1 / m.slagen);
    bijna(K.midden.druk, (K.begin.druk + K.einde.druk) / 2); bijna(manchet(K.midden.x, m), K.midden.druk);
  }
});
test('de standaardgetallen: de afgesproken beelden', () => {
  const K = momenten(), G = golf();
  assert.deepEqual([kpa(G.boven), kpa(G.onder), kpa(K.begin.druk), kpa(K.einde.druk), K.kloppen.length], ['17,3', '11,3', '17,3', '11,1', 8]);
  assert.deepEqual(STIL.map(x => [kpa(drukken(x).bloed), kpa(drukken(x).manchet)]), [['11,4', '18,6'], ['13,2', '16,1'], ['15,3', '13,1'], ['17,1', '10,1'], ['11,4', '8,7']]);
  assert.deepEqual(STIL.map(x => toestand(x).geklopt), [0, 2, 6, 8, 8]);
});
test('eigen getallen: niet de drukken uit het lab of uit de oefenvragen', () => {
  const lab = [...Object.values(HART.PERSONEN).flatMap(p => [p.boven, p.onder]), 22, 20, 13, 6, 15.8, 16, 10, 18.7, 14.7, 12].map(kpa), K = momenten(), G = golf();
  for (const g of [K.begin.druk, K.einde.druk, G.boven, G.onder, STANDAARD.start, STANDAARD.einddruk].map(kpa)) assert.ok(!lab.includes(g), `${g} is een druk uit het lab`);
  /* en de vragen noemen de getallen van de animatie niet */
  const vragen = readFileSync(new URL('../../site/biologie/hart-en-bloeddruk/vragen.js', import.meta.url), 'utf8');
  for (const g of [kpa(K.begin.druk), kpa(K.einde.druk)]) assert.ok(!vragen.includes(g) && !vragen.includes(g.replace(',', '.')), `${g} staat in vragen.js`);
});
test('het lab Hart en bloeddruk volgt dezelfde regel', () => {
  for (const inst of VARIANTEN) {
    const m = model(inst), K = momenten(m), p = golf(m);
    for (const x of [0, .1, .3, .5, .64, .7, .9, 1]) {
      const band = manchet(x, m), t = toestand(x, inst), lab = HART.hoor(band, p);
      if (lab === 'dicht') assert.ok(x < K.begin.x && t.hoor === 'niets'); if (lab === 'open') assert.ok(x >= K.einde.x && t.hoor === 'niets');
      if (t.hoor === 'kloppen') assert.equal(lab, 'kloppen');
    }
  }
});
test('de stilstaande beelden tonen elk een eigen fase', () => {
  const g = grenzen(); assert.equal(g.length, FASEN - 1); g.reduce((a, b) => (assert.ok(b > a), b));
  assert.deepEqual(STIL.map(t => toestand(t).fase), [0, 1, 2, 3, 4]);
  STIL.forEach((t, i) => { if (i > 0) assert.ok(t - g[i - 1] > .04, `beeld ${i} ligt ruim na de grens`); if (i < FASEN - 1) assert.ok(g[i] - t > .04, `beeld ${i} ligt ruim voor de grens`); });
  assert.deepEqual(STIL.map(t => toestand(t).hoor), ['niets', 'kloppen', 'kloppen', 'niets', 'niets']);
  assert.deepEqual(STIL.map(t => toestand(t).open), [false, false, true, true, true]);
});
test('elk getal in elk beeld komt uit het model, in alle fasen en voor beide varianten', () => {
  for (const inst of VARIANTEN) for (const t of TIJDEN) {
    const m = model(inst), { svg, tekst } = beeld(t, inst), S = toestand(t, inst), D = drukken(t, m), K = momenten(m);
    assert.ok(svg.startsWith('<svg') && svg.endsWith('</svg>') && tekst && !/NaN|undefined/.test(svg));
    assert.equal(S.bloed, D.bloed); assert.equal(S.manchet, D.manchet);
    /* de getallen: de manchetdruk van nu, en de afgelezen druk bij begin en einde zodra die momenten voorbij zijn */
    const gezien = Object.fromEntries([...svg.matchAll(/data-druk="([a-z]+)"[^>]*>([\d,]+)</g)].map(x => [x[1], x[2]]));
    const hoort = { manchet: kpa(D.manchet) }; if (t >= K.begin.x) hoort.begin = kpa(K.begin.druk); if (t >= K.einde.x) hoort.einde = kpa(K.einde.druk);
    assert.deepEqual(gezien, hoort, `t = ${t}`); bijna(getal(gezien.manchet), D.manchet, .0501);
    /* er staat geen ander getal in het beeld (viewBox, maten en kleuren staan in attributen) */
    assert.deepEqual([...svg.matchAll(/>([^<]*\d[^<]*)</g)].map(x => x[1]).filter(x => !/^\d+,\d$/.test(x)), []);
    /* de twee punten staan op de plek van hun druk, en de rondjes van het aflezen op de lijn van de manchet */
    for (const k of ['bloed', 'manchet']) { const c = svg.match(new RegExp(`data-punt="${k}" cx="([\\d.]+)" cy="([\\d.]+)"`)), p = opGrafiek(t, D[k], m); bijna(+c[1], p[0], .06); bijna(+c[2], p[1], .06); }
    for (const k of ['begin', 'einde']) { const c = svg.match(new RegExp(`data-moment="${k}" cx="([\\d.]+)" cy="([\\d.]+)"`)); assert.equal(!!c, t >= K[k].x); if (c) { const p = opGrafiek(K[k].x, manchet(K[k].x, m), m); bijna(+c[1], p[0], .06); bijna(+c[2], p[1], .06); } }
    /* het oplichtende vlak is er zodra er iets boven de manchetdruk uitkwam, en er staat één streepje per klop */
    assert.equal(svg.includes('data-boven'), t > K.begin.x + .003, `t = ${t}: oplichten`);
    assert.equal((svg.match(/data-klop/g) || []).length, S.geklopt); assert.equal(S.geklopt, K.kloppen.filter(x => x <= t).length);
    /* wat je hoort, de stand van de slagader en de stroming volgen dezelfde drukken */
    assert.ok(svg.includes(`data-hoor="${S.hoor}"`) && svg.includes(`>Je hoort: ${S.hoor}<`)); assert.equal(S.hoor, t >= K.begin.x && t < K.einde.x ? 'kloppen' : 'niets');
    const open = D.bloed > D.manchet; assert.ok(svg.includes(`data-vat="${open ? 'open' : 'dicht'}"`) && svg.includes(open ? 'is open<' : 'is dicht<'));
    assert.ok(S.wijd >= 0 && S.wijd <= 1 && (S.wijd > 0) === open); if (!open) assert.ok(!svg.includes('data-stroom'), `t = ${t}: geen pijlpunten bij een dichte slagader`);
    if (S.wijd > .5) assert.ok(svg.includes('data-stroom'));
    assert.equal((svg.match(/data-band/g) || []).length, 2);
  }
});
test('de slagader in het beeld: vol buiten de manchet, dicht of open eronder', () => {
  bijna(halveHoogte(20, 0), 13); bijna(halveHoogte(340, 0), 13); assert.equal(halveHoogte(200, 0), 0); bijna(halveHoogte(200, 1), 13); bijna(halveHoogte(200, .5), 6.5);
  for (let x = 14; x < 200; x += 4) assert.ok(halveHoogte(x + 4, .2) <= halveHoogte(x, .2) + 1e-9, 'de wand loopt vloeiend naar de manchet toe');
});
test('letters in het beeld zijn minstens 14 px, getallen 19 px', () => {
  const svg = beeld(.7).svg, maten = [...svg.matchAll(/font-size="(\d+)"/g)].map(x => +x[1]);
  assert.ok(maten.length >= 10 && maten.every(x => x >= 14)); const g = [...svg.matchAll(/data-druk="[a-z]+" font-size="(\d+)"/g)]; assert.equal(g.length, 3); for (const x of g) assert.equal(+x[1], 19);
});
test('elke fase heeft één vaste zin, met alleen getallen uit het model', () => {
  for (const inst of VARIANTEN) {
    const m = model(inst), T = teksten(inst), K = momenten(m); assert.equal(T.length, FASEN); assert.equal(new Set(T).size, FASEN);
    const mag = new Set([kpa(K.begin.druk), kpa(K.einde.druk)]), g2 = grenzen(m);
    T.forEach((z, i) => {
      assert.ok(z.length > 60 && z.length < 190 && !/undefined|NaN/.test(z), z);
      for (const x of z.match(/\d+(,\d+)?/g) || []) assert.ok(mag.has(x), `fase ${i}: ${x}`);
      assert.equal(beeld(STIL[i], inst).tekst, z);
      /* de zin verandert niet binnen een fase: het bijschrift wordt alleen bij een nieuwe fase voorgelezen */
      const van = i ? g2[i - 1] : 0, tot = i < FASEN - 1 ? g2[i] : 1; for (const f of [.01, .5, .99]) assert.equal(beeld(van + (tot - van) * f, inst).tekst, z);
    });
    assert.ok(T[1].includes(kpa(K.begin.druk)) && T[3].includes(kpa(K.einde.druk)) && T[4].includes(kpa(K.begin.druk)) && T[4].includes(kpa(K.einde.druk)));
    assert.ok(/je hoort niets\.$/.test(T[0]) && /het kloppen begint\.$/.test(T[1]) && /je hoort kloppen\.$/.test(T[2]) && /het kloppen stopt\.$/.test(T[3]));
  }
});
