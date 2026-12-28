// Lab "Vraagwoorden". Eigen zinnen (geschreven voor Oefenlab, 2026). Notatie: zie gedeeld/taallab.js.
import HULP from './hulp/vraagwoorden.js';

export default {
  hulp: HULP,
  titel: 'Vraagwoorden: wer, was, wo, wann …',
  regels: {
    wer: '<b>Wer</b> = wie. Je vraagt naar een persoon.',
    was: '<b>Was</b> = wat. Je vraagt naar een ding of naar wat iemand doet.',
    wann: '<b>Wann</b> = wanneer, hoe laat. Je vraagt naar een tijd.',
    warum: '<b>Warum</b> = waarom. Je vraagt naar een reden. Het antwoord begint vaak met <i lang="de">weil</i>.',
    wie: '<b>Wie</b> = hoe. Ook in <i lang="de">wie alt, wie lange, wie viel, wie spät</i>.',
    wo: '<b>Wo</b> = waar. Iemand of iets <b>is</b> daar.',
    wohin: '<b>Wohin</b> = waarheen. Er is een beweging <b>ernaartoe</b>.',
    woher: '<b>Woher</b> = waarvandaan. Vaak met <i lang="de">kommen</i>.',
    welk: '<b>Welcher, welche, welches</b> = welk of welke. De uitgang past bij het woord erachter: <i lang="de">welcher Tag, welche Farbe, welches Buch</i>.'
  },
  uitleg: {
    wat: 'Met een vraagwoord vraag je naar iets wat je nog niet weet. Bijna alle Duitse vraagwoorden beginnen met een <b>w</b>. Daarna komt het <b>werkwoord</b>, en dan het onderwerp: <i lang="de">Wann kommst du?</i>',
    tabel: [['wer', 'wie', 'een persoon'], ['was', 'wat', 'een ding'], ['wann', 'wanneer', 'een tijd'], ['warum', 'waarom', 'een reden'], ['wie', 'hoe', 'een manier'], ['wie viel, wie viele', 'hoeveel', 'een aantal'], ['wo', 'waar', 'een plaats'], ['wohin', 'waarheen', 'ergens naartoe'], ['woher', 'waarvandaan', 'ergens vandaan'], ['welcher, welche, welches', 'welk(e)', 'een keuze']],
    stappen: ['Bedenk het antwoord: is dat een persoon, een ding, een tijd, een plaats of een reden?', 'Kies het vraagwoord dat daarbij hoort.', 'Bij een plaats: beweegt er iets? Ernaartoe is <b>wohin</b>, ervandaan is <b>woher</b>, geen beweging is <b>wo</b>.', 'Zet het werkwoord direct achter het vraagwoord.'],
    letop: ['Pas op: Duits <b>wer</b> is <i>wie</i>, en Duits <b>wie</b> is <i>hoe</i>.', 'Duits <b>wo</b> is <i>waar</i>. Het heeft niets te maken met <i lang="de">wer</i>.', '<i lang="de">Wie heißt du?</i> betekent letterlijk: hoe heet jij? Net als in het Nederlands.', '<i lang="de">Wie viel</i> gebruik je bij iets wat je niet telt (<i lang="de">Geld</i>), <i lang="de">wie viele</i> bij dingen die je telt (<i lang="de">Freunde</i>).'],
    voorbeelden: [
      { id: 'vb-wer', zin: '[Wer] ist das?', tekst: 'Het antwoord is een persoon: <b>wer</b>.' },
      { id: 'vb-wohin', zin: '[Wohin] fährt der Bus?', tekst: 'De bus rijdt ergens naartoe: <b>wohin</b>.' },
      { id: 'vb-woher', zin: '[Woher] kommt der Käse?', tekst: 'De kaas komt ergens vandaan: <b>woher</b>.' },
      { id: 'vb-wie', zin: '[Wie] alt ist dein Hund?', tekst: '<i>Hoe oud</i>: <b>wie</b> alt.' }
    ]
  },
  stappen: [
    { id: 'klik', vorm: 'klik', naam: 'Herkennen', kort: 'Zoek het vraagwoord.', vraag: 'Klik het vraagwoord aan. Bij <i>hoe lang</i>, <i>hoeveel</i> en zo klik je alleen het woord voor <i>hoe</i> aan.', hint: 'Het vraagwoord begint met een <b>w</b>. Het staat meestal vooraan, maar soms midden in de zin.',
      zinnen: ['[Wer] ist das?||wer', '[Was] machst du heute?||was', '[Wann] beginnt der Film?||wann', '[Warum] weinst du?||warum', '[Wie] heißt deine Schwester?||wie', '[Wo] ist mein Handy?||wo', '[Wohin] fährst du im Sommer?||wohin', '[Woher] kommst du?||woher', '[Welche] Farbe magst du?||welk', 'Weißt du, [wo] Anna wohnt?||wo', 'Sag mir, [wann] du kommst.||wann', '[Wer] hat das Fenster geöffnet?||wer', '[Wie] lange dauert die Fahrt?||wie', 'Ich weiß nicht, [warum] er lacht.||warum', '[Was] willst du werden?||was', '[Wohin] gehen wir morgen?||wohin', 'Und [woher] weißt du das?||woher', '[Welcher] Tag ist heute?||welk', 'Kannst du sagen, [wer] das war?||wer', '[Wie] viele Freunde hast du?||wie'] },
    { id: 'kies', vorm: 'kies', naam: 'Kiezen', kort: 'Kies het vraagwoord bij het antwoord.', vraag: 'Lees ook het antwoord. Welk vraagwoord past?', hint: 'Is het antwoord een persoon, een ding, een tijd, een plaats of een reden?',
      zinnen: ['___ kocht heute? Mein Vater.|wer|wer|wer,wie,wo', '___ isst du? Eine Pizza.|was|was|wer,was,wann', '___ kommst du? Um acht Uhr.|wann|wann|wann,wo,warum', '___ lachst du? Weil es lustig ist.|warum|warum|wann,wie,warum', '___ geht es dir? Sehr gut.|wie|wie|was,wie,wer', '___ wohnst du? In Hamburg.|wo|wo|wo,wohin,woher', '___ gehst du? Ins Kino.|wohin|wohin|wo,wohin,woher', '___ kommt dein Freund? Aus Polen.|woher|woher|wo,wohin,woher', '___ Buch liest du? Das blaue.|welches|welk|welcher,welche,welches', '___ ist deine Lehrerin? Frau Klein.|wer|wer|wie,wer,was', '___ alt bist du? Vierzehn.|wie|wie|wer,was,wie', '___ liegt mein Schlüssel? Auf dem Tisch.|wo|wo|wo,wohin,wann', '___ reist ihr? Nach Italien.|wohin|wohin|wohin,wo,woher', '___ hast du Geburtstag? Im Mai.|wann|wann|wer,wann,wo', '___ steht auf dem Tisch? Eine Lampe.|was|was|was,wer,wo', '___ Hose ist neu? Die schwarze.|welche|welk|welcher,welche,welches', '___ schläfst du nicht? Weil es zu laut ist.|warum|warum|warum,was,wie', '___ kommt der Zug? Aus München.|woher|woher|wohin,woher,wo', '___ hilft dir? Meine Oma.|wer|wer|was,wer,wie', '___ viel kostet das? Zehn Euro.|wie|wie|was,wo,wie'] },
    { id: 'vul', vorm: 'vul', naam: 'Invullen', kort: 'Typ zelf het vraagwoord.', vraag: 'Typ het vraagwoord. Het Nederlandse woord staat tussen haakjes.', hint: 'Bijna alle vraagwoorden beginnen met een w. Pas op met wer en wie.',
      zinnen: ['___ wohnt hier? (wie)|wer|wer', '___ ist dein Lieblingslehrer? (wie)|wer|wer', '___ kostet das T-Shirt? (wat)|was|was', '___ hast du in der Tasche? (wat)|was|was', '___ fängt die Schule an? (wanneer)|wann|wann', '___ sind die Ferien? (wanneer)|wann|wann', '___ lernst du Deutsch? (waarom)|warum|warum', '___ bist du so müde? (waarom)|warum|warum', '___ schreibt man das? (hoe)|wie|wie', '___ spät ist es? (hoe)|wie|wie', '___ ist die Toilette? (waar)|wo|wo', '___ arbeitet deine Mutter? (waar)|wo|wo', '___ fahrt ihr im Winter? (waarheen)|wohin|wohin', '___ bringst du das Paket? (waarheen)|wohin|wohin', '___ kommen deine Großeltern? (waarvandaan)|woher|woher', '___ hast du den schönen Pullover? (waarvandaan)|woher|woher', '___ Kleid (o) nimmst du? (welk)|welches|welk', '___ Musik (v) hörst du? (welke)|welche|welk', '___ Bus (m) fährt zum Bahnhof? (welke)|welcher|welk', '___ kann mir helfen? (wie)|wer|wer'] }
  ]
};
