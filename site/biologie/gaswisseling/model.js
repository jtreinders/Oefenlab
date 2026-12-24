/* Gaswisseling en hemoglobine – rekenmodellen (geen DOM). Ventilatie en diffusie komen uit ../ademhaling/vwo-model.js. */
import { ventilatie, diffusie, verzadiging, dodeRuimte } from '../ademhaling/vwo-model.js';
export { ventilatie, diffusie, verzadiging, dodeRuimte };

/** Longvolumes in L, naar Binas 83B: teug in rust, inademingscapaciteit, uitademingsreserve, vitale capaciteit, rest, totaal. */
export const PERSONEN = {
  vrouw: { n: 'vrouw, 20-30 jaar', vt: .5, ic: 2.4, er: .8, vc: 3.2, rest: 1, tot: 4.2 },
  man: { n: 'man, 20-30 jaar', vt: .5, ic: 3.6, er: 1.2, vc: 4.8, rest: 1.2, tot: 6 },
  oud: { n: 'man, 50-60 jaar', vt: .5, ic: 2.6, er: 1, vc: 3.6, rest: 2.4, tot: 6 }
};
export const VOLUMES = { vt: 'ademvolume in rust', ir: 'inademingsreserve', er: 'uitademingsreserve', rest: 'restvolume', vc: 'vitale capaciteit', tot: 'totale longcapaciteit' };
/** Onder- en bovengrens van elk volume in L. */
export function grenzen(wie) { const p = PERSONEN[wie], onder = p.rest + p.er; return { vt: [onder, onder + p.vt], ir: [onder + p.vt, p.tot], er: [p.rest, onder], rest: [0, p.rest], vc: [p.rest, p.tot], tot: [0, p.tot] }; }
const glad = f => (1 - Math.cos(Math.PI * Math.max(0, Math.min(1, f)))) / 2;
export const RESPDUUR = 30;
/** Longvolume op tijdstip t: rustig, één keer diep in en uit, weer rustig. */
export function respirogram(t, wie) {
  const p = PERSONEN[wie], laag = p.rest + p.er, hoog = laag + p.vt, P = [[0, laag], [1.6, hoog], [4, laag], [5.6, hoog], [8, laag], [9.6, hoog], [12, laag], [14.6, p.tot], [19, p.rest], [21, laag], [22.6, hoog], [25, laag], [26.6, hoog], [29, laag], [30, laag + p.vt * .7]];
  let i = 0; while (i < P.length - 2 && t > P[i + 1][0]) i++; return P[i][1] + (P[i + 1][1] - P[i][1]) * glad((t - P[i][0]) / (P[i + 1][0] - P[i][0]));
}

/** Rustige of diepe ademhaling: volume (L), druk in de longen en tussen de vliezen (kPa ten opzichte van buiten). f = deel van één ademhaling. */
export function adem(f, diep = false) {
  const x = ((f % 1) + 1) % 1, V0 = diep ? 1.6 : 2.4, V1 = diep ? 5.4 : 2.9, in_ = .42, op = .92, q = x < in_ ? x / in_ : x < op ? (x - in_) / (op - in_) : 1;
  const d = x < in_ ? 1 : x < op ? -1 : 0, vul = d > 0 ? glad(q) : d < 0 ? 1 - glad(q) : 0, stroom = d * Math.sin(Math.PI * q), long = -stroom * (diep ? .9 : .13);
  return { V: V0 + (V1 - V0) * vul, vul, stroom, long, vlies: -.5 - .35 * vul * (diep ? 2.4 : 1) + long * .8, fase: d > 0 ? 'in' : d < 0 ? 'uit' : 'rust' };
}

