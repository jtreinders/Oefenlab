import {values} from './lesbouw.js';

const fmt=(n,d=2)=>Number.isFinite(n)?n.toLocaleString('nl-NL',{maximumFractionDigits:d}):'—';
const escape = text=>String(text).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]);
export const readMetric=(metric,result)=>metric.read?metric.read(result):result[metric.key];

export function makeQuestion(module,level,index,seed,calculation) {
  const offset=(index+seed)%3;
  const reorder=(options)=>options.map((_,i)=>options[(i+offset)%3]);
  if(index===0) {
    const [prompt,correct,...rest]=module.quiz;
    return {options:reorder([correct,rest[0],rest[1]]),answer:(3-offset)%3,prompt,
      context:module.steps[0][0]+'. Denk aan het principe uit de uitleg.',
      hint:module.steps[0][1],feedback:rest[2]};
  }
  if(calculation&&level>0&&(index===2||index===4)) {
    const [context,prompt,answer,unit,hint]=calculation(1+(seed+index)%7);
    return {context:context+' Rond af op één decimaal.',prompt,answer,unit,tolerance:.051,hint,
      feedback:`De berekening geeft ${fmt(answer,1)} ${unit}. ${hint}`};
  }
  const base=values(module.inputs);
  const fields=module.inputs.filter(f=>!f.values);
  const field=fields[(seed+index-1)%fields.length];
  const a=field.min+(field.max-field.min)*.28;
  const b=field.min+(field.max-field.min)*(.60+.03*(seed%4));
  const snap=value=>Number((field.min+Math.round((value-field.min)/field.step)*field.step).toFixed(5));
  const pa={...base,[field.id]:snap(a)}, pb={...base,[field.id]:snap(b)};
  const calc=p=>module.model(p,module.initial?.(p));
  const ra=calc(pa),rb=calc(pb);
  const candidates=module.metrics.filter(m=>{
    const a=readMetric(m,ra),b=readMetric(m,rb);
    return Number.isFinite(a)&&Number.isFinite(b)&&Math.abs(b-a)>=.502*10**-m.digits;
  });
  const metric=candidates[(seed+index)%candidates.length]??module.metrics.find(m=>Number.isFinite(readMetric(m,rb)));
  const from=readMetric(metric,ra),to=readMetric(metric,rb);
  const settingsA=`${field.name} is ${fmt(pa[field.id],3)} ${field.unit}`.trim();
  const settingsB=`${fmt(pb[field.id],3)} ${field.unit}`.trim();
  const metricName=metric.name.toLowerCase();
  if(level===0) {
    const difference=to-from;
    const answerIndex=Math.abs(difference)<.502*10**-metric.digits?2:difference>0?0:1;
    return {context:`Begin bij de startinstellingen van deze proef. ${settingsA}. Verander de instelling naar ${settingsB}.`,
      prompt:`Wat gebeurt er met ${metricName} in het model?`, options:reorder(['Stijgt','Daalt','Blijft ongeveer gelijk']),
      answer:(answerIndex+3-offset)%3, hint:`Vergelijk twee metingen van ${metricName} in Vrij proberen. Zet de andere instellingen op hun startwaarde.`,
      feedback:`De meetwaarde gaat van ${fmt(from,metric.digits)} naar ${fmt(to,metric.digits)} ${metric.unit}.`};
  }
  const decimals=Math.max(1,metric.digits);
  const difference=level===2;
  const answer=difference?to-from:to;
  return {context:`Begin bij de startinstellingen van deze proef. ${settingsA}. Verander de instelling naar ${settingsB}. Rond af op ${decimals} ${decimals===1?'decimaal':'decimalen'}.`,
    prompt:difference?`Bereken de verandering van ${metricName} met meting B min meting A.`:`Bepaal ${metricName} bij de tweede instelling.`,
    unit:metric.unit, answer, tolerance:.51*10**-decimals+(difference?.51*10**-metric.digits:0),
    hint:difference?`Lees beide waarden af in Vrij proberen. Trek ${fmt(from,metric.digits)} ${metric.unit} af van de tweede meetwaarde.`:`Lees ${metricName} bij ${settingsB} af in Vrij proberen. Bekijk de modelrelatie bij Voor de docent.`,
    feedback:difference?`${fmt(to,decimals)} − ${fmt(from,decimals)} = ${fmt(answer,decimals)} ${metric.unit}.`:
      `De meetwaarde is ${fmt(answer,decimals)} ${metric.unit}.`};
}

