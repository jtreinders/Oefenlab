import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { verifyBaseline } from './baseline.mjs';

test('Historische modellen, correctie en sessies uit 2.19.0 (volledig)', async () => {
  const fixture = JSON.parse(readFileSync(new URL('./v219-baseline.json', import.meta.url)));
  assert.equal(fixture.version, '2.19.0');
  await verifyBaseline(fixture);
});
