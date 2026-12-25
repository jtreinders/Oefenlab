/* Meer oppervlak: het rekenmodel achter de animatie in de hulpknoppen (issue #2266), en elk getal in elk beeld. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { STANDAARD, VLAKKEN, DELEN, RONDEN, FASEN, GRENS, verdeel, snijvlakken, toestand, plekken, teksten, beeld, staafHoogte, nl } from '../../site/biologie/vertering/meer-oppervlak.js';
import { druppels } from '../../site/biologie/vertering/model.js';
import { HULP } from '../../site/biologie/vertering/uitleghulp.js';

const bijna = (a, b, e = 1e-9) => assert.ok(Math.abs(a - b) < e, `${a} ≠ ${b}`);
const VARIANTEN = [
  undefined,                                                                    // zoals in Vertering, stap Meer oppervlak
  { blok: 'klontje', blokken: 'klontjes', stof: 'boter', model: { ribbe: 3 } }  // een variant: andere namen en een andere ribbe
];
const model = inst => ({ ...STANDAARD, ...(inst && inst.model) });
const STIL = Array.from({ length: FASEN }, (_, i) => i / (FASEN - 1));   // de beelden bij "minder beweging"
const TIJDEN = [...STIL, .01, .08, .159, .16, .17, .2, .24, .3, .319, .32, .33, .38, .44, .45, .46, .55, .639, .64, .66, .7, .72, .79, .799, .8, .81, .86, .92, .93, .94, .999];
const tekstGetallen = svg => [...svg.matchAll(/<(text|tspan)([^>]*)>([^<]*\d[^<]*)</g)].map(x => ({ attr: x[2], tekst: x[3] }));
const tel = (svg, re) => (svg.match(re) || []).length;

test('het model: elk blokje is een kubus, en het totaal is alle blokjes samen', () => {
  for (const inst of VARIANTEN) {
    const m = model(inst);
    for (let k = 0; k <= RONDEN + 2; k++) {
      const V = verdeel(k, m);
      assert.equal(V.per, DELEN ** k); assert.equal(V.aantal, V.per ** 3); bijna(V.ribbe * V.per, m.ribbe);
      bijna(V.perBlokje, VLAKKEN * V.ribbe ** 2); bijna(V.totaal, V.aantal * V.perBlokje);
      bijna(V.inhoud, m.ribbe ** 3);                                  // de hoeveelheid blijft gelijk
      bijna(V.buiten, VLAKKEN * m.ribbe ** 2); bijna(V.buiten + V.snij, V.totaal);
      bijna(V.snij, snijvlakken(k, m));                               // de snijvlakken, op een andere manier geteld
      bijna(V.totaal, V.per * verdeel(0, m).totaal);                  // de ribbe in per stukken: per keer zoveel oppervlak
      if (k) { assert.equal(V.aantal, 8 * verdeel(k - 1, m).aantal); bijna(V.totaal, DELEN * verdeel(k - 1, m).totaal); }
    }
    assert.equal(verdeel(0, m).snij, 0);
  }
  assert.throws(() => beeld(0, { model: { ribbe: 0 } })); assert.throws(() => teksten({ model: { ribbe: -1 } }));
});
test('de standaardgetallen: de afgesproken beelden', () => {
  assert.deepEqual(STIL.map(t => { const S = toestand(t); return [S.fase, S.aantal, S.ribbe, S.totaal, S.buiten, S.snij]; }),
    [[0, 1, 2, 24, 24, 0], [1, 1, 2, 24, 24, 0], [2, 8, 1, 48, 24, 24], [3, 8, 1, 48, 24, 24], [4, 64, .5, 96, 24, 72]]);
  /* de hulptekst rekent met dezelfde getallen als de animatie */
  const snap = HULP['k-oppervlak'].snap;
  assert.ok(snap.includes('data-uh-anim="meer-oppervlak"') && snap.includes(`ribben van ${nl(STANDAARD.ribbe)} cm`));
  assert.ok(snap.includes(`= ${nl(verdeel(0).totaal)} cm²`) && snap.includes(`= ${nl(verdeel(1).totaal)} cm²`));
  assert.ok(readFileSync(new URL('../../site/biologie/vertering/uitleghulp.js', import.meta.url), 'utf8').includes("blokjesAnimatie('meer-oppervlak');"));
});
test('eigen getallen: de animatie toont geen antwoord van de oefenvraag over het oppervlak', () => {
  const bron = readFileSync(new URL('../../site/biologie/vertering/vragen.js', import.meta.url), 'utf8');
  assert.ok(bron.includes("const n = kies([8, 27, 64, 125]), a = Math.cbrt(n); return vr('opp-factor'"), 'de vraag over het oppervlak is veranderd: leg de animatie er opnieuw naast');
  /* de vraag gaat over bolletjes en vraagt twee factoren: het oppervlak van één kleine druppel en van alle druppels samen */
  const antwoorden = new Set([8, 27, 64, 125].flatMap(n => [nl(druppels(n).A), nl(druppels(n).r ** 2)]));
  for (const inst of VARIANTEN) {
    for (let k = 0; k <= RONDEN; k++) { const V = verdeel(k, model(inst)); for (const x of [V.totaal, V.snij, V.buiten, V.perBlokje]) assert.ok(!antwoorden.has(nl(x)), `${nl(x)} is een antwoord van een oefenvraag`); }
    /* de animatie noemt oppervlakken in cm², geen factor ("keer zo groot") */
    for (const t of TIJDEN) { const { svg, tekst } = beeld(t, inst); assert.ok(!/keer|×|factor/.test(tekst) && !/keer|×|factor/.test(svg.replace(/<[^>]*>/g, ' '))); }
  }
});
test('de stilstaande beelden: elk een eigen fase en een af beeld', () => {
  for (const inst of VARIANTEN) {
    assert.deepEqual(STIL.map(t => toestand(t, inst).fase), [0, 1, 2, 3, 4]);
    assert.deepEqual(STIL.map(t => toestand(t, inst).ronden), [0, 0, 1, 1, 2]);
    STIL.forEach((t, i) => {
      const S = toestand(t, inst);
      assert.equal(S.lijnen, i === 1 || i === 3 ? 1 : 0, `beeld ${i}: de snijlijnen zijn af of er zijn er geen`);
      assert.deepEqual(S.open, [i >= 2 ? 1 : 0, i >= 4 ? 1 : 0], `beeld ${i}: de blokjes staan stil`);
      for (const d of [-.02, .02]) { const B = toestand(klem(t + d), inst); assert.equal(B.fase, i); assert.equal(B.lijnen, S.lijnen); assert.deepEqual(B.open, S.open); }
    });
    assert.equal(GRENS.length, FASEN); for (let i = 1; i < FASEN; i++) { assert.ok(GRENS[i] > GRENS[i - 1]); assert.equal(toestand(GRENS[i], inst).fase, i); assert.equal(toestand(GRENS[i] - 1e-6, inst).fase, i - 1); }
    assert.equal(toestand(-1, inst).fase, 0); assert.equal(toestand(2, inst).fase, FASEN - 1);
  }
});
const klem = x => Math.max(0, Math.min(1, x));
test('elk getal in elk beeld komt uit het model, op alle tijdstippen en voor beide varianten', () => {
  for (const inst of VARIANTEN) for (const t of TIJDEN) {
    const m = model(inst), { svg, tekst } = beeld(t, inst), S = toestand(t, inst), V = verdeel(S.ronden, m);
    assert.ok(svg.startsWith('<svg') && svg.endsWith('</svg>') && tekst && !/NaN|undefined/.test(svg));
    for (const k of ['aantal', 'ribbe', 'totaal', 'snij', 'buiten']) assert.equal(S[k], V[k]);
    /* de teller, het aantal en de ribbe */
    assert.equal(svg.match(/data-opp[^>]*>([\d,]+)</)[1], nl(V.totaal), `teller bij t = ${t}`);
    assert.equal(svg.match(/data-aantal[^>]*>(\d+)</)[1], String(V.aantal));
    assert.equal(svg.match(/data-ribbe[^>]*>([\d,]+)</)[1], nl(V.ribbe));
    /* de getekende blokjes: één blokje is één blokje, met drie zichtbare vlakken. Precies de helft van elk soort vlak is te zien,
       dus twee keer het zichtbare oppervlak is het oppervlak van het model. */
    assert.equal(tel(svg, /data-blok=/g), V.aantal, `blokjes bij t = ${t}`);
    const buiten = tel(svg, /data-vlak="buiten"/g), snij = tel(svg, /data-vlak="snij"/g);
    assert.equal(buiten + snij, 3 * V.aantal); bijna(2 * buiten * V.ribbe ** 2, V.buiten); bijna(2 * snij * V.ribbe ** 2, V.snij);
    assert.equal(tel(svg, /data-snede/g), S.lijnen > 0 ? 6 * V.aantal : 0);
    /* de staafjes: één per ronde die klaar is, de hoogte recht evenredig met het oppervlak */
    const staven = [...svg.matchAll(/data-staaf="(\d)" data-deel="(\w+)" x="[\d.]+" y="([\d.]+)" width="\d+" height="([\d.]+)"/g)];
    for (let j = 0; j <= RONDEN; j++) {
      const W = verdeel(j, m), b = staven.find(x => +x[1] === j && x[2] === 'buiten'), s = staven.find(x => +x[1] === j && x[2] === 'snij');
      if (j > S.ronden) { assert.ok(!b && !s && !svg.includes(`data-staaftotaal="${j}"`)); continue; }
      bijna(+b[4], staafHoogte(W.buiten, m), .006); bijna(+b[3] + +b[4], 236, .011); bijna(+b[4] / 150, W.buiten / verdeel(RONDEN, m).totaal, 1e-4);
      assert.equal(!!s, W.snij > 0); if (s) { bijna(+s[4], staafHoogte(W.snij, m), .006); bijna(+s[3] + +s[4], +b[3], .011); }
      assert.equal(svg.match(new RegExp(`data-staaftotaal="${j}"[^>]*>([\\d,]+)<`))[1], nl(W.totaal));
      assert.equal(svg.match(new RegExp(`data-staafaantal="${j}"[^>]*>(\\d+)<`))[1], String(W.aantal));
    }
    assert.equal(staven.filter(x => x[2] === 'buiten').length, S.ronden + 1);
    /* er staat geen ander getal in het beeld (viewBox, maten en kleuren staan in attributen) */
    assert.deepEqual(tekstGetallen(svg).filter(x => !/data-(opp|aantal|ribbe|staaftotaal|staafaantal)\b/.test(x.attr) || !/^\d+(,\d+)?$/.test(x.tekst)), [], `t = ${t}`);
    const I = { blok: 'blokje', blokken: 'blokjes', ...inst }; assert.ok(svg.includes(`> ${V.aantal === 1 ? I.blok : I.blokken}<`));
  }
});
test('de blokjes: geen sprong als de teller verspringt, nooit over elkaar, en het geheel blijft op zijn plek', () => {
  for (const inst of VARIANTEN) {
    const hoeken = S => plekken(S).flatMap(b => [b.x, b.x + b.r].flatMap(x => [b.y, b.y + b.r].flatMap(y => [b.z, b.z + b.r].map(z => [x, y, z].map(v => v.toFixed(6)).join()))));
    /* op het moment dat een ronde klaar is, staan de nieuwe blokjes nog tegen elkaar: samen precies het beeld van vlak ervoor */
    for (const g of [GRENS[2], GRENS[4]]) {
      const voor = toestand(g - 1e-7, inst), na = toestand(g, inst);
      assert.equal(na.ronden, voor.ronden + 1); assert.deepEqual(na.open.map(x => +(x.toFixed(6))), voor.open.map(x => +(x.toFixed(6))));
      const set = new Set(hoeken(na)); for (const h of hoeken(voor)) assert.ok(set.has(h), 'elke hoek van vóór de snede is er nog');
    }
    for (const t of TIJDEN) {
      const S = toestand(t, inst), P = plekken(S);
      assert.equal(P.length, S.aantal);
      for (const as of ['x', 'y', 'z']) {
        const lo = Math.min(...P.map(b => b[as])), hi = Math.max(...P.map(b => b[as] + b.r)); bijna(lo + hi, 0, 1e-9);   // om het midden
        const idx = { x: 'i', y: 'j', z: 'k' }[as];
        for (const a of P) for (const b of P) if (b[idx] === a[idx] + 1) assert.ok(b[as] >= a[as] + a.r - 1e-9, 'blokjes schuiven niet in elkaar');
      }
      /* het beeld past in de tekening, links van de staafjes en onder de legenda */
      for (const d of [...beeld(t, inst).svg.matchAll(/data-vlak="\w+" d="M([^Z]+)Z/g)]) for (const p of d[1].split('L')) { const [x, y] = p.split(' ').map(Number); assert.ok(x >= 14 && x <= 206 && y >= 52 && y <= 250, `punt ${p} valt buiten het vak`); }
    }
    /* open = 0: de blokjes sluiten aan; open = 1: tussen elke twee blokjes zit een spleet */
    const dicht = plekken(toestand(GRENS[2], inst)), los = plekken(toestand(1, inst));
    bijna(dicht[1].x, dicht[0].x + dicht[0].r); for (const b of los) if (b.i < 3) assert.ok(los.find(c => c.i === b.i + 1 && c.j === b.j && c.k === b.k).x - b.x - b.r >= 6, 'spleet van minstens 6');
  }
});
test('letters in het beeld zijn minstens 14 px, getallen 19 px', () => {
  for (const t of STIL) {
    const svg = beeld(t).svg, maten = [...svg.matchAll(/font-size="(\d+)"/g)].map(x => +x[1]);
    assert.ok(maten.length >= 8 && maten.every(x => x >= 14));
    assert.ok(tekstGetallen(svg).length >= 5); for (const x of tekstGetallen(svg)) assert.equal(x.attr.match(/font-size="(\d+)"/)[1], '19', x.tekst);
    assert.ok(!/<text[^>]*>[^<]*[A-Za-z][^<]*<\/text>/.test(svg.replace(/<text[^>]*font-size="\d+"[^>]*>[^<]*<\/text>/g, '')), 'geen tekst zonder maat');
  }
});
test('elke fase heeft één vaste zin, met alleen getallen uit het model', () => {
  for (const inst of VARIANTEN) {
    const m = model(inst), T = teksten(inst), [A, B, C] = [0, 1, 2].map(k => verdeel(k, m)); assert.equal(T.length, FASEN); assert.equal(new Set(T).size, FASEN);
    const mag = [[A.ribbe, VLAKKEN, A.ribbe, A.ribbe, A.totaal], [A.totaal], [B.aantal, B.ribbe, B.buiten, B.snij, B.totaal], [B.aantal, B.totaal], [C.aantal, C.ribbe, C.totaal, C.snij]];
    T.forEach((z, i) => {
      assert.ok(z.length > 60 && z.length < 190 && !/undefined|NaN/.test(z), z);
      assert.deepEqual(z.match(/\d+(,\d+)?/g), mag[i].map(nl), `fase ${i} noemt precies de getallen van haar stilstaande beeld`);
      assert.ok(z.includes(`${nl(toestand(STIL[i], inst).totaal)} cm²`), `fase ${i} noemt het oppervlak`);
      /* de zin verandert niet binnen een fase: het bijschrift wordt alleen bij een nieuwe fase voorgelezen */
      for (const t of TIJDEN) if (toestand(t, inst).fase === i) assert.equal(beeld(t, inst).tekst, z);
    });
  }
  assert.ok(teksten()[0].startsWith('Eén blokje kaas met ribben van 2 cm.') && teksten()[4].includes('ribben van 0,5 cm') && teksten(VARIANTEN[1])[4].includes('64 klontjes met ribben van 0,75 cm') && teksten(VARIANTEN[1])[4].includes('evenveel boter'));
});
