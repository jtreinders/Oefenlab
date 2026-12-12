import { amfolyten, titreren, oplosbaarheid } from './zuur-en-zout.js';
import { organisch, reacties, polymeren } from './organisch.js';
import { rekenen, spectroscopie, enzymen, thermodynamica } from './meten-en-rekenen.js';
import { grafiek, tekenBeeld } from './beeld.js';
import { fmt } from './hulpen.js';
import { leesGetal, sigCijfers, sig } from '../chemisch-rekenlab/vwo-model.js';

const LABS = { amfolyten, titreren, oplosbaarheid, rekenen, organisch, reacties, polymeren, spectroscopie, enzymen, thermodynamica };
const zoek = new URLSearchParams(location.search);
const id = Object.hasOwn(LABS, zoek.get('proef')) ? zoek.get('proef') : 'oplosbaarheid';
const lab = LABS[id];
const $ = s => document.querySelector(s);
const N = 6;
const random = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const velden = Object.fromEntries(lab.invoer.map(v => [v.id, v.start]));
const basis = { ...velden };
const sleutel = `verdieping-${id}-voortgang`;
let stand = 'vrij', stap = 0, ronde, animatie, stopDruppel, uitlegTimer;
const metingen = [];
let meetrij;
let monster;
let monsterBeantwoord = false;
let voortgang = {};
try {
  const bewaard = JSON.parse(localStorage.getItem(sleutel));
  if (bewaard && typeof bewaard === 'object' && !Array.isArray(bewaard)) voortgang = bewaard;
} catch {}
const stil = matchMedia('(prefers-reduced-motion: reduce)');

document.title = `${lab.titel} · Oefenlab`;
$('.logo').textContent = lab.titel;
$('#niveau').textContent = lab.niveau;
$('#terug-lab').href = lab.terug[0];
$('#terug-lab').textContent = '← ' + lab.terug[1];
$('#intro').textContent = 'Hier zijn geen opgaven en geen score. ' + lab.intro;
$('#onderzoek').textContent = lab.vraag;
$('#model').textContent = lab.model;
$('#drie-niveaus').innerHTML = ['Macroscopisch', 'Microscopisch', 'Symbolisch'].map((naam, i) =>
  `<div><dt>${naam}</dt><dd>${lab.niveaus[i]}</dd></div>`).join('');
$('#bronnen').innerHTML = lab.bronnen.map(([naam, url]) => `<li><a href="${url}">${naam}</a></li>`).join('');
$('#werkpakket').innerHTML = Object.entries(LABS).map(([key, l]) =>
  `<option value="${key}" ${key === id ? 'selected' : ''}>${l.titel}</option>`).join('');
$('#werkpakket').addEventListener('change', e => {
  location.search = new URLSearchParams({ proef: e.target.value });
});

