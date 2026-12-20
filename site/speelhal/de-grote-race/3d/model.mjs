export const STAGES = [
  { start: 0, end: 985, title: 'Naar de zaadlozing', zones: [
    { s: 0, name: 'Zaadballen', detail: 'In de zaadballen worden zaadcellen gevormd.' },
    { s: 135, name: 'Bijbal', detail: 'Hier rijpen zaadcellen verder en worden ze opgeslagen.' },
    { s: 270, name: 'Zaadleider', detail: 'De zaadleider vervoert zaadcellen richting de urinebuis.' },
    { s: 465, name: 'Aansluiting zaadblaasjes', detail: 'Vocht uit de zaadblaasjes komt van opzij bij de zaadcellen. Die gaan de klieren niet in.' },
    { s: 640, name: 'Prostaat', detail: 'Het zaadlozingskanaal loopt door de prostaat. Prostaatvocht komt via eigen kanaaltjes in de urinebuis.' },
    { s: 800, name: 'Urinebuis', detail: 'Het sperma gaat door de urinebuis naar buiten bij de zaadlozing.' }
  ]},
  { start: 1160, end: 2370, title: 'Naar de eicel', zones: [
    { s: 1160, name: 'Baarmoedermond', detail: 'Dit deel start bij de opening van de baarmoederhals. De route gaat door de baarmoederhals naar de baarmoeder.' },
    { s: 1450, name: 'Baarmoeder', detail: 'De route loopt door de baarmoeder naar één van de eileiders.' },
    { s: 1835, name: 'Eileider', detail: 'Als er een eicel is, kan een zaadcel haar in een eileider bereiken.' },
    { s: 2240, name: 'Bij de eicel', detail: 'De eicel bereiken is nog geen bevruchting.' }
  ]}
];
export const LENGTH = STAGES[1].end;
export const HALF_WIDTH = 14;
export const BOOSTS = [
  [83,0],[205,-5],[330,6],[460,1],[594,-7],[714,4],[840,7],[932,-4],
  [1230,0],[1360,2],[1490,-6],[1620,6],[1750,0],[1860,-5],[1970,5],[2090,0],[2230,-6]
];
export const HINDERS = [
  [133,5],[266,-3],[394,-5],[515,6],[639,0],[765,-5],[901,0],
  [1300,5],[1430,5],[1570,0],[1690,-5],[1810,6],[1930,4],[2040,-4],[2160,6],[2270,1]
];
export const center = s => [
  38*Math.sin(s*.009)+17*Math.sin(s*.014+.7)+9*Math.sin(s*.003),
  4.5*Math.sin(s*.012)+1.4*Math.cos(s*.021), -s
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
export function makeRace(stage=0,elapsed=0) {
  return {stage,elapsed,s:STAGES[stage].start,x:0,vx:0,time:0,speed:45,charge:63,burst:0,slow:0,finished:false, message:'',collected:new Set(), touched:new Set(), boosted:false};
}
export function passCheckpoint(state) {
  return state.stage===0&&state.finished?makeRace(1,state.elapsed+state.time):state;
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
  const end=stageInfo(state).end;
  if(state.s>=end){state.s=end;state.finished=true;}
}
