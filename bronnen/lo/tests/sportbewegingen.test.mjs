/* Modeltests voor Sportbewegingen: techniekvergelijkingen, anatomie en de vragenbank. */
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {runMetrics, running, landingKnee, jumping, jumpTiming, trajectory, throwChain, throwSpeed, lifting, phaseTime, motion, measures, directionTable, versus, balancing} from '../../../site/natuurkunde/bewegingsanalyselab/model.mjs';
import {modules} from '../../../site/natuurkunde/bewegingsanalyselab/inhoud.mjs';
import {muscles, joints, activity} from '../../../site/natuurkunde/bewegingsanalyselab/anatomie.mjs';

test('hardlopen: meer passen bij dezelfde snelheid → voet dichter onder de heup, minder remmen en minder op en neer', () => {
  const slow = runMetrics({speed:3.3, cadence:150, strike:'hiel'});
  const fast = runMetrics({speed:3.3, cadence:180, strike:'hiel'});
  assert.equal(slow.speed, fast.speed);
  assert.ok(fast.step < slow.step);
  assert.ok(fast.land < slow.land);
  assert.ok(fast.brake < slow.brake);
  assert.ok(fast.bounce < slow.bounce);
  assert.ok(landingKnee({speed:3.3, cadence:150, strike:'hiel'}) > landingKnee({speed:3.3, cadence:180, strike:'hiel'}), 'overstrekken: rechtere knie bij landen');
});

test('hardlopen: de steunfase wordt korter bij een hoger tempo', () => {
  const jog = runMetrics({speed:3, cadence:170}), sprint = runMetrics({speed:8, cadence:220});
  assert.ok(sprint.contact < jog.contact);
  assert.ok(sprint.stance < jog.stance);
  assert.ok(jog.stance > .25 && jog.stance < .4);
  assert.ok(sprint.contact > .08 && sprint.contact < .15);
  for (const c of [{speed:2, cadence:220}, {speed:8, cadence:140}]) assert.ok(runMetrics(c).flight > 0, 'er is altijd een zweefmoment');
});

test('hardlopen: de fasen in de uitleg vallen in de juiste fase van het model', () => {
  for (const c of [{speed:3.3, cadence:150, strike:'hiel'}, {speed:3.3, cadence:180, strike:'hiel'}, {speed:7, cadence:205, strike:'voorvoet'}])
    for (const key of ['opvang', 'afzet', 'zwaai', 'voorbereiding']) assert.equal(running(phaseTime('lopen', c, key), c).phaseKey, key);
});

test('springen en landen: korter afremmen geeft een grotere kracht en minder zakken', () => {
  const soft = {height:.35, land:.26, mass:60}, stiff = {...soft, land:.1};
  const t = c => phaseTime('springen', c, 'landen');
  assert.ok(jumping(t(stiff), stiff).landingPeak > jumping(t(soft), soft).landingPeak);
  assert.ok(jumping(t(stiff), stiff).sink < jumping(t(soft), soft).sink);
  for (const key of ['afzet', 'zweef', 'landen']) assert.equal(jumping(phaseTime('springen', soft, key), soft).phaseKey, key);
  assert.ok(jumping(t({...soft, knie:'binnen'}), {...soft, knie:'binnen'}).kneeIn > 0);
  near(jumpTiming(soft).brake, .26);
});

test('werpen: de keten loopt van groot naar klein en geeft een verdere worp dan alleen de arm', () => {
  const peak = (style, key) => { let best = 0, at = 0; for (let i = 0; i <= 110; i++) { const v = throwChain(i/100, style)[key]; if (v > best) { best = v; at = i; } } return at; };
  const order = ['heup', 'romp', 'elleboog', 'hand'].map(k => peak('keten', k));
  assert.deepEqual([...order].sort((a, b) => a - b), order);
  const far = trajectory({style:'keten', angle:38, speed:throwSpeed.keten, drag:.02}).at(-1).x;
  const arm = trajectory({style:'arm', angle:38, speed:throwSpeed.arm, drag:.02}).at(-1).x;
  assert.ok(far > arm);
  assert.equal(throwChain(.4, 'arm').heup, 0);
});

test('kracht: een last ver van het lichaam geeft een groter moment op heup en onderrug', () => {
  const close = lifting(1.4, {lift:'deadlift', techniek:'goed', depth:80, mass:30});
  const far = lifting(1.4, {lift:'deadlift', techniek:'minder', depth:80, mass:30});
  assert.ok(far.hipArm > close.hipArm);
  assert.ok(far.backTorque > close.backTorque);
  const up = lifting(1.4, {lift:'squat', techniek:'goed', depth:80, mass:25}), lean = lifting(1.4, {lift:'squat', techniek:'minder', depth:80, mass:25});
  assert.ok(lean.hipTorque > up.hipTorque);
});

test('anatomie: activiteit noemt alleen bestaande spieren en gewrichten', () => {
  const moves = modules.filter(m => m.id !== 'practicum');
  for (const m of moves) for (const preset of Object.values(m.presets)) {
    const c = preset.config;
    const path = m.id === 'werpen' ? trajectory(c) : null;
    const end = m.id === 'lopen' ? running(0, c).stride : motion[m.id].end(c, path);
    for (let i = 0; i <= 20; i++) {
      const r = motion[m.id].sample(end*i/20, c, path);
      const a = activity(m.id, r, c);
      for (const [k, v] of Object.entries(a.muscles)) { assert.ok(muscles[k], k); assert.ok(['kort', 'lang', 'vast'].includes(v)); }
      for (const [k, v] of Object.entries(a.joints)) { assert.ok(joints[k], k); assert.ok(v >= 1 && v <= 3); }
    }
  }
  const run = {speed:3.3, cadence:165, strike:'hiel'};
  assert.equal(activity('lopen', running(phaseTime('lopen', run, 'opvang'), run), run).muscles.quadriceps, 'lang');
  assert.equal(activity('lopen', running(phaseTime('lopen', run, 'afzet'), run), run).muscles.kuitspier, 'kort');
});

