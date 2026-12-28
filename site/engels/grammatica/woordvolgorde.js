// Lab "Woordvolgorde". Eigen zinnen (geschreven voor Oefenlab, 2026). Notatie: zie gedeeld/taallab.js.
import HULP from './hulp/woordvolgorde.js';

export default {
  hulp: HULP,
  titel: 'Woordvolgorde',
  regels: {
    svo: 'De vaste volgorde is: <b>onderwerp – werkwoord – rest</b>. Het onderwerp staat vóór het werkwoord.',
    freq: 'Een woord als <i>always, often, usually, sometimes, never</i> staat <b>vóór het werkwoord</b>, maar <b>achter am, is en are</b>.',
    pt: '<b>Plaats</b> komt vóór <b>tijd</b>: eerst waar, dan wanneer.'
  },
  uitleg: {
    wat: 'In een Engelse zin ligt de volgorde vaster dan in het Nederlands. Eerst het <b>onderwerp</b>, dan het <b>werkwoord</b>, dan de rest. Aan het einde komt eerst de <b>plaats</b> en daarna de <b>tijd</b>.',
    tabel: [['onderwerp', 'werkwoord', 'rest', 'plaats', 'tijd'], ['We', 'play', 'football', 'in the park', 'on Saturday.'], ['She', '<b>often</b> reads', 'a book', 'in bed', 'at night.'], ['He', 'is <b>always</b>', 'late', '', '']],
    stappen: ['Begin met het onderwerp: wie of wat?', 'Zet het werkwoord erachter.', 'Zet woorden als always en never vóór het werkwoord (maar achter am, is, are).', 'Sluit af met de plaats en daarna de tijd.'],
    letop: ['Anders dan in het Nederlands: <i lang="en">Tomorrow <b>I go</b></i>, niet <i>Tomorrow go I</i>.', '<i lang="en">I often play</i>, maar <i lang="en">I am often tired</i>.', 'Plaats vóór tijd: <i lang="en">at school on Monday</i>.'],
    voorbeelden: [
      { id: 'vb-often', zin: 'She [often] plays tennis.', tekst: '<i>Often</i> staat vóór het werkwoord <i>plays</i>.' },
      { id: 'vb-always', zin: 'He is [always] late.', tekst: 'Bij <i>is</i> staat <i>always</i> erachter.' },
      { id: 'vb-zin', zin: 'We play football in the park on Saturday.', tekst: 'Onderwerp – werkwoord – rest – plaats – tijd.' }
    ]
  },
  stappen: [
    { id: 'klik', vorm: 'klik', naam: 'Herkennen', kort: 'Zoek het woord dat zegt hoe vaak.', vraag: 'Klik het woord aan dat zegt hoe vaak iets gebeurt.', hint: 'Zoek <b>always, often, usually, sometimes</b> of <b>never</b>.',
      zinnen: ['She [often] plays tennis.||freq', 'He is [always] late.||freq', 'We [never] eat meat.||freq', 'I [usually] walk to school.||freq', 'They are [often] tired.||freq', 'My dad [sometimes] cooks dinner.||freq', 'You are [never] on time.||freq', 'The bus [always] comes at eight.||freq', 'I am [usually] hungry after school.||freq', 'She [sometimes] forgets her keys.||freq', 'We [often] go to the beach.||freq', 'It is [always] cold in January.||freq', 'Tom [never] does his homework.||freq', 'My parents [usually] get up early.||freq', 'The shop is [sometimes] closed.||freq', 'I [always] brush my teeth.||freq', 'They [never] watch TV.||freq', 'She is [often] in the library.||freq', 'We [sometimes] play chess.||freq', 'He [usually] takes the train.||freq'] },
    { id: 'orden1', vorm: 'orden', naam: 'Korte zinnen', kort: 'Zet de woorden van een korte zin in de goede volgorde.', vraag: 'Zet de woorden in de goede volgorde.', hint: 'Begin met het onderwerp (het woord met de hoofdletter). Daarna het werkwoord.',
      zinnen: ['She often plays tennis.||freq', 'He is always late.||freq', 'We never eat fish.||freq', 'I like chocolate ice~cream.||svo', 'My brother plays the~guitar.||svo', 'They are often tired.||freq', 'The dog eats my~shoes.||svo', 'I usually walk to~school.||freq', 'Tom reads comic~books.||svo', 'You are never at~home.||freq', 'We sometimes go swimming.||freq', 'My mum drives a~red~car.||svo', 'She is usually very~happy.||freq', 'The children love their~teacher.||svo', 'He always forgets his~bag.||freq', 'I am sometimes late.||freq', 'Our cat catches mice.||svo', 'They never play outside.||freq', 'Lisa speaks three~languages.||svo', 'We often visit our~grandma.||freq'] },
    { id: 'orden2', vorm: 'orden', naam: 'Lange zinnen', kort: 'Zet een langere zin in de goede volgorde: plaats vóór tijd.', vraag: 'Zet de woorden in de goede volgorde.', hint: 'Onderwerp – werkwoord – rest. Aan het einde: eerst de plaats, dan de tijd.',
      zinnen: ['We play football in~the~park on~Saturday.||pt', 'She reads a~book in~bed at~night.||pt', 'I meet my~friends at~school every~day.||pt', 'They eat lunch in~the~kitchen at~twelve.||pt', 'He does his~homework in~his~room after~dinner.||pt', 'We watch a~film at~home on~Friday.||pt', 'My dad works in~London on~Monday.||pt', 'The children play games in~the~garden after~school.||pt', 'I often ride my~bike to~school in~summer.||pt', 'She always drinks tea in~the~kitchen in~the~morning.||pt', 'Tom plays the~piano at~school on~Tuesday.||pt', 'We have a~picnic in~the~park on~Sunday.||pt', 'They go swimming in~the~sea every~summer.||pt', 'I buy bread at~the~bakery every~morning.||pt', 'My sister does yoga in~her~room before~breakfast.||pt', 'He never eats sweets in~class during~lessons.||pt', 'We visit our~grandparents in~Leeds at~Christmas.||pt', 'The band plays music in~the~hall on~Thursday.||pt', 'I usually study English in~the~library after~lunch.||pt', 'She meets her~coach at~the~club at~five.||pt'] }
  ]
};
