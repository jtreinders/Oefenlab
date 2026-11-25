// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
import {maakBeeld as pakketA} from './a/beeld.js';
import {maakBeeld as pakketB} from './b/beeld.js';

export function mountRound4v(container, vraag, fields) {
  const root = document.createElement('div');
  root.className = 'round4v';
  container.replaceChildren(root);
  const {id, visual} = vraag;
  if (id === 'rk.g.010') {
    let vorige;
    fields.onChange(({groepen, per}) => {
      const sleutel = groepen + ';' + per;
      if (sleutel === vorige) return;
      vorige = sleutel;
      root.replaceChildren(...pakketA(visual, {groepen, per}));
    });
  } else if (visual.soort === 'tabellen') {
    root.append(...pakketA(visual, {}));
  } else {
    root.append(...pakketB(visual));
  }
}
