import { test } from 'node:test'
import assert from 'node:assert/strict'
import { devices, thermalLoad, tripTime, protectionTrial } from '../../site/techniek/gebouwinstallatielab/beveiligingsmodel.js'

test('overbelasting schakelt thermisch uit bij exact één genormaliseerde warmte-eenheid', () => {
  const device = devices.automaat
  const trip = tripTime(device, 24)
  assert.equal(trip.mechanism, 'thermisch')
  assert.ok(Math.abs(trip.time - 7 * Math.log(9 / 5)) < 1e-12)
  assert.ok(Math.abs(thermalLoad(device, 24, trip.time) - 1) < 1e-12)
  assert.equal(tripTime(device, 16).time, Infinity)
})

test('bij 120 A opent de magneet vóór de thermische grens; smelten heeft eigen curve', () => {
  assert.deepEqual(tripTime(devices.automaat, 120), { time: 0.045, mechanism: 'magnetisch' })
  assert.equal(tripTime(devices.zekering, 120).mechanism, 'smelten')
  assert.ok(tripTime(devices.zekering, 120).time > 0.045)
})

test('vóór uitschakeling is fase gelijk aan nul plus lekstroom; na uitschakeling nulstroom', () => {
  const config = { mode: 'aardlek', resistance: 4600 }
  const state = protectionTrial(config, 0)
  assert.ok(Math.abs(state.phase - state.neutral - state.earthCurrent) < 1e-12)
  assert.ok(Math.abs(state.earthCurrent - 230 / 4602) < 1e-12)
  assert.equal(protectionTrial(config, 0.034).tripped, null)
  const tripped = protectionTrial(config, 0.035)
  assert.equal(tripped.tripped, 'aardlek')
  assert.deepEqual([tripped.phase, tripped.neutral, tripped.earthCurrent], [0, 0, 0])
})

test('normaal, onder drempel en onderbroken PE geven verschillende meetbeelden', () => {
  const normal = protectionTrial({ mode: 'aardlek', insulation: false }, 10)
  const small = protectionTrial({ mode: 'aardlek', resistance: 15000 }, 10)
  const broken = protectionTrial({ mode: 'isolatie', earth: false }, 10)
  assert.equal(normal.phase, normal.neutral)
  assert.ok(small.earthCurrent > 0 && small.earthCurrent < 0.03)
  assert.equal(small.tripped, null)
  assert.equal(broken.phase, broken.neutral)
  assert.equal(broken.caseVoltage, 230)
})

test('lage foutweerstand met PE en zonder aardlek schakelt de automaat magnetisch uit', () => {
  const config = { mode: 'isolatie', resistance: 0.5, residual: false }
  const state = protectionTrial(config, 0)
  assert.equal(state.earthCurrent, 92)
  assert.equal(state.caseVoltage, 184)
  assert.equal(state.phase, 96)
  assert.equal(protectionTrial(config, 0.045).tripped, 'groep')
})

test('selectiviteit verandert met de karakteristiek en met de foutlocatie', () => {
  const config = { mode: 'selectiviteit', amps: 120 }
  const selective = protectionTrial(config, 2)
  assert.equal(selective.tripped, 'groep')
  assert.equal(selective.phase, 4)
  assert.equal(selective.healthyCurrent, 4)
  assert.equal(protectionTrial({ ...config, upstream: 'snel' }, 2).tripped, 'hoofd')
  const bus = protectionTrial({ ...config, fault: 'verdeler' }, 2)
  assert.equal(bus.tripped, 'hoofd')
  assert.equal(bus.groupCurrent, 0)
})

test('de getekende route gebruikt de actieve draden en open contacten verbreken de stroom', async () => {
  const { circuit } = await import('../../site/techniek/gebouwinstallatielab/beveiligingsbeeld.js')
  const config = { mode: 'aardlek', residual: true, earth: true, insulation: true }
  const before = circuit(config, protectionTrial(config, 0))
  assert.match(before, /class="current earth"/)
  assert.match(before, /L402 89/)
  const after = circuit(config, protectionTrial(config, 0.04))
  assert.doesNotMatch(after, /class="current/)
  assert.match(after, /L402 70/)
})
