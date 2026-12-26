import { startLab } from '../labschil.js';
import { laadOrganen } from '../processen.js';
import { LEVELS } from './vragen.js';
import { SCENES, raakCodon, raakBase, raakExon } from './beeld.js';
import { FOTOS } from './foto.js';
import { HULP } from './uitleghulp.js';
import { SITUATIES, REEKSEN, NASLAG, LEGENDA, STAND, beschrijf } from './inhoud.js';

await laadOrganen();
startLab({
  app: 'dna-naar-eiwit', levels: LEVELS, scenes: SCENES, situaties: SITUATIES, reeksen: REEKSEN, naslag: NASLAG, legenda: LEGENDA, stand: STAND, fotos: FOTOS, hulp: HULP, hoog: ['proces', 'codetabel', 'mutatie', 'exons', 'chrom', 'ploid', 'exonen', 'gasrem'], beschrijf,
  vrijIntro: 'Schrijf een gen over, vertaal het en verander daarna één base. Voorspel eerst wat er met het eiwit gebeurt.',
  start: { scene: { type: 'proces', id: 'overzicht' }, titel: 'Van DNA naar eiwit', tekst: 'Kies een onderdeel. Hier zie je het beeld bij elke vraag.' }
});

/* Een codon, base of exon in het beeld aantikken doet hetzelfde als de keuzelijst, de schuif of de knop. */
const cv = document.querySelector('#cv'), S = q => document.querySelector(q);
const plek = e => { const r = cv.getBoundingClientRect(), s = Math.min(r.width / 460, r.height / 404); return [(e.clientX - r.left - (r.width - 460 * s) / 2) / s, (e.clientY - r.top - (r.height - 404 * s) / 2) / s]; };
const raak = e => { const p = plek(e); if (S('#codon')) { const c = raakCodon(...p); return c && [S('#codon'), c, 'change']; } if (S('#mpos')) { const i = raakBase(...p); return i === null ? null : [S('#mpos'), String(i + 1), 'input']; } if (S('[data-af]')) { const n = raakExon(...p); return n && [S(`[data-af="${n}"]`)]; } return null; };
cv.addEventListener('click', e => { const q = raak(e); if (!q) return; if (q.length === 1) return q[0].click(); q[0].value = q[1]; q[0].dispatchEvent(new Event(q[2], { bubbles: true })); });
cv.addEventListener('pointermove', e => cv.parentElement.classList.toggle('tikbaar', !!raak(e)));
