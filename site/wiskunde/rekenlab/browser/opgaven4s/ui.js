// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
import { beschrijving, figuurSvg, klokBediening, klokSvg, maakTabellen, wijzertekst } from './a/beeld.js';
import { maakBeeld } from './b/weergave.js';

export function mountRound4s(container, vraag, fields, onHelp) {
  const root = document.createElement('div');
  root.className = 'round4s';
  container.append(root);
  const { visual } = vraag;
  if (visual.soort === 'tabellen') {
    root.append(...maakTabellen(visual.tafels));
  } else if (visual.soort === 'klok') {
    if (Object.hasOwn(visual, 'stand')) {
      const details = document.createElement('details');
      const summary = document.createElement('summary');
      summary.textContent = 'Beschrijf de wijzers (telt als hulp)';
      summary.addEventListener('click', () => { if (!details.open) onHelp(); });
      details.append(summary, document.createTextNode(wijzertekst(visual.stand)));
      root.append(klokSvg(visual.stand), details);
    } else {
      let vorigeStand;
      fields.onChange(({ stand }) => {
        if (stand === vorigeStand) return;
        vorigeStand = stand;
        root.replaceChildren(klokBediening(visual, waarde => {
          vorigeStand = String(waarde);
          fields.set('stand', waarde);
        }, stand === '' ? undefined : Number(stand)));
      });
    }
  } else if (visual.soort === 'hoogte' || visual.soort === 'inkeping') {
    const figuur = document.createElement('div');
    const tekst = document.createElement('p');
    root.append(figuur, tekst);
    fields.onChange(({ indeling }) => {
      figuur.replaceChildren(figuurSvg(visual, indeling));
      tekst.textContent = beschrijving(visual, indeling);
    });
  } else {
    root.append(...maakBeeld(vraag, onHelp));
  }
}
