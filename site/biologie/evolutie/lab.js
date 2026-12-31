import { startLab } from '../labschil.js';
import { kiesNiveau, kiesHulp } from '../niveaukeuze.js';
import { VMBO, HAVO } from './vragen.js';
import { SCENES, raakKever } from './beeld.js';
import { FOTOS } from './foto.js';
import { HULP } from './uitleghulp.js';
import { SILLIJST } from '../silhouet.js';
import * as I from './inhoud.js';

const NIV = kiesNiveau('evolutie', { vmbo: false, lijst: [{ id: 'vmbo', naam: 'vmbo' }, { id: 'havo', naam: 'havo', extra: 'genenpool en allelfrequentie, fitness, soorten mutaties, homologie en analogie, en DNA vergelijken' }] });
const past = x => NIV === 'havo' || !x.h, REEKSEN = I.REEKSEN.map(r => ({ ...r, stappen: r.stappen.filter(past) })), HAVO_IDS = new Set(I.REEKSEN.flatMap(r => r.stappen.filter(s => s.h).map(s => s.id)));
startLab({
  app: NIV === 'havo' ? 'evolutie_havo' : 'evolutie', levels: NIV === 'havo' ? HAVO : VMBO, scenes: SCENES, situaties: I.SITUATIES.filter(past), reeksen: REEKSEN, naslag: I.NASLAG, legenda: I.LEGENDA, stand: I.STAND, fotos: FOTOS, hulp: { ...kiesHulp(HULP, REEKSEN), vervolg: HULP.vervolg }, hoog: Object.keys(SCENES), beschrijf: I.beschrijf, nivlabel: id => HAVO_IDS.has(id) ? ' <span class="nivlabel">havo</span>' : '',
  tekeningen: SILLIJST(['kever', 'hond', 'vleermuis', 'vlinder', 'bacterie', 'kwal', 'baars', 'varen', 'salamander', 'trex', 'mens', 'trilobiet', 'haai', 'ammoniet', 'mammoet', 'kikker', 'muis', 'chimp', 'hagedis', 'krokodil', 'merel']),
  vrijIntro: 'Speel de jager, fok honden of zoek uit hoe oud een laag met fossielen is.',
  start: { scene: { type: 'boom' }, titel: 'Evolutie', tekst: 'Kies een onderdeel. Hier zie je het beeld bij elke vraag.' }
});

/* Kevers aantikken in het beeld. Met de knop ‘Pak de opvallendste’ kan het ook zonder muis. */
const cv = document.querySelector('#cv'), kever = e => { const r = cv.getBoundingClientRect(), s = Math.min(r.width / 460, r.height / 404); return document.querySelector('#pak') ? raakKever((e.clientX - r.left - (r.width - 460 * s) / 2) / s, (e.clientY - r.top - (r.height - 404 * s) / 2) / s) : -1; };
cv.addEventListener('click', e => { const i = kever(e); if (i >= 0) I.tikKever(i); });
cv.addEventListener('pointermove', e => cv.parentElement.classList.toggle('tikbaar', kever(e) >= 0));
