// Lab "Meervoud". Eigen zinnen (geschreven voor Oefenlab, 2026). Notatie: zie gedeeld/taallab.js.
import HULP from './hulp/meervoud.js';

export default {
  hulp: HULP,
  titel: 'Meervoud',
  regels: {
    s: 'Het meervoud krijgt meestal <b>-s</b>: <i lang="en">book → books</i>.',
    es: 'Na <b>-s, -sh, -ch, -x</b> (en vaak -o) komt er <b>-es</b> achter: <i lang="en">box → boxes, bus → buses</i>.',
    ies: 'Medeklinker + <b>y</b> wordt <b>-ies</b>: <i lang="en">baby → babies</i>.',
    ves: 'Bij sommige woorden wordt <b>-f</b> of <b>-fe</b>: <b>-ves</b>: <i lang="en">knife → knives</i>.',
    onr: 'Dit meervoud is <b>onregelmatig</b>. Je leert het uit je hoofd: <i lang="en">man → men, child → children, foot → feet</i>.'
  },
  uitleg: {
    wat: 'Het meervoud maak je in het Engels meestal met <b>-s</b>. Het einde van het woord bepaalt soms een andere spelling. Een paar woorden hebben een heel eigen meervoud.',
    tabel: [['book', 'book<b>s</b>'], ['box', 'box<b>es</b>'], ['baby', 'bab<b>ies</b>'], ['knife', 'kni<b>ves</b>'], ['child', '<b>children</b>'], ['foot', '<b>feet</b>']],
    stappen: ['Kijk naar het einde van het woord.', 'Eindigt het op -s, -sh, -ch of -x? Dan <b>-es</b>.', 'Medeklinker + y? Dan <b>-ies</b>. Eindigt het op -f of -fe? Vaak <b>-ves</b>.', 'Is het woord onregelmatig? Gebruik de eigen vorm. Anders: <b>-s</b>.'],
    letop: ['Klinker + y krijgt gewoon -s: <i lang="en">boy → boys, day → days</i>.', 'Onregelmatig: <i lang="en">man – men, woman – women, tooth – teeth, mouse – mice, person – people</i>.', '<i lang="en">Sheep</i> en <i lang="en">fish</i> blijven gelijk.'],
    voorbeelden: [
      { id: 'vb-books', zin: 'I have two [books].', tekst: '<i>Book</i> + s = <b>books</b>.' },
      { id: 'vb-boxes', zin: 'There are three [boxes] on the table.', tekst: '<i>Box</i> eindigt op -x. Dus <b>boxes</b>.' },
      { id: 'vb-babies', zin: 'The [babies] are sleeping.', tekst: '<i>Baby</i>: medeklinker + y wordt <b>-ies</b>.' },
      { id: 'vb-children', zin: 'The [children] are in the garden.', tekst: '<i>Child</i> is onregelmatig: <b>children</b>.' }
    ]
  },
  stappen: [
    { id: 'klik', vorm: 'klik', naam: 'Herkennen', kort: 'Zoek het woord in het meervoud.', vraag: 'Klik het zelfstandig naamwoord in het meervoud aan.', hint: 'Zoek het woord dat meer dan één persoon, dier of ding aanduidt.',
      zinnen: ['I have two [books].||s', 'There are three [boxes] on the table.||es', 'The [babies] are sleeping.||ies', 'The [children] are in the garden.||onr', 'She has four [cats].||s', 'We need two [knives].||ves', 'My [feet] are cold.||onr', 'The [buses] are late.||es', 'He told three [stories].||ies', 'Two [men] are waiting outside.||onr', 'The [leaves] are yellow.||ves', 'I like these [watches].||es', 'There are many [cities] in France.||ies', 'Brush your [teeth].||onr', 'The [dogs] are barking.||s', 'We saw two [wolves].||ves', 'She washed the [dishes].||es', 'The [women] are talking.||onr', 'I invited my [friends].||s', 'Put it on one of the [shelves].||ves'] },
    { id: 'kies', vorm: 'kies', naam: 'Kiezen', kort: 'Kies het goede meervoud.', vraag: 'Welk meervoud is goed?', hint: 'Kijk naar het einde van het woord. Of is het een onregelmatig woord?',
      zinnen: ['I have three ___.|pens|s|pens,penes', 'There are two ___ in the hall.|boxes|es|boxs,boxes', 'The ___ are crying.|babies|ies|babys,babies', 'Two ___ are playing outside.|children|onr|childs,children', 'We need four ___.|glasses|es|glasss,glasses', 'The ___ are sharp.|knives|ves|knifes,knives', 'My ___ hurt.|feet|onr|foots,feet', 'She visited three ___.|countries|ies|countrys,countries', 'I ate two ___.|sandwiches|es|sandwichs,sandwiches', 'Three ___ are standing there.|men|onr|mans,men', 'The ___ fall in autumn.|leaves|ves|leafs,leaves', 'He has two ___.|sisters|s|sisters,sisteres', 'There are two ___ in the garden.|mice|onr|mouses,mice', 'We went to two ___.|parties|ies|partys,parties', 'The ___ are full.|buses|es|buss,buses', 'I brush my ___ twice a day.|teeth|onr|tooths,teeth', 'There are many ___ in the zoo.|wolves|ves|wolfs,wolves', 'The ___ are in the fridge.|potatoes|es|potatos,potatoes', 'Five ___ are waiting.|people|onr|peoples,people', 'She has two ___.|hobbies|ies|hobbys,hobbies'] },
    { id: 'vul', vorm: 'vul', naam: 'Invullen', kort: 'Typ zelf het meervoud.', vraag: 'Typ het meervoud van het woord tussen haakjes.', hint: 'Meestal -s. Let op -es, -ies en -ves, en op onregelmatige woorden.',
      zinnen: ['I have two ___ (dog).|dogs|s', 'There are three ___ (bus) outside.|buses|es', 'She reads a lot of ___ (story).|stories|ies', 'The ___ (child) are happy.|children|onr', 'We need two ___ (chair).|chairs|s', 'Be careful with the ___ (knife).|knives|ves', 'Two ___ (woman) are singing.|women|onr', 'I bought two ___ (dress).|dresses|es', 'There are many ___ (city) in Spain.|cities|ies', 'My ___ (foot) are wet.|feet|onr', 'He has three ___ (brother).|brothers|s', 'Put the books on the ___ (shelf).|shelves|ves', 'She has two ___ (watch).|watches|es', 'The ___ (lady) are friendly.|ladies|ies', 'The cat caught two ___ (mouse).|mice|onr', 'There are ten ___ (boy) in my class.|boys|s', 'The ___ (leaf) are green.|leaves|ves', 'I need two ___ (tomato).|tomatoes|es', 'Clean your ___ (tooth).|teeth|onr', 'We have two ___ (day) off.|days|s'] }
  ]
};
