/* NAD⁺ als taxi: het rekenmodel achter de animatie in de hulpknoppen (issue #2266), en elk getal in elk beeld. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { STANDAARD, FASEN, KLEUR, LENGTE, rit, snelheid, laatste, taxi, telling, momenten, stilstaan, modeltijd, model, toestand, teksten, beeld, opRoute } from '../../site/biologie/dissimilatie/nad-taxis.js';

const bijna = (a, b, e = 1e-9) => assert.ok(Math.abs(a - b) < e, `${a} ≠ ${b}`);
const lees = pad => readFileSync(new URL(`../../site/biologie/dissimilatie/${pad}`, import.meta.url), 'utf8');
const VARIANTEN = [
  undefined,                                                                                                                  // zoals in Dissimilatie, stap NAD⁺ raakt op
  { leeg: 'FAD', vol: 'FADH₂', proces: 'de citroenzuurcyclus', brandstof: 'acetyl-CoA', model: { taxis: 4, weg: 3 } },         // een variant: andere namen en getallen
  { model: { taxis: 8, weg: 5 } }
];
const STIL = Array.from({ length: FASEN }, (_, i) => i / (FASEN - 1));   // de beelden bij "minder beweging"
const TIJDEN = [...STIL, .03, .07, .1, .13, .17, .25, .29, .33, .37, .45, .5, .55, .58, .65, .7, .75, .79, .85, .9, .95, .99];
const rooster = (m, stap = .01) => Array.from({ length: Math.round((momenten(m).rij + 1) / stap) + 1 }, (_, k) => k * stap);
const afstand = (a, b) => { const d = Math.abs(a - b) % 1; return Math.min(d, 1 - d); };

test('met zuurstof: elke beurt wordt er één taxi geladen en één gelost, en het aantal blijft gelijk', () => {
  for (const inst of VARIANTEN) {
    const m = model(inst), N = m.taxis;
    bijna(m.staan + rit(m) + m.staan + rit(m), N);                                  // een rondje duurt zoveel beurten als er taxi's zijn
    for (let tau = .05; tau < m.weg; tau += .1) {
      const T = telling(tau, m), laadt = T.taxis.filter(x => x.laden !== null).length, lost = T.taxis.filter(x => x.lossen !== null).length;
      assert.ok(laadt <= 1 && laadt === lost, `beurt ${tau}: er laadt er hoogstens één, en dan lost er ook één`); assert.equal(laadt === 1, tau % 1 < m.staan - 1e-9);
      assert.equal(T.vol, N / 2); assert.equal(T.leeg, N / 2); assert.equal(T.wachten, 0); assert.ok(T.zuurstof && T.loopt);
    }
    /* de volgorde van één rondje: leeg laden, vol heen, vol lossen, leeg terug */
    for (let u = 0; u < N; u += .25) { const T = taxi(0, u, { ...m, weg: 1e6 }), a = m.staan, b = a + rit(m); assert.equal(T.vol, u >= a && u < b + a); assert.equal(T.laden !== null, u < a); assert.equal(T.lossen !== null, u >= b && u < b + a); }
  }
});
test('het aantal volle taxi’s, op twee manieren geteld', () => {
  for (const inst of VARIANTEN) {
    const m = model(inst), N = m.taxis;
    for (const tau of rooster(m, .05)) {
      const T = telling(tau, m), formule = N / 2 + Math.max(0, Math.min(N / 2, Math.floor(tau - m.weg - m.staan + 1e-9) + 1));   // na het wegvallen van de zuurstof komt er elke beurt één volle bij
      assert.equal(T.vol, formule, `beurt ${tau}`); assert.equal(T.vol + T.leeg, N, 'er komt geen taxi bij en er gaat er geen weg');
      assert.equal(T.loopt, T.leeg > 0); assert.equal(T.zuurstof, tau < m.weg - 1e-9);
    }
  }
});
test('de regels: laden kan altijd, lossen alleen met zuurstof', () => {
  for (const inst of VARIANTEN) {
    const m = model(inst), R = rooster(m);
    for (let i = 0; i < m.taxis; i++) {
      let vorig = taxi(i, 0, m);
      for (const tau of R.slice(1)) {
        const T = taxi(i, tau, m);
        if (tau > m.weg + 1e-9) { assert.equal(T.lossen, null, `taxi ${i} lost op beurt ${tau} zonder zuurstof`); assert.ok(!(vorig.vol && !T.vol), `taxi ${i} is op beurt ${tau} leeg geworden zonder zuurstof`); }
        if (!vorig.vol && T.vol) bijna(T.plek, 0, snelheid(m) * .011);            // vol word je alleen bij de glycolyse
        if (vorig.vol && !T.vol) bijna(T.plek, .5, snelheid(m) * .011);           // leeg alleen bij het mitochondrium
        vorig = T;
      }
    }
  }
});
test('de taxi’s rijden zonder sprongen, nooit achteruit en nooit door elkaar heen', () => {
  for (const inst of VARIANTEN) {
    const m = model(inst), R = rooster(m), v = snelheid(m);
    for (let i = 0; i < m.taxis; i++) for (let k = 1; k < R.length; k++) {
      const d = ((taxi(i, R[k], m).plek - taxi(i, R[k - 1], m).plek) % 1 + 1.5) % 1 - .5;
      assert.ok(d > -1e-9 && d < v * .01 + 1e-9, `taxi ${i} op beurt ${R[k]}: ${d}`);
    }
    for (const tau of R) { const P = telling(tau, m).taxis.map(T => T.plek); for (let a = 0; a < P.length; a++) for (let b = a + 1; b < P.length; b++) assert.ok(afstand(P[a], P[b]) > m.tussen - 1e-9, `beurt ${tau}: taxi ${a} en ${b} staan te dicht op elkaar`); }
  }
});
test('de rij: de taxi’s sluiten in volgorde achteraan aan en blijven vol staan', () => {
  for (const inst of VARIANTEN) {
    const m = model(inst), N = m.taxis, L = Array.from({ length: N }, (_, i) => laatste(i, m)), eind = telling(momenten(m).rij + .5, m);
    assert.deepEqual(L.map(x => x.rij).sort((a, b) => a - b), Array.from({ length: N }, (_, j) => j));
    for (const x of L) { bijna(x.plek, .5 - x.rij * m.tussen); bijna(x.aankomst, x.vertrek + x.plek / snelheid(m)); assert.ok(x.vertrek >= m.weg - rit(m) - 1e-9); }
    [...L].sort((a, b) => a.rij - b.rij).reduce((a, b) => (assert.ok(b.aankomst > a.aankomst, 'wie later komt, staat verder naar achteren'), b));
    assert.equal(eind.wachten, N); assert.equal(eind.vol, N); assert.ok(eind.taxis.every(T => T.rij !== null && T.vol && T.laden === null && T.lossen === null));
    let vorig = 0; for (const tau of rooster(m)) { const w = telling(tau, m).wachten; assert.ok(w >= vorig, 'de rij wordt nooit korter'); if (tau < m.weg) assert.equal(w, 0); vorig = w; }
    bijna(telling(m.weg, m).taxis.find(T => T.rij === 0).plek, .5);                 // de eerste staat bij het mitochondrium
  }
});
test('de gebeurtenissen volgen uit het model', () => {
  for (const inst of VARIANTEN) {
    const m = model(inst), K = momenten(m), N = m.taxis, e = 1e-6;
    assert.equal(K.weg, m.weg); assert.ok(telling(K.weg - e, m).zuurstof && !telling(K.weg, m).zuurstof);
    assert.equal(telling(K.daalt - e, m).leeg, N / 2); assert.equal(telling(K.daalt, m).leeg, N / 2 - 1);
    assert.equal(telling(K.stil - e, m).leeg, 1); assert.ok(telling(K.stil - e, m).loopt); assert.equal(telling(K.stil, m).leeg, 0); assert.ok(!telling(K.stil, m).loopt);
    assert.equal(telling(K.rij - e, m).wachten, N - 1); assert.equal(telling(K.rij, m).wachten, N);
    assert.ok(K.eerste < K.weg && K.weg < K.daalt && K.daalt < K.stil && K.stil < K.rij);
    assert.ok(taxi(0, K.eerste - e, m).laden > .99 && taxi(0, K.eerste, m).vol, 'dan is de eerste taxi geladen');
  }
});
test('de afgesproken beelden: zes taxi’s, drie leeg en drie vol, en dan 3, 1, 0 en 0 leeg', () => {
  assert.deepEqual(STANDAARD, { taxis: 6, staan: .6, weg: 4, tussen: .048 });
  const S = STIL.map(t => toestand(t));
  S.forEach((s, k) => bijna(s.tau, stilstaan()[k])); stilstaan().slice(0, 5).forEach((s, k) => bijna(s, [0, 2.5, 4.3, 6.3, 7][k]));
  assert.deepEqual(S.map(s => [s.leeg, s.vol, s.wachten]), [[3, 3, 0], [3, 3, 0], [3, 3, 1], [1, 5, 3], [0, 6, 4], [0, 6, 6]]);
  assert.deepEqual(S.map(s => s.zuurstof), [true, true, false, false, false, false]); assert.deepEqual(S.map(s => s.loopt), [true, true, true, true, false, false]);
  assert.equal(S[3].taxis.filter(T => T.laden !== null).length, 1, 'in beeld 4 wordt de laatste lege taxi geladen');
});
test('de stilstaande beelden tonen elk een eigen fase, ruim van de grenzen af', () => {
  for (const inst of VARIANTEN) {
    const m = model(inst), K = momenten(m), g = [K.eerste, K.weg, K.daalt, K.stil, K.rij], S = stilstaan(m);
    assert.deepEqual(STIL.map(t => toestand(t, inst).fase), [0, 1, 2, 3, 4, 5]);
    S.forEach((s, i) => { if (i > 0) assert.ok(s - g[i - 1] > .15, `beeld ${i} ligt ruim na de grens`); if (i < FASEN - 1) assert.ok(g[i] - s > .15, `beeld ${i} ligt ruim voor de grens`); });
  }
});
test('de tijdlijn: stilstaan op elk beeld, daartussen overal hetzelfde tempo', () => {
  for (const inst of VARIANTEN) {
    const m = model(inst), S = stilstaan(m), h = 1e-4, tempi = new Set();
    STIL.forEach((t, k) => { bijna(modeltijd(t, m), S[k]); if (k < FASEN - 1) { bijna(modeltijd(t + .05, m), S[k]); assert.equal(beeld(t, inst).svg, beeld(t + .05, inst).svg); } if (k) assert.ok(modeltijd(t - .01, m) < S[k]); });
    for (let t = 0; t < 1 - h; t += .0037) { const d = (modeltijd(t + h, m) - modeltijd(t, m)) / h; assert.ok(d > -1e-9); if (d > 1e-6 && Math.abs(d - (modeltijd(t + 2 * h, m) - modeltijd(t + h, m)) / h) < 1e-6) tempi.add(d.toFixed(3)); }
    assert.equal(tempi.size, 1, 'de taxi’s rijden in elk stuk van de animatie even snel');
    assert.equal(modeltijd(-1, m), S[0]); bijna(modeltijd(2, m), S[FASEN - 1]);
  }
  assert.notEqual(beeld(.12).svg, beeld(.15).svg);
});
test('de weg: een gesloten rondje, met de glycolyse uiterst links en het mitochondrium uiterst rechts', () => {
  const a = opRoute(0), b = opRoute(.5), n = 2000;
  bijna(a.x, 30); bijna(a.y, 92); bijna(b.x, 330); bijna(b.y, 92); bijna(opRoute(1).x, a.x); bijna(opRoute(1).y, a.y);
  for (let k = 0; k < n; k++) { const p = opRoute(k / n), q = opRoute((k + 1) / n); bijna(Math.hypot(q.x - p.x, q.y - p.y), LENGTE / n, .01); }   // overal even snel, geen sprong
  bijna(opRoute(.25).y, 60); assert.equal(opRoute(.25).hoek, 0); bijna(opRoute(.75).y, 124); assert.equal(opRoute(.75).hoek, 180);
  assert.ok(beeld(0).svg.includes('d="M62 60H298A32 32 0 0 1 298 124H62A32 32 0 0 1 62 60z"'), 'de getekende weg heeft dezelfde maten als de route van de taxi’s');
});
test('elk getal en elke taxi in elk beeld komt uit het model, in alle fasen en voor alle varianten', () => {
  for (const inst of VARIANTEN) for (const t of TIJDEN) {
    const m = model(inst), { svg, tekst } = beeld(t, inst), S = toestand(t, inst), T = telling(modeltijd(t, m), m), I = { leeg: 'NAD⁺', vol: 'NADH', proces: 'de glycolyse', plek: 'het mitochondrium', ...inst };
    assert.ok(svg.startsWith('<svg') && svg.endsWith('</svg>') && tekst);
    assert.equal(S.vol, T.vol); assert.equal(S.leeg, T.leeg);
    /* de twee tellers */
    const gezien = Object.fromEntries([...svg.matchAll(/data-aantal="(leeg|vol)"[^>]*>(\d+)</g)].map(x => [x[1], +x[2]]));
    assert.deepEqual(gezien, { leeg: T.leeg, vol: T.vol }, `t = ${t}`);
    /* er staat geen ander getal in het beeld (viewBox, maten en kleuren staan in attributen) */
    assert.deepEqual([...svg.matchAll(/>([^<]*\d[^<]*)</g)].map(x => x[1]).filter(x => !/^\d$/.test(x)), []);
    /* elke taxi is één keer getekend, op zijn plek op de weg, met zijn lading */
    const wagens = [...svg.matchAll(/<g data-taxi="(\d)" data-lading="(vol|leeg)" data-plek="([\d.]+)"(?: data-rij="(\d)")? transform="translate\(([\d.]+) ([\d.]+)\) rotate\(([\d.-]+)\)">(.*?)<\/g>/g)];
    assert.equal(wagens.length, m.taxis);
    assert.equal(wagens.filter(w => w[2] === 'vol').length, T.vol, `t = ${t}: het aantal paarse taxi’s is het getal ernaast`);
    assert.equal(wagens.filter(w => w[4] !== undefined).length, T.wachten);
    for (const w of wagens) {
      const X = T.taxis[+w[1]], p = opRoute(X.plek);
      assert.equal(w[2], X.vol ? 'vol' : 'leeg'); bijna(+w[3], X.plek, 1e-4); bijna(+w[5], p.x, .06); bijna(+w[6], p.y, .06); bijna(+w[7], p.hoek, .06);
      assert.ok(w[8].includes(`fill="${X.vol ? KLEUR.vol : KLEUR.leeg}"`));
      assert.equal((w[8].match(/<circle/g) || []).length, X.vol && X.lossen === null ? 2 : 0, 'een volle taxi heeft twee elektronen aan boord, een lege geen');
    }
    /* elektronen onderweg: alleen bij een taxi die laadt of lost, en dus nooit meer bij het mitochondrium als de zuurstof op is */
    assert.equal((svg.match(/data-los="laden"/g) || []).length, 2 * T.taxis.filter(X => X.laden !== null).length);
    assert.equal((svg.match(/data-los="lossen"/g) || []).length, 2 * T.taxis.filter(X => X.lossen !== null).length);
    if (!T.zuurstof) assert.ok(!svg.includes('data-los="lossen"'));
    /* titel, zuurstof en de twee perrons volgen dezelfde toestand */
    assert.ok(svg.includes(`data-zuurstof="${T.zuurstof ? 'ja' : 'nee'}"`) && svg.includes(T.zuurstof ? '>Er is zuurstof<' : '>De zuurstof is op<'));
    assert.equal(svg.includes('data-o2'), T.zuurstof); assert.equal(svg.includes('>geen zuurstof<'), !T.zuurstof); assert.equal(svg.includes('>zuurstof<'), T.zuurstof);
    assert.ok(svg.includes(`data-perron="plek" data-stand="${T.zuurstof ? 'open' : 'dicht'}"`) && svg.includes(`data-perron="proces" data-stand="${T.loopt ? 'loopt' : 'stil'}"`));
    assert.ok(svg.includes(`data-proces="${T.loopt ? 'loopt' : 'stil'}"`) && svg.includes(T.loopt ? '>loopt<' : '>staat stil<'));
    assert.ok(svg.includes(`>${I.proces.replace(/^(de|het) /, '')}<`) && svg.includes(`>${I.plek.replace(/^(de|het) /, '')}<`) && svg.includes(`> leeg: ${I.leeg}<`) && svg.includes(`> vol: ${I.vol}<`));
  }
});
test('letters in het beeld zijn minstens 14 px, getallen 19 px', () => {
  for (const t of [0, .5, 1]) {
    const svg = beeld(t).svg, maten = [...svg.matchAll(/font-size="(\d+)"/g)].map(x => +x[1]);
    assert.ok(maten.length >= 9 && maten.every(x => x >= 14)); assert.deepEqual([...svg.matchAll(/data-aantal="[a-z]+" font-size="(\d+)"/g)].map(x => +x[1]), [19, 19]);
  }
});
test('elke fase heeft één vaste zin, met alleen getallen uit het model', () => {
  for (const inst of VARIANTEN) {
    const m = model(inst), T = teksten(inst), S = stilstaan(m).map(s => telling(s, m)); assert.equal(T.length, FASEN); assert.equal(new Set(T).size, FASEN);
    const mag = new Set([m.taxis, ...S.flatMap(s => [s.leeg, s.vol, s.wachten])].map(String));
    T.forEach((z, i) => {
      assert.ok(z.length > 60 && z.length < 190 && !/undefined|NaN/.test(z), z);
      for (const x of z.match(/\d+/g) || []) assert.ok(mag.has(x), `fase ${i}: ${x}`);
      assert.equal(beeld(STIL[i], inst).tekst, z);
    });
    /* de zin verandert alleen bij een nieuwe fase: het bijschrift wordt dan voorgelezen */
    let fase = 0; for (let t = 0; t <= 1; t += .002) { const S2 = toestand(t, inst); assert.ok(S2.fase === fase || S2.fase === fase + 1); fase = S2.fase; assert.equal(beeld(t, inst).tekst, T[fase]); }
    assert.equal(fase, FASEN - 1);
    assert.ok(T[0].includes(`${m.taxis} taxi’s`) && T[1].includes(`${m.taxis / 2} lege en ${m.taxis / 2} volle`) && T[3].includes(`van ${m.taxis / 2} naar 0`) && T[4].startsWith(`Alle ${m.taxis} taxi’s zijn vol`) && T[5].startsWith(`De ${m.taxis} volle taxi’s staan in de rij`));
  }
  assert.ok(teksten()[4].includes('Er is geen NAD⁺ meer. De glycolyse staat stil, ook al is er nog genoeg glucose.'));
  assert.ok(teksten(VARIANTEN[1])[4].includes('Er is geen FAD meer. De citroenzuurcyclus staat stil, ook al is er nog genoeg acetyl-CoA.'));
});
test('een instelling die de zinnen of de beelden niet dekken, wordt geweigerd', () => {
  assert.throws(() => beeld(0, { model: { taxis: 5 } }));       // oneven: laden en lossen vallen dan niet meer samen
  assert.throws(() => beeld(0, { model: { taxis: 10 } }));      // de rij past niet meer in de tekening
  assert.throws(() => beeld(0, { model: { weg: 2 } }));         // de zuurstof is al weg vóór het beeld "het loopt"
  assert.throws(() => beeld(0, { model: { weg: 4.5 } }));       // een taxi zou half gelost blijven staan
  assert.throws(() => beeld(0, { model: { tussen: .1 } }));     // de rij is langer dan de weg heen
  assert.throws(() => beeld(0, { model: { staan: 1 } }));       // de volgende taxi komt aan terwijl de vorige nog staat
});
test('het lab: geregistreerd, in de kleuren van het labbeeld, en zonder een antwoord van een oefenvraag te verklappen', () => {
  const hulp = lees('uitleghulp.js'), vragen = lees('vragen.js'), proc = lees('processen.js');
  assert.ok(hulp.includes("import { taxiAnimatie } from './nad-taxis.js';") && hulp.includes("taxiAnimatie('nad-taxis');"));
  const stap = hulp.slice(hulp.indexOf("'g-vastlopen': {"), hulp.indexOf("'g-melkzuur': {")), snap = stap.slice(0, stap.indexOf('meer: `'));
  assert.equal((hulp.match(/data-uh-anim="nad-taxis"/g) || []).length, 1); assert.ok(snap.includes('<div data-uh-anim="nad-taxis"></div>'), 'de animatie staat onder Ik snap het nog niet van de stap NAD⁺ raakt op');
  assert.ok(proc.includes(`KNADH = '${KLEUR.vol}'`) && proc.includes(`KE = '${KLEUR.elektron}'`) && proc.includes(`KO = '${KLEUR.zuurstof}'`) && proc.includes(`'${KLEUR.leeg}'`), 'dezelfde kleuren als het labbeeld');
  /* De oefenvragen bij dit onderwerp zijn meerkeuzevragen over het principe. Geen vraag gaat over taxi's of vraagt een aantal NAD⁺. */
  assert.ok(!/taxi/i.test(vragen), 'er is een oefenvraag over taxi’s bijgekomen: leg de animatie er opnieuw naast');
  assert.ok(vragen.includes("vr('waarom-gisting', 'nut van gisting'") && vragen.includes("'Zo komt NAD⁺ terug, dat nodig is voor de glycolyse.'"), 'de vraag over het nut van gisting is veranderd: leg de animatie er opnieuw naast');
  assert.ok(vragen.includes("vr('zondercyclus', 'zonder zuurstof'"), 'de vraag over de cyclus zonder zuurstof is veranderd: leg de animatie er opnieuw naast');
  /* De animatie stopt bij het vastlopen. De oplossing (gisting) is het antwoord van de vraag 'waarom-gisting' en komt er niet in voor. */
  const alles = TIJDEN.map(t => beeld(t)).map(b => b.svg.replace(/<[^>]+>/g, ' ') + b.tekst).join(' ') + teksten().join(' ');
  assert.ok(!/gisting|melkzuur|pyrodruivenzuur|ethanol|ATP|cyclus|FAD/i.test(alles));
  assert.ok(!/\b(2|4|36|38)\b/.test(teksten().join(' ')), 'geen getal uit de rekenvragen (2 ATP, 4 elektronen, 36 of 38 ATP) in de zinnen');
});
