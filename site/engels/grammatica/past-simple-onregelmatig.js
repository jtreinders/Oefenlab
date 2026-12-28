// Lab "Past simple: onregelmatige werkwoorden". Eigen zinnen (geschreven voor Oefenlab, 2026). Notatie: zie gedeeld/taallab.js.
import HULP from './hulp/past-simple-onregelmatig.js';

export default {
  hulp: HULP,
  titel: 'Past simple: onregelmatige werkwoorden',
  regels: { onr: 'Dit werkwoord is <b>onregelmatig</b>. Het krijgt geen -ed: de verleden tijd is een eigen vorm die je uit je hoofd leert. De vorm is voor alle personen gelijk.' },
  uitleg: {
    wat: 'Veel gewone Engelse werkwoorden zijn <b>onregelmatig</b>. Ze krijgen in de verleden tijd geen -ed, maar een eigen vorm: <i lang="en">go → went, see → saw</i>. Die vormen leer je uit je hoofd.',
    tabel: [['go', '<b>went</b>', 'see', '<b>saw</b>'], ['have', '<b>had</b>', 'eat', '<b>ate</b>'], ['come', '<b>came</b>', 'take', '<b>took</b>'], ['buy', '<b>bought</b>', 'make', '<b>made</b>'], ['get', '<b>got</b>', 'give', '<b>gave</b>'], ['write', '<b>wrote</b>', 'find', '<b>found</b>']],
    stappen: ['Kijk of het werkwoord onregelmatig is.', 'Zo ja: gebruik de eigen vorm van de verleden tijd.', 'De vorm is gelijk voor I, you, he, she, it, we en they.'],
    letop: ['Geen -ed erachter: <i lang="en">went</i>, dus niet <i lang="en">wented</i>.', '<i lang="en">Read</i> schrijf je hetzelfde, maar je spreekt het uit als "red".', 'In een vraag of ontkenning met <i>did</i> gebruik je weer het hele werkwoord: <i lang="en">Did you go?</i>'],
    voorbeelden: [
      { id: 'vb-went', zin: 'We [went] to the beach.', tekst: '<i>Go</i> is onregelmatig. De verleden tijd is <b>went</b>.' },
      { id: 'vb-saw', zin: 'She [saw] a good film.', tekst: '<i>See</i> wordt <b>saw</b>.' },
      { id: 'vb-bought', zin: 'I [bought] new shoes.', tekst: '<i>Buy</i> wordt <b>bought</b>.' }
    ]
  },
  stappen: [
    { id: 'klik', vorm: 'klik', naam: 'Herkennen', kort: 'Zoek het werkwoord in de verleden tijd.', vraag: 'Klik het werkwoord in de verleden tijd aan.', hint: 'Het werkwoord zegt wat iemand deed. Het eindigt hier niet op -ed.',
      zinnen: ['We [went] to the beach.||onr', 'She [saw] a good film.||onr', 'I [bought] new shoes.||onr', 'He [ate] two sandwiches.||onr', 'They [came] home late.||onr', 'My mum [made] a cake.||onr', 'We [had] a great time.||onr', 'You [took] my pen.||onr', 'The teacher [gave] us homework.||onr', 'I [wrote] a letter.||onr', 'She [found] her keys.||onr', 'He [ran] to the bus.||onr', 'They [drank] all the juice.||onr', 'I [slept] very well.||onr', 'We [met] him at the station.||onr', 'Dad [told] a funny story.||onr', 'She [wore] a red dress.||onr', 'Our team [won] the match.||onr', 'I [lost] my phone.||onr', 'The lesson [began] at nine.||onr'] },
    { id: 'kies', vorm: 'kies', naam: 'Kiezen', kort: 'Kies de goede verleden tijd.', vraag: 'Welke vorm is de verleden tijd?', hint: 'Onregelmatige werkwoorden krijgen geen -ed.',
      zinnen: ['Yesterday we ___ to school by bus.|went|onr|wented,went', 'I ___ a great film last night.|saw|onr|seed,saw', 'She ___ a new bike.|bought|onr|buyed,bought', 'He ___ an apple.|ate|onr|eated,ate', 'They ___ to my party.|came|onr|comed,came', 'We ___ pancakes.|made|onr|maked,made', 'I ___ a headache yesterday.|had|onr|haved,had', 'She ___ the bus.|took|onr|taked,took', 'My aunt ___ me a book.|gave|onr|gived,gave', 'He ___ his name on the board.|wrote|onr|writed,wrote', 'We ___ a wallet in the street.|found|onr|finded,found', 'The dog ___ away.|ran|onr|runned,ran', 'I ___ a glass of milk.|drank|onr|drinked,drank', 'They ___ in a tent.|slept|onr|sleeped,slept', 'She ___ the answer.|knew|onr|knowed,knew', 'He ___ his friends in the park.|met|onr|meeted,met', 'We ___ the house at seven.|left|onr|leaved,left', 'The teacher ___ very fast.|spoke|onr|speaked,spoke', 'I ___ in the sea.|swam|onr|swimmed,swam', 'They ___ on the sofa.|sat|onr|sitted,sat'] },
    { id: 'vul', vorm: 'vul', naam: 'Invullen', kort: 'Typ zelf de verleden tijd.', vraag: 'Typ de past simple van het werkwoord tussen haakjes.', hint: 'Het werkwoord is onregelmatig: geen -ed. De vormen staan in de tabel bij Uitleg.',
      zinnen: ['We ___ (go) to London last year.|went|onr', 'I ___ (see) your brother yesterday.|saw|onr', 'She ___ (buy) a present.|bought|onr', 'He ___ (eat) all the biscuits.|ate|onr', 'They ___ (come) by train.|came|onr', 'My dad ___ (make) dinner.|made|onr', 'We ___ (have) a test on Monday.|had|onr', 'You ___ (take) the wrong bag.|took|onr', 'She ___ (give) me a sweet.|gave|onr', 'I ___ (write) a long email.|wrote|onr', 'He ___ (find) ten euros.|found|onr', 'The children ___ (run) to the door.|ran|onr', 'We ___ (drink) hot chocolate.|drank|onr', 'I ___ (sleep) until ten.|slept|onr', 'She ___ (know) the way.|knew|onr', 'They ___ (meet) at school.|met|onr', 'He ___ (say) hello.|said|onr', 'I ___ (do) my homework.|did|onr', 'We ___ (get) a new teacher.|got|onr', 'She ___ (read) the whole book.|read|onr'] }
  ]
};
