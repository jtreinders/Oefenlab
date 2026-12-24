import { startLab } from '../labschil.js';
import { LEVELS } from './vragen.js';
import { SCENES } from './beeld.js';
import { FOTOS } from './foto.js';
import { HULP } from './uitleghulp.js';
import { SITUATIES, REEKSEN, NASLAG, LEGENDA, STAND, beschrijf } from './inhoud.js';

startLab({
  app: 'zenuwcellen', levels: LEVELS, scenes: SCENES, situaties: SITUATIES, reeksen: REEKSEN, naslag: NASLAG, legenda: LEGENDA, stand: STAND, fotos: FOTOS, hulp: HULP, hoog: ['proces'], beschrijf,
  vrijIntro: 'Prikkel een axon, blokkeer poorten en ontdek wanneer er een impuls ontstaat.',
  start: { scene: { type: 'neuron', impuls: true }, titel: 'Zenuwcellen en impulsen', tekst: 'Kies een onderdeel. Hier zie je het beeld bij elke vraag.' }
});
