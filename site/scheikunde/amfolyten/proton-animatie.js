// Didactische protonoverdracht: symbolisch een enkele reactie; geen moleculaire tijdschaal.
const SCENES={
 fosfaat:{acid:['H₂PO₄⁻','HPO₄²⁻'],base:['H₂PO₄⁻','H₃PO₄']},
 carbonaat:{acid:['HCO₃⁻','CO₃²⁻'],base:['HCO₃⁻','H₂CO₃']}
};
export function reactiestap(stelsel,rol){const s=SCENES[stelsel];if(!s||!s[rol])throw RangeError('Onbekend reactiepad');const [begin,eind]=s[rol];return {begin,eind,water:'H₂O',product:rol==='acid'?'H₃O⁺':'OH⁻',tekst:rol==='acid'?begin+' + H₂O ⇌ '+eind+' + H₃O⁺':begin+' + H₂O ⇌ '+eind+' + OH⁻'}}
const $=id=>document.getElementById(id);let frame=0,playing=false,raf=0,last=0;
const reduce=()=>window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
function update(){const s=reactiestap($('animStelsel').value,$('animRol').value);$('animReactie').textContent=s.tekst;
 const svg=$('animCanvas');svg.replaceChildren();const ns='http://www.w3.org/2000/svg';
 function el(tag,attrs,content){const x=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))x.setAttribute(k,v);if(content!==undefined)x.textContent=content;svg.append(x);return x}
 el('rect',{x:4,y:4,width:492,height:206,rx:12,fill:'#f3f1fc',stroke:'#ddd7f6'});
 const progress=frame/100, moved=Math.min(1,progress*1.65);
 const start=progress<.62;const left=start?s.begin:s.eind, right=start?'H₂O':s.product;
 const acid=$('animRol').value==='acid';const protonX=acid?140+225*moved:363-225*moved;
 const label=(x,y,t,color)=>{el('rect',{x:x-68,y:y-29,width:136,height:58,rx:20,fill:color});el('text',{x,y:y+6,'text-anchor':'middle','font-size':19,'font-weight':600,fill:'#fff'},t)};
 label(140,112,left,'#6d28d9');label(363,112,right,'#0e7490');
 if(start){el('circle',{cx:protonX,cy:66,r:15,fill:'#f59e0b',stroke:'#fff','stroke-width':3});
 el('text',{x:protonX,y:72,'text-anchor':'middle','font-size':15,'font-weight':700,fill:'#111827'},'H⁺');}
 el('text',{x:250,y:190,'text-anchor':'middle','font-size':13,fill:'#475569'},start?(acid?'Proton wordt overgedragen →':'← Proton wordt overgedragen'):'Producten van protonoverdracht');
 $('animUitleg').textContent=acid?'De amfolyt staat een proton af aan water. Het watermolecuul vormt H₃O⁺.':'De amfolyt neemt een proton op van water. Daardoor ontstaat OH⁻.';
}
function stop(){playing=false;cancelAnimationFrame(raf);$('animPlay').textContent='Speel af'}
function tick(t){if(!playing)return;if(reduce()){frame=100;update();stop();return}if(!last)last=t;if(t-last>35){frame=Math.min(100,frame+1);last=t;update();if(frame===100){stop();return}}raf=requestAnimationFrame(tick)}
if(typeof document!=='undefined'&&$('animCanvas')){
 for(const id of ['animStelsel','animRol'])$(id).addEventListener('change',()=>{stop();frame=0;update()});
 $('animPlay').addEventListener('click',()=>{if(playing){stop();return}if(reduce()){frame=100;update();return}if(frame>=100)frame=0;playing=true;last=0;$('animPlay').textContent='Pauzeer';raf=requestAnimationFrame(tick)});
 $('animReset').addEventListener('click',()=>{stop();frame=0;update()});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
 document.querySelectorAll('[data-tab]').forEach(tab=>tab.addEventListener('click',()=>{if(tab.dataset.tab!=='proberen')stop()}));update();
}
