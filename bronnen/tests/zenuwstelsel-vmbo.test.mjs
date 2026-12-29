/* Zenuwstelsel, vmbo en havo, en Zenuwcellen havo: vragen, beelden en processen. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { controleerLab } from './biologie-lab.mjs';
import { nepBrowser, tekenAlles } from './beweging.mjs';
nepBrowser(); globalThis.document ??= { querySelector: () => null };
const B = '../../site/biologie/', Z = B + 'zenuwstelsel/', { LEVELS } = await import(Z + 'vmbo-vragen.js'), { SCENES } = await import(Z + 'vmbo-beeld.js'), I = await import(Z + 'vmbo-inhoud.js'), H = await import(Z + 'havo.js'), HI = await import(Z + 'inhoud.js'), HB = await import(Z + 'beeld.js'), C = await import(B + 'zenuwcellen/havo.js'), { stappen } = await import(B + 'processen.js');
const kort = ids => { for (const id of ids) stappen(id).forEach(([t, z], i, L) => assert.ok((i ? t > L[i - 1][0] : t === 0) && z.length < 115, `${id} ${i} ${z.length}`)); };
const beelden = (I, min) => { for (const r of I.REEKSEN) for (const s of r.stappen) if (s.sc.type !== 'foto') assert.ok(I.beschrijf(s.sc)?.length > 20, s.id); assert.ok(tekenAlles(I) > min); };

test('vmbo: alle vragen zijn compleet en eerlijk', () => controleerLab(LEVELS));
test('vmbo: elk beeld is te tekenen en heeft een beschrijving', () => beelden({ SCENES, LEVELS, ...I }, 60));
test('havo zenuwstelsel: vragen en beelden', () => { controleerLab(H.LEVELS); beelden({ ...HI, SCENES: HB.SCENES, LEVELS: H.LEVELS, REEKSEN: H.REEKSEN, SITUATIES: H.SITUATIES }, 60); });
test('havo zenuwcellen: vragen en beelden', () => { controleerLab(C.LEVELS); beelden(C, 50); });
test('processen: stappen lopen op en zijn kort genoeg', () => kort(['v_trek', 'v_knie', 'v_baan', 'h_route', 'h_stukje', 'h_sprong', 'h_lek', 'h_huid']));
test('havo gebruikt geen begrippen die alleen op vwo horen', () => { const t = JSON.stringify([C.REEKSEN, H.REEKSEN]); for (const w of ['EPSP', 'IPSP', 'basale', 'thalamus geeft']) assert.ok(!t.includes(w), w); });
