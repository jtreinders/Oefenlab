/* Vragenbank: Goniometrie (wiskunde, havo/vwo leerjaar 3)
   Eigen vragen bij het Goniometrielab. Velden: zie banken/LEESMIJ.txt. Geen hoofdstuknummers en geen tekst uit de methode.
   Elke vraag heeft extra versies met dezelfde familie: bij een nieuwe toets kan een andere versie komen (#752).
   Gemaakt met bronnen/toetslab/wiskunde/varianten.py; pas daar aan en draai het opnieuw.
*/
(function(){
const L=['../wiskunde/goniometrielab.html?tab=oefen','Oefen dit in het Goniometrielab'];
TOETSLAB.add({
 id:'goniometrie', vak:'wiskunde', titel:"Goniometrie", jaren:[3], niveaus:['havo'],
 omschrijving:"Zijden benoemen, hellingen, tangens, sinus, cosinus en hoeken berekenen, ook in de ruimte.",
 leerdoelen:[
  {id:'zijden',t:'Je kunt overstaande en aanliggende rechthoekszijde en schuine zijde aanwijzen.',lab:L},
  {id:'helling',t:'Je kunt rekenen met hellingsgetal en hellingspercentage.',lab:L},
  {id:'tan',t:'Je kunt met de tangens een zijde berekenen.',lab:L},
  {id:'sincos',t:'Je kunt met sinus en cosinus een zijde berekenen.',lab:L},
  {id:'hoek',t:'Je kunt een hoek berekenen met de inverse.',lab:L},
  {id:'ruimte',t:'Je kunt hoeken berekenen in een balk.',lab:L}
 ],
 vragen:[
  {ld:'zijden',type:'mc',q:'In driehoek ABC is hoek C recht. Welke zijde is de aanliggende rechthoekszijde van hoek A?',opts:['BC','AC','AB'],a:1,uitleg:'AC zit vast aan hoek A en aan de rechte hoek.',rtti:'R',id:'gon1',familie:'gon1'},
  {ld:'zijden',type:'mc',q:'In driehoek KLM is hoek M recht. Welke zijde is de aanliggende rechthoekszijde van hoek L?',opts:['KM','LM','KL'],a:1,uitleg:'LM zit vast aan hoek L en aan de rechte hoek.',rtti:'R',id:'gon1-2',familie:'gon1'},
  {ld:'zijden',type:'mc',q:'In driehoek ABC is hoek C recht. Welke zijde is de aanliggende rechthoekszijde van hoek B?',opts:['AC','BC','AB'],a:1,uitleg:'BC zit vast aan hoek B en aan de rechte hoek.',rtti:'R',id:'gon1-3',familie:'gon1'},
  {ld:'zijden',type:'mc',q:'In driehoek PQR is hoek R recht. Welke zijde is de aanliggende rechthoekszijde van hoek Q?',opts:['PR','QR','PQ'],a:1,uitleg:'QR zit vast aan hoek Q en aan de rechte hoek.',rtti:'R',id:'gon1-4',familie:'gon1'},
  {ld:'zijden',type:'mc',q:'In driehoek DEF is hoek F recht. Welke zijde is de aanliggende rechthoekszijde van hoek D?',opts:['EF','DF','DE'],a:1,uitleg:'DF zit vast aan hoek D en aan de rechte hoek.',rtti:'R',id:'gon1-5',familie:'gon1'},
  {ld:'zijden',type:'mc',q:'Welke verhouding is sin A?',opts:['overstaand / schuin','aanliggend / schuin','overstaand / aanliggend'],a:0,uitleg:'SOS: sinus = overstaand : schuin.',rtti:'R',id:'gon2',familie:'gon2'},
  {ld:'zijden',type:'mc',q:'Welke verhouding is tan A?',opts:['overstaand / schuin','aanliggend / schuin','overstaand / aanliggend'],a:2,uitleg:'TOA: tan = overstaand : aanliggend.',rtti:'R',id:'gon2-2',familie:'gon2'},
  {ld:'zijden',type:'mc',q:'Welke verhouding is cos A?',opts:['overstaand / schuin','aanliggend / schuin','overstaand / aanliggend'],a:1,uitleg:'CAS: cos = aanliggend : schuin.',rtti:'R',id:'gon2-3',familie:'gon2'},
  {ld:'helling',type:'getal',q:'Een weg stijgt 18 m over 300 m horizontaal. Hoeveel procent is de helling?',a:6,tol:0.05,uitleg:'18 : 300 = 0,06 = 6%.',rtti:'T1',eenheid:'%',id:'gon3',familie:'gon3'},
  {ld:'helling',type:'getal',q:'Een weg stijgt 20 m over 400 m horizontaal. Hoeveel procent is de helling?',a:5,tol:0.05,uitleg:'20 : 400 = 0,05 = 5%.',rtti:'T1',eenheid:'%',id:'gon3-2',familie:'gon3'},
  {ld:'helling',type:'getal',q:'Een weg stijgt 48 m over 400 m horizontaal. Hoeveel procent is de helling?',a:12,tol:0.05,uitleg:'48 : 400 = 0,12 = 12%.',rtti:'T1',eenheid:'%',id:'gon3-3',familie:'gon3'},
  {ld:'helling',type:'getal',q:'Een weg stijgt 96 m over 800 m horizontaal. Hoeveel procent is de helling?',a:12,tol:0.05,uitleg:'96 : 800 = 0,12 = 12%.',rtti:'T1',eenheid:'%',id:'gon3-4',familie:'gon3'},
  {ld:'helling',type:'getal',q:'Een weg stijgt 12 m over 400 m horizontaal. Hoeveel procent is de helling?',a:3,tol:0.05,uitleg:'12 : 400 = 0,03 = 3%.',rtti:'T1',eenheid:'%',id:'gon3-5',familie:'gon3'},
  {ld:'helling',type:'getal',q:'Een helling is 8%. Bereken de hellingshoek op één decimaal.',a:4.6,tol:0.05,uitleg:'tan⁻¹(0,08) ≈ 4,6°.',rtti:'T1',eenheid:'°',fouten:[[8,'8% is geen hoek van 8°. Gebruik tan⁻¹.']],id:'gon4',familie:'gon4'},
  {ld:'helling',type:'getal',q:'Een helling is 6%. Bereken de hellingshoek op één decimaal.',a:3.4,tol:0.05,uitleg:'tan⁻¹(0,06) ≈ 3,4°.',rtti:'T1',eenheid:'°',fouten:[[6,'6% is geen hoek van 6°. Gebruik tan⁻¹.']],id:'gon4-2',familie:'gon4'},
  {ld:'helling',type:'getal',q:'Een helling is 12%. Bereken de hellingshoek op één decimaal.',a:6.8,tol:0.05,uitleg:'tan⁻¹(0,12) ≈ 6,8°.',rtti:'T1',eenheid:'°',fouten:[[12,'12% is geen hoek van 12°. Gebruik tan⁻¹.']],id:'gon4-3',familie:'gon4'},
  {ld:'helling',type:'getal',q:'Een helling is 20%. Bereken de hellingshoek op één decimaal.',a:11.3,tol:0.05,uitleg:'tan⁻¹(0,2) ≈ 11,3°.',rtti:'T1',eenheid:'°',fouten:[[20,'20% is geen hoek van 20°. Gebruik tan⁻¹.']],id:'gon4-4',familie:'gon4'},
  {ld:'helling',type:'getal',q:'Een helling is 5%. Bereken de hellingshoek op één decimaal.',a:2.9,tol:0.05,uitleg:'tan⁻¹(0,05) ≈ 2,9°.',rtti:'T1',eenheid:'°',fouten:[[5,'5% is geen hoek van 5°. Gebruik tan⁻¹.']],id:'gon4-5',familie:'gon4'},
  {ld:'tan',type:'getal',q:'Hoek C is recht, ∠A = 35° en AC = 6. Bereken BC op één decimaal.',a:4.2,tol:0.05,uitleg:'BC = tan 35° × 6 ≈ 4,2.',rtti:'T1',fouten:[[8.6,'De onbekende staat boven de streep: vermenigvuldig.']],id:'gon5',familie:'gon5'},
  {ld:'tan',type:'getal',q:'Hoek C is recht, ∠A = 35° en AC = 11. Bereken BC op één decimaal.',a:7.7,tol:0.05,uitleg:'BC = tan 35° × 11 ≈ 7,7.',rtti:'T1',fouten:[[15.7,'De onbekende staat boven de streep: vermenigvuldig.']],id:'gon5-2',familie:'gon5'},
  {ld:'tan',type:'getal',q:'Hoek C is recht, ∠A = 55° en AC = 4. Bereken BC op één decimaal.',a:5.7,tol:0.05,uitleg:'BC = tan 55° × 4 ≈ 5,7.',rtti:'T1',fouten:[[2.8,'De onbekende staat boven de streep: vermenigvuldig.']],id:'gon5-3',familie:'gon5'},
  {ld:'tan',type:'getal',q:'Hoek C is recht, ∠A = 25° en AC = 11. Bereken BC op één decimaal.',a:5.1,tol:0.05,uitleg:'BC = tan 25° × 11 ≈ 5,1.',rtti:'T1',fouten:[[23.6,'De onbekende staat boven de streep: vermenigvuldig.']],id:'gon5-4',familie:'gon5'},
  {ld:'tan',type:'getal',q:'Hoek C is recht, ∠A = 25° en AC = 4. Bereken BC op één decimaal.',a:1.9,tol:0.05,uitleg:'BC = tan 25° × 4 ≈ 1,9.',rtti:'T1',fouten:[[8.6,'De onbekende staat boven de streep: vermenigvuldig.']],id:'gon5-5',familie:'gon5'},
  {ld:'tan',type:'getal',q:'Hoek C is recht, ∠A = 50° en BC = 9. Bereken AC op één decimaal.',a:7.6,tol:0.05,uitleg:'AC = 9 : tan 50° ≈ 7,6.',rtti:'T1',id:'gon6',familie:'gon6'},
  {ld:'tan',type:'getal',q:'Hoek C is recht, ∠A = 65° en BC = 5. Bereken AC op één decimaal.',a:2.3,tol:0.05,uitleg:'AC = 5 : tan 65° ≈ 2,3.',rtti:'T1',fouten:[[10.7,'AC staat onder de streep: deel door tan A.']],id:'gon6-2',familie:'gon6'},
  {ld:'tan',type:'getal',q:'Hoek C is recht, ∠A = 36° en BC = 7. Bereken AC op één decimaal.',a:9.6,tol:0.05,uitleg:'AC = 7 : tan 36° ≈ 9,6.',rtti:'T1',fouten:[[5.1,'AC staat onder de streep: deel door tan A.']],id:'gon6-3',familie:'gon6'},
  {ld:'tan',type:'getal',q:'Hoek C is recht, ∠A = 65° en BC = 10. Bereken AC op één decimaal.',a:4.7,tol:0.05,uitleg:'AC = 10 : tan 65° ≈ 4,7.',rtti:'T1',fouten:[[21.4,'AC staat onder de streep: deel door tan A.']],id:'gon6-4',familie:'gon6'},
  {ld:'tan',type:'getal',q:'Hoek C is recht, ∠A = 58° en BC = 7. Bereken AC op één decimaal.',a:4.4,tol:0.05,uitleg:'AC = 7 : tan 58° ≈ 4,4.',rtti:'T1',fouten:[[11.2,'AC staat onder de streep: deel door tan A.']],id:'gon6-5',familie:'gon6'},
  {ld:'sincos',type:'getal',q:'Hoek C is recht, ∠A = 40° en AB = 9. Bereken BC op één decimaal.',a:5.8,tol:0.05,uitleg:'BC = sin 40° × 9 ≈ 5,8.',rtti:'T1',fouten:[[6.9,'Dat is AC (cosinus). BC is overstaand: sinus.']],id:'gon7',familie:'gon7'},
  {ld:'sincos',type:'getal',q:'Hoek C is recht, ∠A = 38° en AB = 14. Bereken BC op één decimaal.',a:8.6,tol:0.05,uitleg:'BC = sin 38° × 14 ≈ 8,6.',rtti:'T1',fouten:[[11.0,'Dat is AC (cosinus). BC is overstaand: sinus.']],id:'gon7-2',familie:'gon7'},
  {ld:'sincos',type:'getal',q:'Hoek C is recht, ∠A = 44° en AB = 11. Bereken BC op één decimaal.',a:7.6,tol:0.05,uitleg:'BC = sin 44° × 11 ≈ 7,6.',rtti:'T1',fouten:[[7.9,'Dat is AC (cosinus). BC is overstaand: sinus.']],id:'gon7-3',familie:'gon7'},
  {ld:'sincos',type:'getal',q:'Hoek C is recht, ∠A = 60° en AB = 7. Bereken BC op één decimaal.',a:6.1,tol:0.05,uitleg:'BC = sin 60° × 7 ≈ 6,1.',rtti:'T1',fouten:[[3.5,'Dat is AC (cosinus). BC is overstaand: sinus.']],id:'gon7-4',familie:'gon7'},
  {ld:'sincos',type:'getal',q:'Hoek C is recht, ∠A = 32° en AB = 10. Bereken BC op één decimaal.',a:5.3,tol:0.05,uitleg:'BC = sin 32° × 10 ≈ 5,3.',rtti:'T1',fouten:[[8.5,'Dat is AC (cosinus). BC is overstaand: sinus.']],id:'gon7-5',familie:'gon7'},
  {ld:'sincos',type:'getal',q:'Hoek C is recht, ∠A = 25° en AC = 8. Bereken AB op één decimaal.',a:8.8,tol:0.05,uitleg:'cos 25° = 8 / AB, dus AB = 8 : cos 25° ≈ 8,8.',rtti:'T1',id:'gon8',familie:'gon8'},
  {ld:'sincos',type:'getal',q:'Hoek C is recht, ∠A = 34° en AC = 11. Bereken AB op één decimaal.',a:13.3,tol:0.05,uitleg:'cos 34° = 11 / AB, dus AB = 11 : cos 34° ≈ 13,3.',rtti:'T1',fouten:[[9.1,'AB staat onder de streep: deel door cos A.']],id:'gon8-2',familie:'gon8'},
  {ld:'sincos',type:'getal',q:'Hoek C is recht, ∠A = 57° en AC = 8. Bereken AB op één decimaal.',a:14.7,tol:0.05,uitleg:'cos 57° = 8 / AB, dus AB = 8 : cos 57° ≈ 14,7.',rtti:'T1',fouten:[[4.4,'AB staat onder de streep: deel door cos A.']],id:'gon8-3',familie:'gon8'},
  {ld:'sincos',type:'getal',q:'Hoek C is recht, ∠A = 48° en AC = 11. Bereken AB op één decimaal.',a:16.4,tol:0.05,uitleg:'cos 48° = 11 / AB, dus AB = 11 : cos 48° ≈ 16,4.',rtti:'T1',fouten:[[7.4,'AB staat onder de streep: deel door cos A.']],id:'gon8-4',familie:'gon8'},
  {ld:'sincos',type:'getal',q:'Hoek C is recht, ∠A = 34° en AC = 6. Bereken AB op één decimaal.',a:7.2,tol:0.05,uitleg:'cos 34° = 6 / AB, dus AB = 6 : cos 34° ≈ 7,2.',rtti:'T1',fouten:[[5.0,'AB staat onder de streep: deel door cos A.']],id:'gon8-5',familie:'gon8'},
  {ld:'hoek',type:'getal',q:'Hoek C is recht, BC = 4 en AB = 7. Bereken ∠A op één decimaal.',a:34.8,tol:0.05,uitleg:'sin A = 4/7, ∠A = sin⁻¹(4/7) ≈ 34,8°.',rtti:'T1',eenheid:'°',fouten:[[55.2,'Dat is ∠B. Kijk vanuit hoek A.']],id:'gon9',familie:'gon9'},
  {ld:'hoek',type:'getal',q:'Hoek C is recht, BC = 5 en AB = 12. Bereken ∠A op één decimaal.',a:24.6,tol:0.05,uitleg:'sin A = 5/12, ∠A = sin⁻¹(5/12) ≈ 24,6°.',rtti:'T1',eenheid:'°',fouten:[[65.4,'Dat is ∠B. Kijk vanuit hoek A.']],id:'gon9-2',familie:'gon9'},
  {ld:'hoek',type:'getal',q:'Hoek C is recht, BC = 6 en AB = 12. Bereken ∠A op één decimaal.',a:30.0,tol:0.05,uitleg:'sin A = 6/12, ∠A = sin⁻¹(6/12) ≈ 30°.',rtti:'T1',eenheid:'°',fouten:[[60.0,'Dat is ∠B. Kijk vanuit hoek A.']],id:'gon9-3',familie:'gon9'},
  {ld:'hoek',type:'getal',q:'Hoek C is recht, BC = 7 en AB = 14. Bereken ∠A op één decimaal.',a:30.0,tol:0.05,uitleg:'sin A = 7/14, ∠A = sin⁻¹(7/14) ≈ 30°.',rtti:'T1',eenheid:'°',fouten:[[60.0,'Dat is ∠B. Kijk vanuit hoek A.']],id:'gon9-4',familie:'gon9'},
  {ld:'hoek',type:'getal',q:'Hoek C is recht, BC = 7 en AB = 11. Bereken ∠A op één decimaal.',a:39.5,tol:0.05,uitleg:'sin A = 7/11, ∠A = sin⁻¹(7/11) ≈ 39,5°.',rtti:'T1',eenheid:'°',fouten:[[50.5,'Dat is ∠B. Kijk vanuit hoek A.']],id:'gon9-5',familie:'gon9'},
  {ld:'hoek',type:'getal',q:'Een ladder van 4 m staat 1,2 m van de muur. Bereken de hoek met de grond op één decimaal.',a:72.5,tol:0.05,uitleg:'cos α = 1,2 / 4, α = cos⁻¹(0,3) ≈ 72,5°.',rtti:'T2',eenheid:'°',id:'gon10',familie:'gon10'},
  {ld:'hoek',type:'getal',q:'Een ladder van 4 m staat 1,5 m van de muur. Bereken de hoek met de grond op één decimaal.',a:68.0,tol:0.05,uitleg:'cos α = 1,5 / 4, α = cos⁻¹(0,375) ≈ 68°.',rtti:'T2',eenheid:'°',id:'gon10-2',familie:'gon10'},
  {ld:'hoek',type:'getal',q:'Een ladder van 4 m staat 1 m van de muur. Bereken de hoek met de grond op één decimaal.',a:75.5,tol:0.05,uitleg:'cos α = 1 / 4, α = cos⁻¹(0,25) ≈ 75,5°.',rtti:'T2',eenheid:'°',id:'gon10-3',familie:'gon10'},
  {ld:'hoek',type:'getal',q:'Een ladder van 3 m staat 1,2 m van de muur. Bereken de hoek met de grond op één decimaal.',a:66.4,tol:0.05,uitleg:'cos α = 1,2 / 3, α = cos⁻¹(0,4) ≈ 66,4°.',rtti:'T2',eenheid:'°',id:'gon10-4',familie:'gon10'},
  {ld:'hoek',type:'getal',q:'Een ladder van 5 m staat 1,5 m van de muur. Bereken de hoek met de grond op één decimaal.',a:72.5,tol:0.05,uitleg:'cos α = 1,5 / 5, α = cos⁻¹(0,3) ≈ 72,5°.',rtti:'T2',eenheid:'°',id:'gon10-5',familie:'gon10'},
  {ld:'ruimte',type:'getal',q:'Balk ABCD.EFGH: AB = 8, BC = 6, CG = 5. Bereken ∠GAC op één decimaal.',a:26.6,tol:0.05,uitleg:'AC = 10; tan ∠GAC = 5/10; ∠GAC ≈ 26,6°.',rtti:'T2',eenheid:'°',id:'gon11',familie:'gon11'},
  {ld:'ruimte',type:'getal',q:'Balk ABCD.EFGH: AB = 3, BC = 4, CG = 4. Bereken ∠GAC op één decimaal.',a:38.7,tol:0.05,uitleg:'AC = 5; tan ∠GAC = 4/5; ∠GAC ≈ 38,7°.',rtti:'T2',eenheid:'°',id:'gon11-2',familie:'gon11'},
  {ld:'ruimte',type:'getal',q:'Balk ABCD.EFGH: AB = 3, BC = 4, CG = 8. Bereken ∠GAC op één decimaal.',a:58.0,tol:0.05,uitleg:'AC = 5; tan ∠GAC = 8/5; ∠GAC ≈ 58°.',rtti:'T2',eenheid:'°',id:'gon11-3',familie:'gon11'},
  {ld:'ruimte',type:'getal',q:'Balk ABCD.EFGH: AB = 8, BC = 15, CG = 8. Bereken ∠GAC op één decimaal.',a:25.2,tol:0.05,uitleg:'AC = 17; tan ∠GAC = 8/17; ∠GAC ≈ 25,2°.',rtti:'T2',eenheid:'°',id:'gon11-4',familie:'gon11'},
  {ld:'ruimte',type:'getal',q:'Balk ABCD.EFGH: AB = 9, BC = 12, CG = 10. Bereken ∠GAC op één decimaal.',a:33.7,tol:0.05,uitleg:'AC = 15; tan ∠GAC = 10/15; ∠GAC ≈ 33,7°.',rtti:'T2',eenheid:'°',id:'gon11-5',familie:'gon11'}
 ]
});
})();