function tabel(rijen) {
  if (!rijen) return '';
  const [kop, ...rest] = rijen;
  return `<table class="meet-tabel"><thead><tr>${kop.map(k => `<th scope="col">${k}</th>`).join('')}</tr></thead>
    <tbody>${rest.map(r => `<tr>${r.map(k => `<td>${k}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
}

function tekenen(s = velden) {
  for (const v of lab.invoer) {
    const regel = document.getElementById('veld-' + v.id).closest('.invoer');
    regel.hidden = v.alleen ? !v.alleen(velden) : false;
    const uit = regel.querySelector('output');
    if (uit) uit.value = fmt(velden[v.id]);
  }
  const onbekend = lab.onbekend && s.monster === 'onbekend' && s.m !== 'licht';
  const m = lab.proef(onbekend ? { ...s, stof: monster } : s);
  meetrij = m.meetrij;
  $('#proefkeuze').hidden = !(stand === 'vrij' && onbekend);
  tekenBeeld($('#beeld'), m.beeld);
  $('#meetkop').textContent = m.grafiek && m.beeld ? 'Model en metingen' : m.grafiek ? 'Meetgrafiek' : 'Model';
  $('#grafiek').innerHTML = m.grafiek ? grafiek(m.grafiek) : '';
  if ($('#bijschrift').textContent !== m.tekst) $('#bijschrift').textContent = m.tekst;
  $('#meetwaarden').innerHTML = m.waarden.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('');
  $('#meetgegevens').innerHTML = tabel(m.tabel);
}

if (lab.onbekend) {
  const nieuweStof = () => {
    const over = lab.onbekend.filter(([id]) => id !== monster);
    monster = over[random(0, over.length - 1)][0];
    monsterBeantwoord = false;
  };
  nieuweStof();
  $('#proefkeuze').innerHTML = `<form>
    <label for="identificatie">Identificeer de onbekende stof</label>
    <select id="identificatie" required><option value="">Maak een keuze</option>
    ${lab.onbekend.map(([v, n]) => `<option value="${v}">${n}</option>`).join('')}</select>
    <div class="knoppen"><button class="btn" type="submit">Controleer</button>
    <button class="btn sec" type="button" id="ander-monster">Ander monster</button></div>
    <p class="fb" id="monster-feedback" role="status"></p></form>`;
  const fb = $('#monster-feedback');
  $('#proefkeuze form').addEventListener('submit', event => {
    event.preventDefault();
    if (monsterBeantwoord) return;
    monsterBeantwoord = $('#identificatie').value === monster;
    fb.className = 'fb ' + (monsterBeantwoord ? 'good' : 'bad');
    fb.textContent = monsterBeantwoord
      ? 'Goed. Onderbouw je antwoord met minstens twee signalen uit verschillende methoden.'
      : 'Vergelijk de karakteristieke IR-band met de molecuulpiek in het massaspectrum.';
  });
  $('#ander-monster').addEventListener('click', () => {
    nieuweStof();
    $('#identificatie').value = '';
    fb.textContent = '';
    tekenen();
  });
}

if (lab.logMeting) {
  const knop = document.createElement('button');
  knop.type = 'button';
  knop.className = 'btn sec';
  knop.textContent = 'Noteer meting';
  knop.addEventListener('click', () => {
    if (!meetrij || metingen.length >= 12) return;
    metingen.push(meetrij);
    $('#meetlog-tabel').innerHTML = tabel([lab.logMeting, ...metingen]);
    $('#meetlog').hidden = false;
    knop.disabled = metingen.length >= 12;
    if (knop.disabled) $('#meetlog-wis').focus();
  });
  $('#proefknoppen').append(knop);
  $('#meetlog-wis').addEventListener('click', () => {
    metingen.length = 0;
    $('#meetlog').hidden = true;
    knop.disabled = false;
    knop.focus();
  });
}

function verplaats(id, v) {
  const invoer = document.getElementById('veld-' + id);
  invoer.value = v;
  velden[id] = +invoer.value;
  tekenen();
}

for (const v of lab.invoer) {
  const elk = document.createElement('div');
  elk.className = 'invoer';
  const veld = 'veld-' + v.id;
  elk.innerHTML = `<label for="${veld}">${v.label}</label>` + (v.opties
    ? `<select id="${veld}">${v.opties.map(([key, label]) => `<option value="${key}">${label}</option>`).join('')}</select>`
    : `<output for="${veld}"></output><input type="range" id="${veld}" min="${v.min}" max="${v.max}" step="${v.stap}">`);
  const invoer = elk.querySelector('#' + veld);
  invoer.value = v.start;
  invoer.addEventListener(v.opties ? 'change' : 'input', () => {
    pauze();
    velden[v.id] = v.opties ? invoer.value : +invoer.value;
    tekenen();
  });
  $('#instellingen').append(elk);
}

for (const k of lab.knoppen ?? []) {
  const knop = document.createElement('button');
  knop.type = 'button';
  knop.className = 'btn sec';
  knop.textContent = k.label;
  knop.addEventListener('click', () => {
    if (velden[k.veld] >= 50) return;
    verplaats(k.veld, Math.min(50, velden[k.veld] + k.stap));
    const b = $('#beeld svg');
    if (!b || stil.matches) return;
    b.classList.remove('druppelt');
    clearTimeout(stopDruppel);
    requestAnimationFrame(() => { if (stand === 'vrij') b.classList.add('druppelt'); });
    stopDruppel = setTimeout(() => b.classList.remove('druppelt'), 520);
  });
  $('#proefknoppen').append(knop);
}
if (lab.knoppen) {
  const herstel = document.createElement('button');
  herstel.className = 'btn sec';
  herstel.textContent = 'Opnieuw';
  herstel.addEventListener('click', () => verplaats('v', 0));
  $('#proefknoppen').append(herstel);
}
if (lab.speel) {
  $('#proefknoppen').innerHTML = '<button type="button" class="btn" id="speel">▶ Speel af</button><button type="button" class="btn sec" id="herstel">Opnieuw</button>';
  $('#speel').addEventListener('click', () => {
    if (animatie) { pauze(); return; }
    if (stil.matches) { verplaats(lab.speel, 100); return; }
    if (velden[lab.speel] === 100) verplaats(lab.speel, 0);
    const start = performance.now() - velden[lab.speel] * 24;
    $('#speel').textContent = 'Pauzeren';
    const frame = tijd => {
      const fase = Math.min(100, Math.floor((tijd - start) / 24));
      if (fase !== velden[lab.speel]) verplaats(lab.speel, fase);
      animatie = fase < 100 ? requestAnimationFrame(frame) : undefined;
      if (!animatie) $('#speel').textContent = '▶ Speel af';
    };
    animatie = requestAnimationFrame(frame);
  });
  $('#herstel').addEventListener('click', () => { pauze(); verplaats(lab.speel, 0); });
}

function pauze() {
  cancelAnimationFrame(animatie);
  animatie = undefined;
  if ($('#speel')) $('#speel').textContent = '▶ Speel af';
}
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) return;
  pauze();
  stopUitleg();
});

function stopUitleg() {
  clearInterval(uitlegTimer);
  uitlegTimer = undefined;
  if ($('#speel-uitleg')) $('#speel-uitleg').textContent = '▶ Speel alles af';
}

function uitleg(focus = false) {
  const les = lab.uitleg[stap];
  const focusOpAfspelen = document.activeElement?.id === 'speel-uitleg';
  $('#stappen').innerHTML = `<p class="niveau">Stap ${stap + 1} van ${lab.uitleg.length}</p>
    <h2 tabindex="-1">${les.titel}</h2><p>${les.tekst}</p>
    <div class="stapkeuze" role="group" aria-label="Uitlegstappen">
      ${lab.uitleg.map((l, i) => `<button type="button" class="btn sec" data-stap="${i}" aria-label="Stap ${i + 1}. ${l.titel}"
        aria-pressed="${i === stap}">${i + 1}</button>`).join('')}
    </div>
    <div class="knoppen"><button type="button" class="btn sec" id="vorige" ${stap === 0 ? 'disabled' : ''}>← Vorige</button>
    <button type="button" class="btn" id="volgende-stap" ${stap === lab.uitleg.length - 1 ? 'disabled' : ''}>Volgende →</button>
    <button type="button" class="btn sec" id="speel-uitleg">${uitlegTimer ? 'Pauzeren' : '▶ Speel alles af'}</button></div>`;
  const naar = i => { stopUitleg(); stap = i; uitleg(true); };
  $('#vorige').addEventListener('click', () => naar(stap - 1));
  $('#volgende-stap').addEventListener('click', () => naar(stap + 1));
  $('#stappen').querySelectorAll('[data-stap]').forEach(k => k.addEventListener('click', () => naar(+k.dataset.stap)));
  $('#speel-uitleg').addEventListener('click', () => {
    if (uitlegTimer) { stopUitleg(); return; }
    stap = 0;
    uitlegTimer = setInterval(() => {
      if (stap === lab.uitleg.length - 1) { stopUitleg(); return; }
      stap++;
      uitleg();
    }, 8500);
    uitleg();
    $('#speel-uitleg').focus();
  });
  if (focus) $('#stappen h2').focus();
  else if (focusOpAfspelen) $('#speel-uitleg').focus({ preventScroll: true });
  tekenen({ ...basis, ...les.stand });
}

function vragenkaart(focus = false) {
  const el = $('#ronde');
  if (!ronde) {
    el.innerHTML = `<h2 tabindex="-1">Leerpad</h2><p>Oefen zes vragen per ronde. Bij vijf foutloze vragen heb je de ronde beheerst.</p>
      <ol class="path">${[['begrip', 'Begrijpen', 'Herken het verschijnsel.'], ['toepassen', 'Toepassen', 'Reken of redeneer met nieuwe gegevens.']].map(([key, naam, help]) =>
        `<li><div class="lvtxt"><strong>${naam}</strong><div>${help}</div><div>${voortgang[key] ? '✓ Beheerst' : 'Nog niet beheerst'}</div></div>
          <button type="button" class="btn" data-niveau="${key}" aria-label="Start ${naam}">Start</button></li>`).join('')}</ol>`;
    el.querySelectorAll('[data-niveau]').forEach(knop => knop.addEventListener('click', () => {
      ronde = { niveau: knop.dataset.niveau, i: 0, score: 0, serie: 0, hulp: 0, klaar: false };
      nieuweVraag();
    }));
  } else if (ronde.klaar) {
    if (ronde.score >= 5) {
      voortgang[ronde.niveau] = true;
      try { localStorage.setItem(sleutel, JSON.stringify(voortgang)); } catch {}
    }
    el.innerHTML = `<h2 tabindex="-1">Resultaat</h2><p>${ronde.score} van ${N} foutloos. ${ronde.score >= 5 ? 'Ronde beheerst.' : 'Oefen deze ronde nog een keer.'}</p>
      <button type="button" class="btn" id="stop">Terug naar leerpad</button>`;
  }
  el.querySelector('#stop')?.addEventListener('click', () => { ronde = undefined; vragenkaart(true); });
  if (focus) el.querySelector('h2')?.focus();
}

function nieuweVraag() {
  const el = $('#ronde');
  const q = lab.oefen(random, { i: ronde.i, getallen: ronde.niveau === 'toepassen' });
  let foutloos = true;
  let hintGebruikt = false;
  let beantwoord = false;
  const opties = q.opties?.slice();
  if (opties) for (let i = opties.length - 1; i > 0; i--) {
    const j = random(0, i);
    [opties[i], opties[j]] = [opties[j], opties[i]];
  }
  el.innerHTML = `<div class="qhead"><span>Vraag ${ronde.i + 1} van ${N} · ${['Met hulp', 'Minder hulp', 'Zelfstandig'][ronde.hulp]}</span>
    <button type="button" class="btn sec" id="stop">Stoppen</button></div>
    <h2 tabindex="-1">Jouw vraag</h2><p class="vraagtekst">${q.vraag}</p>
    <form>
      ${opties
        ? `<fieldset><legend>Kies je antwoord</legend>${opties.map((v, i) => `<label class="antwoordoptie"><input type="radio" name="antwoord" value="${i}" required> ${v}</label>`).join('')}</fieldset>`
        : '<label for="getal">Jouw antwoord</label><input id="getal" type="text" name="antwoord" autocomplete="off" required>'}
      <p class="hand" id="hinttekst" ${ronde.hulp === 0 ? '' : 'hidden'}>${q.hint}</p>
      <div class="knoppen"><button class="btn" id="controleer">Controleer</button>
        ${ronde.hulp === 1 ? '<button type="button" class="btn sec" id="hint">Hint</button>' : ''}
        <button type="button" class="btn sec" id="volgende-vraag" hidden>${ronde.i === N - 1 ? 'Bekijk je resultaat' : 'Volgende vraag →'}</button>
      </div>
      <p class="fb" id="feedback" aria-live="polite"></p>
    </form>`;
  const form = el.querySelector('form');
  $('#stop').onclick = () => { ronde = undefined; vragenkaart(true); };
  $('#hint')?.addEventListener('click', () => { $('#hinttekst').hidden = false; hintGebruikt = true; });
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (beantwoord) return;
    const raw = new FormData(form).get('antwoord');
    const getal = opties ? NaN : leesGetal(raw);
    const afgerond = q.significant
      ? Number(new Intl.NumberFormat('en', { maximumSignificantDigits: q.significant, useGrouping: false }).format(q.goed))
      : q.goed;
    const marge = q.significant && sigCijfers(raw) === q.significant ? 1e-12 : q.marge;
    const goed = opties ? opties[Number(raw)] === q.goed : Number.isFinite(getal) && Math.abs(getal - afgerond) <= marge;
    const significantGoed = !q.significant || sigCijfers(raw) === q.significant;
    const fb = $('#feedback');
    if (!goed || !significantGoed) {
      foutloos = false;
      const gericht = q.fouten.find(([waarde]) => typeof waarde === 'number' && Math.abs(waarde - getal) <= Math.abs(waarde) * 0.015)?.[1];
      fb.className = 'fb bad';
      const reden = goed ? 'Rond je antwoord af op drie significante cijfers.' : (gericht || q.hint);
      fb.innerHTML = `<strong>Probeer opnieuw.</strong> ${reden}`;
      return;
    }
    beantwoord = true;
    if (foutloos) ronde.score++;
    ronde.serie = foutloos && !hintGebruikt ? ronde.serie + 1 : 0;
    if (!foutloos) ronde.hulp = Math.max(0, ronde.hulp - 1);
    else if (ronde.hulp < 2 && ronde.serie >= ronde.hulp + 2) { ronde.hulp++; ronde.serie = 0; }
    fb.className = 'fb good';
    const uitkomst = q.significant ? ' ' + sig(afgerond, q.significant) + '.' : '';
    fb.innerHTML = `<strong>Goed!</strong>${uitkomst} ${q.feedback}`;
    form.querySelectorAll('input, #hint').forEach(inp => { inp.disabled = true; });
    $('#controleer').disabled = true;
    $('#volgende-vraag').hidden = false;
    $('#volgende-vraag').focus();
  });
  $('#volgende-vraag').onclick = () => {
    ronde.i++;
    if (ronde.i < N) nieuweVraag();
    else { ronde.klaar = true; vragenkaart(true); }
  };
  el.querySelector('h2').focus();
}

const tabs = [...document.querySelectorAll('[role=tab]')];
function wissel(naam, focus = false) {
  pauze();
  stopUitleg();
  stand = naam;
  for (const tab of tabs) {
    const tabNaam = tab.id.slice(4);
    tab.tabIndex = tabNaam === stand ? 0 : -1;
    tab.setAttribute('aria-selected', String(tabNaam === stand));
    document.getElementById(tabNaam).hidden = tabNaam !== stand;
    if (focus && tabNaam === stand) tab.focus();
  }
  $('.meting').hidden = stand === 'oefen';
  $('#proefnotities').hidden = stand !== 'vrij';
  if (stand === 'vrij') tekenen();
  if (stand === 'uitleg') uitleg();
  if (stand === 'oefen') vragenkaart();
}
tabs.forEach((tab, i) => {
  tab.addEventListener('click', () => wissel(tab.id.slice(4)));
  tab.addEventListener('keydown', e => {
    const index = { ArrowRight: (i + 1) % tabs.length, ArrowLeft: (i + tabs.length - 1) % tabs.length,
      Home: 0, End: tabs.length - 1 }[e.key];
    if (index === undefined) return;
    e.preventDefault();
    wissel(tabs[index].id.slice(4), true);
  });
});
wissel(['oefen', 'vrij', 'uitleg'].includes(location.hash.slice(1)) ? location.hash.slice(1) : 'vrij');
