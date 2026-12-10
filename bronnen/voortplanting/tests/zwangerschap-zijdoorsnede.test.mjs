import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import assert from 'node:assert/strict';
import test from 'node:test';

const context = { window: {} };
runInNewContext(readFileSync(new URL('../../../site/biologie/voortplanting/vp-tekeningen.js', import.meta.url), 'utf8'), context);
const { fig } = context.window.VP;
test('iedere week behoudt dezelfde lengte- en vruchtgegevens en alle zeven labels', () => {
  let vorig = 0;
  for (let week = 4; week <= 38; week++) {
    const { svg, cm, vrucht } = fig.zwanger({ week });
    assert.equal(cm, fig.lengte(week));
    assert.equal(vrucht, fig.vrucht(cm));
    assert.ok(cm > vorig);
    vorig = cm;
    assert.doesNotMatch(svg, /NaN|undefined|Infinity/);
    for (const id of ['baarmoederwand', 'placenta', 'navelstreng', 'vruchtvliezen', 'vruchtwater', 'baarmoedermond', week < 8 ? 'embryo' : 'foetus']) {
      assert.match(svg, new RegExp('>' + id + '</text>'));
    }
    assert.match(svg, /vp-zw-lichaam/);
    assert.match(svg, /vp-zw-vruchtwater/);
  }
  assert.equal(fig.zwanger({ week: 4 }).cm, 0.5);
  assert.equal(fig.zwanger({ week: 17 }).cm, 18);
  assert.equal(fig.zwanger({ week: 38 }).cm, 50);
});

test('contour en ligging veranderen, en buiten deze figuur blijft de placenta apart', () => {
  const figuur = week => fig.zwanger({ week }).svg;
  const hoek = svg => Number(svg.match(/class="vp-zw-kind" transform="translate\([^)]+\) rotate\(([^)]+)/)[1]);
  assert.ok(hoek(figuur(17)) < 0);
  assert.ok(hoek(figuur(38)) > 150);
  assert.notEqual(figuur(8).split('class="vp-zw-lichaam"')[1].split('</g>')[0],
    figuur(38).split('class="vp-zw-lichaam"')[1].split('</g>')[0]);
  assert.doesNotMatch(fig.placenta({ stof: 'nicotine' }).svg, /vp-zw-lichaam/);
  assert.doesNotMatch(fig.tweeling().svg, /vp-zw-lichaam/);
});

test('de baarmoeder blijft voor de wervelkolom en de borstcontour groeit geleidelijk', () => {
  let vorig = 0;
  let eerste;
  for (let week = 4; week <= 38; week++) {
    const { svg } = fig.zwanger({ week });
    const buitenwand = svg.match(/class="vp-bm" d="([^"]+)"/)[1];
    const coordinaten = buitenwand.match(/-?\d+(?:\.\d+)?/g).map(Number);
    // De Bézier-curve blijft binnen haar controlepunten. Geen punt
    // komt bij de getekende ruggenwervels (die eindigen vóór x=200).
    assert.ok(coordinaten.filter((_, i) => i % 2 === 0).every(x => x > 200), 'week ' + week);
    const borst = svg.match(/class="vp-zw-borst" d="M([^ ]+)/)[1];
    const omvang = Number(borst);
    if (week === 4) eerste = omvang;
    assert.ok(omvang >= vorig);
    vorig = omvang;
  }
  assert.ok(vorig - eerste > 10);
});

test('de baby kantelt met het hoofd richting bekken en de buik wordt aan het eind minder bol', () => {
  const haal = week => fig.zwanger({ week }).svg;
  const hoek = svg => Number(svg.match(/class="vp-zw-kind" transform="translate\([^)]+\) rotate\(([^)]+)/)[1]);
  const voorkant = svg => {
    const lijf = svg.match(/class="vp-zw-lichaam"><path d="([^"]+)"/)[1];
    return Math.max(...lijf.replace("H336", "L336 491").replace("H135", "L135 31").match(/-?\d+(?:\.\d+)?/g).map(Number)
      .filter((_, i) => i % 2 === 0));
  };
  assert.equal(hoek(haal(29)), -14);
  assert.ok(hoek(haal(29)) < hoek(haal(32)));
  assert.ok(hoek(haal(32)) < hoek(haal(35)));
  assert.ok(hoek(haal(38)) > 180 && hoek(haal(38)) < 215);
  // Niet corrigeren door de baby kleiner te tekenen.
  const schaal = svg => Number(svg.match(/class="vp-zw-kind" transform="[^"]*scale\(([^)]+)\)/)[1]);
  assert.ok(schaal(haal(38)) >= 1);
  assert.ok(voorkant(haal(38)) > 440 && voorkant(haal(38)) < 480);
});
