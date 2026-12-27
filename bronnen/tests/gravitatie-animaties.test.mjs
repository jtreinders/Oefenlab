/* Gravitatie: de rekenmodellen achter de vijf animaties in de hulpknoppen (issue #2266, ronde 5), en elk getal in elk beeld. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import * as VAL from '../../site/natuurkunde/gravitatielab/vallen-en-wegbuigen.js';
import * as OV from '../../site/natuurkunde/gravitatielab/overgangsbaan.js';
import * as PK from '../../site/natuurkunde/gravitatielab/perken.js';
import * as TS from '../../site/natuurkunde/gravitatielab/tijdstap.js';
import * as BT from '../../site/natuurkunde/gravitatielab/bal-en-trein.js';
import * as LAB from '../../site/natuurkunde/gravitatielab/model.js';
import { botsing } from '../../site/natuurkunde/impuls-botsingen/model.js';
import { keur, tijden, tel } from './animatie-keuring.mjs';

const bijna = (a, b, e = 1e-9) => assert.ok(Math.abs(a - b) <= e, `${a} ≠ ${b}`);
const rel = (a, b, e = 1e-6) => assert.ok(Math.abs(a - b) <= e * Math.abs(b), `${a} ≠ ${b}`);
const HULP = readFileSync(new URL('../../site/natuurkunde/gravitatielab/uitleghulp.js', import.meta.url), 'utf8');
const getal = (svg, attribuut) => { const m = svg.match(new RegExp(`${attribuut}="([\\d.-]+)"`)); assert.ok(m, attribuut); return +m[1]; };

/* ---------------- Vallen en wegbuigen (stap Precies snel genoeg) ---------------- */
const MAAN = { lichaam: 'maan', hoogte: 100e3 };
test('vallen en wegbuigen: zinnen en beelden', () => { keur(VAL); keur(VAL, MAAN); });
test('vallen en wegbuigen: de kogel valt evenveel als de cirkel wegbuigt, met de getallen van het lab', () => {
  for (const inst of [undefined, MAAN, { hoogte: 1000e3 }]) {
    const S = VAL.seconde(inst), b = LAB.HL[S.lichaam];
    assert.equal(S.v, LAB.vCirkel(b, b.R + S.hoogte)); rel(S.g, LAB.fGrav(1, b.M, S.r));
    rel(S.g, S.v * S.v / S.r, 1e-12);                       // Fg = Fmpz
    bijna(S.gevallen, S.gebogen, 1e-4);                     // twee aparte berekeningen, dezelfde uitkomst (op 0,1 mm)
    rel(Math.hypot(S.r, S.vooruit), S.r + S.gebogen, 1e-12);
  }
  const S = VAL.seconde(); assert.equal(VAL.km(S.vooruit), '7,7 km'); assert.equal(VAL.meter(S.gevallen), '4,3 m'); assert.equal(VAL.meter(S.gebogen), '4,3 m');
  const stap = HULP.match(/'nk-cirkel': \{[^]*?\n  \},/)[0];
  for (const stuk of ['400 km hoogte', '8,7 m/s²', 'ruim 4 m', '7,7 km vooruit']) assert.ok(stap.includes(stuk), stuk);
  rel(S.g, 8.7, 2e-3);
});
test('vallen en wegbuigen: in de tekening eindigt elke stap weer op de cirkel, en de maten zijn die van het model', () => {
  for (let k = 0; k < 3; k++) {
    const P = VAL.stap(k), r = p => Math.hypot(p.x - 180, p.y - 372);
    bijna(r(P.van), 300, 1e-9); bijna(r(P.naar), 300, 1e-9); assert.ok(r(P.recht) > 300);
    bijna((P.recht.x - P.van.x) * (P.van.x - 180) + (P.recht.y - P.van.y) * (P.van.y - 372), 0, 1e-6);   // het rechte stuk raakt de cirkel
    bijna((P.recht.x - 180) * (P.naar.y - 372) - (P.recht.y - 372) * (P.naar.x - 180), 0, 1e-6);          // vallen gaat naar het midden
  }
  for (const t of tijden(200)) {
    const K = VAL.kogel(t), svg = VAL.beeld(t).svg, S = VAL.toestand(t);
    assert.ok(Math.hypot(K.x - 180, K.y - 372) >= 300 - 1e-6, 'de kogel komt nooit binnen de cirkel');
    assert.equal(svg.includes('data-gevallen='), S.val >= 1); assert.equal(svg.includes('data-gebogen-maat='), S.maat > 0);
    if (S.val >= 1) bijna(getal(svg, 'data-gevallen'), VAL.seconde().gevallen, 1e-4);
    assert.ok(svg.includes('Niet op schaal'));
  }
  const eind = VAL.kogel(1); bijna(Math.hypot(eind.x - 180, eind.y - 372), 300, 1e-9);
});

