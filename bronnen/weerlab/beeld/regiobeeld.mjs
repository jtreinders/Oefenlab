// A4b.3 — regionaal landschap in de klimaatatlas. Alleen weergave: zeven landschapslagen uit de
// scènegenerator plus het schematische weer uit het profiel. Geen rekenkern, geen schuiven.
import {maakPanorama, laagPlan} from './panorama.mjs';
import {WEERASSETS} from './assets.mjs';
const NS = 'http://www.w3.org/2000/svg';
const el = (tag, attrs = {}) => { const e = document.createElementNS(NS, tag); for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v); return e; };
export const REGIOLAGEN = Object.freeze([
  {id: 'lucht', naam: 'Lucht'}, {id: 'zee', naam: 'Zee'}, {id: 'relief', naam: 'Reliëf'}, {id: 'kust', naam: 'Strand'},
  {id: 'water', naam: 'Rivier, meer of droog bed'}, {id: 'vegetatie', naam: 'Begroeiing'}, {id: 'bodem', naam: 'Bodem'}, {id: 'weer', naam: 'Wolken (getekend)'}
]);
/** Welke lagen in deze scène iets tonen; lege lagen krijgen geen schakelaar. */
export function aanwezigeLagen(scene) {
  const plan = laagPlan(scene);
  return REGIOLAGEN.filter(l => l.id === 'weer' ? (scene.animatie.wolken || []).length > 0 : plan[l.id] !== null && plan[l.id] !== 'geen');
}
const bezig = new WeakMap();
/** Tekent de scène in `svg`. Geeft een belofte; een latere aanroep op dezelfde svg wint. */
export async function tekenRegio(svg, scene, zichtbaar = {}) {
  const nummer = (bezig.get(svg) || 0) + 1; bezig.set(svg, nummer);
  svg.dataset.scene = scene.id; svg.dataset.landschap = 'bezig';
  const beelden = await maakPanorama(1500, scene);
  if (bezig.get(svg) !== nummer) return false;
  const g = el('g');
  for (const id of ['lucht', 'zee', 'relief', 'kust', 'water', 'vegetatie', 'bodem']) {
    const laag = el('g', {'data-layer': id}); laag.append(el('image', {href: beelden[id], width: 1600, height: 900})); g.append(laag);
  }
  const weer = el('g', {'data-layer': 'weer', 'data-schematisch': ''});
  for (const w of scene.animatie.wolken || []) weer.append(el('image', {href: WEERASSETS.wolk.src, x: w.x - 105 * w.schaal, y: w.y - 52 * w.schaal, width: 210 * w.schaal, height: 105 * w.schaal}));
  g.append(weer);
  svg.querySelector('g[data-regiolagen]')?.remove();
  g.dataset.regiolagen = '';
  svg.append(g);
  zetLagen(svg, zichtbaar);
  svg.dataset.landschap = 'klaar';
  return true;
}
export function zetLagen(svg, zichtbaar = {}) {
  svg.querySelectorAll('g[data-layer]').forEach(g => g.setAttribute('visibility', zichtbaar[g.dataset.layer] === false ? 'hidden' : 'visible'));
}
