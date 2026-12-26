/* Impulsen optellen: het rekenmodel achter de animatie in de hulpknoppen van Spieren (issue #2266), en elk getal in elk beeld. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { STANDAARD, FASEN, GRENS, BEWEEG, DUUR, impulsen, top, dal, model, toestand, titels, teksten, beeld, keer, opAs, opHoogte, haak } from '../../site/biologie/spieren/impulsen-optellen.js';
import { spanning, soort } from '../../site/biologie/spieren/model.js';

const bijna = (a, b, e = 1e-9) => assert.ok(Math.abs(a - b) < e, `${a} ≠ ${b}`);
const VARIANTEN = [undefined, { model: { tempo: [3, 10, 20, 58] } }];
const STIL = Array.from({ length: FASEN }, (_, i) => i / (FASEN - 1));   // de beelden bij "minder beweging"
const TIJDEN = [...STIL, .03, .05, .052, .06, .1, .15, .2, .24, .27, .28, .3, .36, .41, .46, .49, .53, .56, .6, .68, .74, .78, .8, .85, .92, .97];
const per = m => [0, 1, 2, 3, 4].map(f => impulsen(f, m));

test('één trekking: de formule, de top op 1 na 40 ms, en daarna terug naar nul', () => {
  /* nagerekend los van model.js: x·e^(1−x) met x = t/40, en 5s/(s+4) voor het afvlakken */
  const los = t => { const x = t / 40, s = x * Math.exp(1 - x); return 5 * s / (s + 4); };
  for (const t of [1, 10, 40, 77, 150, 300, 600]) bijna(spanning(t, [0]), los(t));
  bijna(spanning(40, [0]), 1); for (let t = 0; t < 500; t += 5) assert.ok(spanning(t, [0]) <= 1 + 1e-12);
  assert.ok(spanning(DUUR, [0]) < .01, 'na DUUR is er minder dan 1% over');
});
test('de vezel telt op: elke impuls voegt dezelfde trekking toe, daarna vlakt het af', () => {
  const kaal = s => 4 * s / (5 - s);   // het afvlakken teruggerekend
  for (const inst of VARIANTEN) for (const P of per(model(inst))) for (const t of [30, 95, 333, 512, 777, 999]) {
    bijna(kaal(spanning(t, P)), P.filter(p => p < t).reduce((a, p) => a + kaal(spanning(t, [p])), 0), 1e-9);
    assert.ok(spanning(t, P) < 5);
  }
});
test('impulsen: precies het aantal per seconde, met gelijke tussentijd en binnen de seconde', () => {
  for (const inst of VARIANTEN) {
    const m = model(inst), A = per(m); assert.deepEqual(A[0], [m.start]); assert.equal(m.tmax, 1000);
    m.tempo.forEach((f, i) => { const P = A[i + 1]; assert.equal(P.length, f); assert.ok(P[0] === m.start && P.at(-1) < m.tmax); P.forEach((p, k) => k && bijna(p - P[k - 1], 1000 / f, 1e-6)); });
  }
});
test('los, optellen, kartelrand, bijna vlak: in deze volgorde', () => {
  for (const inst of VARIANTEN) {
    const m = model(inst), A = per(m), T = A.map(P => top(P, m)), D = A.map(P => dal(P, m));
    assert.deepEqual(m.tempo.map(soort), ['los', 'getand', 'getand', 'glad']);
    bijna(T[0], 1, 1e-6); bijna(T[1], 1, .005); assert.ok(D[1] < .01, 'bij het eerste tempo ontspant de vezel helemaal');
    for (let i = 2; i < FASEN; i++) { assert.ok(T[i] > T[i - 1] + .1 && D[i] > D[i - 1]); if (i > 2) assert.ok((T[i] - D[i]) / T[i] < (T[i - 1] - D[i - 1]) / T[i - 1], 'de rimpel wordt kleiner'); }
    assert.ok(D[2] > .3 && D[2] < 1 && D[3] > 1); assert.ok((T[4] - D[4]) / T[4] < .02, 'de laatste lijn is op 2% na vlak');
  }
  assert.deepEqual(per(STANDAARD).map(P => keer(top(P))), ['1', '1', '1,2', '1,7', '3']);
});
test('een instelling waarbij de zinnen niet kloppen, wordt geweigerd', () => {
  for (const tempo of [[7, 9, 18, 55], [2, 5, 18, 55], [2, 9, 11, 55], [2, 9, 18, 25], [2, 18, 9, 55], [2, 9, 18], [2, 9.5, 18, 55]]) assert.throws(() => model({ model: { tempo } }), /impulsen-optellen/, String(tempo));
  assert.throws(() => model({ model: { hoog: 2 } }), /past niet/); assert.throws(() => model({ model: { start: 200 } }), /impulsen-optellen/);
});
test('de stilstaande beelden zijn af en tonen elk een eigen fase', () => {
  assert.equal(GRENS.length, FASEN - 1);
  STIL.forEach((t, i) => { const S = toestand(t); assert.equal(S.fase, i); assert.ok(S.klaar); assert.equal(S.geweest.length, S.P.length); });
  GRENS.forEach((g, i) => assert.ok(g > STIL[i] + .02 && g + BEWEEG < STIL[i + 1] - .01));
});
test('elk getal, elke lijn en elk streepje komt uit het model, in alle fasen en voor beide varianten', () => {
  for (const inst of VARIANTEN) for (const t of TIJDEN) {
    const m = model(inst), S = toestand(t, inst), { svg, tekst } = beeld(t, inst);
    assert.ok(svg.startsWith('<svg') && svg.endsWith('</svg>') && tekst && !/NaN|undefined|Infinity/.test(svg));
    bijna(S.spanning, spanning(S.ms, S.P));
    /* de kop: het aantal impulsen (per seconde). Verder staat er alleen '1 seconde' als getal in het beeld. */
    const n = svg.match(/data-tempo[^>]*>(\d+)</)[1]; assert.equal(+n, S.fase ? m.tempo[S.fase - 1] : 1); assert.ok(titels(inst)[S.fase].startsWith(n + ' '));
    assert.deepEqual([...svg.matchAll(/>([^<]*\d[^<]*)</g)].map(x => x[1]), [n, '1 seconde']);
    /* één even groot streepje per impuls die geweest is, op de plek van zijn tijd */
    const R = [...svg.matchAll(/data-impuls x="([\d.]+)" y="(\d+)" width="([\d.]+)" height="(\d+)"/g)], G = S.P.filter(p => p <= S.ms);
    assert.equal(R.length, G.length); R.forEach((x, i) => { bijna(+x[1] + x[3] / 2, opAs(G[i], m), .06); assert.equal(x[4], '16'); });
    /* de lijn: elk punt ligt op het model, en hij eindigt bij nu */
    const L = svg.match(/data-spanning d="M([^"]+)"/)[1].split('L').map(p => p.split(' ').map(Number)), ms = x => (x - opAs(0, m)) / (opAs(1, m) - opAs(0, m));
    bijna(L.at(-1)[0], opAs(S.ms, m), .06); bijna(L.at(-1)[1], opHoogte(S.spanning, m), .06);
    for (const [x, y] of L) { const h = [-.25, 0, .25].map(d => opHoogte(spanning(ms(x) + d, S.P), m)); assert.ok(y > Math.min(...h) - .6 && y < Math.max(...h) + .6, `t = ${t}, x = ${x}`); }
    /* de streepjeslijn ligt op de top van één trekking; de losse trekkingen komen er nooit boven */
    bijna(+svg.match(/data-een x1="\d+" y1="([\d.]+)"/)[1], opHoogte(1, m), .06);
    const los = [...svg.matchAll(/data-los="([\d.]+)" d="M([^"]+)"/g)]; assert.equal(los.length, S.fase > 0 && S.fase < 4 ? S.P.filter(p => p < S.ms).length : 0);
    for (const x of los) for (const p of x[2].split('L')) assert.ok(+p.split(' ')[1] >= opHoogte(1, m) - .06);
    assert.equal(svg.includes('data-nu'), !S.klaar);
    /* de vezel en de veer zitten aan hetzelfde punt vast; de uitrekking is evenredig met de spanning */
    const v = svg.match(/data-vezel="([\d.]+)" x="(\d+)" y="[\d.]+" width="([\d.]+)"/), veer = +svg.match(/data-veer="([\d.]+)"/)[1];
    bijna(+v[1], S.spanning, .001); bijna(+v[2] + +v[3], veer, .11); bijna(veer, haak(S.spanning), .06); bijna(haak(0) - haak(2), 2 * (haak(0) - haak(1)));
    assert.equal(+svg.match(/data-rust d="M(\d+)/)[1], haak(0));
  }
});
test('alles past in het beeld, letters zijn minstens 14 px', () => {
  for (const inst of VARIANTEN) { const m = model(inst); assert.ok(opHoogte(top(impulsen(4, m), m), m) > 50); assert.ok(haak(m.hoog) > 100); }
  for (const t of STIL) { const maten = [...beeld(t).svg.matchAll(/font-size="(\d+)"/g)].map(x => +x[1]); assert.ok(maten.length >= 9 && maten.every(x => x >= 14)); }
});
test('elke fase heeft één vaste zin, met alleen getallen uit het model', () => {
  for (const inst of VARIANTEN) {
    const m = model(inst), T = teksten(inst); assert.equal(new Set(T).size, FASEN);
    T.forEach((z, i) => {
      assert.ok(z.length > 60 && z.length < 215 && !/undefined|NaN/.test(z), z);
      assert.deepEqual(z.match(/\d+(,\d+)?/g) || [], i ? [String(m.tempo[i - 1]), ...(i > 1 ? [keer(top(impulsen(i, m), m))] : [])] : []);
      const van = i ? GRENS[i - 1] : 0, tot = i < FASEN - 1 ? GRENS[i] : 1; for (const f of [0, .5, .99]) assert.equal(beeld(van + (tot - van) * f, inst).tekst, z);
    });
  }
});
test('geen antwoorden verklapt: eigen getallen, en niet de verklaring uit de oefenvragen', () => {
  const v = readFileSync(new URL('../../site/biologie/spieren/vragen.js', import.meta.url), 'utf8');
  const grafiek = v.match(/kies\(\[\[(\d+), 'los'\], \[(\d+), 'getand'\], \[(\d+), 'glad'\]\]\)/), tijd = v.match(/const v = kies\(\[([\d, ]+)\]\), n = kies\(\[([\d, ]+)\]\); return vr\('ex-tijd'/);
  assert.ok(grafiek && tijd, 'de vragen grafiek en ex-tijd zijn veranderd: leg de animatie er opnieuw naast');
  const bezet = [...grafiek.slice(1), ...tijd[2].split(', ')].map(Number); for (const f of STANDAARD.tempo) assert.ok(!bezet.includes(f), `${f} staat in een oefenvraag`);
  const alles = STIL.map(t => beeld(t)).map(b => b.svg + b.tekst).join(' '); assert.ok(!/Ca²⁺|calcium|getand|tetanus/i.test(alles));
});
test('de animatie staat bij Meer impulsen en Vloeiend bewegen, en alleen daar', async () => {
  const { HULP } = await import('../../site/biologie/spieren/uitleghulp.js');
  const met = Object.entries(HULP).filter(([, h]) => /data-uh-anim/.test((h.snap || '') + (h.meer || ''))).map(([id]) => id);
  assert.deepEqual(met, ['k-summatie', 'k-tetanus']);
  for (const id of met) { assert.equal(HULP[id].snap.split('data-uh-anim="impulsen-optellen"').length, 2); assert.ok(HULP[id].snap.includes('De getallen zijn een voorbeeld en de tijd is vertraagd.')); }
});
