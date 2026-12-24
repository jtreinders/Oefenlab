import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { runInNewContext } from 'node:vm'
import { equivalent } from '../../site/natuurkunde/schakelingenlab/thevenin-model.js'

const near = (a, b) => assert.ok(Math.abs(a - b) < 1e-10, `${a} ≠ ${b}`)
const base = { v1: 12, v2: 6, r1: 100, r2: 100, load: 100 }

test('Thévenin en Norton geven dezelfde uitgang in open, kortgesloten en belast bedrijf', () => {
  for (const terminal of ['open', 'short', 'load']) {
    const s = equivalent({ ...base, terminal })
    near(s.openVoltage, 9)
    near(s.shortCurrent, 0.18)
    near(s.resistance, 50)
    near(s.openVoltage - s.resistance * s.terminalCurrent, s.terminalVoltage)
    near(s.shortCurrent - s.parallelCurrent, s.terminalCurrent)
    near(s.branch1 + s.branch2, s.terminalCurrent)
    near(12 * s.branch1 + 6 * s.branch2, 100 * (s.branch1 ** 2 + s.branch2 ** 2) + s.loadPower)
  }
  const load = equivalent({ ...base, terminal: 'load' })
  near(load.terminalVoltage, 6)
  near(load.terminalCurrent, 0.06)
  assert.equal(equivalent({ ...base, terminal: 'short' }).terminalVoltage, 0)
})

test('bij open klemmen kan een bron vermogen opnemen; twee nulbronnen zijn rekenbaar', () => {
  const s = equivalent({ ...base, terminal: 'open' })
  near(s.branch1, 0.03)
  near(s.branch2, -0.03)
  const zero = equivalent({ ...base, v1: 0, v2: 0, terminal: 'load' })
  assert.equal(zero.terminalVoltage, 0)
  assert.equal(zero.terminalCurrent, 0)
  assert.equal(zero.resistance, 50)
})

const core = readFileSync(new URL('../schakelingenlab/b_core.js', import.meta.url), 'utf8')
function inspectNetwork(setup) {
  return runInNewContext(core + `
    const circuitExample = ${setup};
    const solver = new AuditedMNA(circuitExample.count, circuitExample.variables);
    circuitExample.parts.forEach(part => solver.stampPart(part));
    const data = nodeBalance(solver.parts, solver.solve(), circuitExample.count, 0);
    [data, firstMesh(data.edges, data.sums)];
  `)
}

test('de MNA-stempels tonen in- en uitgaande stromen zowel bij een bron als bij vertakkingen', () => {
  const [data, loop] = inspectNetwork(`{
    count: 3, variables: 1,
    parts: [
      { _n: [2, 0], _k: 0, stamp: (s, n, k) => s.V(n[1], n[0], k, 12, 0) },
      { _n: [0, 1], stamp: (s, n) => s.G(...n, 0.1) },
      { _n: [1, 2], stamp: (s, n) => s.G(...n, 0.1) },
      { _n: [1, 2], stamp: (s, n) => s.G(...n, 0.1) },
      { _n: [2], stamp: s => s.add(2, 2, 1) },
    ]
  }`)
  near(data.sums[0].volts, 12)
  near(data.sums[1].volts, 4)
  near(data.sums[1].currents[0].amps, -0.8)
  near(data.sums[1].currents[1].amps, 0.4)
  near(data.sums[1].currents[2].amps, 0.4)
  for (const node of data.sums) near(node.residual, 0)
  assert.equal(loop.length, 3)
  near(loop.reduce((sum, branch) => sum + branch.volts, 0), 0)
})

test('een stroombron telt met de juiste tekens; een open schakelaar vormt geen gesloten lus', () => {
  const [data, loop] = inspectNetwork(`{
    count: 2, variables: 0,
    parts: [
      { _n: [1, 0], stamp: (s, n) => s.I(...n, 0.2) },
      { _n: [0, 1], stamp: (s, n) => s.G(...n, 0.1) },
      { _n: [0, 1], stamp: () => {} },
      { _n: [1], stamp: s => s.add(1, 1, 1) },
    ]
  }`)
  near(data.sums[0].volts, 2)
  near(data.sums[0].currents[0].amps, -0.2)
  near(data.sums[0].currents[1].amps, 0.2)
  assert.equal(data.sums[0].currents.length, 2)
  assert.equal(loop.length, 0)
})
