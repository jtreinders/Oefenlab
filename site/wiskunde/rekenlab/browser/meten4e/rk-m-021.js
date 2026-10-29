// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
import {R,div,mul,show,numericTask,withEvidence,choiceTask,pick} from './gemeenschappelijk.js';
export const structures=['eenheden','uurgrens','middernacht'];
export const meta={id:'rk.m.021',label:'Tijdseenheden en tijdsduur',variants:['omzetten-en-duur','terugrekenen-en-eindtijd'],tiers:['kwartieren en hele uren','vijfminutenstappen','losse minuten','seconden en langere duur','decimale uren en gemengde tijd'],priorKnowledge:['kloktijd in 24-uursnotatie','optellen en aftrekken','1 uur = 60 minuten']};
export const clock=n=>`${String(Math.floor((n%1440)/60)).padStart(2,'0')}:${String(n%60).padStart(2,'0')}`;
export function make(t,v,r,c,s,options={}){
 if(s==='eenheden'){
  const pairs=t<4?[['uur','min'],['min','uur']]:t===4?[['min','s'],['s','min']]:[['uur','s'],['s','uur']], [from,to]=pairs[v==='omzetten-en-duur'?0:1],units={s:1,min:60,uur:3600};
  const a=R(r(1,12)*(from==='s'?60:1),t===5&&from==='uur'?4:1),value=div(mul(a,R(units[from])),R(units[to]));
  const prompt=`Reken ${show(a)} ${from} om naar ${to}.`;
  return withEvidence(numericTask({prompt,value,unit:to,variant:v,r,code:'tijd',hints:['Tijd heeft geen stappen van 10. Gebruik 60 seconden per minuut en 60 minuten per uur.',`Gebruik deze relatie: 1 ${from} = ${show(div(R(units[from]),R(units[to])))} ${to}.`,`Pas die relatie toe: ${show(value)} ${to}.`],explanation:`${show(a)} ${from} = ${show(value)} ${to}. Tijdseenheden werken met factoren 60 en 3600.`,wrong:[mul(a,R(100)),div(a,R(100))]}),{kind:'conversion',from,to,first:a,second:null,fromScale:R(units[from]),toScale:R(units[to]),operation:'omzetten'},options);
 }
 const step=t===1?15:t===2?5:1,minute=r(1,Math.floor(59/step))*step,start=(s==='middernacht'?23:r(7,18))*60+minute;
 const duration=s==='middernacht'?60-minute+r(1,t>=4?180:59):60-minute+r(1,t>=4?180:59),end=start+duration;
 const day=end>=1440?'de volgende dag':'dezelfde dag';
 const hints=['Teken een tijdlijn en splits bij het hele uur. Een uur heeft 60 minuten.',s==='middernacht'?`Van ${clock(start)} tot 00:00 duurt ${1440-start} minuten. Tel daarna verder op de volgende dag.`:`Van ${clock(start)} tot het volgende hele uur duurt ${60-minute} minuten.`,`De duur is ${duration} minuten en de eindtijd is ${clock(end)} op ${day}.`];
 const finish=q=>withEvidence(q,{kind:'clock',start,duration,end,boundary:s},options);
 if(v==='terugrekenen-en-eindtijd')return finish(choiceTask(`Start: ${clock(start)}. Duur: ${duration} min. Welke kloktijd is de eindtijd op ${day}?`,clock(end),[clock(end+60),clock(end+1380)],r,hints,`Tel ${duration} minuten op bij ${clock(start)}. Dat geeft ${clock(end)} op ${day}.`,'tijd'));
 return finish(numericTask({prompt:`Start: ${clock(start)}. Einde: ${clock(end)} op ${day}. Hoeveel min duurt dit?`,value:R(duration),unit:'min',variant:v,r,hints,explanation:`Splits bij ${s==='middernacht'?'00:00':'het volgende hele uur'} en tel de tijdsdelen op: ${duration} min.`,code:'tijd',wrong:[R(duration+40),R(Math.abs(duration-40))]}));
}
