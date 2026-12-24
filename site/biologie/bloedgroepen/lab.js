import { startLab } from '../labschil.js';
import { LEVELS } from './vragen.js';
import { SCENES } from './beeld.js';
import { FOTOS } from './foto.js';
import { HULP } from './uitleghulp.js';
import { SITUATIES, REEKSEN, NASLAG, LEGENDA, STAND, beschrijf } from './inhoud.js';

startLab({
  app: 'bloedgroepen', levels: LEVELS, scenes: SCENES, situaties: SITUATIES, reeksen: REEKSEN, naslag: NASLAG, legenda: LEGENDA, stand: STAND, fotos: FOTOS, hulp: HULP, hoog: ['proces'], beschrijf,
  vrijIntro: 'Test een bloedgroep, geef een transfusie en kijk wat er in het bloed gebeurt.',
  start: { scene: { type: 'trans', donor: { g: 'A', d: true }, ontv: { g: '0', d: true } }, titel: 'Bloedgroepen en transplantatie', tekst: 'Kies een onderdeel. Hier zie je het beeld bij elke vraag.' }
});
