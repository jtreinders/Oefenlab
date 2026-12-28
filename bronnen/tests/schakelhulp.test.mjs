// Schakelingen bouwen en Practicum: het relais open en de inklapbare panelen op de telefoon.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const lees = p => readFileSync(new URL('../../site/natuurkunde/schakelingenlab/' + p, import.meta.url), 'utf8');
const code = lees('schakelhulp.js');
globalThis.window = globalThis; globalThis.document = { createElement: () => ({}), head: { append() {} }, addEventListener() {} };
new Function(code)();
test('beide paginas laden het bestand en tonen het open relais', () => {
  for (const p of ['schakelingenlab.html', 'practicum.html']) { const h = lees(p); assert.ok(h.includes('<script src="schakelhulp.js">')); assert.ok(h.includes('window.relaisBeeld.zet(el, this.on, this.Ic)')); assert.ok(h.includes("c.kind === 'beeld'")); }
});
test('het beeld volgt de toestand van het relais', () => {
  const k = new Map(), el = { classList: { toggle: (n, a) => k.set(n, a) } };
  window.relaisBeeld.zet(el, true, .06); assert.deepEqual([k.get('rb-aan'), k.get('rb-stroom')], [true, true]);
  window.relaisBeeld.zet(el, false, .01); assert.deepEqual([k.get('rb-aan'), k.get('rb-stroom')], [false, true]);
  window.relaisBeeld.zet(el, false, 0); assert.equal(k.get('rb-stroom'), false);
  for (const t of ['NC', 'NO', 'COM', 'spoel', 'anker']) assert.ok(window.relaisBeeld.svg().includes(`>${t}<`));
});
