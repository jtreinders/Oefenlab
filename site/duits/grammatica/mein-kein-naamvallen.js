// Lab "Mein en kein in elke naamval". Eigen zinnen (geschreven voor Oefenlab, 2026). Notatie: zie gedeeld/taallab.js.
import HULP from './hulp/mein-kein-naamvallen.js';

export default {
  hulp: HULP,
  titel: 'Mein en kein in elke naamval',
  regels: {
    nul: '<b>Geen uitgang</b> bij mannelijk Nominativ en bij onzijdig Nominativ en Akkusativ: <i lang="de">mein Bruder, kein Geld</i>.',
    akk_m: 'Mannelijk, Akkusativ: <b>-en</b>, net als <i lang="de">den</i>: <i lang="de">ich sehe mein<b>en</b> Bruder</i>.',
    v_mv: 'Vrouwelijk en meervoud, Nominativ en Akkusativ: <b>-e</b>, net als <i lang="de">die</i>: <i lang="de">mein<b>e</b> Mutter, kein<b>e</b> Fragen</i>.',
    dat_mo: 'Mannelijk en onzijdig, Dativ: <b>-em</b>, net als <i lang="de">dem</i>: <i lang="de">mit mein<b>em</b> Bruder</i>.',
    dat_v: 'Vrouwelijk, Dativ: <b>-er</b>, net als <i lang="de">der</i>: <i lang="de">mit mein<b>er</b> Mutter</i>.',
    dat_mv: 'Meervoud, Dativ: <b>-en</b>, net als <i lang="de">den</i>, en het zelfstandig naamwoord krijgt een -n: <i lang="de">mit mein<b>en</b> Freunde<b>n</b></i>.'
  },
  uitleg: {
    wat: '<b>Mein, dein, sein, ihr, unser, euer</b> en <b>kein</b> krijgen dezelfde uitgangen als <b>ein</b>. Er zijn drie plekken <b>zonder uitgang</b>. Op alle andere plekken lijkt de uitgang op die van der, die, das.',
    tabel: [['', 'mannelijk', 'vrouwelijk', 'onzijdig', 'meervoud'], ['Nominativ', 'mein <b>–</b>', 'mein<b>e</b>', 'mein <b>–</b>', 'mein<b>e</b>'], ['Akkusativ', 'mein<b>en</b>', 'mein<b>e</b>', 'mein <b>–</b>', 'mein<b>e</b>'], ['Dativ', 'mein<b>em</b>', 'mein<b>er</b>', 'mein<b>em</b>', 'mein<b>en</b> … -n']],
    stappen: ['Van wie is het? Kies het woord: mein, dein, sein, ihr, unser, euer. Is er niets? Kies <b>kein</b>.', 'Welke naamval heb je nodig? Let op het voorzetsel, het werkwoord en het zinsdeel.', 'Welk geslacht heeft het woord <b>erachter</b>?', 'Zoek de uitgang in de tabel en plak hem erachter.'],
    letop: ['De uitgang hoort bij het woord <b>erachter</b>, niet bij de eigenaar: <i lang="de">Anna sucht ihr<b>en</b> Hund.</i>', 'Bij <b>euer</b> valt een e weg als er een uitgang komt: <i lang="de">eu<b>r</b>e, eu<b>r</b>en, eu<b>r</b>em</i>.', 'De <b>-er</b> van <i lang="de">unser</i> en <i lang="de">euer</i> is geen uitgang. Die hoort bij het woord zelf: <i lang="de">unser Haus, unser<b>em</b> Haus</i>.'],
    voorbeelden: [
      { id: 'vb-mein', zin: '[Mein] Onkel ist Arzt.', tekst: '<i>Onkel</i> is mannelijk en het onderwerp: <b>geen uitgang</b>.' },
      { id: 'vb-keinen', zin: 'Wir haben [keinen] Hund.', tekst: '<i>Hund</i> is mannelijk en lijdend voorwerp: <b>-en</b>.' },
      { id: 'vb-seiner', zin: 'Er wohnt bei [seiner] Oma.', tekst: 'Na <i>bei</i> komt Dativ. <i>Oma</i> is vrouwelijk: <b>-er</b>.' }
    ]
  },
  stappen: [
    { id: 'klik', vorm: 'klik', naam: 'Herkennen', kort: 'Zoek mein, kein en de andere.', vraag: 'Klik het bezittelijk voornaamwoord of de vorm van <i>kein</i> aan.', hint: 'Zoek een woord dat zegt van wie iets is, of een vorm van <b>kein</b>.',
      zinnen: ['Ich suche [meinen] Rucksack.||akk_m', '[Dein] Handy klingelt.||nul', 'Er fährt mit [seinem] Vater.||dat_mo', 'Wir haben [keine] Zeit.||v_mv', '[Unsere] Lehrerin ist krank.||v_mv', 'Sie schreibt [ihrer] Freundin.||dat_v', '[Mein] Zimmer ist klein.||nul', 'Hast du [keinen] Hunger?||akk_m', 'Ihr helft [euren] Eltern.||dat_mv', 'Das Buch liegt bei [meiner] Schwester.||dat_v', 'Tom vergisst immer [seine] Schlüssel.||v_mv', 'Ich verstehe [kein] Wort.||nul', 'Wir spielen mit [unserem] Hund.||dat_mo', 'Siehst du [deinen] Bruder?||akk_m', 'Oma spricht mit [ihren] Blumen.||dat_mv', '[Euer] Garten ist schön.||nul', 'Das Kind sucht [seine] Mutter.||v_mv', 'Nach [meinem] Urlaub rufe ich an.||dat_mo', 'Er lebt von [seinen] Bildern.||dat_mv', 'Ohne [ihre] Brille sieht sie nichts.||v_mv'] },
    { id: 'kies', vorm: 'kies', naam: 'Kiezen', kort: 'Kies de goede uitgang.', vraag: 'Welke vorm past in de zin?', hint: 'Eerst de naamval, dan het geslacht van het woord erachter.',
      zinnen: ['Das ist ___ Bruder (m).|mein|nul|mein,meinen,meine', 'Ich besuche ___ Onkel (m).|meinen|akk_m|mein,meinen,meinem', 'Wir gehen mit ___ Hund (m) spazieren.|unserem|dat_mo|unseren,unserem,unser', 'Lena hat ___ Geschwister (mv).|keine|v_mv|kein,keine,keinen', 'Er antwortet ___ Mutter (v).|seiner|dat_v|seine,seinem,seiner', '___ Haus (o) hat keinen Garten.|Unser|nul|Unser,Unsere,Unserem', 'Ich habe ___ Bleistift (m).|keinen|akk_m|kein,keinen,keine', 'Sie fährt zu ___ Großeltern (mv).|ihren|dat_mv|ihre,ihren,ihrer', 'Wo hast du ___ Jacke (v) gekauft?|deine|v_mv|dein,deine,deiner', 'Das Geschenk ist von ___ Tante (v).|meiner|dat_v|meine,meiner,meinem', 'Ihr wascht ___ Auto (o).|euer|nul|euer,eure,eurem', 'Sie zeigt ___ Kind (o) die Tiere.|ihrem|dat_mo|ihr,ihren,ihrem', '___ Eltern (mv) sind sehr nett.|Deine|v_mv|Dein,Deine,Deinen', 'Der Chef sucht ___ Kaffee (m).|seinen|akk_m|sein,seinem,seinen', 'Bei ___ Freunden (mv) ist es immer laut.|euren|dat_mv|eure,euren,eurer', 'Heute kommt ___ Bus (m) mehr.|kein|nul|kein,keinen,keine', 'Ohne ___ Hilfe (v) schaffe ich es nicht.|deine|v_mv|deine,deiner,deinen', 'Aus ___ Fenster (o) sehe ich den Fluss.|meinem|dat_mo|mein,meinen,meinem', 'Hast du ___ Lehrer (m) gefragt?|deinen|akk_m|dein,deinen,deinem', 'Mit ___ Mannschaft (v) gewinnen wir.|unserer|dat_v|unsere,unserem,unserer'] },
    { id: 'vul', vorm: 'vul', naam: 'Invullen', kort: 'Typ zelf de goede vorm.', vraag: 'Zet het woord tussen haakjes in de goede vorm. Soms komt er niets achter.', hint: 'Alleen bij mannelijk Nominativ en onzijdig Nominativ of Akkusativ komt er niets achter.',
      zinnen: ['___ Freund (m) heißt Ali. (mein)|Mein|nul', 'Ich rufe ___ Freund (m) an. (mein)|meinen|akk_m', 'Ich lerne mit ___ Freund (m). (mein)|meinem|dat_mo', '___ Katze (v) ist weg. (unser)|Unsere|v_mv', 'Wir suchen ___ Katze (v). (unser)|unsere|v_mv', 'Das gehört ___ Katze (v). (unser)|unserer|dat_v', 'Er trinkt ___ Milch (v). (kein)|keine|v_mv', 'Es gibt hier ___ Bahnhof (m). (kein)|keinen|akk_m', 'Sie hat ___ Fahrrad (o). (kein)|kein|nul', 'Lea spielt mit ___ Brüdern (mv). (ihr)|ihren|dat_mv', 'Tim repariert ___ Computer (m). (sein)|seinen|akk_m', 'Tim hilft ___ Nachbarin (v). (sein)|seiner|dat_v', '___ Lied (o) war super. (euer)|Euer|nul', 'Gefällt ___ Eltern (mv) der Film? (dein)|deinen|dat_mv', 'Ich kenne ___ Lehrerin (v). (dein)|deine|v_mv', 'Nach ___ Geburtstag (m) fahren wir weg. (dein)|deinem|dat_mo', 'Meine Eltern verkaufen ___ Haus (o). (ihr)|ihr|nul', 'Wir reden mit ___ Trainer (m). (unser)|unserem|dat_mo', 'Er kommt mit ___ Freundin (v). (sein)|seiner|dat_v', 'Von ___ Lehrern (mv) lerne ich viel. (mein)|meinen|dat_mv'] }
  ]
};
