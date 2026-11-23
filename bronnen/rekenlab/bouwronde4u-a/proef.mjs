import { kandidaten } from './index.mjs';
import { beoordeel } from '../bouwronde4s-a/opgave.mjs';
import { maakTabellen } from '../bouwronde4s-a/beeld.mjs';

const el = id => document.getElementById(id);
const maak = (tag, tekst) => {
  const item = document.createElement(tag);
  if (tekst) item.textContent = tekst;
  return item;
};
const titles = ['Bewerkingsvolgorde', 'Een bewerking bij een situatie', 'Recepten en mengverhoudingen', 'Een waarde uit een tabel'];
const options = values => values.map(value => new Option(value, value));
let model, invoer, hints;

function antwoordveld(veld) {
  if (veld.id === 'model' && model.vraag.variant === 'bewerking-naar-situatie') {
    const groep = maak('fieldset');
    groep.append(maak('legend', veld.label));
    for (const option of veld.options) {
      const variant = maak('label');
      const keuze = maak('input');
      keuze.name = 'model';
      keuze.type = 'radio';
      keuze.value = option;
      keuze.onchange = () => { invoer.model = keuze.value; };
      variant.append(keuze, maak('span', option));
      groep.append(variant);
    }
    return groep;
  }
  const label = maak('label', veld.label);
  const control = maak(veld.options ? 'select' : 'input');
  control.name = veld.id;
  if (veld.options) control.append(new Option('Kies…', ''), ...options(veld.options));
  else control.inputMode = veld.notation === 'integer' ? 'numeric' : 'text';
  control.oninput = () => { invoer[veld.id] = control.value; };
  label.append(control);
  return label;
}

function beeld(v) {
  if (v.soort === 'tabellen') return maakTabellen(v.tafels).map(tabel => {
    for (const rij of tabel.tBodies[0].rows) {
      const kop = maak('th', rij.cells[0].textContent);
      kop.scope = 'row';
      rij.cells[0].replaceWith(kop);
    }
    return tabel;
  });
  if (!v.links) return v.expressie ? [maak('p', v.expressie)] : [];
  if (v.rechts) return [maak('p', 'A: '+v.links), maak('p', 'B: '+v.rechts)];
  return [maak('p', v.links)];
}

function render() {
  if (!el('seed').reportValidity()) return;
  const maker = kandidaten.find(k => k.id === el('vaardigheid').value);
  model = maker.generate(Number(el('tier').value), el('vorm').value, Number(el('seed').value));
  invoer = {};
  hints = 0;
  const vraag = model.vraag;
  el('vraag').textContent = vraag.prompt;
  el('beeld').replaceChildren(...beeld(vraag.visual));
  el('velden').replaceChildren(...vraag.velden.map(antwoordveld));
  el('melding').textContent = '';
}

function vulVormen() {
  el('vorm').replaceChildren(...options(kandidaten.find(k => k.id === el('vaardigheid').value).vormen));
}
el('vaardigheid').replaceChildren(...kandidaten.map((k, i) => new Option(titles[i], k.id)));
el('tier').replaceChildren(...options([1,2,3,4,5]));
el('vaardigheid').onchange = () => { vulVormen(); render(); };
for (const id of ['tier','vorm']) el(id).onchange = render;
el('start').onclick = render;
el('hint').onclick = () => { el('melding').textContent = model.hints[Math.min(hints++, 2)]; };
el('antwoord').onsubmit = event => {
  event.preventDefault();
  const resultaat = beoordeel(model, invoer);
  el('melding').textContent = resultaat.correct
    ? `✓ Goed${hints ? ' met hulp' : ''}. ${model.uitleg}`
    : `✗ Controleer je antwoord. ${Object.values(resultaat.feedback).join(' ')}`;
};
vulVormen();
render();
