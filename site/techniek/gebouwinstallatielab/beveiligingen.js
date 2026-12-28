import { devices, protectionTrial, tripTime } from './beveiligingsmodel.js'
import { circuit, detailView, curveView, detailCaption } from './beveiligingsbeeld.js'
import { lessons } from './beveiligingslessen.js'
import '../../gedeeld/uitleghulp.js'
import { HULP } from './uitleghulp.js'

const $ = id => document.getElementById(id)
const tabs = [...document.querySelectorAll('[data-tab]')]
const works = tabs.map(button => button.dataset.tab)
const format = (number, digits = 2) => number.toLocaleString('nl-NL', { maximumFractionDigits: digits })
const defaults = { kind: 'automaat', amps: 24, fault: 'groep', upstream: 'hoofd', insulation: true, earth: true, residual: true, resistance: 4600 }
const details = {
  overstroom: [['groep', 'Beveiligingsdetail']],
  aardlek: [['aardlek', 'Aardlekschakelaar'], ['isolatie', 'Kast en PE']],
  isolatie: [['isolatie', 'Kast en PE'], ['aardlek', 'Aardlekschakelaar'], ['groep', 'Groepsautomaat']],
  selectiviteit: [['groep', 'Groepsautomaat'], ['hoofd', 'Hoofdautomaat']]
}
const deviceNames = { groep: 'Groepsbeveiliging', hoofd: 'Hoofdbeveiliging', aardlek: 'Aardlekschakelaar' }
const reduced = matchMedia('(prefers-reduced-motion: reduce)')
const storageKey = 'gebouwinstallaties_beveiliging_v1'
let saved = {}
try { saved = JSON.parse(localStorage.getItem(storageKey)) || {} } catch {}
const lap = Object.fromEntries(Object.keys(lessons).map(mode => {
  const prior = saved[mode] ?? {}
  return [mode, {
    config: { ...defaults, ...(mode === 'selectiviteit' ? { amps: 120 } : {}), ...prior.config, mode },
    phase: 0, detail: details[mode][0][0], lesson: 0, demoPhase: 0,
    exercise: prior.exercise ?? { index: 0, selection: null, checked: false, correct: 0, hint: false }
  }]
}))
let mode = 'overstroom'
let work = 'vrij'
let running = false
let lastTime = 0
let frame = 0
let visualOffset = 0

function save() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(Object.fromEntries(Object.entries(lap).map(
      ([key, value]) => [key, { config: value.config, exercise: value.exercise }]
    ))))
  } catch {}
}

function updateRoute() {
  const route = `#${mode}/${work}`
  if (location.hash !== route) history.replaceState(null, '', route)
}

function chooseRoute() {
  const [picked, tab] = location.hash.slice(1).split('/')
  mode = Object.hasOwn(lap, picked) ? picked : 'overstroom'
  work = works.includes(tab) ? tab : 'vrij'
}

function configuration() {
  const item = lap[mode]
  if (work === 'uitleg') return { ...defaults, mode, ...lessons[mode].steps[item.lesson][2] }
  return item.config
}

function phase() {
  return work === 'uitleg' ? lap[mode].demoPhase : lap[mode].phase
}

function timeAt(fraction, firstTime) {
  if (!Number.isFinite(firstTime)) return fraction * 10
  // De aanloop, contactopening en gedoofde toestand hebben elk een eigen beeldtempo.
  if (fraction < 0.7) return fraction / 0.7 * firstTime
  return firstTime + (fraction - 0.7) / 0.3 * 0.045
}

function setPhase(value) {
  if (work === 'uitleg') lap[mode].demoPhase = value
  else lap[mode].phase = value
}

const isEarth = () => mode === 'aardlek' || mode === 'isolatie'

