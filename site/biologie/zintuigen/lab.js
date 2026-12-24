import { startLab } from '../labschil.js';
import { laadOrganen } from '../processen.js';
import { LEVELS } from './vragen.js';
import { SCENES, raakDeel } from './beeld.js';
import { laadTekeningen } from './processen.js';
import { FOTOS } from './foto.js';
import { HULP } from './uitleghulp.js';
import { SITUATIES, REEKSEN, NASLAG, LEGENDA, STAND, beschrijf } from './inhoud.js';

await Promise.all([laadOrganen(), laadTekeningen()]);
startLab({
  app: 'zintuigen', levels: LEVELS, scenes: SCENES, situaties: SITUATIES, reeksen: REEKSEN, naslag: NASLAG, legenda: LEGENDA, stand: STAND, fotos: FOTOS, hulp: HULP, hoog: ['proces', 'kleur', 'veld'], beschrijf,
  vrijIntro: 'Bekijk hoe licht, geluid, geur en beweging een signaal worden. Maak daarna iets kapot en voorspel wat je mist.',
  start: { scene: { type: 'bouw', wat: 'oog' }, titel: 'Zintuigen', tekst: 'Kies een onderdeel. Hier zie je het beeld bij elke vraag.' }
});

/* Een punt in de doorsnede aantikken doet hetzelfde als de knop met die naam. */
const cv = document.querySelector('#cv'), knop = e => { const aan = document.querySelector('[data-wt][aria-pressed="true"]'); if (!aan || !document.querySelector('[data-dl]')) return null; const r = cv.getBoundingClientRect(), s = Math.min(r.width / 460, r.height / 404), k = raakDeel((e.clientX - r.left - (r.width - 460 * s) / 2) / s, (e.clientY - r.top - (r.height - 404 * s) / 2) / s, aan.dataset.wt); return k && document.querySelector(`[data-dl="${k}"]`); };
cv.addEventListener('click', e => knop(e)?.click());
cv.addEventListener('pointermove', e => cv.parentElement.classList.toggle('tikbaar', !!knop(e)));
