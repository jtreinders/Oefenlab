/* Geen npm. Het tekst/SVG-orakel gebruikt geen productierekenfuncties.
   Takelcontrole: virtuele arbeid uit het getekende touwpad. */
'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const src=path.resolve(__dirname,'../src'),warnings=[];
const c=vm.createContext({window:{addEventListener(){}},document:{querySelector(){}},console:{warn(...x){warnings.push(x)},error(...x){throw Error(x.join(' '))}},localStorage:{getItem(){return null}}});
for(const file of ['engine.js',...fs.readdirSync(src+'/modellen').sort().map(x=>'modellen/'+x),...fs.readdirSync(src+'/banken').filter(x=>x.endsWith('.js')).map(x=>'banken/'+x)])vm.runInContext(fs.readFileSync(path.join(src,file),'utf8'),c,{filename:file});
const B=c.window.TOETSLAB.banken.find(b=>b.id==='krachten'),K=c.window.ToetslabKrachten,clone=x=>JSON.parse(JSON.stringify(x)),score=vm.runInContext('score',c),close=(a,b,t=1e-6)=>assert(Number.isFinite(a)&&Number.isFinite(b)&&Math.abs(a-b)<=t,`${a} != ${b}`);
assert.equal(B.vragen.length,56);assert.deepEqual(clone(B.vragen.reduce((s,q)=>(s[q.rtti]=(s[q.rtti]||0)+1,s),{})),{R:12,I:8,T1:24,T2:12});
const numbers=s=>(s.replace(/−/g,'-').match(/[-+]?\d+(?:[.,]\d+)?/g)||[]).map(s=>Number(s.replace(',','.')));
const vecSum=vs=>[vs.reduce((s,v)=>s+v[0],0),vs.reduce((s,v)=>s+v[1],0)];
function drawnSupports(fig){
 const raw=/<path d="([^"]+)" class="fy-touw"/.exec(fig)[1],ts=raw.match(/[MLA]|-?\d+(?:\.\d+)?/g);let i=0,p=null;const lines=[];
 while(i<ts.length){const op=ts[i++];if(op==='M')p=[+ts[i++],+ts[i++]];else if(op==='L'){const next=[+ts[i++],+ts[i++]];lines.push([p,next]);p=next;}else if(op==='A'){i+=5;p=[+ts[i++],+ts[i++]];}else throw Error(op);}
 const length=dy=>lines.reduce((s,[a,b])=>s+Math.hypot(a[0]-b[0],a[1]+(a[1]>=270?dy:0)-b[1]-(b[1]>=270?dy:0)),0);
 const n=(length(.01)-length(0))/.01;close(n,Math.round(n));return Math.round(n);
}
function meter(q,stepOnly=false){const text=[...q.fig.matchAll(/<text x="([^\"]+)" y="58"[^>]*>([^<]+)<\/text>/g)].map(m=>({x:+m[1],n:numbers(m[2])[0]})),step=(text[1].n-text[0].n)/5;
 if(stepOnly)return step;
 const x=+/<path d="M[-\d.]+ 140L([-\d.]+) 114L/.exec(q.fig)[1];return text[0].n+(x-text[0].x)/(text[1].x-text[0].x)*(text[1].n-text[0].n);
}
function oracle(q){const id=q.id.slice(3),n=numbers(q.q),b=q.bron;
 switch(id){
 case 'm01':return meter(q);
 case 'm02':return n[1]-n[0];
 case 'm04':return meter(q,true);
 case 's01':return n[0]*n[2];
 case 's02':return n[0]/n[2];
 case 's03':{const a=q.gegevenPijlen?.[0];const p=/<g class="fy-gegeven"><path d="M([-\d.]+) ([-\d.]+)L([-\d.]+) ([-\d.]+)"/.exec(q.fig);return Math.hypot(+p[3]-p[1],+p[4]-p[2])/32*n[1];}
 case 'r01':return n[0]+n[1];
 case 'z01':return n[0]/1000*n[1];
 case 'z02':return n[0]/n[1];
 case 'z04':return n[0]*n[1];
 case 'z05':return (n[1]-n[0])*n[2];
 case 'z06':return (n[5]-n[1])/(n[4]-n[0]);
 case 'h01':return n[0]*n[1];
 case 'h02':case 'h03':return n[0]/n[1];
 case 'h04':return Math.abs(n[4]*n[3]-n[5]*n[2]);
 case 'h06':return n[1]*n[2]/n[0];
 case 'h07':return (n[3]*(n[0]-n[2])+n[1]*n[4]*(n[0]/2-n[2]))/n[2];
 case 'k02':return n[0]*n[1]/drawnSupports(q.fig);
 case 'k03':return n[0]*drawnSupports(q.fig);
 case 'k04':return n[0]/drawnSupports(q.fig);
 case 'k05':return n[0]*n[2]*n[1];
 case 'd01':return n[0]*n[2]/(2*n[1]*.0001);
 case 'd02':return n[0]*n[1];
 case 'd03':return n[0]/n[1]*10000;
 case 'd04':return n[0]*10000;
 case 'c01':return [n[0]*n[2],n[0]*n[2]/drawnSupports(q.fig),n[0]*n[2]/(n[1]*.0001)];
 case 'c02':return [n[0]/n[1],n[0]/n[1]/n[2]];
 case 'r03':{const p=/<g class="fy-gegeven"><path d="M([-\d.]+) ([-\d.]+)L([-\d.]+) ([-\d.]+)"/.exec(q.fig);return [(+p[3]-p[1])/32*n[2],(+p[2]-p[4])/32*n[2]];}
 case 'r07':return [-n[0],-n[3]];
 case 'p01':return {punt:[q.scenario.cx,q.scenario.cy]};
 case 'p02':return {punt:[q.scenario.cx,q.scenario.cy-q.scenario.h/2]};
 case 'p05':return {punt:q.q.includes('opwaartse')?[q.scenario.cx,q.scenario.cy]:q.scenario.kern};
 case 'p03':case 'p04':{const p=[q.scenario.cx,q.scenario.cy+(id==='p04'?q.scenario.h/2:0)],v=[0,n[0]*n[1]*(id==='p03'?-1:1)];return {begin:p,eind:p.map((x,i)=>x+v[i]/n[3])};}
 case 's04':{const p=q.puntZichtbaar,a=n[1]*Math.PI/180;return {begin:p,eind:[p[0]+n[0]*Math.cos(a)/n[3],p[1]+n[0]*Math.sin(a)/n[3]]};}
 case 'r04':case 'r05':case 'c03':{const p=[q.scenario.cx,q.scenario.cy],sign=id==='c03'?-1:1,v=[(n[0]+n[2])*sign,(n[1]+n[3])*sign];return {begin:p,eind:p.map((x,i)=>x+v[i]/n[5])};}
 default:return null;
 }
}
function semantic(q){const b=q.bron;let code;
 switch(b.soort){
 case 'effect':code=['De vorm verandert.','De snelheid verandert.','De bewegingsrichting verandert.'][b.mode];break;
 case 'contact':code={tafel:'normaal',touw:'span',veer:'veer',hand:'spier',water:'opwaarts'}[b.contact];break;
 case 'weerstand':code=b.air?'lucht':'wrijving';break;
 case 'veldkracht':code=b.electric?'elektrisch':'magnetisch';break;
 case 'massa':case 'plaats':case 'k06':code='juist';break;
 case 'zelfde-voorwerp':code='evenwicht';break;
 case 'bereik':code=String([5,10,50,100].find(x=>x>=numbers(q.q)[0]));break;
 case 'pijlkenmerk':{const p=/<g class="fy-gegeven"><path d="M([-\d.]+) ([-\d.]+)L([-\d.]+) ([-\d.]+)"/.exec(q.fig);code=String((Math.round(Math.atan2(+p[2]-p[4],+p[3]-p[1])*180/Math.PI)+360)%360);break;}
 case 'resultant-zin':{const [l,r]=numbers(q.q);code=r===l?'nul':r>l?'rechts':'links';break;}
 case 'constant':code='constant';break;
 case 'koppel':code='nee';break;
 case 'draairichting':{const left=q.q.includes(' m links'),up=q.q.includes('werkt omhoog');code=left!==up?'linksom':'rechtsom';break;}
 case 'door-draaipunt':code='nul';break;
 case 'k01':code=String(drawnSupports(q.fig));break;
 case 'druk-verhouding':code='kleiner';break;
 default:throw Error(b.soort);
 }assert.equal(q.keuzes[q.a],code,q.id+' begrip');
}
function compare(a,b){if(typeof a==='number')return close(a,b);if(Array.isArray(a))return a.forEach((x,i)=>compare(x,b[i]));for(const k of Object.keys(a))compare(a[k],b[k]);}
let instances=0,oracles=0,mutations=0;
for(const t of B.vragen){const variants=new Set();for(const jaar of t.jaren)for(const niv of t.niv)for(let i=0;i<1000;i++){
 const seed=Math.imul(i,2654435761)>>>0,q=c.window.TOETSLAB.genereer(t,seed);instances++;assert.equal(q.generatiePogingen,1,q.id+'/'+seed);assert.equal(q.reserve,false);const a=oracle(q);
 if(q.type==='mc')semantic(q);else{assert(a!==null,q.id);compare(q.a,a);oracles++;}
 variants.add(JSON.stringify([q.q,q.opts,q.fig,q.scenario]));
 if(i<20&&jaar===t.jaren[0]){const bad=clone(q);if(q.type==='mc')bad.a=(q.a+1)%q.opts.length;else if(typeof q.a==='number')bad.a+=1;else if(Array.isArray(q.a))bad.a[0]+=1;else if(q.a.punt)bad.a.punt[0]+=.5;else bad.a.eind[0]+=.5;assert.equal(t.valideer(bad),false,q.id+' fout model');mutations++;assert.equal(JSON.stringify(c.window.TOETSLAB.genereer(t,seed)),JSON.stringify(q));}
 }assert(variants.size>=20,t.id+': '+variants.size+' varianten');console.log('PASS seeds '+t.id);}
