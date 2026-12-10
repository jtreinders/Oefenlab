import {faults, diagnoseMotion} from '../pneumatieklab/model.js';
import {kracht,opp,snelheid} from '../hydraulieklab/kern.js';
import {c,serie,scan,nieuwGeheugen} from '../plclab/kern.js';
import {druk} from '../warmtepomplab/kern.js';

export function electrical(v=24,wire=.2,sw=.1,relay=.1,load=24,returnWire=.2){
  const values=[wire,sw,relay,load,returnWire];
  const i=v/values.reduce((a,b)=>a+b,0);
  const [w,s,r,l,g]=values.map(x=>Math.round(x*i*100)/100);
  return {source:v,wire:w,switch:s,relay:r,load:l,return:g,current:Math.round(i*100)/100};
}
export function pneumatics(i){
  const [a,b,c,position,sensor]=faults[i].meters;
  return [{supply:a,cylinder:b,flow:c,position,sensor},phase=>diagnoseMotion(i,phase,100).position/100];
}
export const hydraulicMetrics=(pump,valve,flow,returnFlow)=>({
  pump,valve,flow,returnFlow,force:Math.round(kracht(valve,opp(50))/10)/100,
  speed:Math.round(snelheid(flow,opp(50))*1000)
});
const addresses=['I0.0','I0.1','I0.2','I0.3'];
export function plc({start=true,guard=true,part=true,pressure=true,pt=.8,bridge=false,actuator=true,signal=true,time=2}={}){
  const prog={ingangen:addresses.map(adres=>({adres})),uitgangen:[{adres:'Q0.0'}],sporten:[
    {timer:'T0',pt,pad:serie(...addresses.map(a=>c(a)))},
    {uit:'Q0.0',pad:bridge?c('I0.0'):c('T0')}
  ]};
  const mem=nieuwGeheugen(prog);
  const input=Object.fromEntries(addresses.map((id,i)=>[id,[start,guard,part,pressure][i]]));
  for(let i=0;i<Math.round(time*20);i++)scan(prog,mem,input,.05);
  const on=v=>v?'Aan':'Uit';
  return {start:on(start),guard:on(guard),part:on(part),pressure:on(pressure),
    timer:Math.round(mem.T.T0.et*20)/20,timerQ:on(mem.T.T0.q),out:on(mem['Q0.0']),relay:on(mem['Q0.0']&&signal),
    actuator:on(mem['Q0.0']&&actuator&&signal)};
}
export function heatPump({evap=-1,cond=41,power=1.35,heat=4.2,flow=2100,water=34,out=39,sense=out,frost='Nee'}={}){
  return {low:Math.round(druk(evap)*100)/100,high:Math.round(druk(cond)*100)/100,evap,cond,power,heat,flow,water,out,sense,
    cop:power?Math.round(heat/power*100)/100:0,frost};
}
const fs=512,N=512;
export function vibrations(harmonics){
  const rows=Array.from({length:N},(_,i)=>{
    const x=i/fs;
    return {x,y:harmonics.reduce((sum,[f,a,p=0])=>sum+a*Math.sin(2*Math.PI*f*x+p),0)};
  });
  const spectrum=Array.from({length:161},(_,f)=>{
    let re=0,im=0;
    for(let i=0;i<N;i++){
      const window=.5-.5*Math.cos(2*Math.PI*i/N), a=2*Math.PI*f*i/N;
      re+=window*rows[i].y*Math.cos(a);
      im-=window*rows[i].y*Math.sin(a);
    }
    return {x:f,a:4*Math.hypot(re,im)/N};
  });
  return {rows,spectrum,rms:Math.sqrt(rows.reduce((acc,r)=>acc+r.y**2,0)/N)};
}
