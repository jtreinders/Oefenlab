/* Maakt site/geschiedenis/opstand-en-republiek/kaartdata.js: de Lage Landen als svg-paden, met de kust van rond 1600.
   Bron: Natural Earth (publiek domein) en de eigen intekening uit Grenzen door de tijd. Draai: node bronnen/geschiedenis-kaart-opstand/bouw.mjs */
import {writeFileSync} from 'node:fs';
import land from '../../site/geschiedenis/land-lage-landen.js';
import {gebieden, water} from '../../site/geschiedenis/tijdreislab/grenzen.js';
const X = l => 190 + (l - 5) * 55, Y = b => 170 - (b - 52.1) * 90;
function dun(p, e) {   // Douglas-Peucker
  if (p.length < 3) return p; const [a, b] = [p[0], p.at(-1)], L = Math.hypot(b[0] - a[0], b[1] - a[1]); let m = 0, k = 0;
  for (let i = 1; i < p.length - 1; i++) { const d = L ? Math.abs((b[0] - a[0]) * (a[1] - p[i][1]) - (a[0] - p[i][0]) * (b[1] - a[1])) / L : Math.hypot(p[i][0] - a[0], p[i][1] - a[1]); if (d > m) { m = d; k = i; } }
  return m > e ? [...dun(p.slice(0, k + 1), e).slice(0, -1), ...dun(p.slice(k), e)] : [a, b];
}
const klem = ([x, y]) => [Math.max(-20, Math.min(500, x)), Math.max(-20, Math.min(350, y))];
const pad = (r, e = .5) => { const p = r.map(([l, b]) => klem([X(l), Y(b)])); if (p.every(q => q[0] <= -20) || p.every(q => q[0] >= 500) || p.every(q => q[1] <= -20) || p.every(q => q[1] >= 350)) return ''; const h = Math.floor(p.length / 2), d = [...dun(p.slice(0, h + 1), e), ...dun(p.slice(h), e).slice(1)]; return d.length < 4 ? '' : 'M' + d.map(q => q.map(v => v.toFixed(1)).join(' ')).join('L') + 'Z'; };
const LAND = land.flatMap(q => q.map(r => pad(r))).join('');
const WATER = water.filter(([, van, tot]) => van <= 1600 && tot > 1600).flatMap(w => w[3].flatMap(r => typeof r[0][0] === 'number' ? [pad(r, .3)] : r.map(s => pad(s, .3)))).join('');
const RIJK = Object.fromEntries([['republiek', 'Republiek'], ['spaans', 'Spaanse Nederlanden'], ['luik', 'Prinsbisdom Luik']].map(([k, n]) => [k, gebieden[1648].filter(g => g[0] === n).map(g => pad(g[1])).join('')]));
writeFileSync(new URL('../../site/geschiedenis/opstand-en-republiek/kaartdata.js', import.meta.url), `/* Gemaakt met bronnen/geschiedenis-kaart-opstand/bouw.mjs. Niet met de hand aanpassen. Natural Earth (publiek domein) en eigen intekening. */\nexport const LAND = '${LAND}';\nexport const WATER = '${WATER}';\nexport const RIJK = ${JSON.stringify(RIJK)};\nexport const KX = l => 190 + (l - 5) * 55, KY = b => 170 - (b - 52.1) * 90;\n`);
