/* Hulpknoppen bij lezen en literatuur (issue #2276). Draai: node --test bronnen/tests/uitleghulp-lezen.test.mjs */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { keur } from './animatie-keuring.mjs';
globalThis.window = globalThis;
globalThis.document ??= { getElementById: () => ({}), addEventListener() {} };
const SITE = new URL('../../site/', import.meta.url), lees = p => readFileSync(new URL(p, SITE), 'utf8');
await import(new URL('gedeeld/uitleghulp.js', SITE)); await import(new URL('gedeeld/scenebeeld.js', SITE));
const A = window.UitlegHulp.animaties;
const LABS = { 'nederlands/lezen/uitleghulp.js': 'nederlands/lezen/lezen.js', 'nederlands/taal-herkennen/uitleghulp.js': 'nederlands/taal-herkennen/taal.js', 'nederlands/tekstverbanden/uitleghulp.js': 'nederlands/tekstverbanden/tv.js',
  'nederlands/verhalen-lezen/uitleghulp.js': 'nederlands/verhalen-lezen/verhalen.js', 'nederlands/stijlfiguren-in-gedichten/uitleghulp.js': 'nederlands/stijlfiguren-in-gedichten/gedichten.js',
  'nederlands/spelling/bronkaarten/uitleghulp.js': 'nederlands/spelling/bronkaarten/bronnen-en-reclame-kaarten.js', 'frans/literatuur/uitleghulp.js': 'frans/literatuur/app.js', 'engels/engelse-literatuur-uitleghulp.js': 'engels/engelse-literatuur.html' };
const HULP = {}; for (const f of Object.keys(LABS)) HULP[f] = (await import(new URL(f, SITE))).HULP || window.HULP_LITERATUUR;
const teksten = h => Object.entries(h).filter(([k]) => k !== 'vervolg').flatMap(([, v]) => [v.snap, v.meer].filter(Boolean));
const sleutels = t => [...t.matchAll(/data-uh-anim="([^"]+)"/g)].map(m => m[1]);

test('elke hulptekst heeft een animatie, en elke animatie wordt één keer gebruikt', () => {
  const alle = Object.values(HULP).flatMap(teksten); alle.forEach(t => assert.equal(sleutels(t).length, 1, t.slice(0, 80)));
  assert.deepEqual(alle.flatMap(sleutels).sort(), Object.keys(A).sort());
});
test('elke animatie is goedgekeurd', () => {
  for (const [k, a] of Object.entries(A)) try { keur({ FASEN: a.fasen, teksten: () => a.teksten, beeld: a.teken }); } catch (e) { throw new Error(`${k}: ${e.message}`); }
});
test('hervatten gebeurt één keer per pagina', () => { for (const app of Object.values(LABS)) assert.equal(lees(app).split('UitlegHulp.hervat()').length, 2, app); });
test('geen hulptekst of animatie gebruikt een zin uit het oefenmateriaal', () => {
  const kaal = t => t.replace(/<[^>]+>/g, ' ').toLowerCase().replace(/[^\p{L}\d ]/gu, ' ').replace(/\s+/g, ' ').trim();
  const bank = kaal(readdirSync(new URL('nederlands/tekstenbank/data/', SITE)).map(f => lees(`nederlands/tekstenbank/data/${f}`)).join(' ') + lees('nederlands/verhalen-lezen/data.js') + lees('nederlands/stijlfiguren-in-gedichten/data.js') + lees('nederlands/spelling/bronkaarten/bronnen-en-reclame-bronnen.js') + lees('frans/literatuur/vragen.js'));
  for (const h of Object.values(HULP)) for (const t of teksten(h)) for (const citaat of [t, ...A[sleutels(t)[0]].teksten].flatMap(z => [...z.matchAll(/[‘](.+?)[’](?![a-z])/g)].map(m => kaal(m[1]))))
    if (citaat.split(' ').length >= 3) assert.ok(!bank.includes(citaat), `staat in de oefenstof: ${citaat}`);
});
