import { startLab } from '../labschil.js';
import { laadOrganen } from '../processen.js';
import { LEVELS } from './vragen.js';
import { SCENES, raakAmino, raakOrgaan, raakVlek } from './beeld.js';
import { FOTOS } from './foto.js';
import { HULP } from './uitleghulp.js';
import { SITUATIES, REEKSEN, NASLAG, LEGENDA, STAND, beschrijf } from './inhoud.js';

await laadOrganen();
startLab({
  app: 'eiwitten-in-de-cel', levels: LEVELS, scenes: SCENES, situaties: SITUATIES, reeksen: REEKSEN, naslag: NASLAG, legenda: LEGENDA, stand: STAND, fotos: FOTOS, hulp: HULP, hoog: ['proces', 'vouwproef', 'warmte', 'cel', 'volg', 'hoeveel', 'lading', 'gelvlek'], beschrijf,
  vrijIntro: 'Vouw een keten, volg een eiwit door de cel en ruim het weer op. Voorspel steeds eerst wat er gebeurt.',
  start: { scene: { type: 'proces', id: 'structuren' }, titel: 'Eiwitten in de cel', tekst: 'Kies een onderdeel. Hier zie je het beeld bij elke vraag.' }
});

/* Aantikken in het beeld doet hetzelfde als de schuif of de knoppen ernaast. */
const cv = document.querySelector('#cv'), S = q => document.querySelector(q);
const plek = e => { const r = cv.getBoundingClientRect(), s = Math.min(r.width / 460, r.height / 404); return [(e.clientX - r.left - (r.width - 460 * s) / 2) / s, (e.clientY - r.top - (r.height - 404 * s) / 2) / s]; };
const raak = e => {
  const p = plek(e);
  if (S('#hpw')) { const i = raakAmino(...p); return i === null ? null : () => { S('#hpp').value = i + 1; S('#hpp').dispatchEvent(new Event('input')); S('#hpw').click(); }; }
  const k = S('[data-org]') ? S(`[data-org="${raakOrgaan(...p)}"]`) : S('[data-evl]') ? S(`[data-evl="${raakVlek(...p)}"]`) : null; return k && (() => k.click());
};
cv.addEventListener('click', e => raak(e)?.());
cv.addEventListener('pointermove', e => cv.parentElement.classList.toggle('tikbaar', !!raak(e)));
