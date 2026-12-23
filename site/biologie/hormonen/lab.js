import { startLab } from '../labschil.js';
import { LEVELS } from './vragen.js';
import { SCENES } from './beeld.js';
import { FOTOS } from './foto.js';
import { SITUATIES, REEKSEN, NASLAG, LEGENDA, STAND, beschrijf } from './inhoud.js';

startLab({
  app: 'hormonen', levels: LEVELS, scenes: SCENES, situaties: SITUATIES, reeksen: REEKSEN, naslag: NASLAG, legenda: LEGENDA, stand: STAND, fotos: FOTOS, beschrijf,
  vrijIntro: 'Verstoor een regelkring en ontdek hoe je lichaam alles in balans houdt.',
  start: { scene: { type: 'kring', kring: 'glucose', r: 1 }, titel: 'Hormonen en regelkringen', tekst: 'Kies een onderdeel. Hier zie je het beeld bij elke vraag.' }
});
