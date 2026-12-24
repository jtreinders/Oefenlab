import { startLab } from '../labschil.js';
import { LEVELS } from './vragen.js';
import { SCENES } from './beeld.js';
import { FOTOS } from './foto.js';
import { HULP } from './uitleghulp.js';
import { SITUATIES, REEKSEN, NASLAG, LEGENDA, STAND, beschrijf } from './inhoud.js';

startLab({
  app: 'haarvaten', levels: LEVELS, scenes: SCENES, situaties: SITUATIES, reeksen: REEKSEN, naslag: NASLAG, legenda: LEGENDA, stand: STAND, fotos: FOTOS, hulp: HULP, hoog: ['proces'], beschrijf,
  vrijIntro: 'Kijk door de wand van een haarvat, laat een wond stollen en volg de lymfe terug naar het bloed.',
  start: { scene: { type: 'proces', id: 'filter' }, titel: 'Haarvaten, lymfe en stolling', tekst: 'Kies een onderdeel. Hier zie je het beeld bij elke vraag.' }
});
