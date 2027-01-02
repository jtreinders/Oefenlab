/* Vragenbank: Frans, grammatica (onderbouw)
   Eigen vragen bij Grammatica: alles (frans/grammatica/). Eén leerdoel per onderdeel van het lab;
   de link gaat naar dat onderdeel. Regels en begrippen volgen de databestanden van de taallabs.
   Uitleg in het Nederlands, zinnen in het Frans. Accenten tellen mee (exact:'taal').
   Velden: zie banken/LEESMIJ.txt. */
(function(){
const TEKENS=['é','è','ê','à','â','ç','ù','û','î','ô','ë','ï','œ'];
const L=(lab,naam)=>['../frans/grammatica/index.html?onderdeel='+lab+'&tab=uitleg','Oefen dit in Grammatica: alles – '+naam];
const W=(id,rtti,ld,q,a,uitleg)=>({id,rtti,ld,type:'woord',q,a:Array.isArray(a)?a:[a],exact:'taal',taal:'fr',tekens:TEKENS,uitleg});
const K=(id,rtti,ld,q,opts,uitleg,extra)=>Object.assign({id,rtti,ld,type:'mc',q,opts,a:0,uitleg},extra||{});

TOETSLAB.add({
 id:'frans-grammatica', soorten:true, vak:'frans', titel:'Frans: grammatica', jaren:[1,2], niveaus:['vmbo-gt','havo'],
 omschrijving:'Être, avoir, aller, faire, werkwoorden op -er, futur proche, passé composé, lidwoorden, bijvoeglijk naamwoord, ontkenning en vragen.',
 foutsoorten:{
  persoon:{t:'Je kijkt niet goed naar het onderwerp',tip:'Zoek eerst het onderwerp. Elke persoon (je, tu, il, nous, vous, ils) heeft een eigen vorm.'},
  geslacht:{t:'Je let niet op mannelijk of vrouwelijk',tip:'Kijk of het woord mannelijk (m), vrouwelijk (v) of meervoud (mv) is. Het lidwoord en het bijvoeglijk naamwoord passen zich daaraan aan.'},
  klinker:{t:'Je vergeet de verkorting voor een klinker',tip:'Voor een klinker of stomme h wordt le/la: l’, je: j’, ne: n’ en de la: de l’.'},
 },
 leerdoelen:[
  {id:'etre',t:'Je kunt être vervoegen in de tegenwoordige tijd.',lab:L('etre','être')},
  {id:'avoir',t:'Je kunt avoir vervoegen in de tegenwoordige tijd, ook bij leeftijd en honger.',lab:L('avoir','avoir')},
  {id:'werkwoorden-er',t:'Je kunt werkwoorden op -er vervoegen: stam + uitgang.',lab:L('werkwoorden-er','werkwoorden op -er')},
  {id:'aller-faire',t:'Je kunt aller en faire vervoegen in de tegenwoordige tijd.',lab:L('aller-faire','aller en faire')},
  {id:'futur-proche',t:'Je kunt de futur proche maken: aller + het hele werkwoord.',lab:L('futur-proche','futur proche')},
  {id:'passe-compose-avoir',t:'Je kunt de passé composé met avoir maken.',lab:L('passe-compose-avoir','passé composé met avoir')},
  {id:'passe-compose-etre',t:'Je kunt de passé composé met être maken, met de goede uitgang aan het deelwoord.',lab:L('passe-compose-etre','passé composé met être')},
  {id:'wederkerend',t:'Je kunt wederkerende werkwoorden vervoegen: me, te, se, nous, vous.',lab:L('wederkerend','wederkerende werkwoorden')},
  {id:'lidwoorden',t:'Je kunt le, la, l’, les, un, une en des goed gebruiken.',lab:L('lidwoorden','lidwoorden')},
  {id:'bijvoeglijk-naamwoord',t:'Je kunt een bijvoeglijk naamwoord aanpassen aan mannelijk, vrouwelijk en meervoud.',lab:L('bijvoeglijk-naamwoord','bijvoeglijk naamwoord')},
  {id:'bezittelijk',t:'Je kunt mon, ma, mes en de andere bezittelijke voornaamwoorden kiezen.',lab:L('bezittelijk','bezittelijk voornaamwoord')},
  {id:'meervoud',t:'Je kunt het meervoud maken: -s, -x en -aux.',lab:L('meervoud','meervoud')},
  {id:'delend-lidwoord',t:'Je kunt het delend lidwoord kiezen: du, de la, de l’, des.',lab:L('delend-lidwoord','delend lidwoord')},
  {id:'a-de-lidwoord',t:'Je kunt à en de met een lidwoord samenvoegen: au, aux, du, des.',lab:L('a-de-lidwoord','au, aux, du, des')},
  {id:'ontkenning',t:'Je kunt een zin ontkennen met ne … pas.',lab:L('ontkenning','ontkenning')},
  {id:'vragen',t:'Je kunt een vraag maken met est-ce que en een vraagwoord.',lab:L('vragen','vragen stellen')},
 ],
 vragen:[
 /* ---------- être ---------- */
 W('fg01','R','etre','Vul de goede vorm van être in: “Nous … en classe.”','sommes','Bij nous hoort sommes.'),
 W('fg02','R','etre','Vul de goede vorm van être in: “Vous … très gentils.”','êtes','Bij vous hoort êtes, met een accent circonflexe op de e.'),
 K('fg03','R','etre','Welke vorm past? “Mes parents … au travail.”',['sont','est','sommes','êtes'],'Mes parents = ils. Bij ils hoort sont.',{ftag:{1:'persoon'}}),
 {id:'fg04',rtti:'R',ld:'etre',type:'koppel',q:'Koppel het onderwerp aan de vorm van être.',paren:[['je','suis'],['tu','es'],['il','est'],['ils','sont']],p:3,uitleg:'Je suis, tu es, il est, nous sommes, vous êtes, ils sont.'},

 /* ---------- avoir ---------- */
 W('fg05','R','avoir','Vul de goede vorm van avoir in: “Nous … un chien.”','avons','Bij nous hoort avons.'),
 W('fg06','R','avoir','Vul de goede vorm van avoir in: “Ils … deux sœurs.”','ont','Bij ils hoort ont.'),
 K('fg07','T2','avoir','Hoe zeg je: “Ik ben twaalf jaar.”',['J’ai douze ans.','Je suis douze ans.','Je ai douze ans.','J’ai douze années.'],'Leeftijd zeg je in het Frans met avoir. Voor ai wordt je: j’.',{ftag:{1:'persoon',2:'klinker'}}),
 W('fg08','R','avoir','Vul de goede vorm van avoir in: “Tu … faim?”','as','Bij tu hoort as. Honger hebben = avoir faim.'),

 /* ---------- werkwoorden op -er ---------- */
 W('fg09','T1','werkwoorden-er','Vul de goede vorm in: “Nous … (jouer) au foot.”','jouons','Stam jou- + -ons.'),
 W('fg10','T1','werkwoorden-er','Vul de goede vorm in: “Ils … (regarder) la télé.”','regardent','Stam regard- + -ent. Die -ent hoor je niet.'),
 W('fg11','T1','werkwoorden-er','Vul de goede vorm in: “Tu … (parler) anglais?”','parles','Stam parl- + -es.'),
 K('fg12','T2','werkwoorden-er','Welke vorm past? “Vous … (aimer) la musique?”',['aimez','aimons','aiment','aimes'],'Bij vous komt -ez achter de stam.',{ftag:{1:'persoon',2:'persoon',3:'persoon'}}),

 /* ---------- aller en faire ---------- */
 W('fg13','R','aller-faire','Vul de goede vorm van aller in: “Je … à l’école.”','vais','Aller is onregelmatig: je vais.'),
 W('fg14','R','aller-faire','Vul de goede vorm van faire in: “Nous … nos devoirs.”','faisons','Faire is onregelmatig: nous faisons.'),
 W('fg15','R','aller-faire','Vul de goede vorm van aller in: “Ils … au cinéma.”','vont','Bij ils: ils vont.'),
 {id:'fg16',rtti:'R',ld:'aller-faire',type:'koppel',q:'Koppel het onderwerp aan de vorm van faire.',paren:[['je','fais'],['il','fait'],['vous','faites'],['ils','font']],p:3,uitleg:'Je fais, tu fais, il fait, nous faisons, vous faites, ils font.'},

 /* ---------- futur proche ---------- */
 W('fg17','T1','futur-proche','Maak de futur proche: “Je … (manger) au restaurant.”','vais manger','Vorm van aller (je vais) + het hele werkwoord.'),
 W('fg18','T2','futur-proche','Maak de futur proche: “Nous … (partir) demain.”','allons partir','Nous allons + het hele werkwoord.'),
 K('fg19','T2','futur-proche','Welke zin is goed?',['Elle va regarder un film.','Elle va regarde un film.','Elle vais regarder un film.','Elle allez regarder un film.'],'Elle va + het hele werkwoord (regarder).',{ftag:{2:'persoon',3:'persoon'}}),
 K('fg20','R','futur-proche','Wat betekent: “Ils vont jouer au tennis.”?',['Zij gaan tennissen.','Zij hebben getennist.','Zij tennissen elke dag.','Zij tennisten.'],'Aller + werkwoord = gaan + werkwoord: iets wat straks gebeurt.'),

 /* ---------- passé composé met avoir ---------- */
 W('fg21','T1','passe-compose-avoir','Vul het voltooid deelwoord in: “J’ai … (regarder) un film.”','regardé','Werkwoord op -er: het deelwoord eindigt op -é.'),
 W('fg22','T2','passe-compose-avoir','Vul het voltooid deelwoord in: “Nous avons … (finir) le travail.”','fini','Werkwoord op -ir: het deelwoord eindigt op -i.'),
 W('fg23','T2','passe-compose-avoir','Vul de vorm van avoir in: “Ils … mangé une pizza.”','ont','Bij ils hoort ont + het voltooid deelwoord.'),
 K('fg24','T2','passe-compose-avoir','Welke zin is goed?',['Tu as fait du vélo.','Tu as faire du vélo.','Tu es fait du vélo.','Tu a fait du vélo.'],'Faire maakt de passé composé met avoir. Het deelwoord is onregelmatig: fait.',{ftag:{3:'persoon'}}),

 /* ---------- passé composé met être ---------- */
 W('fg25','T2','passe-compose-etre','Vul het voltooid deelwoord in: “Elle est … (aller) à Paris.”','allée','Het onderwerp is vrouwelijk enkelvoud: er komt een -e achter: allée.'),
 W('fg26','T2','passe-compose-etre','Vul het voltooid deelwoord in: “Ils sont … (arriver) hier.”','arrivés','Het onderwerp is mannelijk meervoud: er komt een -s achter: arrivés.'),
 K('fg27','T1','passe-compose-etre','Welk werkwoord maakt de passé composé met être?',['venir','manger','regarder','finir'],'Vooral werkwoorden van gaan en komen maken de passé composé met être: aller, venir, arriver, partir.'),
 K('fg28','T2','passe-compose-etre','Welke zin is goed?',['Elles sont parties à huit heures.','Elles ont parties à huit heures.','Elles sont parti à huit heures.','Elles est parties à huit heures.'],'Partir krijgt être. Het onderwerp is vrouwelijk meervoud: parties.',{ftag:{2:'geslacht',3:'persoon'}}),

 /* ---------- wederkerend ---------- */
 W('fg29','T1','wederkerend','Vul het wederkerend voornaamwoord in: “Je … lave les mains.”','me','Bij je hoort me, vóór het werkwoord.'),
 W('fg30','T2','wederkerend','Vul het wederkerend voornaamwoord in: “Il … appelle Lucas.”',['s’','s\''],'Bij il hoort se. Voor een klinker wordt se: s’. Il s’appelle Lucas.'),
 W('fg31','T2','wederkerend','Vul de goede vorm in: “Nous … (se coucher) à dix heures.”','nous couchons','Bij nous hoort nous + couchons: nous nous couchons.'),
 K('fg32','T2','wederkerend','Welke zin is goed?',['Tu te réveilles tôt.','Tu se réveilles tôt.','Tu te réveille tôt.','Tu me réveilles tôt.'],'Bij tu hoort te, en het werkwoord krijgt -es: tu te réveilles.',{ftag:{1:'persoon'}}),

 /* ---------- lidwoorden ---------- */
 W('fg33','T1','lidwoorden','Vul le, la, l’ of les in: “… maison (v) est grande.”','la','Maison is vrouwelijk enkelvoud: la.'),
 W('fg34','T2','lidwoorden','Vul le, la, l’ of les in: “… école (v) est fermée.”',['l’','l\''],'École begint met een klinker. Dan wordt la: l’.'),
 W('fg35','T1','lidwoorden','Vul un, une of des in: “J’ai … vélo (m).”','un','Vélo is mannelijk: un.'),
 K('fg36','T1','lidwoorden','Welk lidwoord past? “Nous avons … chats (mv).”',['des','un','une','le'],'Meervoud, onbepaald: des. In het Nederlands staat er dan niets.',{ftag:{1:'geslacht',2:'geslacht'}}),

 /* ---------- bijvoeglijk naamwoord ---------- */
 W('fg37','T1','bijvoeglijk-naamwoord','Vul de goede vorm in: “Ma sœur est … (grand).”','grande','Ma sœur is vrouwelijk enkelvoud: -e erachter.'),
 W('fg38','T2','bijvoeglijk-naamwoord','Vul de goede vorm in: “Les filles sont … (petit).”','petites','Vrouwelijk meervoud: -es erachter.'),
 W('fg39','T2','bijvoeglijk-naamwoord','Vul de goede vorm in: “Mon frère est … (jeune).”','jeune','Jeune eindigt al op -e. Mannelijk en vrouwelijk zijn gelijk.'),
 K('fg40','T2','bijvoeglijk-naamwoord','Welke is goed?',['des chiens noirs','des chiens noir','des chiens noires','des chien noirs'],'Chiens is mannelijk meervoud: -s erachter.',{ftag:{1:'geslacht',2:'geslacht'}}),

 /* ---------- bezittelijk ---------- */
 W('fg41','T1','bezittelijk','Vul in (mijn): “Voici … sœur (v).”','ma','Sœur is vrouwelijk enkelvoud: ma.'),
 W('fg42','T2','bezittelijk','Vul in (mijn): “Voici … amie (v).”','mon','Amie is vrouwelijk, maar begint met een klinker. Dan gebruik je toch mon.'),
 W('fg43','T1','bezittelijk','Vul in (jouw): “Où sont … livres (mv)?”','tes','Meervoud: tes.'),
 K('fg44','T2','bezittelijk','Hoe zeg je: “zijn moeder” (de moeder van Paul)?',['sa mère','son mère','ses mère','sa père'],'Je kijkt naar mère: vrouwelijk. Dus sa, ook al is de eigenaar een jongen.',{ftag:{1:'geslacht'}}),

 /* ---------- meervoud ---------- */
 W('fg45','T1','meervoud','Schrijf het meervoud: un livre → deux …','livres','Meestal komt er een -s achter.'),
 W('fg46','T2','meervoud','Schrijf het meervoud: un gâteau → deux …','gâteaux','Woorden op -eau krijgen een -x.'),
 W('fg47','T2','meervoud','Schrijf het meervoud: un animal → des …','animaux','Woorden op -al krijgen -aux.'),
 W('fg48','T2','meervoud','Schrijf het meervoud: un nez → deux …','nez','Nez eindigt al op -z. Het verandert niet.'),

 /* ---------- delend lidwoord ---------- */
 W('fg49','T1','delend-lidwoord','Vul het delend lidwoord in: “Je mange … pain (m).”','du','Pain is mannelijk: du.'),
 W('fg50','T1','delend-lidwoord','Vul het delend lidwoord in: “Tu veux … soupe (v)?”','de la','Soupe is vrouwelijk: de la.'),
 W('fg51','T2','delend-lidwoord','Vul het delend lidwoord in: “Elle boit … eau (v).”',['de l’','de l\''],'Eau begint met een klinker: de l’.'),
 K('fg52','R','delend-lidwoord','Wat betekent: “Il achète des fruits.”?',['Hij koopt fruit.','Hij koopt het fruit.','Hij koopt geen fruit.','Hij kocht fruit.'],'Des is hier een hoeveelheid. In het Nederlands staat er dan niets.'),

 /* ---------- à en de met lidwoord ---------- */
 W('fg53','T1','a-de-lidwoord','Vul in (à + le): “Je vais … cinéma (m).”','au','À + le wordt au.'),
 W('fg54','T2','a-de-lidwoord','Vul in (à + les): “Il parle … enfants (mv).”','aux','À + les wordt aux.'),
 W('fg55','T2','a-de-lidwoord','Vul in (de + le): “Elle revient … marché (m).”','du','De + le wordt du.'),
 K('fg56','T2','a-de-lidwoord','Welke is goed? “Nous allons … piscine (v).”',['à la','au','aux','à le'],'Piscine is vrouwelijk. Bij la verandert er niets: à la.',{ftag:{1:'geslacht'}}),

 /* ---------- ontkenning ---------- */
 W('fg57','T1','ontkenning','Maak de zin ontkennend: “Je parle espagnol.” → “Je … espagnol.”','ne parle pas','Ne vóór het werkwoord, pas erachter.'),
 W('fg58','T2','ontkenning','Maak de zin ontkennend: “Il aime le fromage.” → “Il … le fromage.”',['n’aime pas','n\'aime pas'],'Aime begint met een klinker. Dan wordt ne: n’.'),
 K('fg59','T1','ontkenning','Welke zin is goed?',['Nous ne regardons pas la télé.','Nous ne pas regardons la télé.','Nous regardons ne pas la télé.','Nous pas regardons la télé.'],'Ne en pas staan om het werkwoord heen.'),
 K('fg60','T2','ontkenning','Welke zin is goed?',['Tu n’habites pas ici.','Tu ne habites pas ici.','Tu n’habites ici pas.','Tu habites n’pas ici.'],'Habites begint met een stomme h. Dan wordt ne: n’. Pas staat direct achter het werkwoord.',{ftag:{1:'klinker'}}),

 /* ---------- vragen ---------- */
 K('fg61','T1','vragen','Hoe maak je van “Tu aimes le chocolat.” een vraag met est-ce que?',['Est-ce que tu aimes le chocolat?','Tu est-ce que aimes le chocolat?','Est-ce que aimes tu le chocolat?','Est-ce tu que aimes le chocolat?'],'Zet est-ce que vóór de gewone zin. De volgorde verandert niet.'),
 {id:'fg62',rtti:'R',ld:'vragen',type:'koppel',q:'Koppel het vraagwoord aan de betekenis.',paren:[['où','waar'],['quand','wanneer'],['pourquoi','waarom'],['combien','hoeveel']],extra:['wie'],p:3,uitleg:'Où = waar, quand = wanneer, pourquoi = waarom, combien = hoeveel, qui = wie.'},
 W('fg63','T2','vragen','Vul het vraagwoord in: “… est-ce que tu habites?” (Waar woon je?)','où','Waar = où, met een accent grave op de u.'),
 K('fg64','T2','vragen','Welke vraag is goed? (Hoe ga je naar school?)',['Comment est-ce que tu vas à l’école?','Est-ce que comment tu vas à l’école?','Comment tu est-ce que vas à l’école?','Comment est-ce que vas tu à l’école?'],'Eerst het vraagwoord, dan est-ce que, dan de gewone zin.'),
 {id:'bij1',rtti:"T2",ld:"etre",type:"mc",q:"Welke zin is goed? Let op de vorm van être.",opts:["Tu es en retard.", "Tu est en retard.", "Tu et en retard.", "Tu êtes en retard."],a:0,uitleg:"Bij tu hoort es. Est hoort bij il en elle."},
 {id:'bij2',rtti:"T2",ld:"avoir",type:"mc",q:"Hoe zeg je: “Zij (meisjes) hebben dorst.”?",opts:["Elles ont soif.", "Elles sont soif.", "Elles ont soifs.", "Elles avons soif."],a:0,uitleg:"In het Frans heb je dorst met avoir. Bij elles hoort ont."},
 {id:'bij3',rtti:"T2",ld:"werkwoorden-er",type:"mc",q:"Vul in: “Mes amis … (habiter) à Lyon.”",opts:["habitent", "habite", "habites", "habitons"],a:0,uitleg:"Mes amis is ils. Dan krijgt de stam -ent."},
 {id:'bij4',rtti:"T2",ld:"aller-faire",type:"mc",q:"Vul in: “Vous … (faire) du sport?”",opts:["faites", "faisez", "faisons", "font"],a:0,uitleg:"Vous faites is onregelmatig. Faisez bestaat niet."},
 {id:'bij5',rtti:"T2",ld:"futur-proche",type:"mc",q:"Welke zin betekent: “Zij gaat haar vriendin bellen.”?",opts:["Elle va appeler son amie.", "Elle va appelle son amie.", "Elle aller appeler son amie.", "Elle a appelé son amie."],a:0,uitleg:"Je gebruikt een vorm van aller + het hele werkwoord: va + appeler."},
 {id:'bij6',rtti:"T2",ld:"passe-compose-avoir",type:"mc",q:"Welke zin betekent: “Wij hebben gewacht.”?",opts:["Nous avons attendu.", "Nous avons attendé.", "Nous sommes attendu.", "Nous avons attendre."],a:0,uitleg:"Werkwoorden op -re krijgen een deelwoord op -u: attendre – attendu."},
 {id:'bij7',rtti:"T2",ld:"passe-compose-etre",type:"mc",q:"Vul in: “Mes sœurs sont … hier soir.” (sortir)",opts:["sorties", "sorti", "sortie", "sortis"],a:0,uitleg:"Met être past het deelwoord zich aan. Mes sœurs is vrouwelijk meervoud: -es."},
 {id:'bij8',rtti:"T2",ld:"wederkerend",type:"mc",q:"Vul in: “Vous … levez à sept heures?”",opts:["vous", "se", "te", "nous"],a:0,uitleg:"Bij vous hoort het voornaamwoord vous: vous vous levez."},
 {id:'bij9',rtti:"T2",ld:"lidwoorden",type:"mc",q:"Welke rij is helemaal goed? Let op de lidwoorden.",opts:["le garçon, la fille, l’ami", "la garçon, le fille, l’ami", "le garçon, la fille, le ami", "l’garçon, la fille, l’ami"],a:0,uitleg:"Voor een klinker wordt le of la altijd l’."},
 {id:'bij10',rtti:"T2",ld:"bijvoeglijk-naamwoord",type:"mc",q:"Welke is goed? Let op de bijvoeglijke naamwoorden.",opts:["une belle maison blanche", "une beau maison blanc", "une belle maison blanc", "un belle maison blanche"],a:0,uitleg:"Maison is vrouwelijk. Beau wordt belle en blanc wordt blanche."},
 {id:'bij11',rtti:"T2",ld:"bezittelijk",type:"mc",q:"Hoe zeg je: “hun kinderen”?",opts:["leurs enfants", "leur enfants", "ses enfants", "les enfants leur"],a:0,uitleg:"Meer bezitters en meer kinderen: leurs. Ses betekent zijn of haar."},
 {id:'bij12',rtti:"T2",ld:"meervoud",type:"mc",q:"Welke rij is helemaal goed? Let op het meervoud.",opts:["des chevaux, des bateaux, des fils", "des chevals, des bateaus, des filss", "des chevaux, des bateaus, des fils", "des chevals, des bateaux, des fils"],a:0,uitleg:"-al wordt -aux, -eau krijgt een -x, en een woord op -s verandert niet."},
 {id:'bij13',rtti:"T2",ld:"delend-lidwoord",type:"mc",q:"Vul in: “Je ne mange pas … viande.”",opts:["de", "de la", "du", "des"],a:0,uitleg:"Na een ontkenning wordt het delend lidwoord de."},
 {id:'bij14',rtti:"T2",ld:"a-de-lidwoord",type:"mc",q:"Vul in: “Le livre … professeur est sur la table.” (le professeur)",opts:["du", "de le", "des", "au"],a:0,uitleg:"De + le wordt altijd du."},
 {id:'bij15',rtti:"T2",ld:"ontkenning",type:"mc",q:"Welke zin is goed? Let op de ontkenning.",opts:["Elle n’a pas mangé.", "Elle n’a mangé pas.", "Elle ne pas a mangé.", "Elle pas n’a mangé."],a:0,uitleg:"In de passé composé staat ne … pas om het hulpwerkwoord heen."},
 {id:'bij16',rtti:"T2",ld:"vragen",type:"mc",q:"Welke vraag betekent: “Wanneer kom je?”",opts:["Quand est-ce que tu viens?", "Où est-ce que tu viens?", "Pourquoi est-ce que tu viens?", "Comment est-ce que tu viens?"],a:0,uitleg:"Quand is wanneer, où is waar, pourquoi is waarom en comment is hoe."},
 {id:'bij17',rtti:"I",ld:"passe-compose-etre",type:"mc",q:"Je kent Dominique niet. Je leest: “Dominique est partie.” Wat weet je nu over Dominique?",opts:["Dominique is een meisje of een vrouw.", "Dominique is een jongen of een man.", "Er zijn meer mensen die Dominique heten."],a:0,uitleg:"Partie heeft een extra e. Die hoort bij een vrouwelijk onderwerp."},
 {id:'bij18',rtti:"I",ld:"passe-compose-etre",type:"mc",q:"Léa schrijft: “Nous sommes arrivés à midi.” Wat weet je over haar groep?",opts:["Er is minstens één jongen of man bij.", "De groep bestaat alleen uit meisjes.", "Léa is alleen."],a:0,uitleg:"Bij alleen meisjes staat er arrivées. Is er één jongen bij, dan gebruik je de mannelijke vorm: arrivés."},
 {id:'bij19',rtti:"I",ld:"bezittelijk",type:"mc",q:"Vergelijk: “Ils lavent leur voiture.” en “Ils lavent leurs voitures.” Wat is het verschil?",opts:["In de eerste zin is er één auto, in de tweede zijn er meer.", "In de eerste zin is er één eigenaar, in de tweede zijn er meer.", "Er is geen verschil."],a:0,uitleg:"De s van leurs hoort bij wat iemand heeft. Er zijn in allebei de zinnen meer eigenaars: ils."},
 {id:'bij20',rtti:"I",ld:"delend-lidwoord",type:"mc",q:"Luc zegt: “Je mange du poulet.” Marc zegt: “Je mange un poulet.” Wie heeft de meeste honger?",opts:["Marc, want hij eet een hele kip.", "Luc, want hij eet een hele kip.", "Dat is gelijk: ze eten allebei een stukje kip."],a:0,uitleg:"Du poulet is een hoeveelheid kip. Un poulet is één hele kip."},
 {id:'bij21',rtti:"I",ld:"futur-proche",type:"mc",q:"Vergelijk: “Il va à la cantine.” en “Il va manger.” In welke zin betekent va niet dat hij ergens heen loopt?",opts:["In “Il va manger.”: daar zegt va dat iets straks gebeurt.", "In “Il va à la cantine.”: daar zegt va dat iets straks gebeurt.", "In geen van beide zinnen."],a:0,uitleg:"Na va volgt manger, een heel werkwoord. Dan gaat het over de toekomst en niet over een plaats."},
 {id:'bij22',rtti:"I",ld:"wederkerend",type:"mc",q:"Vergelijk: “Anna lave le chien.” en “Anna se lave.” Wie wordt er schoon?",opts:["Eerst de hond, dan Anna.", "Eerst Anna, dan de hond.", "Twee keer Anna."],a:0,uitleg:"Se wijst terug naar Anna zelf. Zonder se wast ze iets of iemand anders."},
 {id:'bij23',rtti:"I",ld:"a-de-lidwoord",type:"mc",q:"Vergelijk: “Elle va au marché.” en “Elle vient du marché.” In welke zin heeft ze waarschijnlijk al boodschappen?",opts:["In de tweede zin, want ze komt ervandaan.", "In de eerste zin, want ze komt ervandaan.", "In allebei de zinnen."],a:0,uitleg:"Au geeft aan waar ze heen gaat. Du geeft aan waar ze vandaan komt."}
 ]
});
})();
