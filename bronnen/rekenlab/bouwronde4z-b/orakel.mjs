import assert from 'node:assert/strict';

export function verwacht({ vraag }) {
  const { id, variant, visual, prompt } = vraag;
  const [gegeven] = [...prompt.matchAll(/\d+(?:,\d+)?/g)].map(([n]) => Number(n.replace(',', '.')));
  switch (id) {
    case 'rk.m.027': {
      const stand = variant === 'meten' ? visual.waarde : gegeven;
      assert.ok(stand > 0 && stand < 180 && stand % visual.stap === 0);
      assert.equal(Object.hasOwn(visual, 'waarde'), variant === 'meten');
      return stand;
    }
    case 'rk.m.028': {
      const volledig = variant === 'rond-punt' ? 360 : 180;
      const ontbreekt = volledig - visual.bekend.reduce((a, b) => a + b);
      assert.ok(ontbreekt > 0 && ontbreekt < volledig);
      return ontbreekt;
    }
    case 'rk.m.029':
      if (variant === 'herkennen') return visual.deel;
      return prompt.includes('diameter van') ? gegeven / 2 : 2 * gegeven;
    case 'rk.m.039': {
      const diameter = prompt.includes('diameter van') ? gegeven : 2 * gegeven;
      const exact = variant === 'omtrek' ? Math.PI * diameter : Math.PI * diameter * diameter / 4;
      const factor = prompt.includes('één decimaal') ? 10 : 100;
      return Math.round(exact * factor) / factor;
    }
    default:
      assert.fail(id);
  }
}
