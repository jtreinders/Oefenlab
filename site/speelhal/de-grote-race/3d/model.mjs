export const LAUNCH_END = 2390;
export const CERVIX = 2470;
export const UTERUS = 2660;
export const JUNCTION = 3400;
export const STOPS = { vesicles: 820, prostate: 1120 };
export const STAGES = [
  { start: 0, end: 1770, title: 'Vóór de zaadlozing', zones: [
    { s: 0, name: 'Zaadballen', detail: 'In de zaadballen worden zaadcellen gevormd.' },
    { s: 220, name: 'Bijbal', detail: 'Hier rijpen zaadcellen verder en worden ze opgeslagen.' },
    { s: 450, name: 'Zaadleider', detail: 'De zaadleider vervoert zaadcellen richting de urinebuis.' },
    { s: STOPS.vesicles, name: 'Aansluiting zaadblaasjes', detail: 'Vocht uit de zaadblaasjes komt van opzij bij de zaadcellen. Die blijven in hun kanaal.' },
    { s: STOPS.prostate, name: 'Prostaat', detail: 'Het zaadlozingskanaal loopt door de prostaat. Prostaatvocht komt via eigen kanaaltjes in de urinebuis.' },
    { s: 1490, name: 'Urinebuis', detail: 'Vlak voor de zaadlozing. Daarbij zal het sperma door de urinebuis naar buiten gaan.' }
  ]},
  { start: 1960, end: 4070, title: 'Naar de eicel', zones: [
    { s: 1960, name: 'ZAADLOZING', detail: 'In deze denkbeeldige boosttunnel verlaat sperma het lichaam. De snelheid en helling horen bij het spel.' },
    { s: LAUNCH_END, name: 'Vóór de baarmoedermond', detail: 'Nu ben je vóór de baarmoedermond, de opening van de baarmoederhals.' },
    { s: CERVIX, name: 'Baarmoederhals', detail: 'De doorgang van de baarmoedermond naar de baarmoeder is smal.' },
    { s: UTERUS, name: 'Baarmoeder', detail: 'De ruimte wordt ruimer. Er zijn twee eileiders. Kies bij de splitsing.' },
    { s: JUNCTION + 1, name: 'Eileider', detail: 'In deze race ligt de eicel aan één kant. Als je verkeerd kiest, zwem je terug naar de splitsing.' }
  ]}
];
export const LENGTH = STAGES[1].end;
export const HALF_WIDTH = 14;
export const BOOSTS = [
  [87,0],[263,-5],[395,6],[540,1],[690,-7],[895,4],[1010,7],[1200,-4],[1370,2],[1560,-6],[1690,6],
  [2531,0],[2590,-2],[2770,5],[2890,-6],[3050,0],[3170,7],[3290,-7],[3590,0],[3750,5],[3890,-6]
];
export const HINDERS = [
  [165,5],[320,-3],[460,-5],[620,6],[739,0],[966,-5],[1051,0],[1280,5],[1474,5],[1640,0],
  [2570,1],[2830,6],[2970,4],[3244,-4],[3660,6],[3820,1],[3970,-7]
];
export const WHITE_CELLS = [
  {s:2797,x:-6,branch:0},{s:3014,x:6,branch:0},{s:3313,x:-5,branch:0},
  {s:3558,x:3,branch:-1},{s:3758,x:-5,branch:1},{s:3942,x:6,branch:-1}
];
export const whiteX = (cell,time,quiet=false) => cell.x+(quiet?0:1.55*Math.sin(time*1.2+cell.s*.02));
const smooth = n => {const t=Math.max(0,Math.min(1,n));return t*t*(3-2*t);};
const launchGrade = s => -65*(1-smooth((s-STAGES[1].start)/(LAUNCH_END-STAGES[1].start)));
export const branchOffset = (s,branch) => branch*42*smooth((s-JUNCTION)/170);
export const halfWidth = s => s<CERVIX-20||s>UTERUS+40?HALF_WIDTH
  : HALF_WIDTH-8*(smooth((s-(CERVIX-20))/43)-smooth((s-(UTERUS-45))/85));
