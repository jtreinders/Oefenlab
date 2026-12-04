// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
import {scaleStops} from './schaalgegevens.js';
// Alleen de zichtbare schaalgeometrie. Geen verwijzing naar antwoordmodel.
export function renderScale(host,scale,unit){
 const ns='http://www.w3.org/2000/svg',vertical=scale.orientation==='vertical';
 const svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox',vertical?'0 0 240 350':'0 0 400 160');svg.setAttribute('role','img');svg.setAttribute('aria-label',`Meetschaal in ${unit}. Pijl bij een streepje. Gebruik de labels en tel de intervallen.`);
 const draw=(name,attrs,text)=>{const el=document.createElementNS(ns,name);for(const [k,v]of Object.entries(attrs))el.setAttribute(k,v);if(text!==undefined)el.textContent=text;svg.append(el);};
 const start=scale.start===undefined?Number(scale.end.replace(',','.'))-scale.count*Number(scale.stap.replace(',','.')):Number(scale.start.replace(',','.')),end=Number(scale.end.replace(',','.'));
 for(let i=0;i<=scale.count;i++){
  const p=vertical?310-i*270/scale.count:30+i*340/scale.count,major=i%scale.labelEvery===0;
  draw('line',vertical?{x1:90,x2:major?125:110,y1:p,y2:p,stroke:'currentColor','stroke-width':2}:{x1:p,x2:p,y1:60,y2:major?95:80,stroke:'currentColor','stroke-width':2});
  if(major && (i!==0 || scale.start!==undefined))draw('text',vertical?{x:135,y:p+6,'font-size':19}:{x:p,y:125,'text-anchor':'middle','font-size':22},String(Math.round((start+(end-start)*i/scale.count)*1000)/1000).replace('.',','));
 }
 const p=vertical?310-scale.mark*270/scale.count:30+scale.mark*340/scale.count;
 draw('path',vertical?{d:`M 35 ${p} L 80 ${p} m -12 -7 l 12 7 -12 7`,stroke:'var(--vak)','stroke-width':4,fill:'none'}:{d:`M ${p} 15 L ${p} 52 m -7 -12 l 7 12 7 -12`,stroke:'var(--vak)','stroke-width':4,fill:'none'});
 host.replaceChildren(svg);
}

export function renderSequentialScale(host,scale,unit){
 const box=document.createElement('section'),heading=document.createElement('h3'),intro=document.createElement('p');
 heading.textContent='Schaal streep voor streep';
 intro.textContent=`Lees de streepjes van de laagste naar de hoogste waarde. Twee opeenvolgende regels zijn twee aangrenzende streepjes. Bepaal zelf de stap en de waarde bij de wijzer. Eenheid: ${unit}.`;
 const list=document.createElement('ul');list.setAttribute('aria-label','Schaalstreepjes van laag naar hoog');
 for(const stop of scaleStops(scale)){
  const row=document.createElement('li');
  row.textContent=`${stop.label===null?'Streepje zonder getallabel':`Streepje met label ${stop.label} ${unit}`}${stop.pointer?' — hier staat de wijzer':''}.`;
  list.append(row);
 }
 box.append(heading,intro,list);host.replaceChildren(box);
}
