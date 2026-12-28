import {controlsView,phases,profiles} from './model.js';
import {gasView} from '../turbinelab/beeld.js';
import {bolt,shaft} from '../machines/beeld.js';
import {repeat,frame,label,arrow,krachtenschaal,stream,group,hullFasteners,rotorDisk,rotorZij} from './tekenen.js';

const rad = Math.PI/180;
const bezier=(a,b,c,d,n=14)=>Array.from({length:n+1},(_,i)=>{const u=i/n,w=1-u;return [0,1].map(k=>w**3*a[k]+3*w*w*u*b[k]+3*w*u*u*c[k]+u**3*d[k]);});
const vloeiend=(x,a,b)=>{const u=Math.min(1,Math.max(0,(x-a)/(b-a)));return u*u*(3-2*u);};
// Omtrek van de vleugel met neusklep, welfklep en spoiler in beeldpunten, uit dezelfde maten als de tekening.
export function vleugelomtrek(p) {
  const pro=profiles[p.profile ?? 'Gewelfd'], h=pro.thickness*2.7, k=pro.camber*2;
  const flap=p.flap??0, slat=p.slat??0, spoiler=p.spoiler??0;
  const draai=(punten,graden,x,y)=>{const a=graden*rad;return punten.map(([u,v])=>[x+(u-x)*Math.cos(a)-(v-y)*Math.sin(a),y+(u-x)*Math.sin(a)+(v-y)*Math.cos(a)]);};
  const kwadraat=(a,c,b)=>bezier(a,[a[0]+(c[0]-a[0])*2/3,a[1]+(c[1]-a[1])*2/3],[b[0]+(c[0]-b[0])*2/3,b[1]+(c[1]-b[1])*2/3],b);
  const delen=[[...bezier([0,0],[3,-h*.56],[37,-h-k],[139,-h*.64-k]),...kwadraat([139,-h*.64-k],[232,-h*.38-k],[324,0]),
    ...kwadraat([324,0],[216,h*.28],[142,h*.4-k*.33]),...bezier([142,h*.4-k*.33],[65,h*.59],[12,h*.43],[0,0])]];
  if(slat)delen.push([[7,-17],[-10,-18],[-24,0],[-16,8],[3,11]].map(([x,y])=>[x-slat*.46,y-slat*.22]));
  if(flap)delen.push(draai([[285,-8],[317,-6],[327,1],[286,13]],flap,280,3).map(([x,y])=>[x+flap*.48,y+flap*.2]));
  if(spoiler)delen.push(draai([[219,-19],[265,-12],[266,-7],[219,-13]],-spoiler,219,-14));
  return delen.map(d=>draai(d,p.alpha*.72,170,0).map(([x,y])=>[x+137,y+182]));
}
// Stroomlijnen: de luchtstroom splitst bij de neus en sluit achter de vleugel. Lijnen dicht bij de vleugel volgen de vorm, lijnen verder weg steeds minder.
export function stroomlijnen(p,r) {
  const delen=vleugelomtrek(p), alle=delen.flat();
  const neus=alle.reduce((a,b)=>b[0]<a[0]?b:a), staart=alle.reduce((a,b)=>b[0]>a[0]?b:a);
  const rand=(x,kant)=>{
    let y=null;
    for(const d of delen)d.forEach((a,i)=>{
      const b=d[(i+1)%d.length];
      if((a[0]-x)*(b[0]-x)>0||a[0]===b[0])return;
      const v=a[1]+(b[1]-a[1])*(x-a[0])/(b[0]-a[0]);
      if(y===null||kant*(v-y)>0)y=v;
    });
    return y;
  };
  const buig=18*r.cl;
  const midden=x=>x<neus[0]?neus[1]+buig*.35*(1-vloeiend(x,20,neus[0])):staart[1]+buig*vloeiend(x,staart[0],staart[0]+190);
  const xs=Array.from({length:65},(_,i)=>i*10);
  // Eerst de wand zelf, daarna glad gemaakt zonder ooit in de vleugel te komen.
  const wand=kant=>{
    const ruw=xs.map(x=>x<=neus[0]||x>=staart[0]?midden(x):rand(x,kant)??midden(x));
    let glad=ruw;
    for(let n=0;n<6;n++)glad=glad.map((y,i)=>{const g=(glad[Math.max(0,i-1)]+2*y+glad[Math.min(xs.length-1,i+1)])/4;return kant<0?Math.min(g,ruw[i]):Math.max(g,ruw[i]);});
    return glad;
  };
  const los=x=>r.separation*34*vloeiend(x,neus[0]+90,neus[0]+240)*(1-.4*vloeiend(x,staart[0]+40,640));
  return [-1,1].flatMap(kant=>{
    const w=wand(kant), ver=neus[1]+buig*.35;
    return [9,29,51,75,101].map((afstand,rij)=>{
      const volg=Math.exp(-afstand/95);
      // Boven een vleugel met lift stroomt de lucht sneller: de lijnen liggen daar dichter op elkaar.
      return {kant,punten:xs.map((x,i)=>{
        const bij=vloeiend(x,neus[0]-60,neus[0]+60)*(1-vloeiend(x,staart[0]-120,staart[0]+80));
        const dicht=1-Math.max(-.3,Math.min(.42,-kant*r.cl*.24))*bij*volg;
        const y=ver+(w[i]-ver)*volg+kant*afstand*dicht+(kant<0?-los(x)*volg:0);
        const vrij=w[i]+kant*(4+6*rij)+(kant<0?-los(x):0);
        return [x,kant<0?Math.min(y,vrij):Math.max(y,vrij)];
      })};
    });
  });
}
function wing(p,r,t,highLift=false) {
  const pro = profiles[p.profile ?? 'Gewelfd'];
  const height = pro.thickness*2.7;
  const camber = pro.camber*2;
  const flap=p.flap??0, slat=p.slat??0, spoiler=p.spoiler??0;
  const x = 137, y=182;
  const shape=`M0 0C3 ${-height*.56} 37 ${-height-camber} 139 ${-height*.64-camber}Q232 ${-height*.38-camber} 324 0Q216 ${height*.28} 142 ${height*.4-camber*.33}C65 ${height*.59} 12 ${height*.43} 0 0Z`;
  const stroomt=p.speed>0;
  const flow=stroomt?stroomlijnen(p,r).map(({kant,punten})=>stream('M'+punten.map(([px,py])=>`${px} ${py.toFixed(1)}`).join('L'),
    t*(p.speed/45)*(1-kant*Math.max(-.3,Math.min(.4,r.cl*.2))),kant<0?'#327ba7':'#6f8d80')).join(''):'';
  const schaal=krachtenschaal([r.lift],84);
  const upper = r.cl>=0 ? '#3dabe0' : '#f0915f', lower = r.cl>=0 ? '#f0915f' : '#3dabe0';
  return frame()+`<g transform="rotate(${p.alpha*.72} 307 181)">
    <ellipse cx="306" cy="170" rx="211" ry="70" fill="url(#pressure)" opacity="${stroomt?Math.min(.9, Math.abs(r.cl)*.48):0}"
      transform="${r.cl<0?'translate(0 340) scale(1 -1)':''}"/></g>${flow}
    <g transform="translate(${x} ${y}) rotate(${p.alpha*.72} 170 0)">
    <path d="${shape}" fill="url(#white-metal)" stroke="#223b55" stroke-width="2.6"/>
    <path d="M37 -15Q104 ${-height*.61-camber} 259 -8L299 -3 256 4Q109 ${height*.36} 38 8Z" fill="none" stroke="#688196" stroke-width="1.25"/>
    <path d="M9 0H330" stroke="#547489" stroke-dasharray="7 5" opacity=".8"/>
    ${hullFasteners(62,-5,9,23)}
    ${highLift?`<path d="M7-17Q-20-19-24 0Q-16 13 3 11Q-8 1 7-17Z" transform="translate(${-slat*.46} ${-slat*.22})" fill="url(#white-metal)" stroke="#264e6b" stroke-width="2"/>
      <path d="M285-8Q317-7 327 1L286 13Q274 9 277 2Z" transform="translate(${flap*.48} ${flap*.2}) rotate(${flap} 280 3)" fill="url(#white-metal)" stroke="#315572" stroke-width="2"/>
      <path d="M219-19L265-12 266-7 219-13Z" transform="rotate(${-spoiler} 219 -14)" fill="#a86747" stroke="#664636" stroke-width="1.8"/>`:''}
    </g>`+
    (r.separation>.03&&p.speed>0?repeat(6,i=>{
      const x=456+i*28, y=174+(i%2?1:-1)*15*(.5+r.separation);
      return group(`rotate(${t*33+i*31} ${x} ${y})`,stream(`M${x-13} ${y-2}a13 10 0 1 0 14-8q-8 0-7 6`,t,'#713e71'));
    }):'')+
    (p.speed>0?schaal.pijl(308,172,r.lift>=0?-Math.PI/2:Math.PI/2,r.lift,'#11647d')+schaal.lijntje(572,50):'')+
    label(30,35,'Stroomrichting →')+label(608,318,!stroomt?'Geen luchtstroom: geen lift':r.separation>.03?'Stroming laat los':Math.abs(r.cl)<.05?'Zog loopt recht door':r.cl<0?'Zog buigt omhoog':'Zog buigt af','end')+(!stroomt?'':
    `<path d="M28 310h18" stroke="${upper}" stroke-width="5"/><path d="M28 331h18" stroke="${lower}" stroke-width="5"/>`+
    label(55,315,r.cl>=0?'Boven · lagere druk':'Boven · hogere druk')+label(55,336,r.cl>=0?'Onder · hogere druk':'Onder · lagere druk'));
}

