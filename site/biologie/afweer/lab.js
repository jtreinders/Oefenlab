import { startLab } from '../labschil.js';
import { LEVELS } from './vragen.js';
import { SCENES } from './beeld.js';
import { FOTOS } from './foto.js';
import { SITUATIES, REEKSEN, NASLAG, LEGENDA, STAND, beschrijf } from './inhoud.js';

startLab({
  app: 'afweer', levels: LEVELS, scenes: SCENES, situaties: SITUATIES, reeksen: REEKSEN, naslag: NASLAG, legenda: LEGENDA, stand: STAND, fotos: FOTOS, beschrijf,
  vrijIntro: 'Laat een indringer binnen en ontdek welke cellen je beschermen.',
  start: { scene: { type: 'route' }, titel: 'Afweer', tekst: 'Kies een onderdeel. Hier zie je het beeld bij elke vraag.' }
});
