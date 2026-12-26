// Gebruik: node --test tests/examentrainer/data.test.cjs
// Controleert de examentrainer-data met de echte kern-code van de trainer:
// - elke vraag vindt zijn eigen context en zijn eigen afbeeldingen (Bron-ID + naam);
// - elk leerdoel bestaat; geen verboden velden (RTTI, OBIT, V1, herkomst, opmerking);
// - kiezen: nooit twee vragen uit één variantgroep, vragen van één bron bij elkaar en in de oorspronkelijke volgorde.
// Getest worden de proefdata (tests/examentrainer/proefdata) en, als die er is, de echte export in site/examentrainer/data.
'use strict';

const assert = require('node:assert/strict');
const { test } = require('node:test');
const fs = require('node:fs');
const path = require('node:path');
const K = require('../../site/examentrainer/kern.js');
const katex = require('../../site/examentrainer/lib/katex/katex.min.js');

const MAPPEN = [path.join(__dirname, 'proefdata'), path.join(__dirname, '../../site/examentrainer/data')];
const VELDEN = new Set(['id', 'ex', 'nr', 'ctx', 'ld', 'tekst', 'cv', 'p', 'soort', 'vorm', 'medium', 'niv', 'vg']);
const VERBODEN = /rtti|obit|v1|herkomst|opmerking|zekerheid|classificatie|vaardigheid|domein/i;
const WAARDEN = {
  soort: ['open', 'gesloten'],
  vorm: ['berekenen', 'meerkeuze', 'uitleggen', 'tekenen', 'invullen', 'open', 'overig'],
  medium: ['tekst', 'afbeelding', 'tabel', 'grafiek', 'geen', 'combinatie'],
  niv: [1, 2, 3],
};

