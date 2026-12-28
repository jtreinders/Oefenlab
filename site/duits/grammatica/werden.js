// Lab "Werden". Eigen zinnen (geschreven voor Oefenlab, 2026). Notatie: zie gedeeld/taallab.js.
import HULP from './hulp/werden.js';
const NU = 'Tegenwoordige tijd: <i lang="de">ich werde, du <b>wirst</b>, er <b>wird</b>, wir werden, ihr <b>werdet</b>, sie werden</i>.';
const TOEN = 'Verleden tijd: <i lang="de">ich <b>wurde</b>, du wurdest, er <b>wurde</b>, wir wurden, ihr wurdet, sie wurden</i>.';

export default {
  hulp: HULP,
  titel: 'Werden (worden)',
  regels: {
    ich: NU, du: NU, er: NU, wir: NU, ihr: NU, sie: NU,
    ich_v: TOEN, du_v: TOEN, er_v: TOEN, wir_v: TOEN, ihr_v: TOEN, sie_v: TOEN,
    deel: 'In het <b>Perfekt</b> gebruik je <b>sein</b> en het voltooid deelwoord <b>geworden</b>: <i lang="de">es ist kalt geworden</i>.'
  },
  uitleg: {
    wat: '<b>Werden</b> betekent <b>worden</b>. Er verandert iets: iemand wordt ouder, het wordt donker. Het is een onregelmatig werkwoord, dus je leert de vormen uit je hoofd.',
    tabel: [['', 'nu', 'vroeger'], ['ich', 'werde', 'wurde'], ['du', '<b>wirst</b>', 'wurdest'], ['er, sie, es', '<b>wird</b>', 'wurde'], ['wir', 'werden', 'wurden'], ['ihr', 'werd<b>et</b>', 'wurdet'], ['sie, Sie', 'werden', 'wurden'], ['voltooid', 'ist … <b>geworden</b>', '']],
    stappen: ['Is het nu, vroeger of voltooid? Woorden als <i lang="de">gestern, früher</i> en <i lang="de">jetzt</i> helpen.', 'Zoek het onderwerp.', 'Kies de vorm uit de tabel. Alleen bij <b>du</b> en <b>er</b> staat er nu een <b>i</b>.', 'Voltooid? Dan een vorm van <b>sein</b> op plaats twee en <b>geworden</b> achteraan.'],
    letop: ['Schrijf <i lang="de">wird</i> met een <b>d</b>, ook al hoor je een t.', 'Pas op: <i lang="de">wurde</i> = werd, <i lang="de">würde</i> met puntjes = zou.', 'Verwar <i lang="de">werden</i> niet met <i lang="de">bekommen</i>: dat betekent <i>krijgen</i>.', 'Vraag je naar een beroep: <i lang="de">Was willst du werden?</i> = Wat wil je worden?'],
    voorbeelden: [
      { id: 'vb-wird', zin: 'Es [wird] dunkel.', tekst: '<b>Es</b>, nu: <b>wird</b>, met i en d.' },
      { id: 'vb-wurde', zin: 'Gestern [wurde] Tim zwölf.', tekst: '<i>Gestern</i>: vroeger. Bij <b>er</b>: <b>wurde</b>.' },
      { id: 'vb-geworden', zin: 'Lena [ist] Lehrerin [geworden].', tekst: 'Voltooid: <b>ist</b> … <b>geworden</b>.' }
    ]
  },
  stappen: [
    { id: 'klik', vorm: 'klik', naam: 'Herkennen', kort: 'Zoek de vorm van werden.', vraag: 'Klik de vorm van <i>werden</i> aan. Staat er <i>geworden</i>? Klik dan ook het hulpwerkwoord aan.', hint: 'Zoek <b>werd-, wird, wirst, wurde</b> of <b>geworden</b>. Bij geworden hoort een vorm van <b>sein</b>.',
      zinnen: ['Es [wird] langsam dunkel.||er', 'Ich [werde] immer besser.||ich', 'Du [wirst] ganz rot.||du', 'Wir [werden] langsam müde.||wir', 'Ihr [werdet] morgen dreizehn.||ihr', 'Die Tage [werden] kürzer.||sie', 'Meine Schwester [wird] Ärztin.||er', 'Gestern [wurde] Tim elf.||er_v', 'Ich [wurde] schnell nervös.||ich_v', 'Die Blätter [wurden] gelb.||sie_v', 'Wir [wurden] beste Freunde.||wir_v', 'Du [wurdest] plötzlich still.||du_v', 'Er [ist] Koch [geworden].||deel', 'Es [ist] kalt [geworden].||deel', 'Die Kinder [sind] groß [geworden].||deel', 'Ihr [wurdet] nur Zweiter.||ihr_v', 'Das Wetter [wird] schlecht.||er', 'Opa [ist] gestern achtzig [geworden].||deel', 'Die Milch [wird] sauer.||er', 'Der Film [wurde] langweilig.||er_v'] },
    { id: 'kies', vorm: 'kies', naam: 'Kiezen', kort: 'Kies de goede vorm.', vraag: 'Welke vorm van <i>werden</i> past?', hint: 'Kijk naar het onderwerp en naar de tijd: jetzt, morgen, gestern of früher?',
      zinnen: ['Du ___ immer schneller.|wirst|du|werdest,wirst,wird', 'Es ___ jetzt warm.|wird|er|wird,wirt,werdet', 'Ich ___ nächste Woche vierzehn.|werde|ich|wirde,werde,wird', 'Ihr ___ zu laut.|werdet|ihr|werdet,wirdet,werden', 'Wir ___ langsam hungrig.|werden|wir|werden,wirden,werdet', 'Meine Eltern ___ alt.|werden|sie|wird,werden,werdet', 'Paul ___ später Pilot.|wird|er|wirst,werdet,wird', 'Gestern ___ es sehr spät.|wurde|er_v|wird,wurde,würde', 'Früher ___ die Winter kälter.|wurden|sie_v|werden,wurden,würden', 'Letztes Jahr ___ ich krank.|wurde|ich_v|werde,würde,wurde', '2020 ___ wir Meister.|wurden|wir_v|wurden,werden,würden', 'Du ___ gestern ganz blass.|wurdest|du_v|wirst,wurdest,würdest', 'Sie ist Sängerin ___.|geworden|deel|geworden,gewerdet,geworde', 'Es ___ dunkel geworden.|ist|deel|hat,ist,wird', 'Die Bäume ___ grün geworden.|sind|deel|sind,haben,werden', '___ du auch schon müde?|wirst|du|wird,wirst,werdest', 'Das Brot ___ schnell hart.|wird|er|wird,werdet,werd', 'Ich ___ gestern wirklich böse.|wurde|ich_v|wurde,würde,wird', 'Ihr ___ letztes Mal nur Vierter.|wurdet|ihr_v|werdet,würdet,wurdet', 'Der Kaffee ___ kalt.|wird|er|wird,wirst,werden'] },
    { id: 'vul', vorm: 'vul', naam: 'Invullen', kort: 'Typ zelf de vorm van werden.', vraag: 'Typ de goede vorm van <i>werden</i>. Tussen haakjes staat of het nu of vroeger is.', hint: 'Nu: werde, wirst, wird, werden, werdet, werden. Vroeger: wurde met de uitgang van het onderwerp.',
      zinnen: ['Ich ___ jeden Abend früh müde. (nu)|werde|ich', 'Du ___ sicher ein guter Arzt. (nu)|wirst|du', 'Das Kind ___ krank. (nu)|wird|er', 'Wir ___ morgen nass. (nu)|werden|wir', 'Ihr ___ immer frecher. (nu)|werdet|ihr', 'Die Äpfel ___ rot. (nu)|werden|sie', 'Meine Oma ___ siebzig. (nu)|wird|er', '___ du nervös? (nu)|wirst|du', 'Der Himmel ___ grau. (nu)|wird|er', 'Die Preise ___ höher. (nu)|werden|sie', 'Ich ___ im Zug krank. (vroeger)|wurde|ich_v', 'Es ___ schnell dunkel. (vroeger)|wurde|er_v', 'Wir ___ gute Freunde. (vroeger)|wurden|wir_v', 'Die Straßen ___ glatt. (vroeger)|wurden|sie_v', 'Du ___ rot. (vroeger)|wurdest|du_v', 'Ihr ___ Erster. (vroeger)|wurdet|ihr_v', 'Mein Onkel ___ Bäcker. (vroeger)|wurde|er_v', 'Es ist spät ___. (voltooid)|geworden|deel', 'Du bist aber groß ___! (voltooid)|geworden|deel', 'Die Suppe ist kalt ___. (voltooid)|geworden|deel'] }
  ]
};
