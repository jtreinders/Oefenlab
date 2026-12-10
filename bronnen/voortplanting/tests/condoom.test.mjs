import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import assert from 'node:assert/strict';
import test from 'node:test';

const bestand = new URL('../../../site/biologie/voortplanting/vp-tekeningen.js', import.meta.url);
const js = readFileSync(bestand, 'utf8');
const ctx = { window: {} };
runInNewContext(js.replace('window.VP =', 'window.frame = condoomBeeld; window.VP ='), ctx);
const frame = ctx.window.frame;

test('alle getekende tussenstanden blijven geldig en hebben een herkenbaar aangehecht tuutje', () => {
  for (let i = 0; i <= 290; i++) {
    const beeld = frame(i / 10);
    for (const s of Object.values(beeld)) assert.doesNotMatch(s, /NaN|undefined|Infinity/);
  }
  assert.match(frame(8).condoom, /vp-cond-huls.*vp-cond-tuut.*vp-cond-rolrand/);
  assert.match(frame(12.8).condoom, /vp-cond-tuut/);
  assert.doesNotMatch(frame(12.8).condoom, /vp-cond-vulling/);
});

test('sperma begint bij het spuitkanaal en volgt de getekende plasbuis tot in het tuutje', () => {
  const beeld = frame(14.5);
  const d = beeld.penis.split('class="vp-p-plasbuis"')[1].match(/d="([^"]+)"/)[1];
  const route = beeld.stroom.match(/d="([^"]+)"/)[1];
  assert.match(route, /^M418 248 Q407 254 400 270 C399 292 388 304 372 310 L/);
  assert.ok(route.includes(d.slice(d.indexOf('C399 292'))));
  assert.doesNotMatch(route, /M400 214/);
  assert.notEqual(beeld.stroom, frame(15).stroom);
  assert.doesNotMatch(beeld.condoom, /vp-cond-vulling/);
  assert.match(frame(16.2).condoom, /vp-cond-vulling/);
});

test('de rolrand vasthouden, afdoen, knopen en weggooien zijn aparte stappen', () => {
  assert.match(frame(19).condoom, /stroke-dasharray="6 4"/);
  assert.match(frame(21.3).condoom, /class="vp-cond-huls" transform="translate\(-/);
  assert.match(frame(23).condoom, /vp-cond-los.*vp-cond-opening/);
  assert.doesNotMatch(frame(23).condoom, /vp-cond-huls|vp-cond-knoop/);
  assert.match(frame(25.5).condoom, /vp-cond-los.*vp-cond-knoop/);
  assert.notEqual(frame(24).condoom, frame(25.5).condoom);
  assert.match(frame(28.8).pak, /prullenbak/);
});
