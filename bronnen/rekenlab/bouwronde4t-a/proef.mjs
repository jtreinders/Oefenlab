import { kandidaten } from './index.mjs';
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

function verzameling(v) {
  const deel = maak('div', '', 'verzameling');
  const symbolen = { driehoek: '▲', vierkant: '■', fiche: '●' };
  const symbool = soort => symbolen[soort] ?? '·';
  if (v.objecten) {
    const vakjes = v.objecten.map((soort, i) => {
      const item = maak('li', symbool(soort));
      item.replaceChildren(maak('span', symbool(soort)), maak('span', `Vakje ${i + 1}: ${soort ?? 'leeg'}`, 'ol-sr'));
      item.firstChild.setAttribute('aria-hidden', 'true');
      return item;
    });
    const lijst = maak('ol', '', 'vakjes');
    lijst.setAttribute('aria-label', 'Inhoud van de vakjes');
    lijst.append(...vakjes);
    deel.append(lijst);
    return deel;
  }
  const vlak = maak('div', '', 'vakjes');
  const melding = maak('p', 'Kies vakjes en leg je verzameling vast.');
  melding.setAttribute('role', 'status');
  const vastleggen = maak('button', 'Leg deze verzameling vast');
  vastleggen.type = 'button';
  const gekozen = new Set();
  for (let i = 0; i < v.vakken; i++) {
    const vak = maak('button', '·');
    vak.type = 'button';
    vak.setAttribute('aria-pressed', 'false');
    vak.setAttribute('aria-label', `Vakje ${i + 1}`);
    vak.onclick = () => {
      if (!gekozen.delete(i)) gekozen.add(i);
      vak.setAttribute('aria-pressed', String(gekozen.has(i)));
      vak.textContent = gekozen.has(i) ? symbool(v.doelSymbool) : '·';
      delete invoer.aantal;
      melding.textContent = 'Je hebt de verzameling veranderd.';
    };
    vlak.append(vak);
  }
  vastleggen.onclick = () => {
    invoer.aantal = gekozen.size;
    melding.textContent = 'De verzameling is vastgelegd.';
  };
  deel.append(vlak, vastleggen, melding);
  return deel;
}

function strook(v) {
  const node = maak('div', '', 'breukmodel');
  const aantal = maak('span', `Geheel: ${v.geheel} ${v.eenheid}`);
  const delen = maak('div', '', 'strook');
  delen.style.setProperty('--delen', v.noemer);
  for (let i = 0; i < v.noemer; i++) delen.append(maak('span', String(i + 1), i < v.teller ? 'gekozen' : undefined));
  delen.setAttribute('aria-hidden', 'true');
  node.append(aantal, delen, maak('p', `${v.teller} van de ${v.noemer} gelijke delen zijn gemarkeerd.`));
  return node;
}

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
  const beeld = visual.soort === 'verzameling' ? verzameling(visual) : visual.soort === 'breukstrook' ? strook(visual)
    : maak('p', `${visual.links} ${visual.rechts.startsWith('≈') ? '' : '↔ '}${visual.rechts}`, 'uitdrukking');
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
