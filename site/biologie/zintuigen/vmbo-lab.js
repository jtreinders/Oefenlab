import { startLab } from '../labschil.js';
import { laadOrganen } from '../processen.js';
import { LEVELS } from './vmbo-vragen.js';
import { SCENES, raakDeel, raakRond, laadTraan } from './vmbo-beeld.js';
import { raakHuid } from './huid.js';
import * as M from './vmbo-model.js';
import { laadTekeningen } from './processen.js';
import { FOTOS as ALLE, TEKENINGEN } from './foto.js';
import { HULP } from './vmbo-hulp.js';
import { SITUATIES, REEKSEN, NASLAG, LEGENDA, STAND, beschrijf } from './vmbo-inhoud.js';

const FOTOS = Object.fromEntries(['oog', 'oor', 'smaak', 'mozaiek', 'huidblok', 'huidfoto'].map(k => [k, ALLE[k]]));
await Promise.all([laadOrganen(), laadTekeningen(), laadTraan()]);
startLab({
  app: 'zintuigen_vmbo', levels: LEVELS, scenes: SCENES, situaties: SITUATIES, reeksen: REEKSEN, naslag: NASLAG, legenda: LEGENDA, stand: STAND, fotos: FOTOS, tekeningen: TEKENINGEN, hulp: HULP, hoog: ['proces', 'huid', 'huidzon', 'route', 'drempel', 'traan', 'iris', 'bouw'], beschrijf,
  vrijIntro: 'Maak een geur sterker, laat de huid zweten en schijn in een oog. Kijk wat er gebeurt.',
  start: { scene: { type: 'huid', lagen: true }, titel: 'Zintuigen en huid', tekst: 'Kies een onderdeel. Hier zie je het beeld bij elke vraag.' }
});

/* Een punt in het beeld aantikken doet hetzelfde als de knop met die naam. */
const cv = document.querySelector('#cv'), knop = e => {
  const r = cv.getBoundingClientRect(), s = Math.min(r.width / 460, r.height / 404), x = (e.clientX - r.left - (r.width - 460 * s) / 2) / s, y = (e.clientY - r.top - (r.height - 404 * s) / 2) / s, wat = document.querySelector('[data-wt][aria-pressed="true"]')?.dataset.wt;
  const [naam, k] = document.querySelector('[data-hd]') ? ['hd', raakHuid(x, y)] : document.querySelector('[data-rd]') ? ['rd', raakRond(x, y)] : wat ? ['dl', raakDeel(x, y, wat, wat === 'oog' ? M.OOG : M.OOR)] : [];
  return k && document.querySelector(`[data-${naam}="${k}"]`);
};
cv.addEventListener('click', e => knop(e)?.click());
cv.addEventListener('pointermove', e => cv.parentElement.classList.toggle('tikbaar', !!knop(e)));
