import {SCENARIOS, scenario} from './modeladapter.mjs';
import {LAGEN, WEERASSETS, assetVoorLaag, controleerAsset, controleerWeerasset} from './assets.mjs';
const $=s=>document.querySelector(s);
const ns='http://www.w3.org/2000/svg';
function svg(tag,attrs={},text=''){const e=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))e.setAttribute(k,v);e.textContent=text;return e;}
const actief=Object.fromEntries(LAGEN.map(l=>[l.id,l.id!=='processen']));
let gekozen=SCENARIOS[0].id;
for(const s of SCENARIOS){const b=document.createElement('button');b.type='button';b.textContent=s.naam;b.dataset.scenario=s.id;b.onclick=()=>{gekozen=s.id;render();};$('#scenarios').append(b);}
for(const l of LAGEN){
  const label=document.createElement('label'), c=document.createElement('input'), status=document.createElement('small');
  c.type='checkbox';c.checked=actief[l.id];c.dataset.laag=l.id;c.onchange=()=>{actief[l.id]=c.checked;render();};
  status.id='asset-'+l.id;label.append(c,' '+l.naam,status);$('#lagen').append(label);
}
function render(){
 const m=scenario(gekozen);
 document.querySelectorAll('[data-scenario]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.scenario===gekozen));
 const scene=$('#scene');scene.querySelectorAll('g').forEach(g=>g.remove());
 const x=p=>p.x/50*1600,y=p=>650-p.z*.16;
 for(const laag of LAGEN){
   const g=svg('g',{'data-layer':laag.id,'data-bron':laag.bron,visibility:actief[laag.id]?'visible':'hidden'});
   scene.append(g);
   const a=assetVoorLaag(laag.id,m), status=controleerAsset(a,laag,m);
   $('#asset-'+laag.id).textContent=laag.bron+' · '+(laag.id==='weer'?'losse wolk, regen en sneeuw op modelankers':laag.id==='processen'?'schematische tekstoverlay':status);
   if(status==='beschikbaar'){
     const img=svg('image',{href:a.src,width:1600,height:900,'aria-label':a.alt,'data-variant':a.berghoogte??'vast'});
     img.addEventListener('error',()=>{if(!img.isConnected)return;img.remove();$('#asset-'+laag.id).textContent=laag.bron+' · laden mislukt';},{once:true});g.append(img);
   }
   if(laag.id==='weer'){
     const weerbeeld=(type,p,dy)=>{
       const asset=WEERASSETS[type];
       if(!controleerWeerasset(asset))return null;
       const img=svg('image',{href:asset.src,x:x(p)-asset.width/2,y:y(p)-dy-asset.height,
         width:asset.width,height:asset.height,'aria-label':asset.alt,'data-weerasset':type});
       img.addEventListener('error',()=>{if(!img.isConnected)return;img.remove();$('#asset-weer').textContent='model · weerasset laden mislukt; modelmarkeringen blijven';},{once:true});
       g.append(img);return img;
     };
     // Alleen bestaande modelintervallen. Geen eigen regen- of wolkenberekening.
     const wolkpunten=m.punten.filter(p=>p.wolk);
     if(wolkpunten.length){
       const top=wolkpunten.reduce((a,b)=>a.z>b.z?a:b);
       g.append(svg('text',{x:x(top)-110,y:y(top)-80,class:'weerlabel','text-anchor':'end','data-condensatie':top.x},'condensatie'));
       weerbeeld('wolk',top,70);
     }
     m.punten.forEach(p=>{
       if(p.neerslag){
         const mark=svg('text',{x:x(p),y:y(p)-45,fill:'#267ca8','font-size':28,'data-neerslag':p.x,'data-soort':p.neerslag,visibility:'hidden'},p.neerslag==='sneeuw'?'×':'│');
         const img=weerbeeld(p.neerslag,p,30);
         if(img)img.addEventListener('error',()=>mark.setAttribute('visibility','visible'),{once:true});
         else mark.setAttribute('visibility','visible');
         g.append(mark);
       }
     });
   }
   if(laag.id==='processen')g.append(svg('text',{x:250,y:780,class:'weerlabel'},'Rivier → zee · infiltratie ↓ grondwater (schematisch)'));
 }
 const s=m.samenvatting, fmt=(n,d=2)=>n.toLocaleString('nl-NL',{maximumFractionDigits:d,minimumFractionDigits:d});
 $('#waarden').replaceChildren();
 const dl=document.createElement('dl');
 for(const [naam,waarde] of [
   ['Berghoogte (modelinvoer)',m.invoer.berghoogte+' m'],['RV boven zee (modelinvoer)',m.invoer.rv+' %'],
   ['Temperatuur op de top (berekend)',fmt(s.tempTop)+' °C'],
   ['Wolkenbasis (berekend)',s.wolkenbasis===null?'Geen condensatie':fmt(s.wolkenbasis,0)+' m'],
   ['Neerslag totaal (berekend)',fmt(s.regenTotaal,4)+' g/kg lucht'],
   ['Temperatuur aan het einde (berekend)',fmt(s.tempEind)+' °C']]){
   const dt=document.createElement('dt'),dd=document.createElement('dd');dt.textContent=naam;dd.textContent=waarde;dl.append(dt,dd);
 }
 $('#waarden').append(dl);
 const chart=$('#profiel');chart.replaceChildren(svg('path',{d:'M0 10V310H1000',fill:'none',stroke:'#777'}));
 chart.append(svg('polyline',{points:m.profiel.map(p=>p.x/50*1000+','+(310-p.h*.1)).join(' '),fill:'none',stroke:'#17383b','stroke-width':3}));
 $('#invoer').textContent=JSON.stringify(m.invoer,null,2);
 $('#beperkingen').replaceChildren(...m.beperkingen.map(t=>{const li=document.createElement('li');li.textContent=t;return li;}));
 window.weerlabDemo={model:m,lagen:{...actief},scenario:gekozen};focusgebied();
}
function focusgebied(){
 const smal=matchMedia('(max-width:600px)').matches;
 const boxes={kust:'0 60 650 812.5',dal:'300 60 650 812.5',berg:'520 0 650 812.5',bodem:'450 87.5 650 812.5'};
 $('#scene').setAttribute('viewBox',smal?boxes[$('#focus').value]:'0 0 1600 900');
}
$('#focus').addEventListener('change',focusgebied);window.addEventListener('resize',focusgebied);render();
