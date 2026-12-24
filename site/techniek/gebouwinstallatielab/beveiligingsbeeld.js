import { devices, tripTime, residualLimit } from './beveiligingsmodel.js'

const label = (x, y, text, anchor = 'start') => `<text x="${x}" y="${y}" text-anchor="${anchor}">${text}</text>`
const node = (x, y) => `<circle class="terminal" cx="${x}" cy="${y}" r="4"/>`
const wire = (path, active = false, type = '') => `<path class="wire ${type}" d="${path}"/>${active ? `<path class="current ${type}" d="${path}"/>` : ''}`
function contact(x, y, open, carries, reverse = false) {
  const endY = open ? y - 19 : y
  const path = reverse ? `M${x + 25} ${endY}H${x + 24}L${x} ${y}` : `M${x} ${y}L${x + 25} ${endY}`
  return wire(path, carries && !open) + node(x, y) + node(x + 25, y)
}
const svg = (title, body, height = 270) => `<svg viewBox="0 0 640 ${height}" role="img" aria-label="${title}">${body}</svg>`

function verticalContact(x, y, open, carries) {
  return `<g transform="translate(${x} ${y}) rotate(90)">${contact(0, 0, open, carries)}</g>`
}

function selectiveCircuit(config, state) {
  const energized = state.phase > 0
  const faultOnBus = config.fault === 'verdeler'
  const firstLive = energized && !faultOnBus && state.tripped !== 'groep'
  const liveFault = faultOnBus && energized
  const normalLive = state.healthyCurrent > 0
  const group = (x, live, open, title, appliance) => `
    <rect class="panel" x="${x - 30}" y="91" width="60" height="43" rx="6"/>
    ${wire(`M${x} 61V100`, live)}
    ${verticalContact(x, 100, open, live)}
    ${wire(`M${x} 125V149`, live)}
    ${wire(`M${x} 177V196`, live)}
    <rect class="component" x="${x - 9}" y="149" width="18" height="28"/>
    ${label(x + 36, 116, title)}
    ${label(x, 230, appliance, 'middle')}
    ${node(x, 61)}${node(x, 196)}
  `
  return svg('Schema met hoofdautomaat, foutlocatie en twee afzonderlijke groepen', `
    <rect class="panel" x="18" y="46" width="53" height="165" rx="7"/>
    <rect class="panel" x="94" y="34" width="80" height="52" rx="7"/>
    ${label(134, 27, 'Hoofd', 'middle')}
    ${label(44, 104, 'Bron', 'middle')}
    <circle class="component" cx="44" cy="127" r="15"/>
    <path class="wire" d="M35 126q4 -9 9 0t9 0 M44 112V61 M44 142V196"/>
    ${wire('M44 61H122', energized)}
    ${contact(122, 61, state.tripped === 'hoofd', energized)}
    ${wire('M147 61H204', energized)}
    ${wire('M204 61H327', firstLive || normalLive)}
    ${wire('M327 61H490', normalLive)}
    ${wire('M490 196H327', normalLive)}
    ${wire('M327 196H204', firstLive || normalLive)}
    ${wire('M204 196H44', energized)}
    ${faultOnBus ? wire('M204 61V196', liveFault, 'leak') + node(204, 61) + node(204, 196) + label(179, 150, 'Fout', 'end') : ''}
    ${group(327, firstLive, state.tripped === 'groep', 'Groep 1', faultOnBus ? 'Groep zonder last' : 'Fout in groep 1')}
    ${group(490, normalLive, false, 'Groep 2', 'Gezonde last')}
  `, 255)
}

