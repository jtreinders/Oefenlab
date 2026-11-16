import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { selecteerMedia, mediaURL, frameURL } from '../../site/afbeeldingen/media.js';
const lijst = JSON.parse(await readFile(new URL('../../site/media/catalogus.json', import.meta.url)));
const v = selecteerMedia(lijst, { id: 'neerslag-cuso4-na3po4' });
assert.equal(v.soort, 'video');
assert.ok(mediaURL(v.pad).endsWith('/site/media/video/neerslag-cuso4-na3po4.mp4'));
assert.equal(selecteerMedia(lijst, { soort: 'video', onderwerp: 'kopersulfaat' }).soort, 'video');
const d = selecteerMedia(lijst, { id: 'draaier-teclubrander' });
assert.ok(frameURL(d, 0).endsWith('/media/draaiers/teclubrander/01.webp'));
assert.ok(frameURL(d, d.aantal - 1).endsWith(`/${String(d.aantal).padStart(2, '0')}.webp`));
// Goedkeuringsgrens: een niet-goedgekeurd item wordt nooit gekozen.
const geblokkeerd = lijst.map((m) => m.id === v.id ? { ...m, status: 'controle_nodig' } : m);
assert.equal(selecteerMedia(geblokkeerd, { id: v.id }), null);
assert.equal(selecteerMedia(lijst, { id: 'bestaat-niet' }), null);
for (const slecht of ['https://voorbeeld.nl/a.mp4', '/media/a.mp4', 'media/../x.mp4', 'img/a.webp']) assert.throws(() => mediaURL(slecht));
console.log(`Media: ${lijst.length} items, selectie, goedkeuringsgrens en padbeveiliging geslaagd.`);
