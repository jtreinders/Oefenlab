import {load} from './browser/storage.js';
import {renderEstate} from './browser/estate-renderer.js';
import {renderHouse} from './browser/house-renderer.js';
import {applyTreeQuality} from './browser/tree-quality.js';
import {voorbeeldlandgoed} from './browser/voorbeeldlandgoed.js';
const isVoorbeeld=new URLSearchParams(location.search).has('voorbeeld');
let storage;try{if(!isVoorbeeld)storage=localStorage;}catch{}
const s=isVoorbeeld?voorbeeldlandgoed():structuredClone(load(storage).state),get=id=>document.getElementById(id);
let gevel=true,zonderDak=false;
const svg=get('kaart'),buttons=[...document.querySelectorAll('[data-area]')],camera={x:0,y:0,zoom:1};
const labels={
 all:['Jouw huis, tuin en sport','Kies een gebied om dichterbij te kijken.'],
 house:['Mijn huis','Bekijk je kamers per verdieping. Bouwen en meubels verplaatsen kan bij Inrichten.'],
 garden:['Mijn tuin','Bekijk je eigen tuin en de spullen op je kavel.'],
 sports:['Mijn sportkavel','Bekijk de projecten die je hebt gebouwd.']
};
const byKind=k=>s.estate.parcels.filter(p=>p.kind===k);
let current='all';
const stadium=s.estate.projects.some(p=>p.type==='sport-stand'&&p.phase===3);
if(isVoorbeeld){
 get('landgoed-titel').textContent='Voorbeeldlandgoed';
 get('landgoed-demo').textContent='Dit is een ontwerpvoorbeeld. Je eigen huis, aankopen en munten blijven ongewijzigd.';
 get('landgoed-voorbeeld').href='landgoed.html';
 get('landgoed-voorbeeld').textContent='← Naar mijn landgoed';
 document.title='Voorbeeldlandgoed · Rekenhuis | Oefenlab';
}
function choices(el,rows,selected){
 el.replaceChildren(...rows.map(p=>{const o=document.createElement('option');o.value=p.id;o.textContent=p.name;return o;}));
 if(rows.some(r=>r.id===selected))el.value=selected;
}
function show(k){
 current=k;
 const toontGevel=k==='all'||k==='garden';
 const toontTribune=stadium&&(k==='all'||k==='sports');
 get('landgoed-opties').hidden=!toontGevel&&!toontTribune;
 get('gevel-toggle').hidden=!toontGevel;
 get('dak-toggle').hidden=!toontTribune;
 get('gevel-toggle').setAttribute('aria-pressed',String(gevel));
 get('dak-toggle').setAttribute('aria-pressed',String(zonderDak));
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
  renderEstate(svg,s,{camera,profile:'standard',gevel:toontGevel&&gevel,zonderTribunedak:toontTribune&&zonderDak});
  applyTreeQuality(svg,s,{allGardens:true});
  // De vaste voorbeeldopstelling gebruikt dezelfde uitsnede als de goedgekeurde kleurproef.
  if(isVoorbeeld&&k==='all')svg.setAttribute('viewBox','-195 -235 2050 1125');
 }
 // De kaart is één afbeelding. De knoppen en keuzelijsten erboven bedienen het aanzicht.
 for(const e of svg.querySelectorAll('[role=button]')){
  for(const name of ['tabindex','role','aria-label','aria-pressed'])e.removeAttribute(name);
 }
 svg.querySelector('#scene')?.setAttribute('aria-hidden','true');
 const outdoor=k==='garden'||k==='sports';
 get('area-title').textContent=isVoorbeeld&&k==='all'?'Huis, zwembad en sport':labels[k][0];
 const description=isVoorbeeld&&k==='all'?'Het natuurstenen pad splitst bij de voordeur. Eén tak leidt naar het zwembad, de andere naar het veld en de tribune.':k==='sports'&&!parcels.length?'Je hebt nog geen sportkavel. Je kunt er een toevoegen bij Tuin inrichten.':labels[k][1];
 if(get('area-description').textContent!==description)get('area-description').textContent=description;
 get('area-link').href=outdoor?'index.html?inrichten=tuin':'index.html?inrichten=huis';
 get('area-link').textContent=outdoor?'Tuin inrichten of uitbreiden':'Huis inrichten of uitbreiden';
}
if(isVoorbeeld)get('saldo').hidden=true;else get('saldo').textContent=s.coins+' munten';
get('gevel-toggle').onclick=()=>{gevel=!gevel;show(current);};
get('dak-toggle').onclick=()=>{zonderDak=!zonderDak;show(current);};
for(const b of buttons)b.onclick=()=>show(b.dataset.area);
get('landgoed-verdieping').onchange=()=>show(current);get('landgoed-kavel').onchange=()=>show(current);
show('all');
