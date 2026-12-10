import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import assert from 'node:assert/strict';
import test from 'node:test';

const map = new URL('../../../site/biologie/voortplanting/', import.meta.url);
const ctx = { window: {} };
runInNewContext(readFileSync(new URL('vp-tekeningen.js', map), 'utf8'), ctx);
const { fig } = ctx.window.VP;

test('de vijf kaarten hebben zes lokale WebP-beelden en leesbare namen', () => {
  const { html, svg } = fig.verzorging({thema: 'middelen'});
  assert.equal(svg, undefined);
  assert.equal((html.match(/<li class="vp-product/g) || []).length, 5);
  const fotos = [...html.matchAll(/<img src="(beelden\/menstruatie\/[^"]+\.webp)" width="416" height="416" decoding="async" alt="([^"]+)">/g)];
  assert.equal(fotos.length, 6);
  assert.equal(new Set(fotos.map(f => f[1])).size, 6);
  for (const [, pad, alt] of fotos) {
    const data = readFileSync(new URL(pad, map));
    assert.equal(data.toString('ascii', 0, 4), 'RIFF');
    assert.equal(data.toString('ascii', 8, 12), 'WEBP');
    assert.ok(alt.length > 10);
  }
  assert.match(html, /Zonder huls/);
  assert.match(html, /Met huls/);
  assert.match(html, /niet op schaal/);
});

test('tampon inbrengen en condoom omdoen behouden hun SVG', () => {
  assert.match(fig.verzorging({thema: 'tampon'}).svg, /<svg/);
  assert.match(fig.condoom().svg, /<svg/);
  assert.equal(typeof fig.condoom().start, 'function');
});
