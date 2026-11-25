/* Vragenbank: Allerlei verbanden (wiskunde, havo/vwo leerjaar 3)
   Eigen vragen bij het Verbandenlab. Velden: zie banken/LEESMIJ.txt. Geen hoofdstuknummers en geen tekst uit de methode.
   Elke vraag heeft extra versies met dezelfde familie: bij een nieuwe toets kan een andere versie komen (#752).
   Gemaakt met bronnen/toetslab/wiskunde/varianten.py; pas daar aan en draai het opnieuw.
*/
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
  {ld:'per',type:'getal',q:'Een periodieke grafiek heeft hoogste punt 14 en laagste punt 2. Bereken de evenwichtsstand.',a:8,tol:0.05,uitleg:'(14 + 2) : 2 = 8.',rtti:'T1',id:'ver1',familie:'ver1'},
  {ld:'per',type:'getal',q:'Een periodieke grafiek heeft hoogste punt 10 en laagste punt 4. Bereken de evenwichtsstand.',a:7.0,tol:0.05,uitleg:'(10 + 4) : 2 = 7.',rtti:'T1',id:'ver1-2',familie:'ver1'},
  {ld:'per',type:'getal',q:'Een periodieke grafiek heeft hoogste punt 16 en laagste punt 4. Bereken de evenwichtsstand.',a:10.0,tol:0.05,uitleg:'(16 + 4) : 2 = 10.',rtti:'T1',id:'ver1-3',familie:'ver1'},
  {ld:'per',type:'getal',q:'Een periodieke grafiek heeft hoogste punt 8 en laagste punt 4. Bereken de evenwichtsstand.',a:6.0,tol:0.05,uitleg:'(8 + 4) : 2 = 6.',rtti:'T1',id:'ver1-4',familie:'ver1'},
  {ld:'per',type:'getal',q:'Een periodieke grafiek heeft hoogste punt 6 en laagste punt −4. Bereken de evenwichtsstand.',a:1.0,tol:0.05,uitleg:'(6 + −4) : 2 = 1.',rtti:'T1',id:'ver1-5',familie:'ver1'},
  {ld:'per',type:'getal',q:'Hoogste punt 14, laagste punt 2. Bereken de amplitude.',a:6,tol:0.05,uitleg:'14 − 8 = 6.',rtti:'T1',fouten:[[12,'Dat is het verschil. De amplitude is de helft.']],id:'ver2',familie:'ver2'},
  {ld:'per',type:'getal',q:'Hoogste punt 4, laagste punt −2. Bereken de amplitude.',a:3,tol:0.05,uitleg:'(4 − −2) : 2 = 3.',rtti:'T1',fouten:[[6,'Dat is het verschil. De amplitude is de helft.']],id:'ver2-2',familie:'ver2'},
  {ld:'per',type:'getal',q:'Hoogste punt 13, laagste punt 5. Bereken de amplitude.',a:4,tol:0.05,uitleg:'(13 − 5) : 2 = 4.',rtti:'T1',fouten:[[8,'Dat is het verschil. De amplitude is de helft.']],id:'ver2-3',familie:'ver2'},
  {ld:'per',type:'getal',q:'Hoogste punt 16, laagste punt 4. Bereken de amplitude.',a:6,tol:0.05,uitleg:'(16 − 4) : 2 = 6.',rtti:'T1',fouten:[[12,'Dat is het verschil. De amplitude is de helft.']],id:'ver2-4',familie:'ver2'},
  {ld:'per',type:'getal',q:'Hoogste punt 6, laagste punt 2. Bereken de amplitude.',a:2,tol:0.05,uitleg:'(6 − 2) : 2 = 2.',rtti:'T1',fouten:[[4,'Dat is het verschil. De amplitude is de helft.']],id:'ver2-5',familie:'ver2'},
  {ld:'vooruit',type:'getal',q:'Een patroon heeft periode 5. y(2) = 7. Wat is y(47)?',a:7,tol:0.05,uitleg:'47 = 9 × 5 + 2, dus y(47) = y(2) = 7.',rtti:'T1',id:'ver3',familie:'ver3'},
  {ld:'vooruit',type:'getal',q:'Een patroon heeft periode 8. y(1) = 1. Wat is y(49)?',a:1,tol:0.05,uitleg:'49 = 6 × 8 + 1, dus y(49) = y(1) = 1.',rtti:'T1',id:'ver3-2',familie:'ver3'},
  {ld:'vooruit',type:'getal',q:'Een patroon heeft periode 6. y(2) = 1. Wat is y(68)?',a:1,tol:0.05,uitleg:'68 = 11 × 6 + 2, dus y(68) = y(2) = 1.',rtti:'T1',id:'ver3-3',familie:'ver3'},
  {ld:'vooruit',type:'getal',q:'Een patroon heeft periode 8. y(1) = −1. Wat is y(49)?',a:-1,tol:0.05,uitleg:'49 = 6 × 8 + 1, dus y(49) = y(1) = −1.',rtti:'T1',id:'ver3-4',familie:'ver3'},
  {ld:'vooruit',type:'getal',q:'Een patroon heeft periode 4. y(1) = 8. Wat is y(21)?',a:8,tol:0.05,uitleg:'21 = 5 × 4 + 1, dus y(21) = y(1) = 8.',rtti:'T1',id:'ver3-5',familie:'ver3'},
  {ld:'vorm',type:'mc',q:'Welke grafiek heeft een S-vorm?',opts:['y = x⁴','y = −2x³','y = 3x²'],a:1,uitleg:'Oneven macht: S-vorm.',rtti:'R',id:'ver4',familie:'ver4'},
  {ld:'vorm',type:'mc',q:'Welke grafiek heeft een S-vorm?',opts:['y = −2x⁵','y = 2x⁴','y = −2x²'],a:0,uitleg:'Oneven macht: S-vorm.',rtti:'R',id:'ver4-2',familie:'ver4'},
  {ld:'vorm',type:'mc',q:'Welke grafiek heeft een S-vorm?',opts:['y = x³','y = −x⁴','y = x²'],a:0,uitleg:'Oneven macht: S-vorm.',rtti:'R',id:'ver4-3',familie:'ver4'},
  {ld:'vorm',type:'mc',q:'Welke grafiek heeft een S-vorm?',opts:['y = 3x³','y = −3x⁴','y = 3x²'],a:0,uitleg:'Oneven macht: S-vorm.',rtti:'R',id:'ver4-4',familie:'ver4'},
  {ld:'vorm',type:'mc',q:'Welke grafiek heeft een S-vorm?',opts:['y = x⁵','y = −x⁴','y = x²'],a:0,uitleg:'Oneven macht: S-vorm.',rtti:'R',id:'ver4-5',familie:'ver4'},
  {ld:'top',type:'mc',q:'Wat is het symmetriepunt van y = 2(x − 1)³ + 4?',opts:['(1, 4)','(−1, 4)','(4, 1)'],a:0,uitleg:'(p, q) = (1, 4).',rtti:'R',id:'ver5',familie:'ver5'},
  {ld:'top',type:'mc',q:'Wat is het symmetriepunt van y = 2(x + 3)³ + 2?',opts:['(−3, 2)','(3, 2)','(2, −3)'],a:0,uitleg:'(p, q) = (−3, 2).',rtti:'R',id:'ver5-2',familie:'ver5'},
  {ld:'top',type:'mc',q:'Wat is het symmetriepunt van y = −(x − 4)³ − 2?',opts:['(4, −2)','(−4, −2)','(−2, 4)'],a:0,uitleg:'(p, q) = (4, −2).',rtti:'R',id:'ver5-3',familie:'ver5'},
  {ld:'top',type:'mc',q:'Wat is het symmetriepunt van y = 0,5(x − 2)³ + 4?',opts:['(2, 4)','(−2, 4)','(4, 2)'],a:0,uitleg:'(p, q) = (2, 4).',rtti:'R',id:'ver5-4',familie:'ver5'},
  {ld:'top',type:'mc',q:'Wat is het symmetriepunt van y = 3(x − 4)³ − 3?',opts:['(4, −3)','(−4, −3)','(−3, 4)'],a:0,uitleg:'(p, q) = (4, −3).',rtti:'R',id:'ver5-5',familie:'ver5'},
  {ld:'top',type:'mc',q:'Heeft y = −(x + 2)⁴ − 3 een top of een symmetriepunt?',opts:['een top (−2, −3)','een symmetriepunt (−2, −3)','een top (2, −3)'],a:0,uitleg:'Even macht: top (p, q) = (−2, −3).',rtti:'R',id:'ver6',familie:'ver6'},
  {ld:'top',type:'mc',q:'Heeft y = 2(x − 3)⁴ + 4 een top of een symmetriepunt?',opts:['een top (3, 4)','een symmetriepunt (3, 4)','een top (−3, 4)'],a:0,uitleg:'Even macht: top (p, q) = (3, 4).',rtti:'R',id:'ver6-2',familie:'ver6'},
  {ld:'top',type:'mc',q:'Heeft y = −3(x + 2)⁴ − 2 een top of een symmetriepunt?',opts:['een top (−2, −2)','een symmetriepunt (−2, −2)','een top (2, −2)'],a:0,uitleg:'Even macht: top (p, q) = (−2, −2).',rtti:'R',id:'ver6-3',familie:'ver6'},
  {ld:'top',type:'mc',q:'Heeft y = −(x + 3)⁴ − 4 een top of een symmetriepunt?',opts:['een top (−3, −4)','een symmetriepunt (−3, −4)','een top (3, −4)'],a:0,uitleg:'Even macht: top (p, q) = (−3, −4).',rtti:'R',id:'ver6-4',familie:'ver6'},
  {ld:'top',type:'mc',q:'Heeft y = −(x + 3)⁴ − 3 een top of een symmetriepunt?',opts:['een top (−3, −3)','een symmetriepunt (−3, −3)','een top (3, −3)'],a:0,uitleg:'Even macht: top (p, q) = (−3, −3).',rtti:'R',id:'ver6-5',familie:'ver6'},
  {ld:'vgl',type:'mc',q:'Los op: x⁴ = 81.',opts:['x = 3','x = 3 of x = −3','geen oplossing'],a:1,uitleg:'Even macht: twee oplossingen.',rtti:'T1',id:'ver7',familie:'ver7'},
  {ld:'vgl',type:'mc',q:'Los op: x² = 9.',opts:['x = 3','x = 3 of x = −3','geen oplossing'],a:1,uitleg:'Even macht: twee oplossingen.',rtti:'T1',id:'ver7-2',familie:'ver7'},
  {ld:'vgl',type:'mc',q:'Los op: x⁶ = 15625.',opts:['x = 5','x = 5 of x = −5','geen oplossing'],a:1,uitleg:'Even macht: twee oplossingen.',rtti:'T1',id:'ver7-3',familie:'ver7'},
  {ld:'vgl',type:'mc',q:'Los op: x⁶ = 64.',opts:['x = 2','x = 2 of x = −2','geen oplossing'],a:1,uitleg:'Even macht: twee oplossingen.',rtti:'T1',id:'ver7-4',familie:'ver7'},
  {ld:'vgl',type:'mc',q:'Los op: x² = 4.',opts:['x = 2','x = 2 of x = −2','geen oplossing'],a:1,uitleg:'Even macht: twee oplossingen.',rtti:'T1',id:'ver7-5',familie:'ver7'},
  {ld:'vgl',type:'getal',q:'Los op: x³ = −64.',a:-4,tol:0.05,uitleg:'(−4)³ = −64.',rtti:'T1',id:'ver8',familie:'ver8'},
  {ld:'vgl',type:'getal',q:'Los op: x⁵ = 1024.',a:4,tol:0.05,uitleg:'(4)⁵ = 1024.',rtti:'T1',id:'ver8-2',familie:'ver8'},
  {ld:'vgl',type:'getal',q:'Los op: x³ = 64.',a:4,tol:0.05,uitleg:'(4)³ = 64.',rtti:'T1',id:'ver8-3',familie:'ver8'},
  {ld:'vgl',type:'getal',q:'Los op: x³ = 8.',a:2,tol:0.05,uitleg:'(2)³ = 8.',rtti:'T1',id:'ver8-4',familie:'ver8'},
  {ld:'vgl',type:'getal',q:'Los op: x³ = 27.',a:3,tol:0.05,uitleg:'(3)³ = 27.',rtti:'T1',id:'ver8-5',familie:'ver8'},
  {ld:'vgl',type:'mc',q:'Los op: x⁶ = −5.',opts:['x ≈ −1,31','x ≈ ±1,31','geen oplossing'],a:2,uitleg:'Een even macht is nooit negatief.',rtti:'I',id:'ver9',familie:'ver9'},
  {ld:'vgl',type:'mc',q:'Los op: x² = −28.',opts:['x ≈ −5,29','x ≈ ±5,29','geen oplossing'],a:2,uitleg:'Een even macht is nooit negatief.',rtti:'I',id:'ver9-2',familie:'ver9'},
  {ld:'vgl',type:'mc',q:'Los op: x² = −20.',opts:['x ≈ −4,47','x ≈ ±4,47','geen oplossing'],a:2,uitleg:'Een even macht is nooit negatief.',rtti:'I',id:'ver9-3',familie:'ver9'},
  {ld:'vgl',type:'mc',q:'Los op: x² = −23.',opts:['x ≈ −4,8','x ≈ ±4,8','geen oplossing'],a:2,uitleg:'Een even macht is nooit negatief.',rtti:'I',id:'ver9-4',familie:'ver9'},
  {ld:'vgl',type:'mc',q:'Los op: x⁶ = −29.',opts:['x ≈ −1,75','x ≈ ±1,75','geen oplossing'],a:2,uitleg:'Een even macht is nooit negatief.',rtti:'I',id:'ver9-5',familie:'ver9'}
 ]
});
})();
