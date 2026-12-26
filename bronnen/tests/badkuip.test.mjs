/* De badkuip: het rekenmodel achter de animatie in de hulpknoppen (issue #2266), en elk getal in elk beeld. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { STANDAARD, FASEN, GRENZEN, afvoer, kraan, toevoer, helling, duur, bad, modeltijd, toestand, teksten, beeld, getal, liters, peilY, straal } from '../../site/biologie/badkuip.js';
import * as KRING from '../../site/biologie/kringlopen/model.js';

const bijna = (a, b, e = 1e-9) => assert.ok(Math.abs(a - b) < e, `${a} ≠ ${b}`);
const HALVEREN = { model: { begin: 80, vast: 0, halveer: 5, extra: 0, dicht: true, wissel: 10, stap: 5 } };   // zoals in Eiwitten in de cel
const VARIANTEN = [
  undefined,                                                                                        // zoals in Kringlopen: een extra kraantje
  HALVEREN,                                                                                         // de kraan gaat dicht, het peil halveert
  { eenheid: 'emmers', tijd: ['uur', 'uur'], model: { begin: 30, vast: 12, extra: 5, wissel: 6, stap: 3, max: 80 } }   // andere woorden en getallen
];
const model = inst => ({ ...STANDAARD, ...(inst && inst.model) });
const STIL = Array.from({ length: FASEN }, (_, i) => i / (FASEN - 1));   // de beelden bij "minder beweging"
const TIJDEN = [...STIL, .01, .03, .05, .1, .15, .17, .19, .23, .3, .35, .37, .38, .42, .45, .5, .55, .57, .63, .7, .77, .83, .9, .97, .99];
const lees = p => readFileSync(new URL(`../../site/biologie/${p}`, import.meta.url), 'utf8');

test('het bad begint in balans: de kraan geeft precies wat er door de afvoer gaat', () => {
  for (const inst of VARIANTEN) {
    const m = model(inst);
    assert.equal(kraan(m), afvoer(m.begin, m)); assert.equal(helling(0, m.begin, m), 0);
    for (let i = 0; i <= 100; i++) { const tau = m.wissel * i / 100, B = bad(tau, m); bijna(B.peil, m.begin, 1e-9); if (tau < m.wissel) assert.equal(B.kraan + B.extra, B.uit); }
  }
});
test('het model volgt zijn vergelijking: erbij uit de kranen, eraf door de afvoer', () => {
  for (const inst of VARIANTEN) {
    const m = model(inst), T = duur(m), h = T / 5000;
    for (const f of [.07, .21, .33, .46, .58, .71, .86, .97]) {
      const tau = f * T, B = bad(tau, m), d = k => (bad(tau + h, m).door[k] - bad(tau - h, m).door[k]) / (2 * h);
      bijna((bad(tau + h, m).peil - bad(tau - h, m).peil) / (2 * h), helling(tau, B.peil, m), 1e-3);
      bijna(helling(tau, B.peil, m), B.kraan + B.extra - B.uit);
      bijna(d('kraan'), B.kraan, 1e-3); bijna(d('extra'), B.extra, 1e-3); bijna(d('afvoer'), B.uit, 1e-3);
    }
    /* er gaat geen water verloren: het peil is het begin, plus wat erin kwam, min wat eruit ging */
    for (const f of [0, .2, .4, .5, .75, 1]) { const B = bad(f * T, m); bijna(B.peil, m.begin + B.door.kraan + B.door.extra - B.door.afvoer, 1e-6); }
    assert.deepEqual(bad(0, m).door, { kraan: 0, extra: 0, afvoer: 0 });
    for (let i = 0; i <= 400; i++) { const B = bad(T * i / 400, m); assert.ok(B.peil >= 0 && B.peil <= m.max, 'het bad loopt niet over en niet onder nul'); }
  }
});
test('de afvoer: een vast deel, of meer bij een hoger peil; een leeg bad geeft niets', () => {
  assert.equal(afvoer(50), 20); assert.equal(afvoer(90), 20); assert.equal(afvoer(0), 0);
  const m = model(HALVEREN); bijna(afvoer(80, m), 2 * afvoer(40, m)); bijna(afvoer(40, m), 40 * Math.LN2 / 5); assert.equal(afvoer(0, m), 0);
  assert.deepEqual(toevoer(3.9), { kraan: 20, extra: 0 }); assert.deepEqual(toevoer(4), { kraan: 20, extra: 4 });
  assert.deepEqual(toevoer(9.9, m), { kraan: kraan(m), extra: 0 }); assert.deepEqual(toevoer(10, m), { kraan: 0, extra: 0 });
});
test('een extra kraantje: het peil stijgt gelijkmatig, met wat het kraantje geeft', () => {
  for (const inst of [VARIANTEN[0], VARIANTEN[2]]) {
    const m = model(inst);
    for (let i = 0; i <= 200; i++) { const tau = duur(m) * i / 200; bijna(bad(tau, m).peil, m.begin + m.extra * Math.max(0, tau - m.wissel), 1e-9); }
  }
});
test('de kraan dicht: het peil halveert elke halveringstijd, hoe laat je ook begint', () => {
  const m = model(HALVEREN);
  for (let i = 0; i <= 200; i++) { const tau = duur(m) * i / 200; bijna(bad(tau, m).peil, m.begin * 2 ** (-Math.max(0, tau - m.wissel) / m.halveer), 1e-4); }
  for (const tau of [10, 11.3, 14, 17.5, 20]) bijna(bad(tau + m.halveer, m).peil, bad(tau, m).peil / 2, 1e-4);
  for (const tau of [10, 15, 20]) assert.ok(bad(tau, m).peil - bad(tau + 5, m).peil > bad(tau + 5, m).peil - bad(tau + 10 > 25 ? 25 : tau + 10, m).peil - 1e-9, 'het bad raakt steeds langzamer leeg');
});
test('de afgesproken beelden: de getallen op de zes stilstaande beelden', () => {
  const rij = inst => STIL.map(t => { const S = toestand(t, inst); return [Math.floor(S.tau + 1e-9), liters(S.peil), getal(S.kraan), getal(S.extra), getal(S.uit)].join(' '); });
  assert.deepEqual(rij(undefined), ['0 50 20 0 20', '2 50 20 0 20', '4 50 20 4 20', '6 58 20 4 20', '8 66 20 4 20', '10 74 20 4 20']);
  assert.deepEqual(rij(HALVEREN), ['0 80 11,1 0 11,1', '5 80 11,1 0 11,1', '10 80 0 0 11,1', '15 40 0 0 5,5', '20 20 0 0 2,8', '25 10 0 0 1,4']);
  for (const inst of VARIANTEN) for (const t of STIL) { const p = toestand(t, inst).peil; bijna(p, Math.round(p), 1e-4); }   // op een stilstaand beeld is het peil een heel getal
  assert.deepEqual(STIL.map(t => toestand(t).richting), [0, 0, 1, 1, 1, 1]); assert.deepEqual(STIL.map(t => toestand(t, HALVEREN).richting), [0, 0, -1, -1, -1, -1]);
});
test('eigen getallen: niet de antwoorden van de oefenvragen in Kringlopen en Eiwitten in de cel', () => {
  /* Eiwitten in de cel, vraag 'halvering': n moleculen, k halveringen. Kringlopen, vraag 'lucht-erbij': u Gt per jaar, n jaar. */
  const eiw = lees('eiwitten-in-de-cel/vragen.js'), kr = lees('kringlopen/vragen.js');
  assert.ok(eiw.includes('h = kies([2, 3, 4, 6]), k = kies([2, 3]), n = kies([800, 1600, 2400])'), 'de vraag over halveren is veranderd: leg de animatie er opnieuw naast');
  assert.ok(kr.includes('const u = kies([8, 10, 12]), n = kies([20, 30, 50]), d = M.DEEL.lucht'), 'de vraag over de lucht is veranderd: leg de animatie er opnieuw naast');
  /* de labs gebruiken de instellingen die hier getest worden */
  assert.ok(lees('kringlopen/uitleghulp.js').includes("badAnimatie('badkuip');"));
  assert.ok(lees('eiwitten-in-de-cel/uitleghulp.js').includes("badAnimatie('bad-halveren', { model: { begin: 80, vast: 0, halveer: 5, extra: 0, dicht: true, wissel: 10, stap: 5 } });"));
  const halvering = new Set([800, 1600, 2400].flatMap(n => [2, 3].map(k => getal(n / 2 ** k)))), lucht = new Set();
  for (const u of [8, 10, 12]) for (const n of [20, 30, 50]) { lucht.add(getal(u * n * KRING.DEEL.lucht)); lucht.add(getal(898 + u * n * KRING.DEEL.lucht)); }
  /* elk lab tegen zijn eigen vragen: de animatie van Kringlopen tegen 'lucht-erbij', die van Eiwitten in de cel tegen 'halvering' */
  for (const [inst, antwoorden] of [[undefined, lucht], [HALVEREN, halvering]]) {
    const m = model(inst), S = STIL.map(t => toestand(t, inst));
    for (const p of S.flatMap(s => [liters(s.peil), getal(s.uit), getal(s.kraan + s.extra)])) assert.ok(!antwoorden.has(p), `${p} is een antwoord van een oefenvraag`);
    if (m.halveer) assert.ok(![2, 3, 4, 6].includes(m.halveer), 'een andere halveringstijd dan in de oefenvraag');
  }
});
test('de tijdlijn: naar een rond moment lopen, daar even stilstaan, en elk stilstaand beeld in een eigen fase', () => {
  for (const inst of VARIANTEN) {
    const m = model(inst); let vorig = -1;
    for (let i = 0; i <= 1000; i++) { const tau = modeltijd(i / 1000, m); assert.ok(tau >= vorig - 1e-12 && tau >= 0 && tau <= duur(m)); vorig = tau; }
    STIL.forEach((t, i) => { assert.equal(modeltijd(t, m), i * m.stap); assert.equal(modeltijd(Math.max(0, t - .025), m), i * m.stap); assert.equal(modeltijd(Math.min(1, t + .025), m), i * m.stap); });
    bijna(modeltijd(.1, m), m.stap / 2); assert.equal(modeltijd(0, m), 0); assert.equal(modeltijd(1, m), duur(m));
    assert.deepEqual(STIL.map(t => toestand(t, inst).fase), [0, 1, 2, 3, 4, 5]);
    /* een nieuwe fase begint precies als de animatie op het ronde moment aankomt, niet eerder */
    GRENZEN.forEach((g, i) => { assert.equal(toestand(g - .002, inst).fase, i); assert.equal(toestand(g + .002, inst).fase, i + 1); assert.ok(modeltijd(g - .002, m) < (i + 1) * m.stap); });
    for (const t of TIJDEN) assert.equal(toestand(t, inst).fase, GRENZEN.filter(g => t >= g - 1e-12).length, `t = ${t}`);
  }
  assert.equal(GRENZEN.length, FASEN - 1); GRENZEN.reduce((a, b) => (assert.ok(b > a), b));
  STIL.forEach((t, i) => { if (i > 0) assert.ok(t - GRENZEN[i - 1] > .025, `beeld ${i} ligt na de grens`); if (i < FASEN - 1) assert.ok(GRENZEN[i] - t > .1, `beeld ${i} ligt ruim voor de grens`); });
});
test('elk getal in elk beeld komt uit het model, in alle fasen en voor alle varianten', () => {
  for (const inst of VARIANTEN) for (const t of TIJDEN) {
    const m = model(inst), I = { eenheid: 'liter', tijd: ['minuut', 'minuten'], ...inst }, { svg, tekst } = beeld(t, inst), S = toestand(t, inst), B = bad(modeltijd(t, m), m);
    assert.ok(svg.startsWith('<svg') && svg.endsWith('</svg>') && tekst);
    assert.equal(S.peil, B.peil); assert.equal(S.uit, B.uit); assert.equal(S.kraan, B.kraan); assert.equal(S.extra, B.extra);
    const erbij = m.extra > 0 && S.tau >= m.wissel;   // het extra kraantje staat er pas vanaf het wisselmoment
    /* het peil, de tijd en de stromen */
    assert.deepEqual([...svg.matchAll(/data-peil[^>]*>([\d,]+)</g)].map(x => x[1]), [liters(B.peil)], `t = ${t}`);
    bijna(+liters(B.peil), B.peil, .5001);
    assert.deepEqual([...svg.matchAll(/data-tijd[^>]*>([\d,]+)</g)].map(x => x[1]), [String(Math.floor(S.tau + 1e-9))]);
    const stromen = Object.fromEntries([...svg.matchAll(/data-stroom="([a-z]+)"[^>]*>([\d,]+)</g)].map(x => [x[1], x[2]]));
    assert.deepEqual(stromen, { kraan: getal(B.kraan), ...(erbij ? { extra: getal(B.extra) } : {}), afvoer: getal(B.uit) }, `t = ${t}`);
    for (const [k, v] of Object.entries(stromen)) bijna(+v.replace(',', '.'), k === 'afvoer' ? B.uit : B[k], .0501);
    /* er staat geen ander getal in het beeld (viewBox, maten en kleuren staan in attributen) */
    assert.deepEqual([...svg.matchAll(/>([^<]*\d[^<]*)</g)].map(x => x[1]).filter(x => !/^\d+(,\d)?$/.test(x)), []);
    /* het water staat op de hoogte van het peil; de stippellijn op het peil van het begin */
    const w = svg.match(/data-water x="64" y="([\d.]+)" width="186" height="([\d.]+)"/); bijna(+w[1], peilY(B.peil, m), .06); bijna(+w[1] + +w[2], 194, .11);
    bijna(+svg.match(/data-begin x1="64" y1="([\d.]+)"/)[1], peilY(m.begin, m), .06);
    assert.ok(peilY(0, m) === 194 && peilY(m.max, m) === 104 && peilY(m.max / 2, m) === 149);
    /* een straal alleen waar water stroomt, breder bij meer water, van de tuit tot op het water */
    for (const [k, v] of [['kraan', B.kraan], ['extra', B.extra], ['afvoer', B.uit]]) {
      const r = svg.match(new RegExp(`data-straal="${k}" x="[\\d.]+" y="([\\d.]+)" width="([\\d.]+)" height="([\\d.]+)"`));
      assert.equal(!!r, v > 0, `t = ${t}: straal ${k}`); assert.equal(svg.includes(`data-punt="${k}"`), v > 0, `t = ${t}: pijlpunten ${k} alleen als er water stroomt`);
      if (r && k !== 'afvoer') { bijna(+r[2], straal(v), .06); bijna(+r[1] + +r[3], peilY(B.peil, m), .11); }
    }
    assert.equal(svg.includes('data-knop="extra"'), erbij); assert.equal(svg.includes('>extra kraantje <'), erbij);
    assert.ok(svg.includes(`data-knop="kraan" data-stand="${B.kraan > 0 ? 'open' : 'dicht'}"`)); if (erbij) assert.ok(svg.includes('data-knop="extra" data-stand="open"'));
    /* de titel en de vergelijking volgen wat erin komt en eruit gaat */
    const netto = B.kraan + B.extra - B.uit, r = Math.abs(netto) < 1e-9 ? 0 : Math.sign(netto);
    assert.ok(svg.includes(`data-richting="${r}"`) && svg.includes(`>Het peil ${['zakt', 'blijft gelijk', 'stijgt'][r + 1]}<`) && svg.includes(`>in ${['&lt;', '=', '&gt;'][r + 1]} uit<`));
    assert.ok(svg.includes(`> ${I.eenheid}<`) && svg.includes(`> ${I.tijd[1]}<`) && svg.includes(`${I.eenheid} per ${I.tijd[0]}<`));
  }
});
test('het beeld staat stil op een rond moment en beweegt daartussen', () => {
  for (const inst of VARIANTEN) {
    for (const t of STIL) assert.equal(beeld(Math.max(0, t - .02), inst).svg, beeld(Math.min(1, t + .02), inst).svg);
    assert.notEqual(beeld(.08, inst).svg, beeld(.12, inst).svg);   // het peil is gelijk, maar het water stroomt: de pijlpunten schuiven op
  }
  const p = t => [...beeld(t, HALVEREN).svg.matchAll(/data-punt="afvoer" d="M[\d.]+ ([\d.]+)/g)].map(x => +x[1]);
  assert.equal(p(.5).length, 2); assert.notDeepEqual(p(.5), p(.52));
});
test('letters in het beeld zijn minstens 14 px, getallen 19 px', () => {
  for (const inst of VARIANTEN) for (const t of [0, .4, .5, 1]) {
    const svg = beeld(t, inst).svg, maten = [...svg.matchAll(/font-size="(\d+)"/g)].map(x => +x[1]);
    assert.ok(maten.length >= 10 && maten.every(x => x >= 14));
    const cijfers = [...svg.matchAll(/data-(?:peil|tijd|stroom="[a-z]+") font-size="(\d+)"/g)].map(x => +x[1]); assert.ok(cijfers.length >= 4 && cijfers.every(x => x === 19));
  }
});
test('elke fase heeft één vaste zin, met alleen getallen uit het model', () => {
  for (const inst of VARIANTEN) {
    const m = model(inst), T = teksten(inst), S = STIL.map(t => toestand(t, inst)); assert.equal(T.length, FASEN); assert.equal(new Set(T).size, FASEN);
    const mag = new Set([getal(m.stap), ...(m.halveer ? [getal(m.halveer)] : []), ...S.flatMap(s => [getal(s.tau), liters(s.peil), getal(s.kraan), getal(s.extra), getal(s.uit), getal(s.kraan + s.extra)])]);
    T.forEach((z, i) => {
      assert.ok(z.length > 60 && z.length < 190 && !/undefined|NaN/.test(z), z);
      const g = z.match(/\d+(,\d+)?/g) || []; assert.ok(g.length >= 2, `fase ${i} noemt getallen`); for (const x of g) assert.ok(mag.has(x), `fase ${i}: ${x}`);
      assert.ok(z.includes(liters(S[i].peil)) || i === 2, `fase ${i} noemt het peil van het stilstaande beeld`);
      assert.equal(beeld(STIL[i], inst).tekst, z);
      /* de zin verandert niet binnen een fase: het bijschrift wordt alleen bij een nieuwe fase voorgelezen */
      const van = i ? GRENZEN[i - 1] : 0, tot = i < FASEN - 1 ? GRENZEN[i] : 1; for (const f of [0, .5, .99]) assert.equal(beeld(van + (tot - van) * f, inst).tekst, z);
    });
    assert.ok(/blijft gelijk\.$/.test(T[1]));
  }
  const E = teksten(), H = teksten(HALVEREN);
  assert.ok(E[2].includes('extra kraantje open') && E[3].includes('Het peil stijgt') && H[2].includes('gaat de kraan dicht') && H[3].includes('gehalveerd: 40 liter') && H[5].includes('halveert elke 5 minuten'));
  assert.ok(teksten(VARIANTEN[2])[0].startsWith('In het bad zit 30 emmers. Uit de kraan komt 12 emmers per uur.'));
});
test('een instelling die de zinnen niet dekken, wordt geweigerd', () => {
  assert.throws(() => beeld(0, { model: { dicht: true } }));                                   // kraan dicht met een vaste afvoer: het peil halveert dan niet
  assert.throws(() => beeld(0, { model: { ...HALVEREN.model, stap: 4, wissel: 8 } }));          // stilstaande beelden vallen niet op een halvering
  assert.throws(() => beeld(0, { model: { extra: 0 } }));                                      // er verandert niets
  assert.throws(() => beeld(0, { model: { wissel: 5 } }));                                     // het wisselmoment valt niet op een stilstaand beeld
});
