/* Vragenbank: Goniometrie (wiskunde, havo/vwo leerjaar 3)
   Eigen vragen bij het Goniometrielab. Velden: zie banken/LEESMIJ.txt. Geen hoofdstuknummers en geen tekst uit de methode. */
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
  {ld:'zijden',type:'mc',q:'In driehoek ABC is hoek C recht. Welke zijde is de aanliggende rechthoekszijde van hoek A?',opts:['BC','AC','AB'],a:1,uitleg:'AC zit vast aan hoek A en aan de rechte hoek.',rtti:'R',id:'gon1'},
  {ld:'zijden',type:'mc',q:'Welke verhouding is sin A?',opts:['overstaand / schuin','aanliggend / schuin','overstaand / aanliggend'],a:0,uitleg:'SOS: sinus = overstaand : schuin.',rtti:'R',id:'gon2'},
  {ld:'helling',type:'getal',q:'Een weg stijgt 18 m over 300 m horizontaal. Hoeveel procent is de helling?',a:6,tol:0.05,uitleg:'18 : 300 = 0,06 = 6%.',rtti:'T1',eenheid:'%',id:'gon3'},
  {ld:'helling',type:'getal',q:'Een helling is 8%. Bereken de hellingshoek op één decimaal.',a:4.6,tol:0.05,uitleg:'tan⁻¹(0,08) ≈ 4,6°.',rtti:'T1',eenheid:'°',fouten:[[8,'8% is geen hoek van 8°. Gebruik tan⁻¹.']],id:'gon4'},
  {ld:'tan',type:'getal',q:'Hoek C is recht, ∠A = 35° en AC = 6. Bereken BC op één decimaal.',a:4.2,tol:0.05,uitleg:'BC = tan 35° × 6 ≈ 4,2.',rtti:'T1',fouten:[[8.6,'De onbekende staat boven de streep: vermenigvuldig.']],id:'gon5'},
  {ld:'tan',type:'getal',q:'Hoek C is recht, ∠A = 50° en BC = 9. Bereken AC op één decimaal.',a:7.6,tol:0.05,uitleg:'AC = 9 : tan 50° ≈ 7,6.',rtti:'T1',id:'gon6'},
  {ld:'sincos',type:'getal',q:'Hoek C is recht, ∠A = 40° en AB = 9. Bereken BC op één decimaal.',a:5.8,tol:0.05,uitleg:'BC = sin 40° × 9 ≈ 5,8.',rtti:'T1',fouten:[[6.9,'Dat is AC (cosinus). BC is overstaand: sinus.']],id:'gon7'},
  {ld:'sincos',type:'getal',q:'Hoek C is recht, ∠A = 25° en AC = 8. Bereken AB op één decimaal.',a:8.8,tol:0.05,uitleg:'cos 25° = 8 / AB, dus AB = 8 : cos 25° ≈ 8,8.',rtti:'T1',id:'gon8'},
  {ld:'hoek',type:'getal',q:'Hoek C is recht, BC = 4 en AB = 7. Bereken ∠A op één decimaal.',a:34.8,tol:0.05,uitleg:'sin A = 4/7, ∠A = sin⁻¹(4/7) ≈ 34,8°.',rtti:'T1',eenheid:'°',fouten:[[55.2,'Dat is ∠B. Kijk vanuit hoek A.']],id:'gon9'},
  {ld:'hoek',type:'getal',q:'Een ladder van 4 m staat 1,2 m van de muur. Bereken de hoek met de grond op één decimaal.',a:72.5,tol:0.05,uitleg:'cos α = 1,2 / 4, α = cos⁻¹(0,3) ≈ 72,5°.',rtti:'T2',eenheid:'°',id:'gon10'},
  {ld:'ruimte',type:'getal',q:'Balk ABCD.EFGH: AB = 8, BC = 6, CG = 5. Bereken ∠GAC op één decimaal.',a:26.6,tol:0.05,uitleg:'AC = 10; tan ∠GAC = 5/10; ∠GAC ≈ 26,6°.',rtti:'T2',eenheid:'°',id:'gon11'}
 ]
});
})();
