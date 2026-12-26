/* EPSP's optellen: het rekenmodel achter de animatie in de hulpknoppen (issue #2266), en elk getal in elk beeld. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { STANDAARD, FASEN, GRENS, BEWEEG, TITELS, instroom, helling, epsp, situaties, delen, erbij, som, vuurt, toppen, potentiaal, model, toestand, teksten, beeld, mv, opAs, opHoogte } from '../../site/biologie/zenuwcellen/summatie-animatie.js';
import * as LAB from '../../site/biologie/zenuwcellen/model.js';

const bijna = (a, b, e = 1e-9) => assert.ok(Math.abs(a - b) < e, `${a} ≠ ${b}`);
const VARIANTEN = [
  undefined,                                                              // zoals in Zenuwcellen, stap Samen over de drempel
  { a: 'P', b: 'Q', model: { A: 16, B: 8, tau: 6, ver: 19, snel: 2.5 } }   // een variant: andere letters en getallen
];
const STIL = Array.from({ length: FASEN }, (_, i) => i / (FASEN - 1));   // de beelden bij "minder beweging"
const TIJDEN = [...STIL, .02, .035, .05, .06, .075, .1, .15, .2, .22, .285, .3, .31, .32, .325, .33, .4, .47, .535, .56, .6, .66, .7, .785, .79, .8, .81, .85, .9, .97];

test('één EPSP: stijgt zolang de synaps open is, haalt precies zijn hoogte en dooft daarna uit', () => {
  for (const inst of VARIANTEN) {
    const m = model(inst);
    for (const h of [m.A, m.B]) {
      assert.equal(epsp(0, h, m), 0); assert.equal(epsp(-3, h, m), 0); bijna(epsp(m.duur, h, m), h);
      for (let s = 0; s < m.duur - .1; s += .1) assert.ok(epsp(s + .1, h, m) > epsp(s, h, m), 'stijgt');
      for (let s = m.duur; s < 20; s += .5) assert.ok(epsp(s + .5, h, m) < epsp(s, h, m), 'dooft uit');
      bijna(epsp(m.duur + m.tau, h, m), h / Math.E);                       // na tau ms is nog 37% over
      bijna(epsp(m.duur - 1e-9, h, m), epsp(m.duur + 1e-9, h, m), 1e-6);   // geen sprong
    }
  }
});
test('het model volgt zijn vergelijking: erbij door open synapsen, eraf door weglekken', () => {
  for (const inst of VARIANTEN) {
    const m = model(inst), d = 1e-4;
    for (const sit of situaties(m)) {
      const knikken = sit.flatMap(e => [e.t, e.t + m.duur]);
      for (let ms = .37; ms < m.tmax; ms += .61) {
        if (knikken.some(k => Math.abs(k - ms) < .01)) continue;          // niet over een knik heen meten
        bijna((som(ms + d, sit, m) - som(ms - d, sit, m)) / (2 * d), helling(som(ms, sit, m), erbij(ms, sit, m), m), 1e-5);
      }
      assert.equal(som(0, sit, m), 0); assert.equal(erbij(0, sit, m), 0);
      /* optellen is echt optellen: de som is de som van de losse EPSP's */
      for (const ms of [3, 5.5, 9, 21, 25]) bijna(som(ms, sit, m), delen(ms, sit, m).reduce((a, b) => a + b, 0));
    }
    bijna(instroom(m.A, m) * m.tau * (1 - Math.exp(-m.duur / m.tau)), m.A);
  }
});
test('alleen dicht op elkaar of tegelijk haalt de som de drempel', () => {
  for (const inst of VARIANTEN) {
    const m = model(inst), S = situaties(m), nodig = m.drempel - m.rust;
    assert.deepEqual(S.map(s => vuurt(s, m) !== null), [false, true, false, true]);
    assert.ok(m.A < nodig && m.B < nodig, 'één EPSP is nooit genoeg');
    for (const i of [0, 2]) for (let ms = 0; ms <= m.tmax; ms += .05) assert.ok(som(ms, S[i], m) < nodig);
    for (const i of [1, 3]) {
      const v = vuurt(S[i], m); bijna(som(v, S[i], m), nodig, 1e-6); assert.ok(som(v - .01, S[i], m) < nodig);
      assert.equal(potentiaal(v - .01, S[i], m).impuls, false); assert.deepEqual({ ...potentiaal(v + .01, S[i], m), vuurt: 0 }, { mV: null, impuls: true, vuurt: 0 });
    }
    /* zelfde EPSP's, alleen het moment verschilt */
    assert.deepEqual(S[0].map(e => e.syn), S[1].map(e => e.syn)); assert.deepEqual(S[2].map(e => e.syn), S[3].map(e => e.syn));
    assert.deepEqual(S.map(s => s.length), [2, 2, 2, 2]); assert.deepEqual(S[2].map(e => e.syn), ['a', 'b']);
    /* een top valt op het moment dat een synaps sluit en is daar echt het hoogste punt in de buurt */
    for (const sit of S) for (const p of toppen(sit, m)) { bijna(p.mV, m.rust + som(p.ms, sit, m)); assert.ok(som(p.ms - .05, sit, m) < som(p.ms, sit, m) && som(p.ms + .05, sit, m) < som(p.ms, sit, m)); }
  }
});
test('de standaardgetallen: de afgesproken beelden', () => {
  const m = STANDAARD, S = situaties();
  assert.deepEqual(S.map(s => toppen(s).map(p => [p.ms, mv(p.mV)])), [[[4, '−57'], [22, '−57']], [[4, '−57']], [[4, '−57'], [22, '−59']], []]);
  bijna(vuurt(S[1]), 6.27, .01); bijna(vuurt(S[3]), 3.61, .01);
  assert.ok(som(m.start + m.ver, S[0]) < 1, 'ver uit elkaar: de eerste EPSP is uitgedoofd als de tweede komt');
  assert.ok(som(m.start + m.snel, S[1]) > m.A / 2, 'snel achter elkaar: er is nog meer dan de helft over');
  assert.equal(mv(-55.6), '−56'); assert.equal(mv(-70), '−70'); assert.equal(mv(3.2), '3');
});
test('een instelling waarbij de zinnen niet kloppen, wordt geweigerd', () => {
  assert.throws(() => model({ model: { A: 9, B: 9 } }), /drempel/);        // samen te weinig
  assert.throws(() => model({ model: { A: 22 } }), /drempel/);             // één EPSP is al genoeg
  assert.throws(() => model({ model: { ver: 3 } }), /drempel/);            // "ver uit elkaar" telt toch op
  assert.throws(() => model({ model: { ver: 27 } }), /tijdas/);
  assert.throws(() => beeld(.5, { model: { A: 9, B: 9 } }));
});
test('eigen getallen: niet de synapsen of de uitkomsten van de oefenvragen', () => {
  const m = STANDAARD, bron = readFileSync(new URL('../../site/biologie/zenuwcellen/vragen.js', import.meta.url), 'utf8');
  const lijst = bron.match(/const sumVraag = \(\) => \{ const aan = kies\((\[\[.*?\]\])\)/);
  assert.ok(lijst, 'de somvraag in vragen.js is veranderd: leg de animatie er opnieuw naast');
  const sets = JSON.parse(lijst[1].replace(/'/g, '"')), uitkomsten = sets.map(a => mv(LAB.summatie(a)));
  assert.ok(sets.length >= 5);
  const getoond = situaties().flatMap(s => toppen(s).map(p => mv(p.mV)));
  for (const g of getoond) assert.ok(!uitkomsten.includes(g), `${g} mV is de uitkomst van een oefenvraag`);
  const lab = LAB.SYNAPSEN.map(s => s.mV); for (const h of [m.A, m.B]) assert.ok(!lab.includes(h), `${h} mV is een synaps uit het lab`);
  for (const a of sets) assert.notEqual(LAB.summatie(a) - LAB.RUST, m.A + m.B);
  /* de leerstof zelf is wel dezelfde: rust en drempel */
  assert.equal(m.rust, LAB.RUST); assert.equal(m.drempel, LAB.DREMPEL);
  /* de hulpteksten bij Summatie gebruiken andere voorbeelden (−68, vier keer +5, −55) */
  for (const g of getoond) assert.ok(!['−68', '−55', '−62'].includes(g));
});
test('de stilstaande beelden tonen elk een eigen fase, en elk beeld is af', () => {
  assert.equal(GRENS.length, FASEN - 1); assert.equal(TITELS.length, FASEN);
  assert.deepEqual(STIL.map(t => toestand(t).fase), [0, 1, 2, 3, 4]);
  STIL.forEach((t, i) => {
    assert.ok(toestand(t).klaar, `beeld ${i} staat stil`);
    if (i) assert.ok(t - (GRENS[i - 1] + BEWEEG) >= .025, `beeld ${i} ligt ruim na het eind van de beweging`);
    if (i < FASEN - 1) assert.ok(GRENS[i] - t >= .025, `beeld ${i} ligt ruim voor de volgende fase`);
  });
  assert.deepEqual(STIL.map(t => toestand(t).impuls), [false, false, true, false, true]);
  assert.deepEqual(STIL.map(t => toestand(t).ms), [0, 30, 30, 30, 30]);
  /* een fase begint leeg en loopt gelijkmatig tot het eind van de tijdas */
  GRENS.forEach(g => { assert.equal(toestand(g).ms, 0); bijna(toestand(g + BEWEEG / 2).ms, STANDAARD.tmax / 2, 1e-9); bijna(toestand(g + BEWEEG).ms, STANDAARD.tmax, 1e-9); });
});
test('elk getal in elk beeld komt uit het model, in alle fasen en voor beide varianten', () => {
  for (const inst of VARIANTEN) for (const t of TIJDEN) {
    const m = model(inst), { svg, tekst } = beeld(t, inst), S = toestand(t, inst), I = { a: 'A', b: 'B', ...inst };
    assert.ok(svg.startsWith('<svg') && svg.endsWith('</svg>') && tekst && !/NaN|undefined|Infinity/.test(svg), `t = ${t}`);
    assert.ok(svg.includes(`data-fase="${S.fase}"`) && svg.includes(`>${TITELS[S.fase]}<`));
    /* de toppen: het getal en de plek */
    const top = [...svg.matchAll(/data-top="([\d.]+)" x="([\d.]+)" y="([\d.]+)"[^>]*>([^<]+)</g)];
    const verwacht = S.fase ? toppen(S.sit, m).filter(p => p.ms <= S.ms) : [];
    assert.equal(top.length, verwacht.length, `t = ${t}: aantal toppen`);
    top.forEach((x, i) => { const p = verwacht[i]; assert.equal(+x[1], p.ms); assert.equal(x[4], mv(p.mV)); bijna(+x[2], opAs(p.ms, m) + 5, .06); bijna(+x[3], opHoogte(p.mV, m) - 8, .06); assert.ok(p.mV < m.drempel); });
    /* de assen */
    assert.deepEqual([...svg.matchAll(/data-as="mv"[^>]*>([^<]+)</g)].map(x => x[1]), [mv(m.drempel), mv(m.rust)]);
    assert.deepEqual([...svg.matchAll(/data-as="tijd"[^>]*>([^<]+)</g)].map(x => x[1]), ['0', '10', '20', '30 ms']);
    /* er staat geen ander getal in het beeld (viewBox, maten en kleuren staan in attributen) */
    const los = [...svg.matchAll(/<text(?![^>]*data-(top|as))[^>]*>([^<]*\d[^<]*)</g)].map(x => x[2]);
    assert.deepEqual(los, [], `t = ${t}`);
    /* de som-lijn: begint in rust, eindigt op de potentiaal van nu (of op de drempel) */
    const lijn = svg.match(/data-som d="M([^"]+)"/);
    if (S.ms > 0) {
      const P = lijn[1].split('L').map(p => p.split(' ').map(Number)), eind = P.at(-1), tot = S.impuls ? S.vuurt : S.ms;
      bijna(P[0][0], opAs(0, m), .06); bijna(P[0][1], opHoogte(m.rust, m), .06);
      bijna(eind[0], opAs(tot, m), .06); bijna(eind[1], opHoogte(S.impuls ? m.drempel : S.mV, m), .06);
      for (const [x, y] of P) { const ms = (x - opAs(0, m)) / (opAs(1, m) - opAs(0, m)); bijna(y, opHoogte(m.rust + som(ms, S.sit, m), m), .9); assert.ok(y >= opHoogte(m.drempel, m) - .06, 'de som-lijn komt niet boven de drempel'); }
    } else assert.equal(lijn, null);
    /* de impuls: alleen als de drempel is gehaald, en dan overal tegelijk */
    assert.equal(svg.includes('data-impuls'), S.impuls); assert.equal(svg.includes('data-kruis'), S.impuls);
    assert.equal((svg.match(/>impuls</g) || []).length, S.impuls ? 2 : 0);
    assert.equal(svg.includes('data-geen'), S.fase > 0 && S.klaar && !S.impuls);
    if (S.impuls) { bijna(+svg.match(/data-kruis="([\d.]+)"/)[1], vuurt(S.sit, m), .001); const loop = +svg.match(/data-impuls="([\d.]+)"/)[1]; bijna(loop, Math.min(1, (S.ms - S.vuurt) / m.loop), .001); }
    /* wie vuurt wanneer: een merkje verschijnt op het moment zelf */
    const vuur = [...svg.matchAll(/data-vuur="([\d.]+)" x="([\d.]+)"[^>]*>([^<]+)</g)], momenten = [...new Set(S.sit.filter(e => S.ms >= e.t).map(e => e.t))];
    assert.deepEqual(vuur.map(x => +x[1]), momenten);
    vuur.forEach(x => { bijna(+x[2], opAs(+x[1], m), .06); assert.equal(x[3], S.sit.filter(e => e.t === +x[1]).map(e => I[e.syn]).join('+')); });
    /* de synapsen: open zolang de poorten open zijn, en de kleur volgt de EPSP van die synaps */
    for (const k of ['a', 'b']) {
      const s = svg.match(new RegExp(`data-synaps="${k}" data-open="(\\d)" data-gloed="([\\d.]+)"`));
      assert.equal(s[1] === '1', S.sit.some(e => e.syn === k && S.ms >= e.t && S.ms < e.t + m.duur));
      bijna(+s[2], Math.max(0, ...S.sit.map((e, i) => e.syn === k ? S.delen[i] / (k === 'a' ? m.A : m.B) : 0)), .001); assert.ok(+s[2] <= 1);
      assert.ok(svg.includes(`>synaps ${I[k]}<`));
    }
    assert.equal((svg.match(/data-epsp=/g) || []).length, S.sit.filter(e => S.ms > e.t).length);
    assert.equal(svg.includes('data-nu'), S.fase > 0 && !S.klaar);
  }
});
test('letters in het beeld zijn minstens 14 px, getallen bij de toppen 19 px', () => {
  for (const t of [.25, .5, .9]) {
    const svg = beeld(t).svg, maten = [...svg.matchAll(/font-size="(\d+)"/g)].map(x => +x[1]);
    assert.ok(maten.length >= 10 && maten.every(x => x >= 14));
    for (const x of svg.matchAll(/data-top="[\d.]+"[^>]*font-size="(\d+)"/g)) assert.equal(+x[1], 19);
  }
});
test('elke fase heeft één vaste zin, met alleen getallen uit het model', () => {
  const num = x => String(x).replace('.', ',');
  for (const inst of VARIANTEN) {
    const m = model(inst), T = teksten(inst), S = situaties(m); assert.equal(T.length, FASEN); assert.equal(new Set(T).size, FASEN);
    const mag = new Set([mv(m.rust), mv(m.drempel), num(m.ver), num(m.snel), num(m.A), num(m.B), num(m.drempel - m.rust), ...S.flatMap(s => toppen(s, m).map(p => mv(p.mV)))].map(x => x.replace('−', '')));
    T.forEach((z, i) => {
      assert.ok(z.length > 60 && z.length < 200 && !/undefined|NaN/.test(z), z);
      for (const x of z.match(/\d+(,\d+)?/g) || []) assert.ok(mag.has(x), `fase ${i}: ${x}`);
      assert.equal(beeld(STIL[i], inst).tekst, z);
      /* de zin verandert niet binnen een fase: het bijschrift wordt alleen bij een nieuwe fase voorgelezen */
      const van = i ? GRENS[i - 1] : 0, tot = i < FASEN - 1 ? GRENS[i] : 1; for (const f of [0, .5, .99]) assert.equal(beeld(van + (tot - van) * f, inst).tekst, z);
    });
    assert.ok(/geen impuls\.$/i.test(T[1]) && /er ontstaat een impuls\.$/.test(T[2]) && /Geen impuls\.$/.test(T[3]) && /er ontstaat een impuls\.$/.test(T[4]));
    assert.ok(T[1].startsWith('Optellen in de tijd.') && T[3].startsWith('Optellen in plaats.'));
    assert.ok(T[2].includes(`${num(m.snel)} ms`) && T[4].includes(`${num(m.A)} en ${num(m.B)} mV`) && T[3].includes(toppen(S[2], m).map(p => mv(p.mV)).join(' en ')));
  }
  assert.ok(teksten(VARIANTEN[1])[0].endsWith('Synaps P en synaps Q zijn stil.'));
});
test('de hulptekst bij Samen over de drempel toont de animatie, en alleen daar', async () => {
  const { HULP } = await import('../../site/biologie/zenuwcellen/uitleghulp.js');
  const met = Object.entries(HULP).filter(([, h]) => /data-uh-anim="epsp-optellen"/.test((h.snap || '') + (h.meer || ''))).map(([id]) => id);
  assert.deepEqual(met, ['u-summatie']); assert.ok(HULP['u-summatie'].meer.includes('De getallen zijn een voorbeeld.'));
});