function renderScene() {
  if (work === 'oefenen') return
  const config = configuration()
  const firstTime = protectionTrial(config, 0).first.time
  const seconds = timeAt(phase(), firstTime)
  const state = protectionTrial(config, seconds)
  const which = lap[mode].detail
  $('schema').innerHTML = circuit(config, state)
  $('detail').innerHTML = `${detailView(which, config, state)}<p class="caption">${detailCaption(which, config, state)}</p>`
  $('clock').textContent = `Modeltijd ${format(seconds, 3)} s · Beweging en uitschakelfase uitvergroot`
  $('readout').innerHTML = `<dl class="measures">
    <div><dt>Fase, bron</dt><dd>${format(state.phase, 3)} A</dd></div>
    <div><dt>Nul, bron</dt><dd>${format(state.neutral, 3)} A</dd></div>
    ${isEarth() ? `
      <div><dt>Verschilstroom</dt><dd>${format(1000 * (state.phase - state.neutral), 1)} mA</dd></div>
      <div><dt>Kast t.o.v. bron-N</dt><dd>${format(state.caseVoltage, 2)} V</dd></div>
    ` : `<div><dt>Groep</dt><dd>${format(state.tripped ? 0 : state.groupCurrent)} A</dd></div>
      ${mode === 'selectiviteit' ? `<div><dt>Gezonde groep</dt><dd>${format(state.healthyCurrent)} A</dd></div>` : ''}`}
  </dl>`
  if (mode === 'selectiviteit') {
    const group = tripTime(devices.automaat, state.groupCurrent).time
    const main = tripTime(devices[config.upstream], state.mainCurrent).time
    const showTime = value => Number.isFinite(value) ? `${format(value, 3)} s` : 'spreekt niet aan'
    const graph = curveView(config, state) + `<p class="caption">Bij doorlopende foutstroom: groep ${showTime(group)} · hoofd ${showTime(main)}.</p>`
    if ($('curve').innerHTML !== graph) $('curve').innerHTML = graph
  } else {
    $('curve').replaceChildren()
  }
  const outcome = state.tripped ? `${deviceNames[state.tripped]} opende bij ${format(state.first.time, 3)} s (${state.first.mechanism}).`
    : phase() === 1 ? 'Bij deze stroom schakelt de beveiliging in het voorbeeldmodel niet uit.' : 'Contacten gesloten.'
  if ($('outcome').textContent !== outcome) $('outcome').textContent = outcome
}

function playLabel() {
  $('play').textContent = running ? 'Pauzeren' : phase() >= 1 ? 'Speel opnieuw' : phase() > 0 ? 'Verder spelen' : 'Start proef'
}

function stop() {
  cancelAnimationFrame(frame)
  running = false
  playLabel()
}

function animate(now) {
  const dt = lastTime ? Math.min(60, now - lastTime) : 0
  lastTime = now
  const rate = Number($('speed').value)
  setPhase(Math.min(1, phase() + dt * rate / 5500))
  visualOffset += dt * rate / 30
  if (!reduced.matches) $('viewer').style.setProperty('--flow-offset', String(visualOffset))
  renderScene()
  if (phase() >= 1) stop()
  else frame = requestAnimationFrame(animate)
}

function resetPhase() {
  stop()
  setPhase(0)
  $('viewer').style.removeProperty('--flow-offset')
  playLabel()
  renderScene()
}

function stepScene() {
  stop()
  const next = [0.35, 0.69, 0.715, 1].find(value => value > phase()) ?? 0
  setPhase(next)
  playLabel()
  renderScene()
}

const options = (values, chosen) => values.map(([value, name]) =>
  `<option value="${value}" ${String(chosen) === String(value) ? 'selected' : ''}>${name}</option>`).join('')
const pick = (key, name, values, config) =>
  `<label class="control">${name}<select data-setting="${key}">${options(values, config[key])}</select></label>`
const toggle = (key, name, config) =>
  `<label class="toggle"><input type="checkbox" data-setting="${key}" ${config[key] ? 'checked' : ''}> ${name}</label>`

function freePanel() {
  const config = configuration()
  const inputs = isEarth()
    ? `${toggle('insulation', 'Isolatiefout aanwezig', config)}
      ${mode === 'isolatie' ? toggle('earth', 'PE aangesloten', config) + toggle('residual', 'Aardlekschakelaar aanwezig', config) : ''}
      ${pick('resistance', 'Foutweerstand', (mode === 'isolatie' ? [[0.5, '0,5 Ω']] : []).concat([[4600, '4,6 kΩ'], [15000, '15 kΩ']]), config)}`
    : `${mode === 'overstroom' ? pick('kind', 'Beveiliging', [['automaat', 'Installatieautomaat 16 A'], ['zekering', 'Smeltzekering 16 A']], config)
      : pick('upstream', 'Hoofdautomaat', [['hoofd', 'Standaard 32 A'], ['snel', 'Snel 32 A']], config)
        + pick('fault', 'Foutlocatie', [['groep', 'Achter de groepsautomaat'], ['verdeler', 'Op de verdeler']], config)}
      <label class="control">${mode === 'selectiviteit' ? 'Foutstroom' : 'Stroom vóór uitschakeling'} <output id="amps-text">${config.amps} A</output>
      <input type="range" min="5" max="300" step="1" value="${config.amps}" data-setting="amps"></label>
      <div class="vbar presets" role="group" aria-label="Voorbeeldstromen">
        ${[10, 24, 120, 240].map(a => `<button class="btn sec" type="button" data-amps="${a}">${a} A</button>`).join('')}
      </div>`
  return `<section class="card"><h2>${lessons[mode].title}</h2><p>Voorspel wat er opent. Start de proef en volg de stroomroute.</p>${inputs}
    <details class="help"><summary aria-label="Hulp bij deze proef">?</summary><p>Kies een doorsnede. Gebruik Volgende fase om op je eigen tempo door de uitschakeling te gaan. Blijf bij deze virtuele opstelling.</p></details>
  </section>`
}

