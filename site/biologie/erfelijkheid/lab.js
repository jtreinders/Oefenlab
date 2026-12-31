import { startLab } from '../labschil.js';
import '../../gedeeld/niveau.js';
import { SCENES, raakPersoon } from './beeld.js';
import { FOTOS } from './foto.js';
import { levels } from './vragen.js';
import { HULP } from './uitleghulp.js';
import { kies, REEKSEN, NASLAG, LEGENDA, STAND, beschrijf } from './inhoud.js';

/* Eén lab met twee niveaus: havo krijgt extra stappen, proeven en een extra onderdeel in het leerpad. */
const NIVEAUS = [{ id: 'vmbo', naam: 'vmbo' }, { id: 'havo', naam: 'havo', extra: 'het X-chromosoom, letale factor, drie allelen, recombinatie, gekoppelde genen en argumenten' }];
let eigen = null; try { eigen = localStorage.getItem('erfelijkheid_niveau'); } catch (e) { /* zonder opslag werkt het lab ook */ }
const NIV = Niveau.start(NIVEAUS, eigen); Niveau.regel(NIVEAUS, NIV);
document.querySelectorAll('#niv [data-niveau]').forEach(b => {
  b.setAttribute('aria-pressed', String(b.dataset.niveau === NIV));
  b.onclick = () => {
    const n = b.dataset.niveau; if (n === NIV) return;
    Niveau.bewaar(NIVEAUS, n); try { localStorage.setItem('erfelijkheid_niveau', n); } catch (e) { /* de link hieronder regelt het */ }
    const u = new URL(location.href), tab = document.querySelector('nav.tabs [aria-selected="true"]')?.dataset.tab; u.hash = ''; u.searchParams.set('niveau', n);
    tab && tab !== 'vrij' ? u.searchParams.set('tab', tab) : u.searchParams.delete('tab'); location.href = u.href;
  };
});
const HAVO = new Set(REEKSEN.filter(r => r.havo).flatMap(r => r.stappen.map(s => s.id))), K = kies(NIV);
startLab({
  app: 'erfelijkheid', levels: levels(NIV), scenes: SCENES, situaties: K.SITUATIES, reeksen: K.REEKSEN, naslag: NASLAG, legenda: LEGENDA, stand: { ...STAND, niv: NIV }, fotos: FOTOS, hulp: HULP, beschrijf,
  nivlabel: id => HAVO.has(id) ? ' <span class="nivlabel">havo</span>' : '', hoog: Object.keys(SCENES),
  vrijIntro: 'Kruis dieren en planten, fok een nest en onderzoek een stamboom.',
  start: { scene: { type: 'kruis', k: 'hond', m: ['B', 'b'], v: ['B', 'b'], fase: 2 }, titel: 'Erfelijkheid', tekst: 'Kies een onderdeel. Hier zie je het beeld bij elke vraag.' }
});

/* Een persoon in de stamboom aantikken doet hetzelfde als de knop met die naam. */
const cv = document.querySelector('#cv'), knop = e => {
  if (!document.querySelector('[data-sp]')) return null; const fam = document.querySelector('[data-sf][aria-pressed="true"]')?.dataset.sf, r = cv.getBoundingClientRect(), s = Math.min(r.width / 460, r.height / 404);
  const id = fam && raakPersoon(fam, (e.clientX - r.left - (r.width - 460 * s) / 2) / s, (e.clientY - r.top - (r.height - 404 * s) / 2) / s); return id && document.querySelector(`[data-sp="${id}"]`);
};
cv.addEventListener('click', e => knop(e)?.click());
cv.addEventListener('pointermove', e => cv.parentElement.classList.toggle('tikbaar', !!knop(e)));