function planeSide(cut=false) {
  return `<path d="M65 193L100 180 128 177 89 108 112 106 174 167 373 158Q458 153 505 174L536 199Q537 210 519 214L467 222H143Q100 217 65 193Z"
    fill="url(#white-metal)" stroke="#2e4a65" stroke-width="2"/>
    <path d="M105 203Q177 209 274 206H516L528 202 517 213 466 219H151Z" fill="#326e89"/>
    <path d="M133 174L101 187l57 11 66-6-5-7Z" fill="#98b9c9" stroke="#3a617a"/>
    <path d="M299 189L260 190 190 241 212 247 351 210 375 197Z" fill="url(#staal)" stroke="#36546a" stroke-width="2"/>
    <path d="M301 204L222 235 214 241 267 227" stroke="#4f6c81" fill="none"/>
    <path d="M322 215h46q19 0 19 14t-18 17h-47q-17-1-18-15t18-16Z" fill="url(#white-metal)" stroke="#3b556c" stroke-width="2"/>
    <ellipse cx="377" cy="230" rx="11" ry="13" fill="#314c63"/><ellipse cx="378" cy="230" rx="6" ry="9" fill="#6f94a8"/>
    <path d="M482 169l32 17-11 0-27-10Z" fill="#25495f"/>
    ${repeat(27,i=>`<path d="M${208+i*9} 174h4v6h-4Z" fill="#274960"/>`)}
    <path d="M181 170h15v23h-15Z M456 165h16v26h-16Z" stroke="#64829a" fill="none"/>
    ${cut?`<path d="M199 181H454Q475 181 476 194L468 206H201Z" fill="#cfeef4" stroke="#4e7e98"/> ${repeat(12,i=>`<path d="M${218+i*20} 186v12h10M${220+i*20} 196v6" stroke="#346483" stroke-width="2" fill="none"/>`)}`:''}`;
}
function flight(p,r,t) {
  // Stuwkracht en weerstand zijn veel kleiner dan lift en gewicht: ze hebben een eigen schaal.
  const schaal=krachtenschaal([r.weight,r.lift],105), langs=krachtenschaal([r.thrust,r.drag],105);
  const x=322,y=184,a=-p.path*rad;
  const vector=(value,angle,ch,s=schaal)=>s.pijl(x,y,angle,value,ch,3.8);
  const yShift=12*Math.sin(t*.7);
  return frame()+repeat(5,i=>stream(`M15 ${78+i*54}H${96+i*9}M491 ${78+i*54}H626`,t*r.speed/50,'#497b99'))+
    group(`translate(39 ${-6+yShift}) translate(300 188) rotate(${-p.path-p.alpha*.33}) scale(.87) translate(-300 -188)`,planeSide())+
    vector(r.weight,Math.PI/2,'#9b3429')+vector(r.lift,a+(r.lift>=0?-1:1)*Math.PI/2,'#126585')+
    vector(r.thrust,a,'#176c53',langs)+vector(r.drag,a+Math.PI,'#823e73',langs)+
    label(331,62,'Lift')+label(511,167,'Stuwkracht')+label(128,166,'Weerstand','end')+label(333,300,'Gewicht')+
    label(34,326,'Vliegbaan en krachten')+label(626,28,'Lift en gewicht','end')+schaal.lijntje(618,50)+label(626,98,'Stuwkracht en weerstand','end')+langs.lijntje(618,116);
}

