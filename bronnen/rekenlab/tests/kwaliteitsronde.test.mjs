import {createHash} from 'node:crypto';
import {skills} from '../../../site/wiskunde/rekenlab/skills.mjs';
import {check} from '../../../site/wiskunde/rekenlab/check.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import {generate} from '../../../site/wiskunde/rekenlab/generators.mjs';
import {newLearner, skillState} from '../../../site/wiskunde/rekenlab/adaptive.mjs';
import {Practice} from '../../../site/wiskunde/rekenlab/session.mjs';
import {recover} from '../../../site/wiskunde/rekenlab/recovery.mjs';
import {learnerHint, questionHint} from '../../../site/wiskunde/rekenlab/language.mjs';
import {newGame} from '../../../site/wiskunde/rekenhuis/storage.mjs';
import {reward} from '../../../site/wiskunde/rekenhuis/rewards.mjs';
import {oracle} from './oracle-v2.mjs';

test('Herlaad een herhaalreeks met inhoudsbewijs uit een lange tabel', () => {
  const skillId = 'rk.b.014';
  const learner = newLearner();
  const state = skillState(learner, skillId);
  Object.assign(state, {mastered: true, masteredAt: 0, lastPractice: 0});
  learner.firstMastery[skillId] = {skillId, at: 0, eventId: 'eerste-beheersing'};
  const now = 8 * 86400000;
  const practice = new Practice(learner);
  practice.start({skillIds: [skillId], sessionId: 'herhaling-tabel', now});
  const question = generate(practice.session.pending);
  assert.ok(question.features.contentKey.length > 200);
  practice.submit(question.questionId, question.answer.oplossingen[0], now);
  const review = structuredClone(state.review);
  assert.deepEqual(review.contents, [question.features.contentKey]);
  const restored = recover(JSON.parse(JSON.stringify(practice.snapshot())));
  assert.equal(restored.warning, null);
  assert.deepEqual(restored.practice.learner.skills[skillId].review, review);
});

const historischeReeksen = {
  '2.26.0': '14899402a66614137afd7880ba3c37979cfa6054467f9ca94142b4855512a6b2',
  '2.27.0': '5858b4a40f4d168143be5d30eb83f5eb8debc2c9f20994a7c25cd49625db4654',
  '2.28.0': '4d9dae309924225b476993d8a43ee38917422a5e5a6733065f812560a015b656',
  '2.29.0': '267413c658701b21df82ba1d7ad9b8b0e7ce9597e656c784a3ecd25a8fa0108e',
  '2.30.0': '094559febd68319b1d60ef2ae1b775dfd9d5848dd722b76a9e7cbc16752c875c',
};
for (const [generatorVersion, verwacht] of Object.entries(historischeReeksen)) {
  test(generatorVersion + ' behoudt de oorspronkelijke opgaven van alle actieve vaardigheden', () => {
    const hash = createHash('sha256');
    for (const [skillId, {variants}] of Object.entries(skills)) {
      for (const variant of variants) for (const tier of [1, 2, 3, 4, 5]) {
        for (const seed of [0, 41, 123456789]) {
          hash.update(JSON.stringify(generate({skillId, variant, tier, seed, generatorVersion})) + '\n');
        }
      }
    }
    assert.equal(hash.digest('hex'), verwacht);
  });
}

test('Machten met negatief grondtal vragen om de pariteit van de exponent', () => {
  const tekens = new Set();
  for (let seed = 0; seed < 32; seed++) {
    const q = generate({skillId: 'rk.g.047', tier: 4, variant: 'waarde', seed});
    const match = /\((-\d+)\)\^\((\d+)\)/.exec(q.prompt);
    if (!match) continue;
    const [, grondtal, exponent] = match;
    const waarde = Array.from({length: Number(exponent)}, () => Number(grondtal)).reduce((a, b) => a * b, 1);
    tekens.add(Math.sign(waarde));
    assert.equal(check(q, {antwoord: waarde}).correct, true);
    assert.equal(check(q, {antwoord: -waarde}).correct, false);
  }
  assert.deepEqual(tekens, new Set([-1, 1]));
});

test('Een breuk met het wiskundige minteken houdt de gevraagde breuknotatie', () => {
  const question = {rules: {}, answer: {kind: 'fraction', value: '-1/2', simplified: true}};
  assert.equal(check(question, '−1/2').correct, true);
  assert.equal(check(question, '−2/4').correct, false);
  const metNoemer = {...question, answer: {kind: 'fraction', value: '-1/2', denominator: 4}};
  assert.equal(check(metNoemer, '−2/4').correct, true);
  assert.equal(check(metNoemer, '−1/2').correct, false);
});

