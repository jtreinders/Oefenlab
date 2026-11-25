import { kandidaten } from './index.mjs';
import { maakBeeld } from './beeld.mjs';
import { beoordeel } from '../bouwronde4s-a/opgave.mjs';

const maak = (tag, tekst, klasse) => {
  const node = document.createElement(tag);
  if (tekst) node.textContent = tekst;
  if (klasse) node.className = klasse;
  return node;
};
const el = id => document.getElementById(id);
const titels = ['Aantallen en nul begrijpen', 'Eigenschappen van bewerkingen', 'Een berekening schatten', 'Een breuk van een hoeveelheid'];
const opties = lijst => lijst.map(waarde => new Option(waarde, waarde));
let model;
let invoer;
let hints;

function maakVeld(veld) {
  const label = maak('label', veld.label);
  const toets = maak(veld.options ? 'select' : 'input');
  toets.name = veld.id;
  if (veld.options) toets.append(new Option('Kies…', ''), ...opties(veld.options));
  else toets.inputMode = veld.notation === 'integer' ? 'numeric' : 'decimal';
  toets.oninput = () => { invoer[veld.id] = toets.value; };
  label.append(toets);
  return label;
}

function toon() {
  const maker = kandidaten.find(k => k.id === el('vaardigheid').value);
  if (!el('seed').reportValidity()) return;
  model = maker.generate(Number(el('tier').value), el('vorm').value, Number(el('seed').value));
  const { prompt, visual, variant, velden } = model.vraag;
  invoer = {};
  hints = 0;
  el('vraag').textContent = prompt;
  el('melding').textContent = '';
  const beeld = maakBeeld(visual, { onCount: aantal => { invoer.aantal = aantal; } });
  el('beeld').replaceChildren(beeld);
  el('velden').replaceChildren(...(variant === 'samenstellen' ? [] : velden.map(maakVeld)));
}

function vulVormen() {
  const maker = kandidaten.find(k => k.id === el('vaardigheid').value);
  el('vorm').replaceChildren(...opties(maker.vormen));
}
el('vaardigheid').replaceChildren(...kandidaten.map((maker, i) => new Option(titels[i], maker.id)));
el('tier').replaceChildren(...opties([1, 2, 3, 4, 5]));
el('vaardigheid').onchange = () => { vulVormen(); toon(); };
for (const id of ['tier', 'vorm']) el(id).onchange = toon;
el('start').onclick = toon;
el('antwoord').onsubmit = event => {
  event.preventDefault();
  const resultaat = beoordeel(model, invoer);
  el('melding').textContent = resultaat.correct
    ? `✓ Goed${hints ? ' met hulp' : ''}. ${model.uitleg}`
    : `✗ Controleer je antwoord. ${Object.values(resultaat.feedback).join(' ')}`;
};
el('hint').onclick = () => { el('melding').textContent = model.hints[Math.min(hints++, 2)]; };
vulVormen();
toon();
