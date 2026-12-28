// Lab "a of an". Eigen zinnen (geschreven voor Oefenlab, 2026). Zie taallab.js voor de notatie.
import HULP from './hulp/a-an.js';

export default {
  hulp: HULP,
  titel: 'a of an',
  regels: {
    a: 'Het volgende woord begint met een medeklinkerklank. Dan gebruik je <b>a</b>.',
    an: 'Het volgende woord begint bij het uitspreken met een klinkerklank. Dan gebruik je <b>an</b>.',
    'klank-an': 'Let op de klank, niet op de letter. De h hoor je hier niet: het woord begint met een klinkerklank. Dus <b>an</b>.',
    'klank-a': 'Let op de klank, niet op de letter. Dit woord begint met een j-klank (zoals in "joe") of een w-klank. Dat zijn medeklinkerklanken. Dus <b>a</b>.'
  },
  uitleg: {
    wat: '<b>A</b> en <b>an</b> betekenen allebei <b>een</b>. Welke je kiest, hangt af van de <b>klank</b> waarmee het volgende woord begint.',
    tabel: [['medeklinkerklank', '<b>a</b> dog', '<b>a</b> big apple', '<b>a</b> uniform'], ['klinkerklank', '<b>an</b> apple', '<b>an</b> old dog', '<b>an</b> hour']],
    stappen: ['Kijk naar het woord dat direct achter <i>a</i> of <i>an</i> komt.', 'Zeg dat woord hardop. Met welke klank begint het?', 'Hoor je als eerste een klinkerklank? Kies <b>an</b>, ook als het woord met een medeklinkerletter begint.', 'Een medeklinkerklank? Kies <b>a</b>.'],
    letop: ['Staat er een bijvoeglijk naamwoord tussen? Dan kijk je naar dát woord: <i lang="en"><b>an</b> old car, <b>a</b> red apple</i>.', 'Bij <i lang="en">hour</i> en <i lang="en">honest</i> hoor je de h niet: <i lang="en"><b>an</b> hour</i>.', '<i lang="en">University</i>, <i lang="en">uniform</i> en <i lang="en">European</i> beginnen met een j-klank (zoals in "joe"): <i lang="en"><b>a</b> uniform</i>.'],
    voorbeelden: [
      { id: 'vb-dog', zin: 'I have a [dog] and a [cat].', tekst: '<i>Dog</i> en <i>cat</i> beginnen met een medeklinkerklank. Dus <b>a</b>.' },
      { id: 'vb-apple', zin: 'She eats an [apple] every day.', tekst: '<i>Apple</i> begint met een klinkerklank. Dus <b>an</b>.' },
      { id: 'vb-old', zin: 'He lives in an [old] house.', tekst: 'Het woord direct achter het lidwoord is <i>old</i>. Dat begint met een klinkerklank. Dus <b>an</b>.' },
      { id: 'vb-hour', zin: 'We wait for an [hour].', tekst: 'Bij <i>hour</i> hoor je de h niet. Het begint met een klinkerklank. Dus <b>an</b>.' },
      { id: 'vb-uniform', zin: 'She wears a [uniform] at school.', tekst: '<i>Uniform</i> begint bij het uitspreken met een j-klank (zoals in "joe"). Die eerste klank is een medeklinkerklank. Dus <b>a</b>.' }
    ]
  },
  stappen: [
    { id: 'klik', vorm: 'klik', naam: 'Herkennen', kort: 'Welk woord bepaalt of het <i>a</i> of <i>an</i> wordt?', vraag: 'Klik het woord aan dat bepaalt of het <i>a</i> of <i>an</i> is.', hint: 'Het is het woord direct achter <b>a</b> of <b>an</b>.',
      zinnen: ['I eat an [apple] every day.||an', 'She has a [bike].||a', 'He is an [artist].||an', 'We live in a [small] town.||a', 'It is an [old] castle.||an', 'My dad drives a [bus].||a', 'There is an [egg] in the pan.||an', 'She wants a [new] phone.||a', 'I saw an [elephant] at the zoo.||an', 'This is a [difficult] question.||a', 'He needs an [umbrella].||an', 'We have a [test] tomorrow.||a', 'It takes an [hour].||klank-an', 'She studies at a [university].||klank-a', 'That is an [interesting] book.||an', 'I would like a [cup] of tea.||a', 'He is an [honest] boy.||klank-an', 'My uncle is a [farmer].||a', 'There is an [orange] in my bag.||an', 'They live in a [yellow] house.||a', 'She has an [idea].||an', 'It is a [European] country.||klank-a', 'He gave me an [answer].||an', 'We need a [bigger] table.||a', 'I have an [English] lesson now.||an', 'She wears a [uniform].||klank-a', 'That is an [easy] game.||an', 'He has a [horse].||a', 'It was an [awful] film.||an', 'Can I have a [banana]?||a'] },
    { id: 'kies', vorm: 'kies', naam: 'Kiezen', kort: 'Kies <i>a</i> of <i>an</i>.', vraag: 'Is het <i>a</i> of <i>an</i>?', opties: ['a', 'an'], hint: 'Zeg het woord achter het streepje hardop. Met welke klank begint het?',
      zinnen: ['She has ___ dog.|a|a', 'I want ___ ice cream.|an|an', 'He reads ___ book.|a|a', 'There is ___ ant on the table.|an|an', 'We have ___ garden.|a|a', 'It is ___ exciting story.|an|an', 'My mum is ___ teacher.|a|a', 'He is ___ engineer.|an|an', 'I need ___ pencil.|a|a', 'She is eating ___ orange.|an|an', 'That is ___ great idea.|a|a', 'He told me ___ interesting fact.|an|an', 'We waited for ___ hour.|an|klank-an', 'She goes to ___ university in Leiden.|a|klank-a', 'It is ___ ugly building.|an|an', 'I saw ___ big spider.|a|a', 'He is ___ honest man.|an|klank-an', 'They bought ___ house.|a|a', 'She wears ___ uniform at work.|a|klank-a', 'There is ___ owl in the tree.|an|an', 'Can I ask ___ question?|a|a', 'I have ___ uncle in Canada.|an|an', 'He drives ___ old car.|an|an', 'It is ___ long way.|a|a', 'She found ___ empty box.|an|an', 'He scored ___ wonderful goal.|a|a', 'We took ___ early train.|an|an', 'It is ___ useful tip.|a|klank-a', 'I ate ___ sandwich.|a|a', 'She has ___ appointment at four.|an|an'] },
    { id: 'vul', vorm: 'vul', naam: 'Invullen', kort: 'Typ zelf <i>a</i> of <i>an</i>.', vraag: 'Typ <i>a</i> of <i>an</i>.', hint: 'Zeg het woord achter het streepje hardop. Klinkerklank: an. Medeklinkerklank: a.',
      zinnen: ['I have ___ sister and a brother.|a|a', 'He is ___ actor.|an|an', 'She lives in ___ flat.|a|a', 'There is ___ island in the lake.|an|an', 'It is ___ sunny day.|a|a', 'I need ___ eraser.|an|an', 'He has ___ computer in his room.|a|a', 'She asked ___ easy question.|an|an', 'We saw ___ film last night.|a|a', 'It was ___ accident.|an|an', 'My aunt is ___ nurse.|a|a', 'He caught ___ enormous fish.|an|an', 'I will be back in ___ hour.|an|klank-an', 'It is ___ one-way street.|a|klank-a', 'She gave me ___ honest answer.|an|klank-an', 'He is ___ European champion.|a|klank-a', 'They have ___ apple tree.|an|an', 'I sent ___ message.|a|a', 'She has ___ unusual name.|an|an', 'We need ___ plan.|a|a', 'He is ___ only child.|an|an', 'It is ___ hot day.|a|a', 'She made ___ omelette.|an|an', 'I have ___ headache.|a|a', 'He works in ___ office.|an|an', 'She bought ___ yellow dress.|a|a', 'There is ___ exam on Friday.|an|an', 'It is ___ quiet street.|a|a', 'He is ___ excellent cook.|an|an', 'We live near ___ hospital.|a|a'] }
  ]
};
