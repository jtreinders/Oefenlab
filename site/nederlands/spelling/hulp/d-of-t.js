/* Hulpteksten bij Uitleg van dit lab: `snap` = Ik snap het nog niet, `meer` = Leg me meer uit, `geen` = waarom er geen knop is.
   Uitleg en tekenhulp: bronnen/uitleghulp/README.md en gedeeld/taalbeeld.js. */
import { anim, Z, T, P, geen } from '../../../gedeeld/taalbeeld.js';

export default {
  wat: { voorkennis: [{ naar: 'meervouden.html?tab=uitleg', tekst: 'Meervouden', waarom: 'Daar oefen je een woord langer maken.' }],
    snap: P('Aan het eind van een woord verstopt de <b>d</b> zich. Je zegt <i>broot</i>, maar er staat <i>brood</i>. Je oor helpt je dus niet.', 'Maak het woord langer. Dan staat de letter niet meer aan het eind en komt hij tevoorschijn: <i>bro<b>d</b>en</i>. Nu hoor je de d. Die schrijf je ook in <i>broo<b>d</b></i>.')
      + anim('nl-dt-brood', 'Bij brood hoor je een t. Bij broden hoor je de d.', [
        ['Je hoort: broot. Is het een d of een t?', { ...Z(45, 'broo*3 +d:?*g'), a: ['brood', 180, 182, { z: 1.4 }], o: ['oor', 60, 180, { z: 1.3 }] }],
        ['Maak het langer: broden. Nu hoor je een d.', { ...Z(45, 'broo:bro*3 +d*2 +en'), a: ['brood', 150, 182, { z: 1.4 }], b: ['brood', 230, 182, { z: 1.4 }], o: ['oor', 60, 180, { z: 1.3 }], g: ['geluid', 92, 180, { z: .8 }] }],
        ['Dus: brood, met een d.', { ...Z(45, 'broo*3 +d*2'), a: ['brood', 180, 182, { z: 1.4 }], k: ['vink', 260, 160] }]
      ])
  },
  ...geen({ 'vb-paard': 'Zelfde punt als bij de uitleg bovenaan, waar de hulp staat.', 'vb-olifant': 'Zelfde proef, nu met een t; de hulp staat bovenaan.', 'vb-kind': 'Zelfde punt als bij de uitleg bovenaan, waar de hulp staat.', 'vb-koud': 'Zelfde punt als bij de uitleg bovenaan, waar de hulp staat.', 'vb-graat': 'De twee betekenissen met hun meervoud staan er al.' }),
  'zo-doe-je-het': {
    meer: P('De d is niet de enige die zich verstopt. Aan het eind van een woord maakt het Nederlands <b>alle</b> zachte letters hard. Je zegt <i>krap</i> en schrijft <i>krab</i>.', 'Ook daar werkt de verlengproef: <i>krabben</i>. Je hoort een b. Een Engelsman doet dit niet. Die spreekt aan het eind van <i>bed</i> gewoon een zachte d uit.')
      + anim('nl-dt-web', 'Je hoort wep, maar bij webben hoor je de b.', [
        ['Web. Je hoort: wep.', { ...Z(45, 'we*3 +b*5'), o: ['oor', 110, 180, { z: 1.4 }], t: T(230, 160, '“wep”', { m: 22 }) }],
        ['Maak het langer: webben. Je hoort een b.', { ...Z(45, 'we*3 +b*2 b2:b*2 +en'), o: ['oor', 110, 180, { z: 1.4 }], g: ['geluid', 148, 180], t: T(240, 160, '“webben”', { m: 22 }) }],
        ['Dus: web, met een b.', { ...Z(45, 'we*3 +b*2'), o: ['oor', 110, 180, { z: 1.4 }], k: ['vink', 230, 165, { z: 1.3 }] }]
      ])
  },
  vervolg: [{ naar: 'pv-tegenwoordige-tijd.html?tab=uitleg', tekst: 'Persoonsvorm: tegenwoordige tijd', waarom: 'Daar kies je tussen d, t en dt bij werkwoorden.' }]
}
