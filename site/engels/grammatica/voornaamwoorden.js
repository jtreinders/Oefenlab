// Lab "Persoonlijke en bezittelijke voornaamwoorden". Eigen zinnen (geschreven voor Oefenlab, 2026). Notatie: zie gedeeld/taallab.js.
import HULP from './hulp/voornaamwoorden.js';

export default {
  hulp: HULP,
  titel: 'Voornaamwoorden: I, me, my …',
  regels: {
    ond: 'Het voornaamwoord is het <b>onderwerp</b> (wie doet het?): <b>I, you, he, she, it, we, they</b>.',
    lv: 'Het voornaamwoord staat <b>achter een werkwoord of voorzetsel</b>: <b>me, you, him, her, it, us, them</b>.',
    bez: 'Het voornaamwoord zegt <b>van wie</b> iets is en staat vóór een zelfstandig naamwoord: <b>my, your, his, her, its, our, their</b>.'
  },
  uitleg: {
    wat: 'Voor elke persoon heeft het Engels drie vormen. Welke je nodig hebt, hangt af van de plaats in de zin: als onderwerp, na een werkwoord of voorzetsel, of om bezit aan te geven.',
    tabel: [['ik', '<b>I</b>', '<b>me</b>', '<b>my</b>'], ['jij / jullie', '<b>you</b>', '<b>you</b>', '<b>your</b>'], ['hij', '<b>he</b>', '<b>him</b>', '<b>his</b>'], ['zij (ev.)', '<b>she</b>', '<b>her</b>', '<b>her</b>'], ['het', '<b>it</b>', '<b>it</b>', '<b>its</b>'], ['wij', '<b>we</b>', '<b>us</b>', '<b>our</b>'], ['zij (mv.)', '<b>they</b>', '<b>them</b>', '<b>their</b>']],
    stappen: ['Doet de persoon iets (onderwerp)? Kies de eerste vorm: I, he, she, we, they.', 'Staat het achter een werkwoord of voorzetsel? Kies de tweede vorm: me, him, her, us, them.', 'Staat het vóór een zelfstandig naamwoord en zegt het van wie iets is? Kies de derde vorm: my, his, her, our, their.'],
    letop: ['<b>I</b> schrijf je altijd met een hoofdletter.', '<i>Its</i> (bezit) heeft geen apostrof. <i>It\'s</i> betekent <i>it is</i>.', '<i>Their</i> (hun), <i>there</i> (daar) en <i>they\'re</i> (zij zijn) klinken bijna hetzelfde.'],
    voorbeelden: [
      { id: 'vb-she', zin: '[She] lives in London.', tekst: '<i>She</i> is het onderwerp: zij doet het.' },
      { id: 'vb-him', zin: 'I see [him] every day.', tekst: 'Achter het werkwoord <i>see</i>: <b>him</b>.' },
      { id: 'vb-my', zin: 'This is [my] bike.', tekst: 'Vóór <i>bike</i>, het zegt van wie: <b>my</b>.' }
    ]
  },
  stappen: [
    { id: 'klik', vorm: 'klik', naam: 'Herkennen', kort: 'Zoek het voornaamwoord tussen de namen.', vraag: 'Klik het voornaamwoord aan.', hint: 'Zoek een woord als <b>he, him, his, they, them, their</b>.',
      zinnen: ['[She] lives in London.||ond', 'Tom sees [him] every day.||lv', 'This is [my] bike.||bez', '[They] play football on Saturday.||ond', 'Emma likes [them] a lot.||lv', 'Where is [your] bag?||bez', '[We] are late.||ond', 'The teacher helps [us] with maths.||lv', 'Tom and Lisa love [their] dog.||bez', '[He] has a new phone.||ond', 'Can Anna come with [me] tomorrow?||lv', 'The cat is eating [its] food.||bez', '[I] like pizza.||ond', 'Mum is calling [her] now.||lv', 'Sam forgot [his] keys.||bez', '[It] is very cold today.||ond', 'Jack gave [her] a present.||lv', 'This is [our] classroom.||bez', '[You] are a good friend.||ond', 'Lisa met [him] at school.||lv'] },
    { id: 'kies', vorm: 'kies', naam: 'Kiezen', kort: 'Kies de goede vorm.', vraag: 'Welke vorm past in de zin?', hint: 'Onderwerp, achter een werkwoord of voorzetsel, of bezit?',
      zinnen: ['___ is my best friend.|He|ond|He,Him,His', 'I know ___ very well.|him|lv|he,him,his', 'That is ___ jacket.|his|bez|he,him,his', '___ live next to the school.|They|ond|They,Them,Their', 'We often see ___ in the park.|them|lv|they,them,their', 'I like ___ house.|their|bez|they,them,their', '___ is a doctor.|She|ond|She,Her', 'Give the book to ___.|me|lv|I,me,my', 'Is this ___ pen?|your|bez|you,your', '___ are going to the cinema.|We|ond|We,Us,Our', 'Come and sit with ___.|us|lv|we,us,our', 'This is ___ teacher, Mr Brown.|our|bez|we,us,our', '___ have a little brother.|I|ond|I,Me,My', 'Can you help ___ with my homework?|me|lv|I,me,my', '___ sister is twelve.|My|bez|I,Me,My', 'Look at ___! She is dancing.|her|lv|she,her', '___ name is Sophie.|Her|bez|She,Her', 'The dog is wagging ___ tail.|its|bez|it,its', 'I gave ___ my old bike.|him|lv|he,him,his', '___ are very kind.|They|ond|They,Them,Their'] },
    { id: 'vul', vorm: 'vul', naam: 'Invullen', kort: 'Typ zelf het goede voornaamwoord.', vraag: 'Typ het goede voornaamwoord. Het Nederlandse woord staat tussen haakjes.', hint: 'Onderwerp: I, he, she, we, they. Na werkwoord of voorzetsel: me, him, her, us, them. Bezit: my, his, her, our, their.',
      zinnen: ['___ plays the guitar. (hij)|he|ond', 'I see ___ every morning. (hem)|him|lv', 'This is ___ room. (zijn)|his|bez', '___ are in the garden. (zij, meervoud)|they|ond', 'Tell ___ the truth. (hun)|them|lv', '___ car is red. (hun)|their|bez', '___ likes chocolate. (zij, enkelvoud)|she|ond', 'I am waiting for ___. (haar)|her|lv', '___ brother is tall. (haar)|her|bez', '___ have a test today. (wij)|we|ond', 'The teacher gave ___ a book. (ons)|us|lv', '___ school is big. (onze)|our|bez', '___ am twelve years old. (ik)|I|ond', 'Please call ___ tonight. (mij)|me|lv', '___ dog is called Max. (mijn)|my|bez', '___ are my friend. (jij)|you|ond', 'Is this ___ coat? (jouw)|your|bez', '___ is on the table. (het)|it|ond', 'The bird is in ___ nest. (zijn, van een dier)|its|bez', 'We play with ___ after school. (hen)|them|lv'] }
  ]
};
