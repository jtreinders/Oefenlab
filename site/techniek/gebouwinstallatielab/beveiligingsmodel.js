export const devices = {
  zekering: { name: 'Smeltzekering', rated: 16, thermal: 5, magnetic: Infinity, delay: Infinity },
  automaat: { name: 'Groepsautomaat', rated: 16, thermal: 7, magnetic: 80, delay: 0.045 },
  hoofd: { name: 'Hoofdautomaat', rated: 32, thermal: 10, magnetic: 160, delay: 0.065 },
  snel: { name: 'Snelle hoofdautomaat', rated: 32, thermal: 10, magnetic: 96, delay: 0.025 }
}

export const residualLimit = 0.03
export const residualDelay = 0.035

// Genormaliseerd eerste-orde warmtemodel bij een constante effectieve stroom.
export function thermalLoad(device, amps, seconds) {
  return (amps / device.rated) ** 2 * -Math.expm1(-seconds / device.thermal)
}

export function tripTime(device, amps) {
  const ratioSquared = (amps / device.rated) ** 2
  const thermal = ratioSquared > 1 ? -device.thermal * Math.log1p(-1 / ratioSquared) : Infinity
  const magnetic = amps >= device.magnetic ? device.delay : Infinity
  return magnetic <= thermal ? { time: magnetic, mechanism: 'magnetisch' }
    : { time: thermal, mechanism: device === devices.zekering ? 'smelten' : 'thermisch' }
}

export function protectionTrial({ mode, kind = 'automaat', amps = 24, fault = 'groep',
  upstream = 'hoofd', insulation = true, earth = true, residual = true, resistance = 4600 }, seconds) {
  const isEarth = mode === 'aardlek' || mode === 'isolatie'
  const outOfGroup = mode === 'selectiviteit' && fault === 'verdeler'
  const normal = isEarth ? 4 : outOfGroup ? 0 : amps
  const leaking = isEarth && insulation && earth ? 230 / (resistance + 2) : 0
  const groupCurrent = normal + leaking
  const healthyCurrent = mode === 'selectiviteit' ? 4 : 0
  const mainCurrent = (outOfGroup ? amps : groupCurrent) + healthyCurrent
  const candidates = mode === 'overstroom'
    ? [{ id: 'groep', ...tripTime(devices[kind], groupCurrent) }]
    : [{ id: 'groep', ...tripTime(devices.automaat, groupCurrent) }]
  if (mode === 'selectiviteit') candidates.push({ id: 'hoofd', ...tripTime(devices[upstream], mainCurrent) })
  if (isEarth && residual && leaking >= residualLimit) {
    candidates.push({ id: 'aardlek', mechanism: 'verschilstroom', time: residualDelay })
  }

  const first = candidates.reduce((a, b) => a.time <= b.time ? a : b)
  const tripped = Number.isFinite(first.time) && seconds >= first.time ? first.id : null
  const heatingTime = Math.min(seconds, first.time)
  return {
    first, tripped, mainCurrent, groupCurrent, leaking,
    phase: tripped === 'groep' ? healthyCurrent : tripped ? 0 : mainCurrent,
    neutral: tripped === 'groep' ? healthyCurrent : tripped ? 0 : (outOfGroup ? amps : normal) + healthyCurrent,
    healthyCurrent: tripped === 'hoofd' ? 0 : healthyCurrent,
    earthCurrent: tripped ? 0 : leaking,
    caseVoltage: !isEarth || !insulation || tripped ? 0 : earth ? 2 * leaking : 230,
    heat: thermalLoad(devices[mode === 'overstroom' ? kind : 'automaat'], groupCurrent, heatingTime),
    mainHeat: thermalLoad(devices[upstream], mainCurrent, heatingTime),
    // Een korte didactische boogfase na het openen, los van het effectieve-stroommodel.
    arc: tripped && first.mechanism !== 'verschilstroom' ? Math.max(0, 1 - (seconds - first.time) / 0.018) : 0
  }
}
