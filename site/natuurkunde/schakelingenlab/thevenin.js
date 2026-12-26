import { equivalent } from './thevenin-model.js'

const $ = id => document.getElementById(id)
const tabs = [...document.querySelectorAll('[data-tab]')]
const defaults = { v1: 12, v2: 6, r1: 100, r2: 100, load: 100, terminal: 'load', type: 'thevenin' }
const storageKey = 'schakelingenlab_equivalent_v1'
let config = { ...defaults }
let practice = { item: 0, choice: null, checked: false, score: 0 }
try {
  const saved = JSON.parse(localStorage.getItem(storageKey))
  if (saved) {
    config = { ...config, ...saved.config }
    practice = { ...practice, ...saved.practice }
  }
} catch {}
let mode = 'vrij'
let lesson = 0

const steps = [
  ['Meet de openklemspanning', 'Haal de belasting weg. De virtuele voltmeter geeft U₀. Kijk ook naar de twee brontakken. Daar kan stroom blijven lopen.', { terminal: 'open' }],
  ['Meet de virtuele kortsluitstroom', 'Sluit A en B in de simulatie kort. De klemspanning is nul. De kortsluitstroom Iₖ is de som van de stromen die uit de oorspronkelijke bronnen komen.', { terminal: 'short' }],
  ['Bereken de equivalente weerstand', 'De helling van de lijn heeft grootte Rₑ = U₀ / Iₖ. Zet de ideale spanningsbronnen op nul en je ziet twee weerstanden parallel. Dat geeft dezelfde Rₑ.', { terminal: 'open', type: 'norton' }],
  ['Sluit dezelfde belasting aan', 'Vergelijk U en I aan de klemmen. Zowel Thévenin als Norton volgt dezelfde rechte U = U₀ − Rₑ × I. Het aangesloten toestel werkt dus in hetzelfde punt.', { terminal: 'load' }]
]
const questions = [
  ['vmbo', 'Welke letters zijn de aansluitklemmen voor de belasting?', 'A en B', 'R en I', 'V1 en V2', 'De twee klemmen scheiden het netwerk en de externe belasting.'],
  ['havo/vwo', 'Welke stroom is nul bij open uitgang?', 'De stroom naar de belasting', 'Elke stroom in het oorspronkelijke netwerk', 'De bronstroom van Norton', 'Binnen het netwerk kan nog steeds een gesloten lus bestaan.'],
  ['mbo', 'Bij 9 V openklemspanning en 180 mA kortsluitstroom, hoe groot is Rₑ?', '50 Ω', '0,05 Ω', '1620 Ω', 'Zet 180 mA om naar 0,18 A. Deel 9 V door 0,18 A.'],
  ['mbo', 'Welke aansluiting hoort bij het Norton-equivalent?', 'Stroombron met parallelweerstand', 'Spanningsbron met parallelweerstand', 'Stroombron met serieweerstand', 'Bij Norton verdeelt de bronstroom zich tussen de interne parallelweerstand en de belasting.'],
  ['hbo', 'Een Thévenin-bron is 9 V met 50 Ω in serie. Bereken U bij een belasting van 100 Ω.', '6 V', '3 V', '9 V', 'De stroom is 9 / 150 A = 60 mA. Over 100 Ω staat dan 6 V.'],
  ['hbo', 'Wat betekent de helling ΔU/ΔI van de karakteristiek?', '−Rₑ', 'Iₖ', '1/Rₑ', 'Bij elke ampère extra belastingsstroom daalt U met Rₑ volt.']
]

