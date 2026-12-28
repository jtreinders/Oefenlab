import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { runInNewContext } from 'node:vm';

const bron = new URL('../../site/nederlands/taal-herkennen/taal.js', import.meta.url);
const html = await readFile(new URL('index.html', bron), 'utf8');
// De hulpknoppen (gedeeld/uitleghulp.js) hebben een eigen test; hier staat een lege plaatsvervanger.
const script = "const window = { UitlegHulp: { html: () => '', koppel() {}, hervat: () => null } }, HULP = {};\n" + (await readFile(bron, 'utf8')).replace(/^import \{ HULP \} from .*;$/m, '');
const data = JSON.parse(await readFile(new URL('../tekstenbank/data/leerjaar-1.json', bron), 'utf8'));

// Laad het werkelijke appscript en de centrale gepubliceerde bank. Een minimale
// DOM-adapter vangt de gerenderde knoppen op en bewaart de echte localStorage-aanroepen.
async function app(estado = { tab: 'vrij', voortgang: { fig: { best: 9, gehaald: true } } }) {
  const elements = new Map(), writes = [];
  let opties = [];
  const node = () => ({ innerHTML: '', textContent: '', dataset: {}, focus() {}, querySelectorAll: () => [], setAttribute() {} });
  const element = s => {
    if (!elements.has(s)) elements.set(s, node());
    return elements.get(s);
  };
  const doc = {
    querySelector: element,
    querySelectorAll: s => {
      if (s !== '[data-opt]') return [];
      opties = [...element('#left').innerHTML.matchAll(/<button[^>]+data-opt="(\d+)"[^>]*>(.*?)<\/button>/g)]
        .map(m => ({ ...node(), dataset: { opt: m[1] }, label: m[2], disabled: m[0].includes('disabled') }));
      return opties;
    }
  };
  const api = await runInNewContext(`(async () => { ${script}\n
    return { S, STAPPEN, ZINNEN, BETOGEN, vraagZin, vraagBetoog, dias, R, nieuweVraag, renderVraag, controleer, verder };
    })()`, {
      document: doc, location: { search: '' }, URLSearchParams, console,
      localStorage: { getItem: sleutel => sleutel === 'taalherkennen_staat' ? JSON.stringify(estado) : null,
        setItem: (sleutel, waarde) => writes.push({ sleutel, waarde: JSON.parse(waarde) }) },
      setTimeout: f => f(), fetch: async url => {
        assert.equal(url, '../tekstenbank/data/leerjaar-1.json');
        return { json: async () => data };
      }
    });
  return { ...api, element, writes, opties: () => opties };
}
const asPlain = v => JSON.parse(JSON.stringify(v));

