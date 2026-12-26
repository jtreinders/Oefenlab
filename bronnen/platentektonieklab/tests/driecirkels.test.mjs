/* Drie cirkels: het rekenmodel achter de animatie in de hulpknoppen (issue #2266), en elk getal in elk beeld. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { STANDAARD, FASEN, GRENS, GROEI, vanaf, aankomst, afstandUit, metingen, kruispunten, plek, toestand, teksten, beeld, sec, km, schaal, opKaart }
  from '../../../site/aardrijkskunde/platentektonieklab/driecirkels.js';
import { waveSpeeds, quakeAt } from '../../../site/aardrijkskunde/platentektonieklab/model.js';

const bijna = (a, b, e = 1e-9) => assert.ok(Math.abs(a - b) < e, `${a} ≠ ${b}`);
const getal = s => +s.replace(',', '.');
const VER = [300, 110];
const VARIANTEN = [
  undefined,                                                                                                         // zoals in het lab, stap Gebruik het tijdsverschil
  { model: { bron: VER, stations: [vanaf('K', VER, 105, 100, 30), vanaf('L', VER, 84, 200, 120), vanaf('M', VER, 189, 170, 250)], breedte: 500 } }   // een variant: andere plekken en namen
];
const model = inst => ({ ...STANDAARD, ...(inst && inst.model) });
const STIL = Array.from({ length: FASEN }, (_, i) => i / (FASEN - 1));   // de beelden bij "minder beweging"
const TIJDEN = [...STIL, .03, .06, .08, .1, .15, .2, .22, .3, .31, .36, .42, .46, .55, .56, .6, .68, .71, .78, .8, .81, .9, .97];
const afstand = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);

test('vooruit en terug: aankomsttijden met de golfsnelheden van het lab, en uit het verschil weer de afstand', () => {
  for (const d of [1, 21, 63, 84, 147, 300]) {
    const a = aankomst(d), lab = quakeAt({ station: d, depth: 0 }, 0);
    bijna(a.p, d / waveSpeeds.p); bijna(a.s, d / waveSpeeds.s); bijna(a.verschil, a.s - a.p);
    bijna(a.p, lab.pArrival); bijna(a.s, lab.sArrival);                 // hetzelfde model als het labbeeld, met de bron aan het oppervlak
    bijna(afstandUit(a.verschil), d, 1e-9);
  }
  const vb = aankomst(84); bijna(vb.p, 14); bijna(vb.s, 24); bijna(vb.verschil, 10);   // het voorbeeld onder Ik snap het nog niet
  bijna(afstandUit(2) / afstandUit(1), 2);                                             // twee keer zo veel verschil, twee keer zo ver
});
test('elk station leidt zijn afstand alleen af uit zijn eigen tijdsverschil', () => {
  for (const inst of VARIANTEN) {
    const m = model(inst), M = metingen(m); assert.equal(M.length, 3);
    for (const s of M) {
      bijna(s.afstand, afstand([s.x, s.y], m.bron)); bijna(s.verschil, s.afstand / waveSpeeds.s - s.afstand / waveSpeeds.p);
      bijna(s.straal, afstandUit(s.verschil)); bijna(s.straal, s.afstand, 1e-9);
    }
  }
});
test('de standaardgetallen: de afgesproken tijdsverschillen en afstanden', () => {
  const M = metingen();
  assert.deepEqual(M.map(s => [s.naam, sec(s.verschil), km(s.straal)]), [['A', '7,5', '63'], ['B', '12,5', '105'], ['C', '17,5', '147']]);
  for (const s of M) { bijna(s.straal, Math.round(s.straal), 1e-9); bijna(s.verschil * 2, Math.round(s.verschil * 2), 1e-9); }   // ronde getallen: afronden verbergt niets
});
test('twee cirkels geven twee plekken, de derde wijst er één aan: precies de bron', () => {
  for (const inst of VARIANTEN) {
    const m = model(inst), M = metingen(m), K = kruispunten(M[0], M[1]); assert.equal(K.length, 2);
    for (const p of K) for (const c of [M[0], M[1]]) bijna(afstand(p, [c.x, c.y]), c.straal, 1e-9);
    /* de plek volgt uit de plekken van de stations en hun stralen; de bron zelf gaat er niet in */
    const kaal = M.map(({ x, y, straal }) => ({ x, y, straal })), P = plek(kaal);
    bijna(P.plek[0], m.bron[0], 1e-6); bijna(P.plek[1], m.bron[1], 1e-6); bijna(P.rest, 0, 1e-6);
    assert.ok(afstand(P.plek, P.ander) > 60, 'de twee plekken liggen duidelijk uit elkaar');
    assert.ok(P.mis > 35, 'de derde cirkel mist de andere plek ruim');
    for (const c of M) bijna(afstand(P.plek, [c.x, c.y]), c.straal, 1e-6);
  }
  assert.deepEqual(kruispunten({ x: 0, y: 0, straal: 10 }, { x: 50, y: 0, straal: 10 }), []);   // te ver uit elkaar: geen snijpunt
  assert.deepEqual(kruispunten({ x: 0, y: 0, straal: 50 }, { x: 5, y: 0, straal: 10 }), []);    // de ene binnen de andere
});
test('eigen getallen: niet de antwoorden van de oefenvragen', () => {
  const vragen = readFileSync(new URL('../../../site/aardrijkskunde/platentektonieklab/vragen.js', import.meta.url), 'utf8');
  /* de rekenvragen trekken hun getallen uit deze reeksen; verandert dat, dan moet deze test opnieuw bekeken worden */
  assert.ok(vragen.includes('const dt = r(5, 20);') && vragen.includes('const d = 30 * r(2, 8);'));
  const dts = Array.from({ length: 16 }, (_, i) => 5 + i), ds = Array.from({ length: 7 }, (_, i) => 30 * (i + 2));
  const antwoorden = new Set([...dts, ...ds, ...dts.map(afstandUit), ...ds.map(d => aankomst(d).verschil), ...ds.map(d => aankomst(d).p)].map(x => +x.toFixed(1)));
  const pyth = [...vragen.matchAll(/\[(\d+),(\d+),(\d+)\]/g)].flatMap(x => [+x[1], +x[2], +x[3]]); assert.ok(pyth.length >= 18);
  for (const s of metingen()) for (const g of [s.verschil, s.straal]) {   // alleen deze twee staan in het beeld en in de zinnen
    assert.ok(!antwoorden.has(+g.toFixed(1)), `${g} is een gegeven of antwoord van een rekenvraag`);
    assert.ok(!pyth.includes(Math.round(g)) || g !== Math.round(g), `${g} staat in de vragen met Pythagoras`);
  }
});
test('de stilstaande beelden tonen elk een eigen fase, en elk beeld is af', () => {
  assert.equal(GRENS.length, FASEN - 1); GRENS.reduce((a, b) => (assert.ok(b > a), b));
  for (const inst of VARIANTEN) {
    assert.deepEqual(STIL.map(t => toestand(t, inst).fase), [0, 1, 2, 3, 4]);
    STIL.forEach((t, i) => {
      const S = toestand(t, inst);
      S.cirkels.forEach((c, j) => { assert.equal(c.klaar, j < i || (i === 4 && j < 3), `beeld ${i}, cirkel ${j}`); if (j >= i && i < 4) assert.equal(c.nu, 0); if (c.klaar) assert.equal(c.nu, c.straal); });
      assert.equal(S.snijpunten, i >= 2); assert.equal(S.gevonden, i === 4);
      if (i > 0) assert.ok(t - GRENS[i - 1] > .04); if (i < FASEN - 1) assert.ok(GRENS[i] - t > .04);
    });
    for (let i = 0; i < 3; i++) assert.ok(GRENS[i] + GROEI < STIL[i + 1] - .02, 'de cirkel is ruim op tijd af en staat dan stil');
  }
});
test('de cirkels groeien allemaal even snel, tot de afstand van hun station en niet verder', () => {
  for (const inst of VARIANTEN) {
    const M = metingen(model(inst)), snel = Math.max(...M.map(s => s.straal)) / GROEI; let vorig = [0, 0, 0];
    for (let i = 0; i <= 1000; i++) {
      const t = i / 1000, S = toestand(t, inst);
      S.cirkels.forEach((c, j) => {
        assert.ok(c.nu >= vorig[j] && c.nu <= c.straal);
        if (c.nu > 0 && !c.klaar) bijna(c.nu, (t - GRENS[j]) * snel, 1e-9);
        if (t < GRENS[j]) assert.equal(c.nu, 0);
        vorig[j] = c.nu;
      });
      assert.equal(S.snijpunten, S.cirkels[1].klaar, 'de twee plekken verschijnen pas als de tweede cirkel af is');
      if (S.gevonden) assert.ok(S.cirkels.every(c => c.klaar));
    }
  }
});
test('elk getal en elke plek in elk beeld komt uit het model, in alle fasen en voor beide varianten', () => {
  for (const inst of VARIANTEN) for (const t of TIJDEN) {
    const m = model(inst), { svg, tekst } = beeld(t, inst), S = toestand(t, inst), M = metingen(m), k = schaal(m), P = plek(M);
    assert.ok(svg.startsWith('<svg') && svg.endsWith('</svg>') && tekst);
    /* de tabel: het gemeten tijdsverschil, en de straal van de cirkel op dit moment (of een vraagteken) */
    const verschil = Object.fromEntries([...svg.matchAll(/data-verschil="(\w+)"[^>]*>([\d,]+)</g)].map(x => [x[1], x[2]]));
    assert.deepEqual(verschil, Object.fromEntries(M.map(s => [s.naam, sec(s.verschil)])));
    const straal = Object.fromEntries([...svg.matchAll(/data-straal="(\w+)"[^>]*>(\d+)</g)].map(x => [x[1], x[2]]));
    S.cirkels.forEach((c, j) => {
      if (t >= GRENS[j]) { assert.equal(straal[c.naam], km(c.nu)); bijna(getal(straal[c.naam]), c.nu, .5001); assert.ok(!svg.includes(`data-onbekend="${c.naam}"`)); }
      else { assert.equal(straal[c.naam], undefined); assert.ok(svg.includes(`data-onbekend="${c.naam}"`)); }
      /* de cirkel: om het station, met de straal uit het model, en de stippellijn eindigt op de cirkel */
      const cirkel = svg.match(new RegExp(`data-cirkel="${c.naam}" cx="([\\d.-]+)" cy="([\\d.-]+)" r="([\\d.]+)"`)), [cx, cy] = opKaart([c.x, c.y], m);
      if (c.nu > 0) {
        bijna(+cirkel[1], cx, .06); bijna(+cirkel[2], cy, .06); bijna(+cirkel[3], c.nu * k, .06);
        const lijn = svg.match(new RegExp(`data-straal-lijn="${c.naam}" x1="([\\d.-]+)" y1="([\\d.-]+)" x2="([\\d.-]+)" y2="([\\d.-]+)"`));
        bijna(Math.hypot(lijn[3] - lijn[1], lijn[4] - lijn[2]), c.nu * k, .15);
      } else assert.equal(cirkel, null);
      const st = svg.match(new RegExp(`data-station="${c.naam}" d="M[\\d.-]+ [\\d.-]+L([\\d.-]+) ([\\d.-]+)L`)); bijna(+st[1], cx, .06); bijna(+st[2], cy - 8, .06);
      assert.ok(cx > 30 && cx < 330 && cy > 40 && cy < 215, 'het station staat op de kaart');
    });
    /* er staat geen ander getal in het beeld dan deze en de maat (viewBox, maten en kleuren staan in attributen) */
    assert.deepEqual([...svg.matchAll(/>([^<]*\d[^<]*)</g)].map(x => x[1]).filter(x => !/^\d+(,\d)?$/.test(x)), ['50 km']);
    bijna(+svg.match(/data-maat="([\d.]+)"/)[1], 50 * k, .06); assert.ok(svg.includes(`h${(50 * k).toFixed(1)}v-5`));
    /* de snijpunten: pas als de tweede cirkel af is, op de plekken uit het model; de bron wordt pas in de laatste fase aangewezen */
    const punt = naam => { const x = svg.match(new RegExp(`data-snijpunt="${naam}" cx="([\\d.-]+)" cy="([\\d.-]+)"`)); return x && [+x[1], +x[2]]; };
    if (S.cirkels[1].klaar) for (const [naam, p] of [['plek', P.plek], ['ander', P.ander]]) { const q = opKaart(p, m), z = punt(naam); bijna(z[0], q[0], .06); bijna(z[1], q[1], .06); assert.ok(z[0] > 24 && z[0] < 336 && z[1] > 22 && z[1] < 214); }
    else assert.ok(!svg.includes('data-snijpunt'));
    for (const merk of ['data-epicentrum', 'data-afgevallen']) assert.equal(svg.includes(merk), t >= GRENS[3], `${merk} bij t = ${t}`);
    if (t >= GRENS[3]) { const z = punt('plek'), b = opKaart(m.bron, m); bijna(z[0], b[0], .06); bijna(z[1], b[1], .06); }
    assert.equal((svg.match(/data-nu=/g) || []).length, S.fase >= 1 && S.fase <= 3 ? 1 : 0);
    if (S.fase >= 1 && S.fase <= 3) assert.ok(svg.includes(`data-nu="${M[S.fase - 1].naam}"`));
  }
});
test('de stippellijn van een cirkel wijst niet naar de bron: het beeld verklapt de plek niet vooraf', () => {
  for (const inst of VARIANTEN) { const m = model(inst); for (const s of m.stations) {
    const naar = Math.atan2(m.bron[1] - s.y, m.bron[0] - s.x) * 180 / Math.PI, d = Math.abs(((s.wijs - naar) % 360 + 540) % 360 - 180);
    assert.ok(d > 25, `station ${s.naam}: ${d.toFixed(0)}°`);
  } }
  for (const t of [0, .1, .25, .4, .5, .7, .75]) assert.ok(!beeld(t).svg.includes('epicentrum') && !/epicentrum/.test(beeld(t).tekst));
});
test('letters in het beeld zijn minstens 14 px, getallen 19 px', () => {
  const svg = beeld(.9).svg, maten = [...svg.matchAll(/font-size="(\d+)"/g)].map(x => +x[1]);
  assert.ok(maten.length >= 12 && maten.every(x => x >= 14));
  for (const x of svg.matchAll(/data-(?:verschil|straal)="\w+" font-size="(\d+)"/g)) assert.equal(+x[1], 19);
});
test('elke fase heeft één vaste zin, met alleen getallen uit het model', () => {
  for (const inst of VARIANTEN) {
    const M = metingen(model(inst)), T = teksten(inst); assert.equal(T.length, FASEN); assert.equal(new Set(T).size, FASEN);
    const mag = new Set(M.flatMap(s => [sec(s.verschil), km(s.straal)]));
    T.forEach((z, i) => {
      assert.ok(z.length > 60 && z.length < 190 && !/undefined|NaN/.test(z), z);
      for (const x of z.match(/\d+(,\d+)?/g) || []) assert.ok(mag.has(x), `fase ${i}: ${x}`);
      assert.equal(beeld(STIL[i], inst).tekst, z);
      /* de zin verandert niet binnen een fase: het bijschrift wordt alleen bij een nieuwe fase voorgelezen */
      const van = i ? GRENS[i - 1] : 0, tot = i < FASEN - 1 ? GRENS[i] : 1; for (const f of [0, .01, .5, .99]) assert.equal(beeld(van + (tot - van) * f, inst).tekst, z);
    });
    assert.equal((T[0].match(/\d/g) || []).length, 0);
    M.forEach((s, i) => assert.ok(T[i + 1].startsWith(`Station ${s.naam} mat ${sec(s.verschil)} s verschil. Dat hoort bij ${km(s.straal)} km.`)));
    for (const s of M) assert.ok(T[4].includes(`${km(s.straal)} km van ${s.naam}`));
    assert.ok(/twee plekken/.test(T[2]) && /één van de twee plekken\.$/.test(T[3]) && /epicentrum\.$/.test(T[4]));
  }
  assert.ok(teksten(VARIANTEN[1])[1].startsWith('Station K mat 12,5 s'));
});
