// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
import {kandidaat,getal} from '../../opgaven4s/a/opgave.js';
import {grafiek,heuvels,punten} from './grafiek.js';

export const verandering = kandidaat('rk.b.013',['verschil','per-eenheid'],(tier,variant,trek)=>{
 const reeks=punten(heuvels(tier,trek),tier,trek);
 const i=trek(0,reeks.length-2),j=trek(i+1,reeks.length-1);
 const [begin,eind]=[reeks[i],reeks[j]];
 const deltaY=eind.y-begin.y,deltaX=eind.x-begin.x;
 const perEenheid=variant==='per-eenheid';
 return {
  prompt:`Volg de grafiek van x = ${begin.x} tot x = ${eind.x}. Bereken de verandering van y met teken.${perEenheid?' Bereken ook de gemiddelde verandering van y per x-eenheid. Geef een exact getal. Een breuk mag.':''}`,
  visual:grafiek(reeks),
  velden:[
   getal('verschil','Verandering van y','Trek de beginwaarde af van de eindwaarde.'),
   ...(perEenheid?[getal('gemiddeld','Gemiddelde verandering per x-eenheid','Deel de verandering van y door de lengte van het interval op de x-as.')]:[]),
  ],
  oplossingen:{verschil:deltaY,...(perEenheid?{gemiddeld:`${deltaY}/${deltaX}`}:{})},
  signalen:[variant],
  hints:['Lees de y-waarde aan beide uiteinden af.',perEenheid
   ?'Gebruik zowel het verschil op de y-as als de lengte op de x-as.'
   :'Gebruik eindwaarde min beginwaarde. Let op het teken.'],
  uitleg:perEenheid?`De verandering van y is ${deltaY} over ${deltaX} x-eenheden.`
   :`De verandering is ${eind.y} − (${begin.y}) = ${deltaY}.`,
 };
});
