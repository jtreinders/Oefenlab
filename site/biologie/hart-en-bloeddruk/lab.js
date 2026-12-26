import { startLab } from '../labschil.js';
import { LEVELS } from './vragen.js';
import { SCENES, geladen } from './beeld.js';
import { FOTOS } from './foto.js';
import { HULP } from './uitleghulp.js';
import { SITUATIES, REEKSEN, NASLAG, LEGENDA, STAND, beschrijf } from './inhoud.js';

await geladen;
const pp = (f, titel, maker, u) => ({ f, titel, maker, licentie: 'CC0 1.0', licentieUrl: 'https://creativecommons.org/publicdomain/zero/1.0/', bron: `https://www.phylopic.org/images/${u}`, bewerking: 'kleur en rand toegevoegd' });
const SILHOUET = { giraf: pp('foto/giraf.svg', 'Silhouet van een giraffe', 'Matthew Speight, PhyloPic', '7a0981e5-7614-4922-8e92-42098499cc8b'), mens: pp('foto/mens.svg', 'Silhouet van een mens', 'Cagri CEVRIM, PhyloPic', 'c8744df1-5187-454f-8887-5027f0dd8a07') };
startLab({
  app: 'hart-en-bloeddruk', levels: LEVELS, scenes: SCENES, situaties: SITUATIES, reeksen: REEKSEN, naslag: NASLAG, legenda: LEGENDA, stand: STAND, fotos: FOTOS, hulp: HULP, tekeningen: SILHOUET, hoog: ['proces'], beschrijf,
  vrijIntro: 'Speel één hartslag langzaam af, verstoor de prikkel en meet de bloeddruk.',
  start: { scene: { type: 'cyclus' }, titel: 'Hart en bloeddruk', tekst: 'Kies een onderdeel. Hier zie je het beeld bij elke vraag.' }
});
