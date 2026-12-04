// Tests voor het model van Bindingen en roosters (site/scheikunde/bindingen/model.js)
// Draaien: node --test bronnen/tests/bindingen.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import * as M from '../../site/scheikunde/bindingen/model.js';

const zaad = s => () => (s = (s * 16807) % 2147483647) / 2147483647;
const dichtbij = (a, b, rel = 0.01) => assert.ok(Math.abs(a - b) <= Math.abs(b) * rel, `${a} ≉ ${b}`);
const buren = (deeltjes, i, max) => deeltjes.map((d, j) => j === i ? Infinity : M.afstand(d.p, deeltjes[i].p)).filter(x => x < max);

test('elke stof heeft een rooster met bekende deeltjes', () => {
  for (const s of M.STOFFEN) {
    const r = M.rooster(s.id);
    assert.ok(r && r.deeltjes.length > 10, s.id);
    for (const d of r.deeltjes) assert.ok(M.DEELTJES[d.t], `${s.id}: ${d.t}`);
    for (const [i, j] of r.bindingen) assert.ok(r.deeltjes[i] && r.deeltjes[j], s.id);
  }
});

test('metaalroosters: naaste buren op de juiste afstand en het juiste coördinatiegetal', () => {
  const cu = M.fcc(361.5, 2), fe = M.bcc(286.7, 2);
  const midCu = cu.findIndex(d => d.p.every(v => Math.abs(v - 361.5) < 1)), midFe = fe.findIndex(d => d.p.every(v => Math.abs(v - 286.7 * 1.5) < 1));
  const nCu = buren(cu, midCu, 260), nFe = buren(fe, midFe, 250);
  assert.equal(nCu.length, 12); nCu.forEach(x => dichtbij(x, 361.5 / Math.SQRT2, 1e-6));
  assert.equal(nFe.length, 8); nFe.forEach(x => dichtbij(x, 286.7 * Math.sqrt(3) / 2, 1e-6));
});

test('ionrooster: elk ion heeft zes buren met de tegengestelde lading', () => {
  const r = {deeltjes: M.steenzout(564, 4)}, d = 282;
  const binnen = r.deeltjes.map((x, i) => i).filter(i => r.deeltjes[i].p.every(v => v > 1 && v < 3 * d - 1));
  assert.ok(binnen.length >= 8);
  for (const i of binnen) {
    const nb = r.deeltjes.filter((x, j) => j !== i && Math.abs(M.afstand(x.p, r.deeltjes[i].p) - d) < 1);
    assert.equal(nb.length, 6); assert.ok(nb.every(x => x.t !== r.deeltjes[i].t));
  }
});

test('diamant: elke binding 154,5 pm, geen losse atomen, binnen-atomen hebben 4 buren', () => {
  const r = M.diamant(356.7);
  dichtbij(r.buur, 154.5, 0.002);
  const graad = r.deeltjes.map(() => 0); r.bindingen.forEach(([i, j]) => { graad[i]++; graad[j]++; });
  assert.ok(graad.every(g => g >= 1 && g <= 4)); assert.ok(graad.includes(4));
});

test('SiO₂: elk O zit aan precies twee Si, elk Si aan hoogstens vier O', () => {
  const r = M.cristobaliet(), graad = r.deeltjes.map(() => 0);
  r.bindingen.forEach(([i, j]) => { graad[i]++; graad[j]++; assert.notEqual(r.deeltjes[i].t, r.deeltjes[j].t); });
  r.deeltjes.forEach((d, i) => d.t === 'o' ? assert.equal(graad[i], 2) : assert.ok(graad[i] >= 1 && graad[i] <= 4));
});

