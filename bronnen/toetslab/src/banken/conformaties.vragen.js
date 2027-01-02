/* Vragenbank: Conformaties (hoger onderwijs, eerste jaar)
   Eigen vragen bij het lab Conformaties (hoger-onderwijs/conformaties/): Newman-projecties,
   torsie- en sterische spanning (waarden zoals in het lab: H↔H 4,0; H↔CH₃ 6,0; CH₃↔CH₃ 11,0;
   gauche 3,8 kJ/mol), de stoel van cyclohexaan, axiaal en equatoriaal, 1,3-diaxiale spanning
   (per interactie met één H, bijv. CH₃ 3,8 kJ/mol) en cis/trans bij twee groepen.
   Velden: zie banken/LEESMIJ.txt. */
(function(){
const LAB=['../hoger-onderwijs/conformaties/#uitleg','Oefen dit in het lab Conformaties'];

TOETSLAB.add({
 id:'conformaties', soorten:true, vak:'hoger-onderwijs', titel:'Conformaties', jaren:[6], niveaus:['vwo'],
 omschrijving:'Newman-projecties en spanning bij ethaan en butaan, de stoel van cyclohexaan, axiaal en equatoriaal, en cis/trans bij twee groepen.',
 foutsoorten:{
  diaxiaal:{t:'Je telt de 1,3-diaxiale interacties niet goed',tip:'Een axiale groep heeft twee 1,3-diaxiale interacties, met de axiale H-atomen twee plaatsen verder aan dezelfde kant.'},
 },
 leerdoelen:[
  {id:'newman',t:'Je kunt in een Newman-projectie de standen herkennen: verspringend, eclips, anti en gauche.',lab:LAB},
  {id:'spanning',t:'Je kunt de spanning van een stand uitrekenen uit de interacties.',lab:LAB},
  {id:'stoel',t:'Je kunt in de stoel van cyclohexaan axiale en equatoriale posities herkennen en zeggen wat een ringflip doet.',lab:LAB},
  {id:'eengroep',t:'Je kunt bij één groep aan de ring de stabielste stoel kiezen en het energieverschil berekenen.',lab:LAB},
  {id:'cistrans',t:'Je kunt bij twee groepen aan de ring (cis of trans) de stabielste stoel bepalen.',lab:LAB},
 ],
 vragen:[
 /* ---------- newman ---------- */
 {id:'cf01',rtti:'R',ld:'newman',type:'mc',q:'In een Newman-projectie kijk je langs een C–C-binding. Wat is de verspringende (staggered) stand?',opts:['De bindingen van het achterste C liggen precies tussen die van het voorste C (60°).','De bindingen van beide C-atomen liggen achter elkaar (0°).','De twee grootste groepen liggen achter elkaar.','De binding is gebroken.'],a:0,uitleg:'Verspringend: 60° tussen de voorste en achterste bindingen. Eclips: 0°, ze liggen achter elkaar.'},
 {id:'cf02',rtti:'R',ld:'newman',type:'koppel',q:'Butaan, kijkend langs C2–C3. Koppel de hoek tussen de twee CH₃-groepen aan de stand.',paren:[['180°','anti'],['60°','gauche'],['0°','eclips met CH₃ achter CH₃'],['120°','eclips met CH₃ achter H']],p:2,uitleg:'Anti en gauche zijn verspringend. Bij 0° en 120° staan de bindingen achter elkaar.'},
 {id:'cf03',rtti:'R',ld:'newman',type:'mc',q:'Welke stand van butaan (langs C2–C3) is het stabielst?',opts:['anti','gauche','eclips met CH₃ achter CH₃','eclips met CH₃ achter H'],a:0,uitleg:'Anti: verspringend én de twee CH₃-groepen zo ver mogelijk uit elkaar.'},
 {id:'cf04',rtti:'T1',ld:'newman',type:'mc',q:'Hoeveel graden draai je het achterste C-atoom van ethaan om van een verspringende naar de volgende verspringende stand te gaan?',opts:['120°','60°','180°','360°'],a:0,uitleg:'Elke 60° wissel je tussen verspringend en eclips. Van verspringend naar verspringend is dus 120°.'},

 /* ---------- spanning ---------- */
 {id:'cf05',rtti:'R',ld:'spanning',type:'getal',q:'Ethaan in de eclipsstand heeft drie H↔H-eclipsinteracties van 4,0 kJ/mol. Hoe groot is de spanning in kJ/mol?',a:12,tol:0.05,eenheid:'kJ/mol',uitleg:'3 × 4,0 = 12 kJ/mol. Dat is de torsiebarrière van ethaan.'},
 {id:'cf06',rtti:'R',ld:'spanning',type:'getal',q:'Butaan, eclipsstand met CH₃ achter CH₃: één CH₃↔CH₃ (11,0) en twee H↔H (4,0). Bereken de spanning in kJ/mol.',a:19,tol:0.05,eenheid:'kJ/mol',uitleg:'11,0 + 2 × 4,0 = 19 kJ/mol. Dit is de minst stabiele stand.'},
 {id:'cf07',rtti:'T1',ld:'spanning',type:'getal',q:'Butaan, eclipsstand met CH₃ achter H: twee H↔CH₃ (6,0) en één H↔H (4,0). Bereken de spanning in kJ/mol.',a:16,tol:0.05,eenheid:'kJ/mol',fouten:[[14,'Een H↔CH₃-eclips kost 6,0 kJ/mol, niet 5,0.']],uitleg:'2 × 6,0 + 4,0 = 16 kJ/mol.'},
 {id:'cf08',rtti:'R',ld:'spanning',type:'mc',q:'Waar komt de spanning in de gauche-stand van butaan vandaan?',opts:['Sterische spanning: de twee CH₃-groepen zitten dicht bij elkaar (3,8 kJ/mol).','Torsiespanning: de bindingen staan achter elkaar.','Ringspanning.','Er is geen spanning in de gauche-stand.'],a:0,uitleg:'Gauche is verspringend, dus geen torsiespanning. De CH₃-groepen staan wel op 60° en hinderen elkaar.'},

 /* ---------- stoel ---------- */
 {id:'cf09',rtti:'R',ld:'stoel',type:'mc',q:'Hoe staan de axiale bindingen in een stoel van cyclohexaan?',opts:['Evenwijdig aan de as van de ring, afwisselend omhoog en omlaag.','Allemaal in het vlak van de ring.','Allemaal omhoog.','Schuin naar buiten, ongeveer langs de ring.'],a:0,uitleg:'Axiaal: recht omhoog of omlaag, afwisselend. Equatoriaal: schuin naar buiten, rond de "evenaar".'},
 {id:'cf10',rtti:'R',ld:'stoel',type:'mc',q:'Wat gebeurt er bij een ringflip van de stoel?',opts:['Axiale groepen worden equatoriaal en andersom; boven blijft boven.','Groepen die boven staan, komen onder te staan.','Er verandert niets.','De ring wordt vlak.'],a:0,uitleg:'Een ringflip verwisselt axiaal en equatoriaal. Een groep die boven de ring staat, blijft boven.'},
 {id:'cf11',rtti:'R',ld:'stoel',type:'jo',q:'Juist of onjuist? Het gaat over de stoel van cyclohexaan.',rij:[['Elk C-atoom heeft één axiale en één equatoriale positie.',true],['De stoel heeft hoeken van bijna 109,5° en is verspringend: bijna geen spanning.',true],['In de stoel liggen alle C-atomen in één vlak.',false]],p:2,uitleg:'De stoel is geplooid. Daardoor zijn de hoeken bijna tetraëdrisch en staan alle bindingen verspringend.'},

 /* ---------- eengroep ---------- */
 {id:'cf12',rtti:'R',ld:'eengroep',type:'mc',q:'Methylcyclohexaan: in welke stoel is het molecuul het stabielst?',opts:['met CH₃ equatoriaal','met CH₃ axiaal','beide even stabiel','in de bootvorm'],a:0,uitleg:'Axiaal heeft CH₃ twee 1,3-diaxiale interacties. Equatoriaal niet.'},
 {id:'cf13',rtti:'T1',ld:'eengroep',type:'getal',q:'Een axiale CH₃ heeft 3,8 kJ/mol spanning per 1,3-diaxiale interactie met H. Hoeveel stabieler is de stoel met CH₃ equatoriaal, in kJ/mol?',a:7.6,tol:0.05,eenheid:'kJ/mol',ftag:'diaxiaal',fouten:[[3.8,'Het zijn twee 1,3-diaxiale interacties: 2 × 3,8.'],[11.4,'Het zijn er twee, niet drie.']],uitleg:'Twee interacties: ΔE = 2 × 3,8 = 7,6 kJ/mol.'},
 {id:'cf14',rtti:'T1',ld:'eengroep',type:'getal',q:'Voor tert-butyl is de spanning 11,4 kJ/mol per 1,3-diaxiale interactie. Hoe groot is het energieverschil tussen axiaal en equatoriaal in kJ/mol?',a:22.8,tol:0.05,eenheid:'kJ/mol',ftag:'diaxiaal',uitleg:'2 × 11,4 = 22,8 kJ/mol. Tert-butyl staat daardoor bijna altijd equatoriaal: het "verankert" de ring.'},
 {id:'cf15',rtti:'T1',ld:'eengroep',type:'mc',q:'Welke groep heeft de kleinste voorkeur voor equatoriaal?',opts:['F','CH₃','C(CH₃)₃','C₆H₅'],a:0,uitleg:'F is klein: 0,5 kJ/mol per interactie. Hoe groter de groep, hoe groter de 1,3-diaxiale spanning.'},
 {id:'cf16',rtti:'T2',ld:'eengroep',type:'mc',q:'Het energieverschil tussen de twee stoelen van methylcyclohexaan is 7,6 kJ/mol. Wat betekent dat bij kamertemperatuur?',opts:['De meeste moleculen (ongeveer 95%) hebben CH₃ equatoriaal.','Alle moleculen hebben CH₃ equatoriaal.','De helft van de moleculen heeft CH₃ axiaal.','De ring flipt niet meer.'],a:0,uitleg:'Met ΔE = −RT ln K vind je K ≈ 21: ongeveer 95% equatoriaal. De ring flipt wel steeds.'},

 /* ---------- cistrans ---------- */
 {id:'cf17',rtti:'T1',ld:'cistrans',type:'mc',q:'trans-1,4-dimethylcyclohexaan: welke stoel is het stabielst?',opts:['beide CH₃ equatoriaal','beide CH₃ axiaal','één axiaal en één equatoriaal','beide stoelen zijn even stabiel'],a:0,uitleg:'Bij trans-1,4 zijn beide groepen samen equatoriaal of samen axiaal. Equatoriaal-equatoriaal is het stabielst.'},
 {id:'cf18',rtti:'T1',ld:'cistrans',type:'mc',q:'cis-1,4-dimethylcyclohexaan: wat geldt voor de twee stoelen?',opts:['In beide stoelen staat één CH₃ axiaal en één equatoriaal: ze zijn even stabiel.','Eén stoel heeft beide CH₃ equatoriaal.','Eén stoel heeft beide CH₃ axiaal en is het stabielst.','Er is maar één stoel.'],a:0,uitleg:'Na een ringflip wisselen de twee groepen van plaats. Elke stoel heeft dus één axiale CH₃.'},
 {id:'cf19',rtti:'T2',ld:'cistrans',type:'mc',q:'cis-1-tert-butyl-4-methylcyclohexaan. In welke stoel zit het molecuul vrijwel altijd?',opts:['tert-butyl equatoriaal, CH₃ axiaal','CH₃ equatoriaal, tert-butyl axiaal','beide equatoriaal','beide axiaal'],a:0,uitleg:'Bij cis-1,4 staat één groep axiaal. De grootste groep, tert-butyl, gaat equatoriaal.'},
 {id:'cf20',rtti:'T1',ld:'cistrans',type:'mc',q:'Welk isomeer van 1,2-dimethylcyclohexaan kan beide CH₃-groepen equatoriaal hebben?',opts:['trans','cis','allebei','geen van beide'],a:0,uitleg:'Bij 1,2 wijzen twee equatoriale posities de ene omhoog en de andere omlaag. Dat is trans.'},
 {id:'bij1',rtti:"R",ld:"newman",type:"mc",q:"Welke hoek zit er tussen naburige bindingen van het voorste en het achterste C-atoom in een verspringende stand?",opts:["60°", "0°", "109,5°", "120°"],a:0,uitleg:"De achterste bindingen liggen precies tussen de voorste, die 120° uit elkaar staan."},
 {id:'bij2',rtti:"T2",ld:"spanning",type:"getal",q:"Propaan in de eclipsstand heeft een spanning van 14,0 kJ/mol. Twee H↔H-interacties kosten elk 4,0 kJ/mol. Hoeveel kost de CH₃↔H-interactie?",reken:true,a:6,tol:0.06,eenheid:"kJ/mol",uitleg:"14,0 − 2 · 4,0 = 6,0 kJ/mol."},
 {id:'bij3',rtti:"R",ld:"stoel",type:"mc",q:"Wat gebeurt er met een equatoriale groep bij een ringflip?",opts:["Die wordt axiaal.", "Die blijft equatoriaal.", "Die laat los van de ring.", "Die gaat van boven naar onder de ring."],a:0,uitleg:"Axiaal en equatoriaal wisselen. Een groep die omhoog wijst, blijft omhoog wijzen."},
 {id:'bij4',rtti:"R",ld:"stoel",type:"mc",q:"Waarom zit een grote groep liever equatoriaal?",opts:["Axiaal botst hij met de axiale H-atomen op C3 en C5.", "Equatoriaal is de binding korter.", "Axiaal is de ring vlak.", "Equatoriaal vormt hij waterstofbruggen."],a:0,uitleg:"Die botsingen heten 1,3-diaxiale interacties. Ze kosten energie."},
 {id:'bij5',rtti:"R",ld:"cistrans",type:"mc",q:"cis-1,3-dimethylcyclohexaan: welke stoel is het stabielst?",opts:["die met beide CH₃-groepen equatoriaal", "die met beide CH₃-groepen axiaal", "die met één axiaal en één equatoriaal", "beide stoelen zijn even stabiel"],a:0,uitleg:"Bij 1,3 geeft cis twee gelijke standen: allebei equatoriaal of allebei axiaal. Equatoriaal is gunstiger."},
 {id:'bij6',rtti:"I",ld:"newman",type:"mc",q:"Je verwarmt butaangas. Wat gebeurt er met het deel van de moleculen in de gauche-stand?",opts:["Dat wordt groter.", "Dat wordt kleiner.", "Dat blijft gelijk."],a:0,uitleg:"Bij een hogere temperatuur telt het energieverschil van 3,8 kJ/mol minder zwaar. Er zijn twee gauche-standen en één anti-stand, dus het deel gauche groeit."},
 {id:'bij7',rtti:"I",ld:"newman",type:"mc",q:"Ethaan-1,2-diol, HOCH₂–CH₂OH, zit als gas vooral in de gauche-stand en niet in de anti-stand. Wat is de beste verklaring?",opts:["Er kan een waterstofbrug tussen de OH-groepen komen.", "De OH-groepen zijn groter dan CH₃-groepen.", "In de anti-stand staan de bindingen verduisterd."],a:0,uitleg:"In de gauche-stand zijn de OH-groepen dicht genoeg bij elkaar voor een waterstofbrug. Dat levert meer op dan de gauche-stand kost."},
 {id:'bij8',rtti:"I",ld:"cistrans",type:"mc",q:"Bij een E2-eliminatie moeten H en Br allebei axiaal staan. Welke stof reageert het snelst?",opts:["cis-1-broom-4-tert-butylcyclohexaan", "trans-1-broom-4-tert-butylcyclohexaan", "beide reageren even snel"],a:0,uitleg:"Tert-butyl staat vast op een equatoriale plek. Bij cis-1,4 is de andere groep dan axiaal. Br staat dus al goed."},
 {id:'bij9',rtti:"I",ld:"spanning",type:"mc",q:"Cyclopropaan heeft meer spanning dan je uit de kleine hoeken alleen verwacht. Waar komt de rest vandaan?",opts:["De H-atomen staan altijd verduisterd.", "De H-atomen staan altijd in de anti-stand.", "De ring klapt te snel om."],a:0,uitleg:"Drie punten liggen altijd in één vlak. De ring kan dus niet buigen, zoals cyclohexaan dat wel doet. Alle buren staan daardoor achter elkaar."},
 {id:'bij10',rtti:"I",ld:"newman",type:"mc",q:"In vast polyetheen liggen de ketens in de anti-stand. In gesmolten polyetheen komt ook gauche veel voor. Wat gebeurt er met de afstand tussen de twee uiteinden van een keten bij het smelten?",opts:["Die wordt veel kleiner.", "Die wordt veel groter.", "Die blijft precies gelijk."],a:0,uitleg:"Elke gauche-stand geeft een knik. De rechte zigzag wordt een kluwen, terwijl de bindingen even lang blijven."},
 {id:'bij11',rtti:"I",ld:"cistrans",type:"mc",q:"trans-1,3-di-tert-butylcyclohexaan zit niet in de gewone stoel, maar in een gedraaide boot. Wat is de beste verklaring?",opts:["In elke stoel zou één tert-butylgroep axiaal staan.", "In elke stoel zouden beide tert-butylgroepen axiaal staan.", "In een boot staan alle bindingen verspringend."],a:0,uitleg:"Bij trans-1,3 is de ene groep altijd axiaal en de andere equatoriaal. Een axiale tert-butylgroep kost ongeveer 23 kJ/mol. De gedraaide boot kost dan minder."}
 ]
});
})();
