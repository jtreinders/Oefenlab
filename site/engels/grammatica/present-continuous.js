// Lab "Present continuous". Eigen zinnen (geschreven voor Oefenlab, 2026). Notatie: zie gedeeld/taallab.js.
import HULP from './hulp/present-continuous.js';

export default {
  hulp: HULP,
  titel: 'Present continuous: am/is/are + -ing',
  regels: {
    ing: 'Gebruik <b>am</b>, <b>is</b> of <b>are</b> en zet <b>-ing</b> achter het werkwoord: <i lang="en">play → playing</i>.',
    e: 'Eindigt het werkwoord op een <b>-e</b>? Die valt weg voor -ing: <i lang="en">make → making</i>.',
    dubbel: 'Kort werkwoord met één klinker en één medeklinker aan het eind? Dan verdubbelt de medeklinker: <i lang="en">run → running</i>.'
  },
  uitleg: {
    wat: 'De <b>present continuous</b> gebruik je voor iets dat <b>nu bezig</b> is. Je maakt hem met <b>am</b>, <b>is</b> of <b>are</b> en het werkwoord met <b>-ing</b>.',
    tabel: [['I', '<b>am</b> play<b>ing</b>'], ['he, she, it', '<b>is</b> play<b>ing</b>'], ['you, we, they', '<b>are</b> play<b>ing</b>'], ['make', 'mak<b>ing</b>'], ['run', 'run<b>ning</b>']],
    stappen: ['Zoek het onderwerp en kies <b>am</b>, <b>is</b> of <b>are</b>.', 'Zet <b>-ing</b> achter het werkwoord.', 'Let op de spelling: een -e valt weg; een korte klank krijgt een dubbele medeklinker.'],
    letop: ['Signaalwoorden: <i lang="en">now, right now, at the moment, Look!, Listen!</i>', 'Vergeet am, is of are niet: <i lang="en">She <b>is</b> reading</i>, niet <i>She reading</i>.', 'Verdubbelen: <i lang="en">sit → sitting, swim → swimming, stop → stopping</i>.'],
    voorbeelden: [
      { id: 'vb-am', zin: 'I [am] [reading] a book.', tekst: 'Bij <b>I</b> hoort <b>am</b>. <i>Read</i> + ing = <b>reading</b>.' },
      { id: 'vb-is', zin: 'She [is] [making] dinner.', tekst: '<i>Make</i> eindigt op -e. Die valt weg: <b>making</b>.' },
      { id: 'vb-are', zin: 'They [are] [running] in the park.', tekst: '<i>Run</i>: korte klank, dus dubbele n: <b>running</b>.' }
    ]
  },
  stappen: [
    { id: 'klik', vorm: 'klik', naam: 'Herkennen', kort: 'Zoek de twee delen van het werkwoord.', vraag: 'Klik de vorm van <i>to be</i> en het werkwoord op <i>-ing</i> aan.', hint: 'Zoek <b>am</b>, <b>is</b> of <b>are</b> en het woord dat op <b>-ing</b> eindigt.',
      zinnen: ['I [am] [reading] a book.||ing', 'She [is] [making] dinner.||e', 'They [are] [running] in the park.||dubbel', 'He [is] [playing] a game.||ing', 'We [are] [watching] a film.||ing', 'The baby [is] [sleeping] now.||ing', 'You [are] [sitting] on my chair.||dubbel', 'I [am] [writing] an email.||e', 'My friends [are] [waiting] outside.||ing', 'It [is] [raining] at the moment.||ing', 'Dad [is] [cooking] pasta.||ing', 'The children [are] [swimming] in the lake.||dubbel', 'She [is] [riding] her bike.||e', 'We [are] [doing] our homework.||ing', 'The dog [is] [eating] my shoe.||ing', 'I [am] [listening] to music.||ing', 'Tom [is] [cutting] the bread.||dubbel', 'They [are] [dancing] in the kitchen.||e', 'You [are] [talking] too loudly.||ing', 'The sun [is] [shining] today.||e'] },
    { id: 'kies', vorm: 'kies', naam: 'Kiezen', kort: 'Kies de goede <i>-ing</i>-vorm.', vraag: 'Welke vorm is goed gespeld?', hint: 'Valt er een -e weg? Moet de laatste medeklinker dubbel?',
      zinnen: ['She is ___ a letter.|writing|e|writeing,writing', 'I am ___ home now.|coming|e|comming,coming', 'He is ___ to school.|running|dubbel|runing,running', 'I am ___ a cake.|making|e|makeing,making', 'We are ___ in the sea.|swimming|dubbel|swiming,swimming', 'The cat is ___ on the sofa.|sleeping|ing|sleeping,sleepping', 'You are ___ in my place.|sitting|dubbel|siting,sitting', 'Mum is ___ to work.|driving|e|driveing,driving', 'The boys are ___ TV.|watching|ing|watching,watchhing', 'I am ___ my room.|cleaning|ing|cleaning,cleanning', 'She is ___ a photo.|taking|e|takeing,taking', 'The bus is ___ now.|stopping|dubbel|stoping,stopping', 'We are ___ a song.|singing|ing|singing,singging', 'He is ___ his bike.|riding|e|rideing,riding', 'They are ___ presents.|getting|dubbel|geting,getting', 'I am ___ for the bus.|waiting|ing|waiting,waitting', 'Lisa is ___ with her friends.|dancing|e|danceing,dancing', 'The dog is ___ a hole.|digging|dubbel|diging,digging', 'They are ___ English.|studying|ing|studing,studying', 'He is ___ a shower.|having|e|haveing,having'] },
    { id: 'vul', vorm: 'vul', naam: 'Invullen', kort: 'Typ zelf de present continuous.', vraag: 'Typ de present continuous van het werkwoord tussen haakjes (twee woorden).', hint: 'Eerst am, is of are. Daarna het werkwoord met -ing.',
      zinnen: ['I ___ (read) a comic.|am reading|ing', 'She ___ (play) the guitar.|is playing|ing', 'They ___ (make) lunch.|are making|e', 'He ___ (run) to the bus.|is running|dubbel', 'We ___ (watch) a match.|are watching|ing', 'The baby ___ (cry).|is crying|ing', 'You ___ (sit) next to me.|are sitting|dubbel', 'I ___ (write) a story.|am writing|e', 'My parents ___ (work) in the garden.|are working|ing', 'It ___ (snow) outside.|is snowing|ing', 'Tom ___ (swim) in the pool.|is swimming|dubbel', 'The girls ___ (dance).|are dancing|e', 'I ___ (do) my homework.|am doing|ing', 'The teacher ___ (talk) to my dad.|is talking|ing', 'We ___ (have) dinner.|are having|e', 'The dog ___ (sleep) under the table.|is sleeping|ing', 'We ___ (stop) the game.|are stopping|dubbel', 'She ___ (ride) a horse.|is riding|e', 'The birds ___ (sing).|are singing|ing', 'I ___ (wait) for you.|am waiting|ing'] }
  ]
};
