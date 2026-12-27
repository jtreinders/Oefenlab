import { startLab } from '../labschil.js';
import { LEVELS } from './vragen.js';
import { SCENES, raak } from './beeld.js';
import { ORGANEN, laadOrganen } from '../processen.js';
import { FOTOS } from './foto.js';
import { HULP } from './uitleghulp.js';
import { SITUATIES, REEKSEN, NASLAG, LEGENDA, STAND, beschrijf } from './inhoud.js';

await laadOrganen();
startLab({
  app: 'hormonen', levels: LEVELS, scenes: SCENES, situaties: SITUATIES, reeksen: REEKSEN, naslag: NASLAG, legenda: LEGENDA, stand: STAND, fotos: FOTOS, hulp: HULP, tekeningen: ORGANEN, hoog: ['kring', 'as', 'proces', 'ogtt'], beschrijf,
  vrijIntro: 'Verstoor een regelkring en ontdek hoe je lichaam alles in balans houdt.',
  start: { scene: { type: 'kring', kring: 'glucose', r: 1 }, titel: 'Hormonen en regelkringen', tekst: 'Kies een onderdeel. Hier zie je het beeld bij elke vraag.' }
});

/* Een blok in het schema aantikken doet hetzelfde als de knop onder "Kijk in een blok". */
const cv = document.querySelector('#cv'), blok = e => { const r = cv.getBoundingClientRect(), b = raak(e.clientX - r.left, e.clientY - r.top, r.width, r.height); return b && document.querySelector(`[data-in="${b}"]`); };
cv.addEventListener('click', e => blok(e)?.click());
cv.addEventListener('pointermove', e => cv.parentElement.classList.toggle('tikbaar', !!blok(e)));
