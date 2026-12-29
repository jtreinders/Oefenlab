import { modules } from './lesstof.js';
import { opgaven } from './oefenen.js';
import { balkModel, betonModel, brugModel, funderingModel, vakwerkModel } from './model.js';
import { f, grafiek, teken } from './beeld.js';
import { grafiekData, metingen } from './meting.js';
import '../../gedeeld/uitleghulp.js';
import { HULP } from './uitleghulp.js';

import { modellen } from './proeven.js';
import { voegProevenToe } from './proeflessen.js';
voegProevenToe(modules, opgaven, HULP);

const $ = id => document.getElementById(id);
const tabs = [...document.querySelectorAll('[data-tab]')];
const ids = Object.keys(modules);
const werkvormen = ['vrij', 'uitleg', 'oefen'];
const opslag = 'bouwtechnieklab_v1';
const minderBeweging = matchMedia('(prefers-reduced-motion: reduce)');
const tabPanel = $('werkblad');
const leesVoortgang = () => {
  try {
    const data = JSON.parse(localStorage.getItem(opslag));
    return Object.fromEntries(ids.filter(id => Number.isInteger(data?.[id]) && data[id] >= 0 && data[id] <= 6)
      .map(id => [id, data[id]]));
  } catch {
    return {};
  }
};
const voortgang = leesVoortgang();
const vrijeProeven = Object.fromEntries(ids.map(id => [id, { ...modules[id].start }]));
const lessen = Object.fromEntries(ids.map(id => [id, 0]));
const rondes = {};
const schoorOpties = { '\\': 'Van linksboven naar rechtsonder ↘', '/': 'Van linksonder naar rechtsboven ↗', X: 'Twee schoren ×', '-': 'Geen schoor' };

let [id, modus] = leesRoute();
let grafiekKeuze = 0;
let meetFractie = .5;
let regeling = null;
let frame = 0;
let vorigeTijd = 0;
let vorigeTekenTijd = 0;
let gepauzeerd = false;

function leesRoute() {
  const [onderdeel, werkvorm] = location.hash.slice(1).split('/');
  return [ids.includes(onderdeel) ? onderdeel : 'beton', werkvormen.includes(werkvorm) ? werkvorm : 'vrij'];
}

function bewaarRoute() {
  history.replaceState(null, '', `#${id}/${modus}`);
}
const actueel = () => modules[id];
const ronde = () => rondes[id];
const vraag = () => opgaven[id][ronde().index];
const instellingen = () => {
  if (modus === 'vrij') return vrijeProeven[id];
  if (modus === 'uitleg') return { ...actueel().start, ...actueel().les[lessen[id]][2] };
  return ronde() && !ronde().klaar ? ronde().instellingen : actueel().start;
};

function model(p) {
  if (modellen[id]) return modellen[id](p);
  if (id === 'beton' || id === 'voorspanning') return betonModel({ staal: 0, ...p });
  if (id === 'fundering') return funderingModel(p);
  if (id === 'balk') return balkModel(p);
  if (id === 'vakwerk') return vakwerkModel({ ...p, schoren: [p.v1, p.v2, p.v3, p.v4].join('') });
  return brugModel(p);
}

function kiesOpties(opties, waarde) {
  return Object.entries(opties).map(([v, label]) => `<option value="${v}"${String(waarde) === v ? ' selected' : ''}>${label}</option>`).join('');
}

