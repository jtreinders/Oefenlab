/* Aanvulling op de onafhankelijke tekst/SVG-orakels in vergelijkingen.cjs en
   krachten.cjs. Hier testen we scorers; q.a is pas betrouwbaar na die suites.
   Geen tweede generatororakel en geen nieuwe Actions/browser-matrix. */
'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const src=path.resolve(__dirname,'../src'),c=vm.createContext({window:{addEventListener(){}},document:{querySelector(){return {}}},localStorage:{getItem(){return null}},console});
for(const f of ['engine.js',...fs.readdirSync(src+'/modellen').sort().map(x=>'modellen/'+x),...fs.readdirSync(src+'/banken').filter(x=>x.endsWith('.js')).map(x=>'banken/'+x)])vm.runInContext(fs.readFileSync(path.join(src,f),'utf8'),c);
const banks=c.window.TOETSLAB.banken.filter(b=>['vergelijkingen','krachten'].includes(b.id)),score=vm.runInContext('score',c),A=c.window.ToetslabAlgebra;
const numbers=s=>(s.replace(/−/g,'-').match(/[-+]?\d+(?:[.,]\d+)?/g)||[]).map(s=>Number(s.replace(',','.')));
const clone=x=>JSON.parse(JSON.stringify(x));let cases=0;const rows=[];
function check(q,v,w,label){const r=score(q,v);cases++;assert.equal(r.pt,w,q.id+' '+label+' '+JSON.stringify(v));assert(r.pt>=0&&r.pt<=q.p);if(r.criteria)assert.equal(r.criteria.reduce((s,p)=>s+(p.goed?p.punten:0),0),r.pt);}
function full(q){switch(q.type){
case 'mc':return q.a;case 'volgorde':return q.items.map((_,i)=>i);
case 'getal-exact':case 'fysica-getal':return String(q.a);
case 'vergelijking-stappen':return {stappen:q.eersteModel||q.variabele+' = '+q.a,antwoord:q.a};
case 'tabel':return {cellen:clone(q.a)};case 'grafiek':return {punten:q.a.map(([x,y])=>({x,y}))};
case 'puntpaar':return {x:q.a[0],y:q.a[1]};
case 'inklemmen':{const x=Number(A.value(A.number(q.a))),w=Number(A.value(A.number(q.breedte))),lo=Math.floor(x/w)*w;return {onder:lo.toFixed(2),boven:(lo+w).toFixed(2),proeven:[lo.toFixed(2),(lo+w).toFixed(2)]};}
case 'fysica-velden':return {waarden:q.a.map(String)};case 'kracht-vector':return {componenten:q.a.map(String)};
default:return clone(q.a);
}}
const plus=s=>A.key(A.add(A.number(s),A.Q(1000)));
for(const bank of banks)for(const t of bank.vragen.filter(q=>q.genereer)){let familyCases=0;
 for(const seed of [0,1,2026,0xffffffff]){const q=c.window.TOETSLAB.genereer(t,seed),v=full(q),start=cases;
 check(q,v,q.p,'correct');check(q,null,0,'leeg');
 switch(q.type){
 case 'mc':{
 // De oudere begripsorakels bewijzen bij deze families alleen de keuze-code.
 // Controleer ook de natuurkundige getallen in de werkelijk getoonde optie.
 const n=numbers(q.q),ans=numbers(q.opts[q.a]);
 if(q.id==='kr-b05')assert.deepEqual(ans,[n[0],n[0]*n[1]]);
 if(q.id==='kr-z03'){assert.equal(ans[0],n[0]);assert(Math.abs(ans[1]-n[0]*n[2])<1e-8);}
 if(q.id==='kr-r02'){assert.equal(ans[0],Math.abs(n[1]-n[0]));}
 if(q.id==='kr-d05')assert.equal(ans[0],n[2]);
 for(let i=0;i<q.opts.length;i++)check(q,i,i===q.a?q.p:0,'alle keuzes');check(q,'ongeldig',0,'ongeldig');break;}
 case 'volgorde':check(q,[],0,'lege lijst');check(q,[0],0,'onvolledige lijst');check(q,[0,0,0],0,'duplicaten');check(q,[-1,9,2],0,'ongeldige index');check(q,[2,1,0],.5,'deelvolgorde');break;
 case 'getal-exact':check(q,plus(q.a),0,'fout');check(q,'onzin',0,'ongeldig');check(q,q.a+' kg',0,'verkeerde eenheid');check(q,`(${q.a})*2/2`,q.p,'equivalente breuk');break;
 case 'vergelijking-stappen':check(q,{...v,antwoord:plus(q.a)},q.p-1,'eindantwoord fout');check(q,{...v,stappen:q.vergelijking},1,'alleen start');check(q,{...v,stappen:'0 = 0'},1,'verlies oplossing');check(q,{...v,stappen:v.stappen+'\n0 = 1'},1,'ongeldige tussenstap');check(q,{stappen:'onzin',antwoord:'onzin'},0,'ongeldig');check(q,{...v,antwoord:q.a+' kg'},q.p-1,'verkeerde eenheid');break;
 case 'tabel':for(let i=0;i<4;i++){const w=clone(v);w.cellen[i]=plus(w.cellen[i]);check(q,w,3,'één foute cel');}check(q,{cellen:['onzin','onzin','onzin','onzin']},0,'ongeldig');check(q,{cellen:q.a.map(x=>`2*(${x})/2`)},4,'equivalente cellen');break;
 case 'grafiek':{check(q,{punten:[]},0,'leeg');check(q,{punten:[{x:'onzin',y:'0'}]},0,'ongeldig');check(q,{punten:[v.punten[0],v.punten[0]]},1,'dubbel punt');const [a,b]=q.coefficienten.map(x=>A.value(A.number(x)));const xs=[0,1];check(q,{punten:xs.map(x=>({x:String(x),y:String(a*x+b)}))},3,'andere correcte punten');for(const d of [.199999,.2,.200001])check(q,{punten:xs.map(x=>({x:String(x),y:A.key(A.add(A.number(String(a*x+b)),A.number(String(d))))}))},d<=.2?3:0,'verticale grens');break;}
 case 'puntpaar':check(q,{...v,x:plus(v.x)},1,'x fout');check(q,{...v,y:plus(v.y)},1,'y fout');check(q,{x:'onzin',y:'onzin'},0,'ongeldig');check(q,{...v,x:v.x+' kg'},1,'verkeerde eenheid');if(q.aflezen)for(const d of [.149999,.15,.150001])check(q,{...v,x:A.key(A.add(A.number(v.x),A.number(String(d))))},d<=.15?2:1,'afleesgrens');break;
 case 'inklemmen':check(q,{...v,proeven:[]},2,'geen bewijs');check(q,{onder:'-100',boven:'100',proeven:[]},1,'te breed');check(q,{onder:'-100',boven:'-99',proeven:[]},0,'sluit niet in');check(q,{onder:'onzin',boven:'onzin'},0,'ongeldig');
 for(const delta of ['-1/1000000','0','1/1000000']){const lo=A.sub(A.number(q.a),A.div(A.number(q.breedte),A.Q(2))),hi=A.add(A.add(lo,A.number(q.breedte)),A.number(delta)),onder=A.key(lo),boven=A.key(hi);check(q,{onder,boven,proeven:[onder,boven]},delta==='1/1000000'?2:3,'intervalbreedtegrens');}
 check(q,{onder:q.a,boven:q.a,proeven:[q.a,'0']},3,'exacte treffer');break;
 case 'fysica-getal':{check(q,'onzin',0,'ongeldig');check(q,String(q.a)+' '+(q.eenheid==='kg'?'N':'kg'),0,'verkeerde eenheid');const tol=q.tol;for(const sign of [-1,1])for(const d of [-1e-6,0,1e-6])check(q,String(q.a+sign*(tol+d)),d<=0?1:0,'numerieke grens');break;}
 case 'fysica-velden':for(let i=0;i<q.a.length;i++){const w=clone(v);w.waarden[i]=String(q.a[i]+1000);check(q,w,q.p-1,'één fout veld');w.waarden[i]=q.a[i]+' kg';check(q,w,q.p-1,'eenheid fout');}check(q,{waarden:q.a.map(()=>'onzin')},0,'ongeldig');
 for(let i=0;i<q.velden.length;i++){const f=q.velden[i],tol=f.tol??Math.max(1e-8,Math.abs(f.a)*.001);for(const d of [-1e-6,0,1e-6]){const w=clone(v);w.waarden[i]=String(f.a+tol+d);check(q,w,d<=0?q.p:q.p-1,'veldgrens');}}
 break;
 case 'kracht-vector':check(q,{componenten:['onzin','onzin']},0,'ongeldig');check(q,{componenten:[String(q.a[0]),String(q.a[1]+1000)]},1,'deelpunten');check(q,{componenten:q.a.map(x=>x+' kg')},0,'eenheid fout');for(const d of [.0000009,.000001,.0000011])check(q,{componenten:[String(q.a[0]+d),String(q.a[1])]},d<=.000001?2:1,'componentgrens');break;
 case 'kracht-punt':check(q,{punt:['onzin','onzin']},0,'ongeldig');for(const d of [.199999,.2,.200001])check(q,{punt:[q.a.punt[0]+d,q.a.punt[1]]},d<=.2?1:0,'puntgrens');check(q,{punt:[0,0]},0,'fout');break;
 case 'kracht-pijl':{const [x,y]=v.begin,dx=v.eind[0]-x,dy=v.eind[1]-y,len=Math.hypot(dx,dy),angle=Math.atan2(dy,dx);
 check(q,{begin:v.begin,eind:v.begin},0,'nulvector');check(q,{begin:['onzin',y],eind:v.eind},0,'ongeldig');check(q,{begin:[0,0],eind:[0,0]},0,'fout');
 for(const d of [3.99999,4,4.00001]){const a=angle+d*Math.PI/180;check(q,{begin:v.begin,eind:[x+len*Math.cos(a),y+len*Math.sin(a)]},d<=4?3:2,'hoekgrens');}
 for(const d of [.099999,.1,.100001])check(q,{begin:v.begin,eind:[x+(len+d)*dx/len,y+(len+d)*dy/len]},d<=.1?3:2,'lengtegrens');
 for(const d of [.199999,.2,.200001])check(q,{begin:[x+d,y],eind:[v.eind[0]+d,v.eind[1]]},q.vrij||d<=.2?3:2,'aangrijpingsgrens');break;}
 }
 familyCases+=cases-start;
 }
 const sample=c.window.TOETSLAB.genereer(t,2026);rows.push({id:t.id,gevallen:familyCases,leerdoel:bank.leerdoelen.find(l=>l.id===t.ld).t,leerjaar:t.jaren,rtti:t.rtti,type:t.type,maxscore:t.p,antwoordmodel:sample.type==='mc'?sample.opts[sample.a]:sample.type==='volgorde'?sample.items.join(' → '):sample.type==='tabel'?sample.xs.map((x,i)=>x+' → '+sample.a[i]).join('; '):sample.type==='vergelijking-stappen'?sample.stappenModel.join(' → ')+'; geldige alternatieven toegestaan':sample.model||sample.uitleg,voorbeeld:sample.q,antwoord:sample.a,bank:bank.id});
}
// Regressie: de abonnementencoördinaat is een tijd, ook in jaren/maand.
const bank=banks.find(b=>b.id==='vergelijkingen'),p=c.window.TOETSLAB.genereer(bank.vragen.find(t=>t.id==='vg-p02'),2026);
check(p,{x:A.key(A.div(A.number(p.a[0]),A.Q(12)))+' jaar',y:p.a[1]+' euro'},2,'p02 jaren');
check(p,{x:p.a[0]+' maand',y:p.a[1]+' €'},2,'p02 enkelvoud');
fs.writeFileSync('/tmp/toetslab-acceptatie-scores.json',JSON.stringify({gevallen:cases,families:rows},null,2)+'\n');
console.log(`PASS ${cases} beoordelingsgevallen, ${rows.length} families; grenzen en alternatieven.`);
