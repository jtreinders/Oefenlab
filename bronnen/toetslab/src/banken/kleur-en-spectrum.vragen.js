/* Vragenbank: Kleur en spectrum (natuurkunde, vmbo en klas 3 havo/vwo)
   Eigen vragen bij het lab Kleur en spectrum (natuurkunde/kleur-en-spectrum/).
   Velden: zie banken/LEESMIJ.txt. */
(function(){
const L=['../natuurkunde/kleur-en-spectrum/index.html?tab=uitleg','Oefen dit bij Kleur en spectrum'], H=['havo'];
TOETSLAB.add({
 id:'kleur-en-spectrum', vak:'natuurkunde', titel:'Kleur en spectrum', jaren:[3,4], niveaus:['vmbo-kgt','vmbo-gt','havo'], niveauNamen:{'havo':'havo/vwo'},
 omschrijving:'Licht mengen, de kleur van voorwerpen, filters, inkt, het spectrum van lampen en de soorten straling. Voor havo/vwo ook rekenen met golflengte en frequentie.',
 leerdoelen:[
  {id:'mengen',t:'Je kunt voorspellen welke kleur je ziet als je rood, groen en blauw licht mengt.',lab:L},
  {id:'voorwerp',t:'Je kunt uitleggen welke kleur een voorwerp heeft in wit en in gekleurd licht.',lab:L},
  {id:'filter',t:'Je kunt voorspellen welk licht door een kleurfilter komt.',lab:L},
  {id:'inkt',t:'Je kunt uitleggen welke kleur ontstaat als je inkt mengt.',lab:L},
  {id:'lampen',t:'Je kunt een lichtbron herkennen aan het spectrum.',lab:L},
  {id:'soorten',t:'Je kunt de soorten elektromagnetische straling ordenen en herkennen.',lab:L},
  {id:'golf',t:'Je kunt rekenen met golflengte, frequentie en lichtsnelheid.',lab:L},
 ],
 vragen:[
 {id:'ks01',rtti:'R',ld:'mengen',type:'mc',q:'Welke drie kleuren licht gebruikt een beeldscherm?',opts:['rood, groen en blauw','rood, geel en blauw','cyaan, magenta en geel','rood, wit en blauw'],a:0,uitleg:'Met rood, groen en blauw licht maak je bijna elke kleur.'},
 {id:'ks02',rtti:'T1',ld:'mengen',type:'mc',q:'Een rode en een groene lamp schijnen op dezelfde plek van een wit scherm. Welke kleur zie je?',opts:['geel','bruin','blauw','zwart'],a:0,uitleg:'Rood en groen licht samen zie je als geel.'},
 {id:'ks03',rtti:'T2',ld:'mengen',type:'jo',q:'Een pixel heeft een rood, een groen en een blauw lampje. Juist of onjuist?',rij:[['Bij wit staan alle drie de lampjes aan.',true],['Bij zwart staan alle drie de lampjes uit.',true],['Bij geel staat er een geel lampje aan.',false],['Bij magenta staan rood en blauw aan.',true]],uitleg:'Er zijn geen gele lampjes. Geel is rood en groen samen.'},
 {id:'ks04',rtti:'R',ld:'voorwerp',type:'mc',q:'Een blad is groen in wit licht. Wat gebeurt er met het rode licht dat op het blad valt?',opts:['Het blad neemt het op.','Het blad kaatst het terug.','Het blad maakt er groen licht van.','Het gaat er recht doorheen.'],a:0,uitleg:'Een groen voorwerp kaatst vooral groen licht terug en neemt de andere kleuren op.'},
 {id:'ks05',rtti:'T1',ld:'voorwerp',type:'mc',q:'Een rode auto staat onder een lamp die alleen groen licht geeft. Welke kleur lijkt de auto te hebben?',opts:['zwart','rood','groen','geel'],a:0,uitleg:'Er valt geen rood licht op de auto. Het groene licht wordt opgenomen.'},
 {id:'ks06',rtti:'T2',ld:'voorwerp',type:'mc',q:'In blauw licht ziet een T-shirt er blauw uit. In rood licht ziet het er rood uit. In groen licht ziet het er zwart uit. Welke kleur heeft het in wit licht?',opts:['magenta','wit','geel','cyaan'],a:0,uitleg:'Het shirt kaatst rood en blauw terug, maar geen groen. Rood en blauw samen is magenta.'},
 {id:'ks07',rtti:'R',ld:'filter',type:'mc',q:'Wat doet een rood filter met wit licht?',opts:['Het houdt groen en blauw tegen.','Het verft het licht rood.','Het maakt het licht sterker.','Het houdt rood tegen.'],a:0,uitleg:'Een filter voegt niets toe. Het laat zijn eigen kleur door en houdt de rest tegen.'},
 {id:'ks08',rtti:'T1',ld:'filter',type:'mc',q:'Wit licht gaat door een groen filter en daarna door een rood filter. Wat komt eruit?',opts:['bijna geen licht','geel licht','rood licht','groen licht'],a:0,uitleg:'Na het eerste filter is er alleen groen. Dat houdt het rode filter tegen.'},
 {id:'ks09',rtti:'T2',ld:'filter',type:'mc',q:'Een geel filter laat rood en groen door. Een cyaan filter laat groen en blauw door. Je zet ze achter elkaar in wit licht. Welke kleur zie je?',opts:['groen','wit','geel','zwart'],a:0,uitleg:'Alleen groen komt door allebei de filters.'},
 {id:'ks10',rtti:'R',ld:'inkt',type:'mc',q:'Welke drie gekleurde inkten zitten er meestal in een printer?',opts:['cyaan, magenta en geel','rood, groen en blauw','rood, geel en blauw','oranje, groen en paars'],a:0,uitleg:'Cyaan, magenta en geel houden elk één hoofdkleur licht tegen.'},
 {id:'ks11',rtti:'T1',ld:'inkt',type:'mc',q:'Een printer drukt cyaan en magenta over elkaar op wit papier. Welke kleur zie je?',opts:['blauw','rood','groen','wit'],a:0,uitleg:'Cyaan neemt rood op en magenta neemt groen op. Alleen blauw kaatst terug.'},
 {id:'ks12',rtti:'T2',ld:'inkt',type:'mc',q:'Waarom wordt inkt mengen steeds donkerder en licht mengen steeds lichter?',opts:['Inkt haalt licht weg, een lamp voegt licht toe.','Inkt voegt licht toe, een lamp haalt licht weg.','Inkt is nat en een lamp is droog.','Papier geeft zelf licht en een muur niet.'],a:0,uitleg:'Elke laag inkt neemt een deel van het licht op. Elke extra lamp geeft licht erbij.'},
 {id:'ks13',rtti:'R',ld:'lampen',type:'mc',q:'Wat is een spectrum?',opts:['alle kleuren licht van een bron, op volgorde van golflengte','de felheid van een lamp','de kleur van een filter','de afstand tussen twee golven'],a:0,uitleg:'Een prisma haalt de kleuren uit elkaar. De rij kleuren is het spectrum.'},
 {id:'ks14',rtti:'T1',ld:'lampen',type:'mc',q:'Het spectrum van een lamp heeft een smalle blauwe piek en een brede bult bij geel. Welke lamp is dit?',opts:['een witte led','een gloeilamp','een natriumlamp','een rode laser'],a:0,uitleg:'Een witte led is een blauw lampje met een gele laag erop.'},
 {id:'ks15',rtti:'T2',ld:'lampen',type:'mc',q:'Onder een natriumlamp lijken alle auto’s geel, bruin of grijs. Hoe komt dat?',opts:['De lamp geeft bijna alleen geel licht.','De lamp geeft te veel licht.','De lamp geeft alle kleuren behalve geel.','De autolak verandert ’s nachts.'],a:0,uitleg:'Een blauwe auto kan alleen blauw lijken als er blauw licht op valt.'},
 {id:'ks16',rtti:'R',ld:'soorten',type:'mc',q:'Welke straling heeft een iets grotere golflengte dan rood licht?',opts:['infrarood','ultraviolet','röntgenstraling','gammastraling'],a:0,uitleg:'Infrarood ligt net voorbij rood. Ultraviolet ligt net voorbij violet.'},
 {id:'ks17',rtti:'T1',ld:'soorten',type:'mc',q:'In welke rij staan de golven van kort naar lang?',opts:['röntgen, ultraviolet, zichtbaar licht, infrarood, radio','radio, infrarood, zichtbaar licht, ultraviolet, röntgen','ultraviolet, röntgen, infrarood, zichtbaar licht, radio','röntgen, infrarood, zichtbaar licht, ultraviolet, radio'],a:0,uitleg:'Röntgenstraling heeft van deze vijf de kortste golven, radiogolven de langste.'},
 {id:'ks18',rtti:'T1',ld:'soorten',type:'jo',q:'Juist of onjuist?',rij:[['Een warmtecamera gebruikt infrarood.',true],['Je huid verbrandt door ultraviolet.',true],['Wifi gebruikt röntgenstraling.',false],['Radiogolven hebben meer energie per deeltje dan gammastraling.',false]],uitleg:'Wifi gebruikt microgolven. Hoe korter de golf, hoe meer energie per lichtdeeltje.'},
 {id:'ks19',rtti:'R',ld:'golf',niveaus:H,type:'mc',q:'Welke formule hoort bij licht in vacuüm?',opts:['c = f · λ','c = f / λ','c = λ / f','c = f + λ'],a:0,uitleg:'Per seconde komen er f golven langs, elk λ meter lang.'},
 {id:'ks20',rtti:'T1',ld:'golf',niveaus:H,type:'getal',q:'Rood licht heeft een golflengte van 650 nm. De lichtsnelheid is 3,00·10⁸ m/s. Bereken de frequentie in 10¹⁴ Hz.',a:4.615,tol:0.05,eenheid:'·10¹⁴ Hz',fouten:[[2.167,'Je hebt golflengte gedeeld door snelheid.','verwisseling']],uitleg:'f = c/λ = 3,00·10⁸/6,50·10⁻⁷ = 4,62·10¹⁴ Hz.'},
 {id:'ks21',rtti:'T2',ld:'golf',niveaus:H,type:'getal',q:'Een radiozender zendt uit op 100 MHz. De lichtsnelheid is 3,00·10⁸ m/s. Bereken de golflengte in meter.',a:3,tol:0.03,eenheid:'m',uitleg:'100 MHz = 1,00·10⁸ Hz. λ = c/f = 3,00·10⁸/1,00·10⁸ = 3,00 m.'},
 ]
});
})();
