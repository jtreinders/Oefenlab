/* Hulpteksten bij Uitleg van dit lab: `snap` = Ik snap het nog niet, `meer` = Leg me meer uit, `geen` = waarom er geen knop is.
   Uitleg en tekenhulp: bronnen/uitleghulp/README.md en gedeeld/taalbeeld.js. */
import { anim, Z, P, geen, taal } from '../../../gedeeld/taalbeeld.js';
const e = taal('de');

export default {
  wat: {
    snap: P(`Denk aan de puntjes als twee vogels op een tak. Komt de verleden tijd eraan, dan vliegen ze weg: ${e('können')} wordt ${e('konnte')}, ${e('müssen')} wordt ${e('musste')}.`, `Daarna komt er gewoon -te achter. Bij ${e('wollen')} en ${e('sollen')} zaten er nooit vogels.`)
      + anim('de-pm-vogels', 'De puntjes van können vliegen weg in de verleden tijd.', [
        ['können: de puntjes zitten op de o.', { ...Z(110, 'k +k:ö*3 +nn +u:en', { m: 24 }), a: ['vogel', 135, 78, { z: .8 }], b: ['vogel', 185, 78, { z: .8 }] }],
        ['Verleden tijd: de vogels vliegen weg.', { ...Z(110, 'k +k:o*2 +nn +u:…*g', { m: 24 }), a: ['vogel', 235, 55, { z: .8 }], b: ['vogel', 285, 50, { z: .8 }] }],
        ['Er komt -te achter: konnte.', { ...Z(110, 'k +k:o*2 +nn +u:te*4', { m: 24 }), a: ['vogel', 300, 45, { z: .8 }], b: ['vogel', 335, 40, { z: .8 }] }]
      ]),
    voorkennis: [{ naar: 'modale-werkwoorden.html?tab=uitleg', tekst: 'Modale werkwoorden: können, müssen, wollen …', waarom: 'Daar leer je de tegenwoordige tijd ervan.' }]
  },
  'vb-konnte': {
    snap: P(`Met of zonder puntjes maakt veel uit. ${e('Konnte')} gaat over gisteren: het is echt zo geweest. ${e('Könnte')} is een droom of een beleefde vraag: ik zou kunnen.`, `Twijfel je? Vervang het door <i>kon</i>. Klopt de zin met gisteren erbij, dan schrijf je geen puntjes.`)
      + anim('de-pm-puntjes', 'Zonder puntjes is het gisteren, met puntjes een droom.', [
        ['Gisteren kon ik zwemmen: konnte.', { ...Z(45, 'ich k +k:o*2 +nnte schwimmen'), p: ['pop', 180, 182, { arm: 1 }] }],
        ['Ik zou kunnen: könnte. Dat is een droom.', { ...Z(45, 'ich k +k:ö*3 +nnte schwimmen'), p: ['pop', 130, 182], w: ['wolk', 225, 165, { z: 2 }], v: ['vis', 227, 145, { z: .8 }] }]
      ])
  },
  'vb-durften': {
    snap: P(`Het Nederlandse <i>mocht</i> heeft twee betekenissen. Gaat het om toestemming? Dan is het ${e('durfte')}. Gaat het om lekker of leuk vinden? Dan is het ${e('mochte')}.`, `Vraag jezelf af: staat er een slagboom of een hartje bij de zin?`)
      + anim('de-pm-mocht', 'Toestemming is durfte, leuk vinden is mochte.', [
        ['Mocht het van iemand? Toestemming: durfte.', { ...Z(45, 'ich durfte*3 rein'), b: ['bord', 150, 182, { z: 1.2, t: 'stop' }], d: ['deur', 220, 182, { z: 1.2 }] }],
        ['Vond ik het leuk of lekker? mochte.', { ...Z(45, 'ich mochte*6 Eis:Eis'), h: ['hart', 150, 182, { z: 1.3 }], i: ['ijs', 220, 182, { z: 1.4 }] }]
      ])
  },
  'vb-wusste': {
    snap: P(`${e('Wissen')} lijkt op het Nederlandse <i>weten</i>, maar de klinker in de verleden tijd is anders: <i>wist</i> is ${e('wusste')}. Zeg het rijtje hardop: ${e('musste, wusste')}. Het rijmt.`, `Schrijf altijd een dubbele s, want de u is kort.`)
      + anim('de-pm-rijm', 'Musste en wusste rijmen op elkaar.', [
        ['müssen wordt musste.', { ...Z(45, 'm +usste*3'), l: ['lamp', 180, 180, { z: 1.2, uit: 1 }] }],
        ['wissen wordt wusste. Het rijmt.', { ...Z(45, 'm +usste*3'), ...Z(95, 'w +u2:usste*3'), l: ['lamp', 180, 180, { z: 1.2 }] }]
      ])
  },
  ...geen({ 'zo-doe-je-het': 'De stappen staan hierboven al in de animaties.' }),
  vervolg: [{ naar: 'wuerde-haette.html?tab=uitleg', tekst: 'Würde, könnte, hätte', waarom: 'Daar leer je de vormen mét puntjes: beleefd vragen en wensen.' }]
};
