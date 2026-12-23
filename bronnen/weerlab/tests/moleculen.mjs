// A5 — deeltjesmodel van de faseovergangen (zonder browser).  node --test bronnen/weerlab/tests/moleculen.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { PROCESSEN, STANDEN, B, H, PER_MOLECUUL, maakToestand, stap, telling, tempo, front, bindingen } from '../kern/moleculen.mjs';
import { MOLECUULTEKST, WAAR, STARTPROCES } from '../didactiek/moleculen.mjs';
import { LOCATIES } from '../klimaatlocaties.mjs';

function zaad(n) { let s = n >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
const draai = (proces, stand, sec, n = 1) => { const t = maakToestand(proces, { stand, rng: zaad(n) }); for (let i = 0; i < sec * 60; i++) stap(t, 1 / 60); return t; };

test('elk proces loopt zonder ontsporing, bij elke stand', () => {
  for (const proces of Object.keys(PROCESSEN)) for (let stand = 1; stand <= STANDEN; stand++) {
    const t = draai(proces, stand, 90, stand);
    assert.ok(t.overgangen > 20, `${proces} stand ${stand}: ${t.overgangen} overgangen`);
    for (const m of t.M) {
      assert.ok(Number.isFinite(m.x) && Number.isFinite(m.y), `${proces}: NaN`);
      assert.ok(m.x >= 0 && m.x <= B && m.y >= 0 && m.y <= H, `${proces}: buiten beeld (${m.x}, ${m.y})`);
      assert.ok(['gas', 'vloeibaar', 'vast'].includes(m.fase));
      if (m.fase === 'vast') assert.equal(t.plekken[m.plek].m, m, `${proces}: plek en molecuul horen bij elkaar`);
    }
    assert.ok(t.M.length > 5 && t.M.length < 260, `${proces}: ${t.M.length} moleculen`);
  }
});

test('de overgang gaat de goede kant op', () => {
  for (const [proces, p] of Object.entries(PROCESSEN)) {
    const t = maakToestand(proces, { rng: zaad(7) }), voor = telling(t);
    for (let i = 0; i < 6 * 60; i++) stap(t, 1 / 60);
    const na = telling(t);
    if (p.onder === 'vast') {
      if (p.richting === 'op') assert.ok(na.vast < voor.vast, `${proces}: ijs neemt af`);
      else assert.ok(na.vast > voor.vast, `${proces}: ijs groeit`);
    }
    const derde = ['gas', 'vloeibaar', 'vast'].find(f => f !== p.onder && f !== p.boven);
    assert.equal(na[derde], 0, `${proces}: geen derde fase`);
  }
});

test('warmer of kouder verandert het tempo in de goede richting', () => {
  for (const [proces, p] of Object.entries(PROCESSEN)) {
    assert.ok(p.warmSneller ? tempo(proces, 5) > tempo(proces, 1) : tempo(proces, 5) < tempo(proces, 1), proces);
    const koud = draai(proces, 1, 40, 3).overgangen, warm = draai(proces, 5, 40, 3).overgangen;
    assert.ok(p.warmSneller ? warm > koud : koud > warm, `${proces}: koud ${koud}, warm ${warm}`);
  }
});

test('zelfde zaad geeft hetzelfde beeld; ijs heeft bindingen en een front', () => {
  const a = draai('rijpen', 2, 20, 11), b = draai('rijpen', 2, 20, 11);
  assert.deepEqual(a.M.map(m => [m.x, m.y, m.fase]), b.M.map(m => [m.x, m.y, m.fase]));
  assert.ok(bindingen(maakToestand('smelten', { rng: zaad(1) })).length > 100);
  assert.ok(front(maakToestand('smelten', { rng: zaad(1) })) < front(maakToestand('bevriezen', { rng: zaad(1) })));
  assert.throws(() => maakToestand('koken'));
});

test('een rooster dat op of vol is, begint opnieuw', () => {
  const t = draai('sublimatie', 5, 150, 5);
  assert.ok(t.ronde >= 2, `ronde ${t.ronde}`);
});

test('teksten: elk proces en elke regio is beschreven', () => {
  for (const proces of Object.keys(PROCESSEN)) for (const veld of ['naam', 'van', 'naar', 'wat', 'energie', 'temperatuur', 'beeld'])
    assert.ok(MOLECUULTEKST[proces]?.[veld]?.length > 3, `${proces}.${veld}`);
  for (const l of LOCATIES) {
    assert.ok(PROCESSEN[STARTPROCES[l.id]], `startproces ${l.id}`);
    for (const proces of Object.keys(PROCESSEN)) {
      const w = WAAR[l.id]?.[proces];
      assert.ok(w && ['veel', 'soms', 'zelden', 'niet'].includes(w[0]) && w[1].length > 10, `${l.id}.${proces}`);
    }
  }
});

test('ijs groeit laag voor laag en water zit dichter op elkaar dan ijs', () => {
  for (const proces of ['bevriezen', 'rijpen']) {
    const t = maakToestand(proces, { rng: zaad(4) });
    for (let i = 0; i < 40 * 60; i++) {
      stap(t, 1 / 60);
      const rijen = [0, 1, 2, 3, 4].map(r => t.plekken.filter(s => s.rij === r && !s.vrij).length);
      for (let r = 1; r < 5; r++) assert.ok(rijen[r] === 0 || rijen[r - 1] === 16, `${proces}: rij ${r} begint te vroeg (${rijen})`);
    }
  }
  assert.ok(PER_MOLECUUL < 32 * 24);
  // Water in de onderlaag: moleculen overlappen niet en liggen dicht bij elkaar.
  const t = draai('verdamping', 3, 20, 2), nat = t.M.filter(m => m.laag === 'onder');
  const buur = nat.map(a => Math.min(...nat.filter(b => b !== a).map(b => Math.hypot(a.x - b.x, a.y - b.y)))).sort((a, b) => a - b);
  assert.ok(buur[Math.floor(buur.length / 2)] > 14 && buur[Math.floor(buur.length / 2)] < 27, `middelste buurafstand ${buur[Math.floor(buur.length / 2)]}`);
});
