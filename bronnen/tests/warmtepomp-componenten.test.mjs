import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {spawnSync} from 'node:child_process';
import {componentRoute,componentState,componentImage,componentLabel,COMPONENTEN} from '../../site/techniek/warmtepomplab/componenten.js';
import * as K from '../../site/techniek/warmtepomplab/kern.js';
const kinds=COMPONENTEN.map(c=>c.id);
const onSegment=(p,a,b)=>Math.abs((p.x-a[0])*(b[1]-a[1])-(p.y-a[1])*(b[0]-a[0]))<1e-6&&p.x>=Math.min(a[0],b[0])-1e-6&&p.x<=Math.max(a[0],b[0])+1e-6&&p.y>=Math.min(a[1],b[1])-1e-6&&p.y<=Math.max(a[1],b[1])+1e-6;
test('iedere afgebeelde koudemiddelstroom volgt een verbonden leiding, met juiste faseverandering',()=>{
 for(const kind of kinds)for(let t=0;t<=20;t+=.25){
 const s=componentState(kind,t);
 assert.ok(s.particles.every(p=>Number.isFinite(p.x)&&Number.isFinite(p.y)&&p.dampfractie>=0&&p.dampfractie<=1&&s.route.slice(1).some((b,i)=>onSegment(p,s.route[i],b))));
 const particles=[...s.particles].sort((a,b)=>a.f-b.f);
 if(kind==='condensor')assert.ok(particles.every((p,i)=>!i||p.dampfractie<=particles[i-1].dampfractie));
 if(kind==='verdamper')assert.ok(particles.every((p,i)=>!i||p.dampfractie>=particles[i-1].dampfractie));
 if(kind==='filterdroger')assert.ok(particles.every(p=>!p.damp&&p.dampfractie===0));
 if(kind==='expansieventiel')assert.ok(particles.every(p=>p.y<=171?p.dampfractie===0:p.dampfractie>0));
 }
 assert.ok(componentRoute('condensor')[0][0]>componentRoute('condensor').at(-1)[0]);
 assert.ok(componentRoute('verdamper')[0][0]<componentRoute('verdamper').at(-1)[0]);
});
test('doorsneden tonen modeldruk, fase, gescheiden media en correct doel per onderdeel',()=>{
 for(const toestel of K.TOESTELLEN){
 const tc=K.tCondensor(toestel.warm.std),tv=K.tVerdamper(toestel.koud.std);
 const o={tc,tv,pc:K.komma(K.druk(tc)),pv:K.komma(K.druk(tv)),water:toestel.id==='warmtepomp',medium:toestel.id==='warmtepomp'?'verwarmingswater':'lucht'};
 for(const kind of kinds){const svg=componentImage(kind,0,o),later=componentImage(kind,1,o),label=componentLabel(kind,o);
 assert.ok(!/undefined|NaN/.test(svg+label));assert.notEqual(svg,later);
 if(kind==='condensor'){assert.match(label,/condenseert.*vloeistof.*hoge druk/);assert.match(svg,/Warmte uit de buis/);assert.match(svg,/geen menging/);}
 if(kind==='verdamper'){assert.match(label,/verdampt tot damp.*lage druk/);assert.match(svg,/Warmte uit de lucht/);}
 if(kind==='filterdroger'){assert.match(svg,/Droogmiddel/);assert.match(svg,/Fijnfilter/);assert.match(label,/blijft vloeibaar/);}
 if(kind==='expansieventiel'){assert.match(svg,/Kleine/);assert.match(svg,/opening/);assert.match(svg,/data-kader="voor"/);assert.match(svg,/data-kader="na"/);assert.match(svg,/smoort/);assert.match(label,/hoge druk.*lage druk.*deel verdampt/);}
 }
 }
});
test('detailpanelen geïntegreerd in Vrij proberen en de juiste uitleg, pauze/reduced motion behouden',()=>{
 const html=readFileSync(new URL('../../site/techniek/warmtepomplab/index.html',import.meta.url),'utf8');
 const script=html.match(/<script type="module">([\s\S]*?)<\/script>/)[1];
 assert.equal(spawnSync(process.execPath,['--input-type=module','--check'],{input:script,encoding:'utf8'}).status,0);
 assert.ok(script.includes('componentPanel()')&&script.includes('componentPanel(w.markeer)')&&script.includes("componentPanel('filterdroger')"));
 assert.ok(script.includes('syncComponentAnimatie()')&&script.includes('A.speelt&&!MINDER'));
 assert.ok(script.includes('tekenComponent();'));
});
test('deeltjesmodel bij het expansieventiel: vóór alleen vloeistof, erna druppels en losse, langzamere deeltjes',async()=>{
 const {molecuulplaatsen,ventielStroom}=await import('../../site/techniek/warmtepomplab/componenten.js');
 const w=220,h=80,stap=(kant)=>{const a=molecuulplaatsen(kant,w,h,3),b=molecuulplaatsen(kant,w,h,3.02);return a.map((p,i)=>p.los?0:Math.hypot(p.x-b[i].x,p.y-b[i].y)).filter((_,i)=>!a[i].damp).reduce((x,y)=>x+y,0)/a.filter(p=>!p.damp).length;};
 for(let t=0;t<12;t+=.4){
  const voor=molecuulplaatsen('voor',w,h,t),na=molecuulplaatsen('na',w,h,t);
  assert.ok(voor.every(p=>!p.damp)&&voor.length>1.5*na.length);assert.ok(na.some(p=>p.damp)&&na.some(p=>!p.damp));
  for(const p of [...voor,...na])assert.ok(p.x>=6&&p.x<=w-6&&p.y>=6&&p.y<=h-6);
  for(const p of ventielStroom(t)){assert.ok(p.y>=69&&p.y<=286);if(p.y<=171)assert.ok(!p.damp);if(p.y>=150&&p.y<172)assert.ok(Math.abs(p.x-96)<=5.01);}
 }
 assert.ok(stap('voor')>1.5*stap('na'),'koude deeltjes bewegen langzamer');
});
test('watermantel heeft open toevoer onder en afvoer boven, zonder koudemiddelleiding te kruisen',()=>{
 const o={tc:45,tv:-5,pc:'14,6',pv:'4,1',medium:'verwarmingswater',water:true};
 const svg=componentImage('condensor',0,o);
 const toevoer=svg.match(/data-water-in="true" d="([^"]+)"/)?.[1];
 const afvoer=svg.match(/data-water-out="true" d="([^"]+)"/)?.[1];
 assert.equal(toevoer,'M9 233 H80 V207 H118');
 assert.equal(afvoer,'M342 58 V45 H450');
 assert.match(svg,/M118 208 V57/);
 assert.match(svg,/M342 208 V57/);
 // De binnenvulling kruist de buiten- én binnenwand en eindigt in de watermantel.
 assert.match(svg,/M9 233 H80 V215 M342 55 V45 H450/);
 const waterRoutes=[[[9,233],[80,233],[80,207],[118,207]],[[342,58],[342,45],[450,45]]];
 const koudemiddel=componentRoute('condensor');
 const afstand=(p,a,b)=>{
   const [x,y]=p,[ax,ay]=a,[bx,by]=b,dx=bx-ax,dy=by-ay;
   const f=Math.max(0,Math.min(1,((x-ax)*dx+(y-ay)*dy)/(dx*dx+dy*dy)));
   return Math.hypot(x-ax-f*dx,y-ay-f*dy);
 };
 for(const route of waterRoutes)for(let i=1;i<route.length;i++){
   const a=route[i-1],b=route[i];
   for(let j=0;j<=100;j++){
     const p=[a[0]+(b[0]-a[0])*j/100,a[1]+(b[1]-a[1])*j/100];
     assert.ok(koudemiddel.slice(1).every((e,k)=>afstand(p,koudemiddel[k],e)>15));
   }
 }
 assert.doesNotMatch(componentImage('condensor',0,{...o,water:false,medium:'lucht'}),/data-water-/);
 assert.doesNotMatch(componentImage('verdamper',0,{...o,water:false,medium:'lucht'}),/data-water-/);
});
