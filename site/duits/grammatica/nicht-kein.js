// Lab "nicht of kein". Eigen zinnen (geschreven voor Oefenlab, 2026). Notatie: zie gedeeld/taallab.js.
export default {
  titel: 'Ontkenning: nicht of kein',
  regels: {
    kein: 'Je ontkent een <b>zelfstandig naamwoord zonder lidwoord of met ein/eine</b>. Gebruik <b>kein</b> (mannelijk, onzijdig) of <b>keine</b> (vrouwelijk, meervoud). Het is het Nederlandse <i>geen</i>.',
    nicht: 'Je ontkent een <b>werkwoord, een bijvoeglijk naamwoord</b> of een woord met <i lang="de">der, die, das, mein</i>. Gebruik <b>nicht</b>. Het is het Nederlandse <i>niet</i>.'
  },
  uitleg: {
    wat: 'Het Duits heeft twee woorden voor de ontkenning, net als het Nederlands: <b>kein</b> (geen) en <b>nicht</b> (niet). Als je in het Nederlands <i>geen</i> zegt, is het in het Duits <b>kein</b>.',
    tabel: [['Ich habe <b>ein</b> Auto.', 'Ich habe <b>kein</b> Auto.', 'geen'], ['Ich habe Zeit.', 'Ich habe <b>keine</b> Zeit.', 'geen'], ['Ich komme.', 'Ich komme <b>nicht</b>.', 'niet'], ['Das ist schön.', 'Das ist <b>nicht</b> schön.', 'niet']],
    stappen: ['Zeg de zin in het Nederlands: is het <i>geen</i> of <i>niet</i>?', '<i>Geen</i>: <b>kein</b>. Vrouwelijk of meervoud: <b>keine</b>.', '<i>Niet</i>: <b>nicht</b>.'],
    letop: ['<b>Kein</b> krijgt dezelfde uitgangen als <i>ein</i>: <i lang="de">kein Hund, keine Katze</i>.', 'Bij een mannelijk lijdend voorwerp wordt het <b>keinen</b>: <i lang="de">Ich habe keinen Hund.</i>', '<b>Nicht</b> staat meestal vóór het woord dat je ontkent, of aan het einde van de zin.'],
    voorbeelden: [
      { zin: 'Ich habe [keine] Zeit.', tekst: '<i>Zeit</i> is een zelfstandig naamwoord zonder lidwoord en vrouwelijk: <b>keine</b>.' },
      { zin: 'Er kommt heute [nicht].', tekst: 'Je ontkent het werkwoord <i>kommt</i>: <b>nicht</b>.' },
      { zin: 'Das ist [kein] Hund.', tekst: '<i>Ein Hund</i> wordt <b>kein</b> Hund.' }
    ]
  },
  stappen: [
    { id: 'klik', vorm: 'klik', naam: 'Herkennen', kort: 'Zoek het woord van de ontkenning.', vraag: 'Klik het woord van de ontkenning aan.', hint: 'Zoek <b>nicht</b>, <b>kein</b>, <b>keine</b> of <b>keinen</b>.',
      zinnen: ['Ich habe [keine] Zeit.||kein', 'Er kommt heute [nicht].||nicht', 'Das ist [kein] Hund.||kein', 'Ich bin [nicht] müde.||nicht', 'Wir haben [kein] Auto.||kein', 'Sie spielt [nicht] gern Tennis.||nicht', 'Er hat [keinen] Bruder.||kein', 'Das Buch ist [nicht] interessant.||nicht', 'Ich trinke [keinen] Kaffee.||kein', 'Wir wohnen [nicht] in Berlin.||nicht', 'Sie hat [keine] Geschwister.||kein', 'Das ist [nicht] mein Handy.||nicht', 'Ich habe [keine] Lust.||kein', 'Er kann [nicht] schwimmen.||nicht', 'Wir haben [keine] Hausaufgaben.||kein', 'Der Film ist [nicht] gut.||nicht', 'Ich habe [kein] Geld.||kein', 'Du hörst [nicht] zu.||nicht', 'Sie isst [kein] Fleisch.||kein', 'Ich verstehe das [nicht].||nicht'] },
    { id: 'kies', vorm: 'kies', naam: 'Kiezen', kort: 'Kies <i>nicht</i> of een vorm van <i>kein</i>.', vraag: 'Welk woord past in de zin?', hint: 'Zeg de zin in het Nederlands: geen → kein, niet → nicht.',
      zinnen: ['Ich habe ___ Zeit.|keine|kein|nicht,keine', 'Er kommt heute ___.|nicht|nicht|nicht,kein', 'Das ist ___ Hund.|kein|kein|nicht,kein', 'Ich bin ___ müde.|nicht|nicht|nicht,kein', 'Wir haben ___ Auto.|kein|kein|nicht,kein', 'Sie hat ___ Geschwister.|keine|kein|nicht,keine', 'Ich spiele ___ gern Tennis.|nicht|nicht|nicht,kein', 'Er hat ___ Bruder.|keinen|kein|nicht,keinen', 'Das Buch ist ___ interessant.|nicht|nicht|nicht,kein', 'Ich trinke ___ Kaffee.|keinen|kein|nicht,keinen', 'Wir wohnen ___ in Berlin.|nicht|nicht|nicht,kein', 'Sie isst ___ Fleisch.|kein|kein|nicht,kein', 'Das ist ___ mein Handy.|nicht|nicht|nicht,kein', 'Ich habe ___ Lust.|keine|kein|nicht,keine', 'Er kann ___ schwimmen.|nicht|nicht|nicht,kein', 'Wir haben ___ Hausaufgaben.|keine|kein|nicht,keine', 'Der Film ist ___ gut.|nicht|nicht|nicht,kein', 'Ich habe ___ Geld.|kein|kein|nicht,kein', 'Ich verstehe dich ___.|nicht|nicht|nicht,kein', 'Sie hat ___ Idee.|keine|kein|nicht,keine'] },
    { id: 'vul', vorm: 'vul', naam: 'Invullen', kort: 'Typ <i>nicht</i>, <i>kein</i> of <i>keine</i>.', vraag: 'Typ <i>nicht</i>, <i>kein</i> of <i>keine</i>. (m) = mannelijk, (v) = vrouwelijk, (o) = onzijdig, (mv) = meervoud.', hint: 'Geen: kein (m, o) of keine (v, mv). Niet: nicht.',
      zinnen: ['Das ist ___ Hund (m).|kein|kein', 'Das ist ___ Katze (v).|keine|kein', 'Ich komme heute ___.|nicht|nicht', 'Das ist ___ Buch (o).|kein|kein', 'Wir haben ___ Bücher (mv).|keine|kein', 'Er ist ___ krank.|nicht|nicht', 'Hier ist ___ Stuhl (m).|kein|kein', 'Ich habe ___ Schwester (v).|keine|kein', 'Sie tanzt ___.|nicht|nicht', 'Wir haben ___ Haus (o).|kein|kein', 'Er hat ___ Freunde (mv).|keine|kein', 'Das Wetter ist ___ schön.|nicht|nicht', 'Das ist ___ Problem (o).|kein|kein', 'Ich habe ___ Frage (v).|keine|kein', 'Wir gehen ___ ins Kino.|nicht|nicht', 'Das ist ___ Lehrer (m).|kein|kein', 'Sie haben ___ Kinder (mv).|keine|kein', 'Ich wohne ___ hier.|nicht|nicht', 'Er hat ___ Fahrrad (o).|kein|kein', 'Das ist ___ meine Tasche.|nicht|nicht'] }
  ]
};
