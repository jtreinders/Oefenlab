import { startLab } from '../labschil.js';
import { LEVELS } from './vragen.js';
import { SCENES, geladen } from './beeld.js';
import { FOTOS } from './foto.js';
import { SITUATIES, REEKSEN, NASLAG, LEGENDA, STAND, beschrijf } from './inhoud.js';

await geladen;
startLab({
  app: 'hart-en-bloeddruk', levels: LEVELS, scenes: SCENES, situaties: SITUATIES, reeksen: REEKSEN, naslag: NASLAG, legenda: LEGENDA, stand: STAND, fotos: FOTOS, beschrijf,
  vrijIntro: 'Speel één hartslag langzaam af, verstoor de prikkel en meet de bloeddruk.',
  start: { scene: { type: 'cyclus' }, titel: 'Hart en bloeddruk', tekst: 'Kies een onderdeel. Hier zie je het beeld bij elke vraag.' }
});
