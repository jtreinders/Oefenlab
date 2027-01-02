/* Vragenbank: Nederlands, woorden en stijl (leerjaar 2)
   Eigen vragen bij de labs Schooltaalwoorden (leerjaar 1), Woordvorming, Beeldspraak, Stijlfiguren en Stijlfouten in nederlands/spelling/.
   Eén leerdoel per lab (ook Stijlfiguren in gedichten in nederlands/stijlfiguren-in-gedichten/). Schooltaalwoorden (leerjaar 1) staat in nederlands-woordenschat. zodat Zo leer je dit per leerdoel naar het juiste lab kan linken.
   Begrippen volgen de uitleg in die labs (vergelijking met of zonder als; metafoor = alleen het beeld).
   Velden: zie banken/LEESMIJ.txt. Geen tekst uit een methode. */
(function(){
const L=(bestand,naam)=>['../nederlands/spelling/'+bestand+'.html?tab=uitleg','Oefen dit in het lab '+naam];
const W=(id,rtti,ld,q,a,uitleg)=>({id,rtti,ld,type:'woord',q,a:Array.isArray(a)?a:[a],exact:'taal',taal:'nl',uitleg});

TOETSLAB.add({
 id:'nederlands-stijl', soorten:true, vak:'nederlands', titel:'Nederlands: woorden en stijl (leerjaar 2)', jaren:[2], niveaus:['vmbo-gt','havo'],
 omschrijving:'Schooltaalwoorden, woordvorming (samenstelling en afleiding), beeldspraak, stijlfiguren, stijlfouten, stijlfiguren in gedichten en nieuwe taal.',
 foutsoorten:{
  letterlijk:{t:'Je neemt beeldspraak letterlijk',tip:'Vraag je af wat het beeld en het echte ding gemeen hebben.'},
  object:{t:'Je haalt vergelijking en metafoor door elkaar',tip:'Staat het echte ding (het object) er ook bij? Dan is het een vergelijking, ook zonder als.'},
 },
 leerdoelen:[
  {id:'woordvorming',t:'Je kunt samenstellingen en afleidingen herkennen en weet wat morfemen, voorvoegsels en achtervoegsels zijn.',lab:L('woordvorming','Woordvorming')},
  {id:'beeldspraak',t:'Je kunt een vergelijking, metafoor en personificatie herkennen en uitleggen wat er bedoeld wordt.',lab:L('beeldspraak','Beeldspraak')},
  {id:'stijlfiguren',t:'Je kunt opsomming, opsomming in drieën, drieslag, climax, overdrijving en tegenstelling herkennen.',lab:L('stijlfiguren','Stijlfiguren')},
  {id:'stijlfouten',t:'Je kunt een pleonasme, tautologie en contaminatie herkennen en verbeteren.',lab:L('stijlfouten','Stijlfouten')},
  {id:'gedichten',t:'Je kunt beeldspraak en stijlfiguren herkennen in een gedicht.',lab:['../nederlands/stijlfiguren-in-gedichten/index.html?tab=uitleg','Oefen dit in het lab Stijlfiguren in gedichten']},
  {id:'taalvarianten',t:'Je kunt taalvarianten (dialect, vaktaal, jongerentaal, straattaal, fantasietaal) en soorten neologismen herkennen.',lab:L('nieuwe-taal','Nieuwe taal')},
 ],
 vragen:[
 /* ---------- woordvorming ---------- */
 {id:'st1',rtti:'R',ld:'woordvorming',type:'mc',q:'Wat is een <b>morfeem</b>?',opts:['Het kleinste stukje van een woord met een eigen betekenis.','Een letter die je niet uitspreekt.','Een woord van twee lettergrepen.'],a:0,uitleg:'Een morfeem is het kleinste woorddeel met een eigen betekenis, zoals on-, vriend en -elijk in onvriendelijk.'},
 {id:'st2',rtti:'T1',ld:'woordvorming',type:'koppel',q:'Koppel elk woord aan de soort.',paren:[['boekenkast','samenstelling'],['schoonheid','afleiding']],p:1,uitleg:'Boek en kast kunnen allebei los staan: samenstelling. -heid kan niet los staan: afleiding.'},
 {id:'st3',rtti:'T1',ld:'woordvorming',type:'mc',q:'Welk woord is een <b>afleiding</b>?',opts:['onecht','regenjas','fietspad','tandarts'],a:0,uitleg:'On- is een voorvoegsel dat niet los kan staan. De andere woorden zijn samenstellingen.'},
 W('st4','T1','woordvorming','Een <i>kaasschaaf</i> is een soort … Typ het woord.','schaaf','Het laatste deel van een samenstelling bepaalt wat het is.'),
 {id:'st5',rtti:'T2',ld:'woordvorming',type:'mc',q:'Welke woordsoort maakt het achtervoegsel <b>-baar</b>?',opts:['bijvoeglijk naamwoord','zelfstandig naamwoord','werkwoord'],a:0,uitleg:'Leesbaar, eetbaar: -baar maakt een bijvoeglijk naamwoord.'},
 {id:'st6',rtti:'I',ld:'woordvorming',type:'mc',q:'Noor zegt: “<i>Boekenkast</i> is een afleiding, want er zit <i>-en</i> in.” Klopt dat?',opts:['Nee, -en is een tussenletter. Boek en kast zijn woorden: samenstelling.','Ja, -en is een achtervoegsel.','Nee, het is één morfeem.'],a:0,uitleg:'Een tussenletter (s, -e- of -en-) maakt van een samenstelling geen afleiding.'},
 /* ---------- beeldspraak ---------- */
 {id:'st7',rtti:'T1',ld:'beeldspraak',type:'mc',q:'Welke soort beeldspraak staat in: “De wind huilt om het huis.”?',opts:['personificatie','vergelijking','metafoor'],a:0,uitleg:'De wind doet iets wat mensen doen (huilen): personificatie.'},
 {id:'st8',rtti:'T1',ld:'beeldspraak',type:'mc',q:'Welke soort beeldspraak staat in: “Zij rent als een haas.”?',opts:['vergelijking','metafoor','personificatie'],a:0,uitleg:'Object (zij) en beeld (haas) staan er allebei, met als: vergelijking.'},
 {id:'st9',rtti:'T2',ld:'beeldspraak',type:'mc',q:'In welke zin staat een <b>metafoor</b>?',opts:['Het gouden bord zakte achter de horizon.','Haar ogen stralen als sterren.','Hij is zo sterk als een beer.'],a:0,vast:1,ftag:{1:'object'},uitleg:'Bij een metafoor staat alleen het beeld (het gouden bord). Het object (de zon) moet je zelf bedenken.'},
 W('st10','T1','beeldspraak','Welk woord is het beeld in: “Je kamer is een zwijnenstal.”? Typ het woord.','zwijnenstal','Het beeld is het woord dat je niet letterlijk moet nemen.'),
 {id:'st11',rtti:'T2',ld:'beeldspraak',type:'mc',q:'Wat wordt bedoeld met: “Na de toets was mijn hoofd een vergiet.”?',opts:['Ik was alles vergeten.','Ik had hoofdpijn.','Ik zweette erg.'],a:0,ftag:{1:'letterlijk',2:'letterlijk'},uitleg:'Door een vergiet loopt alles weg. Zo liep alle kennis uit je hoofd.'},
 {id:'st12',rtti:'T2',ld:'beeldspraak',type:'mc',q:'Welke beeldspraak staat in: “Het leven is een achtbaan.”?',opts:['vergelijking zonder als','vergelijking met als','personificatie'],a:0,uitleg:'Het object (het leven) en het beeld (een achtbaan) staan er allebei. Het is een vergelijking zonder als.'},
 /* ---------- stijlfiguren ---------- */
 {id:'st13',rtti:'T1',ld:'stijlfiguren',type:'mc',q:'Welk stijlfiguur staat in: “Ik sterf van de honger.”?',opts:['overdrijving','climax','tegenstelling'],a:0,uitleg:'Je sterft niet echt: het wordt erger gemaakt dan het is.'},
 {id:'st14',rtti:'T1',ld:'stijlfiguren',type:'mc',q:'Welk stijlfiguur staat in: “Een kras, een deuk, een total loss.”?',opts:['climax','opsomming in drieën','tegenstelling'],a:0,uitleg:'Het wordt steeds erger. Een opsomming die oploopt in sterkte is een climax.'},
 {id:'st15',rtti:'T1',ld:'stijlfiguren',type:'mc',q:'Welke opsomming is een <b>vaste drieslag</b>?',opts:['geloof, hoop en liefde','lief, slim en snel','pizza, patat en ijs'],a:0,uitleg:'Een vaste drieslag is een opsomming van drie die iedereen kent.'},
 {id:'st16',rtti:'T1',ld:'stijlfiguren',type:'mm',q:'Welke twee woorden vormen de tegenstelling in: “Zij praat veel, maar zegt weinig.”?',opts:['praat','veel','zegt','weinig'],a:[1,3],uitleg:'Veel en weinig staan tegenover elkaar.'},
 {id:'st17',rtti:'I',ld:'stijlfiguren',type:'mc',q:'Waarom gebruiken reclames vaak een opsomming in drieën, zoals “snel, simpel en smakelijk”?',opts:['Omdat mensen drie dingen makkelijk onthouden.','Omdat het korter is dan één woord.','Omdat het verplicht is in reclames.'],a:0,uitleg:'Een opsomming in drieën blijft goed hangen. Vaak helpt beginrijm nog extra.'},
 /* ---------- stijlfouten ---------- */
 {id:'st18',rtti:'T1',ld:'stijlfouten',type:'mc',q:'Welke stijlfout staat in: “De keeper ving de ronde bal.”?',opts:['pleonasme','tautologie','contaminatie'],a:0,uitleg:'Een bal is altijd rond. De eigenschap zit al in het woord: pleonasme.'},
 {id:'st19',rtti:'T1',ld:'stijlfouten',type:'mc',q:'Welke stijlfout staat in: “Die jas kost duur.”?',opts:['contaminatie','pleonasme','tautologie'],a:0,uitleg:'Kost veel en is duur zijn door elkaar gehaald: contaminatie.'},
 {id:'st20',rtti:'T1',ld:'stijlfouten',type:'mc',q:'Welke stijlfout staat in: “Ik was blij en verheugd.”?',opts:['tautologie','pleonasme','contaminatie'],a:0,uitleg:'Twee woorden van dezelfde woordsoort met dezelfde betekenis: tautologie.'},
 W('st21','T1','stijlfouten','Welk woord kan weg in: “De ballon steeg omhoog.”? Typ het woord.','omhoog','Stijgen gaat altijd omhoog. Omhoog is overbodig.'),
 {id:'st22',rtti:'T2',ld:'stijlfouten',type:'mc',q:'In welke zin staat <b>geen</b> stijlfout?',opts:['Ik kom vast en zeker op je feest.','Het is haast bijna vakantie.','Mijn tas weegt zwaar.'],a:0,vast:1,uitleg:'Vast en zeker is een vaste combinatie: een stijlfiguur. Haast bijna is een tautologie, weegt zwaar een contaminatie.'},
 {id:'st23',rtti:'T1',ld:'stijlfouten',type:'mc',q:'Wat is de beste verbetering van: “Hij behoort tot een van de beste spelers.”?',opts:['Hij is een van de beste spelers.','Hij behoort tot een beste speler.','Hij is tot de beste spelers.'],a:0,uitleg:'Hier zijn behoort tot de beste en is een van de beste door elkaar gehaald. Kies één van de twee.'},
 /* ---------- stijlfiguren in gedichten (strofen uit het publiek domein, moderne spelling) ---------- */
 {id:'st24',rtti:'T1',ld:'gedichten',type:'mc',q:'Welke beeldspraak staat in deze regel van Hélène Swarth?<br><i>De dauwdrup blinkt, de zonne lacht,</i>',opts:['personificatie','vergelijking','metafoor'],a:0,uitleg:'De zon lacht als een mens: personificatie. (Zonne is een oud woord voor zon.)'},
 {id:'st25',rtti:'T1',ld:'gedichten',type:'mc',q:'Welk stijlfiguur valt op in dit fragment van J.P. Heije?<br><i>Klonk daar niet een jagershoren?<br>Klonk daar niet een paardendraf?<br>Klonk daar niet een hondgeblaf?</i>',opts:['herhaling','tegenstelling','overdrijving'],a:0,uitleg:'Elke regel begint met Klonk daar niet. Dat is herhaling.'},
 {id:'st26',rtti:'T1',ld:'gedichten',type:'mc',q:'Waarmee wordt de maan vergeleken in deze regel van Hélène Swarth?<br><i>Daar blikkert de maan, als een appel van goud,</i>',opts:['een appel van goud','een lamp','de zon'],a:0,ftag:{1:'letterlijk'},uitleg:'Het woord als laat de vergelijking zien: de maan glanst rond en goud, als een gouden appel.'},
 {id:'st27',rtti:'T2',ld:'gedichten',type:'mc',q:'Hélène Swarth schrijft over een traan: <i>Een parel van liefde op uw aanschijn.</i> Welke beeldspraak is <i>een parel van liefde</i>?',opts:['metafoor','vergelijking','personificatie'],a:0,ftag:{1:'object'},uitleg:'Alleen het beeld (een parel) staat er. Het object (een traan) moet je zelf bedenken: metafoor.'},
 {id:'st28',rtti:'T2',ld:'gedichten',type:'mc',q:'Welk stijlfiguur staat in deze regels van Hélène Swarth?<br><i>Haar schoon was uit den hemel,<br>Haar hartje uit de hel.</i>',opts:['tegenstelling','climax','opsomming'],a:0,uitleg:'Hemel en hel staan tegenover elkaar: ze is mooi, maar haar hart is slecht.'},
 {id:'st29',rtti:'T2',ld:'gedichten',type:'mc',q:'Herman Gorter schrijft: <i>Eerst zacht, toen luider en luider</i>. Welk stijlfiguur is dat, en waarom?',opts:['Climax: het geluid wordt steeds sterker.','Tegenstelling: zacht staat tegenover luid.','Herhaling: luider staat er twee keer.'],a:0,uitleg:'Er staat ook een herhaling in, maar het belangrijkste is dat het geluid oploopt: een climax.'},
 /* ---------- nieuwe taal ---------- */
 {id:'st30',rtti:'R',ld:'taalvarianten',type:'mc',q:'Wat is een <b>neologisme</b>?',opts:['Een nieuw woord of een bestaand woord met een nieuwe betekenis.','Een woord uit een dialect.','Een woord dat niemand meer gebruikt.'],a:0,uitleg:'Neo = nieuw, logos = woord. Ook een bestaand woord met een nieuwe betekenis telt mee.'},
 {id:'st31',rtti:'T1',ld:'taalvarianten',type:'koppel',q:'Koppel elk voorbeeld aan de taalvariant.',paren:[['Houdoe! (Brabant)','dialect'],['De patiënt heeft een fractuur.','vaktaal'],['Ik heb geen doekoe meer.','straattaal']],p:2,uitleg:'Een streek: dialect. Een beroep: vaktaal. Jongerentaal met woorden uit andere talen (doekoe komt uit het Sranan): straattaal.'},
 {id:'st32',rtti:'T1',ld:'taalvarianten',type:'mc',q:'Wat voor neologisme is <b>groepsapp</b>?',opts:['samenstelling','afleiding','ontlening','betekenisverandering'],a:0,uitleg:'Groep + app: twee bestaande woorden aan elkaar.'},
 {id:'st33',rtti:'T2',ld:'taalvarianten',type:'mc',q:'Vroeger was een <i>tablet</i> alleen een pil. Wat voor neologisme is <i>tablet</i> (het apparaat)?',opts:['betekenisverandering','ontlening','samenstelling','afleiding'],a:0,uitleg:'Het woord bestond al, maar kreeg een nieuwe betekenis.'},
 {id:'st34',rtti:'T1',ld:'taalvarianten',type:'mc',q:'Je schrijft een sollicitatiebrief voor een bijbaan. Welke taal gebruik je?',opts:['standaardtaal','jongerentaal','straattaal'],a:0,uitleg:'Standaardtaal kun je altijd en overal gebruiken, en past bij een formele brief.'},
 {id:'bij1',rtti:"I",ld:"beeldspraak",type:"mc",q:"“Mijn opa is een rots.” Waarom heb je meer zinnen nodig om te weten wat de schrijver bedoelt?",opts:["Een rots kan sterk zijn, maar ook hard of zwijgzaam.", "Een rots is altijd een slecht teken.", "Je weet niet of opa echt van steen is."],a:0,uitleg:"Bij een metafoor moet je zelf bedenken wat de overeenkomst is. De rest van de tekst helpt daarbij."},
 {id:'bij2',rtti:"I",ld:"stijlfouten",type:"mc",q:"In een schoolverslag is “de witte sneeuw” een pleonasme. Waarom kan een dichter het toch expres schrijven?",opts:["Hij wil dat je extra op de kleur let.", "In gedichten bestaat sneeuw in alle kleuren.", "Een dichter kent de regels niet."],a:0,uitleg:"Of iets een fout is, hangt ook af van het doel van de tekst."},
 {id:'bij3',rtti:"I",ld:"taalvarianten",type:"mc",q:"Jongerentaal verandert sneller dan vaktaal. Wat verklaart dat het best?",opts:["Als iedereen een woord kent, is het voor jongeren niet meer bijzonder.", "Jongeren vergeten woorden sneller dan volwassenen.", "Vaktaal is door de regering vastgelegd."],a:0,uitleg:"Met eigen woorden laat een groep zien: wij horen bij elkaar. Vaktaal moet juist lang hetzelfde betekenen."},
 {id:'bij4',rtti:"I",ld:"woordvorming",type:"mc",q:"Een kind kent het woord paraplu niet en zegt regendak. Wat kan dit kind al?",opts:["zelf een samenstelling maken van woorden die het kent", "een leenwoord uit het Frans vertalen", "een afleiding maken met een voorvoegsel"],a:0,uitleg:"Zo ontstaan ook echte nieuwe woorden: je plakt bekende woorden aan elkaar."}
 ]
});
})();
