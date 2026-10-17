import { toonAfbeelding } from './bibliotheek.js';
const element = document.querySelector('#atoomvoorbeeld-element');
const type = document.querySelector('#atoomvoorbeeld-type');
const status = document.querySelector('#atoomvoorbeeld-status');
const host = document.querySelector('#atoomvoorbeeld-beeld');
let aanvraag = 0;
async function update() {
  const token = ++aanvraag;
  const gewenst = type.value;
  status.textContent = 'Afbeelding laden…';
  const a = await toonAfbeelding(host, { onderwerp: element.value, categorie: 'atoommodellen', type: gewenst });
  if (token !== aanvraag) return;
  status.textContent = !a ? 'Voor deze keuze is geen los goedgekeurd beeld beschikbaar. De interactieve modellen hierboven blijven beschikbaar.'
    : a.weergave !== gewenst ? 'Er is geen los goedgekeurd 3D-beeld beschikbaar. Je ziet het goedgekeurde Bohr-model in 2D.'
    : `${a.weergave === 'bohr-2d' ? 'Bohr-model in 2D' : 'Stilstaande Rutherford-afbeelding in 3D'}. Dit is geen interactief model.`;
}
element.addEventListener('change', update);
type.addEventListener('change', update);
// Alleen laden wanneer de leerling de voorbeelden openklapt.
const details = host.closest('details');
details.addEventListener('toggle', () => { if (details.open) update(); });
