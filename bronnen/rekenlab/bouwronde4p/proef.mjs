import * as omtrek from './rk-m-011.mjs';
import * as oppervlakte from './rk-m-012.mjs';
import * as classificeren from './rk-m-025.mjs';
import * as lijnenHoeken from './rk-m-026.mjs';
import { controleerAntwoord } from './proefcontrole.mjs';
import { tekenFiguur } from './figuur.mjs';

const makers = new Map([omtrek, oppervlakte, classificeren, lijnenHoeken].map(maker => [maker.meta.id, maker]));
const $ = id => document.getElementById(id);
const instellingen = $('instellingen');
const { skill, tier, vorm, seed } = instellingen.elements;
const antwoord = $('antwoord');
const query = new URLSearchParams(location.search);
const titel = naam => naam.charAt(0).toUpperCase() + naam.slice(1).replaceAll('-', ' ');
let opgave;
let toestand;
let aantalHints;

function element(tag, inhoud, klasse) {
  const node = document.createElement(tag);
  if (inhoud !== undefined) node.textContent = inhoud;
  if (klasse) node.className = klasse;
  return node;
}

function opties(select, lijst) {
  select.replaceChildren(...lijst.map(([value, tekst]) => new Option(tekst, value)));
}

function huidigeVormen() {
  return makers.get(skill.value).meta.tiers[Number(tier.value) - 1];
}

function verversVormen() {
  opties(vorm, huidigeVormen().map(({ naam }) => [naam, titel(naam)]));
}

function tekenPanelen() {
  const selectie = Array.from($('velden').querySelectorAll('input:checked'), item => item.value);
  const panelen = opgave.visual.panelen.map((panel, i) => {
    const figuur = element('figure');
    if (panel.titel) {
      const kop = element('figcaption', panel.titel);
      if (selectie.includes(panel.titel)) kop.append(element('span', '✓ Gekozen', 'gekozen'));
      figuur.append(kop);
    }
    const { svg, beschrijving } = tekenFiguur(panel, {
      ...toestand.panelen[i], schuif: toestand.schuif, selectie,
      kiesZijde: opgave.fields.some(veld => veld.id === 'rand') ? kiesZijde : undefined
    });
    const details = element('details');
    details.open = $('figuren').children[i]?.querySelector('details')?.open ?? false;
    const lijst = element('ul');
    for (const regel of beschrijving) lijst.append(element('li', regel));
    details.append(element('summary', 'Figuur in woorden'), lijst);
    figuur.append(svg);
    if (panel.weergave) figuur.append(element('p', 'Figuur niet op schaal.', 'schaalnoot'));
    figuur.append(details);
    return figuur;
  });
  $('figuren').classList.toggle('meerdere', panelen.length > 1);
  $('figuren').replaceChildren(...panelen);
}

function kiesZijde(naam) {
  const vakje = Array.from(antwoord.querySelectorAll('[name="rand"]')).find(input => input.value === naam);
  vakje?.click();
}

function tekenGereedschap() {
  const gereedschap = $('gereedschap');
  gereedschap.replaceChildren();
  if (opgave.visual.orienteerbaar) {
    const knoppen = element('div', undefined, 'figuurknoppen');
    const draai = element('button', 'Draai figuur', 'ol-btn-ghost');
    const spiegel = element('button', 'Spiegel figuur', 'ol-btn-ghost');
    draai.type = spiegel.type = 'button';
    const status = element('span');
    status.setAttribute('role', 'status');
    draai.addEventListener('click', () => {
      toestand.panelen.forEach(p => { p.draai = (p.draai + 1) % 6; });
      tekenPanelen();
      status.textContent = `Gedraaid (stand ${toestand.panelen[0].draai + 1} van 6).`;
    });
    spiegel.addEventListener('click', () => {
      toestand.panelen.forEach(p => { p.spiegel = !p.spiegel; });
      tekenPanelen();
      status.textContent = status.textContent === 'Gespiegeld.' ? 'Opnieuw gespiegeld.' : 'Gespiegeld.';
    });
    knoppen.append(draai, spiegel);
    gereedschap.append(knoppen, status);
  }
  const panel = opgave.visual.panelen[0];
  if (panel.verken) {
    const { as, min, max } = panel.verken;
    const vak = element('div', undefined, 'verken');
    const label = element('label', `Verander de ${as}`);
    const slider = element('input');
    slider.type = 'range';
    slider.min = min;
    slider.max = max;
    slider.value = toestand.schuif;
    const afmetingen = element('output');
    const beginstand = element('p', 'De stippellijn toont de beginstand.');
    function toonMaten() {
      const [lengte, breedte] = panel.punten[2];
      afmetingen.value = `Lengte ${as === 'lengte' ? toestand.schuif : lengte} cm · breedte ${as === 'breedte' ? toestand.schuif : breedte} cm`;
      beginstand.hidden = toestand.schuif === panel.punten[2][as === 'lengte' ? 0 : 1];
      slider.setAttribute('aria-valuetext', `${toestand.schuif} cm`);
    }
    slider.addEventListener('input', () => {
      toestand.schuif = slider.valueAsNumber;
      tekenPanelen();
      toonMaten();
    });
    toonMaten();
    label.append(slider);
    vak.append(label, afmetingen, beginstand);
    gereedschap.append(vak);
  }
}

