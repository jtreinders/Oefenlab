// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
import { maakTabellen } from '../opgaven4s/a/beeld.mjs';
import { maakBeeld } from './b/beeld.mjs';

function uitdrukking(tekst) {
  const regel = document.createElement('p');
  regel.textContent = tekst;
  return regel;
}

export function mountRound4u(container, vraag, velden) {
  const root = document.createElement('section');
  root.className = 'round4u';
  container.replaceChildren(root);
  const { id, visual } = vraag;
  if (visual.soort === 'uitdrukkingen') {
    root.append(...(visual.rechts
      ? [uitdrukking('A: ' + visual.links), uitdrukking('B: ' + visual.rechts)]
      : [uitdrukking(visual.links)]));
  } else if (visual.soort === 'tabellen') {
    const tabellen = maakTabellen(visual.tafels);
    if (id === 'rk.b.001') {
      for (const rij of tabellen[0].tBodies[0].rows) {
        const kop = document.createElement('th');
        kop.textContent = rij.cells[0].textContent;
        kop.scope = 'row';
        rij.cells[0].replaceWith(kop);
      }
    }
    root.append(...tabellen);
  } else if (visual.soort === 'netten') {
    root.append(...maakBeeld(visual, {}));
  } else if (visual.soort === 'blokkenbouw') {
    velden.onChange(concept => root.replaceChildren(...maakBeeld(visual, concept)));
  } else {
    root.hidden = true;
  }
}
