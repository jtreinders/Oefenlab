/* Vragenbank: Allerlei verbanden (wiskunde, havo/vwo leerjaar 3)
   Eigen vragen bij het Verbandenlab. Velden: zie banken/LEESMIJ.txt. Geen hoofdstuknummers en geen tekst uit de methode. */
(function(){
const L=['../wiskunde/verbandenlab.html?tab=oefen','Oefen dit in het Verbandenlab'];
TOETSLAB.add({
 id:'verbanden', vak:'wiskunde', titel:"Allerlei verbanden", jaren:[3], niveaus:['havo'],
 omschrijving:"Periodieke verbanden, machtsfuncties en hogeremachtsvergelijkingen.",
 leerdoelen:[
  {id:'per',t:'Je kunt periode, evenwichtsstand en amplitude bepalen.',lab:L},
  {id:'vooruit',t:'Je kunt met de periode vooruit rekenen.',lab:L},
  {id:'vorm',t:'Je kunt de grafiek van een machtsfunctie herkennen.',lab:L},
  {id:'top',t:'Je kunt de top of het symmetriepunt van y = a(x − p)ⁿ + q geven.',lab:L},
  {id:'vgl',t:'Je kunt vergelijkingen xⁿ = c oplossen.',lab:L}
 ],
 vragen:[
  {ld:'per',type:'getal',q:'Een periodieke grafiek heeft hoogste punt 14 en laagste punt 2. Bereken de evenwichtsstand.',a:8,tol:0.05,uitleg:'(14 + 2) : 2 = 8.',rtti:'T1',id:'ver1'},
  {ld:'per',type:'getal',q:'Hoogste punt 14, laagste punt 2. Bereken de amplitude.',a:6,tol:0.05,uitleg:'14 − 8 = 6.',rtti:'T1',fouten:[[12,'Dat is het verschil. De amplitude is de helft.']],id:'ver2'},
  {ld:'vooruit',type:'getal',q:'Een patroon heeft periode 5. y(2) = 7. Wat is y(47)?',a:7,tol:0.05,uitleg:'47 = 9 × 5 + 2, dus y(47) = y(2) = 7.',rtti:'T1',id:'ver3'},
  {ld:'vorm',type:'mc',q:'Welke grafiek heeft een S-vorm?',opts:['y = x⁴','y = −2x³','y = 3x²'],a:1,uitleg:'Oneven macht: S-vorm.',rtti:'R',id:'ver4'},
  {ld:'top',type:'mc',q:'Wat is het symmetriepunt van y = 2(x − 1)³ + 4?',opts:['(1, 4)','(−1, 4)','(4, 1)'],a:0,uitleg:'(p, q) = (1, 4).',rtti:'R',id:'ver5'},
  {ld:'top',type:'mc',q:'Heeft y = −(x + 2)⁴ − 3 een top of een symmetriepunt?',opts:['een top (−2, −3)','een symmetriepunt (−2, −3)','een top (2, −3)'],a:0,uitleg:'Even macht: top (p, q) = (−2, −3).',rtti:'R',id:'ver6'},
  {ld:'vgl',type:'mc',q:'Los op: x⁴ = 81.',opts:['x = 3','x = 3 of x = −3','geen oplossing'],a:1,uitleg:'Even macht: twee oplossingen.',rtti:'T1',id:'ver7'},
  {ld:'vgl',type:'getal',q:'Los op: x³ = −64.',a:-4,tol:0.05,uitleg:'(−4)³ = −64.',rtti:'T1',id:'ver8'},
  {ld:'vgl',type:'mc',q:'Los op: x⁶ = −5.',opts:['x ≈ −1,31','x ≈ ±1,31','geen oplossing'],a:2,uitleg:'Een even macht is nooit negatief.',rtti:'I',id:'ver9'}
 ]
});
})();
