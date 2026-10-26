// Gegenereerd door bronnen/rekenhuis/bouw-browser.py; wijzig de .mjs-bron.
import {outdoorProjects,projectType,estateRules,areaTypes} from './estate-config.js';
import {planParcel,buyParcel,advanceProject} from './estate.js';
const $=id=>document.getElementById(id);
export function bindEstateUI({getState,getSelected,transact,tell,location,selectZone,clear,planProject,selectExisting}){
 let parcelId=crypto.randomUUID(),bought=false;
 const options=(el,list,value)=>{el.replaceChildren(...list.map(([id,name])=>{const o=document.createElement('option');o.value=id;o.textContent=name;return o;}));if(value)el.value=value;};
 options($('project-type'),outdoorProjects.map(p=>[p.id,`${p.name} · totaal ${p.price.toLocaleString('nl-NL')} munten`]),outdoorProjects[0].id);
 $('view-house').onclick=()=>location('house');$('view-estate').onclick=()=>location('estate');
 $('estate-zone').onchange=()=>selectZone($('estate-zone').value);
 $('estate-focus').onclick=()=>{clear();transact(s=>{s.design.estate.focus=s.design.estate.focus==='all'?'zone':'all';s.design.estate.camera={x:0,y:0,zoom:1};});};
 const reset=()=>{parcelId=crypto.randomUUID();bought=false;render();};
 for(const id of ['parcel-anchor','parcel-direction','parcel-kind'])$(id).onchange=reset;$('new-parcel-plan').onclick=reset;
 $('parcel-form').onsubmit=async e=>{e.preventDefault();if(bought)return;const request={id:parcelId,anchorId:$('parcel-anchor').value,direction:$('parcel-direction').value,kind:$('parcel-kind').value};const tx=await transact(s=>buyParcel(s,request));if(tx.ok){bought=true;selectZone(tx.result);render();tell('Buitenkavel gekocht voor '+estateRules.parcelPrice.toLocaleString('nl-NL')+' munten. De uitbreiding sluit aan op je perceel.');}};
 $('project-plan').onclick=()=>planProject($('project-type').value);
 $('project-owned').onchange=()=>{const s=getState(),p=s.estate.projects.find(p=>p.id===$('project-owned').value);if(!p)return;const z=s.estate.parcels.find(z=>p.placement.x>=z.x&&p.placement.x<z.x+z.width&&p.placement.y>=z.y&&p.placement.y<z.y+z.depth);selectZone(z.id);selectExisting('project:'+p.id);};
 $('project-advance').onclick=async()=>{const i=getSelected();if(!i?.projectId||i.draft)return;const phase=i.phase+1;const tx=await transact(s=>advanceProject(s,i.projectId,phase,i.projectId+':'+phase));if(tx.ok)tell('Bouwfase afgerond. De volgende stap is zichtbaar in het landgoed.');};
 function render(){const s=getState(),outside=s.design.mode==='own'&&s.design.estate.view==='estate',e=s.design.estate,zone=s.estate.parcels.find(p=>p.id===e.zoneId),i=getSelected();$('estate-tools').hidden=!outside;$('location-switch').hidden=s.design.mode!=='own';for(const [id,on]of [['view-house',!outside],['view-estate',outside]])$(id).setAttribute('aria-pressed',String(on));
  options($('estate-zone'),s.estate.parcels.map(p=>[p.id,p.name+' · '+areaTypes[p.kind].name]),zone.id);const old=$('parcel-anchor').value;options($('parcel-anchor'),s.estate.parcels.map(p=>[p.id,p.name]),s.estate.parcels.some(p=>p.id===old)?old:zone.id);
  options($('project-owned'),[['','Kies een bestaand project'],...s.estate.projects.map(p=>[p.id,projectType(p.type).name+' · fase '+p.phase])],i?.projectId??'');
  $('estate-focus').textContent=e.focus==='all'?'Werk op gekozen kavel':'Complete perceel';$('estate-focus').setAttribute('aria-pressed',String(e.focus==='all'));
  if(outside){$('room-size').textContent=e.focus==='all'?s.estate.parcels.length+' buitenkavel(s)':'Werkzone · 24 × 24';$('tile-x').max=24;$('tile-y').max=24;}
  let issue='';if(!bought)try{planParcel(s,{id:parcelId,anchorId:$('parcel-anchor').value,direction:$('parcel-direction').value,kind:$('parcel-kind').value});}catch(err){issue=err.message;}
  $('parcel-info').textContent=bought?'✓ Dit kavelplan is uitgevoerd.':issue||`24 × 24 tegels · ${estateRules.parcelPrice.toLocaleString('nl-NL')} munten. Je huis en bestaande kavels blijven behouden.`;
  $('parcel-buy').disabled=bought||!!issue||s.coins<estateRules.parcelPrice;$('parcel-buy').textContent=bought?'Kavel gekocht':'Koop kavel · '+estateRules.parcelPrice.toLocaleString('nl-NL')+' munten';
  const spec=i&&projectType(i.catalogId);$('project-progress').hidden=!spec;$('project-advance').hidden=!spec||!!i.draft||i.phase>=spec.stages.length;
  if(spec){$('project-name').textContent=spec.name;$('project-steps').replaceChildren(...spec.stages.map((step,index)=>{const li=document.createElement('li');li.textContent=`${!i.draft&&i.phase>index?'✓ ':''}${step.name} · ${step.price.toLocaleString('nl-NL')} munten`;li.className=!i.draft&&i.phase>index?'step-complete':'';return li;}));const next=i.draft?spec.stages[0]:spec.stages[i.phase];$('project-status').textContent=i.draft?`Kies eerst een vrije plek op een sportkavel. Bij geldig plaatsen betaal je alleen de eerste fase: ${next.price} munten.`:next?`Afgerond: ${i.phase}/${spec.stages.length}. De volledige voetafdruk blijft gereserveerd.`:'✓ Dit project is volledig afgebouwd.';if(next){$('project-advance').textContent=`Volgende fase: ${next.name} · ${next.price.toLocaleString('nl-NL')} munten`;$('project-advance').disabled=s.coins<next.price;}}
 }
 return {render,reset};
}