assert.equal(warnings.length,0);
// Exhaustieve begrensde keuzes minimum/maximum; geen toevallig gunstige seeds.
const rng=K.toeval;let extremes=0;
for(let mask=0;mask<128;mask++){K.toeval=()=>{let i=0;return{int(a,b){return mask>>(i++%7)&1?b:a},kies(a){return a[this.int(0,a.length-1)]}}};for(const t of B.vragen){const q=c.window.TOETSLAB.genereer(t,0);assert.equal(q.generatiePogingen,1,q.id);const a=oracle(q);if(q.type==='mc')semantic(q);else compare(q.a,a);extremes++;}}
K.toeval=rng;
function full(q){if(q.type==='mc')return q.a;const a=oracle(q);if(q.type==='fysica-getal')return String(a);if(q.type==='fysica-velden')return {waarden:a.map(String)};if(q.type==='kracht-vector')return {componenten:a.map(String)};return clone(a);}
for(const t of B.vragen)for(const seed of [0,1,2026,4294967295]){const q=c.window.TOETSLAB.genereer(t,seed),v=full(q);assert.equal(score(q,v).pt,q.p,q.id+' juiste invoer');assert.equal(score(q,null).pt,0);
 if(q.type==='fysica-getal'){assert.equal(score(q,q.a+' '+q.eenheid).pt,1,q.id+' eenheid');assert.equal(score(q,'999999999').pt,0);assert.equal(score(q,'onzin').pt,0);const bad=clone(q);bad.eenheid=q.eenheid==='N'?'kg':'N';assert.equal(t.valideer(bad),false);}
 if(q.type==='fysica-velden'){const bad=clone(v);bad.waarden[0]='';assert.equal(score(q,bad).pt,q.p-1);}
 if(q.type==='kracht-vector'){const bad=clone(v);bad.componenten[0]='';assert.equal(score(q,bad).pt,1);}
 if(q.type==='kracht-punt'){assert.equal(score(q,{punt:[-1,2]}).pt,0);assert.equal(score(q,{punt:[]}).pt,0);}
 if(q.type==='kracht-pijl'){
  const reverse={begin:q.a.begin,eind:q.a.begin.map((x,i)=>2*x-q.a.eind[i])};if(reverse.eind.every((x,i)=>x>=0&&x<=(i?10:12)))assert.equal(score(q,reverse).pt,2);
  assert.equal(score(q,{begin:q.a.begin,eind:q.a.begin}).pt,0);
  const moved=clone(q.a);for(const id of ['begin','eind'])moved[id][0]+=.5;if(moved.eind[0]<=12)assert.equal(score(q,moved).pt,q.vrij?3:2);
 }
}
// Een foute tabelcel of gegeven pijl mag niet worden gemaskeerd door een goed eindantwoord.
for(const id of ['z06','r04','r03']){const t=B.vragen.find(t=>t.id==='kr-'+id),q=clone(c.window.TOETSLAB.genereer(t,2026));if(id==='z06')q.bron.punten[1][1]+=1;else if(id==='r04')q.gegevenPijlen[0].eind[0]+=.5;else q.fig=q.fig.replace('F =','F ≠');assert.equal(t.valideer(q),false,id+' bron/beeld');}
// Vaste referenties, unitconversies en toleranties net binnen/op/buiten de grens.
for(const [s,u,w] of [['0,5 kN','N',500],['1/2 N','N',.5],['500 g','kg',.5],['1 m²','cm²',10000],['2 N/cm²','Pa',20000],['1 N·m','N·m',1],['100 N cm','N·m',1],['2 N/cm','N/m',200],['−1 N','N',-1],['20 mm','cm',2],['1/2','N',.5],['2e4 Pa','Pa',20000],['1 kPa','N/cm²',.1],['6 N m','J',6]])close(K.lees(s,u),w);
for(const s of ['', 'NaN', 'Infinity','2abc','1/0','3 N/cm','2 kg','1 N extra','9'.repeat(181)])assert(!Number.isFinite(K.lees(s,'N')),s);
const num={type:'fysica-getal',p:1,a:5,eenheid:'N',tol:.1};for(const v of [4.9,5.1])assert.equal(score(num,String(v)).pt,1);assert.equal(score(num,'5.10001').pt,0);assert.equal(score(num,'0,005 kN').pt,1);
const p={type:'kracht-pijl',p:3,a:{begin:[6,5],eind:[9,5]},schaal:10,zone:{soort:'cirkel',x:6,y:5,r:.2},hoekMarge:4,lengteMarge:.1};
for(const angle of [3.9999,4]){const r=angle*Math.PI/180;assert.equal(score(p,{begin:[6,5],eind:[6+3*Math.cos(r),5+3*Math.sin(r)]}).pt,3);}
{const r=4.0001*Math.PI/180;assert.equal(score(p,{begin:[6,5],eind:[6+3*Math.cos(r),5+3*Math.sin(r)]}).pt,2);}
for(const len of [2.9,3.1])assert.equal(score(p,{begin:[6,5],eind:[6+len,5]}).pt,3);assert.equal(score(p,{begin:[6,5],eind:[9.1001,5]}).pt,2);
for(const d of [.19999,.2])assert.equal(score(p,{begin:[6,5+d],eind:[9,5+d]}).pt,3);assert.equal(score(p,{begin:[6,5.2001],eind:[9,5.2001]}).pt,2);
assert.equal(K.scoreVector({a:[0,0]},{componenten:['0','0']}).pt,2);
// Tekeningen en fysieke randgevallen: de generator kan ze niet wegfilteren.
for(const n of [1,2,3,4,6]){const geom=K.katrol(n);assert.equal(drawnSupports(K.katrolFig(geom)),n);assert.equal(K.dragend(geom),n);close((30/n)*(.2*n),30*.2);}
assert.equal(K.verwacht({bron:{soort:'veer-lengte',C:2,l0:10,l1:13}}),6);
assert.equal(K.verwacht({bron:{soort:'druk-voeten',m:60,g:10,oppervlakPerVoet:150,aantal:2}}),20000);
// Filters, minimumreserve, ontbrekende leerdoelen en aantallen.
c.bank=B;vm.runInContext(`for(const jaar of [0,2,3,4])for(const moeilijkheid of [0,1,2,3])for(const soort of ['alle','open','gesloten'])for(const n of [10,15,25,9999])for(const ld of [null,...bank.leerdoelen.map(l=>l.id)]){
 const st={niv:'vmbo-gt',jaar,moeilijkheid,soort,n,lds:ld?[ld]:bank.leerdoelen.map(l=>l.id)};const qs=pickQuestions(bank,st),pool=bank.vragen.filter(q=>forKeuze(q,st)&&forSoort(q,soort)&&st.lds.includes(q.ld));
 if(qs.length!==Math.min(n,pool.length)||new Set(qs.map(q=>q.id)).size!==qs.length||qs.some(q=>!pool.includes(q)))throw Error('filter');
 const min=Math.min(pool.filter(isReken).length,Math.max(2,Math.round(qs.length*.2)));if(qs.filter(isReken).length<min)throw Error('rekenreserve');
}`,c);
console.log(`PASS ${instances} jaar/niveau-instanties; ${oracles} onafhankelijke tekst/SVG-orakels; ${extremes} grenscombinaties; ${mutations} foutmodellen; geen generatiereserves.`);
console.log('PASS eenheden, fysische referenties, deelpunten, nulvector, omgekeerde zin, vrije vector, toleranties en 2.112 filtercombinaties.');
