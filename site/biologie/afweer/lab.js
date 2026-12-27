import { startLab } from '../labschil.js';
import { LEVELS } from './vragen.js';
import { SCENES, raak } from './beeld.js';
import { FOTOS } from './foto.js';
import { HULP } from './uitleghulp.js';
import { SITUATIES, REEKSEN, NASLAG, LEGENDA, STAND, beschrijf } from './inhoud.js';

startLab({
  app: 'afweer', levels: LEVELS, scenes: SCENES, situaties: SITUATIES, reeksen: REEKSEN, naslag: NASLAG, legenda: LEGENDA, stand: STAND, fotos: FOTOS, hulp: HULP, hoog: ['route', 'proces', 'aangeboren', 'allergie', 'ebv'], beschrijf,
  vrijIntro: 'Laat een indringer binnen en ontdek welke cellen je beschermen.',
  start: { scene: { type: 'route' }, titel: 'Afweer', tekst: 'Kies een onderdeel. Hier zie je het beeld bij elke vraag.' }
});

/* Een blok in de keten aantikken doet hetzelfde als de knop onder "Kijk in een cel". */
const cv = document.querySelector('#cv'), blok = e => { const r = cv.getBoundingClientRect(), b = raak(e.clientX - r.left, e.clientY - r.top, r.width, r.height); return b && document.querySelector(`[data-in="${b}"]`); };
cv.addEventListener('click', e => blok(e)?.click());
cv.addEventListener('pointermove', e => cv.parentElement.classList.toggle('tikbaar', !!blok(e)));
