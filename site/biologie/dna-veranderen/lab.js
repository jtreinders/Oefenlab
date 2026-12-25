import { startLab } from '../labschil.js';
import { laadOrganen } from '../processen.js';
import { LEVELS } from './vragen.js';
import * as M from './model.js';
import { SCENES, raakPlek, raakStrook } from './beeld.js';
import { FOTOS } from './foto.js';
import { HULP } from './uitleghulp.js';
import { SITUATIES, REEKSEN, NASLAG, LEGENDA, STAND, beschrijf, wissel } from './inhoud.js';

await laadOrganen();
startLab({
  app: 'dna-veranderen', levels: LEVELS, scenes: SCENES, situaties: SITUATIES, reeksen: REEKSEN, naslag: NASLAG, legenda: LEGENDA, stand: STAND, fotos: FOTOS, hulp: HULP, hoog: ['proces', 'kaart', 'zoek', 'gids', 'plaat', 'terug', 'veld'], beschrijf,
  vrijIntro: 'Knip en plak DNA, richt Cas9 op een gen en vergelijk kruisen met klonen. Voorspel steeds eerst wat er gebeurt.',
  start: { scene: { type: 'proces', id: 'plasmide' }, titel: 'DNA veranderen en veredelen', tekst: 'Kies een onderdeel. Hier zie je het beeld bij elke vraag.' }
});

/* Aantikken in het beeld doet hetzelfde als de knop of de schuif. */
const cv = document.querySelector('#cv'), S = q => document.querySelector(q);
const plek = e => { const r = cv.getBoundingClientRect(), s = Math.min(r.width / 460, r.height / 404); return [(e.clientX - r.left - (r.width - 460 * s) / 2) / s, (e.clientY - r.top - (r.height - 404 * s) / 2) / s]; };
const schuifNaar = (id, i) => i === null ? null : () => { S(id).value = String(i + 1); S(id).dispatchEvent(new Event('input', { bubbles: true })); };
const raak = e => { const p = plek(e); if (S('#zi')) return schuifNaar('#zi', raakStrook(...p, M.REEKS.length, 6)); if (S('#gi')) return schuifNaar('#gi', raakStrook(...p, M.DOEL.length, 11)); if (S('[data-enz]')) { const z = raakPlek(...p); return z && (() => S(`[data-enz="${wissel(S('[data-enz][aria-pressed="true"]')?.dataset.enz || '', z)}"]`)?.click()); } return null; };
cv.addEventListener('click', e => raak(e)?.());
cv.addEventListener('pointermove', e => cv.parentElement.classList.toggle('tikbaar', !!raak(e)));
