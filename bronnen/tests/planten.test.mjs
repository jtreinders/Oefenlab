/* Planten: modellen, vragen en beelden. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { controleerLab } from './biologie-lab.mjs';
import { nepBrowser, tekenAlles, beweging } from './beweging.mjs';
nepBrowser(); globalThis.document ??= { querySelector: () => null };
const B = '../../site/biologie/planten/', M = await import(B + 'model.js'), { VMBO_LEVELS, HAVO_LEVELS } = await import(B + 'vragen.js'), S = await import(B + 'beeld.js'), I = await import(B + 'inhoud.js'), { PLANTEN } = await import(B + 'processen.js');

test('bloem: vier kenmerken passen bij insect of bij wind, nooit bij allebei', () => { for (const [b, a, z] of [[M.INSECTBLOEM, 'insect', 'wind'], [M.WINDBLOEM, 'wind', 'insect']]) { assert.equal(M.past(b, a), 4); assert.equal(M.past(b, z), 0); } });
test('zaden: alleen bij windverspreiders maakt de wind verschil', () => { for (const k of Object.keys(M.REIS)) assert.equal(M.reikwijdte(k, 9) > M.reikwijdte(k, 1), M.REIS[k].wijze === 'wind', k); });
test('kiemen: water, zuurstof en warmte zijn nodig, licht niet', () => { assert.equal(M.kiemStop({ water: 'droog' }), 'geen water'); assert.equal(M.kiemStop({ water: 'nat' }), 'geen zuurstof'); assert.equal(M.kiemStop({ T: 4 }), 'te koud'); assert.equal(M.kiemStop({ licht: false }), null); assert.ok(M.groei({ T: 24 }, 5) > M.groei({ T: 14 }, 5)); assert.equal(M.groei({ T: 4 }, 14), 0); });
test('licht: buigt naar de lamp, de schaduwkant wordt langer, een kapje op de top stopt het', () => { const r = { van: 'rechts' }; assert.ok(M.buiging(r, 24) > 40 && M.buiging({ van: 'links' }, 24) < -40); const [l, rr] = M.celLengte(r, 12); assert.ok(l > rr); assert.equal(M.buiging({ van: 'rechts', kap: 'top' }, 24), 0); assert.equal(M.buiging({ van: 'rechts', kap: 'voet' }, 24), M.buiging(r, 24)); assert.equal(M.buiging({ van: 'boven' }, 24), 0); });
test('stekken zijn gelijk, zaailingen verschillen', () => { const s = M.nakomelingen('stek', 3), z = M.nakomelingen('zaad', 3); assert.equal(new Set(s.map(x => JSON.stringify(x))).size, 1); assert.ok(new Set(z.map(x => x.kleur)).size > 1); });
test('aantikken geeft het deel onder de vinger', () => { for (const [L, f] of [[M.BLOEM, S.raakBloem], [M.PLANT, S.raakPlant], [S.ZAAD, S.raakZaad]]) for (const [k, v] of Object.entries(L)) assert.equal(f(...v.p), k); });
test('alle vragen zijn compleet en eerlijk', () => { controleerLab(HAVO_LEVELS); assert.equal(VMBO_LEVELS.length, HAVO_LEVELS.length - 1); });
test('processen: stappen lopen op, zijn kort genoeg en niets verspringt', () => { for (const [id, p] of Object.entries(PLANTEN)) p.s.forEach(([t, z], i, L) => assert.ok((i ? t > L[i - 1][0] : t === 0) && z.length < 115, `${id} ${i} ${z.length}`)); assert.deepEqual(beweging(PLANTEN), []); });
test('elk beeld is te tekenen en heeft een beschrijving', () => {
  const { SITUATIES, REEKSEN } = I.voorNiveau('havo'); assert.ok(tekenAlles({ SCENES: S.SCENES, LEVELS: HAVO_LEVELS, SITUATIES, REEKSEN, STAND: I.STAND }) > 80);
  const vragen = HAVO_LEVELS.filter(l => !l.mix).flatMap(l => l.vragen).flatMap(v => typeof v === 'function' ? Array.from({ length: 20 }, v) : [v]);
  for (const x of [...REEKSEN.flatMap(r => r.stappen.map(s => s.sc)), ...SITUATIES.map(s => s.beeld({ ...I.STAND })), ...vragen.flatMap(v => [v.scene, v.naScene])]) if (x.type !== 'foto') { const t = I.beschrijf(x); assert.ok(t.length > 20 && !/undefined|NaN/.test(t), JSON.stringify(x)); }
});
test('vmbo ziet geen havostof', () => { const v = I.voorNiveau('vmbo'); assert.ok(!/auxine|meiose|haplo|genotype/i.test(JSON.stringify(v.REEKSEN))); });