test('Op de hoogste tier volgt een oppervlakte- of inhoudsfactor uit overeenkomstige lengtes', () => {
  for (const [variant, macht] of [['oppervlakte', 2], ['inhoud', 3]]) {
    const richtingen = new Set();
    for (let seed = 0; seed < 24; seed++) {
      const q = generate({skillId: 'rk.v.021', variant, tier: 5, seed});
      const [, oud, nieuw, maat] = q.prompt.match(/origineel (\d+) cm en in de kopie (\d+) cm\. De oorspronkelijke \w+ is (\d+)/).map(Number);
      assert.equal(check(q, {factor: `${nieuw ** macht}/${oud ** macht}`, maat: `${maat * nieuw ** macht}/${oud ** macht}`}).correct, true);
      assert.equal(check(q, {factor: `${nieuw}/${oud}`, maat: `${maat * nieuw ** macht}/${oud ** macht}`}).correct, false);
      richtingen.add(Math.sign(nieuw - oud));
    }
    assert.deepEqual(richtingen, new Set([-1, 1]));
  }
});

test('De eerste hint bij wisselen naar vreemde valuta noemt de kosten vóór de omrekening', () => {
  const q = generate({skillId: 'rk.v.026', variant: 'vaste-kosten', tier: 1, seed: 8});
  const getallen = q.prompt.match(/\d+,\d+/g).map(s => Number(s.replace(',', '')));
  const [koersCent, budgetCent, kostenCent] = getallen;
  assert.match(q.answer.hints[0], /voordat de rest wordt gewisseld/);
  assert.equal(check(q, {bedrag: `${(budgetCent - kostenCent) * koersCent}/10000`}).correct, true);
  assert.equal(check(q, {bedrag: `${budgetCent * koersCent - kostenCent * 100}/10000`}).correct, false);
});

test('Pythagoras rondt pas af nadat alle lengtes in centimeters staan', () => {
  for (const tier of [4, 5]) for (const variant of ['schuine-zijde', 'rechthoekszijde']) {
    for (let seed = 0; seed < 24; seed++) {
      const q = generate({skillId: 'rk.m.037', tier, variant, seed});
      const lengtes = [...q.prompt.matchAll(/(\d+) (mm|cm)/g)].map(([, n, eenheid]) => Number(n) / (eenheid === 'mm' ? 10 : 1));
      const [a, b] = lengtes;
      assert.equal(lengtes.length, 2);
      const waarde = (variant === 'schuine-zijde' ? Math.hypot(a, b) : Math.sqrt((a + b) * (a - b))).toFixed(1);
      assert.equal(check(q, {waarde}).correct, true, q.prompt);
    }
  }
});

test('Goniometrie laat bij een gegeven teller ook de noemer berekenen', () => {
  const delen = new Set();
  for (let seed = 0; seed < 64; seed++) {
    const q = generate({skillId: 'rk.m.038', tier: 5, variant: 'zijde', seed});
    const [, graden, bekend, maat, onbekend] = q.prompt.match(/(\d+)°\. De (\w+) zijde bij A is (\d+) cm\. Bereken de (\w+) zijde/);
    const hoek = Number(graden) * Math.PI / 180;
    const zijden = {schuine: 1, aanliggende: Math.cos(hoek), overstaande: Math.sin(hoek)};
    const waarde = (Number(maat) * zijden[onbekend] / zijden[bekend]).toFixed(1);
    assert.equal(check(q, {waarde}).correct, true, q.prompt);
    if (q.answer.explanation.includes('÷')) delen.add(onbekend);
  }
  assert.deepEqual(delen, new Set(['schuine', 'aanliggende']));
});

test('Een schuin geconstrueerde zijde heeft de juiste afstand, loodlijn en richting', () => {
  for (const tier of [4, 5]) for (let seed = 0; seed < 24; seed++) {
    const q = generate({skillId: 'rk.m.042', tier, variant: 'loodrecht-construeren', seed});
    const [a, b] = q.data.meetbeeld.punten.map(p => p.positie);
    const [, afstand, richting] = q.prompt.match(/BC is (\d+) eenheden lang en C ligt (boven|onder)/);
    const antwoorden = [];
    for (let dx = -afstand; dx <= afstand; dx++) for (let dy = -afstand; dy <= afstand; dy++) {
      if (dx ** 2 + dy ** 2 !== Number(afstand) ** 2 || (b[0] - a[0]) * dx + (b[1] - a[1]) * dy !== 0) continue;
      if ((richting === 'boven' && dy > 0) || (richting === 'onder' && dy < 0)) antwoorden.push({x: b[0] + dx, y: b[1] + dy});
    }
    assert.equal(antwoorden.length, 1);
    assert.equal(check(q, antwoorden[0]).correct, true, q.prompt);
  }
});

