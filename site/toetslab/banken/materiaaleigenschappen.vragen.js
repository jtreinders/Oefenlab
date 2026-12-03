/* Vragenbank: Materiaaleigenschappen (natuurkunde)
   Eigen vragen bij het lab Materiaaleigenschappen (natuurkunde/materialenlab.html): cohesie, adhesie en
   capillaire werking, relatieve rek ε = Δℓ / ℓ₀, mechanische spanning σ = F / A (A = π r²) en de
   elasticiteitsmodulus E = σ / ε. Velden: zie banken/LEESMIJ.txt. */
(function(){
const LAB=['../natuurkunde/materialenlab.html?tab=uitleg','Oefen dit in het lab Materiaaleigenschappen'];

TOETSLAB.add({
 id:'materiaaleigenschappen', vak:'natuurkunde', titel:'Materiaaleigenschappen', jaren:[3,4], niveaus:['havo','vwo'],
 omschrijving:'Cohesie, adhesie en capillaire werking; relatieve rek, mechanische spanning en elasticiteitsmodulus.',
 foutsoorten:{
  straal:{t:'Je rekent de doorsnede niet goed uit',tip:'A = π r², met de straal in meter. Is de diameter gegeven? Deel eerst door 2.'},
 },
 leerdoelen:[
  {id:'cohesie',t:'Je kunt cohesie, adhesie en capillaire werking uitleggen met de aantrekking tussen moleculen.',lab:LAB},
  {id:'rek',t:'Je kunt rekenen met de relatieve rek ε = Δℓ / ℓ₀.',lab:LAB},
  {id:'spanning',t:'Je kunt rekenen met de mechanische spanning σ = F / A.',lab:LAB},
  {id:'emod',t:'Je kunt rekenen met de elasticiteitsmodulus E = σ / ε en een materiaal herkennen.',lab:LAB},
 ],
 vragen:[
 /* ---------- cohesie ---------- */
 {id:'me01',rtti:'R',ld:'cohesie',type:'koppel',q:'Koppel het begrip aan de beschrijving.',paren:[['cohesie','aantrekking tussen dezelfde moleculen'],['adhesie','aantrekking tussen verschillende moleculen, bijvoorbeeld water en glas'],['capillaire werking','een vloeistof stijgt in een dun buisje']],uitleg:'Cohesie houdt een druppel bij elkaar. Adhesie laat water aan glas plakken.'},
 {id:'me02',rtti:'T1',ld:'cohesie',type:'mc',q:'Een waterdruppel blijft bijna rond liggen op een blad. Wat is groter?',opts:['De cohesie tussen de watermoleculen dan de adhesie met het blad.','De adhesie met het blad dan de cohesie.','Ze zijn even groot.','Er is geen aantrekking.'],a:0,uitleg:'Bij veel cohesie trekken de watermoleculen naar elkaar toe: de druppel blijft bol.'},
 {id:'me03',rtti:'T1',ld:'cohesie',type:'mc',q:'In welk buisje stijgt water het hoogst?',opts:['in het dunste buisje','in het dikste buisje','in alle buisjes even hoog','in geen enkel buisje'],a:0,uitleg:'Hoe dunner het buisje, hoe groter de adhesie ten opzichte van het gewicht van de waterkolom.'},
 {id:'me04',rtti:'T2',ld:'cohesie',type:'mc',q:'Hoe komt water vanuit de wortels tot in de bladeren van een boom? Welk verschijnsel speelt mee?',opts:['capillaire werking in dunne vaatjes','alleen de zwaartekracht','magnetisme','uitzetten door warmte'],a:0,uitleg:'In de dunne houtvaten helpt adhesie en cohesie het water omhoog (samen met verdamping uit de bladeren).'},

 /* ---------- rek ---------- */
 {id:'me05',rtti:'R',ld:'rek',type:'getal',q:'Een touw van 15,0 m rekt 10% uit. Hoeveel meter wordt het langer?',a:1.5,tol:0.01,eenheid:'m',uitleg:'Δℓ = ε · ℓ₀ = 0,10 × 15,0 = 1,50 m.'},
 {id:'me06',rtti:'T1',ld:'rek',type:'getal',q:'Een draad van 2,00 m wordt 4,0 mm langer. Bereken de relatieve rek ε.',a:0.002,tol:0.00005,fouten:[[2,'Reken eerst om: 4,0 mm = 0,0040 m.']],uitleg:'ε = Δℓ / ℓ₀ = 0,0040 : 2,00 = 0,0020 (dat is 0,20%).'},
 {id:'me07',rtti:'T1',ld:'rek',type:'mc',q:'Welke eenheid heeft de relatieve rek ε?',opts:['geen eenheid (of in procent)','meter','newton','pascal'],a:0,uitleg:'ε is een lengte gedeeld door een lengte. De eenheid valt weg.'},

 /* ---------- spanning ---------- */
 {id:'me08',rtti:'R',ld:'spanning',type:'getal',q:'Aan een staaf met een doorsnede van 2,0·10⁻⁴ m² hangt 1000 N. Bereken de spanning in Pa.',a:5e6,tol:1e4,eenheid:'Pa',uitleg:'σ = F / A = 1000 : 2,0·10⁻⁴ = 5,0·10⁶ Pa.'},
 {id:'me09',rtti:'T1',ld:'spanning',type:'getal',q:'Een staaldraad heeft een diameter van 2,0 mm. Bereken de oppervlakte van de doorsnede in mm². Rond af op twee decimalen.',a:3.14,tol:0.01,eenheid:'mm²',ftag:'straal',fouten:[[12.57,'Je gebruikte de diameter als straal. r = 1,0 mm.']],uitleg:'r = 1,0 mm. A = π r² = 3,14 mm².'},
 {id:'me10',rtti:'T2',ld:'spanning',type:'getal',q:'Een draad met een doorsnede van 3,14·10⁻⁶ m² mag een spanning van 2,2·10⁸ Pa hebben. Hoeveel kracht kan hij maximaal hebben, in N? Rond af op een geheel getal.',a:691,tol:2,eenheid:'N',uitleg:'F = σ · A = 2,2·10⁸ × 3,14·10⁻⁶ ≈ 691 N.'},

 /* ---------- emod ---------- */
 {id:'me11',rtti:'R',ld:'emod',type:'mc',q:'Wat zegt de elasticiteitsmodulus E van een materiaal?',opts:['Hoe stijf het is: hoeveel spanning nodig is voor een bepaalde rek.','Hoe zwaar het is per m³.','Bij welke temperatuur het smelt.','Hoeveel stroom het geleidt.'],a:0,uitleg:'E = σ / ε. Een grote E: het materiaal rekt weinig uit. Staal is stijver dan koper.'},
 {id:'me12',rtti:'T1',ld:'emod',type:'getal',q:'In een draad is de spanning 6,0·10⁷ Pa en de relatieve rek 5,0·10⁻⁴. Bereken E in Pa.',a:1.2e11,tol:1e9,eenheid:'Pa',uitleg:'E = σ / ε = 6,0·10⁷ : 5,0·10⁻⁴ = 1,2·10¹¹ Pa. Dat past bij koper.'},
 {id:'me13',rtti:'T2',ld:'emod',type:'getal',q:'Een koperdraad (E = 1,2·10¹¹ Pa) krijgt een spanning van 3,0·10⁷ Pa. Bereken de relatieve rek ε.',a:0.00025,tol:0.000005,uitleg:'ε = σ / E = 3,0·10⁷ : 1,2·10¹¹ = 2,5·10⁻⁴.'},
 {id:'me14',rtti:'I',ld:'emod',type:'mc',q:'Twee even dikke en even lange draden, van staal en van koper, dragen hetzelfde gewicht. Welke rekt het minst uit?',opts:['staal, want het heeft een grotere elasticiteitsmodulus','koper, want het heeft een grotere elasticiteitsmodulus','ze rekken evenveel','dat hangt af van de kleur'],a:0,uitleg:'Gelijke spanning. ε = σ / E: hoe groter E, hoe kleiner de rek. Staal (ongeveer 2·10¹¹ Pa) is stijver dan koper.'},
 ]
});
})();
