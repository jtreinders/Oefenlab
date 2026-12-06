import {load} from './browser/storage.js';
import {renderEstate} from './browser/estate-renderer.js';
import {renderHouse} from './browser/house-renderer.js';
import {applyTreeQuality} from './browser/tree-quality.js';
let storage;try{storage=localStorage;}catch{}
const s=structuredClone(load(storage).state),get=id=>document.getElementById(id);
const svg=get('kaart'),buttons=[...document.querySelectorAll('[data-area]')],camera={x:0,y:0,zoom:1};
const labels={
 all:['Jouw huis, tuin en sport','Kies een gebied om dichterbij te kijken.'],
 house:['Mijn huis','Bekijk je kamers per verdieping. Bouwen en meubels verplaatsen kan bij Inrichten.'],
 garden:['Mijn tuin','Bekijk je eigen tuin en de spullen op je kavel.'],
 sports:['Mijn sportkavel','Bekijk de projecten die je hebt gebouwd.']
};
const byKind=k=>s.estate.parcels.filter(p=>p.kind===k);
let current='all';
function choices(el,rows,selected){
 el.replaceChildren(...rows.map(p=>{const o=document.createElement('option');o.value=p.id;o.textContent=p.name;return o;}));
 if(rows.some(r=>r.id===selected))el.value=selected;
}
function show(k){
 current=k;
 for(const b of buttons)b.setAttribute('aria-pressed',String(b.dataset.area===k));
 const floors=s.world.floors,parcels=byKind(k==='sports'?'projects':'garden');
 const previousFloor=get('landgoed-verdieping').value,priorParcel=get('landgoed-kavel').value;
 choices(get('landgoed-verdieping'),floors,previousFloor||s.design.house.floorId);
 choices(get('landgoed-kavel'),parcels,priorParcel||s.design.estate.zoneId);
 get('landgoed-verdieping').parentElement.hidden=k!=='house'||floors.length<2;
 get('landgoed-kavel').parentElement.hidden=!['garden','sports'].includes(k)||parcels.length<2;
 get('kies-meer').hidden=get('landgoed-verdieping').parentElement.hidden&&get('landgoed-kavel').parentElement.hidden;
 s.design.estate.focus=k==='all'||!parcels.length?'all':'zone';
 s.design.estate.zoneId=get('landgoed-kavel').value||s.estate.parcels[0].id;
 if(k==='house'){const floorId=get('landgoed-verdieping').value;
  s.design.house={view:'house',floorId,roomId:s.world.rooms.find(r=>r.floorId===floorId).id};renderHouse(svg,s,camera);
 }else{
  renderEstate(svg,s,{camera,profile:'standard'});applyTreeQuality(svg,s,{allGardens:true});
 }
 for(const e of svg.querySelectorAll('[role=button]')){e.removeAttribute('tabindex');e.removeAttribute('role');}
 const outdoor=k==='garden'||k==='sports';
 get('area-title').textContent=labels[k][0];
 get('area-description').textContent=k==='sports'&&!parcels.length?'Je hebt nog geen sportkavel. Je kunt er een toevoegen bij Tuin inrichten.':labels[k][1];
 get('area-link').href=outdoor?'index.html?inrichten=tuin':'index.html?inrichten=huis';
 get('area-link').textContent=outdoor?'Tuin inrichten of uitbreiden':'Huis inrichten of uitbreiden';
}
get('saldo').textContent=s.coins+' munten';
for(const b of buttons)b.onclick=()=>show(b.dataset.area);
get('landgoed-verdieping').onchange=()=>show(current);get('landgoed-kavel').onchange=()=>show(current);
show('all');