export function circuit(config, state) {
  const { mode, kind, earth, insulation, residual } = config
  if (mode === 'selectiviteit') return selectiveCircuit(config, state)
  const isEarth = mode === 'aardlek' || mode === 'isolatie'
  const hasResidual = isEarth && residual
  const live = state.phase > 0
  const groupLive = live
  const groupX = 255
  const residualX = 377
  const phaseY = 89
  const neutralY = 173
  const peY = 229
  const cabinetX = 585

  const component = (x, title, double = false) => `
    <rect class="panel" x="${x - 27}" y="42" width="79" height="${double ? 149 : 80}" rx="7"/>
    ${label(x + 12, 65, title, 'middle')}
  `

  const housing = `<rect class="case" x="499" y="103" width="105" height="57" rx="8"/>`
  let drawing = `
    ${housing}
    <rect class="panel" x="21" y="52" width="52" height="144" rx="8"/>
    ${label(47, 76, 'Bron', 'middle')}
    <circle class="component" cx="47" cy="130" r="20"/>
    <path class="wire" d="M33 131q7 -16 14 0t14 0 M47 110V89 M47 150V173"/>
    ${label(80, 80, 'L')} ${label(80, 162, 'N')}
    ${wire(`M47 ${phaseY}H${groupX}`, live)}
    ${node(47, phaseY)}
    ${component(groupX, mode === 'overstroom' && kind === 'zekering' ? 'Zekering' : 'Groep')}
    ${contact(groupX, phaseY, state.tripped === 'groep', groupLive)}
  `
  if (hasResidual) drawing += `
    ${component(residualX, 'Aardlek', true)}
    ${wire(`M${groupX + 25} ${phaseY}H${residualX}`, groupLive)}
    ${contact(residualX, phaseY, state.tripped === 'aardlek', groupLive)}
    ${contact(residualX, neutralY, state.tripped === 'aardlek', groupLive, true)}
    <path class="mechanical" d="M390 103v55"/>
  `
  drawing += `
    ${wire(`M${(hasResidual ? residualX : groupX) + 25} ${phaseY}H537V113`, groupLive)}
    ${label(560, 75, 'Toestel', 'middle')}
    <rect class="component" x="526" y="113" width="22" height="36"/>
    ${wire(`M537 149V${neutralY}H${hasResidual ? residualX + 25 : 47}`, groupLive)}
    ${hasResidual ? wire(`M${residualX} ${neutralY}H47`, live) : ''}
    ${node(47, neutralY)}
  `
  if (isEarth) drawing += `
    ${wire(`M${earth ? cabinetX : cabinetX - 25} ${peY}H47V${neutralY}`, state.earthCurrent > 0, 'earth')}
    ${wire(`M${cabinetX} 160V${earth ? peY : peY - 16}`, state.earthCurrent > 0, 'earth')}
    ${node(cabinetX, 160)}
    ${label(80, 252, 'PE')}
    ${insulation ? `
      ${wire(`M537 ${phaseY}H${cabinetX}V103`, state.earthCurrent > 0, 'leak')}
      ${wire(`M${cabinetX} 103H604V160H${cabinetX}`, state.earthCurrent > 0, 'leak')}
      ${node(537, phaseY)}${node(cabinetX, 103)}
      ${label(569, 213, 'Kast', 'end')}
    ` : ''}
  `
  // De behuizing ligt achter de twee geïsoleerde toesteldraden.
  return svg('Schema met bron, fase, nul en gekozen beveiligingen', drawing)
}

function windings(x, y, count, step, size) {
  return Array.from({ length: count }, (_, n) =>
    `M${x + step * n} ${y}q${step} -${size} ${step} 0q-${step} ${size} -${step} 0`).join(' ')
}

