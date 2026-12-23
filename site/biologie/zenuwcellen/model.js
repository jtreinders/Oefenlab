/* =====================================================================
   Zenuwcellen en impulsen – rekenmodel (geen DOM).
   Membraan: het model van Hodgkin en Huxley (1952, reuze-axon van de
   pijlinktvis, 6,3 °C), verschoven naar een rustpotentiaal van −70 mV.
   Getest met: node --test bronnen/tests/zenuwcellen.test.mjs
   ===================================================================== */
export const RUST = -70, DREMPEL = -50;
const deel = (x, y) => Math.abs(x / y) < 1e-6 ? y : x / (Math.exp(x / y) - 1);

/** pulsen: [{t, d, I}] in ms en µA/cm². na en k: 1 = normaal, 0 = poorten geblokkeerd.
    Geeft per 0,05 ms {t, V, gNa, gK, h, n, m}. */
export function simuleer({ pulsen = [], duur = 12, na = 1, k = 1 }) {
  let u = 0, m = .0529, h = .5961, n = .3177; const dt = .01, uit = [];
  for (let i = 0; i <= Math.round(duur / dt); i++) {
    const t = i * dt, I = pulsen.reduce((s, p) => s + (t >= p.t && t < p.t + p.d ? p.I : 0), 0);
    const gNa = 120 * na * m ** 3 * h, gK = 36 * k * n ** 4;
    if (i % 5 === 0) uit.push({ t, V: u + RUST, gNa, gK, h, n, m });
    const du = I - gNa * (u - 115) - gK * (u + 12) - .3 * (u - 10.613);
    m += dt * (.1 * deel(25 - u, 10) * (1 - m) - 4 * Math.exp(-u / 18) * m);
    h += dt * (.07 * Math.exp(-u / 20) * (1 - h) - h / (Math.exp((30 - u) / 10) + 1));
    n += dt * (.01 * deel(10 - u, 10) * (1 - n) - .125 * Math.exp(-u / 80) * n);
    u += dt * du;
  }
  return uit;
}
/** Tijdstippen waarop de potentiaal door 0 mV omhoog gaat. */
export const pieken = r => r.filter((p, i) => i && r[i - 1].V < 0 && p.V >= 0).map(p => p.t);
export const top = r => Math.max(...r.map(p => p.V));

/** Wat doen de poorten op dit moment? */
export function stand(p) {
  const naOpen = p.m ** 3 * p.h > .02, kOpen = p.n > .5;
  return { na: naOpen ? 'open' : p.h < .3 ? 'geblokkeerd' : 'dicht', k: kOpen ? 'open' : 'dicht' };
}
export function faseNaam(r, i) {
  const p = r[i], v = r[Math.min(r.length - 1, i + 1)].V - p.V;
  if (p.V < RUST - 2) return 'hyperpolarisatie';
  if (Math.abs(p.V - RUST) <= 2.5) return 'rustpotentiaal';
  if (p.V < DREMPEL - 2 && top(r) < 0) return 'prikkel onder de drempel';
  return v >= 0 ? 'depolarisatie' : 'repolarisatie';
}

/* ---------- geleiding: snelheid in m/s ---------- */
export const VEZELS = { zonder: { n: 'zonder myeline', v: 1 }, met: { n: 'met myeline', v: 60 }, ms: { n: 'myeline beschadigd', v: 60 } };
/** Tijd in ms voor een afstand in m. */
export const reistijd = (afstand, v) => afstand / v * 1000;

/* ---------- summatie: grootte in mV bij het begin van het axon ---------- */
export const SYNAPSEN = [
  { id: 'a', n: 'dendriet, ver weg', soort: 1, mV: 4 }, { id: 'b', n: 'dendriet, ver weg', soort: 1, mV: 4 }, { id: 'c', n: 'dendriet, dichtbij', soort: 1, mV: 7 },
  { id: 'd', n: 'cellichaam', soort: 1, mV: 10 }, { id: 'e', n: 'dendriet', soort: -1, mV: 5 }, { id: 'f', n: 'cellichaam', soort: -1, mV: 9 }];
export const summatie = aan => RUST + SYNAPSEN.filter(s => aan.includes(s.id)).reduce((t, s) => t + s.soort * s.mV, 0);
