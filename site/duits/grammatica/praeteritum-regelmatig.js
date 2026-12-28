// Lab "Verleden tijd: regelmatig". Eigen zinnen (geschreven voor Oefenlab, 2026). Notatie: zie gedeeld/taallab.js.
import HULP from './hulp/praeteritum-regelmatig.js';

export default {
  hulp: HULP,
  titel: 'Verleden tijd: wohnte, arbeitete',
  regels: {
    ev: 'Bij <b>ich</b> en <b>er, sie, es</b>: stam + <b>-te</b>. Ze zijn gelijk: <i lang="de">ich wohnte, er wohnte</i>.',
    du: 'Bij <b>du</b>: stam + <b>-test</b>: <i lang="de">du wohntest</i>.',
    mv: 'Bij <b>wir</b> en <b>sie</b> (meervoud): stam + <b>-ten</b>: <i lang="de">wir wohnten</i>.',
    ihr: 'Bij <b>ihr</b>: stam + <b>-tet</b>: <i lang="de">ihr wohntet</i>.',
    e: 'De stam eindigt op <b>-t</b> of <b>-d</b>, of op een lastige groep als <b>-ffn</b> of <b>-chn</b>. Dan komt er een <b>e</b> tussen: <i lang="de">arbeit<b>e</b>te, öffn<b>e</b>te</i>.',
    meng: '<i lang="de">Bringen, denken, kennen, nennen</i> en <i lang="de">rennen</i> krijgen de uitgang -te, maar ook een andere klinker: <i lang="de">brachte, dachte, kannte, nannte, rannte</i>.'
  },
  uitleg: {
    wat: 'Het <b>Präteritum</b> is de verleden tijd van één woord: <i>ik woonde</i>. Je leest hem vooral in verhalen, boeken en nieuwsberichten. In een gesprek gebruik je meestal het Perfekt. Bij regelmatige werkwoorden zet je <b>-te</b> achter de stam.',
    tabel: [['', 'wohnen', 'arbeiten', 'denken'], ['ich', 'wohn<b>te</b>', 'arbeit<b>ete</b>', 'd<b>ach</b>te'], ['du', 'wohn<b>test</b>', 'arbeit<b>etest</b>', 'dachtest'], ['er, sie, es', 'wohn<b>te</b>', 'arbeit<b>ete</b>', 'dachte'], ['wir', 'wohn<b>ten</b>', 'arbeit<b>eten</b>', 'dachten'], ['ihr', 'wohn<b>tet</b>', 'arbeit<b>etet</b>', 'dachtet'], ['sie, Sie', 'wohn<b>ten</b>', 'arbeit<b>eten</b>', 'dachten']],
    stappen: ['Haal <b>-en</b> van het werkwoord af. Je hebt de stam: <i lang="de">wohn-</i>.', 'Eindigt de stam op -t of -d? Zet er een <b>e</b> achter: <i lang="de">arbeite-</i>.', 'Zet er <b>-te</b> achter.', 'Zoek het onderwerp en maak de uitgang af: <b>-test</b> bij du, <b>-ten</b> bij wir en sie, <b>-tet</b> bij ihr.'],
    letop: ['Het Duits kent geen verschil tussen -te en -de. Het is altijd een <b>t</b>: <i>woonde</i> = <i lang="de">wohn<b>te</b></i>.', 'De ik-vorm en de er-vorm zijn gelijk. Zet dus geen -t achter er: <i lang="de">er wohnte</i>.', 'Sterke werkwoorden doen het anders: <i lang="de">ich ging, ich kam</i>. Die hebben een eigen lab.'],
    voorbeelden: [
      { id: 'vb-wohnte', zin: 'Früher [wohnte] Emma in Köln.', tekst: 'Stam <i>wohn</i> + <b>te</b>. Emma is <b>er, sie, es</b>.' },
      { id: 'vb-arbeitete', zin: 'Mein Opa [arbeitete] bei der Bahn.', tekst: 'De stam <i>arbeit</i> eindigt op een t. Daarom <b>arbeit-e-te</b>.' },
      { id: 'vb-dachte', zin: 'Ich [dachte] an dich.', tekst: '<i>Denken</i> krijgt -te én een andere klinker: <b>dachte</b>.' }
    ]
  },
  stappen: [
    { id: 'klik', vorm: 'klik', naam: 'Herkennen', kort: 'Zoek de verleden tijd.', vraag: 'Klik het werkwoord in de verleden tijd aan.', hint: 'Zoek een woord met <b>-te, -test, -ten</b> of <b>-tet</b> achter de stam.',
      zinnen: ['Der Junge [spielte] im Garten.||ev', 'Wir [lachten] über den Witz.||mv', 'Es [regnete] den ganzen Tag.||e', 'Ich [kaufte] ein neues Rad.||ev', 'Die Kinder [tanzten] im Regen.||mv', 'Du [sagtest] kein Wort.||du', 'Sie [öffnete] langsam das Fenster.||e', 'Ihr [machtet] viel Lärm.||ihr', 'Der Hund [rannte] zum Tor.||meng', 'Am Abend [kochte] Papa Suppe.||ev', 'Wir [warteten] auf den Bus.||e', 'Niemand [kannte] den Mann.||meng', 'Die Gäste [dankten] dem Koch.||mv', 'Früher [glaubte] ich an Geister.||ev', 'Oma [brachte] uns Kuchen.||meng', 'Das Buch [kostete] zehn Euro.||e', 'Lange [suchten] sie den Schlüssel.||mv', 'Der Lehrer [erklärte] die Aufgabe.||ev', 'Im Sommer [badeten] wir im See.||e', 'Du [fragtest] nach dem Weg.||du'] },
    { id: 'kies', vorm: 'kies', naam: 'Kiezen', kort: 'Kies de goede uitgang.', vraag: 'Welke vorm in de verleden tijd past in de zin?', hint: 'Zoek eerst het onderwerp. Kijk daarna of de stam op -t of -d eindigt.',
      zinnen: ['Lukas ___ gestern Fußball.|spielte|ev|spielte,spieltet,spielde', 'Wir ___ das ganze Haus.|putzten|mv|putzte,putzten,putztet', 'Ich ___ zwei Stunden auf dich.|wartete|e|warte,wartete,warteten', 'Du ___ immer so laut.|lachtest|du|lachte,lachtest,lachtet', 'Meine Eltern ___ damals in Wien.|lebten|mv|lebte,lebten,lebtet', 'Ihr ___ nie eure Hausaufgaben.|machtet|ihr|machtet,machten,machtest', 'Das Handy ___ achtzig Euro.|kostete|e|kostte,kostete,kosteten', 'Sie ___ mir ein Glas Wasser.|brachte|meng|bringte,brachte,brachten', 'Ich ___ ihren Namen nicht.|kannte|meng|kennte,kannte,kannten', 'Der Arzt ___ die Tür.|öffnete|e|öffnte,öffnete,öffneten', 'Die Schüler ___ dem Lehrer zu.|hörten|mv|hörte,hörtet,hörten', 'Er ___ oft an seine Oma.|dachte|meng|denkte,dachte,dachten', 'Anna ___ einen Brief auf den Tisch.|legte|ev|legte,legde,legtet', 'Wir ___ jeden Tag im Büro.|arbeiteten|e|arbeitten,arbeiteten,arbeitete', '___ du mich gestern?|Suchtest|du|Suchtet,Suchtest,Suchte', 'Das Mädchen ___ ein Bild.|malte|ev|malte,malten,maltet', 'Man ___ ihn den König.|nannte|meng|nennte,nannte,nannten', 'Ihr ___ zu spät.|antwortetet|e|antwortet,antwortetet,antworteten', 'Die Nachbarn ___ ein großes Haus.|bauten|mv|baute,bauten,bautet', 'Früher ___ ich Briefmarken.|sammelte|ev|sammelte,sammelde,sammelten'] },
    { id: 'vul', vorm: 'vul', naam: 'Invullen', kort: 'Typ zelf de verleden tijd.', vraag: 'Zet het werkwoord tussen haakjes in de verleden tijd (Präteritum).', hint: 'Stam + te. Daarna de uitgang van het onderwerp. Denk aan de extra e na -t en -d.',
      zinnen: ['Ich ___ gestern eine Jacke. (kaufen)|kaufte|ev', 'Er ___ die Musik zu laut. (machen)|machte|ev', 'Wir ___ lange über den Film. (reden)|redeten|e', 'Du ___ mir die Wahrheit. (sagen)|sagtest|du', 'Die Katze ___ unter dem Bett. (warten)|wartete|e', 'Meine Schwester ___ den Wecker nicht. (hören)|hörte|ev', 'Die Mädchen ___ in einer Gruppe. (tanzen)|tanzten|mv', 'Ihr ___ ein Zelt. (brauchen)|brauchtet|ihr', 'Der Verkäufer ___ freundlich. (lächeln)|lächelte|ev', 'Im Urlaub ___ es nie. (regnen)|regnete|e', 'Wir ___ einen Spaziergang. (machen)|machten|mv', 'Ich ___ sofort an dich. (denken)|dachte|meng', 'Der Bote ___ ein Paket. (bringen)|brachte|meng', 'Alle ___ das Lied. (kennen)|kannten|meng', 'Du ___ auf meine Frage. (antworten)|antwortetest|e', 'Tom ___ das Auto. (reparieren)|reparierte|ev', 'Die Touristen ___ das Schloss. (besuchen)|besuchten|mv', 'Lena ___ ihren Koffer. (packen)|packte|ev', 'Ihr ___ über alles. (lachen)|lachtet|ihr', 'Das Kind ___ die Sterne. (zählen)|zählte|ev', 'Die Männer ___ zum Bahnhof. (rennen)|rannten|meng'] }
  ]
};
