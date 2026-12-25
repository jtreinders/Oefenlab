// Snelle modeltests voor het Constructielab: node --test bronnen/constructielab/tests/model.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import * as M from '../../../site/natuurkunde/constructielab/model.js';

const krachten = (c, x = 12, kN = 200) => M.los(c, [...M.eigenGewicht(c), ...M.voertuigLast(c, x, kN)]);

test('vakwerkbrug: evenwicht en de bekende krachten van een Pratt-brug', () => {
  const c = M.vakwerkbrug(M.VAKWERKEN.pratt.diag), r = krachten(c);
  assert.ok(r.stabiel);
  c.staven.forEach(([i, j], s) => {
    const naam = M.staafNaam(c, s);
    if (naam === 'bovenrand') assert.ok(r.krachten[s] < 0, 'bovenrand op druk');
    if (naam === 'onderrand') assert.ok(r.krachten[s] > 0, 'onderrand op trek');
  });
  // last 200 kN in het midden van een vakwerk 24 m × 4 m: bovenrand in het midden = M / h = (100 · 12) / 4 = 300 kN
  assert.ok(Math.abs(Math.min(...r.krachten) + 300) < 0.5);
  // evenwicht in elke vrije knoop
  const res = M.los(c, M.voertuigLast(c, 12, 200));
  c.knopen.forEach((k, n) => {
    if (k.steun) return;
    let fx = 0, fy = 0;
    c.staven.forEach(([i, j], s) => {
      if (i !== n && j !== n) return;
      const a = c.knopen[n], b = c.knopen[i === n ? j : i], L = Math.hypot(b.x - a.x, b.y - a.y);
      fx += res.krachten[s] * (b.x - a.x) / L; fy += res.krachten[s] * (b.y - a.y) / L;
    });
    for (const l of M.voertuigLast(c, 12, 200)) if (l.knoop === n) fy += l.fy;
    assert.ok(Math.abs(fx) < 1e-6 && Math.abs(fy) < 1e-6, `knoop ${n} in evenwicht`);
  });
});

test('Pratt en Howe: schoren op trek tegenover schoren op druk', () => {
  const schoren = d => { const c = M.vakwerkbrug(d), r = krachten(c); return c.staven.map((s, i) => i).filter(i => i >= 17).map(i => Math.sign(r.krachten[i])); };
  assert.ok(schoren(M.VAKWERKEN.pratt.diag).every(s => s > 0), 'Pratt: binnenste schoren op trek');
  assert.ok(schoren(M.VAKWERKEN.howe.diag).every(s => s < 0), 'Howe: binnenste schoren op druk');
});

test('driehoeken: zonder schoor klapt hij in', () => {
  assert.equal(krachten(M.vakwerkbrug('----')).stabiel, false);
  assert.equal(krachten(M.vakwerkbrug('/-\\/')).stabiel, false);
  assert.equal(krachten(M.vakwerkbrug('//\\X')).stabiel, true);
  const r = krachten(M.vakwerkbrug('----'));
  assert.ok(r.mode && Math.max(...r.mode.map(Math.abs)) > 0.99, 'er is een vorm waarin hij inklapt');
});

test('krachten zijn evenredig met de last', () => {
  const c = M.vakwerkbrug(M.VAKWERKEN.pratt.diag), a = krachten(c, 8, 100).krachten, b = krachten(c, 8, 250).krachten;
  a.forEach((f, i) => assert.ok(Math.abs(b[i] - 2.5 * f) < 1e-6));
});

test('tuibrug: kabels trek, pyloon druk, dek druk', () => {
  const c = M.tuibrug();
  for (const x of [0, 4, 8, 12, 16, 20, 24]) {
    const r = krachten(c, x, 300);
    c.staven.forEach((s, i) => {
      if (c.namen[i] === 'kabel') assert.ok(r.krachten[i] > 0, 'kabel op trek');
      if (c.namen[i] === 'pyloon') assert.ok(r.krachten[i] < 0, 'pyloon op druk');
      if (c.namen[i] === 'dek') assert.ok(r.krachten[i] <= 1e-9, 'dek op druk of nul');
    });
  }
});

test('balk: op zijn kant sterker en stijver, beton scheurt onderaan', () => {
  const plat = M.balk('hout', false, 100), kant = M.balk('hout', true, 100);
  assert.ok(Math.abs(plat.doorbuiging / kant.doorbuiging - 16) < 1e-9, '16 keer stijver');
  assert.ok(Math.abs(kant.maxKg / plat.maxKg - 4) < 1e-9, '4 keer sterker');
  const beton = M.balk('beton', false, 60);
  assert.ok(beton.breekt && beton.waar === 'onder');
  assert.ok(!M.balk('gewapend', false, 60).breekt, 'gewapend beton houdt het');
});

test('getallen lezen', () => {
  assert.equal(M.leesGetal('150.000'), 150);          // één punt is een decimaalteken (besluit JT 24-12-2026)
  assert.equal(M.leesGetal('1.500.000'), 1500000);
  assert.equal(M.leesGetal('150 000 N'), 150000);
  assert.equal(M.leesGetal('1,5'), 1.5);
  assert.equal(M.leesGetal('180 kN'), 180);
});

test('vragen zijn intern consistent', () => {
  let s = 11;
  const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let level = 1; level <= 6; level++) for (let i = 0; i < 80; i++) {
    const v = M.maakVraag(level, r);
    assert.ok(v.ask && v.big && v.stappen.length > 0);
    for (const st of v.stappen) {
      if (st.keuze) { assert.ok(st.keuze.includes(st.antwoord), v.big); assert.equal(new Set(st.keuze).size, st.keuze.length); }
      else assert.ok(Number.isFinite(st.antwoord));
    }
    if (v.constructie) assert.ok(M.constructieVan(v.constructie).staven.length > 0);
  }
});

// Bronregel-controle (de schermcode heeft een DOM nodig): een nieuwe ronde begint zonder oude score.
test('score wordt gewist bij een nieuwe ronde (ook na Stoppen)', async () => {
  const {readFileSync} = await import('node:fs');
  const src = readFileSync(new URL('../../../site/natuurkunde/constructielab/app.js', import.meta.url), 'utf8');
  const start = src.match(/function startRonde\([^)]*\)\s*\{[^\n]*\}/);
  assert.ok(start, 'startRonde gevonden');
  assert.match(start[0], /\$\('#score'\)\.textContent\s*=\s*''/, 'startRonde wist #score');
});

test('trek of druk: tijdens de vraag zijn alle staven grijs', async () => {
  const {readFileSync} = await import('node:fs');
  const src = readFileSync(new URL('../../../site/natuurkunde/constructielab/app.js', import.meta.url), 'utf8');
  assert.match(src, /const kleur = S\.vraagteken \? \(S\.markeer === n \? KL\.inkt : KL\.geen\) : KL\[soort\]/);
  assert.match(src, /const dik = S\.vraagteken \? 5 :/, 'ook de dikte verklapt niets');
});
