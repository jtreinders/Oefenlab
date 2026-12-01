// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
import {kandidaat,getal} from '../../opgaven4s/a/opgave.js';
import {grafiek,heuvels,punten} from './grafiek.js';

export const grafiekAflezen = kandidaat('rk.b.011',['y-aflezen','uiterste-waarde'],(tier,variant,trek)=>{
 const reeks=punten(heuvels(tier,trek),tier,trek);
 const aflezen=variant==='y-aflezen';
 const start=trek(0,reeks.length-3),einde=trek(start+2,reeks.length-1);
 const punt=reeks[trek(0,reeks.length-1)];
 const minimum=trek(0,1)===1;
 const naam=minimum?'kleinste':'grootste';
 const ys=reeks.slice(start,einde+1).map(p=>p.y);
 const waarde=aflezen?punt.y:minimum?Math.min(...ys):Math.max(...ys);
 const feedback=aflezen?'Ga vanaf de gegeven x omhoog of omlaag tot de lijn. Lees daarna de hoogte af.'
  :`Bekijk alleen het genoemde deel van de grafiek. Zoek daar de ${naam} hoogte.`;
 return {
  prompt:aflezen?`Lees de grafiek af. Wat is y bij x = ${punt.x}?`
   :`Bekijk x = ${reeks[start].x} tot en met x = ${reeks[einde].x}. Wat is de ${naam} y-waarde in dit gebied?`,
  visual:grafiek(reeks),
  velden:[getal('waarde','y-waarde',feedback)],
  oplossingen:{waarde},signalen:[variant],
  hints:[feedback,'Lees het getal af bij de verticale as.'],
  uitleg:`De gezochte y-waarde is ${waarde}.`,
 };
});