function veldenVoor(p, m) {
  const velden = { ...actueel().velden };
  if (id === 'fundering') {
    for (const naam of (p.type === 'paal' ? ['breedte'] : ['palen', 'diepte'])) delete velden[naam];
  }
  if (id === 'vakwerk') {
    for (let i = 1; i <= 4; i++) velden[`v${i}`] = { naam: `Schoor in middenvak ${i}`, opties: schoorOpties };
  }
  if (id === 'brug' && p.type !== 'boog' && p.type !== 'hang') delete velden.hoogte;
  if (m.staven?.length) velden.staaf = { naam: 'Meet een staaf', opties: Object.fromEntries(m.staven.map((s, i) => [
    i, `Staaf ${i + 1} · knopen ${s.i + 1}–${s.j + 1}`,
  ])) };
  return velden;
}
const toonWaarde = (v, eenheid) => `${f(v, 2)}${eenheid === '%' ? '' : ' '}${eenheid}`;
function regelaars(p, m, selectie) {
  return `<div class="bouw-regelaars">${Object.entries(veldenVoor(p, m)).filter(([k]) => !selectie || selectie.includes(k)).map(([k, v]) => {
    const waarde = k === 'staaf' ? Math.min(p[k], m.staven.length - 1) : p[k];
    if (v.opties) return `<div class="bouw-veld"><label for="regel-${k}">${v.naam}</label>
      <select id="regel-${k}" data-regel="${k}">${kiesOpties(v.opties, waarde)}</select></div>`;
    return `<div class="bouw-veld"><label for="regel-${k}">${v.naam}
      <output for="regel-${k}" id="waarde-${k}" aria-hidden="true">${toonWaarde(waarde, v.eenheid)}</output></label>
      <input id="regel-${k}" data-regel="${k}" data-eenheid="${v.eenheid}" type="range"
        min="${v.min}" max="${v.max}" step="${v.stap}" value="${waarde}" aria-valuetext="${toonWaarde(waarde, v.eenheid)}"></div>`;
  }).join('')}</div>`;
}

function vrij() {
  const p = instellingen();
  return `<section class="card">
    <div class="kop"><h2>${actueel().titel}</h2>
      <details class="info"><summary aria-label="Hoe werkt deze proef?"><span>?</span></summary><div>${actueel().hulp}</div></details>
    </div><p>${actueel().opdracht}</p>
    ${regelaars(p, model(p))}
    <div class="bouw-proefknoppen">
      <button class="btn primary" type="button" data-actie="belast">${id === 'montage' ? 'Monteer de ringen' : id === 'dijk' ? 'Verhoog het peil' : 'Bouw de last op'}</button>
      ${'positie' in p ? '<button class="btn sec" type="button" data-actie="rij">Beweeg de last</button>' : ''}
      <button class="btn sec" type="button" data-actie="herstel">Herstel instellingen</button>
    </div>
  </section>`;
}

function uitleg() {
  const stappen = actueel().les;
  const i = lessen[id];
  return `<section class="card">
    <h2>${actueel().titel}</h2>
    <ol class="bouw-stappen" aria-label="Uitlegstappen">${stappen.map(([naam], j) =>
      `<li><button type="button" class="btn sec" data-stap="${j}" aria-label="Stap ${j + 1}: ${naam}"${i === j ? ' aria-current="step"' : ''}>${j + 1}</button></li>`).join('')}</ol>
    <h3 id="les-titel" tabindex="-1">${stappen[i][0]}</h3><p>${stappen[i][1]}</p>
    ${UitlegHulp.html(actueel().stapIds[i], HULP, { titel: stappen[i][0], laatste: i === stappen.length - 1 })}
    <div class="bouw-proefknoppen">
      <button class="btn sec" type="button" data-stap="${i - 1}"${i === 0 ? ' disabled' : ''}>← Vorige</button>
      <button class="btn sec" type="button" data-stap="${i + 1}"${i === stappen.length - 1 ? ' disabled' : ''}>Volgende →</button>
      <button class="btn primary" type="button" data-actie="speel"${minderBeweging.matches ? ' hidden' : ''}>Speel alles af</button>
    </div>
  </section>`;
}

