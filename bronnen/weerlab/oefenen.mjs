// Weer en klimaat — tabblad Oefenen: één leerpad met de gedeelde oefenmotor van aardrijkskunde.
// De vragen staan in didactiek/oefenen.mjs. Voortgang alleen in deze browser (weerlab_oefenen_v1).
import {maakOefenen} from '../oefenmotor.mjs';
import {maakLevels} from './didactiek/oefenen.mjs';

export function startOefenen(panel) {
  const oefenen = maakOefenen({panel, levels: maakLevels(), sleutel: 'weerlab_oefenen_v1', toonBeeld: () => {}, rondeGrootte: 6,
    intro: 'Begin bovenaan. Na een reeks goede antwoorden krijg je minder hulp. Maak je een fout, dan krijg je weer meer hulp. Het beeld van het onderzoek vind je bij Vrij proberen.'});
  oefenen.render();
  return oefenen;
}
