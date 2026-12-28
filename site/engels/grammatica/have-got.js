// Lab "have got". Eigen zinnen (geschreven voor Oefenlab, 2026). Notatie: zie gedeeld/taallab.js.
import HULP from './hulp/have-got.js';

export default {
  hulp: HULP,
  titel: 'have got / has got',
  regels: {
    have: 'Bij <b>I</b>, <b>you</b>, <b>we</b> en <b>they</b> (en bij meervoud) gebruik je <b>have got</b>.',
    has: 'Bij <b>he</b>, <b>she</b> en <b>it</b> (één persoon of ding) gebruik je <b>has got</b>.'
  },
  uitleg: {
    wat: '<i>Have got</i> betekent <b>hebben</b>. Je gebruikt het om te zeggen wat iemand heeft of bezit. Bij he, she en it wordt <i>have</i>: <b>has</b>.',
    tabel: [['I, you, we, they', '<b>have got</b>', 'I have got a bike.'], ['he, she, it', '<b>has got</b>', 'She has got a bike.'], ['vraag', '<b>Have</b> you <b>got</b> …?', '<b>Has</b> he <b>got</b> …?'], ['ontkenning', '<b>haven\'t got</b>', '<b>hasn\'t got</b>']],
    stappen: ['Zoek het onderwerp van de zin.', 'Is het he, she, it of één persoon of ding? Kies <b>has got</b>.', 'Anders kies je <b>have got</b>.'],
    letop: ['In een vraag staat <i>have</i> of <i>has</i> vooraan: <i lang="en">Have you got a pen?</i>', '<i>Got</i> verandert nooit.', 'Kort mag ook: <i lang="en">I\'ve got, she\'s got</i>. In de oefeningen typ je de lange vorm.'],
    voorbeelden: [
      { id: 'vb-have', zin: 'I [have] [got] two brothers.', tekst: 'Het onderwerp is <b>I</b>. Dus <b>have got</b>.' },
      { id: 'vb-has', zin: 'My sister [has] [got] a cat.', tekst: '<i>My sister</i> is één persoon (she). Dus <b>has got</b>.' },
      { id: 'vb-have-2', zin: '[Have] you [got] a pen?', tekst: 'In een vraag staat <b>have</b> vooraan. <b>Got</b> staat achter het onderwerp.' }
    ]
  },
  stappen: [
    { id: 'klik', vorm: 'klik', naam: 'Herkennen', kort: 'Zoek <i>have got</i> of <i>has got</i>.', vraag: 'Klik de twee woorden van <i>have got</i> aan.', hint: 'Zoek <b>have</b> of <b>has</b>, en <b>got</b>.',
      zinnen: ['I [have] [got] two brothers.||have', 'My sister [has] [got] a cat.||has', 'We [have] [got] a big garden.||have', 'He [has] [got] blue eyes.||has', '[Have] you [got] a pen?||have', 'They [have] [got] a new car.||have', 'The dog [has] [got] a red ball.||has', '[Has] she [got] a bike?||has', 'You [have] [got] a nice room.||have', 'Our school [has] [got] a library.||has', 'My parents [have] [got] three children.||have', 'Tom [has] [got] a headache.||has', 'I [have] [got] an idea.||have', '[Have] they [got] any pets?||have', 'It [has] [got] four legs.||has', 'We [have] [got] English today.||have', 'Emma [has] [got] long hair.||has', 'The boys [have] [got] a football.||have', '[Has] your brother [got] a phone?||has', 'I [have] [got] a question.||have'] },
    { id: 'kies', vorm: 'kies', naam: 'Kiezen', kort: 'Kies <i>have got</i> of <i>has got</i>.', vraag: 'Is het <i>have got</i> of <i>has got</i>?', opties: ['have got', 'has got'], hint: 'Kijk naar het onderwerp. Is het he, she of it?',
      zinnen: ['I ___ a new phone.|have got|have', 'She ___ a brother.|has got|has', 'We ___ a dog.|have got|have', 'He ___ a red bike.|has got|has', 'They ___ a big house.|have got|have', 'My dad ___ a blue car.|has got|has', 'You ___ a good idea.|have got|have', 'The cat ___ green eyes.|has got|has', 'My friends ___ a secret.|have got|have', 'Lisa ___ two sisters.|has got|has', 'I ___ a cold.|have got|have', 'Our teacher ___ a new bag.|has got|has', 'The children ___ a tree house.|have got|have', 'It ___ a long tail.|has got|has', 'Sam and I ___ the same shoes.|have got|have', 'My grandma ___ a garden.|has got|has', 'You ___ my book.|have got|have', 'The house ___ six rooms.|has got|has', 'My cousins ___ a boat.|have got|have', 'Ben ___ a guitar.|has got|has'] },
    { id: 'vul', vorm: 'vul', naam: 'Invullen', kort: 'Typ <i>have got</i> of <i>has got</i>.', vraag: 'Typ <i>have got</i> of <i>has got</i>.', hint: 'He, she, it: has got. Anders: have got.',
      zinnen: ['I ___ a sister.|have got|have', 'He ___ a new jacket.|has got|has', 'We ___ a test tomorrow.|have got|have', 'She ___ short hair.|has got|has', 'They ___ two cats.|have got|have', 'My brother ___ a skateboard.|has got|has', 'You ___ nice shoes.|have got|have', 'The school ___ a big hall.|has got|has', 'My parents ___ a shop.|have got|have', 'Anna ___ a lot of friends.|has got|has', 'I ___ a problem.|have got|have', 'The bird ___ a yellow beak.|has got|has', 'The girls ___ a plan.|have got|have', 'It ___ a small screen.|has got|has', 'Mia and I ___ a surprise.|have got|have', 'My uncle ___ a farm.|has got|has', 'You ___ a message.|have got|have', 'Our town ___ a swimming pool.|has got|has', 'The students ___ a lot of homework.|have got|have', 'Jack ___ a little brother.|has got|has'] }
  ]
};
