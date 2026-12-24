export function equivalent({ v1, v2, r1, r2, load, terminal }) {
  const conductance = 1 / r1 + 1 / r2
  const resistance = 1 / conductance
  const shortCurrent = v1 / r1 + v2 / r2
  const openVoltage = shortCurrent * resistance
  const terminalVoltage = terminal === 'short' ? 0
    : terminal === 'open' ? openVoltage
      : shortCurrent / (conductance + 1 / load)
  const terminalCurrent = terminal === 'short' ? shortCurrent : terminal === 'open' ? 0 : terminalVoltage / load
  const branch1 = (v1 - terminalVoltage) / r1
  const branch2 = (v2 - terminalVoltage) / r2
  const loadPower = terminalVoltage * terminalCurrent
  return { resistance, openVoltage, shortCurrent, terminalVoltage, terminalCurrent, branch1, branch2, loadPower,
    parallelCurrent: terminalVoltage / resistance }
}
