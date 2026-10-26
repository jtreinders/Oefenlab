// Schematisch star H₂O: modelafstanden zijn geen werkelijke schaal.
const half=104.5*Math.PI/360;
export const H2O=Object.freeze({angle:104.5,atoms:Object.freeze([
 Object.freeze({element:'O',color:'#dc322f',radius:.24,p:Object.freeze([0,0,0])}),
 ...[-1,1].map(sign=>Object.freeze({element:'H',color:'#ffffff',radius:.15,p:Object.freeze([sign*.42*Math.sin(half),.42*Math.cos(half),0])}))
])});
export function atoms(m){const c=Math.cos(m.rotation),s=Math.sin(m.rotation);return H2O.atoms.map(a=>({...a,p:[m.p[0]+a.p[0]*c-a.p[1]*s,m.p[1]+a.p[0]*s+a.p[1]*c,m.p[2]]}));}
export function createState(){return {phase:'ice',time:0,speed:1,playing:false,molecules:[],temperature:20};}
export function setPhase(s,phase){s.phase=phase;s.time=0;s.molecules=[];let id=0;
 // Twee versprongen lagen van open zeshoekige ringen: geen kubische pakking.
 if(phase==='ice'){for(let z=0;z<2;z++)for(let ring=0;ring<2;ring++)for(let k=0;k<6;k++){const a=k*Math.PI/3;const p=[(ring?1.8:-1.8)+1.25*Math.cos(a),1.25*Math.sin(a),z? 1.2:-1.2];s.molecules.push(molecule(id++,p));}}
 else {const n=24,min=phase==='liquid'?.67:1.05,extent=phase==='liquid'?2.05:3.8;let seed=17;const rand=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;};for(let i=0;i<n;i++){let p;for(let tries=0;tries<10000;tries++){p=[(rand()-.5)*extent*2,(rand()-.5)*extent*1.3,(rand()-.5)*extent];if(s.molecules.every(m=>Math.hypot(...p.map((v,j)=>v-m.p[j]))>min))break;}const m=molecule(id++,p);m.v=[rand()-.5,rand()-.5,rand()-.5];s.molecules.push(m);}}
 return s;
}
function molecule(id,p){return {id,p:[...p],home:[...p],rotation:id*2.399,initialRotation:id*2.399,v:[.2,.3,.15]};}
export function step(s,dt){if(!s.playing)return;const d=Math.min(dt,.05)*s.speed;s.time+=d;
 for(const m of s.molecules){if(s.phase==='ice'){m.p=m.home.map((v,j)=>v+.045*Math.sin(s.time*5+m.id+j));m.rotation=m.initialRotation+.07*Math.sin(s.time*4+m.id);}
 else {const speed=s.phase==='gas'?2.3:.55,bounds=s.phase==='gas'?[3.8,2.47,1.9]:[2.05,1.33,1.025];for(let j=0;j<3;j++){m.p[j]+=m.v[j]*d*speed;if(Math.abs(m.p[j])>bounds[j]){m.p[j]=Math.sign(m.p[j])*bounds[j];m.v[j]*=-1;}}m.rotation+=d*(m.id%2?1:-1)*speed;}}
 if(s.phase!=='ice')for(let i=0;i<s.molecules.length;i++)for(let j=i+1;j<s.molecules.length;j++){const a=s.molecules[i],b=s.molecules[j],delta=a.p.map((v,k)=>v-b.p[k]),r=Math.hypot(...delta);if(r>0&&r<.55){const n=delta.map(v=>v/r),relative=a.v.reduce((sum,v,k)=>sum+(v-b.v[k])*n[k],0);if(relative<0)for(let k=0;k<3;k++){a.v[k]-=relative*n[k];b.v[k]+=relative*n[k];}}}
}
export const submerged=(iceDensity=.917,waterDensity=.998)=>Math.min(1,iceDensity/waterDensity);
export const level=t=>60+2*t;
export const calibrated=(h,zero,hundred)=>100*(h-zero)/(hundred-zero);
export function validCalibration(z,h){return Number.isFinite(z)&&Number.isFinite(h)&&Math.abs(z-level(0))<=2&&Math.abs(h-level(100))<=2;}
export function record(progress,q,correct,helped,first){const g=progress[q.goal]??={evidence:[],tries:0};g.tries++;if(correct&&!helped&&first&&!g.evidence.includes(q.family))g.evidence.push(q.family);return g;}
export const sufficient=g=>new Set(g?.evidence||[]).size>=2;

// Hulplijnen markeren de open rangschikking, geen volledige waterstofbrugberekening.
export function crystalEdges(s){if(s.phase!=='ice')return [];const edges=[];for(let layer=0;layer<2;layer++)for(let ring=0;ring<2;ring++)for(let k=0;k<6;k++){const i=layer*12+ring*6+k;edges.push([i,layer*12+ring*6+(k+1)%6]);}for(let i=0;i<12;i+=2)edges.push([i,i+12]);return edges;}
