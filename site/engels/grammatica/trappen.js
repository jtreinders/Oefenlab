// Lab "Trappen van vergelijking". Eigen zinnen (geschreven voor Oefenlab, 2026). Notatie: zie gedeeld/taallab.js.
import HULP from './hulp/trappen.js';

export default {
  hulp: HULP,
  titel: 'Trappen van vergelijking',
  regels: {
    er: 'Kort woord, vergrotende trap: <b>-er</b> (+ than): <i lang="en">tall → taller</i>. Let op: <i lang="en">big → bigger, happy → happier, nice → nicer</i>.',
    est: 'Kort woord, overtreffende trap: <b>the … -est</b>: <i lang="en">tall → the tallest</i>. Let op: <i lang="en">big → biggest, happy → happiest</i>.',
    more: 'Lang woord (twee of meer lettergrepen, niet op -y), vergrotende trap: <b>more</b> + woord: <i lang="en">more expensive</i>.',
    most: 'Lang woord, overtreffende trap: <b>the most</b> + woord: <i lang="en">the most expensive</i>.',
    onr: 'Onregelmatig: <i lang="en">good – <b>better</b> – <b>best</b></i> en <i lang="en">bad – <b>worse</b> – <b>worst</b></i>.'
  },
  uitleg: {
    wat: 'Met de trappen van vergelijking vergelijk je dingen. De <b>vergrotende trap</b> (groter) gebruik je met <i>than</i>. De <b>overtreffende trap</b> (grootst) gebruik je met <i>the</i>.',
    tabel: [['kort woord', 'tall', 'tall<b>er</b>', 'the tall<b>est</b>'], ['eindigt op -y', 'happy', 'happ<b>ier</b>', 'the happ<b>iest</b>'], ['lang woord', 'expensive', '<b>more</b> expensive', 'the <b>most</b> expensive'], ['onregelmatig', 'good', '<b>better</b>', 'the <b>best</b>'], ['onregelmatig', 'bad', '<b>worse</b>', 'the <b>worst</b>']],
    stappen: ['Vergelijk je twee dingen (met <i>than</i>)? Vergrotende trap.', 'Is iets het meest van allemaal (met <i>the</i>)? Overtreffende trap.', 'Kort woord: <b>-er</b> of <b>-est</b>. Lang woord: <b>more</b> of <b>most</b>.'],
    letop: ['Korte klank: de medeklinker verdubbelt: <i lang="en">big → bigger, hot → hotter</i>.', 'Een -y wordt -i: <i lang="en">easy → easier → easiest</i>.', 'Nooit allebei: <i lang="en">more taller</i> is fout.'],
    voorbeelden: [
      { id: 'vb-taller', zin: 'Tom is [taller] than Ben.', tekst: '<i>Tall</i> is kort. Twee personen vergelijken: <b>taller</b>.' },
      { id: 'vb-most', zin: 'This is the [most] [expensive] phone.', tekst: '<i>Expensive</i> is lang. Het meest van allemaal: <b>the most expensive</b>.' },
      { id: 'vb-better', zin: 'Your idea is [better] than mine.', tekst: '<i>Good</i> is onregelmatig: <b>better</b>.' }
    ]
  },
  stappen: [
    { id: 'klik', vorm: 'klik', naam: 'Herkennen', kort: 'Zoek de trap van vergelijking.', vraag: 'Klik de vergrotende of overtreffende trap aan (dat kunnen twee woorden zijn).', hint: 'Zoek een woord op <b>-er</b> of <b>-est</b>, of <b>more/most</b> met het woord erachter.',
      zinnen: ['Tom is [taller] than Ben.||er', 'This is the [most] [expensive] phone.||most', 'Your idea is [better] than mine.||onr', 'She is the [fastest] girl in class.||est', 'This book is [more] [interesting] than that one.||more', 'Today is [colder] than yesterday.||er', 'It was the [worst] film of the year.||onr', 'My bag is [heavier] than yours.||er', 'He is the [tallest] boy in the team.||est', 'Maths is [more] [difficult] than English.||more', 'This is the [best] pizza in town.||onr', 'An elephant is [bigger] than a horse.||er', 'She is the [most] [popular] singer.||most', 'The weather is [worse] today.||onr', 'This is the [easiest] question.||est', 'A car is [more] [expensive] than a bike.||more', 'My brother is [older] than me.||er', 'It is the [longest] river in Europe.||est', 'This game is [more] [exciting] than chess.||more', 'That was the [most] [beautiful] day.||most'] },
    { id: 'kies', vorm: 'kies', naam: 'Kiezen', kort: 'Kies de goede vorm.', vraag: 'Welke vorm is goed?', hint: 'Kort woord: -er of -est. Lang woord: more of most. Of is het good of bad?',
      zinnen: ['A plane is ___ than a train.|faster|er|faster,more fast', 'This is the ___ building in the city.|tallest|est|tallest,most tall', 'This film is ___ than the book.|more interesting|more|interestinger,more interesting', 'She is the ___ player in the team.|best|onr|goodest,best', 'My room is ___ than yours.|smaller|er|smaller,more small', 'It is the ___ day of the year.|hottest|est|hottest,most hot', 'French is ___ than German for me.|more difficult|more|difficulter,more difficult', 'This is the ___ song on the album.|most beautiful|most|beautifulest,most beautiful', 'His marks are ___ than mine.|worse|onr|badder,worse', 'A mouse is ___ than a cat.|smaller|er|smaller,more small', 'This test is ___ than the last one.|easier|er|easier,more easy', 'That was the ___ holiday ever.|most exciting|most|excitingest,most exciting', 'My sister is ___ than me.|younger|er|younger,more young', 'It is the ___ shop in town.|cheapest|est|cheapest,most cheap', 'Gold is ___ than silver.|more expensive|more|expensiver,more expensive', 'This is the ___ idea you have had.|worst|onr|baddest,worst', 'Your dog is ___ than mine.|bigger|er|bigger,more big', 'She is the ___ person I know.|happiest|est|happiest,most happy', 'The red sofa is ___ than the blue one.|more comfortable|more|comfortabler,more comfortable', 'I feel ___ today.|better|onr|gooder,better'] },
    { id: 'vul', vorm: 'vul', naam: 'Invullen', kort: 'Typ zelf de goede vorm.', vraag: 'Typ de goede trap van het woord tussen haakjes.', hint: 'Met than: vergrotende trap. Met the: overtreffende trap.',
      zinnen: ['Tom is ___ (tall) than his dad.|taller|er', 'This is the ___ (old) house in the street.|oldest|est', 'Maths is ___ (difficult) than art.|more difficult|more', 'It is the ___ (expensive) car in the shop.|most expensive|most', 'Your bike is ___ (good) than mine.|better|onr', 'A lion is ___ (strong) than a dog.|stronger|er', 'She is the ___ (young) girl in class.|youngest|est', 'This game is ___ (boring) than the other one.|more boring|more', 'That was the ___ (bad) day of my life.|worst|onr', 'Today is ___ (hot) than yesterday.|hotter|er', 'It is the ___ (big) city in the country.|biggest|est', 'The film was ___ (exciting) than the book.|more exciting|more', 'He is the ___ (famous) actor in the world.|most famous|most', 'My cold is ___ (bad) than yesterday.|worse|onr', 'This exercise is ___ (easy) than the last one.|easier|er', 'She is the ___ (nice) teacher at school.|nicest|est', 'A tablet is ___ (useful) than a phone for reading.|more useful|more', 'This is the ___ (good) day of the week.|best|onr', 'The blue bag is ___ (cheap) than the red one.|cheaper|er', 'It is the ___ (funny) joke I know.|funniest|est'] }
  ]
};
