import { startLab } from '../labschil.js';
import { laadOrganen } from '../processen.js';
import { LEVELS } from './vragen.js';
import { SCENES, raakLicht, raakKleur } from './beeld.js';
import { FOTOS } from './foto.js';
import { HULP } from './uitleghulp.js';
import { SITUATIES, REEKSEN, NASLAG, LEGENDA, STAND, beschrijf } from './inhoud.js';

await laadOrganen();
startLab({
  app: 'fotosynthese-vwo', levels: LEVELS, scenes: SCENES, situaties: SITUATIES, reeksen: REEKSEN, naslag: NASLAG, legenda: LEGENDA, stand: STAND, fotos: FOTOS, hulp: HULP, hoog: ['proces', 'factoren', 'spectrum', 'uitval', 'etmaal', 'tellen', 'merk', 'planten', 'tekort', 'bloem'], beschrijf,
  vrijIntro: 'Volg licht, elektronen en koolstof door een chloroplast. Verander daarna één ding en voorspel wat er gebeurt.',
  start: { scene: { type: 'proces', id: 'overzicht' }, titel: 'Fotosynthese van dichtbij', tekst: 'Kies een onderdeel. Hier zie je het beeld bij elke vraag.' }
});

/* In de grafiek tikken doet hetzelfde als de schuif. */
const cv = document.querySelector('#cv'), S = q => document.querySelector(q);
const plek = e => { const r = cv.getBoundingClientRect(), s = Math.min(r.width / 460, r.height / 404); return [(e.clientX - r.left - (r.width - 460 * s) / 2) / s, (e.clientY - r.top - (r.height - 404 * s) / 2) / s]; };
const raak = e => { const p = plek(e), k = S('#fl') ? ['#fl', raakLicht(...p)] : S('#nm') ? ['#nm', raakKleur(...p)] : null; return k && k[1] !== null ? k : null; };
cv.addEventListener('click', e => { const q = raak(e); if (!q) return; const s = S(q[0]); s.value = q[1]; s.dispatchEvent(new Event('input', { bubbles: true })); });
cv.addEventListener('pointermove', e => cv.parentElement.classList.toggle('tikbaar', !!raak(e)));
