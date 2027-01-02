/* Vragenbank: Materiaaleigenschappen (natuurkunde)
   Eigen vragen bij het lab Materiaaleigenschappen (natuurkunde/materialenlab.html): cohesie, adhesie en
   capillaire werking, relatieve rek ε = Δℓ / ℓ₀, mechanische spanning σ = F / A (A = π r²) en de
   elasticiteitsmodulus E = σ / ε. Velden: zie banken/LEESMIJ.txt. */
(function(){
const LAB=['../natuurkunde/materialenlab.html?tab=uitleg','Oefen dit in het lab Materiaaleigenschappen'];

TOETSLAB.add({
 id:'materiaaleigenschappen', soorten:true, vak:'natuurkunde', titel:'Materiaaleigenschappen', jaren:[3,4], niveaus:['havo','vwo'],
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
 {id:'me04',rtti:'R',ld:'cohesie',type:'mc',q:'Hoe komt water vanuit de wortels tot in de bladeren van een boom? Welk verschijnsel speelt mee?',opts:['capillaire werking in dunne vaatjes','alleen de zwaartekracht','magnetisme','uitzetten door warmte'],a:0,uitleg:'In de dunne houtvaten helpt adhesie en cohesie het water omhoog (samen met verdamping uit de bladeren).'},

 /* ---------- rek ---------- */
 {id:'me05',rtti:'T1',ld:'rek',type:'getal',q:'Een touw van 15,0 m rekt 10% uit. Hoeveel meter wordt het langer?',a:1.5,tol:0.01,eenheid:'m',uitleg:'Δℓ = ε · ℓ₀ = 0,10 × 15,0 = 1,50 m.'},
 {id:'me06',rtti:'T1',ld:'rek',type:'getal',q:'Een draad van 2,00 m wordt 4,0 mm langer. Bereken de relatieve rek ε.',a:0.002,tol:0.00005,fouten:[[2,'Reken eerst om: 4,0 mm = 0,0040 m.']],uitleg:'ε = Δℓ / ℓ₀ = 0,0040 : 2,00 = 0,0020 (dat is 0,20%).'},
 {id:'me07',rtti:'R',ld:'rek',type:'mc',q:'Welke eenheid heeft de relatieve rek ε?',opts:['geen eenheid (of in procent)','meter','newton','pascal'],a:0,uitleg:'ε is een lengte gedeeld door een lengte. De eenheid valt weg.'},

 /* ---------- spanning ---------- */
 {id:'me08',rtti:'T1',ld:'spanning',type:'getal',q:'Aan een staaf met een doorsnede van 2,0·10⁻⁴ m² hangt 1000 N. Bereken de spanning in Pa.',a:5e6,tol:1e4,eenheid:'Pa',uitleg:'σ = F / A = 1000 : 2,0·10⁻⁴ = 5,0·10⁶ Pa.'},
 {id:'me09',rtti:'T1',ld:'spanning',type:'getal',q:'Een staaldraad heeft een diameter van 2,0 mm. Bereken de oppervlakte van de doorsnede in mm². Rond af op twee decimalen.',a:3.14,tol:0.01,eenheid:'mm²',ftag:'straal',fouten:[[12.57,'Je gebruikte de diameter als straal. r = 1,0 mm.']],uitleg:'r = 1,0 mm. A = π r² = 3,14 mm².'},
 {id:'me10',rtti:'T2',ld:'spanning',type:'getal',q:'Een draad met een doorsnede van 3,14·10⁻⁶ m² mag een spanning van 2,2·10⁸ Pa hebben. Hoeveel kracht kan hij maximaal hebben, in N? Rond af op een geheel getal.',a:691,tol:2,eenheid:'N',uitleg:'F = σ · A = 2,2·10⁸ × 3,14·10⁻⁶ ≈ 691 N.'},

 /* ---------- emod ---------- */
 {id:'me11',rtti:'R',ld:'emod',type:'mc',q:'Wat zegt de elasticiteitsmodulus E van een materiaal?',opts:['Hoe stijf het is: hoeveel spanning nodig is voor een bepaalde rek.','Hoe zwaar het is per m³.','Bij welke temperatuur het smelt.','Hoeveel stroom het geleidt.'],a:0,uitleg:'E = σ / ε. Een grote E: het materiaal rekt weinig uit. Staal is stijver dan koper.'},
 {id:'me12',rtti:'T1',ld:'emod',type:'getal',q:'In een draad is de spanning 6,0·10⁷ Pa en de relatieve rek 5,0·10⁻⁴. Bereken E in Pa.',a:1.2e11,tol:1e9,eenheid:'Pa',uitleg:'E = σ / ε = 6,0·10⁷ : 5,0·10⁻⁴ = 1,2·10¹¹ Pa. Dat past bij koper.'},
 {id:'me13',rtti:'T2',ld:'emod',type:'getal',q:'Een koperdraad (E = 1,2·10¹¹ Pa) krijgt een spanning van 3,0·10⁷ Pa. Bereken de relatieve rek ε.',a:0.00025,tol:0.000005,uitleg:'ε = σ / E = 3,0·10⁷ : 1,2·10¹¹ = 2,5·10⁻⁴.'},
 {id:'me14',rtti:'T2',ld:'emod',type:'mc',q:'Twee even dikke en even lange draden, van staal en van koper, dragen hetzelfde gewicht. Welke rekt het minst uit?',opts:['staal, want het heeft een grotere elasticiteitsmodulus','koper, want het heeft een grotere elasticiteitsmodulus','ze rekken evenveel','dat hangt af van de kleur'],a:0,uitleg:'Gelijke spanning. ε = σ / E: hoe groter E, hoe kleiner de rek. Staal (ongeveer 2·10¹¹ Pa) is stijver dan koper.'},
 {id:'bij1',rtti:"T2",ld:"cohesie",type:"mc",q:"Kwik vormt op glas bolle druppels en zakt in een dun glazen buisje juist omlaag. Wat volgt daaruit?",opts:["De cohesie in kwik is groter dan de adhesie tussen kwik en glas.", "De adhesie tussen kwik en glas is groter dan de cohesie.", "Kwik heeft geen cohesie.", "Kwik is lichter dan water."],a:0,uitleg:"Bij water en schoon glas is het andersom: daar kruipt de vloeistof omhoog."},
 {id:'bij2',rtti:"T2",ld:"rek",type:"getal",q:"Een elastiek van 20 cm is uitgerekt tot 26 cm. Bereken de relatieve rek in procent.",a:30,tol:0.3,eenheid:"%",fouten:[[23.1, "Deel door de beginlengte, niet door de eindlengte."], [130, "Dat is de nieuwe lengte in procent van de oude."]],uitleg:"ε = Δl / l₀ = 6 / 20 = 0,30 = 30 %."},
 {id:'bij3',rtti:"T1",ld:"rek",type:"mc",q:"Twee draden van hetzelfde materiaal hebben dezelfde relatieve rek. Draad A is twee keer zo lang als draad B. Wat weet je?",opts:["A is twee keer zoveel langer geworden als B.", "A en B zijn evenveel langer geworden.", "B is twee keer zoveel langer geworden als A.", "Je weet niets over de verlenging."],a:0,uitleg:"Δl = ε·l₀. Bij gelijke rek hoort bij een dubbele lengte een dubbele verlenging."},
 {id:'bij4',rtti:"T2",ld:"spanning",type:"mc",q:"Je vervangt een ronde draad door een draad met een twee keer zo grote diameter. De kracht blijft gelijk. Wat gebeurt er met de spanning?",opts:["Die wordt vier keer zo klein.", "Die wordt twee keer zo klein.", "Die blijft gelijk.", "Die wordt twee keer zo groot."],a:0,uitleg:"De doorsnede is ¼πd² en wordt dus vier keer zo groot. σ = F/A."},
 {id:'bij5',rtti:"T1",ld:"spanning",type:"getal",q:"Aan een kabel met een doorsnede van 5,0 mm² hangt een last van 600 N. Bereken de spanning in N/mm² (MPa).",a:120,tol:1.2,eenheid:"N/mm²",fouten:[[3000, "Je vermenigvuldigde. Deel de kracht door de doorsnede."]],uitleg:"σ = F/A = 600 / 5,0 = 120 N/mm²."},
 {id:'bij6',rtti:"T2",ld:"emod",type:"getal",q:"Een staaldraad (E = 2,0·10¹¹ Pa) van 3,0 m krijgt een spanning van 1,0·10⁸ Pa. Hoeveel mm wordt hij langer?",a:1.5,tol:0.015,eenheid:"mm",fouten:[[0.0015, "Dat is in meter."], [0.5, "Dat is de verlenging per meter. De draad is 3,0 m."]],uitleg:"ε = σ/E = 1,0·10⁸ / 2,0·10¹¹ = 5,0·10⁻⁴. Δl = 5,0·10⁻⁴ × 3,0 = 0,0015 m = 1,5 mm."},
 {id:'bij7',rtti:"I",ld:"cohesie",type:"mc",q:"Een paperclip blijft op het wateroppervlak liggen. Je doet een druppel afwasmiddel in het water. De paperclip zinkt. Wat doet het afwasmiddel?",opts:["Het maakt de aantrekking tussen de watermoleculen aan het oppervlak kleiner.", "Het maakt de paperclip zwaarder.", "Het maakt de aantrekking tussen de watermoleculen aan het oppervlak groter.", "Het maakt de dichtheid van het water veel kleiner."],a:0,uitleg:"Door cohesie gedraagt het oppervlak zich als een strak vlies. Afwasmiddel maakt dat vlies zwakker."},
 {id:'bij8',rtti:"I",ld:"cohesie",type:"mc",q:"Onder in een bakstenen muur zit vaak een laag die geen water doorlaat. Zonder die laag wordt de muur tot hoog boven de grond nat. Hoe komt dat?",opts:["Water kruipt omhoog door de kleine gaatjes in de steen.", "Water in de grond staat onder hoge druk en spuit omhoog.", "Water uit de grond is lichter dan lucht en stijgt op."],a:0,uitleg:"Steen zit vol dunne kanaaltjes. Daarin werkt capillaire werking, net als in een dun buisje."},
 {id:'bij9',rtti:"I",ld:"rek",type:"mc",q:"Een klimtouw rekt bij een val veel meer uit dan een staalkabel. Waarom is dat veiliger voor de klimmer?",opts:["De klimmer remt over een langere afstand af, dus de kracht is kleiner.", "De klimmer valt minder ver, dus de snelheid is kleiner.", "Het touw wordt dikker, dus de spanning is kleiner."],a:0,uitleg:"Bij een stugge kabel stopt de klimmer bijna meteen. Daar is een veel grotere kracht voor nodig."},
 {id:'bij10',rtti:"I",ld:"spanning",type:"mc",q:"Een lange staalkabel hangt recht naar beneden. Hij breekt bijna door zijn eigen gewicht. Je vervangt hem door een even lange kabel met een twee keer zo grote doorsnede. Helpt dat?",opts:["Nee, want het gewicht wordt ook twee keer zo groot.", "Ja, want de spanning wordt twee keer zo klein.", "Nee, want de spanning wordt twee keer zo groot.", "Ja, want een dikkere kabel rekt niet uit."],a:0,uitleg:"De kracht en de doorsnede worden allebei twee keer zo groot. σ = F/A blijft dus gelijk."},
 {id:'bij11',rtti:"I",ld:"spanning",type:"mc",q:"In een film is een mier in alle richtingen honderd keer zo groot. De mier bestaat uit hetzelfde materiaal. Wat gebeurt er met de spanning in de poten?",opts:["Die wordt honderd keer zo groot.", "Die blijft gelijk.", "Die wordt honderd keer zo klein.", "Die wordt een miljoen keer zo groot."],a:0,uitleg:"Het volume en het gewicht worden 100³ keer zo groot, de doorsnede van de poten 100² keer. De spanning wordt dus 100 keer zo groot. De poten breken."},
 {id:'bij12',rtti:"I",ld:"emod",type:"mc",q:"In gewapend beton zitten stalen staven vast in het beton. Het geheel wordt een klein beetje uitgerekt. Staal heeft een grotere elasticiteitsmodulus dan beton. In welk materiaal is de spanning het grootst?",opts:["in het staal", "in het beton", "in allebei even groot"],a:0,uitleg:"Staal en beton zitten aan elkaar vast en hebben dus dezelfde rek. Met σ = E·ε hoort bij de grootste E de grootste spanning."}
 ]
});
})();
