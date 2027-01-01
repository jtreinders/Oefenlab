/* Vragenbank: Wisselstroom met complexe getallen (hoger onderwijs, eerste jaar hbo/wo)
   Eigen vragen bij het lab Wisselstroom met complexe getallen (hoger-onderwijs/wisselstroom-complex/).
   Velden: zie banken/LEESMIJ.txt. */
(function(){
const L=['../hoger-onderwijs/wisselstroom-complex/index.html?tab=uitleg','Oefen dit bij Wisselstroom met complexe getallen'];
TOETSLAB.add({
 id:'wisselstroom-complex', vak:'hoger-onderwijs', titel:'Wisselstroom met complexe getallen', jaren:[6], niveaus:['vwo'],
 omschrijving:'Fasoren, impedantie van R, L en C, serieschakelingen, resonantie, RC-filters en vermogen.',
 leerdoelen:[
  {id:'fasor',t:'Je kunt een wisselspanning als fasor en als complex getal schrijven.',lab:L},
  {id:'impedantie',t:'Je kunt de impedantie van een weerstand, spoel en condensator bepalen.',lab:L},
  {id:'serie',t:'Je kunt stroom en fasehoek in een serieschakeling berekenen.',lab:L},
  {id:'resonantie',t:'Je kunt de resonantiefrequentie berekenen en uitleggen wat er dan gebeurt.',lab:L},
  {id:'filter',t:'Je kunt rekenen aan een RC-filter.',lab:L},
  {id:'vermogen',t:'Je kunt werkelijk, schijnbaar en blindvermogen berekenen.',lab:L},
 ],
 vragen:[
 {id:'wc01',rtti:'T1',ld:'fasor',type:'getal',q:'Een wisselspanning heeft een topwaarde van 170 V. Hoe groot is de effectieve waarde, in V?',a:120,tol:2.4,eenheid:'V',fouten:[[85,'Deel door √2, niet door 2.','formule'],[240,'De effectieve waarde is kleiner dan de top.','formule']],uitleg:'U(eff) = 170/√2 = 120 V.'},
 {id:'wc02',rtti:'R',ld:'fasor',type:'mc',q:'Wat doet vermenigvuldigen met j met een pijl in het complexe vlak?',opts:['De pijl draait 90° tegen de klok in.','De pijl draait 90° met de klok mee.','De pijl draait 180°.','De pijl wordt twee keer zo lang.'],a:0,uitleg:'j = 1∠90°. De lengte blijft gelijk, de hoek wordt 90° groter.'},
 {id:'wc03',rtti:'T2',ld:'fasor',type:'getal',q:'Over een weerstand staat 60 V en over een spoel in serie daarmee 80 V, allebei effectief. Hoe groot is de bronspanning, in V effectief?',a:100,tol:2,eenheid:'V',fouten:[[140,'De spanningen lopen niet gelijk op. Gebruik Pythagoras.','formule'],[20,'De spanningen staan loodrecht op elkaar in het vlak.','formule']],uitleg:'U = |60 + 80j| = √(60² + 80²) = 100 V.'},
 {id:'wc04',rtti:'T1',ld:'impedantie',type:'getal',q:'Een spoel van 0,20 H is aangesloten op 50 Hz. Hoe groot is de grootte van de impedantie, in Ω?',a:62.8,tol:1.26,eenheid:'Ω',fouten:[[10,'Gebruik ω = 2π·f.','formule']],uitleg:'|Z| = ω·L = 2π × 50 × 0,20 = 63 Ω.'},
 {id:'wc05',rtti:'T1',ld:'impedantie',type:'getal',q:'Een condensator van 20 µF is aangesloten op 100 Hz. Hoe groot is de grootte van de impedantie, in Ω?',a:79.6,tol:1.59,eenheid:'Ω',fouten:[[500,'Gebruik ω = 2π·f.','formule'],[0.0126,'Draai de breuk nog om.','formule']],uitleg:'|Z| = 1/(ω·C) = 1/(2π × 100 × 20 × 10⁻⁶) = 80 Ω.'},
 {id:'wc06',rtti:'T2',ld:'impedantie',type:'mc',q:'Je verhoogt de frequentie. Wat gebeurt er met de stroom door een condensator bij dezelfde spanning?',opts:['Die wordt groter.','Die wordt kleiner.','Die blijft gelijk.','Die wordt nul.'],a:0,uitleg:'De impedantie 1/(ω·C) wordt kleiner.'},
 {id:'wc07',rtti:'T1',ld:'serie',type:'getal',q:'Een serieschakeling heeft R = 30 Ω, ω·L = 70 Ω en 1/(ω·C) = 30 Ω. Hoe groot is |Z|, in Ω?',a:50,tol:1,eenheid:'Ω',fouten:[[130,'Gebruik Pythagoras en trek de condensator af.','formule'],[104,'De condensator telt negatief.','formule']],uitleg:'Z = 30 + (70 − 30)j = 30 + 40j. |Z| = 50 Ω.'},
 {id:'wc08',rtti:'R',ld:'serie',type:'mc',q:'In een serieschakeling is Z = 20 − 15j Ω. Wat weet je?',opts:['De stroom loopt voor op de spanning.','De stroom loopt achter op de spanning.','Stroom en spanning lopen gelijk op.','Er zit geen condensator in de schakeling.'],a:0,uitleg:'Het imaginaire deel is negatief. De condensator overheerst.'},
 {id:'wc09',rtti:'T2',ld:'serie',type:'getal',q:'In een serieschakeling is Z = 40 + 40j Ω. Hoe groot is de fasehoek van Z, in graden?',a:45,tol:0.9,eenheid:'°',fouten:[[0.785,'Zet je rekenmachine op graden.','omrekenen']],uitleg:'tan φ = 40/40 = 1, dus φ = 45°.'},
 {id:'wc10',rtti:'T1',ld:'resonantie',type:'getal',q:'Een spoel van 25 mH en een condensator van 1,0 µF staan in serie. Hoe groot is de resonantiefrequentie, in Hz?',a:1010,tol:20.2,eenheid:'Hz',fouten:[[6320,'Dat is ω. Deel nog door 2π.','formule']],uitleg:'f = 1/(2π·√(0,025 × 1,0 × 10⁻⁶)) = 1,0 × 10³ Hz.'},
 {id:'wc11',rtti:'R',ld:'resonantie',type:'mc',q:'Hoe groot is de impedantie van een RLC-serieschakeling bij resonantie?',opts:['gelijk aan R','nul','oneindig groot','gelijk aan ω·L'],a:0,uitleg:'De imaginaire delen heffen elkaar op. Alleen R blijft over.'},
 {id:'wc12',rtti:'T2',ld:'resonantie',type:'mc',q:'Je maakt R in een RLC-serieschakeling kleiner. Wat gebeurt er met de resonantiepiek van de stroom?',opts:['Die wordt hoger en smaller.','Die wordt lager en breder.','Die schuift naar een hogere frequentie.','Er verandert niets.'],a:0,uitleg:'De stroom is U/R en de kwaliteitsfactor is √(L/C)/R. De plaats van de piek hangt niet van R af.'},
 {id:'wc13',rtti:'T1',ld:'filter',type:'getal',q:'Een RC-filter heeft R = 10 kΩ en C = 10 nF. Hoe groot is de kantelfrequentie, in kHz?',a:1.59,tol:0.0318,eenheid:'kHz',fouten:[[10,'Deel nog door 2π.','formule'],[1590,'Dat is in Hz.','omrekenen']],uitleg:'f = 1/(2π·R·C) = 1/(2π × 10⁴ × 10⁻⁸) = 1,6 × 10³ Hz.'},
 {id:'wc14',rtti:'R',ld:'filter',type:'mc',q:'Hoe groot is de uitgang van een RC-filter bij de kantelfrequentie, vergeleken met de ingang?',opts:['0,71 keer de ingang, dat is −3 dB','0,5 keer de ingang, dat is −3 dB','gelijk aan de ingang','nul'],a:0,uitleg:'|H| = 1/√2. 20·log(0,707) = −3 dB.'},
 {id:'wc15',rtti:'T2',ld:'filter',type:'mc',q:'Je wilt een hoge pieptoon uit een signaal halen en de lage tonen houden. Je hebt een R en een C in serie. Waar neem je de uitgang af?',opts:['over de condensator','over de weerstand','over R en C samen','dat maakt niet uit'],a:0,uitleg:'Bij hoge frequentie heeft C een kleine impedantie. Er blijft dan weinig spanning over C over.'},
 {id:'wc16',rtti:'T1',ld:'vermogen',type:'getal',q:'Een apparaat op 230 V neemt 4,0 A op bij cos φ = 0,80. Hoe groot is het werkelijke vermogen, in W?',a:736,tol:14.7,eenheid:'W',fouten:[[920,'Vergeet cos φ niet.','formule'],[552,'Dat is het blindvermogen.','formule']],uitleg:'P = U·I·cos φ = 230 × 4,0 × 0,80 = 736 W.'},
 {id:'wc17',rtti:'R',ld:'vermogen',type:'mc',q:'Wat is blindvermogen?',opts:['vermogen dat heen en weer gaat tussen de bron en de spoelen of condensatoren','vermogen dat als warmte verloren gaat in de kabels','vermogen dat de meter niet kan meten','vermogen van de bron bij kortsluiting'],a:0,uitleg:'Gemiddeld levert het niets op, maar er loopt wel extra stroom voor.'},
 {id:'wc18',rtti:'I',ld:'vermogen',type:'mc',q:'Een fabriek zet condensatoren parallel aan haar motoren. Wat is het voordeel?',opts:['De stroom in de kabels wordt kleiner bij hetzelfde werkelijke vermogen.','De motoren leveren meer vermogen.','De spanning wordt hoger.','Het werkelijke vermogen wordt nul.'],a:0,uitleg:'De condensatoren leveren het blindvermogen ter plekke. Minder stroom geeft minder verlies.'},
 ]
});
})();