function oefenen() {
  const r = ronde();
  if (!r || r.klaar) {
    return `<section class="card">
      <h2>${r ? 'Resultaat' : actueel().titel}</h2>
      ${r ? `<p><strong>${r.score} van 6</strong> in één keer goed. ${r.score >= 5 ? 'Je beheerst deze ronde.' : 'Gebruik Uitleg om de aanpak te herhalen.'}</p>`
       : '<p>Voorspel wat er gebeurt, stel de proef in en reken met meetwaarden. Met 5 van 6 in één keer goed beheers je de ronde.</p>'}
      ${id in voortgang ? `<p>Beste ronde op dit apparaat: ${voortgang[id]} van 6.</p>` : ''}
      <button class="btn primary" type="button" data-actie="start">${r ? 'Opnieuw' : 'Start'}</button>
    </section>`;
  }
  const v = vraag();
  const keuzevelden = v.opties?.map((optie, i) => `
    <label><input type="radio" name="antwoord" value="${i}"${r.antwoord === String(i) ? ' checked' : ''}${r.goed ? ' disabled' : ''}> ${optie}</label>`).join('');
  return `<section class="card">
    <h2>${actueel().titel}</h2>
    <p class="score">Proef ${r.index + 1} van 6 · ${r.score} foutloos</p>
    <form id="oefen-form">
      <h3 id="proef-titel" tabindex="-1">${v.regel ? 'Stel de proef in' : v.opties ? 'Voorspel' : 'Reken uit'}</h3>
      <p>${v.vraag}</p>
      ${r.hulp > 1 && !r.goed ? `<p class="hand">Aanpak · ${v.hint}</p>` : ''}
      ${v.regel ? regelaars(r.instellingen, model(r.instellingen), v.regel)
        : `<fieldset class="bouw-antwoord"><legend>Jouw antwoord</legend>${keuzevelden ||
          `<label for="reken-antwoord">Waarde in ${v.eenheid}</label><input id="reken-antwoord" type="text"
             inputmode="decimal" autocomplete="off"${r.goed ? ' readonly' : ''}>`}</fieldset>`}
      <div class="bouw-proefknoppen">
        <button class="btn primary" type="submit"${r.goed ? ' disabled' : ''}>Controleer</button>
        <button class="btn sec" type="button" data-actie="hint"${r.goed ? ' disabled' : ''}>Hint</button>
        <button class="btn sec" type="button" data-actie="volgende"${r.goed ? '' : ' hidden'}>${r.index === 5 ? 'Bekijk je resultaat' : 'Volgende vraag →'}</button>
        <button class="btn sec" type="button" data-actie="stop">Stoppen</button>
      </div>
      <div id="feedback" class="fb bouw-feedback" role="status" tabindex="-1"></div>
    </form>
  </section>`;
}

function renderWerkblad() {
  tabPanel.setAttribute('aria-labelledby', `tab-${modus}`);
  tabs.forEach(b => {
    const gekozen = modus === b.dataset.tab;
    b.setAttribute('aria-selected', String(gekozen));
    b.tabIndex = gekozen ? 0 : -1;
  });
  document.body.dataset.werkvorm = modus;
  tabPanel.innerHTML = { vrij, uitleg, oefen: oefenen }[modus]();
  if (modus === 'uitleg') UitlegHulp.koppel({ gaNaar: naarStap });
  if (modus === 'oefen' && ronde() && !ronde().klaar) {
    const invoer = $('reken-antwoord');
    if (invoer) invoer.value = ronde().antwoord;
    toonFeedback();
  }
}

function tekst(idTekst, waarde) {
  const element = $(idTekst);
  if (element.textContent !== waarde) element.textContent = waarde;
}

