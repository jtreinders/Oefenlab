import { startLab } from '../labschil.js';
import { laadOrganen } from '../processen.js';
import { LEVELS } from './vmbo-vragen.js';
import { SCENES, raakHersen } from './vmbo-beeld.js';
import { laadBrein } from './processen.js';
import { FOTOS as ALLE } from './foto.js';
import { HULP } from './vmbo-hulp.js';
import { SITUATIES, REEKSEN, NASLAG, LEGENDA, STAND, beschrijf } from './vmbo-inhoud.js';

const FOTOS = Object.fromEntries(['zijkant', 'mri', 'merg', 'knie'].map(k => [k, ALLE[k]]));
await Promise.all([laadOrganen(), laadBrein()]);
startLab({
  app: 'zenuwstelsel_vmbo', levels: LEVELS, scenes: SCENES, situaties: SITUATIES, reeksen: REEKSEN, naslag: NASLAG, legenda: LEGENDA, stand: STAND, fotos: FOTOS, hulp: HULP, hoog: ['proces', 'stelsel', 'hersenen', 'cel', 'drie', 'bundel', 'wedstrijd'], beschrijf,
  vrijIntro: 'Volg een kriebel naar je hersenen, tik op een knie en knip een zenuw door. Kijk wat er gebeurt.',
  start: { scene: { type: 'stelsel' }, titel: 'Zenuwstelsel en reflexen', tekst: 'Kies een onderdeel. Hier zie je het beeld bij elke vraag.' }
});

/* Een deel van de hersenen aantikken doet hetzelfde als de knop met die naam. */
const cv = document.querySelector('#cv'), knop = e => { if (!document.querySelector('[data-hb]')) return null; const r = cv.getBoundingClientRect(), s = Math.min(r.width / 460, r.height / 404), k = raakHersen((e.clientX - r.left - (r.width - 460 * s) / 2) / s, (e.clientY - r.top - (r.height - 404 * s) / 2) / s); return k && document.querySelector(`[data-hb="${k}"]`); };
cv.addEventListener('click', e => knop(e)?.click());
cv.addEventListener('pointermove', e => cv.parentElement.classList.toggle('tikbaar', !!knop(e)));
