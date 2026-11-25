/* Vragenbank: Exponentiële groei (wiskunde, havo/vwo leerjaar 3)
   Eigen vragen bij het Groeilab. Velden: zie banken/LEESMIJ.txt. Geen hoofdstuknummers en geen tekst uit de methode. */
(function(){
const L=['../wiskunde/groeilab.html?tab=oefen','Oefen dit in het Groeilab'];
TOETSLAB.add({
 id:'groei', vak:'wiskunde', titel:"Exponentiële groei", jaren:[3], niveaus:['havo'],
 omschrijving:"Groeifactor en procent, formule N = b · g^t, andere tijdseenheid, lineair of exponentieel.",
 leerdoelen:[
  {id:'factor',t:'Je kunt bij een procentuele verandering de groeifactor bepalen.',lab:L},
  {id:'formule',t:'Je kunt de formule N = b · g^t opstellen en gebruiken.',lab:L},
  {id:'eenheid',t:'Je kunt de groeifactor bij een andere tijdseenheid berekenen.',lab:L},
  {id:'tabel',t:'Je kunt lineaire en exponentiële groei herkennen in een tabel.',lab:L},
  {id:'wanneer',t:'Je kunt berekenen wanneer een grens wordt gehaald.',lab:L}
 ],
 vragen:[
  {ld:'factor',type:'getal',q:'Een bedrag neemt toe met 4% per jaar. Wat is de groeifactor?',a:1.04,tol:0.0005,uitleg:'100% + 4% = 104% → 1,04.',rtti:'T1',fouten:[[0.04,'Tel het percentage op bij 1.']],id:'gro1'},
  {ld:'factor',type:'getal',q:'Een auto verliest 15% waarde per jaar. Wat is de groeifactor?',a:0.85,tol:0.0005,uitleg:'100% − 15% = 85% → 0,85.',rtti:'T1',id:'gro2'},
  {ld:'factor',type:'getal',q:'De groeifactor is 0,92. Hoeveel procent afname is dat?',a:8,tol:0.05,uitleg:'92% − 100% = −8%.',rtti:'T1',eenheid:'%',id:'gro3'},
  {ld:'formule',type:'getal',q:'Je zet € 2000 op de bank tegen 3% per jaar. Hoeveel staat er na 10 jaar? Rond af op centen.',a:2687.83,tol:0.005,uitleg:'2000 · 1,03^10 ≈ 2687,83.',rtti:'T1',eenheid:'euro',fouten:[[2600,'Dat is lineair. Elk jaar komt er 3% van het nieuwe bedrag bij.']],id:'gro4'},
  {ld:'eenheid',type:'getal',q:'De groeifactor per dag is 1,1. Bereken de groeifactor per week op drie decimalen.',a:1.949,tol:0.0005,uitleg:'1,1^7 ≈ 1,949.',rtti:'T1',fouten:[[7.7,'Het moet tot de macht 7.']],id:'gro5'},
  {ld:'eenheid',type:'getal',q:'De groeifactor per jaar is 1,5. Bereken de groeifactor per maand op vier decimalen.',a:1.0344,tol:5e-05,uitleg:'1,5^(1/12) ≈ 1,0344.',rtti:'T1',id:'gro6'},
  {ld:'tabel',type:'mc',q:'Tabel: 20, 30, 45, 67,5. Wat voor groei is dit?',opts:['lineair','exponentieel'],a:1,uitleg:'Steeds × 1,5: gelijke quotiënten.',rtti:'T1',id:'gro7'},
  {ld:'tabel',type:'mc',q:'Tabel: 20, 26, 32, 38. Welke formule hoort erbij?',opts:['N = 20 + 6t','N = 20 · 1,3^t','N = 6 + 20t'],a:0,uitleg:'Gelijke verschillen van 6.',rtti:'T1',id:'gro8'},
  {ld:'wanneer',type:'getal',q:'N = 500 · 1,2^t. Na hoeveel jaar is N voor het eerst meer dan 1000?',a:4,tol:0.05,uitleg:'t = 3: 864; t = 4: 1036,8.',rtti:'T2',id:'gro9'}
 ]
});
})();
