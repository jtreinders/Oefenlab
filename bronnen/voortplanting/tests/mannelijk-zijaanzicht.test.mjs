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

test('de condoomanimatie gebruikt de goedgekeurde zijdoorsnede', () => {
  const basis = tekenen(0);
  const condoom = fig.condoom().svg;
  assert.match(condoom, /vp-bovenbeen|vp-p-balzak/);
  const context = beeld => beeld.match(/<g aria-hidden="true">.*?<\/g>/)[0];
  assert.equal(context(condoom), context(basis));
  for (const id of ['balzak', 'bijbal', 'teelbal']) {
    assert.equal(getPath(condoom, 'class="vp-p-' + id + '"'), getPath(basis, 'class="vp-p-' + id + '"'));
  }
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

test('de nieuwe bovenbeencontour is context en het zaadblaasje blijft gericht aanklikbaar', () => {
  const svg = tekenen(0);
  assert.match(svg, /<g aria-hidden="true"><path class="vp-bovenbeen"/);
  assert.doesNotMatch(svg, /data-id="bovenbeen"/);
  const beeldZaadblaasje = getPath(svg, 'class="vp-p-zaadblaasje"');
  assert.ok(beeldZaadblaasje);
  assert.equal(beeldZaadblaasje, getPath(svg, 'class="vp-hit" data-id="zaadblaasje"'));
  assert.notEqual(beeldZaadblaasje, getPath(svg, 'class="vp-p-zaadleider"'));
});

test('de wortel blijft in het bekken en volgt de schacht bij elke animatiestand', () => {
  function wortelpad(svg, deel) {
    return svg.match(new RegExp('class="vp-wortel-' + deel + '" d="([^"]+)"'))[1];
  }
  for (const [deel, bekkenpunt] of [['bol', '421 304'], ['rug', '392 296']]) {
    const rust = wortelpad(tekenen(0), deel);
    assert.notEqual(rust, wortelpad(tekenen(1), deel));
    for (let i = 0; i <= 20; i++) {
      const svg = tekenen(i / 20);
      const vorm = wortelpad(svg, deel);
      assert.ok(vorm.includes(bekkenpunt), 'zelfde aanhechting in het bekken');
      assert.ok(svg.split('data-id="zwellichaam"')[1].includes('d="' + vorm + '" class="vp-hitvlak"'));
    }
  }
});

test('afspelen tekent de erectie voordat de zaadcellen zichtbaar worden', () => {
  let volgendFrame, druk;
  const knop = {
    addEventListener(soort, fn) { if (soort === 'click') druk = fn; },
    setAttribute() {}, removeEventListener() {}
  };
  const cellen = [];
  const laag = { appendChild(cel) { cellen.push(cel); }, insertBefore() {} };
  const route = { getTotalLength() { return 100; }, getPointAtLength(x) { return { x, y: 100 }; } };
  const penis = { innerHTML: '' };
  const svg = {
    querySelector(sel) { return { '.vp-penis': penis, '.vp-route': route, '.vp-laag': laag }[sel]; },
    querySelectorAll() { return []; }, classList: { add() {} }
  };
  const testContext = {
    window: {}, requestAnimationFrame(fn) { volgendFrame = fn; return 1; }, cancelAnimationFrame() {},
    document: { hidden: false, createElementNS() {
      return { attrs: {}, setAttribute(k, v) { this.attrs[k] = v; } };
    } }
  };
  runInNewContext(readFileSync(new URL('../../../site/biologie/voortplanting/vp-tekeningen.js', import.meta.url), 'utf8'), testContext);
  const stop = testContext.window.VP.fig.weg({ wie: 'man', knop }).start({ querySelector: () => svg });
  const rust = penis.innerHTML;
  assert.match(rust, /vp-wortel-bol/);
  assert.equal(cellen[0].attrs.opacity, 0);
  druk(); druk(); // pauze en hervat
  for (let ms = 0; ms <= 4700; ms += 50) volgendFrame(ms);
  assert.notEqual(penis.innerHTML, rust);
  assert.match(penis.innerHTML, /vp-wortel-bol/);
  assert.equal(cellen[0].attrs.opacity, 0);
  for (let ms = 4750; ms <= 5200; ms += 50) volgendFrame(ms);
  assert.equal(cellen[0].attrs.opacity, 1);
  stop();
});