function fuse(state, exploded) {
  const heat = Math.min(1, state.heat)
  const left = exploded ? 307 : 325
  const right = exploded ? 353 : 325
  const track = `M148 138H${left - 40}l14 -6h12l14 6`
  const tail = `l14 6h12l14 -6H500`
  const bridge = exploded ? `${track} M${right} 138${tail}` : `${track}${tail}`
  const burnt = `rgb(${Math.round(150 + 90 * heat)} ${Math.round(104 - 65 * heat)} 29)`
  return svg('Doorsnede smeltzekering met keramiek, zandvulling en smeltelement', `
    <defs><pattern id="zand" width="10" height="11" patternUnits="userSpaceOnUse"><rect width="10" height="11" fill="#f2e8ce"/><circle cx="3" cy="4" r="1" fill="#c1a980"/><circle cx="8" cy="9" r="0.8" fill="#c1a980"/></pattern></defs>
    <rect class="fuse-shell" x="104" y="84" width="440" height="109" rx="19"/>
    <rect x="141" y="104" width="366" height="68" rx="7" fill="url(#zand)" stroke="#a59066"/>
    <rect class="metal" x="83" y="92" width="65" height="93" rx="9"/>
    <rect class="metal" x="500" y="92" width="65" height="93" rx="9"/>
    <path d="${bridge}" stroke="${burnt}" stroke-width="8" fill="none" stroke-linecap="round"/>
    ${!exploded && state.phase > 0 ? `<path class="current" d="${bridge}"/>` : ''}
    ${state.arc > 0 ? `<path class="arc" opacity="${state.arc}" d="M307 138q10 -22 22 0t24 0"/>` : ''}
    ${label(325, 59, 'Keramische mantel', 'middle')}
    ${label(195, 223, 'Zandvulling', 'middle')}
    ${label(403, 223, exploded ? 'Gesmolten brug' : 'Smeltelement', 'middle')}
  `, 245)
}

function breaker(state, main, device) {
  const id = main ? 'hoofd' : 'groep'
  const heat = Math.min(1, main ? state.mainHeat : state.heat)
  const amps = main ? state.mainCurrent : state.groupCurrent
  const open = state.tripped === id
  const magnetic = open && state.first.mechanism === 'magnetisch'
  const field = state.phase && amps >= device.magnetic
  const bend = 17 * heat
  const contactTip = open ? 104 : 135
  const drive = magnetic ? -17 : field ? -7 : 0
  const bimetal = `M317 188Q364 188 ${395 - bend} ${158 - bend / 2}`
  const coil = Array.from({ length: 8 }, () => 'q-9 -28 4 -28q13 0 4 28').join(' ')
  const leftWire = 'M95 135H235'
  const rightWire = `M${395 - bend} ${158 - bend / 2}L428 159L441 136${coil}L518 188H540`
  const currentOn = state.phase > 0 && amps > 0 && !open
  return svg('Automaatdoorsnede met bimetaal, spoel, vergrendeling, contacten en vlamboogkamer', `
    <rect class="enclosure" x="49" y="30" width="542" height="225" rx="15"/>
    <rect class="metal" x="66" y="100" width="52" height="61" rx="6"/>
    <rect class="metal" x="510" y="160" width="62" height="56" rx="6"/>
    ${wire(leftWire, currentOn)}
    <path class="bimetal" d="${bimetal}" style="stroke:rgb(${Math.round(127 + 105 * heat)} ${Math.round(118 - 61 * heat)} 64)"/>
    ${wire(`M235 ${contactTip}L283 160`, currentOn)}
    ${wire('M283 160L317 188', currentOn)}
    ${currentOn ? `<path class="current" d="${bimetal}"/>` : ''}
    ${node(235, 135)}${node(283, 160)}
    <g class="chamber">${Array.from({ length: 6 }, (_, index) => `<path d="M166 ${70 + 7 * index}h45l15 5-15 4h-45z"/>`).join('')}</g>
    ${state.arc > 0 && open ? `<path class="arc" opacity="${state.arc}" d="M235 135Q194 104 212 99L235 104"/>` : ''}
    <rect class="core" x="446" y="105" width="58" height="61" rx="8"/>
    <path class="winding" d="${rightWire}"/>
    ${currentOn ? `<path class="current" d="${rightWire}"/>` : ''}
    <rect class="metal" x="428" y="128" width="70" height="16" rx="4" transform="translate(${drive})"/>
    ${field ? '<ellipse class="flux" cx="474" cy="136" rx="45" ry="38"/>' : ''}
    <path class="mechanical" d="M283 151L326 ${open ? 91 : 108}H371L409 137"/>
    <path class="spring" d="M326 58l-8 7 15 6-15 6 15 6-7 8v17"/>
    <path class="latch" d="M370 108l26 ${open ? -17 : 13}l-1 13-27 -12z"/>
    ${label(82, 50, 'Vlamboogkamer')}
    ${label(282, 50, 'Veer en vergrendeling')}
    ${label(179, 183, 'Contacten')}
    ${label(316, 224, 'Bimetaal')}
    ${label(441, 87, 'Magneetspoel')}
  `)
}

