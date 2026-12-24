/* Controle die voor elk bovenbouwlab biologie geldt (gebruikt door de labtests). */
import assert from 'node:assert/strict';
import { klaarmaken, controleer, fmt, zetSeed, kiesVraag } from '../../site/biologie/labkern.js';

export function controleerLab(LEVELS) {
  const geteld = { eerste: 0, n: 0 };
  for (const L of LEVELS) {
    if (L.mix) continue;
    const gens = new Set();
    for (const bron of L.vragen) for (let k = 0; k < (typeof bron === 'function' ? 25 : 1); k++) {
      zetSeed(k * 7919 + 13); const b = typeof bron === 'function' ? bron() : bron, q = klaarmaken(b); gens.add(q.gen);
      assert.ok(q.ask && q.big && q.res && q.scene?.type && q.steps.length, `${q.gen}: onvolledig`);
      assert.ok(q.steps.some(s => s.kern));
      assert.ok(!/NaN|undefined|Infinity|–$/.test(JSON.stringify([q.ask, q.big, q.res, q.steps.map(s => [s.uitw, s.ans, s.opties])])), `${q.gen}: rare waarde`);
      for (const s of q.steps) {
        assert.ok(s.hint, `${q.gen}: hint ontbreekt`);
        if (s.t === 'choice') {
          assert.ok(s.opties.length >= 2 && new Set(s.opties).size === s.opties.length, `${q.gen}: dubbele opties`);
          assert.ok(s.opties.every((_, i) => i === s.goed || s.fout[i]), `${q.gen}: melding bij fout ontbreekt`);
          geteld.n++; if (s.goed === 0) geteld.eerste++;
        } else {
          assert.ok(controleer(s, fmt(s.ans)).ok, `${q.gen}: eigen antwoord ${fmt(s.ans)} wordt afgekeurd`);
          for (const [f] of s.diag) if (f !== s.ans) assert.ok(!controleer(s, String(f)).ok, `${q.gen}: fout antwoord ${f} wordt goedgekeurd`);
        }
      }
    }
    assert.ok(gens.size >= 6, `${L.title}: maar ${gens.size} verschillende vragen`);
  }
  assert.ok(geteld.eerste / geteld.n < .65, 'het goede antwoord staat te vaak bovenaan');
  for (const L of LEVELS) { const g = []; for (let i = 0; i < 6; i++) { const q = kiesVraag(LEVELS, L.id, g); assert.ok(!g.includes(q.gen), `${L.title}: dubbele vraag in een ronde`); g.push(q.gen); } }
  zetSeed(null);
}
