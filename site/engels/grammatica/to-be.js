// Lab "to be": am, is, are. Eigen zinnen (geschreven voor Oefenlab, 2026). Zie taallab.js voor de notatie.
import HULP from './hulp/to-be.js';

export default {
  hulp: HULP,
  titel: 'to be: am, is, are',
  regels: {
    i: 'Bij <b>I</b> hoort <b>am</b>.',
    ev: 'Het onderwerp is één persoon of één ding (he, she, it). Dan gebruik je <b>is</b>.',
    mv: 'Bij <b>you</b>, <b>we</b> en <b>they</b>, en bij meer personen of dingen, gebruik je <b>are</b>.'
  },
  uitleg: {
    wat: '<i>To be</i> betekent <b>zijn</b>. In de tegenwoordige tijd heeft het drie vormen: <b>am</b>, <b>is</b> en <b>are</b>. Welke je kiest, hangt af van het onderwerp van de zin.',
    tabel: [['I', '<b>am</b>', 'ik ben'], ['you', '<b>are</b>', 'jij bent / jullie zijn'], ['he, she, it', '<b>is</b>', 'hij, zij, het is'], ['we', '<b>are</b>', 'wij zijn'], ['they', '<b>are</b>', 'zij zijn']],
    stappen: ['Zoek het onderwerp: over wie of wat gaat de zin?', 'Is het <b>I</b>? Kies <b>am</b>.', 'Is het één persoon of ding (he, she, it, my brother, the dog)? Kies <b>is</b>.', 'Is het <b>you</b>, <b>we</b>, <b>they</b> of zijn het er meer (my friends, Tom and Lisa)? Kies <b>are</b>.'],
    letop: ['<b>You</b> krijgt altijd <b>are</b>, ook als je tegen één persoon praat.', 'In een vraag staat de vorm van <i>to be</i> vooraan: <i lang="en">Are you ready?</i>', 'Twee namen samen zijn meervoud: <i lang="en">Tom and Lisa <b>are</b> friends.</i>'],
    voorbeelden: [
      { id: 'vb-am', zin: 'I [am] twelve years old.', tekst: 'Het onderwerp is <b>I</b>. Daar hoort <b>am</b> bij.' },
      { id: 'vb-is', zin: 'My sister [is] at school.', tekst: '<i>My sister</i> is één persoon (she). Dus <b>is</b>.' },
      { id: 'vb-are', zin: 'The dogs [are] in the garden.', tekst: '<i>The dogs</i> zijn er meer (they). Dus <b>are</b>.' },
      { id: 'vb-are-2', zin: '[Are] you hungry?', tekst: 'Een vraag: de vorm van <i>to be</i> staat vooraan. Bij <b>you</b> hoort <b>are</b>.' }
    ]
  },
  stappen: [
    { id: 'klik', vorm: 'klik', naam: 'Herkennen', kort: 'Zoek de vorm van <i>to be</i> in de zin.', vraag: 'Klik de vorm van <i>to be</i> aan.', hint: 'Zoek <b>am</b>, <b>is</b> of <b>are</b>.',
      zinnen: ['I [am] from the Netherlands.|||i', 'She [is] my best friend.|||ev', 'We [are] in the kitchen.|||mv', 'The book [is] on the table.|||ev', 'They [are] very tired today.|||mv', 'My parents [are] at work.|||mv', '[Is] he your brother?|||ev', '[Are] you ready for the test?|||mv', 'I [am] not hungry.|||i', 'It [is] cold outside.|||ev', 'Our teacher [is] very kind.|||ev', 'The shoes [are] under the bed.|||mv', 'You [are] late again.|||mv', 'This pizza [is] delicious.|||ev', 'Emma and I [are] in the same class.|||mv', '[Is] the shop open on Sunday?|||ev', 'My phone [is] in my bag.|||ev', 'The children [are] in the park.|||mv', 'I [am] happy with my new bike.|||i', 'He [is] thirteen years old.|||ev', 'Those apples [are] not fresh.|||mv', '[Are] they from Spain?|||mv', 'The film [is] really funny.|||ev', 'We [are] not at home tonight.|||mv', '[Am] I too early?|||i', 'Her name [is] Sophie.|||ev', 'The windows [are] open.|||mv', 'My little brother [is] afraid of spiders.|||ev', 'You and Noah [are] good at football.|||mv', 'The bus [is] here.|||ev'].map(z => z.replace('|||', '||')) },
    { id: 'kies', vorm: 'kies', naam: 'Kiezen', kort: 'Kies <i>am</i>, <i>is</i> of <i>are</i>.', vraag: 'Welke vorm past in de zin?', opties: ['am', 'is', 'are'], hint: 'Kijk naar het onderwerp: over wie of wat gaat de zin?',
      zinnen: ['I ___ in the garden.|am|i', 'He ___ my neighbour.|is|ev', 'We ___ friends.|are|mv', 'The cat ___ on the sofa.|is|ev', 'You ___ very fast.|are|mv', 'They ___ at the cinema.|are|mv', 'My mother ___ a doctor.|is|ev', 'I ___ twelve years old.|am|i', 'The books ___ in my bag.|are|mv', 'It ___ a sunny day.|is|ev', 'Liam and Zoe ___ in the classroom.|are|mv', 'She ___ good at maths.|is|ev', 'The door ___ closed.|is|ev', 'My friends ___ on holiday.|are|mv', 'I ___ a bit nervous.|am|i', 'This game ___ too difficult.|is|ev', 'You ___ my best friend.|are|mv', 'The teachers ___ in a meeting.|are|mv', 'His bike ___ red.|is|ev', 'We ___ ready to go.|are|mv', 'I ___ not tired.|am|i', 'The milk ___ in the fridge.|is|ev', 'Those boys ___ very loud.|are|mv', 'Your sister ___ very clever.|is|ev', 'My grandparents ___ from Ireland.|are|mv', 'I ___ in class 2B.|am|i', 'The weather ___ nice today.|is|ev', 'The keys ___ on the table.|are|mv', 'Mr Brown ___ our English teacher.|is|ev', 'You and I ___ a good team.|are|mv'] },
    { id: 'vul', vorm: 'vul', naam: 'Invullen', kort: 'Typ zelf de goede vorm.', vraag: 'Typ de goede vorm van <i>to be</i>.', hint: 'Kijk naar het onderwerp. Kies daarna uit am, is en are.',
      zinnen: ['I ___ at home.|am|i', 'She ___ in the library.|is|ev', 'They ___ my cousins.|are|mv', 'The dog ___ hungry.|is|ev', 'We ___ late for school.|are|mv', 'You ___ a good singer.|are|mv', 'My brother ___ fifteen.|is|ev', 'I ___ sorry.|am|i', 'The trousers ___ too long.|are|mv', 'It ___ six o\'clock.|is|ev', 'Mia and her sister ___ twins.|are|mv', 'The lesson ___ boring.|is|ev', 'I ___ not afraid of dogs.|am|i', 'The students ___ quiet.|are|mv', 'Your bag ___ very heavy.|is|ev', 'We ___ not in the same team.|are|mv', '___ you from London?|are|mv', '___ she your sister?|is|ev', '___ I on the list?|am|i', '___ the shops open today?|are|mv', '___ it your birthday today?|is|ev', 'The water ___ too cold.|is|ev', 'My hands ___ dirty.|are|mv', 'I ___ in the school band.|am|i', 'The girl with the red jacket ___ new.|is|ev', 'The people in this town ___ friendly.|are|mv', 'This ___ my desk.|is|ev', 'These ___ my pencils.|are|mv', 'Ben ___ not at school today.|is|ev', 'You ___ right.|are|mv'] }
  ]
};
