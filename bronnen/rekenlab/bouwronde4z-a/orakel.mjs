import assert from 'node:assert/strict';

const getallen = tekst => [...tekst.matchAll(/-?\d+(?:,\d+)?/g)].map(([n]) => Number(n.replace(',', '.')));

export function verwacht({ vraag }) {
  const { id, variant, visual, prompt } = vraag;
  const [a, b, c, d, e, f] = getallen(prompt);
  switch (id) {
    case 'rk.m.009':
      if (variant === 'aflezen') return visual.onder + visual.streep * visual.stap;
      if (variant === 'verschil') return Math.abs(a - b);
      return a + (prompt.includes('stijgt') ? b : -b);
    case 'rk.m.015':
      if (variant === 'haalbaarheid') {
        return b === (prompt.includes('omtrek') ? 2 * a + 2 * c : a * c) ? 'Ja' : 'Nee';
      }
      return variant === 'omtrek' ? (b - 2 * a) / 2 : b / a;
    case 'rk.m.016': {
      const area = [a * b, c * d];
      const perimeter = [2 * a + 2 * b, 2 * c + 2 * d];
      if (variant === 'tegenvoorbeeld') {
        assert.notEqual(area[0] === area[1], perimeter[0] === perimeter[1]);
        return prompt.includes('dezelfde omtrek') ? 'Hun oppervlakte verschilt.' : 'Hun omtrek verschilt.';
      }
      const [x, y] = variant === 'gelijke-omtrek' ? area : perimeter;
      assert.notEqual(x, y);
      return x > y ? 'A' : 'B';
    }
    case 'rk.m.019':
      if (variant === 'uitslag') {
        assert.deepEqual([visual.l, visual.b, visual.h], [a, b, c]);
        return 2 * a * b + 2 * a * c + 2 * b * c;
      }
      assert.ok(a <= d && b <= e);
      return 2 * c * (a + b) + 2 * (d * e + d * f + e * f);
    case 'rk.m.024': {
      const [start, inkomst, uitgave, extra] = visual.tafels[0].rows.map(rij => Math.round(getallen(rij[2])[0] * 100));
      const saldo = start + inkomst - uitgave - extra;
      return variant === 'saldo' ? saldo / 100 : saldo >= Math.round(a * 100) ? 'Ja' : 'Nee';
    }
    default:
      assert.fail(id);
  }
}