function save() {
  try { localStorage.setItem(storageKey, JSON.stringify({ config, practice })) } catch {}
}
const num = value => value.toLocaleString('nl-NL', { maximumFractionDigits: 3 }).replace(/\./g,'\u00a0')
const ma = value => num(value * 1000) + ' mA'
const text = (x, y, value, position = 'middle') => `<text x="${x}" y="${y}" text-anchor="${position}">${value}</text>`
const node = (x, y) => `<circle class="junction" cx="${x}" cy="${y}" r="3.5"/>`
const port = (x, y) => `<circle class="port" cx="${x}" cy="${y}" r="4"/>`
const line = points => `<polyline class="conductor" points="${points.map(point => point.join(',')).join(' ')}"/>`
const arrow = (x, y, down) => `<path class="flow" d="M${x} ${y - 7}v14 M${x - 5} ${y + (down ? 2 : -2)}l5 ${down ? 5 : -5} 5 ${down ? -5 : 5}"/>`
const arrowIf = (x, y, current) => Math.abs(current) > 1e-10 ? arrow(x, y, current > 0) : ''
const svg = (title, drawing, viewBox = '0 0 310 224') => `<svg role="img" aria-label="${title}" viewBox="${viewBox}">${drawing}</svg>`
const resistor = (x, y) => `<rect class="component" x="${x - 8}" y="${y - 18}" width="16" height="36"/>`
const source = (x, current) => `<circle class="component" cx="${x}" cy="147" r="15"/>${current ? arrow(x, 147, false) : text(x, 152, '+')}`
const figure = (title, picture) => `<figure><figcaption>${title}</figcaption>${picture}</figure>`

function exterior(active, result) {
  const ends = [[259, 42], [259, 185]]
  const { terminal, load } = active
  let branch = ''
  if (terminal === 'load') branch = line([ends[0], [259, 91]]) + resistor(259, 109) + line([[259, 127], ends[1]])
    + text(248, 113, num(load) + ' Ω', 'end')
  if (terminal === 'short') branch = line(ends)
  if (terminal === 'open') branch = line([ends[0], [259, 91], [275, 114]]) + line([[259, 127], ends[1]]) + port(259, 127)
  return branch + port(...ends[0]) + port(...ends[1]) + text(279, 47, 'A') + text(279, 190, 'B')
    + arrowIf(259, 70, result.terminalCurrent) + text(259, 214, ma(result.terminalCurrent))
}

function drawNetwork(active, result, variant) {
  const outer = line([[57, 42], [259, 42]]) + line([[57, 185], [259, 185]])
  const voltageBranch = (x, resistance, voltage, current) =>
    line([[x, 42], [x, 60]]) + resistor(x, 78) + line([[x, 96], [x, 132]]) + source(x, false)
    + line([[x, 162], [x, 185]]) + arrowIf(x, 112, -current)
    + text(x + 13, 83, num(resistance) + ' Ω', 'start')
    + text(x + 20, 152, num(voltage) + ' V', 'start')
    + text(x, 214, ma(current))
  let inner
  if (variant === 'origineel') {
    inner = voltageBranch(57, active.r1, active.v1, result.branch1)
      + voltageBranch(150, active.r2, active.v2, result.branch2) + node(150, 42) + node(150, 185)
  } else if (variant === 'thevenin') {
    inner = voltageBranch(57, result.resistance, result.openVoltage, result.terminalCurrent)
  } else {
    inner = line([[57, 42], [57, 132]]) + source(57, true) + line([[57, 162], [57, 185]])
      + text(57, 214, ma(result.shortCurrent))
      + line([[150, 42], [150, 78]]) + resistor(150, 96) + line([[150, 114], [150, 185]])
      + arrowIf(150, 136, result.parallelCurrent) + text(163, 101, num(result.resistance) + ' Ω', 'start')
      + node(150, 42) + node(150, 185) + text(150, 214, ma(result.parallelCurrent))
  }
  return svg(variant, outer + inner + exterior(active, result))
}

