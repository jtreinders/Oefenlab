import {dist,forward,home,inverse,mix} from './model.js';
export const stations={THUIS:forward(home).tcp,PAK:[.83,-.31,.45],HOOG:[.66,-.13,.91],LEG:[.79,.31,.52]};
const syntax={
  GA:/^GA (THUIS|PAK|HOOG|LEG)$/,
  GRIJP:/^GRIJP (OPEN|DICHT)$/,
  WACHT:/^WACHT (\d+(?:[.,]\d+)?)$/,
  HERHAAL:/^HERHAAL (\d+)$/,
  ALS:/^ALS (SENSOR|TELLER >= \d+)$/,
  ZET:/^ZET TELLER (\d+)$/,
  TEL:/^TEL TELLER ([+-]?\d+)$/
};
export function parse(source){
  const root=[], stack=[root];
  const lines=source.split('\n');
  if(lines.length>120)throw Error('Gebruik hoogstens 120 regels.');
  lines.forEach((text,i)=>{
    const line=text.trim().toUpperCase();
    if(!line||line.startsWith('#'))return;
    if(line==='EINDE'){
      if(stack.length===1)throw Error('Regel '+(i+1)+': er is geen geopend blok.');
      stack.pop(); return;
    }
    const op=line.split(/\s/)[0], match=syntax[op]?.exec(line);
    if(!match)throw Error('Regel '+(i+1)+': onbekende of onvolledige opdracht.');
    const arg=op==='WACHT'?match[1].replace(',','.'):match[1];
    if(op==='HERHAAL' && (+arg<1||+arg>12) || op==='WACHT' && +arg>10 || /^(ZET|TEL)$/.test(op)&&Math.abs(+arg)>100)
      throw Error('Regel '+(i+1)+': getal valt buiten het toegestane bereik.');
    const instruction={op,arg,line:i+1,body:[]};
    stack.at(-1).push(instruction);
    if(op==='HERHAAL'||op==='ALS')stack.push(instruction.body);
  });
  if(stack.length!==1)throw Error('Sluit elk blok af met EINDE.');
  return root;
}
export function execute(program){
  const trace=[], state={q:[...home],station:'THUIS',closed:false,teller:0,part:'PAK',seconds:0,steps:0};
  const emit=(source,seconds,conditions)=>{
    state.seconds+=seconds;
    if(state.seconds>100)throw Error('De virtuele looptijd is langer dan 100 s.');
    trace.push({...state,seconds:state.seconds,line:source.line,op:source.op,arg:source.arg,conditions});
  };
  function run(list,conditions=[]){
    for(const instruction of list){
      if(++state.steps>160)throw Error('De uitvoering vraagt meer dan 160 stappen.');
      const {op,arg,body}=instruction;
      if(op==='HERHAAL'){
        for(let i=0;i<+arg;i++)run(body,conditions);
      }else if(op==='ALS'){
        if(arg==='SENSOR'?state.station===state.part:state.teller>=+arg.split(' ').at(-1))run(body,[...conditions,arg]);
      }else if(op==='GA'){
        state.station=arg;
        state.q=inverse(stations[arg]).solutions[0].q;
        emit(instruction,1,conditions);
      }else if(op==='GRIJP'){
        state.closed=arg==='DICHT';
        if(state.closed&&state.station===state.part)state.part='gedragen';
        if(!state.closed&&state.part==='gedragen')state.part=state.station;
        emit(instruction,.2,conditions);
      }else if(op==='WACHT')emit(instruction,+arg,conditions);
      else {
        state.teller=op==='ZET'?+arg:state.teller+ +arg;
        emit(instruction,.1,conditions);
      }
    }
  }
  run(program);
  return {trace,state};
}
export function poseAt(trace,t){
  const index=trace.findIndex(item=>item.seconds>t);
  if(index<0)return trace.at(-1)??{q:home,part:'PAK'};
  const a=trace[index-1]??{seconds:0,q:home,closed:false,part:'PAK',station:'THUIS'};
  const b=trace[index];
  return {...a,q:mix(a.q,b.q,(t-a.seconds)/(b.seconds-a.seconds))};
}
const arrived=(trace,arg)=>trace.filter(s=>s.op==='GA'&&s.arg===arg).length;
export const tasks=[
  ['Leerpunten','Bezoek PAK en eindig met de arm bij THUIS.','Gebruik twee GA-regels met verschillende stations.',r=>arrived(r.trace,'PAK')&&r.state.station==='THUIS'],
  ['Grijper sluiten','Ga naar PAK en pak het werkstuk op.','Sluit de grijper als de arm bij PAK staat.',r=>r.state.part==='gedragen'],
  ['Wachten','Laat de robot bij HOOG minstens twee seconden wachten.','Zet WACHT 2 direct na GA HOOG.',r=>r.trace.some(s=>s.op==='WACHT'&&s.station==='HOOG'&&+s.arg>=2)],
  ['Pick-and-place','Leg het stuk neer bij LEG.','Sluit bij PAK, verplaats via HOOG en open bij LEG.',r=>r.state.part==='LEG'],
  ['Herhalen','Voer drie bezoeken aan HOOG uit met één GA HOOG-regel.','Gebruik HERHAAL 3 en sluit het blok met EINDE.',(r,p)=>arrived(r.trace,'HOOG')===3&&p.some(i=>i.op==='HERHAAL'&&i.body.some(j=>j.arg==='HOOG'))],
  ['Sensortest','Pak het werkstuk alleen binnen een ALS SENSOR-blok.','De sensor is actief als de robot bij het neergelegde werkstuk staat.',r=>r.state.part==='gedragen'&&r.trace.some(s=>s.op==='GRIJP'&&s.arg==='DICHT'&&s.part==='gedragen'&&s.conditions.includes('SENSOR'))],
  ['Tellen','Tel drie cycli met TELLER. Zet de teller eerst op nul en tel per cyclus één op.','ZET TELLER 0, HERHAAL 3 en TEL TELLER 1 zijn bruikbare commando’s.',(r,p)=>r.state.teller===3&&p[0]?.op==='ZET'&&p.some(i=>i.op==='HERHAAL'&&i.body.some(j=>j.op==='TEL'&&+j.arg===1))],
  ['Beslissen','Ga pas naar LEG wanneer TELLER minstens twee is.','Gebruik ALS TELLER >= 2 na het tellen.',r=>r.trace.some(s=>s.op==='GA'&&s.arg==='LEG'&&s.teller>=2&&s.conditions.includes('TELLER >= 2'))]
];
export function sensorActive(q,part){
  return !!stations[part]&&dist(forward(q).tcp,stations[part])<.045;
}