/* ---------------- De overgangsbaan (stap Nog sneller: een ellips, Leg me meer uit) ---------------- */
const ANDER = { laag: 300e3, hoog: 5000e3 };
test('overgangsbaan: zinnen en beelden', () => { keur(OV); keur(OV, ANDER); });
test('overgangsbaan: de snelheden komen uit het lab, en de ellips raakt beide cirkels', () => {
  for (const inst of [undefined, ANDER]) {
    const B = OV.banen(inst), b = B.b;
    assert.equal(B.v1, LAB.vCirkel(b, B.r1)); assert.equal(B.v2, LAB.vCirkel(b, B.r2));
    const I = LAB.baanInfo(b, B.r1, B.vP);                   // het lab zegt wat er na stoot 1 gebeurt
    assert.equal(I.soort, 'ellips'); rel(I.rp, B.r1, 1e-9); rel(I.ra, B.r2, 1e-9); rel(I.T, B.Te, 1e-9);
    assert.equal(LAB.baanInfo(b, B.r2, B.v2).soort, 'cirkel'); assert.equal(LAB.baanInfo(b, B.r1, B.v1).soort, 'cirkel');
    assert.ok(B.dv1 > 0 && B.dv2 > 0 && B.v2 < B.v1 && B.vA < B.v2);
    rel(B.r1 * B.vP, B.r2 * B.vA, 1e-12);                    // de regel uit de hulptekst van de perkenwet
    const begin = OV.plek('ellips', 0, B), top = OV.plek('ellips', B.Te / 2, B);
    rel(begin.r, B.r1, 1e-9); rel(top.r, B.r2, 1e-9); rel(begin.v, B.vP, 1e-9); rel(top.v, B.vA, 1e-9);
    bijna(begin.y, 0, 1); bijna(top.y, 0, 1); assert.ok(begin.x > 0 && top.x < 0);
    for (const tijd of [.1, .2, .37, .5].map(k => k * B.Te)) {   // de perkenwet: r × v-dwars is overal gelijk
      const d = 1e-3, p = OV.plek('ellips', tijd - d, B), q = OV.plek('ellips', tijd + d, B);
      rel((p.x * q.y - p.y * q.x) / (2 * d), B.r1 * B.vP, 1e-5); rel(Math.hypot(q.x - p.x, q.y - p.y) / (2 * d), OV.plek('ellips', tijd, B).v, 1e-5);
    }
  }
  const B = OV.banen(); assert.deepEqual([B.v1, B.vP, B.vA, B.v2].map(OV.kms), ['7,7', '8,8', '4,5', '5,5']);
});
test('overgangsbaan: de klok loopt overal even snel en de satelliet verspringt nergens', () => {
  for (const inst of [undefined, ANDER]) {
    const B = OV.banen(inst), D = OV.DRAAIBOEK; let vorig = null;
    assert.ok(D.stoot2 - D.ellips >= B.Te / 2 / (B.T1 / .26), 'de halve ellips past in zijn deel van de animatie');
    for (const t of tijden(1000)) {
      const S = OV.toestand(t, inst);
      if (vorig) { const weg = Math.hypot(S.x - vorig.x, S.y - vorig.y), tempo = B.T1 / .26 / 1000; assert.ok(weg <= Math.max(S.v, vorig.v) * tempo * 1.02 + 1, `sprong op t = ${t}`); }
      vorig = S; assert.ok(S.r >= B.r1 * (1 - 1e-9) && S.r <= B.r2 * (1 + 1e-9));
    }
    const stil = [0, .25, .5, .75, 1].map(t => OV.toestand(t, inst));
    assert.deepEqual(stil.map(S => S.baan), ['laag', 'laag', 'ellips', 'hoog', 'hoog']);
    rel(stil[1].x, B.r1, 1e-9); assert.equal(stil[1].nr, 1); rel(stil[1].v, B.vP, 1e-12); rel(stil[2].r, B.r2, 1e-9); rel(stil[2].v, B.vA, 1e-9); rel(stil[4].v, B.v2);
    for (const t of tijden(100)) { const svg = OV.beeld(t, inst).svg, S = OV.toestand(t, inst);
      rel(getal(svg, 'data-snelheid'), S.v, 1e-5); assert.equal(tel(svg, 'data-vlam='), S.nr ? 1 : 0);
      assert.equal(svg.includes('data-baan="ellips"'), t >= D.ellips); assert.equal(svg.includes('data-baan="hoog"'), t >= D.hoog); }
  }
});

