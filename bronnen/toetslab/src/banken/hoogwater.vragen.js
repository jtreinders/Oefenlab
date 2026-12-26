/* Vragenbank: Hoogwater (aardrijkskunde, onderbouw)
   Eigen vragen bij het lab Hoogwater. Velden: zie banken/LEESMIJ.txt.
   Geen hoofdstuknummers en geen tekst uit een methode. */
(function(){
const LAB=['../aardrijkskunde/hoogwater/index.html',"Oefen dit in Hoogwater"];

TOETSLAB.add({
 id:'hoogwater', vak:'aardrijkskunde', titel:"Hoogwater", jaren:[1,2], niveaus:['vmbo-gt','havo'],
 omschrijving:"Hoe een rivier reageert op regen, wat een overstroming doet en wat helpt.",
 leerdoelen:[
  {id:'afvoer',t:"Je kunt uitleggen hoe bodem, bos en bebouwing de afvoer van een rivier veranderen.",lab:LAB},
  {id:'gevolgen',t:"Je kunt oorzaken en directe en indirecte gevolgen van een overstroming onderscheiden.",lab:LAB},
  {id:'maatregelen',t:"Je kunt maatregelen indelen in vasthouden, bergen en afvoeren en het effect uitleggen.",lab:LAB},
  {id:'kust',t:"Je kunt uitleggen hoe Nederland de kust en het lage land beschermt.",lab:LAB},
 ],
 vragen:[
 /* ---------- afvoer ---------- */
 {id:'hw01',rtti:'R',ld:'afvoer',type:'mc',q:"Wat is een stroomgebied?",opts:["het hele gebied waarvan het water naar één rivier gaat", "het deel van de rivier met de sterkste stroming", "het land tussen twee dijken", "de plek waar een rivier begint"],a:0,ftag:'begrip',uitleg:"Alle regen in het stroomgebied kan in dezelfde rivier terechtkomen."},
 {id:'hw02',rtti:'T1',ld:'afvoer',type:'mc',q:"In een stroomgebied is veel bos gekapt. Er valt dezelfde bui als vroeger. Wat verandert er in de rivier?",opts:["De piek is hoger en komt eerder.", "De piek is lager en komt later.", "Er verandert niets, want de bui is gelijk.", "De rivier valt droog."],a:0,ftag:'redenering',uitleg:"Zonder bos zakt er minder water in de bodem. Meer water stroomt snel naar de rivier."},
 {id:'hw03',rtti:'T1',ld:'afvoer',type:'jo',q:"Juist of onjuist?",rij:[["Door asfalt zakt bijna geen regenwater in de grond.", true], ["Een natte bodem kan meer water opnemen dan een droge.", false], ["De rivier kan nog stijgen als de regen al is gestopt.", true], ["De piek is de laagste afvoer van een jaar.", false]],p:2,ftag:'redenering',uitleg:"Water uit verre hoeken van het gebied komt later aan. De piek is de hoogste afvoer."},
 {id:'hw04',rtti:'T2',ld:'afvoer',type:'mc',q:"Na een bui stijgt beek A binnen twee uur en beek B pas na een dag. De buien waren gelijk. Wat past het best?",opts:["A ligt in een stad en B in een bos.", "A ligt in een bos en B in een stad.", "A is langer dan B.", "B ligt dichter bij zee."],a:0,ftag:'aflezen',uitleg:"Steen voert water snel af. Een bosbodem houdt het vast."},
 /* ---------- gevolgen ---------- */
 {id:'hw05',rtti:'T1',ld:'gevolgen',type:'koppel',q:"Direct of indirect gevolg? Koppel.",paren:[["Het water staat een meter hoog in de woonkamer.", "direct gevolg"], ["Een winkel is na een jaar failliet.", "indirect gevolg"], ["Het heeft twee dagen extreem geregend.", "geen gevolg, maar oorzaak"]],p:3,ftag:'verwisseling',uitleg:"Direct zie je meteen. Indirect komt later en volgt uit de schade."},
 {id:'hw06',rtti:'T1',ld:'gevolgen',type:'mc',q:"Risico bestaat uit kans en gevolg. Waar is het risico van een overstroming het grootst?",opts:["in een laag gebied met veel inwoners langs een rivier", "in een laag gebied waar niemand woont", "op een hoge heuvel met veel inwoners", "in een woestijn zonder rivier"],a:0,ftag:'redenering',uitleg:"De kans is groot door de lage ligging en het gevolg is groot door de vele inwoners."},
 {id:'hw07',rtti:'T2',ld:'gevolgen',type:'mm',ctx:"Een dorp aan een rivier is overstroomd.",q:"Welke gevolgen zijn indirect? Kies alle goede antwoorden.",opts:["Mensen worden weken later ziek van vuil water.", "Een brug spoelt weg.", "Er komen een jaar lang minder toeristen.", "Auto’s drijven door de straat."],a:[0, 2],p:2,ftag:'verwisseling',uitleg:"Een weggespoelde brug en drijvende auto’s zijn meteen te zien: direct."},
 /* ---------- maatregelen ---------- */
 {id:'hw08',rtti:'R',ld:'maatregelen',type:'volgorde',q:"Zet in de volgorde waarin je water het beste kunt aanpakken.",items:["vasthouden waar het valt", "tijdelijk bergen", "afvoeren naar rivier en zee"],ftag:'redenering',uitleg:"Zo schuif je het probleem zo min mogelijk door naar mensen stroomafwaarts."},
 {id:'hw09',rtti:'T1',ld:'maatregelen',type:'koppel',q:"Koppel de maatregel aan de soort.",paren:[["een groen dak", "vasthouden"], ["een weiland dat mag onderlopen", "bergen"], ["een extra geul naast de rivier", "sneller of ruimer afvoeren"]],p:3,ftag:'verwisseling',uitleg:"Vasthouden doe je waar de regen valt. Bergen is tijdelijk opslaan. Een geul geeft de rivier meer ruimte."},
 {id:'hw10',rtti:'T1',ld:'maatregelen',type:'mc',q:"Stad A verhoogt haar dijken. Dorp B ligt verder stroomafwaarts en doet niets. Wat merkt dorp B?",opts:["Er komt bij hoogwater meer water langs.", "Er komt minder water langs.", "Dorp B merkt nooit iets.", "De rivier gaat andersom stromen."],a:0,ftag:'redenering',uitleg:"Het water kan bij A niet meer uit de rivier. Het gaat door naar B."},
 {id:'hw11',rtti:'I',ld:'maatregelen',type:'open',q:"Een bewoner zegt: ‘Mijn tuin met tegels is zo klein, dat maakt voor het water niets uit.’ Geef een reactie met een argument voor en een argument tegen.",model:"Eén kleine tuin maakt weinig verschil voor de rivier. Maar alle tuinen samen zijn een groot oppervlak. Als veel mensen tegels weghalen, komt er minder water tegelijk in het riool.",punten:[["Eén tuin heeft weinig effect.", 1], ["Veel tuinen samen kunnen veel water vasthouden.", 1]],p:2,uitleg:"Kleine maatregelen werken als veel mensen meedoen. Bij een extreme bui zijn ook grote maatregelen nodig."},
 /* ---------- kust ---------- */
 {id:'hw12',rtti:'R',ld:'kust',type:'mc',q:"Wat is zandsuppletie?",opts:["extra zand naar het strand of de zeebodem brengen", "zand weghalen uit een haven", "een dijk van zand en klei ophogen langs een rivier", "duinen weghalen voor huizen"],a:0,ftag:'verwisseling',uitleg:"De zee neemt steeds zand mee. Met suppletie vullen we het aan."},
 {id:'hw13',rtti:'T1',ld:'kust',type:'mc',q:"Waarom mag je op veel plekken niet door de duinen lopen?",opts:["Planten houden het zand vast en die gaan door lopen kapot.", "Het zand is er giftig.", "Duinen zijn altijd privéterrein.", "Door lopen worden duinen te hoog."],a:0,ftag:'redenering',uitleg:"Zonder planten kan de wind het zand wegblazen. Dan beschermt het duin minder goed."},
 {id:'hw14',rtti:'T2',ld:'kust',type:'mc',q:"De zeespiegel stijgt. Waarom is dat ook een probleem voor de afvoer van rivieren?",opts:["Rivierwater kan moeilijker in zee stromen.", "Rivieren krijgen dan minder regen.", "De rivier gaat harder naar beneden stromen.", "Het rivierwater wordt warmer."],a:0,ftag:'redenering',uitleg:"Bij een hoge zee is er minder verval. Bij storm kan het water zelfs niet weg."},
 ]
});
})();
