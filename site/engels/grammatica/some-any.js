// Lab "some en any". Eigen zinnen (geschreven voor Oefenlab, 2026). Notatie: zie gedeeld/taallab.js.
import HULP from './hulp/some-any.js';

export default {
  hulp: HULP,
  titel: 'some en any',
  regels: {
    some: 'Een gewone zin (bevestigend): gebruik <b>some</b>.',
    neg: 'Een ontkenning (met <i>not</i> of <i>n\'t</i>): gebruik <b>any</b>.',
    vraag: 'Een vraag: gebruik <b>any</b>.'
  },
  uitleg: {
    wat: '<b>Some</b> en <b>any</b> betekenen <i>wat</i>, <i>een paar</i> of <i>enkele</i>. In het Nederlands laat je het woord vaak weg. Welke je kiest, hangt af van de soort zin.',
    tabel: [['gewone zin', '<b>some</b>', 'I have <b>some</b> money.'], ['ontkenning', '<b>any</b>', 'I don\'t have <b>any</b> money.'], ['vraag', '<b>any</b>', 'Do you have <b>any</b> money?']],
    stappen: ['Is de zin een vraag? Kies <b>any</b>.', 'Staat er <i>not</i> of <i>n\'t</i> in? Kies <b>any</b>.', 'Is het een gewone zin? Kies <b>some</b>.'],
    letop: ['Na <i>there isn\'t</i> en <i>there aren\'t</i>: <b>any</b>.', 'Bied je iets aan, dan mag <i>some</i> in een vraag: <i lang="en">Would you like some tea?</i> Dat komt in dit lab niet voor.'],
    voorbeelden: [
      { id: 'vb-some', zin: 'I have [some] apples.', tekst: 'Een gewone zin. Dus <b>some</b>.' },
      { id: 'vb-any', zin: 'We don\'t have [any] milk.', tekst: 'Een ontkenning (don\'t). Dus <b>any</b>.' },
      { id: 'vb-any-2', zin: 'Do you have [any] brothers?', tekst: 'Een vraag. Dus <b>any</b>.' }
    ]
  },
  stappen: [
    { id: 'klik', vorm: 'klik', naam: 'Herkennen', kort: 'Zoek <i>some</i> of <i>any</i>.', vraag: 'Klik <i>some</i> of <i>any</i> aan.', hint: 'Het staat vóór een zelfstandig naamwoord.',
      zinnen: ['I have [some] apples.||some', 'We don\'t have [any] milk.||neg', 'Do you have [any] brothers?||vraag', 'She bought [some] bread.||some', 'There aren\'t [any] chairs.||neg', 'Is there [any] juice?||vraag', 'He needs [some] help.||some', 'I can\'t see [any] birds.||neg', 'Are there [any] shops here?||vraag', 'We saw [some] nice shoes.||some', 'They didn\'t ask [any] questions.||neg', 'Have you got [any] pets?||vraag', 'There is [some] cheese in the fridge.||some', 'She doesn\'t eat [any] meat.||neg', 'Did you take [any] photos?||vraag', 'I want [some] water.||some', 'He hasn\'t got [any] money.||neg', 'Does she have [any] sisters?||vraag', 'My mum made [some] soup.||some', 'There isn\'t [any] sugar.||neg'] },
    { id: 'kies', vorm: 'kies', naam: 'Kiezen', kort: 'Kies <i>some</i> of <i>any</i>.', vraag: 'Is het <i>some</i> of <i>any</i>?', opties: ['some', 'any'], hint: 'Vraag of ontkenning: any. Gewone zin: some.',
      zinnen: ['I have ___ friends in London.|some|some', 'She doesn\'t have ___ pets.|any|neg', 'Do you have ___ questions?|any|vraag', 'We need ___ eggs.|some|some', 'There aren\'t ___ buses today.|any|neg', 'Is there ___ bread?|any|vraag', 'He bought ___ flowers.|some|some', 'I don\'t want ___ soup.|any|neg', 'Are there ___ biscuits left?|any|vraag', 'There are ___ books on the table.|some|some', 'They haven\'t got ___ homework.|any|neg', 'Have you got ___ ideas?|any|vraag', 'She put ___ sugar in her tea.|some|some', 'We didn\'t see ___ animals.|any|neg', 'Did he buy ___ milk?|any|vraag', 'I found ___ old photos.|some|some', 'There isn\'t ___ time.|any|neg', 'Does your town have ___ parks?|any|vraag', 'My dad gave me ___ money.|some|some', 'He can\'t find ___ clean socks.|any|neg'] },
    { id: 'vul', vorm: 'vul', naam: 'Invullen', kort: 'Typ <i>some</i> of <i>any</i>.', vraag: 'Typ <i>some</i> of <i>any</i>.', hint: 'Vraag of ontkenning: any. Gewone zin: some.',
      zinnen: ['We have ___ time.|some|some', 'I don\'t have ___ brothers.|any|neg', 'Is there ___ water?|any|vraag', 'She needs ___ paper.|some|some', 'There aren\'t ___ apples.|any|neg', 'Do they have ___ children?|any|vraag', 'He ate ___ grapes.|some|some', 'We haven\'t got ___ tickets.|any|neg', 'Are there ___ messages for me?|any|vraag', 'I bought ___ new pens.|some|some', 'She didn\'t make ___ mistakes.|any|neg', 'Have we got ___ butter?|any|vraag', 'There is ___ rice in the pan.|some|some', 'They don\'t speak ___ French.|any|neg', 'Did you see ___ dolphins?|any|vraag', 'My friend sent me ___ photos.|some|some', 'There isn\'t ___ snow.|any|neg', 'Does he need ___ help?|any|vraag', 'We planted ___ trees.|some|some', 'I can\'t hear ___ music.|any|neg'] }
  ]
};
