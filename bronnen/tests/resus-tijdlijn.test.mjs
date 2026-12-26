/* De resustijdlijn: het rekenmodel achter de animatie in de hulpknoppen (issue #2266), en elk getal in elk beeld. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { STANDAARD, FASEN, model, momenten, eind, zwanger, cellen, helling, antistof, hoogste, bijKind, keer, stilstaand, weekVan, klok, toestand, teksten, beeld, nl, opAs, antiHoogte, celHoogte, doorgegeven } from '../../site/biologie/bloedgroepen/resus-tijdlijn.js';

const bijna = (a, b, e = 1e-9) => assert.ok(Math.abs(a - b) < e, `${a} ≠ ${b}`);
const lees = pad => readFileSync(new URL(`../../site/biologie/bloedgroepen/${pad}`, import.meta.url), 'utf8');
const VARIANTEN = [
  undefined,                                                                    // zoals in Bloedgroepen, stappen Het eerste kind en Het volgende kind
  { model: { tussen: 60, lek: 16, passend: 2, rondes: 5, blijft: 1 / 8 } }      // een variant: andere getallen
];
const STIL = Array.from({ length: FASEN }, (_, i) => i / (FASEN - 1));   // de beelden bij "minder beweging"
const TIJDEN = [...STIL, .02, .06, .1, .15, .2, .22, .25, .3, .36, .4, .45, .5, .55, .6, .64, .7, .72, .75, .8, .86, .9, .95, .99];

test('de volgorde van de gebeurtenissen: geboorte, reactie, tweede zwangerschap, lek, reactie, geboorte', () => {
  for (const inst of VARIANTEN) {
    const m = model(inst), M = momenten(m), W = stilstaand(m);
    assert.deepEqual(W, [0, M.geboorte1, M.klaar1, M.begin2, M.lek, M.klaar2, M.geboorte2]);
    W.reduce((a, b) => (assert.ok(b > a, 'elke gebeurtenis komt na de vorige'), b));
    assert.equal(M.geboorte1, m.duur); assert.equal(M.geboorte2 - M.begin2, m.duur); assert.equal(M.lek - M.begin2, m.lek);
    assert.deepEqual(M.contacten, [M.geboorte1, M.lek], 'bloed van het kind komt bij de moeder bij de eerste geboorte en bij het lek');
    assert.equal(M.klaar1 - M.geboorte1, m.rondes * m.deeltijd); assert.equal(M.klaar2 - M.lek, m.rondes * m.deeltijd);
    assert.ok(M.klaar1 > M.geboorte1, 'de eerste reactie is pas klaar na de geboorte'); assert.ok(M.klaar2 < M.geboorte2, 'de tweede reactie is klaar vóór de geboorte');
    assert.equal(eind(m), M.geboorte2);
    assert.deepEqual([0, M.geboorte1, M.geboorte1 + 1, M.begin2 - 1, M.begin2, M.geboorte2].map(w => zwanger(w, m)), [1, 1, 0, 0, 2, 2]);
  }
  assert.deepEqual(stilstaand(), [0, 40, 46, 80, 102, 108, 120]);
});
test('de B-cellen: zonder contact gebeurt er niets, na een contact verdubbelen ze per deeltijd', () => {
  for (const inst of VARIANTEN) {
    const m = model(inst), M = momenten(m), top1 = m.passend * 2 ** m.rondes, g1 = top1 * m.blijft, top2 = g1 * 2 ** m.rondes, g2 = top2 * m.blijft;
    for (let w = 0; w < M.geboorte1; w += .7) assert.deepEqual(cellen(w, m), { rust: m.passend, kloon: 0, plasma: 0, geheugen: 0, makers: 0, passen: m.passend, delingen: 0, contact: 0 });
    for (const [c, begin] of [[M.geboorte1, m.passend], [M.lek, g1]]) for (let k = 0; k < m.rondes; k++) {
      const C = cellen(c + k * m.deeltijd, m); bijna(C.kloon, begin * 2 ** k, 1e-6); assert.equal(C.delingen, k);
      bijna(cellen(c + (k + .5) * m.deeltijd, m).kloon / C.kloon, Math.SQRT2, 1e-9);   // gelijkmatig: halverwege √2 keer zo veel
    }
    /* na de laatste deling: een vast deel is geheugencel, de rest plasmacel; de plasmacellen sterven af, de geheugencellen blijven */
    const K1 = cellen(M.klaar1, m), K2 = cellen(M.klaar2, m);
    bijna(K1.geheugen, g1); bijna(K1.plasma, top1 - g1); bijna(K2.geheugen, g2); bijna(K2.plasma, top2 - g2, 1e-3);
    bijna(cellen(M.klaar1 + m.leven, m).plasma, (top1 - g1) / 2); bijna(cellen(M.klaar1 + 3 * m.leven, m).plasma, (top1 - g1) / 8);
    for (let w = M.klaar1; w < M.lek; w += 1.3) bijna(cellen(w, m).geheugen, g1);
    assert.ok(Number.isInteger(g1) && g1 > m.passend, 'er blijven meer geheugencellen over dan er aan het begin passende cellen waren');
    bijna(cellen(M.lek, m).kloon, g1, 1e-9);                                           // de tweede keer beginnen de geheugencellen
    /* er verdwijnt of verschijnt nergens zomaar een cel: het totaal loopt overal door */
    for (const w of [M.geboorte1, M.klaar1, M.lek, M.klaar2]) bijna(cellen(w - 1e-7, m).passen, cellen(w + 1e-7, m).passen, 1e-3);
    for (const w of [M.geboorte1 + 1, M.klaar1, M.klaar1 + 5, M.lek + 2, M.klaar2 + 3]) { const C = cellen(w, m); bijna(C.passen, C.rust + C.kloon + C.plasma + C.geheugen); bijna(C.makers, C.kloon * (1 - m.blijft) + C.plasma); }
  }
  assert.deepEqual([cellen(46).geheugen, cellen(46).passen, cellen(108).geheugen, Math.round(cellen(108).passen)], [4, 64, 16, 256]);
});
test('anti-D volgt zijn vergelijking: erbij uit de plasmacellen, eraf door afbraak', () => {
  for (const inst of VARIANTEN) {
    const m = model(inst), M = momenten(m), h = .02;
    for (const w of [M.geboorte1 + 2.3, M.klaar1 + 1.7, M.klaar1 + 9.1, M.begin2 + 3.3, M.lek + 2.9, M.klaar2 + 1.3, M.geboorte2 - 2.7]) {
      const S = antistof(w, m), dS = (antistof(w + h, m) - antistof(w - h, m)) / (2 * h);
      bijna(dS, helling(cellen(w, m).makers, S, m), Math.max(.02, Math.abs(dS) * .01));
    }
    bijna(helling(10, 6, m), 10 - 6 * Math.LN2 / m.half);
    for (let w = 0; w <= M.geboorte1; w += .5) assert.equal(antistof(w, m), 0, 'vóór het eerste contact is er geen anti-D');
    assert.ok(antistof(M.geboorte1 + .5, m) > 0 && antistof(M.klaar1, m) > antistof(M.geboorte1 + 1, m));
    bijna(hoogste(m), Math.max(...Array.from({ length: eind(m) * 10 + 1 }, (_, i) => antistof(i / 10, m))), hoogste(m) * .002);
  }
});
test('waarom pas het volgende kind: het eerste kind krijgt geen anti-D, het tweede wel', () => {
  for (const inst of VARIANTEN) {
    const m = model(inst), M = momenten(m), top1 = Math.max(...Array.from({ length: M.begin2 * 10 }, (_, i) => antistof(i / 10, m)));
    for (let w = 0; w <= M.geboorte1; w += .25) assert.equal(bijKind(w, m), 0, `eerste kind, week ${w}`);
    for (let w = M.geboorte1; w < M.begin2; w += .5) assert.equal(bijKind(w, m), 0, 'tussen de zwangerschappen is er geen kind om iets door te geven');
    assert.ok(antistof(M.geboorte1 + m.rondes * m.deeltijd, m) > 0, 'de moeder heeft dan wel anti-D');
    /* tussen de zwangerschappen zakt het anti-D tot bijna niets: minder dan 1% van de eerste top */
    assert.ok(antistof(M.begin2, m) < top1 / 100 && antistof(M.lek, m) < top1 / 100);
    for (let w = M.begin2; w <= M.lek; w += .5) assert.ok(bijKind(w, m) < top1 / 100);
    /* na het lek krijgt het tweede kind hetzelfde anti-D als de moeder heeft, tot de geboorte */
    for (let w = M.lek + 1; w < M.geboorte2; w += .5) { assert.equal(bijKind(w, m), antistof(w, m)); assert.ok(bijKind(w, m) > top1 / 100); }
    assert.equal(bijKind(M.geboorte2, m), 0);
    /* de tweede reactie is sterker en sneller: evenveel keer sterker als er meer cellen beginnen, en eerder op het peil van de eerste top */
    bijna(keer(m), cellen(M.klaar1, m).geheugen / m.passend, .01); assert.ok(keer(m) >= 4);
    const tot = (van, peil) => { let w = van; while (antistof(w, m) < peil) w += .02; return w - van; };
    assert.ok(tot(M.lek, top1) < tot(M.geboorte1, top1 * .999) - 1.5, 'de tweede keer is het peil van de eerste top ruim eerder bereikt');
    assert.ok(hoogste(m) > 3 * top1);
    /* de pijltjes door de placenta staan alleen in de tweede zwangerschap, na het lek */
    const D = doorgegeven(m); assert.ok(D.length >= 4); for (const w of D) assert.ok(w > M.lek && w < M.geboorte2 && bijKind(w, m) > 0);
  }
  bijna(keer(), 4, .001);
});
test('eigen getallen: niet de weken uit het lab en geen antwoord van een oefenvraag', () => {
  const vragen = lees('vragen.js'), hulp = lees('uitleghulp.js');
  /* de vragen waar de animatie naast is gelegd; verandert er een, leg haar er dan opnieuw naast */
  for (const stuk of ["vr('eerste', 'resus', 'Een resusnegatieve moeder krijgt haar eerste kind. Het is resuspositief.', 'Waarom is dit kind meestal gezond?'", "'Het bloed mengt meestal pas bij de geboorte.'", "vr('wanneer', 'resus', 'Resusziekte kan ontstaan bij een zwangerschap.'", "vr('prik', 'anti-D'", "const n = kies([170000, 165000, 160000]), a = .15, b = .6", 'bloedtest in week 27', 'Na 10 dagen wordt die afgestoten', 'al na 5 dagen afgestoten'])
    assert.ok(vragen.includes(stuk), `de oefenvraag is veranderd: ${stuk}`);
  assert.ok(hulp.includes('rond week 30'));
  const lab = new Set(['27', '30', '10', '5', '15', '60', ...[170000, 165000, 160000].flatMap(n => [n * .15, n * .15 * .6]).map(String)]);
  const m = model(), M = momenten(m), T = teksten();
  for (const z of T) for (const g of z.match(/\d+(,\d+)?/g) || []) assert.ok(!lab.has(g), `${g} is een getal uit het lab of uit een oefenvraag`);
  for (const t of TIJDEN) { const K = toestand(t).klok; if (K.deel === 2 && Math.abs(weekVan(t) - M.lek) < 1e-6) assert.ok(!lab.has(String(K.week))); }
  assert.ok(!lab.has(String(m.lek)) && !lab.has(String(m.duur - m.lek)) && !lab.has(String(m.rondes * m.deeltijd)));
  /* de zinnen nemen geen antwoord of afleider letterlijk over */
  for (const antwoord of ['Het bloed mengt meestal pas bij de geboorte', 'moeder resusnegatief, kind resuspositief', 'cellen van het kind opruimen voordat zij zelf reageert', 'passieve immunisatie', 'bloedarmoede en geelzucht', 'Na de eerste keer zijn er geheugencellen ontstaan'])
    for (const z of T) assert.ok(!z.includes(antwoord));
  /* het lab gebruikt de instelling die hier getest wordt, in beide stappen, en nergens anders */
  assert.ok(hulp.includes("resusAnimatie('resus-tijdlijn');"));
  assert.equal(hulp.split('data-uh-anim="resus-tijdlijn"').length - 1, 2);
  for (const id of ['r-eerste', 'r-volgend']) { const stuk = hulp.slice(hulp.indexOf(`'${id}': {`)); assert.ok(stuk.slice(0, stuk.indexOf('meer:')).includes('data-uh-anim="resus-tijdlijn"'), `${id}: onder Ik snap het nog niet`); }
});
test('een instelling waarbij de zinnen niet kloppen, wordt geweigerd', () => {
  for (const fout of [{ lek: 36 }, { lek: 0 }, { tussen: 20 }, { blijft: 1 / 3 }, { duur: 39.5 }, { passend: 0 }, { blijft: 1 }])
    assert.throws(() => model({ model: fout }), /resus-tijdlijn/, JSON.stringify(fout));
  assert.deepEqual(model(), STANDAARD); assert.equal(model(VARIANTEN[1]).lek, 16);
});
test('de tijd: stilstaan op een gebeurtenis, dan doorlopen naar de volgende, en elk stilstaand beeld in een eigen fase', () => {
  for (const inst of VARIANTEN) {
    const m = model(inst), W = stilstaand(m);
    STIL.forEach((t, i) => { bijna(weekVan(t, m), W[i]); assert.equal(toestand(t, inst).fase, i); });
    let vorig = -1; for (let i = 0; i <= 3000; i++) { const w = weekVan(i / 3000, m); assert.ok(w >= vorig - 1e-9, 'de tijd loopt nooit terug'); vorig = w; }
    for (let i = 0; i < FASEN - 1; i++) {
      const t0 = i / (FASEN - 1), d = 1 / (FASEN - 1);
      for (const f of [.05, .15, .29]) bijna(weekVan(t0 + d * f, m), W[i]);                 // eerst staat het beeld stil
      assert.ok(weekVan(t0 + d * .5, m) > W[i] && weekVan(t0 + d * .5, m) < W[i + 1]);    // daarna loopt de tijd door
      bijna(weekVan(t0 + d * .65, m), (W[i] + W[i + 1]) / 2);                              // gelijkmatig
      for (const f of [.01, .5, .99]) assert.equal(toestand(t0 + d * f, inst).fase, i);
    }
    assert.equal(weekVan(-1, m), 0); assert.equal(weekVan(2, m), W.at(-1));
  }
  assert.deepEqual(STIL.map(t => { const K = toestand(t).klok; return `${K.deel}:${K.week}`; }), ['1:0', '1:40', '0:6', '2:0', '2:22', '2:28', '2:40']);
  assert.deepEqual([klok(39.9), klok(40), klok(40.5), klok(79.9), klok(80)], [{ deel: 1, week: 39 }, { deel: 1, week: 40 }, { deel: 0, week: 0 }, { deel: 0, week: 39 }, { deel: 2, week: 0 }]);
});
test('elk getal en elke plek in elk beeld komt uit het model, in alle fasen en voor beide varianten', () => {
  const getallen = d => [...d.matchAll(/-?[\d.]+/g)].map(x => +x[0]);
  for (const inst of VARIANTEN) for (const t of TIJDEN) {
    const m = model(inst), M = momenten(m), { svg, tekst } = beeld(t, inst), S = toestand(t, inst), nu = S.week, op = `t = ${t}`;
    assert.ok(svg.startsWith('<svg') && svg.endsWith('</svg>') && tekst && !/NaN|undefined|Infinity/.test(svg), op);
    /* de teller: het enige getal in het beeld */
    const tel = svg.match(/data-week="(\d)" font-size="19">(\d+)</); assert.deepEqual([+tel[1], +tel[2]], [S.klok.deel, S.klok.week], op);
    assert.deepEqual([...svg.matchAll(/>([^<]*\d[^<]*)</g)].map(x => x[1]), [String(S.klok.week)], op);
    assert.ok(svg.includes(S.klok.deel === 1 ? '>Eerste zwangerschap · week <' : S.klok.deel === 2 ? '>Tweede zwangerschap · week <' : S.klok.week === 1 ? '> week na de eerste geboorte<' : '> weken na de eerste geboorte<'), op);
    /* de lijn voor nu staat op de week van het model */
    bijna(+svg.match(/data-nu x1="([\d.]+)"/)[1], opAs(nu, m), .06);
    /* de twee balken beginnen en eindigen op het begin en de geboorte; wat geweest is, is gevuld tot aan nu */
    for (const [k, van, tot] of [[1, M.begin1, M.geboorte1], [2, M.begin2, M.geboorte2]]) {
      const r = svg.match(new RegExp(`data-kind="${k}" x="([\\d.]+)" y="\\d+" width="([\\d.]+)"`)); bijna(+r[1], opAs(van, m), .06); bijna(+r[1] + +r[2], opAs(tot, m), .11);
      const g = svg.match(new RegExp(`data-geweest="${k}" x="([\\d.]+)" y="\\d+" width="([\\d.]+)"`));
      assert.equal(!!g, nu > van, op); if (g) bijna(+g[1] + +g[2], opAs(Math.min(nu, tot), m), .11);
    }
    /* een druppel bloed op elk contact dat geweest is, en op de juiste week */
    M.contacten.forEach((c, i) => { const d = svg.match(new RegExp(`data-contact="${i + 1}" d="M([\\d.]+) `)); assert.equal(!!d, nu >= c - 1e-9, `${op}: contact ${i + 1}`); if (d) bijna(+d[1], opAs(c, m), .06); });
    /* de lijn voor anti-D: begint bij nul, eindigt bij nu op de hoogte van het model, en is nergens hoger dan het vak */
    const lijn = svg.match(/data-antid d="M([^"]+)"/);
    assert.equal(!!lijn, nu > 0, op);
    if (lijn) {
      const P = lijn[1].split('L').map(p => p.split(' ').map(Number));
      bijna(P[0][0], opAs(0, m), .06); bijna(P[0][1], 212, .06); bijna(P.at(-1)[0], opAs(nu, m), .06); bijna(P.at(-1)[1], 212 - antiHoogte(S.antiD, m), .06);
      for (const [x, y] of P) { assert.ok(y <= 212.01 && y >= 212 - 74.01); const w = (x - 18) / 324 * eind(m); bijna(y, 212 - antiHoogte(antistof(w, m), m), .5); }
    }
    bijna(antiHoogte(hoogste(m), m), 74);
    /* het anti-D bij het kind: nooit bij het eerste kind, bij het tweede pas na het lek */
    assert.ok(!svg.includes('data-kind-antid="1"'), op);
    const bij = svg.match(/data-kind-antid="2" d="M([^"]+)z"/);
    if (nu <= M.lek + .5) assert.ok(!bij, op); if (nu >= M.lek + 3) assert.ok(bij, op);
    if (bij) for (const [x, y] of bij[1].split('L').map(p => p.split(' ').map(Number))) assert.ok(y <= 86.01 && y >= 86 - 16.01 && x <= opAs(Math.min(nu, M.geboorte2), m) + .06 && x >= opAs(M.begin2, m) - .06, op);
    /* pijltjes door de placenta: precies de weken uit het model die geweest zijn */
    const pijlen = [...svg.matchAll(/data-door d="M([\d.]+) /g)].map(x => +x[1]), hoort = doorgegeven(m).filter(w => nu >= w);
    assert.equal(pijlen.length, hoort.length, op); pijlen.forEach((x, i) => bijna(x, opAs(hoort[i], m), .06));
    /* de strook met passende B-cellen: bij nu zo dik als het model zegt; het woord geheugencellen staat er zodra ze er zijn */
    const strook = getallen(svg.match(/data-cellen d="([^"]+)"/)[1]); bijna(strook.at(-3), 256 - celHoogte(S.passen), .06); bijna(strook.at(-4), opAs(nu, m), .06);
    assert.equal(svg.includes('data-geheugen'), nu >= M.klaar1 - 1e-9, op);
    if (svg.includes('data-geheugen')) bijna(+svg.match(/data-geheugen x="([\d.]+)"/)[1], opAs(M.klaar1, m), .06);
    for (const naam of ['eerste kind', 'tweede kind', 'geboorte', 'placenta', 'anti-D in het bloed van de moeder', 'passende B-cellen', 'bloed van het kind', 'nu']) assert.ok(svg.includes(`>${naam}<`), naam);
  }
  bijna(celHoogte(1), 3); bijna(celHoogte(2) - celHoogte(1), celHoogte(64) - celHoogte(32)); assert.ok(celHoogte(256) < 22);
  bijna(opAs(0), 18); bijna(opAs(120), 342); bijna(opAs(60), 180);
});
test('de afgesproken beelden: wat er op de zeven stilstaande beelden te zien is', () => {
  const B = STIL.map(t => beeld(t).svg), aantal = (s, wat) => (s.match(new RegExp(wat, 'g')) || []).length;
  assert.deepEqual(B.map(s => aantal(s, 'data-contact=')), [0, 1, 1, 1, 2, 2, 2]);
  assert.deepEqual(B.map(s => aantal(s, 'data-door ')), [0, 0, 0, 0, 0, 1, 5]);
  assert.deepEqual(B.map(s => s.includes('data-geheugen')), [false, false, true, true, true, true, true]);
  assert.deepEqual(B.map(s => s.includes('data-kind-antid="2"')), [false, false, false, false, false, true, true]);
  assert.deepEqual(B.map(s => aantal(s, 'stroke-dasharray')), [1, 1, 1, 0, 0, 0, 0]);   // de tweede balk is gestippeld tot de tweede zwangerschap begint
});
test('letters in het beeld zijn minstens 14 px, het getal 19 px', () => {
  for (const t of [0, .4, 1]) { const maten = [...beeld(t).svg.matchAll(/font-size="(\d+)"/g)].map(x => +x[1]); assert.ok(maten.length >= 9 && maten.every(x => x >= 14)); }
});
test('elke fase heeft één vaste zin, met alleen getallen uit het model', () => {
  for (const inst of VARIANTEN) {
    const m = model(inst), M = momenten(m), T = teksten(inst), g = cellen(M.klaar1, m).geheugen;
    assert.equal(T.length, FASEN); assert.equal(new Set(T).size, FASEN);
    const mag = [[], [m.duur], [m.rondes * m.deeltijd, m.rondes, m.passend * 2 ** m.rondes, g, ...(m.passend > 1 ? [m.passend] : [])], [m.tussen, g], [m.lek, g], [m.rondes * m.deeltijd, g, g * 2 ** m.rondes, Math.round(keer(m) * 10) / 10], [m.duur - m.lek]].map(l => new Set(l.map(nl)));
    T.forEach((z, i) => {
      assert.ok(z.length > 90 && z.length < 200 && !/undefined|NaN/.test(z), z);
      for (const x of z.match(/\d+(,\d+)?/g) || []) assert.ok(mag[i].has(x), `fase ${i}: ${x}`);
      for (const x of mag[i]) assert.ok(z.includes(x), `fase ${i} noemt ${x}`);
      const t0 = i / (FASEN - 1), d = 1 / (FASEN - 1); for (const f of i < FASEN - 1 ? [0, .01, .5, .99] : [0]) assert.equal(beeld(t0 + d * f, inst).tekst, z);   // de zin verandert niet binnen een fase
    });
    assert.ok(/nog geen anti-D\.$/.test(T[0]) && T[1].includes('bleef het bloed gescheiden') && T[2].includes('al geboren') && T[3].includes('bijna weg') && T[5].includes('door de placenta') && /pas na de geboorte\.$/.test(T[6]));
  }
  assert.ok(teksten()[2].startsWith('6 weken na de geboorte: de passende B-cel heeft zich 6 keer gedeeld, tot 64 cellen.'));
  assert.ok(teksten(VARIANTEN[1])[2].startsWith('5 weken na de geboorte: de 2 passende B-cellen hebben zich 5 keer gedeeld, tot 64 cellen.'));
});
