// Vrije verkenner, onafhankelijk van route, verkeersscore en voorrangsbeoordeling.
const PROFIEL = Object.freeze({voet:{v:1.55,ruw:.85,a:2.4,r:.22,l:.25,helling:.55},fiets:{v:4.7,ruw:.55,a:1.5,r:.33,l:.8,helling:.28},ebike:{v:6,ruw:.6,a:1.8,r:.36,l:.85,helling:.28},fatbike:{v:6,ruw:.72,a:1.8,r:.42,l:.9,helling:.32},auto:{v:8,ruw:.45,a:2,r:.9,l:2.05,helling:.22}});
const clamp=(v,l,h)=>Math.max(l,Math.min(h,v)), norm=h=>Math.atan2(Math.sin(h),Math.cos(h));
const hard=new Set(['asfalt','klinkers','fiets','parkeer','stoep']);
export const terreinSoorten=Object.keys(PROFIEL);
export class Terrein {
 constructor(soort,[x,y,z],h=0){if(!PROFIEL[soort]||![x,y,z,h].every(Number.isFinite))throw Error('Ongeldige verkenner');this.soort=soort;this.p=PROFIEL[soort];this.vrij=true;this.S={len:this.p.l*2,br:this.p.r*2,b:2};this.hel=0;this.sa=0;this.pas=[];this.volgPas=0;this.begin=[x,y,z,h];this.reset();}
 reset(){[this.x,this.y,this.z,this.h]=this.begin;this.v=0;this.acc=0;this.grondsoort='grond';this.bericht='';this.kijk=0;this.ogen=false;this.nu=null;}
 stil(){this.v=0;this.acc=0;}
 // Test rondom het echte lichaam/voertuig, niet alleen het middelpunt.
 voetafdruk(x,y,h){const {l,r}=this.p,c=Math.cos(h),s=Math.sin(h);return [[x,y],...[-l,l].flatMap(a=>[-r,r].map(b=>[x+a*c-b*s,y+a*s+b*c]))];}
 plek(x,y,h,meet,dek,obstakel){const punten=this.voetafdruk(x,y,h);if(punten.some(([a,b])=>!dek(a,b)||obstakel(a,b,.12)))return null;const L=punten.map(([a,b])=>meet(a,b));if(L.some(q=>!q||!Number.isFinite(q.z)))return null;
 // Een gewone stoeprand (19 cm) mag te voet en op de fiets; een auto houdt zijn lage vrije hoogte.
 const z=L[0].z, d=Math.hypot(x-this.x,y-this.y), max=Math.max(...L.map(q=>q.z)),min=Math.min(...L.map(q=>q.z));if(Math.abs(z-this.z)>Math.max(this.soort==='auto'?.15:.22,this.p.helling*d)||max-min>Math.max(.24,this.p.helling*2*this.p.l))return null;return L[0];}
 stap(dt,I,meet,dek,obstakel){dt=clamp(Number.isFinite(dt)?dt:0,0,.05);const P=this.p,voor=clamp(I.voor||0,-1,1),draai=clamp(I.draai||0,-1,1),doel=voor*(voor<0?Math.min(1.7,P.v):P.v)*(hard.has(this.grondsoort)?1:P.ruw), v0=this.v;
 this.v+=clamp(doel-this.v,-P.a*dt,P.a*dt);this.acc=dt?(this.v-v0)/dt:0;
 const dh=draai*dt*(this.soort==='voet'?1.7:Math.min(1.1,Math.abs(this.v)*.42))*((this.soort!=='voet'&&this.v<0)?-1:1),h=norm(this.h+dh),x=this.x+Math.cos(h)*this.v*dt,y=this.y+Math.sin(h)*this.v*dt;
 if(!voor&&!draai&&Math.abs(this.v)<.015){this.v=0;return;}
 const q=this.plek(x,y,h,meet,dek,obstakel);
 if(!q){this.stil();this.bericht='Geen vrije ondergrond hier. Draai om of kies terug naar start.';return;}
 this.x=x;this.y=y;this.z=q.z;this.h=h;this.grondsoort=q.soort;this.bericht='';}
}

