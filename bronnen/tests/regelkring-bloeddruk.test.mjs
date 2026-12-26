/* De regelkring van de bloeddruk (opstaan uit bed): het rekenmodel achter de animatie in de hulpknoppen (issue #2266), en elk getal in elk beeld. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { STANDAARD, FASEN, GRENS, ROUTE, staat, terugstroom, drukBij, receptor, bijsturen, op, onderweg, slagen, momenten, modeltijd, toestand, teksten, beeld, kpa, getal, heel, opRoute, opBalk, wijdte, klop } from '../../site/biologie/zenuwstelsel/regelkring-bloeddruk.js';
import { LEVELS } from '../../site/biologie/zenuwstelsel/vragen.js';

const bijna = (a, b, e = 1e-9) => assert.ok(Math.abs(a - b) < e, `${a} ≠ ${b}`);
const VARIANTEN = [
  undefined,                                          // zoals in Zenuwstelsel en reflexen, stap De regelkring
  { model: { zak: .2, slag: 70, norm: 13 } }          // een variant: er zakt minder bloed weg, andere hartslag en norm
];
const model = inst => ({ ...STANDAARD, ...(inst && inst.model) });
const STIL = Array.from({ length: FASEN }, (_, i) => i / (FASEN - 1));   // de beelden bij "minder beweging"
const TIJDEN = [...STIL, .01, .05, .09, .12, .15, .18, .25, .29, .33, .38, .45, .49, .53, .58, .62, .64, .7, .75, .78, .82, .84, .88, .93, .98];

test('in rust: de bloeddruk is de norm en niets verandert', () => {
  for (const inst of VARIANTEN) {
    const m = model(inst);
    for (const s of [-1, 0, .7, m.start]) {
      const S = op(s, m);
      assert.equal(S.druk, m.norm); assert.equal(S.staat, 0); assert.equal(S.terugstroom, 1); assert.equal(S.sturing, 0); assert.equal(S.aangekomen, 0);
      assert.equal(S.impulsen, m.impulsen); assert.equal(S.binnen, m.impulsen); assert.equal(S.hartslag, m.slag); assert.equal(S.weerstand, 1);
      assert.equal(S.ortho, m.ortho); assert.equal(S.para, m.para);
    }
  }
});
test('het model volgt zijn vergelijkingen: druk uit terugstroom, hartslag en weerstand; de hersenstam stuurt bij op wat binnenkomt', () => {
  for (const inst of VARIANTEN) {
    const m = model(inst), h = 1e-3;
    for (const s of [1, 2.3, 2.9, 3.5, 4.4, 5.7, 7.1, 9.3, 12.6]) {
      const S = op(s, m);
      bijna(S.druk, drukBij(terugstroom(s, m), S.aangekomen, m), 1e-6);
      bijna(S.druk, m.norm * S.terugstroom * (S.hartslag / m.slag) * S.weerstand, 1e-6);          // druk = wat het hart wegpompt × weerstand
      bijna(S.impulsen, receptor(S.druk, m)); bijna(S.impulsen / m.impulsen, S.druk / m.norm);       // de receptor volgt de druk
      bijna(S.binnen, op(s - m.heen, m).impulsen, 1e-9);                                             // de gevoelszenuw vertraagt
      bijna(S.aangekomen, op(s - m.terug, m).sturing, 1e-9);                                         // de zenuwen naar hart en vaten ook
      bijna((op(s + h, m).sturing - op(s - h, m).sturing) / (2 * h), bijsturen(S.binnen, m), 2e-3);  // bijsturen in verhouding tot het tekort
      assert.ok(S.ortho >= m.ortho && S.para <= m.para && S.para > 0, 'meer orthosympatisch, minder parasympatisch');
    }
  }
});
test('de volgorde van de kring: eerst daalt de druk, dan merkt de hersenstam het, dan pas reageren hart en vaten', () => {
  for (const inst of VARIANTEN) {
    const m = model(inst), M = momenten(m), laag = m.norm * (1 - m.zak);
    assert.deepEqual(M.slice(0, 4).map(x => +x.toFixed(6)), [0, m.start + m.opstaan, m.start + m.opstaan + m.heen, m.start + m.opstaan + m.heen + m.terug].map(x => +x.toFixed(6)));
    bijna(op(M[1], m).druk, laag, 1e-9); assert.equal(op(M[1], m).staat, 1);                         // je staat: de druk is gedaald, nog niets is bijgestuurd
    bijna(op(M[1], m).impulsen, m.impulsen * (1 - m.zak), 1e-9); assert.equal(op(M[1], m).hartslag, m.slag);
    assert.equal(op(m.start + m.heen, m).sturing, 0); assert.ok(op(m.start + m.heen + .2, m).sturing > 0);                 // de hersenstam merkt het na `heen`
    assert.equal(op(m.start + m.heen + m.terug, m).hartslag, m.slag); assert.ok(op(m.start + m.heen + m.terug + .2, m).hartslag > m.slag);   // het hart na `heen` + `terug`
    bijna(op(M[2], m).binnen, m.impulsen * (1 - m.zak), 1e-6);                                       // de lagere stroom impulsen is helemaal binnen
    bijna(op(M[2], m).druk, laag, 1e-9);                                                             // en de druk is nog steeds laag
    assert.ok(op(M[3], m).druk > laag + .1 && op(M[3], m).hartslag > m.slag && op(M[3], m).weerstand > 1);
  }
});
test('negatieve terugkoppeling: de druk zakt niet verder, schiet niet door en komt terug bij de norm', () => {
  for (const inst of VARIANTEN) {
    const m = model(inst), laag = m.norm * (1 - m.zak); let vorig = -Infinity;
    for (let s = 0; s <= m.eind + 1e-9; s += .02) {
      const d = op(s, m).druk; assert.ok(d >= laag - 1e-9 && d <= m.norm + .02, `s = ${s}: ${d}`);
      if (s >= m.start + m.opstaan) { assert.ok(d >= vorig - 1e-9, 'na het opstaan stijgt de druk alleen nog'); vorig = d; }
    }
    const E = op(m.eind, m);
    assert.equal(kpa(E.druk), kpa(m.norm)); assert.equal(getal(E.impulsen), getal(m.impulsen));
    bijna((E.hartslag / m.slag) * E.weerstand, 1 / (1 - m.zak), .005);          // hart en vaten maken samen precies goed wat er minder terugstroomt
    assert.ok(E.hartslag > m.slag * 1.1 && E.weerstand > 1.05 && E.staat === 1, 'het hart blijft sneller kloppen zolang je staat');
    assert.ok(op(m.tussen, m).druk > laag + .5 * (m.norm - laag) && op(m.tussen, m).druk < m.norm - .2, 'het tussenbeeld is duidelijk onderweg');
  }
  assert.throws(() => op(1, { ...STANDAARD, sterkte: 4 }), /niet rustig terug/);      // een instelling die doorschiet, wordt geweigerd
  assert.throws(() => op(1, { ...STANDAARD, sterkte: .2 }), /niet rustig terug/);     // en een die niet op tijd terug is ook
  assert.throws(() => op(1, { ...STANDAARD, zak: 0 }), /past niet/);
});
test('de standaardgetallen: de afgesproken beelden', () => {
  const S = momenten().map(s => op(s));
  assert.deepEqual(momenten(), [0, 2.6, 3.2, 3.8000000000000003, 8, 14]);
  assert.deepEqual(S.map(x => [kpa(x.druk), getal(x.impulsen), getal(x.binnen), heel(x.hartslag)]),
    [['12,0', '10', '10', '65'], ['9,0', '7,5', '10', '65'], ['9,0', '7,5', '7,5', '65'], ['9,2', '7,7', '7,5', '66'], ['11,6', '9,6', '9,5', '76'], ['12,0', '10', '10', '78']]);
});
test('het draaiboek: de film loopt alleen vooruit en elk stilstaand beeld is het moment van een eigen fase', () => {
  for (const inst of VARIANTEN) {
    const m = model(inst), M = momenten(m); let vorig = 0;
    assert.equal(GRENS.length, FASEN - 1);
    for (let i = 0; i <= 1000; i++) { const s = modeltijd(i / 1000, m); assert.ok(s >= vorig - 1e-12); vorig = s; }
    assert.deepEqual(STIL.map(t => toestand(t, inst).fase), [0, 1, 2, 3, 4, 5]);
    STIL.forEach((t, i) => {
      bijna(modeltijd(t, m), M[i], 1e-9);
      for (const d of [-.015, .015]) if (t + d >= 0 && t + d <= 1) { bijna(modeltijd(t + d, m), M[i], 1e-9); assert.equal(toestand(t + d, inst).fase, i); }   // rond het beeld staat de film stil
    });
    /* binnen fase k loopt de modeltijd van het vorige moment naar het moment van die fase */
    for (let k = 1; k < FASEN; k++) for (const f of [0, .3, .7, .999]) { const t = GRENS[k - 1] + ((k < FASEN - 1 ? GRENS[k] : 1) - GRENS[k - 1]) * f, s = modeltijd(t, m); assert.ok(s >= (k === 1 ? m.start : M[k - 1]) - 1e-9 && s <= M[k] + 1e-9, `fase ${k}`); }
    bijna(modeltijd(GRENS[0], m), m.start, 1e-9);     // fase 1 (je staat op) begint precies als het opstaan begint
  }
});
test('de impulsen: het aantal bolletjes volgt uit de frequentie, en minder impulsen geeft meer ruimte ertussen', () => {
  for (const inst of VARIANTEN) {
    const m = model(inst), M = momenten(m);
    for (const [baan, rust, duur] of [['gevoel', m.impulsen, m.heen], ['ortho', m.ortho, m.terug], ['para', m.para, m.terug]]) {
      for (const s of [0, .37, 1.9]) { const U = onderweg(baan, s, m); assert.ok(Math.abs(U.length - rust * duur) <= 1, `${baan} in rust`); for (let i = 1; i < U.length; i++) bijna(U[i - 1] - U[i], 1 / (rust * duur), 1e-6); }
      for (const s of [2.2, 3.1, 4.7, 9, m.eind]) { const U = onderweg(baan, s, m); for (const u of U) assert.ok(u >= 0 && u < 1); for (let i = 1; i < U.length; i++) assert.ok(U[i] < U[i - 1], 'van ver naar dichtbij, nooit twee op één plek'); }
    }
    const gat = (baan, s) => { const U = onderweg(baan, s, m); return (U[0] - U[U.length - 1]) / (U.length - 1); };
    bijna(gat('gevoel', M[2]) / gat('gevoel', 1), 1 / (1 - m.zak), .02);                  // bij een lagere druk: evenredig meer ruimte tussen de impulsen
    assert.ok(gat('ortho', m.eind) < gat('ortho', 1) * .75, 'aan het eind meer orthosympatische impulsen');
    assert.ok(gat('para', m.eind) > gat('para', 1) * 1.2, 'en minder parasympatische');
    /* een impuls loopt gelijkmatig door: even later is hij evenredig verder */
    const a = onderweg('gevoel', 1, m), b = onderweg('gevoel', 1.1, m); assert.ok(b.some(u => Math.abs(u - (a[a.length - 1] + .1 / m.heen)) < 1e-6));
  }
});
test('het hart klopt op de hartslag uit het model, en nooit sneller dan drie keer per seconde in de film', () => {
  const m = STANDAARD, duur = 40;
  bijna(slagen(m.start, m), m.start * m.slag / 60, 1e-9);
  bijna((slagen(13.9, m) - slagen(12.9, m)) * 60, op(13.4, m).hartslag, .2);
  for (let i = 0; i < 200; i++) { const t0 = i / 200, t1 = (i + 1) / 200; assert.ok((slagen(modeltijd(t1, m), m) - slagen(modeltijd(t0, m), m)) / ((t1 - t0) * duur) < 2.5, `t = ${t0}`); }
  assert.ok(klop(3) > klop(3.5) && klop(3.5) === 1 && klop(3) <= 1.2);
  assert.ok(wijdte(1) === 10 && wijdte(op(m.eind, m).weerstand) < 8 && wijdte(5) === 2, 'meer weerstand is een nauwer vat');
});
test('elk getal in elk beeld komt uit het model, in alle fasen en voor beide varianten', () => {
  for (const inst of VARIANTEN) for (const t of TIJDEN) {
    const m = model(inst), { svg, tekst } = beeld(t, inst), S = toestand(t, inst), D = op(modeltijd(t, m), m);
    assert.ok(svg.startsWith('<svg') && svg.endsWith('</svg>') && tekst && !/NaN|undefined/.test(svg));
    for (const k of ['druk', 'impulsen', 'binnen', 'hartslag', 'weerstand', 'staat']) assert.equal(S[k], D[k]);
    const gezien = Object.fromEntries([...svg.matchAll(/data-getal="([a-z]+)"[^>]*>([\d,]+)</g)].map(x => [x[1], x[2]]));
    assert.deepEqual(gezien, { druk: kpa(D.druk), impulsen: getal(D.impulsen), binnen: getal(D.binnen), hartslag: heel(D.hartslag) }, `t = ${t}`);
    /* er staat geen ander getal in het beeld (viewBox, maten en kleuren staan in attributen) */
    assert.deepEqual([...svg.matchAll(/>([^<]*\d[^<]*)</g)].map(x => x[1]).filter(x => !/^\d+(,\d)?$/.test(x)), []);
    /* het bolletje op het balkje staat op de plek van de druk; de norm staat rechts ervan of erop */
    const punt = +svg.match(/data-punt cx="([\d.]+)"/)[1], norm = +svg.match(/data-norm x1="([\d.]+)"/)[1];
    bijna(punt, opBalk(D.druk, m), .06); bijna(norm, opBalk(m.norm, m), .06); assert.ok(punt <= norm + .06 && punt >= 124 && norm <= 236);
    /* elke impuls ligt op zijn eigen zenuw, en het zijn er precies zoveel als het model zegt */
    for (const baan of ['gevoel', 'ortho', 'para']) {
      const P = [...svg.matchAll(new RegExp(`data-impuls="${baan}" cx="([\\d.]+)" cy="([\\d.]+)"`, 'g'))].map(x => [+x[1], +x[2]]), U = onderweg(baan, S.s, m), [a, b, c] = ROUTE[baan];
      assert.equal(P.length, U.length);
      P.forEach(([x, y], i) => {
        const [px, py] = opRoute(baan, U[i]); bijna(x, px, .06); bijna(y, py, .06);
        const op1 = Math.abs(x - a[0]) < .06 && y >= Math.min(a[1], b[1]) - .06 && y <= Math.max(a[1], b[1]) + .06 || Math.abs(y - a[1]) < .06 && x >= Math.min(a[0], b[0]) - .06 && x <= Math.max(a[0], b[0]) + .06;
        const op2 = Math.abs(x - c[0]) < .06 && y >= Math.min(b[1], c[1]) - .06 && y <= Math.max(b[1], c[1]) + .06 || Math.abs(y - c[1]) < .06 && x >= Math.min(b[0], c[0]) - .06 && x <= Math.max(b[0], c[0]) + .06;
        assert.ok(op1 || op2, `${baan}: een impuls ligt naast de zenuw`);
      });
    }
    /* de persoon, het vat en de titel volgen dezelfde toestand */
    const stand = D.staat <= 0 ? 'ligt' : D.staat >= 1 ? 'staat' : 'op';
    assert.ok(svg.includes(`data-stand="${stand}"`) && svg.includes(`rotate(${(-90 * (1 - D.staat)).toFixed(1)} 180 140)`));
    assert.equal(svg.includes('data-zakt'), D.terugstroom < 1); assert.ok(svg.includes(`data-benen="${Math.round((1 - D.terugstroom) / m.zak * 100)}"`));
    bijna(+svg.match(/data-vat="([\d.]+)"/)[1], wijdte(D.weerstand), .06);
    /* het ingekleurde vak hoort bij de fase */
    const halte = (svg.match(/data-halte="([a-z]+)"/) || [])[1]; assert.equal(halte, [undefined, 'druk', 'receptor', 'stam', 'hart', 'druk'][S.fase]);
    for (const naam of ['bloeddruk in je hals', 'drukreceptor', 'hersenstam', 'hart en vaten', 'gevoelszenuw', 'orthosympatisch', 'parasympatisch']) assert.ok(svg.includes(`>${naam}<`));
  }
});
test('de kring sluit: elk stuk begint en eindigt op de rand van een vak', () => {
  const V = { druk: [110, 32, 140, 62], receptor: [250, 116, 96, 56], stam: [96, 212, 168, 56], hart: [14, 108, 96, 74] };
  const opRand = ([x, y], [vx, vy, w, h]) => ((x === vx || x === vx + w) && y > vy && y < vy + h) || ((y === vy || y === vy + h) && x > vx && x < vx + w);
  for (const [naam, van, naar] of [['rek', 'druk', 'receptor'], ['gevoel', 'receptor', 'stam'], ['ortho', 'stam', 'hart'], ['para', 'stam', 'hart'], ['gevolg', 'hart', 'druk']]) {
    const [a, b, c] = ROUTE[naam];
    assert.ok(opRand(a, V[van]), `${naam} begint op de rand van ${van}`); assert.ok(opRand(c, V[naar]), `${naam} eindigt op de rand van ${naar}`);
    assert.ok((a[0] === b[0] || a[1] === b[1]) && (b[0] === c[0] || b[1] === c[1]), `${naam} loopt recht met één bocht`);
    assert.deepEqual(opRoute(naam, 0), a); assert.deepEqual(opRoute(naam, 1), c);
  }
  const svg = beeld(.4).svg;
  for (const [k, [x, y, w, h]] of Object.entries(V)) assert.ok(svg.includes(`x="${x}" y="${y}" width="${w}" height="${h}" rx="9"`), k);
});
test('letters in het beeld zijn minstens 14 px, getallen 19 px', () => {
  const svg = beeld(.7).svg, maten = [...svg.matchAll(/font-size="(\d+)"/g)].map(x => +x[1]);
  assert.ok(maten.length >= 12 && maten.every(x => x >= 14)); for (const x of svg.matchAll(/data-getal="[a-z]+" font-size="(\d+)"/g)) assert.equal(+x[1], 19);
});
test('elke fase heeft één vaste zin, met alleen getallen uit het model', () => {
  for (const inst of VARIANTEN) {
    const m = model(inst), T = teksten(inst), S = momenten(m).map(s => op(s, m)); assert.equal(T.length, FASEN); assert.equal(new Set(T).size, FASEN);
    const mag = new Set(S.flatMap(x => [kpa(x.druk), getal(x.impulsen), heel(x.hartslag)]));
    T.forEach((z, i) => {
      assert.ok(z.length > 60 && z.length < 200 && !/undefined|NaN/.test(z), z);
      for (const x of z.match(/\d+(,\d+)?/g) || []) assert.ok(mag.has(x), `fase ${i}: ${x}`);
      assert.equal(beeld(STIL[i], inst).tekst, z);
      /* de zin verandert niet binnen een fase: het bijschrift wordt alleen bij een nieuwe fase voorgelezen */
      const van = i ? GRENS[i - 1] : 0, tot = i < FASEN - 1 ? GRENS[i] : 1; for (const f of [.01, .5, .99]) assert.equal(beeld(van + (tot - van) * f, inst).tekst, z);
    });
    assert.ok(T[0].includes(kpa(m.norm)) && T[1].includes(`van ${kpa(m.norm)} naar ${kpa(S[1].druk)} kPa`) && T[2].includes(`${getal(S[1].impulsen)} in plaats van ${getal(m.impulsen)}`));
    assert.ok(T[4].includes(kpa(S[4].druk)) && T[5].includes(`terug op ${kpa(m.norm)} kPa`) && T[5].includes(`${heel(S[5].hartslag)} in plaats van ${heel(m.slag)}`));
  }
});
test('eigen getallen: de animatie verklapt geen oefenvraag van het lab', () => {
  /* Alle vragen over de regelkring, het hart en het autonome zenuwstelsel, elk 40 keer getrokken (sommige kiezen een variant). */
  const tekst = v => JSON.stringify(v, (k, x) => k === 'scene' || k === 'naScene' ? undefined : x);
  const alle = LEVELS.flatMap(l => l.vragen || []).flatMap(v => typeof v === 'function' ? Array.from({ length: 40 }, () => v()) : [v]).map(tekst);
  const kring = alle.filter(z => /bloeddruk|drukreceptor|hartslag|klopt|zwervende/i.test(z));
  assert.ok(alle.length > 60 && kring.length >= 3, 'de vragen over de regelkring zijn gevonden');
  const S = momenten().map(s => op(s)), eigen = new Set(S.flatMap(x => [kpa(x.druk), getal(x.impulsen), getal(x.binnen), heel(x.hartslag)]));
  for (const z of kring) for (const g of z.match(/\d+(,\d+)?/g) || []) assert.ok(!eigen.has(g), `het getal ${g} staat ook in een oefenvraag: ${z.slice(0, 120)}`);
  /* geen enkele vraag rekent met een bloeddruk in kPa; komt die er ooit, dan moet deze test opnieuw bekeken worden */
  assert.ok(!alle.some(z => /\d\s*kPa/.test(z)));
  /* de animatie volgt de druk omlaag (opstaan); de oefenvraag over de kring gaat over een druk die stijgt */
  const bron = readFileSync(new URL('../../site/biologie/zenuwstelsel/vragen.js', import.meta.url), 'utf8');
  assert.ok(bron.includes('De bloeddruk stijgt plotseling.') && !/opstaan|staat op/i.test(bron));
});
