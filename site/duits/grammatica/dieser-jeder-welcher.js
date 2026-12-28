// Lab "Dieser, jeder, welcher". Eigen zinnen (geschreven voor Oefenlab, 2026). Notatie: zie gedeeld/taallab.js.
import HULP from './hulp/dieser-jeder-welcher.js';

export default {
  hulp: HULP,
  titel: 'Dieser, jeder, welcher',
  regels: {
    nom_m: 'Mannelijk, Nominativ: de <b>r</b> van <i lang="de">der</i>. Dus <b>-er</b>: <i lang="de">dies<b>er</b> Mann</i>.',
    akk_m: 'Mannelijk, Akkusativ: de <b>n</b> van <i lang="de">den</i>. Dus <b>-en</b>: <i lang="de">dies<b>en</b> Mann</i>.',
    o: 'Onzijdig, Nominativ en Akkusativ: de <b>s</b> van <i lang="de">das</i>. Dus <b>-es</b>: <i lang="de">dies<b>es</b> Kind</i>.',
    v_mv: 'Vrouwelijk en meervoud, Nominativ en Akkusativ: de <b>e</b> van <i lang="de">die</i>. Dus <b>-e</b>: <i lang="de">dies<b>e</b> Frau, dies<b>e</b> Leute</i>.',
    dat_mo: 'Mannelijk en onzijdig, Dativ: de <b>m</b> van <i lang="de">dem</i>. Dus <b>-em</b>: <i lang="de">mit dies<b>em</b> Mann</i>.',
    dat_v: 'Vrouwelijk, Dativ: de <b>r</b> van <i lang="de">der</i>. Dus <b>-er</b>: <i lang="de">mit dies<b>er</b> Frau</i>.',
    dat_mv: 'Meervoud, Dativ: de <b>n</b> van <i lang="de">den</i>. Dus <b>-en</b>: <i lang="de">mit dies<b>en</b> Leuten</i>.'
  },
  uitleg: {
    wat: '<b>Dieser</b> (deze, dit), <b>jeder</b> (elke, ieder) en <b>welcher</b> (welke, welk) krijgen dezelfde laatste letter als <b>der, die, das</b>. Ken je het lidwoord, dan ken je ook de uitgang.',
    tabel: [['', 'mannelijk', 'vrouwelijk', 'onzijdig', 'meervoud'], ['Nominativ', 'de<b>r</b> → dies<b>er</b>', 'di<b>e</b> → dies<b>e</b>', 'da<b>s</b> → dies<b>es</b>', 'di<b>e</b> → dies<b>e</b>'], ['Akkusativ', 'de<b>n</b> → dies<b>en</b>', 'dies<b>e</b>', 'dies<b>es</b>', 'dies<b>e</b>'], ['Dativ', 'de<b>m</b> → dies<b>em</b>', 'de<b>r</b> → dies<b>er</b>', 'dies<b>em</b>', 'de<b>n</b> → dies<b>en</b>']],
    stappen: ['Bepaal de naamval en het geslacht.', 'Bedenk welk lidwoord er zou staan: <i lang="de">der, die, das, den</i> of <i lang="de">dem</i>.', 'Neem de laatste letter van dat lidwoord mee: <i lang="de">de<b>m</b> → dies<b>em</b></i>.', 'Zet de uitgang achter <b>dies-, jed-</b> of <b>welch-</b>.'],
    letop: ['Na <b>jeder</b> komt altijd enkelvoud. Voor het meervoud gebruik je <b>alle</b>: <i lang="de">jedes Kind, alle Kinder</i>.', 'Bij een tijd zonder voorzetsel gebruik je de Akkusativ: <i lang="de">jed<b>en</b> Tag, dies<b>es</b> Jahr</i>.', 'Ook <b>manche</b> (sommige) en <b>solche</b> (zulke) doen mee met dit rijtje.'],
    voorbeelden: [
      { id: 'vb-dieser', zin: '[Dieser] Film ist lang.', tekst: '<i>Der Film</i>, onderwerp. De r van <b>der</b>: <b>dieser</b>.' },
      { id: 'vb-jeden', zin: 'Sie kennt [jeden] Trick.', tekst: '<i>Der Trick</i>, lijdend voorwerp: <b>den</b>. Dus <b>jeden</b>.' },
      { id: 'vb-welchem', zin: 'Mit [welchem] Bus fährst du?', tekst: 'Na <i>mit</i> komt Dativ: <b>dem</b> Bus. Dus <b>welchem</b>.' }
    ]
  },
  stappen: [
    { id: 'klik', vorm: 'klik', naam: 'Herkennen', kort: 'Zoek de vorm van dieser, jeder of welcher.', vraag: 'Klik de vorm van <i>dieser, jeder</i> of <i>welcher</i> aan.', hint: 'Zoek een woord dat begint met <b>dies-, jed-</b> of <b>welch-</b>.',
      zinnen: ['Ich kenne [diesen] Sänger.||akk_m', '[Jedes] Kind bekommt ein Eis.||o', '[Welche] Farbe magst du?||v_mv', '[Dieser] Stuhl ist kaputt.||nom_m', 'Er hilft [jedem] Schüler.||dat_mo', 'In [dieser] Straße wohnt Lena.||dat_v', '[Welcher] Tag ist heute?||nom_m', 'Wir spielen [jeden] Samstag.||akk_m', 'Was machst du mit [diesen] Sachen?||dat_mv', '[Dieses] Lied ist schön.||o', 'Sie arbeitet [jede] Woche.||v_mv', 'Aus [welchem] Land kommst du?||dat_mo', '[Diese] Schuhe sind neu.||v_mv', '[Welchen] Rock nimmst du?||akk_m', 'Bei [jeder] Party tanzt er.||dat_v', 'Mit [welcher] Linie fahren wir?||dat_v', '[Welches] Buch liest du gerade?||o', 'Von [diesem] Mann habe ich gehört.||dat_mo', '[Jeder] Spieler bekommt einen Ball.||nom_m', 'Zu [welchen] Leuten gehst du?||dat_mv'] },
    { id: 'kies', vorm: 'kies', naam: 'Kiezen', kort: 'Kies de goede uitgang.', vraag: 'Welke vorm past in de zin?', hint: 'Welk lidwoord zou er staan? Neem de laatste letter mee.',
      zinnen: ['___ Hund (m) bellt immer.|Dieser|nom_m|Dieser,Diesen,Diese', 'Ich nehme ___ Pullover (m).|diesen|akk_m|dieser,diesen,diesem', '___ Hemd (o) gefällt mir.|Dieses|o|Diese,Dieses,Dieser', 'Kennst du ___ Frau (v)?|diese|v_mv|diese,dieser,diesen', 'Mit ___ Zug (m) fahre ich nie wieder.|diesem|dat_mo|diesen,diesem,dieser', 'Ich gehe ___ Tag (m) schwimmen.|jeden|akk_m|jeder,jeden,jedem', '___ Schule (v) hat einen Hof.|Jede|v_mv|Jede,Jeder,Jedes', 'Er spricht mit ___ Gast (m).|jedem|dat_mo|jeden,jeder,jedem', 'In ___ Klasse (v) bist du?|welcher|dat_v|welche,welcher,welchem', '___ Auto (o) gehört dir?|Welches|o|Welcher,Welche,Welches', '___ Kuchen (m) möchtest du?|Welchen|akk_m|Welcher,Welchen,Welchem', '___ Bus (m) fährt zum Bahnhof?|Welcher|nom_m|Welcher,Welchen,Welches', 'Was hältst du von ___ Ideen (mv)?|diesen|dat_mv|diese,diesen,dieser', '___ Blumen (mv) sind für Mama.|Diese|v_mv|Diese,Diesen,Dieses', 'Sie weiß auf ___ Frage (v) eine Antwort.|jede|v_mv|jede,jeder,jedes', 'Bei ___ Wetter (o) bleibe ich drin.|diesem|dat_mo|dieses,diesem,diesen', '___ Mensch (m) macht Fehler.|Jeder|nom_m|Jeder,Jeden,Jede', 'Seit ___ Woche (v) wohnt er hier.|dieser|dat_v|diese,diesem,dieser', 'Hast du ___ Zimmer (o) geputzt?|jedes|o|jeden,jedes,jede', 'Zu ___ Freunden (mv) geht ihr?|welchen|dat_mv|welche,welcher,welchen'] },
    { id: 'vul', vorm: 'vul', naam: 'Invullen', kort: 'Typ zelf de goede vorm.', vraag: 'Maak het woord tussen haakjes af met de goede uitgang.', hint: 'Bepaal de naamval en het geslacht. Welk lidwoord hoort daarbij?',
      zinnen: ['___ Computer (m) ist zu langsam. (dies-)|Dieser|nom_m', 'Wir kaufen ___ Tisch (m). (dies-)|diesen|akk_m', 'Ich mag ___ Bild (o) nicht. (dies-)|dieses|o', '___ Suppe (v) ist zu heiß. (dies-)|Diese|v_mv', 'Nach ___ Film (m) gehen wir nach Hause. (dies-)|diesem|dat_mo', 'Mit ___ Brille (v) sehe ich gut. (dies-)|dieser|dat_v', 'Ich war noch nie in ___ Bergen (mv). (dies-)|diesen|dat_mv', 'Fast ___ Schüler (m) hat ein Handy. (jed-)|jeder|nom_m', 'Sie trainiert ___ Abend (m). (jed-)|jeden|akk_m', 'Er bringt ___ Kind (o) ein Heft. (jed-)|jedem|dat_mo', '___ Stadt (v) hat eine Post. (jed-)|Jede|v_mv', 'Nach ___ Stunde (v) gibt es eine Pause. (jed-)|jeder|dat_v', '___ Haus (o) hat eine Nummer. (jed-)|Jedes|o', '___ Lehrer (m) unterrichtet euch? (welch-)|Welcher|nom_m', '___ Weg (m) nehmen wir? (welch-)|Welchen|akk_m', '___ Spiel (o) wollt ihr spielen? (welch-)|Welches|o', 'Von ___ Sängerin (v) ist das Lied? (welch-)|welcher|dat_v', 'Mit ___ Stift (m) schreibst du? (welch-)|welchem|dat_mo', '___ Bücher (mv) hast du gelesen? (welch-)|Welche|v_mv', 'Bei ___ Leuten (mv) schläft er? (welch-)|welchen|dat_mv'] }
  ]
};