test('Tabelwaarden en grafiekpunten vormen afzonderlijk inhoudsbewijs', () => {
  for (const [skillId, variant] of [['rk.b.002', 'maximum'], ['rk.b.009', 'tabel'], ['rk.b.012', 'periode']]) {
    const eerste = generate({skillId, variant, seed: 1});
    const tweede = generate({skillId, variant, seed: 2});
    assert.equal(eerste.prompt, tweede.prompt);
    assert.notDeepEqual(eerste.data.round4xVisual, tweede.data.round4xVisual);
    assert.notEqual(eerste.features.contentKey, tweede.features.contentKey);
  }
  for (let seed = 0; seed < 32; seed++) {
    const q = generate({skillId: 'rk.b.002', variant: 'maximum', tier: 5, seed});
    const rijen = q.data.round4xVisual.tafels[0].rows;
    const intervallen = rijen.slice(1).map(([naam, waarde], i) => [rijen[i][0] + ' naar ' + naam, waarde - rijen[i][1]]);
    const [interval, aantal] = q.data.fields.length === 2
      ? intervallen.reduce((a, b) => a[1] > b[1] ? a : b)
      : intervallen.find(([naam]) => q.prompt.includes('van ' + naam + '?'));
    assert.equal(check(q, q.data.fields.length === 2 ? {interval, aantal} : {aantal}).correct, true);
  }
});

test('Bij een onbekende sector volgt de waarde uit de andere drie sectoren', () => {
  for (const variant of ['aandeel', 'sectorhoek', 'aantal']) {
    const q = generate({skillId: 'rk.b.023', variant, tier: 5, seed: 41});
    const sectoren = q.data.verbandbeeld.sectoren;
    assert.equal(sectoren.filter(s => s.maatOnbekend).length, 1);
    const aandeel = 100 - sectoren.filter(s => !s.maatOnbekend).reduce((som, s) => som + s.aandeel, 0);
    const totaal = Number(q.prompt.match(/totaal (\d+)/)?.[1]);
    const waarde = variant === 'aandeel' ? aandeel : variant === 'sectorhoek' ? 360 * aandeel / 100 : totaal * aandeel / 100;
    assert.equal(check(q, {waarde}).correct, true);
  }
});

test('Keuzevragen over domeinen, weergave en onbekenden variëren de positie van het antwoord', () => {
  for (const [skillId, variant] of [['rk.b.014','domein'],['rk.b.018','domein'],['rk.b.024','ongeschikt'],['rk.b.036','onbekende']]) {
    const posities = new Set();
    for (let seed = 0; seed < 24; seed++) {
      const q = generate({skillId, variant, tier: 5, seed});
      const [veld] = q.data.fields;
      posities.add(veld.options.indexOf(q.answer.oplossingen[0][veld.id]));
    }
    assert.ok(posities.size > 1, skillId);
  }
});

test('Vergelijkingen combineren boekingskosten en een eenmalige toeslag', () => {
  const q = generate({skillId: 'rk.b.036', variant: 'opstellen', tier: 5, seed: 7});
  const [, boekingen, vastPerBoeking, factor, toeslag, totaal] =
    /zijn (\d+) boekingen.*€ (\d+) per boeking, de variabele kosten € (\d+) .*toeslag van € (\d+) .*betaalt € (\d+)/.exec(q.prompt).map(Number);
  assert.equal(check(q, {factor, vast: boekingen * vastPerBoeking + toeslag, totaal}).correct, true);
  assert.equal(check(q, {factor, vast: boekingen * (vastPerBoeking + toeslag), totaal}).correct, false);
});

test('Kansuitleg toont bij zekerheid en onmogelijkheid dezelfde schrijfwijze als de invoer', () => {
  const gezien = new Set();
  for (let seed = 0; seed < 80; seed++) {
    const q = generate({skillId: 'rk.b.030', tier: 3, variant: 'noteren', seed});
    const fiches = q.data.round4s.visual.uitkomsten;
    const sterren = fiches.filter(n => n === 'Ster').length;
    if (sterren !== 0 && sterren !== fiches.length) continue;
    const komma = sterren === 0 ? '0,0' : '1,0';
    assert.ok(q.answer.explanation.includes('oftewel ' + komma + ' en'));
    assert.equal(check(q, {breuk: sterren + '/' + fiches.length, komma, procent: 100 * sterren / fiches.length}).correct, true);
    gezien.add(komma);
  }
  assert.deepEqual(gezien, new Set(['0,0', '1,0']));
});

test('Een oefenreeks blijft bij de laatste beschikbare hint', () => {
  const skillId = 'rk.b.002';
  const p = new Practice();
  p.start({skillIds: [skillId], sessionId: 'twee-hints', seed: 1});
  const q = generate(p.session.pending);
  assert.equal(q.answer.hints.length, 2);
  assert.equal(p.hint(), q.answer.hints[0]);
  assert.equal(p.hint(), q.answer.hints[1]);
  const {practice} = recover(p.snapshot());
  assert.equal(practice.hint(), q.answer.hints[1]);
});

