import { startLab } from '../labschil.js';
import { SCENES as VWO_SCENES, raak } from './beeld.js';
import { raakKlier } from './vmbo-beeld.js';
import { ORGANEN, laadOrganen } from '../processen.js';
import { FOTOS } from './foto.js';
import { LEVELS as VWO_LEVELS } from './vragen.js';
import { HULP as VWO_HULP } from './uitleghulp.js';
import * as VWO from './inhoud.js';
import * as HAVO from './havo.js';
import { kiesNiveau } from '../niveaukeuze.js';

const NIV = kiesNiveau('hormonen', { extra: 'steroïd- en peptidehormonen, second messengers, cortisol, calcium en bot, honger, en de glucosetest bij zwangerschap' });
const { LEVELS, HULP, SCENES, SITUATIES, REEKSEN, NASLAG, LEGENDA, STAND, beschrijf } = NIV === 'havo' ? HAVO : { ...VWO, LEVELS: VWO_LEVELS, HULP: VWO_HULP, SCENES: VWO_SCENES };
const HAVO_IDS = new Set(HAVO.REEKSEN.flatMap(r => r.stappen.map(x => x.id)));
await laadOrganen();
startLab({
  app: NIV === 'havo' ? 'hormonen_havo' : 'hormonen', levels: LEVELS, scenes: SCENES, situaties: SITUATIES, reeksen: REEKSEN, naslag: NASLAG, legenda: LEGENDA, stand: STAND, fotos: FOTOS, hulp: HULP, nivlabel: id => HAVO_IDS.has(id) ? '' : ' <span class="nivlabel">vwo</span>', tekeningen: ORGANEN, hoog: ['kring', 'as', 'proces', 'ogtt', 'klieren', 'klieren2'], beschrijf,
  vrijIntro: 'Verstoor een regelkring en ontdek hoe je lichaam alles in balans houdt.',
  start: { scene: { type: 'kring', kring: 'glucose', r: 1 }, titel: 'Hormonen en regelkringen', tekst: 'Kies een onderdeel. Hier zie je het beeld bij elke vraag.' }
});

/* Een blok in het schema of een klier in het lichaam aantikken doet hetzelfde als de knop met die naam. */
const cv = document.querySelector('#cv'), blok = e => {
  const r = cv.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
  if (document.querySelector('[data-kl]')) { const s = Math.min(r.width / 460, r.height / 404), k = raakKlier((x - (r.width - 460 * s) / 2) / s, (y - (r.height - 404 * s) / 2) / s); return k && document.querySelector(`[data-kl="${k}"]`); }
  const b = raak(x, y, r.width, r.height); return b && document.querySelector(`[data-in="${b}"]`);
};
cv.addEventListener('click', e => blok(e)?.click());
cv.addEventListener('pointermove', e => cv.parentElement.classList.toggle('tikbaar', !!blok(e)));
