import { startLab } from '../labschil.js';
import { laadOrganen } from '../processen.js';
import { LEVELS } from './vragen.js';
import { SCENES, laadSnee, raakGebied } from './beeld.js';
import { laadBrein } from './processen.js';
import { FOTOS } from './foto.js';
import { HULP } from './uitleghulp.js';
import { SITUATIES, REEKSEN, NASLAG, LEGENDA, STAND, beschrijf } from './inhoud.js';

await Promise.all([laadOrganen(), laadSnee(), laadBrein()]);
startLab({
  app: 'zenuwstelsel', levels: LEVELS, scenes: SCENES, situaties: SITUATIES, reeksen: REEKSEN, naslag: NASLAG, legenda: LEGENDA, stand: STAND, fotos: FOTOS, hulp: HULP, hoog: ['proces', 'kring'], beschrijf,
  vrijIntro: 'Tik op een knie, knip een zenuw door, wijs gebieden in de hersenen aan en schakel van rust naar actie.',
  start: { scene: { type: 'reflex' }, titel: 'Zenuwstelsel en reflexen', tekst: 'Kies een onderdeel. Hier zie je het beeld bij elke vraag.' }
});

/* Een gebied in de hersenen aantikken doet hetzelfde als de knop met die naam. */
const cv = document.querySelector('#cv'), knop = e => { const aan = document.querySelector('[data-az][aria-pressed="true"]'); if (!aan || !document.querySelector('[data-gb]')) return null; const r = cv.getBoundingClientRect(), s = Math.min(r.width / 460, r.height / 404), x = (e.clientX - r.left - (r.width - 460 * s) / 2) / s - 12, y = (e.clientY - r.top - (r.height - 404 * s) / 2) / s - 2, k = raakGebied(x, y, aan.dataset.az); return k && document.querySelector(`[data-gb="${k}"]`); };
cv.addEventListener('click', e => knop(e)?.click());
cv.addEventListener('pointermove', e => cv.parentElement.classList.toggle('tikbaar', !!knop(e)));
