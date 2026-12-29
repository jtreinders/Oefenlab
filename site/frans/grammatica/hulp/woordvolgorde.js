/* Hulpteksten bij Uitleg van dit lab: `snap` = Ik snap het nog niet, `meer` = Leg me meer uit, `geen` = waarom er geen knop is.
   Uitleg en tekenhulp: bronnen/uitleghulp/README.md en gedeeld/taalbeeld.js. */
import { anim, Z, P, geen, taal } from '../../../gedeeld/taalbeeld.js';
const e = taal('fr');

export default {
  wat: {
    snap: P('In het Nederlands trek je de werkwoorden uit elkaar: ik <b>wil</b> morgen een boek <b>lezen</b>. Daar zit van alles tussen. In het Frans blijven ze bij elkaar, als een locomotief met zijn wagon.', `${e('Je veux lire un livre demain.')} Eerst wie, dan alle werkwoorden, dan de rest.`)
      + anim('fr-wo-samen', 'In het Nederlands staat lezen achteraan, in het Frans direct achter veux.', [
        ['Nederlands: wil en lezen staan ver uit elkaar.', { ...Z(45, 'je:ik w:wil*2 d:morgen b:een_boek v:lezen*2'), b: ['boek', 180, 175, { z: 1.4 }] }],
        ['In het Frans springt lezen naar wil toe.', { ...Z(45, 'je:ik w:wil*2 v:lezen*2 b:een_boek d:morgen'), b: ['boek', 180, 175, { z: 1.4 }] }],
        ['Je veux lire un livre demain.', { ...Z(45, 'je w:veux*2 v:lire*2 b:un_livre d:demain'), b: ['boek', 180, 175, { z: 1.4 }] }]
      ]),
    voorkennis: [{ naar: 'werkwoorden-er.html?tab=uitleg', tekst: 'Werkwoorden op -er', waarom: 'Daar leer je het werkwoord vervoegen.' }]
  },
  ...geen({ 'vb-veut': 'Zelfde punt als bij de uitleg bovenaan, waar de hulp staat.', 'vb-n-a': 'De ontkenning heeft een eigen onderdeel met hulp.', 'vb-petit': 'De plaats van het bijvoeglijk naamwoord heeft een eigen onderdeel met hulp.' }),
  'zo-doe-je-het': {
    snap: P(`Begint de zin met een tijd? Dan draait het Nederlands de zin om: morgen <b>ga ik</b>. Het Frans doet dat <b>niet</b>. Het onderwerp blijft voor het werkwoord: ${e('Demain, je pars.')}`, `Zie ${e('demain')} als iets wat je ervoor hangt. De rest van de zin merkt er niets van.`)
      + anim('fr-wo-demain', 'Zet je demain vooraan, dan blijft je voor pars staan.', [
        ['Je pars demain.', { ...Z(45, 'je*3 pars*2 demain*4'), t: ['trein', 100, 180, { z: 1.4 }], k: ['klok', 300, 180] }],
        ['Demain springt naar voren.', { ...Z(45, 'demain*4 je*3 pars*2'), t: ['trein', 150, 180, { z: 1.4 }], k: ['klok', 300, 180, { u: 6 }] }],
        ['Je pars draait niet om. Dus niet: demain pars je.', { ...Z(45, 'demain*4 +,*t je*3 pars*2'), t: ['trein', 220, 180, { z: 1.4 }], k: ['klok', 300, 180, { u: 9 }] }]
      ])
  },
  vervolg: [{ naar: 'ontkenning.html?tab=uitleg', tekst: 'Ontkenning', waarom: 'Daar zet je ne en pas op de goede plek.' }]
}
