/* Hulpteksten bij Uitleg van dit lab: `snap` = Ik snap het nog niet, `meer` = Leg me meer uit, `geen` = waarom er geen knop is.
   Uitleg en tekenhulp: bronnen/uitleghulp/README.md en gedeeld/taalbeeld.js. */
import { anim, Z, P, geen } from '../../../gedeeld/taalbeeld.js';

export default {
  wat: { voorkennis: [{ naar: 'voltooid-deelwoord.html?tab=uitleg', tekst: 'Voltooid deelwoord', waarom: 'Daar leer je hoe je een voltooid deelwoord maakt.' }],
    snap: P('Zie ze als een tweeling. Ze klinken precies gelijk, maar ze doen iets anders. <i>Noor bestel<b>t</b> een pizza.</i> Dat gebeurt nu: persoonsvorm. <i>Noor heeft een pizza bestel<b>d</b>.</i> Dat is al klaar: voltooid deelwoord.', 'Luister dus niet naar de tweeling, maar kijk wat hij doet in de zin. Staat er al een persoonsvorm, zoals <i>heeft</i>? Dan is de ander het voltooid deelwoord.')
      + anim('nl-hw-pizza', 'Noor bestelt nu een pizza. Even later is hij besteld.', [
        ['Noor bestelt een pizza. Nu bezig: met een t.', { ...Z(40, 'Noor bestel*3 +t*2 pizza'), p: ['pop', 90, 182, { k: 6 }], t: ['telefoon', 125, 170] }],
        ['Even wachten …', { ...Z(40, 'Noor heeft*4 pizza …*g'), p: ['pop', 90, 182, { k: 6 }], k: ['klok', 180, 180, { u: 6 }], z: ['pizza', 330, 182, { z: .8 }] }],
        ['Klaar: Noor heeft een pizza besteld. Met een d.', { ...Z(40, 'Noor heeft*4 pizza bestel*3 +d*2'), p: ['pop', 90, 182, { k: 6, arm: 1 }], z: ['pizza', 180, 184, { z: 1.5 }] }]
      ])
  },
  'vb-wachtten': {
    snap: P('Waarom twee t\'s? Plak de stukken aan elkaar. De stam is <i>rust</i>. Voor de verleden tijd komt er <i>te</i> of <i>ten</i> achter: <i>rust</i> + <i>ten</i> = <i>rustten</i>.', 'Elk stuk brengt zijn eigen t mee. Je hoort er maar één, maar je schrijft ze allebei. <i>Wij rusten</i> met één t is nu, <i>wij rustten</i> was toen.')
      + anim('nl-hw-rust', 'Rust en ten worden samen rustten, met twee keer een t.', [
        ['De stam is rust. Er zit al een t in.', { ...Z(45, 'wij rus*3 +t*3'), a: ['pop', 120, 182], c: ['bed', 230, 182, { z: 1.4 }] }],
        ['Verleden tijd: er komt ten achter.', { ...Z(45, 'wij rus*3 +t*3 ten*2'), a: ['pop', 120, 182], c: ['bed', 230, 182, { z: 1.4 }], l: ['lijm', 300, 100] }],
        ['Plak ze vast: rustten. Twee stukken, twee t’s.', { ...Z(45, 'wij rus*3 +t*3 +ten*2'), a: ['pop', 150, 182], c: ['bed', 230, 182, { z: 1.4 }], k: ['vink', 300, 100] }]
      ])
  },
  ...geen({ 'vb-gebeurt': 'Zelfde punt als bij de uitleg bovenaan, waar de hulp staat.', 'vb-gebeurd': 'Zelfde punt als bij de uitleg bovenaan, waar de hulp staat.', 'vb-verhuist': 'Zelfde punt als bij de uitleg bovenaan, waar de hulp staat.', 'zo-doe-je-het': 'De stappen volgen het schema; de lastige punten staan bij de uitleg en bij wachtten.', boom: 'De beslisboom is zelf al hulp in kleine stappen.' }),
  vervolg: [{ naar: 'engelse-werkwoorden.html?tab=uitleg', tekst: 'Engelse werkwoorden', waarom: 'Daar gebruik je dezelfde regels bij Engelse werkwoorden.' }]
}
