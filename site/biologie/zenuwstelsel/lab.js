import { startLab } from '../labschil.js';
import { laadOrganen } from '../processen.js';
import { LEVELS as VWO_LEVELS } from './vragen.js';
import { SCENES, laadSnee, raakGebied } from './beeld.js';
import { laadBrein } from './processen.js';
import { FOTOS } from './foto.js';
import { HULP as VWO_HULP } from './uitleghulp.js';
import * as HAVO from './havo.js';
import { kiesNiveau } from '../niveaukeuze.js';
import { SITUATIES as VWO_SITUATIES, REEKSEN as VWO_REEKSEN, NASLAG, LEGENDA, STAND, beschrijf } from './inhoud.js';

const NIV = kiesNiveau('zenuwstelsel', { extra: 'de bloed-hersenbarrière, spierspoeltjes en peeslichaampjes, de thalamus, basale ganglia en het beloningscentrum' });
const { LEVELS, HULP, SITUATIES, REEKSEN } = NIV === 'havo' ? HAVO : { LEVELS: VWO_LEVELS, HULP: VWO_HULP, SITUATIES: VWO_SITUATIES, REEKSEN: VWO_REEKSEN };
const HAVO_IDS = new Set(HAVO.REEKSEN.flatMap(r => r.stappen.map(x => x.id)));
await Promise.all([laadOrganen(), laadSnee(), laadBrein()]);
startLab({
  app: NIV === 'havo' ? 'zenuwstelsel_havo' : 'zenuwstelsel', levels: LEVELS, scenes: SCENES, situaties: SITUATIES, reeksen: REEKSEN, naslag: NASLAG, legenda: LEGENDA, stand: STAND, fotos: FOTOS, hulp: HULP, nivlabel: id => HAVO_IDS.has(id) ? '' : ' <span class="nivlabel">vwo</span>', hoog: ['proces', 'kring'], beschrijf,
  vrijIntro: 'Tik op een knie, knip een zenuw door, wijs gebieden in de hersenen aan en schakel van rust naar actie.',
  start: { scene: { type: 'reflex' }, titel: 'Zenuwstelsel en reflexen', tekst: 'Kies een onderdeel. Hier zie je het beeld bij elke vraag.' }
});

/* Een gebied in de hersenen aantikken doet hetzelfde als de knop met die naam. */
const cv = document.querySelector('#cv'), knop = e => { const aan = document.querySelector('[data-az][aria-pressed="true"]'); if (!aan || !document.querySelector('[data-gb]')) return null; const r = cv.getBoundingClientRect(), s = Math.min(r.width / 460, r.height / 404), x = (e.clientX - r.left - (r.width - 460 * s) / 2) / s - 12, y = (e.clientY - r.top - (r.height - 404 * s) / 2) / s - 2, k = raakGebied(x, y, aan.dataset.az); return k && document.querySelector(`[data-gb="${k}"]`); };
cv.addEventListener('click', e => knop(e)?.click());
cv.addEventListener('pointermove', e => cv.parentElement.classList.toggle('tikbaar', !!knop(e)));
