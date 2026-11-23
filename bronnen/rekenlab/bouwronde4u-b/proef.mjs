import { kandidaten } from './index.mjs';
import { beoordeel } from '../bouwronde4s-a/opgave.mjs';
import { maakBeeld } from './beeld.mjs';

const el = id => document.getElementById(id);
const titels = ['Uitslagen en blokkenbouw', 'Verwachte aantallen en opbrengst', 'Conclusiebereik'];
let model;
let invoer;
let hint;
let geholpen;
const opties = lijst => lijst.map(waarde => new Option(String(waarde), String(waarde)));

function maakVeld(veld) {
  const label = document.createElement('label');
  const control = document.createElement(veld.options ? 'select' : 'input');
  control.name = veld.id;
  if (veld.options) control.replaceChildren(new Option('Kies…', ''), ...opties(veld.options));
  else control.inputMode = veld.notation === 'integer' ? 'numeric' : 'text';
  if (model.vraag.visual.soort === 'blokkenbouw') {
    control.type = 'number';
    control.min = 0;
    control.max = model.vraag.visual.max;
  }
  control.addEventListener('input', () => { invoer[veld.id] = control.value; if (model.vraag.visual.soort === 'blokkenbouw') toonBeeld(); });
  label.append(veld.label, control);
  return label;
}

function toonBeeld() { el('beeld').replaceChildren(...maakBeeld(model.vraag.visual, invoer)); }

function toon() {
  if (!el('seed').reportValidity()) return;
  const maker = kandidaten.find(kandidaat => kandidaat.id === el('vaardigheid').value);
  model = maker.generate(Number(el('tier').value), el('vorm').value, Number(el('seed').value));
  hint = 0;
  geholpen = false;
  const { prompt, velden } = model.vraag;
  invoer = Object.fromEntries(velden.map(v => [v.id, '']));
  el('vraag').textContent = prompt;
  el('melding').textContent = '';
  el('velden').replaceChildren(...velden.map(maakVeld));
  toonBeeld();
}

function vulVormen() {
  const maker = kandidaten.find(kandidaat => kandidaat.id === el('vaardigheid').value);
  el('vorm').replaceChildren(...opties(maker.vormen));
}

el('vaardigheid').replaceChildren(...kandidaten.map((maker, i) => new Option(titels[i], maker.id)));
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
  geholpen = true;
  el('melding').textContent = model.hints[Math.min(hint++, model.hints.length - 1)];
});
vulVormen();
toon();