test('vragenbank: minstens 12 vragen per onderdeel, één goed antwoord en geldige scènes', () => {
  for (const m of modules) {
    assert.ok(m.vragen.length >= 12, `${m.id}: ${m.vragen.length} vragen`);
    const prompts = new Set();
    for (const v of m.vragen) {
      const tag = `${m.id}: ${v.vraag}`;
      assert.ok(v.hint && v.uitleg, tag);
      prompts.add(v.vraag + JSON.stringify(v.scene));
      if (v.type === 'mc') {
        assert.equal(v.opties.filter(o => o.ok).length, 1, tag);
        assert.ok(v.opties.length >= 3, tag);
        for (const o of v.opties) if (!o.ok) assert.ok(o.fb, `${tag}: feedback per denkfout`);
      }
      if (v.type === 'wijs') {
        assert.ok(v.kandidaten.includes(v.goed), tag);
        const bank = v.soort === 'spier' ? muscles : joints;
        for (const k of v.kandidaten) assert.ok(bank[k], `${tag}: ${k}`);
      }
      if (v.type === 'getal') assert.ok(Number.isFinite(v.antwoord) && v.marge > 0, tag);
      for (const scene of [v.scene, v.na].filter(Boolean)) {
        for (const key of [scene.a, scene.b].filter(Boolean)) assert.ok(m.presets?.[key], `${tag}: uitvoering ${key}`);
        if (scene.wissel) assert.ok(v.opties.some(o => o.t.includes('{goed}')), `${tag}: wissel zonder {goed}`);
      }
    }
    assert.equal(prompts.size, m.vragen.length, `${m.id}: dubbele vragen`);
    for (const s of m.steps) if (s.scene) for (const key of [s.scene.a, s.scene.b].filter(Boolean)) assert.ok(m.presets[key], `${m.id}: stap ${s.title}`);
  }
});

test('meetwaarden: alleen een richting, geen getallen in de tabel', () => {
  const kort = {speed:3.3, cadence:180, strike:'hiel', lean:8}, lang = {speed:3.3, cadence:150, strike:'hiel', lean:4};
  const rows = Object.fromEntries(directionTable([measures('lopen', running(0, kort), kort), measures('lopen', running(0, lang), lang)]).map(([k, ...v]) => [k, v]));
  assert.deepEqual(rows['Snelheid'], ['gelijk', 'gelijk']);
  assert.deepEqual(rows['Voet landt vóór heup'], ['dichter onder', 'verder vóór']);
  assert.deepEqual(rows['Remkracht'], ['minder', 'meer']);
  const keten = {style:'keten', angle:38, speed:throwSpeed.keten, drag:.02}, arm = {style:'arm', angle:38, speed:throwSpeed.arm, drag:.02};
  const worp = c => measures('werpen', null, c, trajectory(c));
  const w = Object.fromEntries(directionTable([worp(keten), worp(arm)]).map(([k, ...v]) => [k, v]));
  assert.deepEqual(w['Balsnelheid bij loslaten'], ['hoger', 'lager']);
  assert.deepEqual(w['Bereik'], ['verder', 'minder ver']);
  // Eén uitvoering: vergeleken met een referentie; zonder referentie een streepje.
  const solo = directionTable([worp(arm)], worp(keten));
  assert.equal(solo.find(r => r[0] === 'Balsnelheid bij loslaten')[1], 'lager');
  assert.equal(directionTable([worp(arm)])[0][1], '–');
  // Geen enkel getal in de tabel, voor alle bewegingen en alle voorbeelduitvoeringen.
  for (const m of modules.filter(x => x.id !== 'practicum')) {
    const keys = Object.keys(m.presets);
    for (const at of [.1, .5, 1]) {
      const lists = keys.slice(0, 2).map(k => { const c = m.presets[k].config, path = m.id === 'werpen' ? trajectory(c) : null;
        const end = m.id === 'lopen' ? running(0, c).stride : motion[m.id].end(c, path);
        return measures(m.id, motion[m.id].sample(end*at, c, path), c, path); });
      for (const row of directionTable(lists)) for (const cell of row) assert.doesNotMatch(String(cell), /\d/, `${m.id}: ${row.join(' | ')}`);
    }
  }
  // Springen: de kracht van de vloer wordt vergeleken met de zwaartekracht.
  const soft = {height:.35, land:.26, mass:60};
  assert.equal(measures('springen', jumping(phaseTime('springen', soft, 'zweef'), soft), soft)[0].text, 'geen: je raakt de vloer niet');
  assert.equal(measures('springen', jumping(phaseTime('springen', soft, 'landen'), soft), soft)[0].text, 'groter dan de zwaartekracht');
  assert.equal(versus(100, 101, ['meer', 'minder']), 'gelijk');
  assert.ok(balancing(1.6, {support:'een', width:54, shift:68, arms:23}));
});

test('vragenbank: geen vraag leunt op de lesgetallen van het model', () => {
  const tekst = JSON.stringify(modules.filter(m => m.id !== 'practicum').map(m => m.vragen));
  assert.doesNotMatch(tekst, /3,3 m\/s|20 m\/s|14 m\/s/);
});

function near(a, b, tol = 1e-9) { assert.ok(Math.abs(a - b) < tol, `${a} ≈ ${b}`); }