for (const generatorVersion of Object.keys(historischeReeksen)) {
 test(generatorVersion + ' hervat en registreert meetantwoorden in het oorspronkelijke cohort', () => {
  const skillId = 'rk.m.001';
  const now = 1000;
  const p = new Practice();
  p.start({skillIds: [skillId], sessionId: 'oud-5d-' + generatorVersion, now});
  p.session.generatorVersion = p.session.pending.generatorVersion = generatorVersion;
  const {practice, warning} = recover(p.snapshot());
  assert.equal(warning, null);
  const a = generate(practice.session.pending);
  assert.equal(practice.submit(a.questionId, a.answer.oplossingen[0], now).correct, true);
  const b = practice.next(now);
  assert.equal(b.generatorVersion, generatorVersion);
  assert.notEqual(a.variant, b.variant);
  assert.equal(practice.learner.skills[skillId].history[0].generatorVersion, generatorVersion);
});
}

test('Instrumenten hebben ook bij kleine metingen een mogelijk meetbereik', () => {
  const nieuweUitkomsten = new Set();
  const decimaal = s => Number(s.replace(',', '.'));
  for (let seed = 0; seed < 100; seed++) {
    const q = generate({skillId: 'rk.m.010', variant: 'vorm-b', tier: 5, seed});
    const {b, budget, tools} = q.data.instruments;
    const waarden = tools.flatMap(tool => {
      const [min, max, stap, fout] = [tool.min, tool.max, tool.step, tool.error].map(decimaal);
      assert.ok(max - min >= stap);
      const grens = Math.round(100 * (stap + 2 * fout)) / 100;
      nieuweUitkomsten.add(max >= decimaal(b));
      return [grens, Number(max >= decimaal(b)), Number(grens <= decimaal(budget))];
    });
    assert.equal(check(q, waarden.join(';')).correct, true);
  }
  assert.deepEqual(nieuweUitkomsten, new Set([true, false]));
});

test('Bij gelijke oppervlakte of omtrek verraadt de keuzevolgorde het tegenvoorbeeld niet', () => {
  const posities = new Set();
  for (let seed = 0; seed < 24; seed++) {
    const q = generate({skillId: 'rk.m.016', variant: 'tegenvoorbeeld', seed});
    const [a, b, c, d] = q.prompt.match(/\d+/g).map(Number);
    assert.ok(a * b === c * d ? a + b !== c + d : a + b === c + d);
    const conclusie = a * b === c * d ? 'Hun omtrek verschilt.' : 'Hun oppervlakte verschilt.';
    assert.equal(check(q, {waarde: conclusie}).correct, true);
    posities.add(q.data.fields[0].options.indexOf(conclusie));
  }
  assert.ok(posities.size > 1);
});

test('Opslagmaten kunnen in beide richtingen over meerdere voorvoegsels worden omgerekend', () => {
  const byteFactor = {B:1, kB:10 ** 3, MB:10 ** 6, GB:10 ** 9, KiB:2 ** 10, MiB:2 ** 20, GiB:2 ** 30};
  for (const tier of [4, 5]) for (let seed = 0; seed < 24; seed++) {
    const q = generate({skillId: 'rk.m.041', variant: 'omrekenen', tier, seed});
    const [, doel, maat, bron] = q.prompt.match(/Hoeveel (\w+) is ([\d,]+) (\w+)/);
    const waarde = Number(maat.replace(',', '.')) * byteFactor[bron] / byteFactor[doel];
    assert.equal(check(q, {waarde}).correct, true);
  }
});
test('Een hoger gewogen gemiddelde gebruikt alle drie groepen', () => {
  for (const variant of ['groepen', 'frequenties']) {
    const q = generate({skillId: 'rk.b.027', variant, tier: 5, seed: 33});
    const rows = q.data.round4xVisual.tafels[0].rows.map(row => row.slice(-2));
    assert.equal(rows.length, 3);
    const waarnemingen = rows.flatMap(([n, aantal]) => Array(aantal).fill(n));
    const juisteWaarde = (waarnemingen.reduce((a, b) => a + b, 0) / waarnemingen.length).toFixed(2);
    assert.equal(check(q, {waarde: juisteWaarde}).correct, true);
  }
});

test('Algoritmen wisselen op een hogere tier van stap en stoppen vóór een extra optelling', () => {
  for (const variant of ['doorlopen', 'stopvoorwaarde', 'resultaat']) {
    const q = generate({skillId: 'rk.b.034', variant, tier: 5, seed: 1});
    const [start, grens, even, oneven, voorstel] = q.prompt.match(/\d+/g).map(Number);
    const paar = even + oneven;
    const eerste = start % 2 ? oneven : even;
    // Beide stappen zijn oneven, dus iedere twee stappen keren terug naar dezelfde pariteit.
    const paren = Math.floor((grens - start - 1) / paar);
    const midden = start + paren * paar;
    const n = midden + eerste >= grens ? 1 : 2;
    const eind = n === 1 ? midden + eerste : midden + paar;
    const waarde = variant === 'doorlopen' ? eind : variant === 'stopvoorwaarde' ? 2 * paren + n : voorstel === eind ? 'Ja' : 'Nee';
    assert.equal(check(q, {waarde}).correct, true);
  }
});


