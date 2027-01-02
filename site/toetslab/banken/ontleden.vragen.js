/* Vragenbank: Ontleden en aantonen (scheikunde)
   Eigen vragen bij het lab Ontleden en aantonen (scheikunde/ontleden/): chemische reactie en
   reactieverschijnselen, ontleding of verbranding, organische stoffen, thermolyse, fotolyse en
   elektrolyse, ontleedbare en niet-ontleedbare stoffen, dynamiet, groene waterstof, aluminium,
   verbrandingsproducten voorspellen en aantoningsreacties.
   Velden: zie banken/LEESMIJ.txt. Geen hoofdstuknummers en geen tekst uit de methode. */
(function(){
const LAB=['../scheikunde/ontleden/index.html?tab=uitleg','Oefen dit bij Ontleden en aantonen'];

TOETSLAB.add({
 id:'ontleden', soorten:true, vak:'scheikunde', titel:'Ontleden en aantonen', jaren:[3], niveaus:['vmbo-gt'],
 omschrijving:'Reacties en reactieverschijnselen, ontleden met warmte, licht of stroom, ontleedbare stoffen, toepassingen, verbrandingsproducten en aantoningsreacties.',
 foutsoorten:{
  zuurstof:{t:'Je haalt ontleding en verbranding door elkaar',tip:'Staat er zuurstof voor de pijl, dan is het een verbranding. Bij een ontleding valt één stof uiteen.'},
  element:{t:'Je ziet een element aan voor een verbinding (of andersom)',tip:'Tel de hoofdletters: één atoomsoort is een element en niet-ontleedbaar. Co is kobalt, CO is koolstofmonoxide.'},
 },
 leerdoelen:[
  {id:'reactie',t:'Je kunt beschrijven dat bij een chemische reactie de beginstoffen verdwijnen en er nieuwe stoffen ontstaan.',lab:LAB},
  {id:'verschijnsel',t:'Je kunt reactieverschijnselen benoemen.',lab:LAB},
  {id:'ontlverbr',t:'Je kunt aan een reactieschema zien of het een ontleding of een verbranding is, en weet dat een verbranding zuurstof nodig heeft.',lab:LAB},
  {id:'organisch',t:'Je kunt het reactieschema van de ontleding van een organische stof noteren.',lab:LAB},
  {id:'lyse',t:'Je kunt thermolyse, fotolyse en elektrolyse noemen, de soort energie aangeven en voorbeelden geven.',lab:LAB},
  {id:'ontleedbaar',t:'Je kunt zuivere stoffen indelen in ontleedbare en niet-ontleedbare stoffen, ook aan de hand van de formule.',lab:LAB},
  {id:'dynamiet',t:'Je kunt de werkzame stof in dynamiet noemen en uitleggen waarom nitroglycerine een grote explosieve kracht heeft.',lab:LAB},
  {id:'waterstof',t:'Je kunt uitleggen hoe je op een duurzame manier waterstof kunt produceren.',lab:LAB},
  {id:'aluminium',t:'Je kunt uitleggen hoe bauxiet wordt omgezet in aluminium.',lab:LAB},
  {id:'producten',t:'Je kunt aan de formule van een brandstof voorspellen welke verbrandingsproducten ontstaan.',lab:LAB},
  {id:'aantonengas',t:'Je kunt zuurstof en waterstof aantonen met aantoningsreacties.',lab:LAB},
  {id:'reagens',t:'Je kunt koolstofdioxide en water aantonen met een reagens.',lab:LAB},
 ],
 vragen:[
 /* ---------- reactie ---------- */
 {id:'on01',rtti:'R',ld:'reactie',type:'mc',q:'Wat gebeurt er bij een chemische reactie?',opts:['De beginstoffen verdwijnen en er ontstaan nieuwe stoffen.','Een stof verandert van fase.','Een stof lost op.','Twee stoffen worden gemengd.'],a:0,uitleg:'Nieuwe stoffen hebben andere stofeigenschappen.'},
 {id:'on02',rtti:'T1',ld:'reactie',type:'mm',q:'Bij welke veranderingen treedt een chemische reactie op? Kies alle goede antwoorden.',opts:['Brood brandt aan in de rooster.','Hout verbrandt in een kampvuur.','IJs smelt in de zon.','Suiker lost op in thee.'],a:[0,1],uitleg:'Smelten en oplossen zijn geen reacties: er ontstaat geen nieuwe stof.'},
 {id:'on03',rtti:'R',ld:'reactie',type:'mc',q:'Je verhit hout in een reageerbuis. Er blijft een zwarte stof over. Welke stof is dat?',opts:['koolstof','hout','as van zuurstof','water'],a:0,uitleg:'Het hout is ontleed in onder andere koolstof.'},
 {id:'on04',rtti:'T1',ld:'reactie',type:'mc',q:'Water koken in een pan. Waarom is dat geen chemische reactie?',opts:['Waterdamp is nog steeds water: er ontstaat geen nieuwe stof.','Omdat er warmte nodig is.','Omdat er gas ontstaat.','Omdat water een element is.'],a:0,uitleg:'Koken is een faseovergang.'},

 /* ---------- verschijnsel ---------- */
 {id:'on05',rtti:'R',ld:'verschijnsel',type:'mm',q:'Welke zijn reactieverschijnselen? Kies alle goede antwoorden.',opts:['verandering van kleur','licht','rook','de stof wordt zwaarder'],a:[0,1,2],uitleg:'Voorbeelden van reactieverschijnselen: verandering van kleur, geur of smaak, warmte, rook, vlammen en licht.'},
 {id:'on07',rtti:'T1',ld:'verschijnsel',type:'mc',q:'Een gegrilde paprika wordt zwart en smaakt bitter. Welke reactieverschijnselen zie of proef je?',opts:['verandering van kleur en smaak','licht en vlammen','alleen warmte','geen, het is geen reactie'],a:0,uitleg:'Kleur en smaak veranderen omdat er nieuwe stoffen ontstaan.'},
 {id:'on08',rtti:'T1',ld:'verschijnsel',type:'mc',q:'Welke reactieverschijnselen zie je bij een brandende kaars?',opts:['vlammen, licht en warmte','alleen geur','verandering van smaak','geen'],a:0,uitleg:'Bij een verbranding komt energie vrij als licht en warmte.'},

 /* ---------- ontlverbr ---------- */
 {id:'on09',rtti:'R',ld:'ontlverbr',type:'mc',q:'Welke stof is nodig bij elke verbranding?',opts:['zuurstof','stikstof','koolstofdioxide','water'],a:0,uitleg:'Bij een verbranding reageert een brandstof met zuurstof.'},
 {id:'on10',rtti:'T1',ld:'ontlverbr',type:'mc',q:'methaan(g) + zuurstof(g) → koolstofdioxide(g) + water(g). Welke soort reactie is dit?',opts:['een verbranding','een ontleding','een faseovergang','een oplosreactie'],a:0,ftag:'zuurstof',uitleg:'Er staat zuurstof voor de pijl.'},
 {id:'on11',rtti:'T1',ld:'ontlverbr',type:'mc',q:'2 HgO(s) → 2 Hg(l) + O₂(g). Welke soort reactie is dit?',opts:['een ontleding','een verbranding','een faseovergang','een neerslagreactie'],a:0,ftag:'zuurstof',uitleg:'Eén beginstof valt uiteen in twee producten. Zuurstof staat hier ná de pijl.'},
 {id:'on12',rtti:'R',ld:'ontlverbr',type:'jo',q:'Juist of onjuist?',rij:[['Een ontleding stopt als je stopt met verwarmen.',true],['Een verbranding gaat door zolang er brandstof en zuurstof is.',true],['Bij een ontleding is zuurstof nodig.',false]],uitleg:'Een ontleding houd je op gang met energie; een verbranding levert zelf energie.'},

 /* ---------- organisch ---------- */
 {id:'on13',rtti:'R',ld:'organisch',type:'mc',q:'Welk reactieschema hoort bij het ontleden van een organische stof?',opts:['organische stof(s) → koolstof(s) + water(l) + witte rook','organische stof(s) + zuurstof(g) → koolstofdioxide(g) + water(g)','organische stof(s) → koolstofdioxide(g)','organische stof(s) → zuurstof(g) + water(l)'],a:0,uitleg:'Er ontstaan koolstof, water en witte rook. Rook is een mengsel van vaste deeltjes en gas: daarom staat er geen toestand achter.'},
 {id:'on14',rtti:'R',ld:'organisch',type:'mm',q:'Welke stoffen zijn organische stoffen? Kies alle goede antwoorden.',opts:['hout','papier','brood','koper'],a:[0,1,2],uitleg:'Organische stoffen geven bij ontleden koolstof, water en witte rook.'},
 {id:'on15',rtti:'T1',ld:'organisch',type:'mc',q:'Hoe kun je nagaan of een stof een organische stof is?',opts:['Verhit hem in een reageerbuis: er ontstaan koolstof, water en witte rook.','Kijk of hij oplost in water.','Kijk of hij stroom geleidt.','Ruik eraan.'],a:0,uitleg:'Dat is het kenmerk van een organische stof.'},
 {id:'on16',rtti:'T2',ld:'organisch',type:'mc',q:'Een boterham wordt in de rooster te lang verhit en kleurt zwart. “Hij is verbrand”, zegt je broer. Klopt dat?',opts:['Nee, het is een ontleding door warmte: er waren geen vlammen.','Ja, alles wat zwart wordt is verbrand.','Ja, want er ontstaat warmte.','Nee, het is een faseovergang.'],a:0,uitleg:'Aanbranden is ontleden door warmte: er ontstaat koolstof.'},

 /* ---------- lyse ---------- */
 {id:'on17',rtti:'R',ld:'lyse',type:'mc',q:'Hoe heet ontleden met licht?',opts:['fotolyse','thermolyse','elektrolyse','verbranding'],a:0,uitleg:'Foto = licht. Thermo = warmte. Elektro = stroom.'},
 {id:'on18',rtti:'R',ld:'lyse',type:'mc',q:'2 AgCl(s) → 2 Ag(s) + Cl₂(g). Fotopapier wordt donker als er licht op valt. Welke soort ontleding is dit?',opts:['fotolyse','thermolyse','elektrolyse','geen ontleding'],a:0,uitleg:'Licht levert de energie.'},
 {id:'on19',rtti:'R',ld:'lyse',type:'mc',q:'Welke stoffen ontstaan bij de elektrolyse van water?',opts:['waterstof en zuurstof','koolstof en water','waterstof en koolstofdioxide','alleen zuurstof'],a:0,uitleg:'2 H₂O(l) → 2 H₂(g) + O₂(g).'},
 {id:'on20',rtti:'T1',ld:'lyse',type:'mc',q:'Je verhit suiker en er ontstaan koolstof, water en een brandbare walm. Welke soort ontleding en welke energie?',opts:['thermolyse, warmte','fotolyse, licht','elektrolyse, stroom','verbranding, zuurstof'],a:0,uitleg:'Ontleden door verwarmen heet thermolyse.'},

 /* ---------- ontleedbaar ---------- */
 {id:'on21',rtti:'R',ld:'ontleedbaar',type:'mc',q:'Welke groep stoffen is niet-ontleedbaar?',opts:['elementen','verbindingen','mengsels','oplossingen'],a:0,uitleg:'Alle elementen zijn niet-ontleedbaar; alle verbindingen zijn ontleedbaar.'},
 {id:'on22',rtti:'T1',ld:'ontleedbaar',type:'mm',q:'Welke stoffen zijn ontleedbaar? Kies alle goede antwoorden.',opts:['CO','NaCl','H₂O','Co','S'],a:[0,1,2],ftag:'element',uitleg:'CO, NaCl en H₂O bevatten twee atoomsoorten. Co (kobalt) en S (zwavel) zijn elementen.'},
 {id:'on23',rtti:'T1',ld:'ontleedbaar',type:'mc',q:'Is O₂ een ontleedbare stof?',opts:['Nee, het bevat maar één atoomsoort: het is een element.','Ja, het bestaat uit twee atomen.','Ja, alle gassen zijn ontleedbaar.','Nee, het is een mengsel.'],a:0,ftag:'element',uitleg:'Twee atomen van dezelfde soort: nog steeds een element.'},
 {id:'on24',rtti:'T2',ld:'ontleedbaar',type:'mc',q:'Kaliumchloraat (KClO₃) ontleedt bij verhitten. Wat zegt dat over de stof?',opts:['Het is een verbinding.','Het is een element.','Het is een mengsel.','Het is een metaal.'],a:0,uitleg:'Alleen verbindingen kun je ontleden. KClO₃ bevat drie atoomsoorten.'},

 /* ---------- dynamiet ---------- */
 {id:'on25',rtti:'R',ld:'dynamiet',type:'mc',q:'Wat is de werkzame stof in dynamiet?',opts:['nitroglycerine','buskruit','waterstof','methaan'],a:0,uitleg:'Nitroglycerine, C₃H₅N₃O₉.'},
 {id:'on26',rtti:'R',ld:'dynamiet',type:'mc',q:'4 C₃H₅N₃O₉(l) → 12 CO₂(g) + 10 H₂O(g) + 6 N₂(g) + O₂(g). Waarom is de explosieve kracht zo groot?',opts:['Uit een beetje vloeistof ontstaat heel snel veel gas met een veel groter volume.','Er ontstaat veel vaste stof.','Er is veel zuurstof uit de lucht nodig.','Nitroglycerine is heel zwaar.'],a:0,uitleg:'Alle producten zijn gassen; gassen nemen veel meer ruimte in.'},
 {id:'on27',rtti:'R',ld:'dynamiet',type:'mc',q:'Hoe maakte Alfred Nobel nitroglycerine veiliger om te vervoeren?',opts:['Hij liet het opzuigen door een stof met veel kleine gaatjes.','Hij verdunde het met water.','Hij verbrandde het eerst.','Hij koelde het tot het vast werd.'],a:0,uitleg:'Dat mengsel noemde hij dynamiet.'},

 /* ---------- waterstof ---------- */
 {id:'on28',rtti:'R',ld:'waterstof',type:'mc',q:'Hoe kun je waterstof maken uit water?',opts:['met elektrolyse','met fotolyse van zilverchloride','door water te verbranden','door water te koken'],a:0,uitleg:'2 H₂O(l) → 2 H₂(g) + O₂(g).'},
 {id:'on29',rtti:'R',ld:'waterstof',type:'mc',q:'Wanneer heet waterstof ‘groene waterstof’?',opts:['Als de stroom voor de elektrolyse duurzaam is opgewekt, bijvoorbeeld met wind.','Als het gas groen is.','Als het uit aardgas komt.','Als er planten bij nodig zijn.'],a:0,uitleg:'Duurzame stroom geeft geen CO₂-uitstoot.'},
 {id:'on30',rtti:'T1',ld:'waterstof',type:'mm',q:'Wat zijn voor- en nadelen van waterstof als brandstof? Kies alle juiste beweringen.',opts:['Bij verbranden ontstaat alleen waterdamp.','Water is in overvloed aanwezig.','De elektrolyse kost veel elektrische energie.','Bij verbranden ontstaat veel koolstofdioxide.'],a:[0,1,2],uitleg:'Waterstof bevat geen koolstof, dus er ontstaat geen CO₂.'},

 /* ---------- aluminium ---------- */
 {id:'on31',rtti:'R',ld:'aluminium',type:'mc',q:'Wat is de grondstof voor aluminium?',opts:['bauxiet','ijzererts','aardolie','kalksteen'],a:0,uitleg:'Bauxiet bestaat voor een groot deel uit aluminiumoxide.'},
 {id:'on32',rtti:'R',ld:'aluminium',type:'mc',q:'Welke volgorde klopt?',opts:['bauxiet → roest eruit → smelten → elektrolyse → aluminium','bauxiet → elektrolyse → smelten → aluminium','bauxiet → verbranden → aluminium','aluminiumoxide → fotolyse → aluminium'],a:0,vast:1,uitleg:'Het gesmolten aluminiumoxide wordt ontleed met stroom.'},
 {id:'on33',rtti:'T1',ld:'aluminium',type:'mc',q:'Welke vergelijking hoort bij het ontleden van aluminiumoxide?',opts:['2 Al₂O₃(l) → 4 Al(l) + 3 O₂(g)','Al₂O₃(l) → 2 Al(l) + O₂(g)','Al₂O₃(l) + O₂(g) → 2 Al(l)','2 Al₂O₃(l) → 2 Al(l) + 3 O₂(g)'],a:0,uitleg:'Links 4 Al en 6 O, rechts ook.'},

 /* ---------- producten ---------- */
 {id:'on34',rtti:'T1',ld:'producten',type:'mc',q:'Welke stoffen ontstaan bij de volledige verbranding van propaan, C₃H₈?',opts:['koolstofdioxide en water','alleen water','koolstofdioxide en zwaveldioxide','koolstof en waterstof'],a:0,uitleg:'C → CO₂ en H → H₂O.'},
 {id:'on35',rtti:'R',ld:'producten',type:'mc',q:'Welk verbrandingsproduct ontstaat bij het verbranden van zwavel, S?',opts:['zwaveldioxide','water','koolstofdioxide','zwavelwaterstof'],a:0,uitleg:'S → SO₂.'},
 {id:'on36',rtti:'T1',ld:'producten',type:'mc',q:'Ethanol heeft de formule C₂H₆O. Welke verbrandingsproducten ontstaan?',opts:['koolstofdioxide en water','koolstofdioxide, water en zuurstof','alleen koolstofdioxide','water en zwaveldioxide'],a:0,uitleg:'De O in de brandstof geeft geen extra product.'},
 {id:'on37',rtti:'T1',ld:'producten',type:'mc',q:'Waterstofsulfide, H₂S, verbrandt. Welke stoffen ontstaan?',opts:['water en zwaveldioxide','koolstofdioxide en water','alleen water','zwavel en waterstof'],a:0,uitleg:'H → H₂O en S → SO₂.'},

 /* ---------- aantonengas ---------- */
 {id:'on38',rtti:'R',ld:'aantonengas',type:'mc',q:'Hoe toon je zuurstof aan?',opts:['Een gloeiende houtspaander gaat feller gloeien.','Helder kalkwater wordt troebel.','Wit kopersulfaat wordt blauw.','Je hoort een plofje.'],a:0,uitleg:'Zuurstof is nodig voor een verbranding; de spaander gloeit feller.'},
 {id:'on39',rtti:'R',ld:'aantonengas',type:'mc',q:'Je houdt een brandende lucifer bij een buis met gas en hoort ‘plop’. Welk gas zat erin?',opts:['waterstof','zuurstof','koolstofdioxide','stikstof'],a:0,uitleg:'Waterstof verbrandt snel met een plofje.'},
 {id:'on40',rtti:'T2',ld:'aantonengas',type:'mc',q:'Een gloeiende houtspaander dooft in een buis met een onbekend gas. Wat weet je dan zeker?',opts:['Er zit (bijna) geen zuurstof in.','Het is waterstof.','Het is koolstofdioxide.','Het is lucht.'],a:0,uitleg:'Doven zegt alleen dat er weinig zuurstof is; het kan stikstof of koolstofdioxide zijn.'},

 /* ---------- reagens ---------- */
 {id:'on41',rtti:'R',ld:'reagens',type:'mc',q:'Met welk reagens toon je koolstofdioxide aan?',opts:['helder kalkwater','wit kopersulfaat','een gloeiende houtspaander','fenolftaleïne'],a:0,uitleg:'Helder kalkwater wordt troebel door koolstofdioxide.'},
 {id:'on42',rtti:'R',ld:'reagens',type:'mc',q:'Wit kopersulfaat wordt blauw. Welke stof is aangetoond?',opts:['water','koolstofdioxide','zuurstof','benzine'],a:0,uitleg:'Alleen water kleurt wit kopersulfaat blauw.'},
 {id:'on43',rtti:'R',ld:'reagens',type:'mc',q:'Wat betekent het dat een reagens ‘specifiek’ is?',opts:['Het reageert maar met één stof.','Het reageert met alle stoffen.','Het is altijd een vloeistof.','Het verandert nooit van kleur.'],a:0,uitleg:'Zo weet je zeker welke stof je hebt aangetoond.'},
 {id:'on44',rtti:'T1',ld:'reagens',type:'mc',q:'Je wilt aantonen dat bij de verbranding van aardgas koolstofdioxide én water ontstaan. Welke reagentia gebruik je?',opts:['helder kalkwater en wit kopersulfaat','een gloeiende houtspaander en een lucifer','alleen kalkwater','alleen kopersulfaat'],a:0,uitleg:'Kalkwater voor CO₂, wit kopersulfaat voor water.'},
 {id:'bij1',rtti:"T1",ld:"reactie",type:"mc",q:"Welke gebeurtenis is een chemische reactie?",opts:["Een appel wordt bruin.", "Een ijsje smelt.", "Suiker lost op in thee.", "Een plank wordt gezaagd."],a:0,uitleg:"De bruine stof is een nieuwe stof. Bij de andere drie blijven de stoffen hetzelfde."},
 {id:'bij2',rtti:"T1",ld:"verschijnsel",type:"mc",q:"Je doet een bruistablet in water. Welk reactieverschijnsel zie je?",opts:["Er ontstaat een gas.", "Er ontstaan vlammen.", "Er ontstaat rook.", "Het water bevriest."],a:0,uitleg:"De belletjes zijn koolstofdioxide."},
 {id:'bij3',rtti:"T2",ld:"verschijnsel",type:"mc",q:"Water wordt warm als je het op het gas zet. Is dat een reactieverschijnsel van het water?",opts:["Nee, want de warmte komt van de vlam.", "Ja, want er komt warmte vrij uit het water.", "Ja, want water verandert in een nieuwe stof.", "Nee, want water kan niet warm worden."],a:0,uitleg:"Bij een reactieverschijnsel komt de warmte uit de reactie zelf."},
 {id:'bij4',rtti:"T1",ld:"ontlverbr",type:"mc",q:"Hoe herken je een ontledingsreactie aan het reactieschema?",opts:["Er is één beginstof.", "Er is altijd zuurstof voor de pijl.", "Er is één reactieproduct.", "Er zijn minstens drie beginstoffen."],a:0,uitleg:"Uit één beginstof ontstaan twee of meer nieuwe stoffen."},
 {id:'bij5',rtti:"T2",ld:"organisch",type:"mc",q:"Je verhit een witte stof zonder zuurstof. De stof wordt zwart. Welke conclusie past?",opts:["Er is koolstof ontstaan, dus de stof is waarschijnlijk organisch.", "Er is roet uit de lucht gekomen.", "De stof was altijd al koolstof.", "De stof is een metaal."],a:0,uitleg:"Organische stoffen bevatten koolstof."},
 {id:'bij6',rtti:"R",ld:"lyse",type:"koppel",q:"Koppel de ontleding aan wat je ervoor gebruikt.",paren:[["thermolyse", "warmte"], ["elektrolyse", "elektrische stroom"], ["fotolyse", "licht"]],p:2,uitleg:"Lyse betekent losmaken."},
 {id:'bij7',rtti:"T1",ld:"ontleedbaar",type:"mc",q:"Welke stof is niet-ontleedbaar?",opts:["Cu", "H₂O", "CO₂", "NaCl"],a:0,uitleg:"In Cu zit maar één atoomsoort. De andere zijn verbindingen."},
 {id:'bij8',rtti:"R",ld:"dynamiet",type:"mc",q:"Waarom is de ontleding van nitroglycerine zo krachtig?",opts:["Er ontstaat in heel korte tijd veel heet gas.", "Er ontstaat veel vaste stof.", "De stof neemt warmte op uit de lucht.", "De stof verdampt langzaam."],a:0,uitleg:"Het gas heeft veel meer ruimte nodig dan de vloeistof."},
 {id:'bij9',rtti:"T2",ld:"dynamiet",type:"mc",q:"Bij de ontleding van nitroglycerine is geen zuurstof uit de lucht nodig. Waarom is dat handig in een mijn?",opts:["De stof werkt ook in een dicht boorgat.", "Er komt dan geen warmte vrij.", "Er ontstaat dan geen gas.", "De mijnwerkers kunnen er vlakbij blijven staan."],a:0,uitleg:"De zuurstof zit al in het molecuul: C₃H₅N₃O₉."},
 {id:'bij10',rtti:"T1",ld:"waterstof",type:"mc",q:"Wat ontstaat er als waterstof verbrandt?",opts:["water", "koolstofdioxide", "zuurstof", "stikstof"],a:0,uitleg:"2 H₂ + O₂ → 2 H₂O."},
 {id:'bij11',rtti:"T2",ld:"waterstof",type:"mc",q:"Waterstof wordt gemaakt uit aardgas. Waarom heet dit grijze waterstof?",opts:["Er komt bij het maken koolstofdioxide vrij.", "Het gas heeft een grijze kleur.", "Het gas brandt niet.", "Er zit roet in het gas."],a:0,uitleg:"Waterstof is altijd kleurloos. De naam zegt hoe het gemaakt is."},
 {id:'bij12',rtti:"T1",ld:"aluminium",type:"getal",q:"2 Al₂O₃ → 4 Al + … O₂. Welk getal hoort op de puntjes?",a:3,tol:3e-06,eenheid:"",fouten:[[6, "In één O₂ zitten 2 O-atomen."]],uitleg:"Links staan 2 × 3 = 6 O-atomen. 6 : 2 = 3 O₂."},
 {id:'bij13',rtti:"R",ld:"aluminium",type:"mc",q:"Hoeveel energie kost recyclen van aluminium ongeveer, vergeleken met nieuw aluminium maken?",opts:["5 %", "50 %", "100 %", "200 %"],a:0,uitleg:"Smelten kost veel minder energie dan ontleden door elektrolyse."},
 {id:'bij14',rtti:"T1",ld:"producten",type:"mc",q:"Een stof bestaat alleen uit koolstof en zwavel. Welke stoffen ontstaan bij volledige verbranding?",opts:["koolstofdioxide en zwaveldioxide", "koolstofdioxide en water", "zwaveldioxide en water", "alleen koolstofdioxide"],a:0,uitleg:"Er zit geen waterstof in de stof, dus er ontstaat geen water."},
 {id:'bij15',rtti:"R",ld:"aantonengas",type:"mc",q:"Je houdt een gloeiende houtspaander in een buis met gas. De spaander gaat fel branden. Welk gas is dit?",opts:["zuurstof", "waterstof", "koolstofdioxide", "stikstof"],a:0,uitleg:"In zuivere zuurstof gaat een verbranding veel sneller."},
 {id:'bij16',rtti:"T2",ld:"aantonengas",type:"mc",q:"Je hebt drie buizen: zuurstof, waterstof en koolstofdioxide. Je houdt bij elke buis een brandende lucifer. Wat gebeurt er bij koolstofdioxide?",opts:["De lucifer dooft.", "Je hoort een plof.", "De lucifer brandt feller.", "Er ontstaat roet."],a:0,uitleg:"Koolstofdioxide brandt niet. Bij waterstof hoor je de plof."},
 {id:'bij17',rtti:"R",ld:"reagens",type:"mc",q:"Hoe ziet kalkwater eruit als er koolstofdioxide doorheen gaat?",opts:["troebel wit", "helder blauw", "rood", "zwart"],a:0,uitleg:"Er ontstaat een neerslag van calciumcarbonaat."},
 {id:'bij18',rtti:"I",ld:"ontleedbaar",type:"mc",q:"Je verhit een zuivere witte stof zonder lucht erbij. Er ontstaan twee nieuwe stoffen. Wat weet je nu zeker over de witte stof?",opts:["De stof bestaat uit minstens twee atoomsoorten.", "De stof bestaat uit precies twee atoomsoorten.", "De stof is een element.", "De stof bevat koolstof."],a:0,uitleg:"Een element kun je niet ontleden, dus het is een verbinding. Het kunnen ook drie of meer atoomsoorten zijn: suiker heeft er drie."},
 {id:'bij19',rtti:"I",ld:"reagens",type:"mc",q:"Een leerling verbrandt een stof in lucht en vangt de gassen op. Wit kopersulfaat wordt blauw. Kalkwater blijft helder. Welke brandstof kan het zijn?",opts:["waterstof, H₂", "methaan, CH₄", "koolstof, C", "ethanol, C₂H₆O"],a:0,uitleg:"Er is water ontstaan, dus de brandstof bevat H. Er is geen koolstofdioxide ontstaan, dus er zit geen C in."},
 {id:'bij20',rtti:"I",ld:"reagens",type:"mc",q:"Je wilt aantonen dat bij het verbranden van een kaars water ontstaat. Wit kopersulfaat wordt blauw als je het een dag in de open lucht laat staan. Wat moet je dus doen bij deze proef?",opts:["Ook een proef doen zonder kaars, met even veel lucht en evenveel tijd.", "De proef een dag langer laten duren.", "Kalkwater gebruiken in plaats van wit kopersulfaat.", "Een grotere kaars gebruiken, zodat er meer licht is."],a:0,uitleg:"In lucht zit al wat waterdamp. Pas als het kopersulfaat zonder kaars wit blijft, weet je dat het water van de kaars komt."},
 {id:'bij21',rtti:"I",ld:"waterstof",type:"mc",q:"Een bus rijdt op waterstof. Uit de uitlaat komt alleen waterdamp. De waterstof is gemaakt met stroom uit een kolencentrale. Wat is de beste conclusie?",opts:["De bus zorgt toch voor CO₂, maar dan bij de centrale.", "De bus is helemaal schoon, want er komt alleen water uit.", "De bus stoot CO₂ uit, want waterstof bevat koolstof.", "De bus gebruikt geen energie, want water is gratis."],a:0,uitleg:"Je moet ook kijken hoe de waterstof is gemaakt. Alleen met duurzame stroom is het groene waterstof."},
 {id:'bij22',rtti:"I",ld:"ontlverbr",type:"open",q:"Je verhit hout in een buis met een stop en een dun glazen pijpje. Er blijft houtskool over. In een open kampvuur blijft alleen een beetje as over. Leg uit waardoor dat verschil komt.",model:"In de buis is bijna geen zuurstof. Het hout ontleedt en de koolstof blijft over. In een kampvuur is genoeg zuurstof. Daar verbrandt ook de koolstof, tot koolstofdioxide.",punten:[["In de buis is bijna geen zuurstof, dus het hout ontleedt en de koolstof blijft over.", 1], ["In het kampvuur verbrandt de koolstof ook, met zuurstof uit de lucht.", 1]],p:2,uitleg:"Zo werd vroeger houtskool gemaakt: hout verhitten met zo weinig mogelijk lucht."}
 ]
});
})();
