/* Vragenbank: Licht en schaduw (natuurkunde en nask, onderbouw en vmbo)
   Eigen vragen bij het lab Licht en schaduw (natuurkunde/licht-en-schaduw/).
   Velden: zie banken/LEESMIJ.txt. */
(function(){
const L=['../natuurkunde/licht-en-schaduw/index.html?tab=uitleg','Oefen dit bij Licht en schaduw'];
TOETSLAB.add({
 id:'licht-en-schaduw', vak:'natuurkunde', titel:'Licht en schaduw', jaren:[1,2,3], niveaus:['vmbo-bk','vmbo-kgt','vmbo-gt','havo'], niveauNamen:{'havo':'havo/vwo'},
 omschrijving:'Lichtbronnen, schaduw, kernschaduw en halfschaduw, de spiegelwet, het spiegelbeeld en het gezichtsveld.',
 leerdoelen:[
  {id:'bron',t:'Je kunt uitleggen hoe je een voorwerp ziet en lichtbronnen herkennen.',lab:L},
  {id:'schaduw',t:'Je kunt voorspellen hoe een schaduw verandert en de grootte berekenen.',lab:L},
  {id:'half',t:'Je kunt kernschaduw en halfschaduw aanwijzen en uitleggen.',lab:L},
  {id:'spiegelwet',t:'Je kunt de hoek van inval en de hoek van terugkaatsing bepalen.',lab:L},
  {id:'beeld',t:'Je kunt bepalen waar een spiegelbeeld ligt en wat je in een spiegel ziet.',lab:L},
 ],
 vragen:[
 {id:'ls01',rtti:'R',ld:'bron',type:'mc',q:'Welk van deze dingen is een lichtbron?',opts:['een brandende kaars','de maan','een spiegel','een wit vel papier'],a:0,uitleg:'Een lichtbron maakt zelf licht. De maan kaatst zonlicht terug.'},
 {id:'ls02',rtti:'T1',ld:'bron',type:'mc',q:'Je leest een boek bij een lamp. Welke weg legt het licht af?',opts:['lamp, boek, oog','oog, boek, lamp','boek, lamp, oog','lamp, oog, boek'],a:0,uitleg:'Het licht van de lamp kaatst terug op het boek en komt daarna in je oog.'},
 {id:'ls03',rtti:'T2',ld:'bron',type:'mc',q:'Een laserstraal gaat door een schone, donkere kamer. Je staat ernaast en ziet de straal niet. Iemand klopt een krijtbordenwisser uit en nu zie je hem wel. Hoe komt dat?',opts:['Het krijtstof kaatst licht naar je oog.','Het krijtstof maakt zelf licht.','De laser wordt sterker door het stof.','Je ogen zijn aan het donker gewend.'],a:0,uitleg:'Je ziet licht alleen als het in je oog komt. De stofjes kaatsen een beetje laserlicht jouw kant op.'},
 {id:'ls04',rtti:'R',ld:'schaduw',type:'mc',q:'Waardoor ontstaat een schaduw?',opts:['Licht gaat rechtdoor en wordt tegengehouden.','Licht buigt om een voorwerp heen.','Een voorwerp zuigt licht uit de omgeving.','Donker is sterker dan licht.'],a:0,uitleg:'Licht beweegt in rechte lijnen. Achter een ondoorzichtig voorwerp komt geen licht.'},
 {id:'ls05',rtti:'T1',ld:'schaduw',type:'mc',q:'Je houdt je hand tussen een lampje en de muur. Je schuift je hand dichter naar het lampje. Wat gebeurt er met de schaduw?',opts:['Hij wordt groter.','Hij wordt kleiner.','Hij blijft even groot.','Hij verdwijnt.'],a:0,uitleg:'Dicht bij de lamp houdt je hand een groter deel van het licht tegen.'},
 {id:'ls06',rtti:'T2',ld:'schaduw',type:'getal',q:'Een poppetje van 6 cm staat 25 cm van een klein lampje. De muur is 100 cm van het lampje. Hoe hoog is de schaduw in cm?',a:24,tol:0.3,eenheid:'cm',uitleg:'De muur staat 100/25 = 4 keer zo ver. De schaduw is 4 × 6 = 24 cm hoog.'},
 {id:'ls07',rtti:'R',ld:'half',type:'mc',q:'Twee lampen schijnen op een paal. Wat is de kernschaduw?',opts:['het deel waar van geen enkele lamp licht komt','het deel waar licht van één lamp komt','het deel waar licht van twee lampen komt','de schaduw van de lamp zelf'],a:0,uitleg:'In de kernschaduw is het het donkerst. Daar komt van geen van beide lampen licht.'},
 {id:'ls08',rtti:'T1',ld:'half',type:'mc',q:'Je staat in de halfschaduw van twee lampen. Je kijkt terug naar de lampen. Hoeveel lampen zie je?',opts:['één','geen','twee'],a:0,uitleg:'In de halfschaduw komt licht van één lamp. Die lamp kun je dus zien.'},
 {id:'ls09',rtti:'T2',ld:'half',type:'mc',q:'De schaduw van een vogel die laag over het gras vliegt is scherp. De schaduw van een vogel hoog in de lucht is vaag. Hoe komt dat?',opts:['De zon is geen punt. Hoe hoger de vogel, hoe breder de halfschaduw.','De zon schijnt hoog in de lucht minder fel.','De lucht houdt de schaduw tegen.','De hoge vogel beweegt sneller.'],a:0,uitleg:'Een grote lichtbron geeft een halfschaduw. Die wordt breder als het voorwerp verder van de grond is.'},
 {id:'ls10',rtti:'R',ld:'spiegelwet',type:'mc',q:'Vanaf welke lijn meet je de hoek van inval?',opts:['vanaf de normaal','vanaf de spiegel','vanaf de rand van de spiegel','vanaf de teruggekaatste straal'],a:0,uitleg:'De normaal staat loodrecht op de spiegel.'},
 {id:'ls11',rtti:'T1',ld:'spiegelwet',type:'getal',q:'De hoek tussen een lichtstraal en een spiegel is 25°. Hoe groot is de hoek van terugkaatsing in graden?',a:65,tol:0.1,eenheid:'°',fouten:[[25,'Je meet nu vanaf de spiegel. Meet vanaf de normaal.','verwisseling']],uitleg:'Hoek van inval = 90 − 25 = 65°. De hoek van terugkaatsing is even groot.'},
 {id:'ls12',rtti:'T2',ld:'spiegelwet',type:'getal',q:'Een lichtstraal valt op een spiegel. De hoek tussen de invallende en de teruggekaatste straal is 110°. Hoe groot is de hoek van inval in graden?',a:55,tol:0.1,eenheid:'°',uitleg:'De normaal ligt precies in het midden: 110/2 = 55°.'},
 {id:'ls13',rtti:'R',ld:'beeld',type:'mc',q:'Je staat 2 m voor een spiegel. Hoe ver van jou lijkt je spiegelbeeld te staan?',opts:['4 m','2 m','1 m','0 m'],a:0,uitleg:'Het spiegelbeeld ligt even ver achter de spiegel als jij ervoor staat: 2 + 2 = 4 m.'},
 {id:'ls14',rtti:'T1',ld:'beeld',type:'mc',q:'Wat is het gezichtsveld van een spiegel?',opts:['het gebied dat je via de spiegel kunt zien','de grootte van de spiegel','de afstand tot je spiegelbeeld','het deel van de spiegel dat schoon is'],a:0,uitleg:'Je vindt het met de stralen langs de twee randen van de spiegel.'},
 {id:'ls15',rtti:'T2',ld:'beeld',type:'jo',q:'Je kijkt in een vlakke spiegel. Juist of onjuist?',rij:[['Mijn spiegelbeeld is even groot als ik.',true],['Kom ik dichter bij de spiegel, dan zie ik een groter deel van de kamer.',true],['Achter de spiegel komt echt licht samen.',false],['Zie ik iemands ogen in de spiegel, dan kan die persoon mijn ogen ook zien.',true]],uitleg:'Het licht lijkt alleen van achter de spiegel te komen. Licht kan dezelfde weg heen en terug.'},
 ]
});
})();
