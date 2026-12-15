import {fmt} from '../lab.js';
import {path,text,point} from '../tekenen.js';
import {beeldPlan,sprite,spriteKader} from './historisch-beeld.js';

const ink = '#263d4a';
const colors = ['#8a4826','#146771'];

export const series = {
  growth: [['population','Inwoners'],['jobs','Fabrieksbanen']],
  income: [['wage','Geldloon'],['realWage','Loon na huurdruk'],['rent','Huur']],
  housing: [['population','Inwoners'],['beds','Woonplekken']],
  labour: [['children','Kinderen in fabrieken'],['migration','Netto instroom per stap']],
  production: [['output','Productie-index']]
};
export const graphs = {
  growth:'Bevolking en werk',income:'Loon en huur (index 1780 = 100)',
  housing:'Vraag en aanbod wonen',labour:'Kinderarbeid en migratie',production:'Productie (index 1780 = 100)'
};
const seriesColors = [...colors,'#674b88'];

export function value(city,key) {
  return key==='beds' ? city.homes * 5 : city[key];
}

export function paintTrend(ctx,history,graph,baseline) {
  ctx.fillStyle = '#fbfaf5';
  ctx.fillRect(0,0,780,438);
  const fields = series[graph];
  const all = [...history,...(baseline??[])].flatMap(city=>fields.map(([key])=>value(city,key)));
  const magnitude = Math.max(1,...all.map(Math.abs));
  const unit = 10**Math.floor(Math.log10(magnitude));
  const tick = Math.ceil(magnitude/(3*unit)*4)*unit/4;
  const max = tick*3;
  const min = Math.min(...all)<0 ? -max/3 : 0;
  const x = year => 91+(year-1780)/120*650;
  const y = number => 366-(number-min)/(max-min)*272;
  text(ctx,graphs[graph],24,41,{size:25});
  for (let i=min;i<=max+.001;i+=tick) {
    path(ctx,[[91,y(i)],[741,y(i)]],{color:'#c6cfd1',width:1.5});
    text(ctx,fmt(i),81,y(i)+6,{size:20,align:'right',halo:false});
  }
  for (const year of [1780,1810,1840,1870,1900]) {
    const pos = x(year);
    path(ctx,[[pos,366],[pos,372]],{color:ink,width:2});
    text(ctx,year,pos,402,{size:19,align:'center',halo:false});
  }
  fields.forEach(([key],index) => {
    const color = seriesColors[index];
    if (baseline) path(ctx,baseline.map(city=>[x(city.year),y(value(city,key))]),{color,width:2.5,dash:[8,6]});
    const line = history.map(city=>[x(city.year),y(value(city,key))]);
    path(ctx,line,{color,width:4});
    point(ctx,line.at(-1),5,color);
  });
}

export function trendLegend(graph,baseline,label='bewaarde proef') {
  return series[graph].map(([,name],i) =>
    `<span><i class="dot" style="background:${seriesColors[i]}"></i>${name}</span>`).join('')
    +(baseline ? `<span><strong>┄</strong> Vergelijking: ${label}</span>` : '');
}

function roof(ctx,x,y,w,h,body,cap,people,key) {
  const has=sprite(ctx,key,x-3,y-15,w+6,h+15);
  if (!has) {
  ctx.fillStyle=body;
  ctx.fillRect(x,y,w,h);
  path(ctx,[[x-3,y],[x+w/2,y-w*.33],[x+w+3,y]],{closed:true,color:ink,fill:cap,width:1.6});
  ctx.strokeStyle=ink;
  ctx.lineWidth=1.6;
  ctx.strokeRect(x,y,w,h);
  } else {
    ctx.fillStyle='rgba(255,249,230,.9)';
    ctx.fillRect(x+1,y+1,21,17);
  }
  // Bewoners: een stip per bewoner. Vanaf de zesde bewoner is het huis te vol (rode stippen).
  for (let i=0;i<people;i++) {
    ctx.beginPath();
    ctx.arc(x+4.5+(i%3)*7,y+4.5+Math.floor(i/3)*5.5,2.4,0,Math.PI*2);
    ctx.fillStyle = i>=5 ? '#b3261e' : ink;
    ctx.fill();
  }
}

