export const rad=Math.PI/180;
export const lengths=[.62,.49];
export const shoulder=.37;
export const limits=[[-170,170],[-75,135],[-155,155],[-175,175],[-110,110],[-180,180]];
export const home=[18,54,-58,0,-12,0];
export const dist=(a,b)=>Math.hypot(...a.map((v,i)=>v-b[i]));
const bounded=(x,a,b)=>Math.max(a,Math.min(x,b));
export const mix=(a,b,t)=>a.map((n,i)=>n+(b[i]-n)*t);
const ry=(a)=>[[Math.cos(a),0,Math.sin(a)],[0,1,0],[-Math.sin(a),0,Math.cos(a)]];
const rz=(a)=>[[Math.cos(a),-Math.sin(a),0],[Math.sin(a),Math.cos(a),0],[0,0,1]];
const rx=(a)=>[[1,0,0],[0,Math.cos(a),-Math.sin(a)],[0,Math.sin(a),Math.cos(a)]];
const multiply=(a,b)=>a.map(row=>b[0].map((_,i)=>row.reduce((v,n,j)=>v+n*b[j][i],0)));

export function forward(q) {
  const [base,a,b,roll,bend,spin]=q.map(v=>v*rad);
  const rotate=(r,h)=>[r*Math.cos(base),r*Math.sin(base),h+shoulder];
  const elbow=rotate(lengths[0]*Math.cos(a),lengths[0]*Math.sin(a));
  const tcp=rotate(lengths[0]*Math.cos(a)+lengths[1]*Math.cos(a+b),lengths[0]*Math.sin(a)+lengths[1]*Math.sin(a+b));
  const rotation=[rz(base),ry(-a-b),rx(roll),ry(-bend),rx(spin)].reduce(multiply);
  return {tcp,rotation,points:[[0,0,.07],[0,0,shoulder],elbow,tcp]};
}
export function inverse([x,y,z]) {
  const r=Math.hypot(x,y), h=z-shoulder, [a,b]=lengths;
  const cos=(r*r+h*h-a*a-b*b)/(2*a*b);
  if(cos<-1-1e-10 || cos>1+1e-10) return {solutions:[],reason:'Doel ligt buiten het geometrische werkbereik.'};
  const elbow=Math.acos(bounded(cos,-1,1));
  const singular=r<1e-5 || Math.abs(Math.sin(elbow))<1e-5;
  const solutions=[];
  const normalize=angle=>((angle+180)%360+360)%360-180;
  const yaw=Math.atan2(y,x)/rad;
  for(const facing of [1,-1]){
    if(singular && r<1e-5 && facing<0)continue;
    for(const [sign,label] of [[-1,'Elleboog hoog'],[1,'Elleboog laag']]){
      const bend=sign*elbow;
      const angle=Math.atan2(h,facing*r)-Math.atan2(b*Math.sin(bend),a+b*Math.cos(bend));
      const q=[normalize(yaw+(facing<0?180:0)),normalize(angle/rad),bend/rad,0,0,0];
      if(q.every((v,i)=>v>=limits[i][0]-1e-8 && v<=limits[i][1]+1e-8) && !solutions.some(s=>dist(s.q,q)<1e-6)){
        solutions.push({q,label:label+(facing<0?' · achterom':''),facing,sign});
      }
    }
  }
  return {solutions,singular,reason:solutions.length?'':'Binnen de armlengte, buiten de toegestane gewrichtsstanden.'};
}
export function orientation(roll,pitch,yaw) {
  return [rz(yaw*rad),ry(pitch*rad),rx(roll*rad)].reduce(multiply);
}

export function inversePose(point, rotation) {
  const pos = inverse(point);
  const solutions = [];
  for (const candidate of pos.solutions) {
    const [base,a,b] = candidate.q;
    const arm = multiply(rz(base*rad),ry(-(a+b)*rad));
    const transpose = arm[0].map((_,i)=>arm.map(row=>row[i]));
    const wrist = multiply(transpose,rotation);
    const bend = Math.acos(bounded(wrist[0][0],-1,1));
    const singular = Math.abs(Math.sin(bend)) < 1e-7;
    const wrists = singular ? [[0, -bend/rad, Math.atan2(wrist[2][1],wrist[1][1])/rad]]
      : [1,-1].map(sign=>[
        Math.atan2(sign*wrist[1][0],-sign*wrist[2][0])/rad,
        -sign*bend/rad,
        Math.atan2(sign*wrist[0][1],sign*wrist[0][2])/rad
      ]);
    wrists.forEach((angles,i)=>{
      if (angles.every((angle,j)=>angle>=limits[j+3][0]-1e-8 && angle<=limits[j+3][1]+1e-8)) {
        solutions.push({...candidate,q:[base,a,b,...angles],label:candidate.label+' · pols '+(i+1),singular});
      }
    });
  }
  return {...pos, solutions, singular:pos.singular || solutions.some(s=>s.singular),
    reason:solutions.length?'':pos.reason||'Deze oriëntatie past bij geen van de berekende polsstanden binnen de limieten.'};
}

