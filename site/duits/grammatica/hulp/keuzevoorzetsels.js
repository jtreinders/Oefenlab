/* Hulpteksten bij Uitleg van dit lab: `snap` = Ik snap het nog niet, `meer` = Leg me meer uit, `geen` = waarom er geen knop is.
   Uitleg en tekenhulp: bronnen/uitleghulp/README.md en gedeeld/taalbeeld.js. */
import { anim, Z, P, geen, taal } from '../../../gedeeld/taalbeeld.js';
const e = taal('de');

export default {
  wat: {
    snap: P(`Let op wat er met de plek gebeurt. Komt iets ergens <b>aan</b>, over een grens? Dan ${e('wohin')}: Akkusativ. Was het er <b>al</b>? Dan ${e('wo')}: Dativ.`, `Een vis die je in het water zet, gaat over de rand: ${e('ins Wasser')}. Een vis die rondzwemt, blijft binnen de rand: ${e('im Wasser')}.`)
      + anim('de-kv-vis', 'Een vis gaat het water in. Daarna zwemt hij rond in het water.', [
        ['De vis is nog buiten het water.', { w: ['kader', 235, 135, { b: 200, h: 90, k: 3 }], v: ['vis', 60, 150, { flip: 1 }], ...Z(35, 'der_Fisch') }],
        ['Hij gaat over de rand: wohin? Ins Wasser. Akkusativ.', { w: ['kader', 235, 135, { b: 200, h: 90, k: 3 }], v: ['vis', 180, 150, { flip: 1 }], g: ['pijl', 40, 110, { dx: 120, dy: 0 }], ...Z(35, 'wohin?*t l:ins*2 Wasser') }],
        ['Nu zwemt hij rond. Hij beweegt, maar blijft binnen.', { w: ['kader', 235, 135, { b: 200, h: 90, k: 3 }], v: ['vis', 295, 165, { flip: 1 }], ...Z(35, 'wo?*t l:im*4 Wasser') }],
        ['Wo? Im Wasser. Dativ.', { w: ['kader', 235, 135, { b: 200, h: 90, k: 3 }], v: ['vis', 200, 140, {}], ...Z(35, 'wo?*t l:im*4 Wasser') }]
      ]),
    voorkennis: [{ naar: 'voorzetsels-vaste-naamval.html?tab=uitleg', tekst: 'Voorzetsels met een vaste naamval', waarom: 'Daar leer je eerst de voorzetsels met één naamval.' }]
  },
  'vb-auf': {
    snap: P(`Maak een foto in je hoofd. Kun je de plek op één foto laten zien? ${e('Die Katze liegt auf dem Bett.')} Ja: ze ligt er. Dat is ${e('wo')}, dus Dativ.`, `Heb je een filmpje nodig om te laten zien waar iets terechtkomt? Dan is het ${e('wohin')}.`)
      + anim('de-kv-foto', 'De kat ligt al op het bed.', [
        ['Een foto: de kat ligt op het bed.', { b: ['bed', 180, 170, { z: 1.8 }], k: ['kat', 190, 146] }],
        ['Ze is er al. Er komt niets aan.', { b: ['bed', 180, 170, { z: 1.8 }], k: ['kat', 190, 146], f: ['kader', 180, 125, { b: 220, h: 120 }] }],
        ['Wo? Auf dem Bett. Dativ.', { b: ['bed', 180, 170, { z: 1.8 }], k: ['kat', 190, 146], f: ['kader', 180, 125, { b: 220, h: 120 }], ...Z(30, 'wo?*t auf dem*4 Bett') }]
      ])
  },
  'vb-auf-2': {
    snap: P(`Nu heb je een filmpje nodig. ${e('Die Katze springt auf das Bett.')} Eerst zit ze op de grond, daarna op het bed. Ze komt er aan.`, `De plek is een bestemming: ${e('wohin')}. Dus Akkusativ.`)
      + anim('de-kv-film', 'De kat springt van de grond op het bed.', [
        ['Eerst: de kat zit op de grond.', { b: ['bed', 230, 170, { z: 1.8 }], k: ['kat', 80, 170] }],
        ['Ze springt …', { b: ['bed', 230, 170, { z: 1.8 }], k: ['kat', 150, 110, { rot: -15 }] }],
        ['… en komt aan op het bed.', { b: ['bed', 230, 170, { z: 1.8 }], k: ['kat', 240, 146] }],
        ['Wohin? Auf das Bett. Akkusativ.', { b: ['bed', 230, 170, { z: 1.8 }], k: ['kat', 240, 146], ...Z(30, 'wohin?*t auf das*2 Bett') }]
      ])
  },
  ...geen({ 'vb-unter': 'Zelfde punt als bij auf; daar staat de hulp.', 'vb-im': 'Bewegen binnen de plek laat de animatie met de vis zien, bij de uitleg.', 'vb-in': 'Over de rand gaan laat de animatie met de vis zien, bij de uitleg.' }),
  'zo-doe-je-het': {
    snap: P(`Verwar je ${e('liegen')} en ${e('legen')}? Kijk of er een hand in het spel is. Bij ${e('legen, stellen')} en ${e('setzen')} doet iemand iets: hij brengt het ergens heen. Dat is vaak Akkusativ.`, `Bij ${e('liegen, stehen')} en ${e('sitzen')} is de hand weg. Het ding is er gewoon. Dat is Dativ.`)
      + anim('de-kv-hand', 'Iemand zet een fles neer. Daarna staat de fles er.', [
        ['Een hand brengt de fles: ich stelle die Flasche …', { t: ['tafel', 240, 180, { z: 1.7 }], p: ['pop', 100, 182, { wijst: 1 }], f: ['fles', 130, 158, { z: .8 }], ...Z(30, 'ich stelle*2 die_Flasche') }],
        ['… auf den Tisch. Wohin? Akkusativ.', { t: ['tafel', 240, 180, { z: 1.7 }], p: ['pop', 165, 182, { wijst: 1 }], f: ['fles', 230, 138, { z: .8 }], ...Z(30, 'auf den*2 Tisch') }],
        ['De hand is weg. Die Flasche steht auf dem Tisch. Dativ.', { t: ['tafel', 240, 180, { z: 1.7 }], f: ['fles', 230, 138, { z: .8 }], ...Z(30, 'die_Flasche steht*4 auf dem*4 Tisch') }]
      ])
  },
  vervolg: [
    { naar: 'welk-voorzetsel.html?tab=uitleg', tekst: 'Naar: nach, zu, in, an of auf?', waarom: 'Daar kies je zelf het goede woord voor naar.' }
  ]
}