/* ---------------- De perkenwet ---------------- */
const LANG = { T: 2000, e: 0.8, duur: 150 };
test('perken: zinnen en beelden', () => { keur(PK); keur(PK, LANG); });
test('perken: de baan volgt uit de omlooptijd, en de geveegde vlakken zijn op elk moment even groot', () => {
  for (const inst of [undefined, LANG]) {
    const B = PK.baan(inst);
    rel(LAB.omloop(LAB.HL.zon, B.a * LAB.AE) / LAB.DAG, B.T, 1e-9);                       // derde wet, met de zon uit het lab
    rel(Math.hypot(PK.plek(0, B).x, PK.plek(0, B).y), B.rP, 1e-9); rel(Math.hypot(PK.plek(B.T / 2, B).x, PK.plek(B.T / 2, B).y), B.rA, 1e-9);
    for (const dagen of [B.duur / 10, B.duur / 2, B.duur]) {
      const d = PK.geveegd('dichtbij', dagen, B), v = PK.geveegd('ver', dagen, B);
      rel(d.opp, v.opp, 2e-4);                                                               // geteld, niet ingevuld
      rel(d.opp, Math.PI * B.a * B.b * dagen / B.T, 2e-4);
      assert.ok(d.weg > 2 * v.weg, 'dicht bij de zon legt de komeet veel meer af');
    }
    const snel = (dag) => { const p = PK.plek(dag - .01, B), q = PK.plek(dag + .01, B); return Math.hypot(q.x - p.x, q.y - p.y) / .02 * LAB.AE / LAB.DAG; };
    rel(snel(0), LAB.visviva(LAB.HL.zon, B.rP * LAB.AE, B.a * LAB.AE), 1e-4); rel(snel(B.T / 2), LAB.visviva(LAB.HL.zon, B.rA * LAB.AE, B.a * LAB.AE), 1e-4);
  }
  const B = PK.baan(), heel = PK.geveegd('dichtbij', 100, B);
  assert.equal(PK.opp(heel.opp), '0,96 AE²'); assert.equal(PK.opp(PK.geveegd('ver', 100, B).opp), '0,96 AE²');
});
test('perken: in het beeld lopen de tellers gelijk op, en op 1/3 is de helft van de tijd om', () => {
  for (const inst of [undefined, LANG]) {
    const B = PK.baan(inst);
    bijna(PK.toestand(1 / 3, inst).dagen, B.duur / 2, 1e-9); assert.equal(PK.toestand(0, inst).dagen, 0); bijna(PK.toestand(2 / 3, inst).dagen, B.duur);
    for (const t of tijden(120)) {
      const svg = PK.beeld(t, inst).svg, lees = n => svg.match(new RegExp(`data-opp="${n}"[^>]*>([^<]+)<`))[1];
      assert.equal(lees('dichtbij'), lees('ver'), `t = ${t}`);
      assert.equal(tel(svg, 'data-perk='), PK.toestand(t, inst).dagen > 0 ? 2 : 0);
      for (const [, cx, cy] of svg.matchAll(/data-komeet="\w+" cx="([\d.-]+)" cy="([\d.-]+)"/g)) bijna(((+cx - 180) / 132) ** 2 + ((+cy - 116) / (132 * B.b / B.a)) ** 2, 1, 2e-3);   // de komeet ligt op de getekende ellips
    }
  }
});

