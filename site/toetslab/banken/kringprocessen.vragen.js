/* Vragenbank: Kringprocessen (hoger onderwijs, eerste jaar)
   Eigen vragen bij het lab Kringprocessen (hoger-onderwijs/kringprocessen/): Arbeid, eerste hoofdwet, adiabaat, kringprocessen, rendement en COP. W is de arbeid door het gas: ΔU = Q − W.
   Velden: zie banken/LEESMIJ.txt. */
(function(){
const LAB=['../hoger-onderwijs/kringprocessen/index.html?tab=uitleg','Oefen dit bij Kringprocessen'];
TOETSLAB.add({
 id:'kringprocessen', vak:'hoger-onderwijs', titel:'Kringprocessen', jaren:[6], niveaus:['vwo'],
 omschrijving:'Arbeid in het (p,V)-diagram, de eerste hoofdwet, isotherm en adiabaat, kringprocessen, rendement en warmtepompen. W is hier de arbeid door het gas: ΔU = Q − W.',
 leerdoelen:[
  {id:'arbeid',t:'Je kunt de arbeid door een gas bepalen uit een (p,V)-diagram.',lab:LAB},
  {id:'wet',t:'Je kunt rekenen met de eerste hoofdwet: ΔU = Q − W.',lab:LAB},
  {id:'adiabaat',t:'Je kunt rekenen aan een isotherme en een adiabatische verandering.',lab:LAB},
  {id:'kring',t:'Je kunt warmte, arbeid en rendement van een kringproces berekenen.',lab:LAB},
  {id:'motor',t:'Je kunt het rendement van een motor vergelijken met het maximum van Carnot.',lab:LAB},
  {id:'koel',t:'Je kunt de COP van een koelkast en een warmtepomp berekenen.',lab:LAB},
 ],
 vragen:[
 {id:'krp01',rtti:'T1',ld:'arbeid',type:'getal',q:'Een gas zet uit van 4,0 L naar 12,0 L bij een constante druk van 150 kPa. Bereken de arbeid door het gas.',a:1200,tol:18,eenheid:'J',fouten:[[1800,'Neem de verandering van het volume, niet het eindvolume.'],[1.2,'1 kPa·L is 1 J.']],uitleg:'W = p·ΔV = 150 kPa × 8,0 L = 1200 J. Handig: 1 kPa·L = 1 J.'},
 {id:'krp02',rtti:'T2',ld:'arbeid',type:'getal',q:'1,00 mol ideaal gas zet isotherm uit bij 350 K tot het volume 3 keer zo groot is. Bereken de arbeid door het gas in kJ.',a:3.2,tol:0.048,eenheid:'kJ',fouten:[[8.73,'Neem de logaritme van de verhouding van de volumes.'],[1.39,'Gebruik ln, niet log.']],uitleg:'W = n·R·T·ln(V₂/V₁) = 1,00 × 8,314 × 350 × ln 3 = 3197 J = 3,20 kJ.'},
 {id:'krp03',rtti:'R',ld:'arbeid',type:'mc',q:'Wat stelt de oppervlakte onder de lijn in een (p,V)-diagram voor?',opts:['de warmte die erin gaat','de arbeid door het gas','de inwendige energie','het rendement'],a:1,uitleg:'W = ∫ p dV. Dat is de oppervlakte onder de lijn.'},
 {id:'krp04',rtti:'T1',ld:'wet',type:'getal',q:'Een gas krijgt 800 J warmte en verricht 300 J arbeid. Bereken de verandering van de inwendige energie.',a:500,tol:7.5,eenheid:'J',fouten:[[1100,'De arbeid die het gas verricht, gaat eraf.']],uitleg:'ΔU = Q − W = 800 − 300 = 500 J.'},
 {id:'krp05',rtti:'T1',ld:'wet',type:'getal',q:'Je perst een gas samen en verricht daarbij 600 J arbeid op het gas. Het gas staat 250 J warmte af. Bereken ΔU.',a:350,tol:5.3,eenheid:'J',fouten:[[850,'De warmte gaat eruit. Q is dus negatief.'],[-850,'Arbeid op het gas maakt de inwendige energie groter.']],uitleg:'Q = −250 J en W = −600 J. ΔU = −250 − (−600) = 350 J.'},
 {id:'krp06',rtti:'T2',ld:'wet',type:'mc',q:'Een ideaal gas gaat langs twee wegen van toestand A naar toestand B. Wat is bij beide wegen gelijk?',opts:['Q','W','ΔU','Q en W'],a:2,uitleg:'U hangt alleen af van de toestand. Q en W hangen af van de weg.'},
 {id:'krp07',rtti:'T1',ld:'adiabaat',type:'mc',q:'Je perst een gas snel samen in een goed geïsoleerde cilinder. Wat gebeurt er?',opts:['De temperatuur stijgt, want de arbeid wordt inwendige energie.','De temperatuur blijft gelijk, want er gaat geen warmte in.','De temperatuur daalt, want het volume wordt kleiner.','De temperatuur stijgt, want er gaat warmte in.'],a:0,uitleg:'Q = 0. De arbeid op het gas wordt helemaal inwendige energie.'},
 {id:'krp08',rtti:'T2',ld:'adiabaat',type:'getal',q:'Lucht van 300 K (γ = 1,40) wordt adiabatisch samengeperst tot een tiende van het volume. Bereken de eindtemperatuur.',a:754,tol:11,eenheid:'K',fouten:[[3000,'Gebruik de macht γ − 1.'],[7540,'De macht is γ − 1 = 0,40, niet γ.']],uitleg:'T₂ = T₁·(V₁/V₂)^(γ−1) = 300 × 10^0,40 = 754 K.'},
 {id:'krp09',rtti:'T1',ld:'adiabaat',type:'getal',q:'Helium (γ = 5/3) van 100 kPa wordt adiabatisch samengeperst tot de helft van het volume. Bereken de einddruk.',a:317,tol:4.8,eenheid:'kPa',fouten:[[200,'Dat geldt voor een isotherm. Gebruik hier de macht γ.']],uitleg:'p₂ = p₁·(V₁/V₂)^γ = 100 × 2^(5/3) = 317 kPa.'},
 {id:'krp10',rtti:'T1',ld:'kring',type:'getal',q:'Een motor neemt per ronde 1500 J warmte op en staat 1050 J af. Bereken het rendement in procenten.',a:30,tol:0.45,eenheid:'%',fouten:[[70,'Dat is het deel dat als warmte verloren gaat.'],[42.9,'Deel door de opgenomen warmte.']],uitleg:'De arbeid is 1500 − 1050 = 450 J. η = 450/1500 = 30 %.'},
 {id:'krp11',rtti:'T1',ld:'kring',type:'getal',q:'Een kringproces is in het (p,V)-diagram een rechthoek tussen 100 en 250 kPa en tussen 2,0 en 6,0 L. Bereken de netto-arbeid per ronde.',a:600,tol:9,eenheid:'J',fouten:[[1000,'Trek de arbeid van de terugweg eraf.']],uitleg:'W = 150 kPa × 4,0 L = 600 J.'},
 {id:'krp12',rtti:'R',ld:'kring',type:'mc',q:'Wat is ΔU na precies één hele ronde van een kringproces?',opts:['gelijk aan de netto-arbeid','gelijk aan de opgenomen warmte','altijd positief','nul'],a:3,uitleg:'Het gas is terug in de begintoestand. U is dan ook weer gelijk.'},
 {id:'krp13',rtti:'T1',ld:'motor',type:'getal',q:'Bereken het hoogst mogelijke rendement van een motor tussen 800 K en 320 K, in procenten.',a:60,tol:0.9,eenheid:'%',fouten:[[40,'Dat is de verhouding van de temperaturen. Trek die van 1 af.']],uitleg:'η = 1 − 320/800 = 0,60 = 60 %.'},
 {id:'krp14',rtti:'T1',ld:'motor',type:'getal',q:'Een ideale ottomotor heeft een compressieverhouding van 10 en γ = 1,40. Bereken het rendement in procenten.',a:60.2,tol:0.9,eenheid:'%',fouten:[[90,'Gebruik de macht γ − 1.']],uitleg:'η = 1 − 1/10^0,40 = 0,602 = 60,2 %.'},
 {id:'krp15',rtti:'T2',ld:'motor',type:'mc',q:'Iemand verkoopt een motor die tussen 500 K en 300 K een rendement van 45 % haalt. Wat klopt?',opts:['Dat kan, want het is minder dan 100 %.','Dat kan niet, want het maximum is 40 %.','Dat kan, want het maximum is 60 %.','Dat kan alleen als er geen wrijving is.'],a:1,uitleg:'1 − 300/500 = 0,40. Geen enkele motor komt daarboven.'},
 {id:'krp16',rtti:'T1',ld:'koel',type:'getal',q:'Een warmtepomp gebruikt 1,2 kWh elektrische energie en levert 4,8 kWh warmte. Bereken de COP.',a:4,tol:0.06,fouten:[[3,'Dat is de COP als koelkast. Deel de geleverde warmte door de arbeid.'],[0.25,'Deel de warmte door de arbeid.']],uitleg:'COP = 4,8/1,2 = 4,0.'},
 {id:'krp17',rtti:'T2',ld:'koel',type:'getal',q:'Bereken de hoogst mogelijke COP van een warmtepomp die warmte levert bij 313 K en warmte opneemt bij 273 K.',a:7.83,tol:0.12,fouten:[[6.83,'Voor verwarmen staat de hoge temperatuur boven de streep.']],uitleg:'COP = 313/(313 − 273) = 7,8.'},
 {id:'krp18',rtti:'T2',ld:'koel',type:'mc',q:'Waarom werkt een warmtepomp beter met vloerverwarming dan met kleine, hete radiatoren?',opts:['Het water hoeft minder warm te zijn, dus het temperatuurverschil is kleiner.','De vloer heeft een betere isolatie.','Het water stroomt sneller door de vloer.','De warmtepomp hoeft dan geen warmte van buiten op te nemen.'],a:0,uitleg:'De hoogst mogelijke COP is T(warm)/(T(warm) − T(koud)). Een kleiner verschil geeft een hogere COP.'},
 ]
});
})();