const aircraftMesh = [
  ['#839eb3',[[-25,-15,3],[41,-150,-9],[64,-155,-9],[40,-65,5],[29,-15,9]]],
  ['#a4bbcb',[[-25,15,3],[41,150,-9],[64,155,-9],[40,65,5],[29,15,9]]],
  ['#7895ab',[[88,-6,9],[116,-58,7],[135,-61,7],[124,-13,15]]],
  ['#9bb2c4',[[88,6,9],[116,58,7],[135,61,7],[124,13,15]]],
  ['#b2c9d7',[[-135,0,8],[-95,-19,7],[55,-19,5],[122,-7,8],[149,0,15],[122,7,8],[55,19,5],[-95,19,7]]],
  ['#dcebf1',[[-135,0,8],[-99,-15,16],[54,-15,19],[121,-6,15],[149,0,15],[121,6,15],[54,15,19],[-99,15,16]]],
  ['#3b6b85',[[-135,0,8],[-105,-9,16],[-95,-13,19],[-89,-5,22],[-115,0,18]]],
  ['#5b8399',[[-135,0,8],[-105,9,16],[-95,13,19],[-89,5,22],[-115,0,18]]],
  ['#7497ad',[[84,0,16],[108,0,71],[123,0,75],[137,0,16]]],
  ['#f1f5f7',[[105,0,62],[109,0,71],[122,0,75],[121,0,64]]]
];
function controls(p,r,t) {
  const view=point=>controlsView(r,point);
  const project=point=>view(point).slice(0,2);
  const depth=points=>points.reduce((sum,point)=>sum+view(point)[2],0)/points.length;
  const moving=[
    ['#bf744b',[[54,-93,-3],[62,-149,-8],[74,-148,-8+p.aileron*.43],[69,-93,-3+p.aileron*.43]]],
    ['#bf744b',[[54,93,-3],[62,149,-8],[74,148,-8-p.aileron*.43],[69,93,-3-p.aileron*.43]]],
    ['#c48854',[[119,-18,13],[135,-60,7],[144,-60,7+p.elevator*.41],[146,-17,13+p.elevator*.41]]],
    ['#c48854',[[119,18,13],[135,60,7],[144,60,7+p.elevator*.41],[146,17,13+p.elevator*.41]]],
    ['#cb9863',[[122,0,74],[127,p.rudder*.66,70],[145,p.rudder*.66,18],[137,0,16]]]
  ];
  // Teken van achter naar voor: de verre vleugel en motor achter de romp, de nabije ervoor.
  const polygon=(color,points)=>`<polygon points="${points.map(project).join(' ')}" fill="${color}" stroke="#345067" stroke-width="1.45" stroke-linejoin="round"/>`;
  const [ox,oy]=project([0,0,0]),[nx,ny]=project([-100,0,0]);
  const nose=Math.atan2(ny-oy,nx-ox)/rad+180;
  const fuselage=depth(aircraftMesh[5][1]);
  const items=[
    ...[...aircraftMesh,...moving].map(([color,points],i)=>[depth(points)+(i>=aircraftMesh.length?.5:0),polygon(color,points)]),
    [fuselage+.2,repeat(15,i=>{const [x,y]=project([-79+i*10,14,15]);return `<ellipse cx="${x}" cy="${y}" rx="3.3" ry="2.3" fill="#2a4d64"/>`;})],
    ...[-1,1].map(s=>{const [x,y]=project([15,s*43,-7]);return [view([15,s*43,-7])[2]+1,
      `<g transform="translate(${x} ${y}) rotate(${nose.toFixed(1)})"><path d="M-18-9H13Q21-9 22 0T13 9H-18Z" fill="url(#staal)" stroke="#385670"/><ellipse cx="-18" rx="5" ry="9" fill="#345369"/></g>`];})
  ].sort((a,b)=>a[0]-b[0]);
  return frame()+`<ellipse cx="320" cy="253" rx="164" ry="50" fill="#6b8ca6" opacity=".13"/>
    <path d="M0 215H640" stroke="#658aa4" stroke-dasharray="6 6" opacity=".65"/>
    ${items.map(item=>item[1]).join('')}
    ${arrow(...project([0,0,14]),...project([-170,0,14]),'#1d6684',2)}
    ${arrow(...project([0,0,14]),...project([0,175,14]),'#81642a',2)}
    ${arrow(...project([0,0,14]),...project([0,0,104]),'#7b4272',2)}
    ${p.speed?stream('M28 246H150M489 289H610',t*p.speed/65):''}
    ${(([x,y])=>label(x-6,y-8,'Langsas · rol','end'))(project([-170,0,14]))}
    ${(([x,y])=>label(x+10,y+18,'Dwarsas · stamp'))(project([0,175,14]))}
    ${(([x,y])=>label(x+8,y-6,'Topas · gier'))(project([0,0,104]))}
    ${label(320,327,'Oranje · beweegbare stuurvlakken','middle')}`;
}
function jet(p,r,t) {
  const svg=gasView(p,r,t,{overlay:'Doorsnede',flow:true,labels:true},p.type==='Turboprop'?'prop':'jet');
  return frame()+svg+label(320,353,'Lucht → compressie → warmte → expansie','middle');
}
// Vier cilinders boven de as: de zuigers duwen via de drijfstangen de krukas rond.
function zuigers(graden) {
  return repeat(4,i=>{
    const x=362+i*50, a=(graden+[0,180,180,0][i])*rad, px=x+9*Math.sin(a), py=196-9*Math.cos(a), top=py-Math.sqrt(34**2-(px-x)**2);
    return `<path d="M${x-16} 142h32v38h-32Z" fill="#dce8ee" stroke="#385064" stroke-width="2"/><path d="M${x-13} 144h26v${Math.max(1,top-150).toFixed(1)}h-26Z" fill="#e6a878" opacity=".8"/>
      <path d="M${x} ${(top+2).toFixed(1)}L${px.toFixed(1)} ${py.toFixed(1)}" stroke="#344c60" stroke-width="5"/><path d="M${x-13} ${(top-6).toFixed(1)}h26v11h-26Z" fill="url(#staal)" stroke="#355367" stroke-width="1.5"/>
      <path d="M${x} 196L${px.toFixed(1)} ${py.toFixed(1)}" stroke="#6b7f8e" stroke-width="7" stroke-linecap="round"/><circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="4" fill="#22354a"/>`;
  })+'<path d="M340 196H560" stroke="#22354a" stroke-width="7"/><path d="M340 196H560" stroke="#b9c9d4" stroke-width="3.5"/><path d="M322 176v26h20v-26Z" fill="url(#gietwerk)" stroke="#385064"/>';
}
// Kleine gasturbine: lucht wordt samengeperst, verhit en drijft de turbine aan. Een reductiekast laat de propeller langzamer draaien.
function kleineTurbine(graden,t,aan) {
  const schijf=(x,h,n,kl)=>`<path d="M${x-5} ${182-h}h10v${2*h}h-10Z" fill="${kl}" stroke="#2b485d"/>`+repeat(n,i=>{const a=(graden+i*360/n)*rad;return Math.cos(a)>.08?`<path d="M${x-4} ${(182+h*Math.sin(a)).toFixed(1)}l8 ${(3*Math.cos(a)).toFixed(1)}" stroke="#22354a" stroke-width="1.4"/>`:'';});
  return `<path d="M318 158h34v48h-34Z" fill="url(#gietwerk)" stroke="#385064" stroke-width="2"/>${label(336,246,'Reductie','middle')}
    <path d="M362 142Q440 158 452 160H492Q520 156 560 144V220Q520 208 492 204H452Q440 206 362 222Z" fill="#e6f1f5" stroke="#385064" stroke-width="2"/>
    <path d="M352 182H556" stroke="#22354a" stroke-width="9"/><path d="M352 182H556" stroke="#b9c9d4" stroke-width="5"/>
    ${[[376,34],[394,30],[412,26],[430,22]].map(([x,h])=>schijf(x,h,12,'#a9c4d4')).join('')}
    ${aan?[164,200].map((y,k)=>repeat(3,i=>`<path d="M${452+i*13} ${y}q${6+3*Math.sin(t*9+i+k)} -5 12 0q-6 5 -12 0Z" fill="#f0832d"/>`)).join(''):''}
    ${[[506,24],[524,29],[542,33]].map(([x,h])=>schijf(x,h,12,'#c99b72')).join('')}
    ${aan?stream('M364 152Q440 170 470 164H500L558 154',t*2.5,'#2a6f94',1.4)+stream('M364 212Q440 194 470 200H500L558 210',t*2.5,'#2a6f94',1.4):''}`;
}
function propeller(p,r,t) {
  const schaal=krachtenschaal([r.thrust],108);
  const spin=p.rpm*t*.28;
  return frame()+
    (r.thrust>0?repeat(8,i=>{
      const y=60+i*31;
      return stream(`M13 ${y}Q164 ${y} 273 ${182+(y-182)*.83}T620 ${182+(y-182)*.65}`,t*(.6+r.induced/6));
    }):'')+
    `<path d="M303 128Q327 97 387 99H533L609 140 621 198 566 228H306Q282 186 303 128Z" fill="url(#white-metal)" stroke="#3f5b73" stroke-width="2.3"/>
    <path d="M322 135H558Q588 143 588 180V213H321Z" fill="url(#snede)" stroke="#566f80" stroke-width="1.5"/>
    <path d="M485 108l73 8 38 25h-115Z" fill="#355b75"/><path d="M529 115L519 140M552 118l-8 22" stroke="#b3c9d8" stroke-width="2"/>
    ${shaft(268,182,290,16)}
    ${p.type==='Turboprop'?kleineTurbine(spin*4,t,r.thrust>0):zuigers(spin*2)}
    ${rotorZij(284,182,70+p.diameter*11,spin,p.blade,{count:3,koorde:.17,kant:-1,naaf:.13})}
    ${r.thrust>0?schaal.pijl(196,286,Math.PI,r.thrust,'#146786')+schaal.lijntje(572,50):''}
    ${label(31,35,'Luchtstroming')}${label(471,272,p.type,'middle')}${label(88,311,'Stuwkracht')}`;
}