function tekenVeld(veld) {
  const groep = element('div');
  groep.id = `veld-${veld.id}`;
  const fout = element('p', undefined, 'veld-fout');
  fout.id = `fout-${veld.id}`;
  fout.hidden = true;
  if (veld.kind === 'selectie') {
    const set = element('fieldset');
    set.append(element('legend', veld.label));
    const keuzes = element('div', undefined, 'selectiekeuzen');
    for (const optie of veld.options) {
      const label = element('label', undefined, 'optie');
      const checkbox = element('input');
      checkbox.type = 'checkbox';
      checkbox.value = optie;
      checkbox.name = veld.id;
      label.append(checkbox, document.createTextNode(optie));
      keuzes.append(label);
    }
    set.append(keuzes);
    groep.append(set);
  } else {
    const label = element('label', veld.label);
    const input = element(veld.kind === 'keuze' ? 'select' : 'input');
    input.name = veld.id;
    if (veld.kind === 'keuze') opties(input, [['', 'Kies…'], ...veld.options.map(optie => [optie, optie])]);
    else input.inputMode = 'numeric';
    label.append(input);
    groep.append(label);
  }
  groep.querySelectorAll('input, select').forEach(input => input.setAttribute('aria-describedby', fout.id));
  groep.append(fout);
  return groep;
}

function start(focus = false) {
  opgave = makers.get(skill.value).generate(Number(tier.value), vorm.value, seed.valueAsNumber);
  seed.value = String(seed.valueAsNumber);
  toestand = { panelen: opgave.visual.panelen.map(({ draai = 0, spiegel = false }) => ({ draai, spiegel })) };
  const panel = opgave.visual.panelen[0];
  if (panel.verken) toestand.schuif = panel.punten[2][panel.verken.as === 'lengte' ? 0 : 1];
  aantalHints = 0;
  $('hint').setAttribute('aria-disabled', 'false');
  $('titel').textContent = makers.get(skill.value).meta.label;
  $('vraag').textContent = opgave.prompt;
  $('definitie').textContent = opgave.definitie ?? '';
  $('definitie').hidden = !opgave.definitie;
  $('hints').replaceChildren();
  $('feedback').replaceChildren();
  $('velden').replaceChildren(...opgave.fields.map(tekenVeld));
  $('figuren').replaceChildren();
  tekenPanelen();
  tekenGereedschap();
  const params = new URLSearchParams({ skill: skill.value, tier: tier.value, vorm: vorm.value, seed: seed.value });
  history.replaceState(null, '', `?${params}`);
  if (focus) {
    $('titel').tabIndex = -1;
    $('titel').focus();
  }
}

opties(skill, Array.from(makers.values(), ({ meta }) => [meta.id, meta.label]));
opties(tier, Array.from({ length: 5 }, (_, i) => [i + 1, i + 1]));
if (makers.has(query.get('skill'))) skill.value = query.get('skill');
if (/^[1-5]$/.test(query.get('tier') ?? '')) tier.value = query.get('tier');
verversVormen();
if (huidigeVormen().some(v => v.naam === query.get('vorm'))) vorm.value = query.get('vorm');
if (/^\d{1,10}$/.test(query.get('seed') ?? '') && Number(query.get('seed')) <= 0xffffffff) seed.value = query.get('seed');

skill.addEventListener('change', verversVormen);
tier.addEventListener('change', verversVormen);
instellingen.addEventListener('submit', event => {
  event.preventDefault();
  start(true);
});
antwoord.addEventListener('input', event => {
  const fout = $(`fout-${event.target.name}`);
  if (!fout) return;
  fout.hidden = true;
  fout.textContent = '';
  $(`veld-${event.target.name}`).querySelectorAll('input, select').forEach(input => input.removeAttribute('aria-invalid'));
  $('feedback').replaceChildren();
  if (event.target.type === 'checkbox') tekenPanelen();
});
antwoord.addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(antwoord);
  const invoer = Object.fromEntries(opgave.fields.map(veld => [veld.id, veld.kind === 'selectie' ? data.getAll(veld.id) : data.get(veld.id)]));
  const resultaat = controleerAntwoord(opgave, invoer);
  for (const [id, veld] of Object.entries(resultaat.velden)) {
    const fout = $(`fout-${id}`);
    fout.textContent = veld.feedback;
    fout.hidden = veld.goed;
    $(`veld-${id}`).querySelectorAll('input, select').forEach(input => input.setAttribute('aria-invalid', String(!veld.goed)));
  }
  const status = $('feedback');
  status.classList.toggle('goed', resultaat.goed);
  status.replaceChildren(element('strong', resultaat.goed ? '✓ Goed gedaan.' : '✗ Bekijk de uitleg bij de gemarkeerde velden.'));
});

$('hint').addEventListener('click', () => {
  if (aantalHints >= opgave.hints.length) return;
  $('hints').append(element('li', opgave.hints[aantalHints++]));
  $('hint').setAttribute('aria-disabled', String(aantalHints === opgave.hints.length));
});
$('opnieuw').addEventListener('click', () => {
  skill.value = opgave.skillId;
  tier.value = opgave.tier;
  verversVormen();
  vorm.value = opgave.variant;
  seed.value = new URLSearchParams(location.search).get('seed');
  start(true);
});
$('volgende').addEventListener('click', () => {
  skill.value = opgave.skillId;
  tier.value = opgave.tier;
  verversVormen();
  const index = huidigeVormen().findIndex(v => v.naam === opgave.variant);
  vorm.value = huidigeVormen()[(index + 1) % huidigeVormen().length].naam;
  seed.value = (Number(new URLSearchParams(location.search).get('seed')) + 1) >>> 0;
  start(true);
});

start();
