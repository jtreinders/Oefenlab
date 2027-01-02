/* Vragenbank: Duits, getallen, tijd en spelling (onderbouw)
   Eigen vragen bij zes onderdelen van Grammatica: alles (duits/grammatica/) die niet in duits-grammatica.vragen.js staan.
   Uitleg in het Nederlands, zinnen in het Duits. Umlaut en ß tellen mee (exact:'taal').
   Velden: zie banken/LEESMIJ.txt. */
(function(){
const TEKENS=['ä','ö','ü','ß'];
const L=(lab,naam)=>['../duits/grammatica/index.html?onderdeel='+lab+'&tab=uitleg','Oefen dit in Grammatica: alles – '+naam];
const W=(id,rtti,ld,q,a,uitleg)=>({id,rtti,ld,type:'woord',q,a:Array.isArray(a)?a:[a],exact:'taal',taal:'de',tekens:TEKENS,uitleg});
const K=(id,rtti,ld,q,opts,uitleg,extra)=>Object.assign({id,rtti,ld,type:'mc',q,opts,a:0,uitleg},extra||{});
const P=(id,rtti,ld,q,paren,uitleg)=>({id,rtti,ld,type:'koppel',q,paren,p:3,uitleg});

TOETSLAB.add({
 id:'duits-grammatica-2', soorten:true, vak:'duits', titel:'Duits: getallen, tijd en spelling', jaren:[1,2], niveaus:['vmbo-gt','havo'],
 omschrijving:'Getallen, data, kloktijden, vraagwoorden, werden, der-die-das-regels, hoofdletters, umlaut en ß.',
 foutsoorten:{
  volgorde:{t:'Je draait het getal om',tip:'Zeg eerst de eenheden, dan und, dan het tiental: 34 is vierunddreißig.'},
  halb:{t:'Je kiest het verkeerde uur bij halb',tip:'Halb kijkt vooruit naar het volgende uur, net als in het Nederlands.'},
  lijkt:{t:'Je laat je misleiden door een Nederlands woord',tip:'Duits wer is wie, en Duits wie is hoe.'},
 },
 leerdoelen:[
  {id:'getallen-en-data',t:'Je kunt Duitse getallen, rangtelwoorden en data schrijven.',lab:L('getallen-en-data','getallen en data')},
  {id:'kloktijden',t:'Je kunt in het Duits zeggen hoe laat het is.',lab:L('kloktijden','hoe laat is het?')},
  {id:'vraagwoorden',t:'Je kunt het goede Duitse vraagwoord kiezen.',lab:L('vraagwoorden','vraagwoorden')},
  {id:'werden',t:'Je kunt werden vervoegen in de tegenwoordige en de verleden tijd en in het Perfekt.',lab:L('werden','werden')},
  {id:'geslacht-regels',t:'Je kunt aan de uitgang of de betekenis zien of een woord der, die of das krijgt.',lab:L('geslacht-regels','der, die of das: de regels')},
  {id:'hoofdletters-umlaut',t:'Je weet wanneer je een hoofdletter, een umlaut en ß of ss schrijft.',lab:L('hoofdletters-umlaut','hoofdletters, umlaut en ß')},
 ],
 vragen:[
 /* ---------- getallen en data ---------- */
 W('dz1','T1','getallen-en-data','Schrijf in het Duits: 38.','achtunddreißig','Eerst de acht, dan und, dan dreißig, met ß.'),
 W('dz2','T1','getallen-en-data','Schrijf in het Duits: 17.','siebzehn','Van sieben valt -en weg: siebzehn.'),
 K('dz3','T1','getallen-en-data','Welk getal is <i lang="de">dreiundsiebzig</i>?',['73','37','70','13'],'Eerst drei, dan siebzig: 73.',{ftag:[null,'volgorde',null,null]}),
 K('dz4','T2','getallen-en-data','Welke is goed? (Ik ben jarig op 5 maart.)',['Ich habe am fünften März Geburtstag.','Ich habe am fünfte März Geburtstag.','Ich habe am fünf März Geburtstag.','Ich habe der fünfte März Geburtstag.'],'Na am krijgt het rangtelwoord -n: am fünften.'),
 W('dz5','T2','getallen-en-data','Vul in: “Heute ist der … Dezember.” (3)','dritte','3e is onregelmatig: dritte.'),
 /* ---------- kloktijden ---------- */
 K('dz6','T1','kloktijden','Hoe laat is het? <i lang="de">Es ist halb zehn.</i>',['9.30','10.30','10.00','9.10'],'Halb kijkt vooruit: half tien is 9.30.',{ftag:[null,'halb',null,null]}),
 W('dz7','T1','kloktijden','Het is 7.15. Vul in: “Es ist … nach sieben.”',['Viertel','viertel'],'Een kwartier is Viertel.'),
 K('dz8','T2','kloktijden','Het is 5.25. Wat zeg je?',['Es ist fünf vor halb sechs.','Es ist fünf vor halb fünf.','Es ist fünf nach halb sechs.','Es ist halb sechs vor fünf.'],'Nog vijf minuten tot half zes: fünf vor halb sechs.',{ftag:[null,'halb',null,null]}),
 K('dz9','T1','kloktijden','Vul in: “Der Unterricht beginnt … acht Uhr.”',['um','am','im','zu'],'Hoe laat iets gebeurt, zeg je met um.'),
 /* ---------- vraagwoorden ---------- */
 K('dz10','T1','vraagwoorden','Wat betekent <i lang="de">wer</i>?',['wie','waar','weer','hoe'],'Wer vraagt naar een persoon: wie.',{ftag:[null,'lijkt','lijkt',null]}),
 K('dz11','T1','vraagwoorden','Vul in: “… fährst du? – Nach Bremen.”',['Wohin','Wo','Woher','Wann'],'Je rijdt ernaartoe: wohin.'),
 W('dz12','T1','vraagwoorden','Vul het vraagwoord in: “… lange dauert der Film?” (hoe)',['wie','Wie'],'Hoe lang: wie lange.'),
 P('dz13','T1','vraagwoorden','Welk antwoord past bij welk vraagwoord?',[['wann','am Montag'],['warum','weil ich müde bin'],['woher','aus Spanien'],['wer','meine Tante']],'Wann vraagt naar tijd, warum naar een reden, woher naar waar iets vandaan komt en wer naar een persoon.'),
 /* ---------- werden ---------- */
 W('dz14','T1','werden','Vul de goede vorm van werden in (nu): “Meine Schwester … Lehrerin.”','wird','Bij er, sie, es: wird, met een i en een d.'),
 W('dz15','T1','werden','Vul de goede vorm van werden in (nu): “Du … jeden Tag stärker.”','wirst','Bij du: wirst.'),
 K('dz16','T2','werden','Welke is goed? (Het werd gisteren koud.)',['Gestern wurde es kalt.','Gestern würde es kalt.','Gestern wird es kalt.','Gestern werdete es kalt.'],'Vroeger: wurde, zonder puntjes. Würde betekent zou.'),
 K('dz17','T2','werden','Welke is goed? (Hij is kok geworden.)',['Er ist Koch geworden.','Er hat Koch geworden.','Er ist Koch gewerdet.','Er wird Koch geworden.'],'Werden krijgt in het Perfekt sein: ist … geworden.'),
 /* ---------- der, die of das ---------- */
 K('dz18','T1','geslacht-regels','Welk lidwoord hoort bij <i lang="de">Einladung</i>?',['die','der','das'],'Woorden op -ung zijn altijd vrouwelijk: die.'),
 K('dz19','T1','geslacht-regels','Welk lidwoord hoort bij <i lang="de">Schwesterchen</i>?',['das','die','der'],'Verkleinwoorden op -chen zijn altijd onzijdig: das.'),
 K('dz20','T1','geslacht-regels','Welk lidwoord hoort bij <i lang="de">Donnerstag</i>?',['der','die','das'],'Dagen van de week zijn mannelijk: der.'),
 K('dz21','T2','geslacht-regels','<i lang="de">Der Garten</i> en <i lang="de">die Party</i>. Wat is goed?',['die Gartenparty','der Gartenparty','das Gartenparty'],'Het laatste deel beslist: die Party, dus die Gartenparty.'),
 /* ---------- hoofdletters, umlaut en ß ---------- */
 K('dz22','T1','hoofdletters-umlaut','Welke zin is goed geschreven?',['Mein Freund hat einen Hund.','Mein freund hat einen hund.','Mein Freund Hat einen Hund.','mein Freund hat einen Hund.'],'Zelfstandige naamwoorden en het eerste woord krijgen een hoofdletter.'),
 K('dz23','T1','hoofdletters-umlaut','Je zegt u. Welke zin is goed?',['Kommen Sie aus Wien?','Kommen sie aus Wien?','Kommen Sie aus wien?'],'De beleefde vorm Sie krijgt een hoofdletter. Wien ook: het is een naam.'),
 K('dz24','T2','hoofdletters-umlaut','Welke rij is helemaal goed?',['Fuß, Schloss, essen','Fuss, Schloss, eßen','Fuß, Schloß, essen','Fuss, Schloß, essen'],'Lange klank: ß (Fuß). Korte klank: ss (Schloss, essen).'),
 K('dz25','T2','hoofdletters-umlaut','Je wilt <i lang="de">Bäume</i> opzoeken. Waar kijk je in het woordenboek?',['bij Baum','bij Beume','achter de z','bij Bäumen'],'Je zoekt een zelfstandig naamwoord op bij het enkelvoud: Baum.'),
 {id:'bij1',rtti:"T2",ld:"kloktijden",type:"mc",q:"Het is 9.45 uur. Wat zeg je?",opts:["Es ist Viertel vor zehn.", "Es ist Viertel nach zehn.", "Es ist halb zehn.", "Es ist Viertel vor neun."],a:0,uitleg:"Kwart voor tien is Viertel vor zehn. Halb zehn is 9.30."},
 {id:'bij2',rtti:"T2",ld:"vraagwoorden",type:"mc",q:"Vul in: “… kommst du? – Aus Österreich.”",opts:["Woher", "Wohin", "Wo", "Wer"],a:0,uitleg:"Woher vraagt waarvandaan. Wohin vraagt waarheen."},
 {id:'bij3',rtti:"T2",ld:"werden",type:"mc",q:"Vul in: “Im Herbst … die Blätter braun.”",opts:["werden", "wird", "werdet", "wirst"],a:0,uitleg:"Die Blätter is meervoud (sie): werden."},
 {id:'bij4',rtti:"T2",ld:"geslacht-regels",type:"mc",q:"Welke rij is helemaal goed? Let op der, die of das.",opts:["die Freiheit, das Mädchen, der Montag", "der Freiheit, die Mädchen (enkelvoud), der Montag", "die Freiheit, die Mädchen (enkelvoud), das Montag", "das Freiheit, das Mädchen, der Montag"],a:0,uitleg:"-heit is die, -chen is das, en de dagen zijn der."},
 {id:'bij5',rtti:"T2",ld:"hoofdletters-umlaut",type:"mc",q:"Welke zin is goed geschreven? Let op de hoofdletters en de ß.",opts:["Die Straße ist lang.", "Die straße ist lang.", "Die Strasse ist Lang.", "die Straße ist lang."],a:0,uitleg:"Een zelfstandig naamwoord krijgt een hoofdletter. Na een lange klinker schrijf je ß."},
 {id:'bij6',rtti:"I",ld:"kloktijden",type:"mc",q:"In het Engels is “half three” half vier. Amy uit Engeland hoort: “Wir treffen uns um halb drei.” Wat gaat er mis?",opts:["Ze komt een uur te laat.", "Ze komt een uur te vroeg.", "Ze komt een half uur te laat."],a:0,uitleg:"Halb drei is 2.30. Amy denkt aan 3.30 en komt dus een uur te laat."},
 {id:'bij7',rtti:"I",ld:"getallen-en-data",type:"mc",q:"Een Engelse leerling hoort “dreiundvierzig” en schrijft 34 op. Hoe komt dat waarschijnlijk?",opts:["In het Engels hoor je eerst het tiental.", "In het Engels hoor je eerst de losse eenheid.", "In het Engels bestaat het getal 43 niet."],a:0,uitleg:"Forty-three begint met veertig. In het Duits hoor je eerst drei, net als in het Nederlands."},
 {id:'bij8',rtti:"I",ld:"vraagwoorden",type:"mc",q:"Iemand vraagt: “Wie ist dein Bruder?” Welk antwoord past?",opts:["Er ist sehr nett.", "Das ist Paul.", "Er ist in Berlin."],a:0,uitleg:"Wie betekent hoe: er wordt gevraagd hoe je broer is. “Das ist Paul” past bij de vraag wer."},
 {id:'bij9',rtti:"I",ld:"werden",type:"mc",q:"Je leest: “Mein Bruder wird Arzt.” Kan hij je vandaag al als arts helpen?",opts:["Nee, hij is het nog niet.", "Ja, hij is al arts.", "Nee, hij is ermee gestopt."],a:0,uitleg:"Wird betekent wordt: het moet nog gebeuren. Is hij al arts, dan zeg je: Er ist Arzt."},
 {id:'bij10',rtti:"I",ld:"geslacht-regels",type:"mc",q:"Het is das Tennis en der Tisch. Toch is het das Tischtennis en der Tennistisch. Wat zie je hieraan?",opts:["Het laatste deel bepaalt het lidwoord.", "Het eerste deel bepaalt het lidwoord.", "Het langste deel bepaalt het lidwoord."],a:0,uitleg:"Tischtennis is een soort Tennis. Een Tennistisch is een soort Tisch."},
 {id:'bij11',rtti:"I",ld:"hoofdletters-umlaut",type:"mc",q:"Vergelijk: “Ich habe Sie gesehen.” en “Ich habe sie gesehen.” Wat vertelt de hoofdletter?",opts:["De spreker praat tegen degene die hij zag.", "De spreker praat over een bekende vrouw.", "De spreker zag meer dan één persoon."],a:0,uitleg:"Sie met hoofdletter is u. Met een kleine letter is sie zij of hen."}
 ]
});
})();
