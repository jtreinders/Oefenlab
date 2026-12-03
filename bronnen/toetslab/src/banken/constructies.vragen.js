/* Vragenbank: Bruggen en constructies (natuurkunde, vmbo-TL bovenbouw)
   Eigen vragen bij het lab Bruggen en constructies (natuurkunde/constructielab/): trek en druk, de balk die doorbuigt,
   driehoeken, belasting en zwaartekracht, materialen, gewapend beton en ontwerpen. g = 10 N/kg.
   Velden: zie banken/LEESMIJ.txt. */
(function(){
const LAB=['../natuurkunde/constructielab/#uitleg','Oefen dit bij Bruggen en constructies'];

TOETSLAB.add({
 id:'constructies', vak:'natuurkunde', titel:'Bruggen en constructies', jaren:[3,4], niveaus:['vmbo-gt'],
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
 {id:'co02',rtti:'T1',ld:'trekdruk',type:'mc',q:'Een vrachtwagen rijdt over een vakwerkbrug. Hoe wordt de bovenrand belast?',opts:['op druk','op trek','helemaal niet','afwisselend op trek en druk'],a:0,ftag:{1:'trekdruk'},uitleg:'De brug buigt door. De bovenkant wordt ingedrukt, de onderkant uitgerekt.'},
 {id:'co03',rtti:'T1',ld:'trekdruk',type:'mc',q:'Waarom is een kabel alleen geschikt voor trek?',opts:['Een kabel is slap: duw je erop, dan buigt hij gewoon opzij.','Een kabel is te zwaar voor druk.','Een kabel kan niet roesten.','Een kabel is altijd van beton.'],a:0,uitleg:'Een kabel kan alleen trekken. Voor druk heb je een stijf onderdeel nodig.'},
 {id:'co04',rtti:'T2',ld:'trekdruk',type:'mc',q:'Je denkt een staaf in een brug weg. De twee knopen gaan dan uit elkaar. Hoe werd die staaf belast?',opts:['op trek','op druk','helemaal niet','dat kun je zo niet weten'],a:0,ftag:{1:'trekdruk'},uitleg:'De staaf hield de knopen bij elkaar: hij trok. Dat is trek.'},

 /* ---------- balk ---------- */
 {id:'co05',rtti:'R',ld:'balk',type:'jo',q:'Een plank ligt op twee steunen. In het midden staat een last. Juist of onjuist?',rij:[['De bovenkant wordt ingedrukt.',true],['De onderkant wordt ingedrukt.',false],['De onderkant wordt uitgerekt.',true]],p:2,ftag:'trekdruk',uitleg:'Bovenkant: druk. Onderkant: trek.'},
 {id:'co06',rtti:'T1',ld:'balk',type:'mc',q:'Hoe leg je een plank over een sloot zodat hij het minst doorbuigt?',opts:['op zijn kant','plat','schuin','dat maakt niet uit'],a:0,uitleg:'Op zijn kant is de plank hoger. Hoe hoger een balk, hoe stijver.'},
 {id:'co07',rtti:'T2',ld:'balk',type:'mc',q:'Een balk wordt twee keer zo hoog. Hoeveel minder buigt hij door bij dezelfde last?',opts:['8 keer minder','2 keer minder','4 keer minder','evenveel'],a:0,uitleg:'De stijfheid groeit met de hoogte tot de derde macht: 2 × 2 × 2 = 8.'},

 /* ---------- driehoek ---------- */
 {id:'co08',rtti:'R',ld:'driehoek',type:'mc',q:'Waarom zie je in bruggen, kranen en dakspanten zoveel driehoeken?',opts:['Een driehoek kan niet van vorm veranderen zonder dat een staaf langer of korter wordt.','Driehoeken zijn mooier.','Driehoeken gebruiken meer materiaal.','Driehoeken kunnen draaien.'],a:0,uitleg:'Een vierkant met scharnieren kan scheef gaan staan. Een driehoek niet.'},
 {id:'co09',rtti:'T1',ld:'driehoek',type:'mc',q:'Een rechthoekig frame van vier staven met scharnieren gaat scheef staan. Hoe maak je het stevig?',opts:['Zet er een schuine staaf (schoor) in.','Maak de staven dikker.','Zet er een extra staaf naast een andere.','Gebruik zwaardere scharnieren.'],a:0,uitleg:'Met een schoor maak je twee driehoeken.'},
 {id:'co10',rtti:'T1',ld:'driehoek',type:'getal',q:'Een vakwerkbrug heeft zes vakken. Drie vakken hebben geen schoor. Hoeveel schoren moet je minstens toevoegen om de brug stevig te maken?',a:3,tol:0,eenheid:'schoren',uitleg:'In elk vak zonder schoor één schoor: drie.'},

 /* ---------- belasting ---------- */
 {id:'co11',rtti:'R',ld:'belasting',type:'getal',q:'Een vrachtwagen heeft een massa van 25 ton. Bereken de zwaartekracht in kN (g = 10 N/kg).',a:250,tol:0.5,eenheid:'kN',ftag:'eenheid',uitleg:'25 ton = 25 000 kg. Fz = 25 000 × 10 = 250 000 N = 250 kN.'},
 {id:'co12',rtti:'T1',ld:'belasting',type:'getal',q:'Bij een last van 100 kN is de kracht in een staaf 40 kN. Hoe groot is de kracht als de last 300 kN wordt, op dezelfde plek?',a:120,tol:0.5,eenheid:'kN',uitleg:'Drie keer zo zware last: drie keer zo grote kracht. 3 × 40 = 120 kN.'},
 {id:'co13',rtti:'T1',ld:'belasting',type:'mc',q:'Waar op een brug geeft een vrachtwagen de grootste krachten in de randen?',opts:['in het midden','vlak bij een steunpunt','overal even groot','op de oprit'],a:0,uitleg:'Een last in het midden laat de brug het meest doorbuigen.'},

 /* ---------- materialen ---------- */
 {id:'co14',rtti:'R',ld:'materialen',type:'koppel',q:'Koppel het materiaal aan de beste beschrijving.',paren:[['staal','sterk op trek én druk, zwaar'],['beton','sterk op druk, zwak op trek'],['hout','licht, isoleert goed, brandbaar'],['baksteen','goed op druk, voor muren en bogen']],p:3,uitleg:'Elk materiaal heeft zijn eigen sterke kant.'},
 {id:'co15',rtti:'T1',ld:'materialen',type:'mc',q:'Welk materiaal kies je voor de kabels van een tuibrug?',opts:['staal','beton','baksteen','hout'],a:0,uitleg:'Kabels worden op trek belast. Staal is heel sterk op trek.'},
 {id:'co16',rtti:'T1',ld:'materialen',type:'mc',q:'Welk materiaal heeft de kleinste dichtheid?',opts:['hout','staal','beton','baksteen'],a:0,uitleg:'Hout ongeveer 500 kg/m³, baksteen 1800, beton 2400, staal 7850.'},
 {id:'co17',rtti:'T2',ld:'materialen',type:'mc',q:'Een lange, dunne staaf wordt op druk belast. Wat kan er gebeuren, ook als het materiaal sterk genoeg is?',opts:['Hij knikt: hij buigt opzij uit.','Hij wordt langer.','Hij scheurt in de lengte.','Er gebeurt nooit iets.'],a:0,uitleg:'Staven op druk moeten daarom dikker of korter zijn dan staven op trek.'},

 /* ---------- gewapend ---------- */
 {id:'co18',rtti:'R',ld:'gewapend',type:'mc',q:'Wat is gewapend beton?',opts:['Beton met stalen staven erin.','Beton met hout erin.','Extra dik beton.','Beton met een laag verf.'],a:0,uitleg:'De stalen staven heten wapening.'},
 {id:'co19',rtti:'T1',ld:'gewapend',type:'mc',q:'Een betonnen balk ligt op twee steunen. Waar leg je de wapening?',opts:['onderin, waar trek is','bovenin, waar druk is','in het midden','aan de zijkanten'],a:0,ftag:{1:'trekdruk'},uitleg:'Beton kan slecht tegen trek. Het staal moet de trek onderin opnemen.'},
 {id:'co20',rtti:'T1',ld:'gewapend',type:'mc',q:'Een balk van gewoon beton wordt in het midden belast. Waar scheurt hij het eerst?',opts:['aan de onderkant','aan de bovenkant','bij de steunen aan de bovenkant','nergens'],a:0,ftag:{1:'trekdruk'},uitleg:'De onderkant wordt uitgerekt. Beton is ongeveer tien keer zwakker op trek dan op druk.'},

 /* ---------- ontwerpen ---------- */
 {id:'co21',rtti:'R',ld:'ontwerpen',type:'mm',q:'Waar let een ontwerper op bij het kiezen van een materiaal? Kies alle goede antwoorden.',opts:['sterkte','prijs','brandbaarheid','de naam van de fabrikant'],a:[0,1,2],p:2,uitleg:'Ook dichtheid, uiterlijk, isolatie, duurzaamheid en milieu tellen mee.'},
 {id:'co22',rtti:'T1',ld:'ontwerpen',type:'mc',q:'Wat moet een ontwerper eerst weten voordat hij een brug ontwerpt?',opts:['Welke lasten erop komen: verkeer, wind en eigen gewicht.','Welke kleur de brug krijgt.','Hoe de brug gaat heten.','Wie de brug opent.'],a:0,uitleg:'Uit de lasten volgen de krachten in elk onderdeel. Daarmee kies je vorm en materiaal.'},
 {id:'co23',rtti:'T1',ld:'ontwerpen',type:'mc',q:'Waarom rekent een ontwerper met een veel grotere last dan er normaal op komt?',opts:['Voor de veiligheid.','Om materiaal te besparen.','Omdat de zwaartekracht verandert.','Om de brug lichter te maken.'],a:0,uitleg:'Een veiligheidsmarge vangt fouten, slijtage en uitzonderlijke lasten op.'},
 {id:'co24',rtti:'T2',ld:'ontwerpen',type:'mc',q:'Waarom kiest men steeds vaker hout voor gebouwen?',opts:['Hout groeit na en legt CO₂ vast.','Hout brandt niet.','Hout is sterker dan staal.','Hout is zwaarder dan beton.'],a:0,uitleg:'Uit duurzaam beheerd bos is hout beter voor het milieu dan beton of staal.'},
 ]
});
})();
