import { startLab } from '../labschil.js';
import { laadOrganen } from '../processen.js';
import { LEVELS } from './vragen.js';
import { SCENES, raakKeten } from './beeld.js';
import { FOTOS } from './foto.js';
import { HULP } from './uitleghulp.js';
import { SITUATIES, REEKSEN, NASLAG, LEGENDA, STAND, beschrijf } from './inhoud.js';

await laadOrganen();
startLab({
  app: 'dissimilatie', levels: LEVELS, scenes: SCENES, situaties: SITUATIES, reeksen: REEKSEN, naslag: NASLAG, legenda: LEGENDA, stand: STAND, fotos: FOTOS, hulp: HULP, hoog: ['proces', 'tel', 'kool', 'ketenproef', 'spier', 'bronnen', 'respiro', 'vetzuur', 'rq'], beschrijf,
  vrijIntro: 'Volg glucose door de cel, tel het ATP en haal daarna de zuurstof weg. Voorspel steeds wat er vastloopt.',
  start: { scene: { type: 'proces', id: 'overzicht' }, titel: 'Dissimilatie', tekst: 'Kies een onderdeel. Hier zie je het beeld bij elke vraag.' }
});

/* Een onderdeel van de keten aantikken doet hetzelfde als de knop met die naam. */
const cv = document.querySelector('#cv'), knop = e => { if (!document.querySelector('[data-stoor]')) return null; const r = cv.getBoundingClientRect(), s = Math.min(r.width / 460, r.height / 404), k = raakKeten((e.clientX - r.left - (r.width - 460 * s) / 2) / s, (e.clientY - r.top - (r.height - 404 * s) / 2) / s); if (!k) return null; const b = document.querySelector(`[data-stoor="${k}"]`); return b.getAttribute('aria-pressed') === 'true' ? document.querySelector('[data-stoor="geen"]') : b; };
cv.addEventListener('click', e => knop(e)?.click());
cv.addEventListener('pointermove', e => cv.parentElement.classList.toggle('tikbaar', !!knop(e)));
