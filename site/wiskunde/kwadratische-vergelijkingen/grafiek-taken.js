/* Grafisch oefenen met de bestaande stap- en scoremotor. */
(function(root){
'use strict';
const node=typeof module!=='undefined'&&module.exports;
const G=node?require('./grafiek-rekenen.js'):root.KwadratischeGrafiekRekenen;
const E=node?require('./exact.js'):root.KwadratischeExact;
const T=node?require('./toepassen.js'):root.KwadratischeToepassen;
const F=node?require('./formules.js'):root.KwadratischeFormule;
const g=F.getal;
function stage(id,title,prompt,labels,answers,hints,assess,extra={}){return {id,title,prompt,labels,answers,hints:[...hints,'Antwoord: '+answers.map(F.antwoord).join(' ; ')],assess,...extra};}
const result=(correct,feedback,valid=true,field=0)=>({correct,feedback,valid,field});
function create(type='snijpunten',level='basis',rng=Math.random){
 if(!['snijpunten','top','verband'].includes(type)||!['basis','gevorderd','uitdaging'].includes(level))throw Error('Onbekende grafiekoefening.');
 const pick=xs=>xs[Math.floor(rng()*xs.length)],a=pick(level==='basis'?[-1,1]:[-4,4]),h=pick([-3,-2,-1,0,1,2,3])/(level==='basis'?1:2),v=pick([-3,-2,-1,0,1,2,3]),n=pick([-2,-1,0,1,2,3,4]);
 const b=-2*a*h,c=a*h*h+v,k=v+a*n,coef={a,b,c},info=G.analyze(coef,k),roots=E.quadraticRoots(a,b,c-k);
 const hx=g([Math.round(h*2),2]);
 const count=stage('voorspellen','Snijpunten voorspellen','Bekijk de grafiek en de lijn y = '+g(k)+'. Voorspel het aantal snijpunten. De gemarkeerde punten verschijnen pas na jouw correcte voorspelling.',['Aantal snijpunten'],[String(info.count)],['Vergelijk de lijn met het laagste of hoogste punt van de parabool.','De parabool opent '+info.direction+'. De top ligt op hoogte '+g(v)+'.','Bij een lijn door de top is er één snijpunt. Aan de open kant zijn er twee; aan de andere kant geen.'],values=>values[0]===''?result(false,'Kies 0, 1 of 2.',false):result(values[0]===String(info.count),values[0]===String(info.count)?'Je voorspelling klopt. Voor deze lijn is Dₖ = b² − 4a(c − k) = '+g(info.exact.D)+'.':'Vergelijk de lijnhoogte opnieuw met de top en de openingsrichting.'),{options:{0:['0','1','2'].map(value=>({value,label:value}))}});
 let stages;
 if(type==='top')stages=[
  stage('top','Top bepalen','Bepaal beide coördinaten van de top. Gebruik zo nodig de tabel met grafiekwaarden of bereken de top. Geef exacte getallen of breuken.',['x van de top','y van de top'],[hx,g(v)],['Zoek de laagste of hoogste waarde; links en rechts daarvan is de parabool symmetrisch.','Gebruik x van de top = −b/(2a).','Vul die x-waarde in de functie in om de y-waarde te bepalen.'],values=>{try{values.forEach(s=>E.parse(s));const correct=E.equivalent(values[0],hx)&&E.equivalent(values[1],String(v));return result(correct,correct?'De coördinaten van de top kloppen.':'Controleer de x- én y-coördinaat van de top.');}catch(e){return result(false,e.message,false);}}),
  stage('symmetrie','Symmetrie en openingsrichting','Geef de x-waarde van de symmetrieas en de openingsrichting. De symmetrieas gaat door de top.',['Symmetrieas x =','Openingsrichting'],[hx,info.direction],['De symmetrieas deelt de parabool in twee spiegelbeelden.','De as gaat door de top, dus gebruik diens x-coördinaat.','Bij a > 0 opent de parabool omhoog; bij a < 0 omlaag.'],values=>{if(!values[1])return result(false,'Kies de openingsrichting.',false,1);try{E.parse(values[0]);const correct=E.equivalent(values[0],hx)&&values[1]===info.direction;return result(correct,correct?'Symmetrieas en openingsrichting kloppen.':'Controleer de x-waarde van de top en het teken van a.');}catch(e){return result(false,e.message,false);}}, {options:{1:['omhoog','omlaag'].map(value=>({value,label:value}))}})
 ];
 else if(type==='verband')stages=[count,
  stage('vergelijking','Van grafiek naar vergelijking','Schrijf de vergelijking waarmee je de x-coördinaten van de snijpunten met y = '+g(k)+' exact vindt. Een grafische aflezing is een schatting.',['Vergelijking'],[F.vergelijking(F.veelterm(a,b,c),g(k))],['In een snijpunt zijn de y-waarden gelijk.','Stel de functie gelijk aan de hoogte '+g(k)+'.','Je mag ook k naar links brengen, zodat rechts 0 staat. Verander beide kanten gelijk.'],values=>T.modelEquation(values[0],{a,b,c:c-k})),
  stage('oplossingen','Exact oplossen en vergelijken','Los de vergelijking algebraïsch op en geef de exacte x-waarden. Vul elke verschillende waarde één keer in. Typ geen als er geen reële oplossingen zijn. Vergelijk daarna met de grafiek.',['Eerste x-waarde','Tweede x-waarde'],[roots[0]||'geen',roots[1]||''],['Kies een passende algebraïsche aanpak.','De discriminant bij y = '+g(k)+' is '+g(info.exact.D)+'.','Bewaar de wortel exact. De coördinaten die je in de grafiek ziet, zijn benaderingen.'],values=>T.exactSet(values,roots))
 ];else stages=[count];
 return {kind:'grafiek-'+type,type,level,a,b,c,k,h,v,n,roots,question:G.formula(coef)+'; horizontale lijn y = '+g(k),stages,graph:{curves:[{...coef,name:'P'}],level:k,revealAfter:0}};
}
const api=Object.freeze({create});if(node)module.exports=api;root.KwadratischeGrafiekTaken=api;
})(globalThis);
