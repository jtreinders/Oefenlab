import { element, knop } from './beeld.js';
import { spleten } from './spleten.js';
import { fotoelektrisch } from './fotoelektrisch.js';
import { materiegolf } from './materiegolf.js';
import { onbepaaldheid } from './onbepaaldheid.js';
import { golfpakket } from './golfpakket.js';
import { tunneling } from './tunneling.js';
import { put } from './put.js';
import { orbitalen } from './orbitalen.js';
import { quantumgetallen } from './quantumgetallen.js';
import { lesstof, oefenvragen } from './lesstof.js';
import { oefenbeeld } from './oefenbeeld.js';
import '../../gedeeld/uitleghulp.js';
import { HULP } from './uitleghulp.js';

const $ = id => document.getElementById(id);
const makers = { spleten, fotoelektrisch, materiegolf, onbepaaldheid, golfpakket, tunneling, put, orbitalen, quantumgetallen };
const tabs = [...document.querySelectorAll('[role=tab]')];
const onderdelen = Object.keys(makers);
const vormen = ['vrij', 'uitleg', 'oefenen'];
const moduleKeuze = $('onderdeel');
const vrij = new Map(), les = new Map(), oefenen = new Map();
const progressleutel = 'quantummechanicalab-voortgang';
const minderBeweging = matchMedia('(prefers-reduced-motion: reduce)');
let onderdeel = moduleKeuze.value, werkvorm = 'vrij', actief, timer;
let voortgang = {};
try {
  const lokaal = JSON.parse(localStorage.getItem(progressleutel));
  if (lokaal && typeof lokaal === 'object') voortgang = lokaal;
} catch { /* De oefeningen werken ook zonder opslag. */ }

function selecteerOrbitaal(preset) {
  const terugNaar = 'orbitalen';
  if (!vrij.has(terugNaar)) vrij.set(terugNaar, orbitalen(preset));
  else vrij.get(terugNaar).selecteer(preset);
  moduleKeuze.value = terugNaar;
  onderdeel = terugNaar;
  werkvorm = 'vrij';
  toonWerkvorm();
  moduleKeuze.focus();
}

function naarOnderdeel(id) {
  werkvorm = 'vrij';
  kiesModule(onderdelen.indexOf(id));
  moduleKeuze.focus();
}

function kiesModule(index) {
  onderdeel = onderdelen[index];
  moduleKeuze.value = onderdeel;
  toonWerkvorm();
}
moduleKeuze.addEventListener('change', () => kiesModule(moduleKeuze.selectedIndex));
for (const [id, richting] of [['vorig-onderdeel', -1], ['volgend-onderdeel', 1]]) {
  const knop = $(id);
  knop.addEventListener('click', () => {
    kiesModule(onderdelen.indexOf(onderdeel) + richting);
    if (knop.disabled) moduleKeuze.focus();
  });
}
tabs.forEach((tab, index) => {
  tab.addEventListener('click', () => { werkvorm = vormen[index]; toonWerkvorm(); });
  tab.addEventListener('keydown', event => {
    const volgende = { ArrowRight: (index + 1) % 3, ArrowLeft: (index + 2) % 3, Home: 0, End: 2 }[event.key];
    if (volgende === undefined) return;
    event.preventDefault();
    tabs[volgende].click();
    tabs[volgende].focus();
  });
});

function toonBeeld(simulatie, vervanging) {
  if (actief !== simulatie) actief?.toon?.(false);
  actief = simulatie;
  const doel = simulatie?.beeld || vervanging;
  if ($('beeld').firstChild !== doel) {
    $('beeld').replaceChildren(...(doel ? [doel, $('beeld-sjabloon').content.cloneNode(true)] : []));
  }
  simulatie?.toon?.(true);
  simulatie?.teken();
}

function toonWerkvorm() {
  stopUitleg();
  const index = onderdelen.indexOf(onderdeel);
  $('vorig-onderdeel').disabled = index === 0;
  $('volgend-onderdeel').disabled = index === onderdelen.length - 1;
  $('modelgrenzen').textContent = lesstof[onderdeel].grenzen;
  for (const [i, tab] of tabs.entries()) {
    const aan = vormen[i] === werkvorm;
    tab.setAttribute('aria-selected', String(aan));
    tab.tabIndex = aan ? 0 : -1;
    $(vormen[i]).hidden = !aan;
  }
  if (werkvorm === 'vrij') {
    $('beeld').dataset.werkvorm = 'vrij';
    if (!vrij.has(onderdeel)) vrij.set(onderdeel, makers[onderdeel]({}, selecteerOrbitaal, naarOnderdeel));
    const simulatie = vrij.get(onderdeel);
    $('module-titel').textContent = moduleKeuze.selectedOptions[0].textContent;
    $('module-doel').textContent = lesstof[onderdeel].doel;
    $('module-hulp').textContent = lesstof[onderdeel].hulp;
    $('regelaars').replaceChildren(simulatie.regelaars);
    toonBeeld(simulatie);
  } else if (werkvorm === 'oefenen') toonOefenen();
  else toonUitleg();
}