export const obstacles=[
  {name:'Werktafel',min:[.54,-.54,0],max:[1.07,.54,.24]},
  {name:'Opslagbak',min:[.63,-.16,.24],max:[.84,.16,.47]},
  {name:'Verboden zone',min:[.38,.49,0],max:[.94,.76,.95]}
];
function intersects(a,b,box,pad) {
  let lo=0, hi=1;
  for(let i=0;i<3;i++){
    const d=b[i]-a[i], min=box.min[i]-pad, max=box.max[i]+pad;
    if(Math.abs(d)<1e-10){
      if(a[i]<min || a[i]>max)return false;
    }else{
      const t0=(min-a[i])/d,t1=(max-a[i])/d;
      lo=Math.max(lo,Math.min(t0,t1));hi=Math.min(hi,Math.max(t0,t1));
      if(lo>hi)return false;
    }
  }
  return true;
}
export function collision(q,boxes=obstacles){
  const {points, rotation, tcp}=forward(q);
  points.push(tcp.map((coordinate,i)=>coordinate+rotation[i][0]*.19));
  if(points.slice(2).some(p=>p[2]<.06))return 'Vloer';
  return boxes.find(box=>points.slice(1).some((p,i)=>intersects(points[i],p,box,.065)))?.name??'';
}
function curved(points,t) {
  let remaining=points;
  while(remaining.length>1) remaining=remaining.slice(1).map((next,i)=>mix(remaining[i],next,t));
  return remaining[0];
}
function linear(points,t) {
  const part=t*(points.length-1);
  const i=Math.min(points.length-2,Math.floor(part));
  return mix(points[i],points[i+1],part-i);
}
function eased(t){return t*t*t*(10+t*(-15+6*t));}
export function trajectory(points,{space='cart',shape='straight',seconds=4,ease=true,configuration=0,cell=false}={}){
  const count=Math.max(100,Math.ceil(seconds*50));
  const frames=[];
  const from=inverse(points[0]).solutions[configuration];
  if(!from)return {frames,error:'Het beginpunt heeft geen gekozen gewrichtsoplossing.'};
  const match=point=>inverse(point).solutions.find(s=>s.facing===from.facing&&s.sign===from.sign)?.q;
  const coords=space==='cart'?points:points.map(match);
  if(coords.some(point=>!point))return {frames,error:'Een ingesteld punt heeft geen gekozen gewrichtsoplossing.'};
  const interpolate=shape==='curve'?curved:linear;
  function jointsAt(raw) {
    const value=interpolate(coords,ease?eased(raw):raw);
    return space==='joint'?value:match(value);
  }
  let previous=null;
  let collisionAt=null;
  for(let i=0;i<=count;i++){
    const raw=i/count;
    const q=jointsAt(raw);
    if(!q)return {frames,error:'Het traject passeert een onbereikbare positie of verliest de gekozen elleboogstand bij '+Math.round(raw*100)+'%.'};
    if(previous && dist(q,previous.q)>45) return {frames,error:'Het traject kruist een sprong in de gewrichtsoplossing.'};
    const tcp=forward(q).tcp;
    const h=seconds/count;
    const speed=previous?dist(tcp,previous.tcp)/h:0;
    const acceleration=i>1?Math.hypot(...tcp.map((v,j)=>(v-2*previous.tcp[j]+frames.at(-2).tcp[j])/h**2)):0;
    const hit=cell?collision(q):'';
    const frame={x:raw*seconds,tcp,q,speed,acceleration,hit};
    if(cell && previous && !collisionAt) {
      // Snel bewegende gewrichten krijgen extra botsingsmonsters tussen de
      // grafiekmonsters. De straal omvat ook de gereedschapverlenging.
      const angularTravel=q.reduce((sum,v,j)=>sum+Math.abs(v-previous.q[j])*rad,0);
      const subdivisions=Math.max(1,Math.ceil(1.3*angularTravel/.008));
      for(let j=1;j<subdivisions;j++) {
        const sampleTime=(i-1+j/subdivisions)/count;
        const sample=jointsAt(sampleTime);
        if(!sample) return {frames,error:'Het traject passeert een onbereikbare tussenstand.'};
        const contact=collision(sample);
        if(contact) {
          const tcpAtHit=forward(sample).tcp;
          collisionAt={x:seconds*sampleTime,tcp:tcpAtHit,q:sample,hit:contact,
            speed:dist(tcpAtHit,previous.tcp)/(seconds*sampleTime-previous.x),acceleration};
          break;
        }
      }
    }
    if(hit&&!collisionAt)collisionAt=frame;
    frames.push(frame);previous=frame;
  }
  if(collisionAt && !frames.includes(collisionAt)) {
    const after=frames.findIndex(frame=>frame.x>collisionAt.x);
    frames.splice(after,0,collisionAt);
  }
  return {frames,collisionAt};
}

