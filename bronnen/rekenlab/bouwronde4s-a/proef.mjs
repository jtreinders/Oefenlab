import { kandidaten } from './index.mjs';
import { beoordeel } from './opgave.mjs';
import { beschrijving, figuurSvg, klokBediening, klokSvg, maakTabellen, wijzertekst } from './beeld.mjs';

const el = id => document.getElementById(id);
const titels = [
  'Kloktijd lezen en noteren', 'Kalender en dienstregeling gebruiken',
  'Oppervlakte van driehoek en parallellogram', 'Oppervlakte van samengestelde figuren',
];
let model;
let invoer;
let hint;
let geholpen;

function opties(lijst) {
  return lijst.map(waarde => {
    const item = typeof waarde === 'object' ? waarde : { id: waarde, label: waarde };
    return new Option(item.label, item.id);
  });
}

function hulp() {
  geholpen = true;
}

function maakVeld(veld) {
  const label = document.createElement('label');
  const toets = document.createElement(veld.options ? 'select' : 'input');
  toets.name = veld.id;
  if (veld.options) toets.replaceChildren(new Option('Kies…', ''), ...opties(veld.options));
  else toets.inputMode = veld.notation === 'integer' ? 'numeric' : veld.id === 'tijd' ? 'text' : 'decimal';
  toets.addEventListener('input', () => { invoer[veld.id] = toets.value; });
  label.append(veld.label, toets);
  return label;
}

function toonFiguur(visual) {
  const figuur = document.createElement('div');
  const beschrijf = document.createElement('p');
  const toon = () => {
    figuur.replaceChildren(figuurSvg(visual, invoer.indeling));
    beschrijf.textContent = beschrijving(visual, invoer.indeling);
  };
  toon();
  el('velden').querySelector('[name=indeling]')?.addEventListener('input', toon);
  return [figuur, beschrijf];
}

function toon() {
  if (!el('seed').reportValidity()) return;
  const maker = kandidaten.find(kandidaat => kandidaat.id === el('vaardigheid').value);
  model = maker.generate(Number(el('tier').value), el('vorm').value, Number(el('seed').value));
  hint = 0;
  geholpen = false;
  const { prompt, velden, visual } = model.vraag;
  invoer = Object.fromEntries(velden.filter(v => v.id !== 'stand').map(v => [v.id, '']));
  el('vraag').textContent = prompt;
  el('melding').textContent = '';
  el('velden').replaceChildren(...velden.filter(v => v.id !== 'stand').map(maakVeld));
  if (visual.soort === 'tabellen') el('beeld').replaceChildren(...maakTabellen(visual.tafels));
  else if (visual.soort !== 'klok') el('beeld').replaceChildren(...toonFiguur(visual));
  else if (Object.hasOwn(visual, 'stand')) {
    const details = document.createElement('details');
    const samenvatting = document.createElement('summary');
    samenvatting.textContent = 'Beschrijf de wijzers (telt als hulp)';
    details.addEventListener('toggle', () => { if (details.open) hulp(); });
    details.append(samenvatting, document.createTextNode(wijzertekst(visual.stand)));
    el('beeld').replaceChildren(klokSvg(visual.stand), details);
  } else {
    el('beeld').replaceChildren(klokBediening(visual, stand => { invoer.stand = stand; }));
  }
}

function vulVormen() {
  const maker = kandidaten.find(kandidaat => kandidaat.id === el('vaardigheid').value);
  el('vorm').replaceChildren(...opties(maker.vormen));
}

el('vaardigheid').replaceChildren(...opties(kandidaten.map((maker, i) => ({id: maker.id, label: titels[i]}))));
el('tier').replaceChildren(...opties([1, 2, 3, 4, 5]));
el('vaardigheid').addEventListener('change', () => { vulVormen(); toon(); });
for (const id of ['tier', 'vorm']) el(id).addEventListener('change', toon);
el('start').addEventListener('click', toon);
el('antwoord').addEventListener('submit', event => {
  event.preventDefault();
  const resultaat = beoordeel(model, invoer);
  el('melding').textContent = resultaat.correct
    ? `✓ Goed${geholpen ? ' met hulp' : ''}. ${model.uitleg}`
    : `✗ Controleer je antwoord. ${Object.values(resultaat.feedback).join(' ')}`;
});
el('hint').addEventListener('click', () => {
  hulp();
  el('melding').textContent = model.hints[Math.min(hint++, model.hints.length - 1)];
});
vulVormen();
toon();
