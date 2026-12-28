/* Hulpknoppen met animaties uit natuurkunde/hulpbouw.js (#2276): elke animatie wordt gekeurd, elke som in een hulptekst klopt en elk lab is aangesloten. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { keur } from './animatie-keuring.mjs';
globalThis.window = globalThis; window.UitlegHulp = { animaties: {} };
const S = '../../site/', lees = p => readFileSync(new URL(S + p, import.meta.url), 'utf8');
/** Pagina of script waar UitlegHulp in staat, en het hulpbestand. */
const LABS = [
  ['natuurkunde/elektriciteitsnetlab/app.js', 'natuurkunde/elektriciteitsnetlab/uitleghulp.js'],
  ['natuurkunde/rekenen-met-formules/index.html', 'natuurkunde/rekenen-met-formules/uitleghulp.js'],
  ['natuurkunde/oefenen-in-binas/index.html', 'natuurkunde/oefenen-in-binas/uitleghulp.js'],
  ['natuurkunde/constructielab/app.js', 'natuurkunde/constructielab/uitleghulp.js'],
  ['techniek/elektromotorlab/app.js', 'techniek/elektromotorlab/uitleghulp.js'],
];
const A = window.UitlegHulp.animaties, getal = s => Number(s.replace(/\.(?=\d{3})/g, '').replace(/ (?=\d{3})/g, '').replace(',', '.'));
/** Sommen als '12 : 2 = 6' en '1,2 × 1000 = 1200' uit een tekst; afgeronde uitkomsten mogen 1% schelen. */
export function sommen(tekst) {
  const uit = [], G = '(\\d[\\d.,]*(?: \\d{3})*)(?: ?[^\\d\\s:×·=<²]{1,6})?';
  const kaal = tekst.replace(/<sup>/g, '^').replace(/<[^>]+>/g, '');
  for (const m of kaal.matchAll(new RegExp(`${G} ([:×·+−]) ${G} = (\\d[\\d.,]*(?: \\d{3})*)`, 'g'))) {
    if (/[:×·+−] ?$/.test(kaal.slice(0, m.index))) continue;   // staart van een langere som
    const [a, b, c] = [m[1], m[3], m[4]].map(x => getal(x.replace(/[.,]$/, ''))), w = { ':': a / b, '×': a * b, '·': a * b, '+': a + b, '−': a - b }[m[2]];
    uit.push(m[0]); assert.ok(Math.abs(w - c) <= Math.abs(c) * .01, `${m[0]} klopt niet: ${w}`);
  }
  return uit;
}
for (const [pagina, hulp] of LABS) test(hulp, async t => {
  const voor = new Set(Object.keys(A)), { HULP } = await import(S + hulp), bron = lees(pagina), tekst = lees(hulp), nieuw = Object.keys(A).filter(k => !voor.has(k));
  assert.ok(nieuw.length); sommen(tekst);
  for (const k of nieuw) await t.test(k, () => {
    const a = A[k], T = Array.from({ length: a.fasen }, (_, i) => a.teken(i / (a.fasen - 1)).tekst);
    keur({ FASEN: a.fasen, teksten: () => T, beeld: a.teken }); T.forEach(sommen); assert.ok(tekst.includes(`'${k}'`));
  });
  const gebruikt = Object.values(HULP).flatMap(h => [h.snap, h.meer]).filter(Boolean).flatMap(h => [...h.matchAll(/data-uh-anim="([^"]+)"/g)].map(m => m[1]));
  for (const g of gebruikt) assert.ok(A[g], `${g} bestaat niet`); for (const k of nieuw) assert.ok(gebruikt.includes(k), `${k} wordt nergens getoond`);
  assert.match(bron, /UitlegHulp\.html\(/); assert.match(bron, /UitlegHulp\.koppel\(/); assert.equal(bron.split('UitlegHulp.hervat()').length, 2, 'hervat() mag maar één keer gelezen worden');
});
