/* De spierpomp: het rekenmodel achter de animatie in de hulpknoppen van Haarvaten (issue #2266), en elk getal in elk beeld. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { STANDAARD, LYMFE, KIER, FASEN, model, knijp, tussenDruk, stromen, stand, momenten, grenzen, toestand, teksten, beeld, kpa, deuk, balk } from '../../site/biologie/haarvaten/spierpomp.js';
import * as KLEP from '../../site/biologie/klepregel.js';
import * as M from '../../site/biologie/haarvaten/model.js';
import { LEVELS } from '../../site/biologie/haarvaten/vragen.js';

const bijna = (a, b, e = 1e-9) => assert.ok(Math.abs(a - b) < e, `${a} ≠ ${b}`);
const getal = s => +s.replace(',', '.');
const VARIANTEN = [undefined, LYMFE];                                       // stap Kleppen in aders en stap Vooruit
const STIL = Array.from({ length: FASEN }, (_, i) => i / (FASEN - 1));      // de beelden bij "minder beweging"
const TIJDEN = [...STIL, .03, .09, .12, .25, .27, .275, .28, .3, .35, .45, .48, .5, .515, .52, .55, .65, .67, .675, .68, .7, .75, .87, .9, .93, .945, .97];
const lab = f => readFileSync(new URL(`../../site/biologie/haarvaten/${f}`, import.meta.url), 'utf8');

test('hergebruik van de klepregel: dezelfde regel voor beide kleppen, dezelfde heuvel voor de spier', () => {
  for (const inst of VARIANTEN) {
    const m = model(inst);
    for (const p of [m.onder - .5, m.onder, m.onder + .3, m.boven, m.boven + .4]) {
      const Q = stromen(p, m); assert.equal(Q.onder, KLEP.stroom(m.onder, p, m)); assert.equal(Q.boven, KLEP.stroom(p, m.boven, m));
      assert.equal(Q.onder > 0, m.onder > p); assert.equal(Q.boven > 0, p > m.boven); assert.ok(!(Q.onder > 0 && Q.boven > 0));
    }
    for (const x of [0, m.begin, m.eind, 1]) assert.equal(knijp(x, m), 0);
    bijna(knijp(m.piek, m), m.top);
    for (let x = m.begin; x < m.piek - .01; x += .01) assert.ok(knijp(x + .01, m) > knijp(x, m), 'de spier knijpt steeds harder tot de piek');
    for (let x = m.piek; x < m.eind - .01; x += .01) assert.ok(knijp(x + .01, m) < knijp(x, m), 'daarna ontspant ze');
  }
  assert.equal(kpa, KLEP.kpa);
  assert.ok(m0().onder < m0().boven && model(LYMFE).onder < model(LYMFE).boven, 'boven is de druk hoger: zonder kleppen zakt de vloeistof terug');
});
function m0() { return model(); }

test('het model volgt zijn vergelijking: erbij door de onderste klep, eraf door de bovenste', () => {
  for (const inst of VARIANTEN) {
    const m = model(inst), h = 1e-3, K = momenten(m), knik = [m.begin, m.piek, m.eind, ...Object.values(K).map(k => k.x)];
    for (const x of [.03, .15, .22, .33, .4, .45, .58, .62, .72, .8, .85, .97]) {
      const S = stand(x, m);
      bijna(S.tussen, tussenDruk(S.knijp, S.inhoud, m)); bijna(S.tussen, m.onder + S.knijp - (100 - S.inhoud) / m.rek);
      assert.deepEqual([S.klepOnder.stroom, S.klepBoven.stroom], [stromen(S.tussen, m).onder, stromen(S.tussen, m).boven]);
      bijna(S.klepOnder.verschil, m.onder - S.tussen); bijna(S.klepBoven.verschil, S.tussen - m.boven);
      if (knik.some(k => Math.abs(k - x) < .012)) continue;                                   // niet over een knik heen meten
      const helling = (stand(x + h, m).inhoud - stand(x - h, m).inhoud) / (2 * h), verwacht = S.klepOnder.stroom - S.klepBoven.stroom;
      bijna(helling, verwacht, .02 + Math.abs(verwacht) * .02);
    }
    /* de balans op elk moment: inhoud = vol + wat er onder bij kwam − wat er boven uit ging */
    for (let i = 0; i <= 100; i++) { const S = stand(i / 100, m); bijna(S.inhoud, 100 + S.klepOnder.door - S.klepBoven.door, 1e-9); }
    assert.equal(stand(0, m).inhoud, 100); assert.equal(stand(0, m).tussen, m.onder);
  }
});

