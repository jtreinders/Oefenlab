import { startLab } from '../labschil.js';
import { LEVELS as VWO_LEVELS } from './vragen.js';
import { SCENES as VWO_SCENES } from './beeld.js';
import { FOTOS } from './foto.js';
import { HULP as VWO_HULP } from './uitleghulp.js';
import * as HAVO from './havo.js';
import { kiesNiveau } from '../niveaukeuze.js';
import * as VWO from './inhoud.js';

const NIV = kiesNiveau('zenuwcellen', { extra: 'de actiepotentiaal met ionen en poorten, de refractaire periode en summatie', vmbo: false });
const { LEVELS, HULP, SCENES, SITUATIES, REEKSEN, NASLAG, LEGENDA, STAND, beschrijf } = NIV === 'havo' ? HAVO : { ...VWO, LEVELS: VWO_LEVELS, HULP: VWO_HULP, SCENES: VWO_SCENES };
const HAVO_IDS = new Set(HAVO.REEKSEN.flatMap(r => r.stappen.map(x => x.id)));
startLab({
  app: NIV === 'havo' ? 'zenuwcellen_havo' : 'zenuwcellen', levels: LEVELS, scenes: SCENES, situaties: SITUATIES, reeksen: REEKSEN, naslag: NASLAG, legenda: LEGENDA, stand: STAND, fotos: FOTOS, hulp: HULP, nivlabel: id => HAVO_IDS.has(id) ? '' : ' <span class="nivlabel">vwo</span>', hoog: ['proces'], beschrijf,
  vrijIntro: NIV === 'havo' ? HAVO.vrijIntro : 'Prikkel een axon, blokkeer poorten en ontdek wanneer er een impuls ontstaat.',
  start: { scene: { type: 'neuron', impuls: true }, titel: 'Zenuwcellen en impulsen', tekst: 'Kies een onderdeel. Hier zie je het beeld bij elke vraag.' }
});
