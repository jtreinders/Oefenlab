import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import assert from 'node:assert/strict';
import test from 'node:test';

const context = { window: {} };
runInNewContext(readFileSync(new URL('../../../site/biologie/voortplanting/vp-tekeningen.js', import.meta.url), 'utf8'), context);
const { fig } = context.window.VP;
const svg = fig.verzorging({ thema: 'tampon' }).svg;

test('zijdoorsnede met open vaginakanaal en aparte plasbuis', () => {
  for (const id of ['contour', 'endeldarm', 'blaas', 'plasbuis', 'vagina', 'kanaal', 'baarmoeder', 'touwtje', 'tampon']) {
    assert.equal((svg.match(new RegExp('class="vp-tz-' + id + '"', 'g')) || []).length, 1, id);
  }
  assert.doesNotMatch(svg, /clitoris|NaN|undefined/);
  assert.match(svg, /baarmoederhals/);
  assert.match(svg, /je onderrug/);
});

test('tampon en touwtje blijven onderscheiden van de plasbuis en baarmoeder', () => {
  assert.match(svg, /vp-tz-tampon" transform="translate\(369 321\) rotate\(-54\.5\)/);
  assert.match(svg, /vp-tz-touwtje" d="M353 343 .*309 408 .*288 436"/);
  assert.match(svg, /vp-tz-plasbuis" d="M321 296 .*287 381"/);
  assert.match(svg, /vp-tz-kanaal" d="M309 408 /);
});
