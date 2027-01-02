/* Vragenbank: Duits, grammatica (onderbouw)
   Eigen vragen bij Grammatica: alles (duits/grammatica/). Eén leerdoel per onderdeel van het lab;
   de link gaat naar dat onderdeel. Regels en begrippen volgen de databestanden van de taallabs.
   Uitleg in het Nederlands, zinnen in het Duits. Umlaut en ß tellen mee (exact:'taal').
   Velden: zie banken/LEESMIJ.txt. */
(function(){
const TEKENS=['ä','ö','ü','ß'];
const L=(lab,naam)=>['../duits/grammatica/index.html?onderdeel='+lab+'&tab=uitleg','Oefen dit in Grammatica: alles – '+naam];
const W=(id,rtti,ld,q,a,uitleg)=>({id,rtti,ld,type:'woord',q,a:Array.isArray(a)?a:[a],exact:'taal',taal:'de',tekens:TEKENS,uitleg});
const K=(id,rtti,ld,q,opts,uitleg,extra)=>Object.assign({id,rtti,ld,type:'mc',q,opts,a:0,uitleg},extra||{});

TOETSLAB.add({
 id:'duits-grammatica', soorten:true, vak:'duits', titel:'Duits: grammatica', jaren:[1,2], niveaus:['vmbo-gt','havo'],
 omschrijving:'Sein en haben, Präsens, sterke en modale werkwoorden, Perfekt, lidwoorden, naamvallen, voorzetsels, meervoud en woordvolgorde.',
 foutsoorten:{
  persoon:{t:'Je kijkt niet goed naar het onderwerp',tip:'Zoek eerst het onderwerp. Elke persoon (ich, du, er/sie/es, wir, ihr, sie) heeft een eigen uitgang.'},
  naamval:{t:'Je kiest de verkeerde naamval',tip:'Onderwerp: Nominativ. Lijdend voorwerp: Akkusativ (der wordt den). Meewerkend voorwerp en na mit, bei, von, zu: Dativ (dem, der, den).'},
  geslacht:{t:'Je let niet op het geslacht van het woord',tip:'Kijk of het woord mannelijk (m), vrouwelijk (v), onzijdig (o) of meervoud (mv) is.'},
 },
 leerdoelen:[
  {id:'sein-haben',t:'Je kunt sein en haben vervoegen in de tegenwoordige tijd.',lab:L('sein-haben','sein en haben')},
  {id:'praesens',t:'Je kunt regelmatige werkwoorden in het Präsens vervoegen: stam + uitgang.',lab:L('praesens','Präsens')},
  {id:'sterke-werkwoorden',t:'Je kunt sterke werkwoorden met klinkerwissel vervoegen (fährt, gibt, liest).',lab:L('sterke-werkwoorden','sterke werkwoorden')},
  {id:'modale-werkwoorden',t:'Je kunt modale werkwoorden vervoegen en gebruiken: können, müssen, wollen, dürfen, sollen, mögen en möchte.',lab:L('modale-werkwoorden','modale werkwoorden')},
  {id:'perfekt',t:'Je kunt het Perfekt maken: haben of sein + voltooid deelwoord.',lab:L('perfekt','Perfekt')},
  {id:'praeteritum-sein-haben',t:'Je kunt war en hatte vervoegen.',lab:L('praeteritum-sein-haben','Präteritum')},
  {id:'lidwoorden',t:'Je kunt der, die, das, ein en eine goed gebruiken.',lab:L('lidwoorden','lidwoorden')},
  {id:'nominativ-akkusativ',t:'Je kunt kiezen tussen Nominativ en Akkusativ: der of den, ein of einen.',lab:L('nominativ-akkusativ','Nominativ en Akkusativ')},
  {id:'dativ',t:'Je kunt de Dativ gebruiken: dem, der, den.',lab:L('dativ','Dativ')},
  {id:'voorzetsels-vaste-naamval',t:'Je weet welke voorzetsels altijd de Akkusativ of altijd de Dativ krijgen.',lab:L('voorzetsels-vaste-naamval','voorzetsels met vaste naamval')},
  {id:'keuzevoorzetsels',t:'Je kunt bij keuzevoorzetsels kiezen: Dativ bij wo, Akkusativ bij wohin.',lab:L('keuzevoorzetsels','keuzevoorzetsels')},
  {id:'bezittelijk',t:'Je kunt mein, dein, sein en de andere bezittelijke voornaamwoorden gebruiken.',lab:L('bezittelijk','bezittelijk voornaamwoord')},
  {id:'persoonlijke-voornaamwoorden',t:'Je kunt persoonlijke voornaamwoorden in drie naamvallen gebruiken: ich, mich, mir.',lab:L('persoonlijke-voornaamwoorden','persoonlijke voornaamwoorden')},
  {id:'meervoud',t:'Je kunt het meervoud van veelgebruikte woorden maken.',lab:L('meervoud','meervoud')},
  {id:'scheidbare-werkwoorden',t:'Je kunt scheidbare werkwoorden in een zin gebruiken: het voorvoegsel gaat naar het einde.',lab:L('scheidbare-werkwoorden','scheidbare werkwoorden')},
  {id:'woordvolgorde',t:'Je kunt het werkwoord op de goede plaats zetten: plaats twee, en achteraan in een bijzin.',lab:L('woordvolgorde','woordvolgorde')},
  {id:'nicht-kein',t:'Je kunt kiezen tussen nicht en kein.',lab:L('nicht-kein','nicht of kein')},
 ],
 vragen:[
 /* ---------- sein en haben ---------- */
 W('dg01','R','sein-haben','Vul de goede vorm van sein in: “Wir … in der Schule.”','sind','Bij wir: wir sind.'),
 W('dg02','R','sein-haben','Vul de goede vorm van haben in: “Du … eine Katze.”','hast','Bij du: du hast.'),
 W('dg03','R','sein-haben','Vul de goede vorm van sein in: “Ihr … sehr nett.”','seid','Bij ihr: ihr seid (met een d).'),
 {id:'dg04',rtti:'R',ld:'sein-haben',type:'koppel',q:'Koppel het onderwerp aan de vorm van haben.',paren:[['ich','habe'],['er','hat'],['ihr','habt'],['wir','haben']],p:3,uitleg:'Ich habe, du hast, er hat, wir haben, ihr habt, sie haben.'},

 /* ---------- Präsens ---------- */
 W('dg05','T1','praesens','Vul de goede vorm in: “Ich … (spielen) Fußball.”','spiele','Stam spiel- + -e.'),
 W('dg06','T1','praesens','Vul de goede vorm in: “Sie … (wohnen) in Berlin.” (zij, één persoon)','wohnt','Bij sie (één persoon): stam + -t.'),
 W('dg07','T2','praesens','Vul de goede vorm in: “Er … (arbeiten) im Garten.”','arbeitet','De stam eindigt op -t. Dan komt er een extra e voor de uitgang: arbeitet.'),
 K('dg08','T1','praesens','Welke vorm past? “Ihr … (lernen) Deutsch.”',['lernt','lernen','lernst','lerne'],'Bij ihr komt -t achter de stam.',{ftag:{1:'persoon',2:'persoon',3:'persoon'}}),
 K('dg69','T2','praesens','Welke is goed? (Jij danst goed.)',['Du tanzt gut.','Du tanzst gut.','Du tanzest gut.','Du tanzen gut.'],'De stam eindigt op een sisklank: bij du alleen een -t.'),

 /* ---------- sterke werkwoorden ---------- */
 W('dg09','T2','sterke-werkwoorden','Vul de goede vorm in: “Er … (fahren) mit dem Bus.”','fährt','Bij er wordt de a een ä: fährt.'),
 W('dg10','T2','sterke-werkwoorden','Vul de goede vorm in: “Du … (lesen) ein Buch.”','liest','Bij du wordt de e een ie: liest.'),
 W('dg11','T2','sterke-werkwoorden','Vul de goede vorm in: “Sie … (geben) mir das Heft.” (zij, één persoon)','gibt','Bij sie (één persoon) wordt de e een i: gibt.'),
 K('dg12','T2','sterke-werkwoorden','Welke vorm past? “Wir … (schlafen) lange.”',['schlafen','schläfen','schläft','schlaft'],'Bij wir verandert de klinker niet: wir schlafen.',{ftag:{2:'persoon'}}),

 /* ---------- modale werkwoorden ---------- */
 W('dg13','T1','modale-werkwoorden','Vul de goede vorm in: “Ich … (können) gut schwimmen.”','kann','Bij ich: geen uitgang en een andere klinker: ich kann.'),
 W('dg14','T2','modale-werkwoorden','Vul de goede vorm in: “Du … (müssen) jetzt gehen.”','musst','Bij du: de vorm van ich (muss) krijgt een -t: musst. Na ss komt er geen extra s.'),
 K('dg15','T2','modale-werkwoorden','Welke zin is goed?',['Er will heute Pizza essen.','Er will heute essen Pizza.','Er wollen heute Pizza essen.','Er will heute Pizza isst.'],'Het modale werkwoord staat op plaats twee. Het tweede werkwoord staat als heel werkwoord aan het einde.',{ftag:{2:'persoon'}}),
 W('dg16','T1','modale-werkwoorden','Vul de goede vorm in: “Wir … (dürfen) hier nicht spielen.”','dürfen','Bij wir is de vorm gelijk aan het hele werkwoord: dürfen.'),
 W('dg70','T1','modale-werkwoorden','Vul de goede vorm van möchte in: “Wir … bitte zahlen.”','möchten','Bij wir: möchten.'),
 K('dg71','T1','modale-werkwoorden','Welke is goed? (Ik weet het niet.)',['Ich weiß es nicht.','Ich weiße es nicht.','Ich wisse es nicht.','Ich weißt es nicht.'],'Wissen heeft bij ich geen uitgang: weiß.'),

 /* ---------- Perfekt ---------- */
 W('dg17','T1','perfekt','Vul het voltooid deelwoord in: “Ich habe Tennis … (spielen).”','gespielt','Regelmatig: ge- + stam + -t.'),
 W('dg18','T2','perfekt','Vul haben of sein in: “Wir … nach Hamburg gefahren.”','sind','Fahren is een verplaatsing. Dan gebruik je sein: wir sind gefahren.'),
 W('dg19','T2','perfekt','Vul het voltooid deelwoord in: “Hast du den Film … (sehen)?”','gesehen','Onregelmatig: ge- + … + -en: gesehen.'),
 K('dg20','T2','perfekt','Welke zin is goed?',['Sie hat einen Apfel gegessen.','Sie ist einen Apfel gegessen.','Sie hat gegessen einen Apfel.','Sie hat einen Apfel geesst.'],'Essen krijgt haben. Het voltooid deelwoord staat aan het einde: gegessen.'),

 /* ---------- Präteritum sein en haben ---------- */
 W('dg21','R','praeteritum-sein-haben','Vul de verleden tijd van sein in: “Gestern … ich krank.”','war','Ich war.'),
 W('dg22','R','praeteritum-sein-haben','Vul de verleden tijd van haben in: “Wir … keine Zeit.”','hatten','Wir hatten.'),
 W('dg23','R','praeteritum-sein-haben','Vul de verleden tijd van sein in: “Du … nicht da.”','warst','Du warst.'),
 K('dg24','R','praeteritum-sein-haben','Welke vorm past? “Ihr … (haben) Glück.”',['hattet','hattest','hatten','hatte'],'Ihr hattet.',{ftag:{1:'persoon',2:'persoon',3:'persoon'}}),

 /* ---------- lidwoorden ---------- */
 W('dg25','T1','lidwoorden','Vul der, die of das in: “… Buch (o) ist neu.”','das','Buch is onzijdig: das.'),
 W('dg26','T1','lidwoorden','Vul ein of eine in: “Das ist … Lampe (v).”','eine','Lampe is vrouwelijk: eine.'),
 W('dg27','T1','lidwoorden','Vul der, die of das in: “… Kinder (mv) spielen.”','die','Het onderwerp is meervoud. Dan is het lidwoord altijd die.'),
 K('dg28','T1','lidwoorden','Welke is goed? “Das ist … Tisch (m).”',['ein','eine','einen','das'],'Tisch is mannelijk en hier het onderwerp: ein.',{ftag:{1:'geslacht'}}),

 /* ---------- Nominativ en Akkusativ ---------- */
 W('dg29','T2','nominativ-akkusativ','Vul het lidwoord in: “Ich sehe … Hund (m).” (de)','den','Hund is lijdend voorwerp en mannelijk: der wordt den.'),
 W('dg30','T2','nominativ-akkusativ','Vul het lidwoord in: “Sie hat … Bruder (m).” (een)','einen','Lijdend voorwerp, mannelijk: ein wordt einen.'),
 W('dg31','T2','nominativ-akkusativ','Vul het lidwoord in: “Wir kaufen … Tasche (v).” (een)','eine','Lijdend voorwerp, maar vrouwelijk: het lidwoord verandert niet.'),
 K('dg32','T2','nominativ-akkusativ','Welke zin is goed?',['Der Lehrer fragt den Schüler.','Der Lehrer fragt dem Schüler.','Der Lehrer fragt der Schüler.','Den Lehrer fragt den Schüler.'],'Der Lehrer is het onderwerp (Nominativ). Den Schüler is het lijdend voorwerp (Akkusativ).',{ftag:{2:'naamval',3:'naamval'}}),

 /* ---------- Dativ ---------- */
 W('dg33','T2','dativ','Vul het lidwoord in: “Ich gebe … Mann (m) das Buch.” (de)','dem','Meewerkend voorwerp, mannelijk: dem.'),
 W('dg34','T2','dativ','Vul het lidwoord in: “Er hilft … Frau (v).” (de)','der','Na helfen komt de Dativ. Vrouwelijk: der.'),
 W('dg35','T2','dativ','Vul het lidwoord in: “Wir danken … Kindern (mv).” (de)','den','Dativ meervoud: den. Het woord krijgt een extra -n: Kindern.'),
 K('dg36','T2','dativ','Welke is goed? “Das Fahrrad gehört … Freund (m).” (een)',['einem','einen','ein','einer'],'Na gehören komt de Dativ. Mannelijk: einem.',{ftag:{1:'naamval',3:'geslacht'}}),

 /* ---------- voorzetsels met vaste naamval ---------- */
 W('dg37','T2','voorzetsels-vaste-naamval','Vul het lidwoord in: “Ich fahre mit … Zug (m).” (de)','dem','Na mit komt altijd de Dativ: dem.'),
 W('dg38','T2','voorzetsels-vaste-naamval','Vul het lidwoord in: “Das Geschenk ist für … Mutter (v).” (de)','die','Na für komt altijd de Akkusativ. Vrouwelijk: die.'),
 {id:'dg39',rtti:'R',ld:'voorzetsels-vaste-naamval',type:'koppel',q:'Koppel het voorzetsel aan de naamval die erna komt.',paren:[['ohne','Akkusativ'],['bei','Dativ']],p:2,uitleg:'Na für, ohne, durch, gegen, um: Akkusativ. Na mit, aus, nach, bei, von, zu, seit: Dativ.'},
 K('dg40','T2','voorzetsels-vaste-naamval','Welke is goed? “Er kommt aus … Küche (v).”',['der','die','den','dem'],'Na aus komt de Dativ. Vrouwelijk: der.',{ftag:{1:'naamval',3:'geslacht'}}),
 K('dg74','T2','voorzetsels-vaste-naamval','Vul in: “Die Bäckerei liegt gegenüber … Park (m).”',['dem','den','der','das'],'Gegenüber krijgt altijd Dativ: dem.'),

 /* ---------- keuzevoorzetsels ---------- */
 W('dg41','T2','keuzevoorzetsels','Vul het lidwoord in: “Das Buch liegt auf … Tisch (m).” (de)','dem','Wo liegt das Buch? Geen verplaatsing: Dativ.'),
 W('dg42','T2','keuzevoorzetsels','Vul het lidwoord in: “Ich lege das Buch auf … Tisch (m).” (de)','den','Wohin lege ich das Buch? Een verplaatsing: Akkusativ.'),
 K('dg43','T2','keuzevoorzetsels','Welke is goed? “Wir gehen in … Kino (o).”',['das','dem','den','der'],'Wohin gehen wir? Een verplaatsing: Akkusativ. Onzijdig: das.',{ftag:{1:'naamval'}}),
 K('dg44','T1','keuzevoorzetsels','Welke vraag hoort bij: “Die Katze schläft unter dem Bett.”?',['Wo?','Wohin?','Wann?','Wer?'],'De kat beweegt niet naar een plek. De vraag is Wo? Daarom staat er Dativ (dem).'),

 /* ---------- bezittelijk ---------- */
 W('dg45','T1','bezittelijk','Vul in (mijn): “Das ist … Schwester (v).”','meine','Vrouwelijk: er komt een -e achter: meine.'),
 W('dg46','T1','bezittelijk','Vul in (jouw): “Wo ist … Handy (o)?”','dein','Onzijdig: geen uitgang: dein.'),
 W('dg47','T2','bezittelijk','Vul in (haar): “Das sind … Eltern (mv).”','ihre','Van haar = ihr. Meervoud: -e erachter: ihre.'),
 K('dg48','T2','bezittelijk','Hoe zeg je: “zijn vader” (de vader van Tim)?',['sein Vater','seine Vater','ihr Vater','seiner Vater'],'Van hem = sein. Vater is mannelijk: geen uitgang.',{ftag:{1:'geslacht'}}),
 W('dg72','T2','bezittelijk','Vul in (jullie): “Wo ist … Lehrerin (v)?”','eure','Euer + e wordt eure.'),

 /* ---------- persoonlijke voornaamwoorden ---------- */
 W('dg49','T2','persoonlijke-voornaamwoorden','Vul in (ik): “Kannst du … helfen?”','mir','Na helfen komt de Dativ: mir.'),
 W('dg50','T2','persoonlijke-voornaamwoorden','Vul in (hij): “Ich besuche … morgen.”','ihn','Lijdend voorwerp (Akkusativ): ihn.'),
 W('dg51','T2','persoonlijke-voornaamwoorden','Vul in (wij): “Das Geschenk ist für ….”','uns','Na für komt de Akkusativ: uns.'),
 K('dg52','T2','persoonlijke-voornaamwoorden','Welke is goed? “Ich spiele mit … .” (jij)',['dir','dich','du','dein'],'Na mit komt de Dativ: dir.',{ftag:{1:'naamval'}}),
 K('dg73','T2','persoonlijke-voornaamwoorden','Je zegt u. Vul in: “Ich helfe … gern.”',['Ihnen','Sie','ihnen','euch'],'Na helfen de 3e naamval. Beleefd met een hoofdletter: Ihnen.'),

 /* ---------- meervoud ---------- */
 W('dg53','R','meervoud','Schrijf het meervoud: der Hund → die …','Hunde','Hund krijgt -e: Hunde.'),
 W('dg54','R','meervoud','Schrijf het meervoud: das Buch → die …','Bücher','Buch krijgt -er met een umlaut: Bücher.'),
 W('dg55','R','meervoud','Schrijf het meervoud: die Frau → die …','Frauen','Bijna alle vrouwelijke woorden krijgen -n of -en: Frauen.'),
 W('dg56','R','meervoud','Schrijf het meervoud: das Auto → die …','Autos','Woorden op een klinker als -o krijgen vaak -s: Autos.'),

 /* ---------- scheidbare werkwoorden ---------- */
 W('dg57','T2','scheidbare-werkwoorden','Vul de twee delen in: “Ich … um sieben Uhr ….” (aufstehen). Typ ze met een spatie ertussen.','stehe auf','Stehe staat op plaats twee; auf gaat naar het einde.'),
 W('dg58','T2','scheidbare-werkwoorden','Vul de twee delen in: “Wir … am Samstag ….” (einkaufen). Typ ze met een spatie ertussen.','kaufen ein','Kaufen op plaats twee; ein naar het einde.'),
 K('dg59','T2','scheidbare-werkwoorden','Welke zin is goed? (fernsehen)',['Er sieht am Abend fern.','Er fernsieht am Abend.','Er fernseht am Abend.','Er seht am Abend fern.'],'Het voorvoegsel fern gaat naar het einde. Bij er wordt de e een ie: sieht.'),
 K('dg60','T2','scheidbare-werkwoorden','Welke zin is goed? (anrufen)',['Ruft ihr eure Oma an?','Anruft ihr eure Oma?','Ruft ihr an eure Oma?','Ihr ruft an eure Oma?'],'Ook in een vraag gaat het voorvoegsel naar het einde.'),

 /* ---------- woordvolgorde ---------- */
 K('dg61','T1','woordvolgorde','Welke zin is goed?',['Morgen fahre ich nach Köln.','Morgen ich fahre nach Köln.','Morgen ich nach Köln fahre.','Fahre morgen ich nach Köln.'],'In een hoofdzin staat het werkwoord op plaats twee. Begint de zin met een tijd, dan komt het onderwerp achter het werkwoord.'),
 K('dg62','T2','woordvolgorde','Welke zin is goed?',['Ich bleibe zu Hause, weil ich krank bin.','Ich bleibe zu Hause, weil ich bin krank.','Ich bleibe zu Hause, weil bin ich krank.','Ich zu Hause bleibe, weil ich krank bin.'],'Na weil staat het werkwoord helemaal achteraan.'),
 K('dg63','T2','woordvolgorde','Welke zin is goed?',['Ich glaube, dass er heute kommt.','Ich glaube, dass er kommt heute.','Ich glaube, dass kommt er heute.','Ich glaube, er dass heute kommt.'],'Na dass staat het werkwoord achteraan.'),
 K('dg64','T1','woordvolgorde','Welke zin is goed?',['Im Sommer spielen wir Tennis.','Im Sommer wir spielen Tennis.','Im Sommer wir Tennis spielen.','Spielen im Sommer wir Tennis.'],'Het werkwoord staat op plaats twee. Het onderwerp komt erachter.'),

 /* ---------- nicht of kein ---------- */
 W('dg65','T1','nicht-kein','Vul nicht, kein of keine in: “Das ist … Apfel (m).”','kein','Geen appel: kein. Apfel is mannelijk: kein.'),
 W('dg66','T1','nicht-kein','Vul nicht, kein of keine in: “Das ist … Katze (v).”','keine','Geen kat: vrouwelijk, dus keine.'),
 W('dg67','T1','nicht-kein','Vul nicht, kein of keine in: “Ich komme heute ….”','nicht','Je ontkent het werkwoord: nicht (niet).'),
 K('dg68','T2','nicht-kein','Welke is goed? (Ik vind de film niet goed.)',['Ich finde den Film nicht gut.','Ich finde den Film kein gut.','Ich finde keinen Film gut.','Ich finde den Film keine gut.'],'Je ontkent een bijvoeglijk naamwoord (gut): nicht.'),
 {id:'bij1',rtti:"T2",ld:"sein-haben",type:"mc",q:"Welke zin is goed? Let op de vorm van haben.",opts:["Ihr habt heute frei.", "Ihr hat heute frei.", "Ihr haben heute frei.", "Ihr seid heute frei haben."],a:0,uitleg:"Bij ihr hoort habt."},
 {id:'bij2',rtti:"T2",ld:"sterke-werkwoorden",type:"mc",q:"Vul in: “… du mir das Salz?” (geben)",opts:["Gibst", "Gebst", "Gibt", "Geben"],a:0,uitleg:"Bij du wordt de e een i: du gibst. Bij er, sie en es: gibt."},
 {id:'bij3',rtti:"T2",ld:"perfekt",type:"mc",q:"Welke zin is goed? Let op de voltooide tijd.",opts:["Wir sind spät nach Hause gekommen.", "Wir haben spät nach Hause gekommen.", "Wir sind gekommen spät nach Hause.", "Wir sind spät nach Hause gekommt."],a:0,uitleg:"Kommen geeft een beweging aan: sein. Het deelwoord staat achteraan."},
 {id:'bij4',rtti:"T2",ld:"praeteritum-sein-haben",type:"mc",q:"Hoe zeg je: “Waren jullie in de stad?”",opts:["Wart ihr in der Stadt?", "Waren ihr in der Stadt?", "Wart du in der Stadt?", "Hattet ihr in der Stadt?"],a:0,uitleg:"Bij ihr hoort wart."},
 {id:'bij5',rtti:"T2",ld:"lidwoorden",type:"mc",q:"Welke rij is helemaal goed? Let op de lidwoorden.",opts:["der Mann, die Frau, das Kind", "das Mann, die Frau, der Kind", "der Mann, das Frau, die Kind", "die Mann, die Frau, das Kind"],a:0,uitleg:"Mann is mannelijk, Frau vrouwelijk en Kind onzijdig."},
 {id:'bij6',rtti:"T2",ld:"nominativ-akkusativ",type:"mc",q:"Vul in: “… Lehrer fragt den Schüler.”",opts:["Der", "Den", "Dem", "Des"],a:0,uitleg:"De leraar is het onderwerp: Nominativ. Den Schüler is het lijdend voorwerp."},
 {id:'bij7',rtti:"T2",ld:"dativ",type:"mc",q:"Vul in: “Wir fahren mit … Auto (o).” (de)",opts:["dem", "den", "das", "der"],a:0,uitleg:"Na mit komt altijd de Dativ. Das wordt dan dem."},
 {id:'bij8',rtti:"T2",ld:"keuzevoorzetsels",type:"mc",q:"Vul in: “Das Bild hängt an … Wand (v).” (de)",opts:["der", "die", "den", "dem"],a:0,uitleg:"Je vraagt: wo? Dan volgt de Dativ. Die wordt der."},
 {id:'bij9',rtti:"T2",ld:"meervoud",type:"mc",q:"Welke rij is helemaal goed? Let op het meervoud.",opts:["die Häuser, die Kinder, die Äpfel", "die Hausen, die Kinder, die Apfels", "die Häuser, die Kinden, die Äpfel", "die Hauser, die Kinders, die Äpfeln"],a:0,uitleg:"Haus en Kind krijgen -er, Haus ook een umlaut. Bij Apfel komt er alleen een umlaut bij."},
 {id:'bij10',rtti:"T2",ld:"scheidbare-werkwoorden",type:"mc",q:"Welke zin is goed? (mitkommen)",opts:["Kommst du heute mit?", "Mitkommst du heute?", "Kommst mit du heute?", "Kommst du mit heute kommen?"],a:0,uitleg:"Het voorvoegsel mit staat achteraan, ook in een vraag."},
 {id:'bij11',rtti:"T2",ld:"woordvolgorde",type:"mc",q:"Welke zin is goed? Let op de woordvolgorde.",opts:["Ich bleibe zu Hause, weil ich krank bin.", "Ich bleibe zu Hause, weil ich bin krank.", "Ich bleibe zu Hause, weil bin ich krank.", "Zu Hause ich bleibe, weil ich krank bin."],a:0,uitleg:"Na weil staat het werkwoord achteraan."},
 {id:'bij12',rtti:"T2",ld:"nicht-kein",type:"mc",q:"Welke zin is goed? (Ik heb geen tijd.)",opts:["Ich habe keine Zeit.", "Ich habe nicht Zeit.", "Ich habe kein Zeit.", "Ich keine Zeit habe."],a:0,uitleg:"Bij een zelfstandig naamwoord zonder lidwoord gebruik je kein. Zeit is vrouwelijk: keine."},
 {id:'bij13',rtti:"I",ld:"nominativ-akkusativ",type:"mc",q:"Je leest: “Den Lehrer fragt der Schüler.” Wie stelt er een vraag?",opts:["de leerling", "de leraar", "Dat kun je niet weten."],a:0,uitleg:"Der Schüler is het onderwerp, ook al staat hij achteraan. Den Lehrer is het lijdend voorwerp."},
 {id:'bij14',rtti:"I",ld:"dativ",type:"mc",q:"Je leest: “Dem Hund schenkt Lena die Katze.” Wie krijgt een cadeau?",opts:["de hond", "de kat", "Lena"],a:0,uitleg:"Dem Hund staat in de Dativ: hij krijgt iets. Die Katze is het cadeau."},
 {id:'bij15',rtti:"I",ld:"keuzevoorzetsels",type:"mc",q:"Je belt Max en Ida. Max zegt: “Ich laufe in den Park.” Ida zegt: “Ich laufe in dem Park.” Wie is al in het park?",opts:["Ida", "Max", "allebei"],a:0,uitleg:"In dem Park is Dativ: daar ís ze. In den Park is Akkusativ: daar gaat hij naartoe."},
 {id:'bij16',rtti:"I",ld:"meervoud",type:"mc",q:"Der Lehrer wordt in het meervoud die Lehrer. Je leest: “Die Lehrer lachen.” Waaraan zie je dat het er meer zijn?",opts:["aan die en aan lachen", "aan het woord Lehrer", "aan de hoofdletter"],a:0,uitleg:"Lehrer verandert zelf niet. Het lidwoord en het werkwoord laten het aantal zien."},
 {id:'bij17',rtti:"I",ld:"modale-werkwoorden",type:"mc",q:"De trainer zegt tegen Tim: “Du musst nicht kommen.” Tegen Lea zegt hij: “Du darfst nicht kommen.” Wie is nog wel welkom?",opts:["Tim", "Lea", "allebei niet"],a:0,uitleg:"Du musst nicht: je hoeft niet, maar het mag. Du darfst nicht: je mag niet."},
 {id:'bij18',rtti:"I",ld:"nicht-kein",type:"mc",q:"Anna zegt: “Ich trinke keinen Kaffee.” Ben zegt: “Ich trinke den Kaffee nicht.” Wie drinkt misschien wel een andere kop koffie?",opts:["Ben", "Anna", "geen van beiden"],a:0,uitleg:"Ben heeft het over déze koffie: den Kaffee. Anna drinkt helemaal geen koffie."},
 {id:'bij19',rtti:"I",ld:"persoonlijke-voornaamwoorden",type:"mc",q:"Je leest: “Kim ist neu. Alle helfen ihm.” Wat weet je nu over Kim?",opts:["Kim is een jongen of een man.", "Kim is een meisje of een vrouw.", "Dat kun je niet weten."],a:0,uitleg:"Ihm hoort bij er. Bij een meisje staat er ihr."}
 ]
});
})();