/* ---------------- Een te grote tijdstap ---------------- */
const GROF = { hoogte: 3000e3, stappen: [16, 60, 600] };
test('tijdstap: zinnen en beelden', () => { keur(TS); keur(TS, GROF); });
test('tijdstap: het is het computermodel van het lab, en meer stappen sluiten de baan beter', () => {
  for (const inst of [undefined, GROF]) {
    const R = TS.alle(inst), m = { ...TS.STANDAARD, ...inst }, b = LAB.HL[m.lichaam];
    for (const r of R) {
      const s = { x: r.r, y: 0, vx: 0, vy: LAB.vCirkel(b, r.r), t: 0 };
      for (let i = 0; i < r.n; i++) { LAB.modelStap(s, LAB.gm(b), LAB.omloop(b, r.r) / r.n); assert.deepEqual(r.punten[i + 1], { x: s.x, y: s.y }); }
      rel(s.t, r.T, 1e-9); bijna(r.mis, Math.hypot(s.x - r.r, s.y), 1e-6);
      assert.ok(Math.min(...r.punten.map(p => Math.hypot(p.x, p.y))) > b.R, 'geen enkele baan gaat door de aarde');
    }
    assert.ok(R[0].mis > 5 * R[1].mis && R[1].mis > 20 * R[2].mis); assert.ok(R[2].mis < 0.002 * R[2].r);
  }
  assert.deepEqual(TS.alle().map(r => TS.km(r.mis)), ['9700', '590', '5,9']);
  assert.throws(() => TS.alle({ hoogte: 400e3 }), /door het hemellichaam/);
});
test('tijdstap: binnen een stap gaat de satelliet rechtdoor, en een baan krijgt pas een getal als hij af is', () => {
  for (const inst of [undefined, GROF]) {
    const R = TS.alle(inst);
    assert.deepEqual([0, 1 / 3, 2 / 3, 1].map(t => TS.toestand(t, inst).gezet.map((g, i) => g >= R[i].n)), [[false, false, false], [true, false, false], [true, true, false], [true, true, true]]);
    for (const t of tijden(150)) {
      const S = TS.toestand(t, inst), svg = TS.beeld(t, inst).svg;
      R.forEach((r, i) => {
        assert.equal(svg.includes(`data-pad="${r.n}"`), S.gezet[i] > 0);
        assert.equal(new RegExp(`data-mis="${r.n}"[^>]*>${TS.km(r.mis)} km<`).test(svg), S.gezet[i] >= r.n);
        if (S.gezet[i] > 0) { const d = svg.match(new RegExp(`data-pad="${r.n}" data-stappen="[\\d.]+" d="([^"]+)"`))[1]; assert.equal(d.split('L').length - 1, Math.ceil(S.gezet[i] - 1e-9)); }
      });
      assert.equal(tel(svg, 'data-knik'), Math.floor(S.gezet[0] + 1e-9));
    }
  }
});