for (const map of MAPPEN) {
  const idxPad = path.join(map, 'index.json');
  if (!fs.existsSync(idxPad)) continue;
  const idx = JSON.parse(fs.readFileSync(idxPad, 'utf8'));
  const naam = path.relative(path.join(__dirname, '../..'), map);

  test(`${naam}: index.json heeft de afgesproken vorm`, () => {
    assert.equal(idx.schema, 1);
    assert.ok(Array.isArray(idx.vakken));
    for (const v of idx.vakken) {
      for (const k of ['id', 'naam', 'niveau', 'bestand']) assert.ok(v[k], `vak mist ${k}`);
      assert.ok(fs.existsSync(path.join(map, v.bestand)), `${v.bestand} ontbreekt`);
    }
  });

  for (const v of idx.vakken || []) {
    const bank = K.prepare(JSON.parse(fs.readFileSync(path.join(map, v.bestand), 'utf8')));

    test(`${naam}/${v.bestand}: elke vraag vindt zijn context, afbeeldingen en leerdoelen`, () => {
      const fouten = [], ids = new Set();
      for (const q of bank.vragen) {
        if (ids.has(q.id)) fouten.push(`${q.id}: dubbel Bank-ID`);
        ids.add(q.id);
        if (!bank.examens[q.ex]) fouten.push(`${q.id}: examen ${q.ex} ontbreekt`);
        if (!bank.examens[q.ex].vragen.includes(q.id)) fouten.push(`${q.id}: staat niet in de vragenlijst van het examen`);
        const c = K.ctxOf(bank, q);
        if (q.ctx && !c) fouten.push(`${q.id}: context ${q.ctx} ontbreekt`);
        for (const t of [q.tekst, q.cv, c ? c.tekst : '']) {
          for (const n of K.imgNames(t)) {
            const pad = path.join(map, decodeURIComponent(K.imgPath(q.ex, n).replace(/^data\//, '')));
            if (!fs.existsSync(pad)) fouten.push(`${q.id}: afbeelding ${q.ex}/${n} ontbreekt`);
          }
        }
        if (!String(q.cv).trim()) fouten.push(`${q.id}: geen correctievoorschrift`);
        if (!(Number.isInteger(q.p) && q.p >= 1)) fouten.push(`${q.id}: punten ${q.p}`);
        if (!q.ld.length || !q._groepen.length) fouten.push(`${q.id}: geen leerdoel of groep`);
        for (const l of q.ld) if (!bank.leerdoelen[l] && !bank.groepen.some((g) => g.id === l)) fouten.push(`${q.id}: leerdoel ${l} onbekend`);
        for (const [k, w] of Object.entries(WAARDEN)) if (!w.includes(q[k])) fouten.push(`${q.id}: ${k} = ${q[k]}`);
      }
      for (const g of bank.groepen) for (const l of g.leerdoelen) if (!bank.leerdoelen[l]) fouten.push(`groep ${g.id}: leerdoel ${l} ontbreekt`);
      assert.deepEqual(fouten, []);
    });

    test(`${naam}/${v.bestand}: geen velden die niet naar de site mogen`, () => {
      for (const q of bank.vragen) {
        for (const k of Object.keys(q)) if (!k.startsWith('_')) assert.ok(VELDEN.has(k), `${q.id}: onverwacht veld ${k}`);
      }
      for (const k of Object.keys(bank)) assert.ok(!VERBODEN.test(k), `onverwacht veld ${k}`);
      const ruw = fs.readFileSync(path.join(map, v.bestand), 'utf8');
      assert.ok(!/"V1-[0-9A-F]{6,}/.test(ruw), 'er staat een V1-code in de data');
    });

    test(`${naam}/${v.bestand}: kiezen houdt variantgroepen en bronnen goed`, () => {
      let seed = 7;
      const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
      for (let ronde = 0; ronde < 50; ronde++) {
        const lijst = K.kies(bank.vragen, 20, rnd);
        assert.ok(lijst.length <= 20 && lijst.length > 0);
        const vg = lijst.filter((q) => q.vg).map((q) => q.vg);
        assert.equal(new Set(vg).size, vg.length, 'twee vragen uit dezelfde variantgroep');
        const gezien = new Set();
        let vorige = null;
        lijst.forEach((q) => {
          const k = K.ctxKey(q) || q.id;
          if (k !== vorige) { assert.ok(!gezien.has(k), `vragen van bron ${k} staan niet bij elkaar`); gezien.add(k); }
          else assert.ok(q._i > lijst[lijst.indexOf(q) - 1]._i, 'bron niet in de oorspronkelijke volgorde');
          vorige = k;
        });
      }
    });

    test(`${naam}/${v.bestand}: alle formules zijn geldige LaTeX (KaTeX)`, () => {
      const fout = [];
      const doe = (id, t) => K.parseBlocks(t, bank.formules).forEach((bl) =>
        (bl.kind === 'p' ? [bl.runs] : bl.rows.flat()).forEach((runs) => runs.forEach((r) => {
          if (!r.math) return;
          try { katex.renderToString(r.math, { throwOnError: true, strict: false }); } catch (e) { fout.push(`${id}: ${r.math.slice(0, 60)}`); }
        })));
      bank.vragen.forEach((q) => { doe(q.id, q.tekst); doe(q.id, q.cv); });
      Object.entries(bank.contexten).forEach(([k, c]) => doe(k, c.tekst));
      assert.deepEqual(fout.slice(0, 20), []);
      if (/economie/.test(v.id)) assert.equal(bank.formules, false, 'bij economie is $ de dollar, geen formule');
    });

    test(`${naam}/${v.bestand}: filters op kenmerken`, () => {
      const alle = K.kandidaten(bank, {});
      assert.equal(alle.length, bank.vragen.length);
      const k = { vorm: new Set(['meerkeuze']), niv: new Set([1]), tijdvak: new Set([1]) };
      for (const q of K.kandidaten(bank, k)) {
        assert.equal(q.vorm, 'meerkeuze'); assert.equal(q.niv, 1); assert.equal(q._tijdvak, 1);
      }
      const g = bank.groepen[0];
      const perGroep = K.kandidaten(bank, { groepen: new Set([g.id]), leerdoelen: new Set(g.leerdoelen) });
      assert.ok(perGroep.length > 0 && perGroep.every((q) => q._groepen.includes(g.id)));
    });
  }
}

test('nakijken: aanvullingen op het correctievoorschrift tellen mee', () => {
  const map = path.join(__dirname, '../../site/examentrainer/data');
  const vraag = (vak, id) => JSON.parse(fs.readFileSync(path.join(map, vak + '.json'), 'utf8')).vragen.find((q) => q.id === id);
  for (const [vak, id, goed] of [
    ['frans-vwo', 'FR-VWO-2019-1-33', 'DB'], ['frans-vwo', 'FR-VWO-2018-2-22', 'AB'], ['frans-vwo', 'FR-VWO-2017-1-38', 'CD'],
    ['frans-vwo', 'FR-VWO-2017-2-40', 'A'], ['nederlands-vwo', 'NE-VWO-2018-2-04', 'CD'], ['nederlands-vwo', 'NE-VWO-2019-1-33', 'CD'],
    ['biologie-gt', 'BI-GT-2022-1-10', 'CD'], ['biologie-vwo', 'BI-VWO-2015-1-29', 'EF'], ['biologie-vwo', 'BI-VWO-2017-1-10', 'DB'],
    ['biologie-vwo', 'BI-VWO-2021-2-30', 'DB'], ['biologie-vwo', 'BI-VWO-2022-2-22', 'AB'], ['economie-gt', 'EC-GT-2021-1-17', 'BC'],
    ['nask1-kb', 'NA1-KB-2013-2-32', 'A'],
  ]) assert.equal(K.goedeLetters(vraag(vak, id).cv), goed, id);
  for (const [vak, id, ja] of [
    ['scheikunde-vwo', 'SK-VWO-2011-1-12', true], ['scheikunde-vwo', 'SK-VWO-2026-2-08', true], ['scheikunde-vwo', 'SK-VWO-2010-1-04', true],
    ['scheikunde-vwo', 'SK-VWO-2021-2-19', false], ['scheikunde-vwo', 'SK-VWO-2022-1-07', false],   // alleen een deelscore
    ['frans-vwo', 'FR-VWO-2013-1-02', false], ['frans-vwo', 'FR-VWO-2013-1-03', true],              // aanvulling later vervangen: 3, niet 2
    ['nederlands-vwo', 'NE-VWO-2022-3-13', true], ['biologie-gt', 'BI-GT-2012-1-16', false], ['aardrijkskunde-gt', 'AK-GT-2011-1-10', true],
  ]) assert.equal(K.altijdPunten(vraag(vak, id)), ja, id);
  assert.equal(K.goedeLetters('B\n*Erratum CV: het antwoord A mag ook goed gerekend worden.*'), 'BA');
  assert.equal(K.goedeLetters('C\n*Aanvulling: ook antwoord A moet worden goedgerekend.*'), 'CA');
  assert.ok(K.altijdPunten({ nr: '5', p: 1, cv: 'Voor vraag 5 moet aan alle kandidaten, ongeacht het gegeven antwoord, de maximumscore van 1 punt worden toegekend' }));
  assert.ok(K.altijdPunten({ nr: '19', p: 4, cv: 'bij deze vraag moeten altijd alle scorepunten worden toegekend, ongeacht of er wel of geen antwoord gegeven is.' }));
});

test('digitaal examen: vraagsoort en punten bij keuzelijsten', () => {
  const src = fs.readFileSync(path.join(__dirname, '../../site/examentrainer/digitaal.js'), 'utf8');
  const S = { st: { antw: {} } };
  const D = new Function('K', 'S', 'esc', '$', src.slice(src.indexOf('  var MK_REGEL'), src.indexOf('  var laadKatexBelofte')) + ';return { soortVan, autoScore };')(K, S, K.esc, null);
  const maak = (tekst, cv, p, vorm = 'invullen') => ({ id: 'X-1', nr: '1', ex: 'X', tekst, cv, p, vorm });
  const score = (q, a) => { S.st.antw = { 'X-1': a }; return D.autoScore({ ...q }); };
  // zelfde keuzes bij elk gat, met een kopregel in het cv; sterretjes horen niet in de keuzes
  const waar = maak('1 [**waar** / **niet waar**]\n2 [**waar** / **niet waar**]\n3 [**waar** / **niet waar**]', 'antwoorden:\n1 niet waar\n2 waar\n3 niet waar\n• per juist antwoord | 1', 3);
  assert.deepEqual(D.soortVan({ ...waar }).goed, [1, 0, 1]);
  assert.deepEqual(D.soortVan({ ...waar }).gaten[0].opties, ['waar', 'niet waar']);
  assert.equal(score(waar, [1, 0, 0]), 2);
  // "indien twee juist: 1"
  const twee = maak('[groter / kleiner] [P / Q] [ja / nee]', 'groter, Q, nee\nindien drie antwoorden juist | 2\nindien twee antwoorden juist | 1\nindien één of geen antwoord juist | 0', 2);
  assert.deepEqual([[0, 1, 1], [0, 1, 0], [0, 0, 0]].map((a) => score(twee, a)), [2, 1, 0]);
  // consequent: een fout telt niet dubbel, dus zelf nakijken
  const cons = maak('[toe / af] [hoger / lager]', 'De kracht neemt **toe**.\nDie is **hoger**.\n• eerste zin goed | 1\n• tweede zin consequent met de eerste | 1', 2);
  assert.equal(score(cons, [0, 0]), 2); assert.equal(score(cons, [1, 1]), null);
  // ook tekenen of zelf schrijven: geen kale keuzelijst
  assert.equal(D.soortVan(maak('Teken F. De kracht is [groter / kleiner].', 'groter', 2, 'tekenen')).type, 'teken');
  assert.equal(D.soortVan(maak('Het is [groter / kleiner], want: …………', 'groter, want', 2)).type, 'open');
});

test('versies achter de eigen bestanden kloppen (geen oude bestanden uit de cache)', () => {
  const uit = require('node:child_process').spawnSync('python3', [path.join(__dirname, '../../bronnen/examentrainer/versie.py'), '--check'], { encoding: 'utf8' });
  assert.equal(uit.status, 0, uit.stdout + uit.stderr);
});

test('opmaak-parser: vet, cursief, tabel en afbeelding', () => {
  const b = K.parseBlocks('**A** tekst *schuin* {img:x.png}\nkop | 1\nrij | 2');
  assert.equal(b.length, 2);
  assert.deepEqual(b[0].runs.map((r) => r.b ? 'b' : r.i ? 'i' : r.img ? 'img' : 't'), ['b', 't', 'i', 't', 'img']);
  assert.equal(b[1].kind, 'table');
  assert.equal(b[1].rows.length, 2);
  assert.ok(!K.blocksHtml('EX', '<script>').includes('<script>'), 'tekst wordt niet ge-escaped');
  assert.equal(K.imgPath('NA2-GT-2017-1', 'a b.png'), 'data/afbeeldingen/NA2-GT-2017-1/a%20b.png');
});

test('NaSk-bronherstel: onvolledige vragen weg, alleen complete examens in de lijst', () => {
  const map = path.join(__dirname, '../../site/examentrainer/data');
  for (const [vak, prefix, aantal] of [
    ['nask1-gt', '[Concept-antwoord', 13],
    ['nask1-kb', '[Concept-antwoord', 6],
    ['nask2-gt', '[Correctievoorschrift ontbreekt', 44],
  ]) {
    const data = JSON.parse(fs.readFileSync(path.join(map, vak + '.json'), 'utf8'));
    const geblokkeerd = data.vragen.filter((q) => q.cv.startsWith(prefix));
    assert.equal(geblokkeerd.length, aantal);
    const bank = K.prepare(data);
    const examens = K.heleExamens(bank, vak);
    assert.ok(examens.length > 0);
    for (const q of geblokkeerd) {
      assert.equal(bank.byId[q.id], undefined, q.id);
      assert.ok(!examens.includes(q.ex), q.ex);
    }
    if (vak === 'nask1-kb') {
      const ex = 'NA1-KB-2007-2';
      assert.ok(examens.includes(ex));
      assert.ok(K.imgNames(bank.byId[ex + '-32'].tekst).includes(ex + '_v31u.webp'));
    }
  }
});