test('Wortelbenadering gebruikt op hogere tiers tienden of honderdsten als grenzen', () => {
  for (const tier of [4, 5]) for (const variant of ['hoofdwortel', 'tussen-kwadraten']) {
    for (let seed = 0; seed < 24; seed++) {
      const q = generate({skillId: 'rk.g.048', variant, tier, seed});
      const n = Number(q.prompt.match(/√([\d,]+)/)[1].replace(',', '.'));
      const decimalen = tier - 3;
      const schaal = 10 ** decimalen;
      const wortel = Math.sqrt(n);
      const getal = richting => (richting(wortel * schaal) / schaal).toFixed(decimalen);
      const raw = variant === 'hoofdwortel' ? {wortel: wortel.toFixed(decimalen)} : {onder: getal(Math.floor), boven: getal(Math.ceil)};
      assert.equal(check(q, raw).correct, true, q.prompt);
    }
  }
});

test('Kaartkansen oefenen op niveau 3 meerdere gunstige aantallen', () => {
  const uitkomsten = new Set();
  for (let seed = 0; seed < 32; seed++) {
    const q = generate({skillId: 'rk.b.031', variant: 'kaartjes', tier: 3, seed});
    const kleur = q.prompt.match(/een (blauw|groen) kaartje/)[1];
    const kaarten = q.data.round4t.visual.uitkomsten;
    const gunstig = kaarten.filter(([, k]) => k === kleur).length;
    uitkomsten.add(gunstig);
    const gelijkkansig = 'Elk kaartje heeft bij blind trekken evenveel kans.';
    assert.equal(check(q, {gunstig, totaal: kaarten.length, kans: gunstig + '/' + kaarten.length, gelijkkansig}).correct, true);
  }
  assert.ok(uitkomsten.size >= 4);
});

test('Spreidingsvragen wisselen welke reeks breder is en kunnen verschillende medianen hebben', () => {
  const uitkomsten = new Set();
  for (let seed = 0; seed < 32; seed++) {
    const q = generate({skillId:'rk.b.029', variant:'samenvatting', tier:5, seed});
    const rows = q.data.round4xVisual.tafels[0].rows;
    const [a,b] = [1,2].map(i => rows.map(row => row[i]).sort((x,y) => x-y));
    const mediaan = a[2] === b[2] ? 'De medianen zijn gelijk.' : 'De mediaan van B is hoger.';
    const reeks = a.at(-1)-a[0] > b.at(-1)-b[0] ? 'A' : 'B';
    assert.equal(check(q, {mediaan, spreiding: reeks + ' heeft de grootste spreidingsbreedte.'}).correct, true);
    uitkomsten.add(mediaan+reeks);
  }
  assert.equal(uitkomsten.size, 4);
});

test('Uit dezelfde twee grafieken volgen zowel het snijpunt als een prijsverschil elders', () => {
  for (const variant of ['snijpunt','voor-en-na']) {
    const q = generate({skillId:'rk.b.015', variant, tier:5, seed:9});
    const [a,b] = q.data.verbandbeeld.reeksen.map(r => r.punten);
    const at = variant === 'snijpunt' ? a.findIndex((p,i) => p.y === b[i].y) : Number(q.prompt.match(/bij (\d+) uur/)[1]);
    const raw = variant === 'snijpunt'
      ? {tijd:a[at].x,kosten:a[at].y}
      : {tarief:a[at].y < b[at].y ? 'A' : 'B',verschil:Math.abs(a[at].y-b[at].y)};
    assert.equal(check(q,raw).correct,true);
  }
});

test('Een periodieke grafiek ondersteunt voorspellingen meerdere cycli verder', () => {
  const q = generate({skillId:'rk.b.019', variant:'voorspellen', tier:5, seed:8});
  const punten = q.data.verbandbeeld.reeksen[0].punten;
  const t = Number(q.prompt.match(/t = (\d+)/)[1]);
  const tweedeStart = punten.find((p,i) => i>0 && p.y===punten[0].y).x;
  assert.ok(t > punten.at(-1).x + tweedeStart);
  assert.equal(check(q,{waarde:punten.find(p => p.x === t % tweedeStart).y}).correct,true);
});

test('Bij dezelfde gegevens kunnen twee verschillende diagramvormen passen', () => {
  const q = Array.from({length:24},(_,seed) => generate({skillId:'rk.b.024', variant:'passend', tier:5, seed}))
    .find(vraag => vraag.prompt.includes('temperatuur'));
  assert.equal(check(q,{eerste:'Lijndiagram',tweede:'Tabel'}).correct,true);
  assert.equal(check(q,{eerste:'Lijndiagram',tweede:'Lijndiagram'}).correct,false);
});

