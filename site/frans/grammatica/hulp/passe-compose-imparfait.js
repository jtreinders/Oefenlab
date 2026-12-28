/* Hulpteksten bij Uitleg van dit lab: `snap` = Ik snap het nog niet, `meer` = Leg me meer uit, `geen` = waarom er geen knop is.
   Uitleg en tekenhulp: bronnen/uitleghulp/README.md en gedeeld/taalbeeld.js. */
import { anim, Z, T, P, tijdlijn, taal } from '../../../gedeeld/taalbeeld.js';
const e = taal('fr');

export default {
  wat: {
    snap: P('In het Nederlands gebruik je voor allebei dezelfde verleden tijd: <i>het regende</i> en <i>Paul ging naar buiten</i>. In het Frans moet je kiezen. Denk aan een film.', `Het <b>decor</b> is de imparfait: het weer, hoe het eruitzag, wat er al gaande was. De <b>actie</b> is de passé composé: wat er op een moment gebeurt en het verhaal verder brengt.`)
      + anim('fr-pi-tijdlijn', 'Tijdlijn: een lange balk voor de regen en één moment waarop Paul naar buiten gaat.', [
        ['Het regent al. Dat is bezig en duurt een tijd: imparfait.', { ...Z(30, 'il_pleuvait*1'), ...tijdlijn(150, 285), r1: ['regen', 70, 95], r2: ['regen', 150, 95], b: ['balk', 40, 128, { b: 240, v: .6, k: 1 }] }],
        ['Dan gebeurt er iets, op één moment: passé composé.', { ...Z(30, 'il_pleuvait*1 Paul_est_sorti*2'), ...tijdlijn(150, 285), r1: ['regen', 70, 95], r2: ['regen', 150, 95], b: ['balk', 40, 128, { b: 240, v: .8, k: 1 }], p: ['pop', 210, 118, { k: 2 }], l: ['lijn', 210, 118, { dx: 0, dy: 40, k: '#b45309' }] }],
        ['De regen gaat gewoon door. De balk is het decor.', { ...Z(30, 'il_pleuvait*1 Paul_est_sorti*2'), ...tijdlijn(150, 285), r1: ['regen', 70, 95], r2: ['regen', 150, 95], r3: ['regen', 260, 95], b: ['balk', 40, 128, { b: 240, k: 1 }], p: ['pop', 210, 118, { k: 2 }], l: ['lijn', 210, 118, { dx: 0, dy: 40, k: '#b45309' }] }]
      ])
  },
  'vb-achtergrond': {
    snap: P(`Een test voor wat al bezig was: kun je <i>was aan het …</i> zeggen? <i>Het was aan het regenen</i> kan. Dat wordt imparfait: ${e('il pleuvait')}.`, `<i>Paul was aan het naar buiten gaan</i> zeg je niet. Dat is de gebeurtenis: ${e('Paul est sorti')}. Wanneer de regen begon of ophield, weet je niet. Dat doet er ook niet toe.`)
      + anim('fr-pi-aanhet', 'De test met was aan het past bij regenen, maar niet bij naar buiten gaan.', [
        ['Het was aan het regenen. Dat kan.', { ...Z(40, 'was_aan_het*5 v:regenen*1'), w: ['regen', 180, 150, { z: 1.8 }], k: ['vink', 260, 150] }],
        ['Paul was aan het naar buiten gaan. Dat zeg je niet.', { ...Z(40, 'was_aan_het*5 v:naar_buiten_gaan*2'), d: ['deur', 140, 182, { z: 1.7, open: 1 }], p: ['pop', 200, 182, { k: 2 }], k: ['kruis', 260, 150] }],
        ['Wel: imparfait. Niet: passé composé.', { ...Z(40, 'il_pleuvait*1 Paul_est_sorti*2'), w: ['regen', 100, 150, { z: 1.8 }], d: ['deur', 220, 182, { z: 1.7, open: 1 }], p: ['pop', 280, 182, { k: 2 }] }]
      ]),
    voorkennis: [{ naar: 'imparfait.html?tab=uitleg', tekst: 'Imparfait', waarom: 'Daar oefen je hoe je de vormen van de imparfait maakt, zoals pleuvait.' },
      { naar: 'passe-compose-etre.html?tab=uitleg', tekst: 'Passé composé met être', waarom: 'Daar staat waarom het est sorti is en niet a sorti.' }]
  },
  'vb-gewoonte': {
    snap: P(`Hier is niets al bezig. Toch is het imparfait, want het is een <b>gewoonte</b>: iets wat vroeger steeds terugkwam.`, `Je herkent het aan woorden die zeggen dat iets vaker gebeurde, zonder te tellen: ${e('avant')} (vroeger), ${e('tous les samedis')} (elke zaterdag). Gebeurde het op één zaterdag? Dan passé composé: ${e('Samedi, elle a joué.')}`)
      + anim('fr-pi-gewoonte', 'Elke zaterdag weer is imparfait, één zaterdag is passé composé.', [
        ['Avant, tous les samedis: elke week weer.', { ...Z(35, 'tous_les_samedis elle_jouait*1'), ...tijdlijn(150, 285), a: ['bal', 60, 138], b: ['bal', 110, 138], c: ['bal', 160, 138], d: ['bal', 210, 138], f: ['bal', 260, 138] }],
        ['Nu één zaterdag. De rest valt weg.', { ...Z(35, 'tous_les_samedis:samedi …*g'), ...tijdlijn(150, 285), f: ['bal', 260, 138] }],
        ['Eén keer: passé composé.', { ...Z(35, 'tous_les_samedis:samedi …:elle_a_joué*2'), ...tijdlijn(150, 285), f: ['bal', 260, 138, { z: 1.4 }] }]
      ]),
    meer: P('Er is een uitzondering waar veel leerlingen in trappen. Wordt het aantal keren <b>geteld</b>, of is de periode <b>afgesloten</b>? Dan gebruik je toch de passé composé.', `${e('Elle a joué trois fois.')} Drie keer: geteld. ${e('Pendant deux ans, elle a joué au tennis.')} Twee jaar lang: afgesloten. Het gaat er dus niet om hoe lang of hoe vaak iets was, maar of je het als één afgerond geheel ziet.`)
      + anim('fr-pi-geteld', 'Zodra je de keren telt, gaat er een kader omheen en wordt het passé composé.', [
        ['Vaak, zonder tellen: elle jouait.', { ...Z(35, 'elle_jouait*1'), ...tijdlijn(150, 285), a: ['bal', 90, 138], b: ['bal', 150, 138], c: ['bal', 210, 138] }],
        ['Je gaat tellen: een, twee, drie.', { ...Z(35, 'elle_jouait:…*g trois_fois*2'), ...tijdlijn(150, 285), a: ['bal', 90, 138], b: ['bal', 150, 138], c: ['bal', 210, 138], t1: T(90, 100, '1'), t2: T(150, 100, '2'), t3: T(210, 100, '3') }],
        ['Nu is het één afgerond geheel: elle a joué trois fois.', { ...Z(35, 'elle_jouait:elle_a_joué*2 trois_fois*2'), ...tijdlijn(150, 285), a: ['bal', 90, 138], b: ['bal', 150, 138], c: ['bal', 210, 138], k: ['kader', 150, 122, { b: 180, h: 48 }] }]
      ])
  },
  'vb-reeks': {
    snap: P(`Dit is een ketting van gebeurtenissen. Vraag na elk werkwoord: <b>en toen?</b> ${e('Il a pris son sac.')} En toen? ${e('Il est parti.')}`, `De eerste handeling is klaar voordat de tweede begint. Elke schakel is passé composé. Het woord ${e('puis')} (daarna) wijst je de weg. De passé composé bestaat altijd uit <b>twee woorden</b>. Klik ze dus allebei aan.`)
      + anim('fr-pi-ketting', 'Hij pakt eerst zijn tas en gaat daarna weg.', [
        ['Il a pris son sac. Hij pakt zijn tas.', { ...Z(40, 'il a*2 pris*2 son_sac'), p: ['pop', 90, 182, { wijst: 1 }], t: ['tas', 130, 182, { z: .9 }] }],
        ['En toen? Puis …', { ...Z(40, 'puis*4 il …*g'), p: ['pop', 90, 182], t: ['tas', 118, 182, { z: .9 }], v: ['ballon', 100, 138, { t: 'en toen?' }] }],
        ['Il est parti. Hij gaat weg.', { ...Z(40, 'puis*4 il est*2 parti*2'), p: ['pop', 280, 182], t: ['tas', 308, 182, { z: .9 }], q: ['pijl', 110, 160, { dx: 130, dy: 0 }] }]
      ]),
    voorkennis: [{ naar: 'passe-compose-avoir.html?tab=uitleg', tekst: 'Passé composé met avoir', waarom: 'Daar oefen je vormen zoals a pris.' }]
  },
  'zo-doe-je-het': {
    snap: P(`Een voorbeeld met de drie stappen: ${e("Quand j'étais petit, j'avais un chien. Un jour, il a disparu.")}`, `<b>Lees alles:</b> er was een hond en die verdween. <b>Vraag het per werkwoord:</b> ${e("j'étais")} en ${e("j'avais")} zeggen hoe het was, ${e('il a disparu')} zegt wat er gebeurde. <b>Kies de tijd:</b> twee keer imparfait, één keer passé composé. ${e('Un jour')} (op een dag) kondigt aan dat er iets gaat gebeuren.`)
      + anim('fr-pi-hond', 'Er was een hond. Op een dag verdween hij.', [
        ["J'étais petit: hoe het was. Imparfait.", { ...Z(40, "j'étais*1 petit"), p: ['pop', 110, 182, { z: .7 }] }],
        ["J'avais un chien: hoe het was. Imparfait.", { ...Z(40, "j'avais*1 un_chien"), p: ['pop', 110, 182, { z: .7 }], h: ['hond', 170, 182] }],
        ['Un jour, il a disparu: dat gebeurde. Passé composé.', { ...Z(40, 'un_jour*4 il a_disparu*2'), p: ['pop', 110, 182, { z: .7, boos: 1 }], k: ['kader', 170, 165, { b: 60, h: 40, streep: 1 }], h: ['hond', 335, 182, { z: .5 }] }]
      ]),
    meer: P('Een paar werkwoorden krijgen in de passé composé een andere betekenis. Daar zie je goed wat de twee tijden doen.', `${e('Je savais')}: ik wist. ${e("J'ai su")}: ik kwam te weten. ${e('Je voulais')}: ik wilde. ${e("J'ai voulu")}: ik probeerde. ${e('Il y avait du monde')}: er waren veel mensen. ${e('Il y a eu un accident')}: er gebeurde een ongeluk.`)
      + anim('fr-pi-weten', 'Je savais: het zat al in je hoofd. J’ai su: op dat moment kreeg je het bericht.', [
        ['Je savais: ik wist het. Het zat al in mijn hoofd.', { ...Z(40, 'je savais*1'), p: ['pop', 130, 182], l: ['lamp', 130, 130] }],
        ['Ik wist het nog niet. Er komt een brief.', { ...Z(40, 'je savais:…*g'), p: ['pop', 130, 182], v: ['vraag', 130, 128], b: ['brief', 290, 170] }],
        ["J'ai su: op dat moment kwam ik het te weten.", { ...Z(40, "je:j' +savais:ai_su*2"), p: ['pop', 130, 182, { arm: 1 }], l: ['lamp', 130, 130], b: ['brief', 180, 170] }]
      ])
  },
  boom: { geen: 'De beslisboom is zelf al hulp in kleine stappen, met een voorbeeld bij elke uitkomst.' },
  vervolg: [
    { naar: 'wederkerend-verleden.html', tekst: 'Wederkerend: verleden tijd', waarom: 'Daar maak je de passé composé van werkwoorden zoals se lever.' },
    { naar: 'conditionnel.html', tekst: 'Conditionnel', waarom: 'Die tijd gebruikt dezelfde uitgangen als de imparfait.' }
  ]
}
