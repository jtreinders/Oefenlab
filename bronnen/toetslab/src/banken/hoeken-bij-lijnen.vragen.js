/* Vragenbank: Hoeken bij lijnen (wiskunde, onderbouw)
   Eigen vragen bij Hoeken bij lijnen. Velden: zie banken/LEESMIJ.txt. Geen hoofdstuknummers en geen tekst uit de methode.
   Elke vraag heeft extra versies met dezelfde familie: bij een nieuwe toets kan een andere versie komen (#752).
   Gemaakt met bronnen/toetslab/wiskunde/varianten.py; pas daar aan en draai het opnieuw.
*/
(function(){
const L=['../wiskunde/vlakke-figuren/hoeken-lijnen.html','Oefen dit bij Hoeken bij lijnen'];
TOETSLAB.add({
 id:'hoeken-bij-lijnen', vak:'wiskunde', titel:"Hoeken bij lijnen", jaren:[1,2,3], niveaus:['vmbo-gt','havo'],
 omschrijving:"Overstaande hoeken, gestrekte hoeken, F-hoeken en Z-hoeken, ook samen met de hoekensom van een driehoek.",
 leerdoelen:[
  {id:'snijden',t:'Je kunt hoeken berekenen bij twee snijdende lijnen.',lab:L},
  {id:'lijnen',t:'Je kunt F-hoeken en Z-hoeken herkennen en gebruiken bij evenwijdige lijnen.',lab:L},
  {id:'combineren',t:'Je kunt hoeken bij lijnen combineren met de hoekensom van een driehoek.',lab:L}
 ],
 vragen:[
  {ld:'snijden',type:'getal',q:'Twee lijnen snijden elkaar. Eén hoek is 36°. Hoe groot is de overstaande hoek?',a:36,tol:0.05,uitleg:'Overstaande hoeken zijn even groot: 36°.',rtti:'R',eenheid:'°',fouten:[[144,'Dat is de hoek ernaast.']],id:'hoe1',familie:'hoe1'},
  {ld:'snijden',type:'getal',q:'Twee lijnen snijden elkaar. Eén hoek is 43°. Hoe groot is de hoek ernaast?',a:137,tol:0.05,uitleg:'Samen zijn ze een gestrekte hoek: 180 − 43 = 137°.',rtti:'T1',eenheid:'°',fouten:[[43,'Dat is de overstaande hoek.']],id:'hoe1-2',familie:'hoe1'},
  {ld:'snijden',type:'getal',q:'Twee lijnen snijden elkaar. Eén hoek is 63°. Hoe groot is de overstaande hoek?',a:63,tol:0.05,uitleg:'Overstaande hoeken zijn even groot: 63°.',rtti:'R',eenheid:'°',fouten:[[117,'Dat is de hoek ernaast.']],id:'hoe1-3',familie:'hoe1'},
  {ld:'snijden',type:'getal',q:'Twee lijnen snijden elkaar. Eén hoek is 70°. Hoe groot is de hoek ernaast?',a:110,tol:0.05,uitleg:'Samen zijn ze een gestrekte hoek: 180 − 70 = 110°.',rtti:'T1',eenheid:'°',fouten:[[70,'Dat is de overstaande hoek.']],id:'hoe1-4',familie:'hoe1'},
  {ld:'snijden',type:'getal',q:'Twee lijnen snijden elkaar. Eén hoek is 35°. Hoe groot is de overstaande hoek?',a:35,tol:0.05,uitleg:'Overstaande hoeken zijn even groot: 35°.',rtti:'R',eenheid:'°',fouten:[[145,'Dat is de hoek ernaast.']],id:'hoe1-5',familie:'hoe1'},
  {ld:'lijnen',type:'mc',q:'Van twee hoeken weet je: ze liggen tussen de evenwijdige lijnen, elk aan een andere kant van de snijlijn, bij een ander snijpunt. Hoe heten ze?',opts:['overstaande hoeken','F-hoeken','Z-hoeken'],a:2,uitleg:'Overstaand: bij hetzelfde snijpunt. F: op dezelfde plek. Z: aan weerskanten van de snijlijn.',rtti:'R',id:'hoe2',familie:'hoe2'},
  {ld:'lijnen',type:'mc',q:'Van twee hoeken weet je: ze liggen tegenover elkaar bij hetzelfde snijpunt. Hoe heten ze?',opts:['overstaande hoeken','F-hoeken','Z-hoeken'],a:0,uitleg:'Overstaand: bij hetzelfde snijpunt. F: op dezelfde plek. Z: aan weerskanten van de snijlijn.',rtti:'R',id:'hoe2-2',familie:'hoe2'},
  {ld:'lijnen',type:'mc',q:'Van twee hoeken weet je: ze liggen op dezelfde plek, elk bij een ander snijpunt. Hoe heten ze?',opts:['overstaande hoeken','F-hoeken','Z-hoeken'],a:1,uitleg:'Overstaand: bij hetzelfde snijpunt. F: op dezelfde plek. Z: aan weerskanten van de snijlijn.',rtti:'R',id:'hoe2-3',familie:'hoe2'},
  {ld:'lijnen',type:'getal',q:'Twee evenwijdige lijnen worden gesneden door een derde lijn. Hoek P is 63°. Hoek P en hoek Q zijn Z-hoeken. Hoek R ligt naast hoek Q op een rechte lijn. Hoe groot is hoek R?',a:117,tol:0.05,uitleg:'Z-hoeken zijn even groot, dus hoek Q = 63°. Hoek R = 180 − 63 = 117°.',rtti:'T1',eenheid:'°',fouten:[[63,'Dat is hoek Q.']],id:'hoe3',familie:'hoe3'},
  {ld:'lijnen',type:'getal',q:'Twee evenwijdige lijnen worden gesneden door een derde lijn. Hoek P is 45°. Hoek P en hoek Q zijn Z-hoeken. Hoek R ligt naast hoek Q op een rechte lijn. Hoe groot is hoek R?',a:135,tol:0.05,uitleg:'Z-hoeken zijn even groot, dus hoek Q = 45°. Hoek R = 180 − 45 = 135°.',rtti:'T1',eenheid:'°',fouten:[[45,'Dat is hoek Q.']],id:'hoe3-2',familie:'hoe3'},
  {ld:'lijnen',type:'getal',q:'Twee evenwijdige lijnen worden gesneden door een derde lijn. Hoek P is 37°. Hoek P en hoek Q zijn Z-hoeken. Hoek R ligt naast hoek Q op een rechte lijn. Hoe groot is hoek R?',a:143,tol:0.05,uitleg:'Z-hoeken zijn even groot, dus hoek Q = 37°. Hoek R = 180 − 37 = 143°.',rtti:'T1',eenheid:'°',fouten:[[37,'Dat is hoek Q.']],id:'hoe3-3',familie:'hoe3'},
  {ld:'lijnen',type:'getal',q:'Twee evenwijdige lijnen worden gesneden door een derde lijn. Hoek P is 60°. Hoek P en hoek Q zijn Z-hoeken. Hoek R ligt naast hoek Q op een rechte lijn. Hoe groot is hoek R?',a:120,tol:0.05,uitleg:'Z-hoeken zijn even groot, dus hoek Q = 60°. Hoek R = 180 − 60 = 120°.',rtti:'T1',eenheid:'°',fouten:[[60,'Dat is hoek Q.']],id:'hoe3-4',familie:'hoe3'},
  {ld:'lijnen',type:'getal',q:'Twee evenwijdige lijnen worden gesneden door een derde lijn. Hoek P is 74°. Hoek P en hoek Q zijn F-hoeken. Hoek R ligt naast hoek Q op een rechte lijn. Hoe groot is hoek R?',a:106,tol:0.05,uitleg:'F-hoeken zijn even groot, dus hoek Q = 74°. Hoek R = 180 − 74 = 106°.',rtti:'T1',eenheid:'°',fouten:[[74,'Dat is hoek Q.']],id:'hoe3-5',familie:'hoe3'},
  {ld:'lijnen',type:'mc',q:'Een lijn snijdt de lijnen k en m. Twee Z-hoeken zijn 70° en 66°. Zijn k en m evenwijdig?',opts:['ja','nee'],a:1,uitleg:'Zijn de Z-hoeken even groot, dan zijn de lijnen evenwijdig. Anders niet.',rtti:'T1',id:'hoe4',familie:'hoe4'},
  {ld:'lijnen',type:'mc',q:'Een lijn snijdt de lijnen k en m. Twee Z-hoeken zijn 40° en 40°. Zijn k en m evenwijdig?',opts:['ja','nee'],a:0,uitleg:'Zijn de Z-hoeken even groot, dan zijn de lijnen evenwijdig. Anders niet.',rtti:'T1',id:'hoe4-2',familie:'hoe4'},
  {ld:'lijnen',type:'mc',q:'Een lijn snijdt de lijnen k en m. Twee Z-hoeken zijn 73° en 77°. Zijn k en m evenwijdig?',opts:['ja','nee'],a:1,uitleg:'Zijn de Z-hoeken even groot, dan zijn de lijnen evenwijdig. Anders niet.',rtti:'T1',id:'hoe4-3',familie:'hoe4'},
  {ld:'lijnen',type:'mc',q:'Een lijn snijdt de lijnen k en m. Twee Z-hoeken zijn 69° en 69°. Zijn k en m evenwijdig?',opts:['ja','nee'],a:0,uitleg:'Zijn de Z-hoeken even groot, dan zijn de lijnen evenwijdig. Anders niet.',rtti:'T1',id:'hoe4-4',familie:'hoe4'},
  {ld:'lijnen',type:'mc',q:'Een lijn snijdt de lijnen k en m. Twee Z-hoeken zijn 41° en 41°. Zijn k en m evenwijdig?',opts:['ja','nee'],a:0,uitleg:'Zijn de Z-hoeken even groot, dan zijn de lijnen evenwijdig. Anders niet.',rtti:'T1',id:'hoe4-5',familie:'hoe4'},
  {ld:'combineren',type:'getal',q:'In driehoek ABC is ∠A = 46°. Lijnstuk DE is evenwijdig aan AB. D ligt op AC en E ligt op BC. ∠DEC = 67°. Bereken ∠C.',a:67,tol:0.05,uitleg:'∠DEC en ∠B zijn F-hoeken, dus ∠B = 67°. ∠C = 180 − 46 − 67 = 67°.',rtti:'T2',eenheid:'°',id:'hoe5',familie:'hoe5'},
  {ld:'combineren',type:'getal',q:'In driehoek ABC is ∠A = 56°. Lijnstuk DE is evenwijdig aan AB. D ligt op AC en E ligt op BC. ∠DEC = 55°. Bereken ∠C.',a:69,tol:0.05,uitleg:'∠DEC en ∠B zijn F-hoeken, dus ∠B = 55°. ∠C = 180 − 56 − 55 = 69°.',rtti:'T2',eenheid:'°',id:'hoe5-2',familie:'hoe5'},
  {ld:'combineren',type:'getal',q:'In driehoek ABC is ∠A = 63°. Lijnstuk DE is evenwijdig aan AB. D ligt op AC en E ligt op BC. ∠DEC = 49°. Bereken ∠C.',a:68,tol:0.05,uitleg:'∠DEC en ∠B zijn F-hoeken, dus ∠B = 49°. ∠C = 180 − 63 − 49 = 68°.',rtti:'T2',eenheid:'°',id:'hoe5-3',familie:'hoe5'},
  {ld:'combineren',type:'getal',q:'In driehoek ABC is ∠A = 64°. Lijnstuk DE is evenwijdig aan AB. D ligt op AC en E ligt op BC. ∠DEC = 44°. Bereken ∠C.',a:72,tol:0.05,uitleg:'∠DEC en ∠B zijn F-hoeken, dus ∠B = 44°. ∠C = 180 − 64 − 44 = 72°.',rtti:'T2',eenheid:'°',id:'hoe5-4',familie:'hoe5'},
  {ld:'combineren',type:'getal',q:'In driehoek ABC is ∠A = 50°. Lijnstuk DE is evenwijdig aan AB. D ligt op AC en E ligt op BC. ∠DEC = 60°. Bereken ∠C.',a:70,tol:0.05,uitleg:'∠DEC en ∠B zijn F-hoeken, dus ∠B = 60°. ∠C = 180 − 50 − 60 = 70°.',rtti:'T2',eenheid:'°',id:'hoe5-5',familie:'hoe5'}
 ]
});
})();
