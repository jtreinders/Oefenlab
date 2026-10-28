// A2: alleen een beeldadapter; geen eigen weerberekening of toestand in opslag.
import {adapteer, SCENARIOS} from './modeladapter.mjs';
import {LAGEN, WEERASSETS, assetVoorLaag} from './assets.mjs';
const $ = s => document.querySelector(s);
const ns = 'http://www.w3.org/2000/svg';
const actief = Object.fromEntries(LAGEN.map(l => [l.id, l.id !== 'processen']));
function element(tag, attrs = {}, tekst = '') {
  const e = document.createElementNS(ns, tag);
  for (const [k,v] of Object.entries(attrs)) e.setAttribute(k,v);
  e.textContent = tekst; return e;
}
export function startProef(kies, render) {
  document.body.classList.add('wl-proef');
  const doorsnede = document.createElement('details');
  doorsnede.id = 'modelweergave';
  const summary = document.createElement('summary');
  summary.textContent = 'Modeldoorsnede bekijken';
  doorsnede.append(summary);
  $('#landschap').before(doorsnede);
  doorsnede.append($('#landschap'));
  const animatie = document.querySelector('.ol-animatie-bediening');
  if (animatie) doorsnede.append(animatie);
  const extra = document.createElement('details'); extra.id = 'modelkeuzes';
  const kop = document.createElement('summary'); kop.textContent = 'Onderdelen en modellagen'; extra.append(kop);
  const bediening = document.querySelector('.wl-bediening');
  bediening.prepend(extra);
  bediening.querySelectorAll('.wl-groep').forEach(g => extra.append(g));
  const beeldkeuzes = document.createElement('div'); beeldkeuzes.id = 'beeldkeuzes';
  for (const e of [document.querySelector('label[for=focus]'), $('#focus'), $('#laagkeuzes')]) beeldkeuzes.append(e);
  $('#scene').after(beeldkeuzes);
  document.querySelector('.wl-voet').append($('#proef > p:last-child'));
  $('#proef').hidden = false; $('#illustratie').hidden = false;
  for (const keuze of SCENARIOS) {
    const b = document.createElement('button'); b.type = 'button';
    b.textContent = keuze.naam; b.dataset.scenario = keuze.id;
    b.onclick = () => kies(keuze); $('#scenarios').append(b);
  }
  for (const laag of LAGEN) {
    const label = document.createElement('label'), c = document.createElement('input');
    c.type = 'checkbox'; c.checked = actief[laag.id]; c.dataset.illustratielaag = laag.id;
    c.onchange = () => { actief[laag.id] = c.checked; render(); };
    label.append(c, ' ' + laag.naam); $('#illustratielagen').append(label);
  }
  $('#focus').onchange = render;
}
export function tekenIllustratie(resultaat, lagen) {
  const m = adapteer(resultaat), scene = $('#scene');
  scene.querySelectorAll('g').forEach(g => g.remove());
  const past = [500, 3000].includes(m.invoer.berghoogte);
  const model = $('#modelweergave');
  if (!past) { model.open = true; model.dataset.terugval = 'ja'; }
  else if (model.dataset.terugval) { model.open = false; delete model.dataset.terugval; }
  scene.hidden = !past;
  // SVG hidden is not uniformly implemented; the containing box uses HTML hidden.
  scene.style.display = past ? 'block' : 'none';
  const melding = $('#illustratie-status');
  melding.textContent = past ? 'Wolken en neerslag: berekend. Omvang van de wolk: schematisch.' :
    'Voor deze hoogte is nog geen passende illustratie. Gebruik de modeldoorsnede hieronder, of kies een van de vier situaties.';
  document.querySelectorAll('[data-scenario]').forEach(b => {
    const keuze = SCENARIOS.find(s => s.id === b.dataset.scenario);
    b.setAttribute('aria-pressed', keuze.invoer.berghoogte === m.invoer.berghoogte && keuze.invoer.rv === m.invoer.rv && m.invoer.wind === 'aanlandig');
  });
  const fmt = n => n.toLocaleString('nl-NL', {maximumFractionDigits:2});
  const s = m.samenvatting;
  $('#illustratie-waarden').textContent = `Invoer: ${m.invoer.berghoogte} m · RV boven zee ${m.invoer.rv}% · ${m.invoer.wind === 'aanlandig' ? 'wind van zee' : 'wind van land'}. Berekend: top ${fmt(s.tempTop)} °C · neerslag ${fmt(s.regenTotaal)} g/kg lucht · einde ${fmt(s.tempEind)} °C.`;
  const boxes = {overzicht:'0 0 1600 900', kust:'0 60 650 812.5', dal:'300 60 650 812.5', berg:'520 0 650 812.5', bodem:'450 87.5 650 812.5'};
  const smal = matchMedia('(max-width:600px)').matches;
  scene.setAttribute('viewBox', smal ? boxes[$('#focus').value] : boxes.overzicht);
  scene.classList.toggle('wl-focus', smal && $('#focus').value !== 'overzicht');
  if (!past) return;
  const x = p => p.x / 50 * 1600, y = p => 650 - p.z * .16;
  for (const laag of LAGEN) {
    const zichtbaar = actief[laag.id] && (laag.id !== 'weer' || lagen.wolken) && (laag.id !== 'processen' || lagen.stromen);
    const g = element('g', {'data-layer':laag.id, visibility:zichtbaar ? 'visible' : 'hidden'});
    scene.append(g);
    const a = assetVoorLaag(laag.id,m);
    if (a) {
      const img = element('image', {href:a.src, width:1600, height:900, 'data-variant':a.berghoogte ?? 'vast'});
      img.addEventListener('error', () => {
        if (!img.isConnected) return;
        img.remove(); melding.textContent = 'Een illustratielaag kon niet laden. De berekende modeldoorsnede blijft beschikbaar.';
      }, {once:true});
      g.append(img);
    }
    if (laag.id === 'weer') {
      const weerbeeld = (type,p,dy) => {
        const a = WEERASSETS[type];
        const img = element('image', {href:a.src,x:x(p)-a.width/2,y:y(p)-dy-a.height,width:a.width,height:a.height,'data-weerasset':type,'data-x':p.x});
        img.addEventListener('error', () => {
          if (!img.isConnected) return;
          img.replaceWith(element('text', {x:x(p), y:y(p)-dy, class:'wl-weer-terugval'}, type === 'wolk' ? 'Wolk' : type === 'sneeuw' ? '×' : '│'));
          melding.textContent = 'Een weerillustratie ontbreekt. Tekens tonen de berekende wolken of neerslag.';
        }, {once:true}); g.append(img);
      };
      const wolken = m.punten.filter(p => p.wolk);
      // Sample only actual cloudy model points; retain the cloud-zone endpoints.
      // Spacing controls visual density, never condensation or precipitation.
      const ankers = wolken.filter((p,i) => i === 0 || i === wolken.length - 1 || i % 16 === 0);
      for (const p of ankers) weerbeeld('wolk',p,70);
      for (const p of m.punten) if (p.neerslag) weerbeeld(p.neerslag,p,30);
    }
    if (laag.id === 'processen') g.append(element('text', {x:80,y:840,class:'wl-weer-terugval'},'Rivier → zee · infiltratie ↓ (schematisch)'));
  }
}
