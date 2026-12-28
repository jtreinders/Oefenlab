// Lab "Meervoud". Eigen zinnen (geschreven voor Oefenlab, 2026). Notatie: zie gedeeld/taallab.js.
import HULP from './hulp/meervoud.js';

export default {
  hulp: HULP,
  titel: 'Meervoud',
  regels: {
    e: 'Dit woord krijgt in het meervoud <b>-e</b>, soms met een umlaut: <i lang="de">der Hund → die Hunde, der Stuhl → die Stühle</i>.',
    er: 'Dit woord krijgt in het meervoud <b>-er</b>, vaak met een umlaut: <i lang="de">das Kind → die Kinder, das Buch → die Bücher</i>.',
    n: 'Dit woord krijgt in het meervoud <b>-n</b> of <b>-en</b>: <i lang="de">die Lampe → die Lampen, die Frau → die Frauen</i>. Dat geldt voor de meeste vrouwelijke woorden (niet voor alle: <i lang="de">die Stadt → die Städte</i>).',
    s: 'Dit woord krijgt in het meervoud <b>-s</b>: <i lang="de">das Auto → die Autos</i>. Dat geldt voor veel leenwoorden en woorden op -a, -o, -y.',
    gelijk: 'Dit woord krijgt <b>geen uitgang</b>, soms wel een umlaut: <i lang="de">der Lehrer → die Lehrer, der Apfel → die Äpfel</i>. Dat geldt voor veel woorden op -er, -el, -en en -chen.'
  },
  uitleg: {
    wat: 'Het Duitse meervoud heeft <b>vijf manieren</b>. Er zijn vuistregels, maar je leert het meervoud het best meteen bij het woord: <i lang="de">der Hund, die Hunde</i>. Het lidwoord is in het meervoud altijd <b>die</b>.',
    tabel: [['-e', 'der Hund', 'die Hund<b>e</b>'], ['-e + umlaut', 'der Stuhl', 'die St<b>ü</b>hl<b>e</b>'], ['-er', 'das Kind', 'die Kind<b>er</b>'], ['-(e)n', 'die Lampe', 'die Lampe<b>n</b>'], ['-s', 'das Auto', 'die Auto<b>s</b>'], ['geen uitgang', 'der Lehrer', 'die Lehrer']],
    stappen: ['Is het een vrouwelijk woord? Meestal <b>-n</b> of <b>-en</b>.', 'Eindigt het op -er, -el, -en of -chen? Meestal geen uitgang.', 'Is het een leenwoord of eindigt het op -o, -a, -y? Meestal <b>-s</b>.', 'Korte mannelijke woorden: vaak <b>-e</b>. Korte onzijdige woorden: vaak <b>-er</b>.'],
    letop: ['De umlaut (ä, ö, ü) hoort bij het meervoud: <i lang="de">Buch → Bücher, Hand → Hände</i>.', 'Bij het typen kun je de knoppen ä, ö, ü gebruiken.', 'Een Duits zelfstandig naamwoord schrijf je altijd met een <b>hoofdletter</b>: <i lang="de">Hunde</i>, niet <i lang="de">hunde</i>. Bij Invullen telt de hoofdletter mee.', 'Dit zijn vuistregels. Er zijn uitzonderingen.'],
    voorbeelden: [
      { id: 'vb-hunde', zin: 'Die [Hunde] spielen im Garten.', tekst: '<i>Hund</i> krijgt <b>-e</b>: Hunde.' },
      { id: 'vb-kinder', zin: 'Die [Kinder] lachen.', tekst: '<i>Kind</i> krijgt <b>-er</b>: Kinder.' },
      { id: 'vb-schwestern', zin: 'Ich habe zwei [Schwestern].', tekst: '<i>Schwester</i> is vrouwelijk en krijgt <b>-n</b>: Schwestern.' }
    ]
  },
  stappen: [
    { id: 'klik', vorm: 'klik', naam: 'Herkennen', kort: 'Zoek het woord in het meervoud.', vraag: 'Klik het zelfstandig naamwoord in het meervoud aan.', hint: 'Het staat achter <b>die</b>, een getal of <b>viele</b>.',
      zinnen: ['Die [Hunde] spielen im Garten.||e', 'Die [Kinder] lachen.||er', 'Ich habe zwei [Schwestern].||n', 'Wir haben zwei [Autos].||s', 'Die [Lehrer] sind nett.||gelijk', 'Er kauft drei [Bücher].||er', 'Die [Stühle] sind neu.||e', 'Sie hat viele [Taschen].||n', 'Ich mache viele [Fotos].||s', 'Die [Äpfel] sind rot.||gelijk', 'Wir sehen zwei [Häuser].||er', 'Die [Tage] sind kurz.||e', 'Die [Blumen] sind schön.||n', 'Er hat zwei [Handys].||s', 'Die [Fenster] sind offen.||gelijk', 'Ich esse zwei [Eier].||er', 'Die [Freunde] kommen heute.||e', 'Sie hat drei [Katzen].||n', 'Die [Babys] schlafen.||s', 'Ich habe zwei [Brüder].||gelijk'] },
    { id: 'kies', vorm: 'kies', naam: 'Kiezen', kort: 'Kies het goede meervoud.', vraag: 'Welk meervoud is goed?', hint: 'Vrouwelijk: meestal -n. Leenwoord: meestal -s. Woorden op -er, -el, -en: meestal geen uitgang.',
      zinnen: ['Ich habe zwei ___.|Hunde|e|Hunde,Hunden,Hunds', 'Die ___ spielen draußen.|Kinder|er|Kinde,Kinder,Kinds', 'Wir haben drei ___.|Lampen|n|Lampe,Lampen,Lampes', 'Sie haben zwei ___.|Autos|s|Auto,Autoen,Autos', 'Die ___ kommen gleich.|Lehrer|gelijk|Lehrer,Lehrern,Lehrers', 'Er liest viele ___.|Bücher|er|Buche,Bücher,Buchs', 'Die ___ sind kaputt.|Stühle|e|Stühle,Stuhlen,Stuhls', 'Die ___ sind nett.|Frauen|n|Fraue,Frauen,Fraus', 'Ich habe zwei ___.|Hobbys|s|Hobby,Hobbyen,Hobbys', 'Die ___ sind groß.|Zimmer|gelijk|Zimmer,Zimmern,Zimmers', 'Die ___ sind alt.|Häuser|er|Hause,Häuser,Hauss', 'Zwei ___ fahren ab.|Züge|e|Züge,Zugen,Zugs', 'Die ___ sind lang.|Straßen|n|Straße,Straßen,Straßes', 'In der Stadt sind zwei ___.|Kinos|s|Kino,Kinoen,Kinos', 'Die ___ sind süß.|Äpfel|gelijk|Äpfel,Apfeln,Apfels', 'Ich sehe zwei ___.|Männer|er|Manne,Männer,Manns', 'Die ___ sind schön.|Städte|e|Städte,Stadten,Stadts', 'Ich habe drei ___.|Uhren|n|Uhre,Uhren,Uhrs', 'Die ___ sind teuer.|Hotels|s|Hotel,Hotelen,Hotels', 'Die ___ singen.|Vögel|gelijk|Vögel,Vogeln,Vogels'] },
    { id: 'vul', vorm: 'vul', exact: true, naam: 'Invullen', kort: 'Typ zelf het meervoud.', vraag: 'Typ het meervoud van het woord tussen haakjes.', hint: 'Let op de uitgang (-e, -er, -n, -s of niets), op de umlaut en op de hoofdletter.',
      zinnen: ['Ich habe zwei ___ (Hund).|Hunde|e', 'Die ___ (Kind) sind müde.|Kinder|er', 'Wir kaufen zwei ___ (Lampe).|Lampen|n', 'Sie haben drei ___ (Auto).|Autos|s', 'Die ___ (Lehrer) sind streng.|Lehrer|gelijk', 'Er hat viele ___ (Buch).|Bücher|er', 'Die ___ (Tisch) sind rund.|Tische|e', 'Ich habe zwei ___ (Schwester).|Schwestern|n', 'Wir machen viele ___ (Foto).|Fotos|s', 'Die ___ (Fenster) sind zu.|Fenster|gelijk', 'Ich sehe drei ___ (Haus).|Häuser|er', 'Meine ___ (Freund) sind lustig.|Freunde|e', 'Sie kauft ___ (Blume).|Blumen|n', 'Er hat zwei ___ (Handy).|Handys|s', 'Die ___ (Apfel) sind grün.|Äpfel|gelijk', 'Die ___ (Bild) sind schön.|Bilder|er', 'Die ___ (Stuhl) stehen im Zimmer.|Stühle|e', 'Wir haben viele ___ (Frage).|Fragen|n', 'Die Stadt hat zwei ___ (Park).|Parks|s', 'Ich habe zwei ___ (Bruder).|Brüder|gelijk'] }
  ]
};
