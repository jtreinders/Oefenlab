import {$, fmt, range, selectField, clamp, focusHeading} from '../../lo/sportlab.js';
import {chart, legend as chartLegend, palette, timeline} from '../../lo/sportbeeld.js';
import {motion, trajectory, practicum, throwChain, throwSpeed, phaseTime, measures, directionTable} from './model.js';
import {paintScene, paintChain, chainColors, zoomNames, line as drawLine} from './figuur.js';
import {modules, verdictText, verdictMark, sexDifferences} from './inhoud.js';
import {HULP} from './uitleghulp.js';
import {muscles, joints, activity, workNames, loadNames} from './anatomie.js';

const {UitlegHulp} = window;
const LAB = 'bewegingsanalyselab';
const ROUND_LEN = 10, MASTER = 8;
const SUPPORT = ['full', 'medium', 'none'], SUP_LABEL = {full:'Met hulp', medium:'Minder hulp', none:'Zelfstandig'};
const tabNames = ['vrij', 'uitleg', 'oefen'];
const moves = modules.filter(m => m.id !== 'practicum');
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;'}[c]));
const rich = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
const n = (value, unit, digits = 1) => fmt(value, digits) + (unit === '°' || unit === '%' ? '' : ' ') + unit;
const shuffle = list => { const a = [...list]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random()*(i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const read = (key, fallback) => { try { return JSON.parse(localStorage.getItem(`${LAB}-${key}`)) ?? fallback; } catch { return fallback; } };
const save = (key, value) => { try { localStorage.setItem(`${LAB}-${key}`, JSON.stringify(value)); } catch {} };
const reduce = matchMedia('(prefers-reduced-motion: reduce)');

const paths = new Map();
function pathFor(c) {
  const key = JSON.stringify([c.style, c.angle, c.speed, c.drag]);
  if (!paths.has(key)) { if (paths.size > 40) paths.clear(); paths.set(key, trajectory(c)); }
  return paths.get(key);
}
function endOf(id, c) { return id === 'lopen' ? 2 : motion[id].end(c, id === 'werpen' ? pathFor(c) : null); }
function sample(id, c, t) {
  const path = id === 'werpen' ? pathFor(c) : null;
  const end = id === 'lopen' ? Infinity : motion[id].end(c, path);
  return {r:motion[id].sample(clamp(t, 0, end), c, path), path};
}

/* Eén uitvoering in beeld: de meetwaarden worden vergeleken met een andere uitvoering van dezelfde beweging. */
function referenceFor(id, c) {
  const m = modules.find(x => x.id === id);
  const [first, second] = m.pair.map(k => m.presets[k]);
  const same = Object.keys(first.config).every(k => first.config[k] === c[k]);
  return same ? second : first;
}

/* ---------- het beeld ---------- */
const practicumNames = {lopen:'Hardlopen', springen:'Springen (zweeffase)', werpen:'Balworp (vrije vlucht)'};

function createViewer(root, measure) {
  root.innerHTML = `<div class="sb-panels"></div>
    <div class="sb-chart" hidden><canvas role="img" aria-label="Grafiek"></canvas><div class="sport-legend"></div></div>
    <div class="vbar sb-bar" role="group" aria-label="Beeld instellen">
      <span class="sb-barlabel" id="zoom-label">Inzoomen</span>
      <div class="sb-chips" role="group" aria-labelledby="zoom-label">${Object.entries(zoomNames).map(([k, v]) => `<button type="button" class="chipbtn" data-zoom="${k}" aria-pressed="false">${v}</button>`).join('')}</div>
      <div class="sb-chips sb-layers">
        <button type="button" class="chipbtn" data-layer="muscles" aria-pressed="false">Spieren</button>
        <button type="button" class="chipbtn" data-layer="joints" aria-pressed="false">Gewrichten</button>
        <button type="button" class="chipbtn" data-layer="lines" aria-pressed="false">Meetlijnen</button>
        <button type="button" class="chipbtn" data-layer="front" aria-pressed="false">Vooraanzicht</button>
      </div>
    </div>
    <div class="sb-time"></div>
    <div class="sb-legend" aria-live="polite"></div>`;
  const panelsRoot = $('.sb-panels', root), chartBox = $('.sb-chart', root), bar = $('.sb-bar', root), legendBox = $('.sb-legend', root);
  const chartCanvas = $('canvas', chartBox);
  const panels = [0, 1].map(i => {
    const fig = document.createElement('figure');
    fig.className = 'sb-panel';
    fig.innerHTML = `<figcaption></figcaption><div class="sb-stage"><canvas role="img"></canvas><div class="sb-markers"></div></div><canvas class="sb-keten" role="img" hidden></canvas>`;
    panelsRoot.append(fig);
    const canvas = $('canvas', fig), chain = $('.sb-keten', fig);
    return {fig, canvas, ctx:canvas.getContext('2d'), chain, chainCtx:chain.getContext('2d'), markers:$('.sb-markers', fig), cap:$('figcaption', fig)};
  });
  let spec = null, staticTimes = null, lastLegend = '', lastMeasure = '';
  const transport = timeline((t, announce) => draw(t, announce), {step:.02});
  $('.sb-time', root).append(transport.node);
  transport.node.addEventListener('click', () => { staticTimes = null; }, true);
  transport.node.addEventListener('input', () => { staticTimes = null; }, true);
  transport.node.addEventListener('keydown', () => { staticTimes = null; }, true);

  function sizeOf(canvas, ctx, aspect) {
    const w = Math.max(120, canvas.clientWidth || canvas.parentElement.clientWidth || 300);
    const h = Math.round(w*aspect);
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    if (canvas.width !== Math.round(w*dpr) || canvas.height !== Math.round(h*dpr)) { canvas.width = Math.round(w*dpr); canvas.height = Math.round(h*dpr); }
    canvas.style.height = h + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return {ctx, width:w, height:h};
  }

  function relax(points, width, height) {
    const p = points.map(q => ({...q, x:clamp(q.x, 20, width - 20), y:clamp(q.y, 20, height - 20)}));
    for (let k = 0; k < 40; k++) for (let i = 0; i < p.length; i++) for (let j = i + 1; j < p.length; j++) {
      const dx = p[j].x - p[i].x, dy = p[j].y - p[i].y, d = Math.hypot(dx, dy) || .01;
      if (d < 40) { const push = (40 - d)/2, ux = dx/d || 1, uy = dy/d; p[i].x -= ux*push; p[i].y -= uy*push; p[j].x += ux*push; p[j].y += uy*push; }
      p[i].x = clamp(p[i].x, 20, width - 20); p[i].y = clamp(p[i].y, 20, height - 20);
      p[j].x = clamp(p[j].x, 20, width - 20); p[j].y = clamp(p[j].y, 20, height - 20);
    }
    return p;
  }

  function drawPractice(t, announce) {
    const g = spec.graph;
    const a = practicum(g.choiceA, g.configs[g.choiceA]), b = practicum(g.choiceB, g.configs[g.choiceB]);
    const end = Math.max(a.end, b.end), distance = g.grootheid === 'afstand';
    const series = [[g.choiceA, a], [g.choiceB, b]].map(([kind, trial], i) => ({label:`${i ? 'B' : 'A'} · ${practicumNames[kind]}`, color:palette[i], dash:i ? [10, 6] : [],
      points:Array.from({length:121}, (_, j) => { const tt = trial.end*j/120, v = trial.value(tt); return [tt, distance ? v.distance : v.speed]; })}));
    const largest = Math.max(...series.flatMap(s => s.points.map(p => p[1])));
    const scene = sizeOf(chartCanvas, chartCanvas.getContext('2d'), .62);
    scene.ctx.save(); scene.ctx.scale(scene.width/720, scene.width/720);
    chart({ctx:scene.ctx, width:720, height:720*.62}, series, {unit:distance ? 'Afgelegde weg (m)' : 'Snelheid (m/s)', xUnit:'Tijd (s)', maxX:end, maxY:Math.max(1, Math.ceil(largest)), cursor:t});
    scene.ctx.restore();
    chartLegend($('.sport-legend', chartBox), series);
    if (!announce) return;
    const stats = [];
    for (const [name, trial] of [['A', a], ['B', b]]) {
      if (t > trial.end + 1e-7) stats.push([`Proef ${name}`, 'Afgelopen']);
      else { const v = trial.value(Math.min(t, trial.end)); stats.push([`Afstand ${name}`, n(v.distance, 'm', 2)], [`Snelheid ${name}`, n(v.speed, 'm/s', 2)]); }
    }
    measure.innerHTML = `<p class="sport-caption">Meetmoment · ${n(t, 's', 2)}</p><dl class="sport-data">${stats.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>`;
    chartCanvas.setAttribute('aria-label', `${distance ? 'Afgelegde weg' : 'Snelheid'} tegen de tijd. ${measure.textContent}`);
  }

  function draw(t, announce = true) {
    if (!spec) return;
    if (spec.graph) return drawPractice(t, announce);
    const id = spec.id, count = spec.configs.length;
    const aspect = count > 1 ? (panelsRoot.clientWidth < 520 ? 1.3 : 1.22) : (spec.front ? .9 : .78);
    const results = spec.configs.map((c, i) => sample(id, c, staticTimes ? staticTimes[i] : t));
    const acts = results.map(({r}, i) => spec.act ? activity(id, r, spec.configs[i]) : {muscles:{}, joints:{}});
    const numbers = [...new Set(acts.flatMap(a => Object.keys(a.muscles)))].filter(k => spec.muscles || spec.act);
    // A en B delen één krachtenschaal, zodat je de pijlen naast elkaar kunt vergelijken
    const peakForce = Math.max(...results.map(({r}) => r.peakForce || 0));
    results.forEach(({r, path}, i) => {
      const p = panels[i];
      const scene = sizeOf(p.canvas, p.ctx, aspect);
      const out = paintScene(scene, id, r, {config:spec.configs[i], path, zoom:spec.zoom, showMuscles:spec.muscles, showJoints:spec.joints, peakForce,
        lines:spec.lines, act:acts[i], numbers:spec.muscles ? numbers : [], front:spec.front && id === 'springen', time:staticTimes ? staticTimes[i] : t});
      p.canvas.setAttribute('aria-label', `${spec.labels[i]}. ${r.phase}.` + (spec.muscles && numbers.length ? ' Spieren die werken: ' + numbers.filter(k => acts[i].muscles[k]).map(k => muscles[k].naam).join(', ') + '.' : ''));
      // aanwijspunten
      if (spec.markers && i === 0) {
        const where = spec.markers.soort === 'spier' ? out.muscles : out.joints;
        const pts = relax(spec.markers.items.map(it => ({...it, tx:where[it.id]?.[0] ?? scene.width/2, ty:where[it.id]?.[1] ?? scene.height/2, x:where[it.id]?.[0] ?? scene.width/2, y:where[it.id]?.[1] ?? scene.height/2})), scene.width, scene.height);
        for (const q of pts) {
          if (Math.hypot(q.x - q.tx, q.y - q.ty) > 6) { drawLine(scene.ctx, [[q.tx, q.ty], [q.x, q.y]], '#16233b', 1.5); }
          scene.ctx.beginPath(); scene.ctx.arc(q.tx, q.ty, 4, 0, 2*Math.PI); scene.ctx.fillStyle = '#16233b'; scene.ctx.fill();
          const button = p.markers.querySelector(`[data-mark="${q.id}"]`);
          if (button) { button.style.left = (q.x/scene.width*100) + '%'; button.style.top = (q.y/scene.height*100) + '%'; }
        }
      }
      if (spec.chain && id === 'werpen') {
        const chainScene = sizeOf(p.chain, p.chainCtx, .34);
        const style = spec.configs[i].style;
        const series = Object.fromEntries(['heup', 'romp', 'elleboog', 'hand'].map(k => [k, Array.from({length:111}, (_, j) => [j/100, throwChain(j/100, style)[k]])]));
        paintChain(chainScene, series, Math.min(1.1, staticTimes ? staticTimes[i] : t), 1.1);
      }
    });
    if (!announce) return;
    // legenda met spieren en gewrichten
    let html = '';
    if ((spec.muscles || spec.joints) && spec.act) {
      const who = i => count > 1 ? (i ? 'B' : 'A') + ': ' : '';
      const ms = numbers.map((k, idx) => `<li><span class="sb-num">${idx + 1}</span> <strong>${muscles[k].naam}</strong> — ${acts.map((a, i) => a.muscles[k] ? who(i) + workNames[a.muscles[k]].split(' (')[0] : count > 1 ? who(i) + 'rust' : '').filter(Boolean).join(' · ')}</li>`).join('');
      const js = Object.keys(joints).filter(k => acts.some(a => a.joints[k])).map(k => `<li><strong>${joints[k].naam}</strong> — ${acts.map((a, i) => who(i) + (a.joints[k] ? loadNames[a.joints[k]] : 'nauwelijks belast')).join(' · ')}</li>`).join('');
      html = `<div class="sb-keys" aria-hidden="true"><span><i class="sw kort"></i>levert kracht (wordt korter)</span><span><i class="sw lang"></i>remt af (wordt langer)</span><span><i class="sw vast"></i>houdt vast</span><span><i class="sw ring"></i>gewricht belast: dikkere ring = zwaarder</span></div>
        ${spec.muscles && ms ? `<h3 class="sb-h">Spieren die werken</h3><ol class="sb-list">${ms}</ol>` : ''}
        ${spec.joints && js ? `<h3 class="sb-h">Gewrichten</h3><ul class="sb-list">${js}</ul>` : ''}`;
    }
    if (spec.chain && id === 'werpen') html = `<div class="sb-keys" aria-hidden="true">${Object.entries(chainColors).map(([k, c]) => `<span><i class="sw" style="background:${c}"></i>${k}</span>`).join('')}</div>` + html;
    if (html !== lastLegend) { legendBox.innerHTML = html; lastLegend = html; }
    legendBox.hidden = !html;
    let m = '';
    if (spec.showMeasure !== false) {
      const lists = results.map(({r, path}, i) => measures(id, r, spec.configs[i], path));
      let ref = null, refLabel = '';
      if (count === 1) {
        const other = referenceFor(id, spec.configs[0]);
        const {r, path} = sample(id, other.config, staticTimes ? staticTimes[0] : t);
        ref = measures(id, r, other.config, path);
        refLabel = other.label;
      }
      const table = directionTable(lists, ref);
      const head = count > 1 ? spec.labels.map((_, i) => `<th scope="col">${i ? 'B' : 'A'}</th>`).join('') : '<th scope="col">Vergeleken</th>';
      m = `<p class="sport-caption">${results.map(({r}, i) => (count > 1 ? (i ? 'B' : 'A') + ': ' : '') + r.phase).join(' · ')}</p>
        <p class="small sb-richting">${count > 1 ? 'Elke cel vergelijkt die uitvoering met de andere.' : `Vergeleken met: ${esc(refLabel)}.`} Je ziet alleen een richting, geen precieze getallen.</p>
        <table class="sport-table sb-measure"><thead><tr><th scope="col">Meetwaarde</th>${head}</tr></thead>
        <tbody>${table.map(([k, ...cells]) => `<tr><th scope="row">${k}</th>${cells.map(v => `<td>${v}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
    }
    if (m !== lastMeasure) { measure.innerHTML = m; lastMeasure = m; }
  }

  function syncBar() {
    if (!spec) return;
    bar.querySelectorAll('[data-zoom]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.zoom === spec.zoom)));
    bar.querySelectorAll('[data-layer]').forEach(b => {
      b.setAttribute('aria-pressed', String(!!spec[b.dataset.layer]));
      b.hidden = (b.dataset.layer === 'front' && spec.id !== 'springen') || (spec.lockLayers && b.dataset.layer !== 'lines' && b.dataset.layer !== 'front');
    });
  }
  bar.addEventListener('click', event => {
    const b = event.target.closest('button');
    if (!b || !spec) return;
    if (b.dataset.zoom) spec.zoom = b.dataset.zoom;
    if (b.dataset.layer) spec[b.dataset.layer] = !spec[b.dataset.layer];
    if (spec.onChange) spec.onChange(spec);
    syncBar();
    draw(transport.time, true);
  });

  new ResizeObserver(() => { if (spec) draw(transport.time, false); }).observe(panelsRoot);

  return {
    show(next) {
      transport.stop();
      spec = next;
      lastLegend = lastMeasure = '';
      const graph = !!spec.graph;
      panelsRoot.hidden = graph; chartBox.hidden = !graph;
      bar.hidden = graph || spec.noBar;
      panelsRoot.dataset.count = graph ? 0 : spec.configs.length;
      panels.forEach((p, i) => {
        const used = !graph && i < spec.configs.length;
        p.fig.hidden = !used;
        if (!used) return;
        p.cap.innerHTML = spec.labels[i] + (spec.tags?.[i] ? ` <span class="sb-tag ${spec.tags[i]}">${verdictMark[spec.tags[i]]} ${verdictText[spec.tags[i]]}</span>` : '');
        p.chain.hidden = !(spec.chain && spec.id === 'werpen');
        p.chain.setAttribute('aria-label', 'Grafiek van de kinetische keten: wanneer heup, romp, elleboog en hand het snelst zijn');
        p.markers.innerHTML = spec.markers && i === 0 ? spec.markers.items.map(it => `<button type="button" class="sb-mark ${spec.markers.tried?.includes(it.id) ? 'no' : ''}" data-mark="${it.id}" aria-label="Punt ${it.letter}${spec.markers.tried?.includes(it.id) ? ', fout' : ''}" ${spec.markers.tried?.includes(it.id) ? 'disabled' : ''}>${it.letter}</button>`).join('') : '';
        p.markers.querySelectorAll('button').forEach(b => b.onclick = () => spec.markers.onPick(b.dataset.mark, b));
      });
      $('.sb-time', root).hidden = !!spec.noTime;
      syncBar();
      const end = graph ? Math.max(...[spec.graph.choiceA, spec.graph.choiceB].map(k => practicum(k, spec.graph.configs[k]).end)) : Math.max(...spec.configs.map(c => endOf(spec.id, c)));
      staticTimes = spec.times || null;
      const start = spec.times ? spec.times[0] : spec.time ?? 0;
      transport.setEnd(end, clamp(start, 0, end));
    },
    redraw() { draw(transport.time, true); },
    get time() { return transport.time; },
    seek(t) { staticTimes = null; transport.seek(t); }
  };
}

/* ---------- toestand ---------- */
const picker = $('#onderdeel'), sections = Object.fromEntries(tabNames.map(k => [k, $('#' + k)]));
const buttons = tabNames.map(k => $('#' + k + '-tab'));
const viewer = createViewer($('#beeld'), $('#meetwaarden'));
const view = Object.assign({zoom:'heel', muscles:true, joints:true, lines:true, front:false}, read('weergave', {}));
const free = Object.fromEntries(moves.map(m => [m.id, {edit:0, compare:true, panels:m.pair.map(k => ({preset:k, config:{...m.presets[k].config}}))}]));
free.practicum = {choiceA:'lopen', choiceB:'springen', grootheid:'afstand'};
let tab = 'vrij', module = modules[0], steps = {}, automatic = null;
let PROG = read('leerpad', {}), R = null, Q = null;

for (const m of modules) picker.add(new Option(m.name, m.id));

function go(id, mode) {
  const target = `#${id}/${mode}`;
  if (location.hash !== target) history.pushState(null, '', target);
  route();
}
function route() {
  const [key, mode] = location.hash.slice(1).split('/');
  module = modules.find(m => m.id === key) || module || modules[0];
  tab = tabNames.includes(mode) ? mode : 'vrij';
  stopAuto();
  render();
}
picker.onchange = () => go(picker.value, tab);
$('#vorig-onderdeel').onclick = () => go(modules[modules.indexOf(module) - 1].id, tab);
$('#volgend-onderdeel').onclick = () => go(modules[modules.indexOf(module) + 1].id, tab);
window.addEventListener('hashchange', route);
window.addEventListener('popstate', route);
buttons.forEach((b, i) => {
  b.onclick = () => go(module.id, tabNames[i]);
  b.onkeydown = e => {
    const d = {ArrowLeft:-1, ArrowRight:1}[e.key];
    if (!d && !['Home', 'End'].includes(e.key)) return;
    e.preventDefault();
    const next = e.key === 'Home' ? 0 : e.key === 'End' ? 2 : (i + d + 3) % 3;
    go(module.id, tabNames[next]); buttons[next].focus();
  };
});

function render() {
  buttons.forEach((b, i) => { const on = tabNames[i] === tab; b.setAttribute('aria-selected', String(on)); b.tabIndex = on ? 0 : -1; sections[tabNames[i]].hidden = !on; });
  picker.value = module.id;
  $('#onderdeelkaart').hidden = tab === 'oefen';
  $('#vorig-onderdeel').disabled = module === modules[0];
  $('#volgend-onderdeel').disabled = module === modules.at(-1);
  if (tab === 'vrij') renderFree();
  if (tab === 'uitleg') renderExplain();
  if (tab === 'oefen') renderPractice();
}

function persistView(spec) {
  for (const k of ['zoom', 'muscles', 'joints', 'lines', 'front']) view[k] = spec[k];
  save('weergave', view);
}

/* ---------- Vrij proberen ---------- */
function freeSpec(m) {
  const st = free[m.id];
  const list = st.compare ? st.panels : [st.panels[0]];
  return {id:m.id, configs:list.map(p => p.config), labels:list.map((p, i) => `${st.compare ? (i ? 'B' : 'A') + ' · ' : ''}${p.preset ? m.presets[p.preset].label : 'Eigen instelling'}`),
    tags:list.map(p => p.preset ? m.presets[p.preset].verdict : null), zoom:view.zoom, muscles:view.muscles, joints:view.joints, lines:view.lines,
    front:view.front, act:true, chain:true, time:viewer.time, onChange:persistView};
}

function renderFree() {
  const root = sections.vrij;
  if (module.id === 'practicum') return renderFreePracticum(root);
  const m = module, st = free[m.id];
  const panel = st.panels[st.compare ? st.edit : 0];
  const preset = panel.preset ? m.presets[panel.preset] : null;
  root.innerHTML = `<section class="card">
    <div class="kop"><h2>${m.name}</h2><details class="info"><summary aria-label="Hulp bij ${m.name}"><span aria-hidden="true">?</span></summary><div><p>${esc(m.help)}</p></div></details></div>
    <p>Hier zijn geen opgaven en geen score. ${esc(m.intro)}</p>
    <label class="sb-check"><input type="checkbox" id="vergelijk" ${st.compare ? 'checked' : ''}> Vergelijk twee uitvoeringen naast elkaar</label>
    ${st.compare ? `<div class="seg sb-seg" role="group" aria-label="Welke uitvoering pas je aan?">${[0, 1].map(i => `<button type="button" data-edit="${i}" aria-pressed="${st.edit === i}">Pas ${i ? 'B' : 'A'} aan</button>`).join('')}</div>` : ''}
    <div class="pick"><label class="picklabel" for="uitvoering">Kies een uitvoering ${st.compare ? (st.edit ? 'voor B' : 'voor A') : ''} <span>(${Object.keys(m.presets).length} voorbeelden)</span></label>
      <div class="pickrow"><select id="uitvoering">${Object.entries(m.presets).map(([k, p]) => `<option value="${k}" ${panel.preset === k ? 'selected' : ''}>${esc(p.label)}</option>`).join('')}<option value="" ${panel.preset ? '' : 'selected'}>Eigen instelling</option></select></div></div>
    ${preset ? `<p class="fb ${preset.verdict === 'goed' ? 'good' : preset.verdict === 'minder' ? 'bad' : 'hint'} sb-verdict"><strong>${verdictText[preset.verdict]}.</strong> ${esc(preset.reden)}</p>` : '<p class="small">Je hebt zelf iets veranderd. Vergelijk de meetwaarden met de andere uitvoering.</p>'}
    <div class="sport-controls" id="instellingen"></div>
    <button type="button" class="btn sec sport-naar-beeld">Naar het beeld ↑</button>
  </section>
  <section class="card"><h3>Onderzoek</h3><p>${esc(m.task)}</p></section>
  ${techniekCard(m)}`;
  const controls = $('#instellingen', root);
  for (const [key, [label, min, max, step, unit]] of Object.entries(m.knobs)) {
    const update = value => {
      if (key === 'drag') value = Number(value);
      panel.config[key] = value;
      if (key === 'style') { panel.config.speed = throwSpeed[value]; renderFree(); }
      panel.preset = null;
      const tagless = $('.sb-verdict', root);
      if (tagless) tagless.outerHTML = '<p class="small">Je hebt zelf iets veranderd. Vergelijk de meetwaarden met de andere uitvoering.</p>';
      $('#uitvoering', root).value = '';
      viewer.show(freeSpec(m));
    };
    const value = panel.config[key];
    controls.append(Array.isArray(min) ? selectField(label, min, key === 'drag' ? String(value) : value, update) : range(label, min, max, step, value, unit, update));
  }
  $('#vergelijk', root).onchange = e => { st.compare = e.target.checked; st.edit = 0; renderFree(); };
  root.querySelectorAll('[data-edit]').forEach(b => b.onclick = () => { st.edit = +b.dataset.edit; renderFree(); root.querySelector(`[data-edit="${st.edit}"]`).focus(); });
  $('#uitvoering', root).onchange = e => {
    const k = e.target.value;
    if (k) { panel.preset = k; panel.config = {...m.presets[k].config}; }
    renderFree(); $('#uitvoering', root).focus();
  };
  $('.sport-naar-beeld', root).onclick = () => { const v = $('#beeld'); v.tabIndex = -1; v.focus({preventScroll:true}); v.scrollIntoView({block:'start'}); };
  viewer.show(freeSpec(m));
}

function practicumConfigs() { return {lopen:free.lopen.panels[0].config, springen:free.springen.panels[0].config, werpen:free.werpen.panels[0].config}; }

function renderFreePracticum(root) {
  const st = free.practicum;
  root.innerHTML = `<section class="card"><div class="kop"><h2>${module.name}</h2><details class="info"><summary aria-label="Hulp"><span aria-hidden="true">?</span></summary><div><p>${esc(module.help)}</p></div></details></div>
    <p>Hier zijn geen opgaven en geen score. ${esc(module.intro)} De proeven gebruiken uitvoering A uit Hardlopen, Springen en Werpen.</p>
    <div class="sport-controls" id="instellingen"></div></section>
    <section class="card"><h3>Onderzoek</h3><p>${esc(module.task)}</p></section>`;
  const c = $('#instellingen', root);
  const opts = Object.entries(practicumNames);
  const update = () => viewer.show({graph:{...st, configs:practicumConfigs()}, noBar:true});
  c.append(selectField('Proef A', opts, st.choiceA, v => { st.choiceA = v; update(); }), selectField('Proef B', opts, st.choiceB, v => { st.choiceB = v; update(); }),
    selectField('Grootheid', [['afstand', 'Afgelegde weg (m)'], ['snelheid', 'Snelheid (m/s)']], st.grootheid, v => { st.grootheid = v; update(); }));
  update();
}

function techniekCard(m) {
  if (!m.techniek) return '';
  return `<section class="card sb-techniek"><h3>Wat werkt goed, wat minder?</h3><ul class="sb-tlist">${m.techniek.map(([v, title, why]) =>
    `<li class="${v}"><span class="sb-tmark" aria-hidden="true">${verdictMark[v]}</span><div><strong>${verdictText[v]}: ${esc(title)}</strong><p>${esc(why)}</p></div></li>`).join('')}</ul></section>`;
}

/* ---------- Uitleg ---------- */
function sceneSpec(m, scene, extra = {}) {
  const keys = [scene.a, scene.b].filter(Boolean);
  const configs = keys.map(k => ({...m.presets[k].config}));
  return {id:m.id, configs, labels:keys.map((k, i) => `${keys.length > 1 ? (i ? 'B' : 'A') + ' · ' : ''}${m.presets[k].label}`),
    tags:keys.map(k => m.presets[k].verdict), times:configs.map(c => phaseTime(m.id, c, scene.at)),
    zoom:scene.zoom || 'heel', muscles:!!scene.spieren, joints:!!scene.gewrichten, lines:!!scene.lijnen, front:!!scene.voor, act:true, chain:true, ...extra};
}

function stopAuto() { clearInterval(automatic); automatic = null; }
/* Opent een leerling hulp, dan stopt Speel alles af: anders verdwijnt de hulp bij de volgende stap. */
document.addEventListener('click', event => {
  if (!automatic || !event.target.closest('.uh-knop')) return;
  stopAuto();
  const knop = $('#alle-stappen');
  if (knop) knop.textContent = '▶ Speel alles af';
});

/* Naar een uitlegstap met een vaste ID: vanuit een hulptekst, of als de leerling terugkomt uit een ander lab. */
function kiesStap(id) {
  const m = modules.find(x => x.steps.some(s => s.id === id));
  if (m) steps[m.id] = m.steps.findIndex(s => s.id === id);
  return m;
}
function gaNaarStap(id) {
  const m = kiesStap(id);
  if (!m) return;
  go(m.id, 'uitleg');
  focusHeading(sections.uitleg);
}

function renderExplain(focus) {
  const root = sections.uitleg, m = module;
  const list = m.steps, step = steps[m.id] = clamp(steps[m.id] || 0, 0, list.length - 1), entry = list[step];
  root.innerHTML = `<section class="card walk"><h2>Stap voor stap</h2>
    <p class="hand">Stap ${step + 1} van ${list.length}</p>
    <div class="wdots" role="group" aria-label="Uitlegstappen">${list.map((s, i) => `<button type="button" data-step="${i}" class="${i < step ? 'done' : i === step ? 'on' : ''}" aria-label="Stap ${i + 1}: ${esc(s.title)}" ${i === step ? 'aria-current="step"' : ''}></button>`).join('')}</div>
    <div class="wstep" aria-live="polite"><h3><span class="num">${step + 1}</span> ${esc(entry.title)}</h3><p>${rich(entry.text)}</p></div>
    ${UitlegHulp.html(entry.id, HULP, {titel: esc(entry.title), laatste: step === list.length - 1 && m === modules.at(-1)})}
    <div class="actions">
      <button type="button" class="btn sec" id="stap-terug" ${step === 0 ? 'disabled' : ''}>← Vorige</button>
      <button type="button" class="btn" id="stap-verder" ${step === list.length - 1 ? 'disabled' : ''}>Volgende →</button>
      ${reduce.matches ? '' : `<button type="button" class="btn sec" id="alle-stappen">${automatic ? 'Pauzeren' : '▶ Speel alles af'}</button>`}
    </div></section>
    ${techniekCard(m)}
    ${m.id === 'practicum' ? '' : `<section class="card sb-sekse">${sexDifferences}<p class="small">Bronnen staan onderaan bij <em>Voor de docent</em>.</p></section>`}`;
  const change = (next, target) => { stopAuto(); steps[m.id] = clamp(next, 0, list.length - 1); renderExplain(target); };
  root.querySelectorAll('[data-step]').forEach(b => b.onclick = () => change(+b.dataset.step, '[aria-current=step]'));
  $('#stap-terug', root).onclick = () => change(step - 1, '#stap-terug');
  $('#stap-verder', root).onclick = () => change(step + 1, '#stap-verder');
  $('.wdots', root).onkeydown = e => { if (!['ArrowLeft', 'ArrowRight'].includes(e.key)) return; e.preventDefault(); change(step + (e.key === 'ArrowRight' ? 1 : -1), '[aria-current=step]'); };
  UitlegHulp.koppel({gaNaar: gaNaarStap});
  const play = $('#alle-stappen', root);
  if (play) play.onclick = () => {
    if (automatic) { stopAuto(); renderExplain('#alle-stappen'); return; }
    steps[m.id] = 0;
    automatic = setInterval(() => {
      if (steps[m.id] >= list.length - 1) stopAuto(); else steps[m.id]++;
      renderExplain(document.activeElement?.id === 'alle-stappen' ? '#alle-stappen' : null);
    }, 6500);
    renderExplain('#alle-stappen');
  };
  if (entry.grafiek) viewer.show({graph:{choiceA:'lopen', choiceB:'springen', grootheid:entry.grafiek.grootheid, configs:practicumConfigs()}, noBar:true, time:entry.grafiek.t});
  else viewer.show(sceneSpec(m, entry.scene));
  if (focus) { const t = $(focus, root); (t && !t.disabled ? t : $('[aria-current=step]', root)).focus({preventScroll:true}); }
}

/* ---------- Oefenen ---------- */
const levels = [...modules.map(m => ({id:m.id, name:m.name, pool:m.vragen.map(v => ({v, m}))})),
  {id:'mix', name:'Alles door elkaar', pool:moves.flatMap(m => m.vragen.map(v => ({v, m})))}];

function supportDots() {
  const i = SUPPORT.indexOf(R.support);
  return `<span class="sup" title="Hoeveel hulp je krijgt">${[0, 1, 2].map(k => `<i class="${k <= 2 - i ? 'on' : ''}"></i>`).join('')} ${SUP_LABEL[R.support]}</span>`;
}

function renderPractice() {
  const root = sections.oefen;
  if (R && R.klaar) return renderResult(root);
  if (R) return renderQuestion(root);
  const next = levels.find(l => !PROG[l.id]?.mastered) || levels.at(-1);
  root.innerHTML = `<section class="card"><h2>Leerpad</h2>
    <p class="hand">Werk van boven naar beneden. Je begint met veel hulp. Gaat het goed, dan wordt de hulp minder. Maak je een fout, dan krijg je weer meer hulp.</p>
    <p>Elke ronde heeft ${ROUND_LEN} vragen over het beeld. Met ${MASTER} foutloos beheers je het onderdeel.</p>
    <ol class="path">${levels.map((l, i) => { const p = PROG[l.id] || {}; return `<li class="${p.mastered ? 'mastered' : ''} ${l === next ? 'next' : ''}">
      <span class="lvnum">${p.mastered ? '✓' : i + 1}</span>
      <div class="lvtxt"><strong>${esc(l.name)}</strong><span class="small">${l.pool.length} vragen</span></div>
      <div class="lvact"><button type="button" class="btn sec" data-start="${l.id}">Start<span class="sr-only"> ${esc(l.name)}</span></button><span class="small">${p.mastered ? 'beheerst' : p.best != null ? `beste: ${p.best} van ${ROUND_LEN}` : 'nog niet gedaan'}</span></div></li>`; }).join('')}</ol>
    <p class="small">Je voortgang blijft bewaard in deze browser.</p></section>`;
  root.querySelectorAll('[data-start]').forEach(b => b.onclick = () => startRound(b.dataset.start));
  const m = module.id === 'practicum' ? modules[0] : module;
  if (module.id === 'practicum') viewer.show({graph:{choiceA:'lopen', choiceB:'springen', grootheid:'afstand', configs:practicumConfigs()}, noBar:true});
  else viewer.show({...sceneSpec(m, {a:m.pair[0], at:'afzet'}), muscles:false, joints:false, lines:false, noTime:true, chain:false, showMeasure:false});
}

function startRound(id) {
  const level = levels.find(l => l.id === id);
  const picks = shuffle(level.pool).slice(0, ROUND_LEN);
  R = {level:id, items:picks, i:0, goed:0, fout:0, hints:0, support:'full', streak:0, res:[]};
  newQuestion();
  render();
  focusQuestion();
}

function focusQuestion() {
  sections.oefen.querySelector('h2')?.focus({preventScroll:true});
  // Op een smal scherm staat het beeld boven de vraag: laat beeld en vraag samen zien.
  if (matchMedia('(max-width: 880px)').matches) $('#beeld').scrollIntoView({block:'start'});
  else sections.oefen.scrollIntoView({block:'nearest'});
}

function newQuestion() {
  const {v, m} = R.items[R.i];
  const swap = !!v.scene?.wissel && Math.random() < .5;
  const letters = ['A', 'B', 'C', 'D', 'E', 'F'];
  Q = {v, m, swap, solved:false, fout:false, hint:false, tried:[], feedback:'', kind:'',
    order:v.opties ? shuffle(v.opties.map((o, i) => i)) : null,
    marks:v.type === 'wijs' ? shuffle(v.kandidaten).map((id, i) => ({id, letter:letters[i]})) : null};
}

function questionSpec(after = false) {
  const {v, m, swap} = Q;
  if (v.grafiek) return {graph:{choiceA:'lopen', choiceB:'springen', grootheid:v.grafiek.grootheid, configs:practicumConfigs()}, noBar:true, time:v.grafiek.t*2};
  const scene = after && v.na ? v.na : v.scene;
  let keys = [scene.a, scene.b].filter(Boolean);
  if (swap && keys.length === 2 && !(after && v.na)) keys = keys.reverse();
  const configs = keys.map(k => ({...m.presets[k].config}));
  return {id:m.id, configs, labels:keys.map((_, i) => keys.length > 1 ? `Uitvoering ${i ? 'B' : 'A'}` : 'Het beeld'), tags:after ? keys.map(k => m.presets[k].verdict) : null,
    times:configs.map(c => phaseTime(m.id, c, scene.at)), zoom:scene.zoom || 'heel', muscles:after ? true : !!scene.spieren, joints:after, lines:!!scene.lijnen,
    front:!!scene.voor, act:after, chain:!!scene.keten || after, lockLayers:!after, showMeasure:after || (!!scene.lijnen && keys.length > 1),
    markers:!after && v.type === 'wijs' ? {soort:v.soort, items:Q.marks, tried:Q.tried, onPick:pickMark} : null};
}

function letterFor(goodFirst) {
  // In de tekst van een vraag staat {goed} voor de betere uitvoering. Die staat links (A), behalve als het beeld gewisseld is.
  return goodFirst ? (Q.swap ? 'B' : 'A') : (Q.swap ? 'A' : 'B');
}
const fill = text => text.replace(/\{goed\}/g, () => letterFor(true)).replace(/\{minder\}/g, () => letterFor(false));

function hintBlock() {
  if (R.support === 'none' || Q.solved) return '';
  return `<div><button type="button" class="btn sec hintbtn" id="vraaghint" aria-expanded="${Q.hint}">Hint</button>${Q.hint ? `<p class="hand">${esc(Q.v.hint)}</p>` : ''}</div>`;
}

function cue() {
  if (R.support !== 'full' || Q.solved) return '';
  const t = Q.v.type === 'wijs' ? 'Klik in het beeld op de letter bij jouw antwoord. Zoom in als de letters dicht bij elkaar staan.'
    : Q.v.type === 'getal' ? 'Schrijf eerst op wat je weet. Kies dan de formule.' : 'Kijk eerst goed naar het beeld. Lees daarna alle antwoorden.';
  return `<p class="small sb-cue">${t}</p>`;
}

function renderQuestion(root) {
  const {v, m} = Q;
  const level = levels.find(l => l.id === R.level);
  const kind = {mc:'kies', wijs:'wijs aan', getal:'reken'}[v.type];
  let body = '';
  if (v.type === 'mc') body = `<div class="choices sb-choices">${Q.order.map(i => { const o = v.opties[i]; const state = Q.solved && o.ok ? 'ok' : Q.tried.includes(i) ? 'no' : ''; return `<button type="button" class="choice ${state}" data-opt="${i}" ${Q.solved || Q.tried.includes(i) ? 'disabled' : ''}>${esc(fill(o.t))}</button>`; }).join('')}</div>`;
  if (v.type === 'wijs') body = `<p>Klik in het beeld op een letter. Je kunt ook met Tab naar de letters gaan.</p><div class="choices sb-choices">${Q.marks.map(mk => { const state = Q.solved && mk.id === v.goed ? 'ok' : Q.tried.includes(mk.id) ? 'no' : ''; return `<button type="button" class="opt ${state}" data-pick="${mk.id}" ${Q.solved || Q.tried.includes(mk.id) ? 'disabled' : ''}>Punt ${mk.letter}</button>`; }).join('')}</div>`;
  if (v.type === 'getal') body = `<form class="inrow" id="getalform"><label for="getal" class="small" style="width:100%">Jouw antwoord in ${esc(v.eenheid)}</label>
    <input id="getal" inputmode="decimal" autocomplete="off" ${Q.solved ? 'disabled' : ''}><span>${esc(v.eenheid)}</span><button class="btn" ${Q.solved ? 'disabled' : ''}>Controleer</button></form>`;
  root.innerHTML = `<div class="qhead"><span>${esc(level.name)} · vraag ${R.i + 1} van ${R.items.length}</span><span class="tag">${kind}</span>${supportDots()}<span class="grow"></span><button type="button" class="link" id="stop">Stoppen</button></div>
    <section class="card step"><h2 tabindex="-1"><span class="num">${R.i + 1}</span> ${esc(v.vraag)}</h2>
      ${R.level === 'mix' ? `<p class="small">Onderdeel: ${esc(m.name)}</p>` : ''}
      ${cue()}${body}${hintBlock()}
      <div class="fb ${Q.kind}" id="vraagfb" role="status">${Q.feedback}</div><div id="nextwrap"></div></section>`;
  $('#stop', root).onclick = () => { R = null; Q = null; render(); };
  const hb = $('#vraaghint', root);
  if (hb) hb.onclick = () => { if (!Q.hint) { Q.hint = true; R.hints++; } renderQuestion(root); $('#vraaghint', root)?.focus(); };
  root.querySelectorAll('[data-opt]').forEach(b => b.onclick = () => answerOption(+b.dataset.opt));
  root.querySelectorAll('[data-pick]').forEach(b => b.onclick = () => pickMark(b.dataset.pick));
  $('#getalform', root)?.addEventListener('submit', e => { e.preventDefault(); answerNumber($('#getal', root).value); });
  if (Q.solved) showNext(root);
  viewer.show({...questionSpec(Q.solved), noTime:!Q.solved});
}

function wrong(text) {
  Q.fout = true;
  Q.feedback = `<strong>Niet goed.</strong> ${text} Probeer het nog eens.`;
  Q.kind = 'bad';
  if (R.support !== 'full') { R.support = SUPPORT[Math.max(0, SUPPORT.indexOf(R.support) - 1)]; Q.supportNote = `<div class="fb info">Je krijgt weer meer hulp: <strong>${SUP_LABEL[R.support]}</strong>.</div>`; }
  R.streak = 0;
  renderQuestion(sections.oefen);
}

function right() {
  Q.solved = true;
  const clean = !Q.fout;
  clean ? R.goed++ : R.fout++;
  R.res.push({ok:clean, t:Q.v.vraag});
  Q.feedback = `<strong>Goed!</strong> ${esc(Q.v.uitleg || '')}${Q.v.na ? ' Kijk naar het beeld.' : ' In het beeld zie je nu welke spieren werken en welke gewrichten belast worden.'}`;
  Q.kind = 'good';
  let note = Q.supportNote || '';
  if (clean) {
    R.streak++;
    const i = SUPPORT.indexOf(R.support), need = R.support === 'full' ? 2 : 3;
    if (i < 2 && R.streak >= need) { R.support = SUPPORT[i + 1]; R.streak = 0; note = `<div class="fb good">Goed bezig! Bij de volgende vraag krijg je minder hulp: <strong>${SUP_LABEL[R.support]}</strong>.</div>`; }
  }
  Q.note = note;
  renderQuestion(sections.oefen);
  $('#verder')?.focus();
}

function showNext(root) {
  const last = R.i === R.items.length - 1;
  $('#nextwrap', root).innerHTML = `${Q.note || ''}<div class="actions" style="margin-top:10px"><button type="button" class="btn" id="verder">${last ? 'Bekijk je resultaat' : 'Volgende vraag →'}</button></div>`;
  $('#verder', root).onclick = () => {
    R.i++;
    if (R.i >= R.items.length) {
      R.klaar = true; Q = null;
      const p = PROG[R.level] || {};
      p.best = Math.max(p.best || 0, R.goed);
      if (R.goed >= MASTER) p.mastered = true;
      PROG[R.level] = p; save('leerpad', PROG);
    } else newQuestion();
    render();
    focusQuestion();
  };
}

function answerOption(i) {
  if (Q.solved) return;
  const o = Q.v.opties[i];
  if (o.ok) return right();
  Q.tried.push(i);
  wrong(esc(fill(o.fb || Q.v.hint)));
}

function pickMark(id) {
  if (Q.solved || Q.tried.includes(id)) return;
  if (id === Q.v.goed) return right();
  Q.tried.push(id);
  const info = Q.v.soort === 'spier' ? muscles[id] : joints[id];
  const name = Q.v.soort === 'spier' ? info.naam : `${info.naam} (${info.uitleg})`;
  wrong(`Dat is de ${name.charAt(0).toLowerCase() + name.slice(1)}.`);
}

function answerNumber(raw) {
  if (Q.solved) return;
  const value = Number(String(raw).trim().replace(/\s/g, '').replace(',', '.'));
  if (!String(raw).trim() || !Number.isFinite(value)) { Q.feedback = '<strong>Let op.</strong> Vul een getal in. Gebruik een komma voor decimalen.'; Q.kind = 'hint'; renderQuestion(sections.oefen); return; }
  if (Math.abs(value - Q.v.antwoord) <= Q.v.marge) return right();
  const known = (Q.v.fouten || []).find(f => Math.abs(value - f.waarde) <= f.marge);
  wrong(known ? esc(known.fb) : `${esc(fmt(value, 3))} ${esc(Q.v.eenheid)} klopt niet. ${esc(Q.v.hint)}`);
}

function renderResult(root) {
  const passed = R.goed >= MASTER;
  root.innerHTML = `<section class="card"><h2 tabindex="-1">Resultaat</h2>
    <div class="sumgrid"><div><b>${R.goed}</b>goed</div><div><b>${R.fout}</b>met een fout</div><div><b>${R.hints}</b>hints</div></div>
    ${passed ? `<div class="fb good"><strong>Onderdeel beheerst.</strong> Ga verder met het volgende onderdeel.</div>` : `<div class="fb bad"><strong>Nog niet gehaald.</strong> Je hebt ${MASTER} van de ${R.items.length} vragen foutloos nodig. Bekijk de Uitleg en oefen dit onderdeel nog een keer.</div>`}
    <ul class="reslist">${R.res.map(r => `<li><span class="mk ${r.ok ? 'ok' : 'no'}">${r.ok ? '✓' : '✗'}</span>${esc(r.t)}</li>`).join('')}</ul>
    <div class="actions"><button type="button" class="btn" id="terug">Naar het leerpad</button></div></section>`;
  $('#terug', root).onclick = () => { R = null; render(); };
}

/* ---------- Voor de docent ---------- */
$('#modelgrenzen').innerHTML = `
  <p>Voor vmbo-TL en havo bovenbouw (LO2, BSM, biologie, NaSk). Per beweging zie je een goede en een minder goede uitvoering naast elkaar, met spieren die oplichten en gewrichten die belast worden. Oefenen bevat vragen op het beeld: fase herkennen, spiergroep kiezen, uitvoeringen vergelijken, voorspellen, aanwijzen en rekenen. Rekenvragen geven hun eigen getallen in de vraag; ze lezen niets af uit het model.</p>
  <h3>Wat het beeld wel en niet is</h3>
  <ul><li><strong>Meetwaarden als richting.</strong> De tabel en het beeld tonen geen getallen meer, alleen een richting: hoger of lager, meer of minder, langer of korter, of gelijk (een verschil onder 2 % telt als gelijk). Twee uitvoeringen worden met elkaar vergeleken. Bij één uitvoering vergelijkt de tabel met de eerste voorbeelduitvoering van die beweging, of met de tweede als je de eerste al bekijkt. Het model rekent intern wel met getallen. Die getallen zijn <strong>lesaannames</strong> om het verschil zichtbaar te maken, geen metingen aan echte sporters; daarom staan ze niet in beeld. De schuifregelaars bij Vrij proberen en de grafieken bij <em>Grafieken van bewegingen</em> tonen nog wel getallen: dat zijn instellingen en natuurkundige grootheden die de leerling zelf kiest.</li>
  <li><strong>Figuur.</strong> Een zelfgetekende sporter in zijaanzicht, met lengtes van de lichaamsdelen volgens de verhoudingen van Winter (lengte ongeveer 1,80 m). Spieren zijn vereenvoudigde vlakken op de plek van de spiergroep, geen anatomische tekening. Alleen de spieren aan de kant van de kijker worden getoond.</li>
  <li><strong>Spieren en gewrichten.</strong> Welke spier in welke fase werkt komt uit Novacheck (1998) voor lopen en Seroyer e.a. (2010) voor werpen. Volle kleur = spier verkort (concentrisch), strepen = spier remt af (excentrisch), gestippelde rand = houdt vast (isometrisch). De dikte van de ring bij een gewricht is een grove indeling in licht, middel en zwaar, geen gemeten kracht.</li>
  <li><strong>Hardlopen.</strong> Paslengte = snelheid : passen per seconde. De voet landt in het model 0,35 × paslengte − 0,22 m vóór de heup (minimaal 4 cm, maximaal 40 cm), en komt los 0,5 m achter de heup. De contacttijd is die afstand gedeeld door de snelheid. Zo wordt de steunfase korter bij een hoger tempo: van ongeveer 33 % bij langzaam joggen tot ongeveer 21 % bij 8 m/s. Novacheck noemt ongeveer 39 % bij hardlopen, 36 % bij sprinten en 22 % bij topsprinters: het model zit bij joggen dus wat lager. De remkracht is een schatting: de kracht van de vloer wijst ongeveer langs het been, met een piek volgens een halve sinus. Gebruik de getallen om te vergelijken, niet als meetwaarde.</li>
  <li><strong>Pasfrequentie.</strong> Heiderscheit e.a. (2011, 45 recreatieve lopers op een loopband) vonden bij +5 % en +10 % passen bij gelijke snelheid: minder op-en-neer gaan van het zwaartepunt, minder remimpuls, een kleinere afstand tussen voet en zwaartepunt bij de landing en minder energieopname in de knie (ongeveer 20 % en 34 % minder). Het gaat om een kort effect bij gezonde lopers.</li>
  <li><strong>Voetlanding.</strong> Anderson e.a. (2020, 53 studies): geen verschil in loopeconomie tussen gewone hiel- en voorvoetlopers; overstappen maakt je op korte termijn minder zuinig; voorvoet verlaagt de belasting op de knie en verhoogt die rond de enkel; het verband met blessures kon niet worden vastgesteld; overstappen wordt voor een blessurevrije hiellander niet aangeraden.</li>
  <li><strong>Springen.</strong> In de lucht werkt alleen de zwaartekracht (g = 9,81 m/s²). Bij afzet en landing gebruikt het model een constante versnelling. Kracht van de vloer = m(g + a). Zakken bij landen = landingssnelheid × remtijd : 2. Echte krachtpieken zijn hoger en korter. Het vooraanzicht is schematisch: het laat alleen zien of de knieën boven de voeten blijven.</li>
  <li><strong>Werpen.</strong> De bewegingen zijn schematisch. De balsnelheid bij loslaten is een keuze (20 m/s met het hele lichaam, 14 m/s met alleen de arm); dat verschil is een lesaanname, geen meting. De grafiek van de keten toont alleen de volgorde van de pieken. Seroyer e.a. noemen als volgorde: bekken (piek ongeveer 400–700°/s), romp, elleboogstrekking (ongeveer 2250°/s) en binnenwaartse draaiing van de schouder (7000–9000°/s), net na het loslaten. Kibler en Chandler (aangehaald door Seroyer): 20 % minder energie uit heup en romp vraagt 34 % meer draaisnelheid van de schouder voor dezelfde kracht op de hand. De baan wordt na het loslaten berekend met luchtweerstand ∝ v². In het model hangt de balsnelheid niet af van de hoek; in werkelijkheid kun je bij een lagere hoek vaak harder gooien, waardoor de beste hoek nog lager ligt.</li>
  <li><strong>Krachtoefeningen.</strong> Alleen het moment van de externe last telt: moment = gewicht × horizontale momentarm. Lichaamsgewicht, versnellingen en spierkrachten zijn weggelaten.</li>
  <li><strong>Balans.</strong> Statisch model in één vlak: het zwaartepunt is het gewogen gemiddelde van de lichaamsdelen; de steunrand is de zijprojectie van de voeten.</li>
  <li><strong>Mannen en vrouwen.</strong> Aangetoond: gemiddeld verschil in kracht (Miller e.a. 1993: vrouwen ongeveer 52 % van de kracht van mannen in het bovenlichaam en 66 % in de benen, vooral door kleinere spiervezels); grotere knie-abductie (knieën naar binnen) bij landen als voorspeller van een kruisbandblessure bij vrouwelijke sporters (Hewett e.a. 2005); een hoger risico op een voorste kruisbandblessure bij vrouwen in contactsporten zoals voetbal, basketbal en hockey (Montalvo e.a. 2019; in sommige andere sportgroepen geen significant verschil). Niet aangetoond: dat vrouwen een andere beste techniek nodig hebben. Het lab geeft daarom voor iedereen dezelfde adviezen.</li>
  <li><strong>Spiernamen.</strong> Nederlandse namen zoals ze in biologie- en LO-methodes voorkomen (vierhoofdige dijbeenspier, tweehoofdige en driehoofdige armspier, kuitspier met achillespees, voorste scheenbeenspier, deltaspier, grote borstspier, rechte en schuine buikspieren, rugspieren, bilspieren, hamstrings, heupbuigers). De rotatorenmanchet staat er als "schouderspieren achterkant" met de vakterm erbij. Controleer of de namen aansluiten bij de methode van jouw school.</li></ul>
  <h3>Bronnen</h3>
  <ul>
  <li><a href="https://doi.org/10.1249/MSS.0b013e3181ebedf4">Heiderscheit e.a. (2011) · Effects of step rate manipulation on joint mechanics during running. Med Sci Sports Exerc 43(2), 296–302</a></li>
  <li><a href="https://doi.org/10.1007/s40279-019-01238-y">Anderson e.a. (2020) · What are the benefits and risks associated with changing foot strike pattern during running? Sports Med 50, 885–917</a></li>
  <li><a href="https://doi.org/10.1016/S0966-6362(97)00038-6">Novacheck (1998) · The biomechanics of running. Gait Posture 7, 77–95</a></li>
  <li><a href="https://doi.org/10.1177/1941738110362656">Seroyer e.a. (2010) · The kinetic chain in overhand pitching. Sports Health 2(2), 135–146</a></li>
  <li><a href="https://doi.org/10.1007/BF00235103">Miller e.a. (1993) · Gender differences in strength and muscle fiber characteristics. Eur J Appl Physiol 66, 254–262</a></li>
  <li><a href="https://doi.org/10.1177/0363546504269591">Hewett e.a. (2005) · Biomechanical measures of neuromuscular control and valgus loading of the knee predict ACL injury risk in female athletes. Am J Sports Med 33(4), 492–501</a></li>
  <li><a href="https://doi.org/10.4085/1062-6050-407-16">Montalvo e.a. (2019) · Anterior cruciate ligament injury risk in sport: a systematic review and meta-analysis of injury incidence by sex and sport classification. J Athl Train 54(5), 472–482</a></li>
  <li>Winter (2009) · Biomechanics and motor control of human movement, 4e druk (verhoudingen van lichaamsdelen)</li>
  <li><a href="https://openstax.org/books/university-physics-volume-1/pages/4-3-projectile-motion">OpenStax · projectielbeweging</a> · <a href="https://openstax.org/books/university-physics-volume-1/pages/6-4-drag-force-and-terminal-speed">luchtweerstand</a> · <a href="https://openstax.org/books/university-physics-volume-1/pages/10-6-torque">moment en momentarm</a></li>
  <li><a href="../bewegingslab/index.html">Oefenlab · Bewegingsdiagrammen</a></li></ul>`;

const terug = UitlegHulp.hervat(), hervatModule = terug && kiesStap(terug);
if (hervatModule) history.replaceState(null, '', `#${hervatModule.id}/uitleg`);
route();