test('ijs volgt de ijsregels: 2 H per O, H dichtbij één O, waterstofbrug naar een ander O', () => {
  const r = M.ijs(), hPerO = new Map();
  for (const [o, h] of r.bindingen) {
    assert.equal(r.deeltjes[o].t, 'o'); assert.equal(r.deeltjes[h].t, 'h');
    dichtbij(M.afstand(r.deeltjes[o].p, r.deeltjes[h].p), 96, 1e-6); hPerO.set(o, (hPerO.get(o) || 0) + 1);
  }
  for (const [i, d] of r.deeltjes.entries()) if (d.t === 'o') assert.equal(hPerO.get(i), 2, 'O ' + i);
  const hAlInBrug = new Set();
  for (const [h, o] of r.hbrug) {
    assert.equal(r.deeltjes[h].t, 'h'); assert.equal(r.deeltjes[o].t, 'o');
    assert.ok(!hAlInBrug.has(h)); hAlInBrug.add(h);
    const eigen = r.bindingen.find(([, x]) => x === h)[0]; assert.notEqual(eigen, o);
    dichtbij(M.afstand(r.deeltjes[h].p, r.deeltjes[o].p) + 96, 635 * Math.sqrt(3) / 4, 1e-6);   // O–H···O op één lijn
  }
});

test('molecuulroosters: I–I 266 pm, C=O 116 pm, moleculen niet in elkaar', () => {
  const i2 = M.molecuulrooster('i2'), co2 = M.molecuulrooster('co2');
  i2.bindingen.forEach(([a, b]) => dichtbij(M.afstand(i2.deeltjes[a].p, i2.deeltjes[b].p), 266, 1e-6));
  co2.bindingen.forEach(([a, b]) => dichtbij(M.afstand(co2.deeltjes[a].p, co2.deeltjes[b].p), 116, 1e-6));
  for (const r of [i2, co2]) {
    const gebonden = new Set(r.bindingen.map(([a, b]) => a + ',' + b));
    for (let a = 0; a < r.deeltjes.length; a++) for (let b = a + 1; b < r.deeltjes.length; b++)
      if (!gebonden.has(a + ',' + b) && !gebonden.has(b + ',' + a) && !(r === co2 && r.bindingen.some(([c, x]) => r.bindingen.some(([c2, y]) => c === c2 && ((x === a && y === b) || (x === b && y === a))))))
        assert.ok(M.afstand(r.deeltjes[a].p, r.deeltjes[b].p) > 150, `te dicht: ${a} ${b}`);
  }
});

test('dichtheid uit de eenheidscel klopt met tabelwaarden (g/cm³)', () => {
  const tabel = {Cu: 8.96, Al: 2.70, Ag: 10.49, Au: 19.3, Fe: 7.87, Na: 0.97, NaCl: 2.16, MgO: 3.58};
  for (const d of M.DICHT) dichtbij(M.dichtheid(d), tabel[d.f], 0.01);
});

test('eenheidscellen: Z en coördinatiegetal', () => {
  const z = Object.fromEntries(M.CELLEN.map(c => [c.vb, [c.Z, c.CN]]));
  assert.deepEqual(z.koper, [4, 12]); assert.deepEqual(z.ijzer, [2, 8]); assert.deepEqual(z.NaCl, [4, 6]); assert.deepEqual(z.polonium, [1, 6]);
  // Z van fcc nagerekend door te tellen in één cel (hoek ⅛, ribbe ¼, vlak ½)
  const a = 100, cel = M.fcc(a, 1);
  const w = d => d.p.filter(v => v < 1e-9 || v > a - 1e-9).length, gewicht = d => 1 / 2 ** w(d);
  dichtbij(cel.reduce((s, d) => s + gewicht(d), 0), 4, 1e-12);
});

test('soort stof uit de formule', () => {
  const s = Object.fromEntries(M.FORMULES);
  assert.equal(s['Fe'], 'metaal'); assert.equal(s['NaCl'], 'zout'); assert.equal(s['NH₄Cl'], 'zout'); assert.equal(s['H₂O'], 'moleculaire stof'); assert.equal(s['S₈'], 'moleculaire stof');
  const METAAL = /^(Fe|Cu|Al|Na|Mg|Zn|Ag|K|Ca|Ba)/;
  for (const [f, soort] of M.FORMULES) {
    const symbolen = f.replace(/[₀-₉]/g, '').match(/[A-Z][a-z]?/g), metaal = symbolen.filter(x => METAAL.test(x)).length;
    const verwacht = f === 'NH₄Cl' ? 'zout' : metaal === symbolen.length ? 'metaal' : metaal ? 'zout' : 'moleculaire stof';
    assert.equal(soort, verwacht, f);
  }
});

