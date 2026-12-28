/* Vragenbank: Exponentiële groei (wiskunde, havo/vwo leerjaar 3)
   Eigen vragen bij Groei. Velden: zie banken/LEESMIJ.txt. Geen hoofdstuknummers en geen tekst uit de methode.
   Elke vraag heeft extra versies met dezelfde familie: bij een nieuwe toets kan een andere versie komen (#752).
   Gemaakt met bronnen/toetslab/wiskunde/varianten.py; pas daar aan en draai het opnieuw.
*/
(function(){
const L=['../wiskunde/groeilab.html?tab=oefen','Oefen dit bij Groei'];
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
  {ld:'factor',type:'getal',q:'Een bedrag neemt toe met 5% per jaar. Wat is de groeifactor?',a:1.05,tol:0.0005,uitleg:'100% + 5% = 105% → 1,05.',rtti:'T1',fouten:[[0.05,'Tel het percentage op bij 1.']],id:'gro1-2',familie:'gro1'},
  {ld:'factor',type:'getal',q:'Een bedrag neemt toe met 12% per jaar. Wat is de groeifactor?',a:1.12,tol:0.0005,uitleg:'100% + 12% = 112% → 1,12.',rtti:'T1',fouten:[[0.12,'Tel het percentage op bij 1.']],id:'gro1-3',familie:'gro1'},
  {ld:'factor',type:'getal',q:'Een bedrag neemt toe met 2,5% per jaar. Wat is de groeifactor?',a:1.025,tol:0.0005,uitleg:'100% + 2,5% = 102,5% → 1,025.',rtti:'T1',fouten:[[0.025,'Tel het percentage op bij 1.']],id:'gro1-4',familie:'gro1'},
  {ld:'factor',type:'getal',q:'Een bedrag neemt toe met 2% per jaar. Wat is de groeifactor?',a:1.02,tol:0.0005,uitleg:'100% + 2% = 102% → 1,02.',rtti:'T1',fouten:[[0.02,'Tel het percentage op bij 1.']],id:'gro1-5',familie:'gro1'},
  {ld:'factor',type:'getal',q:'Een auto verliest 15% waarde per jaar. Wat is de groeifactor?',a:0.85,tol:0.0005,uitleg:'100% − 15% = 85% → 0,85.',rtti:'T1',id:'gro2',familie:'gro2'},
  {ld:'factor',type:'getal',q:'Een hoeveelheid neemt elk jaar met 30% af. Wat is de groeifactor?',a:0.7,tol:0.0005,uitleg:'100% − 30% = 70% → 0,7.',rtti:'T1',fouten:[[1.3,'Bij afname trek je het percentage af.']],id:'gro2-2',familie:'gro2'},
  {ld:'factor',type:'getal',q:'Een hoeveelheid neemt elk jaar met 20% af. Wat is de groeifactor?',a:0.8,tol:0.0005,uitleg:'100% − 20% = 80% → 0,8.',rtti:'T1',fouten:[[1.2,'Bij afname trek je het percentage af.']],id:'gro2-3',familie:'gro2'},
  {ld:'factor',type:'getal',q:'Een hoeveelheid neemt elk jaar met 12% af. Wat is de groeifactor?',a:0.88,tol:0.0005,uitleg:'100% − 12% = 88% → 0,88.',rtti:'T1',fouten:[[1.12,'Bij afname trek je het percentage af.']],id:'gro2-4',familie:'gro2'},
  {ld:'factor',type:'getal',q:'Een hoeveelheid neemt elk jaar met 8% af. Wat is de groeifactor?',a:0.92,tol:0.0005,uitleg:'100% − 8% = 92% → 0,92.',rtti:'T1',fouten:[[1.08,'Bij afname trek je het percentage af.']],id:'gro2-5',familie:'gro2'},
  {ld:'factor',type:'getal',q:'De groeifactor is 0,92. Hoeveel procent afname is dat?',a:8,tol:0.05,uitleg:'92% − 100% = −8%.',rtti:'T1',eenheid:'%',id:'gro3',familie:'gro3'},
  {ld:'factor',type:'getal',q:'De groeifactor is 0,95. Hoeveel procent afname is dat?',a:5,tol:0.05,uitleg:'95% − 100% = −5%, dus 5% afname.',rtti:'T1',eenheid:'%',id:'gro3-2',familie:'gro3'},
  {ld:'factor',type:'getal',q:'De groeifactor is 0,88. Hoeveel procent afname is dat?',a:12,tol:0.05,uitleg:'88% − 100% = −12%, dus 12% afname.',rtti:'T1',eenheid:'%',id:'gro3-3',familie:'gro3'},
  {ld:'factor',type:'getal',q:'De groeifactor is 1,15. Hoeveel procent toename is dat?',a:15,tol:0.05,uitleg:'115% − 100% = +15%, dus 15% toename.',rtti:'T1',eenheid:'%',id:'gro3-4',familie:'gro3'},
  {ld:'factor',type:'getal',q:'De groeifactor is 1,06. Hoeveel procent toename is dat?',a:6,tol:0.05,uitleg:'106% − 100% = +6%, dus 6% toename.',rtti:'T1',eenheid:'%',id:'gro3-5',familie:'gro3'},
  {ld:'formule',type:'getal',q:'Je zet € 2000 op de bank tegen 3% per jaar. Hoeveel staat er na 10 jaar? Rond af op centen.',a:2687.83,tol:0.005,uitleg:'2000 · 1,03^10 ≈ 2687,83.',rtti:'T1',eenheid:'euro',fouten:[[2600,'Dat is lineair. Elk jaar komt er 3% van het nieuwe bedrag bij.']],id:'gro4',familie:'gro4'},
  {ld:'formule',type:'getal',q:'Je zet € 4000 op de bank tegen 2,5% per jaar. Hoeveel staat er na 15 jaar? Rond af op centen.',a:5793.19,tol:0.005,uitleg:'4000 · 1,025^15 ≈ 5793,19.',rtti:'T1',eenheid:'euro',fouten:[[5500.0,'Dat is lineair. Elk jaar komt er een percentage van het nieuwe bedrag bij.']],id:'gro4-2',familie:'gro4'},
  {ld:'formule',type:'getal',q:'Je zet € 2500 op de bank tegen 2,5% per jaar. Hoeveel staat er na 5 jaar? Rond af op centen.',a:2828.52,tol:0.005,uitleg:'2500 · 1,025^5 ≈ 2828,52.',rtti:'T1',eenheid:'euro',fouten:[[2812.5,'Dat is lineair. Elk jaar komt er een percentage van het nieuwe bedrag bij.']],id:'gro4-3',familie:'gro4'},
  {ld:'formule',type:'getal',q:'Je zet € 1500 op de bank tegen 2% per jaar. Hoeveel staat er na 15 jaar? Rond af op centen.',a:2018.8,tol:0.005,uitleg:'1500 · 1,02^15 ≈ 2018,80.',rtti:'T1',eenheid:'euro',fouten:[[1950.0,'Dat is lineair. Elk jaar komt er een percentage van het nieuwe bedrag bij.']],id:'gro4-4',familie:'gro4'},
  {ld:'formule',type:'getal',q:'Je zet € 1500 op de bank tegen 2% per jaar. Hoeveel staat er na 8 jaar? Rond af op centen.',a:1757.49,tol:0.005,uitleg:'1500 · 1,02^8 ≈ 1757,49.',rtti:'T1',eenheid:'euro',fouten:[[1740.0,'Dat is lineair. Elk jaar komt er een percentage van het nieuwe bedrag bij.']],id:'gro4-5',familie:'gro4'},
  {ld:'eenheid',type:'getal',q:'De groeifactor per dag is 1,1. Bereken de groeifactor per week op drie decimalen.',a:1.949,tol:0.0005,uitleg:'1,1^7 ≈ 1,949.',rtti:'T1',fouten:[[7.7,'Het moet tot de macht 7.']],id:'gro5',familie:'gro5'},
  {ld:'eenheid',type:'getal',q:'De groeifactor per dag is 1,05. Bereken de groeifactor per week op drie decimalen.',a:1.407,tol:0.0005,uitleg:'1,05^7 ≈ 1,407.',rtti:'T1',fouten:[[7.35,'Het moet tot de macht 7.']],id:'gro5-2',familie:'gro5'},
  {ld:'eenheid',type:'getal',q:'De groeifactor per dag is 0,9. Bereken de groeifactor per week op drie decimalen.',a:0.478,tol:0.0005,uitleg:'0,9^7 ≈ 0,478.',rtti:'T1',fouten:[[6.3,'Het moet tot de macht 7.']],id:'gro5-3',familie:'gro5'},
  {ld:'eenheid',type:'getal',q:'De groeifactor per dag is 1,15. Bereken de groeifactor per week op drie decimalen.',a:2.66,tol:0.0005,uitleg:'1,15^7 ≈ 2,660.',rtti:'T1',fouten:[[8.05,'Het moet tot de macht 7.']],id:'gro5-4',familie:'gro5'},
  {ld:'eenheid',type:'getal',q:'De groeifactor per dag is 1,3. Bereken de groeifactor per week op drie decimalen.',a:6.275,tol:0.0005,uitleg:'1,3^7 ≈ 6,275.',rtti:'T1',fouten:[[9.1,'Het moet tot de macht 7.']],id:'gro5-5',familie:'gro5'},
  {ld:'eenheid',type:'getal',q:'De groeifactor per jaar is 1,5. Bereken de groeifactor per maand op vier decimalen.',a:1.0344,tol:5e-05,uitleg:'1,5^(1/12) ≈ 1,0344.',rtti:'T1',id:'gro6',familie:'gro6'},
  {ld:'eenheid',type:'getal',q:'De groeifactor per jaar is 0,8. Bereken de groeifactor per kwartaal op vier decimalen.',a:0.9457,tol:5e-05,uitleg:'0,8^(1/4) ≈ 0,9457.',rtti:'T1',fouten:[[0.2,'Delen door 4 mag niet: neem de 4e-machtswortel.']],id:'gro6-2',familie:'gro6'},
  {ld:'eenheid',type:'getal',q:'De groeifactor per jaar is 2. Bereken de groeifactor per kwartaal op vier decimalen.',a:1.1892,tol:5e-05,uitleg:'2^(1/4) ≈ 1,1892.',rtti:'T1',fouten:[[0.5,'Delen door 4 mag niet: neem de 4e-machtswortel.']],id:'gro6-3',familie:'gro6'},
  {ld:'eenheid',type:'getal',q:'De groeifactor per jaar is 2. Bereken de groeifactor per maand op vier decimalen.',a:1.0595,tol:5e-05,uitleg:'2^(1/12) ≈ 1,0595.',rtti:'T1',fouten:[[0.1667,'Delen door 12 mag niet: neem de 12e-machtswortel.']],id:'gro6-4',familie:'gro6'},
  {ld:'eenheid',type:'getal',q:'De groeifactor per jaar is 0,8. Bereken de groeifactor per maand op vier decimalen.',a:0.9816,tol:5e-05,uitleg:'0,8^(1/12) ≈ 0,9816.',rtti:'T1',fouten:[[0.0667,'Delen door 12 mag niet: neem de 12e-machtswortel.']],id:'gro6-5',familie:'gro6'},
  {ld:'tabel',type:'mc',q:'Tabel: 20, 30, 45, 67,5. Wat voor groei is dit?',opts:['lineair','exponentieel'],a:1,uitleg:'Steeds × 1,5: gelijke quotiënten.',rtti:'T1',id:'gro7',familie:'gro7'},
  {ld:'tabel',type:'mc',q:'Tabel: 16, 24, 36, 54. Wat voor groei is dit?',opts:['lineair','exponentieel'],a:1,uitleg:'Steeds × 1,5: gelijke quotiënten.',rtti:'T1',id:'gro7-2',familie:'gro7'},
  {ld:'tabel',type:'mc',q:'Tabel: 64, 80, 100, 125. Wat voor groei is dit?',opts:['lineair','exponentieel'],a:1,uitleg:'Steeds × 1,25: gelijke quotiënten.',rtti:'T1',id:'gro7-3',familie:'gro7'},
  {ld:'tabel',type:'mc',q:'Tabel: 100, 125, 156,25, 195,3125. Wat voor groei is dit?',opts:['lineair','exponentieel'],a:1,uitleg:'Steeds × 1,25: gelijke quotiënten.',rtti:'T1',id:'gro7-4',familie:'gro7'},
  {ld:'tabel',type:'mc',q:'Tabel: 40, 20, 10, 5. Wat voor groei is dit?',opts:['lineair','exponentieel'],a:1,uitleg:'Steeds × 0,5: gelijke quotiënten.',rtti:'T1',id:'gro7-5',familie:'gro7'},
  {ld:'tabel',type:'mc',q:'Tabel: 20, 26, 32, 38. Welke formule hoort erbij?',opts:['N = 20 + 6t','N = 20 · 1,3^t','N = 6 + 20t'],a:0,uitleg:'Gelijke verschillen van 6.',rtti:'T1',id:'gro8',familie:'gro8'},
  {ld:'tabel',type:'mc',q:'Tabel: 50, 45, 40, 35. Welke formule hoort erbij?',opts:['N = 50 − 5t','N = 50 · 0,9^t','N = −5 + 50t'],a:0,uitleg:'Gelijke verschillen van −5.',rtti:'T1',id:'gro8-2',familie:'gro8'},
  {ld:'tabel',type:'mc',q:'Tabel: 35, 30, 25, 20. Welke formule hoort erbij?',opts:['N = 35 − 5t','N = 35 · 0,86^t','N = −5 + 35t'],a:0,uitleg:'Gelijke verschillen van −5.',rtti:'T1',id:'gro8-3',familie:'gro8'},
  {ld:'tabel',type:'mc',q:'Tabel: 20, 15, 10, 5. Welke formule hoort erbij?',opts:['N = 20 − 5t','N = 20 · 0,75^t','N = −5 + 20t'],a:0,uitleg:'Gelijke verschillen van −5.',rtti:'T1',id:'gro8-4',familie:'gro8'},
  {ld:'tabel',type:'mc',q:'Tabel: 12, 15, 18, 21. Welke formule hoort erbij?',opts:['N = 12 + 3t','N = 12 · 1,25^t','N = 3 + 12t'],a:0,uitleg:'Gelijke verschillen van 3.',rtti:'T1',id:'gro8-5',familie:'gro8'},
  {ld:'wanneer',type:'getal',q:'N = 500 · 1,2^t. Na hoeveel jaar is N voor het eerst meer dan 1000?',a:4,tol:0.05,uitleg:'t = 3: 864; t = 4: 1036,8.',rtti:'T2',id:'gro9',familie:'gro9'},
  {ld:'wanneer',type:'getal',q:'N = 200 · 1,5^t. Na hoeveel jaar is N voor het eerst meer dan 600?',a:3,tol:0.05,uitleg:'t = 2: 450; t = 3: 675.',rtti:'T2',id:'gro9-2',familie:'gro9'},
  {ld:'wanneer',type:'getal',q:'N = 500 · 1,1^t. Na hoeveel jaar is N voor het eerst meer dan 1000?',a:8,tol:0.05,uitleg:'t = 7: 974,4; t = 8: 1071,8.',rtti:'T2',id:'gro9-3',familie:'gro9'},
  {ld:'wanneer',type:'getal',q:'N = 800 · 1,1^t. Na hoeveel jaar is N voor het eerst meer dan 2400?',a:12,tol:0.05,uitleg:'t = 11: 2282,5; t = 12: 2510,7.',rtti:'T2',id:'gro9-4',familie:'gro9'},
  {ld:'wanneer',type:'getal',q:'N = 800 · 1,5^t. Na hoeveel jaar is N voor het eerst meer dan 1600?',a:2,tol:0.05,uitleg:'t = 1: 1200; t = 2: 1800.',rtti:'T2',id:'gro9-5',familie:'gro9'},
  {ld:'wanneer',type:'getal',q:'Een bevolking groeit met factor 1,2 per jaar. Na hoeveel hele jaren is de bevolking voor het eerst verdubbeld?',a:4,tol:0.05,uitleg:'1,2³ ≈ 1,73 en 1,2⁴ ≈ 2,07. Na 4 jaar.',rtti:'T2',id:'gro10',familie:'gro10'},
  {ld:'wanneer',type:'getal',q:'Een bevolking groeit met factor 1,15 per jaar. Na hoeveel hele jaren is de bevolking voor het eerst verdubbeld?',a:5,tol:0.05,uitleg:'1,15^4 ≈ 1,75 en 1,15^5 ≈ 2,01. Na 5 jaar.',rtti:'T2',id:'gro10-2',familie:'gro10'},
  {ld:'wanneer',type:'getal',q:'Een bevolking groeit met factor 1,08 per jaar. Na hoeveel hele jaren is de bevolking voor het eerst verdubbeld?',a:10,tol:0.05,uitleg:'1,08^9 ≈ 1,999 en 1,08^10 ≈ 2,159. Na 10 jaar.',rtti:'T2',id:'gro10-3',familie:'gro10'},
  {ld:'wanneer',type:'getal',q:'Een bevolking groeit met factor 1,1 per jaar. Na hoeveel hele jaren is de bevolking voor het eerst verdubbeld?',a:8,tol:0.05,uitleg:'1,1^7 ≈ 1,95 en 1,1^8 ≈ 2,14. Na 8 jaar.',rtti:'T2',id:'gro10-4',familie:'gro10'},
  {ld:'wanneer',type:'getal',q:'Een bevolking groeit met factor 1,25 per jaar. Na hoeveel hele jaren is de bevolking voor het eerst verdubbeld?',a:4,tol:0.05,uitleg:'1,25^3 ≈ 1,95 en 1,25^4 ≈ 2,44. Na 4 jaar.',rtti:'T2',id:'gro10-5',familie:'gro10'},
  {ld:'formule',type:'getal',q:'De hoeveelheid van een stof halveert elke 5 uur. Eerst is er 800 mg. Hoeveel mg is er na 15 uur?',a:100,tol:0.05,uitleg:'15 uur = 3 halveringstijden: 800 → 400 → 200 → 100 mg.',rtti:'T1',eenheid:'mg',fouten:[[0,'Halveren gaat nooit tot nul.']],id:'gro11',familie:'gro11'},
  {ld:'formule',type:'getal',q:'De hoeveelheid van een stof halveert elke 4 uur. Eerst is er 1600 mg. Hoeveel mg is er na 12 uur?',a:200.0,tol:0.05,uitleg:'12 uur = 3 halveringstijden: 1600 : 8 = 200 mg.',rtti:'T1',eenheid:'mg',fouten:[[266.6666666667,'Halveren: elke keer de helft van wat er nog is.']],id:'gro11-2',familie:'gro11'},
  {ld:'formule',type:'getal',q:'De hoeveelheid van een stof halveert elke 2 uur. Eerst is er 400 mg. Hoeveel mg is er na 8 uur?',a:25.0,tol:0.05,uitleg:'8 uur = 4 halveringstijden: 400 : 16 = 25 mg.',rtti:'T1',eenheid:'mg',fouten:[[50.0,'Halveren: elke keer de helft van wat er nog is.']],id:'gro11-3',familie:'gro11'},
  {ld:'formule',type:'getal',q:'De hoeveelheid van een stof halveert elke 2 uur. Eerst is er 960 mg. Hoeveel mg is er na 8 uur?',a:60.0,tol:0.05,uitleg:'8 uur = 4 halveringstijden: 960 : 16 = 60 mg.',rtti:'T1',eenheid:'mg',fouten:[[120.0,'Halveren: elke keer de helft van wat er nog is.']],id:'gro11-4',familie:'gro11'},
  {ld:'formule',type:'getal',q:'De hoeveelheid van een stof halveert elke 2 uur. Eerst is er 1600 mg. Hoeveel mg is er na 4 uur?',a:400.0,tol:0.05,uitleg:'4 uur = 2 halveringstijden: 1600 : 4 = 400 mg.',rtti:'T1',eenheid:'mg',id:'gro11-5',familie:'gro11'}
 ]
});
})();
