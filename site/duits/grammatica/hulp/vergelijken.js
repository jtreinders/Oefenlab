/* Hulpteksten bij Uitleg van dit lab: `snap` = Ik snap het nog niet, `meer` = Leg me meer uit, `geen` = waarom er geen knop is.
   Uitleg en tekenhulp: bronnen/uitleghulp/README.md en gedeeld/taalbeeld.js. */
import { anim, Z, P, geen, taal } from '../../../gedeeld/taalbeeld.js';
const e = taal('de');

export default {
  wat: {
    snap: P(`Denk aan een podium. Op trap drie staat ${e('schnell')}. Op trap twee staat ${e('schneller')}. Bovenaan staat ${e('am schnellsten')}. Elke trap hoger wordt het woord langer.`, `Staan er twee op dezelfde trap? Dan zijn ze gelijk en verandert het woord niet: ${e('so schnell wie')}.`)
      + anim('de-ve-podium', 'Elke trede hoger wordt het woord langer.', [
        ['De auto is snel: schnell.', { ...Z(40, 'am:…*g schnell +uit:…*g'), a: ['auto', 80, 182] }],
        ['De trein is sneller: schneller.', { ...Z(40, 'am:…*g schnell +uit:er*2'), a: ['auto', 80, 182], t: ['trein', 180, 160] }],
        ['Het vliegtuig is het snelst: am schnellsten.', { ...Z(40, 'am:am*4 schnell +uit:sten*4'), a: ['auto', 80, 182], t: ['trein', 180, 160], v: ['vliegtuig', 285, 120] }]
      ]),
    voorkennis: [{ naar: 'sein-haben.html?tab=uitleg', tekst: 'sein en haben', waarom: 'Je hebt bin, bist en ist nodig. Die oefen je daar.' }, { naar: 'hoofdletters-umlaut.html?tab=uitleg', tekst: 'Hoofdletters, umlaut en ß', waarom: 'Daar leer je wat een umlaut is.' }]
  },
  'vb-aelter': {
    snap: P(`Bij korte woorden met a, o of u komen er vaak puntjes: ${e('alt, älter')} en ${e('kurz, kürzer')}. Je hoort het verschil. Lange woorden doen dat niet: ${e('langsam, langsamer')}.`, `Niet elk kort woord doet mee. ${e('Voll')} en ${e('schlank')} houden hun klinker. Leer de belangrijkste daarom als paar.`)
      + anim('de-ve-puntjes', 'Alt krijgt puntjes en -er.', [
        ['Opa is oud: alt.', { ...Z(45, 'k:a*3 +lt'), p: ['pop', 120, 182, { z: 1.2 }] }],
        ['Overgrootopa is ouder: er komt -er achter.', { ...Z(45, 'k:a*3 +lt +er*2'), p: ['pop', 120, 182, { z: 1.2 }], q: ['pop', 230, 182, { z: 1.2, k: 5 }] }],
        ['En de a krijgt puntjes: älter.', { ...Z(45, 'k:ä*6 +lt +er*2'), p: ['pop', 120, 182, { z: 1.2 }], q: ['pop', 230, 182, { z: 1.2, k: 5 }] }]
      ])
  },
  'vb-wie': {
    snap: P(`Hier gaat het vaak mis. Het Nederlandse <i>als</i> klinkt als het Duitse ${e('als')}, maar het betekent iets anders. Bij gelijk zegt het Duits ${e('wie')}. Bij verschil zegt het Duits ${e('als')}.`, `Ezelsbruggetje: hoor je ${e('-er')}, dan komt ${e('als')}. Hoor je ${e('so')}, dan komt ${e('wie')}.`)
      + anim('de-ve-weeg', 'Gelijk is wie, verschil is als.', [
        ['Even groot: so … wie.', { ...Z(45, 'so*4 groß:groß wie*4'), a: ['boom', 130, 182], b: ['boom', 230, 182] }],
        ['De ene groeit. Nu is er verschil.', { ...Z(45, 'groß:größer*2 …*g'), a: ['boom', 130, 182, { z: 1.8 }], b: ['boom', 230, 182] }],
        ['Verschil: größer als.', { ...Z(45, 'groß:größer*2 als*2'), a: ['boom', 130, 182, { z: 1.8 }], b: ['boom', 230, 182] }]
      ])
  },
  'vb-besten': {
    snap: P(`Een paar woorden die je heel vaak gebruikt, hebben een eigen rijtje. Bij ${e('gut')} is het bijna Nederlands: goed, beter, best en ${e('gut, besser, am besten')}.`, `Bij ${e('gern')} is het <i>graag, liever, het liefst</i>: ${e('gern, lieber, am liebsten')}. Leer ze als drie woorden achter elkaar.`)
      + anim('de-ve-gut', 'Gut, besser, am besten.', [
        ['Een appel is lekker: gut.', { ...Z(45, 'gut:gut*3'), a: ['appel', 90, 182, { z: 1.2 }] }],
        ['Kaas is lekkerder: besser.', { ...Z(45, 'gut:besser*2'), a: ['appel', 90, 182, { z: 1.2 }], b: ['kaas', 180, 182, { z: 1.2 }] }],
        ['Pizza is het lekkerst: am besten.', { ...Z(45, 'am*4 gut:besten*4'), a: ['appel', 90, 182, { z: 1.2 }], b: ['kaas', 180, 182, { z: 1.2 }], c: ['pizza', 275, 182, { z: 1.4 }] }]
      ])
  },
  ...geen({ 'zo-doe-je-het': 'De keuze tussen als en wie staat bij het tweede voorbeeld.' }),
  vervolg: [
    { naar: 'persoonlijke-voornaamwoorden.html?tab=uitleg', tekst: 'Persoonlijke voornaamwoorden: ich, mich, mir …', waarom: 'Na als staat vaak ich, du of er. Die oefen je daar.' }
  ]
};
