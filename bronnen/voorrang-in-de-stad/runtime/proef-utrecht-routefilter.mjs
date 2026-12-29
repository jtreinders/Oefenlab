// Exact live-net proef, uitsluitend met lokaal aangeleverde publieke kaartdata.
// node proef-utrecht-routefilter.mjs <utrecht-net.bin> <groningen-net.bin> <ongewijzigd-verkeer.js>
import fs from 'node:fs'; import zlib from 'node:zlib'; import assert from 'node:assert/strict'; import crypto from 'node:crypto'; import { pathToFileURL } from 'node:url';
import { Net, Wereld, loting } from '../../../site/voorrang-in-de-stad/verkeer.js'; import { LESSEN, lesroute } from '../../../site/voorrang-in-de-stad/rijles.js';
const [up,gp,base]=process.argv.slice(2); assert.ok(up&&gp&&base);
const {Net: Oud}=await import(pathToFileURL(base).href);
const ids=[7875,7923,7856,7852,7865,7824], sha=b=>crypto.createHash('sha256').update(b).digest('hex'), lezen=p=>JSON.parse(zlib.gunzipSync(fs.readFileSync(p))), geldig=(n,r)=>!!r?.q?.length&&n.planToegestaan('auto',r.q)&&r.q.every(x=>!ids.includes(x>>1)), vergelijk=(a,b)=>{for(const k of ['b','e','v'])assert.deepEqual([...a[k]].sort((x,y)=>x-y),[...b[k]].sort((x,y)=>x-y));};
const U=[['Wittevrouwen',1165,1107,450,500],['Vogelenbuurt',700,1400,900,700],['Binnenstad',300,500,1200,950],['Kanaleneiland',-1200,-1150,1300,1250],['Station',-300,100,2200,1600],['Overvecht',-300,1700,3800,2200],['Leidsche Rijn',-2500,500,5200,2600],['Hele stad',-1700,1200,9000,3200]];
const report={kaartSHA:{u:sha(fs.readFileSync(up)),g:sha(fs.readFileSync(gp))},routes:[],lessen:[],ritten:[],raw:{}}; assert.equal(report.kaartSHA.u,'ef59739c2d06b665c67ea005ecac77aa210c00890336f79ed74598e7e6cd865e');assert.equal(report.kaartSHA.g,'65a656c3589722963872738da7d4a9724f6ca2eda1ec306ccacc3876aa05a9f2');
{
 const n=new Net(lezen(up),'utrecht'),oud=new Oud(lezen(up)); assert.equal(n.routeBronOnzeker,false);assert.deepEqual([...n.planFilter('auto')],ids);assert.equal(n.wegen[7824].lim,50);assert.equal(n.wegen[7824].sn,50);
 for(const soort of ['auto','fiets','lijnbus','bus']){let toegestaan=0;for(let i=0;i<n.wegen.length;i++)for(let r=0;r<2;r++){assert.equal(n.mag(n.wegen[i],r,soort),oud.mag(oud.wegen[i],r,soort));toegestaan+=+n.mag(n.wegen[i],r,soort);}vergelijk(n.bereik(soort),oud.bereik(soort));report.raw[soort]={toegestaan,grootte:n.bereik(soort).v.size};}
 const B=n.bereik('auto'),P=n.bereik('auto',n.planFilter('auto'));assert.notEqual(B,P);const v=[...P.v].find(q=>!(q&1));assert.ok(v!==undefined);const p={w:v>>1,s:10};
 for(const id of ids){const b={w:id,s:10};for(const punten of [[b,p],[p,b],[p,b,p]])assert.equal(n.eigen('auto',punten).q,undefined);for(const q of [id*2,id*2+1]){for(const k of ['b','e','v'])assert.ok(!P[k].has(q));assert.equal(n.route('auto',q,v,undefined,true,undefined,n.planFilter('auto')),null);assert.equal(n.route('auto',v,q,undefined,true,undefined,n.planFilter('auto')),null);}assert.equal(n.planToegestaan('auto',[id*2]),false);}
 assert.equal(n.bereik('auto'),B);report.raw.gepland={b:P.b.size,e:P.e.size,v:P.v.size};
 for(const id of ids.slice(0,5)){const q=id*2;const doel=[...B.e].find(k=>k!==q&&oud.route('lijnbus',q,k,undefined,true,1500));if(doel!==undefined)assert.deepEqual(n.route('lijnbus',q,doel,undefined,true,1500),oud.route('lijnbus',q,doel,undefined,true,1500));}
 // Werkelijke routeplannen, begin/midden/einde en normale fietsresultaten.
 for(const [i,[naam,x,y,r,l]] of U.entries())for(const seed of [17,42,99]){const geb=[x,y,r],nieuw=[null,420,800,1300,1200,2400,2600,3000][i],a=n.maakRoute('auto',loting(seed),geb,l,nieuw),f=n.maakRoute('fiets',loting(seed),geb,l,nieuw),fo=oud.maakRoute('fiets',loting(seed),geb,l,nieuw);if(a)assert.ok(geldig(n,a));assert.deepEqual(f?.q,fo?.q);report.routes.push({naam,seed,auto:a?.q??null,fiets:f?.q??null});}
 assert.ok(U.every(([naam])=>report.routes.some(r=>r.naam===naam&&r.auto)), 'elke ronde minimaal één bruikbaar autovoorbeeld');
 for(const l of LESSEN){const g=l.snel?U.at(-1).slice(1,4):[0,500,2900];let r=lesroute(n,l,loting(42),g);if(!r)r=lesroute(n,l,loting(99),U.at(-1).slice(1,4));if(r)assert.ok(geldig(n,r));report.lessen.push({id:l.id,route:r?.q??null});}
 assert.ok(report.lessen.every(r=>r.route),'alle negen lessen inclusief proefexamen vinden een veilige route in deze proef');
 // Volledige echte modelrit met dezelfde rondes/routegenerator en bestaande piloot.
 for(const soort of ['auto','fiets']){let succes=null;for(const seed of [17,42,99,123]){const q=n.maakRoute(soort,loting(seed),U[0].slice(1,4),U[0][4]);if(!q)continue;const w=new Wereld(n,seed);w.zetDruk(.4);w.zetSpeler(soort,q);let i=0;for(;i<60*200&&!w.aankomst()&&!w.voorval;i++){w.piloot();w.stap(1/60);}const a={stad:'utrecht',soort,seed,q:q.q,m:q.m,seconden:i/60,aankomst:w.aankomst(),fout:w.voorval?.reden??null,uitslagen:w.uitslagen.map(x=>[x.soort,x.reden])};report.ritten.push(a);if(a.aankomst&&!a.fout){succes=a;break;}}assert.ok(succes,soort+' komt zonder incident aan');}
}
{
 const n=new Net(lezen(gp),'groningen'),oud=new Oud(lezen(gp));assert.equal(n.planFilter('auto'),null);for(const soort of ['auto','fiets','lijnbus'])vergelijk(n.bereik(soort),oud.bereik(soort));for(const soort of ['auto','fiets'])for(const seed of [17,42,99])assert.deepEqual(n.maakRoute(soort,loting(seed),[-650,1350,420],500)?.q,oud.maakRoute(soort,loting(seed),[-650,1350,420],500)?.q);report.raw.groningen='bereik en routes exact gelijk';
}
console.log(JSON.stringify(report,null,2));
