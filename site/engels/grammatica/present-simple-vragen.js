// Lab "Present simple: vragen en ontkenning". Eigen zinnen (geschreven voor Oefenlab, 2026). Notatie: zie gedeeld/taallab.js.
import HULP from './hulp/present-simple-vragen.js';

export default {
  hulp: HULP,
  titel: 'Present simple: do, does, don\'t, doesn\'t',
  regels: {
    'do': 'Een vraag met <b>I</b>, <b>you</b>, <b>we</b> of <b>they</b> begint met <b>Do</b>.',
    does: 'Een vraag met <b>he</b>, <b>she</b> of <b>it</b> begint met <b>Does</b>. Het werkwoord daarna krijgt geen -s.',
    dont: 'Ontkenning bij <b>I</b>, <b>you</b>, <b>we</b> en <b>they</b>: <b>don\'t</b> + het hele werkwoord.',
    doesnt: 'Ontkenning bij <b>he</b>, <b>she</b> en <b>it</b>: <b>doesn\'t</b> + het hele werkwoord (zonder -s).'
  },
  uitleg: {
    wat: 'In de present simple maak je een <b>vraag</b> met <b>do</b> of <b>does</b>. Een <b>ontkenning</b> maak je met <b>don\'t</b> of <b>doesn\'t</b>. Het werkwoord erachter blijft heel: zonder -s.',
    tabel: [['I, you, we, they', '<b>Do</b> you play?', 'I <b>don\'t</b> play.'], ['he, she, it', '<b>Does</b> she play?', 'She <b>doesn\'t</b> play.']],
    stappen: ['Zoek het onderwerp van de zin.', 'He, she of it? Gebruik <b>does</b> of <b>doesn\'t</b>.', 'Anders gebruik je <b>do</b> of <b>don\'t</b>.', 'Na <b>do, does, don\'t</b> of <b>doesn\'t</b> gebruik je het hele werkwoord zonder to en zonder -s.'],
    letop: ['De -s zit al in <i>does</i>: <i lang="en">Does she play?</i>, niet <i>Does she plays?</i>', '<i>Don\'t</i> is kort voor <i>do not</i>; <i>doesn\'t</i> voor <i>does not</i>.', 'Bij <i>to be</i> gebruik je geen do: <i lang="en">Are you ready?</i>'],
    voorbeelden: [
      { id: 'vb-do', zin: '[Do] you like pizza?', tekst: 'Vraag met <b>you</b>: begin met <b>Do</b>.' },
      { id: 'vb-does', zin: '[Does] he play football?', tekst: 'Vraag met <b>he</b>: begin met <b>Does</b>. <i>Play</i> krijgt geen -s.' },
      { id: 'vb-doesn-t', zin: 'She [doesn\'t] eat meat.', tekst: 'Ontkenning met <b>she</b>: <b>doesn\'t</b> + eat. Zet één mededelende zin om:<br><span lang="en">She <b>plays</b>.</span> — mededeling.<br><span lang="en"><b>Does</b> she <b>play</b>?</span> — vraag.<br><span lang="en">She <b>doesn\'t</b> <b>play</b>.</span> — ontkenning.<br>De persoon blijft <i>she</i>. De -s verhuist naar <i>does</i>; daarna staat <i>play</i>.' }
    ]
  },
  stappen: [
    { id: 'klik', vorm: 'klik', naam: 'Herkennen', kort: 'Zoek <i>do</i>, <i>does</i>, <i>don\'t</i> of <i>doesn\'t</i>.', vraag: 'Klik <i>do</i>, <i>does</i>, <i>don\'t</i> of <i>doesn\'t</i> aan.', hint: 'In een vraag staat het vooraan. In een ontkenning staat het vóór het werkwoord.',
      zinnen: ['[Do] you like pizza?||do', '[Does] he play football?||does', 'I [don\'t] like spiders.||dont', 'She [doesn\'t] eat meat.||doesnt', '[Do] they live here?||do', '[Does] your sister speak French?||does', 'We [don\'t] have a car.||dont', 'My dad [doesn\'t] work on Friday.||doesnt', '[Do] we need a ticket?||do', '[Does] it rain a lot here?||does', 'They [don\'t] watch TV.||dont', 'The shop [doesn\'t] open on Sunday.||doesnt', '[Do] your friends play tennis?||do', '[Does] Tom know the answer?||does', 'You [don\'t] listen to me.||dont', 'He [doesn\'t] like fish.||doesnt', '[Do] I know you?||do', '[Does] the bus stop here?||does', 'My parents [don\'t] speak English.||dont', 'Our cat [doesn\'t] drink milk.||doesnt'] },
    { id: 'kies', vorm: 'kies', naam: 'Kiezen', kort: 'Kies het goede hulpwerkwoord.', vraag: 'Welk woord past in de zin?', hint: 'Kijk naar het onderwerp. He, she, it: does of doesn\'t.',
      zinnen: ['___ you play the piano?|Do|do|Do,Does', '___ she like tea?|Does|does|Do,Does', 'I ___ know his name.|don\'t|dont|don\'t,doesn\'t', 'He ___ live in London.|doesn\'t|doesnt|don\'t,doesn\'t', '___ they go to your school?|Do|do|Do,Does', '___ your brother have a bike?|Does|does|Do,Does', 'We ___ eat meat.|don\'t|dont|don\'t,doesn\'t', 'My sister ___ like football.|doesn\'t|doesnt|don\'t,doesn\'t', '___ we have homework?|Do|do|Do,Does', '___ the train stop here?|Does|does|Do,Does', 'They ___ have a dog.|don\'t|dont|don\'t,doesn\'t', 'The film ___ start at eight.|doesn\'t|doesnt|don\'t,doesn\'t', '___ your parents work?|Do|do|Do,Does', '___ Emma play the guitar?|Does|does|Do,Does', 'You ___ need a coat.|don\'t|dont|don\'t,doesn\'t', 'It ___ snow in summer.|doesn\'t|doesnt|don\'t,doesn\'t', '___ I look tired?|Do|do|Do,Does', '___ he walk to school?|Does|does|Do,Does', 'My friends ___ like rap.|don\'t|dont|don\'t,doesn\'t', 'Our teacher ___ give tests on Monday.|doesn\'t|doesnt|don\'t,doesn\'t'] },
    { id: 'vul', vorm: 'vul', naam: 'Invullen', kort: 'Typ zelf het goede woord.', vraag: 'Typ <i>do</i>, <i>does</i>, <i>don\'t</i> of <i>doesn\'t</i>. Bij (niet) maak je een ontkenning.', hint: 'Vraag: do of does. Ontkenning: don\'t of doesn\'t. He, she, it: does of doesn\'t.',
      zinnen: ['___ you speak English?|do|do', '___ he like chocolate?|does|does', 'I ___ play tennis. (niet)|don\'t/do not|dont', 'She ___ watch TV. (niet)|doesn\'t/does not|doesnt', '___ they have a garden?|do|do', '___ your mum drive a car?|does|does', 'We ___ live in a big house. (niet)|don\'t/do not|dont', 'My brother ___ read books. (niet)|doesn\'t/does not|doesnt', '___ we start at nine?|do|do', '___ the shop close at six?|does|does', 'They ___ like the film. (niet)|don\'t/do not|dont', 'The dog ___ bite. (niet)|doesn\'t/does not|doesnt', '___ your friends know?|do|do', '___ Lisa play hockey?|does|does', 'You ___ understand me. (niet)|don\'t/do not|dont', 'It ___ work. (niet)|doesn\'t/does not|doesnt', '___ I need a pen?|do|do', '___ she live near you?|does|does', 'My grandparents ___ use a computer. (niet)|don\'t/do not|dont', 'Jack ___ eat breakfast. (niet)|doesn\'t/does not|doesnt'] }
  ]
};
