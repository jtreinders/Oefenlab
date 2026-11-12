/* Interactieve fotorealistische eerste verdedigingslinie.
   Beelden zijn didactische AI-visualisaties (geen microscoopfoto's). */
(function(){
'use strict';
var items=[
 {id:'traanvocht',naam:'Traanvocht',x:49,y:20,beeld:'afweer-traanvocht.png',tekst:'Traanvocht spoelt vuil en ziekteverwekkers van het oog. Het bevat onder andere lysozym, dat de celwand van sommige bacteriën afbreekt.'},
 {id:'neus',naam:'Slijmvliezen in de neus',x:52,y:23,beeld:'afweer-neus.png',tekst:'Neusslijm vangt stof en ziekteverwekkers. Trilharen verplaatsen het slijm vooral richting keel, waar je het doorslikt.'},
 {id:'speeksel',naam:'Speeksel',x:54,y:28,beeld:'afweer-speeksel.png',tekst:'Speeksel spoelt de mond schoon. Het bevat afweerstoffen, waaronder lysozym, die de groei van bepaalde bacteriën remmen.'},
 {id:'luchtwegen',naam:'Slijmvliezen in de luchtwegen',x:51,y:51,beeld:'afweer-luchtwegen.png',tekst:'Slijm vangt stofdeeltjes en ziekteverwekkers. Trilharen vervoeren dit slijm omhoog naar de keel, zodat je het kunt doorslikken of ophoesten. In de longblaasjes werken vooral afweercellen.'},
 {id:'huid',naam:'Huid',x:69,y:65,beeld:'afweer-huid.png',tekst:'De intacte hoornlaag houdt veel ziekteverwekkers tegen. Huidvet, de lage pH en normale huidbacteriën helpen ook bij de bescherming.'},
 {id:'maagzuur',naam:'Maagzuur',x:54,y:74,beeld:'afweer-maagzuur.png',tekst:'De zeer lage pH in de maag doodt of remt veel ziekteverwekkers die je met voedsel binnenkrijgt. Niet alle micro-organismen gaan hierdoor dood.'}
];
window.AFWEER_ZOOM={toon:function(doos){
 var gekozen=null;
 function plaat(bestand,alt){
  var i=document.createElement('img');i.src='afweer-beelden/'+bestand;i.alt=alt;i.loading='lazy';i.decoding='async';
  i.addEventListener('error',function(){var s=document.createElement('p');s.className='ol-muted';s.textContent='Afbeelding nog niet beschikbaar: '+bestand;i.replaceWith(s);});
  return i;
 }
 function overzicht(){
  gekozen=null;doos.replaceChildren();
  var wrap=document.createElement('div');wrap.className='afweer-overzicht';
  wrap.appendChild(plaat('afweer-overzicht.png','Fotorealistische persoon met aanklikpunten bij oog, neus, mond, luchtwegen, huid en maag.'));
  items.forEach(function(d){
   var b=document.createElement('button');b.type='button';b.className='afweer-punt';b.style.left=d.x+'%';b.style.top=d.y+'%';
   b.setAttribute('aria-label','Zoom in op '+d.naam);b.title='Zoom in op '+d.naam;
   b.addEventListener('click',function(){detail(d);});wrap.appendChild(b);
  });
  var h=document.createElement('p');h.className='ol-muted afweer-instructie';h.textContent='Kies een groen punt op het lichaam om van dichtbij te kijken. Gebruik Tab en Enter als je met het toetsenbord werkt.';
  doos.append(wrap,h);
 }
 function detail(d){
  gekozen=d;doos.replaceChildren();
  var terug=document.createElement('button');terug.type='button';terug.className='ol-btn-ghost';terug.textContent='← Terug naar lichaam';terug.addEventListener('click',function(){overzicht();var eerste=doos.querySelector('.afweer-punt');if(eerste)eerste.focus();});
  var h=document.createElement('h3');h.className='ol-h2';h.textContent=d.naam;
  var p=document.createElement('p');p.textContent=d.tekst;
  var caption=document.createElement('p');caption.className='ol-muted';caption.textContent='Sterk vergrote AI-visualisatie: schematische weergave, niet op schaal.';
  var afbeelding=plaat(d.beeld,'Sterk vergrote visualisatie van '+d.naam+' en de bescherming tegen ziekteverwekkers.');
  var inhoud=document.createElement('div');inhoud.className='afweer-detail';inhoud.append(h,afbeelding,p,caption);
  doos.append(terug,inhoud);h.setAttribute('tabindex','-1');h.focus();
 }
 overzicht();
 return function(){gekozen=null;};
}};
})();