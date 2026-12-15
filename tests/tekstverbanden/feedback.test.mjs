import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';

const bron = readFileSync(new URL('../../site/nederlands/tekstverbanden/tv.js', import.meta.url), 'utf8');
const bank = JSON.parse(readFileSync(new URL('../../site/nederlands/tekstenbank/data/leerjaar-1.json', import.meta.url), 'utf8'));
const nodes = new Map();
const node = s => {
  if (!nodes.has(s)) nodes.set(s, { innerHTML: '', textContent: '', focus() {} });
  return nodes.get(s);
};
const context = vm.createContext({
  URLSearchParams, location: { search: '' }, setTimeout,
  localStorage: { getItem() { return null; }, setItem() {} },
  document: { querySelector: node, querySelectorAll: () => [] },
  fetch: async () => ({ json: async () => bank }),
});
const uitvoeren = code => vm.runInContext(code, context);

// Gebruik de echte render- en feedbackpaden met een vaste bestaande banktekst.
await uitvoeren(`(async () => {
  ${bron.slice(0, bron.lastIndexOf('try {'))}
  await laad();
  globalThis.oefen = () => {
    const t = TEKST.find(t => t.id === 'lj1-hoofd-04');
    const stap = STAPPEN.find(s => s.id === 'tekst');
    S.tab = 'oefen';
    return R.oefen = { stap, vragen: [vraagTekst(t, 'hoofd'), vraagTekst(t, 'bij')], i: 0, res: [], t };
  };
  globalThis.handel = { renderVraag, nieuweVraag, controleer, verder };
  globalThis.vrij = toon => {
    S.tab = 'vrij';
    S.vrij = { soort: 'tekst', i: 0 };
    VT.toon = toon;
    renderVrij();
  };
})()`);
const kies = (r, zin) => { r.q.gekozen = zin; context.handel.controleer(r, zin); };
const labels = () => [...node('#stage').innerHTML.matchAll(/class="rollabel">(.*?)</g)].map(m => m[1]);

for (const poging of ['goed', 'tweede poging fout']) {
  test(`hoofdzaakfeedback verraadt geen bijzaak: ${poging}`, () => {
    const r = context.oefen();
    const [hoofd, ...bijzaken] = Object.keys(r.t.rol);
    assert.ok(bijzaken.length > 1);
    context.handel.nieuweVraag(r);
    context.handel.renderVraag(r);
    assert.deepEqual(labels(), []);
    if (poging === 'goed') kies(r, hoofd);
    else {
      kies(r, bijzaken[0]);
      assert.deepEqual(labels(), []);
      kies(r, bijzaken[1]);
    }
    assert.deepEqual(labels(), ['hoofdzaak']);
    assert.match(node('#caption').innerHTML, /Hoofdzaak gemarkeerd/);
    for (const zin of bijzaken) assert.ok(!r.q.fb.html.includes(zin));
    context.handel.verder(r);
    assert.deepEqual(labels(), []);
    for (const zin of bijzaken) assert.equal(r.vragen[r.i].check(zin), true);
    assert.equal(r.vragen[r.i].check(hoofd), false);
    kies(r, bijzaken[1]);
    assert.equal(r.q.goed, true);
    assert.equal(labels().filter(rol => rol === 'bijzaak').length, bijzaken.length);
    for (const zin of bijzaken) assert.ok(r.q.fb.html.includes(zin));
  });
}

test('Vrij proberen toont de gekozen markeringen onafhankelijk van elkaar', () => {
  context.vrij({});
  assert.deepEqual(labels(), []);
  context.vrij({ hoofd: true });
  assert.deepEqual(labels(), ['hoofdzaak']);
  context.vrij({ bij: true });
  assert.deepEqual(new Set(labels()), new Set(['bijzaak']));
});