export const tools={
  parallel:{name:'Parallelgrijper',type:'wrijving',fingers:2},
  triple:{name:'Driepuntsgrijper',type:'wrijving',fingers:3},
  vacuum:{name:'Vacuümgrijper',type:'vacuüm',fingers:0},
  magnet:{name:'Magneetgrijper',type:'magneet',fingers:0},
  weld:{name:'Lasgereedschap',type:'bewerking',fingers:0},
  dose:{name:'Doseergereedschap',type:'bewerking',fingers:0}
};
export const objects={
  box:{name:'Kunststof doos',mass:1,mu:.35,offset:.01,shape:'vlak',steel:false,sealed:true},
  tube:{name:'Stalen bus',mass:2,mu:.25,offset:.02,shape:'rond',steel:true,sealed:false},
  plate:{name:'Glasplaat',mass:1.6,mu:.18,offset:0,shape:'vlak',steel:false,sealed:true},
  carton:{name:'Poreuze kartonnen koker',mass:.4,mu:.42,offset:.06,shape:'rond',steel:false,sealed:false}
};
export function grip(toolId,part,force,mu,offset,safety=2){
  const tool=tools[toolId], weight=part.mass*9.81*safety;
  if(tool.type==='bewerking')return {ok:false,required:null,message:'Dit gereedschap bewerkt en draagt geen werkstuk.'};
  if(toolId==='vacuum')return {ok:part.sealed&&part.shape==='vlak'&&force>=weight&&offset<=.04,required:weight,message:'Vacuüm vereist een vlak, afgedicht oppervlak.'};
  if(toolId==='magnet')return {ok:part.steel&&force>=weight&&offset<=.04,required:weight,message:'Dit model gebruikt ferromagnetisch staal als contactmateriaal.'};
  const required=mu>0?weight/(mu*tool.fingers):Infinity;
  return {ok:force>=required&&offset<=.04,required,message:'Per bek geldt n × μ × F ≥ veiligheidsfactor × m × g. Een excentrische last kan kantelen.'};
}

export const types={
  cart:{name:'Cartesisch',axes:['X-slede','Y-slede','Z-slede'],range:'Rechthoekig volume',drive:'Lineaire servosleden'},
  cyl:{name:'Cilindrisch',axes:['Basisrotatie','Radiale slag','Hoogteslag'],range:'Cilindermantel',drive:'Draaitafel en twee spindels'},
  scara:{name:'SCARA',axes:['Schouderrotatie','Elleboogrotatie','Z-slede','Gereedschapsrotatie'],range:'Ringvormig werkbereik met beperkte Z-slag',drive:'Roterende servo’s en lineaire spindel'},
  delta:{name:'Delta',axes:['X verplaatsen','Y verplaatsen','Z verplaatsen'],range:'Beperkt ruimtelijk volume onder drie aandrijvingen',drive:'Drie vaste servo’s met parallelle stangen'},
  six:{name:'Zesassig industrieel',axes:['Basis','Schouder','Elleboog','Polsrol','Polsknik','Flensrol'],range:'Ruimtelijk bereik rond de voet met limieten',drive:'Zes ingebouwde roterende servo’s'},
  cobot:{name:'Collaboratief',axes:['Basis','Schouder','Elleboog','Polsrol','Polsknik','Flensrol'],range:'Ruimtelijk bereik rond de voet met limieten',drive:'Compacte servo’s met kracht- en snelheidsbegrenzing; stopt bij aanraking'}
};