function graph(result) {
  const uMax = result.openVoltage || 1
  const iMax = result.shortCurrent || 0.001
  const workX = 53 + 295 * result.terminalCurrent / iMax
  const workY = 151 - 117 * result.terminalVoltage / uMax
  const ticks = [0, 0.5, 1].map(f => {
    const x = 53 + f * 295
    const y = 151 - f * 117
    return `<path class="gridline" d="M${x} 34v117 M53 ${y}h295"/>`
      + text(x, 172, num(iMax * f * 1000)) + text(47, y + 5, num(uMax * f), 'end')
  }).join('')
  return svg('Gemeenschappelijke spanning-stroomlijn met huidig werkpunt', ticks
    + `<path class="flow" d="M53 ${result.openVoltage ? 34 : 151}L348 151"/><circle fill="#ac4a15" cx="${workX}" cy="${workY}" r="5"/>`
    + text(53, 20, 'U (V)', 'start') + text(348, 195, 'I (mA)', 'end'), '0 0 385 206')
}

function activeConfig() {
  return mode === 'uitleg' ? { ...defaults, ...steps[lesson][2] } : config
}

function renderPicture() {
  if (mode === 'oefenen') return
  const active = activeConfig()
  const result = equivalent(active)
  const title = active.type === 'thevenin' ? 'Thévenin' : 'Norton'
  $('schemata').innerHTML = figure('Oorspronkelijk netwerk', drawNetwork(active, result, 'origineel'))
    + figure(title, drawNetwork(active, result, active.type))
  $('waarden').innerHTML = `<strong>Beide schakelingen</strong> · U = ${num(result.terminalVoltage)} V · I = ${ma(result.terminalCurrent)} · P = ${num(result.loadPower)} W
    <br>U₀ = ${num(result.openVoltage)} V · Iₖ = ${ma(result.shortCurrent)} · Rₑ = ${num(result.resistance)} Ω`
  $('grafiek').innerHTML = graph(result)
}

const range = (id, name, min, max, step, unit) => `<label class="control">${name}<output id="out-${id}">${num(config[id])} ${unit}</output>
  <input type="range" min="${min}" max="${max}" step="${step}" value="${config[id]}" data-value="${id}" data-unit="${unit}"></label>`
function free() {
  const buttons = [['open', 'Open klemmen'], ['short', 'Virtuele kortsluiting'], ['load', 'Belasting']].map(([value, name]) =>
    `<button class="btn sec" type="button" data-terminal="${value}" aria-pressed="${config.terminal === value}">${name}</button>`).join('')
  return `<section class="card"><h2>Vergelijk de uitgangen</h2>
    <div class="choices" role="group" aria-label="Verbinding tussen A en B">${buttons}</div>
    <label for="equivalent-type">Vervangingsschema</label>
    <select id="equivalent-type"><option value="thevenin" ${config.type === 'thevenin' ? 'selected' : ''}>Thévenin</option>
      <option value="norton" ${config.type === 'norton' ? 'selected' : ''}>Norton</option></select>
    ${range('v1', 'Spanning bron 1', 0, 24, 1, 'V')}
    ${range('v2', 'Spanning bron 2', 0, 24, 1, 'V')}
    ${range('r1', 'Weerstand tak 1', 20, 240, 10, 'Ω')}
    ${range('r2', 'Weerstand tak 2', 20, 240, 10, 'Ω')}
    ${range('load', 'Belasting', 10, 300, 10, 'Ω')}
    <details class="help"><summary aria-label="Hulp">?</summary><p>Kies eerst Open klemmen. Vergelijk daarna de spanning en stroom bij een aangesloten belasting.</p></details>
  </section>`
}

function explain() {
  const [title, body] = steps[lesson]
  return `<section class="card"><p>Stap ${lesson + 1} van ${steps.length}</p><h2>${title}</h2><p>${body}</p>
    <div class="choices"><button class="btn sec" type="button" data-step="-1" ${lesson === 0 ? 'disabled' : ''}>Vorige</button>
    <button class="btn" type="button" data-step="1" ${lesson === steps.length - 1 ? 'disabled' : ''}>Volgende</button></div></section>`
}