const colors=['#14668e','#963b24','#534076'];
export function plot(g,p,s,history) {
  const points=g.history?history.map(e=>({x:e.time,p:e.p,s:e.s})):
    (g.points??Array.from({length:41},(_,i)=>g.min+(g.max-g.min)*i/40)).map(x=>({
      x, p:g.key?{...p,[g.key]:x}:p, s:g.xValue?{...s,depth:x}:s
    }));
  const rows=g.trajectory?.(p)??points.map(point=>[point.x,...g.lines.map(l=>l.read(point.p,point.s,point.x))]);
  const ys=rows.flatMap(row=>row.slice(1)).filter(Number.isFinite);
  const axisMin=Math.min(0,...ys), axisMax=Math.max(axisMin+1,...ys);
  const xs=rows.map(row=>row[0]);
  const min=xs.length?Math.min(...xs):0;
  const max=xs.length?Math.max(min+(g.trajectory?.01:1),...xs):1;
  const x=value=>83+516*(value-min)/(max-min),y=value=>260-175*(value-axisMin)/(axisMax-axisMin);
  const units=g.lines[0].unit;
  let drawing=`<rect width="640" height="360" fill="#f3f8fc"/><text x="83" y="61">${escape(units||'Coëfficiënt')}</text>`;
  for(let i=0;i<6;i++) {
    const xValue=min+(max-min)*i/5,yValue=axisMin+(axisMax-axisMin)*i/5;
    drawing+=`<path d="M83 ${y(yValue)}H599M${x(xValue)} 85V260" stroke="#c1d4e4" fill="none"/>
      <text x="74" y="${y(yValue)+5}" text-anchor="end">${fmt(yValue,1)}</text>
      <text x="${x(xValue)}" y="283" text-anchor="middle">${fmt(xValue,1)}</text>`;
  }
  drawing+=`<path d="M83 85V260H599" fill="none" stroke="#26475e" stroke-width="2"/>
    <text x="599" y="311" text-anchor="end">${escape(g.x)}${g.unit?' ('+escape(g.unit)+')':''}</text>`;
  const current=g.key?p[g.key]:g.xValue?.(p,s);
  g.lines.forEach((l,i)=>{
    const start=83+i*(516/g.lines.length);
    let path='', move=true;
    for(const row of rows) {
      const value=row[i+1];
      if(!Number.isFinite(value)) {move=true;continue;}
      path+=`${move?'M':'L'}${x(row[0]).toFixed(2)} ${y(value).toFixed(2)}`;
      move=false;
    }
    const dash=i?'stroke-dasharray="'+(i===1?'9 5':'3 5')+'"':'';
    drawing+=`<path d="${path}" fill="none" stroke="${colors[i]}" stroke-width="3" ${dash}/>
      <path d="M${start} 28h23" stroke="${colors[i]}" stroke-width="3" ${dash}/>
      <text x="${start+30}" y="33">${escape(l.name.length>43?l.name.slice(0,40)+'…':l.name)}</text>`;
    if(g.points||g.trajectory) drawing+=rows.slice(0,g.trajectory?-1:rows.length).map((row,index)=>
      `<circle cx="${x(row[0])}" cy="${y(row[i+1])}" r="4" fill="${colors[i]}"/>`+
      (g.trajectory?`<text x="${x(row[0])+7}" y="${y(row[i+1])-6}">${index+1}</text>`:'')).join('');
    else if(Number.isFinite(current)&&current>=min&&current<=max) {
      const value=l.read(p,s,current);
      if(Number.isFinite(value)) drawing+=`<circle cx="${x(current)}" cy="${y(value)}" r="6" fill="#fff" stroke="${colors[i]}" stroke-width="2.6"/>`;
    }
  });
  const table=`<table><thead><tr><th scope="col">${escape(g.x)} ${escape(g.unit)}</th>${g.lines.map(l=>`<th scope="col">${escape(l.name)} ${escape(l.unit)}</th>`).join('')}</tr></thead>
    <tbody>${rows.filter((_,i)=>i===rows.length-1||i%Math.max(1,Math.floor(rows.length/12))===0).map(row=>`<tr>${row.map(v=>`<td>${fmt(v,3)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  return {drawing,table};
}
