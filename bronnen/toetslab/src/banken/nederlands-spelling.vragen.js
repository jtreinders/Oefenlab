/* Vragenbank: Nederlands, werkwoordspelling, spelling en formuleren (leerjaar 1)
   Eigen vragen bij de kleine labs in nederlands/spelling/. Eén leerdoel per lab,
   zodat Zo leer je dit per leerdoel naar het juiste lab kan linken.
   Regels volgen de uitleg in die labs (’t ex-kofschip, verlengproef, als/dan).
   Velden: zie banken/LEESMIJ.txt. Geen tekst uit een methode. */
(function(){
const L=(bestand,naam)=>['../nederlands/spelling/'+bestand+'.html?tab=uitleg','Oefen dit in het lab '+naam];
const W=(id,rtti,ld,q,a,uitleg,extra)=>({id,rtti,ld,type:'woord',q,a:Array.isArray(a)?a:[a],exact:'taal',taal:'nl',uitleg,...(extra||{})});

TOETSLAB.add({
 id:'nederlands-spelling', soorten:true, vak:'nederlands', titel:'Nederlands: werkwoordspelling, spelling en formuleren', jaren:[1,2], niveaus:['vmbo-bk','vmbo-gt','havo'],
 omschrijving:'Persoonsvorm, sterke en zwakke werkwoorden, verleden tijd, voltooid deelwoord, d of t, meervoud, verkleinwoord, bijvoeglijk naamwoord, hoofdletters, de/het, verwijswoorden, als/dan, volledige zinnen, zinsopbouw, beter formuleren en de zakelijke e-mail.',
 foutsoorten:{
  gehoor:{t:'Je schrijft wat je hoort',tip:'Aan het eind van een woord hoor je vaak een t. Maak het woord langer of gebruik het schema om te weten wat je schrijft.'},
  jijachter:{t:'Je vergeet de regel voor jij achter de persoonsvorm',tip:'Staat jij of je achter de persoonsvorm, dan komt er geen t achter de ik-vorm: Loop jij mee?'},
  kofschip:{t:'Je kiest -te of -de verkeerd',tip:'Kijk naar de laatste letter van de stam (de ik-vorm, of het hele werkwoord min -en). Staat die in ’t ex-kofschip, dan -te; anders -de.'},
 },
 leerdoelen:[
  {id:'pv-tt',t:'Je kunt de persoonsvorm in de tegenwoordige tijd goed schrijven, ook bij word/wordt en jij achter de persoonsvorm.',lab:L('pv-tegenwoordige-tijd','Persoonsvorm tegenwoordige tijd')},
  {id:'sterk-zwak',t:'Je kunt zeggen of een werkwoord sterk of zwak is.',lab:L('sterk-zwak','Sterk of zwak')},
  {id:'vt-zwak',t:'Je kunt de verleden tijd van zwakke werkwoorden schrijven met ’t ex-kofschip.',lab:L('verleden-tijd-zwak','Verleden tijd zwak')},
  {id:'vt-sterk',t:'Je kunt de verleden tijd van sterke werkwoorden schrijven.',lab:L('verleden-tijd-sterk','Verleden tijd sterk')},
  {id:'onregelmatig',t:'Je kent de verleden tijd van onregelmatige werkwoorden zoals zijn, hebben en kopen.',lab:L('onregelmatige-werkwoorden','Onregelmatige werkwoorden')},
  {id:'vd',t:'Je kunt een voltooid deelwoord goed schrijven, ook met d of t aan het eind.',lab:L('voltooid-deelwoord','Voltooid deelwoord')},
  {id:'d-t',t:'Je kunt kiezen tussen d en t aan het eind van een woord met de verlengproef.',lab:L('d-of-t','d of t')},
  {id:'meervoud',t:'Je kunt het meervoud van een zelfstandig naamwoord schrijven.',lab:L('meervouden','Meervouden')},
  {id:'verkleinwoord',t:'Je kunt een verkleinwoord schrijven: -je, -tje, -pje, -etje of -kje.',lab:L('verkleinwoorden','Verkleinwoorden')},
  {id:'bn',t:'Je kunt een bijvoeglijk naamwoord met en zonder -e schrijven.',lab:L('bijvoeglijk-naamwoord','Bijvoeglijk naamwoord')},
  {id:'hoofdletters',t:'Je kunt hoofdletters en leestekens goed gebruiken.',lab:L('hoofdletters-leestekens','Hoofdletters en leestekens')},
  {id:'de-het',t:'Je weet of een woord een de-woord of een het-woord is.',lab:L('de-het','De- en het-woorden')},
  {id:'verwijs',t:'Je kunt de verwijswoorden die, dat, deze en dit goed gebruiken.',lab:L('verwijswoorden','Verwijswoorden')},
  {id:'vergelijking',t:'Je kunt de trappen van vergelijking gebruiken, met als en dan.',lab:L('trappen-van-vergelijking','Trappen van vergelijking')},
  {id:'volledig',t:'Je kunt een volledige zin schrijven met een onderwerp en een persoonsvorm.',lab:L('volledige-zinnen','Volledige zinnen')},
  {id:'zinsopbouw',t:'Je kunt variëren in zinsopbouw (OPA, APO, POA, PA) en in zinslengte (enkelvoudige en samengestelde zinnen).',lab:L('zinsopbouw','Zinsopbouw en zinslengte')},
  {id:'formuleren',t:'Je kunt synoniemen en voorbeelden gebruiken en woorden die bij elkaar horen bij elkaar zetten.',lab:L('beter-formuleren','Beter formuleren')},
  {id:'email',t:'Je kunt een zakelijke e-mail schrijven: met de goede aanhef, groet en opbouw, formeel en met u waar dat hoort.',lab:L('zakelijke-email','Zakelijke e-mail')},
 ],
 vragen:[
 /* ---------- persoonsvorm tegenwoordige tijd ---------- */
 W('ns01','T1','pv-tt','Vul de goede vorm van <b>worden</b> in: “Mijn broer … morgen veertien.”','wordt','Het onderwerp is mijn broer (hij). Ik-vorm word + t: wordt.',{ftag:'gehoor'}),
 {id:'ns02',rtti:'T2',ld:'pv-tt',type:'mc',q:'Welke zin is goed gespeld?',opts:['Word jij ook moe van het lawaai?','Wordt jij ook moe van het lawaai?','Wort jij ook moe van het lawaai?','Wordtt jij ook moe van het lawaai?'],a:0,ftag:{1:'jijachter'},uitleg:'Jij staat achter de persoonsvorm. Dan schrijf je alleen de ik-vorm: word jij.'},
 W('ns03','T2','pv-tt','Typ de goede vorm van <b>vinden</b>: “Hoe … jij mijn nieuwe fiets?”','vind','Jij staat achter de persoonsvorm, dus alleen de ik-vorm: vind jij.',{ftag:'jijachter'}),
 {id:'ns04',rtti:'R',ld:'pv-tt',type:'jo',q:'Juist of onjuist?',rij:[['Bij hij en zij (enkelvoud) komt er een t achter de ik-vorm: hij loopt.',true],['Staat jij achter de persoonsvorm, dan schrijf je toch een t: loopt jij?',false],['Bij wij, jullie en zij (meervoud) gebruik je het hele werkwoord: wij lopen.',true]],p:3,uitleg:'Jij achter de persoonsvorm: geen t. Loop jij mee?'},
 W('ns05','T1','pv-tt','Typ de goede vorm van <b>antwoorden</b>: “Jullie … altijd snel.”','antwoorden','Jullie is meervoud. Dan gebruik je het hele werkwoord.'),

 /* ---------- sterk of zwak ---------- */
 {id:'ns06',rtti:'T1',ld:'sterk-zwak',type:'mm',q:'Welke werkwoorden zijn sterk? Kies alle goede antwoorden.',opts:['zingen','werken','schrijven','fietsen','drinken'],a:[0,2,4],uitleg:'Zingen – zong, schrijven – schreef, drinken – dronk: de klinker verandert. Werken – werkte en fietsen – fietste zijn zwak.'},
 {id:'ns07',rtti:'R',ld:'sterk-zwak',type:'mc',q:'Hoe weet je dat een werkwoord sterk is?',opts:['De klinker verandert in de verleden tijd: zingen – zong.','Het werkwoord eindigt op -en.','Er komt -te of -de achter de stam in de verleden tijd.','Het werkwoord heeft een t in de ik-vorm.'],a:0,uitleg:'Bij een sterk werkwoord verandert de klinker. Een zwak werkwoord krijgt -te of -de.'},
 {id:'ns08',rtti:'T1',ld:'sterk-zwak',type:'mc',q:'Wat klopt over het werkwoord <b>spelen</b>?',opts:['Het is zwak: speelde.','Het is sterk: spool.','Het is zwak: speelte.','Het is sterk: speelde.'],a:0,ftag:{2:'kofschip'},uitleg:'De klinker blijft gelijk en er komt -de achter: speelde. De l staat niet in ’t ex-kofschip.'},
 {id:'ns09',rtti:'R',ld:'sterk-zwak',type:'jo',q:'Juist of onjuist?',rij:[['Zwakke werkwoorden krijgen in de verleden tijd -te of -de.',true],['Bij sterke werkwoorden verandert de klinker.',true],['Maken is een sterk werkwoord.',false]],p:3,uitleg:'Maken – maakte – gemaakt. De klinker blijft gelijk, dus maken is zwak.'},

 /* ---------- verleden tijd zwak ---------- */
 W('ns10','T1','vt-zwak','Zet in de verleden tijd: “Ik (fietsen) naar school.”','fietste','De stam fiets eindigt op s. Die staat in ’t ex-kofschip, dus -te.',{ftag:'kofschip'}),
 W('ns11','T2','vt-zwak','Zet in de verleden tijd: “Wij (verhuizen) vorig jaar.”','verhuisden','Kijk naar het hele werkwoord: verhuizen. De z staat niet in ’t ex-kofschip, dus -de. Meervoud: -den.',{ftag:'kofschip'}),
 {id:'ns12',rtti:'R',ld:'vt-zwak',type:'mc',q:'Waarom schrijf je <b>leefde</b> en niet <b>leefte</b>?',opts:['Het hele werkwoord is leven. De v staat niet in ’t ex-kofschip.','De stam eindigt op f. Die staat in ’t ex-kofschip.','Leven is een sterk werkwoord.','Na een lange klinker komt altijd -de.'],a:0,ftag:{1:'kofschip'},uitleg:'Bij twijfel kijk je naar het hele werkwoord: leven. De v staat niet in ’t ex-kofschip, dus -de.'},
 {id:'ns13',rtti:'T1',ld:'vt-zwak',type:'mm',q:'Welke vormen zijn goed gespeld? Kies alle goede antwoorden.',opts:['hij werkte','zij praatte','ik dansde','wij wandelden','jij stopte'],a:[0,1,3,4],ftag:'kofschip',uitleg:'Dansen: de stam dans eindigt op s, en die staat in ’t ex-kofschip. Dus: ik danste.'},

 /* ---------- verleden tijd sterk ---------- */
 W('ns14','T1','vt-sterk','Zet in de verleden tijd: “Gisteren (zwemmen) wij in het meer.”','zwommen','Zwemmen is sterk: zwom. Meervoud: zwommen.'),
 W('ns15','T1','vt-sterk','Zet in de verleden tijd: “Hij (schrijven) een brief aan zijn oma.”','schreef','Schrijven is sterk: de ij wordt ee. Er komt geen -te of -de achter.'),
 {id:'ns16',rtti:'T1',ld:'vt-sterk',type:'mc',q:'Welke zin is goed?',opts:['Zij liep naar huis.','Zij loopte naar huis.','Zij liepte naar huis.','Zij lopte naar huis.'],a:0,uitleg:'Lopen is sterk: liep. Bij een sterk werkwoord komt er geen -te achter.'},
 {id:'ns17',rtti:'R',ld:'vt-sterk',type:'jo',q:'Juist of onjuist?',rij:[['Bij een sterk werkwoord komt er in de verleden tijd geen -te of -de achter.',true],['In de verleden tijd meervoud komt er -en achter: wij zongen.',true],['De verleden tijd van vinden is vindde.',false]],p:3,uitleg:'Vinden is sterk: ik vond, wij vonden.'},

 /* ---------- onregelmatige werkwoorden ---------- */
 W('ns18','T1','onregelmatig','Zet in de verleden tijd: “Gisteren (hebben) ik geen tijd.”','had','Hebben is onregelmatig: ik had, wij hadden.'),
 W('ns19','T1','onregelmatig','Zet in de verleden tijd: “Vorige week (zijn) jullie op kamp.”','waren','Zijn is onregelmatig: ik was, wij waren, jullie waren.'),
 {id:'ns20',rtti:'T1',ld:'onregelmatig',type:'mc',q:'Wat is de verleden tijd van <b>kopen</b>?',opts:['kocht','koopte','kiep','kookte'],a:0,uitleg:'Kopen is onregelmatig: ik kocht, ik heb gekocht. Die vormen leer je uit je hoofd.'},
 {id:'ns21',rtti:'R',ld:'onregelmatig',type:'koppel',q:'Koppel elk werkwoord aan de verleden tijd (enkelvoud).',paren:[['zijn','was'],['hebben','had'],['kunnen','kon'],['zoeken','zocht']],p:2,uitleg:'Dit zijn onregelmatige werkwoorden. Ze volgen geen vaste regel.'},

 /* ---------- voltooid deelwoord ---------- */
 W('ns22','T1','vd','Typ het voltooid deelwoord: “Ik heb mijn fiets (repareren).”','gerepareerd','De stam repareer eindigt op r. Niet in ’t ex-kofschip, dus een d. Controle: de gerepareerde fiets.',{ftag:'gehoor'}),
 W('ns23','T2','vd','Typ het voltooid deelwoord: “Het oude papier is (verbranden).”','verbrand','De stam verbrand eindigt al op een d. Er komt niets bij. Controle: het verbrande papier.',{ftag:'gehoor'}),
 {id:'ns24',rtti:'T1',ld:'vd',type:'mc',q:'Welk voltooid deelwoord is goed gespeld?',opts:['gefietst','gefiets','gefietsd','fietst'],a:0,ftag:{2:'kofschip'},uitleg:'De stam fiets eindigt op s. Die staat in ’t ex-kofschip, dus ge- + fiets + t.'},
 W('ns25','T1','vd','Typ het voltooid deelwoord: “Wij hebben de hele middag (zwemmen).”','gezwommen','Zwemmen is sterk. Het voltooid deelwoord eindigt dan op -en: gezwommen.'),
 {id:'ns26',rtti:'R',ld:'vd',type:'mc',q:'Hoe controleer je of een voltooid deelwoord op d of t eindigt?',opts:['Maak het langer: gebruik het als bijvoeglijk naamwoord, zoals “de gerepareerde fiets”.','Kijk of het werkwoord sterk is.','Een voltooid deelwoord eindigt altijd op een t.','Zeg het hardop en schrijf wat je hoort.'],a:0,ftag:{3:'gehoor'},uitleg:'Als je het voltooid deelwoord langer maakt, hoor je de d of de t.'},

 /* ---------- d of t ---------- */
 W('ns27','T1','d-t','Kies d of t en typ het hele woord: “Mag ik je han… even vasthouden?”','hand','Maak het woord langer: handen. Je hoort een d, dus hand.',{ftag:'gehoor'}),
 {id:'ns28',rtti:'R',ld:'d-t',type:'mc',q:'Je twijfelt tussen <b>hont</b> en <b>hond</b>. Wat doe je?',opts:['Maak het woord langer: honden. Je hoort een d.','Kijk of het woord sterk is.','Schrijf aan het eind altijd een t.','Zeg het woord hardop. Je hoort een t, dus een t.'],a:0,ftag:{3:'gehoor'},uitleg:'Met de verlengproef hoor je de goede letter: hond – honden.'},
 W('ns29','T1','d-t','Typ het enkelvoud van <b>voeten</b>.','voet','Voeten: je hoort een t. Dus voet.'),
 {id:'ns30',rtti:'R',ld:'d-t',type:'jo',q:'Juist of onjuist?',rij:[['Aan het eind van een woord hoor je een t, ook als je een d schrijft.',true],['In het meervoud hoor je of het een d of een t is: bed – bedden.',true],['Paard schrijf je met een t, want je hoort een t.',false]],p:3,ftag:{2:'gehoor'},uitleg:'Paarden: je hoort een d. Dus paard.'},

 /* ---------- meervouden ---------- */
 W('ns31','T1','meervoud','Typ het meervoud van <b>brief</b>.','brieven','De f wordt een v: brieven.'),
 W('ns32','T1','meervoud','Typ het meervoud van <b>huis</b>.','huizen','De s wordt een z: huizen.'),
 {id:'ns33',rtti:'T1',ld:'meervoud',type:'mc',q:'Wat is het meervoud van <b>bal</b>?',opts:['ballen','balen','bals','ballens'],a:0,uitleg:'Bal heeft een korte a. Om die kort te houden verdubbel je de l: ballen.'},
 W('ns34','T1','meervoud','Typ het meervoud van <b>maan</b>.','manen','Na de lettergreep ma klinkt de a al lang. Eén a is genoeg: manen.'),
 {id:'ns35',rtti:'T1',ld:'meervoud',type:'mc',q:'Wat is het meervoud van <b>auto</b>?',opts:['auto’s','autoos','autos','autoën'],a:0,uitleg:'Eindigt een woord op een lange klinker (a, o, u, i, y), dan schrijf je een apostrof en een s: auto’s.'},

 /* ---------- verkleinwoorden ---------- */
 W('ns36','T1','verkleinwoord','Typ het verkleinwoord van <b>boom</b>.','boompje','Na oo + m komt -pje: boompje.'),
 W('ns37','T2','verkleinwoord','Typ het verkleinwoord van <b>koning</b>.','koninkje','Bij -ing wordt de g een k: koninkje.'),
 W('ns38','T1','verkleinwoord','Typ het verkleinwoord van <b>blad</b>.','blaadje','Blad – bladeren: de a wordt lang. Dus blaadje.'),
 {id:'ns39',rtti:'T1',ld:'verkleinwoord',type:'mc',q:'Wat is het verkleinwoord van <b>foto</b>?',opts:['fotootje','fotoje','fototje','foto’tje'],a:0,uitleg:'Na een o aan het eind verdubbel je de o: fotootje.'},
 W('ns40','T1','verkleinwoord','Typ het verkleinwoord van <b>bal</b>.','balletje','Korte klinker + l: -etje met dubbele l. Balletje.'),

 /* ---------- bijvoeglijk naamwoord ---------- */
 W('ns41','T1','bn','Vul de goede vorm in: “een (lief) hond”.','lieve','Er komt een -e bij. De f wordt dan een v: lieve.'),
 W('ns42','T1','bn','Vul de goede vorm in: “de (grijs) muis”.','grijze','Er komt een -e bij. De s wordt dan een z: grijze.'),
 W('ns43','T2','bn','Vul de goede vorm in: “het (dik) boek”.','dikke','Met het en de komt er een -e bij. De korte i blijft kort: dikke.'),
 {id:'ns44',rtti:'T1',ld:'bn',type:'mc',q:'Een tafel van hout is een …',opts:['houten tafel','houtene tafel','houtenen tafel','houte tafel'],a:0,uitleg:'Een stoffelijk bijvoeglijk naamwoord (van hout, van goud) eindigt op -en en krijgt geen extra -e.'},
 W('ns45','T1','bn','Vul de goede vorm in: “de (groot) zaal”.','grote','De oo klinkt al lang na gro-. Eén o is genoeg: grote.'),

 /* ---------- hoofdletters en leestekens ---------- */
 W('ns46','T1','hoofdletters','Schrijf de zin over met de goede hoofdletters: “op maandag gaan we naar amsterdam.”','Op maandag gaan we naar Amsterdam.','Een zin begint met een hoofdletter. Amsterdam is een naam. Dagen krijgen een kleine letter.',{hoofdletters:true}),
 {id:'ns47',rtti:'T1',ld:'hoofdletters',type:'mc',q:'Welke zin is goed?',opts:['’s Morgens eet ik brood.','’S morgens eet ik brood.','’s morgens eet ik brood.','S’morgens eet ik brood.'],a:0,uitleg:'Bij ’s aan het begin van de zin krijgt het volgende woord de hoofdletter: ’s Morgens.'},
 {id:'ns48',rtti:'T1',ld:'hoofdletters',type:'mm',q:'Welke woorden krijgen een hoofdletter? Kies alle goede antwoorden.',opts:['frankrijk','dinsdag','juli','nederlands (de taal)','noorden'],a:[0,3],uitleg:'Landen en talen krijgen een hoofdletter. Dagen, maanden en windstreken niet.'},
 {id:'ns49',rtti:'R',ld:'hoofdletters',type:'jo',q:'Juist of onjuist?',rij:[['Dagen en maanden schrijf je met een kleine letter.',true],['Na een vraagteken begint de volgende zin met een hoofdletter.',true],['Zonder voornaam schrijf je mevrouw van der Vlis, met een kleine v.',false]],p:3,uitleg:'Zonder voornaam krijgt het eerste woord van de achternaam een hoofdletter: mevrouw Van der Vlis.'},

 /* ---------- de en het ---------- */
 {id:'ns50',rtti:'T1',ld:'de-het',type:'mm',q:'Welke woorden zijn het-woorden? Kies alle goede antwoorden.',opts:['huis','tafel','meisje','boom','paard'],a:[0,2,4],uitleg:'Het huis, het meisje, het paard. De tafel, de boom.'},
 {id:'ns51',rtti:'R',ld:'de-het',type:'mc',q:'Welk lidwoord hoort bij een verkleinwoord, zoals <b>boompje</b>?',opts:['Altijd het.','Altijd de.','Hetzelfde als bij het gewone woord.','Dat verschilt per woord.'],a:0,uitleg:'Een verkleinwoord is altijd een het-woord: de boom, het boompje.'},
 {id:'ns52',rtti:'T1',ld:'de-het',type:'mc',q:'Welk lidwoord hoort bij <b>vrijheid</b>?',opts:['de','het'],a:0,uitleg:'Woorden op -heid en -ing zijn de-woorden.'},
 {id:'ns53',rtti:'R',ld:'de-het',type:'jo',q:'Juist of onjuist?',rij:[['Bij een meervoud gebruik je altijd de: de huizen.',true],['Woorden op -ing zijn de-woorden: de wandeling.',true],['Meisje is een de-woord, omdat het om een vrouwelijk persoon gaat.',false]],p:3,uitleg:'Meisje is een verkleinwoord. Daarom is het een het-woord.'},

 /* ---------- verwijswoorden ---------- */
 {id:'ns54',rtti:'T1',ld:'verwijs',type:'mc',q:'“Ik heb een nieuwe fiets. … is rood.” Welk woord past?',opts:['Die','Dat','Dit','Wat'],a:0,uitleg:'Fiets is een de-woord (de fiets). Dan gebruik je die of deze.'},
 {id:'ns55',rtti:'T1',ld:'verwijs',type:'mc',q:'“Het boek … ik lees, is spannend.” Welk woord past?',opts:['dat','die','wat','wie'],a:0,uitleg:'Boek is een het-woord (het boek). Dan gebruik je dat.'},
 {id:'ns56',rtti:'T2',ld:'verwijs',type:'mc',q:'“Ik ben op tijd gekomen. … vond de juf fijn.” Welk woord past, en waar verwijst het naar?',opts:['Dat – naar de hele zin “ik ben op tijd gekomen”','Die – naar de juf','Dit – naar de juf','Die – naar ik'],a:0,uitleg:'Verwijs je naar een hele zin, dan gebruik je dat.'},
 {id:'ns57',rtti:'R',ld:'verwijs',type:'jo',q:'Juist of onjuist?',rij:[['Bij een de-woord gebruik je die of deze.',true],['Bij een het-woord gebruik je dat of dit.',true],['Deze en dit gebruik je voor iets dat ver weg is.',false]],p:3,uitleg:'Deze en dit gebruik je voor iets dichtbij. Die en dat voor iets verder weg.'},

 /* ---------- trappen van vergelijking ---------- */
 W('ns58','T1','vergelijking','Vul de goede vorm van <b>oud</b> in: “Mijn broer is … dan ik.”','ouder','Je vergelijkt twee personen: vergrotende trap, oud + er.'),
 {id:'ns59',rtti:'T1',ld:'vergelijking',type:'mc',q:'Welke zin is goed?',opts:['Tim is groter dan Sara.','Tim is groter als Sara.','Tim is even groot dan Sara.','Tim is groter als dat Sara.'],a:0,uitleg:'Na de vergrotende trap (groter) gebruik je dan.'},
 {id:'ns60',rtti:'T1',ld:'vergelijking',type:'mc',q:'“Sara is even snel … Tim.” Welk woord past?',opts:['als','dan','zoals','als dan'],a:0,uitleg:'Is iets gelijk (even snel, net zo groot), dan gebruik je als.'},
 {id:'ns61',rtti:'T2',ld:'vergelijking',type:'mc',q:'Welke zin is goed?',opts:['Hij is groter dan ik.','Hij is groter dan mij.','Hij is groter als ik.','Hij is groter als mij.'],a:0,uitleg:'Maak de zin af: hij is groter dan ik (ben). Dus ik, niet mij.'},
 {id:'ns62',rtti:'R',ld:'vergelijking',type:'koppel',q:'Koppel elke vorm aan de trap van vergelijking.',paren:[['groot','stellende trap'],['groter','vergrotende trap'],['grootst','overtreffende trap']],p:2,uitleg:'Groot – groter – grootst.'},

 /* ---------- volledige zinnen ---------- */
 {id:'ns63',rtti:'T1',ld:'volledig',type:'mc',q:'“Waarom ben je te laat?” Welk antwoord is een volledige zin?',opts:['Ik ben te laat, omdat mijn band lek was.','Omdat mijn band lek was.','Band lek.','Lekke band, sorry.'],a:0,uitleg:'Een volledige zin heeft een onderwerp (ik) en een persoonsvorm (ben).'},
 {id:'ns64',rtti:'R',ld:'volledig',type:'jo',q:'Juist of onjuist?',rij:[['Een volledige zin heeft een onderwerp en een persoonsvorm.',true],['“Na school naar de training.” is een volledige zin.',false],['Een volledige zin begint met een hoofdletter en eindigt met een punt, vraagteken of uitroepteken.',true]],p:3,uitleg:'In “Na school naar de training.” ontbreken het onderwerp en de persoonsvorm.'},
 {id:'ns65',rtti:'T1',ld:'volledig',type:'mc',q:'“Wat ga je in de vakantie doen?” Welk antwoord is een volledige zin?',opts:['In de vakantie ga ik naar mijn oma.','Naar mijn oma.','Oma bezoeken.','Misschien naar oma.'],a:0,uitleg:'Ga is de persoonsvorm en ik het onderwerp.'},
 {id:'ns66',rtti:'T1',ld:'volledig',type:'mc',q:'Wat ontbreekt er in “Morgen naar de bioscoop.”?',opts:['Een onderwerp en een persoonsvorm.','Alleen een lidwoord.','Een bijvoeglijk naamwoord.','Niets, de zin is volledig.'],a:0,uitleg:'Volledig wordt het bijvoorbeeld: Morgen gaan wij naar de bioscoop.'},


 /* ---------- leerjaar 1: zakelijke e-mail ---------- */
 {id:'em1',rtti:'R',ld:'email',type:'mc',q:'Je mailt meneer Jansen van een garage. Je kent hem niet. Welke aanhef past?',opts:['Geachte heer Jansen,','Hoi Jansen,','Hallo meneer,'],a:0,uitleg:'Iemand die je niet kent, mail je formeel: Geachte heer of Geachte mevrouw met de achternaam.'},
 {id:'em2',rtti:'R',ld:'email',type:'mc',q:'Welke groet past onder een zakelijke e-mail?',opts:['Met vriendelijke groet','Groetjes','Doei!'],a:0,uitleg:'Een zakelijke e-mail sluit je af met Met vriendelijke groet. Groetjes en Doei zijn informeel.'},
 {id:'em3',rtti:'T1',ld:'email',type:'koppel',q:'Koppel elke zin aan het onderdeel van de e-mail.',paren:[['Aanvraag snuffelstage 9 tot 13 maart','onderwerpregel'],['Ik mail u omdat ik een snuffelstage zoek.','aanleiding (eerste zin)'],['Ik hoor graag van u.','afsluitende zin']],p:2,uitleg:'De onderwerpregel zegt waar de mail over gaat. De eerste zin zegt waarom je mailt. De afsluitende zin staat vlak voor de groet.'},
 {id:'em4',rtti:'T1',ld:'email',type:'mc',q:'Wat is de goede volgorde van een zakelijke e-mail?',opts:['onderwerpregel – aanhef – aanleiding – kern – afsluitende zin – groet – naam','aanhef – onderwerpregel – kern – aanleiding – groet – naam – afsluitende zin','onderwerpregel – aanhef – kern – groet – aanleiding – naam – afsluitende zin'],a:0,vast:1,uitleg:'Eerst de onderwerpregel en de aanhef. Dan zeg je waarom je mailt, daarna de details. Je eindigt met een afsluitende zin, de groet en je naam.'},
 {id:'em5',rtti:'T2',ld:'email',type:'mm',q:'Je mailt een bedrijf. Welke zinnen zijn <b>te informeel</b>? Kies er twee.',opts:['Ik wil ff vragen of ik stage mag lopen.','Mijn pakket is nog steeds niet binnen!!!','Kunt u mij laten weten of dat mogelijk is?','Alvast bedankt voor uw antwoord.'],a:[0,1],uitleg:'ff is een afkorting en een rij uitroeptekens komt boos over. De andere twee zinnen zijn netjes en gebruiken u.'},
 {id:'em6',rtti:'T2',ld:'email',type:'mc',q:'Je stagebegeleider mevrouw Visser schrijft terug: “Zeg maar jij hoor.” Wat doe je in je volgende mail?',opts:['Je schrijft jij en je, maar blijft netjes schrijven.','Je blijft u schrijven, want dat moet altijd.','Je schrijft voortaan Hoi en Groetjes, net als aan een vriend.'],a:0,uitleg:'Als iemand zelf jij aanbiedt, mag je jij schrijven. De mail blijft wel netjes: geen emoji of afkortingen.'},
 /* ---------- leerjaar 2: zinsopbouw en zinslengte ---------- */
 {id:'nf1',rtti:'R',ld:'zinsopbouw',type:'mc',q:'Welke zinsvolgorde heeft: “Om acht uur vertrekt de bus.”?',opts:['APO','OPA','POA','PA'],a:0,uitleg:'De zin begint met een ander zinsdeel (om acht uur), dan de persoonsvorm (vertrekt), dan het onderwerp (de bus): APO.'},
 {id:'nf2',rtti:'T1',ld:'zinsopbouw',type:'koppel',q:'Koppel elke zin aan de zinsvolgorde.',paren:[['Mijn broer speelt voetbal.','OPA'],['Speelt jouw broer ook voetbal?','POA'],['Pak je sporttas in!','PA']],p:2,uitleg:'OPA begint met het onderwerp, POA is een vraag met de persoonsvorm vooraan, PA is de gebiedende wijs zonder onderwerp.'},
 {id:'nf3',rtti:'T1',ld:'zinsopbouw',type:'mc',q:'Welke zin is een <b>enkelvoudige</b> zin?',opts:['Wij hebben de hele middag gezwommen en gefietst.','Wij zwommen en daarna fietsten we naar huis.','Wij zwommen, omdat het warm was.'],a:0,vast:1,uitleg:'De eerste zin heeft maar één persoonsvorm (hebben). De andere zinnen hebben er twee.'},
 {id:'nf4',rtti:'T2',ld:'zinsopbouw',type:'mc',q:'Welk woord past: “Hij zakte, … hij veel had geoefend.”?',opts:['hoewel','omdat','zodat'],a:0,uitleg:'Hij oefende veel en zakte toch: dat verband geef je aan met hoewel.'},
 {id:'nf5',rtti:'I',ld:'zinsopbouw',type:'mc',q:'Alle zinnen in de tekst van Sem beginnen met het onderwerp. Wat is het beste advies?',opts:['Begin sommige zinnen met een ander zinsdeel, zoals een tijd of plaats.','Maak alle zinnen langer.','Gebruik meer voegwoorden in elke zin.'],a:0,uitleg:'Variatie in zinsopbouw: begin ook eens met een ander zinsdeel (APO), een vraag of de gebiedende wijs.'},
 /* ---------- leerjaar 2: beter formuleren ---------- */
 {id:'nf6',rtti:'R',ld:'formuleren',type:'mc',q:'Welk woord is een synoniem van <b>moeilijk</b>?',opts:['lastig','saai','lang'],a:0,uitleg:'Lastig betekent (ongeveer) hetzelfde als moeilijk.'},
 {id:'nf7',rtti:'T1',ld:'formuleren',type:'mc',q:'Welk signaalwoord kondigt een voorbeeld aan in: “Niet alle vogels kunnen vliegen. Neem nou de pinguïn.”?',opts:['neem nou','niet alle','kunnen'],a:0,uitleg:'Neem nou kondigt het voorbeeld (de pinguïn) aan.'},
 {id:'nf8',rtti:'T1',ld:'formuleren',type:'mc',q:'Wat maakt deze zin minder prettig om te lezen: “Ik zal mijn oude fiets niet zomaar weg kunnen geven.”?',opts:['Het scheidbare werkwoord weggeven is onnodig gesplitst.','Het onderwerp staat te ver van het gezegde.','Er staat een te lange bepaling voor fiets.'],a:0,uitleg:'Beter: Ik zal mijn oude fiets niet zomaar kunnen weggeven.'},
 {id:'nf9',rtti:'T2',ld:'formuleren',type:'mc',q:'Welke zin leest het prettigst?',opts:['De markt is druk en gezellig en trekt veel toeristen.','De drukke, lawaaiige en gezellige markt trekt veel toeristen.','De ontzettend drukke en erg gezellige markt trekt veel toeristen.'],a:0,vast:1,uitleg:'Zet geen lange bepaling tussen het lidwoord en het zelfstandig naamwoord.'},
 {id:'nf10',rtti:'T2',ld:'formuleren',type:'mc',q:'Welke zin is beter dan: “Je moet voor het eind van de week alle opdrachten inleveren.”?',opts:['Je moet alle opdrachten inleveren voor het eind van de week.','Je moet alle opdrachten voor het eind van de week in leveren.','Voor het eind van de week moet je alle opdrachten in moeten leveren.'],a:0,uitleg:'Zet de persoonsvorm (moet) dicht bij de andere werkwoorden (inleveren).'},
 {id:'bij1',rtti:"T1",ld:"sterk-zwak",type:"mc",q:"Welk werkwoord is zwak?",opts:["werken", "lopen", "zingen", "kijken"],a:0,uitleg:"Werken wordt werkte: de klank in het midden blijft gelijk. Lopen – liep, zingen – zong en kijken – keek zijn sterk."},
 {id:'bij2',rtti:"T2",ld:"vt-zwak",type:"mc",q:"Welke zin is goed gespeld? Let op de verleden tijd.",opts:["Zij antwoordde meteen op de vraag.", "Zij antwoorde meteen op de vraag.", "Zij antwoordte meteen op de vraag.", "Zij antwoortte meteen op de vraag."],a:0,uitleg:"De stam is antwoord. Daar komt -de achter: antwoord + de."},
 {id:'bij3',rtti:"T1",ld:"vt-sterk",type:"mc",q:"Wat is de verleden tijd van bieden (ik …)?",opts:["bood", "biedde", "bied", "boot"],a:0,uitleg:"Bieden is sterk: bieden – bood – geboden. Het meervoud boden laat de d horen."},
 {id:'bij4',rtti:"T1",ld:"onregelmatig",type:"mc",q:"Wat is de verleden tijd van brengen (hij …)?",opts:["bracht", "brengde", "brong", "bragt"],a:0,uitleg:"Brengen – bracht – gebracht. Het is een onregelmatig werkwoord dat je moet kennen."},
 {id:'bij5',rtti:"T1",ld:"d-t",type:"mc",q:"Welk woord is goed gespeld?",opts:["paard", "kand (van de weg)", "krand", "baart (op je kin)"],a:0,uitleg:"Maak het woord langer: paarden, kanten, kranten, baarden. Dan hoor je de juiste letter."},
 {id:'bij6',rtti:"T2",ld:"hoofdletters",type:"mc",q:"Welke zin is goed geschreven? Let op de hoofdletters.",opts:["In juli gaan we met oom Karel naar Frankrijk.", "In Juli gaan we met Oom Karel naar Frankrijk.", "In juli gaan we met oom karel naar frankrijk.", "in juli gaan we met oom Karel naar Frankrijk."],a:0,uitleg:"Namen van mensen en landen krijgen een hoofdletter. Maanden niet."},
 {id:'bij7',rtti:"T1",ld:"de-het",type:"mc",q:"Welk woord is een het-woord?",opts:["konijn", "kat", "hond", "vogel"],a:0,uitleg:"Het is het konijn, maar de kat, de hond en de vogel."},
 {id:'bij8',rtti:"T2",ld:"verwijs",type:"mc",q:"Welke zin is goed? Let op die, dat en het verwijswoord.",opts:["De jas die daar hangt, is van mij.", "De jas dat daar hangt, is van mij.", "Het meisje die daar loopt, is mijn zus.", "Het huis die daar staat, is te koop."],a:0,uitleg:"Bij een de-woord gebruik je die. Bij een het-woord gebruik je dat: het meisje dat, het huis dat."},
 {id:'bij9',rtti:"T1",ld:"volledig",type:"mc",q:"Welke is een volledige zin?",opts:["Mijn buurman repareert zijn fiets.", "Een heel mooie fiets.", "Gisteren in de schuur.", "Omdat de band lek was."],a:0,uitleg:"Een volledige zin heeft een onderwerp (mijn buurman) en een persoonsvorm (repareert) en kan alleen staan."},
 {id:'bij10',rtti:"I",ld:"hoofdletters",type:"mc",q:"Vergelijk: “Schiet niet, wachten!” en “Schiet, niet wachten!” Wat laat dit zien?",opts:["De plaats van een komma kan de betekenis omdraaien.", "Een komma is alleen versiering.", "Na een komma komt altijd een bevel."],a:0,uitleg:"In de eerste zin mag je niet schieten. In de tweede zin juist wel."},
 {id:'bij11',rtti:"I",ld:"d-t",type:"mc",q:"Je hoort hont, maar je schrijft hond. Wat is daar handig aan?",opts:["Hond en honden blijven op elkaar lijken.", "Het woord wordt korter.", "Je hoort zo beter hoe je het uitspreekt."],a:0,uitleg:"Zo zie je meteen dat de woorden bij elkaar horen."},
 {id:'bij12',rtti:"I",ld:"email",type:"mc",q:"Je mailt een bedrijf voor een stage. Je vraag is duidelijk, maar er staan veel spelfouten in. Waarom kan dat toch slecht uitpakken?",opts:["De lezer kan denken dat je slordig werkt.", "Een bedrijf mag een mail met fouten niet lezen.", "De lezer weet dan niet wie je bent."],a:0,uitleg:"De lezer kent je nog niet. Je mail is dus het enige wat hij van je ziet."},
 {id:'bij13',rtti:"I",ld:"vt-sterk",type:"mc",q:"Een kleuter zegt: “Ik loopte naar school.” Dat is fout. Wat laat de kleuter toch zien?",opts:["Hij kent de regel voor zwakke werkwoorden al.", "Hij kent alle sterke werkwoorden al.", "Hij weet niet dat het vroeger gebeurde."],a:0,uitleg:"Hij zet er -te achter, zoals bij fietste. Bij lopen verandert juist de klinker: liep."},
 {id:'bij14',rtti:"I",ld:"verwijs",type:"mc",q:"“Lisa gaf Emma haar fiets terug.” Je leest alleen deze zin. Waarom kun je niet zeker weten van wie de fiets is?",opts:["Haar kan bij Lisa horen, maar ook bij Emma.", "Haar hoort altijd bij het eerste woord.", "Fiets is een het-woord."],a:0,uitleg:"Waarschijnlijk is het Emma’s fiets, door het woord terug. Is een verwijswoord onduidelijk, schrijf dan liever de naam."}
 ]
});
})();
