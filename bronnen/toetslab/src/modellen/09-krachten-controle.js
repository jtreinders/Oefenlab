/* Herleid uit modelgegevens: componenten, kruisproduct, touwgeometrie en SI.
   Geen toegang tot seed of de door de generator gekozen uitkomst. */
(()=>{
'use strict';
const K=window.ToetslabKrachten,near=(a,b,t=1e-7)=>Number.isFinite(a)&&Number.isFinite(b)&&Math.abs(a-b)<=t+1e-10;
K.near=near;
K.dragend=g=>{
 const nodes=g.wielen.filter(w=>w.bewegend).flatMap(w=>[[w.x-30,w.y],[w.x+30,w.y]]);
 if(g.anker.bewegend)nodes.push([g.anker.x,g.anker.y]);
 const moving=p=>nodes.some(n=>near(n[0],p[0])&&near(n[1],p[1]));
 // Verticale verbinding met precies één punt van het bewegend geheel.
 return g.delen.filter(d=>near(d.a[0],d.b[0])&&moving(d.a)!==moving(d.b)&&Math.min(d.a[1],d.b[1])<270).length;
};
const sum=vs=>[vs.reduce((s,v)=>s+v[0],0),vs.reduce((s,v)=>s+v[1],0)],moment=(p,F)=>p[0]*F[1]-p[1]*F[0];
function center(z,kind){return kind==='punt-normaal'?[z.cx,z.cy-z.h/2]:[z.cx,z.cy];}
K.verwacht=q=>{
 const b=q.bron,n=b.geom?K.dragend(b.geom):null;
 switch(b.soort){
 case 'effect':return ['De vorm verandert.','De snelheid verandert.','De bewegingsrichting verandert.'][b.mode];
 case 'contact':return {tafel:'normaal',touw:'span',veer:'veer',hand:'spier',water:'opwaarts'}[b.contact];
 case 'weerstand':return b.air?'lucht':'wrijving';
 case 'veldkracht':return b.electric?'elektrisch':'magnetisch';
 case 'massa':case 'plaats':case 'k06':return 'juist';
 case 'zelfde-voorwerp':return 'evenwicht';
 case 'meter':return b.bereik/(b.tikken/b.index);
 case 'schaaldeel':return b.bereik/b.tikken;
 case 'nulcorrectie':return b.aanwijzing-b.zero;
 case 'bereik':return String(Math.min(...b.ranges.filter(n=>n>=b.F)));
 case 'punt-zwaarte':case 'punt-normaal':return {punt:center(b.scenario,b.soort)};
 case 'punt-bal':return {punt:b.op?[b.scenario.cx,b.scenario.cy]:b.scenario.kern.slice()};
 case 'zwaartepijl':return {punt:center(b.scenario,'punt-zwaarte'),v:[0,-b.m*b.g]};
 case 'spanpijl':return {punt:[b.scenario.cx,b.scenario.cy+b.scenario.h/2],v:[0,b.m*b.g]};
 case 'pijlkenmerk':return String(Math.round(K.hoek(b.v)));
 case 'schaalkracht':return b.lengte*b.schaal;
 case 'schaallengte':return b.F/b.schaal;
 case 'meetpijl':return Math.sqrt((b.eind[0]-b.begin[0])**2+(b.eind[1]-b.begin[1])**2)*b.schaal;
 case 'gegevenpijl':return {punt:b.punt,v:[b.F*Math.cos(b.angle*Math.PI/180),b.F*Math.sin(b.angle*Math.PI/180)]};
 case 'somgrootte':return Math.hypot(...sum(b.krachten));
 case 'resultant-zin':{const x=sum(b.krachten)[0];return x===0?'nul':x>0?'rechts':'links';}
 case 'vector':return sum(b.krachten);
 case 'ontbinden':return b.eind.map((x,i)=>(x-b.begin[i])*b.schaal);
 case 'compensatie':return sum(b.krachten).map(x=>-x);
 case 'sompijl':return {punt:b.punt,v:sum(b.krachten)};
 case 'balanspijl':return {punt:b.punt,v:sum(b.krachten).map(x=>-x)};
 case 'constant':return 'constant';
 case 'koppel':return 'nee';
 case 'zwaarte':return (b.massaEenheid==='g'?b.massa/1000:b.massa)*b.g;
 case 'massa-uit-kracht':return b.F/b.g;
 case 'veer':case 'veer-lengte':return b.C*(b.l1-b.l0);
 case 'veerconstante':{const p=b.punten;return (p[2][1]-p[0][1])/(p[2][0]-p[0][0]);}
 case 'moment':return b.F*b.arm;
 case 'kracht':return b.M/b.arm;
 case 'arm':return b.M/b.F;
 case 'kruisproduct':return Math.abs(moment(b.p,b.F));
 case 'draairichting':return moment(b.p,b.F)>0?'linksom':'rechtsom';
 case 'hefboom':return Math.abs(moment([b.arm2,0],[0,-b.F2]))/b.arm1;
 case 'balkgewicht':{const cw=moment([b.loadX-b.pivot,0],[0,-b.last])+moment([b.Z-b.pivot,0],[0,-b.massa*b.g]);return -cw/(b.pivot-b.left);}
 case 'door-draaipunt':return 'nul';
 case 'k01':return String(n);
 case 'k02':return b.m*b.g/n;
 case 'k03':return b.hoogte*n;
 case 'k04':return b.touw/n;
 case 'k05':{const tension=b.m*b.g/n,afstand=b.hoogte*n;return tension*afstand;}
 case 'druk-voeten':return (b.m*b.g)/(b.oppervlakPerVoet*b.aantal/10000);
 case 'drukkracht':return b.pressure*b.area;
 case 'drukoppervlak':return b.force/b.pressure*10000;
 case 'drukconversie':return b.p/(.01*.01);
 case 'druk-verhouding':return 'kleiner';
 case 'combi-takel':return [b.m*b.g,b.m*b.g/n,b.m*b.g/(b.area/10000)];
 case 'combi-hefboom':return [b.M/b.arm,b.M/b.arm/b.C];
 default:throw Error('Onbekend natuurkundig model');
 }
};
function readPoint(v){return v&&Array.isArray(v)&&v.length===2?v.map(x=>K.lees(x,'cm')):null;}
K.leesPunt=readPoint;
K.controleer=q=>{
 try{
  const b=q.bron,a=K.verwacht(q);if(!b||!q.model||!q.uitleg)return false;
  if(b.scenario&&JSON.stringify(b.scenario)!==JSON.stringify(q.scenario))return false;
  if(b.soort==='veerconstante'&&(!Array.isArray(b.punten)||b.punten.length!==3||!near(b.punten[0][0],0)||!near(b.punten[0][1],0)||b.punten.some((p,i)=>!p.every(Number.isFinite)||(i&&p[0]<=b.punten[i-1][0])||!near(p[1],a*p[0]))))return false;
  if(b.soort==='meetpijl'&&q.fig!==K.plot({gegevenPijlen:[{begin:b.begin,eind:b.eind}]}))return false;
  if(b.soort==='ontbinden'&&q.fig!==K.plot({gegevenPijlen:[{begin:b.begin,eind:b.eind,label:`F = ${K.f(Math.hypot(...a))} N`}]}))return false;
  if(['sompijl','balanspijl'].includes(b.soort)&&(!Array.isArray(q.gegevenPijlen)||q.gegevenPijlen.length!==b.krachten.length||q.gegevenPijlen.some((p,i)=>!p.begin.every((x,j)=>near(x,b.punt[j]))||!p.eind.every((x,j)=>near((x-p.begin[j])*q.schaal,b.krachten[i][j]))||p.label!==`F${i+1} (${K.f(Math.round(Math.hypot(...b.krachten[i])*10)/10)} N)`)))return false;
  const expectedUnits={meter:'N',schaaldeel:'N',nulcorrectie:'N',schaalkracht:'N',schaallengte:'cm',meetpijl:'N',somgrootte:'N',zwaarte:'N','massa-uit-kracht':'kg',veer:'N','veer-lengte':'N',veerconstante:'N/m',moment:'N·m',kracht:'N',arm:'m',kruisproduct:'N·m',hefboom:'N',balkgewicht:'N',k02:'N',k03:'m',k04:'m',k05:'J','druk-voeten':'Pa',drukkracht:'N',drukoppervlak:'cm²',drukconversie:'Pa'};
  if(q.type==='fysica-getal'&&q.eenheid!==expectedUnits[b.soort])return false;
  if(q.zone&&(q.zone.soort!=='cirkel'||!near(q.zone.r,.2)||!near(q.zone.x,(a.punt||[])[0])||!near(q.zone.y,(a.punt||[])[1])))return false;
  if(b.geom){const n=K.dragend(b.geom);if(![1,2,3,4,6].includes(n)||!near(n,b.n??n))return false;
   if(b.geom.delen.some(d=>!d.a.concat(d.b).every(Number.isFinite))||q.fig!==K.katrolFig(b.geom))return false;
   // Steunspanning en arbeid geven dezelfde krachtwinst.
   if(!near((b.m*b.g/n)*(n*(b.hoogte??1)),b.m*b.g*(b.hoogte??1)))return false;
  }
  if(q.fig&&(typeof q.fig!=='string'||!q.fig.includes('role="img"')||/NaN|Infinity|undefined/.test(q.fig)))return false;
  if(['meter','schaaldeel'].includes(b.soort)&&q.fig!==K.meterFig(b.bereik,b.tikken,b.index))return false;
  if(q.type==='mc')return q.keuzes.length===q.opts.length&&new Set(q.opts).size===q.opts.length&&q.keuzes[q.a]===a;
  if(q.type==='fysica-getal')return near(q.a,a)&&q.a>=0&&!!K.unitDef(q.eenheid)&&Number.isFinite(q.tol)&&q.tol>=0;
  if(q.type==='fysica-velden')return q.a.length===a.length&&q.velden.length===a.length&&q.velden.every((v,i)=>v.eenheid===(b.soort==='combi-takel'?['N','N','Pa']:['N','cm'])[i])&&q.a.every((x,i)=>near(x,a[i])&&near(q.velden[i].a,a[i]));
  if(q.type==='kracht-vector')return q.a.length===2&&q.a.every((x,i)=>near(x,a[i]));
  if(q.type==='kracht-punt')return K.inVeld(q.a.punt)&&q.a.punt.every((x,i)=>near(x,a.punt[i]))&&K.zone(a.punt,q.zone);
  if(q.type==='kracht-pijl'){
   const d=q.a.eind.map((x,i)=>(x-q.a.begin[i])*q.schaal);
   return K.inVeld(q.a.begin)&&K.inVeld(q.a.eind)&&K.len(a.v)>1e-6&&q.schaal>0&&q.a.begin.every((x,i)=>near(x,a.punt[i]))&&d.every((x,i)=>near(x,a.v[i]))&&K.zone(a.punt,q.zone);
  }
  return false;
 }catch(e){return false;}
};
const result=parts=>({pt:parts.reduce((s,p)=>s+(p[1]?p[2]:0),0),criteria:parts.map(([naam,goed,punten])=>({naam,goed,punten})),msg:parts.filter(p=>!p[1]).map(p=>p[0]).join(' ')});
K.goedGetal=(q,v)=>{const n=K.lees(v,q.eenheid);return near(n,q.a,q.tol??Math.max(1e-8,Math.abs(q.a)*.001));};
K.scoreGetal=(q,v)=>result([['Controleer de waarde en de eenheid.',K.goedGetal(q,v),q.p]]);
K.scoreVelden=(q,v)=>result(q.velden.map((f,i)=>[`Controleer ${f.label.toLowerCase()} en de eenheid.`,K.goedGetal(f,v?.waarden?.[i]),1]));
K.scoreVector=(q,v)=>result([0,1].map(i=>[`Controleer de ${i?'verticale':'horizontale'} component, inclusief het teken.`,near(K.lees(v?.componenten?.[i],'N'),q.a[i],1e-6),1]));
K.scorePunt=(q,v)=>result([['Wijs het natuurkundig juiste aangrijpingspunt aan, of vul de coördinaten in.',K.zone(readPoint(v?.punt),q.zone),q.p]]);
K.scorePijl=(q,v)=>{
 const a=readPoint(v?.begin),b=readPoint(v?.eind),valid=K.inVeld(a)&&K.inVeld(b),d=valid?b.map((x,i)=>x-a[i]):null,len=d?K.len(d):NaN,doel=q.a.eind.map((x,i)=>x-q.a.begin[i]),targetLen=K.len(doel);
 const nonzero=valid&&len>1e-6,angle=nonzero?Math.acos(Math.max(-1,Math.min(1,(d[0]*doel[0]+d[1]*doel[1])/(len*targetLen))))*180/Math.PI:NaN;
 return result([[q.vrij?'Plaats een niet-lege pijl volledig binnen het werkvlak.':'Controleer het aangrijpingspunt van de kracht.',valid&&!!nonzero&&(q.vrij||K.zone(a,q.zone)),1],['Controleer richting én zin; de pijlpunt moet de juiste kant op wijzen.',nonzero&&angle<=q.hoekMarge+1e-8,1],['Controleer de pijllengte met de krachtenschaal.',nonzero&&Math.abs(len-targetLen)<=q.lengteMarge+1e-8,1]]);
};
})();
