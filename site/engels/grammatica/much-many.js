// Lab "much en many". Eigen zinnen (geschreven voor Oefenlab, 2026). Notatie: zie gedeeld/taallab.js.
import HULP from './hulp/much-many.js';

export default {
  hulp: HULP,
  titel: 'much en many',
  regels: {
    many: 'Het zelfstandig naamwoord kun je <b>tellen</b> en het staat in het meervoud. Gebruik <b>many</b>: <i lang="en">many books</i>.',
    much: 'Het zelfstandig naamwoord kun je <b>niet tellen</b> (water, geld, tijd). Gebruik <b>much</b>: <i lang="en">much water</i>.'
  },
  uitleg: {
    wat: '<b>Much</b> en <b>many</b> betekenen allebei <b>veel</b>. <b>Many</b> gebruik je bij dingen die je kunt tellen. <b>Much</b> gebruik je bij dingen die je niet kunt tellen. Je ziet ze vooral in vragen en ontkenningen.',
    tabel: [['telbaar (meervoud)', '<b>many</b>', 'many books, many friends, many cars'], ['niet telbaar', '<b>much</b>', 'much water, much money, much time']],
    stappen: ['Zoek het zelfstandig naamwoord achter much of many.', 'Kun je het tellen (één boek, twee boeken)? Kies <b>many</b>.', 'Kun je het niet tellen (water, geld)? Kies <b>much</b>.'],
    letop: ['Niet telbaar zijn onder andere: <i lang="en">water, milk, money, time, homework, bread, sugar, rain, music, information</i>.', 'Een niet-telbaar woord heeft geen meervoud: <i lang="en">much homework</i>, niet <i>many homeworks</i>.', '<i lang="en">How much?</i> vraagt naar een hoeveelheid of prijs. <i lang="en">How many?</i> vraagt naar een aantal.'],
    voorbeelden: [
      { id: 'vb-books', zin: 'How many [books] do you have?', tekst: '<i>Books</i> kun je tellen. Dus <b>many</b>.' },
      { id: 'vb-time', zin: 'We don\'t have much [time].', tekst: '<i>Time</i> kun je niet tellen. Dus <b>much</b>.' },
      { id: 'vb-people', zin: 'There aren\'t many [people] here.', tekst: '<i>People</i> kun je tellen. Dus <b>many</b>.' }
    ]
  },
  stappen: [
    { id: 'klik', vorm: 'klik', naam: 'Herkennen', kort: 'Welk woord bepaalt of het <i>much</i> of <i>many</i> is?', vraag: 'Klik het zelfstandig naamwoord aan waar <i>much</i> of <i>many</i> bij hoort.', hint: 'Het staat direct achter <b>much</b> of <b>many</b>.',
      zinnen: ['How many [books] do you have?||many', 'We don\'t have much [time].||much', 'There aren\'t many [people] here.||many', 'How much [money] do you need?||much', 'She doesn\'t have many [friends].||many', 'I don\'t drink much [water].||much', 'How many [brothers] have you got?||many', 'There isn\'t much [milk] left.||much', 'He didn\'t make many [mistakes].||many', 'We haven\'t got much [homework].||much', 'How many [days] are you staying?||many', 'Is there much [sugar] in it?||much', 'Not many [students] passed the test.||many', 'They don\'t eat much [bread].||much', 'How many [apples] do we need?||many', 'There wasn\'t much [rain] last week.||much', 'Are there many [shops] in your town?||many', 'I don\'t listen to much [music].||much', 'She took many [photos].||many', 'We didn\'t get much [information].||much'] },
    { id: 'kies', vorm: 'kies', naam: 'Kiezen', kort: 'Kies <i>much</i> of <i>many</i>.', vraag: 'Is het <i>much</i> of <i>many</i>?', opties: ['much', 'many'], hint: 'Kun je het woord achter het streepje tellen?',
      zinnen: ['How ___ sisters do you have?|many|many', 'I don\'t have ___ money.|much|much', 'There aren\'t ___ cars in the street.|many|many', 'How ___ time do we have?|much|much', 'She doesn\'t read ___ books.|many|many', 'We don\'t drink ___ tea.|much|much', 'How ___ students are in your class?|many|many', 'There isn\'t ___ juice left.|much|much', 'He doesn\'t have ___ hobbies.|many|many', 'Do you get ___ homework?|much|much', 'How ___ eggs do you want?|many|many', 'There isn\'t ___ snow this year.|much|much', 'I haven\'t seen ___ films this month.|many|many', 'Don\'t put too ___ salt in the soup.|much|much', 'Are there ___ animals in the park?|many|many', 'How ___ bread is there?|much|much', 'We didn\'t take ___ bags.|many|many', 'She doesn\'t eat ___ cheese.|much|much', 'How ___ countries have you visited?|many|many', 'There wasn\'t ___ traffic today.|much|much'] },
    { id: 'vul', vorm: 'vul', naam: 'Invullen', kort: 'Typ <i>much</i> of <i>many</i>.', vraag: 'Typ <i>much</i> of <i>many</i>.', hint: 'Telbaar: many. Niet telbaar: much.',
      zinnen: ['How ___ friends are coming?|many|many', 'We haven\'t got ___ time.|much|much', 'There aren\'t ___ trees here.|many|many', 'How ___ water do you drink?|much|much', 'He doesn\'t know ___ people.|many|many', 'I don\'t eat ___ meat.|much|much', 'How ___ lessons do you have today?|many|many', 'Is there ___ milk in the fridge?|much|much', 'She didn\'t ask ___ questions.|many|many', 'They don\'t have ___ money.|much|much', 'How ___ chairs do we need?|many|many', 'There isn\'t ___ light in this room.|much|much', 'I don\'t have ___ games.|many|many', 'We didn\'t have ___ rain in July.|much|much', 'How ___ pages has this book got?|many|many', 'He doesn\'t do ___ sport.|much|much', 'Are there ___ beaches in Wales?|many|many', 'How ___ sugar do you take?|much|much', 'There weren\'t ___ visitors.|many|many', 'I can\'t find ___ information.|much|much'] }
  ]
};
