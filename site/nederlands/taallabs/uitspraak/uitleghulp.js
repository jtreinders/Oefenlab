/* Hulpteksten bij Uitleg van dit lab: `snap` = Ik snap het nog niet, `geen` = waarom er geen knop is.
   Uitleg en tekenhulp: bronnen/uitleghulp/README.md en gedeeld/taalbeeld.js. */
import { anim, Z, P } from '../../../gedeeld/taalbeeld.js';

const lettergreep = (id, x, t, sterk) => ({ ['w.' + id]: ['woord', x, 60, { t, k: sterk ? 2 : 0, b: t.length * (sterk ? 17 : 10) + 16, m: sterk ? 28 : 16 }] });

// Eén plek per onderdeel: de hulp geldt voor alle voorbeelden en alle vier de talen.
export const HULP = {
  klanken: { voorkennis: [{ naar: '../nt2/index.html?tab=uitleg', tekst: 'Nederlands leren (NT2)', waarom: 'Daar leer je eerst de letters en de klinkers.' }],
    snap: P('Eén klank anders, en je zegt een heel ander woord. Zeg <i>muis</i> en dan <i>mus</i>. Het begin en het eind zijn gelijk. Alleen het midden verandert.', 'Hoor je het verschil niet? Zeg de woorden heel langzaam en overdrijf. Kijk in een spiegel naar je mond en voel waar je tong ligt.')
      + anim('us-muis', 'Met één andere klank wordt een muis een mus.', [
        ['Muis. Het midden is ui.', { ...Z(45, 'm +k:ui*3 +s', { m: 22 }), a: ['muis', 180, 182, { z: 1.8 }] }],
        ['Alleen het midden verandert.', { ...Z(45, 'm +k:…*g +s', { m: 22 }), a: ['mond', 180, 175, { z: 1.8, open: .5 }] }],
        ['Mus. Nu is het een vogel.', { ...Z(45, 'm +k:u*2 +s', { m: 22 }), a: ['vogel', 180, 180, { z: 1.4 }] }]
      ])
  },
  klemtoon: {
    snap: P('In een woord is één stukje de baas. Dat stukje zeg je harder, langer en vaak hoger. Zeg <i>ba-<b>NAAN</b></i>. Zeg nu <i><b>BA</b>-naan</i>. Dat klinkt vreemd!', 'Kun je de klemtoon niet vinden? Roep het woord alsof iemand ver weg staat. Het stukje dat je het langst roept, heeft de klemtoon.')
      + anim('us-banaan', 'In banaan is het laatste stukje groot. Andersom klinkt het vreemd.', [
        ['Twee stukjes: ba en naan.', { ...lettergreep('ba', 145, 'ba'), ...lettergreep('naan', 215, 'naan'), p: ['pop', 180, 186, { z: 1.2 }] }],
        ['NAAN is de baas: harder en langer.', { ...lettergreep('ba', 125, 'ba'), ...lettergreep('naan', 215, 'naan', 1), p: ['pop', 180, 186, { z: 1.2 }], g: ['geluid', 215, 160], v: ['vink', 290, 160] }],
        ['BA als baas? Dat klinkt vreemd.', { ...lettergreep('ba', 135, 'ba', 1), ...lettergreep('naan', 215, 'naan'), p: ['pop', 180, 186, { z: 1.2 }], g: ['geluid', 215, 160], v: ['kruis', 290, 160] }]
      ])
  },
  intonatie: {
    snap: P('Je stem kan een trap op en een trap af. <i>Je bent klaar.</i> Aan het eind gaat je stem <b>omlaag</b>. De zin is af.', '<i>Je bent klaar?</i> Nu gaat je stem aan het eind <b>omhoog</b>. Je wacht op een antwoord. Dezelfde woorden, maar een andere melodie. Neurie de zin eerst zonder woorden. Dan hoor je het beter.')
      + anim('us-melodie', 'Bij een mededeling daalt de stem, bij een vraag stijgt hij.', [
        ['Dezelfde drie woorden. Hoe klinkt het eind?', { ...Z(45, 'je bent klaar*2'), p: ['pop', 90, 186, { z: 1.3 }] }],
        ['De stem gaat omlaag: de zin is af.', { ...Z(45, 'je bent klaar*2 +.*t'), p: ['pop', 90, 186, { z: 1.3 }], q: ['pijl', 200, 105, { dx: 70, dy: 55 }] }],
        ['De stem gaat omhoog: een vraag.', { ...Z(45, 'je bent klaar*2 +?*t'), p: ['pop', 90, 186, { z: 1.3 }], q: ['pijl', 200, 160, { dx: 70, dy: -55 }], v: ['vraag', 310, 150] }]
      ])
  },
  zinsritme: {
    snap: P('Zeg een zin alsof je loopt met grote en kleine passen. <i>De <b>KAT</b> zit op de <b>STOEL</b>.</i> De belangrijke woorden zijn grote passen. De kleine woorden gaan snel en zacht.', 'Laat de kleine woorden eens weg: <i>kat … stoel</i>. Je begrijpt het nog steeds. Daar ligt dus de nadruk.')
      + anim('us-passen', 'Kat en stoel zijn grote passen. De andere woorden zijn klein.', [
        ['Alle woorden even sterk? Dat klinkt als een robot.', { ...Z(45, 'de kat zit op x:de stoel'), k: ['kat', 130, 184], s: ['stoel', 240, 184, { z: 1.2 }] }],
        ['Kat en stoel krijgen nadruk.', { ...Z(45, 'de kat*2 zit op x:de stoel*2'), k: ['kat', 130, 184, { z: 1.4 }], s: ['stoel', 240, 184, { z: 1.6 }] }],
        ['Zonder kleine woorden snap je het nog.', { ...Z(45, 'kat*2 stoel*2'), k: ['kat', 237, 142, { z: 1.2 }], s: ['stoel', 240, 184, { z: 1.6 }] }]
      ])
  },
  vervolg: [{ naar: '../klankmaker/index.html?tab=uitleg', tekst: 'Klankmaker', waarom: 'Verschuif zelf de tong en hoor wat er gebeurt.' }, { naar: '../gesprek/index.html?tab=uitleg', tekst: 'Gesprekken voeren', waarom: 'Gebruik je uitspraak in een gesprek.' }]
};
