export const LAUNCH_END = 2390;
export const CERVIX = 2470;
export const UTERUS = 2660;
export const JUNCTION = 3400;
export const LANDMARKS = [
  {s:820, title:'ZAADBLAASJES', subtitle:'Vocht met fructose voegt zich bij de zaadcellen', power:'fructose'},
  {s:1120, title:'PROSTAAT', subtitle:'Prostaatvocht voegt zich bij het sperma', power:'sprint'}
];
export const POWERS = {
  fructose:{name:'Fructose', tint:0xffd26a, glyph:'F'},
  sprint:{name:'Sprint', tint:0x72fff1, glyph:'»'},
  slijm:{name:'Slijmbom', tint:0xf9a6ff, glyph:'S'}
};
export const POWERUPS = [
  {s:565,x:-6,power:'slijm'},
  {s:778,x:-6,power:'slijm'},{s:791,x:6,power:'sprint'},{s:851,x:-5,power:'fructose'},{s:875,x:5,power:'sprint'},
  {s:1072,x:6,power:'slijm'},{s:1093,x:-6,power:'fructose'},{s:1153,x:6,power:'sprint'},{s:1177,x:-6,power:'slijm'},
  {s:1462,x:-7,power:'sprint'},{s:2870,x:-6,power:'slijm'},{s:3110,x:5,power:'fructose'},
  {s:3520,x:-5,power:'sprint'},{s:3860,x:5,power:'slijm'}
];
export const RIVALS = {first:6, normal:8, hard:20};
const WIN_BONUS=['sprint','fructose','slijm','sprint','fructose'];
export const STAGES = [
  { start: 0, end: 1770, title: 'Vóór de zaadlozing', zones: [
    { s: 0, name: 'Zaadballen', detail: 'In de zaadballen worden zaadcellen gevormd.' },
    { s: 220, name: 'Bijbal', detail: 'Hier rijpen zaadcellen verder en worden ze opgeslagen.' },
    { s: 450, name: 'Zaadleider', detail: 'De zaadleider vervoert zaadcellen richting de urinebuis.' },
    { s: LANDMARKS[0].s, name: 'Aansluiting zaadblaasjes', detail: 'Vocht uit de zaadblaasjes komt van opzij bij de zaadcellen. Die blijven in hun kanaal.' },
    { s: LANDMARKS[1].s, name: 'Prostaat', detail: 'Het zaadlozingskanaal loopt door de prostaat. Prostaatvocht komt via eigen kanaaltjes in de urinebuis.' },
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
export function rank(state) {
  if(state.stage===0&&state.finishRank)return state.finishRank;
  if(state.stage===1&&state.s<LAUNCH_END)return 1;
  if(state.finished&&state.finishReason==='egg')return 1+state.rivals.filter(r=>r.finishAt<=state.time).length;
  return 1+state.rivals.filter(r=>r.s>state.s+1e-6&&(!state.branch||r.branch===state.branch||r.finishAt<Infinity)).length;
}
export function rivalLane(r,t){
  const weave=Math.sin(t*.61+r.i*2.39)*2.1;
  return (r.lane+weave)*Math.min(1,(halfWidth(r.s)-1.4)/14);
}
function tickRivals(state,dt,launching){
  for(const r of state.rivals){
    if(r.finishAt<Infinity)continue;
    const before=r.s;
    r.slow=Math.max(0,r.slow-dt);
    const target=launching?144:r.slow>0?34:r.dir<0?79:r.pace+2.2*Math.sin(state.time*.8+r.i);
    r.speed+=(target-r.speed)*(1-Math.exp(-dt*4));
    r.s+=r.speed*dt*r.dir;
    if(state.stage===1){
      if(state.condom&&r.s>=LAUNCH_END){r.s=LAUNCH_END;continue;}
      if(!r.branch&&r.s>=JUNCTION)r.branch=r.initialSide;
      if(r.dir===-1&&r.s<=JUNCTION){r.s=JUNCTION;r.dir=1;r.branch=-r.branch;}
      if(r.s>=LENGTH&&r.branch!==state.eggSide){r.s=LENGTH;r.dir=-1;continue;}
    }
    const end=stageInfo(state).end;
    if(r.s>=end){
      r.finishAt=state.time-dt+dt*(end-before)/(r.s-before);
      r.s=end;
    }
  }
}
export function makeRace(stage=0,elapsed=0,eggSide=Math.random()<.5?-1:1,condom=false,difficulty='normal') {
  const count=stage===0?RIVALS.first:RIVALS[difficulty]||RIVALS.normal;
  const start=STAGES[stage].start;
  const rivals=Array.from({length:count},(_,i)=>({
    i,s:start+(stage===0?3+i*1.35:0),speed:45,slow:0,finishAt:Infinity,dir:1,branch:0,
    lane:Math.cos((i+1)*2.399963)*Math.sqrt((i+.6)/count)*11.5,
    level:((i*3+Math.floor(i/4))%7)*.46, pace:stage===0?52+i*3.1:53+(i%8)*2.6+(difficulty==='hard'?(i%4)*1.15:0),
    initialSide:(i%4===0||i%4===3?-1:1)
  }));
  return {stage,elapsed,eggSide,condom,difficulty,rivals,branch:0,direction:1,wrongSide:0,turnS:0,stop:null,
    s:start,x:0,vx:0,time:0,speed:45,charge:63,burst:0,slow:0,quiet:false,powers:[],usedPower:false,
    bonus:0,finishRank:0,finished:false,finishReason:null,message:'',collected:new Set(),powerCollected:new Set(),touched:new Set(),whiteTouched:new Set(),boosted:false};
}
export function passCheckpoint(state,condom=false) {
  if(state.stage!==0||state.finishReason!=='stage1')return state;
  const next=makeRace(1,state.elapsed+state.time,state.eggSide,condom,state.difficulty);
  next.bonus=state.finishRank===1?WIN_BONUS.length:0;
  next.powers=[...(next.bonus?WIN_BONUS:[]),...state.powers];
  return next;
}
export function powerKey(i,branch){return POWERUPS[i].s>JUNCTION?i+':'+branch:i;}
function awardPower(state,power){
  if(state.powers.length>=15)return false;
  state.powers.push(power);
  return true;
}
function usePower(state){
  const power=state.powers[0];
  if(!power)return;
  state.powers.shift();
  if(power==='fructose'){state.charge=Math.min(100,state.charge+50);state.message='Fructose · tot +50 boostenergie';}
  if(power==='sprint'){state.burst=Math.max(state.burst,2.45);state.slow=0;state.message='Sprint!';}
  if(power==='slijm'){
    let hit=0;
    for(const r of state.rivals)if(r.finishAt===Infinity&&r.branch===state.branch&&Math.abs(r.s-state.s)<42){
      r.slow=Math.max(r.slow,2.25);hit++;
    }
    state.message=hit?'Slijmbom · '+hit+' afgeremd':'Slijmbom · niemand dichtbij';
  }
}
export function chooseBranch(state,branch){
  if(state.stop!=='junction'||![-1,1].includes(branch))return false;
  state.branch=branch;state.direction=1;state.x=0;state.vx=0;state.speed=45;state.stop=null;
  return true;
}
export function step(state,dt,steer,wanted,powerWanted=false) {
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
  if(!launching&&powerWanted&&!state.usedPower)usePower(state);
  state.usedPower=powerWanted;
  if(!launching&&wanted&&!state.boosted&&state.charge>=27){
    state.charge-=27;state.burst=1.48;state.message='Boost!';
  }
  state.boosted=wanted;
  const target=launching?144:state.slow>0?40:state.direction<0?83:state.burst>0?101:61;
  state.speed+=(target-state.speed)*(1-Math.exp(-dt*(state.slow>0?10:4)));
  state.s+=state.speed*dt*state.direction;
  tickRivals(state,dt,launching);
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
  if(state.stage===1&&previous<LAUNCH_END&&state.s>=LAUNCH_END&&state.condom){
    state.s=LAUNCH_END;state.finished=true;state.finishReason='condom';return;
  }else if(state.stage===1&&state.branch===0&&state.s>=JUNCTION){
    state.s=JUNCTION;state.stop='junction';return;
  }
  const detect=([pos,x],r)=>previous<pos&&state.s>=pos&&Math.abs(state.x-x)<r;
  BOOSTS.forEach((v,i)=>{
    const key=v[0]>JUNCTION?i+':'+state.branch:i;
    if(!state.collected.has(key)&&detect(v,2.4)){
      state.collected.add(key);state.charge=Math.min(100,state.charge+26);state.message='Extra boostenergie';
    }
  });
  if(state.stage===0)for(const landmark of LANDMARKS){
    if(previous<landmark.s&&state.s>=landmark.s){
      state.charge=Math.min(100,state.charge+36);
      const got=awardPower(state,landmark.power);
      state.message=got?POWERS[landmark.power].name+' + boostenergie':'Extra boostenergie';
    }
  }
  POWERUPS.forEach(({s,x,power},i)=>{
    const key=powerKey(i,state.branch);
    if(!state.powerCollected.has(key)&&detect([s,x],3)&&awardPower(state,power)){
      state.powerCollected.add(key);state.message=POWERS[power].name+' opgepakt';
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
    if(state.stage===0){
      const cross=state.time-dt+dt*(end-previous)/(state.s-previous);
      state.finishRank=1+state.rivals.filter(r=>r.finishAt<=cross).length;
    }
    state.s=end;
    if(state.stage===1&&state.branch!==state.eggSide){
      state.wrongSide=state.branch;state.direction=-1;state.turnS=end;
      state.message='Geen eicel. Je zwemt terug.';
      return;
    }
    state.finished=true;state.finishReason=state.stage===0?'stage1':'egg';
  }
}