test('de klepregel geldt voor beide kleppen, er stroomt nooit iets terug en ze zijn nooit samen open', () => {
  for (const inst of VARIANTEN) {
    const m = model(inst); let vorig = stand(0, m), lekO = 0, lekB = 0;
    for (let i = 1; i <= 2000; i++) {
      const S = stand(i / 2000, m);
      for (const [k, voor, achter] of [['klepOnder', S.onder, S.tussen], ['klepBoven', S.tussen, S.boven]]) {
        assert.equal(S[k].stroom > 0, voor > achter); assert.equal(S[k].open, voor - achter >= KIER);
        assert.ok(S[k].stroom >= 0 && S[k].door >= vorig[k].door - 1e-12, 'niets stroomt terug');
        if (!S[k].open) assert.ok(S[k].stroom < KIER / m.volg, 'door een klep die dicht heet, gaat hoogstens een kier');
      }
      assert.ok(!(S.klepOnder.open && S.klepBoven.open) && !(S.klepOnder.stroom > 0 && S.klepBoven.stroom > 0));
      if (!S.klepOnder.open && !vorig.klepOnder.open) lekO += S.klepOnder.door - vorig.klepOnder.door;
      if (!S.klepBoven.open && !vorig.klepBoven.open) lekB += S.klepBoven.door - vorig.klepBoven.door;
      assert.ok(S.inhoud <= 100 + 1e-9 && S.inhoud > 50, 'het vat wordt niet voller dan vol en niet leeg');
      vorig = S;
    }
    const slag = stand(1, m).klepBoven.door;
    assert.ok(lekO < slag * .05 && lekB < slag * .05, `door de kier van een dichte klep gaat minder dan 5% van een slag (${lekO.toFixed(2)}, ${lekB.toFixed(2)} van ${slag.toFixed(1)})`);
  }
});

test('elke klep klapt twee keer om, in de goede volgorde', () => {
  for (const inst of VARIANTEN) {
    const m = model(inst), K = momenten(m), tel = { klepOnder: 0, klepBoven: 0 }; let was = stand(0, m);
    assert.ok(!was.klepOnder.open && !was.klepBoven.open);
    for (let i = 1; i <= 4000; i++) { const nu = stand(i / 4000, m); for (const k in tel) if (nu[k].open !== was[k].open) tel[k]++; was = nu; }
    assert.deepEqual(tel, { klepOnder: 2, klepBoven: 2 }); assert.ok(!was.klepOnder.open && !was.klepBoven.open);
    assert.ok(m.begin < K.bovenOpen.x && K.bovenOpen.x < m.piek, 'de bovenste klep gaat open terwijl de spier harder knijpt');
    assert.ok(K.bovenOpen.x < K.bovenDicht.x && K.bovenDicht.x < K.onderOpen.x && K.onderOpen.x < K.onderDicht.x && K.onderDicht.x < 1);
    assert.ok(K.bovenDicht.x > m.piek && K.onderOpen.x < m.eind, 'de bovenste valt dicht en de onderste gaat open terwijl de spier ontspant');
    for (const [k, veld] of [[K.bovenOpen, 'klepBoven'], [K.bovenDicht, 'klepBoven'], [K.onderOpen, 'klepOnder'], [K.onderDicht, 'klepOnder']]) bijna(stand(k.x, m)[veld].verschil, KIER, 2e-3);
    /* zolang beide kleppen dicht zijn, kan er niets weg: de spier knijpt, de druk stijgt, de inhoud blijft gelijk */
    for (const x of [.1, .15, .2, .25]) if (x < K.bovenOpen.x - .01) { bijna(stand(x, m).inhoud, 100, .05); assert.ok(stand(x, m).tussen > m.onder); }
    for (const x of [.55, .6, .64]) if (x > K.bovenDicht.x + .01 && x < K.onderOpen.x - .01) bijna(stand(x, m).inhoud, stand(K.bovenDicht.x + .01, m).inhoud, 1);
  }
});