test('waterstofbruggen: alleen bij een H aan O of N', () => {
  const wel = new Set(['water', 'ammoniak', 'methanol', 'ethanol', 'azijnzuur', 'methylamine', 'glucose']);
  for (const [naam, , ja] of M.HBRUG) assert.equal(ja, wel.has(naam), naam);
});

test('vergelijkingen: de genoemde stof heeft echt het hoogste punt', () => {
  for (let s = 1; s < 200; s++) {
    const g = M.genVergelijk(zaad(s));
    assert.equal(g.hoger, g.VA > g.VB ? g.A : g.B); assert.notEqual(g.VA, g.VB);
    assert.ok(g.redenen.includes(g.reden)); assert.equal(new Set(g.redenen).size, g.redenen.length);
  }
});

test('processen: juiste binding en de vergelijking staat bij de opties', () => {
  for (const p of M.PROCESSEN) {
    if (/smelt|sublim|verdampt|lost op/.test(p.t) && !/zout|chloride|Koper/i.test(p.t)) assert.equal(p.goed, 1, p.t);
    if (/elektrolyse|verbrandt/.test(p.t)) assert.equal(p.goed, 0, p.t);
    if (/zout|chloride/i.test(p.t)) assert.equal(p.goed, 3, p.t);
  }
  for (let s = 1; s < 100; s++) { const g = M.genVerbreken(zaad(s)); assert.ok(g.vglOpties.includes(g.vgl)); assert.equal(new Set(g.vglOpties).size, 3); }
});

test('roosterenergie: precies één zout is het sterkst; MgO sterker dan NaCl', () => {
  assert.ok(M.sterkte(['MgO', 'Mg²⁺', 'O²⁻']) > 3 * M.sterkte(['NaCl', 'Na⁺', 'Cl⁻']));
  assert.ok(M.sterkte(['LiF', 'Li⁺', 'F⁻']) > M.sterkte(['KBr', 'K⁺', 'Br⁻']));
  for (let s = 1; s < 200; s++) {
    const g = M.genRooster(zaad(s)), st = g.keus.map(M.sterkte);
    assert.equal(st.indexOf(Math.max(...st)), g.goed); assert.equal(new Set(g.keus.map(z => z[0])).size, 3);
  }
});

test('alle generatoren geven een geldige vraag', () => {
  const gens = [M.genSoort, M.genWelkeBinding, M.genHbrug, M.genVergelijk, M.genEigenschap, M.genVerbreken, M.genCel, M.genDichtheid, M.genRooster];
  for (const gen of gens) for (let s = 1; s < 60; s++) { const g = gen(zaad(s)); assert.ok(g.soort && g.label, gen.name); }
  for (let s = 1; s < 60; s++) { const g = M.genWelkeBinding(zaad(s)); assert.ok(g.opties.includes(g.goed)); }
});

test('getallen lezen met komma en macht van tien', () => {
  assert.equal(M.leesGetal('8,94'), 8.94); assert.equal(M.leesGetal('4,72e-23'), 4.72e-23); assert.equal(M.leesGetal('4,72 × 10^-23'), 4.72e-23);
  assert.ok(Number.isNaN(M.leesGetal('acht'))); assert.ok(M.isGoed(2.17, 2.16)); assert.ok(!M.isGoed(2.3, 2.16));
});

/* ---------- polariteit en ruimtelijke bouw (vwo) ---------- */
test('elektronegativiteit en bindingstype volgens de vuistregel', () => {
  assert.equal(M.dEN('h', 'o'), 1.4); assert.equal(M.dEN('c', 'h'), 0.4); assert.equal(M.dEN('n', 'c'), 0.5);
  assert.equal(M.bindingType('c', 'h'), 'apolaire atoombinding');      // grens 0,4 hoort bij apolair
  assert.equal(M.bindingType('h', 'cla'), 'polaire atoombinding');
  assert.equal(M.bindingType('h', 'f'), 'polaire atoombinding');       // twee niet-metalen: nooit een ionbinding
  assert.equal(M.bindingType('na', 'cla'), 'ionbinding');
  for (const [a, b] of M.PAREN) assert.ok(M.EN[a] && M.EN[b] && M.SYMBOOL[a] && M.SYMBOOL[b], a + b);
});

