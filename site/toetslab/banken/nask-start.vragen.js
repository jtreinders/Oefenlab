/* Vragenbank: Starten met NaSk (klas 1). Eigen vragen bij vier labs: Starten met NaSk,
   Veilig werken en practicummateriaal, Meetinstrumenten aflezen en Onderzoeken.
   Vervangt de gemengde ronde van het oude startlab. Velden: zie banken/LEESMIJ.txt. */
(function(){
const START=(o,t='Oefen dit in Starten met NaSk')=>[`../natuurkunde/nask-startlab/index.html?onderdeel=${o}&tab=uitleg`,t];
const VEILIG=o=>[`../natuurkunde/veilig-werken/index.html?onderdeel=${o}&tab=uitleg`,'Oefen dit in Veilig werken'];
const METEN=o=>[`../natuurkunde/meetinstrumenten/index.html?onderdeel=${o}&tab=uitleg`,'Oefen dit in Meetinstrumenten aflezen'];
const ONDERZOEK=o=>[`../natuurkunde/onderzoeken/index.html?onderdeel=${o}&tab=uitleg`,'Oefen dit in Onderzoeken'];
const STUITER='<p><b>Stuiterbal</b></p><p>Noor laat een bal los van 100 cm hoogte. Ze meet hoe hoog hij stuitert.</p><table class="tabel"><tr><th>meting</th><th>stuiterhoogte (cm)</th></tr><tr><td>1</td><td>79</td></tr><tr><td>2</td><td>82</td></tr><tr><td>3</td><td>79</td></tr></table>';

TOETSLAB.add({
 foutsoorten:{
  nieuwestof:{t:'Je haalt natuurkundig en scheikundig door elkaar',tip:'Vraag je af: is de stof van het begin er nog? Ja: natuurkundig. Nee: scheikundig.'},
  streepje:{t:'Je telt streepjes zonder uit te rekenen hoeveel één streepje is',tip:'Zoek twee getallen naast elkaar. Deel het verschil door het aantal stukjes ertussen.'},
 },
 id:'nask-start', vak:'natuurkunde', titel:'Starten met NaSk', jaren:[1], niveaus:['vmbo-bk','vmbo-kgt'],
 omschrijving:'Wat is NaSk, stof en materiaal, veilig werken, glaswerk, de gasbrander, meten, onderzoeken en ontwerpen.',
 leerdoelen:[
  {id:'vak',t:'Je kunt uitleggen of een vraag bij biologie, natuurkunde of scheikunde hoort.',lab:START('vak')},
  {id:'stof',t:'Je kunt voorwerp en materiaal uit elkaar houden en uitleggen waarom een materiaal past.',lab:START('materiaal')},
  {id:'nieuw',t:'Je kunt zeggen of er bij een verandering nieuwe stoffen ontstaan.',lab:START('verandering')},
  {id:'veilig',t:'Je kunt gevaren in het lokaal herkennen en je weet wat je dan doet.',lab:VEILIG('veilig')},
  {id:'glas',t:'Je kent de namen van het practicummateriaal en je weet waarvoor je het gebruikt.',lab:VEILIG('materiaal')},
  {id:'brander',t:'Je kent de onderdelen en de vlammen van de gasbrander.',lab:VEILIG('brander')},
  {id:'instrument',t:'Je kunt bij een grootheid het juiste meetinstrument en de eenheid kiezen.',lab:METEN('kiezen')},
  {id:'aflezen',t:'Je kunt een schaal precies aflezen.',lab:METEN('schaal')},
  {id:'onderzoek',t:'Je kunt een eerlijk onderzoek herkennen en een conclusie trekken uit metingen.',lab:ONDERZOEK('eerlijk')},
  {id:'ontwerpen',t:'Je kunt toetsbare eisen opstellen en een ontwerp testen en verbeteren.',lab:ONDERZOEK('ontwerpen')},
 ],
 vragen:[
 /* ---------- welk vak ---------- */
 {id:'v1',rtti:'T1',ld:'vak',type:'koppel',q:'Bij welk vak hoort elke vraag?',paren:[['Hoe werken je longen?','biologie'],['Hoe ontstaat een echo?','natuurkunde'],['Welke stof ontstaat als ijzer roest?','scheikunde']],p:3,uitleg:'Longen horen bij een levend lichaam. Een echo is geluid. Bij roesten ontstaat een nieuwe stof.'},
 {id:'v2',rtti:'R',ld:'vak',type:'mm',q:'Welke onderwerpen horen bij natuurkunde?',opts:['geluid','stroom','de groei van een plant','kracht'],a:[0,1,3],p:2,uitleg:'Een plant leeft. De groei van een plant hoort dus bij biologie.'},
 {id:'v3',rtti:'T2',ld:'vak',type:'mc',q:'Je kijkt naar een brandende kaars. Welke vraag hoort bij scheikunde?',opts:['Welke stoffen ontstaan als de kaars brandt?','Hoeveel licht geeft de kaars?','Hoe groot is de afstand tot de kaars?'],a:0,ftag:'begrip',hint:'Scheikunde gaat over stoffen die ontstaan.',uitleg:'Bij verbranden ontstaan nieuwe stoffen. Licht en afstand horen bij natuurkunde.'},
 {id:'v4',rtti:'I',ld:'vak',type:'open',q:'Iemand belt met een telefoon. Bedenk één vraag voor natuurkunde en één vraag voor biologie.',model:'Natuurkunde: hoe maakt de telefoon geluid? Biologie: hoe vangt het oor het geluid op?',punten:[['een vraag over bijvoorbeeld geluid, stroom of licht',1],['een vraag over het lichaam, bijvoorbeeld het oor',1]],p:2,uitleg:'Natuurkunde gaat over de telefoon, biologie over het lichaam van de beller.'},
 /* ---------- stof en materiaal ---------- */
 {id:'s1',rtti:'R',ld:'stof',type:'mc',q:'De fiets is van aluminium. Wat is het materiaal?',opts:['aluminium','de fiets','licht'],a:0,ftag:'verwisseling',uitleg:'De fiets is het voorwerp. Aluminium is het materiaal. Licht is een eigenschap.'},
 {id:'s2',rtti:'R',ld:'stof',type:'jo',q:'Voorwerpen of niet? Kies juist bij een voorwerp.',rij:[['lepel',true],['koper',false],['stoel',true],['glas om ruiten van te maken',false]],p:2,uitleg:'Een lepel en een stoel zijn dingen. Koper en glas zijn materialen.'},
 {id:'s3',rtti:'T1',ld:'stof',type:'mc',q:'Waarom is het handvat van een pan vaak van kunststof?',opts:['Kunststof geleidt warmte slecht.','Kunststof geleidt warmte goed.','Kunststof is zwaarder dan staal.'],a:0,ftag:'begrip',hint:'Wat wil je voelen als je de pan pakt?',uitleg:'De warmte komt dan niet snel bij je hand.'},
 {id:'s4',rtti:'T1',ld:'stof',type:'koppel',q:'Kies bij elk onderdeel het beste materiaal.',paren:[['ruit','glas'],['binnenkant van een snoer','koper'],['buitenkant van een snoer','kunststof']],extra:['hout'],p:3,uitleg:'Door glas kun je kijken. Koper geleidt stroom heel goed. Kunststof geleidt geen stroom en buigt mee.'},
 /* ---------- nieuwe stof ---------- */
 {id:'n1',rtti:'T1',ld:'nieuw',type:'jo',q:'Ontstaat er een nieuwe stof? Kies juist bij ja.',rij:[['IJs smelt.',false],['Hout verbrandt.',true],['Een spijker roest.',true],['Een plank breekt.',false]],p:2,ftag:'nieuwestof',uitleg:'Bij smelten en breken blijft de stof hetzelfde. Bij verbranden en roesten ontstaan nieuwe stoffen.'},
 {id:'n2',rtti:'T1',ld:'nieuw',type:'mc',q:'Een plas water verdampt. Wat is er met het water gebeurd?',opts:['Het zit als onzichtbare waterdamp in de lucht.','Het is een andere stof geworden.','Het bestaat niet meer.'],a:0,ftag:{1:'nieuwestof',2:'begrip'},uitleg:'Waterdamp is ook water. Je ziet het niet, maar het is er nog.'},
 {id:'n3',rtti:'R',ld:'nieuw',type:'mc',q:'Hoe heet een verandering waarbij nieuwe stoffen ontstaan?',opts:['een scheikundige verandering','een natuurkundige verandering','een biologische verandering'],a:0,ftag:'nieuwestof',uitleg:'Nieuwe stoffen: scheikundig. Dezelfde stof: natuurkundig.'},
 {id:'n4',rtti:'I',ld:'nieuw',type:'open',q:'Je doet suiker in thee. De suiker verdwijnt. Leg uit of er een nieuwe stof is ontstaan.',model:'Nee. De suiker is opgelost. De thee smaakt zoet, dus de suiker is er nog.',punten:[['nee, er is geen nieuwe stof',1],['de suiker is er nog, want je proeft hem (of: hij is opgelost)',1]],p:2,uitleg:'Thee mag je proeven. Een stof bij een practicum proef je nooit.'},
 /* ---------- veilig ---------- */
 {id:'w1',rtti:'T1',ld:'veilig',type:'mc',q:'Er valt een bekerglas kapot. Wat doe je eerst?',opts:['Afstand houden en de docent waarschuwen','De scherven met je handen oprapen','Doorwerken en het na de les opruimen'],a:0,uitleg:'Aan glas kun je je snijden. Er kan ook een stof aan zitten.'},
 {id:'w2',rtti:'T1',ld:'veilig',type:'koppel',q:'Welk middel hoort bij welke situatie?',paren:[['een spat in je oog','oogdouche'],['een kleine brand afdekken','branddeken'],['gas en stroom in één keer uit','noodstop']],extra:['maatcilinder'],p:3,uitleg:'Waarschuw altijd meteen je docent. Bij een brand handelt de docent.'},
 {id:'w3',rtti:'R',ld:'veilig',type:'jo',q:'Mag dit tijdens een practicum?',rij:[['een wit poeder proeven om te weten of het suiker is',false],['lang haar vastbinden',true],['je boterham opeten aan je werktafel',false],['je veiligheidsbril ophouden',true]],p:2,uitleg:'Proef nooit een stof en eet niet in het lokaal. Kies juist als iets mag.'},
 {id:'w4',rtti:'R',ld:'veilig',type:'mc',q:'Je mag van je docent ruiken aan een stof. Hoe doe je dat?',opts:['Op afstand, en je wuift een beetje damp naar je neus','Met je neus vlak boven het glas','Diep inademen en snel wegdraaien'],a:0,uitleg:'Zo krijg je maar een klein beetje damp binnen. Ruik alleen als je docent zegt dat het mag.'},
 {id:'gif1',rtti:'T1',ld:'veilig',type:'mc',q:'Een kind heeft thuis een bijtende gootsteenontstopper gedronken. Wat doe je?',opts:['Meteen bellen en het kind niet laten overgeven','Het kind laten overgeven','Eerst een uur afwachten'],a:0,uitleg:'Bij overgeven komt de bijtende stof nog een keer langs de slokdarm. Bel de huisarts, of 112 bij ernstige klachten.'},
 {id:'gif2',rtti:'T1',ld:'veilig',type:'mc',q:'Je belt omdat iemand iets giftigs heeft gedronken. Wat houd je bij de hand?',opts:['De verpakking van de stof','Een glas zout water','Je veiligheidsbril'],a:0,uitleg:'Op de verpakking staat welke stof het is. De arts weet dan welke hulp nodig is.'},
 /* ---------- glaswerk ---------- */
 {id:'g1',rtti:'R',ld:'glas',type:'mc',q:'Waarmee meet je precies 50 mL water af?',opts:['maatcilinder','bekerglas','erlenmeyer','reageerbuis'],a:0,ftag:{1:'verwisseling',2:'verwisseling',3:'verwisseling'},uitleg:'Op een bekerglas staan ook streepjes, maar die zijn grof.'},
 {id:'g2',rtti:'R',ld:'glas',type:'woord',q:'Hoe heet glaswerk met de vorm van een kegel en een smalle hals?',a:['erlenmeyer','een erlenmeyer'],uitleg:'In een erlenmeyer kun je zwenken zonder te morsen.'},
 {id:'g3',rtti:'R',ld:'glas',type:'koppel',q:'Waarvoor gebruik je dit?',paren:[['reageerbuisknijper','een hete buis vasthouden'],['reageerbuisrek','buizen rechtop zetten'],['driepoot met gaasje','glaswerk boven een brander zetten']],p:3,uitleg:'Met de knijper houd je de buis vast. In het rek staan ze veilig.'},
 {id:'g4',rtti:'T1',ld:'glas',type:'mc',q:'Je verwarmt een reageerbuis. Waar richt je de opening naartoe?',opts:['Naar een plek waar niemand staat','Naar jezelf, dan zie je wat er gebeurt','Naar je buurman, dan kan hij meekijken'],a:0,uitleg:'Er kan hete vloeistof uit spatten.'},
 /* ---------- brander ---------- */
 {id:'b1',rtti:'R',ld:'brander',type:'koppel',q:'Wat doet elk onderdeel van de gasbrander?',paren:[['luchtschijf','regelt hoeveel lucht erbij komt'],['gasregelknop','regelt op de brander hoeveel gas er komt'],['gaskraan op de tafel','sluit het gas naar de slang af']],p:3,ftag:'verwisseling',uitleg:'De gele gaskraan zit op de tafel. De gasregelknop en de luchtschijf zitten op de brander.'},
 {id:'b2',rtti:'R',ld:'brander',type:'koppel',q:'Welke vlam hoort erbij?',paren:[['luchtschijf dicht: even pauze','gele vlam'],['luchtschijf half open: rustig verwarmen','blauwe vlam'],['luchtschijf ver open: sterk verwarmen','ruisende vlam']],p:3,uitleg:'Hoe meer lucht erbij komt, hoe blauwer en heter de vlam.'},
 {id:'b3',rtti:'R',ld:'brander',type:'volgorde',q:'Je bent klaar met de brander. Zet in de goede volgorde.',items:['De gaskraan op de tafel dichtdraaien','Kijken of de vlam uit is','De gasregelknop op de brander dichtdraaien'],uitleg:'Eerst de gaskraan op de tafel. Dan komt er geen gas meer in de slang.'},
 {id:'b4',rtti:'T2',ld:'brander',type:'mc',q:'Waarom zet je de brander op de gele vlam als je even niet verwarmt?',opts:['Een gele vlam zie je goed.','Een gele vlam is het heetst.','Een gele vlam maakt glas schoon.'],a:0,ftag:'begrip',uitleg:'Een blauwe vlam zie je slecht. Daar kun je je makkelijk aan branden.'},
 /* ---------- meetinstrument ---------- */
 {id:'i1',rtti:'R',ld:'instrument',type:'koppel',q:'Welk instrument past bij wat je meet?',paren:[['temperatuur','thermometer'],['tijd','stopwatch'],['massa','weegschaal'],['volume van een vloeistof','maatcilinder']],extra:['liniaal'],p:4,uitleg:'Met een liniaal meet je lengte.'},
 {id:'i2',rtti:'R',ld:'instrument',type:'mc',q:'Lees: lengte = 24 cm. Wat is de eenheid?',opts:['cm','24','lengte'],a:0,ftag:'verwisseling',uitleg:'Lengte is de grootheid, 24 de meetwaarde en cm de eenheid.'},
 {id:'i3',rtti:'T1',ld:'instrument',type:'getal',q:'Een digitale stopwatch toont 01:20,0. Hoeveel seconden is dat?',a:80,tol:0,eenheid:'s',fouten:[[120,'Het is 1 minuut en 20 seconden. Eén minuut is 60 seconden, geen 100.']],uitleg:'1 minuut is 60 s. 60 + 20 = 80 s.'},
 /* ---------- aflezen ---------- */
 {id:'a1',rtti:'T1',ld:'aflezen',type:'getal',q:'Op een maatcilinder staan 20 en 30 mL. Daartussen zitten 5 gelijke stukjes. Hoeveel mL is één stukje?',a:2,tol:0,eenheid:'mL',ftag:'streepje',fouten:[[1,'Reken eerst uit: 10 mL verdeeld over 5 stukjes.'],[5,'5 is het aantal stukjes. Deel 10 mL door 5.']],uitleg:'30 − 20 = 10 mL. 10 : 5 = 2 mL.'},
 {id:'a2',rtti:'T1',ld:'aflezen',type:'getal',q:'Eén streepje op een thermometer is 2 °C. De vloeistof staat 3 streepjes boven 20 °C. Hoeveel graden is het?',a:26,tol:0,eenheid:'°C',ftag:'streepje',fouten:[[23,'Eén streepje is hier 2 °C, geen 1 °C.']],uitleg:'3 × 2 = 6. 20 + 6 = 26 °C.'},
 {id:'a3',rtti:'R',ld:'aflezen',type:'mc',q:'Hoe lees je een maatcilinder goed af?',opts:['Op ooghoogte, bij de onderkant van de holle waterspiegel','Schuin van boven, bij de rand van het water','Van onderaf, bij de bovenkant van de waterspiegel'],a:0,uitleg:'Kijk recht voor de waterspiegel. Water kruipt langs het glas een beetje omhoog.'},
 {id:'a4',rtti:'T2',ld:'aflezen',type:'getal',q:'Een potlood ligt langs een liniaal. Het begint bij 2,0 cm en eindigt bij 9,5 cm. Hoe lang is het?',a:7.5,tol:.001,eenheid:'cm',fouten:[[9.5,'Het potlood begint niet bij nul. Trek het begin eraf.']],uitleg:'9,5 − 2,0 = 7,5 cm.'},
 /* ---------- onderzoeken ---------- */
 {id:'o1',rtti:'R',ld:'onderzoek',type:'volgorde',q:'Zet de stappen van een onderzoek in de goede volgorde.',items:['Onderzoeksvraag','Voorspelling','Werkwijze','Waarnemen en meten','Resultaten','Conclusie'],p:1,uitleg:'Je begint met een vraag. De conclusie geeft antwoord op die vraag.'},
 {id:'o2',rtti:'T1',ld:'onderzoek',type:'mc',groep:'stuiter',ctx:STUITER,q:'Noor wil daarna weten of een tennisbal hoger stuitert dan deze bal. Wat houdt ze gelijk?',opts:['de valhoogte en de vloer','de soort bal','de stuiterhoogte'],a:0,hint:'Wat verandert ze, en wat meet ze?',uitleg:'Ze verandert de bal. Ze meet de stuiterhoogte. Al het andere blijft gelijk. Anders is het niet eerlijk.'},
 {id:'o3',rtti:'T1',ld:'onderzoek',type:'getal',groep:'stuiter',ctx:STUITER,q:'Bereken het gemiddelde van de drie metingen.',a:80,tol:0,eenheid:'cm',fouten:[[240,'Dit is de som. Deel nog door 3.'],[79,'Dit is de meting die het vaakst voorkomt. Tel alles op en deel door 3.']],uitleg:'79 + 82 + 79 = 240. 240 : 3 = 80 cm.'},
 {id:'o4',rtti:'R',ld:'onderzoek',type:'koppel',q:'Wat is het?',paren:[['Ik denk dat de bal 80 cm hoog stuitert.','voorspelling'],['De bal stuitert 79 cm hoog.','meting'],['Hoe hoger ik de bal loslaat, hoe hoger hij stuitert.','conclusie']],p:3,uitleg:'Een voorspelling doe je vóór de proef. Een meting is een getal met een eenheid. Een conclusie geeft antwoord op je vraag.'},
 /* ---------- ontwerpen ---------- */
 {id:'ow1',rtti:'R',ld:'ontwerpen',type:'volgorde',q:'Je gaat een ontwerp maken. Zet de stappen in de goede volgorde.',items:['Eisen opschrijven','Schetsen en een idee kiezen','Een prototype maken','Het prototype testen','Het prototype verbeteren'],p:1,uitleg:'Zonder eisen weet je niet wat je moet testen. Na het verbeteren test je opnieuw.'},
 {id:'ow2',rtti:'T1',ld:'ontwerpen',type:'mc',q:'Je ontwerpt een regenhoes voor een schooltas. Welke eis kun je testen?',opts:['Na 10 minuten onder de douche is de tas van binnen droog.','De hoes houdt de regen goed tegen.','De hoes is van goede kwaliteit.','De hoes ziet er waterdicht uit.'],a:0,hint:'Bij welke eis weet je precies wanneer het gelukt is?',uitleg:'Bij deze eis staat een duidelijke proef. “Goed” vindt iedereen iets anders.'},
 {id:'ow3',rtti:'T1',ld:'ontwerpen',type:'koppel',q:'Je ontwerpt een nachtlampje. Wat staat er op je lijst?',paren:[['Het lampje brandt minstens 8 uur.','eis'],['Je mag hoogstens 5 euro uitgeven.','randvoorwaarde'],['Het liefst lijkt het op een maan.','wens']],p:3,uitleg:'Een eis zegt wat het product moet kunnen. Een randvoorwaarde is een grens bij het maken. Een wens hoeft niet.'},
 {id:'ow4',rtti:'T2',ld:'ontwerpen',type:'mc',q:'Sam test een brug van papier. De eis is: hij draagt 500 g. De brug zakt in bij 300 g. Sam maakt een nieuwe brug: dikker papier, korter én gevouwen. Die draagt 600 g. Wat weet Sam nu niet?',opts:['welke verandering hielp','of de nieuwe brug de eis haalt','hoeveel de eerste brug droeg','of de nieuwe brug meer draagt'],a:0,uitleg:'Sam veranderde drie dingen tegelijk. Verander steeds één ding, dan weet je wat helpt.'},
 ]
});
})();
