/* Vragenbank: Duits, grammatica (havo/vwo, vanaf klas 3)
   Eigen vragen bij Grammatica bovenbouw: alles (duits/grammatica/bovenbouw.html). Eén leerdoel per onderdeel van het lab;
   de link gaat naar dat onderdeel. Uitleg in het Nederlands, zinnen in het Duits. Umlaut en ß tellen mee (exact:'taal').
   Velden: zie banken/LEESMIJ.txt. */
(function(){
const TEKENS=['ä','ö','ü','ß'];
const L=(lab,naam)=>['../duits/grammatica/bovenbouw.html?onderdeel='+lab+'&tab=uitleg','Oefen dit in Grammatica bovenbouw: alles – '+naam];
const W=(id,rtti,ld,q,a,uitleg)=>({id,rtti,ld,type:'woord',q,a:Array.isArray(a)?a:[a],exact:'taal',taal:'de',tekens:TEKENS,uitleg});
const K=(id,rtti,ld,q,opts,uitleg,ftag)=>Object.assign({id,rtti,ld,type:'mc',q,opts,a:0,uitleg},ftag?{ftag}:{});
const P=(id,rtti,ld,q,paren,uitleg)=>({id,rtti,ld,type:'koppel',q,paren,p:3,uitleg});

TOETSLAB.add({
 id:'duits-bovenbouw', soorten:true, vak:'duits', titel:'Duits: grammatica bovenbouw', jaren:[3,4,5], niveaus:['havo','vwo'],
 omschrijving:'Verleden tijd, sterke werkwoorden, würde en hätte, alle naamvallen, bijvoeglijk naamwoord, vergelijken en naar.',
 foutsoorten:{
  puntjes:{t:'Je zet puntjes waar ze niet horen, of je vergeet ze',tip:'Echt gebeurd: geen puntjes (konnte, wurde). Wens of beleefde vraag: wel puntjes (könnte, würde).'},
  naamval:{t:'Je kiest de verkeerde naamval',tip:'Kijk eerst naar het voorzetsel, dan naar het zinsdeel en pas daarna naar het geslacht.'},
  uitgang:{t:'Je kiest de verkeerde uitgang',tip:'Kijk welke letter het lidwoord al laat zien. Die letter staat maar één keer in het groepje.'},
  nederlands:{t:'Je vertaalt te letterlijk uit het Nederlands',tip:'Zo groot als is so groß wie. Groter dan is größer als.'},
 },
 leerdoelen:[
  {id:'praeteritum-regelmatig',t:'Je kunt de verleden tijd van regelmatige werkwoorden maken: wohnte, arbeitete, dachte.',lab:L('praeteritum-regelmatig','verleden tijd: regelmatig')},
  {id:'praeteritum-modaal',t:'Je kunt konnte, musste, durfte, mochte en wusste gebruiken.',lab:L('praeteritum-modaal','verleden tijd: modaal')},
  {id:'sterke-werkwoorden-vormen',t:'Je kent de drie vormen van veel sterke werkwoorden.',lab:L('sterke-werkwoorden-vormen','sterke werkwoorden: drie vormen')},
  {id:'wuerde-haette',t:'Je kunt met würde, hätte, wäre en könnte een wens of een beleefde vraag maken.',lab:L('wuerde-haette','würde, könnte, hätte')},
  {id:'naamval-kiezen',t:'Je kunt stap voor stap de goede naamval vinden.',lab:L('naamval-kiezen','welke naamval hoort hier?')},
  {id:'dieser-jeder-welcher',t:'Je kunt dieser, jeder en welcher de goede uitgang geven.',lab:L('dieser-jeder-welcher','dieser, jeder, welcher')},
  {id:'mein-kein-naamvallen',t:'Je kunt mein, dein, unser en kein in elke naamval gebruiken.',lab:L('mein-kein-naamvallen','mein en kein in elke naamval')},
  {id:'genitiv',t:'Je kunt met de Genitiv zeggen van wie of waarvan iets is.',lab:L('genitiv','Genitiv')},
  {id:'bijvoeglijk-na-der',t:'Je kunt het bijvoeglijk naamwoord na der, die en das de goede uitgang geven.',lab:L('bijvoeglijk-na-der','bijvoeglijk naamwoord na der')},
  {id:'bijvoeglijk-na-ein',t:'Je kunt het bijvoeglijk naamwoord na ein, mein en kein de goede uitgang geven.',lab:L('bijvoeglijk-na-ein','bijvoeglijk naamwoord na ein')},
  {id:'vergelijken',t:'Je kunt vergelijken met als, wie en am …-sten.',lab:L('vergelijken','vergelijken')},
  {id:'welk-voorzetsel',t:'Je kunt voor naar kiezen tussen nach, zu, in, an en auf.',lab:L('welk-voorzetsel','welk voorzetsel: naar')},
 ],
 vragen:[
 /* ---------- verleden tijd: regelmatig ---------- */
 W('db1','T1','praeteritum-regelmatig','Zet in het Präteritum: “Er … die ganze Nacht.” (tanzen)','tanzte','Stam tanz + te. Bij er komt er niets meer achter.'),
 W('db2','T1','praeteritum-regelmatig','Zet in het Präteritum: “Wir … auf den Zug.” (warten)','warteten','De stam wart eindigt op een t: er komt een e tussen. Bij wir eindigt het op -ten.'),
 K('db3','T1','praeteritum-regelmatig','Welke zin is goed? (Zij bracht de post.)',['Sie brachte die Post.','Sie bringte die Post.','Sie brachtet die Post.','Sie bracht die Post.'],'Bringen krijgt een andere klinker én -te: brachte.'),
 K('db4','T2','praeteritum-regelmatig','Waarom schrijf je <i lang="de">er redete</i> en niet <i lang="de">er redte</i>?',['De stam eindigt op een d.','Reden is een sterk werkwoord.','Na er komt altijd -ete.','Het is een voltooid deelwoord.'],'Eindigt de stam op -d of -t, dan komt er een e voor de uitgang.'),
 /* ---------- verleden tijd: modaal ---------- */
 W('db5','T1','praeteritum-modaal','Zet in het Präteritum: “Ich … gestern zu Hause bleiben.” (müssen)','musste','De puntjes verdwijnen: musste.'),
 K('db6','T1','praeteritum-modaal','Vul in: “Gestern … wir nicht kommen.” (konden)',['konnten','könnten','konnte','können'],'Echt gebeurd, dus zonder puntjes. Bij wir: konnten.',[null,'puntjes',null,null]),
 K('db7','T2','praeteritum-modaal','Welke zin betekent: ik mocht niet mee van mijn ouders?',['Ich durfte nicht mitkommen.','Ich mochte nicht mitkommen.','Ich möchte nicht mitkommen.','Ich konnte nicht mitkommen.'],'Toestemming is dürfen: durfte.'),
 W('db8','T1','praeteritum-modaal','Zet in het Präteritum: “Niemand … die Antwort.” (wissen)','wusste','Wissen krijgt een u: wusste.'),
 /* ---------- sterke werkwoorden ---------- */
 P('db9','T1','sterke-werkwoorden-vormen','Zoek het goede Präteritum bij het hele werkwoord.',[['bleiben','blieb'],['finden','fand'],['gehen','ging'],['ziehen','zog']],'bleiben – blieb, finden – fand, gehen – ging, ziehen – zog.'),
 W('db10','T1','sterke-werkwoorden-vormen','Vul het voltooid deelwoord in: “Hast du den Kaffee schon …?” (trinken)','getrunken','trinken, trank, getrunken.'),
 W('db11','T1','sterke-werkwoorden-vormen','Zet in het Präteritum: “Mein Vater … den Bus.” (nehmen)','nahm','nehmen, nahm, genommen. Bij er komt er niets achter.'),
 K('db12','T2','sterke-werkwoorden-vormen','Je weet: <i lang="de">schreiben, schrieb, geschrieben</i>. Wat hoort bij <i lang="de">steigen</i>?',['stieg, gestiegen','steigte, gesteigt','stug, gestugen','stog, gestogen'],'Zelfde patroon: ei – ie – ie.'),
 /* ---------- würde, könnte, hätte ---------- */
 K('db13','T1','wuerde-haette','Je bestelt beleefd. Wat zeg je?',['Ich hätte gern eine Suppe.','Ich hatte gern eine Suppe.','Ich habe gern eine Suppe.','Ich wäre gern eine Suppe.'],'Ich hätte gern = ik zou graag willen hebben.',[null,'puntjes',null,null]),
 W('db14','T1','wuerde-haette','Vul in: “An deiner Stelle … ich mehr üben.” (zou)','würde','Zou + ander werkwoord: würde, met puntjes.'),
 K('db15','T2','wuerde-haette','Wat betekent <i lang="de">Er wurde Lehrer</i>?',['Hij werd leraar.','Hij zou leraar worden.','Hij wordt leraar.','Hij was leraar.'],'Wurde zonder puntjes is werd.',[null,'puntjes',null,null]),
 W('db16','T1','wuerde-haette','Vul in: “Wenn ich älter …, dürfte ich Auto fahren.” (was, zou zijn)','wäre','Het is niet echt zo: wäre.'),
 /* ---------- welke naamval ---------- */
 K('db17','T1','naamval-kiezen','<i lang="de">Der Lehrer gibt dem Schüler das Heft.</i> Wat is <i lang="de">dem Schüler</i>?',['meewerkend voorwerp, Dativ','lijdend voorwerp, Akkusativ','onderwerp, Nominativ','naamwoordelijk deel, Nominativ'],'Aan wie geeft hij het schrift? Aan de leerling: Dativ.'),
 K('db18','T2','naamval-kiezen','Vul in: “Mein Onkel ist … Direktor.”',['der','den','dem'],'Na ist staat het naamwoordelijk deel: Nominativ.',[null,'naamval','naamval']),
 K('db19','T2','naamval-kiezen','Vul in: “Den Ball wirft … Junge.”',['der','den','dem'],'De jongen gooit. Hij is het onderwerp, ook al staat hij achteraan.',[null,'naamval','naamval']),
 K('db20','T1','naamval-kiezen','Vul in: “Er schläft … ganzen Vormittag.”',['den','der','dem'],'Hoelang? Een tijdsbepaling zonder voorzetsel: Akkusativ.',[null,'naamval','naamval']),
 /* ---------- dieser, jeder, welcher ---------- */
 W('db21','T1','dieser-jeder-welcher','Vul in: “Mit … Zug fahre ich oft.” (dies-, der Zug)','diesem','Na mit komt Dativ: dem Zug, dus diesem.'),
 W('db22','T1','dieser-jeder-welcher','Vul in: “… Kleid gefällt dir?” (welch-, das Kleid)',['Welches','welches'],'Das Kleid is het onderwerp: de s van das, dus welches.'),
 K('db23','T1','dieser-jeder-welcher','Vul in: “Wir trainieren … Dienstag.”',['jeden','jeder','jedem','jedes'],'Een tijd zonder voorzetsel: Akkusativ. Den Dienstag, dus jeden.',[null,'naamval','naamval',null]),
 /* ---------- mein en kein ---------- */
 W('db24','T1','mein-kein-naamvallen','Vul in: “Ich suche … Schlüssel.” (mein, der Schlüssel, enkelvoud)','meinen','Mannelijk, lijdend voorwerp: -en.'),
 W('db25','T1','mein-kein-naamvallen','Vul in: “Sie wohnt bei … Tante.” (ihr)','ihrer','Na bei komt Dativ. Tante is vrouwelijk: -er.'),
 K('db26','T1','mein-kein-naamvallen','Vul in: “… Auto ist kaputt.” (ons)',['Unser','Unsere','Unseres','Unserem'],'Auto is onzijdig en het onderwerp: geen uitgang.',[null,'uitgang','uitgang','naamval']),
 K('db27','T2','mein-kein-naamvallen','Welke zin is goed?',['Ich helfe euren Eltern.','Ich helfe euere Eltern.','Ich helfe eurem Eltern.','Ich helfe eure Eltern.'],'Na helfen komt Dativ. Meervoud: -en, en de middelste e van euer valt weg.',[null,'naamval','uitgang','naamval']),
 /* ---------- Genitiv ---------- */
 W('db28','T1','genitiv','Zet in de Genitiv: “Der Hund … bellt.” (der Bäcker)','des Bäckers','Mannelijk: des, en een -s achter het woord.'),
 K('db29','T1','genitiv','Hoe zeg je: de fiets van Sara?',['Saras Fahrrad','Sara’s Fahrrad','des Sara Fahrrad','Sara Fahrrad'],'Een naam krijgt -s, zonder apostrof.',[null,'nederlands',null,null]),
 K('db30','T1','genitiv','Vul in: “Das Ende … Stunde war lustig.”',['der','des','die','dem'],'Stunde is vrouwelijk. In de Genitiv wordt die der.',[null,'naamval','naamval','naamval']),
 K('db31','T2','genitiv','Welke is goed?',['das Spielzeug des Kindes','das Spielzeug des Kind','das Spielzeug der Kindes','das Spielzeug von des Kindes'],'Onzijdig: des en -es achter het woord. Van zit al in de naamval.'),
 /* ---------- bijvoeglijk na der ---------- */
 W('db32','T1','bijvoeglijk-na-der','Vul in: “Der … Lehrer heißt Herr Vogt.” (neu)','neue','Der staat in zijn gewone vorm: -e.'),
 W('db33','T1','bijvoeglijk-na-der','Vul in: “Ich nehme den … Koffer.” (groß)','großen','Der is veranderd in den: -en.'),
 K('db34','T1','bijvoeglijk-na-der','Vul in: “Die … Fenster sind schmutzig.”',['alten','alte','alter','altes'],'Fenster is hier meervoud (sind): -en.',[null,'uitgang','uitgang','uitgang']),
 K('db35','T2','bijvoeglijk-na-der','Vul in: “Sie kommt aus der … Stadt.”',['kleinen','kleine','kleiner','kleinem'],'Aus krijgt Dativ. Die Stadt wordt der Stadt, dus -en.',[null,'uitgang','uitgang','uitgang']),
 /* ---------- bijvoeglijk na ein ---------- */
 W('db36','T1','bijvoeglijk-na-ein','Vul in: “Das ist ein … Zug.” (schnell, der Zug)','schneller','Ein heeft geen uitgang. De r van der komt achter schnell.'),
 W('db37','T1','bijvoeglijk-na-ein','Vul in: “Er hat ein … Haus.” (schön, das Haus)','schönes','Ein heeft geen uitgang. De s van das komt achter schön.'),
 K('db38','T1','bijvoeglijk-na-ein','Vul in: “Wir haben einen … Garten.”',['kleinen','kleiner','kleine','kleines'],'Einen heeft al een uitgang: -en.',[null,'uitgang','uitgang','uitgang']),
 K('db39','T2','bijvoeglijk-na-ein','Welke rij is helemaal goed?',['der alte Baum, ein alter Baum','der alter Baum, ein alte Baum','der alte Baum, ein alte Baum','der alter Baum, ein alter Baum'],'De r staat er één keer: op der, of achter alt.',[null,'uitgang','uitgang','uitgang']),
 /* ---------- vergelijken ---------- */
 K('db40','T1','vergelijken','Hoe zeg je: Jan is zo oud als Eva?',['Jan ist so alt wie Eva.','Jan ist so alt als Eva.','Jan ist so älter wie Eva.','Jan ist älter wie Eva.'],'Gelijk: so … wie. Het woord ertussen verandert niet.',[null,'nederlands',null,null]),
 W('db41','T1','vergelijken','Vul in: “Die Donau ist … als der Main.” (lang)','länger','Verschil: -er. Lang krijgt puntjes.'),
 W('db42','T1','vergelijken','Vul in: “Von allen Fächern mag ich Sport am ….” (gern)','liebsten','gern, lieber, am liebsten.'),
 K('db43','T2','vergelijken','Welke zin is goed?',['Dieses Buch ist interessanter als der Film.','Dieses Buch ist mehr interessant als der Film.','Dieses Buch ist interessanter wie der Film.','Dieses Buch ist interessanter dann der Film.'],'Ook lange woorden krijgen -er. Bij verschil hoort als.',[null,'nederlands',null,'nederlands']),
 /* ---------- welk voorzetsel ---------- */
 K('db44','T1','welk-voorzetsel','Vul in: “Nächste Woche fahren wir … Berlin.”',['nach','zu','in','auf'],'Een stad zonder lidwoord: nach.'),
 K('db45','T1','welk-voorzetsel','Vul in: “Im Winter fahren wir … Schweiz.”',['in die','nach','nach der','zu der'],'Die Schweiz heeft een lidwoord. Dan is het in die.'),
 P('db46','T2','welk-voorzetsel','Maak goede zinnen: Ich gehe …',[['zum','Zahnarzt'],['ins','Kino'],['auf die','Hochzeit von Tina'],['nach','Hause']],'Persoon: zu. Naar binnen: in. Een feest: auf. Vast: nach Hause.'),
 W('db47','T1','welk-voorzetsel','Vul in: “Im Sommer fahren wir oft … das Meer.”','an','Naar het water, tot de rand: an das Meer, of ans Meer.'),
 {id:'bij1',rtti:"T2",ld:"praeteritum-regelmatig",type:"mc",q:"Vul in het Präteritum in: “Du … das Fenster.” (öffnen)",opts:["öffnetest", "öffntest", "öffnest", "öffneten"],a:0,uitleg:"De stam eindigt op -ffn. Dan komt er een extra e: öffn-e-test."},
 {id:'bij2',rtti:"T2",ld:"praeteritum-modaal",type:"mc",q:"Hoe zeg je: “Zij wilden niet wachten.”?",opts:["Sie wollten nicht warten.", "Sie wöllten nicht warten.", "Sie wollen nicht warten.", "Sie würden nicht warten."],a:0,uitleg:"Wollen krijgt in het Präteritum geen umlaut en wel een t: wollten."},
 {id:'bij3',rtti:"T2",ld:"sterke-werkwoorden-vormen",type:"mc",q:"Welke rij is goed?",opts:["sprechen – sprach – gesprochen", "sprechen – sprechte – gesprecht", "sprechen – sproch – gesprochen", "sprechen – sprach – gesprachen"],a:0,uitleg:"Sprechen is sterk, met de klinkers e – a – o."},
 {id:'bij4',rtti:"T2",ld:"wuerde-haette",type:"mc",q:"Welke zin betekent: “Als ik geld had, zou ik een auto kopen.”?",opts:["Wenn ich Geld hätte, würde ich ein Auto kaufen.", "Wenn ich Geld hatte, wurde ich ein Auto kaufen.", "Wenn ich Geld habe, werde ich ein Auto kaufen.", "Wenn ich hätte Geld, ich würde ein Auto kaufen."],a:0,uitleg:"Voor iets dat niet echt zo is, gebruik je hätte en würde, met umlaut."},
 {id:'bij5',rtti:"T2",ld:"naamval-kiezen",type:"mc",q:"Vul in: “Ich danke … Freundin für das Geschenk.” (mein)",opts:["meiner", "meine", "meinen", "meinem"],a:0,uitleg:"Danken heeft altijd de Dativ. Freundin is vrouwelijk: meiner."},
 {id:'bij6',rtti:"T1",ld:"dieser-jeder-welcher",type:"mc",q:"Vul in: “… Buch gehört mir.” (dit, das Buch)",opts:["Dieses", "Dieser", "Diese", "Diesen"],a:0,uitleg:"Dieser krijgt dezelfde uitgang als der, die, das. Das wordt dieses."},
 {id:'bij7',rtti:"T2",ld:"dieser-jeder-welcher",type:"mc",q:"Vul in: “Ich habe … Schüler ein Blatt gegeben.” (elke, der Schüler)",opts:["jedem", "jeden", "jeder", "jedes"],a:0,uitleg:"De leerling krijgt iets: Dativ. Dem wordt jedem."},
 {id:'bij8',rtti:"T2",ld:"mein-kein-naamvallen",type:"mc",q:"Vul in: “Er hilft … Bruder.” (zijn)",opts:["seinem", "seinen", "sein", "seiner"],a:0,uitleg:"Helfen heeft altijd de Dativ. Bruder is mannelijk: seinem."},
 {id:'bij9',rtti:"T2",ld:"genitiv",type:"mc",q:"Vul in: “Trotz … Wetters gingen wir spazieren.” (das Wetter)",opts:["des", "dem", "das", "der"],a:0,uitleg:"Na trotz komt de Genitiv: des Wetters."},
 {id:'bij10',rtti:"T2",ld:"bijvoeglijk-na-der",type:"mc",q:"Vul in: “Wir helfen dem … Mann.”",opts:["alten", "alter", "altem", "alte"],a:0,uitleg:"Na dem krijgt het bijvoeglijk naamwoord altijd -en."},
 {id:'bij11',rtti:"T2",ld:"bijvoeglijk-na-ein",type:"mc",q:"Vul in: “Das ist ein … Kind.”",opts:["kleines", "kleine", "kleiner", "kleinen"],a:0,uitleg:"Aan ein zie je het geslacht niet. Het bijvoeglijk naamwoord laat het zien: das Kind, dus kleines."},
 {id:'bij12',rtti:"T2",ld:"vergelijken",type:"mc",q:"Vul in: “Heute ist es … als gestern.” (koud)",opts:["kälter", "kalter", "mehr kalt", "am kältesten"],a:0,uitleg:"Kalt krijgt een umlaut en -er. Daarna volgt als."},
 {id:'bij13',rtti:"T2",ld:"welk-voorzetsel",type:"mc",q:"Vul in: “Ich muss heute … Arzt.”",opts:["zum", "nach", "in den", "auf den"],a:0,uitleg:"Bij personen gebruik je zu. Zu + dem wordt zum."},
 {id:'bij14',rtti:"I",ld:"naamval-kiezen",type:"mc",q:"Je leest: “Dem Jungen hat der Vater den Hund geschenkt.” Wie heeft nu een hond?",opts:["de jongen", "de vader", "Dat kun je niet weten."],a:0,uitleg:"Der Vater geeft, den Hund is het cadeau en dem Jungen krijgt het. De jongen staat vooraan, maar hij geeft niets."},
 {id:'bij15',rtti:"I",ld:"genitiv",type:"mc",q:"Je leest: “der Hund des Nachbarn der Lehrerin”. Van wie is de hond?",opts:["van de buurman", "van de lerares", "van de lerares en de buurman samen"],a:0,uitleg:"Lees stap voor stap: de hond van de buurman, en dat is de buurman van de lerares."},
 {id:'bij16',rtti:"I",ld:"bijvoeglijk-na-der",type:"mc",q:"Opa zegt: “Ich nehme den roten Apfel.” Lisa zegt: “Ich nehme einen roten Apfel.” Bij wie is er waarschijnlijk maar één rode appel?",opts:["bij opa", "bij Lisa", "bij allebei"],a:0,uitleg:"Den wijst één bepaalde appel aan. Einen is een van de rode appels: er kunnen er meer zijn."},
 {id:'bij17',rtti:"I",ld:"bijvoeglijk-na-ein",type:"mc",q:"Het is das Wasser. Je leest: “Kaltes Wasser schmeckt gut.” Er staat geen lidwoord. Waar komt -es vandaan?",opts:["Het bijvoeglijk naamwoord neemt de uitgang van das over.", "Het woord Wasser staat in het meervoud.", "Het werkwoord schmeckt vraagt om -es."],a:0,uitleg:"Ook bij “ein kaltes Glas” laat -es het onzijdige woord zien. Iets in de woordgroep moet dat tonen."},
 {id:'bij18',rtti:"I",ld:"praeteritum-modaal",type:"mc",q:"Iemand zegt: “Max musste um acht gehen.” Iemand anders zegt: “Max müsste jetzt gehen.” In welke zin is Max waarschijnlijk nog hier?",opts:["In de tweede zin: hij zou nu moeten gaan.", "In de eerste zin: hij zou nu moeten gaan.", "In allebei de zinnen."],a:0,uitleg:"Musste is verleden tijd. Müsste met umlaut betekent: zou moeten."},
 {id:'bij19',rtti:"I",ld:"wuerde-haette",type:"mc",q:"Anna zegt: “Ich hatte ein Auto.” Ben zegt: “Ich hätte gern ein Auto.” Wie had er ooit een auto?",opts:["Anna zeker, van Ben weet je het niet", "Ben zeker, van Anna weet je het niet", "allebei zeker"],a:0,uitleg:"Hatte is verleden tijd. Hätte gern is een wens: Ben zou er graag een hebben."},
 {id:'bij20',rtti:"I",ld:"vergelijken",type:"mc",q:"Je leest: “Tim ist nicht so groß wie Eva, aber größer als Jan.” Wie is het langst?",opts:["Eva", "Tim", "Jan"],a:0,uitleg:"Tim is minder lang dan Eva en langer dan Jan. Eva is dus het langst."}
 ]
});
})();
