import { startLab } from '../labschil.js';
import { laadOrganen } from '../processen.js';
import { LEVELS } from './vragen.js';
import { SCENES } from './beeld.js';
import { FOTOS } from './foto.js';
import { SITUATIES, REEKSEN, NASLAG, LEGENDA, STAND, beschrijf } from './inhoud.js';

await laadOrganen();
startLab({
  app: 'spieren', levels: LEVELS, scenes: SCENES, situaties: SITUATIES, reeksen: REEKSEN, naslag: NASLAG, legenda: LEGENDA, stand: STAND, fotos: FOTOS, hoog: ['proces', 'sarc', 'knop', 'prikkel', 'eenheden', 'armproef', 'doorsnede', 'weefsels'], beschrijf,
  vrijIntro: 'Zoom in van spier tot myosinekop. Haal daarna Ca²⁺ of ATP weg en voorspel wat er gebeurt.',
  start: { scene: { type: 'proces', id: 'inzoomen' }, titel: 'Spieren', tekst: 'Kies een onderdeel. Hier zie je het beeld bij elke vraag.' }
});

