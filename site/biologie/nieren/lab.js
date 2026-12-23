import { startLab } from '../labschil.js';
import { LEVELS } from './vragen.js';
import { SCENES } from './beeld.js';
import { FOTOS } from './foto.js';
import { SITUATIES, REEKSEN, NASLAG, LEGENDA, STAND, beschrijf } from './inhoud.js';

startLab({
  app: 'nieren', levels: LEVELS, scenes: SCENES, situaties: SITUATIES, reeksen: REEKSEN, naslag: NASLAG, legenda: LEGENDA, stand: STAND, fotos: FOTOS, beschrijf,
  vrijIntro: 'Volg de voorurine door de nier en ontdek waarom je soms veel en soms weinig plast.',
  start: { scene: { type: 'nefron', namen: true }, titel: 'Nieren', tekst: 'Kies een onderdeel. Hier zie je het beeld bij elke vraag.' }
});