test('Hoekrelaties gebruiken naast de hoeksom ook een verhouding of een verschil', () => {
  for (const tier of [4,5]) for (const variant of ['driehoek','rechte-lijn','rond-punt']) {
    const q = generate({skillId:'rk.m.028', variant, tier, seed:9});
    const {hoeklabels} = q.data.meetbeeld;
    const bekend = hoeklabels.slice(0,-2).map(s => Number(s.replace('°','')));
    const over = (variant === 'rond-punt' ? 360 : 180) - bekend.reduce((a,b) => a+b,0);
    const [, n] = q.prompt.match(/is ([\d,]+)(?: keer|° groter)/);
    const relatie = Number(n.replace(',', '.'));
    const waarde = tier === 4 ? over/(1+relatie) : (over-relatie)/2;
    assert.equal(check(q,{waarde}).correct,true);
  }
});

test('Inhoud laat ook hoogte of diameter terugrekenen met meerdere eenheden', () => {
  for (const tier of [4,5]) for (const variant of ['cilinder','kegel','bol']) {
    const q = generate({skillId:'rk.m.040', variant, tier, seed:9});
    const [, coefficient, eenheid] = q.prompt.match(/inhoud ([\d,]+) × π (L|cm³)/);
    const n = Number(coefficient.replace(',','.')) * (eenheid === 'L' ? 1000 : 1);
    const factor = variant === 'kegel' ? 3 : 1;
    const getal = tekst => Number(q.prompt.match(tekst)?.[1]);
    const waarde = tier === 4 && variant !== 'bol' ? factor*n/getal(/straal (\d+) cm/)**2
      : variant === 'bol' ? 2*Math.cbrt(n*3/4) : 2*Math.sqrt(factor*n/(getal(/hoogte van (\d+) mm/)/10));
    assert.equal(check(q,{waarde:Math.round(waarde)}).correct,true);
  }
});

test('2.30.0 laat breuken reduceren, een voorstel controleren en voorstellen vergelijken', () => {
  // Probeer alle mogelijke delers, onafhankelijk van de breukenbibliotheek.
  const ggd = (a, b) => {
    for (let deler = Math.min(a, b); deler >= 1; deler--) {
      if (a % deler === 0 && b % deler === 0) return deler;
    }
  };
  const merk = new Set();
  for (const variant of ['proper', 'improper']) for (const tier of [3, 4, 5]) {
    const structuren = new Set();
    const posities = new Set();
    for (let seed = 0; seed < 32; seed++) {
      const q = generate({skillId: 'b.simplify', generatorVersion: '2.30.0', tier, variant, seed});
      const [bron, voorgesteld] = q.prompt.match(/\d+\/\d+/g);
      const [n, d] = bron.split('/').map(Number);
      assert.equal(n > d, variant === 'improper');
      const factor = ggd(n, d);
      assert.ok(factor > 1 && Array.from({length: factor - 2}, (_, i) => i + 2).some(i => factor % i === 0));
      const breuk = `${n / factor}/${d / factor}`;
      structuren.add(q.features.coverageKey);
      if (tier === 3) {
        assert.ok(check(q, breuk).correct);
        assert.equal(check(q, bron).candidate, 'not-simplified');
        continue;
      }

      const gelijkwaardig = tekst => {
        const [teller, noemer] = tekst.split('/').map(Number);
        return teller * d === n * noemer;
      };
      const opties = tier === 5 ? q.data.fields.find(f => f.id === 'voorstel').options : [voorgesteld];
      const juist = opties.filter(gelijkwaardig);
      assert.equal(juist.length, 1);
      assert.ok(opties.every(optie => {
        const [teller, noemer] = optie.split('/').map(Number);
        return teller > 0 && (variant === 'improper' ? teller > noemer : teller < noemer);
      }));
      posities.add(opties.indexOf(juist[0]));
      const [teller, noemer] = juist[0].split('/').map(Number);
      const deler = ggd(teller, noemer);
      merk.add(`${variant}:${tier}:${deler === 1}`);
      const invoer = {deler, breuk, ...(tier === 5 ? {voorstel: juist[0]} : {})};
      assert.ok(check(q, invoer).correct);
      assert.match(check(q, {...invoer, deler: deler + 1}).fieldFeedback.deler, /allebei/);
      assert.match(check(q, {...invoer, breuk: bron}).fieldFeedback.breuk, /verder/);
      assert.match(learnerHint(q, questionHint(q)), tier === 4 ? /hele getal/ : /gelijkwaardige/);
      if (tier === 5) {
        assert.match(check(q, {...invoer, voorstel: opties.find(o => !gelijkwaardig(o))}).fieldFeedback.voorstel, /gelijkwaardige/);
      }
    }
    if (tier === 5) assert.equal(posities.size, 2);
    assert.deepEqual([...structuren].sort(), [
      ['different-primes', 'repeated-prime'],
      ['verify-simplification:complete', 'verify-simplification:reducible'],
      ['compare-and-verify:complete', 'compare-and-verify:reducible'],
    ][tier - 3]);
  }
  assert.equal(merk.size, 8, 'Beide varianten bevatten al volledige en nog verder te vereenvoudigen voorstellen.');
});

