import { startLab } from '../labschil.js';
import { ORGANEN, laadOrganen } from '../processen.js';
import { LEVELS } from './vmbo-vragen.js';
import { SCENES, raakKlier } from './vmbo-beeld.js';
import { FOTOS as ALLE } from './foto.js';
import { HULP } from './vmbo-hulp.js';
import { SITUATIES, REEKSEN, NASLAG, LEGENDA, STAND, beschrijf } from './vmbo-inhoud.js';

const FOTOS = Object.fromEntries(['insuline', 'handen'].map(k => [k, ALLE[k]]));
await laadOrganen();
startLab({
  app: 'hormonen_vmbo', levels: LEVELS, scenes: SCENES, situaties: SITUATIES, reeksen: REEKSEN, naslag: NASLAG, legenda: LEGENDA, stand: STAND, fotos: FOTOS, hulp: HULP, tekeningen: ORGANEN, hoog: ['proces', 'klieren', 'bloed', 'tempo', 'suiker'], beschrijf,
  vrijIntro: 'Zoek de hormoonklieren, verander de bloedsuiker en kijk wat er gebeurt als je schrikt.',
  start: { scene: { type: 'klieren' }, titel: 'Hormonen', tekst: 'Kies een onderdeel. Hier zie je het beeld bij elke vraag.' }
});

/* Een klier aantikken doet hetzelfde als de knop met die naam. */
const cv = document.querySelector('#cv'), knop = e => { if (!document.querySelector('[data-kl]')) return null; const r = cv.getBoundingClientRect(), s = Math.min(r.width / 460, r.height / 404), k = raakKlier((e.clientX - r.left - (r.width - 460 * s) / 2) / s, (e.clientY - r.top - (r.height - 404 * s) / 2) / s); return k && document.querySelector(`[data-kl="${k}"]`); };
cv.addEventListener('click', e => knop(e)?.click());
cv.addEventListener('pointermove', e => cv.parentElement.classList.toggle('tikbaar', !!knop(e)));
