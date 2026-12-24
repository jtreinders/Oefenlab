import { startLab } from '../labschil.js';
import { LEVELS } from './vragen.js';
import { SCENES, laadLijf } from './beeld.js';
import { ORGANEN, laadOrganen } from '../processen.js';
import { FOTOS, TEKENING } from './foto.js';
import { HULP } from './uitleghulp.js';
import { SITUATIES, REEKSEN, NASLAG, LEGENDA, STAND, beschrijf } from './inhoud.js';

await Promise.all([laadOrganen(), laadLijf()]);
startLab({
  app: 'vertering', levels: LEVELS, scenes: SCENES, situaties: SITUATIES, reeksen: REEKSEN, naslag: NASLAG, legenda: LEGENDA, stand: STAND, fotos: FOTOS, hulp: HULP, tekeningen: { ...TEKENING, lever: ORGANEN.lever, alvleesklier: ORGANEN.alvleesklier }, hoog: ['stelsel', 'proces'], beschrijf,
  vrijIntro: 'Volg voedsel door je lichaam en kijk van dichtbij wat er gebeurt.',
  start: { scene: { type: 'stelsel', plek: 'maag' }, titel: 'Vertering, opname en lever', tekst: 'Kies een onderdeel. Hier zie je het beeld bij elke vraag.' }
});