function child(ctx,x,y) {
  ctx.beginPath();
  ctx.arc(x,y,3,0,Math.PI*2);
  ctx.fillStyle=ink;
  ctx.fill();
  path(ctx,[[x,y+3],[x,y+10]],{color:ink,width:2.2});
  path(ctx,[[x-3,y+14],[x,y+10],[x+3,y+14]],{color:ink,width:1.6});
  path(ctx,[[x-3.5,y+6],[x+3.5,y+6]],{color:ink,width:1.6});
}

function smoke(ctx,x,y,amount) {
  ctx.save();
  for (let i=0;i<amount;i++) {
    ctx.beginPath();
    ctx.arc(x+3+i*5,y-6-i*7,4+i*1.6,0,Math.PI*2);
    ctx.fillStyle=`rgba(90,96,100,${.42-i*.07})`;
    ctx.fill();
  }
  ctx.restore();
}

function factory(ctx,x,y,puffs=0) {
  smoke(ctx,x+42,y-40,puffs);
  ctx.fillStyle='#a47660';
  ctx.fillRect(x+37,y-40,10,40);
  ctx.strokeStyle=ink;
  ctx.lineWidth=1.5;
  ctx.strokeRect(x+37,y-40,10,40);
  const wall = [[x,y+24],[x,y-8],[x+16,y-20],[x+16,y-8],[x+32,y-20],[x+32,y-8],[x+48,y-20],[x+48,y+24]];
  path(ctx,wall,{closed:true,fill:'#b98367',color:ink,width:1.7});
  ctx.fillStyle='#fff5c9';
  for(let i=0;i<3;i++) ctx.fillRect(x+5+i*14,y+3,8,11);
}

