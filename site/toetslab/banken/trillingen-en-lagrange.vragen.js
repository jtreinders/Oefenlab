/* Vragenbank: Demping, koppeling en Lagrange (hoger onderwijs, eerste jaar hbo en wo)
   Eigen vragen bij het lab Demping, koppeling en Lagrange (hoger-onderwijs/trillingen-en-lagrange/). Velden: zie banken/LEESMIJ.txt. */
(function(){
const LAB=['../hoger-onderwijs/trillingen-en-lagrange/index.html?tab=uitleg','Oefen dit bij Demping, koppeling en Lagrange'];
TOETSLAB.add({
 id:'trillingen-en-lagrange', vak:'hoger-onderwijs', titel:'Demping, koppeling en Lagrange', jaren:[6], niveaus:['vwo'],
 omschrijving:'Gedempte, aangedreven en gekoppelde trillingen en de methode van Lagrange.',
 leerdoelen:[
  {id:'demping',t:'Je kunt de dempingsgraad berekenen en het gedrag voorspellen.',lab:LAB},
  {id:'aandrijving',t:'Je kunt amplitude en fase bij een aandrijvende kracht beschrijven.',lab:LAB},
  {id:'koppeling',t:'Je kunt de eigentrillingen van twee gekoppelde massa’s berekenen.',lab:LAB},
  {id:'lagrange',t:'Je kunt coördinaten kiezen en de lagrangiaan opstellen.',lab:LAB},
  {id:'gebruik',t:'Je kunt met Euler-Lagrange de beweging en behouden grootheden vinden.',lab:LAB},
 ],
 vragen:[
 {id:'tla01',rtti:'T1',ld:'demping',type:'getal',q:'Een massa van 2,0 kg hangt aan een veer met k = 50 N/m. De demper heeft c = 4,0 kg/s. Bereken de dempingsgraad ζ.',a:0.2,tol:0.004,fouten:[[0.4,'ζ = c/(2·√(k·m)). Vergeet de 2 niet.'],[0.02,'Neem de wortel van k·m.']],uitleg:'ζ = 4,0/(2·√(100)) = 0,2.'},
 {id:'tla02',rtti:'T1',ld:'demping',type:'getal',q:'Bij welke waarde van c is een massa van 0,50 kg aan een veer met k = 200 N/m kritisch gedempt?',a:20,tol:0.4,eenheid:'kg/s',fouten:[[10,'c = 2·√(k·m).']],uitleg:'c = 2·√(200 × 0,50) = 20 kg/s.'},
 {id:'tla03',rtti:'T1',ld:'demping',type:'mc',q:'Een deur moet zo snel mogelijk dicht, zonder door te slaan. Welke dempingsgraad kies je?',opts:['ζ = 1','ζ = 0','ζ = 0,1','ζ = 5'],a:0,uitleg:'Dat is kritische demping. Bij een grotere ζ kruipt de deur langzamer dicht.'},
 {id:'tla04',rtti:'T2',ld:'demping',type:'getal',q:'Bij een gedempte trilling is elke top 80% van de vorige. Hoeveel procent van de begintop is er na 5 trillingen over?',a:32.77,tol:0.66,eenheid:'%',fouten:[[20,'De afname is steeds een vast deel, geen vast bedrag.']],uitleg:'0,80⁵ = 0,328, dus 32,8 %.'},
 {id:'tla05',rtti:'T1',ld:'aandrijving',type:'getal',q:'Een massa van 1,0 kg aan een veer met k = 100 N/m en c = 2,0 kg/s wordt aangedreven met 5,0 N bij ω = 10 rad/s. Bereken de amplitude.',a:25,tol:0.5,eenheid:'cm',fouten:[[5,'Bij resonantie remt alleen de demper: A = F<sub>0</sub>/(c·ω).'],[0.25,'Reken om naar cm.']],uitleg:'k − m·ω² = 0. A = 5,0/(2,0 × 10) = 0,25 m = 25 cm.'},
 {id:'tla06',rtti:'T1',ld:'aandrijving',type:'mc',q:'Je drijft een massa aan met een frequentie ver boven de eigenfrequentie. Hoe beweegt de massa?',opts:['bijna tegengesteld aan de kracht, met kleine amplitude','gelijk met de kracht, met grote amplitude','een kwart trilling achter, met grote amplitude','met zijn eigenfrequentie, met grote amplitude'],a:0,uitleg:'De traagheid bepaalt dan de beweging. De fase gaat naar 180°.'},
 {id:'tla07',rtti:'T2',ld:'aandrijving',type:'mc',q:'De demping van een trillend systeem wordt twee keer zo klein. Het blijft licht gedempt. Wat gebeurt er met de resonantiepiek?',opts:['Die wordt ongeveer 2 keer zo hoog en 2 keer zo smal.','Die wordt 2 keer zo laag.','Die blijft gelijk, maar schuift ver op.','Die wordt 4 keer zo hoog en even breed.'],a:0,uitleg:'Q = 1/(2·ζ). De piekhoogte is evenredig met Q, de breedte met 1/Q.'},
 {id:'tla08',rtti:'T1',ld:'koppeling',type:'getal',q:'Twee massa’s van 1,0 kg zitten tussen drie veren: 25 N/m, 12 N/m en 25 N/m. Bereken ω als ze tegen elkaar in trillen.',a:7,tol:0.14,eenheid:'rad/s',fouten:[[5,'Dat is de trilling waarbij ze gelijk op gaan.'],[6.083,'De middelste veer telt dubbel.']],uitleg:'ω = √((k + 2·k<sub>c</sub>)/m) = √(49) = 7 rad/s.'},
 {id:'tla09',rtti:'T1',ld:'koppeling',type:'mc',q:'Twee gelijke massa’s tussen drie veren bewegen gelijk op. Waarom doet de middelste veer niet mee?',opts:['Hij verandert niet van lengte.','Hij is te slap.','Hij wordt dubbel uitgerekt.','Hij staat stil.'],a:0,uitleg:'Hij beweegt wel mee, maar wordt niet langer of korter. Hij levert dus geen extra kracht.'},
 {id:'tla10',rtti:'T2',ld:'koppeling',type:'getal',q:'Twee eigentrillingen hebben ω<sub>1</sub> = 6,0 rad/s en ω<sub>2</sub> = 6,5 rad/s. Je laat één massa los. Na hoeveel seconden is alle energie weer bij die massa?',a:12.57,tol:0.25,eenheid:'s',fouten:[[6.283,'Dan zit de energie juist bij de andere massa.'],[1.005,'Gebruik het verschil van de frequenties.']],uitleg:'T = 2π/(ω<sub>2</sub> − ω<sub>1</sub>) = 2π/0,50 = 12,6 s.'},
 {id:'tla11',rtti:'T1',ld:'lagrange',type:'mc',q:'Hoeveel vrijheidsgraden heeft een dubbele slinger in een plat vlak?',opts:['2','1','3','4'],a:0,uitleg:'Twee punten hebben 4 coördinaten. Twee staven met vaste lengte halen er 2 af.'},
 {id:'tla12',rtti:'T1',ld:'lagrange',type:'mc',q:'Een massa m hangt aan een veer en beweegt horizontaal zonder wrijving. Wat is de lagrangiaan?',opts:['½·m·x′² − ½·k·x²','½·m·x′² + ½·k·x²','½·k·x² − ½·m·x′²','m·x″ + k·x'],a:0,uitleg:'L = T − U.'},
 {id:'tla13',rtti:'T1',ld:'lagrange',type:'mc',q:'Een slinger heeft lengte ℓ en hoek θ. Wat is de kinetische energie?',opts:['½·m·ℓ²·θ′²','½·m·θ′²','½·m·ℓ·θ′²','m·g·ℓ·cos θ'],a:0,uitleg:'De snelheid is v = ℓ·θ′.'},
 {id:'tla14',rtti:'T2',ld:'lagrange',type:'open',q:'Waarom hoef je bij de slinger de spankracht niet te kennen als je Lagrange gebruikt?',model:'De spankracht staat loodrecht op de beweging en verricht geen arbeid. De vaste lengte zit al in de keuze van de hoek als coördinaat.',punten:[['De spankracht verricht geen arbeid.',1],['De beperking (vaste lengte) zit al in de coördinaat.',1]],p:2,uitleg:'Wil je weten of het touw breekt, dan heb je de spankracht wel nodig.'},
 {id:'tla15',rtti:'R',ld:'gebruik',type:'mc',q:'Wat is de vergelijking van Euler-Lagrange?',opts:['d/dt(∂L/∂q′) = ∂L/∂q','∂L/∂q′ = ∂L/∂q','d/dt(∂L/∂q) = ∂L/∂q′','dL/dt = 0'],a:0,uitleg:'Je stelt hem op voor elke coördinaat q.'},
 {id:'tla16',rtti:'T1',ld:'gebruik',type:'getal',q:'Een systeem heeft L = ½·3·q′² − ½·48·q² (SI-eenheden). Bereken de hoekfrequentie van de trilling.',a:4,tol:0.08,eenheid:'rad/s',fouten:[[16,'Neem nog de wortel.'],[0.25,'Deel de ‘veerconstante’ door de ‘massa’.']],uitleg:'3·q″ = −48·q, dus ω = √(48/3) = 4 rad/s.'},
 {id:'tla17',rtti:'T2',ld:'gebruik',type:'mc',q:'De coördinaat φ komt zelf niet voor in L, maar φ′ wel. Wat volgt daaruit?',opts:['∂L/∂φ′ blijft gelijk.','φ blijft gelijk.','φ′ is nul.','L is nul.'],a:0,uitleg:'d/dt(∂L/∂φ′) = ∂L/∂φ = 0. Voor een planeet is dat het impulsmoment.'},
 {id:'tla18',rtti:'T1',ld:'gebruik',type:'getal',q:'Een kraal zit op een hoepel met straal 0,40 m die om zijn verticale middellijn draait. Vanaf welke hoeksnelheid is het laagste punt niet meer stabiel?',a:4.952,tol:0.099,eenheid:'rad/s',fouten:[[24.52,'Neem nog de wortel.']],uitleg:'ω = √(g/R) = √(9,81/0,40) = 4,95 rad/s.'},
 {id:'tla19',rtti:'T2',ld:'gebruik',type:'mc',q:'Wat betekent chaos bij een dubbele slinger?',opts:['Een heel klein verschil in de start groeit snel.','De beweging volgt geen natuurwet.','De energie is niet constant.','Dezelfde start geeft elke keer iets anders.'],a:0,uitleg:'De vergelijkingen liggen vast. Je kent de start alleen nooit precies genoeg.'},
 ]
});
})();
