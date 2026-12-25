/* Het leesraam: de rekenregel achter de animatie in de hulpknoppen (issue #2266), en elke letter en elk cijfer in elk beeld. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { STANDAARD, DRIE, FASEN, groepje, plaats, rang, indeling, lezing, toestand, teksten, beeld, plekBreedte, plekX, letterPlek, kaderPlek } from '../../site/biologie/dna-naar-eiwit/leesraam.js';
import { HULP } from '../../site/biologie/dna-naar-eiwit/uitleghulp.js';
import * as M from '../../site/biologie/dna-naar-eiwit/model.js';

const bijna = (a, b, e = .06) => assert.ok(Math.abs(a - b) < e, `${a} ≠ ${b}`);
const LAAT = { soort: 'laat', weg: 0 };
const VARIANTEN = [
  undefined,                                             // Het leesraam verschuift: de A van DAT valt weg
  LAAT,                                                  // Het begin: je begint één letter te laat
  { zin: 'WIJ GAF HEM EEN TAS VOL', weg: 10 }             // een variant: een andere zin en een andere plek
];
const STIL = Array.from({ length: FASEN }, (_, i) => i / (FASEN - 1));   // de beelden bij "minder beweging"
const TIJDEN = [...STIL, .01, .05, .1, .12, .15, .19, .199, .25, .3, .33, .37, .39, .45, .5, .52, .55, .59, .65, .7, .72, .75, .79, .85, .9, .93, .97, .999];
const lees = pad => readFileSync(new URL('../../site/biologie/dna-naar-eiwit/' + pad, import.meta.url), 'utf8');
const alle = (svg, re) => [...svg.matchAll(re)];

test('de rekenregel: elke drie letters begint een nieuw groepje', () => {
  assert.equal(DRIE, 3);
  for (let r = 0; r < 60; r++) {
    assert.equal(groepje(r) * DRIE + plaats(r), r);                              // groepje en plaats samen zijn het nummer van de letter
    assert.ok(plaats(r) >= 0 && plaats(r) < DRIE && Number.isInteger(groepje(r)));
    assert.equal(groepje(r + DRIE), groepje(r) + 1); assert.equal(plaats(r + DRIE), plaats(r));   // drie verder is hetzelfde plekje in het volgende groepje
  }
  assert.deepEqual([0, 1, 2, 3, 4, 5, 6].map(groepje), [0, 0, 0, 1, 1, 1, 2]); assert.deepEqual([0, 1, 2, 3, 4, 5, 6].map(plaats), [0, 1, 2, 0, 1, 2, 0]);
  assert.deepEqual(indeling('ABCDEFGH'), ['ABC', 'DEF', 'GH']); assert.deepEqual(indeling(''), []);
  for (const tekst of ['ABCDEFGHIJKLMNOPQ', 'ZIEDATDITKANNOU']) {
    const g = indeling(tekst); assert.equal(g.join(''), tekst, 'geen letter kwijt, geen letter dubbel, de volgorde blijft');
    g.forEach((x, i) => assert.equal(x.length, i < g.length - 1 ? DRIE : ((tekst.length - 1) % DRIE) + 1));
  }
});
test('één letter weg: de letters ervoor houden hun groepje, daarna schuift de indeling één plek op', () => {
  for (let weg = 0; weg < 15; weg++) for (let j = 0; j < 15; j++) {
    const r = rang(j, weg);
    if (j === weg) { assert.equal(r, null); continue; }
    assert.equal(r, j < weg ? j : j - 1);
    if (j < weg) assert.equal(groepje(r), groepje(j));
    else { assert.equal(plaats(r), (plaats(j) + DRIE - 1) % DRIE, 'elke letter erna staat één plekje eerder in haar groepje'); assert.equal(groepje(r) !== groepje(j), plaats(j) === 0, 'de eerste letter van een groepje verhuist naar het groepje ervoor'); }
  }
  for (let j = 0; j < 15; j++) assert.equal(rang(j), j);
  /* drie letters weg: daarna klopt de indeling weer (alleen in het model; de animatie laat dit niet zien) */
  const z = 'ZIEDATDITKANNOU'; assert.deepEqual(indeling(z.slice(0, 3) + z.slice(6)), ['ZIE', 'DIT', 'KAN', 'NOU']);
});
test('de afgesproken zin: ZIE DAT DIT KAN NOU, in beide stappen', () => {
  assert.equal(STANDAARD.zin, 'ZIE DAT DIT KAN NOU');
  const W = lezing(), L = lezing(LAAT);
  assert.deepEqual(W.voor, ['ZIE', 'DAT', 'DIT', 'KAN', 'NOU']); assert.equal(W.n, 15);
  assert.deepEqual(W.na, ['ZIE', 'DTD', 'ITK', 'ANN', 'OU']); assert.deepEqual(W.klopt, [true, false, false, false, false]);
  assert.equal(W.letter, 'A'); assert.equal(W.woord, 'DAT'); assert.equal(W.fout, 1); assert.equal(W.over, 2); assert.ok(!W.laat);
  assert.deepEqual(L.na, ['IED', 'ATD', 'ITK', 'ANN', 'OU']); assert.ok(L.klopt.every(k => !k)); assert.equal(L.letter, 'Z'); assert.ok(L.laat);
  /* de labs gebruiken de instellingen die hier getest worden, elk bij haar eigen stap */
  const hulp = lees('uitleghulp.js');
  assert.ok(hulp.includes("raamAnimatie('leesraam-begin', { soort: 'laat', weg: 0 });") && hulp.includes("raamAnimatie('leesraam-weg');"));
  assert.ok(HULP['l-begin'].snap.includes('data-uh-anim="leesraam-begin"') && HULP['m-raam'].snap.includes('data-uh-anim="leesraam-weg"'));
});
test('het model: alles vóór de fout klopt nog, alles vanaf de fout niet meer', () => {
  for (const inst of VARIANTEN) {
    const L = lezing(inst);
    assert.equal(L.rest.length, L.n - 1); assert.equal(L.na.join(''), L.rest); assert.equal(L.voor.join(' '), L.I.zin);
    assert.equal(L.fout, groepje(L.I.weg)); L.klopt.forEach((k, g) => assert.equal(k, g < L.fout, `groepje ${g}`));
    assert.equal(L.na.length, L.voor.length); assert.equal(L.over, DRIE - 1);
    [...L.letters].forEach((l, j) => { const r = rang(j, L.I.weg); if (r !== null) assert.equal(L.na[groepje(r)][plaats(r)], l); });
  }
  /* een instelling waarbij de zinnen niet kloppen, wordt geweigerd */
  assert.throws(() => lezing({ zin: 'ZIE DAAT DIT' })); assert.throws(() => lezing({ weg: 15 })); assert.throws(() => lezing({ weg: 1.5 }));
  assert.throws(() => lezing({ soort: 'laat', weg: 4 })); assert.throws(() => lezing({ soort: 'erbij' }));
  assert.throws(() => lezing({ zin: 'AAA AAA AAA', weg: 1 }), 'na de fout blijft hier alles leesbaar');
});
test('eigen voorbeeld: letters, geen basen, en niet de oefenvragen over het leesraam', () => {
  const vragen = lees('vragen.js');
  /* de vragen waar de animatie naast is gelegd; verandert er een, leg haar er dan opnieuw naast */
  for (const id of ["vr('leesraam-tel'", "vr('deletie'", "vr('dmd-raam'", "vr('dmd-becker'", "vr('ex-taai'"]) assert.ok(vragen.includes(id), `vraag ${id} is weg of hernoemd`);
  assert.ok(vragen.includes('const i = kies([4, 6, 7, 9]), n = kies([1, 2, 3])'), 'de vraag over de deletie is veranderd: leg de animatie er opnieuw naast');
  assert.ok(!/ZIE DAT|ZIEDAT/.test(vragen), 'de zin komt in geen vraag voor');
  for (const inst of VARIANTEN.slice(0, 2)) {
    const L = lezing(inst), T = teksten(inst).join(' ');
    for (const g of [...L.voor, ...L.na]) assert.ok(!/^[ACGTU]+$/.test(g), `${g} zou een codon kunnen zijn`);
    assert.ok(!M.GEN.includes(L.letters) && !/[ACGTU]{6}/.test(L.letters));
    /* de zinnen noemen geen biologie: de vertaling naar mRNA staat in de hulptekst, de keuze in de vraag blijft van de leerling */
    assert.ok(!/base|codon|aminozu|leesraam|mRNA|ribosoom|eiwit|deelbaar/i.test(T + beeld(1, inst).svg));
    for (const antwoord of ['Het leesraam verschuift', 'Het leesraam blijft goed']) assert.ok(vragen.includes(antwoord) && !T.includes(antwoord));
  }
});
test('de stilstaande beelden: elk een eigen fase en een af beeld', () => {
  for (const inst of VARIANTEN) {
    const L = lezing(inst), S = STIL.map(t => toestand(t, inst));
    assert.deepEqual(S.map(s => s.fase), [0, 1, 2, 3, 4, 5]); for (const s of S) assert.equal(s.stap, 0);
    assert.deepEqual(S.map(s => s.tellen), [0, L.n, L.n, 0, L.n - 1, L.n - 1]);
    assert.deepEqual(S.map(s => s.merk), [0, 0, 1, 1, 1, 1]); assert.deepEqual(S.map(s => s.uit), [0, 0, 0, 1, 1, 1]); assert.deepEqual(S.map(s => s.schuif), [0, 0, 0, 0, 1, 1]);
    assert.deepEqual(S.map(s => s.nieuw), [false, false, false, false, true, true]);
    assert.deepEqual(S.map(s => s.gelezen), [L.voor.length, L.voor.length, 0, 0, 0, L.na.length]);
    for (const [t, f] of [[.199, 0], [.2, 1], [.399, 1], [.4, 2], [.599, 2], [.6, 3], [.799, 3], [.8, 4], [.999, 4], [1, 5], [-1, 0], [2, 5]]) assert.equal(toestand(t, inst).fase, f, `t = ${t}`);
    /* het eerste stuk van een fase staat stil, zodat de zin te lezen is; daarna loopt het beeld vloeiend naar het volgende */
    for (let i = 0; i < FASEN - 1; i++) { assert.equal(toestand(STIL[i] + .1, inst).stap, 0); const a = toestand(STIL[i] + .15, inst).stap, b = toestand(STIL[i] + .19, inst).stap; assert.ok(a > 0 && a < b && b < 1); }
    /* geen sprong: vlak voor een nieuw stilstaand beeld staat alles al op zijn plek */
    const plekken = svg => alle(svg, /data-letter="(\d+)" x="([\d.]+)" y="([\d.]+)"/g).map(x => x.slice(1).join(' ')).join('|'), kaders = svg => alle(svg, /data-kader="\d+" x="([\d.]+)"/g).map(x => x[1]).join('|');
    for (const t of [.6, .8]) { const voor = beeld(t - 1e-7, inst).svg, na = beeld(t, inst).svg; if (!(t === .6 && !L.laat)) assert.equal(plekken(voor), plekken(na), `t = ${t}`); assert.equal(kaders(voor), kaders(na), `t = ${t}`); }
  }
});
test('elke letter, elk kader en elk cijfer in elk beeld komt uit de rekenregel, op alle tijdstippen en voor alle varianten', () => {
  for (const inst of VARIANTEN) for (const t of TIJDEN) {
    const L = lezing(inst), S = toestand(t, inst), { svg, tekst } = beeld(t, inst), n = L.n, cel = plekBreedte(n);
    assert.ok(svg.startsWith('<svg') && svg.endsWith('</svg>') && tekst && !/NaN|undefined/.test(svg));
    /* de letters: allemaal, in de volgorde van de zin, op hun plek. Alleen de weggevallen letter verdwijnt. */
    const letters = alle(svg, /data-letter="(\d+)" x="([\d.]+)" y="([\d.]+)"[^>]*>([A-Z])</g), weg = !L.laat && S.uit >= 1;
    assert.equal(letters.length, weg ? n - 1 : n, `t = ${t}`);
    for (const [, j, x, , l] of letters) { assert.equal(l, L.letters[+j]); bijna(+x, plekX(letterPlek(+j, S, L), n) + cel / 2); }
    letters.filter(x => +x[1] !== L.I.weg).reduce((v, x) => (assert.ok(+x[2] > v + cel * .9, 'letters staan niet over elkaar'), +x[2]), -99);
    for (const [, j, , y] of letters) if (+j !== L.I.weg || L.laat) assert.equal(+y, 68);
    assert.equal(svg.includes('data-weg='), !weg);
    /* de kaders: één per groepje, drie plekken breed, op de plek die de rekenregel geeft */
    const kaders = alle(svg, /data-kader="(\d+)" x="([\d.]+)" y="\d+" width="([\d.]+)"/g);
    assert.equal(kaders.length, L.voor.length);
    kaders.forEach(([, g, x, b], i) => { assert.equal(+g, i); bijna(+x, plekX(kaderPlek(i, S, L), n) + 2.5); bijna(+b, DRIE * cel - 5); assert.ok(+x > 0 && +x + +b < 360, 'het kader valt binnen het beeld'); });
    /* op een stilstaand beeld staat in elk kader precies het groepje uit het model */
    if (S.stap === 0 && (S.schuif === 1 || S.uit === 0)) kaders.forEach(([, , x, b], g) => {
      const erin = letters.filter(l => +l[2] > +x && +l[2] < +x + +b && (S.schuif === 0 || +l[1] !== L.I.weg)).map(l => l[4]).join('');
      assert.equal(erin, (S.schuif ? L.na : L.voor)[g], `t = ${t}, kader ${g}`);
    });
    /* de telcijfers: 1, 2, 3 en dan opnieuw, onder hun eigen letter */
    const cijfers = alle(svg, /data-tel="(\d+)" data-groep="(\d+)" x="([\d.]+)"[^>]*>(\d)</g);
    assert.equal(cijfers.length, S.tellen - (!S.nieuw && S.uit > 0 && S.tellen > L.I.weg ? 1 : 0), `t = ${t}`);
    for (const [, j, g, x, c] of cijfers) {
      const r = S.nieuw ? rang(+j, L.I.weg) : +j;
      assert.notEqual(r, null); assert.equal(+c, plaats(r) + 1); assert.equal(+g, groepje(r));
      bijna(+x, +letters.find(l => l[1] === j)[2]);
      const k = kaders[+g]; if (S.stap === 0) assert.ok(+x > +k[2] && +x < +k[2] + +k[3], 'het cijfer staat onder zijn eigen kader');
    }
    /* de oordelen: alleen bij een groepje dat gelezen is, en ✓ precies als het woord nog klopt */
    const oordelen = alle(svg, /data-oordeel="(\d+)" data-klopt="([01])"[^>]*>([^<]+)</g);
    assert.equal(oordelen.length, S.gelezen);
    for (const [, g, k, woord] of oordelen) { const ok = S.nieuw ? L.klopt[+g] : true; assert.equal(k === '1', ok); assert.equal(woord, ok ? '✓ klopt' : '✗ onzin'); }
    /* er staat geen ander cijfer in het beeld dan de telcijfers (viewBox, maten en kleuren staan in attributen) */
    assert.deepEqual(alle(svg, /<text([^>]*)>([^<]*\d[^<]*)</g).filter(x => !/data-tel=/.test(x[1]) || !/^[123]$/.test(x[2])).map(x => x[2]), [], `t = ${t}`);
  }
});
test('weg of te laat: bij weg schuiven de letters aan, bij te laat schuiven de kaders op', () => {
  const x = (svg, soort, i) => +svg.match(new RegExp(`data-${soort}="${i}" x="([\\d.]+)"`))[1], cel = plekBreedte(15);
  const w0 = beeld(.4).svg, w1 = beeld(1).svg, l0 = beeld(.4, LAAT).svg, l1 = beeld(1, LAAT).svg;
  for (let j = 0; j < 15; j++) { if (j !== 4) bijna(x(w0, 'letter', j) - x(w1, 'letter', j), j > 4 ? cel : 0); bijna(x(l0, 'letter', j), x(l1, 'letter', j)); }
  for (let g = 0; g < 5; g++) { bijna(x(w0, 'kader', g), x(w1, 'kader', g)); bijna(x(l1, 'kader', g) - x(l0, 'kader', g), cel); }
  assert.ok(!w1.includes('data-letter="4"') && l1.includes('data-letter="0"'), 'de weggevallen letter is weg, de overgeslagen letter staat er nog');
  /* halverwege het vallen is de letter nog te zien, lager en lichter; halverwege het schuiven staan de letters tussen twee plekken */
  const val = beeld(.4 + .2 * .8).svg.match(/data-weg="4" opacity="([\d.]+)".*?data-letter="4" x="[\d.]+" y="([\d.]+)"/);
  assert.ok(+val[1] > 0 && +val[1] < 1 && +val[2] > 68);
  const half = toestand(.6 + .2 * .775); assert.ok(half.schuif > .3 && half.schuif < .7);
  assert.ok(w1.includes('letter die wegvalt') && l1.includes('letter die je overslaat'));
});
test('letters in het beeld zijn minstens 14 px, de letters van de zin en de cijfers 19 px', () => {
  for (const inst of VARIANTEN) for (const t of [0, .2, .5, 1]) {
    const svg = beeld(t, inst).svg, maten = alle(svg, /font-size="(\d+)"/g).map(x => +x[1]);
    assert.ok(maten.length >= 10 && maten.every(m => m >= 14));
    for (const x of alle(svg, /<text data-(letter|tel)[^>]*font-size="(\d+)"/g)) assert.equal(x[2], '19');
    assert.equal(alle(svg, /<text(?![^>]*font-size=)/g).length, 0, 'geen tekst zonder maat');
  }
  assert.ok(plekBreedte(15) >= 21, 'op een telefoon (282 px) is een plek nog ruim 16 px breed');
});
test('elke fase heeft één vaste zin, met alleen woorden en getallen uit het model', () => {
  for (const inst of VARIANTEN) {
    const L = lezing(inst), T = teksten(inst); assert.equal(T.length, FASEN); assert.equal(new Set(T).size, FASEN);
    const mag = [[], [1, 2, 3, DRIE], L.laat ? [] : [L.I.weg + 1, L.n], [], [1, 2, 3], []];
    T.forEach((z, i) => {
      assert.ok(z.length > 50 && z.length < 190 && !/undefined|NaN/.test(z), z);
      assert.deepEqual((z.match(/\d+/g) || []).map(Number), mag[i], `fase ${i}`);
      assert.equal(beeld(STIL[i], inst).tekst, z);
      /* de zin verandert niet binnen een fase: het bijschrift wordt alleen bij een nieuwe fase voorgelezen */
      if (i < FASEN - 1) for (const f of [.01, .5, .99]) assert.equal(beeld(STIL[i] + f / (FASEN - 1), inst).tekst, z);
    });
    /* de woorden in hoofdletters zijn precies de groepjes uit het model */
    assert.deepEqual(T[0].match(/\b[A-Z]{2,3}\b/g), L.voor); assert.deepEqual(T[5].match(/\b[A-Z]{2,3}\b/g), L.na);
    assert.ok(T[2].includes(`de ${L.letter} van ${L.woord}`) || T[2].includes(`De ${L.letter} van ${L.woord}`));
    assert.ok(T[5].includes(L.over === 2 ? 'maar twee letters' : 'maar één letter'));
    assert.equal(/^Lees per groepje\. [A-Z, en]+ (klopt|kloppen) nog\. /.test(T[5]), L.fout > 0, 'alleen als er vóór de fout een woord staat, klopt er nog iets');
  }
  assert.ok(teksten(VARIANTEN[2])[5].includes('WIJ, GAF en HEM kloppen nog. ENT, ASV en OL zijn onzin'));
  assert.ok(teksten()[5].includes('ZIE klopt nog. DTD, ITK, ANN en OU zijn onzin') && teksten(LAAT)[5].includes('IED, ATD, ITK, ANN en OU') && teksten(LAAT)[3].includes('begint nu bij de I'));
});
