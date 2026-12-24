const tau = 2 * Math.PI
const rootTwo = Math.SQRT2
const sin = Math.sin

export function phaseLoad({ voltage, impedance, load }) {
  const lag = { weerstand: 0, spoel: Math.PI / 2, condensator: -Math.PI / 2 }[load]
  const current = voltage / impedance
  return { voltage, lag, current, average: load === 'weerstand' ? voltage * current : 0 }
}

export function phaseSample(model, cycle) {
  const theta = cycle * tau
  const u = rootTwo * model.voltage * sin(theta)
  const i = rootTwo * model.current * sin(theta - model.lag)
  return { u, i, p: u * i }
}

export function powerFactor({ power, factor, capacitor }) {
  const voltage = 230, frequency = 50
  const p = power * 1000
  const loadQ = p * Math.tan(Math.acos(factor))
  const capacitorQ = tau * frequency * capacitor * 1e-6 * voltage ** 2
  const q = loadQ - capacitorQ
  const s = Math.hypot(p, q)
  const i = s / voltage
  return { voltage, p, q, s, i, loadQ, capacitorQ, factor: p / s,
    uncompensatedCurrent: Math.hypot(p, loadQ) / voltage, lineLoss: 0.18 * i ** 2 }
}

export function powerSample(model, cycle) {
  const theta = cycle * tau
  const u = rootTwo * model.voltage * sin(theta)
  const active = rootTwo * model.p / model.voltage * sin(theta)
  const inductive = -rootTwo * model.loadQ / model.voltage * Math.cos(theta)
  const cap = rootTwo * model.capacitorQ / model.voltage * Math.cos(theta)
  const load = active + inductive
  return { u, cap, load, line: cap + load }
}

const harmonics = [1, 3, 5, 7]
const halfWidth = Math.PI / 10

export function distortion({ fundamental, third, fifth, seventh, waveform }) {
  if (waveform === 'puls') {
    // De L²-norm van de rechthoekige pulsen telt ook frequenties boven de getoonde zeven mee.
    const peak = fundamental * rootTwo * Math.PI / (4 * sin(halfWidth))
    const coefficients = harmonics.map(n => 4 * peak / (n * Math.PI * rootTwo) * sin(n * Math.PI / 2) * sin(n * halfWidth))
    const rms = peak * Math.sqrt(2 * halfWidth / Math.PI)
    return { coefficients, rms, thd: Math.sqrt(Math.max(0, rms ** 2 - fundamental ** 2)) / fundamental,
      sample: cycle => {
        const theta = ((cycle % 1) + 1) % 1 * tau
        if (Math.abs(theta - Math.PI / 2) <= halfWidth) return peak
        if (Math.abs(theta - 3 * Math.PI / 2) <= halfWidth) return -peak
        return 0
      } }
  }
  const coefficients = waveform === 'sinus' ? [fundamental, 0, 0, 0]
    : [fundamental, third * fundamental / 100, -fifth * fundamental / 100, seventh * fundamental / 100]
  const high = Math.hypot(...coefficients.slice(1))
  return { coefficients, rms: Math.hypot(fundamental, high), thd: high / fundamental,
    sample: cycle => rootTwo * coefficients.reduce((sum, component, index) => sum + component * sin(harmonics[index] * tau * cycle), 0) }
}
