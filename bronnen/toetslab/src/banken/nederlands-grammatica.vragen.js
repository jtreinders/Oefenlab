/* Vragenbank: Nederlands, woordsoorten en zinsdelen (onderbouw)
   Eigen vragen bij het Grammaticalab. Eén leerdoel per onderdeel van het lab, zodat
   Zo leer je dit per leerdoel naar het juiste kleine lab kan linken.
   Begrippen en stappenplannen volgen nederlands/grammaticalab/uitleg.js
   (eigennaam = zelfstandig naamwoord; zich bij een wederkerend werkwoord hoort bij het gezegde).
   Velden: zie banken/LEESMIJ.txt. Geen tekst uit een methode. */
(function(){
const L=(bestand,naam)=>['../nederlands/grammaticalab/'+bestand+'.html?tab=uitleg','Oefen dit in het Grammaticalab: '+naam];
const W=(id,rtti,ld,q,a,uitleg)=>({id,rtti,ld,type:'woord',q,a:Array.isArray(a)?a:[a],exact:'taal',taal:'nl',uitleg});

TOETSLAB.add({
 id:'nederlands-grammatica', soorten:true, vak:'nederlands', titel:'Nederlands: woordsoorten en zinsdelen', jaren:[1,2], niveaus:['vmbo-bk','vmbo-gt','havo'],
 omschrijving:'Zelfstandig naamwoord, lidwoord, bijvoeglijk naamwoord, voornaamwoord, persoonsvorm, werkwoordelijk gezegde, onderwerp, lijdend en meewerkend voorwerp. Leerjaar 2: soorten werkwoorden, het naamwoordelijk gezegde, de samengestelde zin en het betrekkelijk voornaamwoord.',
 foutsoorten:{
  hoofdletter:{t:'Je kijkt alleen naar de hoofdletter',tip:'Een hoofdletter alleen is geen bewijs. Kijk wat het woord doet in de zin.'},
  bijwoord:{t:'Je haalt bijvoeglijk naamwoord en bijwoord door elkaar',tip:'Een bijvoeglijk naamwoord zegt iets over een zelfstandig naamwoord. Zegt het woord iets over het werkwoord, dan is het een bijwoord.'},
  half:{t:'Je neemt niet het hele zinsdeel',tip:'Een zinsdeel kan uit meer woorden bestaan. Neem het lidwoord en het bijvoeglijk naamwoord mee.'},
  volgorde:{t:'Je zoekt de zinsdelen in de verkeerde volgorde',tip:'Zoek eerst de persoonsvorm en het gezegde, dan het onderwerp, dan het lijdend voorwerp en als laatste het meewerkend voorwerp.'},
 },
 leerdoelen:[
  {id:'zn',t:'Je kunt zelfstandige naamwoorden herkennen: soortnamen en eigennamen.',lab:L('zelfstandig-naamwoord','zelfstandig naamwoord')},
  {id:'lw',t:'Je kunt de lidwoorden de, het en een herkennen, en ze onderscheiden van voornaamwoorden en telwoorden.',lab:L('lidwoord','lidwoord')},
  {id:'bn',t:'Je kunt bijvoeglijke naamwoorden herkennen, en ze onderscheiden van bijwoorden.',lab:L('bijvoeglijk-naamwoord','bijvoeglijk naamwoord')},
  {id:'vn',t:'Je kunt voornaamwoorden herkennen en zeggen welke soort het is.',lab:L('voornaamwoord','voornaamwoord')},
  {id:'ww',t:'Je kunt alle werkwoorden in een zin herkennen, ook de werkwoorden achteraan.',lab:L('werkwoord','werkwoord')},
  {id:'vz',t:'Je kunt voorzetsels herkennen, zoals in, op, naar, met en van.',lab:L('voorzetsel','voorzetsel')},
  {id:'tw',t:'Je kunt telwoorden herkennen en zeggen of het een hoofd- of rangtelwoord is, bepaald of onbepaald.',lab:L('telwoord','telwoord')},
  {id:'vg',t:'Je kunt voegwoorden herkennen, zoals en, of, maar en dan.',lab:L('voegwoord','voegwoord')},
  {id:'soortww',t:'Je kunt zelfstandige werkwoorden, hulpwerkwoorden en koppelwerkwoorden herkennen.',lab:['../nederlands/spelling/soorten-werkwoorden.html?tab=uitleg','Oefen dit in het lab Soorten werkwoorden']},
  {id:'ng',t:'Je kunt een naamwoordelijk gezegde herkennen en het naamwoordelijk deel aanwijzen.',lab:['../nederlands/spelling/naamwoordelijk-gezegde.html?tab=uitleg','Oefen dit in het lab Naamwoordelijk gezegde']},
  {id:'bijzin',t:'Je kunt in een samengestelde zin de bijzin aanwijzen en nevenschikkende en onderschikkende voegwoorden onderscheiden.',lab:['../nederlands/spelling/samengestelde-zin.html?tab=uitleg','Oefen dit in het lab Samengestelde zin']},
  {id:'betr',t:'Je kunt een betrekkelijk voornaamwoord herkennen en zeggen naar welk woord het verwijst.',lab:['../nederlands/spelling/betrekkelijk-voornaamwoord.html?tab=uitleg','Oefen dit in het lab Betrekkelijk voornaamwoord']},
  {id:'pv',t:'Je kunt de persoonsvorm vinden met de tijdproef, de getalproef of de vraagproef.',lab:L('persoonsvorm','persoonsvorm')},
  {id:'wg',t:'Je kunt het hele werkwoordelijk gezegde vinden.',lab:L('werkwoordelijk-gezegde','werkwoordelijk gezegde')},
  {id:'og',t:'Je kunt het hele onderwerp vinden met de vraag: wie of wat + gezegde?',lab:L('onderwerp','onderwerp')},
  {id:'lv',t:'Je kunt het lijdend voorwerp vinden, of zien dat er geen is.',lab:L('lijdend-voorwerp','lijdend voorwerp')},
  {id:'mv',t:'Je kunt het meewerkend voorwerp vinden: wie krijgt iets? Je kunt er aan of voor voor zetten.',lab:L('meewerkend-voorwerp','meewerkend voorwerp')},
 ],
 vragen:[
 /* ---------- zelfstandig naamwoord ---------- */
 {id:'gn01',rtti:'T1',ld:'zn',type:'mm',q:'Welke woorden zijn zelfstandige naamwoorden in: “Emma leest een spannend boek in de trein.”? Kies alle goede antwoorden.',opts:['Emma','boek','trein','spannend','leest'],a:[0,1,2],uitleg:'Boek en trein zijn soortnamen: je kunt er de, het of een voor zetten. Emma is een eigennaam. Ook dat is een zelfstandig naamwoord.'},
 W('gn02','T1','zn','Typ het zelfstandig naamwoord: “Wij lopen vandaag samen naar het strand.”','strand','Voor strand kun je het zetten. Wij is een voornaamwoord; vandaag en samen zijn bijwoorden.'),
 {id:'gn03',rtti:'T1',ld:'zn',type:'mc',q:'Is “Groningen” in “Ik woon in Groningen” een zelfstandig naamwoord?',opts:['Ja, het is een eigennaam.','Ja, het is een soortnaam.','Nee, het is een bijvoeglijk naamwoord.','Nee, een naam is geen woordsoort.'],a:0,uitleg:'Groningen is de naam van één bepaalde plaats. Dat is een eigennaam, en een eigennaam is een zelfstandig naamwoord.'},
 {id:'gn04',rtti:'R',ld:'zn',type:'jo',q:'Juist of onjuist?',rij:[['Een eigennaam is ook een zelfstandig naamwoord.',true],['Een woord met een hoofdletter is altijd een zelfstandig naamwoord.',false],['Voor een soortnaam kun je de, het of een zetten.',true]],p:3,ftag:{1:'hoofdletter'},uitleg:'Aan het begin van een zin heeft elk woord een hoofdletter. Ook Nederlandse in “de Nederlandse vlag” heeft een hoofdletter, maar dat is een bijvoeglijk naamwoord.'},
 {id:'gn05',rtti:'T1',ld:'zn',type:'koppel',q:'Koppel elk woord aan zijn woordsoort.',paren:[['tafel','zelfstandig naamwoord'],['groot','bijvoeglijk naamwoord'],['het','lidwoord'],['wij','voornaamwoord']],p:2,uitleg:'Een tafel is een ding. Groot zegt hoe iets is. Het staat voor een zelfstandig naamwoord. Wij staat in de plaats van namen.'},
 {id:'gn06',rtti:'T2',ld:'zn',type:'mc',q:'In welke zin is “zwemmen” een zelfstandig naamwoord?',opts:['Het zwemmen in zee is koud.','Wij zwemmen in zee.','Zij willen zwemmen.','Gaan jullie zwemmen?'],a:0,uitleg:'In “het zwemmen” staat een lidwoord voor zwemmen. Dan is het werkwoord een zelfstandig naamwoord geworden.'},

 /* ---------- lidwoord ---------- */
 {id:'gn07',rtti:'T1',ld:'lw',type:'mm',q:'Welke woorden zijn lidwoorden in: “De kat ligt op een warme deken.”? Kies alle goede antwoorden.',opts:['De','een','op','warme','kat'],a:[0,1],uitleg:'De en een staan voor een zelfstandig naamwoord: de kat, een deken. Warme staat ertussen; dat is een bijvoeglijk naamwoord.'},
 {id:'gn08',rtti:'T2',ld:'lw',type:'mc',q:'Is “het” in “Het regent al de hele dag” een lidwoord?',opts:['Nee, het hoort niet bij een zelfstandig naamwoord. Het is een voornaamwoord.','Ja, het is altijd een lidwoord.','Ja, want het staat vooraan in de zin.','Nee, het is een werkwoord.'],a:0,uitleg:'Een lidwoord hoort bij een zelfstandig naamwoord. In “Het regent” is dat niet zo.'},
 {id:'gn09',rtti:'R',ld:'lw',type:'jo',q:'Juist of onjuist?',rij:[['Mijn is een lidwoord.',false],['Een is een onbepaald lidwoord.',true],['De en het zijn bepaalde lidwoorden.',true]],p:3,uitleg:'Er zijn maar drie lidwoorden: de, het en een. Mijn is een bezittelijk voornaamwoord.'},
 W('gn10','T1','lw','Typ het lidwoord: “Deze jongen koopt een ijsje.”','een','Een staat voor ijsje. Deze is geen lidwoord, maar een aanwijzend voornaamwoord.'),
 {id:'gn11',rtti:'T1',ld:'lw',type:'getal',q:'Hoeveel lidwoorden staan er in: “Het meisje geeft de hond een bot.”?',a:3,tol:0,uitleg:'Het meisje, de hond, een bot: drie lidwoorden.'},
 {id:'gn12',rtti:'T2',ld:'lw',type:'mc',q:'In welke zin is “een” een lidwoord?',opts:['Ik eet een appel.','Er staat maar één fiets.','Hij werd nummer één.','Eén plus één is twee.'],a:0,uitleg:'Eén met streepjes is een telwoord. In “een appel” is een een lidwoord.'},

 /* ---------- bijvoeglijk naamwoord ---------- */
 W('gn13','T1','bn','Typ het bijvoeglijk naamwoord: “Wij wonen in een oud huis.”','oud','Hoe is het huis? Oud. Oud zegt iets over het zelfstandig naamwoord huis.'),
 {id:'gn14',rtti:'T2',ld:'bn',type:'mc',q:'Is “snel” in “Hij fietst snel” een bijvoeglijk naamwoord?',opts:['Nee, het zegt iets over het fietsen. Het is een bijwoord.','Ja, het zegt iets over hem.','Ja, want je kunt er de voor zetten.','Nee, het is een werkwoord.'],a:0,ftag:{1:'bijwoord'},uitleg:'Snel zegt hoe hij fietst, dus iets over het werkwoord. Dan is het een bijwoord.'},
 {id:'gn15',rtti:'T1',ld:'bn',type:'mm',q:'Welke woorden zijn bijvoeglijke naamwoorden in: “De kleine jongen draagt een rode muts.”? Kies alle goede antwoorden.',opts:['kleine','rode','jongen','draagt','muts'],a:[0,1],uitleg:'Kleine zegt iets over jongen, rode zegt iets over muts.'},
 {id:'gn16',rtti:'T2',ld:'bn',type:'mc',q:'In “een heel grote hond” is “heel” …',opts:['een bijwoord','een bijvoeglijk naamwoord','een lidwoord','een zelfstandig naamwoord'],a:0,ftag:{1:'bijwoord'},uitleg:'Heel zegt iets over grote, niet over de hond. Woorden als heel, erg en zeer zijn bijwoorden.'},
 {id:'gn17',rtti:'R',ld:'bn',type:'jo',q:'Juist of onjuist?',rij:[['Een bijvoeglijk naamwoord kan ook na is staan, zoals in “De soep is heet”.',true],['Bij een bijvoeglijk naamwoord past de vraag: hoe is de …?',true],['Een bijvoeglijk naamwoord staat altijd achter het zelfstandig naamwoord.',false]],p:3,uitleg:'Meestal staat het bijvoeglijk naamwoord vóór het zelfstandig naamwoord, of na is of zijn.'},
 W('gn18','T1','bn','Typ het bijvoeglijk naamwoord: “Die stoel is nieuw.”','nieuw','Hoe is de stoel? Nieuw. Die is een aanwijzend voornaamwoord.'),

 /* ---------- voornaamwoord ---------- */
 {id:'gn19',rtti:'R',ld:'vn',type:'koppel',q:'Koppel elk voornaamwoord aan de soort.',paren:[['mijn','bezittelijk'],['deze','aanwijzend'],['wie (in een vraag)','vragend'],['iemand','onbepaald'],['elkaar','wederkerig']],p:3,uitleg:'Mijn zegt van wie iets is. Deze wijst iets aan. Wie stelt een vraag. Iemand is niet één bepaalde persoon. Elkaar gaat over twee kanten.'},
 {id:'gn20',rtti:'T2',ld:'vn',type:'mc',q:'Welke soort voornaamwoord is “haar” in: “Ik zie haar morgen.”?',opts:['persoonlijk','bezittelijk','aanwijzend','vragend'],a:0,uitleg:'Haar staat hier in de plaats van een persoon. Er volgt geen zelfstandig naamwoord. Dan is het persoonlijk.'},
 {id:'gn21',rtti:'T2',ld:'vn',type:'mc',q:'Welke soort voornaamwoord is “haar” in: “Haar fiets is kapot.”?',opts:['bezittelijk','persoonlijk','wederkerend','onbepaald'],a:0,uitleg:'Haar zegt van wie de fiets is. Dan is het bezittelijk.'},
 {id:'gn22',rtti:'T1',ld:'vn',type:'mm',q:'Welke woorden zijn voornaamwoorden in: “Wij geven hem dit boek.”? Kies alle goede antwoorden.',opts:['Wij','hem','dit','geven','boek'],a:[0,1,2],uitleg:'Wij en hem zijn persoonlijke voornaamwoorden. Dit is een aanwijzend voornaamwoord.'},
 W('gn23','T1','vn','Typ het voornaamwoord: “Sam en Lot helpen elkaar.”','elkaar','Elkaar is een wederkerig voornaamwoord: Sam helpt Lot en Lot helpt Sam.'),
 {id:'gn24',rtti:'R',ld:'vn',type:'jo',q:'Juist of onjuist?',rij:[['Iedereen is een onbepaald voornaamwoord.',true],['De is een voornaamwoord.',false],['Wie in “Wie heeft mijn pen?” is een vragend voornaamwoord.',true]],p:3,uitleg:'De is een lidwoord. Iedereen is onbepaald; wie in een vraag is vragend.'},

 /* ---------- werkwoord ---------- */
 {id:'gn55',rtti:'T1',ld:'ww',type:'mm',q:'Welke woorden zijn werkwoorden in: “Wij hebben gisteren pannenkoeken gebakken.”? Kies alle goede antwoorden.',opts:['hebben','gebakken','pannenkoeken','gisteren','Wij'],a:[0,1],uitleg:'Hebben en gebakken kun je vervoegen: ik heb, ik bak. Pannenkoeken is een zelfstandig naamwoord.'},
 W('gn56','T1','ww','Typ het werkwoord: “Mijn opa leest elke ochtend de krant.”','leest','Leest kun je vervoegen: ik lees, hij las. De andere woorden zijn geen werkwoorden.'),
 {id:'gn57',rtti:'T2',ld:'ww',type:'mc',q:'Hoeveel werkwoorden staan er in: “Ik wil morgen gaan zwemmen.”?',opts:['drie','één','twee','vier'],a:0,uitleg:'Wil, gaan en zwemmen zijn alle drie werkwoorden.'},
 {id:'gn58',rtti:'T2',ld:'ww',type:'mc',q:'Wat is “zwemmen” in: “Het zwemmen is gezond.”?',opts:['zelfstandig naamwoord','werkwoord','voorzetsel','bijvoeglijk naamwoord'],a:0,uitleg:'Na het is zwemmen zelfstandig gebruikt. Hier is het een zelfstandig naamwoord. Is is het werkwoord.'},
 {id:'gn59',rtti:'R',ld:'ww',type:'jo',q:'Juist of onjuist?',rij:[['Hebben, zijn en worden zijn ook werkwoorden.',true],['Een werkwoord kun je vervoegen.',true],['Zijn in “zijn fiets” is een werkwoord.',false]],p:3,uitleg:'Zijn in “zijn fiets” is een bezittelijk voornaamwoord. Hebben, zijn en worden kun je vervoegen: het zijn werkwoorden.'},
 W('gn60','T1','ww','Typ het werkwoord achteraan in de zin: “Sem heeft een doelpunt gemaakt.”','gemaakt','Gemaakt is een voltooid deelwoord. Het hoort bij het werkwoord maken.'),
 /* ---------- voorzetsel ---------- */
 {id:'gn61',rtti:'T1',ld:'vz',type:'mm',q:'Welke woorden zijn voorzetsels in: “Na school fiets ik met Sara naar huis.”? Kies alle goede antwoorden.',opts:['Na','met','naar','fiets','huis'],a:[0,1,2],uitleg:'Na, met en naar staan vóór een woordgroep: na school, met Sara, naar huis.'},
 W('gn62','T1','vz','Typ het voorzetsel: “De sleutels liggen onder de mat.”','onder','Onder staat vóór de woordgroep de mat en zegt waar de sleutels liggen.'),
 {id:'gn63',rtti:'T1',ld:'vz',type:'mc',q:'Welk woord is een voorzetsel?',opts:['tijdens','tafel','snel','lopen'],a:0,uitleg:'Tijdens zegt iets over tijd en staat vóór een woordgroep: tijdens de les.'},
 {id:'gn64',rtti:'T2',ld:'vz',type:'mc',q:'Is “op” een voorzetsel in: “Hij belt zijn moeder op.”?',opts:['Nee, het hoort bij het werkwoord opbellen.','Ja, op is altijd een voorzetsel.','Ja, want het staat achteraan.','Nee, het is een lidwoord.'],a:0,uitleg:'Op hoort hier bij het werkwoord opbellen. Er staat geen woordgroep achter.'},
 {id:'gn65',rtti:'R',ld:'vz',type:'jo',q:'Juist of onjuist?',rij:[['Een voorzetsel staat vóór een woordgroep.',true],['Van en met zijn ook voorzetsels.',true],['Een voorzetsel zegt altijd iets over plaats.',false]],p:3,uitleg:'Een voorzetsel kan ook iets zeggen over tijd (na), met wie (met) of waarover (over).'},
 W('gn66','T2','vz','Typ het voorzetsel: “Ik heb een boek over dinosaurussen gelezen.”','over','Over staat vóór de woordgroep dinosaurussen.'),
 /* ---------- persoonsvorm ---------- */
 W('gn25','T1','pv','Typ de persoonsvorm: “Mijn zus speelt elke zaterdag hockey.”','speelt','Tijdproef: mijn zus speelde. Speelt verandert, dus dat is de persoonsvorm.'),
 W('gn26','T1','pv','Typ de persoonsvorm: “Morgen gaan wij naar de dierentuin.”','gaan','Tijdproef: morgen gingen wij … Gaan verandert. In deze zin staat de persoonsvorm op de tweede plaats.'),
 W('gn27','T1','pv','Typ de persoonsvorm: “Heb jij mijn sleutels gezien?”','heb','In een vraag staat de persoonsvorm vaak vooraan. Tijdproef: had jij … gezien?'),
 {id:'gn28',rtti:'R',ld:'pv',type:'mc',q:'Je zet “Ik loop naar huis” in de verleden tijd: “Ik liep naar huis.” Wat laat dat zien?',opts:['Loop is de persoonsvorm, want het verandert.','Ik is de persoonsvorm.','Huis is de persoonsvorm.','De zin heeft geen persoonsvorm.'],a:0,uitleg:'Bij de tijdproef verandert de persoonsvorm.'},
 {id:'gn29',rtti:'T1',ld:'pv',type:'mc',q:'Welke proef zie je hier? “De kinderen spelen buiten.” → “Het kind speelt buiten.”',opts:['de getalproef','de tijdproef','de vraagproef','de vraag wie of wat'],a:0,uitleg:'Het onderwerp gaat van meervoud naar enkelvoud. De persoonsvorm verandert mee: spelen → speelt.'},
 W('gn30','T2','pv','Typ de persoonsvorm: “De leraar heeft de toetsen al nagekeken.”','heeft','Er staan twee werkwoorden. Tijdproef: de leraar had … nagekeken. Alleen heeft verandert.'),

 /* ---------- werkwoordelijk gezegde ---------- */
 W('gn31','T1','wg','Typ het hele werkwoordelijk gezegde: “Ik heb mijn huiswerk gemaakt.”',['heb gemaakt','gemaakt heb'],'Het werkwoordelijk gezegde bestaat uit alle werkwoorden: heb en gemaakt.'),
 W('gn32','T2','wg','Typ het hele werkwoordelijk gezegde: “Sara ruimt haar kamer op.”',['ruimt op','op ruimt'],'Het werkwoord is opruimen. Het losse deel op hoort ook bij het gezegde.'),
 W('gn33','T1','wg','Typ het hele werkwoordelijk gezegde: “Wij moeten morgen vroeg opstaan.”',['moeten opstaan','opstaan moeten'],'Moeten is de persoonsvorm. Opstaan is ook een werkwoord en hoort erbij.'),
 {id:'gn34',rtti:'T2',ld:'wg',type:'mm',q:'Welke woorden horen bij het werkwoordelijk gezegde in: “Ik zit al een uur te wachten.”? Kies alle goede antwoorden.',opts:['zit','te','wachten','uur','al'],a:[0,1,2],uitleg:'Zit en wachten zijn werkwoorden. Te voor een werkwoord hoort er ook bij.'},
 {id:'gn35',rtti:'T2',ld:'wg',type:'mc',q:'Waarom heeft “Zij is moe” geen werkwoordelijk gezegde?',opts:['Het is een zin met een naamwoordelijk gezegde.','Er staat geen persoonsvorm in.','Zij is geen onderwerp.','Moe is een zelfstandig naamwoord.'],a:0,uitleg:'Is met een eigenschap (moe) is een naamwoordelijk gezegde.'},
 W('gn36','T2','wg','Typ het hele werkwoordelijk gezegde: “Mijn opa haast zich naar de bus.”',['haast zich','zich haast'],'Het werkwoord is zich haasten. Zich hoort dan bij het gezegde.'),

 /* ---------- onderwerp ---------- */
 W('gn37','T1','og','Typ het hele onderwerp: “Mijn oudste broer werkt in een bakkerij.”','mijn oudste broer','Wie werkt? Mijn oudste broer. Neem de hele groep woorden.'),
 W('gn38','T1','og','Typ het hele onderwerp: “Vandaag komen onze buren eten.”','onze buren','Wie komen eten? Onze buren. Het onderwerp staat hier achter de persoonsvorm.'),
 W('gn39','T1','og','Typ het hele onderwerp: “Speel jij morgen mee?”','jij','Wie speelt mee? Jij. In een vraag staat het onderwerp vaak achter de persoonsvorm.'),
 {id:'gn40',rtti:'R',ld:'og',type:'mc',q:'Hoe vind je het onderwerp?',opts:['Vraag: wie of wat + gezegde?','Vraag: aan wie + gezegde?','Zoek het eerste woord van de zin.','Zoek het woord met een hoofdletter.'],a:0,ftag:{3:'hoofdletter'},uitleg:'Zoek eerst het gezegde. Vraag dan: wie of wat + gezegde?'},
 {id:'gn41',rtti:'T2',ld:'og',type:'mc',q:'Wat is het hele onderwerp in: “Gisteren heeft de postbode een pakje gebracht.”?',opts:['de postbode','gisteren','een pakje','postbode'],a:0,ftag:{3:'half'},uitleg:'Wie heeft gebracht? De postbode. Het lidwoord hoort bij het onderwerp.'},
 {id:'gn42',rtti:'R',ld:'og',type:'jo',q:'Juist of onjuist?',rij:[['Het onderwerp staat in een hoofdzin meestal vlak voor of vlak na de persoonsvorm.',true],['Het onderwerp staat altijd vooraan in de zin.',false],['Als het onderwerp meervoud wordt, verandert de persoonsvorm mee.',true]],p:3,uitleg:'Het onderwerp en de persoonsvorm horen bij elkaar. Dat zie je met de getalproef.'},

 /* ---------- lijdend voorwerp ---------- */
 W('gn43','T1','lv','Typ het hele lijdend voorwerp: “Noor leest een spannend boek.”','een spannend boek','Wat leest Noor? Een spannend boek. Neem het hele zinsdeel.'),
 {id:'gn44',rtti:'T2',ld:'lv',type:'mc',q:'Wat is het lijdend voorwerp in: “De baby slaapt in zijn bedje.”?',opts:['Er is geen lijdend voorwerp.','in zijn bedje','de baby','zijn bedje'],a:0,uitleg:'Wie of wat slaapt de baby? Daar is geen antwoord op. In zijn bedje is een plaats.'},
 W('gn45','T1','lv','Typ het hele lijdend voorwerp: “Wij hebben de nieuwe film gisteren gezien.”','de nieuwe film','Wat hebben wij gezien? De nieuwe film.'),
 {id:'gn46',rtti:'R',ld:'lv',type:'mc',q:'Welke vraag stel je om het lijdend voorwerp te vinden?',opts:['wie of wat + gezegde + onderwerp?','wie of wat + gezegde?','aan wie + gezegde + onderwerp?','waar + gezegde?'],a:0,ftag:{1:'volgorde'},uitleg:'Met wie of wat + gezegde vind je het onderwerp. Zet het onderwerp erachter, dan vind je het lijdend voorwerp.'},
 {id:'gn47',rtti:'T2',ld:'lv',type:'mc',q:'Is “de hele dag” in “Tim werkt de hele dag” het lijdend voorwerp?',opts:['Nee, het is een tijd. Er is geen lijdend voorwerp.','Ja, want het antwoordt op wat.','Ja, want het staat achter het gezegde.','Nee, het is het onderwerp.'],a:0,uitleg:'Een tijd of een plaats is geen lijdend voorwerp.'},
 W('gn48','T1','lv','Typ het hele lijdend voorwerp: “Oma geeft de kinderen een cadeautje.”','een cadeautje','Wat geeft oma? Een cadeautje. De kinderen krijgen het; dat is het meewerkend voorwerp.'),

 /* ---------- meewerkend voorwerp ---------- */
 W('gn49','T1','mv','Typ het hele meewerkend voorwerp: “Oma geeft de kinderen een cadeautje.”','de kinderen','Aan wie geeft oma een cadeautje? Aan de kinderen.'),
 W('gn50','T1','mv','Typ het hele meewerkend voorwerp: “Ik stuur mijn vriendin een kaart.”','mijn vriendin','Aan wie stuur ik een kaart? Aan mijn vriendin.'),
 {id:'gn51',rtti:'R',ld:'mv',type:'mc',q:'Hoe controleer je of een zinsdeel het meewerkend voorwerp is?',opts:['Je kunt er aan of voor voor zetten.','Je kunt er de of het voor zetten.','Het verandert mee met de tijd.','Het staat altijd vooraan.'],a:0,uitleg:'Ik geef (aan) mijn moeder bloemen. Het meewerkend voorwerp is wie iets krijgt.'},
 {id:'gn52',rtti:'T2',ld:'mv',type:'mc',q:'Wat is het meewerkend voorwerp in: “Sem eet een broodje.”?',opts:['Er is geen meewerkend voorwerp.','een broodje','Sem','eet'],a:0,ftag:{1:'volgorde'},uitleg:'Een broodje is het lijdend voorwerp. Niemand krijgt hier iets.'},
 W('gn53','T2','mv','Typ het meewerkend voorwerp: “De juf leest ons een verhaal voor.”','ons','Voor wie leest de juf een verhaal voor? Voor ons.'),
 {id:'gn54',rtti:'R',ld:'mv',type:'jo',q:'Juist of onjuist?',rij:[['Een zin met een meewerkend voorwerp heeft bijna altijd ook een lijdend voorwerp.',true],['Het meewerkend voorwerp is wie iets krijgt.',true],['Het meewerkend voorwerp is wie de handeling doet.',false]],p:3,uitleg:'Wie de handeling doet, is het onderwerp.'},
 /* ---------- telwoord (leerjaar 2) ---------- */
 {id:'gn67',rtti:'T1',ld:'tw',type:'mm',q:'Welke woorden zijn telwoorden in: “Veel kinderen fietsen de eerste dag drie kilometer.”?',opts:['Veel','kinderen','eerste','dag','drie','kilometer'],a:[0,2,4],uitleg:'Veel en drie zeggen hoeveel (hoofdtelwoorden), eerste zegt de hoeveelste (rangtelwoord).'},
 {id:'gn68',rtti:'R',ld:'tw',type:'koppel',q:'Koppel elk telwoord aan de soort.',paren:[['zeven','bepaald hoofdtelwoord'],['veel','onbepaald hoofdtelwoord'],['tiende','bepaald rangtelwoord']],p:2,uitleg:'Hoofdtelwoord: hoeveel. Rangtelwoord: de hoeveelste. Bepaald: precies; onbepaald: niet precies.'},
 {id:'gn69',rtti:'T2',ld:'tw',type:'mc',q:'In welke zin is <b>veel</b> een telwoord?',opts:['Er staan veel fietsen voor de school.','Mijn opa wandelt veel.','Dat scheelt veel.'],a:0,vast:1,uitleg:'Alleen in de eerste zin staat er een zelfstandig naamwoord achter veel (fietsen). Dan is veel een telwoord. In de andere zinnen is het een bijwoord.'},
 /* ---------- voegwoord (leerjaar 2) ---------- */
 {id:'gn70',rtti:'T1',ld:'vg',type:'mm',q:'Welke woorden zijn voegwoorden in: “Sem en Lotte kiezen pizza of pasta.”?',opts:['Sem','en','kiezen','pizza','of','pasta'],a:[1,4],uitleg:'En verbindt Sem en Lotte, of verbindt pizza en pasta.'},
 {id:'gn71',rtti:'T2',ld:'vg',type:'mc',q:'In welke zin is <b>maar</b> een voegwoord?',opts:['Het is koud maar zonnig.','Pak maar een koekje.','Ik heb maar twee euro.'],a:0,vast:1,uitleg:'Alleen in de eerste zin verbindt maar twee delen (koud en zonnig). In de andere zinnen is maar een bijwoord.'},
 {id:'gn72',rtti:'T1',ld:'vg',type:'mc',q:'Welk woord is een voegwoord in: “Mijn zus is ouder dan ik.”?',opts:['dan','ouder','is','ik'],a:0,uitleg:'Dan bij een vergelijking is een voegwoord.'},
 /* ---------- leerjaar 2: soorten werkwoorden ---------- */
 {id:'gn73',rtti:'T1',ld:'soortww',type:'mc',q:'Wat voor werkwoord is <b>heb</b> in: “Ik heb mijn huiswerk gemaakt.”?',opts:['hulpwerkwoord','zelfstandig werkwoord','koppelwerkwoord'],a:0,uitleg:'Heb helpt het voltooid deelwoord gemaakt. Dan is het een hulpwerkwoord.'},
 {id:'gn74',rtti:'T1',ld:'soortww',type:'koppel',q:'Koppel elke zin aan de soort van het werkwoord <b>is</b>.',paren:[['Mijn moeder is boos.','koppelwerkwoord'],['Mijn moeder is gevallen.','hulpwerkwoord'],['Mijn moeder is thuis.','zelfstandig werkwoord']],p:2,uitleg:'Boos is een eigenschap: koppelwerkwoord. Gevallen is een voltooid deelwoord: hulpwerkwoord. Thuis is een plaats: zelfstandig werkwoord.'},
 {id:'gn75',rtti:'T1',ld:'soortww',type:'mm',q:'Welke woorden zijn hulpwerkwoorden in: “Wij hebben de film niet kunnen zien.”?',opts:['hebben','film','kunnen','zien'],a:[0,2],uitleg:'Zien is het zelfstandig werkwoord. Hebben en kunnen helpen: hulpwerkwoorden.'},
 {id:'gn76',rtti:'T2',ld:'soortww',type:'mc',q:'In welke zin is <b>wordt</b> een koppelwerkwoord?',opts:['Het wordt koud.','Het huis wordt geverfd.','De taart wordt gebakken.'],a:0,vast:1,uitleg:'Koud is een eigenschap van het onderwerp. Bij een voltooid deelwoord (geverfd, gebakken) is wordt een hulpwerkwoord.'},
 {id:'gn77',rtti:'I',ld:'soortww',type:'mc',q:'Saar zegt: “In <i>Zij lijkt op haar vader</i> is lijkt een koppelwerkwoord.” Klopt dat?',opts:['Nee, lijken op is een zelfstandig werkwoord.','Ja, lijken is altijd een koppelwerkwoord.','Nee, lijkt is een hulpwerkwoord.'],a:0,uitleg:'Op haar vader is geen eigenschap van het onderwerp. Lijken op is hier een zelfstandig werkwoord.'},
 W('gn78','T1','soortww','Typ het koppelwerkwoord in: “Mijn opa is vroeger bakker geweest.”','geweest','Geweest koppelt opa aan bakker. Is is hier een hulpwerkwoord.'),
 /* ---------- leerjaar 2: naamwoordelijk gezegde ---------- */
 {id:'gn79',rtti:'T1',ld:'ng',type:'mc',q:'Welk gezegde staat in: “De soep is heet.”?',opts:['naamwoordelijk gezegde','werkwoordelijk gezegde'],a:0,uitleg:'Is is een koppelwerkwoord en heet is een eigenschap van de soep. Samen: naamwoordelijk gezegde.'},
 {id:'gn80',rtti:'T1',ld:'ng',type:'mc',q:'In welke zin staat een <b>werkwoordelijk</b> gezegde?',opts:['Ons huis is verkocht.','Ons huis is groot.','Ons huis blijft wit.'],a:0,vast:1,uitleg:'Is + voltooid deelwoord (verkocht) is een werkwoordelijk gezegde. Groot en wit zijn eigenschappen: naamwoordelijk.'},
 W('gn81','T1','ng','Typ het naamwoordelijk deel in: “Mijn zus wordt later dokter.”','dokter','Wordt koppelt mijn zus aan dokter. Later hoort niet bij het naamwoordelijk deel.'),
 {id:'gn82',rtti:'T1',ld:'ng',type:'mm',q:'Welke woorden horen bij het naamwoordelijk gezegde in: “Zij wil later kapper worden.”?',opts:['Zij','wil','later','kapper','worden'],a:[1,3,4],uitleg:'Het naamwoordelijk gezegde bestaat uit alle werkwoorden (wil, worden) en het naamwoordelijk deel (kapper). Later hoort er niet bij.'},
 {id:'gn83',rtti:'T2',ld:'ng',type:'mc',q:'Welk gezegde staat in: “Wij zijn in Spanje.”?',opts:['werkwoordelijk gezegde','naamwoordelijk gezegde'],a:0,uitleg:'In Spanje is een plaats, geen eigenschap. Zijn is hier een zelfstandig werkwoord, dus het gezegde is werkwoordelijk.'},
 {id:'gn84',rtti:'I',ld:'ng',type:'mc',q:'Ravi zegt: “In <i>De appels worden geplukt</i> staat een naamwoordelijk gezegde, want worden is een koppelwerkwoord.” Klopt dat?',opts:['Nee, worden is hier een hulpwerkwoord bij geplukt.','Ja, worden is altijd een koppelwerkwoord.','Ja, geplukt is het naamwoordelijk deel.'],a:0,uitleg:'Geplukt is een voltooid deelwoord. Worden + voltooid deelwoord is een werkwoordelijk gezegde.'},
 /* ---------- leerjaar 2: samengestelde zin ---------- */
 {id:'gn85',rtti:'T1',ld:'bijzin',type:'mc',q:'Wat is de bijzin in: “Ik blijf thuis omdat het regent.”?',opts:['omdat het regent','Ik blijf thuis','het regent'],a:0,uitleg:'De bijzin begint met het voegwoord omdat. De persoonsvorm regent staat achteraan.'},
 {id:'gn86',rtti:'T1',ld:'bijzin',type:'koppel',q:'Koppel elke zin aan wat er na de komma staat.',paren:[['Ik blijf thuis, want het regent.','hoofdzin (nevenschikkend voegwoord)'],['Ik blijf thuis, omdat het regent.','bijzin (onderschikkend voegwoord)']],p:1,uitleg:'En, maar, of, want en dus verbinden twee hoofdzinnen: nevenschikkend. Omdat, als, dat, toen en terwijl beginnen een bijzin: onderschikkend.'},
 {id:'gn87',rtti:'T1',ld:'bijzin',type:'mc',q:'In welke zin staat een <b>bijzin</b>?',opts:['Hij bleef binnen, omdat het onweerde.','Hij bleef binnen, want het onweerde.','Hij bleef binnen en las een boek.'],a:0,vast:1,uitleg:'Omdat is onderschikkend: omdat het onweerde is een bijzin. Want en en verbinden twee hoofdzinnen.'},
 W('gn88','T1','bijzin','Typ de persoonsvorm van de bijzin in: “Als je klaar bent, mag je gaan.”','bent','De bijzin is als je klaar bent. De persoonsvorm staat achteraan: bent.'),
 {id:'gn89',rtti:'I',ld:'bijzin',type:'mc',q:'Mila zegt: “<i>Want</i> en <i>omdat</i> betekenen hetzelfde, dus het zijn allebei onderschikkende voegwoorden.” Klopt dat?',opts:['Nee, want is nevenschikkend: na want staat de persoonsvorm niet achteraan.','Ja, ze betekenen hetzelfde.','Nee, omdat is nevenschikkend.'],a:0,uitleg:'Want het regent kan alleen staan (hoofdzin). Omdat het regent niet: daar staat de persoonsvorm achteraan (bijzin).'},
 /* ---------- leerjaar 2: betrekkelijk voornaamwoord ---------- */
 {id:'gn90',rtti:'T1',ld:'betr',type:'mc',q:'Welk woord is een betrekkelijk voornaamwoord in: “De fiets die ik kreeg, is rood.”?',opts:['die','fiets','ik','is'],a:0,uitleg:'Die begint de bijzin en verwijst naar de fiets.'},
 W('gn91','T1','betr','Naar welk woord verwijst <b>dat</b> in: “Het boek dat ik lees, is dik.”? Typ het woord.','boek','Dat verwijst naar het woord vlak ervoor: boek.'),
 {id:'gn92',rtti:'T2',ld:'betr',type:'mc',q:'In welke zin is <b>dat</b> een betrekkelijk voornaamwoord?',opts:['Het huis dat we kochten, is oud.','Ik weet dat je komt.','Ik hoop dat het lukt.'],a:0,vast:1,uitleg:'Alleen in de eerste zin verwijst dat naar een woord ervoor (het huis). In de andere zinnen is dat een voegwoord.'},
 {id:'gn93',rtti:'T1',ld:'betr',type:'mc',q:'Welk woord past: “Het meisje … naast mij zit, heet Lina.”?',opts:['dat','die','wat'],a:0,uitleg:'Meisje is een het-woord (het meisje). Bij een het-woord hoort dat.'},
 {id:'gn94',rtti:'T2',ld:'betr',type:'mc',q:'Welk betrekkelijk voornaamwoord past: “De pen … ik schrijf, is leeg.”?',opts:['waarmee','die','wat'],a:0,uitleg:'Je schrijft met de pen. Met + betrekkelijk voornaamwoord wordt waarmee.'},
 {id:'bij1',rtti:"T1",ld:"tw",type:"mc",q:"Wat voor telwoord is derde in: “Zij werd derde bij de wedstrijd.”?",opts:["een bepaald rangtelwoord", "een bepaald hoofdtelwoord", "een onbepaald hoofdtelwoord", "geen telwoord"],a:0,uitleg:"Derde geeft een plaats in een rij aan. Je weet precies welke plaats, dus het is bepaald."},
 {id:'bij2',rtti:"T2",ld:"tw",type:"mc",q:"Welke zin heeft een onbepaald telwoord?",opts:["Er stonden enkele fietsen buiten.", "Er stonden zes fietsen buiten.", "Zijn fiets stond als tweede in de rij.", "Er stond een rode fiets buiten."],a:0,uitleg:"Bij enkele weet je niet precies hoeveel het er zijn. Zes en tweede zijn bepaald."},
 {id:'bij3',rtti:"T1",ld:"vg",type:"mc",q:"Welk woord is een voegwoord in: “Ik blijf thuis omdat ik ziek ben.”?",opts:["omdat", "blijf", "thuis", "ziek"],a:0,uitleg:"Omdat verbindt twee zinnen: ik blijf thuis, en ik ben ziek."},
 {id:'bij4',rtti:"T2",ld:"vg",type:"mc",q:"In welke zin is of een voegwoord dat twee woorden verbindt?",opts:["Wil je thee of koffie?", "Ik weet niet of hij komt.", "Hij vroeg of het regende.", "Ze kijkt of de deur dicht is."],a:0,uitleg:"Of staat hier tussen thee en koffie. In de andere zinnen begint of een bijzin."},
 {id:'bij5',rtti:"I",ld:"og",type:"mc",q:"Vergelijk: “De hond bijt de man.” en “De man bijt de hond.” De woorden zijn gelijk. Wat laat dit zien?",opts:["De plaats in de zin kan bepalen wat het onderwerp is.", "Het onderwerp is altijd een mens.", "Het onderwerp verandert niet als je woorden omdraait."],a:0,uitleg:"In de eerste zin is de hond het onderwerp, in de tweede zin de man."},
 {id:'bij6',rtti:"I",ld:"vz",type:"mc",q:"In de krant staat: “Agent slaat dief met paraplu.” Waarom is deze kop onduidelijk?",opts:["Je weet niet of de agent of de dief de paraplu heeft.", "Je weet niet wie er slaat.", "Er staat geen werkwoord in de kop."],a:0,uitleg:"Met paraplu kan bij slaat horen, maar ook bij dief."},
 {id:'bij7',rtti:"I",ld:"pv",type:"mc",q:"Je zoekt de persoonsvorm in “Het regent.” Waarom heb je niets aan de getalproef?",opts:["Het onderwerp het kun je hier niet in het meervoud zetten.", "Regent is geen werkwoord.", "De getalproef werkt alleen bij vragen."],a:0,uitleg:"De tijdproef werkt wel: het regent wordt het regende."}
 ]
});
})();
