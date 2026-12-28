// Volt, ampère, ohm, farad, henry, seconde. AC-fasoren zijn effectieve waarden.
const TAU = 2 * Math.PI;
const clamp = (x, min, max) => Math.min(max, Math.max(min, x));

export function mazen({ e1, e2, r1, r2, shared }) {
  // Twee klokwijzermazen, met tegengestelde stroom door de gedeelde tak.
  const a = r1 + shared;
  const b = r2 + shared;
  const det = a * b - shared ** 2;
  const i1 = (b * e1 - shared * e2) / det;
  const i2 = (shared * e1 - a * e2) / det;
  // Onafhankelijke knooppuntmethode met beide bronspanningstoppen t.o.v. massa.
  const u = (e1 / r1 + e2 / r2) / (1 / r1 + 1 / r2 + 1 / shared);
  return { i1, i2, shared: i1 - i2, u, nodal: [(e1 - u) / r1, (u - e2) / r2, u / shared] };
}

export function stap(type, { voltage, resistance, component, action }, t) {
  const c = component / 1e6;
  const l = component / 1000;
  const rc = type === 'rc';
  const tau = rc ? resistance * c : l / resistance;
  const source = action === 'op' ? voltage : 0;
  const transient = Math.exp(-t / tau);
  const u = rc ? source + (voltage - 2 * source) * transient : (2 * source - voltage) * transient;
  const i = (source - u) / resistance;
  const energy = rc ? c * u ** 2 / 2 : l * i ** 2 / 2;
  return { tau, u, i, p: u * i, energy, source, heat: resistance * i ** 2 };
}

export function rlc(type, { resistance, inductance, capacitance, frequency, voltage }) {
  const l = inductance / 1000;
  const c = capacitance / 1e6;
  const w = TAU * frequency;
  const f0 = 1 / (TAU * Math.sqrt(l * c));
  const z0 = Math.sqrt(l / c);
  const series = type === 'rlc-serie';
  const xl = w * l;
  const xc = 1 / (w * c);
  const q = series ? z0 / resistance : resistance / z0;
  const re = series ? resistance : 1 / resistance;
  const im = series ? xl - xc : 1 / xc - 1 / xl;
  const size = Math.hypot(re, im);
  const z = series ? size : 1 / size;
  const angle = Math.atan2(im, re) * (series ? -1 : 1);
  const ir = voltage / (series ? z : resistance);
  const il = series ? ir : voltage / xl;
  const ic = series ? ir : voltage / xc;
  function sample(cycle) {
    const phase = TAU * cycle;
    const wave = offset => Math.SQRT2 * Math.sin(phase + offset);
    const u = voltage * wave(0);
    const i = voltage / z * wave(angle);
    const iL = il * wave(series ? angle : -Math.PI / 2);
    const iC = ic * wave(series ? angle : Math.PI / 2);
    const iR = ir * wave(series ? angle : 0);
    const uC = series ? xc * ir * wave(angle - Math.PI / 2) : u;
    return { u, i, iL, iC, iR, uC, p: u * i, electric: c * uC ** 2 / 2, magnetic: l * iL ** 2 / 2 };
  }
  return { f0, q, z, angle, ir, il, ic, sample };
}

export function opamp({ input, reference, ratio, kind, rail }) {
  const gain = { inv: -ratio, niet: 1 + ratio, volg: 1, comp: 200000 }[kind];
  const ideal = gain * (kind === 'comp' ? input - reference : input);
  const out = clamp(ideal, -rail, rail);
  const plus = kind === 'inv' ? 0 : input;
  const minus = kind === 'inv' ? (input * ratio + out) / (1 + ratio) :
    kind === 'niet' ? out / (1 + ratio) : kind === 'volg' ? out : reference;
  return { gain, out, plus, minus, saturated: Math.abs(ideal) >= rail };
}