/** Wet van Fick, relatief ten opzichte van een gezonde long (= 1). */
export const fick = ({ A = 1, dx = 1, dc = 1 }) => A * dc / dx;
export const LONGEN = { gezond: { n: 'gezond', A: 1, dx: 1, dc: 1 }, astma: { n: 'astma-aanval', A: 1, dx: 1.3, dc: .5 }, bronchitis: { n: 'chronische bronchitis', A: 1, dx: 1.8, dc: .6 }, emfyseem: { n: 'longemfyseem', A: .4, dx: 1, dc: .8 } };

/** Verzadigingskrommen (Hill), afgestemd op Binas 83D. p = pO₂ bij 50% verzadiging in kPa, h = steilheid. */
export const KROMMEN = {
  co2: { n: 'pCO₂', ref: '5.3', k: { 2.7: ['2,7 kPa', 3.3], 5.3: ['5,3 kPa', 3.8], 8: ['8,0 kPa', 4.3], 10.7: ['10,7 kPa', 4.8] } },
  temp: { n: 'temperatuur', ref: '37', k: { 20: ['20 °C', 1.4], 30: ['30 °C', 2.6], 37: ['37 °C', 3.8], 42: ['42 °C', 5] } },
  pH: { n: 'pH', ref: '7.4', k: { 7.6: ['pH 7,6', 2.9], 7.4: ['pH 7,4', 3.8], 7.2: ['pH 7,2', 4.6] } },
  soort: { n: 'soort', ref: 'volw', k: { volw: ['Hb volwassene', 3.8], kind: ['Hb ongeboren kind', 3.1], mb: ['myoglobine', .85, 1] } }
};
export function kromme(factor, keuze) { const [n, p, h] = KROMMEN[factor].k[keuze]; return { n, p50: p, S: po2 => h === 1 ? 100 * po2 / (po2 + p) : verzadiging(po2, p) }; }
/** 100% verzadigd bloed bevat 200 mL O₂ per liter (Binas 83D). */
export const O2MAX = 200, HBNORM = 150; // mL O₂ per liter bij 150 g hemoglobine per liter
export function afgifte({ factor = 'co2', keuze = '5.3', long = 12.6, weefsel = 5.3, gram = HBNORM }) {
  const ref = kromme('co2', '5.3'), k = kromme(factor, keuze), Sl = factor === 'soort' ? k.S(long) : ref.S(long), Sw = k.S(weefsel); return { Sl, Sw, mL: (Sl - Sw) / 100 * O2MAX * gram / HBNORM };
}

/** Regeling: pCO₂ en pO₂ (kPa) en ventilatie van de longblaasjes (L/min) in de tijd (min). Sterk vereenvoudigd. */
export const NORM = 5.3, DRANG = 6.7, BEWUSTELOOS = 4;
export function regeling(wat = 'rust', duur = 6) {
  const dt = .005, uit = []; let c = NORM, o = 13.3, V = 4.34, drang = null, weg = null, klaar = false;
  for (let t = 0; t <= duur + 1e-9; t += dt) {
    const bezig = wat === 'sport' && t > .5 && t < 4, co2 = bezig ? 1 : .2, o2 = bezig ? 1.1 : .25;
    const hyper = wat === 'hyper' && t > .3 && t < 1.3, houdt = (wat === 'inhouden' && t > .5 || wat === 'hyper' && t >= 1.3) && !klaar;
    const doel = Math.max(3, 4.34 + 15 * (c - NORM) + 6 * Math.max(0, 8 - o)); V = houdt ? 0 : hyper ? 20 : V + (Math.min(60, doel) - V) * dt / .12;
    if (houdt && drang === null && c >= DRANG) drang = t; if (houdt && weg === null && o <= BEWUSTELOOS) weg = t; if (houdt && (drang !== null || weg !== null)) klaar = true;
    if (Math.round(t / dt) % 4 === 0) uit.push({ t, c, o, V }); c += (115.1 * co2 - V * c) / 30 * dt; o += (V * (19.9 - o) - 115.1 * o2) / 6 * dt; o = Math.max(1, o);
  }
  return { punten: uit, drang, weg };
}
