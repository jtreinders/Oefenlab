// Lab "Toekomst: will en going to". Eigen zinnen (geschreven voor Oefenlab, 2026). Notatie: zie gedeeld/taallab.js.
import HULP from './hulp/toekomst.js';

export default {
  hulp: HULP,
  titel: 'Toekomst: will en going to',
  regels: {
    will: '<b>Will</b> + het hele werkwoord. <i>Will</i> is voor alle personen gelijk: <i lang="en">I will help, she will help</i>.',
    am: 'Bij <b>I</b>: <b>am going to</b> + het hele werkwoord.',
    is: 'Bij <b>he</b>, <b>she</b>, <b>it</b>: <b>is going to</b> + het hele werkwoord.',
    are: 'Bij <b>you</b>, <b>we</b>, <b>they</b>: <b>are going to</b> + het hele werkwoord.'
  },
  uitleg: {
    wat: 'Over de toekomst praat je in het Engels met <b>will</b> of met <b>be going to</b>. <b>Going to</b> gebruik je vooral voor een plan. <b>Will</b> gebruik je voor een voorspelling, een belofte of iets wat je net besluit. Na allebei komt het hele werkwoord.',
    tabel: [['will', 'I <b>will</b> help you.', 'She <b>will</b> help you.'], ['going to', 'I <b>am going to</b> play.', 'She <b>is going to</b> play.'], ['', 'We <b>are going to</b> play.', 'They <b>are going to</b> play.']],
    stappen: ['Kies will of going to (in dit lab staat erbij welke).', 'Bij going to: kies <b>am</b>, <b>is</b> of <b>are</b> bij het onderwerp.', 'Zet het hele werkwoord erachter, zonder -s of -ing.'],
    letop: ['Na <i>will</i> nooit <i>to</i>: <i lang="en">I will go</i>, niet <i>I will to go</i>.', 'Kort mag ook: <i lang="en">I\'ll, she\'ll, we\'ll</i>.', 'Ontkenning van will: <i lang="en">won\'t</i> (will not).'],
    voorbeelden: [
      { id: 'vb-will', zin: 'I [will] help you.', tekst: '<b>Will</b> + help. Voor alle personen gelijk.' },
      { id: 'vb-is', zin: 'She [is] [going] [to] visit her aunt.', tekst: 'Bij <b>she</b>: <b>is going to</b> + visit.' },
      { id: 'vb-are', zin: 'We [are] [going] [to] play tennis.', tekst: 'Bij <b>we</b>: <b>are going to</b> + play.' }
    ]
  },
  stappen: [
    { id: 'klik', vorm: 'klik', naam: 'Herkennen', kort: 'Zoek <i>will</i> of <i>be going to</i>.', vraag: 'Klik <i>will</i> aan, of de drie woorden van <i>be going to</i>.', hint: 'Zoek <b>will</b>, of <b>am/is/are</b> + <b>going</b> + <b>to</b>.',
      zinnen: ['I [will] help you.||will', 'She [is] [going] [to] visit her aunt.||is', 'We [are] [going] [to] play tennis.||are', 'It [will] rain tomorrow.||will', 'I [am] [going] [to] buy a bike.||am', 'They [will] come later.||will', 'He [is] [going] [to] study tonight.||is', 'You [will] like this film.||will', 'My parents [are] [going] [to] paint the house.||are', 'The bus [will] be late.||will', 'I [am] [going] [to] call my grandma.||am', 'Tom [is] [going] [to] learn Spanish.||is', 'We [will] win the match.||will', 'You [are] [going] [to] love this song.||are', 'She [will] be thirteen next week.||will', 'The children [are] [going] [to] sleep in a tent.||are', 'I [will] open the door.||will', 'Mum [is] [going] [to] make pancakes.||is', 'They [are] [going] [to] move to Leeds.||are', 'He [will] call you tomorrow.||will'] },
    { id: 'kies', vorm: 'kies', naam: 'Kiezen', kort: 'Kies <i>am</i>, <i>is</i> of <i>are</i> bij <i>going to</i>.', vraag: 'Welke vorm past vóór <i>going to</i>?', opties: ['am', 'is', 'are'], hint: 'Kijk naar het onderwerp, net als bij to be.',
      zinnen: ['I ___ going to watch a film.|am|am', 'She ___ going to buy a dress.|is|is', 'We ___ going to visit Paris.|are|are', 'He ___ going to play football.|is|is', 'They ___ going to have a party.|are|are', 'My sister ___ going to bake a cake.|is|is', 'You ___ going to be late.|are|are', 'I ___ going to clean my room.|am|am', 'The boys ___ going to build a hut.|are|are', 'It ___ going to rain.|is|is', 'Sam and I ___ going to study together.|are|are', 'Dad ___ going to wash the car.|is|is', 'I ___ going to write a story.|am|am', 'My friends ___ going to come by bike.|are|are', 'The teacher ___ going to give a test.|is|is', 'You ___ going to love it.|are|are', 'Emma ___ going to learn the guitar.|is|is', 'We ___ going to eat pizza.|are|are', 'I ___ going to call you.|am|am', 'The shop ___ going to close.|is|is'] },
    { id: 'vul', vorm: 'vul', naam: 'Invullen', kort: 'Typ zelf de toekomst.', vraag: 'Typ de toekomst. Tussen haakjes staat <i>will</i> of <i>going to</i> en het werkwoord.', hint: 'Will + werkwoord. Of am/is/are + going to + werkwoord.',
      zinnen: ['I ___ (will, help) you.|will help|will', 'She ___ (going to, visit) her aunt.|is going to visit|is', 'We ___ (going to, play) tennis.|are going to play|are', 'It ___ (will, snow) tonight.|will snow|will', 'I ___ (going to, buy) a present.|am going to buy|am', 'They ___ (will, come) tomorrow.|will come|will', 'He ___ (going to, study) French.|is going to study|is', 'You ___ (will, like) my cousin.|will like|will', 'My parents ___ (going to, sell) the car.|are going to sell|are', 'The train ___ (will, be) on time.|will be|will', 'I ___ (going to, make) lunch.|am going to make|am', 'Lisa ___ (going to, stay) at home.|is going to stay|is', 'We ___ (will, miss) you.|will miss|will', 'You ___ (going to, need) a coat.|are going to need|are', 'He ___ (will, call) later.|will call|will', 'The girls ___ (going to, sing) a song.|are going to sing|are', 'I ___ (will, carry) your bag.|will carry|will', 'Tom ___ (going to, watch) the match.|is going to watch|is', 'They ___ (going to, travel) by train.|are going to travel|are', 'She ___ (will, be) happy.|will be|will'] }
  ]
};