test('centrale antwoordcodes en waarheidsstatus blijven toegankelijk: 20 feitelijke beweringen en 20 meningen', async () => {
  const a = await app();
  assert.equal(a.ZINNEN.length, 40);
  const juist = a.ZINNEN.filter(r => r.antwoord === 'feit' && r.waar === true);
  const onjuist = a.ZINNEN.filter(r => r.antwoord === 'feit' && r.waar === false);
  assert.equal(juist.length, 15);
  assert.equal(onjuist.length, 5);
  assert.equal(a.ZINNEN.filter(r => r.antwoord === 'mening' && r.waar === null).length, 20);
  assert.deepEqual(asPlain(a.ZINNEN), data.taal_herkennen.feit_of_mening);
  for (const r of a.ZINNEN) {
    const v = a.vraagZin(r);
    assert.deepEqual(asPlain(v.opties), ['feit', 'mening']);
    assert.equal(v.goed, r.antwoord);
    assert.deepEqual(asPlain(v.optieLabels), { feit: 'Feitelijke bewering', mening: 'Mening' });
  }
});
test('feedback onderscheidt onjuiste, brononderbouwde en persoonlijke feitelijke beweringen van meningen', async () => {
  const a = await app();
  for (const r of a.ZINNEN) {
    const v = a.vraagZin(r);
    assert.match(v.hint, /kan waar of onwaar zijn/);
    if (r.waar === false) {
      assert.match(v.uitleg, /^Een onjuiste feitelijke bewering\./);
      assert.match(v.uitleg, /geen feit en ook geen mening/);
      assert.doesNotMatch(v.uitleg, /toch een feit/);
    } else if (r.antwoord === 'feit' && r.controlebron) {
      assert.match(v.uitleg, /^Een juiste feitelijke bewering: een feit\./);
    } else if (r.antwoord === 'feit') {
      assert.match(v.uitleg, /^Een feitelijke bewering\. Je kunt in de beschreven situatie nagaan of de zin klopt\./);
      assert.doesNotMatch(v.uitleg, /juiste feitelijke|een feit\./);
    } else {
      assert.match(v.uitleg, /^Een mening\. Let op het woord/);
    }
  }
  const dia = a.dias().find(d => d.kop === 'Een onjuiste feitelijke bewering');
  assert.match(dia.tekst, /geen feit en ook geen mening/);
  dia.beeld();
  assert.match(a.element('#caption').innerHTML, /Controleerbaar, maar niet waar/);
  assert.match(html, /Alleen een ware feitelijke bewering is een feit/);
  assert.doesNotMatch(script + html, /ook .*is een feit als je|toch een feit|een feit dat niet klopt/i);
});
test('zichtbare knop kiest de oude code; twee pogingen, drempel en bestaande voortgang blijven werken', async () => {
  const a = await app();
  const stap = a.STAPPEN.find(s => s.id === 'feit');
  assert.equal(stap.ronde, 10); assert.equal(stap.gehaald, 8);
  const v = a.vraagZin(a.ZINNEN.find(x => x.waar === false));
  const ronde = { stap, vragen: [v, ...Array(9).fill(v)], i: 0, res: [] };
  a.R.oefen = ronde;
  a.S.tab = 'oefen';
  a.nieuweVraag(ronde);
  a.renderVraag(ronde);
  assert.equal(a.opties()[0].label, 'Feitelijke bewering');
  a.opties()[1].onclick();
  assert.equal(ronde.q.poging, 1); assert.equal(ronde.q.hint, true); assert.equal(ronde.q.fout, true);
  assert.equal(a.opties()[1].disabled, true);
  a.opties()[0].onclick();
  assert.equal(ronde.q.goed, true);
  assert.match(a.element('#left').innerHTML, /geen feit en ook geen mening/);
  a.verder(ronde);
  for (let i = 1; i < 10; i++) {
    a.opties()[0].onclick();
    assert.equal(ronde.q.goed, true);
    a.verder(ronde);
  }
  assert.equal(ronde.res.length, 10);
  assert.deepEqual(asPlain(a.S.voortgang), { fig: { best: 9, gehaald: true }, feit: { best: 9, gehaald: true } });
  assert.equal(a.writes.at(-1).sleutel, 'taalherkennen_staat');
  assert.deepEqual(a.writes.at(-1).waarde.voortgang, asPlain(a.S.voortgang));
});
test('betoogrollen blijven exact uit de bank; oefenronde blijft gebalanceerd', async () => {
  const a = await app();
  const bronBetogen = data.taal_herkennen.items.filter(r => r.type === 'betoog');
  assert(a.BETOGEN.length > 0);
  for (const b of a.BETOGEN) {
    const origineel = bronBetogen.find(r => r.id === b.id);
    assert.equal(b.rol[origineel.standpunt], 'standpunt');
    assert.equal(b.rol[origineel.feit], 'feit');
    for (const z of origineel.argumenten) assert.equal(b.rol[z], 'argument');
    for (const z of origineel.toelichting || []) assert.equal(b.rol[z], 'toelichting');
    for (const z of [origineel.mening_geen_argument].flat().filter(Boolean)) assert.equal(b.rol[z], 'mening');
    for (const [z, rol] of Object.entries(b.rol)) {
      if (rol === 'toelichting') assert(a.vraagBetoog(b, 'argument').check(z));
      else assert(a.vraagBetoog(b, rol).check(z));
    }
  }
  const stap = a.STAPPEN.find(s => s.id === 'feit');
  for (let i = 0; i < 100; i++) {
    const ronde = stap.maak();
    assert.equal(ronde.length, 10);
    const zinnen = ronde.filter(v => v.opties);
    const feitelijk = zinnen.filter(v => v.goed === 'feit').length;
    assert.equal(feitelijk, Math.ceil(zinnen.length / 2));
    assert.equal(zinnen.filter(v => v.goed === 'mening').length, Math.floor(zinnen.length / 2));
    assert.equal(ronde.filter(v => v.klik === 'zin').length, 10 - zinnen.length);
  }
});
