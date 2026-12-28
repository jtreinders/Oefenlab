/* Hulpteksten bij Uitleg van dit lab: `snap` = Ik snap het nog niet, `meer` = Leg me meer uit, `geen` = waarom er geen knop is.
   Uitleg en tekenhulp: bronnen/uitleghulp/README.md en gedeeld/taalbeeld.js. */
import { anim, Z, tijdlijn, P, geen, taal } from '../../../gedeeld/taalbeeld.js';
const e = taal('de');

export default {
  wat: {
    snap: P(`Kijk een foto van vroeger terug. ${e('Ich wohne')} is nu. Plak er een t in, en je bent in het verleden: ${e('ich wohnte')}.`, `Het Nederlands wisselt tussen <i>-te</i> en <i>-de</i>: <i>werkte</i>, <i>woonde</i>. Het Duits niet. Daar is het altijd <b>-te</b>.`)
      + anim('de-pt-toen', 'Met een t erin schuift het werkwoord naar vroeger.', [
        ['Nu: ich wohne hier.', { ...Z(40, 'ich wohn +e:e hier'), ...tijdlijn(150, 200), h: ['huis', 200, 135, { z: 1.2 }] }],
        ['Vroeger: er komt een t tussen.', { ...Z(40, 'ich wohn +t:t*2 +e:e hier'), ...tijdlijn(150, 200), h: ['huis', 110, 135, { z: 1.2 }] }],
        ['Altijd een t: woonde is wohnte.', { ...Z(40, 'ich wohn +t:t*2 +e:e hier'), ...tijdlijn(150, 200), h: ['huis', 50, 135, { z: 1.2 }] }]
      ])
  },
  ...geen({ 'vb-wohnte': 'De blokken hierboven laten dit al zien.' }),
  'vb-arbeitete': {
    snap: P(`Probeer ${e('arbeitte')} te zeggen. Je hoort niet dat er twee t’s staan. Daarom zet het Duits er een e tussen: ${e('arbeitete')}.`, `Dat gebeurt ook bij ${e('öffnen')} en ${e('rechnen')}. Zonder e struikelt je tong: ${e('öffnte')}. Met e gaat het goed: ${e('öffnete')}.`)
      + anim('de-pt-tussen', 'Een e gaat tussen twee t’s in staan.', [
        ['arbeit + te: twee keer een t.', { ...Z(50, 'arbei +t:t*6 +t2:t*6 +e2:e'), m: ['mond', 180, 175, { z: 1.4 }] }],
        ['Een e gaat ertussen staan.', { ...Z(50, 'arbei +t:t*3 +e:e*2 +t2:t*3 +e2:e'), m: ['mond', 180, 175, { z: 1.4, open: 1 }] }],
        ['Nu hoor je alles: arbeitete.', { ...Z(50, 'arbei +t:t*3 +e:e*2 +t2:t*3 +e2:e'), m: ['mond', 180, 175, { z: 1.4, open: .4 }], g: ['geluid', 225, 175] }]
      ])
  },
  'vb-dachte': {
    snap: P(`Het Nederlands doet precies hetzelfde. Je zegt niet <i>ik denkte</i>, maar <i>ik dacht</i>. En niet <i>ik brengde</i>, maar <i>ik bracht</i>.`, `Deze werkwoorden zijn gemengd: een andere klinker én de uitgang -te. Leer ze als rijtje: ${e('dachte, brachte, kannte, nannte, rannte')}.`)
      + anim('de-pt-gemengd', 'Denken krijgt een andere klinker en de uitgang -te.', [
        ['Denken: de stam is denk.', { ...Z(45, 'd +k:enk*3 +te:en'), v: ['vraag', 180, 175, { z: 1.5 }] }],
        ['De klinker verandert, net als in dacht.', { ...Z(45, 'd +k:ach*2 +te:…*g'), ...Z(95, 'nl:dacht*5^Nederlands') }],
        ['En de uitgang is gewoon -te: dachte.', { ...Z(45, 'd +k:ach*2 +te:te*4'), ...Z(95, 'nl:dacht*5^Nederlands'), v: ['vink', 180, 180, { z: 1.2 }] }]
      ])
  },
  'zo-doe-je-het': {
    snap: P(`Bouw het woord met blokken. Blok één is de stam. Blok twee is altijd -te. Blok drie hangt af van het onderwerp: niets, -st, -n of -t.`, `Bij ${e('ich')} en ${e('er')} komt er geen derde blok. Ze zijn dus gelijk. Schrijf nooit ${e('er wohntet')}.`)
      + anim('de-pt-blokken', 'Stam, dan te, dan het blok van het onderwerp.', [
        ['ich en er: stam en te. Klaar.', { ...Z(45, 'ich mach +te*2'), ...Z(105, 'er m2:mach +te2:te*2') }],
        ['du: er komt -st bij.', { ...Z(45, 'du mach +te*2 +st*4'), p: ['pop', 180, 180, { wijst: 1 }] }],
        ['wir: er komt een -n bij.', { ...Z(45, 'wir mach +te*2 +n*4'), p: ['pop', 160, 180], q: ['pop', 200, 180, { k: 6 }] }],
        ['ihr: er komt een -t bij.', { ...Z(45, 'ihr mach +te*2 +t*4'), p: ['pop', 160, 180, { k: 4 }], q: ['pop', 200, 180, { k: 2 }] }]
      ]),
    voorkennis: [{ naar: 'praesens.html?tab=uitleg', tekst: 'Präsens', waarom: 'Daar leer je hoe je de stam van een werkwoord vindt.' }]
  },
  vervolg: [{ naar: 'sterke-werkwoorden-vormen.html?tab=uitleg', tekst: 'Sterke werkwoorden: drie vormen', waarom: 'Daar leer je ging, kam en fuhr.' }]
};