test('omringingsgetal en vrije paren kloppen met de valentie-elektronen', () => {
  for (const m of M.MOLECULEN) {
    assert.equal(M.vrijeParenUit(m), m.vp, m.f);
    assert.ok([2, 3, 4].includes(M.omringingsgetal(m)), m.f);
  }
  const bouw = id => M.BOUW[M.omringingsgetal(M.mol(id))];
  assert.equal(bouw('co2m'), 'lineair'); assert.equal(bouw('hcn'), 'lineair'); assert.equal(bouw('bf3'), 'vlakke driehoek');
  assert.equal(bouw('so2'), 'vlakke driehoek'); assert.equal(bouw('h2o'), 'tetraëder'); assert.equal(bouw('nh3'), 'tetraëder');
});

test('ruimtelijke richtingen: eenheidsvectoren met de ideale hoeken', () => {
  const hoek = (a, b) => Math.acos(a.reduce((s, x, k) => s + x * b[k], 0)) * 180 / Math.PI;
  for (const [n, h] of [[2, 180], [3, 120], [4, 109.47]]) {
    const r = M.RICHTINGEN[n];
    r.forEach(v => dichtbij(Math.hypot(...v), 1, 1e-9));
    for (let i = 0; i < r.length; i++) for (let j = i + 1; j < r.length; j++) dichtbij(hoek(r[i], r[j]), h, 1e-3);
  }
});

test('dipoolmoleculen: polaire bindingen én een niet-symmetrische bouw', () => {
  const dip = id => M.polariteit(M.mol(id)).dipool;
  for (const id of ['h2o', 'nh3', 'hcn', 'ch2o', 'so2', 'chcl3', 'pcl3', 'of2']) assert.equal(dip(id), true, id);
  for (const id of ['co2m', 'bf3', 'so3', 'ccl4', 'ch4', 'sih4', 'cs2']) assert.equal(dip(id), false, id);
  // polair maar geen dipool
  for (const id of ['co2m', 'bf3', 'ccl4']) assert.equal(M.polariteit(M.mol(id)).polaireBindingen, true, id);
});

test('3D-molecuul: bindingslengtes, δ− op het atoom met de grootste EN, dipool van δ+ naar δ−', () => {
  for (const m of M.MOLECULEN) {
    const r = M.molecuul(m.id);
    r.bindingen.forEach(([i, j], k) => dichtbij(M.afstand(r.deeltjes[i].p, r.deeltjes[j].p), m.lig[k][1], 1e-9));
    assert.equal(r.vrijeParen.length, m.vp);
    m.lig.forEach(([t], k) => {
      const l = r.ladingen[k + 1];
      if (M.bindingType(m.c, t) === 'apolaire atoombinding') assert.equal(l, 0);
      else assert.equal(l, M.EN[t] > M.EN[m.c] ? -1 : 1, m.f + t);
    });
    if (r.dipool) {
      // de pijl wijst naar de kant met de meeste δ−: som van lading × positie ligt tegen de pijl in
      const zw = [0, 1, 2].map(q => r.deeltjes.reduce((s, d, i) => s + r.ladingen[i] * d.p[q], 0));
      assert.ok(zw.reduce((s, x, q) => s + x * r.dipool[q], 0) < 0, m.f);
    }
  }
});

test('vraaggeneratoren polariteit en bouw', () => {
  for (let s = 1; s < 100; s++) {
    const p = M.genPolair(zaad(s)); assert.equal(p.d, M.dEN(p.a, p.b));
    if (p.type === 'polaire atoombinding') assert.equal(M.EN[p.negatief], Math.max(M.EN[p.a], M.EN[p.b])); else assert.equal(p.negatief, null);
    const b = M.genBouw(zaad(s)); assert.equal(b.n, b.m.lig.length + b.m.vp);
    const d = M.genDipool(zaad(s)); assert.ok(!d.dipool || d.polaire);
  }
});

