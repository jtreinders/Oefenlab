import { startLab } from '../labschil.js';
import { laadOrganen } from '../processen.js';
import { LEVELS } from './vragen.js';
import { SCENES, raakDeel, raakKnop, raakEenheid, raakVezel, raakBind } from './beeld.js';
import { FOTOS } from './foto.js';
import { HULP } from './uitleghulp.js';
import { SITUATIES, REEKSEN, NASLAG, LEGENDA, STAND, beschrijf } from './inhoud.js';

await laadOrganen();
startLab({
  app: 'spieren', levels: LEVELS, scenes: SCENES, situaties: SITUATIES, reeksen: REEKSEN, naslag: NASLAG, legenda: LEGENDA, stand: STAND, fotos: FOTOS, hulp: HULP, hoog: ['proces', 'sarc', 'knop', 'prikkel', 'eenheden', 'armproef', 'doorsnede', 'weefsels', 'bind'], beschrijf,
  vrijIntro: 'Zoom in van spier tot myosinekop. Haal daarna Ca²⁺ of ATP weg en voorspel wat er gebeurt.',
  start: { scene: { type: 'proces', id: 'inzoomen' }, titel: 'Spieren', tekst: 'Kies een onderdeel. Hier zie je het beeld bij elke vraag.' }
});

/* Iets in het beeld aantikken doet hetzelfde als de knop ernaast. */
const cv = document.querySelector('#cv'), S = q => document.querySelector(q);
const plek = e => { const r = cv.getBoundingClientRect(), s = Math.min(r.width / 460, r.height / 404); return [(e.clientX - r.left - (r.width - 460 * s) / 2) / s, (e.clientY - r.top - (r.height - 404 * s) / 2) / s]; };
const raak = e => {
  const p = plek(e); if (S('[data-deel]')) { const k = raakDeel(...p, +S('#sl').value / 100); return k && S(`[data-deel="${k}"]`); }
  if (S('[data-ca]')) { const k = raakKnop(...p); return k && S(`[data-${k}][aria-pressed="false"]`); }
  if (S('[data-een]')) { const k = raakEenheid(...p); return k && S(`[data-een="${k}"]`); }
  if (S('[data-bw]')) { const k = raakBind(S('[data-bw][aria-pressed="true"]').dataset.bw, ...p); if (!k) return null; if (k.kijk) return S(`[data-kijk="${k.kijk}"]`); const b = S(`[data-ac="${k.ac}"]`); return b.getAttribute('aria-pressed') === 'true' ? S('[data-ac="los"]') : b; }
  if (S('[data-vz]')) { const k = raakVezel(...p); return k === null ? null : S(`[data-vz="${k}"]`); } return null;
};
cv.addEventListener('click', e => raak(e)?.click());
cv.addEventListener('pointermove', e => cv.parentElement.classList.toggle('tikbaar', !!raak(e)));