test('de afgesproken beelden, en na afloop staat alles weer als aan het begin', () => {
  const D = inst => STIL.map(x => kpa(stand(x, model(inst)).tussen));
  assert.deepEqual(D(), ['2,6', '3,0', '3,7', '3,0', '2,4', '2,6']);
  assert.deepEqual(D(LYMFE), ['0,3', '0,7', '1,4', '0,7', '0,1', '0,3']);
  for (const inst of VARIANTEN) {
    const m = model(inst), S = STIL.map(x => stand(x, m)), eind = S[5];
    bijna(eind.tussen, m.onder, KIER); bijna(eind.inhoud, 100, 1); bijna(eind.klepOnder.door, eind.klepBoven.door, 1);   // de volgende stap kan zo beginnen
    assert.ok(eind.klepBoven.door > 25 && eind.klepBoven.door < 40, 'per keer knijpen gaat ongeveer een derde van de inhoud omhoog');
    assert.ok([S[2].tussen - m.boven, m.onder - S[4].tussen, m.boven - S[3].tussen, S[3].tussen - m.onder, S[1].tussen - m.onder, m.boven - S[1].tussen].every(v => v > .17), 'in een stilstaand beeld is elk verschil goed te zien');
    for (let i = 0; i <= 200; i++) { const s = stand(i / 200, m); assert.ok(s.tussen > 0 && s.tussen < m.max && m.boven < m.max, 'past op de schaal'); }
  }
});

test('eigen getallen: geen antwoord van een oefenvraag, geen druk uit het lab, en de vragen over kleppen vragen niet om een getal', () => {
  /* alles wat in het lab een druk is: "… kPa" en de getallen in een som "a − b = c kPa" */
  const uitTekst = t => [...(t || '').matchAll(/(\d+(?:,\d+)?) kPa/g), ...[...(t || '').matchAll(/(\d+,\d+) − (\d+,\d+) = −?\d+,\d+ kPa/g)].flatMap(x => [[0, x[1]], [0, x[2]]])].map(x => kpa(getal(x[1])));
  const vragen = LEVELS.flatMap(l => l.vragen).filter(Boolean).flatMap(v => typeof v === 'function' ? Array.from({ length: 40 }, v) : [v]);   // elke vraag 40 keer getrokken
  const antwoorden = new Set(vragen.flatMap(v => v.steps.filter(s => s.t === 'num' && s.eenheid === 'kPa').map(s => kpa(Math.abs(s.ans)))));
  const { lymf, ...druk } = M.NORMAAL, uitModel = [...Object.values(M.VAT).map(v => v.druk), ...Object.values(druk), ...Object.values(M.OORZAAK).flatMap(o => Object.values(o.o)).filter(x => x > 0), M.filter().nfd1, -M.filter().nfd2].map(kpa);
  const bezet = new Set([...antwoorden, ...uitModel, ...uitTekst(lab('inhoud.js')), ...uitTekst(lab('uitleghulp.js')), ...vragen.flatMap(v => uitTekst(JSON.stringify(v)))]);
  for (const g of ['1,3', '1,0', '0,9', '3,3']) assert.ok(antwoorden.has(g), `${g} kPa is een antwoord`);
  for (const g of ['4,6', '2,3', '2,0', '2,2', '4,4', '3,1', '2,5', '13,0']) assert.ok(bezet.has(g), `${g} kPa hoort bij het lab`);
  for (const inst of VARIANTEN) {
    const m = model(inst), vast = [kpa(m.onder), kpa(m.boven)], stil = STIL.map(x => kpa(stand(x, m).tussen));
    for (const g of [...vast, ...stil]) assert.ok(!antwoorden.has(g), `${g} kPa is het antwoord van een oefenvraag`);
    for (const g of vast) assert.ok(!bezet.has(g), `${g} kPa is een druk uit het lab, een hulptekst of een oefenvraag`);
  }
  /* de ader blijft ook met elk stilstaand beeld buiten alle drukken van het lab. Bij het lymfevat kan dat niet: tussen 0 en 2 kPa
     is bijna elk tiende al in gebruik bij de nettofiltratiedruk. Daar gelden de twee regels hierboven. */
  for (const x of STIL) assert.ok(!bezet.has(kpa(stand(x, model()).tussen)));
  /* de oefenvragen bij het beeld van de spierpomp zijn meerkeuzevragen over het principe: er is geen getal om te verklappen */
  const pomp = vragen.filter(v => [v.scene, v.naScene].some(sc => sc && sc.type === 'proces' && sc.id === 'pomp'));
  assert.ok(pomp.length >= 3); for (const v of pomp) assert.ok(v.steps.every(st => st.t === 'choice'), `de vraag ${v.gen} over de spierpomp vraagt nu om een getal: leg de animatie er opnieuw naast`);
});