function werkvormKaart(titel, tekst) {
  const kaart = element('section', 'card');
  const kop = element('h2', '', titel);
  kop.tabIndex = -1;
  kaart.append(kop);
  if (tekst) kaart.append(element('p', 'hand', tekst));
  return kaart;
}

function toonOefenen() {
  const ouder = $('oefenen');
  ouder.classList.add('q-work');
  const ronde = oefenen.get(onderdeel);
  toonBeeld(null);
  if (!ronde) {
    const kaart = werkvormKaart('Leerpad',
      'Begin met voorspellen en vergelijken. Daarna verklaar je het model, lees je een uitkomst af en reken je met een formule.');
    const pad = element('ol', 'path');
    const beste = voortgang[onderdeel];
    const rij = element('li', beste >= 5 ? 'mastered' : 'next');
    const tekstvak = element('div', 'lvtxt');
    tekstvak.append(element('strong', '', moduleKeuze.selectedOptions[0].textContent),
      element('span', 'small', beste === undefined ? 'Zes vragen' : 'Beste ronde · ' + beste + ' van 6 foutloos'));
    rij.append(element('span', 'lvnum', beste >= 5 ? '✓' : '1'), tekstvak,
      knop('Start', () => {
        oefenen.set(onderdeel, { i: 0, hulp: 0, reeks: 0, scores: [], invoer: '', feedback: '', vragen: oefenvragen(onderdeel, beste !== undefined) });
        toonOefenen();
        ouder.querySelector('h3')?.focus();
      }, true));
    pad.append(rij);
    kaart.append(pad);
    ouder.replaceChildren(kaart);
    return;
  }
  const { vragen } = ronde;
  if (ronde.i === vragen.length) {
    const foutloos = ronde.scores.filter(Boolean).length;
    const kaart = werkvormKaart('Resultaat', `${foutloos} van de ${vragen.length} vragen foutloos. ` +
      (foutloos >= 5 ? 'Je beheerst dit onderdeel.' : 'Oefen dit onderdeel nog een keer om de regels verder te oefenen.'));
    const lijst = element('ul', 'reslist');
    vragen.forEach((vraag, i) => lijst.append(element('li', '', (ronde.scores[i] ? '✓ ' : '✗ ') + vraag.type)));
    kaart.append(lijst, knop('Terug naar het leerpad', stopRonde, true));
    ouder.replaceChildren(kaart);
    return;
  }

  const vraag = vragen[ronde.i];
  const kaart = werkvormKaart('Vraag ' + (ronde.i + 1) + ' van ' + vragen.length);
  const boven = element('div', 'qhead');
  const niveaus = ['●●● Met hulp', '●●○ Minder hulp', '●○○ Zelfstandig'];
  const hulpniveau = element('span', 'sup', niveaus[ronde.hulp]);
  boven.append(element('span', 'tag', vraag.type), hulpniveau, knop('Stoppen', stopRonde));
  const stap = element('h3');
  stap.tabIndex = -1;
  stap.append(element('span', 'num', '' + (ronde.i + 1)), ' ' + vraag.type);
  const prompt = element('p', 'prompt', vraag.vraag);
  const formulier = element('form');
  const antwoordLabel = element('label', 'q-control', 'Je antwoord' + (vraag.eenheid ? ' (' + vraag.eenheid + ')' : ''));
  let antwoord;
  if (vraag.keuzes) {
    antwoord = element('select', 'q-answer');
    antwoord.append(new Option('Kies een antwoord', ''), ...vraag.keuzes.map((optie, i) => new Option(optie, i)));
  } else {
    antwoord = element('input', 'q-answer');
    antwoord.inputMode = 'decimal';
    antwoord.autocomplete = 'off';
  }
  antwoord.setAttribute('aria-label', antwoordLabel.textContent);
  antwoord.value = ronde.invoer;
  antwoord.disabled = !!ronde.goed;
  antwoord.addEventListener('input', () => { ronde.invoer = antwoord.value; });
  antwoordLabel.append(antwoord);
  const knoppen = element('div', 'q-actions');
  const controleer = element('button', 'btn', 'Controleer');
  controleer.type = 'submit';
  controleer.disabled = !!ronde.goed;
  const hint = element('p', 'hand', vraag.hint);
  hint.hidden = ronde.hulp !== 0 || !!ronde.goed || !!ronde.feedback;
  const feedback = element('div', ronde.klasse || 'fb');
  feedback.setAttribute('role', 'status');
  function toonFeedback(oordeel, tekst, klasse) {
    feedback.className = ronde.klasse = 'fb ' + klasse;
    feedback.replaceChildren(element('strong', '', oordeel), ' ' + tekst);
    ronde.feedback = [oordeel, tekst, klasse];
  }
  if (ronde.feedback) toonFeedback(...ronde.feedback);
  const volgende = knop(ronde.i + 1 === vragen.length ? 'Bekijk je resultaat' : 'Volgende vraag →', () => {
    ronde.i++;
    if (ronde.i === vragen.length) {
      voortgang[onderdeel] = Math.max(voortgang[onderdeel] || 0, ronde.scores.filter(Boolean).length);
      try { localStorage.setItem(progressleutel, JSON.stringify(voortgang)); } catch { /* Optionele opslag. */ }
    }
    Object.assign(ronde, { invoer: '', feedback: '', klasse: '', fout: false, goed: false });
    toonOefenen();
    (ouder.querySelector('h3') || ouder.querySelector('h2'))?.focus();
  });
  volgende.hidden = !ronde.goed;
  const hintknop = knop('Hint', () => {
    hint.hidden = true;
    toonFeedback('Hint.', vraag.hint, 'hint');
  });
  const opnieuw = knop('Opnieuw', () => {
    ronde.invoer = antwoord.value = '';
    ronde.feedback = ronde.klasse = '';
    feedback.className = 'fb';
    feedback.replaceChildren();
    hint.hidden = ronde.hulp !== 0;
    antwoord.focus();
  });
  hintknop.disabled = opnieuw.disabled = !!ronde.goed;
  knoppen.append(controleer, hintknop, opnieuw, volgende);
  formulier.append(antwoordLabel, knoppen, feedback);
  kaart.append(boven, stap, prompt);
  if (ronde.i === 3) kaart.append(oefenbeeld(onderdeel));
  kaart.append(hint, formulier);
  ouder.replaceChildren(kaart);

  formulier.addEventListener('submit', event => {
    event.preventDefault();
    if (ronde.goed) return;
    const tekst = antwoord.value.trim().replace(',', '.');
    const waarde = Number(tekst);
    if (!tekst || !Number.isFinite(waarde)) {
      toonFeedback(vraag.keuzes ? 'Kies een antwoord.' : 'Typ een getal.',
        vraag.keuzes ? 'Open de lijst en maak een keuze.' : 'Gebruik bijvoorbeeld 2 of 0,25.', 'info');
      return;
    }
    const goed = vraag.keuzes ? waarde === vraag.goed : Math.abs(waarde - vraag.goed) <= vraag.tolerantie;
    if (!goed) {
      ronde.fout = true;
      ronde.reeks = 0;
      ronde.hulp = Math.max(0, ronde.hulp - 1);
      hulpniveau.textContent = niveaus[ronde.hulp];
      toonFeedback('Bekijk je antwoord opnieuw.', vraag.hint, 'bad');
      hint.hidden = true;
      return;
    }
    ronde.goed = true;
    ronde.scores.push(!ronde.fout);
    const rij = !ronde.fout ? ++ronde.reeks : 0;
    if (ronde.hulp < 2 && rij >= ronde.hulp + 2) { ronde.hulp++; ronde.reeks = 0; }
    toonFeedback('Goed!', vraag.uitleg, 'good');
    antwoord.disabled = controleer.disabled = hintknop.disabled = opnieuw.disabled = true;
    volgende.hidden = false;
    volgende.focus();
  });
}