function renderBeeld(p = instellingen(), tussenbeeld = false) {
  const m = model(p);
  const verborgen = modus === 'oefen' && ronde() && !ronde().klaar && !vraag().regel && !ronde().goed;
  $('constructie').innerHTML = verborgen
    ? '<rect width="650" height="300" fill="#e8f0f7"/><text x="325" y="146" text-anchor="middle">Doe eerst je voorspelling of berekening.</text>'
    : m.beeld ?? teken(id, p, m);
  tekst('beeldnaam', verborgen ? 'Doorsnede na controle' : actueel().titel);
  $('meetvak').hidden = Boolean(verborgen);
  $('legenda').hidden = Boolean(verborgen);
  $('grens').hidden = Boolean(verborgen) || tussenbeeld;
  if (verborgen) {
    tekst('caption', 'Na een juist antwoord kun je het resultaat in het model controleren.');
    tekst('grens', '');
    tekst('kernmeting', '');
    return;
  }
  const { meters, tekst: toestand, grens } = m.data ? m : metingen(id, p, m);
  const kern = id === 'beton' ? [meters[2], meters[4]]
    : id === 'voorspanning' ? [meters[1], meters[2]]
    : id === 'fundering' ? [meters[0], meters.at(-1)]
    : id === 'balk' ? [meters[0], meters[1], meters[4]]
    : id === 'brug' && !m.staven ? [meters[4], meters[3]] : [meters[0], meters[3]];
  tekst('kernmeting', kern.filter(Boolean).map(([naam, waarde]) => `${naam}: ${waarde}`).join(' · ') || 'Geen statische meting');
  if (tussenbeeld && !m.data) return;
  $('grens').hidden = !grens;
  $('metingen').innerHTML = meters.map(([naam, waarde]) => `<div><dt>${naam}</dt><dd>${waarde}</dd></div>`).join('');
  const grond = id === 'fundering';
  $('legenda').innerHTML = `<span><i class="last" aria-hidden="true">↓</i> Belasting</span>
    <span><i class="druk" aria-hidden="true">−</i> ${grond ? 'Grondreactie' : 'Druk'}</span>
    ${grond ? '' : '<span><i class="trek" aria-hidden="true">+</i> Trek</span>'}
    <span>${grond ? 'Zetting' : 'Vervorming'} uitvergroot in de doorsnede</span>`;
  if (m.data) $('legenda').innerHTML = 'Schematische weergave · maten niet op schaal';
  tekst('caption', toestand);
  tekst('grens', grens ? `! ${grens}` : '');
  const labels = id === 'balk' || (id === 'brug' && p.type === 'ligger')
    ? ['Buigend moment', 'Doorbuiging', 'Dwarskracht']
    : id === 'brug' && p.type === 'boog' ? ['Druk langs de boog', 'Doorbuiging', 'Buiging in de boog']
    : id === 'brug' && p.type === 'hang' ? ['Trekkracht in de hoofdkabel', 'Vervorming van de hoofdkabel']
    : actueel().grafieken;
  if (!labels[grafiekKeuze]) grafiekKeuze = 0;
  const keuzeMarkup = kiesOpties(labels, grafiekKeuze);
  if ($('grafiek-keuze').options.length !== labels.length || [...$('grafiek-keuze').options].some((optie, i) => optie.text !== labels[i])) {
    $('grafiek-keuze').innerHTML = keuzeMarkup;
  }
  $('grafiek-keuze').value = grafiekKeuze;
  tekenGrafiek(p, m, labels[grafiekKeuze]);
}

function tekenGrafiek(p, m, label = $('grafiek-keuze').selectedOptions[0].text) {
  const data = m.data ?? grafiekData(id, p, m, grafiekKeuze);
  const diagram = grafiek(data, meetFractie);
  $('grafiek').innerHTML = diagram.beeld;
  $('grafiek').setAttribute('aria-label', label);
  tekst('grafiek-tekst', diagram.beschrijving);
  $('meetpunt-vak').hidden = diagram.aantal < 2;
  if (diagram.aantal >= 2) {
    $('meetpunt').max = diagram.aantal - 1;
    $('meetpunt').value = diagram.index;
    const sleutel = `${data.xLabel} · ${f(diagram.meetX, 2)}`;
    $('meetpunt').setAttribute('aria-valuetext', sleutel);
    tekst('meetpunt-tekst', `${sleutel} · ${diagram.meting}`);
  }
}