test('2.30.0 laat cirkeldelen herkennen, omrekenen, vergelijken en het verschil bepalen', () => {
  const situaties = new Set();
  for (const variant of ['herkennen', 'omrekenen']) for (const tier of [3, 4, 5]) {
    for (let seed = 0; seed < 32; seed++) {
      const q = generate({skillId: 'rk.m.029', generatorVersion: '2.30.0', tier, variant, seed});
      const herkennen = variant === 'herkennen';
      const deelA = herkennen ? q.data.meetbeeld.deel : q.prompt.match(/De (straal|diameter) van cirkel A/)[1];
      const [a, b] = Array.from(q.prompt.matchAll(/([\d,]+) (cm|mm)\b/g));
      const cm = ([, waarde, eenheid]) => Number(waarde.replace(',', '.')) / (eenheid === 'mm' ? 10 : 1);
      const aIsStraal = deelA.toLowerCase() === 'straal';
      const diameterA = cm(a) * (aIsStraal ? 2 : 1);
      const diameterB = b ? cm(b) * (aIsStraal ? 1 : 2) : null;
      const veld = id => q.data.fields.find(f => f.id === id);
      const maat = (id, cm) => Number((cm * (veld(id).label.endsWith('mm') ? 10 : 1)).toFixed(2));
      const invoer = herkennen ? {onderdeel: deelA} : {};
      situaties.add(`${variant}:${tier}:${deelA}:${a[2]}`);
      if (tier < 5) {
        invoer.maatA = maat('maatA', diameterA / (aIsStraal ? 1 : 2));
        if (tier === 4) {
          assert.notEqual(a[2], b[2]);
          const verschil = Number((diameterA - diameterB).toFixed(2));
          invoer.vergelijking = verschil === 0 ? 'Even groot' : verschil > 0 ? 'Cirkel A' : 'Cirkel B';
          situaties.add(`${variant}:${invoer.vergelijking}`);
        } else if (!herkennen) {
          assert.ok(!veld('maatA').label.endsWith(a[2]));
        }
      } else {
        assert.notEqual(a[2], b[2]);
        invoer.maatA = maat('maatA', diameterA);
        invoer.maatB = maat('maatB', diameterB);
        invoer.verschil = maat('verschil', Math.abs(diameterA - diameterB));
        assert.match(check(q, {...invoer, verschil: invoer.verschil + 1}).fieldFeedback.verschil, /kleinste diameter/);
      }

      assert.deepEqual(Object.keys(invoer).sort(), q.data.fields.map(f => f.id).sort());
      assert.ok(check(q, invoer).correct, q.prompt);
      assert.match(check(q, {...invoer, maatA: invoer.maatA * 2}).fieldFeedback.maatA, /diameter/);
      assert.match(q.answer.hints[0], tier === 3 && herkennen ? /middelpunt/ : /1 cm is 10 mm/);
    }
  }
  assert.equal(situaties.size, 30, 'Beide eenheden, beide lijnstukken en alle vergelijkingsuitkomsten komen voor.');
});

test('Breuken en cirkeldelen behouden hun reeksversie, antwoorden en muntbeloning na hervatten', () => {
  for (const versie of [...Object.keys(historischeReeksen), '2.31.0']) {
    for (const skillId of ['b.simplify', 'rk.m.029']) {
      const now = 1000;
      let practice = new Practice();
      skillState(practice.learner, skillId).tier = 5;
      practice.start({skillIds: [skillId], sessionId: `${versie}-${skillId}`, now, seed: 1252});
      practice.session.generatorVersion = versie;
      practice.session.pending.generatorVersion = versie;
      practice.internal = null;
      const hervat = () => {
        const {practice: restored, warning} = recover(JSON.parse(JSON.stringify(practice.snapshot())));
        assert.equal(warning, null);
        assert.deepEqual(restored.summary(), practice.summary());
        practice = restored;
      };
      for (let beurt = 0; beurt < 10; beurt++) {
        const opgave = practice.question();
        assert.equal(opgave.generatorVersion, versie);
        if (beurt === 0) {
          const hint = practice.hint();
          assert.ok(hint);
          hervat();
          assert.deepEqual(practice.question(), opgave);
          assert.equal(practice.session.pending.helped, true);
        }
        const intern = generate(practice.session.pending);
        const goed = skillId === 'b.simplify' ? oracle(intern) : intern.answer.oplossingen[0];
        const rij = practice.submit(intern.questionId, goed, now);
        assert.equal(rij.correct, true);
        assert.equal(rij.helped, beurt === 0);
        hervat();
        assert.deepEqual(practice.submit(intern.questionId, 'ander antwoord', now), rij);
        if (beurt < 9) practice.next(now);
      }

      const result = practice.summary();
      assert.equal(result.allTenCorrect, true);
      assert.ok(result.results.every(rij => rij.generatorVersion === versie));
      const huis = newGame();
      const ontvangst = reward(huis, result);
      assert.equal(ontvangst.answers, 20);
      assert.equal(ontvangst.completion + ontvangst.perfect, 10);
      assert.throws(() => reward(huis, result), /al beloond/);
      assert.equal(huis.coins - huis.startCoins, ontvangst.total);
    }
  }
});

