// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
import { fiches, kaartSvg, kanslijnSvg, laagSvg, lichaamSvg } from './beeld.js';

function knop(tekst, actie) {
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = tekst;
  button.addEventListener('click', actie);
  return button;
}

function tekstHulp(tekst, onHelp) {
  const details = document.createElement('details');
  const kop = document.createElement('summary');
  kop.textContent = 'Lees extra meetinformatie (telt als hulp)';
  details.append(kop, document.createTextNode(tekst));
  details.addEventListener('toggle', () => { if (details.open) onHelp(); });
  return details;
}

function toonLichaam(visual, alternatief, onHelp) {
  const vlak = document.createElement('div');
  const knoppen = document.createElement('div');
  knoppen.className = 'bediening';
  let { draai, kantel } = visual;
  const toon = () => vlak.replaceChildren(lichaamSvg(visual.model, draai, kantel));
  knoppen.append(
    knop('Draai links', () => { draai -= 20; toon(); }),
    knop('Draai rechts', () => { draai += 20; toon(); }),
    knop('Kantel', () => { kantel = kantel >= 60 ? 20 : kantel + 20; toon(); }),
  );
  toon();
  return [vlak, knoppen, tekstHulp(alternatief, onHelp)];
}

function toonLagen(visual, onHelp) {
  const figuur = document.createElement('div');
  const tekst = document.createElement('p');
  let laag = 0;
  const [l,b,h] = visual.maten;
  const toon = () => {
    figuur.replaceChildren(laagSvg(visual, laag));
    tekst.textContent = visual.blokjes ? laag ? `Laag ${laag}: ${b} rijen met ${l} blokjes per rij.` : 'Hele stapeling.'
      : ['Lengte', 'Breedte', 'Hoogte'].map((naam, i) => `${naam}: ${visual.maten[i] ?? '?'} ${visual.eenheid}`).join('. ') + '.';
  };
  toon();
  if (!visual.blokjes) return [figuur, tekst];
  tekst.setAttribute('role', 'status');
  const bediening = document.createElement('div');
  bediening.className = 'bediening';
  bediening.append(
    knop('Vorige laag', () => { laag = Math.max(0, laag - 1); toon(); }),
    knop('Volgende laag', () => { laag = Math.min(h, laag + 1); toon(); }),
    knop('Hele stapeling', () => { laag = 0; toon(); }),
  );
  return [figuur, bediening, tekst, tekstHulp(`De stapel heeft ${h} lagen. Elke laag bestaat uit ${b} rijen van ${l} blokjes.`, onHelp)];
}

export function maakBeeld(vraag, onHelp) {
  const { visual } = vraag;
  if (visual.soort === 'lichaam') return toonLichaam(visual, vraag.alternatief, onHelp);
  if (visual.soort === 'lagen') return toonLagen(visual, onHelp);
  if (visual.soort === 'schaalkaart') return [kaartSvg(visual)];
  const uitleg = document.createElement('p');
  uitleg.textContent = 'Op de kanslijn ligt 0 bij onmogelijk, 0,5 in het midden en 1 bij zeker.';
  return [fiches(visual.uitkomsten), kanslijnSvg(), uitleg];
}
