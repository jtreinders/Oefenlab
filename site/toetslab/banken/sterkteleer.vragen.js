/* Vragenbank: Sterkteleer (hoger onderwijs, eerste jaar hbo en wo)
   Eigen vragen bij het lab Sterkteleer (hoger-onderwijs/sterkteleer/). Velden: zie banken/LEESMIJ.txt. */
(function(){
const LAB=['../hoger-onderwijs/sterkteleer/index.html?tab=uitleg','Oefen dit bij Sterkteleer'];
TOETSLAB.add({
 id:'sterkteleer', vak:'hoger-onderwijs', titel:'Sterkteleer', jaren:[6], niveaus:['vwo'],
 omschrijving:'Spanning en rek, temperatuur, buiging, doorbuiging, afschuiving, torsie, knik en de cirkel van Mohr.',
 leerdoelen:[
  {id:'trek',t:'Je kunt rekenen met spanning, rek en temperatuur.',lab:LAB},
  {id:'buiging',t:'Je kunt buigspanning en doorbuiging berekenen.',lab:LAB},
  {id:'schuif',t:'Je kunt schuifspanning berekenen in bouten en assen.',lab:LAB},
  {id:'knik',t:'Je kunt de kniklast berekenen.',lab:LAB},
  {id:'mohr',t:'Je kunt hoofdspanningen vinden met de cirkel van Mohr.',lab:LAB},
 ],
 vragen:[
 {id:'stk01',rtti:'T1',ld:'trek',type:'getal',q:'Aan een staaf met een doorsnede van 50 mm² hangt 6,0 kN. Bereken de spanning.',a:120,tol:2.4,eenheid:'MPa',fouten:[[0.12,'6,0 kN is 6000 N. 1 N/mm² = 1 MPa.']],uitleg:'σ = F/A = 6000/50 = 120 N/mm² = 120 MPa.'},
 {id:'stk02',rtti:'T1',ld:'trek',type:'getal',q:'Een stalen staaf (E = 210 GPa) van 2,0 m staat onder een spanning van 105 MPa. Bereken de verlenging.',a:1,tol:0.02,eenheid:'mm',fouten:[[0.5,'Dat is de rek in promille. Vermenigvuldig met de lengte.']],uitleg:'ε = 105/210 000 = 5,0·10⁻⁴. ΔL = ε·L = 1 mm.'},
 {id:'stk03',rtti:'T1',ld:'trek',type:'getal',q:'Een ingeklemde stalen staaf (E = 210 GPa, α = 12·10⁻⁶ per K) wordt 40 K warmer en kan niet uitzetten. Bereken de grootte van de spanning.',a:100.8,tol:2,eenheid:'MPa',fouten:[[0.48,'Dat is de rek in promille. Vermenigvuldig met E.']],uitleg:'σ = E·α·ΔT = 210 000 × 12·10⁻⁶ × 40 = 101 MPa.'},
 {id:'stk04',rtti:'T2',ld:'trek',type:'mc',q:'De staaf die niet kan uitzetten, wordt twee keer zo lang genomen. Wat gebeurt er met de spanning door het opwarmen?',opts:['Die blijft gelijk.','Die wordt twee keer zo groot.','Die wordt half zo groot.','Die wordt vier keer zo groot.'],a:0,uitleg:'σ = E·α·ΔT. De lengte valt weg.'},
 {id:'stk05',rtti:'T1',ld:'trek',type:'jo',q:'Klopt de bewering over het spanning-rekdiagram van zacht staal?',rij:[['De helling van het eerste rechte stuk is E.',true],['Boven de vloeigrens veert de staaf helemaal terug.',false],['Een sterkere staalsoort heeft een veel grotere E.',false],['De treksterkte is de hoogste spanning in het diagram.',true]],p:4,uitleg:'E is voor alle staalsoorten ongeveer 210 GPa. Na vloeien blijft er een rek over.'},
 {id:'stk06',rtti:'T1',ld:'buiging',type:'getal',q:'Een balk heeft een rechthoekige doorsnede, 50 mm breed en 120 mm hoog. Bereken het oppervlaktetraagheidsmoment voor buigen om de horizontale as. Geef het antwoord in 10⁶ mm⁴.',a:7.2,tol:0.14,eenheid:'·10⁶ mm⁴',fouten:[[1.25,'De hoogte moet tot de derde macht.'],[86.4,'Deel nog door 12.']],uitleg:'I = b·h³/12 = 50 × 120³/12 = 7,2·10⁶ mm⁴.'},
 {id:'stk07',rtti:'T1',ld:'buiging',type:'getal',q:'In een balk van 200 mm hoog is het moment 12 kN·m. I = 40·10⁶ mm⁴. Bereken de grootste buigspanning.',a:30,tol:0.6,eenheid:'MPa',fouten:[[60,'y is de afstand tot het midden: de helft van de hoogte.']],uitleg:'σ = M·y/I = 12·10⁶ × 100/(40·10⁶) = 30 MPa.'},
 {id:'stk08',rtti:'T1',ld:'buiging',type:'mc',q:'Waar is de normaalspanning door buiging nul?',opts:['in de neutrale lijn','aan de bovenrand','aan de onderrand','nergens'],a:0,uitleg:'Boven is er druk en onder trek, of andersom. Ertussen is de spanning nul.'},
 {id:'stk09',rtti:'T2',ld:'buiging',type:'mc',q:'Een balk op twee steunpunten met een last in het midden wordt twee keer zo lang. Hoeveel keer zo groot wordt de doorbuiging?',opts:['8 keer','2 keer','4 keer','16 keer'],a:0,uitleg:'w = F·L³/(48·E·I).'},
 {id:'stk10',rtti:'T2',ld:'buiging',type:'mc',q:'Waarom zit in een I-profiel het meeste materiaal in de flenzen?',opts:['Ver van de neutrale lijn telt materiaal het meest mee voor I.','Daar is de schuifspanning het grootst.','Dan wordt de balk zwaarder.','Daar is de buigspanning nul.'],a:0,uitleg:'In I staat de afstand tot de neutrale lijn in het kwadraat.'},
 {id:'stk11',rtti:'T1',ld:'schuif',type:'getal',q:'Een bout met een doorsnede van 80 mm² houdt drie platen bij elkaar en wordt op twee plekken afgeschoven. De kracht is 8,0 kN. Bereken de schuifspanning.',a:50,tol:1,eenheid:'MPa',fouten:[[100,'Er zijn twee snijvlakken.']],uitleg:'τ = F/(2·A) = 8000/160 = 50 MPa.'},
 {id:'stk12',rtti:'T1',ld:'schuif',type:'getal',q:'Op een massieve as met diameter 40 mm werkt een wringend moment van 500 N·m. Bereken de grootste schuifspanning.',a:39.79,tol:0.8,eenheid:'MPa',fouten:[[19.89,'J = π·d⁴/32 en r = d/2. Samen τ = 16·T/(π·d³).'],[4.974,'Je hebt d ingevuld op de plek van r.']],uitleg:'τ = 16·T/(π·d³) = 16 × 500 000/(π × 64 000) = 39,8 MPa.'},
 {id:'stk13',rtti:'T2',ld:'schuif',type:'mc',q:'De diameter van een massieve as wordt twee keer zo groot. Het wringend moment blijft gelijk. Wat gebeurt er met de grootste schuifspanning?',opts:['Die wordt 8 keer zo klein.','Die wordt 2 keer zo klein.','Die wordt 4 keer zo klein.','Die wordt 16 keer zo klein.'],a:0,uitleg:'τ = 16·T/(π·d³). De draaihoek wordt 16 keer zo klein.'},
 {id:'stk14',rtti:'T1',ld:'knik',type:'getal',q:'Een kolom van 3,0 m is aan beide kanten scharnierend. E = 210 GPa en I = 2,0·10⁶ mm⁴. Bereken de kniklast.',a:460.6,tol:9.2,eenheid:'kN',fouten:[[146.6,'In de formule staat π².'],[1382,'Kwadrateer de lengte.']],uitleg:'F<sub>k</sub> = π²·E·I/L² = 461 kN.'},
 {id:'stk15',rtti:'T1',ld:'knik',type:'mc',q:'Een kolom is onderin ingeklemd en bovenin vrij. Hoe groot is de kniklast vergeleken met dezelfde kolom met twee scharnieren?',opts:['4 keer zo klein','2 keer zo klein','gelijk','4 keer zo groot'],a:0,uitleg:'De kniklengte is 2·L. Die staat in het kwadraat.'},
 {id:'stk16',rtti:'T2',ld:'knik',type:'mc',q:'Helpt een sterkere staalsoort tegen het knikken van een slanke kolom?',opts:['Nee, want E is bijna gelijk.','Ja, de kniklast is evenredig met de vloeigrens.','Ja, want sterk staal is zwaarder.','Nee, want knik hangt alleen van de massa af.'],a:0,uitleg:'In F<sub>k</sub> = π²·E·I/(K·L)² staat geen vloeigrens. Een grotere I helpt wel.'},
 {id:'stk17',rtti:'T1',ld:'mohr',type:'getal',q:'In een punt is σ<sub>x</sub> = 80 MPa, σ<sub>y</sub> = 20 MPa en τ = 40 MPa. Bereken de grootste hoofdspanning.',a:100,tol:2,eenheid:'MPa',fouten:[[50,'Dat is de straal. Tel het midden van de cirkel erbij op.'],[140,'Gebruik Pythagoras voor de straal.']],uitleg:'C = 50, R = √(30² + 40²) = 50. σ<sub>1</sub> = C + R = 100 MPa.'},
 {id:'stk18',rtti:'T1',ld:'mohr',type:'getal',q:'Een staaf wordt alleen op trek belast met 90 MPa. Bereken de grootste schuifspanning in een schuin vlak.',a:45,tol:0.9,eenheid:'MPa',fouten:[[90,'De straal is de helft van het verschil tussen de hoofdspanningen.']],uitleg:'R = (90 − 0)/2 = 45 MPa, onder 45°.'},
 {id:'stk19',rtti:'T2',ld:'mohr',type:'mc',q:'Je draait het vlak in het materiaal 30°. Hoeveel graden ga je verder op de cirkel van Mohr?',opts:['60°','30°','15°','90°'],a:0,uitleg:'Hoeken op de cirkel zijn twee keer zo groot als in het materiaal.'},
 ]
});
})();