test('Mengsels vragen op stap 4 een totaal in liters en op stap 5 de hoeveelheid van één ingrediënt', () => {
 for (const tier of [4, 5]) {
  const situaties = new Set();
  for (let seed = 0; seed < 32; seed++) {
   const q = generate({skillId:'rk.v.022', variant:'mengsel', tier, seed});
   const [, sapdelen, waterdelen, liter] = q.prompt.match(/Op (\d+) delen sap gebruik je (\d+) delen water\. (?:Maak|Je hebt) ([\d,]+) L/);
   const [sap, water] = [Number(sapdelen), Number(waterdelen)];
   // Parseer de decimale liters als gehele mL. Geen zwevendekomma-afronding.
   const [heel, fractie = ''] = liter.split(',');
   const ml = Number(heel) * 1000 + Number(fractie.padEnd(3, '0'));
   const perDeel = ml / (tier === 4 ? sap + water : sap);
   assert.ok(Number.isInteger(perDeel));
   const antwoord = {perDeel, water: perDeel * water,
    ...(tier === 4 ? {sap: perDeel * sap} : {samen: perDeel * (sap + water)})};
   assert.equal(check(q, antwoord).correct, true);
   const fout = check(q, {...antwoord, perDeel: ml});
   assert.equal(fout.correct, false);
   assert.match(fout.fieldFeedback.perDeel, /gegeven hoeveelheid/);
   situaties.add(q.features.contentKey);
  }
  assert.ok(situaties.size >= 24);
 }
});

test('Een rechte lijn gebruikt op hoge stappen een bekende hoek naast de relatie tussen resthoeken', () => {
 for (const tier of [4, 5]) {
  const situaties = new Set();
  for (let seed = 0; seed < 32; seed++) {
   const q = generate({skillId:'rk.m.028', variant:'rechte-lijn', tier, seed});
   const [, hoek, relatie] = q.prompt.match(/Gegeven: (\d+)°.* is ([\d,]+)(?: keer|° groter)/);
   const parameter = Number(relatie.replace(',', '.'));
   const rest = 180 - Number(hoek);
   const x = tier === 4 ? rest / (parameter + 1) : (rest - parameter) / 2;
   assert.ok(x > 0 && x < rest / 2);
   assert.equal(check(q, {waarde:String(x).replace('.', ',')}).correct, true);
   assert.match(check(q, {waarde:rest - x}).fieldFeedback.waarde, /andere onbekende hoek/);
   situaties.add(q.features.contentKey);
  }
  assert.ok(situaties.size >= 20);
 }
});

test('Goniometrie kiest de verhouding en berekent die uit gelijke of gemengde eenheden', () => {
 for (const tier of [4, 5]) {
  const rollen = new Set(), posities = new Set();
  for (let seed = 0; seed < 32; seed++) {
   const q = generate({skillId:'rk.m.038', variant:'verhouding', tier, seed});
   const [, tellerRol, teller, eenheid, noemerRol, noemer] =
    q.prompt.match(/de (\w+) zijde (\d+) (mm|cm) en de (\w+) zijde (\d+) cm/);
   const verhouding = noemerRol === 'aanliggende' ? 'Tangens' : tellerRol === 'aanliggende' ? 'Cosinus' : 'Sinus';
   const cm = Number(teller) / (eenheid === 'mm' ? 10 : 1);
   const waarde = (cm / Number(noemer)).toFixed(2).replace('.', ',');
   const opties = q.data.fields.find(field => field.id === 'verhouding').options;
   assert.equal(eenheid, tier === 5 ? 'mm' : 'cm');
   assert.equal(check(q, {verhouding, waarde}).correct, true);
   assert.equal(check(q, {verhouding: opties.find(k => k !== verhouding), waarde}).correct, false);
   if (tier === 5) assert.match(check(q, {verhouding, waarde:teller / noemer}).fieldFeedback.waarde, /dezelfde eenheid/);
   rollen.add(verhouding);
   posities.add(opties.indexOf(verhouding));
  }
  assert.equal(rollen.size, 3);
  assert.equal(posities.size, 3);
 }
});