function rcd(state) {
  const active = state.phase > 0 && state.leaking > 0
  const open = state.tripped === 'aardlek'
  const fieldColor = active ? '#713ba4' : '#68768b'
  return svg('Aardlekschakelaar met somstroomtransformator, detectiewikkeling en gekoppelde contacten', `
    <rect class="enclosure" x="45" y="35" width="550" height="219" rx="16"/>
    <ellipse class="core" cx="273" cy="137" rx="64" ry="78"/>
    <ellipse class="aperture" cx="273" cy="137" rx="36" ry="50"/>
    ${wire('M67 111H410', state.phase > 0)}
    ${wire('M410 154H67', state.neutral > 0)}
    ${contact(410, 111, open, state.phase > 0)}
    ${contact(410, 154, open, state.neutral > 0, true)}
    ${wire('M435 111H572', state.phase > 0)}
    ${wire('M572 154H435', state.neutral > 0)}
    <path class="mechanical" d="M420 118V147 M420 160v46H365"/>
    <path class="winding" d="${windings(222, 189, 7, 9, 21)}"/>
    <path class="sense" d="M222 189v24h88 M285 189v10h25" style="stroke:${fieldColor}"/>
    <rect class="latch" x="310" y="190" width="55" height="34" rx="6" transform="rotate(${open ? -15 : 0} 365 206)"/>
    ${active ? `<path class="flux" d="M273 73a51 64 0 1 1 -21 5"/><path class="flux-head" d="m248 69 14 2-7 12z"/>` : ''}
    ${label(58, 97, 'Fase')}
    ${label(58, 177, 'Nul')}
    ${label(368, 61, 'Gekoppelde contacten')}
    ${label(100, 239, 'Detectiewikkeling')}
    ${label(372, 239, 'Ontgrendeling')}
    ${label(273, 53, 'Somstroomkern', 'middle')}
  `)
}

export function detailView(which, config, state) {
  if (which === 'aardlek') return rcd(state)
  if (which === 'isolatie') {
    const voltage = state.caseVoltage
    const damage = config.insulation
    return svg('Doorsnede van de isolatie bij de metalen kast en de PE-verbinding', `
      <path class="metal" d="M118 160H538V206H118Z"/>
      <path class="insulation" d="M89 118H${damage ? 339 : 553}"/>
      ${wire(damage ? 'M89 118H339L365 160H481V205' : 'M89 118H553', damage && state.earthCurrent > 0, 'leak')}
      ${damage ? '<path class="arc" d="m327 100 8 13-10 10 18 2"/>' : ''}
      ${wire(config.earth ? 'M481 205V229H557' : 'M481 205V213 M481 229H557', state.earthCurrent > 0, 'earth')}
      ${node(481, 205)}
      ${label(92, 83, 'Fasegeleider met isolatie')}
      ${label(349, 97, damage ? 'Beschadiging' : 'Isolatie intact')}
      ${label(130, 191, `Metalen kast · ${voltage.toLocaleString('nl-NL', { maximumFractionDigits: 2 })} V`)}
      ${label(560, 235, 'PE')}
    `, 255)
  }
  if (config.mode === 'overstroom' && config.kind === 'zekering') return fuse(state, state.tripped === 'groep')
  return breaker(state, which === 'hoofd', devices[which === 'hoofd' ? config.upstream : 'automaat'])
}