function heliBody(coax,t) {
  return `<path d="M156 242L98 200 68 130 82 125 120 184 246 204Q272 169 339 160Q413 158 446 201Q477 242 432 271L294 281Q248 275 231 242Z"
    fill="url(#white-metal)" stroke="#354d63" stroke-width="2.1"/>
    <path d="M253 208Q268 179 315 170H365Q411 179 430 206L393 215H335Z" fill="#365b72" stroke="#456b87"/>
    <path d="M323 171l-5 45m51-45 14 43m18-31 13 25" stroke="#a9c5d5" stroke-width="2.2"/>
    <path d="M180 217L253 229H445L447 243 421 256H267Z" fill="#397f8a"/>
    <path d="M274 274l-14 20m123-20-13 20M247 293h184q17 0 23-10M286 278v-25m107 15v-25" stroke="#31516a" stroke-width="4" fill="none"/>
    ${coax?'':rotorDisk(108,186,32,t*225,24,3,.96)}`;
}
function helicopter(p,r,t) {
  const phi=t*p.rpm*.026;
  const tiltX=p.cyclic*.65, tiltZ=p.lateral*.65, lift=p.collective*2.1;
  const cy=224-lift;
  const ring = (a,rr,top=0)=>[329+rr*Math.cos(a),cy+.36*rr*Math.sin(a)-top+(tiltX*Math.cos(a)+tiltZ*Math.sin(a))*rr/48];
  const loop = (rr,top) => repeat(49,i=>ring(i*Math.PI/24,rr,top).map(n=>n.toFixed(2)).join(',')+' ');
  const rotor = (direction,z) => repeat(4,i=>{
    const a=direction*phi+i*Math.PI/2, c=Math.cos(a),s=Math.sin(a);
    const pitch=p.collective+p.cyclic*c+p.lateral*s;
    const root=[329+27*c,112-z+11*s];
    const tip=[329+183*c,112-z+65*s];
    return `<path d="M329 ${112-z}L${root.join(' ')}L${tip[0]-s*8} ${tip[1]+c*5-pitch*.36}L${tip[0]+s*8} ${tip[1]-c*5+pitch*.36}L${root.join(' ')}Z" fill="url(#staal)" stroke="#304b5e" stroke-width="1.8"/>`;
  });
  const act = repeat(3,i=>{
    const a=(i*.66+.1)*Math.PI,[x,y]=ring(a,50);
    return `<path d="M${329+(x-329)*1.15} 269L${x} ${y}" stroke="#426078" stroke-width="7"/><path d="M${329+(x-329)*1.15} 269L${x} ${y}" stroke="#a7bac8" stroke-width="3"/>`;
  });
  const links=repeat(4,i=>{
    const a=phi+i*Math.PI/2,[x,y]=ring(a,39,9);
    const horn=[329+33*Math.cos(a),122+12*Math.sin(a)+(tiltX*Math.cos(a)+tiltZ*Math.sin(a))*.74];
    return `<path d="M${x} ${y}L${horn.join(' ')}" stroke="#a66c3f" stroke-width="4"/><circle cx="${x}" cy="${y}" r="4" fill="#f3c084" stroke="#76563b"/>`;
  });
  const coax=p.layout==='Coaxiaal';
  const schaal=krachtenschaal([r.lift],64);
  // Romp onder de rotormast: het dak (romp-x 339, y 160) valt op de mast (x 329) bij de tandwielkast.
  return frame()+group('translate(142.5 195) scale(.55)',heliBody(coax,t))+
    `<path d="M287 271H395L405 286H277Z" fill="url(#snede)" stroke="#587187"/>
    <path d="M324 274V${coax?68:98}H334V274Z" fill="url(#gietwerk)" stroke="#344f63"/>
    ${act}<polyline points="${loop(49,0)}" fill="none" stroke="#44637a" stroke-width="10"/>
    <polyline points="${loop(39,9)}" fill="none" stroke="#a66c3f" stroke-width="8"/>
    ${links}${rotor(1,0)}${coax?rotor(-1,37):''}${bolt(329,112,10)}
    ${r.lift>0?schaal.pijl(334,104,Math.atan2(-64,p.cyclic*3),r.lift,'#146d86')+schaal.lijntje(572,315):''}
    ${repeat(3,i=>stream(`M${460+i*24} ${p.mode==='Autorotatie'?262:150}v${p.mode==='Autorotatie'?-104:104}`,t,'#2b83a6'))}
    ${label(594,286,p.mode==='Autorotatie'?'Opstroming':'Rotorzog','end')}
    ${label(24,326,'Vaste ring · blauw')}${label(24,345,'Meedraaiende ring · brons')}`;
}

