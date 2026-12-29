/* Zintuigen en huid, vmbo: modellen, vragen en beelden. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { controleerLab } from './biologie-lab.mjs';
import { nepBrowser, tekenAlles } from './beweging.mjs';
nepBrowser(); globalThis.document ??= { querySelector: () => null };
const B = '../../site/biologie/zintuigen/', M = await import(B + 'vmbo-model.js'), H = await import(B + 'huid.js'), { LEVELS } = await import(B + 'vmbo-vragen.js'), { SCENES, ROND } = await import(B + 'vmbo-beeld.js'), I = await import(B + 'vmbo-inhoud.js'), { stappen } = await import('../../site/biologie/processen.js');

test('huid: warm geeft wijde vaten en zweet, koud geeft nauwe vaten en kippenvel', () => { const w = H.huidStand(1), k = H.huidStand(-1), n = H.huidStand(0); assert.ok(w.vat > n.vat && n.vat > k.vat && k.vat > 0); assert.deepEqual([w.zweet, w.haar, k.zweet, k.haar, n.zweet, n.haar], [1, 0, 0, 1, 0, 0]); });
test('zon: pigment en crème houden straling tegen, maar niet alles', () => { assert.ok(H.uvDoor(.9) < H.uvDoor(.1) && H.uvDoor(1) > 0 && H.uvDoor(.3, true) < H.uvDoor(.3)); });
test('drempel: eronder geen impulsen, erboven meer bij een sterkere prikkel, gewenning laat ze afnemen', () => { assert.equal(M.impulsen(M.DREMPEL - 1), 0); assert.ok(M.impulsen(9, 0) > M.impulsen(5, 0) && M.impulsen(8, 12) < M.impulsen(8, 0) / 3); assert.equal(M.impulsen(8, 12, false), M.impulsen(8, 0, false)); });
test('pupil: klein bij fel licht, groot in het donker', () => { assert.equal(M.pupilMm(10), 2); assert.equal(M.pupilMm(0), 7); });
test('aantikken geeft het deel onder de vinger', () => { for (const [k, v] of Object.entries(H.HUID)) assert.equal(H.raakHuid(...v.p), k); assert.ok(Object.keys(ROND).length === 5); });
test('alle vragen zijn compleet en eerlijk', () => controleerLab(LEVELS));
test('processen: stappen lopen op en zijn kort genoeg', () => { for (const id of ['v_oor', 'v_scherp', 'v_kanaal', 'v_tast']) stappen(id).forEach(([t, z], i, L) => assert.ok((i ? t > L[i - 1][0] : t === 0) && z.length < 110, `${id} ${i} ${z.length}`)); });
test('elk beeld is te tekenen en heeft een beschrijving', () => { assert.ok(tekenAlles({ SCENES, LEVELS, ...I }) > 60); for (const r of I.REEKSEN) for (const s of r.stappen) if (s.sc.type !== 'foto') assert.ok(I.beschrijf(s.sc).length > 20, s.id); });