export function curveView(config, state) {
  const x = amps => 60 + Math.log10(amps / 15) / Math.log10(20) * 535
  const y = time => 186 - Math.log10(time / 0.01) / 4 * 154
  const path = device => {
    const points = Array.from({ length: 180 }, (_, n) => 15 * 20 ** (n / 179))
    if (device.magnetic < 300) points.push(device.magnetic * (1 - 1e-8), device.magnetic)
    return points.sort((a, b) => a - b).flatMap(amps => {
      const { time } = tripTime(device, amps)
      return time > 100 ? [] : [[x(amps), y(time)]]
    }).map(([px, py], n) => `${n ? 'L' : 'M'}${px} ${py}`).join(' ')
  }
  const mainTime = tripTime(devices[config.upstream], state.mainCurrent).time
  const groupTime = tripTime(devices.automaat, state.groupCurrent).time
  const marker = (amps, time, cls) => time <= 100 ? `<circle class="${cls}" cx="${x(amps)}" cy="${y(time)}" r="6"/>` : ''
  return svg('Logaritmische grafiek met voorbeeldcurven van hoofd- en groepsautomaat', `
    ${[20, 40, 80, 160, 300].map(a => `<path class="gridline" d="M${x(a)} 32V186"/>${label(x(a), 205, a, 'middle')}`).join('')}
    ${[0.01, 0.1, 1, 10, 100].map(t => `<path class="gridline" d="M60 ${y(t)}H595"/>${label(53, y(t) + 5, t.toLocaleString('nl-NL'), 'end')}`).join('')}
    ${label(60, 21, 'Tijd (s)')}
    ${label(595, 225, 'Stroom (A)', 'end')}
    <path class="graph-group" d="${path(devices.automaat)}"/>
    <path class="graph-main" d="${path(devices[config.upstream])}"/>
    ${marker(state.groupCurrent, groupTime, 'graph-group')}
    ${marker(state.mainCurrent, mainTime, 'graph-main')}
    ${label(60, 249, 'Blauw: groep · Oranje streep: hoofd')}
  `, 266)
}

export function detailCaption(which, config, state) {
  if (which === 'isolatie') return state.caseVoltage > 0 && !config.earth
    ? 'De kast is verbonden met fase. Zonder gesloten retourpad meet het model geen foutstroom.'
    : 'De beschermingsleiding heeft een eigen retourpad naar de bron. Zij passeert de somstroomkern buitenom.'
  if (which === 'aardlek') return state.tripped === 'aardlek'
    ? 'De ontgrendeling opende beide contacten. Nu is de stroom nul.'
    : state.earthCurrent >= residualLimit
      ? 'De stromen verschillen voldoende voor afschakeling in dit model. De detectiewikkeling geeft een signaal.'
      : 'De verschilstroom ligt onder de gekozen grens. Zonder verschil heffen de velden elkaar op.'
  if (config.mode === 'overstroom' && config.kind === 'zekering') return state.tripped
    ? 'Het smeltelement is onderbroken. De zandvulling helpt de vlamboog doven.'
    : 'De smalle brug wordt warm door de stroom. De kleur geeft de relatieve verwarming weer.'
  return state.tripped === (which === 'hoofd' ? 'hoofd' : 'groep')
    ? `De ${state.first.mechanism === 'magnetisch' ? 'magneetspoel' : 'bimetaalstrook'} heeft de vergrendeling gelost. Het veermechanisme houdt het contact open.`
    : 'Het bimetaal buigt bij opwarming. Hoge overstroom kan de plunjer van de magneetspoel direct in beweging zetten.'
}