function explainPanel() {
  const index = lap[mode].lesson
  const steps = lessons[mode].steps
  const [title, body] = steps[index]
  return `<section class="card"><p>Stap ${index + 1} van ${steps.length}</p><h2>${title}</h2>
    <p>${body}</p>${UitlegHulp.html(lessons[mode].stapIds[index], HULP, { titel: title, laatste: index === steps.length - 1 })}
    <div class="vbar"><button class="btn sec" type="button" data-lesson="-1" ${index === 0 ? 'disabled' : ''}>Vorige</button>
    <button class="btn" type="button" data-lesson="1" ${index === steps.length - 1 ? 'disabled' : ''}>Volgende</button></div>
  </section>`
}

// Naar een stap via zijn vaste id: vanuit een hulptekst, of terug van een ander lab.
function gotoStep(id) {
  const target = Object.keys(lessons).find(key => lessons[key].stapIds.includes(id))
  if (!target) return
  mode = target
  work = 'uitleg'
  Object.assign(lap[mode], { lesson: lessons[mode].stapIds.indexOf(id), demoPhase: 0, detail: details[mode][0][0] })
  updateRoute()
  render()
}

function practicePanel() {
  const state = lap[mode].exercise
  const questions = lessons[mode].questions
  if (state.index >= questions.length) return `<section class="card"><h2>Ronde klaar</h2>
    <p>${state.correct} van de ${questions.length} vragen goed.</p><button class="btn" type="button" data-action="opnieuw">Opnieuw</button></section>`
  const [level, question, answer, wrong1, wrong2, explanation] = questions[state.index]
  const choices = [answer, wrong1, wrong2]
  const order = [0, 1, 2].map(n => (n + state.index) % 3)
  return `<section class="card"><h2>Vraag ${state.index + 1} van ${questions.length}</h2><p>Niveau ${level}</p>
    <fieldset><legend>${question}</legend>${order.map(index => `
      <label class="toggle"><input type="radio" name="antwoord" value="${index}" ${state.selection === index ? 'checked' : ''} ${state.checked ? 'disabled' : ''}> ${choices[index]}</label>
    `).join('')}</fieldset>
    <div class="vbar"><button class="btn" type="button" data-action="check" ${state.selection === null || state.checked ? 'disabled' : ''}>Controleer</button>
      <button class="btn sec" type="button" data-action="hint" ${state.checked ? 'disabled' : ''}>Hint</button>
      <button class="btn sec" type="button" data-action="volgende" ${state.checked ? '' : 'disabled'}>Volgende</button></div>
    <p role="status">${state.checked ? `<strong>${state.selection === 0 ? '✓ Goed.' : '✗ Nog niet goed.'}</strong> ${explanation}`
      : state.hint ? 'Bedenk welke stroom of welk mechanisme verandert. Bekijk zo nodig de bijbehorende stap in Uitleg.' : ''}</p>
  </section>`
}

function renderPanel() {
  $('werkblad').innerHTML = work === 'vrij' ? freePanel() : work === 'uitleg' ? explainPanel() : practicePanel()
  if (work === 'uitleg') UitlegHulp.koppel({ gaNaar: gotoStep })
}

