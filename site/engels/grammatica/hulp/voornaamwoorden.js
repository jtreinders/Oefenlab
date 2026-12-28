/* Hulpteksten bij Uitleg van dit lab: `snap` = Ik snap het nog niet, `meer` = Leg me meer uit, `geen` = waarom er geen knop is.
   Uitleg en tekenhulp: bronnen/uitleghulp/README.md en gedeeld/taalbeeld.js. */
import { anim, Z, P, geen, taal } from '../../../gedeeld/taalbeeld.js';
const e = taal('en');

export default {
  wat: {
    snap: P(`Eén persoon, drie petten. Doet hij iets, dan draagt hij de pet ${e('he')}. Overkomt het hem, dan is het ${e('him')}. Is iets van hem, dan ${e('his')}.`, 'Het Nederlands doet dat ook: <i>hij, hem, zijn</i>. Vertaal de zin en je hoort welke pet je nodig hebt.')
      + anim('en-vnw-petten', 'Dezelfde jongen is he, him of his.', [
        ['Hij schopt de bal. Hij doet iets: he.', { ...Z(40, 'x:he*1 kicks the_ball'), p: ['pop', 110, 180, { k: 2, wijst: 1 }], b: ['bal', 200, 180] }],
        ['De bal raakt hem. Het overkomt hem: him.', { ...Z(40, 'the_ball hits x:him*2'), p: ['pop', 200, 180, { k: 2, boos: 1 }], b: ['bal', 175, 165] }],
        ['De bal is van hem: his.', { ...Z(40, 'x:his*3 ball'), p: ['pop', 180, 180, { k: 2, arm: 1 }], b: ['bal', 215, 180] }]
      ])
  },
  ...geen({ 'vb-she': 'Het beeld van de drie petten staat bij de uitleg.', 'vb-my': 'Het beeld van de drie petten staat bij de uitleg.' }),
  'vb-him': {
    snap: P(`Kleine woorden als ${e('with, for, to')} en ${e('from')} zijn voorzetsels. Daarachter staat nooit ${e('he')} of ${e('they')}, maar altijd de tweede vorm.`, `Dat hoor je ook in het Nederlands. Je zegt <i>met hem</i>, niet <i>met hij</i>. Dus ${e('with him, for us')}.`)
      + anim('en-vnw-voorzetsel', 'Na with verandert he in him.', [
        ['Met hij? Dat klinkt raar.', { ...Z(50, 'I dance with*3 x:he*2'), k: ['kruis', 290, 90], p: ['pop', 155, 182, { k: 6, arm: 1 }], q: ['pop', 205, 182, { arm: 1 }] }],
        ['Na with komt de tweede vorm: him.', { ...Z(50, 'I dance with*3 x:him*1'), k: ['vink', 290, 90], p: ['pop', 155, 182, { k: 6, arm: 1 }], q: ['pop', 205, 182, { arm: 1 }] }],
        ['Zijn het er meer? Dan with them.', { ...Z(50, 'I dance with*3 x:them*1'), k: ['vink', 290, 90], p: ['pop', 130, 182, { k: 6, arm: 1 }], q: ['pop', 180, 182, { arm: 1 }], r: ['pop', 230, 182, { k: 4, arm: 1 }] }]
      ])
  },
  'zo-doe-je-het': {
    snap: P(`${e('Its')} en ${e("it's")} haalt iedereen door elkaar. Doe de test: maak er ${e('it is')} van. Klopt de zin nog? Dan hoort de komma in de lucht erbij.`, `${e("It's cold")}: <i>it is cold</i> klopt. ${e('The dog eats its food')}: <i>it is food</i> klopt niet. Dus zonder komma.`)
      + anim('en-vnw-its', 'It’s kun je uitrekken tot it is. Its niet.', [
        ["It's cold. Rek het uit …", { ...Z(50, "it +'s*2 cold"), s: ['sneeuw', 180, 180, { z: 1.4 }] }],
        ["… it is cold. Dat klopt, dus it's.", { ...Z(50, "it 's:is*2 cold"), s: ['sneeuw', 180, 180, { z: 1.4 }] }],
        ['The dog eats its food. Uitrekken kan hier niet.', { ...Z(50, 'the_dog eats it:its*3 food'), h: ['hond', 150, 180, { z: 1.4 }], m: ['mand', 240, 180, { z: .7 }] }],
        ['Het voer is van de hond: its, zonder komma.', { ...Z(50, 'the_dog eats it:its*3 food'), h: ['hond', 175, 180, { z: 1.4 }], m: ['mand', 240, 180, { z: .7 }], v: ['vink', 310, 170] }]
      ])
  },
  vervolg: [{ naar: 'to-be.html?tab=uitleg', tekst: 'to be: am, is, are', waarom: 'Daar zie je welke vorm bij I, he en they hoort.' }]
}
