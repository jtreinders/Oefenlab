// Snelle modeltests voor het Elektromotorlab: node --test bronnen/elektromotorlab/tests/model.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import * as M from '../../../site/techniek/elektromotorlab/model.js';

test('rechterhandregel: F = I × B', () => {
  assert.equal(M.lorentz('uit', 'rechts'), 'omhoog');   // ⊙ in een veld naar rechts: omhoog
  assert.equal(M.lorentz('in', 'rechts'), 'omlaag');
  assert.equal(M.lorentz('rechts', 'in'), 'omhoog');
  assert.equal(M.lorentz('links', 'in'), 'omlaag');
  assert.equal(M.lorentz('omhoog', 'uit'), 'rechts');
  assert.equal(M.lorentz('rechts', 'rechts'), null);     // evenwijdig: geen kracht
  for (const I of Object.keys(M.RICHTING)) for (const B of Object.keys(M.RICHTING)) {
    const F = M.lorentz(I, B); if (!F) continue;
    assert.equal(M.lorentz(M.TEGEN[I], B), M.TEGEN[F], 'stroom omdraaien draait F om');
    assert.equal(M.lorentz(I, M.TEGEN[B]), M.TEGEN[F], 'veld omdraaien draait F om');
  }
});

const draai = (p, tijd = 0.3, a = 0.3) => {
  const s = {a, w: 0, I: 0, T: 20};
  for (let t = 0; t < tijd; t += 2.5e-5) M.dcStap(s, p, 2.5e-5);
  return s;
};
const basis = {U: 6, pol: 1, mag: 1, last: 0, commutator: true};

test('gelijkstroommotor: draairichting, ompolen en magneet omdraaien', () => {
  assert.ok(draai(basis).w < 0, 'met de klok mee');
  assert.ok(draai({...basis, pol: -1}).w > 0, 'ompolen: andersom');
  assert.ok(draai({...basis, mag: -1}).w > 0, 'magneet om: andersom');
  assert.ok(draai({...basis, pol: -1, mag: -1}).w < 0, 'beide om: weer met de klok mee');
});

test('gelijkstroommotor: toerental, stroom en belasting', () => {
  const leeg = draai(basis), zwaar = draai({...basis, last: 0.018});
  assert.ok(M.omwPerMin(leeg.w) > 3000 && M.omwPerMin(leeg.w) < 6000);
  assert.ok(Math.abs(zwaar.w) < Math.abs(leeg.w), 'belast: langzamer');
  const gem = p => { const s = draai(p); let I = 0, n = 0; for (let t = 0; t < 0.05; t += 2.5e-5) { M.dcStap(s, p, 2.5e-5); I += s.I; n++; } return I / n; };
  assert.ok(gem({...basis, last: 0.018}) > gem(basis) * 1.5, 'belast: meer stroom');
  const vast = draai({...basis, vast: true}, 0.01);
  assert.ok(Math.abs(vast.I - 6 / M.DC.R) < 1e-9, 'vastgelopen: I = U / R');
  assert.equal(draai({...basis, open: true}).I, 0, 'onderbroken: geen stroom');
  assert.ok(M.omwPerMin(draai({...basis, U: 12}).w) > 1.6 * M.omwPerMin(leeg.w), 'meer spanning: sneller');
});

test('dode punt en motor zonder commutator', () => {
  const dood = draai(basis, 0.1, Math.PI / 2);
  assert.equal(dood.w, 0, 'in het dode punt start hij niet');
  const zonder = draai({...basis, commutator: false}, 2);
  assert.ok(Math.abs(Math.cos(zonder.a)) < 0.1, 'zonder commutator komt hij tot rust in het dode punt');
});

test('borstelloze motor draait beide kanten op', () => {
  for (const dir of [1, -1]) {
    const s = {a: 0, w: 0};
    for (let t = 0; t < 0.3; t += 2.5e-5) M.bldcStap(s, {U: 6, dir}, 2.5e-5);
    assert.equal(Math.sign(s.w), dir);
    assert.ok(M.omwPerMin(s.w) > 2000);
  }
});

test('draaistroommotor: slip, lijnonderbreking, ster en driehoek', () => {
  const loop = (p, w = 0, t = 2) => { const s = {w}; for (let x = 0; x < t; x += 1e-3) M.dsStap(s, p, 1e-3); return s; };
  const n = loop({dir: 1, fasen: 3, u: 1, last: 1});
  assert.ok(n.slip > 0.02 && n.slip < 0.12, 'nominale slip enkele procenten');
  assert.ok(loop({dir: -1, fasen: 3, u: 1, last: 0.5}).w < 0, 'fasen gewisseld: andersom');
  assert.equal(loop({dir: 1, fasen: 2, u: 1, last: 0.3}).w, 0, 'twee fasen: start niet');
  assert.ok(loop({dir: 1, fasen: 2, u: 1, last: 0.3}, 0.95).w > 0.8, 'twee fasen: draaiend loopt hij door');
  assert.ok(Math.abs(M.wikkelSpanning(400, 'ster') - 230.9) < 0.1);
  assert.equal(M.juisteSchakeling([230, 400], 400), 'ster');
  assert.equal(M.juisteSchakeling([400, 690], 400), 'driehoek');
  assert.ok(M.dsStroom(1) > 5 && M.dsStroom(1) < 7, 'aanloopstroom 5 tot 7 keer nominaal');
  assert.ok(M.dsStroom(0.02, Math.sqrt(3)) > 3, 'te hoge spanning: veel te veel stroom');
});

