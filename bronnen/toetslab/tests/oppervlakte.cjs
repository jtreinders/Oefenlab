/* Oppervlakte-bank: rekent de antwoorden onafhankelijk na uit de vraagtekst (niet uit de generator).
   Draai: node --test bronnen/toetslab/tests/oppervlakte.cjs */
'use strict';
const fs = require('node:fs'), vm = require('node:vm'), assert = require('node:assert/strict'), path = require('node:path'), test = require('node:test');
const root = path.resolve(__dirname, '../../..');
let b; vm.runInNewContext(fs.readFileSync(path.join(root, 'bronnen/toetslab/src/banken/oppervlakte.vragen.js'), 'utf8'), {TOETSLAB: {add: x => b = x}});
const g = s => Number(s.replace(',', '.'));
const nums = q => (q.match(/\d+(?:,\d+)?/g) || []).map(g);
const PI = Math.PI;
const regels = [
  [/kleed is .* m lang en .* cm breed/, ([a, c]) => a * c / 100],
  [/oppervlakte van .* m²\. De tuin is/, ([o, br]) => o / br],
  [/^Een driehoek heeft een zijde/, ([z, h]) => z * h / 2],
  [/stompe hoek/, ([z, h]) => z * h / 2],
  [/^Een parallellogram/, ([z, h]) => z * h],
  [/^Een trapezium/, ([a, c, h]) => (a + c) * h / 2],
  [/diagonalen/, n => n.slice(-2).reduce((x, y) => x * y) / 2],
  [/A\(0, 0\)/, ([, , bx, , cx, h, dx]) => (bx + (cx - dx)) * h / 2],
  [/Lijst de vierhoek in/, n => { const [x1, , W, y2, x3, H, , y4] = n; const P = [[x1, 0], [W, y2], [x3, H], [0, y4]]; let s = 0; for (let i = 0; i < 4; i++) { const [a, c] = P[i], [d, e] = P[(i + 1) % 4]; s += a * e - d * c; } return Math.abs(s) / 2; }],
  [/tafelblad heeft een diameter/, ([d]) => PI * d],
  [/straal van .* m\. Bereken de omtrek/, ([s]) => 2 * PI * s],
  [/^Een cirkel heeft een straal van .* cm\. Bereken de oppervlakte/, ([s]) => PI * s * s],
  [/zwembadje/, ([d]) => PI * d * d / 4],
  [/^Een doos/, ([l, w, h]) => 2 * (l * w + l * h + w * h)],
  [/^Een kubus/, ([z]) => 6 * z * z],
  [/^Een prisma/, ([a, c, s, L]) => a * c + (a + c + s) * L],
  [/^Een piramide/, ([a, s]) => a * a + 2 * a * s],
  [/^Een blik/, ([s, h]) => 2 * PI * s * s + 2 * PI * s * h],
  [/^Een bal/, ([s]) => 4 * PI * s * s],
  [/^Een kegel/, ([s, a]) => PI * s * s + PI * s * a],
  [/weiland/, ([l, w]) => l * w / 10000],
  [/laminaat/i, ([l, w, p]) => l * w * p],
  [/cirkelboog\?/, ([s, h]) => h / 360 * 2 * PI * s],
  [/^Een cirkelsector.*oppervlakte/, ([s, h]) => h / 360 * PI * s * s],
  [/hoe groot is de hoek/i, ([s, l]) => l / (2 * PI * s) * 360],
  [/^Een raam/, ([w, h]) => w * h + PI * (w / 2) ** 2 / 2],
];
test('elk rekenantwoord klopt met de vraagtekst', () => {
  let n = 0;
  for (const q of b.vragen.filter(q => q.type === 'getal')) {
    const r = regels.find(([re]) => re.test(q.q)); assert(r, 'geen regel voor: ' + q.q);
    const w = r[1](nums(q.q)); assert(Math.abs(w - q.a) <= Math.max(q.tol, /hele graden/.test(q.q) ? 0.5 : 0.05) + 1e-9, `${q.id}: bank ${q.a}, nagerekend ${w}\n${q.q}`); n++;
  }
  assert(n >= 100, n + ' vragen');
});
test('elk leerdoel heeft minstens drie vragen', () => {
  for (const l of b.leerdoelen) assert(b.vragen.filter(q => q.ld === l.id).length >= 3, l.id);
});
