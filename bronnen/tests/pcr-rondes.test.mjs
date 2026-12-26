/* PCR in drie rondes: het rekenmodel achter de animatie in de hulpknoppen (issue #2266), en elk getal in elk beeld. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { A, B, PRIMERLENGTE, RONDES, FASEN, SOORTEN, begin, kopie, ronde, na, soort, strengen, telling, toestand, teksten, beeld, opX, midden, gegroeid } from '../../site/biologie/dna-kopieren/pcr-rondes.js';
import * as M from '../../site/biologie/dna-kopieren/model.js';
import { HULP } from '../../site/biologie/dna-kopieren/uitleghulp.js';

const bijna = (a, b, e = 1e-9) => assert.ok(Math.abs(a - b) < e, `${a} ≠ ${b}`);
const STIL = Array.from({ length: FASEN }, (_, i) => i / (FASEN - 1));   // de beelden bij "minder beweging"
const TIJDEN = [...STIL, .01, .04, .06, .08, .1, .13, .15, .16, .18, .22, .25, .3, .33, .36, .4, .45, .49, .52, .55, .6, .66, .7, .74, .78, .82, .85, .9, .95, .99, .999];
const tekstGetallen = svg => [...svg.matchAll(/<(text|tspan)([^>]*)>([^<]*\d[^<]*)</g)].map(x => ({ attr: x[2], tekst: x[3] }));
const getekend = svg => [...svg.matchAll(/<g data-streng="(\w+)" data-l="([\d.]+)" data-r="([\d.]+)" data-y="([\d.]+)"( data-groeit)?( data-nieuw)?[^>]*><path d="M([\d.]+) ([\d.]+)H([\d.]+)" stroke="(#\w+)"/g)]
  .map(x => ({ soort: x[1], l: +x[2], r: +x[3], y: +x[4], groeit: !!x[5], nieuw: !!x[6], x0: +x[7], py: +x[8], x1: +x[9], kleur: x[10] }));

test('het model: een nieuwe streng begint bij haar primer en stopt waar het voorbeeld ophoudt', () => {
  assert.ok(A > 0 && A < B && B < 1 && PRIMERLENGTE < (B - A) / 2); bijna(A, 1 - B);   // het stuk ligt midden in het DNA
  const [stuk] = begin(); assert.equal(begin().length, 1); assert.deepEqual([soort(stuk.boven), soort(stuk.onder)], ['oud', 'oud']);
  for (let n = 0; n <= 6; n++) for (const s of na(n)) for (const [voorbeeld, nieuw] of [[s.boven, s.onder], [s.onder, s.boven]]) {
    assert.equal(s.boven.richting, 1); assert.equal(s.onder.richting, -1);
    if (nieuw.ronde <= voorbeeld.ronde) continue;                                   // dit is het voorbeeld van de ander
    assert.deepEqual(nieuw, kopie(voorbeeld, nieuw.ronde));
    if (nieuw.richting > 0) { assert.equal(nieuw.l, A); assert.equal(nieuw.r, voorbeeld.r); }   // begint bij primer A, stopt aan het eind van het voorbeeld
    else { assert.equal(nieuw.r, B); assert.equal(nieuw.l, voorbeeld.l); }                      // begint bij primer B
    assert.ok(nieuw.l >= voorbeeld.l && nieuw.r <= voorbeeld.r, 'een nieuwe streng steekt nooit voorbij haar voorbeeld');
    assert.ok(voorbeeld.l <= A && voorbeeld.r >= B, 'op elk voorbeeld past de primer');
  }
});
test('het model: per ronde verdubbelt het aantal stukken, er verdwijnt niets', () => {
  for (let n = 1; n <= 6; n++) {
    const voor = na(n - 1), nu = ronde(voor, n); assert.equal(nu.length, 2 * voor.length); assert.deepEqual(nu, na(n));
    const oud = new Set(strengen(voor)); assert.equal(strengen(nu).filter(s => oud.has(s)).length, oud.size, 'elke streng van de vorige ronde is er nog');
    assert.equal(strengen(nu).filter(s => s.ronde === n).length, oud.size, 'elke streng kreeg één nieuwe streng tegenover zich');
  }
});
test('de teller is geteld, en klopt met de formules en met het rekenmodel van het lab', () => {
  for (let n = 0; n <= 8; n++) {
    const T = telling(na(n));
    assert.equal(T.oud, 2); assert.equal(T.lang, 2 * n); assert.equal(T.precies, 2 ** (n + 1) - 2 - 2 * n);
    assert.equal(T.oud + T.lang + T.precies, 2 * M.kopie(n));                                          // twee strengen per stuk
    if (n) assert.equal(na(n).filter(s => soort(s.boven) === 'precies' && soort(s.onder) === 'precies').length, M.goedeLengte(n));   // stukken die aan beide kanten precies zijn
  }
  assert.deepEqual([0, 1, 2, 3, 4].map(n => Object.values(telling(na(n))).join(' ')), ['2 0 0', '2 2 0', '2 4 2', '2 6 8', '2 8 22']);
  assert.equal(RONDES, 3);
});
test('eigen getallen: niet de antwoorden van de oefenvragen over PCR, en de hulptekst gebruikt de animatie', () => {
  const vragen = readFileSync(new URL('../../site/biologie/dna-kopieren/vragen.js', import.meta.url), 'utf8');
  assert.ok(vragen.includes("const n = kies([4, 5, 6, 7, 8]); return vr('verdubbel'"), "de vraag 'verdubbel' is veranderd: leg de animatie er opnieuw naast");
  assert.ok(vragen.includes("const v = kies([1000, 8000, 60000]), n = { 1000: 10, 8000: 13, 60000: 16 }[v]; return vr('rondes'"), "de vraag 'rondes' is veranderd: leg de animatie er opnieuw naast");
  const antwoorden = new Set([...[4, 5, 6, 7, 8].map(n => M.kopie(n)), 10, 13, 16]);
  const inBeeld = new Set(TIJDEN.flatMap(t => tekstGetallen(beeld(t).svg).map(x => +x.tekst)));
  const inZinnen = new Set(teksten().flatMap(z => z.match(/\d+/g).map(Number)));
  for (const g of [...inBeeld, ...inZinnen]) assert.ok(!antwoorden.has(g), `${g} is een antwoord van een oefenvraag`);
  assert.ok(![4, 5, 6, 7, 8, 10, 13, 16].includes(RONDES), 'ook het aantal rondes is geen antwoord');
  assert.ok(HULP['v-pcr'].meer.includes('data-uh-anim="pcr-rondes"'));
  assert.ok(readFileSync(new URL('../../site/biologie/dna-kopieren/uitleghulp.js', import.meta.url), 'utf8').includes("pcrAnimatie('pcr-rondes');"));
});
test('de stilstaande beelden: elk een eigen fase, zonder beweging halverwege', () => {
  assert.equal(FASEN, 7); assert.deepEqual(STIL.map(t => toestand(t).fase), [0, 1, 2, 3, 4, 5, 6]);
  assert.deepEqual(STIL.map(t => toestand(t).klaar), [0, 0, 1, 1, 2, 2, 3]);
  assert.deepEqual(STIL.map(t => toestand(t).stap), ['', 'primers', '', 'primers', '', 'primers', '']);
  STIL.forEach((t, i) => {
    const S = toestand(t), G = getekend(beeld(t).svg);
    assert.equal(S.bouw, 0); assert.ok(S.los === 0 || S.los === 1); assert.equal(S.primer, i % 2);
    /* op een even beeld is alles af; op een oneven beeld staat tegenover elke streng alleen een primer */
    assert.equal(G.filter(g => !g.nieuw).length, 2 * 2 ** S.klaar); assert.equal(G.filter(g => g.nieuw).length, i % 2 ? 2 * 2 ** S.klaar : 0);
    for (const g of G.filter(x => x.nieuw)) bijna(g.r - g.l, PRIMERLENGTE, 1e-4);
  });
  for (const [t, f] of [[.166, 0], [.167, 1], [.333, 1], [.334, 2], [.83, 4], [.834, 5], [.999, 5], [1, 6], [-1, 0], [2, 6]]) assert.equal(toestand(t).fase, f, `t = ${t}`);
  /* de volgorde binnen een ronde: eerst los, dan primers, dan bouwen. Bouwen begint pas als de primers er zitten. */
  for (let i = 0; i <= 3000; i++) { const S = toestand(i / 3000); if (S.primer > 0) assert.equal(S.los, 1); if (S.bouw > 0) assert.equal(S.primer, 1); assert.equal(S.bezig > 0, S.stap !== ''); if (S.bezig) assert.equal(S.bezig, S.klaar + 1); }
});
test('elk getal en elke streng in elk beeld komt uit het model, op alle tijdstippen', () => {
  for (const t of TIJDEN) {
    const { svg, tekst } = beeld(t), S = toestand(t), T = telling(na(S.klaar));
    assert.ok(svg.startsWith('<svg') && svg.endsWith('</svg>') && tekst && !/NaN|undefined/.test(svg), `t = ${t}`);
    assert.equal(svg.match(/data-klaar[^>]*>(\d+)</)[1], String(S.klaar));
    for (const k of SOORTEN) assert.equal(svg.match(new RegExp(`data-teller="${k.id}"[^>]*>(\\d+)<`))[1], String(T[k.id]), `teller ${k.id} bij t = ${t}`);
    /* er staat geen ander getal in het beeld */
    assert.deepEqual(tekstGetallen(svg).filter(x => !/data-(klaar|teller)\b/.test(x.attr) || !/^\d+$/.test(x.tekst)), [], `t = ${t}`);
    /* de strengen die af zijn: precies die van het model, met de kleur van hun soort en op de plek van hun uiteinden */
    const G = getekend(svg), af = G.filter(g => !g.nieuw), model = strengen(S.stukken);
    assert.equal(af.length, model.length);
    af.forEach((g, i) => {
      const s = model[i]; assert.equal(g.soort, soort(s)); assert.equal(g.kleur, SOORTEN.find(k => k.id === g.soort).kleur);
      bijna(g.l, s.l, 1e-4); bijna(g.r, s.r, 1e-4); bijna(g.x0, opX(s.l), .06); bijna(g.x1, opX(s.r), .06); bijna(g.py, g.y, .01);
    });
    for (const k of SOORTEN) assert.equal(af.filter(g => g.soort === k.id).length, T[k.id], 'de teller telt wat er getekend is');
    /* de strengen die groeien: één tegenover elke streng, vanaf hun primer, nooit voorbij het eind van het voorbeeld */
    const groei = G.filter(g => g.nieuw); assert.equal(groei.length, S.primer > 0 ? model.length : 0);
    groei.forEach(g => {
      const v = af.reduce((a, b) => (Math.abs(b.y - g.y) < Math.abs(a.y - g.y) ? b : a));   // het voorbeeld is de streng er vlak naast
      assert.ok(Math.abs(v.y - g.y) < 17 && g.l >= v.l - 1e-4 && g.r <= v.r + 1e-4, `een groeiende streng blijft binnen haar voorbeeld (t = ${t})`);
      assert.ok(Math.abs(g.l - A) < 1e-4 || Math.abs(g.r - B) < 1e-4, 'ze begint bij een primer');
      assert.ok(g.r - g.l >= PRIMERLENGTE - 1e-4);
    });
    /* de strook ligt precies tussen de primers */
    const strook = svg.match(/data-strook x="([\d.]+)" y="\d+" width="([\d.]+)"/); bijna(+strook[1], opX(A), .06); bijna(+strook[2], opX(B) - opX(A), .11);
  }
});
test('geen sprong: vlak voor een stilstaand beeld staat dat beeld er al', () => {
  const plekken = svg => getekend(svg).map(g => [g.x0, g.x1, g.y, g.kleur]);
  for (let i = 1; i < FASEN; i++) {
    const voor = plekken(beeld(STIL[i] - 1e-9).svg), opHetBeeld = plekken(beeld(STIL[i]).svg);
    assert.equal(voor.length, opHetBeeld.length, `beeld ${i}`);
    const zoek = p => voor.find(q => q[3] === p[3] && Math.abs(q[0] - p[0]) < .2 && Math.abs(q[1] - p[1]) < .2 && Math.abs(q[2] - p[2]) < .2);
    for (const p of opHetBeeld) assert.ok(zoek(p), `beeld ${i}: een streng verspringt`);
  }
  /* de plekken: stukken liggen nooit over elkaar, en twee strengen van één stuk liggen vlak bij elkaar */
  for (let n = 0; n <= RONDES; n++) { const y = na(n).map((_, i) => midden(i, n)); for (let i = 1; i < y.length; i++) assert.ok(y[i] - y[i - 1] >= 22 - 1e-9); assert.ok(y[0] > 104 && y.at(-1) < 104 + 176); }
  /* alle strengen groeien even snel: een korte is eerder klaar dan een lange */
  const kort = { l: A, r: B }, lang = { l: A, r: 1 };
  for (const b of [.1, .3, .5]) bijna(gegroeid(kort, b) * (B - A), gegroeid(lang, b) * (1 - A));
  assert.equal(gegroeid(kort, .7), 1); assert.ok(gegroeid(lang, .7) < 1); bijna(gegroeid(lang, 1), 1);
});
test('letters in het beeld zijn minstens 14 px, getallen 19 px', () => {
  for (const t of [0, .5, 1]) {
    const svg = beeld(t).svg, maten = [...svg.matchAll(/font-size="(\d+)"/g)].map(x => +x[1]);
    assert.ok(maten.length >= 8 && maten.every(x => x >= 14));
    assert.equal(tekstGetallen(svg).length, 4); for (const x of tekstGetallen(svg)) assert.equal(x.attr.match(/font-size="(\d+)"/)[1], '19', x.tekst);
  }
});
test('elke fase heeft één vaste zin, met alleen getallen uit het model', () => {
  const Z = teksten(), T = [0, 1, 2, 3, 4].map(n => telling(na(n))), alle = n => 2 * na(n).length;
  assert.equal(Z.length, FASEN); assert.equal(new Set(Z).size, FASEN);
  const mag = [[alle(0)], [1], [1, T[1].lang], [2], [2, T[2].precies], [3, alle(2), T[2].lang + T[2].precies], [3, T[3].oud, T[3].lang, T[3].precies, T[3].lang - T[2].lang, T[4].precies]];
  Z.forEach((z, i) => {
    assert.ok(z.length > 60 && z.length < 200 && !/undefined|NaN/.test(z), z);
    assert.deepEqual(z.match(/\d+/g), mag[i].map(String), `fase ${i} noemt alleen getallen uit het model`);
    assert.equal(beeld(STIL[i]).tekst, z);
    /* de zin verandert niet binnen een fase: het bijschrift wordt alleen bij een nieuwe fase voorgelezen */
    if (i < FASEN - 1) for (const f of [.01, .5, .99]) assert.equal(beeld(STIL[i] + f / (FASEN - 1)).tekst, z);
  });
  /* wat de zinnen beweren, klopt in het model */
  assert.equal(T[3].precies - T[2].precies, T[2].lang + T[2].precies, 'elke te lange en elke precieze streng geeft een precieze');
  assert.equal(T[3].lang - T[2].lang, T[2].oud, 'alleen de oorspronkelijke strengen geven nog een te lange');
  assert.ok(T[4].precies > 2 * T[3].precies && T[4].lang - T[3].lang === 2);
});