function stopRonde() {
  oefenen.delete(onderdeel);
  toonOefenen();
  $('oefenen').querySelector('button')?.focus();
}

function stopUitleg() {
  clearTimeout(timer);
  timer = null;
}

function toonUitleg(index, doorspelen = false) {
  const uitleg = $('uitleg');
  const stappen = lesstof[onderdeel].stappen;
  if (!les.has(onderdeel)) les.set(onderdeel, { index: 0, voorbeelden: new Map() });
  const status = les.get(onderdeel);
  if (index !== undefined) status.index = index;
  const i = status.index;
  const [titel, zin, preset, stapId] = stappen[i];
  if (!status.voorbeelden.has(i)) status.voorbeelden.set(i, makers[onderdeel](preset, selecteerOrbitaal));
  const demo = status.voorbeelden.get(i);
  const kaart = werkvormKaart('Stap voor stap');
  kaart.classList.add('walk');
  const stapnav = element('nav', 'q-actions');
  stapnav.setAttribute('aria-label', 'Stappen in de uitleg');
  stappen.forEach(([kop], n) => {
    const stapknop = knop(String(n + 1), () => gaNaar(n, 1), i === n);
    stapknop.setAttribute('aria-label', 'Stap ' + (n + 1) + ' · ' + kop);
    stapknop.setAttribute('aria-current', i === n ? 'step' : 'false');
    stapnav.append(stapknop);
  });
  const stapkaart = element('div', 'q-inset');
  stapkaart.append(element('h3', '', titel), element('p', '', zin));
  /* Hulpknoppen onder de stap (gedeeld/uitleghulp.js). Standaard dicht; er klapt niets vanzelf open. */
  const hulp = element('div');
  hulp.innerHTML = window.UitlegHulp.html(stapId, HULP, { titel, laatste: onderdeel === onderdelen[onderdelen.length - 1] && i === stappen.length - 1 });
  const links = element('div', 'q-actions');
  links.dataset.blader = '';
  const vorige = knop('← Vorige', () => gaNaar(i - 1, 0));
  const volgende = knop('Volgende →', () => gaNaar(i + 1, 2), true);
  vorige.disabled = i === 0;
  volgende.disabled = i === stappen.length - 1;
  const speelAlles = knop(doorspelen ? 'Pauzeer uitleg' : 'Speel alles af', () => {
    stopUitleg();
    toonUitleg(doorspelen ? i : 0, !doorspelen);
    uitleg.querySelector('[data-speel]').focus();
  });
  speelAlles.dataset.speel = '';
  speelAlles.hidden = minderBeweging.matches;
  links.append(vorige, volgende, speelAlles);
  const beeldLink = element('a', 'link q-mobiel-link', 'Naar het voorbeeld');
  beeldLink.href = '#beeld';
  kaart.append(beeldLink, element('p', 'hand', 'Stap ' + (i + 1) + ' van ' + stappen.length), stapnav, stapkaart, ...(hulp.firstChild ? [hulp] : []), links);
  $('beeld').dataset.werkvorm = 'uitleg';
  const verdieping = element('details', 'card uitklap q-inset');
  verdieping.append(element('summary', '', 'Verdieping · het rekenmodel'),
    element('p', '', lesstof[onderdeel].verdieping));
  uitleg.classList.add('q-work');
  uitleg.replaceChildren(kaart, verdieping);
  window.UitlegHulp.koppel({ gaNaar: gaNaarStap });
  toonBeeld(demo);
  if (doorspelen && i < stappen.length - 1) timer = setTimeout(() => {
    const focus = document.activeElement === speelAlles;
    toonUitleg(i + 1, i + 1 < stappen.length - 1);
    if (focus) uitleg.querySelector('[data-speel]').focus();
  }, 7000);
  function gaNaar(n, richting) {
    stopUitleg();
    toonUitleg(n);
    const gekozen = uitleg.querySelector('[aria-current="step"]');
    const nav = uitleg.querySelector('.q-actions[data-blader]');
    const doel = richting === 1 ? gekozen : nav?.children[richting === 0 ? 0 : 1];
    (doel && !doel.disabled ? doel : gekozen)?.focus();
  }
  kaart.addEventListener('keydown', e => {
    if (e.target.matches('input, select') || (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft')) return;
    const n = i + (e.key === 'ArrowRight' ? 1 : -1);
    if (n < 0 || n >= stappen.length) return;
    e.preventDefault();
    gaNaar(n, 1);
  });
}

/* Hulpknoppen: naar een stap springen via zijn vaste ID, ook in een ander onderdeel. */
function gaNaarStap(id) {
  for (const o of onderdelen) {
    const n = lesstof[o].stappen.findIndex(stap => stap[3] === id);
    if (n < 0) continue;
    if (!les.has(o)) les.set(o, { index: n, voorbeelden: new Map() });
    les.get(o).index = n;
    onderdeel = o;
    moduleKeuze.value = o;
    werkvorm = 'uitleg';
    toonWerkvorm();
    $('uitleg').querySelector('[aria-current="step"]')?.focus();
    return;
  }
}

document.addEventListener('visibilitychange', () => {
  if (document.hidden && timer !== null) { stopUitleg(); toonUitleg(); }
});
minderBeweging.addEventListener('change', () => {
  if (minderBeweging.matches && werkvorm === 'uitleg') {
    stopUitleg();
    toonUitleg();
  }
});
// Deeplink vanuit Zo leer je dit: ?onderdeel=… en ?tab=oefen, ?tab=vrij of ?tab=uitleg
{
  const u = new URLSearchParams(location.search), o = u.get('onderdeel');
  const t = { oefen: 'oefenen', oefenen: 'oefenen', vrij: 'vrij', uitleg: 'uitleg' }[u.get('tab')];
  if (onderdelen.includes(o)) { onderdeel = o; moduleKeuze.value = o; }
  if (t) werkvorm = t;
}
{
  const terug = window.UitlegHulp.hervat();
  if (terug) gaNaarStap(terug); else toonWerkvorm();
}