const formules = {
  beton: 'M = F × arm. Vóór scheuren is σ = M/W. Daarna volgt de neutrale lijn uit evenwicht van de betondruk en staaltrek.',
  voorspanning: 'Pₑ = P(1 − verliesfractie). Aan de randen telt de uniforme druk −Pₑ/A op bij de buigspanning door M − Pₑe.',
  fundering: 'Gemiddelde gronddruk p = P/A. De zetting volgt uit s = P/k. Per paal verdelen twee veren de kracht over mantel en punt.',
  balk: 'I = bh³/12. Kromming = M/EI. V is de afgeleide van M langs de balk.',
  vakwerk: 'Het model lost Ku = F op. De Euler-knikgrens van een scharnierende staaf is π²EI/L².',
  brug: 'Voor de boog geldt H = M₀(L/2)/f en M = M₀ − Hy. In de hoofdkabel geldt T² = H² + V².',
};
function render() {
  $('module').value = id;
  $('docent').innerHTML = `<p>${actueel().grens}</p><p>${actueel().formule ?? formules[id]}</p>`;
  renderWerkblad();
  renderBeeld();
}

function maakRonde(index = 0, score = 0, hulp = 2) {
  return { index, score, hulp, pogingen: 0, antwoord: '', goed: false, feedback: '', soort: '',
    instellingen: { ...actueel().start, ...opgaven[id][index].instellingen } };
}
function toonFeedback() {
  const r = ronde();
  const fb = $('feedback');
  fb.className = `fb bouw-feedback ${r.soort}`;
  if (!r.feedback) return;
  const oordeel = r.soort === 'good' ? '✓ Goed.' : r.soort === 'bad' ? '✗ Nog niet goed.' : '! Hint.';
  fb.replaceChildren(Object.assign(document.createElement('strong'), { textContent: oordeel }), ` ${r.feedback}`);
}

function controleer() {
  const r = ronde();
  if (r.goed) return;
  const v = vraag();
  if (!v.regel && !r.antwoord.trim()) {
    r.soort = 'hint';
    r.feedback = v.opties ? 'Kies een antwoord.' : 'Vul een getal in.';
    toonFeedback();
    return;
  }
  const m = model(r.instellingen);
  r.goed = v.toets(r.antwoord, r.instellingen, m);
  if (r.goed) {
    if (r.pogingen === 0) r.score++;
    r.soort = 'good';
    r.feedback = typeof v.uitleg === 'function' ? v.uitleg(r.antwoord, r.instellingen, m) : v.uitleg;
    renderWerkblad();
    renderBeeld();
    $('feedback').focus();
  } else {
    r.pogingen++;
    r.soort = 'bad';
    r.feedback = r.pogingen >= 2 && !v.regel ? v.uitleg : v.hint;
    toonFeedback();
  }
}

function stopAnimatie() {
  if (regeling && modellen[id] && modus === 'vrij') {
    for (const key of Object.keys(actueel().velden)) {
      const invoer = $('regel-' + key);
      if (invoer) {
        invoer.value = vrijeProeven[id][key];
        werkSchuifBij(invoer);
      }
    }
  }
  cancelAnimationFrame(frame);
  regeling = null;
  gepauzeerd = false;
  vorigeTijd = 0;
  vorigeTekenTijd = 0;
  $('pauze').hidden = true;
  $('pauze').textContent = 'Pauzeren';
  $('pauze').setAttribute('aria-pressed', 'false');
}

