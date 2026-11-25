/* Vragenbank: Exponentiële groei (wiskunde, havo/vwo leerjaar 3)
   Eigen vragen bij het Groeilab. Velden: zie banken/LEESMIJ.txt. Geen hoofdstuknummers en geen tekst uit de methode.
   Elke vraag heeft extra versies met dezelfde familie: bij een nieuwe toets kan een andere versie komen (#752).
   Gemaakt met bronnen/toetslab/wiskunde/varianten.py; pas daar aan en draai het opnieuw.
*/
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
  {ld:'factor',type:'getal',q:'Een bedrag neemt toe met 4% per jaar. Wat is de groeifactor?',a:1.04,tol:0.0005,uitleg:'100% + 4% = 104% → 1,04.',rtti:'T1',fouten:[[0.04,'Tel het percentage op bij 1.']],id:'gro1',familie:'gro1'},
  {ld:'factor',type:'getal',q:'Een bedrag neemt toe met 3% per jaar. Wat is de groeifactor?',a:1.03,tol:0.0005,uitleg:'100% + 3% = 103% → 1,03.',rtti:'T1',fouten:[[0.03,'Tel het percentage op bij 1.']],id:'gro1-2',familie:'gro1'},
  {ld:'factor',type:'getal',q:'Een bedrag neemt toe met 2,5% per jaar. Wat is de groeifactor?',a:1.025,tol:0.0005,uitleg:'100% + 2,5% = 102,5% → 1,025.',rtti:'T1',fouten:[[0.025,'Tel het percentage op bij 1.']],id:'gro1-3',familie:'gro1'},
  {ld:'factor',type:'getal',q:'Een bedrag neemt toe met 1,5% per jaar. Wat is de groeifactor?',a:1.015,tol:0.0005,uitleg:'100% + 1,5% = 101,5% → 1,015.',rtti:'T1',fouten:[[0.015,'Tel het percentage op bij 1.']],id:'gro1-4',familie:'gro1'},
  {ld:'factor',type:'getal',q:'Een bedrag neemt toe met 7% per jaar. Wat is de groeifactor?',a:1.07,tol:0.0005,uitleg:'100% + 7% = 107% → 1,07.',rtti:'T1',fouten:[[0.07,'Tel het percentage op bij 1.']],id:'gro1-5',familie:'gro1'},
  {ld:'factor',type:'getal',q:'Een auto verliest 15% waarde per jaar. Wat is de groeifactor?',a:0.85,tol:0.0005,uitleg:'100% − 15% = 85% → 0,85.',rtti:'T1',id:'gro2',familie:'gro2'},
  {ld:'factor',type:'getal',q:'Een hoeveelheid neemt elk jaar met 25% af. Wat is de groeifactor?',a:0.75,tol:0.0005,uitleg:'100% − 25% = 75% → 0,75.',rtti:'T1',fouten:[[1.25,'Bij afname trek je het percentage af.']],id:'gro2-2',familie:'gro2'},
  {ld:'factor',type:'getal',q:'Een hoeveelheid neemt elk jaar met 4% af. Wat is de groeifactor?',a:0.96,tol:0.0005,uitleg:'100% − 4% = 96% → 0,96.',rtti:'T1',fouten:[[1.04,'Bij afname trek je het percentage af.']],id:'gro2-3',familie:'gro2'},
  {ld:'factor',type:'getal',q:'Een hoeveelheid neemt elk jaar met 12% af. Wat is de groeifactor?',a:0.88,tol:0.0005,uitleg:'100% − 12% = 88% → 0,88.',rtti:'T1',fouten:[[1.12,'Bij afname trek je het percentage af.']],id:'gro2-4',familie:'gro2'},
  {ld:'factor',type:'getal',q:'Een hoeveelheid neemt elk jaar met 8% af. Wat is de groeifactor?',a:0.92,tol:0.0005,uitleg:'100% − 8% = 92% → 0,92.',rtti:'T1',fouten:[[1.08,'Bij afname trek je het percentage af.']],id:'gro2-5',familie:'gro2'},
  {ld:'factor',type:'getal',q:'De groeifactor is 0,92. Hoeveel procent afname is dat?',a:8,tol:0.05,uitleg:'92% − 100% = −8%.',rtti:'T1',eenheid:'%',id:'gro3',familie:'gro3'},
  {ld:'factor',type:'getal',q:'De groeifactor is 1,06. Hoeveel procent toename is dat?',a:6,tol:0.05,uitleg:'106% − 100% = +6%.',rtti:'T1',eenheid:'%',id:'gro3-2',familie:'gro3'},
  {ld:'factor',type:'getal',q:'De groeifactor is 0,88. Hoeveel procent afname is dat?',a:12,tol:0.05,uitleg:'88% − 100% = −12%.',rtti:'T1',eenheid:'%',id:'gro3-3',familie:'gro3'},
  {ld:'factor',type:'getal',q:'De groeifactor is 0,95. Hoeveel procent afname is dat?',a:5,tol:0.05,uitleg:'95% − 100% = −5%.',rtti:'T1',eenheid:'%',id:'gro3-4',familie:'gro3'},
  {ld:'factor',type:'getal',q:'De groeifactor is 1,15. Hoeveel procent toename is dat?',a:15,tol:0.05,uitleg:'115% − 100% = +15%.',rtti:'T1',eenheid:'%',id:'gro3-5',familie:'gro3'},
  {ld:'formule',type:'getal',q:'Je zet € 2000 op de bank tegen 3% per jaar. Hoeveel staat er na 10 jaar? Rond af op centen.',a:2687.83,tol:0.005,uitleg:'2000 · 1,03^10 ≈ 2687,83.',rtti:'T1',eenheid:'euro',fouten:[[2600,'Dat is lineair. Elk jaar komt er 3% van het nieuwe bedrag bij.']],id:'gro4',familie:'gro4'},
  {ld:'formule',type:'getal',q:'Je zet € 500 op de bank tegen 2% per jaar. Hoeveel staat er na 12 jaar? Rond af op centen.',a:634.12,tol:0.005,uitleg:'500 · 1,02^12 ≈ 634,12.',rtti:'T1',eenheid:'euro',fouten:[[620.0,'Dat is lineair. Elk jaar komt er een percentage van het nieuwe bedrag bij.']],id:'gro4-2',familie:'gro4'},
  {ld:'formule',type:'getal',q:'Je zet € 2500 op de bank tegen 2,5% per jaar. Hoeveel staat er na 12 jaar? Rond af op centen.',a:3362.22,tol:0.005,uitleg:'2500 · 1,025^12 ≈ 3362,22.',rtti:'T1',eenheid:'euro',fouten:[[3250.0,'Dat is lineair. Elk jaar komt er een percentage van het nieuwe bedrag bij.']],id:'gro4-3',familie:'gro4'},
  {ld:'formule',type:'getal',q:'Je zet € 1500 op de bank tegen 2,5% per jaar. Hoeveel staat er na 15 jaar? Rond af op centen.',a:2172.45,tol:0.005,uitleg:'1500 · 1,025^15 ≈ 2172,45.',rtti:'T1',eenheid:'euro',fouten:[[2062.5,'Dat is lineair. Elk jaar komt er een percentage van het nieuwe bedrag bij.']],id:'gro4-4',familie:'gro4'},
  {ld:'formule',type:'getal',q:'Je zet € 2500 op de bank tegen 5% per jaar. Hoeveel staat er na 5 jaar? Rond af op centen.',a:3190.7,tol:0.005,uitleg:'2500 · 1,05^5 ≈ 3190,7.',rtti:'T1',eenheid:'euro',fouten:[[3125.0,'Dat is lineair. Elk jaar komt er een percentage van het nieuwe bedrag bij.']],id:'gro4-5',familie:'gro4'},
  {ld:'eenheid',type:'getal',q:'De groeifactor per dag is 1,1. Bereken de groeifactor per week op drie decimalen.',a:1.949,tol:0.0005,uitleg:'1,1^7 ≈ 1,949.',rtti:'T1',fouten:[[7.7,'Het moet tot de macht 7.']],id:'gro5',familie:'gro5'},
  {ld:'eenheid',type:'getal',q:'De groeifactor per dag is 1,05. Bereken de groeifactor per week op drie decimalen.',a:1.407,tol:0.0005,uitleg:'1,05^7 ≈ 1,407.',rtti:'T1',fouten:[[7.3500000000000005,'Het moet tot de macht 7.']],id:'gro5-2',familie:'gro5'},
  {ld:'eenheid',type:'getal',q:'De groeifactor per dag is 1,3. Bereken de groeifactor per week op drie decimalen.',a:6.275,tol:0.0005,uitleg:'1,3^7 ≈ 6,275.',rtti:'T1',fouten:[[9.1,'Het moet tot de macht 7.']],id:'gro5-3',familie:'gro5'},
  {ld:'eenheid',type:'getal',q:'De groeifactor per dag is 1,15. Bereken de groeifactor per week op drie decimalen.',a:2.66,tol:0.0005,uitleg:'1,15^7 ≈ 2,66.',rtti:'T1',fouten:[[8.049999999999999,'Het moet tot de macht 7.']],id:'gro5-4',familie:'gro5'},
  {ld:'eenheid',type:'getal',q:'De groeifactor per dag is 1,2. Bereken de groeifactor per week op drie decimalen.',a:3.583,tol:0.0005,uitleg:'1,2^7 ≈ 3,583.',rtti:'T1',fouten:[[8.4,'Het moet tot de macht 7.']],id:'gro5-5',familie:'gro5'},
  {ld:'eenheid',type:'getal',q:'De groeifactor per jaar is 1,5. Bereken de groeifactor per maand op vier decimalen.',a:1.0344,tol:5e-05,uitleg:'1,5^(1/12) ≈ 1,0344.',rtti:'T1',id:'gro6',familie:'gro6'},
  {ld:'eenheid',type:'getal',q:'De groeifactor per jaar is 2. Bereken de groeifactor per kwartaal op vier decimalen.',a:1.1892,tol:5e-05,uitleg:'2^(1/4) ≈ 1,1892.',rtti:'T1',fouten:[[0.5,'Delen door 4 mag niet: neem de 4e-machtswortel.']],id:'gro6-2',familie:'gro6'},
  {ld:'eenheid',type:'getal',q:'De groeifactor per jaar is 1,2. Bereken de groeifactor per maand op vier decimalen.',a:1.0153,tol:5e-05,uitleg:'1,2^(1/12) ≈ 1,0153.',rtti:'T1',fouten:[[0.1,'Delen door 12 mag niet: neem de 12e-machtswortel.']],id:'gro6-3',familie:'gro6'},
  {ld:'eenheid',type:'getal',q:'De groeifactor per jaar is 1,2. Bereken de groeifactor per kwartaal op vier decimalen.',a:1.0466,tol:5e-05,uitleg:'1,2^(1/4) ≈ 1,0466.',rtti:'T1',fouten:[[0.3,'Delen door 4 mag niet: neem de 4e-machtswortel.']],id:'gro6-4',familie:'gro6'},
  {ld:'eenheid',type:'getal',q:'De groeifactor per jaar is 1,3. Bereken de groeifactor per maand op vier decimalen.',a:1.0221,tol:5e-05,uitleg:'1,3^(1/12) ≈ 1,0221.',rtti:'T1',fouten:[[0.1083,'Delen door 12 mag niet: neem de 12e-machtswortel.']],id:'gro6-5',familie:'gro6'},
  {ld:'tabel',type:'mc',q:'Tabel: 20, 30, 45, 67,5. Wat voor groei is dit?',opts:['lineair','exponentieel'],a:1,uitleg:'Steeds × 1,5: gelijke quotiënten.',rtti:'T1',id:'gro7',familie:'gro7'},
  {ld:'tabel',type:'mc',q:'Tabel: 40, 20, 10, 5. Wat voor groei is dit?',opts:['lineair','exponentieel'],a:1,uitleg:'Steeds × 0,5: gelijke quotiënten.',rtti:'T1',id:'gro7-2',familie:'gro7'},
  {ld:'tabel',type:'mc',q:'Tabel: 100, 150, 225, 337,5. Wat voor groei is dit?',opts:['lineair','exponentieel'],a:1,uitleg:'Steeds × 1,5: gelijke quotiënten.',rtti:'T1',id:'gro7-3',familie:'gro7'},
  {ld:'tabel',type:'mc',q:'Tabel: 16, 8, 4, 2. Wat voor groei is dit?',opts:['lineair','exponentieel'],a:1,uitleg:'Steeds × 0,5: gelijke quotiënten.',rtti:'T1',id:'gro7-4',familie:'gro7'},
  {ld:'tabel',type:'mc',q:'Tabel: 40, 50, 62,5, 78,125. Wat voor groei is dit?',opts:['lineair','exponentieel'],a:1,uitleg:'Steeds × 1,25: gelijke quotiënten.',rtti:'T1',id:'gro7-5',familie:'gro7'},
  {ld:'tabel',type:'mc',q:'Tabel: 20, 26, 32, 38. Welke formule hoort erbij?',opts:['N = 20 + 6t','N = 20 · 1,3^t','N = 6 + 20t'],a:0,uitleg:'Gelijke verschillen van 6.',rtti:'T1',id:'gro8',familie:'gro8'},
  {ld:'tabel',type:'mc',q:'Tabel: 12, 15, 18, 21. Welke formule hoort erbij?',opts:['N = 12 + 3t','N = 12 · 1,25^t','N = 3 + 12t'],a:0,uitleg:'Gelijke verschillen van 3.',rtti:'T1',id:'gro8-2',familie:'gro8'},
  {ld:'tabel',type:'mc',q:'Tabel: 35, 42, 49, 56. Welke formule hoort erbij?',opts:['N = 35 + 7t','N = 35 · 1,2^t','N = 7 + 35t'],a:0,uitleg:'Gelijke verschillen van 7.',rtti:'T1',id:'gro8-3',familie:'gro8'},
  {ld:'tabel',type:'mc',q:'Tabel: 35, 39, 43, 47. Welke formule hoort erbij?',opts:['N = 35 + 4t','N = 35 · 1,11^t','N = 4 + 35t'],a:0,uitleg:'Gelijke verschillen van 4.',rtti:'T1',id:'gro8-4',familie:'gro8'},
  {ld:'tabel',type:'mc',q:'Tabel: 12, 16, 20, 24. Welke formule hoort erbij?',opts:['N = 12 + 4t','N = 12 · 1,33^t','N = 4 + 12t'],a:0,uitleg:'Gelijke verschillen van 4.',rtti:'T1',id:'gro8-5',familie:'gro8'},
  {ld:'wanneer',type:'getal',q:'N = 500 · 1,2^t. Na hoeveel jaar is N voor het eerst meer dan 1000?',a:4,tol:0.05,uitleg:'t = 3: 864; t = 4: 1036,8.',rtti:'T2',id:'gro9',familie:'gro9'},
  {ld:'wanneer',type:'getal',q:'N = 500 · 1,5^t. Na hoeveel jaar is N voor het eerst meer dan 1000?',a:2,tol:0.05,uitleg:'t = 1: 750; t = 2: 1125.',rtti:'T2',id:'gro9-2',familie:'gro9'},
  {ld:'wanneer',type:'getal',q:'N = 200 · 1,5^t. Na hoeveel jaar is N voor het eerst meer dan 600?',a:3,tol:0.05,uitleg:'t = 2: 450; t = 3: 675.',rtti:'T2',id:'gro9-3',familie:'gro9'},
  {ld:'wanneer',type:'getal',q:'N = 800 · 1,1^t. Na hoeveel jaar is N voor het eerst meer dan 1600?',a:8,tol:0.05,uitleg:'t = 7: 1559; t = 8: 1714,9.',rtti:'T2',id:'gro9-4',familie:'gro9'},
  {ld:'wanneer',type:'getal',q:'N = 200 · 1,25^t. Na hoeveel jaar is N voor het eerst meer dan 400?',a:4,tol:0.05,uitleg:'t = 3: 390,6; t = 4: 488,3.',rtti:'T2',id:'gro9-5',familie:'gro9'}
 ]
});
})();
