import { startLab } from '../labschil.js';
import { laadOrganen } from '../processen.js';
import { LEVELS } from './vragen.js';
import { SCENES, raakRegel, raakChromatine, raakDoel, raakPlek, raakStam } from './beeld.js';
import { FOTOS } from './foto.js';
import { HULP } from './uitleghulp.js';
import { SITUATIES, REEKSEN, NASLAG, LEGENDA, STAND, beschrijf } from './inhoud.js';

await laadOrganen();
startLab({
  app: 'genen-aan-uit', levels: LEVELS, scenes: SCENES, situaties: SITUATIES, reeksen: REEKSEN, naslag: NASLAG, legenda: LEGENDA, stand: STAND, fotos: FOTOS, hulp: HULP, hoog: ['proces', 'schakel', 'regel', 'chroma', 'kat', 'doelwit', 'chip', 'stam'], beschrijf,
  vrijIntro: 'Zet genen aan en uit. Voorspel eerst wat er gebeurt en kijk daarna.',
  start: { scene: { type: 'proces', id: 'zelfde' }, titel: 'Genen aan en uit', tekst: 'Kies een onderdeel. Hier zie je het beeld bij elke vraag.' }
});

/* Een plek in het beeld aantikken doet hetzelfde als de knop of de keuzelijst ernaast. */
const cv = document.querySelector('#cv'), S = q => document.querySelector(q);
const plek = e => { const r = cv.getBoundingClientRect(), s = Math.min(r.width / 460, r.height / 404); return [(e.clientX - r.left - (r.width - 460 * s) / 2) / s, (e.clientY - r.top - (r.height - 404 * s) / 2) / s]; };
const raak = e => { const p = plek(e); if (S('[data-ip]')) { const k = raakStam(...p); return !k ? null : k === 'ouder' ? S('[data-ou][aria-pressed="false"]') : S(`[data-kv="${k}"]`); } if (S('[data-rg]')) { const k = raakRegel(...p); return k && S(`[data-rg="${k}"]`); } if (S('[data-ch]')) { const k = raakChromatine(...p); return k && S(`[data-ch="${k}"]`); } if (S('[data-dw]')) { const k = raakDoel(...p); return k === null ? null : S(`[data-dw="${k}"]`); } if (S('#plek')) { const k = raakPlek(...p); return k === null ? null : k; } return null; };
cv.addEventListener('click', e => { const q = raak(e); if (q === null || q === undefined) return; if (typeof q === 'number') { const s = S('#plek'); s.value = String(q); s.dispatchEvent(new Event('change')); } else q.click(); });
cv.addEventListener('pointermove', e => { const q = raak(e); cv.parentElement.classList.toggle('tikbaar', q !== null && q !== undefined); });
