const {E}=require('./test.js');
function sim(h,mode,N,opts){opts=opts||{};const st=E.newGame(h,mode,opts.start);const m=st.model;
 if(opts.kill)opts.kill.forEach(id=>{const i=m.idx[id];st.B[i]=0;st.extinct[i]=true;});
 if(opts.ctl)Object.assign(st.controls,opts.ctl);
 let mn=st.B.map(()=>9),mx=st.B.map(()=>0),o2min=100,ext=[];
 for(let r=0;r<N;r++){const ev=opts.ev&&opts.ev[r]; const R=E.nextRound(st,ev||null);
  st.B.forEach((b,i)=>{const x=b/m.P[i].B0;if(!st.extinct[i]){mn[i]=Math.min(mn[i],x);mx[i]=Math.max(mx[i],x);}});
  o2min=Math.min(o2min,st.o2);R.newExt.forEach(i=>ext.push(m.P[i].id+'@'+st.ronde));}
 const end=m.P.map((p,i)=>p.id+':'+(st.extinct[i]?'X':Math.round(100*st.B[i]/p.B0))).join(' ');
 const t=E.totals(st),t0=st.total0;
 return {end,mn,mx,o2min,ext,st,bal:(t.C/t0.C).toFixed(5)+'/'+(t.N/t0.N).toFixed(5)};}
function rep(label,r){console.log('\n##',label,'| ext:',r.ext.join(',')||'-','| o2min',r.o2min.toFixed(0),'| bal',r.bal);console.log('  end',r.end);}
const args=process.argv.slice(2);
let which=args[0]||'all';
if(require.main!==module)which='none';
if(which==='all'||which==='casc'){
 rep('bos zonder wolf 30',sim('bos','simpel',30,{kill:['wolf']}));
 rep('bos zonder wolf+vos 30',sim('bos','simpel',30,{kill:['wolf','vos']}));
 rep('zee zonder kabeljauw 30',sim('noordzee','simpel',30,{kill:['kabeljauw']}));
 rep('zee zonder kabeljauw+zeehond',sim('noordzee','simpel',30,{kill:['kabeljauw','zeehond']}));
}
if(which==='all'||which==='slid'){
 for(const h of ['bos','noordzee']) for(const c of [{zon:0},{zon:0.3},{zon:2},{regen:0},{regen:0.5},{regen:2},{mens:0.5},{mens:1}]) rep(h+' '+JSON.stringify(c)+' 20r',sim(h,'simpel',20,{ctl:c}));
}
if(which==='all'||which==='ev'){
 for(const h of ['bos','noordzee']) for(const mode of ['simpel','complex']){
  for(const e of ECO_DATA[h].events){const r=sim(h,mode,15,{ev:{2:e.id}});
   const m=r.st.model;const lo=m.P.map((p,i)=>[p.id,r.mn[i]]).sort((a,b)=>a[1]-b[1]).slice(0,3).map(x=>x[0]+Math.round(100*x[1]));
   const hi=m.P.map((p,i)=>[p.id,r.mx[i]]).sort((a,b)=>b[1]-a[1]).slice(0,3).map(x=>x[0]+Math.round(100*x[1]));
   console.log(h,mode,e.id.padEnd(13),'min',lo.join(' '),'| max',hi.join(' '),'| o2min',r.o2min.toFixed(0),'| ext',r.ext.join(',')||'-','| bal',r.bal);}}
}
if(which==='all'||which==='cx'){
 for(const h of ['bos','noordzee']) for(const s of [{co2:0.5},{co2:2},{n:0.25},{n:3}]) rep(h+' complex start '+JSON.stringify(s),sim(h,'complex',25,{start:s}));
 rep('bos complex gif 2x',sim('bos','complex',25,{ev:{2:'gif',3:'gif'}}));
 rep('zee complex eutro+regen2',sim('noordzee','complex',15,{ev:{2:'eutro'},ctl:{regen:2}}));
 rep('zee complex n3 eutro',sim('noordzee','complex',15,{ev:{2:'eutro'},start:{n:3}}));
 rep('zee simpel eutro x2',sim('noordzee','simpel',15,{ev:{2:'eutro',3:'eutro'}}));
}
module.exports={sim,rep};