function landing(p,r,t) {
  const angle=(1-r.deploy)*69;
  // De zuigerstang van de cilinder zit met een pen aan de poot vast en schuift uit als de poot inklapt.
  const ax=345-4*Math.cos(angle*rad)+47*Math.sin(angle*rad), ay=148+4*Math.sin(angle*rad)+47*Math.cos(angle*rad), slag=Math.hypot(ax-234,ay-145);
  const compression=r.land ? r.stroke*Math.exp(-r.elapsed*2.1)*Math.sin(Math.min(Math.PI*.5,r.elapsed*8))*63 : 0;
  const rotation=r.distance*12;
  const braking=r.land && r.speed>0;
  const schaal=krachtenschaal([r.brake],110);
  return frame()+`<path d="M47 135Q129 91 199 92H537Q582 93 615 128L602 157H443L409 164H212L170 154H63Z" fill="url(#white-metal)" stroke="#385671" stroke-width="2.4"/>
    <path d="M204 131H448V164H204Z" fill="url(#snede)" stroke="#46627a"/>
    ${hullFasteners(235,143,12,16)}
    <path d="M346 146l${(1-r.deploy)*68+32} 21" stroke="#3f5e73" stroke-width="9"/>
    ${group(`translate(234 145) rotate(${(Math.atan2(ay-145,ax-234)/rad).toFixed(2)})`,`
      <rect x="-4" y="-9" width="104" height="18" rx="4" fill="#f3e3cf" stroke="#895835" stroke-width="2"/>
      <rect x="0" y="-6" width="${(slag-92).toFixed(1)}" height="12" fill="#d08b4c"/>
      <path d="M${(slag-92).toFixed(1)} 0H${slag.toFixed(1)}" stroke="#455c71" stroke-width="8"/><path d="M${(slag-92).toFixed(1)} 0H${slag.toFixed(1)}" stroke="#dae7ec" stroke-width="4"/>
      <rect data-zuiger x="${(slag-96).toFixed(1)}" y="-8" width="8" height="16" fill="#895835"/>`)}
    ${bolt(234,145,8)}
    ${group(`rotate(${-angle} 345 148)`,`
      <path d="M337 147H354L353 225 345 241H337Z" fill="url(#gietwerk)" stroke="#314f69" stroke-width="2"/>
      <path d="M340 161h10v45h-10Z" fill="#98cede"/><path d="M340 183h10v23h-10Z" fill="#d2a67f"/>
      <path d="M344 203L349 ${267-compression}" stroke="#455c71" stroke-width="9"/>
      <path d="M344 203L349 ${267-compression}" stroke="#dae7ec" stroke-width="3"/>
      <path d="M331 220L361 236 348 254" fill="none" stroke="#93694f" stroke-width="4"/>
      <ellipse cx="365" cy="${271-compression}" rx="24" ry="27" fill="#3c4b57" stroke="#233d52" stroke-width="2"/>
      <circle cx="345" cy="${272-compression}" r="28" fill="#2b3c4c" stroke="#182d42" stroke-width="2"/>
      <circle cx="345" cy="${272-compression}" r="18" fill="url(#staal)" stroke="#9eb1bf"/>
      <g transform="rotate(${rotation} 345 ${272-compression})">${repeat(6,i=>`<circle cx="345" cy="${261-compression}" r="2" fill="#315671" transform="rotate(${i*60} 345 ${272-compression})"/>`)}</g>
      <circle cx="345" cy="${272-compression}" r="6" fill="${braking?'#ae613f':'#3e5b72'}"/>`)}
    ${bolt(ax,ay,6)}
    ${r.deploy>.8?`<path d="M0 302H640V360H0Z" fill="#d2dbe1"/><path d="M0 302H640" stroke="#5b7286" stroke-width="2"/>
      <path d="M0 325H640" stroke="#fff" stroke-dasharray="35 28" stroke-width="4" stroke-dashoffset="${(r.distance*28*12*rad)%63}"/>`:''}
    ${braking?schaal.pijl(345,304,Math.PI,r.brake,'#a34525',2.4)+schaal.lijntje(572,50):''}
    ${label(84,205,'Hydraulische cilinder')}${label(384,209,'Gasveer en oliedemper')}${label(590,280,p.runway+' baan','end')}`;
}
function cabin(p,r,t) {
  return frame()+group('translate(-20 -25) scale(1.13)',planeSide(true))+
    `<path d="M42 60H598" stroke="#7392a9" stroke-dasharray="4 5"/>
    ${repeat(7,i=>`<path d="M${80+i*79} 53V67" stroke="#395974"/>`)}
    ${label(40,42,'Buitenlucht')}${label(598,42,`${Math.round(p.height/100)/10} km`,'end')}
    <path d="M160 235h67v-52m250 1v52h62" stroke="#315b74" stroke-width="10" stroke-linejoin="round" fill="none"/>
    <path d="M160 235h67v-52m250 1v52h62" stroke="#c0dfe8" stroke-width="6" stroke-linejoin="round" fill="none"/>
    ${r.supply>0?stream('M160 235h67v-52h216',t,'#146b88',2):''}
    ${r.outflow>0?stream('M471 181h6v55h62',t,'#8e4e2f',2):''}
    <circle cx="481" cy="237" r="13" fill="#e1b88a" stroke="#644c3a" stroke-width="2"/>
    <path d="M471 237h20" stroke="#553a2a" stroke-width="3" transform="rotate(${90*(1-r.opening)} 481 237)"/>
    ${r.delta>0?repeat(5,i=>arrow(238+i*48,155,238+i*48,146-Math.min(25,r.delta/2),'#476f9d',2)):''}
    ${label(144,271,'Luchttoevoer')}${label(543,270,'Uitstroomklep','end')}${label(320,317,'Uitwaartse drukbelasting op de romp','middle')}`;
}

