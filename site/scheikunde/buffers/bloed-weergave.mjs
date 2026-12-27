// Buffer in je bloed: tabbladen, grafiekkeuze en het beeld bij Oefenen en Uitleg.
import {leesStand,zetStand} from './bloed-grafieken.mjs';
import {koppelBeeld} from './bloed-oefen-ui.mjs';
import {maakWerkvormen} from './werkvorm.mjs';
import {maakStapper} from './stapper.mjs';
import {STAPPEN} from './bloed-uitleg.mjs';
import {HULP} from './bloed-uitleghulp.mjs';
const $=id=>document.getElementById(id);
const rustig=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
const vrij=()=>(document.body.dataset.werkvorm||'proberen')==='proberen';
const gekozen=()=>document.querySelector('[data-grafiek][aria-pressed="true"]').dataset.grafiek;
function kies(g){
  document.querySelectorAll('[data-grafiek]').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.grafiek===g)));
  document.querySelectorAll('[data-grafiekpaneel]').forEach(p=>p.hidden=p.dataset.grafiekpaneel!==g);
  if(vrij())try{localStorage.setItem('buffers_bloed_grafiek',g);}catch(e){}
}
document.querySelectorAll('[data-grafiek]').forEach(b=>b.addEventListener('click',()=>kies(b.dataset.grafiek)));
// zuurstofregelaars tonen vanzelf de zuurstofgrafiek
for(const id of ['pO2','hbPh'])$(id)?.addEventListener('input',()=>kies('hb'));
$('co2')?.addEventListener('input',()=>{if(!document.querySelector('[data-grafiek="conc"][aria-pressed="true"]'))kies('ph');});
try{const g=localStorage.getItem('buffers_bloed_grafiek');if(['ph','conc','hb'].includes(g))kies(g);}catch(e){}

/* g = grafiek; co2/pO2/hbPh = beginstand; naar (CO₂) of naarPh (pH × 100) = daarheen bewegen */
let klok=null;
const stop=()=>clearInterval(klok);
function toonBeeld({g,co2=0,pO2=80,hbPh=740,naar,naarPh,hb=false}){
  stop();kies(g);$('hb-figuur').hidden=!hb;zetStand({co2,pO2,hbPh});
  const id=naar!==undefined?'co2':naarPh!==undefined?'hbPh':null;if(!id)return;
  const doel=naar??naarPh,van=id==='co2'?co2:hbPh;
  if(rustig()){zetStand({[id]:doel});return;}
  let k=0;klok=setInterval(()=>{k++;if(k<=10)return;const f=Math.min(1,(k-10)/20);zetStand({[id]:van+(doel-van)*f});if(f>=1)stop();},100);
}
const oefenBeeld=koppelBeeld(toonBeeld);
let eigen=null;
const uitleg=maakStapper({stappen:STAPPEN,hulp:HULP,zichtbaar:()=>werk.nu()==='uitleg',beeld:s=>{if(werk.nu()==='uitleg')toonBeeld(s);}});
const werk=maakWerkvormen((nieuw,oud)=>{
  stop();if(nieuw!=='uitleg')uitleg.stop();
  if(oud==='proberen'||oud===null)eigen={stand:leesStand(),g:gekozen()};
  if(nieuw==='uitleg')uitleg.toon();else if(nieuw==='oefenen')oefenBeeld();
  else if(oud){$('hb-figuur').hidden=true;zetStand(eigen.stand);kies(eigen.g);}
});
if(uitleg.hervat())werk.kies('uitleg');else werk.begin();
