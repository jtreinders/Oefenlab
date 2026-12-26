/* Niveaus erbij: het rekenmodel achter de animatie in de hulpknoppen (issue #2266), en elk getal en elke streep in elk beeld. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { STANDAARD, FASEN, MEEST, STROKEN, NAAM, niveaus, randen, tussenruimte, schaal, dicht, model, plekNieuw, overgang, stand, toestand, teksten, beeld, atoomPlek } from '../../site/natuurkunde/energiebanden/niveaus-erbij.js';
import * as LAB from '../../site/natuurkunde/energiebanden/model.js';

const bijna = (a, b, e = 1e-9) => assert.ok(Math.abs(a - b) < e, `${a} ≠ ${b}`);
const VARIANTEN = [
  undefined,                                                   // zoals in Energiebanden, stap Heel veel atomen
  { model: { afstand: .9, stappen: [1, 4, 7, 14, 28, 56] } }     // een variant: atomen verder uit elkaar, andere aantallen
];
const STIL = Array.from({ length: FASEN }, (_, i) => i / (FASEN - 1));   // de beelden bij "minder beweging"
const TIJDEN = [...STIL, .03, .08, .1, .13, .17, .199, .27, .3, .39, .47, .5, .58, .66, .71, .79, .85, .9, .97, .999];
const LIJN = 1.6, X1 = 62, X2 = 226;
const ys = (svg, strook, extra = '') => [...svg.matchAll(new RegExp(`<line data-niveau="${strook}"${extra}[^>]* y1="([\\d.]+)"`, 'g'))].map(x => +x[1]);

test('het model: bij N atomen N niveaus per strook, op gelijke afstanden tussen twee vaste randen', () => {
  for (const inst of VARIANTEN) {
    const m = model(inst), R = randen(m);
    for (const s of STROKEN) assert.equal(niveaus(1, m)[s].length, 1);
    for (let N = 2; N <= MEEST; N++) for (const s of ['onder', 'boven']) {
      const L = niveaus(N, m)[s]; assert.equal(L.length, N);
      bijna(L[0], R[s].laag); bijna(L[N - 1], R[s].hoog);                                   // de strook blijft even breed
      for (let i = 1; i < N; i++) bijna(L[i] - L[i - 1], tussenruimte(N, s, m));           // gelijke afstanden
      if (N > 2) assert.ok(tussenruimte(N, s, m) < tussenruimte(N - 1, s, m));              // steeds dichter op elkaar
    }
    /* één atoom: de streep ligt midden in de latere strook */
    for (const s of ['onder', 'boven']) bijna(niveaus(1, m)[s][0], (R[s].laag + R[s].hoog) / 2);
    assert.ok(R.gap > 0); bijna(R.gap, R.boven.laag - R.onder.hoog);
    /* tussen de stroken ligt nooit een niveau */
    for (const N of [2, 7, MEEST]) for (const s of ['onder', 'boven']) for (const E of niveaus(N, m)[s]) assert.ok(!(E > R.onder.hoog + 1e-9 && E < R.boven.laag - 1e-9));
  }
});
test('hetzelfde als het model van het lab, bij de afstand van de uitlegstap', () => {
  const html = readFileSync(new URL('../../site/natuurkunde/energiebanden/index.html', import.meta.url), 'utf8');
  const stap = html.match(/id: 'bn-veel-atomen'[^\n]*sc: \{ type: 'splitsen', N: (\d+), d: ([\d.]+) \}/); assert.ok(stap, 'de stap Heel veel atomen bestaat nog');
  assert.equal(+stap[2], STANDAARD.afstand, 'dezelfde afstand als het labbeeld bij deze stap');
  for (const N of [1, 2, 9, +stap[1], MEEST]) { const b = LAB.banden(N, STANDAARD.afstand), L = niveaus(N); assert.deepEqual(L.onder, b.b1); assert.deepEqual(L.boven, b.b2); }
  bijna(randen().gap, LAB.banden(40, STANDAARD.afstand).gap);
});
test('een nieuw niveau komt tussen twee buren in, en de overgang heeft geen sprong', () => {
  for (const inst of VARIANTEN) {
    const m = model(inst);
    for (let N = 1; N < MEEST; N++) for (const s of ['onder', 'boven']) {
      const oud = niveaus(N, m)[s], nieuw = niveaus(N + 1, m)[s], k = plekNieuw(N);
      assert.ok(k >= 1 && k <= N - (N > 1 ? 1 : 0), `N = ${N}: het nieuwe niveau is nooit een rand`);
      /* begin: de N oude niveaus staan nog op hun plek; het nieuwe is onzichtbaar en ligt tussen zijn buren */
      assert.deepEqual(overgang(N, 0, s, m).map(n => n.E), oud);
      const a = overgang(N, 1e-9, s, m); assert.equal(a.length, N + 1); assert.equal(a.filter(n => n.nieuw).length, 1); assert.ok(a[k].nieuw && a[k].zicht < 1e-6);
      assert.deepEqual(a.filter(n => !n.nieuw).map(n => n.E), oud);
      if (N > 1) { assert.ok(a[k].E > oud[k - 1] && a[k].E < oud[k]); bijna(a[k].E, (oud[k - 1] + oud[k]) / 2); } else bijna(a[k].E, oud[0]);
      /* eind: precies de niveaus van N + 1 */
      const z = overgang(N, 1, s, m); z.forEach((n, j) => { bijna(n.E, nieuw[j]); assert.equal(n.zicht, 1); });
      /* onderweg: de volgorde blijft kloppen en de randen blijven staan (vanaf twee atomen) */
      for (const deel of [.1, .3, .5, .8, .99]) {
        const L = overgang(N, deel, s, m); for (let j = 1; j < L.length; j++) assert.ok(L[j].E >= L[j - 1].E - 1e-12);
        if (N > 1) { bijna(L[0].E, oud[0]); bijna(L[N].E, oud[N - 1]); }
      }
    }
  }
});
test('de tijdlijn: zes stilstaande beelden, daartussen komt er steeds één atoom bij', () => {
  for (const inst of VARIANTEN) {
    const m = model(inst), S = m.stappen;
    assert.deepEqual(STIL.map(t => stand(t, m)), S.map((N, fase) => ({ fase, N, deel: 0 })));
    /* elke fase begint met stilstand: tijd om de zin te lezen */
    for (let k = 0; k < FASEN - 1; k++) assert.deepEqual(stand(STIL[k] + .06, m), stand(STIL[k], m));
    /* het aantal loopt nooit terug, slaat geen atoom over en sluit zonder sprong aan op het volgende beeld */
    let vorig = 1;
    for (let t = 0; t <= 1; t += .00013) { const T = stand(t, m), x = T.N + T.deel; assert.ok(x >= vorig - 1e-9 && x - vorig < .6, `t = ${t}`); vorig = x; assert.ok(T.deel >= 0 && T.deel < 1); }
    for (let k = 1; k < FASEN; k++) { const T = stand(STIL[k] - 1e-7, m); assert.equal(T.fase, k - 1); assert.equal(T.N, S[k] - 1); assert.ok(T.deel > .99); }
  }
});
test('eigen getallen: niet de aantallen van de oefenvraag over splitsen', () => {
  const uitVraag = new Set();
  for (let i = 0; i < 80; i++) { const v = LAB.GENERATORS.b2Splitsen(); assert.equal(v.tag, 'banden ontstaan'); const g = v.res.match(/^(\d+) toestanden$/); assert.ok(g, 'de vraag over splitsen heeft nog een aantal als antwoord'); uitVraag.add(+g[1]); }
  assert.ok(uitVraag.size >= 2);
  for (const inst of VARIANTEN) {
    const S = model(inst).stappen;
    for (const N of S) assert.ok(!uitVraag.has(N), `${N} atomen is een antwoord van een oefenvraag: kies een ander aantal`);
    for (const z of teksten(inst)) for (const g of z.match(/\d+/g) || []) assert.ok(!uitVraag.has(+g));
  }
});
test('een instelling die niet bij de zinnen of de tekening past, wordt geweigerd', () => {
  for (const stappen of [[2, 4, 9, 18, 36, 72], [1, 4, 9, 18, 36], [1, 4, 4, 18, 36, 72], [1, 4, 9, 18, 36, 90], [1, 4, 9, 30, 36, 72], [1, 4, 9, 18, 20, 72], [1, 4, 9, 18, 36, 40]]) assert.throws(() => model({ model: { stappen } }), /niveaus-erbij/);
  assert.throws(() => model({ model: { afstand: .32 } }), /band-gap/);   // de banden overlappen: dat is de volgende stap
});
test('elke streep, elk atoom en elk getal in elk beeld komt uit het model, in alle fasen en voor beide varianten', () => {
  for (const inst of VARIANTEN) for (const t of TIJDEN) {
    const m = model(inst), T = stand(t, m), S = toestand(t, inst), { svg, tekst } = beeld(t, inst), { y, s } = schaal(m), R = randen(m);
    assert.ok(svg.startsWith('<svg') && svg.endsWith('</svg>') && tekst);
    const aantal = T.N + (T.deel > 0 ? 1 : 0); assert.equal(S.atomen, aantal);
    /* de tellers: het aantal getekende atomen en het aantal getekende niveaus per strook */
    assert.equal(+svg.match(/data-teller="atomen"[^>]*>(\d+)</)[1], aantal); assert.equal(+svg.match(/data-teller="niveaus"[^>]*>(\d+)</)[1], aantal);
    assert.equal((svg.match(/<circle data-atoom=/g) || []).length, aantal, 'één rondje is één atoom');
    assert.equal((svg.match(/data-atoom="nieuw"/g) || []).length, T.deel > 0 ? 1 : 0);
    /* geen twee atomen op één plek, en ze passen in het beeld */
    const plekken = [...svg.matchAll(/<circle data-atoom="\w+" cx="([\d.]+)" cy="([\d.]+)"/g)].map(x => x[1] + ',' + x[2]); assert.equal(new Set(plekken).size, aantal);
    plekken.forEach((p, i) => { const q = atoomPlek(i); assert.equal(p, q.x + ',' + q.y); assert.ok(q.x > X2 + 20 && q.x < 352 && q.y > 58 && q.y < 256); });
    for (const naam of ['onder', 'boven']) {
      const L = overgang(T.N, T.deel, naam, m), alle = ys(svg, naam).sort((a, b) => b - a);
      assert.equal(alle.length, aantal, `${naam} t = ${t}: evenveel strepen als atomen`);
      L.forEach((n, j) => bijna(alle[j], y(n.E), .06));
      /* het nieuwe niveau is de enige oranje streep en ligt nooit op of buiten een rand */
      const nieuw = ys(svg, naam, ` data-nieuw="${naam}"`); assert.equal(nieuw.length, T.deel > 0 ? 1 : 0);
      if (nieuw.length && T.N > 1) assert.ok(nieuw[0] < y(R[naam].laag) - .05 && nieuw[0] > y(R[naam].hoog) + .05);
      /* de strook: vanaf twee atomen even breed, van rand tot rand */
      const vlak = svg.match(new RegExp(`data-vlak="${naam}" x="${X1}" y="([\\d.]+)" width="${X2 - X1}" height="([\\d.]+)"`));
      assert.equal(!!vlak, T.N > 1);
      if (vlak) { bijna(+vlak[1], y(R[naam].hoog), .06); bijna(+vlak[2], (R[naam].hoog - R[naam].laag) * s, .11); }
      assert.ok(svg.includes(`>${NAAM[naam]}</text>`));
    }
    /* alles past tussen de tellers en de legenda */
    assert.ok(y(R.boven.hoog) >= 57.9 && y(R.onder.laag) <= 256.1);
    /* band-gap: het woord staat er alleen in de laatste twee fasen, in het lege stuk */
    const gap = svg.match(/data-gap="1"[^>]* y1="([\d.]+)" y2="([\d.]+)"/); assert.equal(!!gap, T.fase >= FASEN - 2); assert.equal(svg.includes('band-gap'), T.fase >= FASEN - 2);
    if (gap) { assert.ok(+gap[1] > y(R.boven.laag) && +gap[2] < y(R.onder.hoog)); }
    /* er staat geen ander getal in het beeld dan de twee tellers en de namen van de stroken */
    for (const stuk of [...svg.matchAll(/>([^<]*\d[^<]*)</g)].map(x => x[1])) assert.ok(stuk === String(aantal) || Object.values(NAAM).includes(stuk), `los getal in het beeld: ${stuk}`);
  }
});
test('strepen die je niet meer los ziet: precies wat de zinnen zeggen', () => {
  for (const inst of VARIANTEN) {
    const m = model(inst), S = m.stappen, { s } = schaal(m);
    for (const naam of ['onder', 'boven']) for (const N of S.slice(1)) assert.equal(dicht(N, naam, m), tussenruimte(N, naam, m) * s <= LIJN);
    assert.ok(!dicht(S[3], 'onder', m) && dicht(S[4], 'onder', m) && !dicht(S[4], 'boven', m) && dicht(S[5], 'boven', m));
    /* in het beeld zelf: de strepen in de bovenste strook van het laatste beeld raken elkaar; de dikte is overal gelijk */
    const svg = beeld(1, inst).svg, boven = ys(svg, 'boven').sort((a, b) => a - b);
    for (let i = 1; i < boven.length; i++) assert.ok(boven[i] - boven[i - 1] <= LIJN + .11);
    assert.deepEqual([...new Set([...svg.matchAll(/data-niveau="\w+" x1[^>]*stroke-width="([\d.]+)"/g)].map(x => x[1]))], [String(LIJN)]);
    assert.ok(S[5] <= MEEST);
  }
});
test('letters in het beeld zijn minstens 14 px, de tellers 19 px', () => {
  for (const t of [...STIL, .5, .9]) {
    const svg = beeld(t).svg, maten = [...svg.matchAll(/font-size="(\d+)"/g)].map(x => +x[1]);
    assert.ok(maten.length >= 6 && maten.every(x => x >= 14)); for (const x of svg.matchAll(/data-teller="\w+" font-size="(\d+)"/g)) assert.equal(+x[1], 19);
  }
});
test('elke fase heeft één vaste zin, met alleen aantallen atomen uit het model', () => {
  for (const inst of VARIANTEN) {
    const S = model(inst).stappen, T = teksten(inst); assert.equal(T.length, FASEN); assert.equal(new Set(T).size, FASEN);
    T.forEach((z, i) => {
      assert.ok(z.length > 60 && z.length < 190 && !/undefined|NaN/.test(z), z);
      const getallen = z.match(/\d+/g) || []; assert.ok(getallen.every(g => +g === S[i]), `fase ${i}: ${getallen}`); assert.equal(getallen.length > 0, i > 0);
      assert.equal(beeld(STIL[i], inst).tekst, z);
      /* de zin verandert niet binnen een fase: het bijschrift wordt alleen bij een nieuwe fase voorgelezen */
      if (i < FASEN - 1) for (const f of [.01, .5, .99]) assert.equal(beeld(STIL[i] + f / (FASEN - 1), inst).tekst, z);
    });
    assert.ok(/band-gap/.test(T[5]) && /energieband/.test(T[5]) && !T.slice(0, 4).some(z => /band/.test(z)));
  }
});
test('de hulptekst heeft de animatie en geen nieuwe getallen', () => {
  const tekst = readFileSync(new URL('../../site/natuurkunde/energiebanden/uitleghulp.js', import.meta.url), 'utf8'), a = tekst.indexOf("'bn-veel-atomen': {"), snap = tekst.slice(a, tekst.indexOf('meer:', a));
  assert.ok(a > 0 && snap.includes('data-uh-anim="niveaus-erbij"') && tekst.includes("niveausAnimatie('niveaus-erbij')"));
  assert.ok(snap.indexOf('data-uh-anim') > snap.indexOf('niet</b> gebeurt') && snap.indexOf('data-uh-anim') < snap.indexOf('piano'));
  assert.deepEqual((snap.replace(/<[^>]+>/g, ' ').match(/\d+/g) || []), ['1', '1', '2', '2', '5', '5'], 'alleen de getallen van de tabel die er al stond');
});
