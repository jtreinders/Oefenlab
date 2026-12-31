import { startLab } from '../labschil.js';
import { LEVELS } from './vragen.js';
import { SCENES } from './beeld.js';
import { FOTOS } from './foto.js';
import { HULP } from './uitleghulp.js';
import { SILLIJST } from '../silhouet.js';
import { SITUATIES, REEKSEN, NASLAG, LEGENDA, STAND, beschrijf } from './inhoud.js';
import * as M from './model.js';

startLab({
  app: 'ordening', levels: LEVELS, scenes: SCENES, situaties: SITUATIES, reeksen: REEKSEN, naslag: NASLAG, legenda: LEGENDA, stand: STAND, fotos: FOTOS, hulp: HULP, hoog: Object.keys(SCENES), beschrijf,
  tekeningen: SILLIJST([...Object.keys(M.DIER), 'hond', 'hond2', 'wolf', 'kat2', 'leeuw', 'paard', 'ezel', 'mens', 'chimp', 'konijn', 'muis', 'haan', 'kip', 'boom', 'zwam', 'zonnebloem', 'bacterie']),
  vrijIntro: 'Onderzoek of iets leeft, bouw een cel en zoek een dier op met een zoekkaart.',
  start: { scene: { type: 'groepen', wervel: true }, titel: 'Leven en ordening', tekst: 'Kies een onderdeel. Hier zie je het beeld bij elke vraag.' }
});
