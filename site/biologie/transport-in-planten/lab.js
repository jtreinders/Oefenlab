import { startLab } from '../labschil.js';
import { laadOrganen } from '../processen.js';
import { LEVELS } from './vragen.js';
import { SCENES, raakBlad, raakSnij } from './beeld.js';
import { FOTOS } from './foto.js';
import { HULP } from './uitleghulp.js';
import { SITUATIES, REEKSEN, NASLAG, LEGENDA, STAND, beschrijf } from './inhoud.js';

await laadOrganen();
startLab({
  app: 'transport-in-planten', levels: LEVELS, scenes: SCENES, situaties: SITUATIES, reeksen: REEKSEN, naslag: NASLAG, legenda: LEGENDA, stand: STAND, fotos: FOTOS, hulp: HULP, hoog: ['proces', 'blad', 'psi', 'capillair', 'meter', 'snijden', 'seizoen'], beschrijf,
  vrijIntro: 'Volg water van de wortel naar de lucht en suiker van het blad naar de wortel. Haal daarna een laag van de stengel weg en voorspel wat er gebeurt.',
  start: { scene: { type: 'proces', id: 'overzicht' }, titel: 'Transport in planten', tekst: 'Kies een onderdeel. Hier zie je het beeld bij elke vraag.' }
});

/* Een deel van het blad of van de stengel in het beeld aantikken doet hetzelfde als de knop. */
const cv = document.querySelector('#cv'), S = q => document.querySelector(q);
const plek = e => { const r = cv.getBoundingClientRect(), s = Math.min(r.width / 460, r.height / 404); return [(e.clientX - r.left - (r.width - 460 * s) / 2) / s, (e.clientY - r.top - (r.height - 404 * s) / 2) / s]; };
const raak = e => { const p = plek(e); if (S('[data-bd]')) { const k = raakBlad(...p); return k && S(`[data-bd="${k}"]`); } if (S('[data-sn]')) { const k = raakSnij(...p); return k && S(`[data-sn="${k}"]`); } return null; };
cv.addEventListener('click', e => raak(e)?.click());
cv.addEventListener('pointermove', e => cv.parentElement.classList.toggle('tikbaar', !!raak(e)));