test('de stilstaande beelden tonen elk een eigen fase', () => {
  for (const inst of VARIANTEN) {
    const m = model(inst), g = grenzen(m); assert.equal(g.length, FASEN - 1); g.reduce((a, b) => (assert.ok(b > a), b));
    assert.deepEqual(STIL.map(t => toestand(t, inst).fase), [0, 1, 2, 3, 4, 5]);
    STIL.forEach((t, i) => { if (i > 0) assert.ok(t - g[i - 1] > .04, `beeld ${i} ligt ruim na de grens`); if (i < FASEN - 1) assert.ok(g[i] - t > .04, `beeld ${i} ligt ruim voor de grens`); });
    assert.deepEqual(STIL.map(t => toestand(t, inst).klepBoven.open), [false, false, true, false, false, false]);
    assert.deepEqual(STIL.map(t => toestand(t, inst).klepOnder.open), [false, false, false, false, true, false]);
    assert.deepEqual(STIL.map(t => [toestand(t, inst).slipBoven, toestand(t, inst).slipOnder]), [[0, 0], [0, 0], [1, 0], [0, 0], [0, 1], [0, 0]]);
    assert.deepEqual(STIL.map(t => toestand(t, inst).knijp > 0), [false, true, true, true, true, false]);
  }
});

test('elk getal in elk beeld komt uit het model, in alle fasen en voor ader en lymfevat', () => {
  for (const inst of VARIANTEN) for (const t of TIJDEN) {
    const m = model(inst), { svg, tekst } = beeld(t, inst), S = stand(t, m), T = toestand(t, inst);
    assert.ok(svg.startsWith('<svg') && svg.endsWith('</svg>') && tekst && !/NaN|undefined/.test(svg));
    assert.equal(T.tussen, S.tussen); assert.equal(T.inhoud, S.inhoud);
    /* de drie drukken */
    const gezien = Object.fromEntries([...svg.matchAll(/data-druk="(boven|tussen|onder)"[^>]*>([\d,]+)</g)].map(x => [x[1], x[2]]));
    assert.deepEqual(gezien, { boven: kpa(m.boven), tussen: kpa(S.tussen), onder: kpa(m.onder) }, `t = ${t}`);
    bijna(getal(gezien.tussen), S.tussen, .0501);
    /* er staat geen ander getal in het beeld (viewBox, maten en kleuren staan in attributen) */
    assert.deepEqual([...svg.matchAll(/>([^<]*\d[^<]*)</g)].map(x => x[1]).filter(x => !/^\d+,\d$/.test(x)), []);
    /* de balken zijn recht evenredig met de druk, op één schaal */
    for (const k of ['boven', 'tussen', 'onder']) { const b = svg.match(new RegExp(`data-balk="${k}" x="198" y="[\\d.]+" width="([\\d.]+)"`)); bijna(+b[1], balk(S[k], m), .06); bijna(+b[1], 152 * S[k] / m.max, .06); }
    /* het stuk tussen de kleppen is in de tekening precies zoveel smaller als er volgens het model uit is */
    assert.ok(svg.includes(`data-inhoud="${S.inhoud.toFixed(2)}"`));
    const pad = svg.match(/data-inhoud="[\d.]+" d="M([^"]+)z"/)[1].split('L').map(p => p.split(' ').map(Number)); let opp = 0;
    pad.forEach(([x, y], i) => { const [x2, y2] = pad[(i + 1) % pad.length]; opp += x * y2 - x2 * y; });
    bijna(Math.abs(opp) / 2 / (44 * 102), S.inhoud / 100, .004);
    bijna(Math.max(...pad.slice(0, 35).map(p => p[0])), 128 + deuk(S.inhoud), .06); assert.ok(deuk(S.inhoud) < 40, 'de wanden raken elkaar niet');
    /* per klep: het opschrift, de slippen en de pijlpunten volgen hetzelfde drukverschil */
    for (const [k, klep] of [['boven', S.klepBoven], ['onder', S.klepOnder]]) {
      assert.ok(svg.includes(`data-klep="${k}-${klep.open ? 'open' : 'dicht'}"`) && svg.includes(`>${k}ste klep: ${klep.open ? 'open' : 'dicht'}<`), `t = ${t}`);
      assert.equal(svg.includes(`data-stroom="${k}"`), klep.open, `t = ${t}: pijlpunten alleen als er iets door de ${k}ste klep gaat`);
      assert.equal((svg.match(new RegExp(`data-slip="${k}"`, 'g')) || []).length, 2);
      const slip = T['slip' + k[0].toUpperCase() + k.slice(1)]; assert.ok(slip >= 0 && slip <= 1 && (slip > 0) === (klep.verschil > KIER) && (slip > 0 || !klep.open || klep.verschil === KIER));
    }
    /* pijlpunten staan in de doorgang, niet in de wand of in de spier */
    for (const x of svg.matchAll(/data-stroom="[a-z]+" d="M([\d.]+) /g)) assert.ok(+x[1] > 128 && +x[1] + 12 < 172);
    /* de spier: duwpijlen alleen als ze knijpt */
    assert.equal(svg.includes('data-duw'), S.knijp / m.top >= .02, `t = ${t}`); assert.ok(svg.includes(`data-spier="${(S.knijp / m.top).toFixed(3)}"`));
    const I = { kort: 'ader', spierkort: 'beenspier', ...inst }; assert.ok(svg.includes(`>${I.kort}<`) && svg.includes(`>${I.spierkort}<`) && svg.includes(`>${I.spierkort} knijpt<`));
  }
});

test('ader en lymfevat zijn dezelfde tekening: alleen namen, kleur en getallen verschillen', () => {
  const kaal = s => s.replace(/>[^<]+</g, '><').replace(/#[0-9a-f]{6}|rgb\([^)]*\)/g, 'kleur').replace(/[\d.]+/g, '0').replace(/<g data-duw>.*?<\/g>|<path data-stroom[^>]*>/g, '');
  for (const t of STIL) assert.equal(kaal(beeld(t).svg), kaal(beeld(t, LYMFE).svg), `t = ${t}`);
  assert.ok(beeld(.4, LYMFE).svg.includes('#4d8a3d') && !beeld(.4).svg.includes('#4d8a3d'));
});

test('letters in het beeld zijn minstens 14 px, getallen 19 px', () => {
  const svg = beeld(.4).svg, maten = [...svg.matchAll(/font-size="(\d+)"/g)].map(x => +x[1]);
  assert.ok(maten.length >= 10 && maten.every(x => x >= 14)); for (const x of svg.matchAll(/data-druk="[a-z]+" font-size="(\d+)"/g)) assert.equal(+x[1], 19);
});

test('elke fase heeft één vaste zin, met alleen getallen uit het model', () => {
  for (const inst of VARIANTEN) {
    const m = model(inst), T = teksten(inst), g = grenzen(m); assert.equal(T.length, FASEN); assert.equal(new Set(T).size, FASEN);
    const mag = new Set([kpa(m.onder), kpa(m.boven), ...STIL.map(x => kpa(stand(x, m).tussen))]);
    T.forEach((z, i) => {
      assert.ok(z.length > 100 && z.length < 190 && !/undefined|NaN/.test(z), z);
      const getallen = z.match(/\d+(,\d+)?/g) || []; assert.ok(getallen.length >= 1); for (const x of getallen) assert.ok(mag.has(x), `fase ${i}: ${x}`);
      assert.ok(z.includes(`${kpa(stand(STIL[i], m).tussen)} kPa`), `fase ${i} noemt de druk tussen de kleppen van het stilstaande beeld`);
      assert.equal(beeld(STIL[i], inst).tekst, z);
      /* de zin verandert niet binnen een fase: het bijschrift wordt alleen bij een nieuwe fase voorgelezen */
      const van = i ? g[i - 1] : 0, tot = i < FASEN - 1 ? g[i] : 1; for (const f of [.01, .5, .99]) assert.equal(beeld(van + (tot - van) * f, inst).tekst, z);
    });
    assert.ok(/Beide kleppen zijn dicht\.$/.test(T[0]) && /onderste klep wordt dichtgeduwd/.test(T[1]) && /bovenste klep open en stroomt omhoog\.$/.test(T[2]) && /bovenste klep dicht\.$/.test(T[3]) && /onderste klep open/.test(T[4]) && /Beide kleppen zijn dicht/.test(T[5]));
    assert.ok(T[2].includes(`(${kpa(m.boven)} kPa)`) && T[4].includes(`(${kpa(m.onder)} kPa)`));
  }
  assert.ok(teksten()[1].startsWith('De beenspier knijpt in de ader.') && teksten()[2].includes('Het bloed duwt'));
  assert.ok(teksten(LYMFE)[1].startsWith('De spier knijpt in het lymfevat.') && teksten(LYMFE)[2].includes('De lymfe duwt') && teksten(LYMFE)[5].startsWith('Het lymfevat is weer vol.'));
});