function beginAnimatie(actie) {
  if (minderBeweging.matches) {
    if (actie === 'rij') {
      vrijeProeven[id].positie = 100;
      renderWerkblad();
    }
    renderBeeld();
    return;
  }
  regeling = { actie, tijd: 0, waarde: { ...instellingen() } };
  $('pauze').hidden = false;
  if (actie === 'speel') {
    lessen[id] = 0;
    renderWerkblad();
    renderBeeld();
  }
  frame = requestAnimationFrame(animatie);
}
function animatie(tijd) {
  if (!regeling || gepauzeerd) return;
  if (modellen[id]) {
    const vak = $('constructie').getBoundingClientRect();
    if (vak.bottom <= 0 || vak.top >= innerHeight) {
      vorigeTijd = tijd;
      frame = requestAnimationFrame(animatie);
      return;
    }
  }
  regeling.tijd += vorigeTijd && !document.hidden ? Math.min(tijd - vorigeTijd, 80) : 0;
  vorigeTijd = tijd;
  const { actie, tijd: verstreken, waarde } = regeling;
  if (actie === 'speel') {
    const stap = Math.floor(verstreken / 5600);
    if (stap >= actueel().les.length) {
      stopAnimatie();
      return;
    }
    if (stap !== lessen[id]) {
      lessen[id] = stap;
      renderWerkblad();
      renderBeeld();
    }
  } else if (verstreken >= 2500) {
    if (actie === 'rij') vrijeProeven[id].positie = 100;
    stopAnimatie();

    if (actie === 'rij') $('regel-positie').value = 100;
    if (actie === 'rij') werkSchuifBij($('regel-positie'));
    renderBeeld();
    return;
  } else if (tijd - vorigeTekenTijd > 33) {
    const deel = verstreken / 2500;
    const p = actie === 'rij' ? { ...waarde, positie: 100 * deel } : { ...waarde, P: waarde.P * deel, ...(waarde.q ? { q: waarde.q * deel } : {}) };
    if (modellen[id]) {
      p.fase = verstreken / 1000;
      if (id === 'as') p.F = waarde.F * deel;
      if (id === 'staaf') p.T = waarde.T * deel;
      if (id === 'gat') p.t = waarde.t * deel;
      const velden = actueel().velden;
      for (const key of Object.keys(velden)) {
        const invoer = $('regel-' + key);
        invoer.value = p[key];
        werkSchuifBij(invoer);
      }
    }
    renderBeeld(p, true);
    vorigeTekenTijd = tijd;
  }
  frame = requestAnimationFrame(animatie);
}

function wissel(onderdeel, werkvorm) {
  stopAnimatie();
  if (id !== onderdeel) { grafiekKeuze = 0; meetFractie = .5; }
  id = onderdeel;
  modus = werkvorm;
  bewaarRoute();
  render();
}

// Naar een stap via zijn vaste id: vanuit een hulptekst, of terug van een ander lab.
function naarStap(stapId) {
  const doel = ids.find(key => modules[key].stapIds.includes(stapId));
  if (!doel) return;
  lessen[doel] = modules[doel].stapIds.indexOf(stapId);
  wissel(doel, 'uitleg');
  $('les-titel').focus();
}

function werkSchuifBij(invoer) {
  const waarde = toonWaarde(Number(invoer.value), invoer.dataset.eenheid);
  tekst(`waarde-${invoer.dataset.regel}`, waarde);
  invoer.setAttribute('aria-valuetext', waarde);
}

function bewerk(invoer) {
  const invoerwaarde = invoer.value;
  const sleutel = invoer.dataset.regel;
  stopAnimatie();
  const p = instellingen();
  invoer.value = invoerwaarde;
  p[sleutel] = invoer.type === 'range' || sleutel === 'staaf' ? Number(invoer.value) : invoer.value;
  if (invoer.type === 'range') werkSchuifBij(invoer);
  if (sleutel === 'type' || sleutel.startsWith('v')) {
    if (sleutel === 'type') grafiekKeuze = 0;
    renderWerkblad();
    $(invoer.id)?.focus();
  }
  renderBeeld();
}

