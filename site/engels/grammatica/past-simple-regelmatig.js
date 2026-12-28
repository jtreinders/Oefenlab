// Lab "Past simple: regelmatige werkwoorden". Eigen zinnen (geschreven voor Oefenlab, 2026). Notatie: zie gedeeld/taallab.js.
import HULP from './hulp/past-simple-regelmatig.js';

export default {
  hulp: HULP,
  titel: 'Past simple: regelmatig (-ed)',
  regels: {
    ed: 'Zet <b>-ed</b> achter het werkwoord: <i lang="en">play → played</i>. Dat geldt voor alle personen.',
    d: 'Eindigt het werkwoord al op een <b>-e</b>? Dan komt er alleen <b>-d</b> achter: <i lang="en">like → liked</i>.',
    ied: 'Medeklinker + <b>y</b> wordt <b>-ied</b>: <i lang="en">study → studied</i>.',
    dubbel: 'Kort werkwoord met één klinker en één medeklinker aan het eind? De medeklinker verdubbelt: <i lang="en">stop → stopped</i>.'
  },
  uitleg: {
    wat: 'De <b>past simple</b> is de verleden tijd. Je gebruikt hem voor iets dat voorbij is: gisteren, vorige week, in 2020. Bij regelmatige werkwoorden komt er <b>-ed</b> achter. De vorm is voor alle personen gelijk.',
    tabel: [['play', 'play<b>ed</b>'], ['like', 'like<b>d</b>'], ['study', 'stud<b>ied</b>'], ['stop', 'stop<b>ped</b>']],
    stappen: ['Kijk naar het einde van het werkwoord.', 'Eindigt het op -e? Zet er <b>-d</b> achter.', 'Medeklinker + y? Maak er <b>-ied</b> van.', 'Kort woord, één klinker + één medeklinker? Verdubbel de medeklinker. Anders: <b>-ed</b>.'],
    letop: ['Geen -s bij he, she, it: <i lang="en">she played</i>.', 'Klinker + y krijgt gewoon -ed: <i lang="en">play → played</i>.', 'Signaalwoorden: <i lang="en">yesterday, last week, two days ago, in 2020</i>.'],
    voorbeelden: [
      { id: 'vb-played', zin: 'We [played] football yesterday.', tekst: '<i>Play</i> + ed = <b>played</b>.' },
      { id: 'vb-liked', zin: 'She [liked] the film.', tekst: '<i>Like</i> eindigt op -e. Alleen -d erbij: <b>liked</b>.' },
      { id: 'vb-studied', zin: 'He [studied] for the test.', tekst: '<i>Study</i>: medeklinker + y wordt -ied: <b>studied</b>.' },
      { id: 'vb-stopped', zin: 'The bus [stopped] here.', tekst: '<i>Stop</i>: korte klank, dus dubbele p: <b>stopped</b>.' }
    ]
  },
  stappen: [
    { id: 'klik', vorm: 'klik', naam: 'Herkennen', kort: 'Zoek het werkwoord in de verleden tijd.', vraag: 'Klik het werkwoord in de verleden tijd aan.', hint: 'Het werkwoord eindigt op <b>-ed</b>.',
      zinnen: ['We [played] football yesterday.||ed', 'She [liked] the film.||d', 'He [studied] for the test.||ied', 'The bus [stopped] here.||dubbel', 'I [watched] TV last night.||ed', 'They [lived] in Spain.||d', 'The baby [cried] all night.||ied', 'We [planned] a party.||dubbel', 'You [helped] me a lot.||ed', 'My dad [cooked] dinner.||ed', 'She [danced] with her friends.||d', 'I [tried] the soup.||ied', 'The teacher [asked] a question.||ed', 'We [visited] our grandparents.||ed', 'He [closed] the door.||d', 'They [carried] the boxes.||ied', 'It [rained] yesterday.||ed', 'She [dropped] her phone.||dubbel', 'I [walked] to school.||ed', 'We [arrived] at eight.||d'] },
    { id: 'kies', vorm: 'kies', naam: 'Kiezen', kort: 'Kies de goede verleden tijd.', vraag: 'Welke vorm is goed gespeld?', hint: 'Eindigt het werkwoord op -e, op medeklinker + y, of is het een kort woord?',
      zinnen: ['Yesterday we ___ tennis.|played|ed|played,plaied', 'She ___ the door.|closed|d|closeed,closed', 'He ___ very hard.|studied|ied|studyed,studied', 'The car ___ at the light.|stopped|dubbel|stoped,stopped', 'I ___ my room.|cleaned|ed|cleaned,cleanned', 'They ___ the song.|loved|d|loveed,loved', 'We ___ the bags.|carried|ied|carryed,carried', 'She ___ the trip.|planned|dubbel|planed,planned', 'You ___ the question.|answered|ed|answered,answerred', 'He ___ in Paris.|lived|d|liveed,lived', 'The children ___ again.|tried|ied|tryed,tried', 'I ___ my glass.|dropped|dubbel|droped,dropped', 'We ___ for the bus.|waited|ed|waited,waitted', 'She ___ at me.|smiled|d|smileed,smiled', 'The baby ___ loudly.|cried|ied|cryed,cried', 'They ___ a film.|watched|ed|watched,watchd', 'He ___ his bike.|used|d|useed,used', 'I ___ my friend.|hugged|dubbel|huged,hugged', 'We ___ at the hotel.|stayed|ed|stayed,staied', 'She ___ the email.|copied|ied|copyed,copied'] },
    { id: 'vul', vorm: 'vul', naam: 'Invullen', kort: 'Typ zelf de verleden tijd.', vraag: 'Typ de past simple van het werkwoord tussen haakjes.', hint: 'Meestal -ed. Let op: -e → -d, medeklinker + y → -ied, kort woord → dubbele medeklinker.',
      zinnen: ['We ___ (play) cards last night.|played|ed', 'She ___ (like) the present.|liked|d', 'He ___ (study) all evening.|studied|ied', 'The train ___ (stop) in Utrecht.|stopped|dubbel', 'I ___ (watch) a film.|watched|ed', 'They ___ (move) to Leeds.|moved|d', 'You ___ (try) your best.|tried|ied', 'We ___ (plan) a trip.|planned|dubbel', 'My mum ___ (cook) rice.|cooked|ed', 'He ___ (dance) all night.|danced|d', 'The girl ___ (carry) a heavy bag.|carried|ied', 'She ___ (drop) her keys.|dropped|dubbel', 'I ___ (clean) the kitchen.|cleaned|ed', 'We ___ (arrive) too late.|arrived|d', 'The dog ___ (jump) over the gate.|jumped|ed', 'They ___ (cry) at the end.|cried|ied', 'He ___ (open) the window.|opened|ed', 'You ___ (use) my pen.|used|d', 'I ___ (talk) to the teacher.|talked|ed', 'It ___ (snow) last week.|snowed|ed'] }
  ]
};
