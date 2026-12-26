/* Het methylpatroon doorgeven: de regel van het enzym achter de animatie in de hulpknoppen (issue #2266), en alles in elk beeld. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { STANDAARD, nieuweStreng, isPlek, krijgtGroep, haltes, plekken, model, fasen, toestand, patroon, teksten, beeld, opX } from '../../site/biologie/genen-aan-uit/methylpatroon.js';

const bijna = (a, b, e = 1e-9) => assert.ok(Math.abs(a - b) < e, `${a} ≠ ${b}`);
const VARIANTEN = [
  undefined,                                             // zoals in Genen aan en uit, stap Doorgeven
  { model: { oud: 'GCGATCCGTCGA', methyl: [6] } }         // een variant: begint met een losse G, de eerste CG heeft geen groep, twee C's naast elkaar
];
const stil = inst => Array.from({ length: fasen(inst) }, (_, i) => i / (fasen(inst) - 1));   // de beelden bij "minder beweging"
const tijden = inst => [...stil(inst), .03, .07, .11, .15, .19, .199, .25, .33, .37, .45, .52, .59, .66, .71, .79, .86, .93, .999];
const om = s => [...s].reverse().join('');
/* alle strengen van 6 basen: 4096 stuks, met elke mogelijke keuze van methylgroepen op de plekken met CG */
function* alles() {
  for (let c = 0; c < 4096; c++) {
    const oud = Array.from({ length: 6 }, (_, i) => 'ACGT'[(c >> (2 * i)) & 3]).join(''), P = [...oud].flatMap((_, k) => oud[k] === 'C' && oud[k + 1] === 'G' ? [k] : []);
    for (let b = 0; b < 1 << P.length; b++) yield { oud, methyl: P.filter((_, i) => (b >> i) & 1) };
  }
}

