/* Scherpstellen: het rekenmodel achter de animatie in de hulpknoppen (issue #2266), en elk getal en elke plek in elk beeld. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { STANDAARD, FASEN, UIT, ring, slapVanaf, evenwicht, netvlies, bereik, dichtbij, oog, grenzen, toestand, teksten, beeld, mm, getekend, doorhang, plekken } from '../../site/biologie/zintuigen/scherpstellen.js';
import { OOG } from '../../site/biologie/zintuigen/model.js';

const bijna = (a, b, e = 1e-9) => assert.ok(Math.abs(a - b) < e, `${a} ≠ ${b}`);
const VARIANTEN = [
  undefined,                                                                                        // zoals in Zintuigen, stap Scherpstellen
  { spier: 'de kringspier', model: { lensVrij: 4.65, dikVrij: 3.93, band: 1.5 } }                   // een variant: een lens die minder bol kan worden
];
const model = inst => ({ ...STANDAARD, ...(inst && inst.model) });
const STIL = Array.from({ length: FASEN }, (_, i) => i / (FASEN - 1));   // de beelden bij "minder beweging"
const TIJDEN = [...STIL, .05, .12, .15, .21, .3, .4, .42, .45, .5, .6, .7, .72, .728, .73, .75, .8, .86, .9, .97];
const AAN = Array.from({ length: 201 }, (_, i) => i / 200);

test('de spier: samentrekken maakt de opening nauwer', () => {
  for (const inst of VARIANTEN) {
    const m = model(inst);
    assert.equal(ring(0, m), m.ringWijd); assert.equal(ring(1, m), m.ringNauw); assert.ok(m.ringNauw < m.ringWijd);
    for (let i = 1; i < AAN.length; i++) assert.ok(ring(AAN[i], m) < ring(AAN[i - 1], m));
  }
});
test('de krachten: strakke bandjes rekken de lens op tot trekkracht = veerkracht; slappe bandjes trekken niet', () => {
  for (const inst of VARIANTEN) {
    const m = model(inst), s = slapVanaf(m); let vorig = null;
    for (const a of AAN) {
      const E = evenwicht(a, m), ruimte = E.ring - E.lens;
      if (a < s - 1e-9) {
        assert.ok(E.rek > 0 && E.speling === 0, `a = ${a}: strak`);
        bijna(ruimte, m.band + E.rek); bijna(E.kracht, m.stijf * E.rek); bijna(E.kracht, E.lens - m.lensVrij);   // evenwicht
        assert.ok(E.lens > m.lensVrij);
      } else if (a > s + 1e-9) {
        assert.ok(E.speling > 0 && E.rek === 0 && E.kracht === 0, `a = ${a}: slap`);
        assert.equal(E.lens, m.lensVrij); bijna(E.speling, m.band - ruimte);
      }
      assert.ok(!(E.rek > 0 && E.speling > 0), 'een bandje is niet strak en slap tegelijk');
      if (vorig) { assert.ok(E.kracht <= vorig.kracht + 1e-12 && E.lens <= vorig.lens + 1e-12 && E.speling >= vorig.speling - 1e-12); bijna(E.lens, vorig.lens, .01); }   // geen sprongen
      vorig = E;
    }
    bijna(evenwicht(s, m).lens, m.lensVrij, 1e-9); bijna(evenwicht(s, m).kracht, 0, 1e-9);
    assert.ok(s > .5 && s < .9);
  }
});
test('samentrekken geeft slappe bandjes: hoe verder de spier aanspant, hoe minder de bandjes trekken', () => {
  for (const inst of VARIANTEN) {
    const m = model(inst);
    assert.ok(evenwicht(0, m).kracht > evenwicht(.3, m).kracht && evenwicht(.3, m).kracht > evenwicht(.5, m).kracht && evenwicht(1, m).kracht === 0);
    assert.ok(evenwicht(0, m).speling === 0 && evenwicht(1, m).speling > .05);
  }
});
test('de lens: de hoeveelheid blijft gelijk, dus smaller is dikker en boller, en boller is sterker', () => {
  for (const inst of VARIANTEN) {
    const m = model(inst), inhoud = m.dikVrij * m.lensVrij ** 2; let vorig = null;
    for (const a of AAN) {
      const E = evenwicht(a, m);
      bijna(E.dikte * E.lens ** 2, inhoud, 1e-9);
      bijna(E.kromte, E.lens ** 2 / (E.dikte / 2)); bijna(E.sterkte, 2 * (m.nLens - m.nVocht) / (E.kromte / 1000));
      if (vorig) assert.ok(E.dikte >= vorig.dikte - 1e-12 && E.kromte <= vorig.kromte + 1e-12 && E.sterkte >= vorig.sterkte - 1e-12);
      vorig = E;
    }
    assert.equal(evenwicht(1, m).dikte, m.dikVrij);
    assert.ok(evenwicht(1, m).dikte > evenwicht(0, m).dikte + .2 && bereik(m) > 1);
  }
});
test('het beeld: de lensformule, en scherp bij ver + ontspannen en bij dichtbij + slappe bandjes', () => {
  for (const inst of VARIANTEN) {
    const m = model(inst), D = bereik(m);
    for (const a of [0, .2, .5, .7, 1]) for (const n of [0, D / 2, D]) { const O = oog(a, n, m); bijna(1000 * m.nVocht / O.beeld, m.hoornvlies + O.sterkte - n, 1e-9); bijna(O.achter, O.beeld - netvlies(m)); }
    bijna(oog(0, 0, m).achter, 0); assert.ok(oog(0, 0, m).scherp);
    bijna(oog(1, D, m).achter, 0, 1e-9); assert.ok(oog(1, D, m).scherp);
    bijna(dichtbij(m), 1 / D);
    assert.ok(oog(0, D, m).achter > .5 && !oog(0, D, m).scherp, 'dichtbij met een platte lens: het beeld valt achter het netvlies');
    assert.ok(oog(1, 0, m).achter < -.5, 'ver weg met een bolle lens: het beeld valt vóór het netvlies');
    let vorig = Infinity; for (const a of AAN) { const x = oog(a, D, m).achter; assert.ok(x <= vorig + 1e-12 && x >= -1e-9); vorig = x; }   // het beeld schuift naar het netvlies toe, nooit eroverheen
  }
});
test('de standaardgetallen: de afgesproken beelden, met maten zoals in een echt oog', () => {
  const S = STIL.map(t => toestand(t));
  assert.deepEqual(S.map(s => [mm(2 * s.ring), mm(s.dikte), mm(s.achter)]), [['13,0', '3,7', '0,0'], ['13,0', '3,7', '1,8'], ['12,4', '4,1', '0,4'], ['12,0', '4,2', '0,0']]);
  assert.equal(Math.round(100 * dichtbij()), 25);
  bijna(slapVanaf(), .7); bijna(2 * evenwicht(0).lens, 9.6); bijna(2 * evenwicht(1).lens, 9);
  assert.ok(netvlies() > 22 && netvlies() < 25, 'het netvlies ligt op een gewone afstand achter de lens');
  assert.ok(evenwicht(0).sterkte > 10 && evenwicht(1).sterkte < 25 && bereik() > 3 && bereik() < 5);
});
test('de stilstaande beelden tonen elk een eigen fase', () => {
  for (const inst of VARIANTEN) {
    const g = grenzen(model(inst)); assert.equal(g.length, FASEN - 1); g.reduce((a, b) => (assert.ok(b > a), b));
    assert.deepEqual(STIL.map(t => toestand(t, inst).fase), [0, 1, 2, 3]);
    STIL.forEach((t, i) => { if (i > 0) assert.ok(t - g[i - 1] > .04, `beeld ${i} ligt ruim na de grens`); if (i < FASEN - 1) assert.ok(g[i] - t > .04, `beeld ${i} ligt ruim voor de grens`); });
    assert.deepEqual(STIL.map(t => toestand(t, inst).bandjes), ['strak', 'strak', 'minder strak', 'slap']);
    assert.deepEqual(STIL.map(t => toestand(t, inst).scherp), [true, false, false, true]);
    assert.deepEqual(STIL.map(t => toestand(t, inst).nader), [0, 1, 1, 1]);
    assert.deepEqual([toestand(0, inst).aan, toestand(1 / 3, inst).aan, toestand(1, inst).aan], [0, 0, 1]);
    const S = toestand(2 / 3, inst); assert.ok(S.trek > .1 && S.trek < .9 && S.achter > .2, 'halverwege: de bandjes trekken nog, het beeld is nog niet scherp');
    /* de derde grens is het moment waarop de bandjes slap worden */
    assert.equal(toestand(g[2] - .003, inst).bandjes, 'minder strak'); assert.equal(toestand(g[2] + .003, inst).bandjes, 'slap'); assert.ok(toestand(g[2] + .003, inst).scherp);
  }
});
test('elk getal en elke plek in elk beeld komt uit het model, in alle fasen en voor beide varianten', () => {
  const num = '(-?[\\d.]+)';
  for (const inst of VARIANTEN) for (const t of TIJDEN) {
    const m = model(inst), { svg, tekst } = beeld(t, inst), S = toestand(t, inst), P = plekken(S, m), wat = `t = ${t}`;
    assert.ok(svg.startsWith('<svg') && svg.endsWith('</svg>') && tekst && !/NaN|undefined|Infinity/.test(svg), wat);
    const O = oog(S.aan, S.nader * bereik(m), m); assert.equal(S.ring, O.ring); assert.equal(S.dikte, O.dikte); assert.equal(S.achter, O.achter);
    /* de twee getallen */
    const gezien = Object.fromEntries([...svg.matchAll(/data-maat="(opening|dikte)"[^>]*>([\d,]+)</g)].map(x => [x[1], x[2]]));
    assert.deepEqual(gezien, { opening: mm(2 * O.ring), dikte: mm(O.dikte) }, wat);
    /* er staat geen ander getal in het beeld (viewBox, maten en kleuren staan in attributen) */
    assert.deepEqual([...svg.matchAll(/>([^<]*\d[^<]*)</g)].map(x => x[1]).filter(x => !/^\d+,\d$/.test(x)), []);
    /* van voren: de opening en de lens hebben de straal uit het model, en elk bandje loopt van de rand van de opening naar de rand van de lens */
    const R = evenwicht(0, m);
    bijna(+svg.match(new RegExp(`data-opening="voor" cx="78" cy="126" r="${num}"`))[1], getekend(O.ring, R.ring, 8), .06);
    bijna(+svg.match(new RegExp(`data-lens="voor" cx="78" cy="126" r="${num}"`))[1], getekend(O.lens, R.lens, 8), .06);
    const banden = [...svg.matchAll(new RegExp(`data-band="voor" d="M${num} ${num}Q${num} ${num} ${num} ${num}"`, 'g'))].map(x => x.slice(1).map(Number));
    assert.equal(banden.length, 12);
    for (const [x0, y0, qx, qy, x1, y1] of banden) {
      bijna(Math.hypot(x0 - 78, y0 - 126), P.voor.ring, .12); bijna(Math.hypot(x1 - 78, y1 - 126), P.voor.lens, .12);
      const uitLijn = Math.abs((x1 - x0) * (qy - y0) - (y1 - y0) * (qx - x0)) / Math.hypot(x1 - x0, y1 - y0);   // hoe ver het bandje van een rechte lijn afwijkt
      if (O.speling === 0) bijna(uitLijn, 0, .12); else bijna(uitLijn, 2 * P.hangVoor, .15);
    }
    /* van opzij: de lens is zo hoog en zo dik als het model zegt, de spier laat dezelfde opening vrij */
    const lens = svg.match(new RegExp(`data-lens="zij" cx="214" cy="126" rx="${num}" ry="${num}"`));
    bijna(+lens[1], getekend(O.dikte, R.dikte, 4.6) / 2, .06); bijna(+lens[2], getekend(O.lens, R.lens, 7), .06);
    const spieren = [...svg.matchAll(new RegExp(`data-spier="zij" cx="214" cy="${num}" rx="9" ry="${num}"`, 'g'))].map(x => [+x[1], +x[2]]);
    assert.equal(spieren.length, 2); for (const [cy, ry] of spieren) bijna(Math.abs(cy - 126) - ry, P.zij.ring, .12);
    assert.equal((svg.match(/data-band="zij"/g) || []).length, 6);
    /* het beeld: de stralen komen samen op de plek uit het model; voorbij het netvlies zijn ze gestippeld */
    const punt = svg.match(new RegExp(`data-beeld="(scherp|wazig)" cx="${num}" cy="126"`));
    assert.equal(punt[1], O.scherp ? 'scherp' : 'wazig'); bijna(+punt[2], 214 + 4.6 * netvlies(m) + UIT * 4.6 * O.achter, .06); bijna(+punt[2], P.beeld, .06);
    assert.equal((svg.match(/data-voorbij/g) || []).length, O.scherp ? 0 : 2, wat);
    assert.equal((svg.match(/data-straal/g) || []).length, 2);
    assert.ok(P.beeld <= 348 && P.beeld >= P.net - .01, 'het beeld past in de tekening en ligt nooit vóór het netvlies');
    /* de woorden volgen dezelfde toestand */
    const woord = O.speling > 0 ? 'slap' : S.aan > 0 ? 'minder strak' : 'strak';
    assert.ok(svg.includes(`data-bandjes="${woord}"`) && svg.includes(`>bandjes ${woord}<`), wat);
    assert.ok(svg.includes(`>beeld ${O.scherp ? 'scherp' : 'wazig'}<`));
    assert.ok(svg.includes(S.nader > .5 ? '>Je kijkt dichtbij<' : '>Je kijkt ver weg<'));
    for (const naam of ['straalspier', 'lensbandjes', 'lens', 'hoornvlies', 'netvlies', 'licht']) assert.ok(svg.includes(`>${naam}<`), `legenda: ${naam}`);
  }
});
test('de tekening: veranderingen zijn uitvergroot, maar nooit omgedraaid, en een slap bandje is echt te lang', () => {
  assert.equal(getekend(5, 5, 8), 40); bijna(getekend(4.9, 5, 8), 8 * (5 - UIT * .1));
  for (const inst of VARIANTEN) {
    const m = model(inst); let vorig = null;
    for (const a of AAN) {
      const S = { ...oog(a, 0, m) }, P = plekken(S, m);
      assert.ok(P.voor.ring > P.voor.lens + 6 && P.zij.ring > P.zij.lens + 4 && P.voor.ring < 62, 'de lens raakt de spier niet');
      if (vorig) assert.ok(P.voor.ring < vorig.voor.ring && P.voor.lens <= vorig.voor.lens && P.zij.dik >= vorig.zij.dik);
      assert.equal(P.hangVoor > 0, S.speling > 0); assert.equal(P.hangZij > 0, S.speling > 0);
      vorig = P;
    }
    assert.ok(plekken(oog(1, 0, m), m).hangVoor > 2, 'slap is te zien');
  }
  /* de doorhang: een boogje met die doorhang is de speling langer dan de ruimte die het overbrugt (op 15% na) */
  for (const [speling, ruimte] of [[1, 10], [3.4, 9.6], [2, 12]]) {
    const A = doorhang(speling, ruimte); let lengte = 0, px = 0, py = 0;
    for (let i = 1; i <= 400; i++) { const u = i / 400, x = ruimte * u, y = 4 * A * u * (1 - u); lengte += Math.hypot(x - px, y - py); px = x; py = y; }
    bijna(lengte - ruimte, speling, .15 * speling);
  }
  assert.equal(doorhang(0, 10), 0);
});
test('letters in het beeld zijn minstens 14 px, getallen 19 px', () => {
  const svg = beeld(.6).svg, maten = [...svg.matchAll(/font-size="(\d+)"/g)].map(x => +x[1]);
  assert.ok(maten.length >= 12 && maten.every(x => x >= 14)); for (const x of svg.matchAll(/data-maat="[a-z]+" font-size="(\d+)"/g)) assert.equal(+x[1], 19);
});
test('elke fase heeft één vaste zin, met alleen getallen uit het model', () => {
  for (const inst of VARIANTEN) {
    const m = model(inst), T = teksten(inst), g = grenzen(m); assert.equal(T.length, FASEN); assert.equal(new Set(T).size, FASEN);
    const S = STIL.map(t => toestand(t, inst)), mag = new Set([String(Math.round(100 * dichtbij(m))), ...S.flatMap(s => [mm(2 * s.ring), mm(s.dikte), mm(s.achter)])]);
    T.forEach((z, i) => {
      assert.ok(z.length > 100 && z.length < 200 && !/undefined|NaN/.test(z), z);
      for (const x of z.match(/\d+(,\d+)?/g) || []) assert.ok(mag.has(x), `fase ${i}: ${x}`);
      assert.equal(beeld(STIL[i], inst).tekst, z);
      const van = i ? g[i - 1] : 0, tot = i < FASEN - 1 ? g[i] : 1; for (const f of [.01, .5, .99]) assert.equal(beeld(van + (tot - van) * f, inst).tekst, z);   // de zin verandert niet binnen een fase
    });
    assert.ok(T[0].includes(mm(2 * S[0].ring)) && T[0].includes(mm(S[0].dikte)) && T[1].includes(mm(S[1].achter)) && T[2].includes(mm(2 * S[2].ring)) && T[2].includes(mm(S[2].achter)) && T[3].includes(mm(S[3].dikte)));
    assert.ok(/strak/.test(T[0]) && /wazig\.$/.test(T[1]) && /trekt samen/.test(T[2]) && /minder hard/.test(T[2]) && /hangen slap/.test(T[3]) && /op het netvlies\.$/.test(T[3]));
  }
  assert.ok(teksten(VARIANTEN[1])[2].startsWith('De kringspier trekt samen.'));
});
test('een instelling waarbij de zinnen niet kloppen, wordt geweigerd', () => {
  assert.throws(() => beeld(0, { model: { band: 1.2 } }), /bandjes/);        // de bandjes worden nooit slap
  assert.throws(() => beeld(0, { model: { band: 2.1 } }), /bandjes/);        // de bandjes zijn al slap bij een ontspannen spier
  assert.throws(() => beeld(0, { model: { ringNauw: 6.6 } }), /ring/);       // de spier maakt de opening wijder
});
test('past bij het lab, en verklapt geen antwoord van een oefenvraag', () => {
  /* hetzelfde verband als in het lab: trekt de spier samen, dan wordt de lens boller */
  assert.match(OOG.straal.doet, /Trekt die samen, dan wordt de lens boller/); assert.ok(evenwicht(1).dikte > evenwicht(0).dikte);
  const map = new URL('../../site/biologie/zintuigen/', import.meta.url), vragen = readFileSync(new URL('vragen.js', map), 'utf8'), hulp = readFileSync(new URL('uitleghulp.js', map), 'utf8');
  /* eigen getallen: geen getal uit het beeld of uit de zinnen komt in de oefenvragen voor */
  const getallen = new Set([...teksten().flatMap(z => z.match(/\d+(,\d+)?(?= (mm|cm))/g) || []), ...TIJDEN.flatMap(t => [mm(2 * toestand(t).ring), mm(toestand(t).dikte)])]);
  assert.ok(getallen.size >= 8);
  for (const g of getallen) assert.ok(!new RegExp(`(^|[^\\d,])${g} ?(mm|cm)`).test(vragen), `${g} staat in een oefenvraag`);
  /* de oefenvraag over scherpstellen bestaat nog, en geen zin van de animatie is haar antwoord of een van de afleiders */
  const keuzes = [...vragen.matchAll(/'(De kringspier [^']+)'/g)].map(x => x[1]); assert.ok(keuzes.length >= 3, 'de oefenvraag over scherpstellen is veranderd: leg de animatie er opnieuw naast');
  for (const z of teksten()) for (const k of keuzes) assert.ok(!z.includes(k) && !z.includes(k.replace('De kringspier', 'De straalspier')));
  /* de animatie staat één keer in de hulptekst van de stap Scherpstellen */
  assert.equal((hulp.match(/data-uh-anim="scherpstellen"/g) || []).length, 1); assert.match(hulp, /scherpstelAnimatie\('scherpstellen'\)/);
  const stap = hulp.slice(hulp.indexOf("'o-scherpstellen'"), hulp.indexOf("'o-pupil'")); assert.ok(stap.includes('data-uh-anim="scherpstellen"') && stap.indexOf('data-uh-anim') < stap.indexOf('meer:'));
});
