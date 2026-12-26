/* Verdubbelen: het rekenmodel achter de animatie in de hulpknoppen (issue #2266), en elk getal in elk beeld. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { STANDAARD, DELINGEN, ZICHTBAAR, FASEN, delingen, aantal, dagVan, eind, inBeeld, stand, toestand, teksten, beeld, kloon, opAs, staafHoogte, nl } from '../../site/biologie/verdubbelen.js';
import { groei } from '../../site/biologie/afweer/model.js';
import { HULP } from '../../site/biologie/afweer/uitleghulp.js';

const bijna = (a, b, e = 1e-9) => assert.ok(Math.abs(a - b) < e, `${a} ≠ ${b}`);
const VARIANTEN = [
  undefined,                                                                                                    // zoals in Afweer, stap De eerste keer
  { cel: 'geheugencel', cellen: 'geheugencellen', model: { passend: 2, andere: 70, deeltijd: 6 } }              // een variant: andere namen en getallen
];
const model = inst => ({ ...STANDAARD, ...(inst && inst.model) });
const STIL = Array.from({ length: FASEN }, (_, i) => i / (FASEN - 1));   // de beelden bij "minder beweging"
const TIJDEN = [...STIL, .01, .05, .06, .07, .08, .09, .099, .1, .101, .15, .17, .19, .25, .3, .33, .37, .39, .41, .45, .5, .55, .65, .7, .75, .85, .9, .95, .999];
const tekstGetallen = svg => [...svg.matchAll(/<(text|tspan)([^>]*)>([^<]*\d[^<]*)</g)].map(x => ({ attr: x[2], tekst: x[3] }));

test('het model: na elke vaste tijd is het aantal twee keer zo groot', () => {
  for (const inst of VARIANTEN) {
    const m = model(inst);
    assert.equal(aantal(0, m), m.passend);
    for (let k = 1; k <= DELINGEN; k++) {
      const d = dagVan(k, m);
      bijna(d - dagVan(k - 1, m), m.deeltijd / 24);                                   // vaste tijd tussen twee delingen
      assert.equal(delingen(d, m), k); assert.equal(delingen(d - 1e-6, m), k - 1);     // de deling is klaar op haar tijdstip, niet eerder
      assert.equal(aantal(d, m), 2 * aantal(dagVan(k - 1, m), m));                     // verdubbeld
      assert.equal(aantal(d - 1e-6, m), aantal(dagVan(k - 1, m), m));                  // en daartussen verandert er niets
      assert.equal(aantal(d, m), m.passend * 2 ** k);
    }
    for (let i = 0; i <= 500; i++) { const d = eind(m) * i / 500, S = stand(d, m); assert.equal(S.aantal, m.passend * 2 ** S.delingen); assert.ok(Number.isInteger(S.aantal) && S.deel >= 0 && S.deel < 1); }
    bijna(eind(m), DELINGEN * m.deeltijd / 24); assert.equal(inBeeld(m), m.passend * 2 ** ZICHTBAAR);
  }
});
test('de standaardgetallen: de afgesproken beelden', () => {
  assert.deepEqual(STIL.map(t => { const S = toestand(t); return [S.dag, S.delingen, S.aantal]; }), [[0, 0, 3], [1, 2, 12], [2, 4, 48], [3, 6, 192], [4, 8, 768], [5, 10, 3072]]);
  assert.equal(eind(), 5); assert.equal(inBeeld(), 48);
  assert.ok(aantal(eind()) >= 2000 && aantal(dagVan(DELINGEN - 2)) < 1000, 'pas aan het eind zijn het er duizenden');
  assert.ok(aantal(eind() / 2) < aantal(eind()) / 20, 'halverwege is het nog geen twintigste van het eindaantal');
});
test('eigen getallen: niet die van de oefenvraag over bacteriën, en de hulptekst gebruikt de animatie', () => {
  const vraag = [2, 3, 4].map(u => groei(1, u * 60)), reeks = Array.from({ length: DELINGEN + 1 }, (_, k) => aantal(dagVan(k)));
  assert.deepEqual(vraag, [64, 512, 4096]);                                         // de antwoorden van de vraag 'groei' in vragen.js
  for (const n of reeks) assert.ok(!vraag.includes(n), `${n} is een antwoord van een oefenvraag`);
  assert.notEqual(STANDAARD.deeltijd * 60, 20); assert.ok(![6, 9, 12].includes(DELINGEN), 'ook het aantal delingen is geen antwoord');
  assert.ok(HULP['i-eerste'].snap.includes('data-uh-anim="eerste-keer"'));
});
test('de stilstaande beelden: elk een eigen fase, precies op een deling en zonder cel die halverwege is', () => {
  for (const inst of VARIANTEN) {
    const m = model(inst);
    assert.deepEqual(STIL.map(t => toestand(t, inst).fase), [0, 1, 2, 3, 4, 5]);
    STIL.forEach((t, i) => {
      const S = toestand(t, inst), { svg } = beeld(t, inst);
      assert.equal(S.delingen, i * DELINGEN / (FASEN - 1)); assert.equal(S.deel, 0); bijna(S.dag, dagVan(S.delingen, m));
      assert.ok(!svg.includes('data-deelt'), `beeld ${i} is af`);
      assert.equal((svg.match(/data-cel="passend"/g) || []).length, Math.min(S.aantal, inBeeld(m)));
    });
    assert.equal(toestand(STIL[2], inst).aantal, inBeeld(m), 'op het derde beeld is het vak precies vol');
    for (const [t, f] of [[.199, 0], [.2, 1], [.399, 1], [.4, 2], [.799, 3], [.8, 4], [.999, 4], [1, 5], [-1, 0], [2, 5]]) assert.equal(toestand(t, inst).fase, f, `t = ${t}`);
  }
});
test('elk getal in elk beeld komt uit het model, op alle tijdstippen en voor beide varianten', () => {
  for (const inst of VARIANTEN) for (const t of TIJDEN) {
    const m = model(inst), { svg, tekst } = beeld(t, inst), S = toestand(t, inst), dag = t * eind(m);
    assert.ok(svg.startsWith('<svg') && svg.endsWith('</svg>') && tekst && !/NaN|undefined/.test(svg));
    assert.equal(S.aantal, aantal(dag, m)); assert.equal(S.delingen, delingen(dag, m));
    /* de dagteller en het aantal bovenin */
    assert.equal(svg.match(/data-dag[^>]*>(\d+)</)[1], String(Math.floor(dag + 1e-9)), `dagteller bij t = ${t}`);
    assert.equal(svg.match(/data-aantal[^>]*>(\d+)</)[1], String(aantal(dag, m)), `aantal bij t = ${t}`);
    /* de getekende cellen: één cel is één cel, tot het vak vol is */
    assert.equal((svg.match(/data-cel="ander"/g) || []).length, m.andere);
    assert.equal((svg.match(/data-cel="passend"/g) || []).length, Math.min(S.aantal, inBeeld(m)), `cellen bij t = ${t}`);
    const vol = svg.match(/data-vol[^>]*>(\d+)</);
    assert.equal(!!vol, S.aantal > inBeeld(m)); if (vol) assert.equal(vol[1], String(inBeeld(m)));
    /* de staafjes: één per deling die klaar is, op de plek van haar tijdstip, de hoogte recht evenredig met het aantal */
    const staven = [...svg.matchAll(/data-staaf="(\d+)" data-n="(\d+)" x="([\d.]+)" y="([\d.]+)" width="(\d+)" height="([\d.]+)"/g)];
    assert.equal(staven.length, S.delingen + 1);
    staven.forEach((x, j) => {
      const n = aantal(dagVan(j, m), m);
      assert.equal(+x[1], j); assert.equal(+x[2], n); bijna(+x[3] + x[5] / 2, opAs(dagVan(j, m), m), .06);
      bijna(+x[6], staafHoogte(n, m), .006); bijna(+x[4] + +x[6], 272, .011); bijna(+x[6] / 70, n / aantal(eind(m), m), 2e-4);
    });
    /* de dagwijzer staat op de plek van de tijd, de dagen op de as op hun eigen plek */
    bijna(+svg.match(/data-wijzer="([\d.]+)"/)[1], opAs(dag, m), .06);
    const as = [...svg.matchAll(/data-as x="([\d.]+)"[^>]*>(\d+)</g)];
    assert.equal(as.length, Math.floor(eind(m) + 1e-9) + 1); as.forEach((x, d) => { assert.equal(+x[2], d); bijna(+x[1], opAs(d, m), .06); });
    /* er staat geen ander getal in het beeld (viewBox, maten en kleuren staan in attributen) */
    assert.deepEqual(tekstGetallen(svg).filter(x => !/data-(dag|aantal|vol|as)\b/.test(x.attr) || !/^\d+$/.test(x.tekst)), [], `t = ${t}`);
    const I = { cel: 'passende cel', cellen: 'passende cellen', ...inst }; assert.ok(svg.includes(`> ${I.cellen}<`) && svg.includes(`>${I.cel}<`));
  }
});
test('delen: de dochter gaat naar een lege plek ernaast, en vlak voor de deling staat het nieuwe beeld er al', () => {
  for (let k = 0; k < ZICHTBAAR; k++) {
    const nu = kloon(k), straks = kloon(k + 1), sleutel = c => c.join();
    assert.equal(nu.length, 2 ** k); assert.equal(straks.length, 2 ** (k + 1)); assert.equal(new Set(straks.map(sleutel)).size, straks.length, 'geen twee cellen op één plek');
    assert.deepEqual(straks.slice(0, nu.length), nu, 'de moedercellen blijven staan');
    nu.forEach((c, j) => { const d = straks[nu.length + j]; assert.equal(Math.abs(d[0] - c[0]) + Math.abs(d[1] - c[1]), 1, 'de dochter ligt naast de moeder'); });
    for (const c of straks) assert.ok(c[0] >= 0 && c[0] < 4 && c[1] >= 0 && c[1] < 4, 'binnen het blok');
  }
  assert.equal(kloon(ZICHTBAAR).length, 16); assert.equal(kloon(DELINGEN).length, 16);
  for (const inst of VARIANTEN) {
    const m = model(inst), plekken = svg => [...svg.matchAll(/<circle cx="([\d.]+)" cy="([\d.]+)" r="6.5" fill="#a9da8e"/g)].map(x => x[1] + ' ' + x[2]).filter(p => p !== '222 41').sort();   // zonder het bolletje van de legenda
    for (let k = 1; k <= ZICHTBAAR; k++) {
      const t = dagVan(k, m) / eind(m), voor = beeld(t - 1e-7, inst).svg, na = beeld(t, inst).svg;
      assert.ok(voor.includes('data-deelt') && !na.includes('data-deelt'));
      assert.deepEqual(plekken(voor), plekken(na), `deling ${k}: geen sprong in het beeld`);
      assert.equal(plekken(na).length, m.passend * 2 ** k); assert.equal(new Set(plekken(na)).size, plekken(na).length);
    }
    /* geen passende cel op de plek van een andere cel */
    const svg = beeld(1, inst).svg, ander = [...svg.matchAll(/data-cel="ander" cx="([\d.]+)" cy="([\d.]+)"/g)].map(x => [+x[1], +x[2]]);
    for (const p of plekken(svg)) { const [x, y] = p.split(' ').map(Number); for (const [ax, ay] of ander) assert.ok(Math.hypot(ax - x, ay - y) > 13, 'cellen overlappen niet'); }
    /* halverwege tussen twee delingen staat alles stil; in het laatste stuk is elke passende cel aan het delen */
    const half = (dagVan(1, m) * .3) / eind(m), laat = (dagVan(1, m) * .8) / eind(m);
    assert.ok(!beeld(half, inst).svg.includes('data-deelt')); assert.equal((beeld(laat, inst).svg.match(/data-deelt/g) || []).length, m.passend);
    assert.ok(!beeld((dagVan(ZICHTBAAR, m) + dagVan(1, m) * .8) / eind(m), inst).svg.includes('data-deelt'), 'als het vak vol is, wordt er niet meer getekend dat cellen delen');
  }
});
test('letters in het beeld zijn minstens 14 px, getallen 19 px', () => {
  for (const t of [0, .5, 1]) {
    const svg = beeld(t).svg, maten = [...svg.matchAll(/font-size="(\d+)"/g)].map(x => +x[1]);
    assert.ok(maten.length >= 8 && maten.every(x => x >= 14));
    assert.ok(tekstGetallen(svg).length >= 8); for (const x of tekstGetallen(svg)) assert.equal(x.attr.match(/font-size="(\d+)"/)[1], '19', x.tekst);
    assert.ok(!/<text[^>]*>[^<]*[A-Za-z][^<]*<\/text>/.test(svg.replace(/<text[^>]*font-size="\d+"[^>]*>[^<]*<\/text>/g, '')), 'geen tekst zonder maat');
  }
});
test('elke fase heeft één vaste zin, met alleen getallen uit het model', () => {
  for (const inst of VARIANTEN) {
    const m = model(inst), T = teksten(inst), S = STIL.map(t => toestand(t, inst)); assert.equal(T.length, FASEN); assert.equal(new Set(T).size, FASEN);
    const reeks = Array.from({ length: S[2].delingen + 1 }, (_, k) => String(aantal(dagVan(k, m), m)));
    const mag = [[m.andere, S[0].aantal], [nl(S[1].dag), m.deeltijd, S[1].delingen, S[1].aantal], [nl(S[2].dag), ...reeks], [nl(S[3].dag), S[3].aantal], [nl(S[4].dag), S[4].aantal, S[4].aantal], [nl(S[5].dag), S[5].delingen, S[5].aantal]];
    T.forEach((z, i) => {
      assert.ok(z.length > 60 && z.length < 190 && !/undefined|NaN/.test(z), z);
      assert.deepEqual(z.match(/\d+(,\d+)?/g), mag[i].map(String), `fase ${i} noemt precies de getallen van haar stilstaande beeld`);
      assert.ok(z.includes(String(S[i].aantal)), `fase ${i} noemt het aantal`);
      assert.equal(beeld(STIL[i], inst).tekst, z);
      /* de zin verandert niet binnen een fase: het bijschrift wordt alleen bij een nieuwe fase voorgelezen */
      if (i < FASEN - 1) for (const f of [.01, .5, .99]) assert.equal(beeld(STIL[i] + f / (FASEN - 1), inst).tekst, z);
    });
    assert.equal(aantal(dagVan(S[4].delingen + 1, m), m) - S[4].aantal, S[4].aantal, 'bij de volgende deling komt er net zoveel bij als er al was');
    assert.ok(S[5].aantal >= 2000, 'duizenden'); assert.ok(S[3].dag / eind(m) > .5 && staafHoogte(S[3].aantal, m) < 5, 'meer dan de helft van de tijd om, staafje nog geen 5 px');
  }
  assert.ok(teksten()[0].includes('andere witte bloedcellen') && teksten(VARIANTEN[1])[1].includes('elke geheugencel') && teksten(VARIANTEN[1])[1].startsWith('Na 0,5 dag.') && teksten()[2].startsWith('Na 2 dagen.') && teksten()[1].startsWith('Na 1 dag.'));
});
