/* Vragenbank: Frans, grammatica (havo/vwo bovenbouw)
   Eigen vragen bij Grammatica bovenbouw: alles (frans/grammatica/bovenbouw.html). Eén leerdoel per onderdeel van het lab;
   de link gaat naar dat onderdeel. Uitleg in het Nederlands, zinnen in het Frans. Accenten tellen mee (exact:'taal').
   Velden: zie banken/LEESMIJ.txt. */
(function(){
const TEKENS=['é','è','ê','à','â','ç','ù','û','î','ô','ë','ï','œ'];
const L=(lab,naam)=>['../frans/grammatica/bovenbouw.html?onderdeel='+lab+'&tab=uitleg','Oefen dit in Grammatica bovenbouw: alles – '+naam];
// Een antwoord met een apostrof is goed met ’ en met '.
const W=(id,rtti,ld,q,a,uitleg)=>({id,rtti,ld,type:'woord',q,a:[].concat(a).flatMap(x=>x.includes('’')?[x,x.replace(/’/g,'\'')]:[x]),exact:'taal',taal:'fr',tekens:TEKENS,uitleg});
const K=(id,rtti,ld,q,opts,uitleg,ftag)=>Object.assign({id,rtti,ld,type:'mc',q,opts,a:0,uitleg},ftag?{ftag}:{});
const P=(id,rtti,ld,q,paren,uitleg)=>({id,rtti,ld,type:'koppel',q,paren,p:3,uitleg});

TOETSLAB.add({
 id:'frans-bovenbouw', soorten:true, vak:'frans', titel:'Frans: grammatica bovenbouw', jaren:[4,5], niveaus:['havo'],
 omschrijving:'Tijden, onregelmatige werkwoorden, vergelijken, bijwoord, voornaamwoorden, y, landen, qui en que, wat vertalen en woordvolgorde.',
 foutsoorten:{
  tijd:{t:'Je kiest de verkeerde tijd',tip:'Vraag je af: is het een gebeurtenis, een gewoonte, de toekomst of iets wat zou kunnen? Kies dan pas de vorm.'},
  accord:{t:'Je vergeet de uitgang aan te passen',tip:'Kijk of het woord mannelijk of vrouwelijk is, en enkelvoud of meervoud.'},
  functie:{t:'Je kijkt niet naar de rol in de zin',tip:'Zoek het onderwerp en het lijdend voorwerp. Staat er à voor een persoon? Dan is het meewerkend voorwerp.'},
  plaats:{t:'Het woord staat op de verkeerde plek',tip:'Zoek eerst de persoonsvorm. Kleine voornaamwoorden staan ervoor, pas en korte bijwoorden erachter.'},
 },
 leerdoelen:[
  {id:'werkwoorden-ir-re',t:'Je kunt regelmatige werkwoorden op -ir en -re vervoegen.',lab:L('werkwoorden-ir-re','werkwoorden op -ir en -re')},
  {id:'onregelmatig-1',t:'Je kunt pouvoir, vouloir, devoir, savoir, prendre en venir vervoegen.',lab:L('onregelmatig-1','onregelmatig 1')},
  {id:'onregelmatig-2',t:'Je kunt mettre, dire, croire, ouvrir, offrir, vivre, connaître en servir vervoegen.',lab:L('onregelmatig-2','onregelmatig 2')},
  {id:'imparfait',t:'Je kunt de imparfait maken: de nous-stam met de goede uitgang.',lab:L('imparfait','imparfait')},
  {id:'passe-compose-imparfait',t:'Je kunt kiezen tussen passé composé en imparfait.',lab:L('passe-compose-imparfait','passé composé of imparfait')},
  {id:'wederkerend-verleden',t:'Je kunt wederkerende werkwoorden gebruiken in de passé composé, bij een ontkenning en bij een heel werkwoord.',lab:L('wederkerend-verleden','wederkerend in de passé composé')},
  {id:'futur-simple',t:'Je kunt de futur simple maken, ook met een onregelmatige stam.',lab:L('futur-simple','futur simple')},
  {id:'conditionnel',t:'Je kunt de conditionnel maken en gebruiken bij een wens, een beleefde vraag en si.',lab:L('conditionnel','conditionnel')},
  {id:'imperatif',t:'Je kunt de impératif maken, ook met een voornaamwoord.',lab:L('imperatif','impératif')},
  {id:'vergelijken',t:'Je kunt vergelijken met plus, moins, aussi en autant, en meilleur en mieux gebruiken.',lab:L('vergelijken','vergelijken')},
  {id:'bijwoord',t:'Je kunt een bijwoord maken en kiezen tussen bijwoord en bijvoeglijk naamwoord.',lab:L('bijwoord','bijwoord')},
  {id:'voorwerp',t:'Je kunt een voorwerp vervangen door le, la, l’, les, lui of leur.',lab:L('voorwerp','le, la, les, lui en leur')},
  {id:'y',t:'Je kunt y gebruiken voor een plaats of voor à met een ding.',lab:L('y','het woordje y')},
  {id:'voorzetsels-landen',t:'Je kunt à, en, au en aux kiezen bij steden en landen.',lab:L('voorzetsels-landen','voorzetsels bij landen en steden')},
  {id:'qui-que',t:'Je kunt kiezen tussen qui, que en qu’ in een bijzin.',lab:L('qui-que','qui of que')},
  {id:'wat-vertalen',t:'Je kunt wat en welk(e) vertalen met que, quoi, quel, qu’est-ce que en qu’est-ce qui.',lab:L('wat-vertalen','wat vertalen')},
  {id:'woordvolgorde',t:'Je kunt een Franse zin in de goede volgorde zetten.',lab:L('woordvolgorde','woordvolgorde')},
 ],
 vragen:[
 /* ---------- -ir en -re ---------- */
 W('fb01','T1','werkwoorden-ir-re','Vul de tegenwoordige tijd in: “Nous … (finir) le travail à cinq heures.”','finissons','Meervoud bij -ir: -iss- ertussen. Nous finissons.'),
 W('fb02','T1','werkwoorden-ir-re','Vul de tegenwoordige tijd in: “Il … (attendre) le bus devant la gare.”','attend','Werkwoord op -re, bij il komt er niets achter de stam: il attend.'),
 W('fb03','T1','werkwoorden-ir-re','Vul de tegenwoordige tijd in: “Tu … (choisir) un dessert?”','choisis','Werkwoord op -ir, enkelvoud: tu choisis.'),
 K('fb04','T2','werkwoorden-ir-re','Welke vorm past? “Mes voisins … leur maison.”',['vendent','vendissent','vend','vendons'],'Vendre gaat op -re. Bij ils komt -ent achter de stam. -iss- hoort alleen bij -ir.'),

 /* ---------- onregelmatig 1 ---------- */
 W('fb05','R','onregelmatig-1','Vul de tegenwoordige tijd in: “Je ne … (pouvoir) pas venir ce soir.”','peux','Pouvoir: je peux, met een x.'),
 W('fb06','R','onregelmatig-1','Vul de tegenwoordige tijd in: “Ils … (prendre) le métro.”','prennent','Prendre: ils prennent, met dubbel n.'),
 W('fb07','R','onregelmatig-1','Vul de tegenwoordige tijd in: “Vous … (devoir) signer ici.”','devez','Devoir: vous devez.'),
 P('fb08','R','onregelmatig-1','Koppel het onderwerp aan de vorm van venir.',[['tu','viens'],['elle','vient'],['nous','venons'],['elles','viennent']],'Je viens, tu viens, il vient, nous venons, vous venez, ils viennent.'),

 /* ---------- onregelmatig 2 ---------- */
 W('fb09','R','onregelmatig-2','Vul de tegenwoordige tijd in: “Vous … (dire) toujours la même chose.”','dites','Dire: vous dites. Net als vous êtes en vous faites.'),
 W('fb10','R','onregelmatig-2','Vul de tegenwoordige tijd in: “J’… (ouvrir) la porte.”','ouvre','Ouvrir krijgt de uitgangen van -er: j’ouvre.'),
 W('fb11','R','onregelmatig-2','Vul de tegenwoordige tijd in: “Elles … (mettre) la table.”','mettent','Mettre: elles mettent, met dubbel t.'),
 K('fb12','T2','onregelmatig-2','Hoe zeg je: “Ik ken deze stad.”',['Je connais cette ville.','Je sais cette ville.','Je connaît cette ville.','Je peux cette ville.'],'Een persoon, plaats of ding kennen is connaître. Bij je hoort connais.'),

 /* ---------- imparfait ---------- */
 W('fb13','T1','imparfait','Zet in de imparfait: “Quand j’étais petit, je … (jouer) dehors.”','jouais','Stam van nous jouons: jou- + -ais.'),
 W('fb14','T1','imparfait','Zet in de imparfait: “Nous … (avoir) un grand jardin.”','avions','Stam van nous avons: av- + -ions.'),
 W('fb15','T2','imparfait','Zet in de imparfait: “Il … (être) très tard.”','était','Être is de uitzondering: stam ét-. Il était.'),
 K('fb16','T2','imparfait','Welke vorm is de imparfait van “ils finissent”?',['ils finissaient','ils finaient','ils ont fini','ils finiraient'],'Neem de nous-vorm: finiss-. Daarachter komt -aient.',{2:'tijd',3:'tijd'}),

 /* ---------- passé composé of imparfait ---------- */
 K('fb17','T1','passe-compose-imparfait','Welke vorm past in dit verhaal in de verleden tijd? “J’étais dans mon lit. Soudain, le téléphone …”',['a sonné','sonnait','sonne','sonnera'],'Soudain (plotseling) wijst op één gebeurtenis: passé composé.',{1:'tijd',2:'tijd',3:'tijd'}),
 K('fb18','T1','passe-compose-imparfait','Welke vorm past? “Avant, on … tous les étés en Bretagne.”',['allait','est allé','ira','va'],'Een gewoonte van vroeger: imparfait.',{1:'tijd',2:'tijd',3:'tijd'}),
 K('fb19','T2','passe-compose-imparfait','Welke twee vormen passen? “Je … quand tu …”  (Ik sliep toen jij belde.)',['dormais – as appelé','ai dormi – appelais','dormais – appelleras','ai dormi – appelles'],'Wat al bezig was: imparfait. Wat er toen gebeurde: passé composé.',{1:'tijd',2:'tijd',3:'tijd'}),
 {id:'fb20',rtti:'T2',ld:'passe-compose-imparfait',type:'jo',q:'Juist of onjuist?',rij:[['Voor een beschrijving in het verleden gebruik je de imparfait.',true],['Voor een gewoonte van vroeger gebruik je de passé composé.',false],['Voor iets wat één keer gebeurde gebruik je de passé composé.',true]],p:3,uitleg:'Beschrijving en gewoonte: imparfait. Eenmalige gebeurtenis: passé composé.'},

 /* ---------- wederkerend ---------- */
 W('fb21','T1','wederkerend-verleden','Zet in de passé composé: “Julie … (se lever) à six heures.”','s’est levée','Wederkerend krijgt être. Julie is vrouwelijk: levée.'),
 W('fb22','T1','wederkerend-verleden','Zet in de passé composé: “Mes deux frères … (se dépêcher).”','se sont dépêchés','Wederkerend krijgt être. Mannelijk meervoud: + s.'),
 W('fb23','T2','wederkerend-verleden','Vul het goede woordje in: “Nous allons … reposer.” (se reposer)','nous','Bij een heel werkwoord past het voornaamwoord bij het onderwerp: nous allons nous reposer.'),
 K('fb24','T2','wederkerend-verleden','Welke zin is goed?',['Il ne s’est pas lavé.','Il ne s’est lavé pas.','Il s’est ne pas lavé.','Il ne s’a pas lavé.'],'Ne staat vóór s’, pas achter de persoonsvorm est. Het hulpwerkwoord is être.',{1:'plaats',2:'plaats'}),

 /* ---------- futur simple ---------- */
 W('fb25','T1','futur-simple','Zet in de futur simple: “Demain, nous … (visiter) le château.”','visiterons','Hele werkwoord + -ons: visiterons.'),
 W('fb26','T1','futur-simple','Zet in de futur simple: “Tu … (vendre) ton vélo.”','vendras','Bij -re valt de e weg: vendr- + -as.'),
 W('fb27','T2','futur-simple','Zet in de futur simple: “Elle … (être) contente.”','sera','Être heeft een eigen stam: ser-. Elle sera.'),
 P('fb28','R','futur-simple','Koppel het werkwoord aan de stam van de futur simple.',[['avoir','aur-'],['aller','ir-'],['faire','fer-'],['venir','viendr-']],'Deze stammen moet je uit je hoofd leren: aur-, ir-, fer-, viendr-.'),

 /* ---------- conditionnel ---------- */
 W('fb29','T1','conditionnel','Zet in de conditionnel: “Je … (vouloir) réserver une table.”','voudrais','Beleefd vragen: stam voudr- + -ais.'),
 W('fb30','T1','conditionnel','Zet in de conditionnel: “Nous … (aimer) partir plus tôt.”','aimerions','Hele werkwoord + -ions: aimerions.'),
 K('fb31','T2','conditionnel','Welke zin is goed?',['Si j’avais de l’argent, je voyagerais.','Si j’aurais de l’argent, je voyagerais.','Si j’avais de l’argent, je voyageais.','Si j’aurais de l’argent, je voyageais.'],'Na si (als) komt de imparfait. De conditionnel staat in het andere deel.',{1:'tijd',2:'tijd',3:'tijd'}),
 K('fb32','T2','conditionnel','Wat betekent: “Tu devrais dormir.”?',['Je zou moeten slapen.','Je moet slapen.','Je zult moeten slapen.','Je moest slapen.'],'Devrais is de conditionnel van devoir: zou moeten.',{1:'tijd',2:'tijd',3:'tijd'}),

 /* ---------- impératif ---------- */
 W('fb33','T1','imperatif','Geef één vriend de opdracht: “… (fermer) la fenêtre!”',['ferme'],'De tu-vorm zonder tu en zonder s: ferme!'),
 W('fb34','T1','imperatif','Zeg het tegen meer mensen: “… (attendre) ici!”',['attendez'],'De vous-vorm zonder vous: attendez!'),
 K('fb35','T2','imperatif','Hoe zeg je tegen een vriend: “Schiet op!” (se dépêcher)',['Dépêche-toi!','Te dépêche!','Dépêche-te!','Dépêches-toi!'],'Het voornaamwoord komt erachter en te wordt toi. De s van de tu-vorm valt weg.',{1:'plaats'}),
 K('fb36','T2','imperatif','Hoe zeg je: “Laten we een film kijken.”?',['Regardons un film.','Nous regardons un film.','Regardez un film.','Regarder un film.'],'De nous-vorm zonder nous: regardons!'),

 /* ---------- vergelijken ---------- */
 W('fb37','T1','vergelijken','Vul de vergelijking in (meer): “La tour est … (haut) que l’église.”','plus haute','Plus + bijvoeglijk naamwoord. Tour is vrouwelijk: haute.'),
 K('fb38','T1','vergelijken','Welke past? “Il y a … élèves dans ma classe que dans ta classe.” (minder)',['moins d’','moins','moins des','moins que'],'Bij een aantal hoort de. Voor een klinker: d’.'),
 K('fb39','T2','vergelijken','Welke past? “Elle danse … que moi.” (beter)',['mieux','meilleure','plus bien','plus bonne'],'Danser is een werkwoord. Beter bij een werkwoord is mieux.'),
 K('fb40','T2','vergelijken','Hoe zeg je: “het duurste hotel van de stad”?',['l’hôtel le plus cher de la ville','l’hôtel plus cher de la ville','l’hôtel le plus cher que la ville','l’hôtel le plus chère de la ville'],'Overtreffende trap: le plus + bijvoeglijk naamwoord. De groep zeg je met de. Hôtel is mannelijk: cher.',{3:'accord'}),

 /* ---------- bijwoord ---------- */
 W('fb41','T1','bijwoord','Maak een bijwoord van “heureux” (vrouwelijk: heureuse).','heureusement','Vrouwelijke vorm + -ment: heureusement.'),
 W('fb42','T2','bijwoord','Maak een bijwoord van “récent”.','récemment','Een langer woord op -ent krijgt -emment: récemment.'),
 K('fb43','T1','bijwoord','Welke past? “Ce fromage est …, mais il coûte cher.”',['bon','bien','bonne','bonnement'],'Het zegt iets over de kaas: bijvoeglijk naamwoord. Fromage is mannelijk: bon.',{2:'accord'}),
 K('fb44','T2','bijwoord','Welke zin is goed?',['Mes sœurs conduisent prudemment.','Mes sœurs conduisent prudentes.','Mes sœurs conduisent prudemments.','Mes sœurs conduisent prudentement.'],'Een bijwoord verandert nooit. Prudent → prudemment.'),

 /* ---------- voorwerp ---------- */
 W('fb45','T1','voorwerp','Vul in: “Tu achètes les billets? Oui, je … achète demain.”','les','Les billets is lijdend voorwerp, meervoud: les.'),
 W('fb46','T1','voorwerp','Vul in: “Tu téléphones à Karim? Oui, je … téléphone ce soir.”','lui','Téléphoner à + één persoon: lui.'),
 K('fb47','T2','voorwerp','Welke past? “Elle écoute ses parents? Oui, elle … écoute.”',['les','leur','lui','la'],'Écouter heeft geen à. Meervoud zonder à: les.',{1:'functie',2:'functie'}),
 K('fb48','T2','voorwerp','Welke zin is goed? (Ik ga hem zien.)',['Je vais le voir.','Je le vais voir.','Je vais voir le.','Je vais lui voir.'],'Het voornaamwoord staat vóór het hele werkwoord. Voir heeft geen à: le.',{1:'plaats',2:'plaats',3:'functie'}),

 /* ---------- y ---------- */
 K('fb49','T1','y','Welke past? “Tu vas à la piscine? Oui, j’… vais.”',['y','la','lui','en'],'À la piscine is een plaats: y.',{1:'functie',2:'functie'}),
 K('fb50','T2','y','Welke past? “Tu parles à ta tante? Oui, je … parle.”',['lui','y','la','leur'],'Parler à + een persoon: lui. Y is voor plaatsen en dingen.',{1:'functie',2:'functie'}),
 K('fb51','T1','y','Welke zin is goed? (Wij willen erheen gaan.)',['Nous voulons y aller.','Nous y voulons aller.','Nous voulons aller y.','Y nous voulons aller.'],'Y staat vóór het hele werkwoord.',{1:'plaats',2:'plaats',3:'plaats'}),
 K('fb52','T2','y','Welke zin is goed? (Ik ga er niet heen.)',['Je n’y vais pas.','J’y ne vais pas.','Je ne vais y pas.','Je ne vais pas y.'],'Ne wordt n’ en y staat direct vóór het werkwoord.',{1:'plaats',2:'plaats',3:'plaats'}),

 /* ---------- landen ---------- */
 W('fb53','T1','voorzetsels-landen','Vul in: “Ils passent l’hiver … Portugal.” (le Portugal)','au','Mannelijk land: au.'),
 W('fb54','T1','voorzetsels-landen','Vul in: “Je travaille … Norvège.” (la Norvège)','en','Vrouwelijk land: en.'),
 W('fb55','T1','voorzetsels-landen','Vul in: “Elle étudie … Pays-Bas.” (les Pays-Bas)','aux','Meervoud: aux.'),
 P('fb56','T2','voorzetsels-landen','Koppel de plaats aan het voorzetsel.',[['Marseille','à'],['Italie','en'],['Japon','au'],['États-Unis','aux']],'Stad: à. Vrouwelijk land: en. Mannelijk land: au. Meervoud: aux.'),

 /* ---------- qui, que ---------- */
 K('fb57','T1','qui-que','Welke past? “La femme … travaille ici est médecin.”',['qui','que','qu’','quoi'],'Er staat meteen een werkwoord achter: qui.',{1:'functie',2:'functie'}),
 K('fb58','T1','qui-que','Welke past? “Le sac … tu portes est à moi.”',['que','qui','qu’','quel'],'Er staat eerst een onderwerp (tu): que.',{1:'functie'}),
 K('fb59','T2','qui-que','Welke past? “La maison … ils achètent est vieille.”',['qu’','que','qui','quelle'],'Ils is het onderwerp, dus que. Voor een klinker wordt dat qu’.',{2:'functie'}),
 K('fb60','T2','qui-que','Maak één zin: “J’ai un ami. Il habite à Nice.”',['J’ai un ami qui habite à Nice.','J’ai un ami que habite à Nice.','J’ai un ami qu’habite à Nice.','J’ai un ami qui il habite à Nice.'],'Il is het onderwerp van de tweede zin. Qui neemt die plaats in.',{1:'functie',2:'functie'}),

 /* ---------- wat vertalen ---------- */
 K('fb61','T1','wat-vertalen','Welke past? “… tu cherches?” (Wat zoek je?)',['Qu’est-ce que','Qu’est-ce qui','Que','Quel'],'Er staat eerst een onderwerp (tu) achter: qu’est-ce que. Que kan alleen als je omdraait: Que cherches-tu?',{1:'functie'}),
 K('fb62','T1','wat-vertalen','Welke past? “… est arrivé?” (Wat is er gebeurd?)',['Qu’est-ce qui','Qu’est-ce que','Que','Quoi'],'Wat is het onderwerp en er staat meteen een werkwoord achter: qu’est-ce qui.',{1:'functie'}),
 W('fb63','T2','wat-vertalen','Vul de goede vorm van quel in: “… est ta couleur préférée?”','quelle','Couleur is vrouwelijk enkelvoud: quelle.'),
 W('fb64','T2','wat-vertalen','Vul het vraagwoord in: “De … parlez-vous?” (Waar hebben jullie het over?)','quoi','Na een voorzetsel (de) komt quoi.'),

 /* ---------- woordvolgorde ---------- */
 {id:'fb65',rtti:'T1',ld:'woordvolgorde',type:'volgorde',q:'Zet in de goede volgorde: Sophie moet haar kamer opruimen.',items:['Sophie','doit','ranger','sa chambre'],uitleg:'Onderwerp, dan alle werkwoorden, dan de rest.'},
 {id:'fb66',rtti:'T1',ld:'woordvolgorde',type:'volgorde',q:'Zet in de goede volgorde: Zij hebben de brief niet gelezen.',items:['Ils','n’ont','pas','lu','la lettre'],uitleg:'Ne en pas staan om de persoonsvorm ont heen. Daarna het voltooid deelwoord.'},
 K('fb67','T2','woordvolgorde','Welke zin is goed? (Morgen gaan wij naar Parijs.)',['Demain, nous allons à Paris.','Demain allons nous à Paris.','Demain, allons à Paris nous.','Nous demain allons à Paris.'],'Ook als de tijd vooraan staat, blijft het onderwerp vóór het werkwoord.',{1:'plaats',2:'plaats',3:'plaats'}),
 K('fb68','T2','woordvolgorde','Welke zin is goed? (een kleine witte auto)',['J’ai une petite voiture blanche.','J’ai une blanche petite voiture.','J’ai une voiture petite blanche.','J’ai une blanche voiture petite.'],'Petit staat ervoor, een kleur erachter.',{1:'plaats',2:'plaats',3:'plaats'}),
 {id:'bij1',rtti:"T2",ld:"werkwoorden-ir-re",type:"mc",q:"Welke zin is goed? Let op de vorm van rendre.",opts:["Elles rendent les livres à la bibliothèque.", "Elles rendissent les livres à la bibliothèque.", "Elles rendrent les livres à la bibliothèque.", "Elles rend les livres à la bibliothèque."],a:0,uitleg:"Rendre: de stam is rend- en bij elles komt -ent."},
 {id:'bij2',rtti:"T2",ld:"onregelmatig-1",type:"mc",q:"Welke zin is goed? Let op de vorm van savoir.",opts:["Tu sais nager?", "Tu sait nager?", "Tu savez nager?", "Tu savoir nager?"],a:0,uitleg:"Savoir: je sais, tu sais, il sait, nous savons, vous savez, ils savent."},
 {id:'bij3',rtti:"T2",ld:"onregelmatig-2",type:"mc",q:"Vul in: “Ils ne me … (croire) pas.”",opts:["croient", "croyent", "croit", "croivent"],a:0,uitleg:"Croire: je crois, il croit, nous croyons, ils croient."},
 {id:'bij4',rtti:"T2",ld:"imparfait",type:"mc",q:"Vul in: “Vous … (faire) du bruit.” (imparfait)",opts:["faisiez", "faitiez", "faisez", "fairiez"],a:0,uitleg:"Nous faisons geeft de stam fais-. Bij vous komt -iez."},
 {id:'bij5',rtti:"T2",ld:"passe-compose-imparfait",type:"mc",q:"Vul in: “Il … quand nous sommes sortis.” (Het regende toen wij naar buiten gingen.)",opts:["pleuvait", "a plu", "pleut", "pleuvra"],a:0,uitleg:"De regen was al bezig: dat is de achtergrond, dus imparfait."},
 {id:'bij6',rtti:"T2",ld:"wederkerend-verleden",type:"mc",q:"Welke zin is goed? (Ik heb me niet vergist.)",opts:["Je ne me suis pas trompé.", "Je ne me suis trompé pas.", "Je ne m’ai pas trompé.", "Je me ne suis pas trompé."],a:0,uitleg:"Wederkerende werkwoorden krijgen être. Ne staat vóór me en pas na het hulpwerkwoord."},
 {id:'bij7',rtti:"T2",ld:"futur-simple",type:"mc",q:"Vul in: “Ils … (venir) à la fête samedi prochain.” (futur simple)",opts:["viendront", "veniront", "viennent", "viendraient"],a:0,uitleg:"De stam is viendr-. Bij ils komt -ont. Viendraient is de conditionnel."},
 {id:'bij8',rtti:"T2",ld:"conditionnel",type:"mc",q:"Vul in: “Si j’avais le temps, je … plus.” (lire)",opts:["lirais", "lirai", "lisais", "lis"],a:0,uitleg:"Na si + imparfait volgt in de hoofdzin de conditionnel: lirais."},
 {id:'bij9',rtti:"T2",ld:"imperatif",type:"mc",q:"Hoe zeg je tegen een vriend: “Geef het me!”? (het boek)",opts:["Donne-le-moi!", "Donnes-le-moi!", "Me le donne!", "Donne-moi-le!"],a:0,uitleg:"Bij tu valt de -s van donnes weg. Na het werkwoord komt eerst le, dan moi."},
 {id:'bij10',rtti:"T2",ld:"vergelijken",type:"mc",q:"Welke past? “Ce gâteau est … que l’autre.” (beter)",opts:["meilleur", "mieux", "plus bon", "plus bien"],a:0,uitleg:"Gâteau is een zelfstandig naamwoord. Dan gebruik je meilleur. Mieux hoort bij een werkwoord."},
 {id:'bij11',rtti:"T2",ld:"bijwoord",type:"mc",q:"Welke past? “Il parle … anglais.” (goed)",opts:["bien", "bon", "bonne", "mieux"],a:0,uitleg:"Het woord zegt iets over parler. Dan gebruik je het bijwoord bien."},
 {id:'bij12',rtti:"T2",ld:"voorwerp",type:"mc",q:"Welke past? “Tu as écrit à tes grands-parents? Oui, je … ai écrit.”",opts:["leur", "les", "lui", "y"],a:0,uitleg:"Écrire à iemand: een meewerkend voorwerp in het meervoud is leur."},
 {id:'bij13',rtti:"T2",ld:"y",type:"mc",q:"Welke past? “Tu penses à ton examen? Oui, j’… pense souvent.”",opts:["y", "en", "le", "lui"],a:0,uitleg:"Penser à met een ding: vervang à ton examen door y."},
 {id:'bij14',rtti:"T2",ld:"voorzetsels-landen",type:"mc",q:"Welke zin is goed? Let op de voorzetsels.",opts:["Nous allons à Rome, en Italie.", "Nous allons en Rome, à l’Italie.", "Nous allons à Rome, au Italie.", "Nous allons au Rome, en Italie."],a:0,uitleg:"Bij een stad gebruik je à. Italie is vrouwelijk, dus en."},
 {id:'bij15',rtti:"T2",ld:"qui-que",type:"mc",q:"Welke past? “Les fleurs … sont sur la table sentent bon.”",opts:["qui", "que", "qu’", "quoi"],a:0,uitleg:"Er volgt meteen een werkwoord. Het woord is het onderwerp van de bijzin: qui."},
 {id:'bij16',rtti:"T2",ld:"wat-vertalen",type:"mc",q:"Welke past? “… film est-ce que tu préfères?” (Welke)",opts:["Quel", "Quelle", "Que", "Quoi"],a:0,uitleg:"Voor een zelfstandig naamwoord gebruik je quel. Film is mannelijk enkelvoud."},
 {id:'bij17',rtti:"T2",ld:"woordvolgorde",type:"mc",q:"Welke zin is goed? (Ik heb het altijd geweten.)",opts:["Je l’ai toujours su.", "J’ai toujours le su.", "Je toujours l’ai su.", "J’ai su le toujours."],a:0,uitleg:"Het voorwerp staat vóór het hulpwerkwoord. Toujours staat tussen het hulpwerkwoord en het deelwoord."},
 {id:'bij18',rtti:"I",ld:"passe-compose-imparfait",type:"mc",q:"Vergelijk: “Quand je suis arrivé, elle partait.” en “Quand je suis arrivé, elle est partie.” In welke zin ging ze pas weg nadat ik kwam?",opts:["In de tweede zin: haar vertrek volgt op mijn komst.", "In de eerste zin: haar vertrek volgt op mijn komst.", "In allebei de zinnen."],a:0,uitleg:"Partait: ze was al bezig met weggaan. Est partie: eerst kwam ik, en toen vertrok ze."},
 {id:'bij19',rtti:"I",ld:"conditionnel",type:"mc",q:"Ali zegt: “Si j’ai le temps, je viendrai.” Eva zegt: “Si j’avais le temps, je viendrais.” Op wie kun je het best rekenen?",opts:["op Ali, want bij hem is het nog goed mogelijk", "op Eva, want bij haar is het nog goed mogelijk", "op allebei evenveel"],a:0,uitleg:"Eva zegt eigenlijk dat ze geen tijd heeft. Bij Ali kan het nog alle kanten op."},
 {id:'bij20',rtti:"I",ld:"bijwoord",type:"mc",q:"Vergelijk: “Heureusement, il est parti.” en “Il est parti heureux.” Wie is er blij?",opts:["Eerst de spreker, dan de man die vertrok.", "Eerst de man die vertrok, dan de spreker.", "In allebei de zinnen de man die vertrok."],a:0,uitleg:"Heureusement (gelukkig) is de mening van de spreker. Heureux hoort bij il: hij was blij."},
 {id:'bij21',rtti:"I",ld:"voorwerp",type:"mc",q:"Je leest: “Il les lui donne.” Bij welke situatie past deze zin?",opts:["Hij geeft de bloemen aan zijn zus.", "Hij geeft de bloem aan zijn zussen.", "Hij geeft de bloem aan zijn zus."],a:0,uitleg:"Les is meervoud: de bloemen. Lui is één persoon, een man of een vrouw: zijn zus."},
 {id:'bij22',rtti:"I",ld:"qui-que",type:"mc",q:"Vergelijk: “l’homme qui regarde Marie” en “l’homme que regarde Marie”. Wie kijkt er?",opts:["Eerst de man, dan Marie.", "Eerst Marie, dan de man.", "In allebei de gevallen de man."],a:0,uitleg:"Qui is het onderwerp: de man kijkt. Bij que is de man het lijdend voorwerp: Marie kijkt naar hem."},
 {id:'bij23',rtti:"I",ld:"vergelijken",type:"mc",q:"Nora zegt tegen Sam: “Je travaille autant que toi, mais je gagne moins.” Wie verdient het meest per uur?",opts:["Sam", "Nora", "Ze verdienen per uur evenveel."],a:0,uitleg:"Autant: ze werken evenveel. Moins: Nora verdient minder. Sam krijgt dus meer voor hetzelfde werk."}
 ]
});
})();
