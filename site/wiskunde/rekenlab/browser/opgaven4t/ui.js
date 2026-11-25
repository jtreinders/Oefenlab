// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
import { maakBeeld as pakketA } from './a/beeld.js';
import { maakBeeld as pakketB } from './b/beeld.js';

export function mountRound4t(container, vraag, fields, { questionId, store }) {
  const root = document.createElement('div');
  root.className = 'round4t';
  container.append(root);
  const { visual, variant } = vraag;
  if (variant === 'samenstellen') {
    const key = 'rekenlab_verzameling_draft';
    let concept = { selectie: [], vast: false };
    if (store) try {
      const saved = JSON.parse(localStorage.getItem(key));
      if (saved?.questionId === questionId && Array.isArray(saved.selectie)) {
        concept = {
          selectie: saved.selectie.filter(i => Number.isInteger(i) && i >= 0 && i < visual.vakken),
          vast: saved.vast === true,
        };
      }
    } catch {}
    function bewaar(draft) {
      concept = draft;
      if (store) try { localStorage.setItem(key, JSON.stringify({ questionId, ...concept })); } catch {}
    }
    function toon() {
      const node = pakketA(visual, {
        ...concept,
        onDraft: bewaar,
        onCount: aantal => fields.set('aantal', aantal),
      });
      root.replaceChildren(node);
    }
    toon();
    fields.onReset(() => {
      bewaar({ selectie: [], vast: false });
      toon();
    });
  } else if (['verzameling', 'uitdrukkingen', 'breukstrook'].includes(visual.soort)) {
    root.append(pakketA(visual));
  } else if (visual.soort === 'assen' && visual.y === null) {
    let vorige;
    fields.onChange(values => {
      if (values.ystap === vorige) return;
      vorige = values.ystap;
      root.replaceChildren(...pakketB(visual, values));
    });
  } else {
    root.append(...pakketB(visual, {}));
  }
}
