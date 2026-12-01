// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
import {kandidaat,getal} from '../../opgaven4s/a/opgave.js';

const nl=getal=>String(getal).replace('.',',');

export const formuleInvullen = kandidaat('rk.b.008',['lineair','kwadratisch'],(tier,variant,trek)=>{
 const kwadraat=variant==='kwadratisch';
 const x=trek(1,2+tier)*(tier>=3&&trek(0,1)?-1:1);
 const a=trek(1,2+tier)/(tier>=4?2:1);
 const b=trek(1,tier*3)*(tier>=3&&trek(0,1)?-1:1);
 const formule=`y = ${nl(a)} × x${kwadraat?'²':''} ${b<0?'−':'+'} ${Math.abs(b)}`;
 const waarde=a*(kwadraat?x*x:x)+b;
 const feedback=kwadraat?'Vervang x, bereken het kwadraat en vermenigvuldig daarna met de factor.'
  :'Vervang x en vermenigvuldig eerst. Verwerk daarna het laatste getal met zijn teken.';
 return {
  prompt:`Gebruik ${formule}. Wat is y bij x = ${x}?`,
  velden:[getal('waarde','Waarde van y',feedback)],oplossingen:{waarde},signalen:[variant],
  hints:[`Vul ${x<0?`(${x})`:x} in op de plaats van x.`,feedback],
  uitleg:`Na invullen en uitrekenen is y = ${nl(waarde)}.`,
 };
});
