/* Vragenbank: Engels, grammatica (onderbouw)
   Eigen vragen bij Grammatica: alles (engels/grammatica/). Eén leerdoel per onderdeel van het lab;
   de link gaat naar dat onderdeel. Regels en begrippen volgen de databestanden van de taallabs.
   Uitleg in het Nederlands, zinnen in het Engels. Velden: zie banken/LEESMIJ.txt. */
(function(){
const L=(lab,naam)=>['../engels/grammatica/index.html?onderdeel='+lab+'&tab=uitleg','Oefen dit in Grammatica: alles – '+naam];
const W=(id,rtti,ld,q,a,uitleg)=>({id,rtti,ld,type:'woord',q,a:Array.isArray(a)?a:[a],exact:'taal',taal:'en',uitleg});
const K=(id,rtti,ld,q,opts,uitleg,extra)=>Object.assign({id,rtti,ld,type:'mc',q,opts,a:0,uitleg},extra||{});

TOETSLAB.add({
 id:'engels-grammatica', soorten:true, vak:'engels', titel:'Engels: grammatica', jaren:[1,2], niveaus:['vmbo-bk','vmbo-gt','havo'],
 omschrijving:'Werkwoorden (to be, present simple, past simple, present perfect, toekomst), woordsoorten en woordvolgorde in Engelse zinnen.',
 foutsoorten:{
  persoon:{t:'Je kijkt niet goed naar het onderwerp',tip:'Zoek eerst het onderwerp. Bij he, she en it (één persoon of ding) is de vorm vaak anders: is, has, -s, does.'},
  tijd:{t:'Je kiest de verkeerde tijd',tip:'Kijk naar signaalwoorden: yesterday en last week (verleden), now en look! (nu bezig), every day en often (gewoonte).'},
  spelling:{t:'Je vergeet een spellingregel',tip:'Let op het einde van het woord: -es na s, sh, ch, x; medeklinker + y wordt -ies; soms verdubbelt de laatste letter.'},
 },
 leerdoelen:[
  {id:'to-be',t:'Je kunt am, is en are goed gebruiken.',lab:L('to-be','to be')},
  {id:'present-simple-s',t:'Je weet wanneer een werkwoord in de present simple een -s krijgt.',lab:L('present-simple-s','present simple')},
  {id:'have-got',t:'Je kunt have got en has got gebruiken.',lab:L('have-got','have got')},
  {id:'present-simple-vragen',t:'Je kunt vragen en ontkenningen maken met do, does, don’t en doesn’t.',lab:L('present-simple-vragen','vragen en ontkenningen')},
  {id:'present-continuous',t:'Je kunt de present continuous maken: am, is of are + -ing.',lab:L('present-continuous','present continuous')},
  {id:'simple-of-continuous',t:'Je kunt kiezen tussen present simple (gewoonte, feit) en present continuous (nu bezig).',lab:L('simple-of-continuous','simple of continuous')},
  {id:'past-simple-regelmatig',t:'Je kunt de past simple van regelmatige werkwoorden schrijven (-ed, -d, -ied).',lab:L('past-simple-regelmatig','past simple regelmatig')},
  {id:'past-simple-onregelmatig',t:'Je kent de past simple van veelgebruikte onregelmatige werkwoorden.',lab:L('past-simple-onregelmatig','past simple onregelmatig')},
  {id:'present-perfect',t:'Je kunt de present perfect maken: have of has + voltooid deelwoord.',lab:L('present-perfect','present perfect')},
  {id:'toekomst',t:'Je kunt over de toekomst praten met will en going to.',lab:L('toekomst','toekomst')},
  {id:'can-must-should',t:'Je kunt can, must en should (en de ontkenningen) goed gebruiken.',lab:L('can-must-should','can, must, should')},
  {id:'a-an',t:'Je kunt kiezen tussen a en an door naar de klank te luisteren.',lab:L('a-an','a of an')},
  {id:'meervoud',t:'Je kunt het meervoud maken: -s, -es, -ies, -ves en onregelmatig.',lab:L('meervoud','meervoud')},
  {id:'some-any',t:'Je kunt kiezen tussen some en any.',lab:L('some-any','some en any')},
  {id:'much-many',t:'Je kunt kiezen tussen much en many.',lab:L('much-many','much en many')},
  {id:'voornaamwoorden',t:'Je kunt kiezen tussen I, me en my (en de andere personen).',lab:L('voornaamwoorden','voornaamwoorden')},
  {id:'trappen',t:'Je kunt de trappen van vergelijking maken: -er, -est, more, most en onregelmatig.',lab:L('trappen','trappen van vergelijking')},
  {id:'woordvolgorde',t:'Je kunt een Engelse zin in de goede volgorde zetten: onderwerp – werkwoord – rest, plaats vóór tijd.',lab:L('woordvolgorde','woordvolgorde')},
 ],
 vragen:[
 /* ---------- to be ---------- */
 W('eg01','R','to-be','Vul de goede vorm van to be in: “My brother … fourteen.”','is','My brother is één persoon (he). Dan gebruik je is.'),
 W('eg02','R','to-be','Vul de goede vorm van to be in: “We … in the same class.”','are','Bij we gebruik je are.'),
 K('eg03','R','to-be','Welke vorm past? “I … not hungry.”',['am','is','are','be'],'Bij I hoort altijd am.',{ftag:{1:'persoon',2:'persoon'}}),
 {id:'eg04',rtti:'R',ld:'to-be',type:'koppel',q:'Koppel het onderwerp aan de goede vorm van to be.',paren:[['I','am'],['she','is'],['they','are']],p:2,uitleg:'I am, he/she/it is, you/we/they are.'},

 /* ---------- present simple + s ---------- */
 W('eg05','T1','present-simple-s','Vul de goede vorm in: “She … (play) football every Saturday.”','plays','She is één persoon. In de present simple komt er dan een -s achter het werkwoord.'),
 W('eg06','T2','present-simple-s','Vul de goede vorm in: “My dad … (watch) the news every evening.”','watches','My dad = he. Watch eindigt op -ch, dus er komt -es achter: watches.'),
 W('eg07','T2','present-simple-s','Vul de goede vorm in: “Tom … (study) English at home.”','studies','Medeklinker + y wordt -ies: study → studies.'),
 K('eg08','T1','present-simple-s','Welke zin is goed?',['My friends live in Leeds.','My friends lives in Leeds.','My friends living in Leeds.','My friends is live in Leeds.'],'My friends is meervoud (they). Dan krijgt het werkwoord geen -s.',{ftag:{1:'persoon'}}),

 /* ---------- have got ---------- */
 W('eg09','T1','have-got','Vul in: have got of has got? “My sister … a new phone.”','has got','My sister = she. Dan gebruik je has got.'),
 W('eg10','T1','have-got','Vul in: have got of has got? “We … two cats.”','have got','Bij we gebruik je have got.'),
 K('eg11','T2','have-got','Welke vraag is goed?',['Has he got a bike?','Have he got a bike?','Has he a bike got?','Does he has got a bike?'],'In een vraag zet je has (of have) vooraan: Has he got …?',{ftag:{1:'persoon'}}),
 W('eg12','T2','have-got','Maak de ontkenning: “They have got a garden.” → “They … a garden.”',['haven’t got','haven\'t got','have not got'],'Een ontkenning maak je met haven’t got (have not got).'),

 /* ---------- vragen en ontkenningen ---------- */
 W('eg13','T1','present-simple-vragen','Vul Do of Does in: “… your parents speak French?”','do','Your parents is meervoud (they). Een vraag met they begint met Do.'),
 W('eg14','T1','present-simple-vragen','Vul Do of Does in: “… Emma like pizza?”','does','Emma = she. Een vraag met she begint met Does.'),
 K('eg15','T2','present-simple-vragen','Welke zin is goed?',['He doesn’t play the piano.','He doesn’t plays the piano.','He don’t play the piano.','He not plays the piano.'],'Bij he: doesn’t + het hele werkwoord, zonder -s.',{ftag:{1:'persoon',2:'persoon'}}),
 W('eg16','T2','present-simple-vragen','Maak de ontkenning: “I eat meat.” → “I … meat.”',['don’t eat','don\'t eat','do not eat'],'Bij I: don’t + het hele werkwoord.'),

 /* ---------- present continuous ---------- */
 W('eg17','T1','present-continuous','Vul de present continuous in: “Look! The baby … (sleep).”','is sleeping','The baby = it. Is + sleep + -ing.'),
 W('eg18','T2','present-continuous','Vul de present continuous in: “They … (swim) in the lake now.”','are swimming','They: are. Swim is kort en eindigt op klinker + medeklinker: de m verdubbelt.'),
 W('eg19','T2','present-continuous','Vul de present continuous in: “I … (make) a cake.”','am making','I: am. De -e van make valt weg: making.'),
 K('eg20','T1','present-continuous','Welke zin is goed?',['We are watching a film.','We watching a film.','We are watch a film.','We is watching a film.'],'Je hebt am/is/are én het werkwoord met -ing nodig.'),

 /* ---------- simple of continuous ---------- */
 K('eg21','T2','simple-of-continuous','Welke zin past? “Every Monday …”',['she plays tennis.','she is playing tennis.','she playing tennis.','she play tennis.'],'Every Monday is een gewoonte. Gebruik de present simple.',{ftag:{1:'tijd'}}),
 K('eg22','T2','simple-of-continuous','Welke zin past? “Be quiet! The baby …”',['is sleeping.','sleeps.','sleep.','sleeping.'],'Be quiet! wijst op nu. Gebruik de present continuous.',{ftag:{1:'tijd'}}),
 {id:'eg23',rtti:'R',ld:'simple-of-continuous',type:'koppel',q:'Koppel het signaalwoord aan de tijd die erbij past.',paren:[['usually','present simple'],['at the moment','present continuous']],extra:[],p:2,uitleg:'Usually, often, never en every day: gewoonte, dus present simple. Now, at the moment en look!: nu bezig, dus present continuous.'},
 W('eg24','T2','simple-of-continuous','Vul de goede vorm van read in: “I usually read comics, but right now I … a book.”','am reading','Right now: nu bezig. Gebruik de present continuous: am reading.'),

 /* ---------- past simple regelmatig ---------- */
 W('eg25','T1','past-simple-regelmatig','Zet in de past simple: “Yesterday we … (walk) to school.”','walked','Regelmatig werkwoord: -ed erachter. Dat geldt voor alle personen.'),
 W('eg26','T2','past-simple-regelmatig','Zet in de past simple: “She … (like) the film.”','liked','Like eindigt al op -e. Er komt alleen -d achter.'),
 W('eg27','T2','past-simple-regelmatig','Zet in de past simple: “He … (stop) at the red light.”','stopped','Kort werkwoord met één klinker en één medeklinker aan het eind: de p verdubbelt.'),
 W('eg28','T2','past-simple-regelmatig','Zet in de past simple: “They … (carry) the bags.”','carried','Medeklinker + y wordt -ied: carry → carried.'),

 /* ---------- past simple onregelmatig ---------- */
 W('eg29','R','past-simple-onregelmatig','Zet in de past simple: “Last summer we … (go) to Spain.”','went','Go is onregelmatig: go → went.'),
 W('eg30','R','past-simple-onregelmatig','Zet in de past simple: “I … (see) a fox in the garden.”','saw','See is onregelmatig: see → saw.'),
 {id:'eg31',rtti:'R',ld:'past-simple-onregelmatig',type:'koppel',q:'Koppel het werkwoord aan de past simple.',paren:[['buy','bought'],['eat','ate'],['write','wrote'],['take','took']],p:3,uitleg:'Deze werkwoorden zijn onregelmatig. Die vormen leer je uit je hoofd.'},
 K('eg32','T1','past-simple-onregelmatig','Welke zin is goed?',['She had a party last week.','She haved a party last week.','She has a party last week.','She hadded a party last week.'],'Have is onregelmatig: de past simple is had, voor alle personen.',{ftag:{2:'tijd'}}),

 /* ---------- present perfect ---------- */
 W('eg33','T1','present-perfect','Vul have of has in: “She … finished her homework.”','has','Bij she gebruik je has + voltooid deelwoord.'),
 W('eg34','T2','present-perfect','Vul de present perfect in: “I … (see) that film twice.”','have seen','I: have. See is onregelmatig: see – saw – seen.'),
 W('eg35','T2','present-perfect','Vul de present perfect in: “We … (visit) London.”','have visited','We: have. Visit is regelmatig: visited.'),
 K('eg36','T2','present-perfect','Welke zin is goed?',['He has written a letter.','He has wrote a letter.','He have written a letter.','He has write a letter.'],'Has + de derde vorm: write – wrote – written.',{ftag:{2:'persoon'}}),

 /* ---------- toekomst ---------- */
 W('eg37','T1','toekomst','Vul in met going to: “I … (visit) my grandma tomorrow.” Het is een plan.','am going to visit','Bij I: am going to + het hele werkwoord.'),
 W('eg38','T1','toekomst','Vul in met will: “Don’t worry, I … (help) you.” Het is een belofte.',['will help','’ll help','\'ll help'],'Een belofte: will + het hele werkwoord.'),
 K('eg39','T2','toekomst','Welke zin is goed?',['She is going to buy a new bike.','She going to buy a new bike.','She is going to buys a new bike.','She are going to buy a new bike.'],'Bij she: is going to + het hele werkwoord.',{ftag:{3:'persoon'}}),
 K('eg40','T2','toekomst','Welke zin is goed?',['It will rain tomorrow.','It will rains tomorrow.','It wills rain tomorrow.','It will to rain tomorrow.'],'Will is voor alle personen gelijk, en daarna komt het hele werkwoord.'),

 /* ---------- can, must, should ---------- */
 K('eg41','T1','can-must-should','Welk woord past? “You … wear a helmet on a building site. It is the rule.”',['must','can','should','mustn’t'],'Het is verplicht: must.'),
 K('eg42','T2','can-must-should','Welk woord past? “You … run near the pool. It is dangerous.”',['mustn’t','must','can','should'],'Het is verboden: mustn’t.'),
 K('eg43','T2','can-must-should','Welk woord past? “You look tired. You … go to bed early.”',['should','must','can’t','mustn’t'],'Een advies: should.'),
 K('eg44','T1','can-must-should','Welke zin is goed?',['She can swim very well.','She cans swim very well.','She can swims very well.','She can to swim very well.'],'Can is voor alle personen gelijk. Daarna komt het hele werkwoord.'),

 /* ---------- a of an ---------- */
 W('eg45','T1','a-an','Vul a of an in: “I eat … apple every day.”','an','Apple begint met een klinkerklank. Dus an.'),
 W('eg46','T2','a-an','Vul a of an in: “We waited for … hour.”','an','Bij hour hoor je de h niet. Het woord begint met een klinkerklank. Dus an.'),
 W('eg47','T2','a-an','Vul a of an in: “She goes to … university in York.”','a','University begint met de klank “joe”. Dat is een medeklinkerklank. Dus a.'),
 K('eg48','T1','a-an','Welke is goed?',['an orange','a orange','an banana','an car'],'Orange begint met een klinkerklank: an orange. Banana en car beginnen met een medeklinkerklank: a.'),

 /* ---------- meervoud ---------- */
 W('eg49','T1','meervoud','Schrijf het meervoud van box.','boxes','Na -x komt -es: boxes.'),
 W('eg50','T2','meervoud','Schrijf het meervoud van city.','cities','Medeklinker + y wordt -ies: cities.'),
 W('eg51','R','meervoud','Schrijf het meervoud van child.','children','Child is onregelmatig: children.'),
 W('eg52','T2','meervoud','Schrijf het meervoud van knife.','knives','Bij knife wordt -fe: -ves.'),

 /* ---------- some en any ---------- */
 W('eg53','T1','some-any','Vul some of any in: “There are … apples in the bowl.”','some','Een gewone, bevestigende zin: some.'),
 W('eg54','T1','some-any','Vul some of any in: “We haven’t got … milk.”','any','Een ontkenning: any.'),
 W('eg55','T1','some-any','Vul some of any in: “Have you got … brothers or sisters?”','any','Een vraag: any.'),
 K('eg56','T2','some-any','Welke zin is goed?',['I don’t have any money.','I don’t have some money.','I have any money.','I don’t have any moneys.'],'Bij een ontkenning gebruik je any. Money heeft geen meervoud.'),

 /* ---------- much en many ---------- */
 W('eg57','T1','much-many','Vul much of many in: “How … books have you got?”','many','Books kun je tellen. Gebruik many.'),
 W('eg58','T1','much-many','Vul much of many in: “We haven’t got … time.”','much','Time kun je niet tellen. Gebruik much.'),
 K('eg59','T2','much-many','Welke is goed?',['How much water do you drink?','How many water do you drink?','How much waters do you drink?','How many waters do you drink?'],'Water kun je niet tellen: much water.'),
 {id:'eg60',rtti:'R',ld:'much-many',type:'koppel',q:'Koppel het woord aan much of many.',paren:[['money','much'],['friends','many']],p:2,uitleg:'Geld kun je niet tellen (much money); vrienden wel (many friends).'},

 /* ---------- voornaamwoorden ---------- */
 W('eg61','T1','voornaamwoorden','Vul het goede voornaamwoord in: “This is my brother. … is twelve.”','he','Het voornaamwoord is het onderwerp: he.'),
 W('eg62','T2','voornaamwoorden','Vul het goede voornaamwoord in: “I like Sarah. I often play with ….”','her','Achter een voorzetsel (with) gebruik je her.'),
 W('eg63','T2','voornaamwoorden','Vul het goede voornaamwoord in: “Tom and I love … dog.” (van ons)','our','Bezit, vóór een zelfstandig naamwoord: our.'),
 K('eg64','T2','voornaamwoorden','Welke zin is goed?',['Can you help us?','Can you help we?','Can you help our?','Can you help ours?'],'Achter een werkwoord (help) gebruik je us.'),

 /* ---------- trappen ---------- */
 W('eg65','T1','trappen','Maak de vergrotende trap: “My bag is … (big) than your bag.”','bigger','Big is kort: -er. De g verdubbelt: bigger.'),
 W('eg66','T2','trappen','Maak de overtreffende trap: “This is the … (expensive) phone in the shop.”','most expensive','Expensive is een lang woord: the most expensive.'),
 W('eg67','R','trappen','Maak de vergrotende trap: “Your idea is … (good) than mine.”','better','Good is onregelmatig: good – better – best.'),
 W('eg68','T2','trappen','Maak de overtreffende trap: “She is the … (happy) girl in the class.”','happiest','Happy eindigt op y: happiest.'),

 /* ---------- woordvolgorde ---------- */
 K('eg69','T1','woordvolgorde','Welke zin heeft de goede volgorde?',['She often plays tennis.','She plays often tennis.','Often she tennis plays.','She plays tennis often always.'],'Often staat vóór het werkwoord.'),
 K('eg70','T2','woordvolgorde','Welke zin heeft de goede volgorde?',['We go to the park on Sundays.','We go on Sundays to the park.','On Sundays go we to the park.','We on Sundays go to the park.'],'Eerst de plaats (to the park), dan de tijd (on Sundays).'),
 K('eg71','T2','woordvolgorde','Welke zin heeft de goede volgorde?',['He is always late.','He always is late.','Always he is late.','He is late always.'],'Always staat achter am, is en are.'),
 K('eg72','T2','woordvolgorde','Welke zin is goed Engels?',['Yesterday I played football.','Yesterday played I football.','Yesterday football I played.','I yesterday played football.'],'In het Engels blijft de volgorde onderwerp – werkwoord, ook als de zin met een tijd begint.'),
 {id:'bij1',rtti:"T2",ld:"to-be",type:"mc",q:"Welke zin is goed? Let op am, is of are.",opts:["Are your parents at home?", "Is your parents at home?", "Am your parents at home?", "Be your parents at home?"],a:0,uitleg:"Your parents is meervoud (they). Daar hoort are bij."},
 {id:'bij2',rtti:"T2",ld:"present-simple-s",type:"mc",q:"Welke zin is goed? Let op de vorm van het werkwoord.",opts:["My sister goes to bed late.", "My sister go to bed late.", "My sister gos to bed late.", "My sister going to bed late."],a:0,uitleg:"My sister is één persoon (she). Na de o van go komt -es: goes."},
 {id:'bij3',rtti:"T2",ld:"have-got",type:"mc",q:"Welke zin is goed? Let op have got.",opts:["He hasn’t got a bike.", "He haven’t got a bike.", "He hasn’t gots a bike.", "He don’t has got a bike."],a:0,uitleg:"Bij he, she en it hoort has got. De ontkenning is hasn’t got."},
 {id:'bij4',rtti:"T2",ld:"present-simple-vragen",type:"mc",q:"Welke vraag is goed? Let op do of does.",opts:["Where does she live?", "Where do she live?", "Where does she lives?", "Where lives she?"],a:0,uitleg:"Bij she hoort does. Het werkwoord erna krijgt geen -s meer."},
 {id:'bij5',rtti:"T2",ld:"present-continuous",type:"mc",q:"Welke zin is goed? Let op de -ing-vorm.",opts:["We are sitting in the garden.", "We are siting in the garden.", "We sitting in the garden.", "We is sitting in the garden."],a:0,uitleg:"Je hebt are + -ing nodig. Na de korte i verdubbelt de t: sitting."},
 {id:'bij6',rtti:"T2",ld:"simple-of-continuous",type:"mc",q:"Vul in: “Where is Dad? – He … in the kitchen right now.”",opts:["is cooking", "cooks", "cook", "cooked"],a:0,uitleg:"Right now betekent dat het nu bezig is: present continuous."},
 {id:'bij7',rtti:"T2",ld:"past-simple-regelmatig",type:"mc",q:"Welke past simple is goed gespeld?",opts:["planned", "planed (van plan)", "plannd", "planied"],a:0,uitleg:"Na een korte klinker verdubbelt de laatste medeklinker: plan – planned."},
 {id:'bij8',rtti:"T2",ld:"past-simple-onregelmatig",type:"mc",q:"Vul in: “She … her keys yesterday.” (lose)",opts:["lost", "losed", "loose", "has lose"],a:0,uitleg:"Lose is onregelmatig: lose – lost – lost."},
 {id:'bij9',rtti:"T2",ld:"present-perfect",type:"mc",q:"Welke zin is goed? Let op de vorm na have of has.",opts:["Have you ever been to Scotland?", "Has you ever been to Scotland?", "Have you ever went to Scotland?", "Did you ever been to Scotland?"],a:0,uitleg:"Bij you hoort have. Daarna komt het voltooid deelwoord: been."},
 {id:'bij10',rtti:"T2",ld:"toekomst",type:"mc",q:"Je ziet donkere wolken. Wat zeg je?",opts:["Look! It is going to rain.", "Look! It going to rain.", "Look! It rained.", "Look! It will to rain."],a:0,uitleg:"Je ziet nu al dat het gaat gebeuren. Dan gebruik je am, is of are + going to."},
 {id:'bij11',rtti:"T2",ld:"can-must-should",type:"mc",q:"Je geeft een vriend advies: zwemles nemen is verstandig. Welke zin past?",opts:["You should take swimming lessons.", "You can’t take swimming lessons.", "You mustn’t take swimming lessons.", "You couldn’t take swimming lessons."],a:0,uitleg:"Should gebruik je voor advies. Mustn’t betekent dat het verboden is."},
 {id:'bij12',rtti:"T2",ld:"a-an",type:"mc",q:"Welke rij is helemaal goed? Let op a of an.",opts:["an umbrella, a uniform, an honest man", "a umbrella, an uniform, a honest man", "an umbrella, an uniform, an honest man", "an umbrella, a uniform, a honest man"],a:0,uitleg:"Je luistert naar de eerste klank. Uniform begint met een j-klank. De h van honest hoor je niet."},
 {id:'bij13',rtti:"T2",ld:"meervoud",type:"mc",q:"Welke rij is helemaal goed? Let op het meervoud.",opts:["babies, boys, feet", "babys, boys, foots", "babies, boies, feet", "babies, boys, feets"],a:0,uitleg:"Medeklinker + y wordt -ies. Klinker + y krijgt alleen -s. Foot is onregelmatig: feet."},
 {id:'bij14',rtti:"T2",ld:"some-any",type:"mc",q:"Je biedt iets aan. Welke zin past het best?",opts:["Would you like some tea?", "Would you like any teas?", "Do you like a tea some?", "Would you like much tea?"],a:0,uitleg:"Bij een aanbod gebruik je some, ook al is het een vraag."},
 {id:'bij15',rtti:"T2",ld:"much-many",type:"mc",q:"Welke zin is goed? Let op much of many.",opts:["There are too many people here.", "There are too much people here.", "There is too many noise here.", "How much chairs are there?"],a:0,uitleg:"People en chairs kun je tellen: many. Noise kun je niet tellen: much."},
 {id:'bij16',rtti:"T2",ld:"voornaamwoorden",type:"mc",q:"Vul in: “This is not your pen. It is ….” (van haar)",opts:["hers", "her", "she", "she’s"],a:0,uitleg:"Staat er geen zelfstandig naamwoord achter, dan gebruik je hers. Het is wel: her pen."},
 {id:'bij17',rtti:"T2",ld:"trappen",type:"mc",q:"Welke zin is goed? Let op de vergelijking.",opts:["This film is worse than the last one.", "This film is badder than the last one.", "This film is more bad than the last one.", "This film is worst than the last one."],a:0,uitleg:"Bad is onregelmatig: bad – worse – worst."},
 {id:'bij18',rtti:"T2",ld:"woordvolgorde",type:"mc",q:"Welke zin is goed? Let op de woordvolgorde.",opts:["She always does her homework at school.", "She does always her homework at school.", "Always does she her homework at school.", "She does her homework always at school yesterday."],a:0,uitleg:"Een woord als always staat vóór het hoofdwerkwoord."},
 {id:'bij19',rtti:"I",ld:"simple-of-continuous",type:"mc",q:"Tom slaapt. Welke zin kan op dit moment tóch waar zijn?",opts:["Tom plays the guitar.", "Tom is playing the guitar.", "Tom is talking to his mum."],a:0,uitleg:"Plays zegt dat hij het vaker doet of kan. Dat blijft waar als hij slaapt. Is playing zegt dat hij nu bezig is."},
 {id:'bij20',rtti:"I",ld:"present-perfect",type:"mc",q:"Lees: “Lisa has lost her keys.” Wat weet je nu bijna zeker?",opts:["Lisa heeft haar sleutels nog steeds niet.", "Lisa heeft haar sleutels gisteren verloren.", "Lisa heeft haar sleutels alweer terug."],a:0,uitleg:"De present perfect vertelt dat iets van vroeger nu nog telt. Wanneer het gebeurde, staat er niet."},
 {id:'bij21',rtti:"I",ld:"a-an",type:"mc",q:"MP3 spreek je in het Engels uit als “em-pee-three”. Wat schrijf je dan?",opts:["an MP3 file", "a MP3 file", "Allebei is goed."],a:0,uitleg:"Het gaat om de klank, niet om de letter. “Em” begint met een klinkerklank."},
 {id:'bij22',rtti:"I",ld:"trappen",type:"mc",q:"Lees: “Ben is taller than Sam. Amy is shorter than Sam.” Welke zin klopt?",opts:["Ben is the tallest of the three.", "Sam is the shortest of the three.", "Amy is taller than Ben."],a:0,uitleg:"Ben is langer dan Sam en Sam is langer dan Amy. Ben is dus de langste van de drie."},
 {id:'bij23',rtti:"I",ld:"much-many",type:"mc",q:"Vergelijk: “How much chicken did you buy?” en “How many chickens did you buy?” Wat is het verschil?",opts:["Bij much gaat het om vlees, bij many om dieren.", "Bij much gaat het om veel dieren, bij many om weinig.", "Er is geen verschil."],a:0,uitleg:"Vlees weeg je: much. Dieren tel je: many. Het woord verandert mee: chicken of chickens."},
 {id:'bij24',rtti:"I",ld:"voornaamwoorden",type:"mc",q:"Lees: “Emma told Lisa that her bike was stolen.” Van wie is de fiets?",opts:["Dat kun je uit deze zin niet weten.", "De fiets is zeker van Emma.", "De fiets is zeker van Lisa."],a:0,uitleg:"Her past bij Emma én bij Lisa. Een schrijver moet hier dus een naam gebruiken."},
 {id:'bij25',rtti:"I",ld:"past-simple-onregelmatig",type:"mc",q:"Lees: “They cut the grass.” Gebeurt dit nu of vroeger?",opts:["Dat zie je pas aan de zinnen eromheen.", "Dit is altijd de tegenwoordige tijd.", "Dit is altijd de verleden tijd."],a:0,uitleg:"Cut blijft in de past simple cut. Een woord als yesterday of every week maakt de tijd duidelijk."},
 {id:'bij26',rtti:"I",ld:"present-simple-s",type:"mc",q:"Sheep betekent schaap én schapen. Kijk naar: “The sheep eats grass.” en “The sheep eat grass.” Hoeveel schapen zijn er?",opts:["In de eerste zin één, in de tweede zin meer.", "In de eerste zin meer, in de tweede zin één.", "In allebei de zinnen één."],a:0,uitleg:"Eats hoort bij it: één schaap. Eat hoort bij they: meer schapen. De -s vertelt je dus het aantal."}
 ]
});
})();
