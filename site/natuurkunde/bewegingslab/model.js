/* Bewegingslab – rekenmodel (zonder beeld, ook te testen met node).
   Eenparige, eenparig versnelde en eenparig vertraagde beweging langs een rechte lijn.
   s in m, v in m/s, a in m/s², t in s. Een vertraagde beweging stopt bij v = 0 en blijft dan staan. */

export const G_HV = 9.81;                                    // havo en vwo (Binas)
/* Strandbal, diameter 30 cm: F_lucht = k·v², met k = ½ · ρ · c_w · A. */
export const K_STRAND = .5 * 1.2 * .47 * Math.PI * .15 * .15;
export const eindSnelheid = (massa, g = G_HV) => Math.sqrt(massa * g / K_STRAND);

/* keert = true: na het stoppen rijdt het voertuig achteruit (v wordt negatief). ve = eindsnelheid bij vallen met luchtweerstand. */
export function beweging({vb = 0, a = 0, T = 5, keert = false, ve = 0}) {
  if (ve) { // vallen vanuit rust met F_lucht = k·v²
    const s = t => ve * ve / a * Math.log(Math.cosh(a * t / ve)), v = t => ve * Math.tanh(a * t / ve);
    return {vb: 0, a, T, tStop: Infinity, s, v, a: t => a * (1 - (v(t) / ve) ** 2), sEind: s(T), sTop: s(T), vMax: v(T), vMin: 0};
  }
  if (keert && a < 0) {
    const s = t => vb * t + .5 * a * t * t, v = t => vb + a * t;
    return {vb, a, T, tStop: Infinity, s, v, a: () => a, sEind: s(T), sTop: s(Math.min(T, vb / -a)), vMax: vb, vMin: Math.min(0, v(T))};
  }
  const tStop = a < 0 && vb > 0 ? vb / -a : Infinity;
  const te = t => Math.max(0, Math.min(t, tStop));
  const s = t => { const x = te(t); return vb * x + .5 * a * x * x; };
  const v = t => { const x = te(t); return Math.max(0, vb + a * x); };
  const acc = t => (t > tStop + 1e-9 ? 0 : a);
  return {vb, a, T, tStop, s, v, a: acc, sEind: s(T), sTop: s(T), vMax: Math.max(v(0), v(T)), vMin: 0};
}
/* valtijd over hoogte h met eindsnelheid ve */
export const valTijdLucht = (h, g, ve) => ve / g * Math.acosh(Math.exp(g * h / (ve * ve)));

export const soort = (a) => Math.abs(a) < 1e-9 ? 'eenparig' : a > 0 ? 'eenparig versneld' : 'eenparig vertraagd';

/* flitsmomenten: 0, dt, 2dt, … tot en met T */
export function flitsen(T, dt) {
  const n = Math.floor(T / dt + 1e-9), uit = [];
  for (let k = 0; k <= n; k++) uit.push(Math.round(k * dt * 1000) / 1000);
  return uit;
}

/* nette schaalverdeling voor een as van 0 tot max */
export function stap(max, doel = 6) {
  const ruw = Math.max(max, 1e-9) / doel, e = Math.pow(10, Math.floor(Math.log10(ruw)));
  for (const m of [1, 2, 2.5, 5, 10]) if (m * e >= ruw) return m * e;
  return 10 * e;
}

export const kmh = ms => ms * 3.6;
export const ms = kmh_ => kmh_ / 3.6;

/* afronden en tonen met komma */
export function getal(x, dec = 2) {
  const r = Math.round(x * 10 ** dec) / 10 ** dec;
  return r.toLocaleString('nl-NL', {maximumFractionDigits: dec}).replace(/\./g,'\u00a0').replace('-', '−');
}

/* invoer van een leerling: komma of punt, geen duizendtalscheiding */
export function leesGetal(t) {
  const s = String(t).trim().replace(/\s+/g, '').replace(',', '.').replace('−', '-');
  if (!/^-?\d*(\.\d+)?$/.test(s) || s === '' || s === '-' || s === '.') return NaN;
  return Number(s);
}

export function klopt(waarde, antwoord, tol) {
  const t = tol ?? Math.max(1e-6, Math.abs(antwoord) * .01);
  return Number.isFinite(waarde) && Math.abs(waarde - antwoord) <= t + 1e-9;
}
