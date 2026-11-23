// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
import { tekenFiguur } from './figuur.js';

function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
}

export function mountGeometry(container, geometry, { onHelp, onSelect }) {
  const { panels, orienteerbaar, definitie, textProvidesHelp } = geometry;
  const root = element('div', '', 'rekenlab-geometry');
  const frames = element('div', '', 'geometry-figures');
  const tools = element('div', '', 'geometry-tools');
  const states = panels.map(({ draai = 0, spiegel = false }) => ({ draai, spiegel }));
  const first = panels[0];
  const axisIndex = first.verken?.as === 'lengte' ? 0 : 1;
  let size = first.verken ? first.punten[2][axisIndex] : undefined;
  let selection = [];
  if (definitie) root.append(element('p', definitie));

  const views = panels.map((panel, index) => {
    const figure = element('figure');
    const title = element('figcaption');
    const drawing = element('div', '', 'geometry-drawing');
    const details = element('details');
    const summary = element('summary', 'Figuur in woorden');
    const list = element('ul');
    if (panel.titel) figure.append(title);
    figure.append(drawing);
    if (panel.weergave) figure.append(element('p', 'Figuur niet op schaal.', 'geometry-note'));
    if (textProvidesHelp) {
      const warning = element('p', 'De tekst geeft extra meetgegevens. Als je de tekst opent, telt het antwoord als gemaakt met hulp.');
      warning.id = `geometry-help-${index}`;
      summary.setAttribute('aria-describedby', warning.id);
      details.append(summary, warning, list);
      details.addEventListener('toggle', () => { if (details.open) onHelp(); });
      summary.addEventListener('click', () => { if (!details.open) onHelp(); });
    } else {
      details.append(summary, list);
    }
    figure.append(details);
    frames.append(figure);
    return { title, drawing, list };
  });

  function draw() {
    panels.forEach((panel, index) => {
      const { title, drawing, list } = views[index];
      if (panel.titel) title.textContent = panel.titel + (selection.includes(panel.titel) ? ' · ✓ Gekozen' : '');
      const { svg, beschrijving } = tekenFiguur(panel, {
        ...states[index], schuif: size, selectie: selection,
        kiesZijde: onSelect, extraMeetgegevens: textProvidesHelp
      });
      drawing.replaceChildren(svg);
      list.replaceChildren(...beschrijving.map(line => element('li', line)));
    });
  }

  if (orienteerbaar) {
    const status = element('span');
    status.setAttribute('role', 'status');
    for (const [label, update] of [
      ['Draai figuur', state => { state.draai = (state.draai + 1) % 6; }],
      ['Spiegel figuur', state => { state.spiegel = !state.spiegel; }]
    ]) {
      const button = element('button', label, 'ol-btn-ghost');
      button.type = 'button';
      button.addEventListener('click', () => {
        states.forEach(update);
        draw();
        status.textContent = `Stand ${states[0].draai + 1} van 6${states[0].spiegel ? ', gespiegeld' : ''}.`;
      });
      tools.append(button);
    }
    tools.append(status);
  }

  if (first.verken) {
    const { as, min, max } = first.verken;
    const label = element('label', `Verander de ${as}`);
    const slider = element('input');
    slider.type = 'range';
    slider.min = min;
    slider.max = max;
    slider.value = size;
    const output = element('output');
    const note = element('p', 'De stippellijn toont de beginstand.', 'geometry-note');
    function showSize() {
      const measures = [...first.punten[2]];
      note.hidden = measures[axisIndex] === size;
      measures[axisIndex] = size;
      slider.setAttribute('aria-valuetext', `${size} cm`);
      output.value = `Lengte ${measures[0]} cm · breedte ${measures[1]} cm`;
    }
    slider.addEventListener('input', () => {
      size = slider.valueAsNumber;
      showSize();
      draw();
    });
    label.append(slider);
    tools.append(label, output, note);
    showSize();
  }

  root.append(frames);
  if (tools.childElementCount) root.append(tools);
  container.append(root);
  draw();
  return values => {
    selection = Object.values(values).flat().filter(value => typeof value === 'string');
    draw();
  };
}