// Vier krachten in elke fase van de vlucht, met boven het vluchtprofiel.
function flightPhase(p,r,t) {
  const plek=[[70,58],[165,45],[300,24],[430,40],[520,52],[600,58]], namen=Object.keys(phases), nr=namen.indexOf(p.fase);
  const x=300,y=215,a=-r.path*rad, neus=r.path+(r.ground?0:r.alpha*.5), grond=y+66;
  const schaal=krachtenschaal([r.weight,r.lift],96), langs=krachtenschaal([210],150), neusX=184, staartX=202;
  const tip=(v,hoek,s,extra=14)=>{const L=s.lengte(v)+extra;return [x+Math.cos(hoek)*L,y+Math.sin(hoek)*L];};
  const naam=(v,hoek,s,tekst,anker,dx=0,dy=5)=>{if(s.lengte(v)<1)return '';const [u,w]=tip(v,hoek,s);return label(u+dx,w+dy,tekst,anker);};
  // Stuwkracht en weerstand liggen op één lijn; ze zijn langs die lijn verschoven naar neus en staart.
  const [vx,vy]=[x+Math.cos(a)*neusX,y+Math.sin(a)*neusX], [wx,wy]=[x-Math.cos(a)*staartX,y-Math.sin(a)*staartX];
  const spoor=r.ground?t*r.speed*1.6:t*r.speed*.5;
  const wielen=r.gear?`<path d="M322 226V${252}M318 226V${252}M470 220V${250}" stroke="#42566a" stroke-width="5"/><circle cx="320" cy="257" r="11" fill="#26384a" stroke="#dbe5ec" stroke-width="2"/><circle cx="470" cy="255" r="9" fill="#26384a" stroke="#dbe5ec" stroke-width="2"/>`:'';
  const kleppen=(r.flap?`<path d="M206 243l-24 ${8+r.flap*.4} 8 5 24-10Z" fill="#c98a4b" stroke="#664636" stroke-width="2"/>`:'')+(r.spoiler?'<path d="M236 214l-14-24 7-3 14 24Z" fill="#a86747" stroke="#664636" stroke-width="2"/>':'');
  return frame()+
    `<rect x="8" y="6" width="624" height="70" rx="8" fill="#fff" opacity=".88"/><path d="M30 60H90C130 60 170 26 250 24H360C430 26 480 52 560 60H620" fill="none" stroke="#5d7f9b" stroke-width="3"/><path d="M20 63H100M545 63H626" stroke="#4b5a66" stroke-width="4"/>`+
    plek.map(([u,v],i)=>`<circle cx="${u}" cy="${v}" r="${i===nr?8:4}" fill="${i===nr?'#9a3412':'#5d7f9b'}" stroke="#fff" stroke-width="2"/>`).join('')+label(plek[nr][0]+(nr>3?-14:14),plek[nr][1]+(nr===2?24:nr===0||nr===5?-10:20),p.fase,nr>3?'end':'start')+
    (r.ground?`<path d="M0 ${grond}H640V360H0Z" fill="#8b979f"/><path d="M0 ${grond}H640" stroke="#3d4b57" stroke-width="3"/>${repeat(8,i=>`<path d="M${((i*90-spoor)%720+720)%720-60} ${grond+34}h44" stroke="#fff" stroke-width="6"/>`)}`
      :repeat(6,i=>{const u=((i*131-spoor)%760+760)%760-60;return `<ellipse cx="${u.toFixed(1)}" cy="${100+(i*67)%230}" rx="34" ry="7" fill="#fff" opacity=".8"/>`;}))+
    (r.ground?'':`<path d="M40 ${y-Math.tan(a)*260}L600 ${y+Math.tan(a)*300}" stroke="#658aa4" stroke-dasharray="7 7"/>`)+
    group(`translate(${x} ${y}) rotate(${(-neus).toFixed(1)}) scale(.82) translate(-300 -200)`,planeSide()+kleppen+wielen)+
    schaal.pijl(x,y,Math.PI/2,r.weight,'#9b3429',4)+schaal.pijl(x,y,a-Math.PI/2,r.lift,'#126585',4)+langs.pijl(vx,vy,a,r.thrust,'#176c53',5)+langs.pijl(wx,wy,a+Math.PI,r.drag,'#823e73',5)+
    (r.wheel>1?schaal.pijl(x+96,grond+4+0,-Math.PI/2,r.wheel,'#7a5a12',4)+label(x+112,grond+19,'Weg duwt op de wielen'):'')+
    naam(r.weight,Math.PI/2,schaal,'Gewicht','start',10,-4)+naam(r.lift,a-Math.PI/2,schaal,'Lift','start',8,6)+(r.thrust>1?label(vx+4,vy-18,'Stuwkracht'):'')+label(wx-2,wy-18,'Weerstand','end')+
    (schaal.lengte(1)===schaal.lengte(2)?langs.lijntje(612,100):label(20,100,'Lift en gewicht')+schaal.lijntje(150,122)+label(620,100,'Stuwkracht en weerstand','end')+langs.lijntje(612,122))+
    (r.stalled?`<rect x="190" y="318" width="260" height="30" rx="6" fill="#fff" stroke="#b3261e" stroke-width="2"/>`+label(320,338,'Te langzaam: vleugel overtrekt','middle'):'');
}

const views={vleugelprofielen:wing,vliegtuigkrachten:flight,stuurvlakken:controls,'flaps-slats-spoilers':(p,r,t)=>wing(p,r,t,true),
  straalmotoren:jet,propellervliegtuigen:propeller,helikoptertechniek:helicopter,landingsgestellen:landing,cabinedruk:cabin,vluchtfasen:flightPhase};
export function draw(id,p,r,t) {return views[id](p,r,t);}
