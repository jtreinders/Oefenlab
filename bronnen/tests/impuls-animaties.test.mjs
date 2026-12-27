/* Impuls en botsingen: de rekenmodellen achter de vier animaties in de hulpknoppen (issue #2266, ronde 5), en elk getal in elk beeld. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import * as O from '../../site/natuurkunde/impuls-botsingen/overboeking.js';
import { STRIJK, REK, kracht, oppervlakte, top } from '../../site/natuurkunde/impuls-botsingen/stootvlak.js';
import * as V from '../../site/natuurkunde/impuls-botsingen/kop-aan-staart.js';
import * as LAB from '../../site/natuurkunde/impuls-botsingen/model.js';
import { keur, tijden, tel } from './animatie-keuring.mjs';

const bijna = (a, b, e = 1e-9) => assert.ok(Math.abs(a - b) <= e, `${a} ≠ ${b}`);
const HULP = readFileSync(new URL('../../site/natuurkunde/impuls-botsingen/uitleghulp.js', import.meta.url), 'utf8');
const LABHTML = readFileSync(new URL('../../site/natuurkunde/impuls-botsingen/index.html', import.meta.url), 'utf8');
const VEER = { model: { mA: 2, vA: 3, mB: 2, vB: 0, e: 1 } };          // een variant: gelijke karretjes met een veer

/* ---------------- De overboeking (stap Impulsbehoud) ---------------- */
test('overboeking: zinnen en beelden', () => { keur(O); keur(O, VEER); });
test('overboeking: de snelheden na de botsing komen uit het model van het lab', () => {
  for (const inst of [undefined, VEER]) {
    const m = O.botsModel(inst), L = LAB.botsing(m.mA, m.vA, m.mB, m.vB, m.e);
    assert.equal(m.uA, L.u1); assert.equal(m.uB, L.u2);
    bijna(m.J, m.mA * (m.vA - m.uA));                                    // wat B krijgt, is wat A verliest
  }
  const m = O.botsModel(); assert.deepEqual([m.pA, m.pB, m.J, m.uA, m.uB], [10, 0, 6, 2, 2]);
  const v = O.botsModel(VEER); assert.deepEqual([v.pA, v.J, v.uA, v.uB], [6, 6, 0, 3]);
});
test('overboeking: de overgedragen impuls is de oppervlakte onder de kracht, en de krachten zijn even groot', () => {
  for (const inst of [undefined, VEER]) {
    const m = O.botsModel(inst), n = 4000; let som = 0;
    for (let i = 0; i < n; i++) { som += O.kracht((i + .5) / n, m) * m.duur / n; if ((i + 1) % 500 === 0) bijna(som, O.overdracht((i + 1) / n, m), 1e-5); }
    bijna(som, m.J, 1e-6);
    bijna(O.kracht(.5, m) / (m.J / m.duur), LAB.stoot(1, 0, 1, 1).Fmax, 1e-9);   // dezelfde halve sinus als de stoot in het lab
  }
});
test('overboeking: de totale impuls is op elk moment gelijk, en de plek volgt uit de snelheid', () => {
  for (const inst of [undefined, VEER]) {
    const m = O.botsModel(inst), d = 1e-5;
    for (const T of [-.3, -.1, 0, .01, .037, .05, .08, .1, .2, .6]) {
      const S = O.opTijd(T, m); bijna(S.pA + S.pB, m.pA + m.pB);
      bijna((O.opTijd(T + d, m).xA - O.opTijd(T - d, m).xA) / (2 * d), S.vA, 1e-3);
      bijna((O.opTijd(T + d, m).xB - O.opTijd(T - d, m).xB) / (2 * d), S.vB, 1e-3);
    }
    const na = O.opTijd(m.duur + 1, m); bijna(na.vA, m.uA); bijna(na.vB, m.uB);
  }
});
test('overboeking: de blokjes in het beeld zijn de impulsen van het model', () => {
  for (const inst of [undefined, VEER]) {
    const m = O.botsModel(inst);
    for (const t of tijden(120)) {
      const S = O.toestand(t, inst), svg = O.beeld(t, inst).svg, n = k => tel(svg, `data-blokje="${k}"`);
      assert.equal(n('A') + n('onderweg') + n('B'), m.pA + m.pB); assert.equal(n('samen'), m.pA + m.pB);
      assert.ok(n('onderweg') <= 1);
      assert.equal(n('A'), m.pA - Math.ceil(S.J - 1e-9)); assert.equal(n('B'), m.pB + Math.floor(S.J + 1e-9));
      assert.ok(svg.includes(`data-impuls="samen" x="346" y="223" font-size="15" font-weight="700" text-anchor="end" fill="#16233b">${m.pA + m.pB}<`));
      assert.ok(+svg.match(/data-buffer="([\d.-]+)"/)[1] > 0, 'de karretjes rijden niet door elkaar');
      assert.equal(tel(svg, 'data-kracht='), S.F > 0 ? 1 : 0);
    }
    const stil = [0, 1 / 3, 2 / 3, 1].map(t => { const S = O.toestand(t, inst); return [S.pA, S.pB].map(x => +x.toFixed(9)); });
    assert.deepEqual(stil, [[m.pA, m.pB], [m.pA - m.J / 2, m.pB + m.J / 2], [m.pA - m.J, m.pB + m.J], [m.pA - m.J, m.pB + m.J]]);
  }
});
test('overboeking: eigen getallen, en een instelling die niet te tekenen is wordt geweigerd', () => {
  const sc = LABHTML.match(/id: 'bo-behoud'[^\n]*sc: \{([^}]*)\}/)[1], m = O.STANDAARD;
  assert.ok(!sc.includes(`m1: ${m.mA}, v1: ${m.vA}`), 'niet de getallen van het labbeeld');
  assert.ok(!HULP.match(/'bo-samen': \{[^]*?\n  \},/)[0].includes(`A is ${m.mA} kg en rijdt ${m.vA} m/s`), 'niet het rekenvoorbeeld van de volgende stap');
  for (const fout of [{ mA: 1, vA: 2, mB: 3, e: 1 }, { mA: 2, vA: 2.2, mB: 3 }, { mA: 2, vA: 0, mB: 3 }, { mA: 4, vA: 5, mB: 4 }]) assert.throws(() => O.botsModel({ model: fout }));
});

