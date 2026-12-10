import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import assert from 'node:assert/strict';
import test from 'node:test';

const context = { window: {} };
runInNewContext(readFileSync(new URL('../../../site/biologie/voortplanting/vp-tekeningen.js', import.meta.url), 'utf8'), context);
const { fig } = context.window.VP;
const getPath = (svg, prefix) => svg.split(prefix)[1]?.match(/<path d="([^"]+)"/)?.[1];
const ids = (svg, cls) => [...svg.matchAll(new RegExp('class="' + cls + '" data-id="([^"]+)"', 'g'))].map(m => m[1]).sort();
const tekenen = e => fig.man({ e, klik() {} }).svg;

test('rust, erectie en tussenstanden hebben dezelfde 13 labels en raakvlakken', () => {
  for (let i = 0; i <= 20; i++) {
    const svg = tekenen(i / 20);
    const labels = ids(svg, 'vp-deel');
    assert.equal(labels.length, 13);
    assert.deepEqual(labels, ids(svg, 'vp-hit'));
    assert.equal(new Set(labels).size, labels.length);
    assert.doesNotMatch(svg, /NaN|undefined/);
  }
  assert.match(fig.man({ namen: false }).svg, /zonder-namen/);
});

test('balzak, bijbal en teelbal hebben exact dezelfde vorm als hun raakvlak', () => {
  const svg = tekenen(0);
  for (const id of ['balzak', 'bijbal', 'teelbal']) {
    const beeld = getPath(svg, 'class="vp-p-' + id + '"');
    assert.ok(beeld);
    assert.equal(getPath(svg, 'class="vp-hit" data-id="' + id + '"'), beeld);
  }
});

test('de getekende en aanklikbare plasbuis bewegen samen', () => {
  const ur = e => {
    const svg = tekenen(e);
    const beeld = getPath(svg, 'class="vp-p-plasbuis"');
    assert.ok(beeld);
    assert.equal(getPath(svg, 'class="vp-hit" data-id="plasbuis"'), beeld);
    return beeld;
  };
  assert.notEqual(ur(0), ur(1));
});

test('de animatie gebruikt de zaadleider en bewegende plasbuis als één route', () => {
  const animatie = fig.weg({ wie: 'man' });
  assert.equal(typeof animatie.start, 'function');
  const route = animatie.svg.match(/class="vp-route" d="([^"]+)"/)[1];
  const zaadleider = getPath(tekenen(0), 'class="vp-p-zaadleider"');
  const plasbuis = getPath(tekenen(1), 'class="vp-p-plasbuis"');
  assert.ok(route.includes(zaadleider.replace(/^M\d+ \d+ /, '')));
  assert.ok(route.endsWith(plasbuis.slice(plasbuis.indexOf(' L', plasbuis.indexOf('372 310')))));
  assert.equal((route.match(/M/g) || []).length, 1);
});

test('het externe beeld in de condoomanimatie toont geen doorsnede', () => {
  const condoom = fig.condoom();
  assert.match(condoom.svg, /vp-p-balzak/);
  assert.doesNotMatch(condoom.svg, /vp-p-teelbal|vp-p-bijbal/);
});

test('klikken en Enter sturen het juiste orgaan naar dezelfde oefenlogica', () => {
  const events = [];
  const node = id => ({ dataset: { id }, classList: { toggle() {} }, handlers: {},
    addEventListener(action, fn) { this.handlers[action] = fn; } });
  const label = node('balzak');
  const raakvlak = node('teelbal');
  const svg = {
    querySelectorAll(sel) {
      return sel === '.vp-deel' ? [label] : sel === '.vp-hit' ? [raakvlak] : [raakvlak, label];
    }
  };
  fig.man({ klik: (id, info) => events.push([id, info.naam]) }).start({ querySelector: () => svg });
  raakvlak.handlers.click();
  let voorkomen = false;
  label.handlers.keydown({ key: 'Enter', preventDefault() { voorkomen = true; } });
  assert.equal(voorkomen, true);
  assert.deepEqual(events, [['teelbal', 'teelbal'], ['balzak', 'balzak']]);
});