test('vragen zijn intern consistent', () => {
  let s = 7;
  const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let level = 1; level <= 7; level++) for (let i = 0; i < 80; i++) {
    const v = M.maakVraag(level, r);
    assert.ok(v.ask && v.big && v.stappen.length > 0, `level ${level}`);
    for (const st of v.stappen) {
      if (st.keuze) { assert.ok(st.keuze.includes(st.antwoord), `keuze ${level}: ${v.big}`); assert.equal(new Set(st.keuze).size, st.keuze.length, 'geen dubbele keuzes'); }
      else { assert.ok(Number.isFinite(st.antwoord)); assert.ok(M.klopt(String(Math.round(st.antwoord * 100) / 100).replace('.', ','), st.antwoord), `afgerond antwoord klopt (${st.antwoord})`); }
    }
    if (v.soort === 'regel') assert.equal(M.lorentz(v.regel.I, v.regel.B), v.regel.F);
  }
});

// Bronregel-controle (de schermcode heeft een DOM nodig): een nieuwe ronde begint zonder oude score.
test('score wordt gewist bij een nieuwe ronde (ook na Stoppen)', async () => {
  const {readFileSync} = await import('node:fs');
  const src = readFileSync(new URL('../../../site/techniek/elektromotorlab/app.js', import.meta.url), 'utf8');
  const start = src.match(/function startRonde\([^)]*\)\s*\{[^\n]*\}/);
  assert.ok(start, 'startRonde gevonden');
  assert.match(start[0], /\$\('#score'\)\.textContent\s*=\s*''/, 'startRonde wist #score');
});

test('polen heten N en Z (zoals in Magnetisme), niet S', async () => {
  const {readFileSync} = await import('node:fs');
  for (const f of ['app.js', 'model.js', 'index.html']) {
    const src = readFileSync(new URL('../../../site/techniek/elektromotorlab/' + f, import.meta.url), 'utf8');
    assert.doesNotMatch(src, /'S'|>S<|N naar S|KLEUR\.S\b/, f);
  }
});

test('de gelijkstroomproef meet meer gemiddelde stroom bij meer last', async () => {
  const {dcBelastingsproef} = await import('../../../site/techniek/elektromotorlab/model.js');
  const licht = dcBelastingsproef(6, .003).stand;
  const zwaar = dcBelastingsproef(6, .012).stand;
  assert.ok(zwaar.Igem > licht.Igem);
  assert.ok(Math.abs(zwaar.wgem) < Math.abs(licht.wgem));
  assert.deepEqual(dcBelastingsproef(6, .012).stand, zwaar);
});

test('zuidpool heeft dezelfde groene kleur als in Magnetisme', async () => {
  const {readFileSync} = await import('node:fs');
  const lees = f => readFileSync(new URL('../../../site/' + f, import.meta.url), 'utf8');
  const groen = lees('natuurkunde/magnetismelab/index.html').match(/GROEN='(#[0-9a-f]{6})'/)[1];
  assert.equal(lees('techniek/elektromotorlab/app.js').match(/\bZ: '(#[0-9a-f]{6})'/)[1], groen);
});

test('NaSk-route: tegel, terug-link en niveaus 2 tot en met 4', async () => {
  const {readFileSync} = await import('node:fs');
  const lees = f => readFileSync(new URL('../../../site/' + f, import.meta.url), 'utf8');
  assert.match(lees('onderdelen.js'), /vak: "natuurkunde"[^}]*bestand: "techniek\/elektromotorlab\/\?route=nask"/);
  assert.match(lees('techniek/elektromotorlab/index.html'), /get\('route'\) === 'nask'\) document\.body\.dataset\.terug = 'natuurkunde'/);
  assert.match(lees('techniek/elektromotorlab/app.js'), /NASK \? LEVELS\.filter\(l => \[2, 3, 4\]\.includes\(l\.id\)\) : LEVELS/);
  // De vragen op de route gaan alleen over de gelijkstroommotor.
  for (const level of [2, 3, 4]) for (let i = 0; i < 300; i++)
    assert.doesNotMatch(JSON.stringify(M.maakVraag(level)), /borstelloze|draaistroom|draaiveld|driehoek/i);
});
