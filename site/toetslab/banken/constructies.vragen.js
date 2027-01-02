/* Vragenbank: Bruggen en constructies (natuurkunde, vmbo-TL bovenbouw)
   Eigen vragen bij het lab Bruggen en constructies (natuurkunde/constructielab/): trek en druk, de balk die doorbuigt,
   driehoeken, belasting en zwaartekracht, materialen, gewapend beton en ontwerpen. g = 10 N/kg.
   Velden: zie banken/LEESMIJ.txt. */
(function(){
const LAB=['../natuurkunde/constructielab/#uitleg','Oefen dit bij Bruggen en constructies'];

TOETSLAB.add({
 id:'constructies', soorten:true, vak:'natuurkunde', titel:'Bruggen en constructies', jaren:[3,4], niveaus:['vmbo-gt'],
 omschrijving:'Trek en druk in bruggen en balken, waarom driehoeken stevig zijn, de invloed van de last en de keuze van materialen.',
 foutsoorten:{
  trekdruk:{t:'Je haalt trek en druk door elkaar',tip:'Trek: het onderdeel wordt uitgerekt (een kabel). Druk: het onderdeel wordt ingedrukt (een pilaar).'},
  eenheid:{t:'Je vergeet om te rekenen naar kg of kN',tip:'1 ton = 1000 kg. Fz = m · g met g = 10 N/kg. 1 kN = 1000 N.'},
 },
 leerdoelen:[
  {id:'trekdruk',t:'Je kunt bij een onderdeel van een constructie zeggen of het op trek of op druk wordt belast.',lab:LAB},
  {id:'balk',t:'Je kunt uitleggen wat er in een balk gebeurt die doorbuigt, en waarom een balk op zijn kant stijver is.',lab:LAB},
  {id:'driehoek',t:'Je kunt uitleggen waarom constructies driehoeken gebruiken.',lab:LAB},
  {id:'belasting',t:'Je kunt de zwaartekracht op een last berekenen en uitleggen wat een zwaardere of verplaatste last doet.',lab:LAB},
  {id:'materialen',t:'Je kunt de eigenschappen en het gebruik van staal, beton, hout en baksteen noemen.',lab:LAB},
  {id:'gewapend',t:'Je kunt uitleggen waarom en hoe beton gewapend wordt.',lab:LAB},
  {id:'ontwerpen',t:'Je kunt noemen waar een ontwerper op let bij het kiezen van vorm en materiaal.',lab:LAB},
 ],
 vragen:[
 /* ---------- trekdruk ---------- */
 {id:'co01',rtti:'R',ld:'trekdruk',type:'koppel',q:'Koppel het onderdeel aan de belasting.',paren:[['de kabel van een tuibrug','trek'],['de pilaar onder een dak','druk']],p:2,ftag:'trekdruk',uitleg:'Een kabel wordt uitgerekt. Een pilaar wordt ingedrukt.'},
 {id:'co02',rtti:'R',ld:'trekdruk',type:'mc',q:'Een vrachtwagen rijdt over een vakwerkbrug. Hoe wordt de bovenrand belast?',opts:['op druk','op trek','helemaal niet','afwisselend op trek en druk'],a:0,ftag:{1:'trekdruk'},uitleg:'De brug buigt door. De bovenkant wordt ingedrukt, de onderkant uitgerekt.'},
 {id:'co03',rtti:'T1',ld:'trekdruk',type:'mc',q:'Waarom is een kabel alleen geschikt voor trek?',opts:['Een kabel is slap: duw je erop, dan buigt hij gewoon opzij.','Een kabel is te zwaar voor druk.','Een kabel kan niet roesten.','Een kabel is altijd van beton.'],a:0,uitleg:'Een kabel kan alleen trekken. Voor druk heb je een stijf onderdeel nodig.'},
 {id:'co04',rtti:'T2',ld:'trekdruk',type:'mc',q:'Je denkt een staaf in een brug weg. De twee knopen gaan dan uit elkaar. Hoe werd die staaf belast?',opts:['op trek','op druk','helemaal niet','dat kun je zo niet weten'],a:0,ftag:{1:'trekdruk'},uitleg:'De staaf hield de knopen bij elkaar: hij trok. Dat is trek.'},

 /* ---------- balk ---------- */
 {id:'co05',rtti:'R',ld:'balk',type:'jo',q:'Een plank ligt op twee steunen. In het midden staat een last. Juist of onjuist?',rij:[['De bovenkant wordt ingedrukt.',true],['De onderkant wordt ingedrukt.',false],['De onderkant wordt uitgerekt.',true]],p:2,ftag:'trekdruk',uitleg:'Bovenkant: druk. Onderkant: trek.'},
 {id:'co06',rtti:'R',ld:'balk',type:'mc',q:'Hoe leg je een plank over een sloot zodat hij het minst doorbuigt?',opts:['op zijn kant','plat','schuin','dat maakt niet uit'],a:0,uitleg:'Op zijn kant is de plank hoger. Hoe hoger een balk, hoe stijver.'},
 {id:'co07',rtti:'R',ld:'balk',type:'mc',q:'Een balk wordt twee keer zo hoog. Hoeveel minder buigt hij door bij dezelfde last?',opts:['8 keer minder','2 keer minder','4 keer minder','evenveel'],a:0,uitleg:'De stijfheid groeit met de hoogte tot de derde macht: 2 × 2 × 2 = 8.'},

 /* ---------- driehoek ---------- */
 {id:'co08',rtti:'R',ld:'driehoek',type:'mc',q:'Waarom zie je in bruggen, kranen en dakspanten zoveel driehoeken?',opts:['Een driehoek kan niet van vorm veranderen zonder dat een staaf langer of korter wordt.','Driehoeken zijn mooier.','Driehoeken gebruiken meer materiaal.','Driehoeken kunnen draaien.'],a:0,uitleg:'Een vierkant met scharnieren kan scheef gaan staan. Een driehoek niet.'},
 {id:'co09',rtti:'R',ld:'driehoek',type:'mc',q:'Een rechthoekig frame van vier staven met scharnieren gaat scheef staan. Hoe maak je het stevig?',opts:['Zet er een schuine staaf (schoor) in.','Maak de staven dikker.','Zet er een extra staaf naast een andere.','Gebruik zwaardere scharnieren.'],a:0,uitleg:'Met een schoor maak je twee driehoeken.'},
 {id:'co10',rtti:'T1',ld:'driehoek',type:'getal',q:'Een vakwerkbrug heeft zes vakken. Drie vakken hebben geen schoor. Hoeveel schoren moet je minstens toevoegen om de brug stevig te maken?',a:3,tol:0,eenheid:'schoren',uitleg:'In elk vak zonder schoor één schoor: drie.'},

 /* ---------- belasting ---------- */
 {id:'co11',rtti:'T1',ld:'belasting',type:'getal',q:'Een vrachtwagen heeft een massa van 25 ton. Bereken de zwaartekracht in kN (g = 10 N/kg).',a:250,tol:0.5,eenheid:'kN',ftag:'eenheid',uitleg:'25 ton = 25 000 kg. Fz = 25 000 × 10 = 250 000 N = 250 kN.'},
 {id:'co12',rtti:'T1',ld:'belasting',type:'getal',q:'Bij een last van 100 kN is de kracht in een staaf 40 kN. Hoe groot is de kracht als de last 300 kN wordt, op dezelfde plek?',a:120,tol:0.5,eenheid:'kN',uitleg:'Drie keer zo zware last: drie keer zo grote kracht. 3 × 40 = 120 kN.'},
 {id:'co13',rtti:'R',ld:'belasting',type:'mc',q:'Waar op een brug geeft een vrachtwagen de grootste krachten in de randen?',opts:['in het midden','vlak bij een steunpunt','overal even groot','op de oprit'],a:0,uitleg:'Een last in het midden laat de brug het meest doorbuigen.'},

 /* ---------- materialen ---------- */
 {id:'co14',rtti:'R',ld:'materialen',type:'koppel',q:'Koppel het materiaal aan de beste beschrijving.',paren:[['staal','sterk op trek én druk, zwaar'],['beton','sterk op druk, zwak op trek'],['hout','licht, isoleert goed, brandbaar'],['baksteen','goed op druk, voor muren en bogen']],p:3,uitleg:'Elk materiaal heeft zijn eigen sterke kant.'},
 {id:'co15',rtti:'T1',ld:'materialen',type:'mc',q:'Welk materiaal kies je voor de kabels van een tuibrug?',opts:['staal','beton','baksteen','hout'],a:0,uitleg:'Kabels worden op trek belast. Staal is heel sterk op trek.'},
 {id:'co16',rtti:'R',ld:'materialen',type:'mc',q:'Welk materiaal heeft de kleinste dichtheid?',opts:['hout','staal','beton','baksteen'],a:0,uitleg:'Hout ongeveer 500 kg/m³, baksteen 1800, beton 2400, staal 7850.'},
 {id:'co17',rtti:'R',ld:'materialen',type:'mc',q:'Een lange, dunne staaf wordt op druk belast. Wat kan er gebeuren, ook als het materiaal sterk genoeg is?',opts:['Hij knikt: hij buigt opzij uit.','Hij wordt langer.','Hij scheurt in de lengte.','Er gebeurt nooit iets.'],a:0,uitleg:'Staven op druk moeten daarom dikker of korter zijn dan staven op trek.'},

 /* ---------- gewapend ---------- */
 {id:'co18',rtti:'R',ld:'gewapend',type:'mc',q:'Wat is gewapend beton?',opts:['Beton met stalen staven erin.','Beton met hout erin.','Extra dik beton.','Beton met een laag verf.'],a:0,uitleg:'De stalen staven heten wapening.'},
 {id:'co19',rtti:'R',ld:'gewapend',type:'mc',q:'Een betonnen balk ligt op twee steunen. Waar leg je de wapening?',opts:['onderin, waar trek is','bovenin, waar druk is','in het midden','aan de zijkanten'],a:0,ftag:{1:'trekdruk'},uitleg:'Beton kan slecht tegen trek. Het staal moet de trek onderin opnemen.'},
 {id:'co20',rtti:'R',ld:'gewapend',type:'mc',q:'Een balk van gewoon beton wordt in het midden belast. Waar scheurt hij het eerst?',opts:['aan de onderkant','aan de bovenkant','bij de steunen aan de bovenkant','nergens'],a:0,ftag:{1:'trekdruk'},uitleg:'De onderkant wordt uitgerekt. Beton is ongeveer tien keer zwakker op trek dan op druk.'},

 /* ---------- ontwerpen ---------- */
 {id:'co21',rtti:'R',ld:'ontwerpen',type:'mm',q:'Waar let een ontwerper op bij het kiezen van een materiaal? Kies alle goede antwoorden.',opts:['sterkte','prijs','brandbaarheid','de naam van de fabrikant'],a:[0,1,2],p:2,uitleg:'Ook dichtheid, uiterlijk, isolatie, duurzaamheid en milieu tellen mee.'},
 {id:'co22',rtti:'R',ld:'ontwerpen',type:'mc',q:'Wat moet een ontwerper eerst weten voordat hij een brug ontwerpt?',opts:['Welke lasten erop komen: verkeer, wind en eigen gewicht.','Welke kleur de brug krijgt.','Hoe de brug gaat heten.','Wie de brug opent.'],a:0,uitleg:'Uit de lasten volgen de krachten in elk onderdeel. Daarmee kies je vorm en materiaal.'},
 {id:'co23',rtti:'T1',ld:'ontwerpen',type:'mc',q:'Waarom rekent een ontwerper met een veel grotere last dan er normaal op komt?',opts:['Voor de veiligheid.','Om materiaal te besparen.','Omdat de zwaartekracht verandert.','Om de brug lichter te maken.'],a:0,uitleg:'Een veiligheidsmarge vangt fouten, slijtage en uitzonderlijke lasten op.'},
 {id:'co24',rtti:'T2',ld:'ontwerpen',type:'mc',q:'Waarom kiest men steeds vaker hout voor gebouwen?',opts:['Hout groeit na en legt CO₂ vast.','Hout brandt niet.','Hout is sterker dan staal.','Hout is zwaarder dan beton.'],a:0,uitleg:'Uit duurzaam beheerd bos is hout beter voor het milieu dan beton of staal.'},
 {id:'bij1',rtti:"T1",ld:"trekdruk",type:"mc",q:"Je zit op een schommel. Hoe worden de touwen belast?",opts:["op trek", "op druk", "op allebei", "niet"],a:0,uitleg:"Jouw gewicht trekt aan de touwen. Ze worden uitgerekt."},
 {id:'bij2',rtti:"R",ld:"balk",type:"mc",q:"Een plank ligt op twee steunen en buigt door onder een last. Wat gebeurt er met de onderkant van de plank?",opts:["Die wordt uitgerekt: trek.", "Die wordt ingedrukt: druk.", "Die verandert niet.", "Die wordt warmer en krimpt."],a:0,uitleg:"De bovenkant wordt juist ingedrukt. In het midden zit een laag die niet verandert."},
 {id:'bij3',rtti:"I",ld:"balk",type:"mc",q:"Waarom heeft een stalen balk vaak de vorm van de letter I?",opts:["Het meeste staal zit boven en onder. Daar zijn de trek en druk het grootst.", "Dan is de balk makkelijker te schilderen.", "Dan buigt de balk juist meer door.", "Het midden van de balk krijgt de grootste krachten."],a:0,uitleg:"In het midden zijn trek en druk klein. Daar kun je materiaal weglaten."},
 {id:'bij4',rtti:"T1",ld:"driehoek",type:"mc",q:"Je hebt vier latjes die met schroeven een vierkant vormen. Hoeveel latjes moet je minstens toevoegen om het stijf te maken?",opts:["1, als schoor van hoek naar hoek", "2, evenwijdig aan de zijden", "4, op elke zijde één", "geen, een vierkant is al stijf"],a:0,uitleg:"Eén schuine lat verdeelt het vierkant in twee driehoeken."},
 {id:'bij5',rtti:"R",ld:"driehoek",type:"jo",q:"Juist of onjuist?",rij:[["Een driehoek van drie staven verandert niet van vorm zolang de staven even lang blijven.", true], ["Een vierkant van vier staven met scharnieren is vormvast.", false], ["Een vakwerk bestaat uit driehoeken.", true]],p:2,uitleg:"Een vierkant kun je scheef duwen zonder dat een staaf langer of korter wordt."},
 {id:'bij6',rtti:"T1",ld:"belasting",type:"getal",q:"Een hijskraan tilt een betonplaat van 1800 kg. Bereken de zwaartekracht op de plaat in kN (g = 10 N/kg).",a:18,tol:0.18,eenheid:"kN",fouten:[[18000, "Dat is in N. Deel door 1000 voor kN."], [1.8, "Je vergat te vermenigvuldigen met g."]],uitleg:"Fz = 1800 × 10 = 18 000 N = 18 kN."},
 {id:'bij7',rtti:"I",ld:"belasting",type:"mc",q:"Een auto staat op een brug met twee pijlers. Hij rijdt van het midden naar de linkerpijler. Wat gebeurt er?",opts:["De kracht op de linkerpijler wordt groter en op de rechterpijler kleiner.", "De kracht op beide pijlers wordt groter.", "De kracht op de rechterpijler wordt groter.", "Er verandert niets, want de auto is even zwaar."],a:0,uitleg:"Samen dragen de pijlers steeds hetzelfde gewicht. De verdeling verandert."},
 {id:'bij8',rtti:"T1",ld:"materialen",type:"mc",q:"Waarom wordt een fundering meestal van beton gemaakt en niet van hout?",opts:["Beton kan goed tegen druk en rot niet in de natte grond.", "Beton is lichter dan hout.", "Beton kan goed tegen trek.", "Hout kan helemaal geen druk aan."],a:0,uitleg:"Hout kan wel druk aan, maar rot als het steeds nat en droog wordt."},
 {id:'bij9',rtti:"R",ld:"gewapend",type:"mc",q:"Beton en staal werken goed samen. Wat doet het staal?",opts:["Het staal vangt de trek op.", "Het staal maakt het beton lichter.", "Het staal vangt alleen de druk op.", "Het staal houdt het beton warm."],a:0,uitleg:"Beton is sterk bij druk en zwak bij trek. Staal is sterk bij trek."},
 {id:'bij10',rtti:"I",ld:"gewapend",type:"mc",q:"Een balkon steekt uit een gevel. Er staan mensen op, dus het buigt naar beneden. Waar moet de meeste wapening liggen?",opts:["bovenin, want daar ontstaat trek", "onderin, want daar ontstaat trek", "precies in het midden", "nergens, want een balkon krijgt alleen druk"],a:0,uitleg:"Bij een balkon wordt de bovenkant uitgerekt. Dat is andersom dan bij een balk op twee steunen."},
 {id:'bij11',rtti:"T2",ld:"ontwerpen",type:"mc",q:"Een ontwerper kiest voor een fietsbrug aluminium in plaats van staal. Wat is een goede reden?",opts:["Aluminium is lichter en roest niet zoals staal.", "Aluminium is zwaarder en staat dus steviger.", "Aluminium is goedkoper en sterker dan elk staal.", "Aluminium geleidt geen warmte."],a:0,uitleg:"Een lichte brug is makkelijker te plaatsen. Aluminium is wel duurder en minder stijf dan staal."},
 {id:'bij12',rtti:"I",ld:"trekdruk",type:"mc",q:"De Romeinen bouwden bruggen van losse stenen in de vorm van een boog. Een rechte brug van losse stenen stort in. Waarom blijft de boog staan?",opts:["In een boog worden de stenen tegen elkaar gedrukt.", "In een boog worden de stenen uit elkaar getrokken.", "Een boog weegt veel minder dan een rechte brug."],a:0,uitleg:"Steen kan goed tegen druk. Bij een rechte brug ontstaat onderaan trek en vallen de stenen uit elkaar."},
 {id:'bij13',rtti:"I",ld:"driehoek",type:"mc",q:"Een hek hangt links aan twee scharnieren. De rechterkant zakt omlaag. Je wilt dit tegengaan met een dunne staalkabel van hoek naar hoek. Hoe maak je die vast?",opts:["van linksboven naar rechtsonder", "van linksonder naar rechtsboven", "van linksboven naar rechtsboven"],a:0,uitleg:"Een kabel kan alleen trekken. Zakt het hek, dan worden de hoeken linksboven en rechtsonder uit elkaar getrokken. De kabel houdt dat tegen."},
 {id:'bij14',rtti:"I",ld:"gewapend",type:"mc",q:"Soms spant men de stalen kabels onder in een betonnen balk strak aan. De balk wordt daardoor onderin in elkaar gedrukt. Wat is het voordeel?",opts:["Een last moet eerst die druk opheffen voordat er trek ontstaat.", "Een last geeft dan alleen nog trek in de bovenkant.", "De balk wordt lichter, dus de last mag zwaarder zijn."],a:0,uitleg:"Beton scheurt door trek. De onderkant is al ingedrukt, dus scheurt hij pas bij een veel grotere last. Dit heet voorgespannen beton."},
 {id:'bij15',rtti:"I",ld:"ontwerpen",type:"open",q:"Iemand wil een lange brug sterker maken door alle balken veel dikker te maken. Leg uit waarom de brug dan soms toch niet meer verkeer kan dragen.",model:"Dikkere balken zijn ook zwaarder. De brug moet zijn eigen gewicht dragen. Een deel van de extra sterkte is daarvoor nodig.",punten:[["Dikkere balken maken de brug zwaarder.", 1], ["De brug moet ook zijn eigen gewicht dragen, dus blijft er minder over voor het verkeer.", 1]],p:2,uitleg:"Daarom kiest men bij lange bruggen vaak een vakwerk of kabels: sterk en toch licht."}
 ]
});
})();
