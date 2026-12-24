// Snelle modeltests voor het Spectrumlab: node --test bronnen/spectrumlab/tests/model.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import * as M from '../../../site/natuurkunde/spectrumlab/model.js';

const dichtbij = (a, b, rel = 0.005) => assert.ok(Math.abs(a - b) <= rel * Math.abs(b), `${a} ≉ ${b}`);

test('bekende waterstoflijnen', () => {
  dichtbij(M.overgang(3, 2).nm, 656.3);   // H-alfa
  dichtbij(M.overgang(4, 2).nm, 486.1);   // H-bèta
  dichtbij(M.overgang(2, 1).nm, 121.6);   // Lyman-alfa
  dichtbij(M.overgang(4, 3).nm, 1875);    // Paschen-alfa
  assert.equal(M.overgang(3, 2).reeks, 'Balmer');
  assert.equal(M.overgang(3, 2).gebied, 'zichtbaar');
  assert.equal(M.overgang(2, 1).gebied, 'uv');
});

test('emissie en absorptie geven dezelfde lijn', () => {
  const e = M.overgang(5, 2), a = M.overgang(2, 5);
  assert.equal(e.soort, 'emissie');
  assert.equal(a.soort, 'absorptie');
  dichtbij(a.nm, e.nm, 1e-9);
  assert.ok(e.dEeV > 0 && a.dEeV > 0);
});

test('alle lijnen: 15 overgangen tot n = 6, E = h·f en c = λ·f', () => {
  const l = M.alleLijnen();
  assert.equal(l.length, 15);
  for (const o of l) {
    dichtbij(o.dEJ, M.H * o.f, 1e-3);
    dichtbij(o.lambda * o.f, M.C, 1e-9);
  }
});

test('leesGetal accepteert schrijfwijzen van leerlingen', () => {
  dichtbij(M.leesGetal('4,57e14'), 4.57e14, 1e-9);
  dichtbij(M.leesGetal('4,57 × 10^14'), 4.57e14, 1e-9);
  dichtbij(M.leesGetal('3,03·10⁻¹⁹'), 3.03e-19, 1e-9);
  dichtbij(M.leesGetal('656'), 656, 1e-9);
  assert.ok(Number.isNaN(M.leesGetal('abc')));
});

test('vragen zijn intern consistent op beide niveaus', () => {
  let s = 1;
  const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (const niveau of ['vwo', 'hbo']) {
    for (const level of [1, 2, 3, 4, 5, 6, ...(niveau === 'hbo' ? [7] : [])]) {
      for (let i = 0; i < 40; i++) {
        const v = M.maakVraag(level, r, niveau);
        assert.ok(v.ask && v.big, `level ${level} heeft tekst`);
        assert.ok(v.stappen.length > 0);
        for (const st of v.stappen) {
          if (st.keuze) assert.ok(st.keuze.includes(st.antwoord), `juiste keuze staat erbij (level ${level})`);
          else { assert.ok(Number.isFinite(st.antwoord), `getal (level ${level})`); assert.ok(M.klopt(String(st.antwoord).replace('.', ','), st.antwoord)); }
        }
      }
    }
  }
});

test('gemeten spectra (#846): zichtbaar, oplopend en waterstof past bij Bohr', async () => {
  const M = await import('../../../site/natuurkunde/spectrumlab/model.js');
  for (const [s, g] of Object.entries(M.GEMETEN)) {
    const nm = g.lijnen.map(l => l[0]);
    assert.ok(nm.every(x => x >= 380 && x <= 750), s);
    assert.deepEqual(nm, [...nm].sort((a, b) => a - b), s);
    assert.ok(g.lijnen.every(l => l[1] >= 1 && l[1] <= 10), s);
  }
  const bohr = M.bohrZichtbaar().sort((a, b) => a - b), gemeten = M.GEMETEN.H.lijnen.map(l => l[0]);
  assert.equal(bohr.length, gemeten.length);
  bohr.forEach((b, i) => assert.ok(Math.abs(b - gemeten[i]) < 0.3, `${b} tegen ${gemeten[i]}`));
  assert.ok(M.GEMETEN.Na.lijnen.some(l => l[0] === 589.0) && M.GEMETEN.Na.lijnen.some(l => l[0] === 589.6));
});

test('onderdeel 8 (gemeten spectra): elke vraag heeft precies één goed antwoord', async () => {
  const M = await import('../../../site/natuurkunde/spectrumlab/model.js');
  for (let i = 0; i < 300; i++) {
    const q = M.maakVraag(8);
    for (const s of q.stappen) { assert.ok(s.keuze.includes(s.antwoord)); assert.equal(new Set(s.keuze).size, s.keuze.length); }
    if (q.gemeten?.onbekend) { assert.ok(q.gemeten.opties.includes(q.gemeten.onbekend)); assert.equal(q.gemeten.opties.length, 4); }
  }
  const soorten = new Set(); for (let i = 0; i < 400; i++) soorten.add(M.maakVraag(6).level);
  assert.ok(soorten.has(8));
});

// Bronregel-controle (de schermcode heeft een DOM nodig): een nieuwe ronde begint zonder oude score.
test('score wordt gewist bij een nieuwe ronde (ook na Stoppen)', async () => {
  const {readFileSync} = await import('node:fs');
  const src = readFileSync(new URL('../../../site/natuurkunde/spectrumlab/app.js', import.meta.url), 'utf8');
  const start = src.match(/function startRonde\([^)]*\)\s*\{[^\n]*\}/);
  assert.ok(start, 'startRonde gevonden');
  assert.match(start[0], /\$\('#score'\)\.textContent\s*=\s*''/, 'startRonde wist #score');
});

test('naam zonder lab, en geen dubbele minteken-hint', async () => {
  const {readFileSync} = await import('node:fs');
  const html = readFileSync(new URL('../../../site/natuurkunde/spectrumlab/index.html', import.meta.url), 'utf8');
  assert.match(html, /<title>Spectrum van waterstof \| Oefenlab<\/title>/);
  assert.doesNotMatch(html, /<h1[^>]*>Spectrumlab/);
  const app = readFileSync(new URL('../../../site/natuurkunde/spectrumlab/app.js', import.meta.url), 'utf8');
  assert.match(app, /\/minteken\/i\.test\(s\.hint\)/);
});
