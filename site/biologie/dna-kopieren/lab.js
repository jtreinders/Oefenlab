import { startLab } from '../labschil.js';
import { laadOrganen } from '../processen.js';
import { LEVELS } from './vragen.js';
import { SCENES, raakPersoon, raakSoort } from './beeld.js';
import { FOTOS } from './foto.js';
import { HULP } from './uitleghulp.js';
import { SITUATIES, REEKSEN, NASLAG, LEGENDA, STAND, beschrijf } from './inhoud.js';

await laadOrganen();
startLab({
  app: 'dna-kopieren', levels: LEVELS, scenes: SCENES, situaties: SITUATIES, reeksen: REEKSEN, naslag: NASLAG, legenda: LEGENDA, stand: STAND, fotos: FOTOS, hulp: HULP, hoog: ['proces', 'vorkproef', 'pcrtel', 'gelproef', 'profiel', 'ouders', 'stam', 'lees', 'paren', 'edna', 'snp'], beschrijf,
  vrijIntro: 'Rits DNA open, kopieer het en lees het. Haal daarna een onderdeel weg en voorspel wat er misgaat.',
  start: { scene: { type: 'proces', id: 'start' }, titel: 'DNA kopiëren en lezen', tekst: 'Kies een onderdeel. Hier zie je het beeld bij elke vraag.' }
});

/* Een persoon in de stamboom of een soort bij eDNA aantikken doet hetzelfde als de knop met die naam. */
const cv = document.querySelector('#cv'), knop = e => { const wie = document.querySelector('[data-wie]'); if (!wie && !document.querySelector('[data-sp]')) return null; const r = cv.getBoundingClientRect(), s = Math.min(r.width / 460, r.height / 404), p = [(e.clientX - r.left - (r.width - 460 * s) / 2) / s, (e.clientY - r.top - (r.height - 404 * s) / 2) / s], k = wie ? raakPersoon(...p) : raakSoort(...p); return k && document.querySelector(`[data-${wie ? 'wie' : 'sp'}="${k}"]`); };
cv.addEventListener('click', e => knop(e)?.click());
cv.addEventListener('pointermove', e => cv.parentElement.classList.toggle('tikbaar', !!knop(e)));
