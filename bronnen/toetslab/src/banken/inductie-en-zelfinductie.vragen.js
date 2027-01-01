/* Vragenbank: Inductie en zelfinductie (hoger onderwijs, eerste jaar hbo/wo)
   Eigen vragen bij het lab Inductie en zelfinductie (hoger-onderwijs/inductie-en-zelfinductie/).
   Velden: zie banken/LEESMIJ.txt. */
(function(){
const L=['../hoger-onderwijs/inductie-en-zelfinductie/index.html?tab=uitleg','Oefen dit bij Inductie en zelfinductie'];
TOETSLAB.add({
 id:'inductie-en-zelfinductie', vak:'hoger-onderwijs', titel:'Inductie en zelfinductie', jaren:[6], niveaus:['vwo'],
 omschrijving:'De wetten van Faraday en Lenz, een staaf op rails, zelfinductie, de RL-kring en energie in het magnetische veld.',
 leerdoelen:[
  {id:'faraday',t:'Je kunt de inductiespanning berekenen uit de verandering van de flux.',lab:L},
  {id:'lenz',t:'Je kunt met de wet van Lenz de richting van de inductiestroom bepalen.',lab:L},
  {id:'bewegen',t:'Je kunt spanning, stroom en kracht berekenen bij een staaf die in een veld beweegt.',lab:L},
  {id:'zelfinductie',t:'Je kunt rekenen aan zelfinductie en de spanning over een spoel.',lab:L},
  {id:'rl',t:'Je kunt de stroom in een RL-kring berekenen.',lab:L},
  {id:'energie',t:'Je kunt de energie in een magnetisch veld berekenen.',lab:L},
 ],
 vragen:[
 {id:'iz01',rtti:'T1',ld:'faraday',type:'getal',q:'Een spoel heeft 200 windingen van 15 cm². Het veld staat loodrecht op de windingen en stijgt met 0,40 T/s. Hoe groot is de spanning, in V?',a:0.12,tol:0.0024,eenheid:'V',fouten:[[1200,'1 cm² is 10⁻⁴ m².','omrekenen'],[0.0006,'Vergeet het aantal windingen niet.','formule']],uitleg:'U = N·A·dB/dt = 200 × 1,5 × 10⁻³ × 0,40 = 0,12 V.'},
 {id:'iz02',rtti:'T1',ld:'faraday',type:'mc',q:'De flux door een winding is Φ(t) = 3t² − 2t, in Wb. Hoe groot is de inductiespanning op t = 2 s, zonder op het teken te letten?',opts:['10 V','8 V','12 V','6 V'],a:0,uitleg:'dΦ/dt = 6t − 2 = 10 Wb/s, dus 10 V.'},
 {id:'iz03',rtti:'T2',ld:'faraday',type:'mc',q:'Een spoel draait twee keer zo snel in hetzelfde veld. Wat gebeurt er met de maximale spanning?',opts:['Die verdubbelt.','Die blijft gelijk.','Die wordt vier keer zo groot.','Die halveert.'],a:0,uitleg:'U(max) = N·B·A·ω. De spanning is evenredig met ω.'},
 {id:'iz04',rtti:'T1',ld:'lenz',type:'mc',q:'Een ring ligt in een veld dat naar je toe wijst. Het veld wordt sterker. Welke kant loopt de stroom op?',opts:['met de klok mee','tegen de klok in','er loopt geen stroom','de stroom wisselt steeds van richting'],a:0,uitleg:'De ring maakt een veld van je af. Met de rechterhand: duim van je af, vingers met de klok mee.'},
 {id:'iz05',rtti:'R',ld:'lenz',type:'mc',q:'Waar werkt de inductiestroom volgens Lenz tegenin?',opts:['tegen de verandering van de flux','tegen het magnetische veld zelf','tegen de stroom van de bron','tegen de weerstand van de draad'],a:0,uitleg:'Neemt de flux af, dan versterkt de inductiestroom het veld juist.'},
 {id:'iz06',rtti:'I',ld:'lenz',type:'mc',q:'Waarom zou het in strijd zijn met behoud van energie als de inductiestroom de verandering versterkte?',opts:['Een klein duwtje zou dan vanzelf steeds meer energie opleveren.','De weerstand van de ring zou dan nul worden.','De lading van de ring zou dan toenemen.','Het magnetische veld zou dan verdwijnen.'],a:0,uitleg:'De magneet zou versnellen en de ring zou warm worden, zonder dat iemand arbeid verricht.'},
 {id:'iz07',rtti:'T1',ld:'bewegen',type:'getal',q:'Een staaf van 50 cm beweegt met 6,0 m/s loodrecht op een veld van 0,20 T. Hoe groot is de inductiespanning, in V?',a:0.6,tol:0.012,eenheid:'V',fouten:[[60,'Reken cm om naar m.','omrekenen']],uitleg:'U = B·ℓ·v = 0,20 × 0,50 × 6,0 = 0,60 V.'},
 {id:'iz08',rtti:'T2',ld:'bewegen',type:'getal',q:'Een staaf van 40 cm glijdt over rails in een veld van 0,50 T. De stroom is 3,0 A. Hoe hard moet je trekken om de snelheid gelijk te houden, in N?',a:0.6,tol:0.012,eenheid:'N',fouten:[[60,'Reken cm om naar m.','omrekenen']],uitleg:'F = B·I·ℓ = 0,50 × 3,0 × 0,40 = 0,60 N.'},
 {id:'iz09',rtti:'T2',ld:'bewegen',type:'mc',q:'Je trekt een staaf met vaste snelheid over rails. Waar blijft de energie die jij levert?',opts:['Die wordt warmte in de weerstand.','Die wordt bewegingsenergie van de staaf.','Die gaat naar het magnetische veld.','Die verdwijnt.'],a:0,uitleg:'De snelheid blijft gelijk. Jouw vermogen F·v is gelijk aan U·I.'},
 {id:'iz10',rtti:'T1',ld:'zelfinductie',type:'getal',q:'De stroom in een spoel van 50 mH verandert in 2,0 ms gelijkmatig van 3,0 A naar 1,0 A. Hoe groot is de spanning over de spoel, in V?',a:50,tol:1,eenheid:'V',fouten:[[75,'Neem de verandering van de stroom.','formule'],[0.05,'Reken ms om naar s.','omrekenen']],uitleg:'U = L·ΔI/Δt = 0,050 × 2,0/0,0020 = 50 V.'},
 {id:'iz11',rtti:'T2',ld:'zelfinductie',type:'mc',q:'Een spoel krijgt drie keer zoveel windingen bij dezelfde lengte en doorsnede. Wat gebeurt er met L?',opts:['Die wordt negen keer zo groot.','Die wordt drie keer zo groot.','Die blijft gelijk.','Die wordt drie keer zo klein.'],a:0,uitleg:'L = μ₀·N²·A/ℓ. Het aantal windingen staat in het kwadraat.'},
 {id:'iz12',rtti:'R',ld:'zelfinductie',type:'mc',q:'Wanneer staat er geen spanning over een ideale spoel?',opts:['als de stroom niet verandert','als de stroom maximaal snel stijgt','als de stroom net wordt ingeschakeld','als de stroom snel daalt'],a:0,uitleg:'U = L·dI/dt. Bij een constante stroom is dI/dt nul.'},
 {id:'iz13',rtti:'T1',ld:'rl',type:'getal',q:'Een spoel van 200 mH en een weerstand van 50 Ω staan in serie. Hoe groot is de tijdconstante, in ms?',a:4,tol:0.08,eenheid:'ms',fouten:[[250,'τ = L/R, niet R/L.','formule'],[10,'Bij een spoel deel je door R.','formule']],uitleg:'τ = L/R = 0,200/50 = 4,0 ms.'},
 {id:'iz14',rtti:'T2',ld:'rl',type:'getal',q:'Een spoel en een weerstand van 6,0 Ω worden aangesloten op 12 V. Hoe groot is de stroom na precies één tijdconstante, in A?',a:1.26,tol:0.0252,eenheid:'A',fouten:[[0.736,'Dat ontbreekt nog. Trek het van de eindwaarde af.','formule'],[2,'Dat is de eindwaarde.','formule']],uitleg:'I = (12/6,0) × (1 − e⁻¹) = 2,0 × 0,632 = 1,3 A.'},
 {id:'iz15',rtti:'R',ld:'rl',type:'mc',q:'Hoe groot is de stroom direct na het inschakelen van een RL-kring?',opts:['nul','U/R','de helft van U/R','oneindig groot'],a:0,uitleg:'De stroom door een spoel kan niet springen. Hij begint bij nul.'},
 {id:'iz16',rtti:'T1',ld:'energie',type:'getal',q:'Door een spoel van 0,40 H loopt 5,0 A. Hoeveel energie zit er in het veld, in J?',a:5,tol:0.1,eenheid:'J',fouten:[[10,'Vergeet de factor ½ niet.','formule'],[1,'De stroom staat in het kwadraat.','formule']],uitleg:'E = ½·L·I² = ½ × 0,40 × 5,0² = 5,0 J.'},
 {id:'iz17',rtti:'T2',ld:'energie',type:'mc',q:'Je maakt het veld in een spoel drie keer zo sterk. Wat gebeurt er met de energie per kubieke meter?',opts:['Die wordt negen keer zo groot.','Die wordt drie keer zo groot.','Die wordt zes keer zo groot.','Die blijft gelijk.'],a:0,uitleg:'u = B²/(2·μ₀). B staat in het kwadraat.'},
 {id:'iz18',rtti:'I',ld:'energie',type:'mc',q:'Je onderbreekt de stroom door een grote spoel met een schakelaar. Er springt een vonk over. Hoe komt dat?',opts:['De stroom daalt heel snel, dus de spoel geeft een heel hoge spanning.','De spoel heeft ineens geen weerstand meer.','De bron geeft een hogere spanning.','De lading in de spoel springt over.'],a:0,uitleg:'U = L·dI/dt. De energie ½·L·I² komt vrij in de vonk.'},
 ]
});
})();
