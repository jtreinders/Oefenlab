// Beelden van het onderbouwlab Hart en bloedsomloop (bloedsomloop-canvas.js). Draai: node --test bronnen/tests/bloedsomloop-onderbouw.test.mjs
import test from 'node:test'; import assert from 'node:assert/strict'; import { readFileSync, existsSync } from 'node:fs';
globalThis.Image = class { set src(v) { this._src = v; } };
const M = await import('../../site/biologie/bloedsomloop/bloedsomloop-canvas.js');
const pad = f => new URL('../../site/biologie/bloedsomloop/' + f, import.meta.url), lees = f => readFileSync(pad(f), 'utf8');
/** Nepcanvas: telt aanroepen en keurt elk getal dat geen getal is af. */
function doek() { let n = 0; const ctx = new Proxy({ globalAlpha: 1 }, { get: (o, k) => k in o ? o[k] : k === 'measureText' ? t => ({ width: String(t).length * 8 }) : k === 'createLinearGradient' ? () => ({ addColorStop() {} }) : (...a) => { n++; for (const x of a.flat()) if (typeof x === 'number') assert.ok(Number.isFinite(x), String(k)); }, set: (o, k, v) => { if (typeof v === 'number') assert.ok(Number.isFinite(v), String(k)); if (typeof v === 'string') assert.doesNotMatch(v, /NaN|undefined/); o[k] = v; return true; } }); return { ctx, n: () => n }; }

test('elk beeld tekent op elk moment zonder ongeldige getallen', () => {
  globalThis.ResizeObserver = class { observe() {} }; globalThis.devicePixelRatio = 1;
  for (const naam of Object.keys(M.SCENE)) for (let t = 0; t < 40; t += .7) { const d = doek(), cv = { getBoundingClientRect: () => ({ width: 460, height: 500 }), getContext: () => d.ctx, isConnected: true }; M.teken(naam, cv, t, {}); assert.ok(d.n() > 100, naam); }
});
test('in de haarvaten stroomt het bloed het langzaamst', () => { assert.ok(M.SNEL.haar < M.SNEL.klein / 3 && M.SNEL.klein < M.SNEL.groot); });
test('stolling: de eerste bloedplaatjes zitten tegen de wondrand, de rest vult de opening onderin', () => { const [rand, prop] = [M.doelen.slice(0, 10), M.doelen.slice(10)]; assert.ok(rand.every(([x]) => Math.abs(x - 230) > 20)); assert.ok(prop.every(([x, y]) => Math.abs(x - 230) < 38 && y > 170)); });
test('de uitleg gebruikt alleen bestaande tekeningen en de beelden staan lokaal met bron', () => {
  const t = lees('bloedsomloop-tekeningen.js'), u = lees('bloedsomloop-uitleg.js'); for (const [, n] of u.matchAll(/fig: '([a-z0-9]+)'/gi)) if (n !== 'plaat' && n !== 'hart') assert.ok(t.includes(`F.${n} = function`), n);
  for (const n of Object.keys(M.MAAT)) assert.ok(t.includes(`F.${n} = function`) && t.includes(`'${n}', cv`), n); assert.match(u, /Langzaam door de haarvaten/);
  const csv = lees('beelden/bronnen.csv'); for (const f of ['stelsel-longen.webp', 'stelsel-darm.webp', 'stelsel-hart.webp']) { assert.ok(existsSync(pad('beelden/' + f))); assert.ok(csv.includes(f)); }
});