/* ---------------- Platstrijken (stap Oppervlakte onder de grafiek) ---------------- */
const ANDER = { dp: 3, dt: 0.02 };
test('platstrijken: zinnen en beelden', () => { keur(STRIJK); keur(STRIJK, ANDER); });
test('platstrijken: de bult is de stoot van het lab, en de oppervlakte blijft bij het strijken gelijk', () => {
  for (const m of [STRIJK.STANDAARD, ANDER]) {
    const L = LAB.stoot(1, 0, m.dp, m.dt);
    bijna(top(m, 0), L.Fmax); bijna(top(m, 1), L.Fgem); bijna(L.Fgem * m.dt, m.dp);
    for (const u of [0, .1, .37, .5, .9, 1]) bijna(oppervlakte(m, u), m.dp, 1e-6);
    assert.equal(kracht(-.001, m), 0); assert.equal(kracht(m.dt * 1.01, m), 0);
  }
  const S = LAB.stoot(1, 0, 2, .01); assert.equal(Math.round(S.Fgem), 200); assert.equal(Math.round(S.Fmax), 314);
});
test('platstrijken: in elk beeld is het vlak even groot en zakt de top naar de gemiddelde kracht', () => {
  for (const inst of [undefined, ANDER]) {
    const m = { ...STRIJK.STANDAARD, ...inst }; let vorig = Infinity;
    for (const t of tijden(150)) {
      const svg = STRIJK.beeld(t, inst).svg, hoog = +svg.match(/data-top="([\d.]+)"/)[1];
      bijna(+svg.match(/data-vlak="([\d.]+)"/)[1], m.dp, 1e-3);
      assert.ok(hoog <= vorig + 1e-9, 'de top stijgt nooit'); vorig = hoog;
      assert.equal(svg.includes('data-gemiddeld='), t >= STRIJK.DRAAIBOEK.lijn[0]);
    }
    bijna(vorig, m.dp / m.dt, 1e-3);
    bijna(STRIJK.toestand(2 / 3, inst).u, .5);
  }
});
test('platstrijken: de getallen zijn die van de hulptekst, niet die van het labbeeld', () => {
  assert.ok(HULP.includes('200 N gedurende 0,010 s geeft 200 × 0,010 = 2,0 N s'));
  assert.ok(STRIJK.teksten()[3].endsWith('Reken na: 200 × 0,010 = 2,0 N s.'));
  const sc = LABHTML.match(/id: 'st-oppervlakte'[^\n]*sc: \{([^}]*)\}/)[1].match(/m: ([\d.]+), vIn: ([\d.]+), vUit: ([\d.]+)/);
  assert.notEqual(+sc[1] * (+sc[2] + +sc[3]), STRIJK.STANDAARD.dp);
});

