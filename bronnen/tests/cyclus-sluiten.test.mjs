/* De cyclus sluiten: de rekenregel achter de animatie in de hulpknoppen (issue #2266), en elk getal in elk beeld. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { STANDAARD, FASEN, WACHT, stadia, plaats, toestand, teksten, beeld } from '../../site/biologie/fotosynthese-vwo/cyclus-sluiten.js';
import * as M from '../../site/biologie/fotosynthese-vwo/model.js';

const VARIANTEN = [
  undefined,                              // zoals in Fotosynthese van dichtbij, stap De cyclus sluiten
  { c5: 'RuDP', c6: 'tussenstof', c3: 'PGA' }   // een variant: andere namen bij de moleculen
];
const STIL = Array.from({ length: FASEN }, (_, i) => i / (FASEN - 1));   // de beelden bij "minder beweging"
const TIJDEN = [...STIL, .01, .05, .07, .1, .15, .19, .21, .27, .3, .35, .39, .45, .5, .55, .59, .61, .67, .7, .75, .79, .83, .87, .9, .95, .99];
const lees = p => readFileSync(new URL(`../../site/biologie/fotosynthese-vwo/${p}`, import.meta.url), 'utf8');
const atomen = svg => [...svg.matchAll(/data-atoom="([a-z]\d+)" data-plek="([a-z]+)"(?: opacity="[\d.]+")? cx="([\d.]+)" cy="([\d.]+)" r="7" fill="(#[0-9a-f]+)"/g)].map(x => ({ id: x[1], plek: x[2], x: +x[3], y: +x[4], kleur: x[5] }));
const tellers = svg => Object.fromEntries([...svg.matchAll(/data-teller="([a-z]+)"[^>]*>(\d+)</g)].map(x => [x[1], +x[2]]));

test('de rekenregel: binden, breken, eruit, verdelen', () => {
  for (const co2 of [3, 6, 9, 12, 30]) {
    const [B, G, K, U, V, E] = stadia(co2);
    assert.deepEqual(B.mol, [[co2, 5]]);                 // evenveel moleculen C5 als CO₂
    assert.deepEqual(G.mol, [[co2, 6]]);                 // binden: elk molecuul één C-atoom erbij
    assert.deepEqual(K.mol, [[2 * co2, 3]]);             // breken: twee keer zoveel moleculen, half zo groot
    assert.deepEqual(U.mol, [[2 * co2 - co2 / 3, 3]]);   // eruit: één molecuul C3 per drie CO₂
    assert.deepEqual(V.mol, [[co2, 5]]); assert.deepEqual(E.mol, B.mol);   // verdelen: weer het begin
    assert.deepEqual([B, G, K, U, V, E].map(s => s.c), [5, 6, 6, 5, 5, 5].map(x => x * co2));
    assert.deepEqual([B, G, K, U, V, E].map(s => s.erbij), [0, co2, co2, co2, co2, co2]);
    assert.deepEqual([B, G, K, U, V, E].map(s => s.eruit), [0, 0, 0, co2, co2, co2]);
    assert.deepEqual([B, G, K, U, V, E].map(s => s.klaar), [co2, 0, 0, 0, 0, co2]);
    /* er gaat geen C-atoom verloren en er ontstaat er geen: wat er zit = begin + erbij − eruit */
    for (const s of [B, G, K, U, V, E]) { assert.equal(s.c, B.c + s.erbij - s.eruit); assert.equal(s.eruit, 3 * s.weg); assert.equal(s.c, s.mol[0][0] * s.mol[0][1]); assert.ok(Number.isInteger(s.mol[0][0])); }
    assert.equal(E.erbij, E.eruit, 'er gaat evenveel koolstof uit als er binnenkwam');
    /* dezelfde regel als het rekenmodel van het lab */
    assert.equal(U.weg, M.perCO2(co2).g3p);
  }
  for (const fout of [0, 1, 2, 4, 5, 3.5, -3]) assert.throws(() => stadia(fout), /drievoud/);
  assert.throws(() => toestand(0, { model: { co2: 6 } }), /precies drie/);   // meer past niet in de tekening
});
test('de afgesproken beelden: drie CO₂ erbij, zes C3, één eruit, vijf worden weer drie C5', () => {
  assert.equal(STANDAARD.co2, 3);
  assert.deepEqual(stadia().map(s => [s.naam, ...s.mol[0], s.c, s.erbij, s.eruit, s.weg, s.klaar].join(' ')),
    ['begin 3 5 15 0 0 0 3', 'gebonden 3 6 18 3 0 0 0', 'gebroken 6 3 18 3 0 0 0', 'eruit 5 3 15 3 3 1 0', 'verdeeld 3 5 15 3 3 1 0', 'rond 3 5 15 3 3 1 3']);
  /* de stap zelf rekent met zes CO₂: twaalf C3, twee eruit, tien terug. Dezelfde regel geeft die getallen. */
  const zes = stadia(6); assert.deepEqual([zes[2].mol[0][0], zes[3].weg, zes[3].mol[0][0], zes[4].mol[0][0]], [12, 2, 10, 6]);
  assert.ok(lees('inhoud.js').includes('Twee van de twaalf C3-suikers leveren samen glucose. Uit de andere tien ontstaat weer ribulosedifosfaat.'));
});
test('eigen getallen: de animatie verklapt geen antwoord van een oefenvraag', () => {
  const vragen = lees('vragen.js'), v = vragen.match(/const n = kies\(\[([\d, ]+)\]\); return vr\('g3p'/);
  assert.ok(v, 'de vraag g3p is veranderd: leg de animatie er opnieuw naast');
  const keuzes = v[1].split(',').map(Number), [, , , U] = stadia();
  assert.ok(keuzes.length >= 3 && !keuzes.includes(STANDAARD.co2), 'de vraag g3p mag niet met drie CO₂ rekenen: dat is het voorbeeld van de animatie');
  for (const n of keuzes) assert.ok(!(n === U.erbij && n / 3 === U.weg));
  /* de vragen over aantallen ATP, NADPH en CO₂ per glucose: die getallen staan niet in de zinnen van de animatie */
  for (const z of teksten()) for (const x of z.replace(/C\d|CO₂/g, '').match(/\d+/g) || []) assert.ok(![12, 36, 54, 90, 24, 60, 30].includes(+x), z);
  assert.ok(vragen.includes("kies([['ATP', 18], ['NADPH', 12], ['CO₂', 6]])"), 'de vraag nodig-… is veranderd: leg de animatie er opnieuw naast');
  assert.ok(!teksten().join(' ').includes('ATP') && !teksten().join(' ').includes('NADPH'));
  const hulp = lees('uitleghulp.js');
  assert.ok(hulp.includes("cyclusAnimatie('cyclus-sluiten');") && hulp.includes('<div data-uh-anim="cyclus-sluiten"></div>'), 'het lab gebruikt de instelling die hier getest wordt');
});
test('de stilstaande beelden: elk een eigen fase, eerst stil en zonder sprong', () => {
  for (const inst of VARIANTEN) {
    const S = STIL.map(t => toestand(t, inst));
    assert.deepEqual(S.map(x => x.fase), [0, 1, 2, 3, 4, 5]); assert.ok(S.every(x => x.u === 0 && !x.schuift));
    STIL.forEach((t, i) => {
      const stil = atomen(beeld(t, inst).svg);
      if (i < FASEN - 1) { const x = toestand(t + .2 * WACHT * .9, inst); assert.equal(x.fase, i); assert.equal(x.u, 0); }   // het beeld staat eerst stil
      if (i) {                                                                                                           // en er is geen sprong naar toe
        const voor = toestand(t - 1e-6, inst), vlak = atomen(beeld(t - 1e-6, inst).svg);
        assert.equal(voor.fase, i - 1); assert.ok(voor.schuift);
        for (const a of stil) { const b = vlak.find(x => x.id === a.id); assert.ok(b && Math.hypot(a.x - b.x, a.y - b.y) < .11, `atoom ${a.id} springt bij beeld ${i}`); }
      }
    });
    for (const [t, f] of [[.199, 0], [.2, 1], [.399, 1], [.4, 2], [.799, 3], [.8, 4], [.999, 4], [1, 5], [-1, 0], [2, 5]]) assert.equal(toestand(t, inst).fase, f, `t = ${t}`);
  }
});
test('de tekening volgt de rekenregel: moleculen, atomen en plekken op elk moment', () => {
  const S = stadia();
  for (let k = 0; k < FASEN; k++) {
    const { mols, pos } = plaats(k), cyclus = mols.filter(m => m.plek === 'cyclus'), uit = mols.filter(m => m.plek === 'uit'), klaar = mols.filter(m => m.plek === 'klaar');
    assert.equal(cyclus.length, S[k].mol[0][0], `moment ${k}: aantal moleculen`); for (const m of cyclus) assert.equal(m.ids.length, S[k].mol[0][1]);
    assert.equal(cyclus.flatMap(m => m.ids).length, S[k].c); assert.equal(uit.length, S[k].weg); assert.equal(uit.flatMap(m => m.ids).length, S[k].eruit); assert.equal(klaar.length, S[k].klaar);
    for (const m of klaar) assert.ok(m.ids.length === 1 && m.ids[0][0] !== 'g');
    /* elk atoom zit in precies één molecuul en ligt op een eigen plek, binnen de tekening */
    const ids = mols.flatMap(m => m.ids); assert.equal(new Set(ids).size, ids.length); assert.deepEqual([...ids].sort(), Object.keys(pos).sort());
    for (const a of ids) for (const b of ids) if (a < b) assert.ok(Math.hypot(pos[a][0] - pos[b][0], pos[a][1] - pos[b][1]) >= 16.9, `moment ${k}: ${a} en ${b} overlappen`);
    for (const [x, y] of Object.values(pos)) assert.ok(x > 21 && x < 339 && y > 38 && y < 204);
    /* in de cyclus = binnen het vak, klaar = erboven, eruit = eronder */
    for (const m of mols) for (const id of m.ids) { const y = pos[id][1]; assert.ok(m.plek === 'cyclus' ? y > 67 && y < 140 : m.plek === 'klaar' ? y < 53 : y > 179, `${id} bij moment ${k}`); }
    /* buren in een molecuul liggen naast elkaar */
    for (const m of mols) for (let j = 1; j < m.ids.length; j++) assert.equal(Math.hypot(pos[m.ids[j]][0] - pos[m.ids[j - 1]][0], pos[m.ids[j]][1] - pos[m.ids[j - 1]][1]), 17);
    /* dezelfde atomen van begin tot eind: 15 uit de cyclus en 3 uit CO₂ (plus, aan het eind, de CO₂ voor de volgende ronde) */
    assert.deepEqual(ids.filter(id => id[0] !== 'n').sort(), plaats(0).mols.flatMap(m => m.ids).sort());
    assert.equal(ids.filter(id => id[0] === 'o' && mols.find(m => m.ids.includes(id)).plek !== 'klaar').length, S[k].erbij);
  }
  /* breken: het C-atoom uit CO₂ zit in één van de twee helften. Het molecuul dat eruit gaat, heeft er precies één. */
  for (const m of plaats(2).mols) assert.ok(m.ids.filter(id => id[0] === 'o').length <= 1);
  assert.equal(plaats(2).mols.filter(m => m.ids.some(id => id[0] === 'o')).length, 3);
  assert.deepEqual(plaats(3).mols.find(m => m.plek === 'uit').ids.map(id => id[0]).sort(), ['g', 'g', 'o']);
  assert.deepEqual(plaats(5).mols.find(m => m.plek === 'uit'), plaats(3).mols.find(m => m.plek === 'uit'), 'wat eruit is, blijft eruit');
  /* verdelen: een stukje gaat alleen naar het molecuul ernaast, en geen stukje is groter dan drie C-atomen */
  const kolom = (k, id) => Math.round((plaats(k).pos[id][0] - 74) / 106);
  for (const id of plaats(4).mols.filter(m => m.plek === 'cyclus').flatMap(m => m.ids)) assert.ok(Math.abs(kolom(4, id) - kolom(3, id)) <= 1, id);
});
test('elk getal in elk beeld komt uit het model, op alle tijdstippen en voor beide varianten', () => {
  for (const inst of VARIANTEN) for (const t of TIJDEN) {
    const { svg, tekst } = beeld(t, inst), S = toestand(t, inst), I = { c5: 'C5', c6: 'C6', c3: 'C3', ...inst }, A = atomen(svg);
    assert.ok(svg.startsWith('<svg') && svg.endsWith('</svg>') && tekst && !/NaN|undefined/.test(svg));
    assert.deepEqual(tellers(svg), { cyclus: S.c, erbij: S.erbij, eruit: S.eruit }, `t = ${t}`);
    /* één bolletje is één C-atoom: de tellers zijn het aantal getekende bolletjes op die plek */
    assert.equal(A.filter(a => a.plek === 'cyclus').length, S.c); assert.equal(A.filter(a => a.plek === 'uit').length, S.eruit); assert.equal(A.filter(a => a.plek === 'klaar').length, S.klaar);
    assert.equal(A.filter(a => a.plek === 'komt').length > 0, S.fase === 4 && S.schuift);
    assert.equal(A.filter(a => a.id[0] === 'o' && a.plek !== 'klaar').length, S.erbij);
    for (const a of A) assert.equal(a.kleur, a.id[0] === 'g' ? '#4b5563' : '#f08a24');
    assert.equal(new Set(A.map(a => a.id)).size, A.length);
    /* het aantal moleculen en de soort */
    assert.equal(svg.match(/data-aantal>(\d+)</)[1], String(S.mol[0][0])); const stof = svg.match(/data-stof="(\d)">([^<]+)</);
    assert.equal(+stof[1], S.mol[0][1]); assert.equal(stof[2], I[`c${S.mol[0][1]}`]);
    /* bindingen: op een stilstaand moment precies die van de moleculen; tijdens het schuiven nooit meer, en altijd tussen twee getekende atomen */
    const bindingen = (svg.match(/data-binding/g) || []).length, vast = plaats(S.fase).mols.reduce((n, m) => n + m.ids.length - 1, 0);
    if (S.schuift) assert.ok(bindingen <= vast); else assert.equal(bindingen, vast);
    for (const b of svg.matchAll(/data-binding x1="([\d.]+)" y1="([\d.]+)" x2="([\d.]+)" y2="([\d.]+)"/g)) {
      assert.ok(A.some(a => Math.abs(a.x - b[1]) < .06 && Math.abs(a.y - b[2]) < .06) && A.some(a => Math.abs(a.x - b[3]) < .06 && Math.abs(a.y - b[4]) < .06));
      assert.ok(Math.abs(Math.hypot(b[3] - b[1], b[4] - b[2]) - 17) < .3, 'een binding rekt niet uit');
    }
    /* er staat geen ander getal in het beeld (viewBox, maten en kleuren staan in attributen) */
    const los = [...svg.matchAll(/<(text|tspan)([^>]*)>([^<]*\d[^<]*)</g)].filter(x => !/data-(aantal|stof|teller)\b/.test(x[2]));
    assert.deepEqual(los.map(x => x[3]), [], `t = ${t}`);
    for (const naam of ['in de cyclus', 'erbij', 'eruit', 'C-atoom', 'C-atoom uit CO₂', 'C-atomen in de cyclus']) assert.ok(svg.includes(`>${naam}<`));
  }
});
test('letters in het beeld zijn minstens 14 px, getallen 19 px', () => {
  for (const t of [0, .5, 1]) {
    const svg = beeld(t).svg, maten = [...svg.matchAll(/font-size="(\d+)"/g)].map(x => +x[1]);
    assert.ok(maten.length >= 10 && maten.every(x => x >= 14));
    const getallen = [...svg.matchAll(/<text([^>]*)>(?:\d+<\/text>|<tspan data-aantal)/g)]; assert.equal(getallen.length, 4);
    for (const x of getallen) assert.equal(x[1].match(/font-size="(\d+)"/)[1], '19');
  }
});
test('elke fase heeft één vaste zin, met alleen getallen uit het model', () => {
  for (const inst of VARIANTEN) {
    const T = teksten(inst), [B, G, K, U, V, E] = stadia(), I = { c5: 'C5', c6: 'C6', c3: 'C3', ...inst }; assert.equal(T.length, FASEN); assert.equal(new Set(T).size, FASEN);
    const mag = [[B.mol[0][0], 5, B.c, B.klaar], [G.mol[0][0], G.erbij, G.c], [K.mol[0][0], K.c], [U.weg, U.eruit, U.mol[0][0]], [U.mol[0][0], U.c, V.mol[0][0]], [E.mol[0][0], E.c, E.erbij, E.eruit]];
    T.forEach((z, i) => {
      assert.ok(z.length > 60 && z.length < 200 && !/undefined|NaN/.test(z), z);
      let kaal = z; for (const n of Object.values(I)) if (typeof n === 'string') kaal = kaal.split(n).join('');   // de namen van de moleculen zijn geen getallen
      assert.deepEqual((kaal.match(/\d+/g) || []).map(Number), mag[i], `fase ${i} noemt precies de getallen van haar stilstaande beeld`);
      assert.equal(beeld(STIL[i], inst).tekst, z);
      /* de zin verandert niet binnen een fase: het bijschrift wordt alleen bij een nieuwe fase voorgelezen */
      if (i < FASEN - 1) for (const f of [.01, .5, .99]) assert.equal(beeld((i + f) / (FASEN - 1), inst).tekst, z);
    });
    assert.ok(T[3].startsWith(`Er gaat 1 molecuul ${I.c3} de cyclus uit`) && T[0].includes(`3 moleculen ${I.c5}`));
  }
});