function render() {
  stop()
  $('proef').value = mode
  for (const button of tabs) {
    const current = button.dataset.tab === work
    button.setAttribute('aria-selected', String(current))
    button.tabIndex = current ? 0 : -1
  }
  $('werkblad').setAttribute('aria-labelledby', `tab-${work}`)
  $('viewer').hidden = work === 'oefenen'
  const config = configuration()
  const available = details[mode].filter(([key]) => key !== 'aardlek' || config.residual)
  if (!available.some(([key]) => key === lap[mode].detail)) lap[mode].detail = available[0][0]
  $('details').innerHTML = available.map(([key, title]) =>
    `<button class="btn sec" type="button" data-detail="${key}" aria-pressed="${lap[mode].detail === key}">${title}</button>`).join('')
  renderPanel()
  renderScene()
}

$('proef').addEventListener('change', event => { mode = event.target.value; updateRoute(); render() })
for (const [index, button] of tabs.entries()) {
  button.addEventListener('click', () => { work = button.dataset.tab; updateRoute(); render() })
  button.addEventListener('keydown', event => {
    const target = { ArrowRight: tabs[(index + 1) % 3], ArrowLeft: tabs[(index + 2) % 3], Home: tabs[0], End: tabs[2] }[event.key]
    if (!target) return
    event.preventDefault()
    target.click()
    target.focus()
  })
}

$('play').addEventListener('click', () => {
  if (running) { stop(); return }
  if (reduced.matches) { stepScene(); return }
  if (phase() >= 1) setPhase(0)
  running = true
  lastTime = 0
  playLabel()
  frame = requestAnimationFrame(animate)
})
$('step').addEventListener('click', stepScene)
$('reset').addEventListener('click', resetPhase)
reduced.addEventListener('change', stop)

$('details').addEventListener('click', event => {
  const key = event.target.dataset.detail
  if (!key) return
  lap[mode].detail = key
  for (const button of $('details').querySelectorAll('button')) {
    button.setAttribute('aria-pressed', String(button.dataset.detail === key))
  }
  renderScene()
})

function changeSetting(input) {
  const key = input.dataset.setting
  if (!key) return
  lap[mode].config[key] = input.type === 'checkbox' ? input.checked
    : key === 'resistance' || key === 'amps' ? Number(input.value) : input.value
  if (key === 'amps') $('amps-text').value = `${input.value} A`
  if (key === 'residual') {
    const available = details[mode].filter(([detail]) => detail !== 'aardlek' || input.checked)
    if (!input.checked && lap[mode].detail === 'aardlek') lap[mode].detail = 'isolatie'
    $('details').innerHTML = available.map(([detail, title]) =>
      `<button class="btn sec" type="button" data-detail="${detail}" aria-pressed="${lap[mode].detail === detail}">${title}</button>`).join('')
  }
  save()
  resetPhase()
}

$('werkblad').addEventListener('input', event => {
  if (event.target.name === 'antwoord') {
    lap[mode].exercise.selection = Number(event.target.value)
    $('werkblad').querySelector('[data-action="check"]').disabled = false
    save()
  } else changeSetting(event.target)
})

$('werkblad').addEventListener('click', event => {
  const data = event.target.dataset
  if (data.amps) {
    const slider = $('werkblad').querySelector('[data-setting="amps"]')
    slider.value = data.amps
    changeSetting(slider)
  }
  if (data.lesson) {
    lap[mode].lesson += Number(data.lesson)
    lap[mode].demoPhase = 0
    lap[mode].detail = details[mode][0][0]
    render()
    const same = $('werkblad').querySelector(`[data-lesson="${data.lesson}"]:enabled`)
    ;(same ?? $('werkblad').querySelector('[data-lesson]:enabled')).focus()
  }
  if (!data.action) return
  const exercise = lap[mode].exercise
  if (data.action === 'check') {
    exercise.checked = true
    if (exercise.selection === 0) exercise.correct++
  } else if (data.action === 'hint') {
    exercise.hint = true
  } else {
    exercise.index = data.action === 'opnieuw' ? 0 : exercise.index + 1
    if (data.action === 'opnieuw') exercise.correct = 0
    Object.assign(exercise, { checked: false, hint: false, selection: null })
  }
  save()
  renderPanel()
  $('werkblad').querySelector(data.action === 'check' ? '[data-action="volgende"]'
    : data.action === 'hint' ? '[data-action="hint"]' : 'input, button')?.focus()
})

addEventListener('hashchange', () => { chooseRoute(); render() })
chooseRoute()
const resumeAt = UitlegHulp.hervat()
if (Object.values(lessons).some(lesson => lesson.stapIds.includes(resumeAt))) gotoStep(resumeAt)
else render()
