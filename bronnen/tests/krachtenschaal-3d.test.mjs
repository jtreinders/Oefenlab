// Krachtenschaal in 3D (#2042): zelfde schaal als in 2D, en geen lengte die het antwoord op een open opgave verraadt.
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const html = readFileSync(new URL('../../site/natuurkunde/hefbomen-katrollen.html', import.meta.url), 'utf8');
const nodig = {};
globalThis.document = {createElement: () => ({getContext: () => ({measureText: t => ({width: t.length * 30}), fillRect() {}, fillText() {}})}), querySelector: s => nodig[s] ?? null};
globalThis.window = {};
const regel = html.split('\n').find(r => r.startsWith('function krachtSchaal('));
const krachtSchaal = new Function('const SCHAALLIJN=40;' + regel + ';return krachtSchaal;')();
const modelbron = readFileSync(new URL('../hefbomen/hefbomen-work/model.js', import.meta.url), 'utf8');
new Function('window', 'globalThis', modelbron)(window, window);
window.Hefbomen = {krachtSchaal, model: window.HefbomenModel};
const {leverModel, pulleyModel} = await import('../../site/gedeeld/ruimte-hefbomen.js');
const {forceModel} = await import('../../site/gedeeld/ruimte-krachten.js');

const basis = {pivot: 1.5, point: 2.5, angle: -90, F: 100, left: .5, right: 2.5, F1: 100, F2: 100, mass: 0, weights: [], guides: true, kind: 'loose', load: 20, pull: 0};
const teksten = m => m.labels.map(l => l.userData.text);
const lijn = m => { const l = []; m.g.traverse(o => { if (o.name === 'krachtenschaal') l.push(o.geometry.parameters.height); }); return Math.max(0, ...l); };
// lengte van een pijl = steel + kegel
const pijlen = m => { const uit = []; m.g.traverse(o => { if (o.geometry?.type === 'ConeGeometry') { const broers = o.parent.children, steel = broers[broers.indexOf(o) - 1]; uit.push(steel.geometry.parameters.height + o.geometry.parameters.height); } }); return uit; };
const hef = s => leverModel(() => ({topic: 2, mode: 'free', step: 0, solved: false, ...s, c: {...basis, ...s.c}}), window.HefbomenModel.arm);

test('hefboom: pijl gedeeld door lijntje geeft de kracht', () => {
  for (const [F1, F2] of [[100, 50], [300, 75], [40, 40]]) {
    const m = hef({c: {F1, F2}}), N = krachtSchaal([F1, F2, 0], 100).N, p = pijlen(m);
    assert.ok(teksten(m).includes(N.toLocaleString('nl-NL') + ' N'));
    assert.ok(Math.abs(p[0] / lijn(m) * N - F1) < 1e-6 && Math.abs(p[1] / lijn(m) * N - F2) < 1e-6);
  }
});
test('hefboom: open opgave en praktijk niet op schaal, kracht 0 geen pijl', () => {
  const a = hef({mode: 'practice', c: {F1: 100, F2: 50}}), p = pijlen(a);
  assert.equal(lijn(a), 0); assert.ok(Math.abs(p[0] - p[1]) < 1e-9);
  assert.ok(teksten(a).includes('Krachtpijlen niet op schaal'));
  assert.ok(teksten(hef({topic: 6})).includes('Krachtpijlen niet op schaal'));
  assert.equal(pijlen(hef({c: {F1: 0, F2: 0}})).length, 0);
  assert.ok(lijn(hef({mode: 'practice', solved: true})) > 0);
});
test('katrol: trekkracht op schaal, verborgen bij een open opgave', () => {
  const maak = s => pulleyModel(() => ({topic: 5, mode: 'free', step: 0, solved: false, ...s, c: {...basis, ...s.c}}));
  const m = maak({}), n = window.HefbomenModel.pulleyGeometry('loose', 0).n;
  assert.ok(Math.abs(pijlen(m)[0] / lijn(m) * krachtSchaal([200], 80).N - 200 / n) < 1e-6);
  for (const s of [{mode: 'practice'}, {c: {guides: false}}, {mode: 'explain', step: 1}]) assert.equal(lijn(maak(s)), 0);
});
test('krachten: lijntje van 1 cm alleen als de schaal in 2D zichtbaar is', () => {
  const api = {S: {taak: {scene: '<polygon class="f-grond" points="420,480 820,480 820,300"/>'}}, P: {x: 600, y: 300, hoek: 270, mm: 30}};
  nodig['#krachtenschaal'] = {hasAttribute: () => false}; nodig['#schaaltekst'] = {textContent: '1 cm ≙ 20 N'};
  const m = forceModel(api);
  assert.ok(teksten(m).includes('1 cm ≙ 20 N')); assert.ok(Math.abs(lijn(m) * 3 - pijlen(m)[0]) < 1e-6);
  assert.match(forceModel(api, true).key, /20 N/);
  nodig['#krachtenschaal'] = {hasAttribute: () => true};
  assert.equal(lijn(forceModel(api)), 0);
});
