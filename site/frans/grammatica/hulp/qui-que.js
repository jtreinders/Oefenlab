/* Hulpteksten bij Uitleg van dit lab: `snap` = Ik snap het nog niet, `meer` = Leg me meer uit, `geen` = waarom er geen knop is.
   Uitleg en tekenhulp: bronnen/uitleghulp/README.md en gedeeld/taalbeeld.js. */
import { anim, Z, P, geen, taal } from '../../../gedeeld/taalbeeld.js';
const e = taal('fr');

export default {
  wat: {
    snap: P(`In het Nederlands is het twee keer <i>die</i>: de hond <b>die</b> blaft en de hond <b>die</b> ik zie. In het Frans kijk je wie er iets doet.`, `Doet de hond het zelf? Dan ${e('qui')}: ${e('le chien qui aboie')}. Doet iemand anders iets met de hond? Dan ${e('que')}: ${e('le chien que je vois')}.`)
      + anim('fr-qq-hond', 'De hond blaft zelf: qui. Ik zie de hond: que.', [
        ['De hond … Doet hij iets, of doet een ander iets?', { ...Z(45, 'le_chien*3 …*g'), h: ['hond', 200, 182, { z: 1.4 }] }],
        ['De hond blaft zelf: le chien qui aboie.', { ...Z(45, 'le_chien*3 …:qui*2 aboie'), h: ['hond', 200, 182, { z: 1.4 }], g: ['geluid', 245, 170] }],
        ['Ik zie de hond: le chien que je vois.', { ...Z(45, 'le_chien*3 …:que*4 je vois'), h: ['hond', 200, 182, { z: 1.4 }], p: ['pop', 80, 182, { wijst: 1 }], q: ['pijl', 105, 150, { dx: 55, dy: 0 }] }]
      ]),
    voorkennis: [{ naar: 'woordvolgorde.html?tab=uitleg', tekst: 'Woordvolgorde', waarom: 'Daar leer je wat het onderwerp en het werkwoord zijn.' }]
  },
  ...geen({ 'vb-qui': 'Zelfde punt als bij de uitleg bovenaan, waar de hulp staat.', 'vb-que': 'Zelfde punt als bij de uitleg bovenaan, waar de hulp staat.', 'vb-qu-elle': 'De e valt weg voor een klinker; dat staat er al.' }),
  'zo-doe-je-het': {
    snap: P(`Waarom plak je eigenlijk? Je hebt twee zinnen: ${e('Voici le vélo. Le vélo est rapide.')} Twee keer ${e('le vélo')} is dubbelop. ${e('Qui')} neemt de plek van het tweede ${e('le vélo')} in.`, `Dat was het onderwerp. Daarom staat er na ${e('qui')} meteen een werkwoord: ${e('Voici le vélo qui est rapide.')} De plek van het onderwerp is al bezet.`)
      + anim('fr-qq-plak', 'Twee zinnen met le vélo worden één zin met qui.', [
        ['Twee zinnen. Twee keer le vélo.', { ...Z(40, 'voici a:le_vélo*3'), ...Z(80, 'b:le_vélo*3 est rapide'), f: ['fiets', 180, 182, { z: 1.6 }] }],
        ['Qui komt op de plek van het tweede le vélo.', { ...Z(40, 'voici a:le_vélo*3'), ...Z(80, 'b:qui*2 est rapide'), f: ['fiets', 180, 182, { z: 1.6 }], l: ['lijm', 300, 90, { z: 1.1 }] }],
        ['Plak ze aan elkaar. Na qui staat meteen het werkwoord.', { ...Z(40, 'voici a:le_vélo*3 b:qui*2 est rapide'), f: ['fiets', 250, 182, { z: 1.6 }] }]
      ])
  },
  vervolg: [
    { naar: 'voorwerp.html?tab=uitleg', tekst: 'Le, la, les, lui en leur', waarom: 'Ook daar vervangt een kort woord een persoon of een ding.' }
  ]
}
