/* Apart stoffenmodel zodat bos/zee ongewijzigd blijven. Alle C/N-stromen worden geboekt.
 * Eén ronde = jaar, 600 substeps. Fosfaat voldoende verondersteld, NH4/NO3 samen.
 */
(function(E){
'use strict';
const baseNew=E.newGame,baseNext=E.nextRound,clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const CUE=.3,NC=.2;
function sync(s){s.det=s.land.det+s.water.det;s.detN=s.land.detN+s.water.detN;s.nit=s.land.nit+s.water.nit;s.Bd=s.land.Bd+s.water.Bd;}
function poolFor(s,p){return s[p.s.zone||'land'];}
function setup(s){const m=s.model;const zones={land:{input:0,inputN:0,wormI:0,up:0},water:{input:0,inputN:0,wormI:0,up:0}};
 m.P.forEach(p=>{let z=zones[p.s.zone];if(p.prod){z.input+=p.m*p.B0;z.inputN+=p.m*p.B0*p.nc;z.up+=p.gross*p.nc;}else{let inputN=p.diet.reduce((v,d)=>v+p.I*d.share*m.P[d.j].nc,0);if(p.s.groep==='detritivoor'){z.wormI+=p.I;inputN=p.I*.09;}z.input+=p.f*p.I+p.mu*p.B0;z.inputN+=p.f*inputN+p.mu*p.B0*p.nc;}});
 for(const name of ['land','water']){const z=zones[name],use=Math.max(1,(z.input-z.wormI)/(1-CUE)),det=use*(name==='land'?1.5:.6),Bd=det*.03;const nc=Math.max(.07,Math.min(.14,(z.inputN+CUE*use*NC)/(use+z.wormI)));
 s[name]={det,detN:det*nc,nit:Math.max(10,z.up*.5),Bd};m[name]={det0:det,Bd0:Bd,nit0:s[name].nit,use,mu:CUE*use/Bd,cmax:use/(Bd*.3),H:det*(.7/.3)};}
 s.meadowTotals={runoff:0,grassYield:0,minO2:80};s.controls={zon:1,regen:1,mens:0,maaien:0,buffer:false};s.meadowReport={runoff:0,mowC:0,mestN:0,mestC:0,mineralLand:0,mineralWater:0,shadeLand:1,shadeWater:1};sync(s);m.dec.B0=s.Bd;m.eq.Det=s.det;m.eq.nit=s.nit;s.start={nit:s.nit,co2:s.co2};s.total0=E.totals(s);s.history=[];history(s,null);
}
function history(s,R){s.history.push({ronde:s.ronde,B:s.B.slice(),Bd:s.Bd,o2:s.o2,tot:E.totals(s),event:R?R.eventId:null,landN:s.land.nit,waterN:s.water.nit,runoff:R?R.meadow.runoff:0,mowC:R?R.meadow.mowC:0});}
E.newGame=function(h,mode,opts){const s=baseNew(h,h==='weide'?'complex':mode,opts);if(h==='weide'){setup(s);const f=opts&&opts.n||1;s.land.nit*=f;s.water.nit*=f;sync(s);s.total0=E.totals(s);s.history=[];history(s,null);}return s;};
function manure(s,amount,R){const c=400*amount,n=32*amount;s.land.det+=c;s.land.detN+=n*.7;s.land.nit+=n*.3;s.importC+=c;s.importN+=n;R.meadow.mestN+=n;R.meadow.mestC+=c;}
function remove(s,id,f,R){let i=s.model.idx[id],p=s.model.P[i],x=s.B[i]*f;s.B[i]-=x;s.exportC+=x;s.exportN+=x*p.nc;R.harvest[i]+=x;R.harvC+=x;R.meadow.mowC+=p.s.zone==='land'?x:0;}
E.nextRound=function(s,event){if(s.hab!=='weide')return baseNext(s,event);
const m=s.model,P=m.P,n=m.n,dt=1/600,R={eventId:event||null,event:Array(n).fill(0),eventGain:Array(n).fill(0),gain:Array(n).fill(0),death:Array(n).fill(0),harvest:Array(n).fill(0),hunger:Array(n).fill(0),satAvg:Array(n).fill(0),predBy:Array.from({length:n},()=>Array(n).fill(0)),start:s.B.slice(),o2min:s.o2,newExt:[],unlocked:[],uitleg:[],eatC:0,growC:0,faeC:0,respCons:0,fixC:0,decResp:0,decUp:0,harvC:0,F:{pm:Array(n).fill(1)},meadow:{runoff:0,mowC:0,mestN:0,mestC:0,mineralLand:0,mineralWater:0,shadeLand:1,shadeWater:1}};
if(event){s.eventsUsed.push({ronde:s.ronde+1,id:event});if(event==='mestpiek')manure(s,2,R);if(event==='plensbui')s.mods.push({id:event,rondes:2,eff:{}});if(event==='kroosoogst')remove(s,'kroos',.7,R);if(event==='hooien'){remove(s,'raaigras',.5,R);remove(s,'pinkster',.3,R);}}
const wet=s.mods.some(x=>x.id==='plensbui')?2:1;
for(let k=0;k<600;k++){
 manure(s,s.controls.mens*dt,R);
 const runoff=Math.min(s.land.nit*.2,dt*.7*s.controls.regen*wet*(s.controls.buffer?.25:1)*Math.max(0,s.land.nit-m.land.nit0));s.land.nit-=runoff;s.water.nit+=runoff;R.meadow.runoff+=runoff;
 const rr=id=>s.B[m.idx[id]]/P[m.idx[id]].B0;
 const shadeL=Math.exp(-1.8*Math.max(0,rr('raaigras')-1)),shadeW=Math.exp(-.75*Math.max(0,rr('slootalg')-1)-1.1*Math.max(0,rr('kroos')-1));R.meadow.shadeLand+=shadeL*dt;R.meadow.shadeWater+=shadeW*dt;
 const dB=Array(n).fill(0),remaining=s.B.map(b=>.35*b);
 for(let i=0;i<n;i++){
 const p=P[i];if(p.prod||s.extinct[i])continue;const z=poolFor(s,p),worm=p.groep==='detritivoor';let fsum=worm?z.det/m.land.det0:p.diet.reduce((v,d)=>v+d.w*s.B[d.j],0);const sat=fsum/(fsum+p.H),want=dt*p.cmax*s.B[i]*sat;R.satAvg[i]+=sat*dt;let intake=0,IN=0;
 if(worm){intake=Math.min(want,z.det*.2);IN=intake*z.detN/Math.max(z.det,1e-12);z.det-=intake;z.detN-=IN;}
 else p.diet.forEach(d=>{const c=Math.min(remaining[d.j],fsum>0?want*d.w*s.B[d.j]/fsum:0);remaining[d.j]-=c;dB[d.j]-=c;intake+=c;IN+=c*P[d.j].nc;R.predBy[d.j][i]+=c;});
 const growth=Math.min(p.e*intake,(1-p.f)*IN/p.nc),fae=p.f*intake,resp=intake-growth-fae,exN=IN*(1-p.f)-growth*p.nc;dB[i]+=growth;R.gain[i]+=growth;z.det+=fae;z.detN+=p.f*IN;z.nit+=exN;s.co2+=resp;R.eatC+=intake;R.growC+=growth;R.faeC+=fae;R.respCons+=resp;
 const hunger=1+1.5*clamp((.6-sat/.3)/.6,0,1);R.hunger[i]+=(hunger-1)*dt;const o2=p.s.o2?1+p.s.o2*(4*clamp((50-s.o2)/50,0,1)+35*clamp((15-s.o2)/15,0,1)):1;
 const death=Math.min(remaining[i],dt*(p.mLin*hunger*o2+p.q*s.B[i])*s.B[i]);remaining[i]-=death;dB[i]-=death;z.det+=death;z.detN+=death*p.nc;R.death[i]+=death;
 }
 for(let i=0;i<n;i++){
 const p=P[i];if(!p.prod||s.extinct[i])continue;const z=poolFor(s,p),z0=m[p.s.zone],fn=2*z.nit/(z.nit+z0.nit0),fc=1.3*s.co2/(s.co2+.3*m.eq.co2);let light=s.controls.zon<=1?s.controls.zon:1+.4*(s.controls.zon-1),kf=1;
 if(p.id==='pinkster'){light*=shadeL;kf=shadeL;}
 if(p.id==='hoornblad'){light*=shadeW;kf=shadeW;}
 if(p.id==='slootalg')light*=Math.exp(-.9*Math.max(0,rr('kroos')-1));
 if(p.s.zone==='land')kf*=.25+.75*Math.min(s.controls.regen,1.2);
 const response=p.id==='raaigras'?Math.pow(fn,1.5):fn;const K=p.K*Math.max(.1,kf*response),want=dt*p.r*light*response*fc*s.B[i]*Math.max(0,1-s.B[i]/K);
 const grow=Math.max(0,Math.min(want,s.co2*.15,z.nit*.15/p.nc));dB[i]+=grow;s.co2-=grow;z.nit-=grow*p.nc;R.gain[i]+=grow;R.fixC+=grow;
 const death=Math.min(remaining[i],dt*(p.m*s.B[i]+.8*Math.max(0,s.B[i]-K)));remaining[i]-=death;dB[i]-=death;z.det+=death;z.detN+=death*p.nc;R.death[i]+=death;
 if(p.s.zone==='land'){const cut=Math.min(remaining[i],dt*s.controls.maaien*(p.id==='raaigras'?.65:.9)*s.B[i]);remaining[i]-=cut;dB[i]-=cut;s.exportC+=cut;s.exportN+=cut*p.nc;R.harvest[i]+=cut;R.harvC+=cut;R.meadow.mowC+=cut;}
 }
 s.B=s.B.map((b,i)=>Math.max(0,b+dB[i]));
 let waterResp=0;
 for(const name of ['land','water']){const z=s[name],q=m[name],uptake=Math.min(z.det*.2,dt*q.cmax*z.Bd*z.det/(z.det+q.H)),nc=z.detN/Math.max(z.det,1e-12),un=uptake*nc,growth=Math.max(0,Math.min(CUE*uptake,(un+.15*z.nit)/NC)),minN=un-growth*NC,resp=uptake-growth,death=Math.min(z.Bd*.2,dt*q.mu*(.7+.3*z.Bd/q.Bd0)*z.Bd);z.det-=uptake;z.detN-=un;z.Bd+=growth-death;z.det+=death;z.detN+=death*NC;z.nit+=minN;s.co2+=resp;R.decResp+=resp;R.decUp+=uptake;R.meadow[name==='land'?'mineralLand':'mineralWater']+=minN;if(name==='water')waterResp=resp;
 // Small, explicit export of excess mineral nitrogen. Never deletes atoms.
 const loss=dt*.04*Math.max(0,z.nit-q.nit0);z.nit-=loss;s.exportN+=loss;
 }
 const demand=waterResp/dt/((1-CUE)*m.water.use),cover=Math.exp(-.65*Math.max(0,rr('kroos')-1));s.o2=clamp(s.o2+dt*(2*cover*(100-s.o2)-40*Math.pow(Math.max(0,demand),1.4)),0,100);R.o2min=Math.min(R.o2min,s.o2);
}
R.meadow.shadeLand-=1;R.meadow.shadeWater-=1;s.mods.forEach(x=>x.rondes--);s.mods=s.mods.filter(x=>x.rondes>0);s.ronde++;
P.forEach((p,i)=>{if(!s.extinct[i]&&s.B[i]<p.B0*(p.prod?.01:.02)){const z=poolFor(s,p);z.det+=s.B[i];z.detN+=s.B[i]*p.nc;s.B[i]=0;s.extinct[i]=true;R.newExt.push(i);s.extinctLog.push({ronde:s.ronde,i});}if(R.start[i]<=0)return;const ch=s.B[i]/R.start[i]-1;let why=[];if(R.newExt.includes(i))why.push('lokaal uitgestorven');if(R.harvest[i]>0&&ch<0)why.push('biomassa gemaaid of geoogst en afgevoerd');if(p.id==='pinkster'&&R.meadow.shadeLand<.85&&ch<0)why.push('het dichtere grasdek neemt licht en groeiruimte weg');if(p.id==='hoornblad'&&R.meadow.shadeWater<.85&&ch<0)why.push('algen en kroos nemen licht weg');if(!p.prod&&ch<0&&R.satAvg[i]<.27)why.push('minder beschikbaar voedsel');if(p.s.o2&&ch<0&&R.o2min<50)why.push('zuurstoftekort in de sloot');if(p.prod&&ch>0&&R.meadow.mestN>0)why.push('meer voedingsstoffen kunnen de groei versterken');R.uitleg.push({i,ch,redenen:why.slice(0,2)});});R.uitleg.sort((a,b)=>Math.abs(b.ch)-Math.abs(a.ch));
s.meadowTotals.runoff+=R.meadow.runoff;s.meadowTotals.grassYield+=R.harvest[m.idx.raaigras];s.meadowTotals.minO2=Math.min(s.meadowTotals.minO2,R.o2min);s.meadowReport=R.meadow;sync(s);s.lastReport=R;history(s,R);
return R;
};
// Restore dynamic model constants after JSON saves, without resetting the live stocks.
E.restoreMeadow=function(s){const tmp=E.newGame('weide','complex',{});s.model=tmp.model;return s;};
})(ECO_ENGINE);
