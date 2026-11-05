// Alleen de zichtbare schaalgeometrie. Geen verwijzing naar antwoordmodel.
export function renderScale(host,scale,unit){
 const ns='http://www.w3.org/2000/svg',vertical=scale.orientation==='vertical';
 const svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox',vertical?'0 0 240 350':'0 0 400 160');svg.setAttribute('role','img');svg.setAttribute('aria-label',`Meetschaal in ${unit}. Pijl bij een ongemarkeerd streepje. Gebruik de labels en tel de intervallen.`);
 const draw=(name,attrs,text)=>{const el=document.createElementNS(ns,name);for(const [k,v]of Object.entries(attrs))el.setAttribute(k,v);if(text!==undefined)el.textContent=text;svg.append(el);};
 const start=Number(scale.start.replace(',','.')),end=Number(scale.end.replace(',','.'));
 for(let i=0;i<=scale.count;i++){
  const p=vertical?310-i*270/scale.count:30+i*340/scale.count,major=i%scale.labelEvery===0;
  draw('line',vertical?{x1:90,x2:major?125:110,y1:p,y2:p,stroke:'currentColor','stroke-width':2}:{x1:p,x2:p,y1:60,y2:major?95:80,stroke:'currentColor','stroke-width':2});
  if(major)draw('text',vertical?{x:135,y:p+6,'font-size':19}:{x:p,y:125,'text-anchor':'middle','font-size':22},String(Math.round((start+(end-start)*i/scale.count)*1000)/1000).replace('.',','));
 }
 const p=vertical?310-scale.mark*270/scale.count:30+scale.mark*340/scale.count;
 draw('path',vertical?{d:`M 35 ${p} L 80 ${p} m -12 -7 l 12 7 -12 7`,stroke:'var(--vak)','stroke-width':4,fill:'none'}:{d:`M ${p} 15 L ${p} 52 m -7 -12 l 7 12 7 -12`,stroke:'var(--vak)','stroke-width':4,fill:'none'});
 host.replaceChildren(svg);
}