$('module').innerHTML = kiesOpties(Object.fromEntries(ids.map(k => [k, modules[k].titel])), id);
$('module').addEventListener('change', e => wissel(e.target.value, modus));
$('grafiek-keuze').addEventListener('change', e => {
  grafiekKeuze = Number(e.target.value);
  meetFractie = .5;
  stopAnimatie();
  renderBeeld();
});
$('meetpunt').addEventListener('input', e => {
  meetFractie = Number(e.target.value) / Number(e.target.max);
  const p = instellingen();
  tekenGrafiek(p, model(p));
});
tabs.forEach((b, i) => {
  b.addEventListener('click', () => wissel(id, b.dataset.tab));
  b.addEventListener('keydown', e => {
    const stap = e.key === 'ArrowRight' ? (i + 1) % tabs.length : e.key === 'ArrowLeft'
      ? (i + tabs.length - 1) % tabs.length : e.key === 'Home' ? 0 : e.key === 'End' ? tabs.length - 1 : -1;
    if (stap < 0) return;
    e.preventDefault();
    wissel(id, tabs[stap].dataset.tab);
    tabs[stap].focus();
  });
});
tabPanel.addEventListener('input', e => {
  if (e.target.matches('input[data-regel]')) bewerk(e.target);
  if (e.target.matches('#reken-antwoord, input[name="antwoord"]')) ronde().antwoord = e.target.value;
});
tabPanel.addEventListener('change', e => {
  if (e.target.matches('select[data-regel]')) bewerk(e.target);
});
tabPanel.addEventListener('submit', e => {
  e.preventDefault();
  controleer();
});
tabPanel.addEventListener('click', e => {
  const knop = e.target.closest('button');
  if (knop?.matches('.uh-knop')) stopAnimatie();   // wie hulp opent, leest: het automatisch afspelen stopt dan
  if (!knop || (!knop.dataset.actie && knop.dataset.stap === undefined)) return;
  stopAnimatie();
  const r = ronde();
  const actie = knop.dataset.actie;
  if (knop.dataset.stap !== undefined) {
    lessen[id] = Number(knop.dataset.stap);
    renderWerkblad();
    renderBeeld();
    $('les-titel').focus();
  } else if (['rij', 'belast', 'speel'].includes(actie)) {
    beginAnimatie(actie);
  } else if (actie === 'hint') {
    r.pogingen++;
    r.feedback = vraag().hint;
    r.soort = 'hint';
    toonFeedback();
  } else {
    if (actie === 'herstel') vrijeProeven[id] = { ...actueel().start };
    if (actie === 'start') rondes[id] = maakRonde();
    if (actie === 'stop') delete rondes[id];
    if (actie === 'volgende' && r.goed) {
      if (r.index < 5) {
        const hulp = Math.max(0, Math.min(2, r.hulp + (r.pogingen ? 1 : -1)));
        rondes[id] = maakRonde(r.index + 1, r.score, hulp);
      }
      else {
        r.klaar = true;
        voortgang[id] = Math.max(voortgang[id] ?? 0, r.score);
        try { localStorage.setItem(opslag, JSON.stringify(voortgang)); } catch {}
      }
    }
    renderWerkblad();
    renderBeeld();
    ($('proef-titel') || tabPanel.querySelector('button'))?.focus();
  }
});

$('pauze').addEventListener('click', () => {
  gepauzeerd = !gepauzeerd;
  $('pauze').textContent = gepauzeerd ? 'Verder' : 'Pauzeren';
  $('pauze').setAttribute('aria-pressed', String(gepauzeerd));
  if (!gepauzeerd) {
    vorigeTijd = 0;
    frame = requestAnimationFrame(animatie);
  } else cancelAnimationFrame(frame);
});
minderBeweging.addEventListener('change', () => {
  stopAnimatie();
  render();
});
window.addEventListener('hashchange', () => wissel(...leesRoute()));
render();
const terugBij = UitlegHulp.hervat();
if (terugBij) naarStap(terugBij);