function hoogtegrond(ctx,plan) {
  const sky=ctx.createLinearGradient(0,0,0,164);
  sky.addColorStop(0,'#e6edf2'); sky.addColorStop(1,'#faf1de');
  ctx.fillStyle=sky; ctx.fillRect(0,0,780,170);
  const hills=plan.twente ? [[0,133],[69,123],[149,124],[249,118],[356,121],[479,115],[620,122],[780,116],[780,169],[0,169]]
    : [[0,133],[74,87],[141,96],[227,69],[325,111],[419,83],[537,97],[653,60],[780,108],[780,169],[0,169]];
  if(!sprite(ctx,plan.twente?'landschap-twente':'landschap-brits',0,0,780,168))
    path(ctx,hills,{closed:true,fill:plan.twente?'#adbb9b':'#9dad9d',color:'#9aa988',width:1.6});
  const ground=ctx.createLinearGradient(0,152,0,384);
  ground.addColorStop(0,'#e2dac6'); ground.addColorStop(1,'#c7b390');
  ctx.fillStyle=ground;ctx.fillRect(0,154,780,230);
  for (const [x,y,w,h] of [[24,164,730,105],[24,280,730,88]]) {
    ctx.fillStyle='#d5c9b0';ctx.fillRect(x,y,w,h);
    ctx.strokeStyle='#b9aa8f';ctx.lineWidth=1;ctx.strokeRect(x+.5,y+.5,w-1,h-1);
  }
  // Een rustige, deterministische zand-/steentextuur, niet gelezen als telwaarde.
  ctx.fillStyle='rgba(101,83,60,.13)';
  for(let i=0;i<560;i++){
    const x=(i*1747+23)%780, y=166+(i*8863+52)%213;
    ctx.fillRect(x,y,1+(i%3)*.65,.6);
  }
}
function vroegeWerkplaats(ctx,x,y,key) {
  ctx.fillStyle=key==='watermolen'?'#9d9685':'#958168';ctx.fillRect(x,y-8,43,32);
  path(ctx,[[x-3,y-8],[x+21,y-20],[x+46,y-8]],{closed:true,color:'#514d42',fill:'#6c6459',width:1.5});
  if(key==='watermolen'){
    ctx.beginPath();ctx.arc(x+5,y+14,8,0,Math.PI*2);ctx.strokeStyle='#3f5c60';ctx.lineWidth=2;ctx.stroke();
    path(ctx,[[x-2,y+14],[x+12,y+14]],{color:'#3f5c60',width:1.5});
  }
}
export function paintCity(ctx,city,settings) {
  const plan=beeldPlan(city,settings);
  const {rail,canal,route:track}=plan;
  if (ctx.canvas?.dataset) {
    Object.assign(ctx.canvas.dataset,{historischTransport:track.name,historischFabriekstype:plan.factory,
      historischFabrieken:String(plan.factories),historischWoningen:String(plan.homes),historischKinderen:String(plan.children)});
  }
  hoogtegrond(ctx,plan);
  const puffs = 1+Math.round((settings.mechanisation ?? 45)/100*3);
  for(let i=0;i<plan.factories;i++){
    const x=47+(i%9)*77,y=217+(i>=9?42:0);
    const vak=spriteKader(plan.factory,x-5,y-37,62,61);
    if(plan.steam && vak) smoke(ctx,vak.x+vak.w*.91,vak.y+2,puffs);
    const ready=sprite(ctx,plan.factory,x-5,y-37,62,61);
    if(!ready) {
      if(plan.steam) factory(ctx,x,y,puffs);
      else vroegeWerkplaats(ctx,x,y,plan.factory);
    }
  }
  for (let i=0;i<plan.children;i++) {
    const x=150+i*12.5;
    if(!sprite(ctx,'jonge-arbeider',x-4,157,8,17)) child(ctx,x,160);
  }
  for(let i=0;i<plan.homes;i++){
    const x = 33+(i%24)*30;
    const y = 304+(i>=24?40:0);
    roof(ctx,x,y,23,20,'#ebc19b','#98664f',plan.people,plan.home);
  }
  if(canal){
    const water=ctx.createLinearGradient(0,386,0,438);
    water.addColorStop(0,'#9bafaa');water.addColorStop(1,'#7c9a9c');
    ctx.fillStyle=water;ctx.fillRect(0,384,780,54);
    path(ctx,[[0,385],[780,385]],{color:'#536c68',width:3});
    ctx.fillStyle='rgba(225,243,235,.35)';
    for (let i=0;i<56;i++) ctx.fillRect((i*1217)%768,393+(i*17)%43,7+i%8,1);
  } else {
    ctx.fillStyle='#dbccb1'; ctx.fillRect(0,384,780,54);
  }
  if (rail) {
    path(ctx,[[0,371],[780,371]],{color:ink,width:2});
    path(ctx,[[0,379],[780,379]],{color:ink,width:2});
    for(let i=0;i<780;i+=13) path(ctx,[[i,366],[i,383]],{color:'#735242',width:2.5});
    if (!sprite(ctx,track.sprite,407,324,220,53)) {
      ctx.fillStyle=ink;
      ctx.fillRect(560,352,34,17);
      ctx.fillRect(586,342,8,10);
      for (let w=0;w<3;w++) {
        ctx.fillStyle='#915e40';
        ctx.fillRect(500-w*46,356,40,13);
        ctx.fillStyle='#f3ead8';
        ctx.fillRect(505-w*46,348,13,8);
        ctx.fillRect(521-w*46,348,13,8);
      }
    }
  } else if (canal) {
    if (!sprite(ctx,track.sprite,563,389,93,35)) {
      path(ctx,[[572,407],[644,407],[636,420],[585,420]],{closed:true,color:ink,fill:'#915e40',width:2});
      ctx.fillStyle='#dcb977';ctx.fillRect(590,397,39,10);
    }
  } else {
    path(ctx,[[0,375],[780,375]],{color:'#947d5b',width:6});
    sprite(ctx,track.sprite,571,347,88,31);
  }
  text(ctx,city.year,20,40,{size:30});
  text(ctx,plan.twente?'Enschede':'Britse textielstad',21,67,{size:18});
  if(plan.twente && city.year<1830 && plan.factories===0){
    if(sprite(ctx,'weefgetouw',342,211,61,65)) text(ctx,'Huisnijverheid',414,255,{size:18});
  }
  text(ctx,'Fabrieken',22,151,{size:22});
  text(ctx,'Woningen',18,289,{size:22});
  text(ctx,track.name,755,track.y+(canal?12:-9),{size:20,align:'right'});
}
