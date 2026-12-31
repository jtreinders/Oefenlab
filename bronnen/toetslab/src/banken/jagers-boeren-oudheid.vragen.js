/* Vragenbank: Jagers, boeren en oudheid (geschiedenis, onderbouw)
   Eigen vragen bij het lab. Velden: zie banken/LEESMIJ.txt.
   Geen hoofdstuknummers en geen tekst uit een methode. */
(function(){
const LAB=['../geschiedenis/jagers-boeren-oudheid/index.html',"Oefen dit in Jagers, boeren en oudheid"], HV=['havo','vwo'];

TOETSLAB.add({
 id:'jagers-boeren-oudheid', vak:'geschiedenis', titel:"Jagers, boeren en oudheid", jaren:[1,2], niveaus:['vmbo-bk','vmbo-kgt','vmbo-gt','havo','vwo'],
 omschrijving:"Van jagers en boeren tot Egypte, Grieken, Romeinen en drie godsdiensten.",
 leerdoelen:[
  {id:'landbouw',t:"Je kunt uitleggen hoe het leven veranderde door de landbouw.",lab:LAB},
  {id:'egypte',t:"Je kunt uitleggen hoe Egypte en de eerste steden ontstonden.",lab:LAB},
  {id:'grieken',t:"Je kunt uitleggen wie er in Athene mocht meebeslissen.",lab:LAB},
  {id:'romeinen',t:"Je kunt beschrijven hoe het Romeinse Rijk groeide, ons gebied veranderde en in het westen viel.",lab:LAB},
  {id:'geloof',t:"Je kunt jodendom, christendom en islam met elkaar vergelijken.",lab:LAB},
 ],
 vragen:[
 {id:'jb01',rtti:'R',ld:'landbouw',type:'jo',q:"Hoort dit bij jagers en verzamelaars?",rij:[["rondtrekken",true],["noten en bessen zoeken",true],["een grote voorraad graan bewaren",false],["schapen houden",false]],p:4,ftag:'verwisseling',uitleg:"Voorraad en vee horen bij boeren."},
 {id:'jb02',rtti:'R',ld:'landbouw',type:'mc',q:"Waar begonnen mensen als eersten graan te verbouwen?",opts:["in het Midden-Oosten","in Limburg","in Engeland","in Rome"],a:0,p:1,ftag:'begrip',uitleg:"Dat gebeurde rond 9500 v.Chr. In Limburg kwamen er pas rond 5300 v.Chr. boeren."},
 {id:'jb03',rtti:'T1',ld:'landbouw',type:'mc',q:"Een boerendorp heeft een slechte oogst. De boeren eten ook het zaaigoed op. Wat is het gevolg?",opts:["Volgend jaar kunnen ze niet zaaien.","Volgend jaar groeit er vanzelf meer graan.","Ze hebben minder last van muizen.","Er verandert niets."],a:0,p:1,ftag:'oorzaak-gevolg',uitleg:"Een graankorrel kun je opeten of zaaien, maar niet allebei."},
 {id:'jb04',rtti:'T2',ld:'landbouw',type:'open',q:"Door de landbouw konden sommige mensen pottenbakker of priester worden. Leg uit hoe dat komt.",model:"Boeren verbouwden meer eten dan ze zelf nodig hadden. Daardoor hoefde niet iedereen voor voedsel te zorgen en konden anderen een ander beroep hebben.",punten:[["Er bleef voedsel over.",1],["Daardoor hoefde niet iedereen boer te zijn.",1]],p:2,ftag:'redenering',uitleg:"Een overschot aan voedsel maakt andere beroepen mogelijk."},
 {id:'jb05',rtti:'T1',ld:'landbouw',type:'volgorde',q:"Zet in de goede volgorde. Begin met het oudste.",items:["mensen jagen en verzamelen","mensen zaaien graan","dorpen groeien","er komen steden met schrift"],p:2,ftag:'volgorde',uitleg:"Zonder voedseloverschot kunnen er geen steden ontstaan."},

 {id:'jb06',rtti:'R',ld:'egypte',type:'mc',q:"Wat is slib?",opts:["vruchtbare modder van de rivier","een soort graan","een steen voor piramides","belasting voor de farao"],a:0,p:1,ftag:'begrip',uitleg:"Het slib bleef achter als het water van de Nijl zakte."},
 {id:'jb07',rtti:'R',ld:'egypte',type:'volgorde',q:"Zet de lagen in Egypte op volgorde. Begin met de meeste macht.",items:["farao","priesters en hoge ambtenaren","ambachtslieden","boeren"],p:2,ftag:'volgorde',uitleg:"De boeren waren de grootste groep, maar hadden weinig macht."},
 {id:'jb08',rtti:'T1',ld:'egypte',type:'koppel',q:"Koppel de waterstand van de Nijl aan het gevolg.",paren:[["te laag","weinig slib en dreigende honger"],["precies goed","een grote oogst"],["te hoog","dijken breken en huizen spoelen weg"]],p:3,ftag:'oorzaak-gevolg',uitleg:"Te weinig en te veel water waren allebei slecht."},
 {id:'jb09',rtti:'T1',ld:'egypte',type:'mc',q:"Waarvoor gebruikten mensen het eerste schrift in Tweestromenland vooral?",opts:["om bij te houden hoeveel graan er was","om verhalen voor kinderen te schrijven","om brieven naar Rome te sturen","om landkaarten te maken"],a:0,p:1,ftag:'begrip',uitleg:"Bestuurders moesten voorraden en belastingen onthouden."},
 {id:'jb10',rtti:'T2',ld:'egypte',type:'open',q:"Leg uit waarom boeren langs de Nijl goed moesten samenwerken.",model:"Ze moesten samen dijken en sloten aanleggen en het water eerlijk verdelen. Dat lukt één boer niet.",punten:[["Er waren dijken of sloten nodig om water te verdelen.",1],["Dat werk was te groot voor één boer of moest geregeld worden.",1]],p:2,ftag:'redenering',uitleg:"Samenwerken vroeg ook om leiding. Zo kregen bestuurders macht."},

 {id:'jb11',rtti:'R',ld:'grieken',type:'mc',q:"Wat is een stadstaat?",opts:["een stad met het land eromheen en een eigen bestuur","een hoofdstad van een groot rijk","een stad zonder regels","een Romeins fort"],a:0,p:1,ftag:'begrip',uitleg:"Athene en Sparta waren stadstaten."},
 {id:'jb12',rtti:'T1',ld:'grieken',type:'jo',q:"Mocht deze persoon stemmen in de volksvergadering van Athene?",rij:[["een arme burger, man, 40 jaar",true],["de vrouw van een rijke burger",false],["een koopman uit een andere stad",false],["een tot slaaf gemaakte leraar",false]],p:4,ftag:'verwisseling',uitleg:"Je moest een vrije, volwassen man zijn uit een Atheens gezin. Geld maakte niet uit."},
 {id:'jb13',rtti:'T1',ld:'grieken',type:'mc',q:"Wat is een verschil tussen Athene toen en Nederland nu?",opts:["In Athene stemden burgers zelf over wetten.","In Athene koos men een Tweede Kamer.","In Athene mochten vrouwen stemmen.","In Athene was er een koning."],a:0,p:1,ftag:'begrip',uitleg:"Wij kiezen vertegenwoordigers die over wetten stemmen."},
 {id:'jb14',rtti:'T2',ld:'grieken',type:'open',q:"Iemand zegt: ‘In Athene besliste iedereen mee.’ Leg uit waarom dat niet klopt.",model:"Alleen volwassen mannelijke burgers mochten meebeslissen. Vrouwen, vreemdelingen en tot slaaf gemaakte mensen mochten dat niet. Dat was het grootste deel van de bewoners.",punten:[["Alleen mannelijke burgers mochten stemmen.",1],["Een voorbeeld van een groep die niet mocht stemmen.",1]],p:2,ftag:'redenering',uitleg:"Naar schatting mochten ongeveer 15 van de 100 bewoners stemmen."},
 {id:'jb15',rtti:'R',ld:'grieken',type:'koppel',niv:HV,q:"Koppel de bestuursvorm aan de uitleg.",paren:[["monarchie","één koning regeert"],["aristocratie","een kleine groep edelen regeert"],["tirannie","één persoon heeft de macht gegrepen"],["democratie","de burgers beslissen"]],p:4,ftag:'verwisseling',uitleg:"Deze woorden komen uit het Grieks."},

 {id:'jb16',rtti:'R',ld:'romeinen',type:'volgorde',q:"Zet het bestuur van Rome op volgorde. Begin met het oudste.",items:["koninkrijk","republiek","keizerrijk"],p:2,ftag:'volgorde',uitleg:"De republiek begon rond 509 v.Chr., het keizerrijk in 27 v.Chr."},
 {id:'jb17',rtti:'R',ld:'romeinen',type:'mc',q:"Welke rivier was in ons gebied de grens van het Romeinse Rijk?",opts:["de Rijn","de Nijl","de Theems","de Donau"],a:0,p:1,ftag:'begrip',uitleg:"Die grens heet de limes. Verderop in Europa was de Donau de grens."},
 {id:'jb18',rtti:'T1',ld:'romeinen',type:'jo',q:"Kwam dit met de Romeinen naar ons gebied?",rij:[["stenen badhuizen",true],["het verbouwen van graan",false],["het schrift",true],["hunebedden",false]],p:4,ftag:'verwisseling',uitleg:"Er woonden al duizenden jaren boeren in ons gebied."},
 {id:'jb19',rtti:'T1',ld:'romeinen',type:'mc',q:"Wat gebeurde er in 476?",opts:["In het westen kwam er een einde aan het keizerschap.","Het hele Romeinse Rijk verdween.","Augustus werd keizer.","De Romeinen kwamen in Nederland."],a:0,p:1,ftag:'begrip',uitleg:"Het Oost-Romeinse Rijk bleef bestaan tot 1453."},
 {id:'jb20',rtti:'T2',ld:'romeinen',type:'open',niv:HV,q:"Leg uit wat romanisering is. Geef ook een voorbeeld uit ons gebied.",model:"Romanisering betekent dat inwoners Romeinse gewoonten overnamen, zoals Latijn spreken, munten gebruiken of een huis van steen bouwen.",punten:[["Inwoners nemen Romeinse gewoonten of cultuur over.",1],["Een passend voorbeeld.",1]],p:2,ftag:'begrip',uitleg:"Bij rijke mensen en bij forten ging dat sneller dan op het platteland."},

 {id:'jb21',rtti:'R',ld:'geloof',type:'koppel',q:"Koppel het heilige boek aan de godsdienst.",paren:[["Tenach","jodendom"],["Bijbel","christendom"],["Koran","islam"]],p:3,ftag:'verwisseling',uitleg:"De eerste vijf boeken van de Tenach heten de Thora."},
 {id:'jb22',rtti:'R',ld:'geloof',type:'volgorde',q:"Zet de godsdiensten op volgorde van ontstaan. Begin met de oudste.",items:["jodendom","christendom","islam"],p:2,ftag:'volgorde',uitleg:"Jezus was joods. De islam ontstond rond 610."},
 {id:'jb23',rtti:'T1',ld:'geloof',type:'mc',q:"Wat hebben de drie godsdiensten gemeen?",opts:["Ze geloven in één God.","Ze hebben hetzelfde heilige boek.","Ze zijn in Rome ontstaan.","Ze hebben dezelfde rustdag."],a:0,p:1,ftag:'begrip',uitleg:"Alle drie vertellen ze ook over Abraham."},
 {id:'jb24',rtti:'T1',ld:'geloof',type:'volgorde',q:"Het christendom in het Romeinse Rijk: zet op volgorde.",items:["christenen worden soms vervolgd","keizer Constantijn staat het christendom toe","het christendom wordt de staatsgodsdienst"],p:2,ftag:'volgorde',uitleg:"Constantijn stond het toe in 313. In 380 werd het de staatsgodsdienst."},
 {id:'jb25',rtti:'T2',ld:'geloof',type:'open',q:"Leg uit waarom Romeinen de eerste christenen soms vervolgden.",model:"Christenen geloofden in één God. Daarom wilden ze niet offeren aan de Romeinse goden en de keizer. Romeinen vonden dat ontrouw.",punten:[["Christenen wilden niet offeren aan de goden of de keizer.",1],["Romeinen zagen dat als ontrouw of gevaarlijk.",1]],p:2,ftag:'redenering',uitleg:"Vervolging gebeurde niet altijd en niet overal."}
 ]
});
})();
