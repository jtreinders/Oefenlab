/* Gelijktijdigheid: het rekenmodel achter de animatie in de hulpknoppen (issue #2266), en elk getal in elk beeld. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { STANDAARD, FASEN, gamma, stelsel, aankomst, plek, tijdlijn, toestand, teksten, beeld, schaal, ns } from '../../site/natuurkunde/relativiteit/gelijktijdigheid.js';
import * as LAB from '../../site/natuurkunde/relativiteit/model.js';

const bijna = (a, b, e = 1e-9) => assert.ok(Math.abs(a - b) < e, `${a} ≠ ${b}`);
const VARIANTEN = [
  undefined,                                  // zoals in Relativiteit, stap Gelijktijdigheid is relatief
  { model: { beta: .8, lengte: 30 } }         // een variant: andere getallen, geen kopie
];
const model = inst => ({ ...STANDAARD, ...(inst && inst.model) });
const STIL = Array.from({ length: FASEN }, (_, i) => i / (FASEN - 1));   // de beelden bij "minder beweging"
const TIJDEN = [...STIL, .05, .1, .12, .15, .19, .3, .39, .5, .56, .58, .62, .66, .7, .75, .79, .9, .99];
const DELEN = ['trein', 'perron'], WANDEN = ['achter', 'voor'];

test('het model: het licht en de wand zijn op het moment van aankomst op dezelfde plek', () => {
  for (const inst of VARIANTEN) {
    const m = model(inst), A = aankomst(m);
    for (const d of DELEN) for (const w of WANDEN) {
      const P = plek(d, A[d][w], m); bijna(P.licht[w], P[w + 'wand']); assert.ok(P.bereikt[w]);
      const net = plek(d, A[d][w] - .01, m); assert.ok(!net.bereikt[w] && Math.abs(net.licht[w] - net[w + 'wand']) > 1e-4, 'vlak ervoor is het licht er nog niet');
    }
  }
});
test('het licht gaat in beide stelsels en naar beide kanten even snel: met c', () => {
  for (const inst of VARIANTEN) {
    const m = model(inst), A = aankomst(m);
    for (const d of DELEN) for (const [w, r] of [['achter', -1], ['voor', 1]]) {
      const t1 = A[d][w] * .2, t2 = A[d][w] * .7;
      bijna((plek(d, t2, m).licht[w] - plek(d, t1, m).licht[w]) / (t2 - t1), r * m.c);
      bijna(plek(d, 0, m).licht[w], 0);
    }
  }
});
test('vanuit de trein staat de wagon stil en is het tegelijk; vanaf het perron rijdt hij en is de achterwand eerst', () => {
  for (const inst of VARIANTEN) {
    const m = model(inst), A = aankomst(m);
    assert.equal(stelsel('trein', m).v, 0); bijna(stelsel('trein', m).helft, m.lengte / 2);
    bijna(stelsel('perron', m).v, m.beta * m.c); bijna(stelsel('perron', m).helft, m.lengte / gamma(m.beta) / 2);   // lengtekrimp
    assert.equal(stelsel('perron', m).perron, 0); bijna(stelsel('trein', m).perron, -stelsel('perron', m).v);         // elk ziet de ander even snel bewegen
    assert.equal(A.trein.achter, A.trein.voor);
    assert.ok(A.perron.achter < A.perron.voor);
    for (const tijd of [0, 5, 17]) { const P = plek('perron', tijd, m); bijna(P.lamp, (P.achterwand + P.voorwand) / 2); bijna(P.lamp, m.beta * m.c * tijd); assert.equal(plek('trein', tijd, m).lamp, 0); }
  }
});
test('hetzelfde als de lorentztransformatie van het lab', () => {
  for (const inst of VARIANTEN) {
    const m = model(inst), A = aankomst(m);
    /* de twee aankomsten in het stelsel van de trein, in lichtnanoseconden; het perron beweegt daarin met −beta */
    for (const [w, r] of [['achter', -1], ['voor', 1]]) {
      const L = LAB.lorentz(r * m.lengte / 2 / m.c, A.trein[w], -m.beta);
      bijna(L.t, A.perron[w], 1e-9); bijna(L.x * m.c, plek('perron', A.perron[w], m)[w + 'wand'], 1e-9);
    }
    bijna(LAB.gamma(m.beta), gamma(m.beta));
    bijna(LAB.gelijktijdigVerschil(-m.lengte / 2 / m.c, m.lengte / 2 / m.c, A.trein.voor, -m.beta), A.perron.voor - A.perron.achter);
  }
});
test('de standaardgetallen: 40 ns en 40 ns vanuit de trein, 20 ns en 80 ns vanaf het perron', () => {
  assert.deepEqual(aankomst(), { trein: { achter: 40, voor: 40 }, perron: { achter: 20, voor: 80 } });
  bijna(gamma(STANDAARD.beta), 1.25); bijna(2 * stelsel('perron').helft, 19.2);
  assert.ok(Math.abs(STANDAARD.c - LAB.c / 1e9) / STANDAARD.c < .001, 'c is afgerond 0,3 m per ns');
});
test('eigen getallen: niet die van de oefenvragen over gelijktijdigheid', () => {
  const eigen = new Set([...WANDEN.flatMap(w => DELEN.map(d => ns(aankomst()[d][w]))), ns(aankomst().perron.voor - aankomst().perron.achter), String(STANDAARD.beta).replace('.', ','), String(STANDAARD.lengte)]);
  const gen = LAB.LEVELS.find(l => l.title === 'Ruimtetijd').gens.find(g => g.name === 'r5Gelijk'); assert.ok(gen, 'de vraag over gelijktijdigheid bestaat nog');
  let aantal = 0;
  for (let i = 0; i < 60; i++) {
    const v = gen(); assert.equal(v.tag, 'gelijktijdigheid'); aantal++;
    const tekst = [v.ask, v.res, ...v.steps.flatMap(s => [s.uitw, s.ans, ...(s.opties || s.keuzes || [])])].join(' ').replace(/<[^>]+>/g, '');
    for (const g of tekst.match(/\d+(,\d+)?/g) || []) assert.ok(!eigen.has(g), `${g} komt voor in een oefenvraag: kies een ander getal`);
  }
  assert.equal(aantal, 60);
});
test('de tijdlijn: zes stilstaande beelden, elk het begin van een eigen fase, en de klok loopt overal even snel', () => {
  for (const inst of VARIANTEN) {
    const m = model(inst), A = aankomst(m);
    assert.deepEqual(STIL.map(t => tijdlijn(t, m).fase), [0, 1, 2, 3, 4, 5]);
    assert.deepEqual(STIL.map(t => tijdlijn(t, m).trein), [0, A.trein.voor, A.trein.voor, A.trein.voor, A.trein.voor, A.trein.voor]);
    assert.deepEqual(STIL.map(t => tijdlijn(t, m).perron), [null, null, 0, A.perron.achter, A.perron.voor, A.perron.voor]);
    /* vlak voor een nieuw beeld staat alles al bijna op zijn plek: geen sprong */
    for (const k of [1, 3, 4]) for (const d of DELEN) { const a = tijdlijn(STIL[k] - 1e-6, m)[d], b = tijdlijn(STIL[k], m)[d]; if (a !== null) bijna(a, b, 1e-3 * tijdlijn(0, m).tempo); }
    /* de klok loopt nooit terug en loopt, als hij loopt, steeds met hetzelfde tempo */
    const h = 1e-4, tempo = tijdlijn(0, m).tempo;
    for (let t = 0; t + h <= 1; t += .0037) for (const d of DELEN) {
      const a = tijdlijn(t, m), b = tijdlijn(t + h, m); if (a[d] === null || b[d] === null) continue;
      const snelheid = (b[d] - a[d]) / h; assert.ok(snelheid > -1e-6);
      if (snelheid > 1e-6 && a.fase === b.fase && a[d] > 0 && Object.values(A[d]).every(x => Math.abs(x - a[d]) > 1e-3 && Math.abs(x - b[d]) > 1e-3)) bijna(snelheid, tempo, 1e-3 * tempo);
    }
    /* elke fase heeft een stuk stilstand aan het begin: tijd om de zin te lezen */
    for (const k of [0, 2, 3]) { const a = tijdlijn(STIL[k], m), b = tijdlijn(STIL[k] + .04, m); assert.equal(a.trein, b.trein); assert.equal(a.perron, b.perron); }
  }
});
test('elk getal in elk beeld komt uit het model, in alle fasen en voor beide varianten', () => {
  for (const inst of VARIANTEN) for (const t of TIJDEN) {
    const m = model(inst), A = aankomst(m), { svg, tekst } = beeld(t, inst), S = toestand(t, inst), T = tijdlijn(t, m), { s, x0 } = schaal(m);
    assert.ok(svg.startsWith('<svg') && svg.endsWith('</svg>') && tekst);
    assert.equal(S.trein.tijd, T.trein); assert.equal(S.perron.tijd, T.perron); assert.equal(S.perron.wacht, T.perron === null);
    const px = x => x0 + x * s, attr = (naam, d, a) => { const r = svg.match(new RegExp(`data-${naam}="${d}"[^>]* ${a}="([\\d.-]+)"`)); return r ? +r[1] : null; };
    for (const d of DELEN) {
      const tijd = T[d], P = plek(d, tijd || 0, m), loopt = tijd !== null;
      /* de klok: hele ns terwijl hij loopt, precies de aankomsttijd op het moment van aankomst */
      const klok = svg.match(new RegExp(`data-tijd="${d}"[^>]*>([\\d,]+)<`));
      assert.equal(!!klok, loopt, `${d} t = ${t}: klok alleen als het deel loopt`);
      if (loopt && WANDEN.some(w => Math.abs(A[d][w] - tijd) < 1e-6)) assert.equal(klok[1], ns(tijd));
      else if (loopt) { const g = +klok[1]; assert.ok(Number.isInteger(g) && g <= tijd + 1e-6 && tijd - g < 1 + 1e-6, `${d} t = ${t}: klok ${klok[1]} bij ${tijd}`); }
      /* wanden, lamp en waarnemer staan op de plek van het model */
      bijna(attr('wand', `${d}-achter`, 'x1'), px(P.achterwand), .06); bijna(attr('wand', `${d}-voor`, 'x1'), px(P.voorwand), .06);
      bijna(attr('lamp', d, 'cx'), px(P.lamp), .06); bijna(attr('waarnemer', d, 'data-x'), px(P.waarnemer), .06);
      assert.ok(svg.includes(`data-lamp="${d}"`) && px(P.achterwand) >= 13.9 && px(P.voorwand) <= 346.1, 'de wagon past in het beeld');
      for (const w of WANDEN) {
        const er = loopt && tijd >= A[d][w] - 1e-9, licht = attr('licht', `${d}-${w}`, 'cx'), label = svg.match(new RegExp(`data-aankomst="${d}-${w}"[^>]*>([\\d,]+)<`));
        /* het licht is onderweg (een puntje op de plek van het model) of het is er (een geel blokje op de wand met de tijd) */
        assert.equal(licht !== null, loopt && !er, `${d}-${w} t = ${t}: lichtpuntje`); if (licht !== null) bijna(licht, px(P.licht[w]), .06);
        assert.equal(!!label, er, `${d}-${w} t = ${t}: tijd van aankomst`); assert.equal(svg.includes(`data-plek="${d}-${w}"`), er);
        if (er) { assert.equal(label[1], ns(A[d][w])); bijna(attr('plek', `${d}-${w}`, 'data-x'), px(P[w + 'wand']), .06); }
      }
    }
    /* pijlen: alleen bij wat in dat stelsel beweegt (boven het perron, onder de wagon) */
    const [boven, onder] = svg.split('data-deel="perron"');
    assert.ok(boven.includes('data-pijl="perron"') && !boven.includes('data-pijl="wagon"') && onder.includes('data-pijl="wagon"') && !onder.includes('data-pijl="perron"'));
    /* het oordeel staat er alleen in het laatste beeld */
    assert.equal(svg.includes('data-oordeel="trein"') && svg.includes('data-oordeel="perron"'), S.fase === FASEN - 1); assert.equal(svg.includes('data-oordeel'), S.fase === FASEN - 1);
    /* er staat geen ander getal in het beeld (viewBox, maten en kleuren staan in attributen) */
    const magLos = new Set(WANDEN.flatMap(w => DELEN.map(d => ns(A[d][w]))));
    for (const stuk of [...svg.matchAll(/>([^<]*\d[^<]*)</g)].map(x => x[1])) assert.ok(/^\d+(,\d)?$/.test(stuk), `los getal in het beeld: ${stuk}`);
    for (const x of svg.matchAll(/data-aankomst="[a-z-]+"[^>]*>([\d,]+)</g)) assert.ok(magLos.has(x[1]));
  }
});
test('het licht gaat in beide delen even snel over het scherm, net als bij de lichtklok', () => {
  for (const inst of VARIANTEN) {
    const m = model(inst), cx = (t, d) => +beeld(t, inst).svg.match(new RegExp(`data-licht="${d}-voor"[^>]* cx="([\\d.]+)"`))[1];
    const A = aankomst(m), tempo = tijdlijn(0, m).tempo, h = .2 * A.trein.voor / tempo, snel = (t, d) => (cx(t + h, d) - cx(t, d)) / h;
    const inTrein = snel(.2 - .6 * A.trein.voor / tempo, 'trein'), opPerron = snel(.8 - .6 * (A.perron.voor - A.perron.achter) / tempo, 'perron');
    bijna(inTrein, opPerron, .01 * inTrein); bijna(inTrein, schaal(m).s * m.c * tempo, .01 * inTrein);
  }
});
test('letters in het beeld zijn minstens 14 px, getallen 19 px', () => {
  for (const t of STIL) {
    const svg = beeld(t).svg, maten = [...svg.matchAll(/font-size="(\d+)"/g)].map(x => +x[1]);
    assert.ok(maten.length >= 2 && maten.every(x => x >= 14)); for (const x of svg.matchAll(/data-(?:tijd|aankomst)="[a-z-]+" font-size="(\d+)"/g)) assert.equal(+x[1], 19);
  }
});
test('elke fase heeft één vaste zin, met alleen aankomsttijden uit het model', () => {
  for (const inst of VARIANTEN) {
    const m = model(inst), A = aankomst(m), T = teksten(inst); assert.equal(T.length, FASEN); assert.equal(new Set(T).size, FASEN);
    const mag = new Set(WANDEN.flatMap(w => DELEN.map(d => ns(A[d][w]))));
    T.forEach((z, i) => {
      assert.ok(z.length > 60 && z.length < 190 && !/undefined|NaN/.test(z), z);
      for (const x of z.match(/\d+(,\d+)?/g) || []) assert.ok(mag.has(x), `fase ${i}: ${x}`);
      assert.equal(beeld(STIL[i], inst).tekst, z);
      /* de zin verandert niet binnen een fase: het bijschrift wordt alleen bij een nieuwe fase voorgelezen */
      if (i < FASEN - 1) for (const f of [.01, .5, .99]) assert.equal(beeld(STIL[i] + f / (FASEN - 1), inst).tekst, z);
    });
    assert.ok(T[1].includes(ns(A.trein.achter)) && T[3].includes(ns(A.perron.achter)) && T[4].includes(ns(A.perron.voor)));
    assert.ok(/tegelijk\.$/.test(T[1]) && T[5].includes('dus tegelijk') && T[5].includes('dus niet tegelijk'));
  }
});
test('de hulptekst noemt de getallen van het model en heeft de animatie', () => {
  const tekst = readFileSync(new URL('../../site/natuurkunde/relativiteit/uitleghulp.js', import.meta.url), 'utf8'), a = tekst.indexOf("'rt-gelijktijdigheid': {"), snap = tekst.slice(a, tekst.indexOf('meer:', a));
  assert.ok(snap.includes('data-uh-anim="gelijktijdig-wagon"') && tekst.includes("gelijktijdigAnimatie('gelijktijdig-wagon')"));
  assert.ok(snap.includes(`een wagon van ${STANDAARD.lengte} m die met ${String(STANDAARD.beta).replace('.', ',')}·c rijdt`));
  assert.deepEqual((snap.replace(/<[^>]+>/g, '').match(/\d+(,\d+)?/g) || []).sort(), [String(STANDAARD.lengte), String(STANDAARD.beta).replace('.', ',')].sort());
});
