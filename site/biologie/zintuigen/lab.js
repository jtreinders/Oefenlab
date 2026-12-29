import { startLab } from '../labschil.js';
import { laadOrganen } from '../processen.js';
import { LEVELS as VWO_LEVELS } from './vragen.js';
import { SCENES, raakDeel } from './beeld.js';
import { laadTekeningen } from './processen.js';
import { FOTOS } from './foto.js';
import { HULP as VWO_HULP } from './uitleghulp.js';
import * as HAVO from './havo.js';
import { kiesNiveau } from '../niveaukeuze.js';
import { raakHuid } from './huid.js';
import { SITUATIES as VWO_SITUATIES, REEKSEN as VWO_REEKSEN, NASLAG, LEGENDA, STAND, beschrijf } from './inhoud.js';

const NIV = kiesNiveau('zintuigen', { extra: 'wat er in een zintuigcel gebeurt (ionen, second messenger), schakelingen in het netvlies en receptieve velden' });
const { LEVELS, HULP, SITUATIES, REEKSEN } = NIV === 'havo' ? HAVO : { LEVELS: VWO_LEVELS, HULP: VWO_HULP, SITUATIES: VWO_SITUATIES, REEKSEN: VWO_REEKSEN };
const HAVO_IDS = new Set(HAVO.REEKSEN.flatMap(r => r.stappen.map(x => x.id)));
await Promise.all([laadOrganen(), laadTekeningen()]);
startLab({
  app: NIV === 'havo' ? 'zintuigen_havo' : 'zintuigen', levels: LEVELS, scenes: SCENES, situaties: SITUATIES, reeksen: REEKSEN, naslag: NASLAG, legenda: LEGENDA, stand: STAND, fotos: FOTOS, hulp: HULP, nivlabel: id => HAVO_IDS.has(id) ? '' : ' <span class="nivlabel">vwo</span>', hoog: ['proces', 'huid', 'huidzon', 'kleur', 'veld'], beschrijf,
  vrijIntro: 'Bekijk hoe licht, geluid, geur en beweging een signaal worden. Maak daarna iets kapot en voorspel wat je mist.',
  start: { scene: { type: 'bouw', wat: 'oog' }, titel: 'Zintuigen', tekst: 'Kies een onderdeel. Hier zie je het beeld bij elke vraag.' }
});

/* Een punt in de doorsnede aantikken doet hetzelfde als de knop met die naam. */
const cv = document.querySelector('#cv'), knop = e => { if (document.querySelector('[data-hd]')) { const r = cv.getBoundingClientRect(), s = Math.min(r.width / 460, r.height / 404), k = raakHuid((e.clientX - r.left - (r.width - 460 * s) / 2) / s, (e.clientY - r.top - (r.height - 404 * s) / 2) / s); return k && document.querySelector(`[data-hd="${k}"]`); } const aan = document.querySelector('[data-wt][aria-pressed="true"]'); if (!aan || !document.querySelector('[data-dl]')) return null; const r = cv.getBoundingClientRect(), s = Math.min(r.width / 460, r.height / 404), k = raakDeel((e.clientX - r.left - (r.width - 460 * s) / 2) / s, (e.clientY - r.top - (r.height - 404 * s) / 2) / s, aan.dataset.wt); return k && document.querySelector(`[data-dl="${k}"]`); };
cv.addEventListener('click', e => knop(e)?.click());
cv.addEventListener('pointermove', e => cv.parentElement.classList.toggle('tikbaar', !!knop(e)));
