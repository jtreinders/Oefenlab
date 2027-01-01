/* Vragenbank: Potentiële energie en stabiliteit (hoger onderwijs, eerste jaar hbo en wo)
   Eigen vragen bij het lab Potentiële energie en stabiliteit (hoger-onderwijs/potentiele-energie/). Velden: zie banken/LEESMIJ.txt. */
(function(){
const LAB=['../hoger-onderwijs/potentiele-energie/index.html?tab=uitleg','Oefen dit bij Potentiële energie en stabiliteit'];
TOETSLAB.add({
 id:'potentiele-energie', vak:'hoger-onderwijs', titel:'Potentiële energie en stabiliteit', jaren:[6], niveaus:['vwo'],
 omschrijving:'Arbeid als integraal, conservatieve krachten, het energiediagram, kleine trillingen, effectieve potentiaal en massamiddelpunt.',
 leerdoelen:[
  {id:'arbeid',t:'Je kunt arbeid berekenen met een integraal en nagaan of een kracht conservatief is.',lab:LAB},
  {id:'kracht',t:'Je kunt met differentiëren van potentiële energie naar kracht gaan.',lab:LAB},
  {id:'diagram',t:'Je kunt een energiediagram lezen.',lab:LAB},
  {id:'trilling',t:'Je kunt evenwichten beoordelen en de frequentie van een kleine trilling berekenen.',lab:LAB},
  {id:'effectief',t:'Je kunt de effectieve potentiaal gebruiken bij een centrale kracht.',lab:LAB},
  {id:'midden',t:'Je kunt een massamiddelpunt berekenen en gebruiken.',lab:LAB},
 ],
 vragen:[
 {id:'pte01',rtti:'T1',ld:'arbeid',type:'getal',q:'Een kracht is F = 6·x² (in N, met x in m). Bereken de arbeid van x = 0 tot x = 2,0 m.',a:16,tol:0.32,eenheid:'J',fouten:[[48,'De kracht verandert onderweg. Integreer.'],[24,'Integreren geeft x³/3, niet x³/2.']],uitleg:'W = ∫6x² dx = 2·x³ = 2 × 8,0 = 16 J.'},
 {id:'pte02',rtti:'T1',ld:'arbeid',type:'getal',q:'Hoeveel arbeid kost het om een veer met k = 400 N/m van 0,10 m naar 0,20 m uit te rekken?',a:6,tol:0.12,eenheid:'J',fouten:[[2,'Trek de energie bij 0,10 m af van die bij 0,20 m.'],[8,'De veer was al 0,10 m uitgerekt.']],uitleg:'W = ½·400·(0,20² − 0,10²) = 6 J.'},
 {id:'pte03',rtti:'T2',ld:'arbeid',type:'mc',q:'Voor een krachtveld geldt ∂F<sub>x</sub>/∂y = ∂F<sub>y</sub>/∂x in het hele vlak. Wat volgt daaruit?',opts:['De arbeid hangt alleen van begin- en eindpunt af.','De kracht is overal even groot.','De arbeid is op elke weg nul.','Er is wrijving.'],a:0,uitleg:'Zo’n veld is conservatief. Je kunt er een potentiële energie bij maken.'},
 {id:'pte04',rtti:'T1',ld:'kracht',type:'getal',q:'U = 3·x² − 12·x (in J, met x in m). Bereken de kracht op x = 5,0 m. Gebruik een minteken als de kracht naar links wijst.',a:-18,tol:0.36,eenheid:'N',fouten:[[18,'F = −dU/dx. Let op het minteken.'],[-15,'Dat is U met een minteken. Differentieer eerst.']],uitleg:'dU/dx = 6·x − 12 = 18, dus F = −18 N.'},
 {id:'pte05',rtti:'T1',ld:'kracht',type:'mc',q:'Hoe staat de kracht ten opzichte van de lijnen met gelijke potentiële energie?',opts:['Loodrecht erop, naar lagere U.','Loodrecht erop, naar hogere U.','Evenwijdig aan de lijn.','Dat hangt af van de snelheid.'],a:0,uitleg:'F = −∇U. De gradiënt wijst naar de sterkste stijging van U.'},
 {id:'pte06',rtti:'T2',ld:'kracht',type:'getal',q:'U = 2·x²·y (in J, met x en y in m). Bereken de grootte van de kracht in het punt (1,0; 2,0).',a:8.246,tol:0.16,eenheid:'N',fouten:[[10,'Tel de componenten op met Pythagoras.']],uitleg:'F<sub>x</sub> = −4·x·y = −8 en F<sub>y</sub> = −2·x² = −2. F = √(64 + 4) = 8,25 N.'},
 {id:'pte07',rtti:'R',ld:'diagram',type:'mc',q:'Wat is een keerpunt in een energiediagram?',opts:['Een plek waar U gelijk is aan de totale energie.','Een plek waar U minimaal is.','Een plek waar de kracht nul is.','Een plek waar U nul is.'],a:0,uitleg:'Daar is de kinetische energie nul. Het deeltje keert om.'},
 {id:'pte08',rtti:'T1',ld:'diagram',type:'getal',q:'Een deeltje van 0,50 kg heeft totale energie 9,0 J. Op een plek is U = 5,0 J. Hoe snel gaat het daar?',a:4,tol:0.08,eenheid:'m/s',fouten:[[6,'Trek U af van de totale energie.'],[2.828,'½·m·v² = 4,0 J. Vergeet de ½ niet.']],uitleg:'½·m·v² = 9,0 − 5,0 = 4,0 J. v = √(2 × 4,0/0,50) = 4 m/s.'},
 {id:'pte09',rtti:'T1',ld:'diagram',type:'jo',q:'Een deeltje beweegt zonder wrijving in een potentiaaldal. Klopt de bewering?',rij:[['In het laagste punt is de snelheid het grootst.',true],['In het laagste punt is de kracht het grootst.',false],['In een keerpunt is de kracht altijd nul.',false],['De totale energie blijft gelijk.',true]],p:4,uitleg:'De kracht is de helling van de kromme. In het dal is die nul, in een keerpunt meestal niet.'},
 {id:'pte10',rtti:'T1',ld:'trilling',type:'mc',q:'Wanneer is een evenwicht stabiel?',opts:['als U′ = 0 en U″ > 0','als U′ = 0 en U″ < 0','als U = 0','als U′ > 0'],a:0,uitleg:'U heeft dan een minimum. De kracht duwt terug naar het evenwicht.'},
 {id:'pte11',rtti:'T1',ld:'trilling',type:'getal',q:'U = 8·(x − 1)² + 3 (in J, met x in m). Een deeltje van 0,25 kg trilt om het evenwicht. Bereken ω.',a:8,tol:0.16,eenheid:'rad/s',fouten:[[5.657,'U″ = 16, niet 8.'],[64,'Neem nog de wortel.']],uitleg:'U″ = 16 J/m². ω = √(16/0,25) = 8 rad/s.'},
 {id:'pte12',rtti:'T2',ld:'trilling',type:'getal',q:'U = x⁴ − 2·x² (in J, met x in m). Bereken ω voor kleine trillingen van een deeltje van 2,0 kg om het evenwicht bij x = 1,0 m.',a:2,tol:0.04,eenheid:'rad/s',fouten:[[1.414,'Reken U″ = 12·x² − 4 uit bij x = 1,0.'],[4,'Neem nog de wortel.']],uitleg:'U″ = 12·x² − 4 = 8 J/m². ω = √(8/2,0) = 2 rad/s.'},
 {id:'pte13',rtti:'T1',ld:'effectief',type:'mc',q:'Waar komt de term L²/(2·m·r²) in de effectieve potentiaal vandaan?',opts:['van de kinetische energie van het ronddraaien','van de zwaartekracht','van wrijving','van een echte afstotende kracht'],a:0,uitleg:'Het impulsmoment L is constant. Daardoor kun je ½·m·r²·ω² schrijven als een functie van r.'},
 {id:'pte14',rtti:'T1',ld:'effectief',type:'mc',q:'Een planeet heeft de laagste energie die bij zijn impulsmoment kan. Wat voor baan is dat?',opts:['een cirkel','een lange ellips','een parabool','een rechte lijn door de zon'],a:0,uitleg:'In het minimum van U<sub>eff</sub> verandert r niet.'},
 {id:'pte15',rtti:'T2',ld:'effectief',type:'getal',q:'Neem U<sub>eff</sub> = L²/(2·m·r²) − C/r met L = 2,0, m = 1,0 en C = 8,0 (SI-eenheden). Bereken de straal van de cirkelbaan.',a:0.5,tol:0.01,eenheid:'m',fouten:[[0.25,'Daar is U<sub>eff</sub> nul, niet minimaal.']],uitleg:'dU<sub>eff</sub>/dr = 0 geeft r = L²/(m·C) = 4,0/8,0 = 0,5 m.'},
 {id:'pte16',rtti:'T1',ld:'midden',type:'getal',q:'Een massa van 2,0 kg ligt op x = 1,0 m en een massa van 6,0 kg op x = 3,0 m. Bereken x van het massamiddelpunt.',a:2.5,tol:0.05,eenheid:'m',fouten:[[2,'De zwaardere massa telt zwaarder mee.'],[1.5,'Je hebt de massa’s verwisseld.']],uitleg:'x = (2,0 × 1,0 + 6,0 × 3,0)/8,0 = 2,5 m.'},
 {id:'pte17',rtti:'T2',ld:'midden',type:'getal',q:'Een staaf van 3,0 m heeft een massa per meter die evenredig is met x. Bereken x van het massamiddelpunt.',a:2,tol:0.04,eenheid:'m',fouten:[[1.5,'De staaf is niet overal even zwaar.']],uitleg:'x = ∫x² dx/∫x dx = (L³/3)/(L²/2) = ⅔·L = 2 m.'},
 {id:'pte18',rtti:'T2',ld:'midden',type:'mc',q:'Een vuurpijl ontploft in de lucht. Er is geen luchtweerstand. Wat doet het massamiddelpunt van alle stukken, zolang er geen stuk de grond raakt?',opts:['Het volgt dezelfde parabool als zonder ontploffing.','Het valt recht omlaag.','Het schiet omhoog.','Het staat stil.'],a:0,uitleg:'De krachten van de ontploffing zijn inwendig. Samen zijn ze nul.'},
 ]
});
})();