function question() {
  if (practice.item === questions.length) return `<section class="card"><h2>Ronde klaar</h2><p>${practice.score} van de ${questions.length} goed.</p><button class="btn" type="button" data-next>Opnieuw</button></section>`
  const [level, prompt, a, b, c, explanation] = questions[practice.item]
  const choices = [a, b, c]
  return `<section class="card"><h2>Vraag ${practice.item + 1} van ${questions.length}</h2><p>Niveau ${level}</p>
    <fieldset><legend>${prompt}</legend>${[0, 1, 2].map(n => (n + practice.item) % 3).map(index =>
      `<label class="answer"><input type="radio" name="answer" value="${index}" ${practice.choice === index ? 'checked' : ''} ${practice.checked ? 'disabled' : ''}> ${choices[index]}</label>`).join('')}</fieldset>
    <div class="choices"><button class="btn" type="button" data-check ${practice.choice === null || practice.checked ? 'disabled' : ''}>Controleer</button>
    <button class="btn sec" type="button" data-next ${practice.checked ? '' : 'disabled'}>Volgende</button></div>
    <p role="status">${practice.checked ? `<strong>${practice.choice === 0 ? '✓ Goed.' : '✗ Nog niet goed.'}</strong> ${explanation}` : ''}</p>
    <details class="help"><summary>Hint</summary><p>Bedenk welke spanning of stroom je aan de twee uitgangsklemmen meet. Bekijk zo nodig de voorbeelden in Uitleg.</p></details></section>`
}

function render() {
  for (const button of tabs) {
    const active = button.dataset.tab === mode
    button.tabIndex = active ? 0 : -1
    button.setAttribute('aria-selected', String(active))
  }
  $('werkblad').setAttribute('aria-labelledby', 'tab-' + mode)
  $('viewer').hidden = mode === 'oefenen'
  $('werkblad').innerHTML = mode === 'vrij' ? free() : mode === 'uitleg' ? explain() : question()
  renderPicture()
}

$('werkblad').addEventListener('input', ({ target }) => {
  const key = target.dataset.value
  if (key) {
    config[key] = Number(target.value)
    $('out-' + key).value = num(config[key]) + ' ' + target.dataset.unit
    renderPicture()
  } else if (target.id === 'equivalent-type') {
    config.type = target.value
    renderPicture()
  } else if (target.name === 'answer') {
    practice.choice = Number(target.value)
    $('werkblad').querySelector('[data-check]').disabled = false
  }
  save()
})
$('werkblad').addEventListener('click', ({ target }) => {
  if (target.dataset.terminal) {
    config.terminal = target.dataset.terminal
    for (const button of $('werkblad').querySelectorAll('[data-terminal]')) {
      button.setAttribute('aria-pressed', String(button === target))
    }
    save()
    renderPicture()
    return
  }
  if (target.dataset.step) {
    lesson += Number(target.dataset.step)
    render()
    const next = $('werkblad').querySelector(`[data-step="${target.dataset.step}"]:enabled`) ?? $('werkblad').querySelector('[data-step]:enabled')
    next.focus()
  }
  if (target.hasAttribute('data-check')) {
    practice.checked = true
    if (practice.choice === 0) practice.score++
    save()
    render()
    $('werkblad').querySelector('[data-next]').focus()
  }
  if (target.hasAttribute('data-next')) {
    practice = practice.item === questions.length ? { item: 0, choice: null, checked: false, score: 0 }
      : { ...practice, item: practice.item + 1, choice: null, checked: false }
    save()
    render()
    $('werkblad').querySelector('input, button').focus()
  }
})
function fromHash() {
  const active = location.hash.slice(1)
  mode = tabs.some(button => button.dataset.tab === active) ? active : 'vrij'
  render()
}
for (const [index, button] of tabs.entries()) {
  button.addEventListener('click', () => {
    mode = button.dataset.tab
    history.replaceState(null, '', '#' + mode)
    render()
  })
  button.addEventListener('keydown', event => {
    const next = { ArrowRight: tabs[(index + 1) % 3], ArrowLeft: tabs[(index + 2) % 3], Home: tabs[0], End: tabs[2] }[event.key]
    if (!next) return
    event.preventDefault()
    next.click()
    next.focus()
  })
}
addEventListener('hashchange', fromHash)
fromHash()
