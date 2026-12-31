import { startLab } from '../labschil.js';
import '../../gedeeld/niveau.js';
import { VMBO_LEVELS, HAVO_LEVELS } from './vragen.js';
import { SCENES, raakBloem, raakPlant, raakZaad } from './beeld.js';
import { FOTOS } from './foto.js';
import { HULP } from './uitleghulp.js';
import { voorNiveau, REEKSEN_ALLES, NASLAG, LEGENDA, STAND, beschrijf } from './inhoud.js';

/* ---------- niveau: vmbo of havo op dezelfde pagina ---------- */
const LIJST = [{ id: 'vmbo', naam: 'vmbo' }, { id: 'havo', naam: 'havo', extra: 'auxine, chromosomen bij de voortplanting, genetische variatie en fenotype' }];
const lees = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
const NIV = Niveau.start(LIJST, lees('planten_niveau'));
Niveau.regel(LIJST, NIV);
document.querySelectorAll('[data-niveau]').forEach(b => {
  b.setAttribute('aria-pressed', String(b.dataset.niveau === NIV));
  b.onclick = () => {
    const n = b.dataset.niveau; if (n === NIV) return;
    Niveau.bewaar(LIJST, n); try { localStorage.setItem('planten_niveau', n); } catch (e) { /* de link hieronder regelt het */ }
    const u = new URL(location.href), tab = document.querySelector('nav.tabs [aria-selected="true"]')?.dataset.tab;
    u.searchParams.set('niveau', n); u.hash = ''; tab && tab !== 'vrij' ? u.searchParams.set('tab', tab) : u.searchParams.delete('tab'); location.href = u.href;
  };
});
const HAVO = new Set(REEKSEN_ALLES.filter(r => r.havo).flatMap(r => r.stappen.map(s => s.id))), { SITUATIES, REEKSEN } = voorNiveau(NIV);

startLab({
  app: 'planten', levels: NIV === 'havo' ? HAVO_LEVELS : VMBO_LEVELS, scenes: SCENES, situaties: SITUATIES, reeksen: REEKSEN, naslag: NASLAG, legenda: LEGENDA, stand: STAND, fotos: FOTOS, hulp: HULP, nivlabel: id => HAVO.has(id) ? ' <span class="nivlabel">havo</span>' : '', hoog: Object.keys(SCENES), beschrijf,
  vrijIntro: 'Ontwerp een bloem, laat een zaad kiemen en zet een lamp naast een plant. Kijk wat er gebeurt.',
  start: { scene: { type: 'plant' }, titel: 'Planten', tekst: 'Kies een onderdeel. Hier zie je het beeld bij elke vraag.' }
});

/* Een punt in het beeld aantikken doet hetzelfde als de knop met die naam. */
const cv = document.querySelector('#cv'), RAAK = { bd: raakBloem, pd: raakPlant, zd: raakZaad }, knop = e => {
  const naam = Object.keys(RAAK).find(k => document.querySelector(`[data-${k}]`)); if (!naam) return null;
  const r = cv.getBoundingClientRect(), s = Math.min(r.width / 460, r.height / 404), k = RAAK[naam]((e.clientX - r.left - (r.width - 460 * s) / 2) / s, (e.clientY - r.top - (r.height - 404 * s) / 2) / s);
  return k && document.querySelector(`[data-${naam}="${k}"]`);
};
cv.addEventListener('click', e => knop(e)?.click());
cv.addEventListener('pointermove', e => cv.parentElement.classList.toggle('tikbaar', !!knop(e)));
