/* Annihilatie en impuls: het rekenmodel achter de animatie in de hulpknoppen (issue #2266), en elk getal in elk beeld. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { STANDAARD, FASEN, GRENS, KLAAR, gamma, deeltje, foton, som, paar, fotonen, balans, toestand, teksten, beeld, mev, schaal, opRij, opToneel } from '../../../site/natuurkunde/kern-deeltjesprocessen/annihilatie.js';
import * as LAB from '../../../site/natuurkunde/kern-deeltjesprocessen/model.js';

const bijna = (a, b, e = 1e-9) => assert.ok(Math.abs(a - b) < e, `${a} ≠ ${b}`);
const VARIANTEN = [undefined, { model: { beta: .8 } }];   // zoals in het lab, en een variant met snellere deeltjes
const model = inst => ({ ...STANDAARD, ...(inst && inst.model) });
const STIL = Array.from({ length: FASEN }, (_, i) => i / (FASEN - 1));   // de beelden bij "minder beweging"
const TIJDEN = [...STIL, .03, .07, .1, .14, .17, .19, .27, .3, .36, .39, .47, .5, .55, .59, .67, .7, .76, .79, .87, .9, .95, .99];

test('een deeltje met massa: E = γ·m·c², p = γ·m·v en E² − (p·c)² = (m·c²)²', () => {
  for (const inst of VARIANTEN) {
    const m = model(inst), [e, p] = paar(m);
    bijna(e.energie, gamma(m.beta) * m.massa); bijna(e.impuls, gamma(m.beta) * m.massa * m.beta);
    for (const d of [e, p]) { bijna(d.energie ** 2 - d.impuls ** 2, m.massa ** 2); assert.ok(d.energie > Math.abs(d.impuls), 'een deeltje met massa heeft meer energie dan p·c'); }
    bijna(deeltje(1, { ...m, beta: 0 }).energie, m.massa); assert.equal(deeltje(1, { ...m, beta: 0 }).impuls, 0);   // stilstaand: alleen rustenergie
  }
});
test('vóór de botsing: even snel tegen elkaar in, dus samen impuls 0', () => {
  for (const inst of VARIANTEN) {
    const m = model(inst), [e, p] = paar(m), V = som([e, p]);
    assert.ok(e.impuls > 0 && p.impuls < 0, 'elektron naar rechts, positron naar links');
    assert.equal(e.impuls, -p.impuls); assert.equal(e.energie, p.energie); assert.equal(V.impuls, 0); bijna(V.energie, 2 * gamma(m.beta) * m.massa);
  }
});
test('een foton: de impuls is de energie gedeeld door c, in de vliegrichting', () => {
  for (const [E, r] of [[.5, 1], [1.3, -1], [2, 1]]) { const f = foton(E, r); assert.equal(Math.abs(f.impuls), f.energie); assert.equal(Math.sign(f.impuls), r); }
});
test('één foton: de energie klopt, de impuls niet, welke kant het foton ook op gaat', () => {
  for (const inst of VARIANTEN) for (const kant of [1, -1]) {
    const m = model(inst), B = balans(1, m, kant), F = fotonen(1, m, kant);
    assert.equal(F.length, 1); assert.equal(F[0].energie, B.voor.energie); assert.equal(F[0].impuls, kant * B.voor.energie);
    assert.ok(B.energieKlopt && !B.impulsKlopt); assert.ok(Math.abs(B.na.impuls - B.voor.impuls) > 1, 'het verschil is groot en goed te zien');
  }
});
test('twee fotonen: energie en impuls kloppen allebei, en elk foton krijgt de helft', () => {
  for (const inst of VARIANTEN) {
    const m = model(inst), B = balans(2, m), F = fotonen(2, m);
    assert.equal(F.length, 2); assert.ok(B.energieKlopt && B.impulsKlopt);
    assert.ok(F[0].impuls > 0 && F[1].impuls < 0); bijna(F[0].energie, B.voor.energie / 2); bijna(F[1].energie, B.voor.energie / 2); bijna(F[0].impuls + F[1].impuls, 0);
    assert.ok(F[0].energie > m.massa, 'bewegende deeltjes: elk foton krijgt meer dan de rustenergie');
  }
  /* de verdeling is niet ingevuld: ze volgt uit de twee behoudswetten. Stilstaande deeltjes geven twee keer de rustenergie (0,511 MeV). */
  const stil = fotonen(2, { ...STANDAARD, beta: 0 }); bijna(stil[0].energie, STANDAARD.massa); bijna(stil[1].energie, STANDAARD.massa);
});
test('de standaardgetallen: de afgesproken beelden', () => {
  const [e] = paar(), B1 = balans(1), F2 = fotonen(2);
  assert.deepEqual([mev(e.impuls), mev(e.energie), mev(B1.voor.energie), mev(B1.voor.impuls), mev(B1.na.impuls), mev(F2[0].energie), mev(F2[0].impuls), mev(balans(2).na.impuls)],
    ['0,38', '0,64', '1,28', '0', '1,28', '0,64', '0,64', '0']);
  assert.equal(mev(-.383), '0,38'); assert.equal(mev(0), '0'); assert.equal(mev(1.2775), '1,28');
});
test('het lab zelf zegt hetzelfde, en de animatie gebruikt geen getallen van de oefenvragen', () => {
  assert.equal(LAB.deeltje('e-').m, STANDAARD.massa); assert.equal(LAB.deeltje('e+').m, STANDAARD.massa);
  assert.equal(LAB.behoud(['e-', 'e+'], ['g']).impuls.ok, false); assert.equal(LAB.behoud(['e-', 'e+'], ['g', 'g']).ok, true);
  /* het proces met één foton is geen oefenvraag: de animatie geeft dus geen antwoord weg dat niet al in de hulptekst stond */
  assert.ok(!LAB.PROCESSEN.some(p => p.L.join() === 'e-,e+' && p.R.join() === 'g'));
  /* het lab rekent nergens met een impuls in MeV/c. Komt er zo'n vraag, kijk dan of de getallen van de animatie nog eigen getallen zijn. */
  const bron = readFileSync(new URL('../../../site/natuurkunde/kern-deeltjesprocessen/model.js', import.meta.url), 'utf8');
  assert.ok(!/MeV\/c(?!²)/.test(bron), 'model.js gebruikt nu MeV/c: vergelijk de oefenvragen met de animatie');
  for (const g of ['0,38', '0,64', '1,28', '0.38', '0.64', '1.28']) assert.ok(!bron.includes(g), `${g} staat ook in model.js`);
});
test('de stilstaande beelden tonen elk een eigen, af beeld', () => {
  assert.equal(GRENS.length, FASEN - 1); GRENS.reduce((a, b) => (assert.ok(b > a), b));
  STIL.forEach((t, i) => {
    const S = toestand(t); assert.equal(S.fase, i); assert.ok(S.af && S.deel === 1, `beeld ${i} is af`);
    if (i) assert.ok(t - KLAAR(i) > .01 && KLAAR(i) - GRENS[i - 1] > .1, `fase ${i}: eerst beweging, dan stilstand`); if (i < FASEN - 1) assert.ok(GRENS[i] - t > .04);
  });
  assert.deepEqual(STIL.map(t => toestand(t).fotonen.length), [0, 0, 1, 1, 2, 2]);
  assert.deepEqual(STIL.map(t => toestand(t).rij), [
    { voor: 'gevuld', een: 'leeg', twee: 'leeg' }, { voor: 'gevuld', een: 'leeg', twee: 'leeg' }, { voor: 'gevuld', een: 'leeg', twee: 'leeg' },
    { voor: 'gevuld', een: 'gevuld', twee: 'leeg' }, { voor: 'gevuld', een: 'gevuld', twee: 'leeg' }, { voor: 'gevuld', een: 'gevuld', twee: 'gevuld' }]);
  assert.ok(toestand(0).deeltjes && !toestand(.2).deeltjes && toestand(.2).flits === 1 && toestand(.4).flits === 0);
});
test('de beweging: de deeltjes komen bij elkaar, de fotonen vertrekken van die plek, zonder sprong binnen een fase', () => {
  for (let f = 1; f < FASEN; f++) {
    const van = GRENS[f - 1], tot = KLAAR(f); let vorig = -1;
    for (let k = 0; k <= 50; k++) { const S = toestand(van + (tot - van) * k / 50); assert.equal(S.fase, f); assert.ok(S.deel >= vorig && S.deel - vorig < .03 + (k === 0)); vorig = S.deel; }
  }
  assert.equal(toestand(GRENS[0]).deeltjes.afstand, 1); assert.ok(toestand(KLAAR(1) - .001).deeltjes.afstand < .01, 'ze ontmoeten elkaar op de plek van de botsing');
  for (const f of [2, 4]) { assert.ok(toestand(GRENS[f - 1]).fotonen.every(x => x.afstand === 0), 'fotonen beginnen op de plek van de botsing'); assert.ok(toestand(KLAAR(f)).fotonen.every(x => x.afstand === 1)); }
  assert.equal(opToneel(1, 0, 55), opToneel(-1, 0, 110));
});
test('elk getal in elk beeld komt uit het model, in alle fasen en voor beide varianten', () => {
  for (const inst of VARIANTEN) for (const t of TIJDEN) {
    const m = model(inst), { svg, tekst } = beeld(t, inst), S = toestand(t, inst), W = schaal(m), V = paar(m), F1 = fotonen(1, m), F2 = fotonen(2, m);
    assert.ok(svg.startsWith('<svg') && svg.endsWith('</svg>') && tekst && !/NaN|undefined/.test(svg), `t = ${t}`);
    /* de getallen bij de pijlen op het toneel */
    const bij = Object.fromEntries([...svg.matchAll(/data-impuls="([a-z0-9-]+)"[^>]*>([\d,]+)</g)].map(x => [x[1], x[2]]));
    const hoort = S.fase === 0 ? { elektron: mev(V[0].impuls), positron: mev(V[1].impuls) } : Object.fromEntries(S.fotonen.filter(f => f.afstand === 1).map((f, k) => [`foton-${k}`, mev(f.impuls)]));   // pas als het foton op zijn plek is
    assert.deepEqual(bij, hoort, `t = ${t}`);
    /* de sommen in de balans */
    const sommen = Object.fromEntries([...svg.matchAll(/data-som="([a-z]+)"[^>]*>([\d,]+)</g)].map(x => [x[1], x[2]]));
    const verwacht = { voor: mev(som(V).impuls) }; if (S.rij.een === 'gevuld') verwacht.een = mev(som(F1).impuls); if (S.rij.twee === 'gevuld') verwacht.twee = mev(som(F2).impuls);
    assert.deepEqual(sommen, verwacht, `t = ${t}`);
    assert.equal((svg.match(/data-open=/g) || []).length, 3 - Object.keys(sommen).length, 'een regel zonder som heeft een vraagteken');
    /* de energie staat er alleen op het moment dat de deeltjes verdwenen zijn */
    const energie = [...svg.matchAll(/data-energie[^>]*>([\d,]+)</g)].map(x => x[1]);
    assert.deepEqual(energie, S.fase === 1 && S.af ? [mev(som(V).energie)] : []);
    /* er staat geen ander getal in het beeld (viewBox, maten en kleuren staan in attributen) */
    assert.deepEqual([...svg.matchAll(/>([^<]*\d[^<]*)</g)].map(x => x[1]).filter(x => !/^(\d+,\d\d|0)$/.test(x)), [], `t = ${t}`);
    /* elke pijl is recht evenredig met zijn impuls en wijst de goede kant op */
    const pijlen = Object.fromEntries([...svg.matchAll(/data-pijl="([a-z0-9-]+)" data-van="([\d.]+)" data-tot="([\d.]+)"/g)].map(x => [x[1], +x[3] - +x[2]]));
    const lengte = (naam, impuls) => bijna(pijlen[naam], W * impuls, .11);
    lengte('voor-0', V[0].impuls); lengte('voor-1', V[1].impuls);
    if (S.deeltjes) { lengte('elektron', V[0].impuls); lengte('positron', V[1].impuls); } else assert.ok(!('elektron' in pijlen));
    S.fotonen.forEach((f, k) => lengte(`foton-${k}`, f.impuls));
    if (S.rij.een === 'gevuld') lengte('een-0', F1[0].impuls); else assert.ok(!('een-0' in pijlen));
    if (S.rij.twee === 'gevuld') { lengte('twee-0', F2[0].impuls); lengte('twee-1', F2[1].impuls); } else assert.ok(!('twee-0' in pijlen));
    assert.equal('schuif-0' in pijlen, S.rij.een === 'onderweg' || S.rij.twee === 'onderweg'); assert.equal('schuif-1' in pijlen, S.rij.twee === 'onderweg');
    for (const x of Object.values(pijlen)) assert.ok(Math.abs(x) <= 102.01, 'de langste pijl past in de ruimte');
    /* de stip op het eind van een regel staat op de som: op het beginstreepje (x = 144) als de som 0 is */
    const eind = Object.fromEntries([...svg.matchAll(/data-eind="([a-z]+)" cx="([\d.]+)"/g)].map(x => [x[1], +x[2]]));
    bijna(eind.voor, opRij(V.map(d => d.impuls), m), .06); bijna(eind.voor, 144, .06);
    if (S.rij.een === 'gevuld') { bijna(eind.een, opRij(F1.map(f => f.impuls), m), .06); assert.ok(eind.een - 144 > 100); }
    if (S.rij.twee === 'gevuld') bijna(eind.twee, 144, .06);
    /* het oordeel staat er pas als de pijlen in de balans staan, als teken én in de zin */
    assert.equal(svg.includes('data-oordeel="een"'), S.rij.een === 'gevuld'); assert.equal(svg.includes('data-oordeel="twee"'), S.rij.twee === 'gevuld');
    if (S.rij.een === 'gevuld') assert.ok(/data-oordeel="een"[^>]*>✗</.test(svg)); if (S.rij.twee === 'gevuld') assert.ok(/data-oordeel="twee"[^>]*>✓</.test(svg));
    /* deeltjes en fotonen staan op de plek die bij hun afstand hoort, en blijven binnen het beeld */
    for (const x of svg.matchAll(/data-(?:deeltje|foton)="[a-z0-9]+" data-x="([\d.]+)"/g)) assert.ok(+x[1] >= 60 && +x[1] <= 300);
    assert.equal((svg.match(/data-deeltje=/g) || []).length, S.deeltjes ? 2 : 0); assert.equal((svg.match(/data-foton=/g) || []).length, S.fotonen.length);
  }
});
test('letters in het beeld zijn minstens 14 px, getallen 19 px', () => {
  for (const t of STIL) {
    const svg = beeld(t).svg, maten = [...svg.matchAll(/font-size="(\d+)"/g)].map(x => +x[1]);
    assert.ok(maten.length >= 8 && maten.every(x => x >= 14)); for (const x of svg.matchAll(/data-(?:impuls|som|energie)(?:="[a-z0-9-]+")? font-size="(\d+)"/g)) assert.equal(+x[1], 19);
  }
});
test('elke fase heeft één vaste zin, met alleen getallen uit het model', () => {
  for (const inst of VARIANTEN) {
    const m = model(inst), T = teksten(inst), V = paar(m); assert.equal(T.length, FASEN); assert.equal(new Set(T).size, FASEN);
    const mag = new Set(['0', mev(V[0].impuls), mev(som(V).energie), mev(fotonen(2, m)[0].energie)]);
    T.forEach((z, i) => {
      assert.ok(z.length > 60 && z.length < 190 && !/undefined|NaN/.test(z), z);
      for (const x of z.match(/\d+(,\d+)?/g) || []) assert.ok(mag.has(x), `fase ${i}: ${x}`);
      assert.equal(beeld(STIL[i], inst).tekst, z);
      /* de zin verandert niet binnen een fase: het bijschrift wordt alleen bij een nieuwe fase voorgelezen */
      const van = i ? GRENS[i - 1] : 0, tot = i < FASEN - 1 ? GRENS[i] : 1; for (const f of [0, .5, .99]) assert.equal(beeld(van + (tot - van) * f, inst).tekst, z);
    });
    assert.ok(T[0].includes(mev(V[0].impuls)) && T[1].includes(mev(som(V).energie)) && T[3].includes(mev(balans(1, m).na.impuls)) && T[4].includes(mev(fotonen(2, m)[0].impuls)));
    assert.ok(/kan het niet\.$/.test(T[3]) && /kan het wel\.$/.test(T[5]));
    assert.ok(!T.slice(0, 3).some(z => /kan het (niet|wel)/.test(z)), 'het oordeel komt pas na het beeld');
  }
  assert.ok(teksten(VARIANTEN[1])[0].includes('0,68') && teksten(VARIANTEN[1])[4].includes('0,85'));
});
