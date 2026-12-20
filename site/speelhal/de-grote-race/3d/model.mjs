export const LENGTH = 1710;
export const HALF_WIDTH = 14;
export const BOOSTS = [
  [83,0],[205,-5],[330,6],[460,1],[594,-7],[714,4],[840,7],
  [960,-4],[1090,2],[1220,-6],[1350,6],[1480,0],[1590,-5]
];
export const HINDERS = [
  [133,5],[266,-3],[394,-5],[515,6],[639,0],[765,-5],[901,0],
  [1025,5],[1160,5],[1280,0],[1410,-5],[1535,6],[1630,4]
];
export const center = s => [
  38*Math.sin(s*.009)+17*Math.sin(s*.014+.7)+9*Math.sin(s*.003),
  4.5*Math.sin(s*.012)+1.4*Math.cos(s*.021), -s
];
export const bank = s => .19*Math.sin(s*.009)+.07*Math.sin(s*.014+.7);
export const rank = state => 1 + [0,1,2].filter(i => rivalDistance(state,i)>state.s+1e-6).length;
export function rivalDistance(state,i) {
  const t=state.time;
  return 3+i*8 + t*[56.8,61.5,65.8][i] + 10*Math.sin(t*.73+i)-10*Math.sin(i);
}
export function makeRace() {
  return {s:0,x:0,vx:0,time:0,speed:45,charge:63,burst:0,slow:0,finished:false, message:'',collected:new Set(), touched:new Set(), boosted:false};
}
export function step(state,dt,steer,wanted) {
  if(state.finished)return;
  dt=Math.max(0,Math.min(dt,.05));
  steer=Math.min(1,Math.max(-1,steer));
  state.message='';
  const previous=state.s;
  state.time+=dt;
  state.vx+=(steer*21-state.vx)*(1-Math.exp(-dt*7));
  state.x=Math.max(-HALF_WIDTH+1.5,Math.min(HALF_WIDTH-1.5,state.x+state.vx*dt));
  state.slow=Math.max(0,state.slow-dt);
  state.burst=Math.max(0,state.burst-dt);
  if(wanted&&!state.boosted&&state.charge>=27){
    state.charge-=27;
    state.burst=1.48;
    state.message='Boost!';
  }
  state.boosted=wanted;
  const target=state.slow>0?40:state.burst>0?101:61;
  state.speed+=(target-state.speed)*(1-Math.exp(-dt*(state.slow>0?10:4)));
  state.s+=state.speed*dt;
  const detect=([pos,x],r)=>previous<pos&&state.s>=pos&&Math.abs(state.x-x)<r;
  BOOSTS.forEach((v,i)=>{
    if(!state.collected.has(i)&&detect(v,2.4)){
      state.collected.add(i);
      state.charge=Math.min(100,state.charge+26);
      state.message='Extra boostenergie';
    }
  });
  HINDERS.forEach((v,i)=>{
    if(!state.touched.has(i)&&detect(v,2.25)){
      state.touched.add(i);
      state.slow=.72;
      state.message='Gel geraakt';
    }
  });
  state.finished=state.s>=LENGTH;
}