export function filter({ frequency, cutoff, kind }) {
  const response = f => {
    const x = f / cutoff;
    const lo = { gain: 1 / Math.hypot(1, x), angle: -Math.atan(x) };
    const hi = { gain: x / Math.hypot(1, x), angle: Math.PI / 2 - Math.atan(x) };
    if (kind === 'laag') return lo;
    if (kind === 'hoog') return hi;
    // Gebufferde cascade, ondergrens fc/3, bovengrens 3fc.
    const lowX = x / 3;
    const highX = x * 3;
    return {
      gain: highX / Math.hypot(1, highX) / Math.hypot(1, lowX),
      angle: Math.PI / 2 - Math.atan(highX) - Math.atan(lowX),
    };
  };
  return { ...response(frequency), response };
}

export function junctie({ voltage, temp, colour = 'silicium' }) {
  const thermal = 8.617333262e-5 * (temp + 273.15);
  const gap = { silicium: 1.12, rood: 1.9, groen: 2.3, blauw: 2.7 }[colour];
  const vf = (colour === 'silicium' ? .67 : gap) - .002 * (temp - 25);
  const saturation = .001 / Math.expm1(vf / (2 * thermal));
  // Bron met 330 Ω. Los de belastingslijn op met een monotone bisectie.
  const current = u => saturation * Math.expm1(u / (2 * thermal));
  let lo = Math.min(voltage, 0), hi = Math.max(voltage, 0);
  for (let k = 0; k < 48; k++) {
    const u = (lo + hi) / 2;
    if (u + 330 * current(u) < voltage) lo = u;
    else hi = u;
  }
  const u = (lo + hi) / 2;
  const i = current(u);
  return { gap, u, i, current, width: Math.sqrt(Math.max(.05, 1 - u / (vf + .1))),
    wavelength: colour === 'silicium' ? null : 1239.84 / gap };
}

export function bjt({ base, supply, resistance, beta }) {
  const ib = Math.max(0, (base - .7) / 10000);
  const ic = Math.min(beta * ib, (supply - .2) / resistance);
  const u = supply - ic * resistance;
  return { ib, ic, ie: ib + ic, u, state: ib === 0 ? 'afsnijding' : u <= .2000001 ? 'verzadiging' : 'actief' };
}

export function mosfet({ gate, resistance, threshold, capacitance, action }, t) {
  const c = capacitance / 1e9;
  const tau = resistance * c;
  const off = action === 'af';
  const vgs = gate * (off ? Math.exp(-t / tau) : -Math.expm1(-t / tau));
  const gateCurrent = ((off ? 0 : gate) - vgs) / resistance;
  const overdrive = Math.max(0, vgs - threshold);
  // NMOS met 5 V en 220 ohm. Continu overgang tussen triode- en verzadigingsgebied.
  const k = .012;
  const saturation = k / 2 * overdrive ** 2;
  const u = 5 - 220 * saturation;
  let vds = u;
  if (u < overdrive) {
    const b = k * overdrive + 1 / 220;
    vds = (10 / 220) / (b + Math.sqrt(b ** 2 - 2 * k * 5 / 220));
  }
  return { vgs, vds, gateCurrent, id: (5 - vds) / 220, overdrive, tau, charge: c * vgs, energy: c * vgs ** 2 / 2 };
}

export function emc({ frequency, kind, shield, cutoff }) {
  const response = f => {
    const w = TAU * f;
    // 1 V piek storing; bij inductieve koppeling loopt 100 mA door de dader.
    const cap = w * 20e-12 * 10000;
    const gain = { cap: cap / Math.hypot(1, cap), ind: w * 1e-6 * .1, geleid: .12 }[kind];
    const angle = { cap: Math.PI / 2 - Math.atan(cap), ind: Math.PI / 2, geleid: 0 }[kind];
    const attenuation = shield === 'maatregel' ? { cap: .05, ind: .2, geleid: 1 }[kind] : 1;
    const ratio = cutoff ? f / cutoff : 0;
    return { gain: gain * attenuation / Math.hypot(1, ratio), angle: angle - Math.atan(ratio) };
  };
  const partials = [1, 3, 5, 7].map(n => {
    const { gain, angle } = response(frequency * n);
    return { n, amplitude: gain / n, angle };
  });
  const sample = t => partials.reduce((sum, p) => sum + p.amplitude * Math.sin(TAU * p.n * t + p.angle), 0);
  return { noise: partials[0].amplitude, spectrum: partials.map(p => [frequency * p.n, p.amplitude]), sample };
}