/* ---------- lewisstructuren en formele lading (vwo) ---------- */
const best = id => M.stabielste(M.lewis(id));
test('valentie-elektronen tellen, met de lading van het deeltje', () => {
  const v = id => M.valentieTotaal(M.lewis(id));
  assert.equal(v('l-h2o'), 8); assert.equal(v('l-co2'), 16); assert.equal(v('l-oh'), 8); assert.equal(v('l-nh4'), 8);
  assert.equal(v('l-co3'), 24); assert.equal(v('l-scn'), 16); assert.equal(v('l-hno3'), 24);
});

test('elk deeltje heeft minstens één structuur met oktet; formele ladingen tellen op tot de lading', () => {
  for (const d of M.LEWIS) {
    const b = M.stabielste(d); assert.ok(b.length >= 1, d.f);
    for (const s of M.alleStructuren(d)) {
      const c = M.lewisCheck(d, s.ord, s.lp);
      assert.ok(c.geldig, d.f); assert.equal(c.somFc, d.lading, d.f);
      d.atomen.forEach(([t], i) => assert.equal(c.fc[i], M.VAL[t] - 2 * s.lp[i] - c.som[i]));
    }
  }
});

test('stabielste structuren zoals in de leerstof', () => {
  const ord = id => best(id)[0].ord, fc = id => best(id)[0].fc;
  assert.deepEqual(ord('l-co2'), [2, 2]); assert.deepEqual(fc('l-co2'), [0, 0, 0]);
  assert.deepEqual(ord('l-hcn'), [1, 3]); assert.deepEqual(ord('l-n2'), [3]);
  assert.deepEqual(fc('l-oh'), [-1, 0]);                                   // O heeft 7 elektronen: 6 − 7 = −1
  assert.deepEqual(ord('l-co'), [3]); assert.deepEqual(fc('l-co'), [-1, 1]); // C⁻≡O⁺
  assert.deepEqual(fc('l-scn'), [0, 0, -1]);                               // minlading op N (EN 3,0), niet op S
  assert.deepEqual(fc('l-ch2n2'), [0, 0, 0, 1, -1]);                       // H₂C=N⁺=N⁻
  assert.deepEqual(fc('l-nh4'), [1, 0, 0, 0, 0]);
});

test('mesomerie: meer even stabiele grensstructuren', () => {
  assert.equal(best('l-o3').length, 2); assert.equal(best('l-no2').length, 2); assert.equal(best('l-co3').length, 3);
  assert.equal(best('l-ch3coo').length, 2); assert.equal(best('l-hno3').length, 2);
  assert.equal(best('l-scn').length, 1); assert.equal(best('l-co2').length, 1);
});

test('lewisCheck herkent fouten: te veel of te weinig elektronen, geen oktet, niet de stabielste', () => {
  const d = M.lewis('l-co2');
  assert.equal(M.lewisCheck(d, [1, 1], [0, 0, 0]).geldig, false);           // te weinig elektronen
  const c = M.lewisCheck(d, [1, 1], [3, 2, 3]); assert.equal(c.geplaatst, 20); assert.equal(c.geldig, false);
  const drie = M.lewisCheck(d, [1, 3], [3, 0, 1]); assert.equal(drie.geldig, true);   // O⁻–C≡O⁺: geldig maar niet stabielst
  assert.equal(M.isStabielst(d, drie.fc), false); assert.equal(M.isStabielst(d, [0, 0, 0]), true);
});

test('generatoren lewis', () => {
  for (let s = 1; s < 120; s++) {
    const v = M.genValentie(zaad(s)); assert.equal(v.antwoord, M.valentieTotaal(v.d));
    const f = M.genFormeel(zaad(s)); assert.notEqual(f.d.atomen[f.i][0], 'h'); assert.equal(f.antwoord, f.s.fc[f.i]);
    const g = M.genGrens(zaad(s)), goed = g.goed ? g.B : g.A, fout = g.goed ? g.A : g.B;
    assert.ok(M.isStabielst(g.d, goed.fc)); assert.ok(!M.isStabielst(g.d, fout.fc));
  }
});
