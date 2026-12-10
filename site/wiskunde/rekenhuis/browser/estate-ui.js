// Gegenereerd door bronnen/rekenhuis/bouw-browser.py; wijzig de .mjs-bron.
import {outdoorProjects,projectType,estateRules,areaTypes} from './estate-config.js';
import {planParcel,buyParcel,advanceProject} from './estate.js';
import {product} from './config.js';
import {isGarage,isGarageCar,parkingCar,parkingGarage,garageCutaway,stageCar,parkCar,exitCar} from './parkeren.js';
const $=id=>document.getElementById(id);
export function bindEstateUI({getState,getSelected,transact,tell,location,selectZone,clear,planProject,selectExisting}){
 let parcelId=crypto.randomUUID(),bought=false;
 const options=(el,list,value)=>{el.replaceChildren(...list.map(([id,name])=>{const o=document.createElement('option');o.value=id;o.textContent=name;return o;}));if(value)el.value=value;};
 // Garagebediening is onderdeel van Landgoed inrichten, niet van winkel of beginscherm.
 const parking=document.createElement('details');parking.id='parking-tools';parking.hidden=true;
 parking.innerHTML=`<summary>Garage &amp; parkeren</summary>
 <p>Plaats een garage en kies een eigen auto. Per garage past er één. Parkeren en uitrijden kosten geen munten.</p>
 <label for="parking-garage">Garage<select id="parking-garage"></select></label>
 <label for="parking-car">Auto<select id="parking-car"></select></label>
 <p id="parking-status">Er staat nog geen auto in deze garage.</p>
 <div class="ol-row"><button type="button" class="ol-btn-ghost" id="parking-stage" data-focus="parking-stage">Zet klaar op oprit</button>
 <button type="button" class="ol-btn" id="parking-enter" data-focus="parking-enter">Parkeer in garage</button>
 <button type="button" class="ol-btn" id="parking-exit" data-focus="parking-exit">Rijd naar buiten</button>
 <button type="button" class="ol-btn-ghost" id="parking-see" aria-pressed="false" aria-controls="parking-image">Kijk in garage</button></div>
 <img id="parking-image" width="288" style="max-width:100%;height:auto" alt="" loading="lazy" hidden>`;
 $('estate-tools').append(parking);
 let openCutaway=false,lastSelected=null;
 const currentGarage=()=>$('parking-garage').value,currentCar=()=>$('parking-car').value;
 const garageAction=(key,fn,msg)=>$(key).onclick=async()=>{
  const g=currentGarage(),c=currentCar(),tx=await transact(s=>fn(s,g,c));
  if(tx.ok)tell(msg);
 };
 garageAction('parking-stage',stageCar,'De auto staat klaar op de oprit.');
 garageAction('parking-enter',parkCar,'Je auto staat in de garage. De oprit is nu vrij.');
 garageAction('parking-exit',exitCar,'Je auto staat weer buiten op de oprit.');
 $('parking-garage').onchange=()=>{openCutaway=false;render();};
 $('parking-car').onchange=()=>render();
 $('parking-see').onclick=()=>{openCutaway=!openCutaway;render();};
 function renderParking(s,visible,selected){
  const garages=s.inventory.filter(i=>isGarage(i)&&i.placement?.roomId==='outdoors');
  const cars=s.inventory.filter(isGarageCar);
  parking.hidden=!visible||!garages.length;
  if(parking.hidden){openCutaway=false;return;}
  const oldG=currentGarage(),oldC=currentCar();
  const nextG=selected?.id!==lastSelected&&garages.some(g=>g.id===selected?.id)?selected.id:
   garages.some(g=>g.id===oldG)?oldG:garages[0].id;
  if(nextG!==oldG)openCutaway=false;
  const parked=parkingCar(s,nextG);
  const nextC=selected?.id!==lastSelected&&cars.some(c=>c.id===selected?.id)?selected.id:
   cars.some(c=>c.id===oldC)?oldC:parked??cars[0]?.id;
  lastSelected=selected?.id??null;
  options($('parking-garage'),garages.map((g,i)=>[g.id,`${product(g.catalogId).name} ${i+1}${parkingCar(s,g.id)?' · bezet':' · vrij'}`]),nextG);
  options($('parking-car'),cars.length?cars.map(c=>[c.id,product(c.catalogId).name+(parkingGarage(s,c.id)?' · geparkeerd':'')]):[['','Je hebt nog geen auto']],nextC);
  const inGarage=nextC&&!!parkingGarage(s,nextC);
  $('parking-stage').disabled=!nextC||inGarage||!!parked;
  $('parking-enter').disabled=!nextC||inGarage||!!parked;
  $('parking-exit').disabled=!parked;
  $('parking-see').hidden=!parked;
  const pcar=cars.find(c=>c.id===parked), image=$('parking-image');
  $('parking-status').textContent=pcar?product(pcar.catalogId).name+' staat in deze garage. Rijd eerst uit om de garage te verplaatsen of op te bergen.':cars.length?'Garage vrij. Zet een auto recht op de oprit en parkeer.':'Garage vrij. Een auto kun je kopen in de landgoedwinkel.';
  const src=pcar&&openCutaway?garageCutaway(pcar):null;
  image.hidden=!src;
  $('parking-see').setAttribute('aria-pressed',String(!!src));
  $('parking-see').textContent=src?'Garageblik sluiten':'Kijk in garage';
  if(src){image.src=src;image.alt='Opengewerkte garage met '+product(pcar.catalogId).name+'; vast aanzicht.';}
  else{image.removeAttribute('src');image.alt='';}
 }
 options($('project-type'),outdoorProjects.map(p=>[p.id,`${p.name} · totaal ${p.price.toLocaleString('nl-NL')} munten`]),outdoorProjects[0].id);
 $('view-house').onclick=()=>location('house');$('view-estate').onclick=()=>location('estate');
 $('estate-zone').onchange=()=>selectZone($('estate-zone').value);
 $('estate-focus').onclick=()=>{clear();transact(s=>{s.design.estate.focus=s.design.estate.focus==='all'?'zone':'all';s.design.estate.camera={x:0,y:0,zoom:1};});};
 const reset=()=>{parcelId=crypto.randomUUID();bought=false;openCutaway=false;lastSelected=null;parking.open=false;render();};
 for(const id of ['parcel-anchor','parcel-direction','parcel-kind'])$(id).onchange=reset;$('new-parcel-plan').onclick=reset;
 $('parcel-form').onsubmit=async e=>{e.preventDefault();if(bought)return;const request={id:parcelId,anchorId:$('parcel-anchor').value,direction:$('parcel-direction').value,kind:$('parcel-kind').value};const tx=await transact(s=>buyParcel(s,request));if(tx.ok){bought=true;selectZone(tx.result);render();tell('Buitenkavel gekocht voor '+estateRules.parcelPrice.toLocaleString('nl-NL')+' munten. De uitbreiding sluit aan op je perceel.');}};
 $('project-plan').onclick=()=>planProject($('project-type').value);
 $('project-owned').onchange=async()=>{const s=getState(),p=s.estate.projects.find(p=>p.id===$('project-owned').value);if(!p)return;const z=s.estate.parcels.find(z=>p.placement.x>=z.x&&p.placement.x<z.x+z.width&&p.placement.y>=z.y&&p.placement.y<z.y+z.depth);if(z&&(await selectZone(z.id))?.ok)selectExisting('project:'+p.id);};
 $('project-advance').onclick=async()=>{const i=getSelected();if(!i?.projectId||i.draft)return;const phase=i.phase+1;const tx=await transact(s=>advanceProject(s,i.projectId,phase,i.projectId+':'+phase));if(tx.ok)tell('Bouwfase afgerond. De volgende stap is zichtbaar in het landgoed.');};
 function render(){const s=getState(),outside=s.design.mode==='own'&&s.design.estate.view==='estate',e=s.design.estate,zone=s.estate.parcels.find(p=>p.id===e.zoneId),i=getSelected();$('estate-tools').hidden=!outside;$('location-switch').hidden=s.design.mode!=='own';for(const [id,on]of [['view-house',!outside],['view-estate',outside]])$(id).setAttribute('aria-pressed',String(on));
  renderParking(s,outside,i);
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
