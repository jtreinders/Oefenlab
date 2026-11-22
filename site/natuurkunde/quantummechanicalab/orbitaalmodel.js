import { radiaal, REEEL } from '../../hoger-onderwijs/orbitallab/orbitaal.js';
import { magSet } from '../../hoger-onderwijs/orbitallab/kern.js';

export { radialeVerdeling, straalVoor, trekPunt, REEEL } from '../../hoger-onderwijs/orbitallab/orbitaal.js';

function fac(n) {
  let uitkomst = 1;
  for (let i = 2; i <= n; i++) uitkomst *= i;
  return uitkomst;
}

export function orbitaalGolf(n, l, i, Z) {
  const radialeNorm = Math.sqrt((2 * Z / n) ** 3 * fac(n - l - 1) / (2 * n * fac(n + l)));
  const hoekNorm = (l === 0 ? 1 : l === 1 ? 3 : [15, 15, 15, 15 / 4, 5 / 4][i]) / (4 * Math.PI);
  const hoekdeel = REEEL[l][i].f;
  return (x, y, z) => {
    const r = Math.hypot(x, y, z);
    const hoek = r ? hoekdeel(x / r, y / r, z / r) : l === 0 ? 1 : 0;
    return radialeNorm * radiaal(n, l, Z * r) * Math.sqrt(hoekNorm) * hoek;
  };
}

export function radialeKnopen(n, l, Z) {
  if (n === 2 && l === 0) return [2 / Z];
  if (n === 3 && l === 0) return [-1, 1].map(teken => 1.5 * (3 + teken * Math.sqrt(3)) / Z);
  if (n === 3 && l === 1) return [6 / Z];
  return [];
}

export function quantumCombinatie(n, l, ml, ms) {
  if (![n, l, ml].every(Number.isInteger)) return 'n, l en mₗ moeten gehele getallen zijn.';
  return magSet(n, l, ml, ms);
}
