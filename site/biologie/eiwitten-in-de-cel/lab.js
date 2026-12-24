import { startLab } from '../labschil.js';
import { laadOrganen } from '../processen.js';
import { LEVELS } from './vragen.js';
import { SCENES } from './beeld.js';
import { FOTOS } from './foto.js';
import { SITUATIES, REEKSEN, NASLAG, LEGENDA, STAND, beschrijf } from './inhoud.js';

await laadOrganen();
startLab({
  app: 'eiwitten-in-de-cel', levels: LEVELS, scenes: SCENES, situaties: SITUATIES, reeksen: REEKSEN, naslag: NASLAG, legenda: LEGENDA, stand: STAND, fotos: FOTOS, hoog: ['proces', 'codetabel', 'mutatie', 'exons', 'chrom', 'ploid', 'gasrem'], beschrijf,
  vrijIntro: 'Schrijf een gen over, vertaal het en verander daarna één base. Voorspel eerst wat er met het eiwit gebeurt.',
  start: { scene: { type: 'proces', id: 'structuren' }, titel: 'Van DNA naar eiwit', tekst: 'Kies een onderdeel. Hier zie je het beeld bij elke vraag.' }
});

