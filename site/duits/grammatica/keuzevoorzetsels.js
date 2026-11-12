// Lab "Keuzevoorzetsels". Eigen zinnen (geschreven voor Oefenlab, 2026). Notatie: zie gedeeld/taallab.js.
const O = { m: 'den,dem', v: 'die,der', o: 'das,dem' };
const metOpties = z => `${z}|${O[z.match(/\((m|v|o)\)/)[1]]}`;
export default {
  titel: 'Keuzevoorzetsels: wo of wohin?',
  regels: {
    wo: 'De zin zegt <b>waar</b> iets is (<i lang="de">Wo?</i>): geen verplaatsing. Dan komt de <b>Dativ</b>: <b>dem, der, dem</b>.',
    wohin: 'De zin zegt <b>waarheen</b> iets gaat (<i lang="de">Wohin?</i>): een verplaatsing. Dan komt de <b>Akkusativ</b>: <b>den, die, das</b>.'
  },
  uitleg: {
    wat: 'Negen voorzetsels kunnen met twee naamvallen: <b>in, an, auf, unter, über, vor, hinter, neben, zwischen</b>. Welke naamval je kiest, hangt af van de vraag: <b>Wo?</b> (waar is het?) of <b>Wohin?</b> (waar gaat het naartoe?).',
    tabel: [['Wo? (plaats)', 'Dativ', 'Das Buch liegt auf <b>dem</b> Tisch.'], ['Wohin? (richting)', 'Akkusativ', 'Ich lege das Buch auf <b>den</b> Tisch.']],
    stappen: ['Kijk naar het werkwoord: blijft iets op zijn plaats, of gaat het ergens naartoe?', 'Plaats (liegen, stehen, sitzen, hängen, sein): <b>Wo?</b> → Dativ.', 'Richting (legen, stellen, setzen, gehen, laufen, springen): <b>Wohin?</b> → Akkusativ.'],
    letop: ['<i lang="de">liegen – legen, stehen – stellen, sitzen – setzen</i>: het eerste is een plaats, het tweede een beweging.', 'Vaak trekken voorzetsel en lidwoord samen: <i lang="de">in dem → im, in das → ins, an dem → am</i>.'],
    voorbeelden: [
      { zin: 'Das Buch liegt [auf] dem Tisch.', tekst: 'Het boek ligt er al: <i>Wo?</i> Dus Dativ: <b>dem</b>.' },
      { zin: 'Ich lege das Buch [auf] den Tisch.', tekst: 'Het boek gaat ergens naartoe: <i>Wohin?</i> Dus Akkusativ: <b>den</b>.' },
      { zin: 'Die Katze sitzt [unter] dem Stuhl.', tekst: 'De kat zit daar: <i>Wo?</i> Dus Dativ: <b>dem</b>.' }
    ]
  },
  stappen: [
    { id: 'klik', vorm: 'klik', naam: 'Herkennen', kort: 'Zoek het voorzetsel.', vraag: 'Klik het voorzetsel aan.', hint: 'Zoek <b>in, an, auf, unter, über, vor, hinter, neben</b> of <b>zwischen</b>.',
      zinnen: ['Das Buch liegt [auf] dem Tisch.||wo', 'Ich lege das Buch [auf] den Tisch.||wohin', 'Die Katze sitzt [unter] dem Stuhl.||wo', 'Die Katze läuft [unter] den Stuhl.||wohin', 'Das Bild hängt [über] dem Sofa.||wo', 'Wir hängen das Bild [über] das Sofa.||wohin', 'Der Hund liegt [vor] der Tür.||wo', 'Er stellt die Schuhe [vor] die Tür.||wohin', 'Das Fahrrad steht [hinter] dem Haus.||wo', 'Sie stellt das Fahrrad [hinter] das Haus.||wohin', 'Ich sitze [neben] der Lehrerin.||wo', 'Setz dich [neben] die Lehrerin.||wohin', 'Die Lampe steht [zwischen] dem Bett und dem Schrank.||wo', 'Wir wohnen [in] der Stadt.||wo', 'Wir fahren [in] die Stadt.||wohin', 'Das Poster hängt [an] der Wand.||wo', 'Ich hänge das Poster [an] die Wand.||wohin', 'Der Ball liegt [hinter] dem Baum.||wo', 'Das Kind springt [auf] das Bett.||wohin', 'Die Tasche steht [neben] dem Tisch.||wo'] },
    { id: 'kies', vorm: 'kies', naam: 'Kiezen', kort: 'Wo of wohin? Kies het lidwoord.', vraag: 'Welk lidwoord past? (m), (v) of (o).', hint: 'Plaats (Wo?): Dativ. Richting (Wohin?): Akkusativ.',
      zinnen: ['Das Buch liegt auf ___ Tisch (m).|dem|wo', 'Ich lege das Buch auf ___ Tisch (m).|den|wohin', 'Die Katze sitzt unter ___ Bett (o).|dem|wo', 'Die Katze läuft unter ___ Bett (o).|das|wohin', 'Das Bild hängt an ___ Wand (v).|der|wo', 'Er hängt das Bild an ___ Wand (v).|die|wohin', 'Der Hund liegt vor ___ Sofa (o).|dem|wo', 'Der Hund springt auf ___ Sofa (o).|das|wohin', 'Wir stehen vor ___ Schule (v).|der|wo', 'Wir gehen in ___ Schule (v).|die|wohin', 'Das Auto steht hinter ___ Haus (o).|dem|wo', 'Sie fährt das Auto hinter ___ Haus (o).|das|wohin', 'Ich sitze neben ___ Freund (m).|dem|wo', 'Ich setze mich neben ___ Freund (m).|den|wohin', 'Die Lampe hängt über ___ Tisch (m).|dem|wo', 'Er hängt die Lampe über ___ Tisch (m).|den|wohin', 'Die Schuhe stehen unter ___ Stuhl (m).|dem|wo', 'Sie stellt die Schuhe unter ___ Stuhl (m).|den|wohin', 'Das Kind spielt in ___ Küche (v).|der|wo', 'Das Kind läuft in ___ Küche (v).|die|wohin'].map(metOpties) },
    { id: 'vul', vorm: 'vul', naam: 'Invullen', kort: 'Typ zelf het lidwoord.', vraag: 'Typ het lidwoord: <i>den</i>, <i>die</i>, <i>das</i>, <i>dem</i> of <i>der</i>.', hint: 'Plaats (Wo?): dem, der, dem. Richting (Wohin?): den, die, das.',
      zinnen: ['Die Tasche liegt auf ___ Stuhl (m).|dem|wo', 'Ich lege die Tasche auf ___ Stuhl (m).|den|wohin', 'Der Ball liegt unter ___ Auto (o).|dem|wo', 'Der Ball rollt unter ___ Auto (o).|das|wohin', 'Die Uhr hängt an ___ Wand (v).|der|wo', 'Sie hängt die Uhr an ___ Wand (v).|die|wohin', 'Die Kinder spielen hinter ___ Haus (o).|dem|wo', 'Die Kinder laufen hinter ___ Haus (o).|das|wohin', 'Der Lehrer steht vor ___ Klasse (v).|der|wo', 'Der Lehrer geht vor ___ Klasse (v).|die|wohin', 'Das Handy liegt neben ___ Computer (m).|dem|wo', 'Ich lege das Handy neben ___ Computer (m).|den|wohin', 'Der Vogel sitzt auf ___ Baum (m).|dem|wo', 'Der Vogel fliegt auf ___ Baum (m).|den|wohin', 'Wir wohnen in ___ Stadt (v).|der|wo', 'Wir ziehen in ___ Stadt (v).|die|wohin', 'Das Bild hängt über ___ Bett (o).|dem|wo', 'Ich hänge das Bild über ___ Bett (o).|das|wohin', 'Die Katze schläft unter ___ Tisch (m).|dem|wo', 'Die Katze springt auf ___ Tisch (m).|den|wohin'] }
  ]
};
