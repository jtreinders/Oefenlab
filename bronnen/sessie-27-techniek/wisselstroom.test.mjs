import { test } from 'node:test'
import assert from 'node:assert/strict'
import { phaseLoad, phaseSample, powerFactor, powerSample, distortion } from '../../site/natuurkunde/elektriciteitsnetlab/wisselstroom.js'
import { modules, defaults } from '../../site/natuurkunde/elektriciteitsnetlab/modules.js'
import { graphData } from '../../site/natuurkunde/elektriciteitsnetlab/visuals.js'
import { oefenmodules } from '../../site/natuurkunde/elektriciteitsnetlab/oefenmodel.js'

const near = (a, b, tol = 1e-10) => assert.ok(Math.abs(a - b) < tol, `${a} ≠ ${b}`)

test('R, L en C: richting, fase en gemiddelde energieoverdracht', () => {
  const values = { voltage: 50, impedance: 25 }
  const r = phaseLoad({ ...values, load: 'weerstand' })
  const l = phaseLoad({ ...values, load: 'spoel' })
  const c = phaseLoad({ ...values, load: 'condensator' })
  near(phaseSample(r, 0.25).p, 200)
  near(phaseSample(l, 0.25).i, 0)
  assert.ok(phaseSample(l, 0.125).p < 0)
  assert.ok(phaseSample(c, 0.125).p > 0)
  for (const model of [r, l, c]) {
    const p = Array.from({ length: 720 }, (_, n) => phaseSample(model, n / 720).p)
    near(p.reduce((a, b) => a + b, 0) / p.length, model.average)
  }
})

test('arbeidsfactorcorrectie minimaliseert de stroom bij Q = 0 en laat P gelijk', () => {
  const base = { power: 2.3, factor: 0.8 }
  const before = powerFactor({ ...base, capacitor: 0 })
  const optimum = before.loadQ / (2 * Math.PI * 50 * 230 ** 2) * 1e6
  const corrected = powerFactor({ ...base, capacitor: optimum })
  const over = powerFactor({ ...base, capacitor: optimum * 2 })
  near(before.i, 12.5)
  near(corrected.factor, 1)
  near(corrected.i, 10)
  near(over.i, before.i)
  near(over.q, -before.q)
  near(corrected.p, before.p)
  for (const fraction of [0, 0.1, 0.25, 0.5, 0.6]) {
    const event = powerSample(corrected, fraction)
    near(event.line, event.load + event.cap)
    near(event.line, Math.SQRT2 * 10 * Math.sin(2 * Math.PI * fraction))
  }
})

test('grondgolf, spectrum, RMS en THD sluiten bij lineaire som en gepulste stroom', () => {
  const base = { fundamental: 10, third: 30, fifth: 40, seventh: 0 }
  const clean = distortion({ ...base, waveform: 'sinus' })
  const sum = distortion({ ...base, waveform: 'som' })
  const pulses = distortion({ ...base, waveform: 'puls' })
  near(clean.thd, 0)
  near(sum.thd, 0.5)
  near(sum.rms, Math.sqrt(125))
  near(pulses.coefficients[0], 10)
  near(pulses.coefficients[2], 10 / (5 * Math.sin(Math.PI / 10)))
  assert.equal(pulses.sample(0), 0)
  assert.ok(pulses.sample(0.25) > 0)
  assert.ok(pulses.sample(0.75) < 0)
  const n = 4000
  const integral = Array.from({ length: n }, (_, i) => pulses.sample((i + 0.5) / n) ** 2).reduce((a, b) => a + b, 0)
  near(Math.sqrt(integral / n), pulses.rms)
})

test('de drie proeven hebben zes eigen opgaven op drie niveaus en een grafiek uit het model', () => {
  for (const id of ['faseverschil', 'arbeidsfactor', 'harmonischen']) {
    assert.equal(oefenmodules[id].questions.length, 6)
    assert.deepEqual([...new Set(oefenmodules[id].questions.map(q => q.level))], [0, 1, 2])
    const selected = modules[id]
    const parameters = defaults(selected)
    const result = selected.solve(parameters)
    assert.ok(graphData(id, parameters, result).lines.every(([, samples]) => samples.every(Number.isFinite)))
  }
})
