/* Hulpteksten bij Uitleg van dit lab: `snap` = Ik snap het nog niet, `meer` = Leg me meer uit, `geen` = waarom er geen knop is.
   Uitleg en tekenhulp: bronnen/uitleghulp/README.md en gedeeld/taalbeeld.js. */
import { anim, Z, P, geen } from '../../../gedeeld/taalbeeld.js';

export default {
  'vb-leefde': { voorkennis: [{ naar: 'sterk-zwak.html?tab=uitleg', tekst: 'Sterk of zwak?', waarom: 'Daar leer je het verschil tussen sterk en zwak.' }],
    snap: P('Kijk niet naar <i>ik verf</i>, maar naar <i>verven</i>. Haal <i>-en</i> eraf. Je houdt <i>ver<b>v</b></i> over. Zit de v in ’t ex-fokschaap? Nee. Dus <b>-de</b>.', 'Daarna schrijf je het netjes. Een woord eindigt nooit op een v, dus je gebruikt de ik-vorm: <i>ver<b>f</b> + de = verfde</i>.')
      + anim('nl-vz-verven', 'Van verven gaat en eraf. De v zit niet in het fokschaap, dus verfde.', [
        ['Verven. Haal -en eraf.', { ...Z(45, 'ver*3 +v*2 en*5'), h: ['huis', 180, 182, { z: 1.6, k: 0 }], s: ['schaar', 300, 105] }],
        ['De laatste letter is v. Die zit niet in ’t ex-fokschaap.', { ...Z(45, 'ver*3 +v*2'), ...Z(95, 't*5 x*5 f*5 k*5 s*5 ch*5 p*5'), k: ['kruis', 320, 108] }],
        ['Dus -de. Schrijf de ik-vorm + de: verfde.', { ...Z(45, 'ver*3 +v:f*2 +de*4'), h: ['huis', 180, 182, { z: 1.6, k: 4 }] }]
      ])
  },
  'vb-praatte': {
    snap: P('Je hoort maar één t. Toch staan er twee. Bouw het woord op. Eerst de ik-vorm: <i>groet</i>. Daar zit al een t in. Dan komt er <i>te</i> achter: <i>groet + te = groette</i>.', 'Elk stuk houdt zijn eigen t. Bij <i>land</i> gaat het zo met de d: <i>land + de = landde</i>.')
      + anim('nl-vz-groet', 'Groet en te worden samen groette.', [
        ['De ik-vorm: groet. Er zit al een t in.', { ...Z(45, 'zij groe*3 +t*3'), p: ['pop', 130, 182, { arm: 1, k: 6 }], q: ['pop', 230, 182] }],
        ['Verleden tijd: er komt te achter.', { ...Z(45, 'zij groe*3 +t*3 te*2'), p: ['pop', 130, 182, { arm: 1, k: 6 }], q: ['pop', 230, 182] }],
        ['Groette: twee stukken, twee t’s.', { ...Z(45, 'zij groe*3 +t*3 +te*2'), p: ['pop', 130, 182, { arm: 1, k: 6 }], q: ['pop', 230, 182, { arm: 1 }] }]
      ])
  },
  ...geen({ wat: 'Het fokschaap staat in beeld bij Zo doe je het.', 'vb-werkte': 'Zelfde punt als bij Zo doe je het, waar de hulp staat.', 'vb-speelden': 'Zelfde punt als bij Zo doe je het, waar de hulp staat.', 'vb-antwoordde': 'Zelfde punt als bij praatte, maar dan met een d.', boom: 'De beslisboom is zelf al hulp in kleine stappen.' }),
  'zo-doe-je-het': {
    snap: P('<i>’t ex-fokschaap</i> is een geheugensteuntje. Alleen de <b>medeklinkers</b> tellen: t, x, f, k, s, ch, p. Zie het als een mand met letters.', 'Neem <i>klappen</i>. Haal -en eraf: <i>klapp</i>. De laatste letter is p. Zit hij in de mand? Ja: <b>-te</b>, <i>klapte</i>. Bij <i>tekenen</i> is het een n. Niet in de mand: <b>-de</b>, <i>tekende</i>.')
      + anim('nl-vz-zak', 'De p zit in het fokschaap: klapte. De n niet: tekende.', [
        ['In de mand: t, x, f, k, s, ch, p.', { ...Z(110, 't*2 x*2 f*2 k*2 s*2 ch*2 p*2'), m: ['mand', 180, 190, { z: 1.8 }] }],
        ['Klappen → de p zit in de mand: klapte.', { ...Z(40, 'klap*3 +uit:te*2'), ...Z(110, 't*5 x*5 f*5 k*5 s*5 ch*5 p*2'), m: ['mand', 180, 190, { z: 1.8 }] }],
        ['Tekenen → de n zit er niet in: tekende.', { ...Z(40, 'klap:teken*3 +uit:de*4'), ...Z(110, 't*5 x*5 f*5 k*5 s*5 ch*5 p*5'), m: ['mand', 180, 190, { z: 1.8 }], q: ['potlood', 300, 60] }]
      ])
  },
  vervolg: [{ naar: 'voltooid-deelwoord.html?tab=uitleg', tekst: 'Voltooid deelwoord', waarom: 'Daar maak je de vorm na heb of ben.' }]
}