/* ---------------- Breder en lager (stap Airbag en kreukelzone) ---------------- */
const KORT = { dp: 300, tijden: [0.02, 0.03, 0.06, 0.12] };
test('breder en lager: zinnen en beelden', () => { keur(REK); keur(REK, KORT); });
test('breder en lager: elk stilstaand beeld heeft een gekozen remtijd, en kracht × tijd is steeds de stoot', () => {
  for (const inst of [undefined, KORT]) {
    const m = { ...REK.STANDAARD, ...inst }; let vorig = 0;
    for (const t of tijden(307)) { const T = REK.toestand(t, inst); assert.ok(T.dt <= m.tijden[T.fase] + 1e-12 && (!T.fase || T.dt > m.tijden[T.fase - 1] + 1e-12 || Math.abs(T.dt - m.tijden[T.fase]) < 1e-12), 'de zin wisselt zodra de bult verandert'); }
    [0, 1 / 3, 2 / 3, 1].forEach((t, i) => bijna(REK.toestand(t, inst).dt, m.tijden[i], 1e-12));
    for (const t of tijden(150)) {
      const svg = REK.beeld(t, inst).svg, dt = +svg.match(/data-remtijd="([\d.]+)"/)[1], F = +svg.match(/data-kracht="([\d.]+)"/)[1];
      bijna(F * dt, m.dp, m.dp * 1e-3); bijna(+svg.match(/data-vlak="([\d.]+)"/)[1], m.dp, 1e-2);
      assert.ok(dt >= vorig - 1e-12, 'de remtijd wordt nooit korter'); vorig = dt;
      bijna(top({ dp: m.dp, dt }), LAB.stoot(1, 0, m.dp, dt).Fmax, 1e-6);
    }
  }
});
test('breder en lager: dezelfde getallen als de tabel in de hulptekst', () => {
  const T = REK.teksten(), stap = HULP.match(/'st-airbag': \{[^]*?\n  \},/)[0];
  for (const stuk of ['600 kg m/s', '0,010 s', '60 000 N', '0,10 s', '6000 N']) { assert.ok(stap.includes(stuk), stuk); assert.ok(T.join(' ').replace(/\u00a0/g, ' ').includes(stuk), stuk); }
  assert.ok(T[1].replace(/\u00a0/g, ' ').includes('30 000 N')); assert.ok(T[2].replace(/\u00a0/g, ' ').includes('12 000 N'));
  const sc = LABHTML.match(/id: 'st-airbag'[^\n]*sc: \{([^}]*)\}/)[1].match(/m: ([\d.]+), vIn: ([\d.]+), vUit: ([\d.]+)/);
  assert.notEqual(+sc[1] * (+sc[2] + +sc[3]), REK.STANDAARD.dp);
});

/* ---------------- Kop aan staart (stap Impuls als vector) ---------------- */
const SCHAMP = { m: 0.5, v0: 4, b: 0.8 };
test('kop aan staart: zinnen en beelden', () => { keur(V); keur(V, SCHAMP); });
test('kop aan staart: de pijlen komen uit het model van het lab; samen zijn ze de pijl van vóór, met een rechte hoek', () => {
  for (const inst of [undefined, SCHAMP]) {
    const m = { ...V.STANDAARD, ...inst }, P = V.pijlen(inst), L = LAB.schuin(m.v0, m.b);
    bijna(P.een.grootte, m.m * L.v1); bijna(P.twee.grootte, m.m * L.v2); bijna(P.voor.grootte, m.m * m.v0);
    bijna(P.een.x + P.twee.x, P.voor.x); bijna(P.een.y + P.twee.y, 0);
    bijna(P.een.x * P.twee.x + P.een.y * P.twee.y, 0);
    bijna(P.een.grootte ** 2 + P.twee.grootte ** 2, P.voor.grootte ** 2);
  }
  const P = V.pijlen(); assert.deepEqual([P.voor, P.een, P.twee].map(p => V.getal(p.grootte)), ['3,0', '1,8', '2,4']);
  assert.ok(HULP.includes('de twee impulsen 2,4 en 1,8 kg m/s zijn. Samen is dat 4,2: meer dan 3,0'));
});
test('kop aan staart: in het beeld sluit de driehoek, en de ballen rollen niet door elkaar', () => {
  const punt = (svg, naam, kant) => svg.match(new RegExp(`data-pijl="${naam}" data-van="([\\d.-]+),([\\d.-]+)" data-naar="([\\d.-]+),([\\d.-]+)"`)).slice(kant === 'van' ? 1 : 3, kant === 'van' ? 3 : 5).map(Number);
  const dicht = (a, b) => assert.ok(Math.hypot(a[0] - b[0], a[1] - b[1]) < .25, `${a} ≠ ${b}`);
  for (const inst of [undefined, SCHAMP]) {
    for (const t of [2 / 3, .8, 1]) {
      const svg = V.beeld(t, inst).svg;
      dicht(punt(svg, 'een', 'van'), punt(svg, 'voor', 'van')); dicht(punt(svg, 'twee', 'van'), punt(svg, 'een', 'naar')); dicht(punt(svg, 'twee', 'naar'), punt(svg, 'voor', 'naar'));
      assert.equal(svg.includes('data-recht'), t >= V.DRAAIBOEK.hoek);
    }
    for (const t of tijden(200)) {
      const Q = V.plekken(t, inst), svg = V.beeld(t, inst).svg;
      assert.ok(Math.hypot(Q.wit.x - Q.geel.x, Q.wit.y - Q.geel.y) >= 18 - 1e-6, `de ballen overlappen op t = ${t}`);
      if (t < V.DRAAIBOEK.weg[0]) { assert.equal(Q.wit.y, Q.raak.y); assert.ok(!svg.includes('data-pijl="een"')); }
      for (const [, cx, cy] of svg.matchAll(/data-bal="\w+" cx="([\d.-]+)" cy="([\d.-]+)"/g)) assert.ok(+cx > 10 && +cx < 350 && +cy > 10 && +cy < 170, 'de ballen blijven op de tafel');
      for (const [, x, y] of svg.matchAll(/data-naar="([\d.-]+),([\d.-]+)"/g)) assert.ok(+x > 2 && +x < 358 && +y > 2 && +y < 278, 'elke pijl past in het beeld');
    }
  }
});