/* ---------------- De bal en de trein (stap Gezien vanaf de zon) ---------------- */
const TRAAG = { bal: 5, trein: 15 };
test('bal en trein: zinnen en beelden', () => { keur(BT); keur(BT, TRAAG); });
test('bal en trein: vanuit de trein keert de bal om; vanaf het perron wint hij twee keer de snelheid van de trein', () => {
  for (const inst of [undefined, TRAAG]) {
    const S = BT.snelheden(inst), m = { ...BT.STANDAARD, ...inst };
    assert.equal(S.trein.na, -S.trein.voor); assert.equal(Math.abs(S.perron.na), m.bal + 2 * m.trein);
    rel(botsing(0.058, S.perron.voor, 4e5, S.V, 1).u1, S.perron.na, 1e-6);        // een elastische botsing met een trein van 400 ton, in het lab Impuls en botsingen
    for (const tijd of [-.5, -.2, 0, .1, .5]) {                                     // beide delen tonen dezelfde botsing: alleen de snelheid van de trein zit ertussen
      const T = BT.plek('trein', tijd, inst), P = BT.plek('perron', tijd, inst);
      for (const k of ['bal', 'trein', 'paal']) bijna(P[k], T[k] + S.V * tijd);
      assert.ok(P.bal >= P.trein - 1e-9 && T.bal >= 0, 'de bal gaat niet door de trein');
    }
  }
  const S = BT.snelheden(); assert.deepEqual([S.trein.voor, S.trein.na, S.perron.voor, S.perron.na], [-30, 30, -10, 50]);
  const stap = HULP.match(/'zs-zon': \{[^]*?\n  \},/)[0];
  for (const stuk of ['aan met 10 m/s', 'tegemoet met 20 m/s', '10 + 20 = 30 m/s', '30 + 20 = 50 m/s']) assert.ok(stap.includes(stuk), stuk);
});
test('bal en trein: zoals de sonde bij Jupiter in het lab: in het stelsel van de planeet even snel heen als terug', () => {
  const Z = LAB.maakSlinger(), a = Z.pf[0], b = Z.pf.at(-1);
  rel(Math.hypot(a.vx, a.vy), Math.hypot(b.vx, b.vy), 1e-3); assert.ok(Z.vUit > Z.vIn);
});
test('bal en trein: in het beeld klopt elke plek, en de klok loopt in beide delen even snel', () => {
  for (const inst of [undefined, TRAAG]) {
    const s0 = BT.schaal(inst), m = { ...BT.STANDAARD, ...inst };
    const L = [0, .2, .4, .6, .8, 1].map(t => BT.tijdlijn(t, inst));
    assert.deepEqual(L.map(l => [l.trein, l.perron].map(x => x === null ? null : +x.toFixed(9))), [[-m.duur, null], [m.duur, null], [m.duur, -m.duur], [m.duur, 0], [m.duur, m.duur], [m.duur, m.duur]]);
    const dt = 1e-3, tempo = (k, t) => (BT.tijdlijn(t + dt, inst)[k] - BT.tijdlijn(t, inst)[k]) / dt;
    bijna(tempo('trein', .1), tempo('perron', .53), 1e-6); bijna(tempo('trein', .1), tempo('perron', .7), 1e-6);
    for (const t of tijden(200)) {
      const S = BT.toestand(t, inst), svg = BT.beeld(t, inst).svg;
      for (const d of ['trein', 'perron']) {
        bijna(getal(svg, `data-bal="${d}" data-x`), 170 + S[d].bal * s0, .06); bijna(getal(svg, `data-trein="${d}" data-x`), 170 + S[d].trein * s0, .06);
        assert.ok(getal(svg, `data-bal="${d}" data-x`) >= getal(svg, `data-trein="${d}" data-x`) - .11);
      }
      assert.equal(svg.includes('data-deel="perron" opacity'), S.perron.wacht);
      for (const [, x] of svg.matchAll(/data-snelheid="bal-\w+" x="([\d.-]+)"/g)) assert.ok(+x >= 30 && +x <= 330);
    }
  }
});
