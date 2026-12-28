// Lab "Present perfect". Eigen zinnen (geschreven voor Oefenlab, 2026). Notatie: zie gedeeld/taallab.js.
import HULP from './hulp/present-perfect.js';

export default {
  hulp: HULP,
  titel: 'Present perfect: have/has + voltooid deelwoord',
  regels: {
    have: 'Bij <b>I</b>, <b>you</b>, <b>we</b> en <b>they</b>: <b>have</b> + voltooid deelwoord.',
    has: 'Bij <b>he</b>, <b>she</b> en <b>it</b>: <b>has</b> + voltooid deelwoord.',
    regelm: 'Regelmatig werkwoord: het voltooid deelwoord eindigt op <b>-ed</b>, net als de verleden tijd: <i lang="en">finish → finished</i>.',
    onr: 'Onregelmatig werkwoord: het voltooid deelwoord is een eigen vorm (de derde vorm): <i lang="en">see – saw – <b>seen</b></i>.'
  },
  uitleg: {
    wat: 'De <b>present perfect</b> maak je met <b>have</b> of <b>has</b> en het <b>voltooid deelwoord</b>. Je gebruikt hem als iets gebeurd is, maar het moment er niet toe doet, of als het net klaar is.',
    tabel: [['I, you, we, they', '<b>have</b> finish<b>ed</b>'], ['he, she, it', '<b>has</b> finish<b>ed</b>'], ['see', '<b>seen</b>'], ['do', '<b>done</b>'], ['go', '<b>gone</b>'], ['eat', '<b>eaten</b>']],
    stappen: ['Kies eerst de tijd: gaat het om een ervaring of resultaat tot nu, zonder afgesloten tijdstip? Dan past de present perfect. Noem je gisteren of vorige week als afgesloten tijdstip van de gebeurtenis? Kies de past simple.', 'Zoek het onderwerp: <b>have</b> of <b>has</b>?', 'Regelmatig werkwoord: zet er <b>-ed</b> achter.', 'Onregelmatig werkwoord: gebruik de derde vorm.'],
    letop: ['Signaalwoorden: <i lang="en">just, already, ever, never, yet</i>.', 'Noem je een moment in het verleden (<i lang="en">yesterday, last week</i>)? Dan gebruik je de past simple.', 'Kort mag ook: <i lang="en">I\'ve finished, she\'s gone</i>. In de oefeningen typ je de lange vorm.'],
    voorbeelden: [
      { id: 'vb-have', zin: 'I [have] [finished] my homework.', tekst: 'Bij <b>I</b>: <b>have</b>. <i>Finish</i> is regelmatig: <b>finished</b>. Vergelijk dezelfde handeling:<br><span lang="en"><b>I have finished</b> my homework.</span> — resultaat <b>tot nu</b>.<br><span lang="en"><b>I finished</b> my homework yesterday.</span> — één afgesloten moment: gisteren. Kies eerst de betekenis, daarna de vorm.' },
      { id: 'vb-has', zin: 'She [has] [seen] that film.', tekst: 'Bij <b>she</b>: <b>has</b>. <i>See</i> is onregelmatig: <b>seen</b>.' },
      { id: 'vb-have-2', zin: '[Have] you ever [eaten] sushi?', tekst: 'In een vraag staat <b>have</b> vooraan. <i>Eat</i> wordt <b>eaten</b>.' }
    ]
  },
  stappen: [
    { id: 'klik', vorm: 'klik', naam: 'Herkennen', kort: 'Zoek de twee delen van het werkwoord.', vraag: 'Klik <i>have</i> of <i>has</i> en het voltooid deelwoord aan.', hint: 'Zoek <b>have</b> of <b>has</b>. Het voltooid deelwoord staat erachter, soms met een woord ertussen.',
      zinnen: ['I [have] [finished] my homework.||have', 'She [has] [seen] that film.||has', '[Have] you ever [eaten] sushi?||have', 'We [have] [cleaned] the kitchen.||have', 'He [has] [lost] his keys.||has', 'They [have] just [arrived].||have', 'My mum [has] [made] soup.||has', 'I [have] never [been] to Paris.||have', 'The train [has] [left].||has', 'You [have] [done] a great job.||have', '[Has] she [called] you?||has', 'We [have] already [had] lunch.||have', 'Tom [has] [broken] his arm.||has', 'I [have] [bought] a present.||have', 'The dog [has] [eaten] my homework.||has', 'They [have] [visited] the museum.||have', 'It [has] [stopped] raining.||has', '[Have] they [found] the cat?||have', 'She [has] [written] three emails.||has', 'We [have] [washed] the car.||have'] },
    { id: 'kies', vorm: 'kies', naam: 'Kiezen', kort: 'Kies <i>have</i> of <i>has</i>.', vraag: 'Is het <i>have</i> of <i>has</i>?', opties: ['have', 'has'], hint: 'Kijk naar het onderwerp. He, she, it: has.',
      zinnen: ['I ___ finished the book.|have|have', 'She ___ lost her bag.|has|has', 'We ___ seen that film.|have|have', 'He ___ done his homework.|has|has', 'They ___ arrived.|have|have', 'My brother ___ broken a glass.|has|has', 'You ___ made a mistake.|have|have', 'The bus ___ just left.|has|has', 'My friends ___ gone home.|have|have', 'Emma ___ written a story.|has|has', 'I ___ never eaten snails.|have|have', 'It ___ started to rain.|has|has', 'The children ___ cleaned their room.|have|have', 'Dad ___ bought a new car.|has|has', 'Lisa and I ___ been to Rome.|have|have', 'Our teacher ___ given us a test.|has|has', 'You ___ grown a lot.|have|have', 'The cat ___ eaten the fish.|has|has', 'My parents ___ painted the house.|have|have', 'Jack ___ found his phone.|has|has'] },
    { id: 'vul', vorm: 'vul', naam: 'Invullen', kort: 'Typ zelf de present perfect.', vraag: 'Typ de present perfect van het werkwoord tussen haakjes (twee woorden).', hint: 'Eerst have of has. Daarna het voltooid deelwoord: -ed, of de derde vorm.',
      zinnen: ['I ___ (finish) my lunch.|have finished|regelm', 'She ___ (see) the new teacher.|has seen|onr', 'We ___ (clean) the classroom.|have cleaned|regelm', 'He ___ (do) the dishes.|has done|onr', 'They ___ (visit) London.|have visited|regelm', 'My sister ___ (eat) all the grapes.|has eaten|onr', 'You ___ (work) very hard.|have worked|regelm', 'The film ___ (start).|has started|regelm', 'I ___ (lose) my pen.|have lost|onr', 'Tom ___ (make) a poster.|has made|onr', 'We ___ (watch) this film before.|have watched|regelm', 'She ___ (go) to bed.|has gone|onr', 'The boys ___ (play) three matches.|have played|regelm', 'It ___ (stop) snowing.|has stopped|regelm', 'I ___ (buy) the tickets.|have bought|onr', 'My dad ___ (write) a book.|has written|onr', 'They ___ (be) to Spain.|have been|onr', 'Anna ___ (call) her mum.|has called|regelm', 'We ___ (find) a solution.|have found|onr', 'He ___ (break) his phone.|has broken|onr'] }
  ]
};