export const center = s => [
  38*Math.sin(s*.009)+17*Math.sin(s*.014+.7)+9*Math.sin(s*.003),
  4.5*Math.sin(s*.012)+1.4*Math.cos(s*.021)+(s>=STAGES[1].start-25&&s<=LAUNCH_END?launchGrade(s):0), -s
];
export const bank = s => .19*Math.sin(s*.009)+.07*Math.sin(s*.014+.7);
export const stageInfo = state => STAGES[state.stage];
export const routeZone = state => {
  const zones=stageInfo(state).zones;
  for(let i=zones.length-1;i>=0;i--)if(state.s>=zones[i].s)return zones[i];
  return zones[0];
};
export const percent = state => {
  const {start,end}=stageInfo(state);return Math.round(100*(state.s-start)/(end-start));
};
export const rank = state => 1 + [0,1,2].filter(i => rivalDistance(state,i)>state.s+1e-6).length;
export function rivalDistance(state,i) {
  const t=state.time;
  return stageInfo(state).start+3+i*8 + t*[56.8,61.5,65.8][i] + 10*Math.sin(t*.73+i)-10*Math.sin(i);
}
export function makeRace(stage=0,elapsed=0,eggSide=Math.random()<.5?-1:1,condom=false) {
  return {stage,elapsed,eggSide,condom,branch:0,direction:1,wrongSide:0,turnS:0,stop:null,
    seenStops:new Set(),s:STAGES[stage].start,x:0,vx:0,time:0,speed:45,charge:63,burst:0,slow:0,quiet:false,
    finished:false,finishReason:null,message:'',collected:new Set(),touched:new Set(),whiteTouched:new Set(),boosted:false};
}
export function passCheckpoint(state,condom=false) {
  return state.stage===0&&state.finishReason==='stage1'?makeRace(1,state.elapsed+state.time,state.eggSide,condom):state;
}
export function releaseStop(state) {
  if(!['vesicles','prostate'].includes(state.stop))return false;
  state.seenStops.add(state.stop);state.stop=null;
  return true;
}
export function chooseBranch(state,branch){
  if(state.stop!=='junction'||![-1,1].includes(branch))return false;
  state.branch=branch;state.direction=1;state.x=0;state.vx=0;state.speed=45;state.stop=null;
  return true;
}
export function step(state,dt,steer,wanted) {
  if(state.finished||state.stop)return;
  dt=Math.max(0,Math.min(dt,.05));
  steer=Math.min(1,Math.max(-1,steer))*state.direction;
  state.message='';
  const previous=state.s;
  state.time+=dt;
  const limit=halfWidth(state.s)-1.4;
  state.vx+=(steer*21-state.vx)*(1-Math.exp(-dt*7));
  state.x=Math.max(-limit,Math.min(limit,state.x+state.vx*dt));
  state.slow=Math.max(0,state.slow-dt);state.burst=Math.max(0,state.burst-dt);
  const launching=state.stage===1&&state.s<LAUNCH_END;
  if(!launching&&wanted&&!state.boosted&&state.charge>=27){
    state.charge-=27;state.burst=1.48;state.message='Boost!';
  }
  state.boosted=wanted;
  const target=launching?144:state.slow>0?40:state.direction<0?83:state.burst>0?101:61;
  state.speed+=(target-state.speed)*(1-Math.exp(-dt*(state.slow>0?10:4)));
  state.s+=state.speed*dt*state.direction;
  if(state.stage===1&&state.s>UTERUS)WHITE_CELLS.forEach((cell,i)=>{
    const crossing=state.direction>0?previous<cell.s&&state.s>=cell.s:previous>cell.s&&state.s<=cell.s;
    if(!crossing||cell.branch!==state.branch||state.whiteTouched.has(i))return;
    const x=whiteX(cell,state.time,state.quiet);
    if(Math.abs(state.x-x)>=3.2)return;
    state.whiteTouched.add(i);state.slow=Math.max(state.slow,.94);
    const away=state.x===x?(x>0?-1:1):Math.sign(state.x-x);
    state.vx+=away*14;
    state.message='Witte bloedcel geraakt · je vertraagt';
  });
  if(state.direction<0){
    if(state.s<=JUNCTION){state.s=JUNCTION;state.branch=0;state.direction=1;state.stop='junction';}
    return;
  }
  if(state.stage===0){
    for(const [name,at] of Object.entries(STOPS))if(previous<=at&&state.s>=at&&!state.seenStops.has(name)){
      state.s=at;state.stop=name;return;
    }
  }else if(previous<LAUNCH_END&&state.s>=LAUNCH_END&&state.condom){
    state.s=LAUNCH_END;state.finished=true;state.finishReason='condom';return;
  }else if(state.branch===0&&state.s>=JUNCTION){
    state.s=JUNCTION;state.stop='junction';return;
  }
  const detect=([pos,x],r)=>previous<pos&&state.s>=pos&&Math.abs(state.x-x)<r;
  BOOSTS.forEach((v,i)=>{
    const key=v[0]>JUNCTION?i+':'+state.branch:i;
    if(!state.collected.has(key)&&detect(v,2.4)){
      state.collected.add(key);state.charge=Math.min(100,state.charge+26);state.message='Extra boostenergie';
    }
  });
  HINDERS.forEach((v,i)=>{
    const key=v[0]>JUNCTION?i+':'+state.branch:i;
    if(!state.touched.has(key)&&detect(v,2.25)){
      state.touched.add(key);state.slow=.72;state.message='Gel geraakt';
    }
  });
  const end=stageInfo(state).end;
  if(state.s>=end){
    state.s=end;
    if(state.stage===1&&state.branch!==state.eggSide){
      state.wrongSide=state.branch;state.direction=-1;state.turnS=end;
      state.message='Geen eicel. Je zwemt terug.';
      return;
    }
    state.finished=true;state.finishReason=state.stage===0?'stage1':'egg';
  }
}