test('de regel: een groep op de nieuwe streng alleen op een C tegenover de G van een CG met een groep', () => {
  let n = 0;
  for (const m of alles()) {
    const nieuw = nieuweStreng(m.oud);
    for (let j = 0; j < 6; j++) {
      const verwacht = nieuw[j] === 'C' && j >= 1 && m.oud.slice(j - 1, j + 1) === 'CG' && m.methyl.includes(j - 1);
      assert.equal(krijgtGroep(m, j), verwacht, `${m.oud} [${m.methyl}] plek ${j}`);
      if (krijgtGroep(m, j)) { n++; assert.equal(nieuw[j], 'C', 'een methylgroep komt alleen op een C'); assert.equal(nieuw[j - 1], 'G', 'en die C staat, van rechts gelezen, vóór een G'); }
    }
  }
  assert.ok(n > 1000);
});
test('tweede telling: de nieuwe streng krijgt precies het patroon dat de partner van de oude streng in de moedercel had', () => {
  for (const m of alles()) {
    /* In de moedercel zat op elke CG aan beide kanten een groep. De partner van de oude streng had die dus op de C tegenover de G. */
    const partner = m.methyl.map(k => k + 1).sort((a, b) => a - b);
    const gezet = [...m.oud].flatMap((_, j) => krijgtGroep(m, j) ? [j] : []);
    assert.deepEqual(gezet, partner, `${m.oud} [${m.methyl}]`);
    assert.equal(gezet.length, m.methyl.length, 'evenveel groepen als op de oude streng: er komt er geen bij en er valt er geen weg');
    /* Lees de nieuwe streng in haar eigen richting (van rechts naar links): daar staat CG op dezelfde plekken, en de groepen zitten op dezelfde CG. */
    const nieuw = om(nieuweStreng(m.oud)), n = m.oud.length, cg = s => [...s].flatMap((_, k) => s[k] === 'C' && s[k + 1] === 'G' ? [k] : []);
    assert.deepEqual(cg(nieuw).map(r => n - 2 - r).sort((a, b) => a - b), cg(m.oud), 'CG staat op beide strengen op dezelfde plek');
    assert.deepEqual(gezet.map(j => j - 1), [...m.methyl].sort((a, b) => a - b), 'dezelfde CG');
  }
});
test('de haltes: het enzym stopt bij elke C van de oude streng, en alleen bij een CG met groep komt er iets bij', () => {
  for (const inst of VARIANTEN) {
    const m = model(inst), H = haltes(m);
    assert.deepEqual(H.map(h => h.k), [...m.oud].flatMap((b, k) => b === 'C' ? [k] : []));
    for (const h of H) {
      assert.equal(h.soort === 'zet', krijgtGroep(m, h.k + 1)); assert.equal(h.soort === 'geen-plek', !isPlek(m.oud, h.k));
      assert.equal(h.soort === 'geen-voorbeeld', isPlek(m.oud, h.k) && !m.methyl.includes(h.k));
    }
    assert.equal(fasen(inst), H.length + 2);
    assert.deepEqual(plekken(m), H.filter(h => h.soort !== 'geen-plek').map(h => h.k));
    for (const soort of ['zet', 'geen-voorbeeld', 'geen-plek']) assert.ok(H.some(h => h.soort === soort), `het voorbeeld laat ook zien: ${soort}`);
  }
  assert.deepEqual(haltes(STANDAARD).map(h => h.soort), ['zet', 'geen-plek', 'geen-voorbeeld', 'zet']);
});
test('een instelling die niet past, wordt geweigerd', () => {
  for (const fout of [{ oud: 'ACGU' }, { oud: 'ACGTACGTACGTA' }, { methyl: [0] }, { methyl: [4] }, { methyl: [1, 1] }, { methyl: [] }, { oud: 'AGGTTA', methyl: [] }, { oud: 'CCCCCCCG', methyl: [6] }])
    assert.throws(() => model({ model: fout }), /methylpatroon/, JSON.stringify(fout));
});
test('de stilstaande beelden: elk een eigen fase, het enzym precies bij zijn C, en de groep staat er al', () => {
  for (const inst of VARIANTEN) {
    const m = model(inst), H = haltes(m), S = stil(inst).map(t => toestand(t, inst));
    assert.deepEqual(S.map(s => s.fase), S.map((_, i) => i));
    assert.deepEqual(S[0].gezet, []); assert.equal(S[0].halte, null); assert.equal(S.at(-1).halte, null);
    H.forEach((h, i) => { bijna(S[i + 1].enzym, h.k + .5); assert.deepEqual(S[i + 1].halte, h); assert.equal(S[i + 1].komt, null);
      assert.deepEqual(S[i + 1].gezet, H.slice(0, i + 1).filter(x => x.soort === 'zet').map(x => x.k + 1));
      assert.deepEqual(S[i + 1].gloed, h.soort === 'zet' ? { j: h.k + 1, sterkte: 1 } : null); });
    assert.ok(S[0].enzym < -2 && S.at(-1).enzym > m.oud.length + 1, 'aan het begin en aan het eind is het enzym uit beeld');
    assert.deepEqual(S.at(-1).gezet, m.methyl.map(k => k + 1).sort((a, b) => a - b));
    assert.deepEqual(patroon(1, inst).nieuw, patroon(1, inst).oud); assert.notDeepEqual(patroon(0, inst).nieuw, patroon(0, inst).oud);
  }
});
test('geen sprong: vlak vóór en precies óp een nieuwe fase staat alles op dezelfde plek', () => {
  for (const inst of VARIANTEN) for (const t of stil(inst).slice(1)) {
    const a = toestand(t - 1e-7, inst), b = toestand(t, inst);
    bijna(a.enzym, b.enzym, 1e-4);
    const zichtbaar = s => [...s.gezet, ...(s.komt ? [s.komt.j] : [])].sort((x, y) => x - y);
    assert.deepEqual(zichtbaar(a), zichtbaar(b)); if (a.komt) bijna(a.komt.deel, 1, 1e-4);
    bijna(a.gloed ? a.gloed.sterkte : 0, b.gloed ? b.gloed.sterkte : 0, 1e-4);
  }
  /* het enzym loopt alleen vooruit, en een groep die er staat, gaat niet meer weg */
  for (const inst of VARIANTEN) { let vorig = toestand(0, inst); for (let i = 1; i <= 2000; i++) { const s = toestand(i / 2000, inst); assert.ok(s.enzym >= vorig.enzym - 1e-9 && s.gezet.length >= vorig.gezet.length); vorig = s; } }
});
test('alles in elk beeld komt uit het model, in alle fasen en voor beide varianten', () => {
  for (const inst of VARIANTEN) for (const t of tijden(inst)) {
    const m = model(inst), { svg, tekst } = beeld(t, inst), S = toestand(t, inst), nieuw = nieuweStreng(m.oud);
    assert.ok(svg.startsWith('<svg') && svg.endsWith('</svg>') && tekst && !/undefined|NaN/.test(svg));
    /* de basen: de oude streng zoals ingesteld, de nieuwe streng past er base voor base bij */
    const basen = naam => [...svg.matchAll(new RegExp(`data-base="${naam}" data-plek="(\\d+)"><rect x="([\\d.]+)"[^>]*/><text[^>]*>([ACGT])<`, 'g'))];
    assert.equal(basen('oud').map(x => x[3]).join(''), m.oud); assert.equal(basen('nieuw').map(x => x[3]).join(''), nieuw);
    for (const x of [...basen('oud'), ...basen('nieuw')]) bijna(+x[2] + 11.5, opX(+x[1], m), .06);
    assert.ok(opX(-.5, m) >= 14 && opX(m.oud.length - .5, m) <= 346, 'de streng past in het beeld');
    /* de methylgroepen: op de oude streng precies de ingestelde, op de nieuwe streng precies wat de regel tot nu toe heeft gezet */
    const groepen = naam => [...svg.matchAll(new RegExp(`data-groep="${naam}" data-plek="(\\d+)" data-deel="([\\d.]+)"`, 'g'))].map(x => [+x[1], +x[2]]);
    assert.deepEqual(groepen('oud'), m.methyl.map(k => [k, 1]));
    assert.deepEqual(groepen('nieuw'), [...S.gezet.map(j => [j, 1]), ...(S.komt ? [[S.komt.j, +S.komt.deel.toFixed(3)]] : [])]);
    for (const [j] of groepen('nieuw')) { assert.ok(krijgtGroep(m, j), `t = ${t}: groep op plek ${j} volgt uit de regel`); assert.equal(nieuw[j], 'C'); }
    for (const [k] of groepen('oud')) assert.equal(m.oud[k], 'C');
    /* een groep hangt recht onder of boven haar eigen base */
    for (const x of svg.matchAll(/data-groep="(oud|nieuw)" data-plek="(\d+)"[^>]*>(?:<line[^>]*\/>)?<rect x="([\d.]+)"/g)) bijna(+x[3] + 17, opX(+x[2], m), .06);
    /* het enzym staat waar het model zegt, en het gele kringetje om de groep die er net bij kwam */
    const e = svg.match(/data-enzym="(-?[\d.]+)" x="(-?[\d.]+)"/); bijna(+e[1], S.enzym, 6e-4); bijna(+e[2] + 30, opX(S.enzym, m), .06);
    const g = svg.match(/data-gloed="(\d+)" cx="([\d.]+)"/); assert.equal(!!g, !!S.gloed); if (g) { assert.equal(+g[1], S.gloed.j); bijna(+g[2], opX(S.gloed.j, m), .06); }
    /* de vakjes van het patroon: vol = groep, voor elke plek met CG, en het teken ernaast klopt */
    const vak = naam => [...svg.matchAll(new RegExp(`data-vak="${naam}" data-plek="(\\d+)" data-vol="([01])"`, 'g'))].map(x => [+x[1], x[2] === '1']);
    assert.deepEqual(vak('oud'), plekken(m).map(k => [k, m.methyl.includes(k)])); assert.deepEqual(vak('nieuw'), plekken(m).map(k => [k, S.gezet.includes(k + 1)]));
    const gelijk = plekken(m).every(k => m.methyl.includes(k) === S.gezet.includes(k + 1));
    assert.ok(svg.includes(`data-teken="${gelijk ? 'gelijk' : 'ongelijk'}"`) && svg.includes(gelijk ? '>=<' : '>≠<') && svg.includes(gelijk ? 'zelfde patroon<' : 'nog niet gelijk<'));
    assert.ok(svg.includes(`data-stand="${S.fase === 0 ? 0 : S.fase === fasen(inst) - 1 ? 2 : 1}"`));
    /* er staat geen getal in het beeld (maten en kleuren staan in attributen) */
    assert.deepEqual([...svg.matchAll(/>([^<]*\d[^<]*)</g)].map(x => x[1]), []);
  }
});
test('letters in het beeld zijn minstens 14 px, de basen 16 px', () => {
  for (const t of [0, .19, .5, 1]) { const svg = beeld(t).svg, maten = [...svg.matchAll(/font-size="(\d+)"/g)].map(x => +x[1]); assert.ok(maten.length >= 30 && maten.every(x => x >= 14)); }
  for (const x of beeld(.19).svg.matchAll(/font-size="(\d+)" font-weight="700" text-anchor="middle" fill="[^"]+">[ACGT]</g)) assert.equal(+x[1], 16);
});
test('elke fase heeft één vaste zin, die klopt met wat er bij die C gebeurt', () => {
  for (const inst of VARIANTEN) {
    const m = model(inst), T = teksten(inst), H = haltes(m), F = fasen(inst); assert.equal(T.length, F); assert.equal(new Set(T).size, F);
    T.forEach((z, i) => {
      assert.ok(z.length > 60 && z.length < 190 && !/undefined|NaN/.test(z), z);
      assert.equal(beeld(i / (F - 1), inst).tekst, z);
      /* de zin verandert niet binnen een fase: het bijschrift wordt alleen bij een nieuwe fase voorgelezen */
      if (i < F - 1) for (const f of [.01, .5, .99]) assert.equal(beeld((i + f) / (F - 1), inst).tekst, z);
      /* het enige getal in een zin is het aantal methylgroepen */
      for (const g of z.match(/\d+/g) || []) assert.equal(+g, m.methyl.length);
    });
    H.forEach((h, i) => {
      const z = T[i + 1]; assert.ok(z.includes(['eerste', 'tweede', 'derde', 'vierde', 'vijfde', 'zesde'][i] + ' C van de oude streng'));
      assert.equal(/zet er een bij/.test(z), h.soort === 'zet'); assert.equal(/komt geen G/.test(z), h.soort === 'geen-plek'); assert.equal(/zit geen methylgroep/.test(z), h.soort === 'geen-voorbeeld');
    });
    assert.ok(T[0].includes(String(m.methyl.length)) && T.at(-1).includes(String(m.methyl.length)) && T.at(-1).includes('patroon van de moedercel'));
  }
  assert.ok(teksten(VARIANTEN[1])[0].includes('1 methylgroep,'));
});
test('eigen voorbeeld: niet de basenvolgorde van het labbeeld, en geen antwoord van een oefenvraag', () => {
  const lab = readFileSync(new URL('../../site/biologie/genen-aan-uit/processen.js', import.meta.url), 'utf8').match(/const SQ = '([ACGT]+)'[^;]*CP = \[([\d, ]+)\]/);
  assert.ok(lab, 'de volgorde van het labbeeld (SQ en CP in processen.js) is niet meer te vinden: kijk opnieuw of het voorbeeld nog verschilt');
  for (const inst of VARIANTEN) { const m = model(inst); assert.ok(!m.oud.includes(lab[1]) && !lab[1].includes(m.oud)); assert.notDeepEqual(m.methyl, lab[2].split(',').map(Number)); }
  /* de oefenvraag over het doorgeven: de animatie laat het proces zien, maar gebruikt nergens de zinnen van de vraag */
  const vragen = readFileSync(new URL('../../site/biologie/genen-aan-uit/vragen.js', import.meta.url), 'utf8'), v = vragen.split('\n').find(r => r.includes("vr('deling'"));
  assert.ok(v, 'de oefenvraag over het doorgeven (deling) is niet meer te vinden: leg de animatie opnieuw naast vragen.js');
  const keuzes = [...v.matchAll(/'([^']{25,})'/g)].map(x => x[1]); assert.ok(keuzes.length >= 4);
  for (const inst of VARIANTEN) for (const z of teksten(inst)) for (const k of keuzes) assert.ok(!z.includes(k) && !k.includes(z), k);
  /* de andere vragen over methylgroepen gaan over iets anders (mutatie, tweelingen, wissen); geen ervan vraagt om een basenvolgorde of een aantal */
  assert.ok(!/ACGTCATCGACG/.test(vragen));
});
test('het lab gebruikt de animatie bij de stap Doorgeven, onder Ik snap het nog niet', async () => {
  globalThis.window = globalThis; globalThis.UitlegHulp = { animaties: {} };
  const { HULP } = await import('../../site/biologie/genen-aan-uit/uitleghulp.js'), a = globalThis.UitlegHulp.animaties.methylpatroon;
  assert.ok(HULP['e-doorgeven'].snap.includes('data-uh-anim="methylpatroon"') && !HULP['e-doorgeven'].meer.includes('data-uh-anim'));
  assert.equal(a.fasen, fasen()); assert.equal(a.duur, 22000); assert.ok(a.naam.length > 40);
  for (const t of stil()) assert.deepEqual(a.teken(t), beeld(t));
});
