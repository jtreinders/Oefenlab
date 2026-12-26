/* Stijghoogte: het rekenmodel achter de animatie in de hulpknoppen (issue #2266), en elk getal in elk beeld. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { STANDAARD, FASEN, PAUZE, LOOP, ZOOM, TEKORT, XR, XC, Y0, TOP, NAUW, WIJD, omhoog, omlaag, verhouding, stijghoogte, voortgang, tijdVan, hoogten, grenzen, toestand, teksten, beeld, pixels, opMaat, halveBreedte, balkBreedte, cm, meter } from '../../site/biologie/transport-in-planten/stijghoogte.js';
import * as LAB from '../../site/biologie/transport-in-planten/model.js';
import { fmt } from '../../site/biologie/labkern.js';
import { HULP } from '../../site/biologie/transport-in-planten/uitleghulp.js';

const bijna = (a, b, e = 1e-9) => assert.ok(Math.abs(a - b) < e, `${a} ≠ ${b}`);
const VARIANTEN = [
  undefined,                                        // zoals in Transport in planten, stap Niet genoeg voor een boom
  { model: { nauw: 45, wijd: 180, boom: 20 } }      // een variant: andere buisjes en een lagere boom
];
const model = inst => ({ ...STANDAARD, ...(inst && inst.model) });
const STIL = Array.from({ length: FASEN }, (_, i) => i / (FASEN - 1));   // de beelden bij "minder beweging"
const TIJDEN = [...STIL, .05, .139, .14, .15, .16, .18, .26, .27, .279, .28, .29, .3, .32, .36, .42, .45, .5, .539, .54, .58, .639, .64, .66, .7, .74, .76, .78, .859, .86, .9, .94, .97];
const bron = naam => readFileSync(new URL(`../../site/biologie/transport-in-planten/${naam}`, import.meta.url), 'utf8');
const kaal = svg => svg.replace(/<[^>]*>/g, ' ');

test('het model: de wand trekt langs de rand, het gewicht groeit met de hoogte, en het water stopt waar ze even groot zijn', () => {
  for (const inst of VARIANTEN) {
    const m = model(inst);
    for (const r of [m.nauw, m.wijd, 17, 400]) {
      const h = stijghoogte(r, m);
      bijna(omlaag(r, h, m), omhoog(r, m), 1e-15); bijna(verhouding(r, h, m), 1);
      assert.ok(omlaag(r, h * .99, m) < omhoog(r, m) && omlaag(r, h * 1.01, m) > omhoog(r, m), 'lager is de trek groter, hoger het gewicht');
      bijna(omhoog(2 * r, m), 2 * omhoog(r, m), 1e-15);                // twee keer zoveel rand
      bijna(omlaag(2 * r, h, m), 4 * omlaag(r, h, m), 1e-15);          // vier keer zoveel water per cm
      bijna(omlaag(r, 2 * h, m), 2 * omlaag(r, h, m), 1e-15);
      bijna(omlaag(r, h, m), m.dichtheid * m.g * Math.PI * (r * 1e-6) ** 2 * h, 1e-18); assert.equal(omlaag(r, 0, m), 0);
    }
    assert.ok(stijghoogte(m.nauw, m) > stijghoogte(m.wijd, m));
  }
});
test('hetzelfde model als het lab: de vuistregel h = 14,9 : r', () => {
  for (const r of [STANDAARD.nauw, STANDAARD.wijd, 25, 45, 180]) assert.ok(Math.abs(stijghoogte(r) / LAB.stijg(r) - 1) < .005, `straal ${r}`);
});
test('de standaardgetallen: de afgesproken beelden', () => {
  assert.equal(cm(stijghoogte(STANDAARD.nauw)), '50'); assert.equal(cm(stijghoogte(STANDAARD.wijd)), '10');
  assert.equal(meter(stijghoogte(STANDAARD.nauw)), '0,5'); assert.equal(meter(STANDAARD.boom - stijghoogte(STANDAARD.nauw)), '29,5');
  assert.deepEqual(STIL.map(t => { const S = toestand(t); return [S.fase, cm(S.nauw), cm(S.wijd), S.klaar.nauw, S.klaar.wijd, S.zoom, S.pijl]; }),
    [[0, '0', '0', false, false, 0, 0], [1, '5', '5', false, false, 0, 0], [2, '20', '10', false, true, 0, 0], [3, '50', '10', true, true, 0, 0], [4, '50', '10', true, true, 1, 0], [5, '50', '10', true, true, 1, 1]]);
});
test('het water stijgt steeds even snel, staat stil op de stilstaande beelden en zakt nooit', () => {
  const snelheid = LOOP.map(([a, b], i) => (PAUZE[i] - (i ? PAUZE[i - 1] : 0)) / (b - a));
  for (const v of snelheid) bijna(v, snelheid[0], 1e-9);
  assert.equal(voortgang(0), 0); assert.equal(voortgang(1), 1);
  let vorig = 0; for (let i = 0; i <= 1000; i++) { const s = voortgang(i / 1000); assert.ok(s >= vorig); vorig = s; }
  [.2, .4, .6].forEach((t, i) => { for (const d of [-.015, 0, .015]) assert.equal(voortgang(t + d), PAUZE[i], `rond t = ${t} staat het water stil`); });
  for (const s of [.03, .1, .17, .2, .33, .4, .7, 1]) bijna(voortgang(tijdVan(s)), s, 1e-9);
  for (const inst of VARIANTEN) {
    const m = model(inst), hn = stijghoogte(m.nauw, m), hw = stijghoogte(m.wijd, m);
    for (let i = 0; i <= 500; i++) {
      const t = i / 500, H = hoogten(t, m);
      assert.ok(H.nauw <= hn + 1e-12 && H.wijd <= hw + 1e-12, 'nooit hoger dan de stijghoogte');
      assert.equal(H.klaar.wijd, H.wijd >= hw - 1e-9); assert.equal(H.klaar.nauw, H.nauw >= hn - 1e-9);
      if (!H.klaar.wijd) bijna(H.wijd, H.nauw);                        // zolang beide stijgen, staan ze even hoog
      bijna(H.deel.nauw, H.nauw / hn); bijna(H.deel.wijd, H.wijd / hw);
      assert.ok(H.deel.nauw <= 1 + 1e-9 && H.deel.wijd <= 1 + 1e-9, 'het gewicht wordt nooit groter dan de trek van de wand');
    }
  }
});
test('de stilstaande beelden tonen elk een eigen fase, ruim binnen de grenzen', () => {
  for (const inst of VARIANTEN) {
    const g = grenzen(inst), m = model(inst); assert.equal(g.length, FASEN - 1); g.reduce((a, b) => (assert.ok(b > a), b));
    assert.deepEqual(STIL.map(t => toestand(t, inst).fase), [0, 1, 2, 3, 4, 5]);
    STIL.forEach((t, i) => { if (i > 0) assert.ok(t - g[i - 1] > .03, `beeld ${i} ligt ruim na de grens`); if (i < FASEN - 1) assert.ok(g[i] - t > .03, `beeld ${i} ligt ruim voor de grens`); });
    /* de tweede grens komt uit het model: het moment waarop het wijde buisje klaar is */
    assert.ok(!hoogten(g[1] - .002, m).klaar.wijd && hoogten(g[1] + .002, m).klaar.wijd);
    assert.ok(!hoogten(g[2] - .002, m).klaar.nauw && hoogten(g[2], m).klaar.nauw);
    for (const t of STIL) { const S = toestand(t, inst); assert.ok(S.zoom === 0 || S.zoom === 1); assert.ok(S.pijl === 0 || S.pijl === 1); }   // een af beeld
  }
  assert.ok(ZOOM[0] > LOOP[2][1] && TEKORT[0] > ZOOM[1], 'eerst stijgen, dan de boom, dan de pijl');
});
test('een instelling die niet past, wordt geweigerd', () => {
  for (const m of [{ nauw: 150, wijd: 30 }, { wijd: 60 }, { wijd: 400 }, { nauw: 10, wijd: 50 }, { nauw: 100, wijd: 400 }, { boom: 5 }, { boom: 33 }])
    assert.throws(() => beeld(0, { model: m }), /stijghoogte/, JSON.stringify(m));
});
test('eigen getallen: de animatie toont geen gegeven en geen antwoord van de oefenvragen', () => {
  const vragen = bron('vragen.js'), stap = bron('inhoud.js');
  const lijst = vragen.match(/const r = kies\(\[([\d, ]+)\]\); return vr\('stijg', 'stijghoogte'/);
  assert.ok(lijst, 'de rekenvraag over de stijghoogte is veranderd: leg de animatie er opnieuw naast');
  assert.ok(vragen.includes("vr('halveer', 'verband', 'Een houtvat is twee keer zo nauw als een ander houtvat.'"), 'de vraag over het verband is veranderd: leg de animatie er opnieuw naast');
  const stralen = lijst[1].split(',').map(Number), antwoorden = new Set(stralen.map(r => fmt(LAB.stijg(r), 3)));
  const uitleg = +stap.match(/id: 'h-capillair'.*?sc: \{ type: 'capillair', r: (\d+) \}/)[1];
  for (const inst of VARIANTEN) {
    const m = model(inst), hn = stijghoogte(m.nauw, m), hw = stijghoogte(m.wijd, m);
    for (const r of [m.nauw, m.wijd]) assert.ok(!stralen.includes(r) && r !== uitleg, `${r} µm is een gegeven van een vraag of van de stap`);
    for (const h of [hn, hw, PAUZE[0] * hn, PAUZE[1] * hn]) for (const x of [fmt(h, 3), fmt(h, 2), meter(h)]) assert.ok(!antwoorden.has(x), `${x} m is een antwoord van de rekenvraag`);
    assert.ok(Math.abs(m.wijd / m.nauw - 2) > .5, 'niet "twee keer zo nauw": dat is de vraag over het verband');
    /* de animatie noemt hoogtes, geen verhouding ("keer zo hoog") en geen formule */
    for (const t of TIJDEN) { const { svg, tekst } = beeld(t, inst); assert.ok(!/keer|×|14,9|half|dubbel/.test(tekst + kaal(svg))); }
  }
});
test('elk getal in elk beeld komt uit het model, in alle fasen en voor beide varianten', () => {
  for (const inst of VARIANTEN) for (const t of TIJDEN) {
    const m = model(inst), { svg, tekst } = beeld(t, inst), S = toestand(t, inst), H = hoogten(t, m), hn = stijghoogte(m.nauw, m), z = S.zoom, pp = pixels(z, m);
    assert.ok(svg.startsWith('<svg') && svg.endsWith('</svg>') && tekst && !/NaN|undefined|Infinity/.test(svg));
    assert.equal(S.nauw, H.nauw); assert.equal(S.wijd, H.wijd);
    /* de hoogtes naast de buisjes */
    const gezien = Object.fromEntries([...svg.matchAll(/data-hoogte="(nauw|wijd)"[^>]*>(\d+)</g)].map(x => [x[1], x[2]]));
    if (z * 3 < 1) { assert.deepEqual(gezien, { nauw: cm(H.nauw), wijd: cm(H.wijd) }, `t = ${t}`); bijna(+gezien.nauw / 100, H.nauw, .00501); bijna(+gezien.wijd / 100, H.wijd, .00501); }
    else assert.deepEqual(gezien, {});
    /* het water in de buisjes staat op de hoogte van het model, gemeten langs de maatstreep; de breedtes verhouden zich als de stralen */
    const k = +svg.match(/data-proef transform="translate\(160 184\) scale\(([\d.]+)\)"/)[1]; bijna(k, pp / pixels(0, m), .0006);
    for (const [naam, x] of [['nauw', NAUW], ['wijd', WIJD]]) {
      const d = svg.match(new RegExp(`data-water="${naam}" d="M([-\\d.]+) 12L[-\\d.]+ ([-\\d.]+)Q${x} ([-\\d.]+) ([-\\d.]+) `));
      bijna((+d[2] + +d[3]) / 2, -H[naam] * pixels(0, m), .06);                                         // het midden van het wateroppervlak
      if (z === 0) bijna(Y0 + (+d[2] + +d[3]) / 2, opMaat(H[naam], 0, m), .06);
      bijna((+d[4] - +d[1]) / 2, halveBreedte(m[naam], m), .06);
      const glas = [...svg.matchAll(new RegExp(`data-glas="${naam}" x1="([-\\d.]+)" y1="-158" x2="[-\\d.]+" y2="12"`, 'g'))].map(g => +g[1]);
      assert.equal(glas.length, 2); assert.ok(glas[0] < +d[1] && glas[1] > +d[4], 'het water staat tussen de wanden');   // boven en onder open
    }
    bijna(halveBreedte(m.wijd, m) / halveBreedte(m.nauw, m), m.wijd / m.nauw);
    /* de balken: recht evenredig met het gewicht, vol precies als het water stopt */
    for (const naam of ['nauw', 'wijd']) {
      const b = svg.match(new RegExp(`data-balk="${naam}" x="62" y="\\d+" width="([\\d.]+)"`));
      if (z * 3 < 1) { bijna(+b[1], balkBreedte(verhouding(m[naam], H[naam], m)), .06); assert.equal(svg.includes(`data-gelijk="${naam}"`), H.klaar[naam], `t = ${t}: = alleen als het water stopt`); assert.equal(+b[1] === 258, H.klaar[naam]); }
      else assert.equal(b, null);
    }
    /* de maatstreep: elke streep met een getal staat op de plek van dat getal, in de eenheid die erboven staat */
    const eenheid = svg.match(/data-eenheid="(cm|m)"/)[1]; assert.equal(eenheid, z > 0 ? 'm' : 'cm'); assert.ok(svg.includes(`>${eenheid}</text>`));
    const maten = [...svg.matchAll(/data-maat="([\d.]+)"[^>]*>(\d+)</g)];
    assert.ok(maten.length >= 1 && maten[0][2] === '0');
    for (const x of maten) { bijna(+x[1], opMaat(+x[2] / (eenheid === 'cm' ? 100 : 1), z, m), .06); assert.ok(+x[1] >= TOP - .6 && +x[1] <= Y0 + .01); }
    if (z === 0) assert.deepEqual(maten.map(x => +x[2]), [0, 20, 40, 60]);
    if (z === 1) { assert.equal(+maten[maten.length - 1][2], m.boom); bijna(+maten[maten.length - 1][1], TOP, .06); }
    /* de boom staat op dezelfde maatstreep: zijn top op de hoogte van de boom */
    const kroon = svg.match(/data-kroon="([-\d.]+)" cx="[-\d.]+" cy="([-\d.]+)" rx="[\d.]+" ry="([\d.]+)"/);
    assert.equal(!!kroon, z > 0);
    if (kroon) { bijna(+kroon[1], opMaat(m.boom, z, m), .06); bijna(+kroon[2] - +kroon[3], opMaat(m.boom, z, m), .12); }
    /* het streepje water bij de boom en de pijl naar de top */
    const streep = svg.match(/data-streep x="158" y="([\d.]+)" width="4" height="([\d.]+)"/);
    if (streep) { bijna(+streep[2], hn * pp, .06); bijna(+streep[1] + +streep[2], Y0, .11); }
    const pijl = svg.match(/data-pijl x1="200" y1="([\d.]+)" x2="200" y2="([\d.]+)"/);
    assert.equal(!!pijl, S.pijl > 0);
    if (pijl) { bijna(+pijl[1], opMaat(hn, 1, m), .06); bijna(+pijl[2] - 9, opMaat(hn + S.pijl * (m.boom - hn), 1, m), .06); if (S.pijl === 1) bijna(+pijl[2] - 9, TOP, .06); }
    assert.equal(svg.includes('data-tot'), z * 3 > 2); assert.equal(svg.includes('data-tekort'), S.pijl > 0);
    if (svg.includes('data-tot')) assert.ok(svg.includes(`data-tot font-size="19" font-weight="700">${meter(hn)}<`));
    if (S.pijl > 0) assert.ok(svg.includes(`data-tekort font-size="19" font-weight="700">${meter(m.boom - hn)}<`));
    /* er staat geen ander getal in het beeld (viewBox, maten en kleuren staan in attributen) */
    const mag = new Set([cm(H.nauw), cm(H.wijd), meter(hn), meter(m.boom - hn), ...maten.map(x => x[2])]);
    for (const x of [...svg.matchAll(/>([^<]*\d[^<]*)</g)].map(x => x[1])) assert.ok(mag.has(x), `t = ${t}: los getal "${x}"`);
    /* niets valt buiten het beeld */
    for (const x of svg.matchAll(/<text[^>]* x="([\d.]+)" y="([\d.]+)"/g)) assert.ok(+x[1] >= 10 && +x[1] <= 350 && +x[2] >= 14 && +x[2] <= 260, `tekst op ${x[1]}, ${x[2]}`);
    assert.ok(XR < XC + NAUW - 40 && XC + WIJD + halveBreedte(m.wijd, m) < 250);
  }
});
test('de schaal: bij de buisjes loopt de maatstreep tot 60 cm, bij de boom tot zijn top', () => {
  for (const inst of VARIANTEN) {
    const m = model(inst), hn = stijghoogte(m.nauw, m);
    bijna(opMaat(0, 0, m), Y0); bijna(opMaat(m.schaal, 0, m), TOP); bijna(opMaat(m.boom, 1, m), TOP); bijna(opMaat(0, 1, m), Y0);
    for (let i = 0; i < 20; i++) assert.ok(pixels((i + 1) / 20, m) < pixels(i / 20, m), 'het beeld gaat alleen verder weg');
    const hoog = Y0 - opMaat(hn, 1, m); assert.ok(hoog > 1.5 && hoog < 8, `naast de boom is het water ${hoog.toFixed(1)} px hoog: nog net te zien, lang niet zo hoog als de boom`);
    assert.ok(opMaat(hn, 0, m) < (Y0 + TOP) / 2, 'bij de buisjes staat het water in de bovenste helft');
  }
});
test('letters in het beeld zijn minstens 14 px, getallen bij het water 19 px', () => {
  for (const t of [.4, .6, 1]) {
    const svg = beeld(t).svg, maten = [...svg.matchAll(/font-size="(\d+)"/g)].map(x => +x[1]);
    assert.ok(maten.length >= 6 && maten.every(x => x >= 14));
    for (const x of svg.matchAll(/data-(?:hoogte="[a-z]+"|tot|tekort) font-size="(\d+)"/g)) assert.equal(+x[1], 19);
  }
});
test('elke fase heeft één vaste zin, met alleen getallen uit het model', () => {
  for (const inst of VARIANTEN) {
    const m = model(inst), T = teksten(inst), g = grenzen(inst), hn = stijghoogte(m.nauw, m), hw = stijghoogte(m.wijd, m);
    assert.equal(T.length, FASEN); assert.equal(new Set(T).size, FASEN);
    const mag = [[String(m.nauw), String(m.wijd)], [cm(PAUZE[0] * hn)], [cm(hw)], [cm(hn)], [String(m.boom)], [meter(hn), meter(m.boom - hn)]];
    T.forEach((z, i) => {
      assert.ok(z.length > 60 && z.length < 190 && !/undefined|NaN/.test(z), z);
      assert.deepEqual(z.match(/\d+(,\d+)?/g), mag[i], `fase ${i}`);
      assert.equal(beeld(STIL[i], inst).tekst, z);
      /* de zin verandert niet binnen een fase: het bijschrift wordt alleen bij een nieuwe fase voorgelezen */
      const van = i ? g[i - 1] : 0, tot = i < FASEN - 1 ? g[i] : 1; for (const f of [0, .01, .5, .99]) assert.equal(beeld(van + (tot - van) * f, inst).tekst, z);
    });
    /* de zin is waar op zijn stilstaande beeld */
    assert.equal(cm(toestand(.2, inst).nauw), cm(PAUZE[0] * hn)); assert.equal(cm(toestand(.2, inst).wijd), cm(PAUZE[0] * hn));
    assert.ok(toestand(.4, inst).klaar.wijd && !toestand(.4, inst).klaar.nauw && toestand(.6, inst).klaar.nauw);
  }
});
test('het lab registreert de animatie en zet haar bij de stap Niet genoeg voor een boom', () => {
  assert.ok(bron('uitleghulp.js').includes("stijgAnimatie('stijghoogte');"));
  assert.ok(HULP['h-capillair'].snap.includes('<div data-uh-anim="stijghoogte"></div>'));
  assert.ok(bron('inhoud.js').includes("{ id: 'h-capillair', t: 'Niet genoeg voor een boom'"));
  /* de hulptekst noemt de boom van de animatie */
  assert.ok(HULP['h-capillair'].snap.includes('dertig meter') && STANDAARD.boom === 30);
});
