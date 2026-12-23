// Kleine hulpjes voor beide spellen.
export const $ = s => document.querySelector(s);
export const nl = (x, d = 0) => Number(x).toLocaleString('nl-NL', { minimumFractionDigits: d, maximumFractionDigits: d });
export const rustig = matchMedia('(prefers-reduced-motion: reduce)').matches;
export function fases(namen = [], nu = -1) { $('#fases').innerHTML = namen.map((n, i) => `<li class="${i === nu ? 'nu' : i < nu ? 'klaar' : ''}" ${i === nu ? 'aria-current="step"' : ''}>${n}</li>`).join(''); }
// Pauze zet alle beweging en de klok stil.
export const P = { aan: false };
export function pauze(aan, zichtbaar = true) { P.aan = aan; const b = $('#pauze'); b.hidden = !zichtbaar; b.textContent = aan ? 'Verder' : 'Pauze'; b.setAttribute('aria-pressed', aan); document.body.classList.toggle('stil', aan); }
$('#pauze').onclick = () => pauze(!P.aan);
