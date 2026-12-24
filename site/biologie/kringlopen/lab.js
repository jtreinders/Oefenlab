import { startLab } from '../labschil.js';
import { LEVELS } from './vragen.js';
import { SCENES, raak, geladen } from './beeld.js';
import { FOTOS } from './foto.js';
import { HULP } from './uitleghulp.js';
import { SITUATIES, REEKSEN, NASLAG, LEGENDA, STAND, beschrijf } from './inhoud.js';

const eigen = (titel, bestand) => [bestand, { titel, maker: 'gemaakt met AI (ChatGPT) voor Oefenlab', licentie: 'eigen beeld', licentieUrl: '../info.html', bron: `beeld/${bestand}.webp` }];
await geladen;
startLab({
  app: 'kringlopen', levels: LEVELS, scenes: SCENES, situaties: SITUATIES, reeksen: REEKSEN, naslag: NASLAG, legenda: LEGENDA, stand: STAND, fotos: FOTOS, hulp: HULP, tekeningen: Object.fromEntries([eigen('Boerderij', 'kringloopboerderij'), eigen('Helder meer', 'meer-helder'), eigen('Troebel meer', 'meer-troebel')]), beschrijf,
  hoog: ['koolstof', 'stikstof', 'proces', 'meer', 'heide', 'rif', 'vis'],
  vrijIntro: 'Verplaats koolstof en stikstof, en duw een ecosysteem over de rand.',
  start: { scene: { type: 'koolstof', verberg: true }, titel: 'Kringlopen en omslagpunten', tekst: 'Kies een onderdeel. Hier zie je het beeld bij elke vraag.' }
});

/* Een loep in het schema aantikken doet hetzelfde als de knop eronder. */
const cv = document.querySelector('#cv'), blok = e => { const r = cv.getBoundingClientRect(), b = raak(e.clientX - r.left, e.clientY - r.top, r.width, r.height); return b && document.querySelector(`[data-in="${b}"]`); };
cv.addEventListener('click', e => blok(e)?.click());
cv.addEventListener('pointermove', e => cv.parentElement.classList.toggle('tikbaar', !!blok(e)));
