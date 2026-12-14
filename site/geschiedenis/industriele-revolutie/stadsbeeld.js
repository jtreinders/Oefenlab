import {fmt} from '../lab.js';
import {path,text,point} from '../tekenen.js';
import {transports} from './model.js';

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

function roof(ctx,x,y,w,h,body,cap,people) {
  ctx.fillStyle=body;
  ctx.fillRect(x,y,w,h);
  path(ctx,[[x-3,y],[x+w/2,y-w*.33],[x+w+3,y]],{closed:true,color:ink,fill:cap,width:1.6});
  ctx.strokeStyle=ink;
  ctx.lineWidth=1.6;
  ctx.strokeRect(x,y,w,h);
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

export function paintCity(ctx,city,settings) {
  ctx.fillStyle='#e3eef1';
  ctx.fillRect(0,0,780,438);
  const hills = [[0,133],[74,87],[141,96],[227,69],[325,111],[419,83],[537,97],[653,60],[780,108],[780,438],[0,438]];
  path(ctx,hills,{closed:true,fill:'#cfd8b6',color:'#bac9a1',width:2});
  ctx.fillStyle='#e5e3c9';
  ctx.fillRect(0,154,780,222);
  const blocks = [[24,164,730,105],[24,280,730,88]];
  for (const [x,y,w,h] of blocks) {
    ctx.fillStyle='#d5cfb2';
    ctx.fillRect(x,y,w,h);
  }
  const puffs = 1+Math.round((settings.mechanisation ?? 45)/100*3);
  for(let i=0;i<Math.min(18,Math.ceil(city.factories/3));i++){
    factory(ctx,47+(i%9)*77,217+(i>=9?42:0),puffs);
  }
  const kids = Math.min(48,Math.round(city.children/100));
  for (let i=0;i<kids;i++) child(ctx,150+i*12.5,160);
  const people = Math.max(1,Math.min(9,Math.round(city.population/Math.max(1,city.homes))));
  for(let i=0;i<Math.min(48,Math.ceil(city.homes/150));i++){
    const x = 33+(i%24)*30;
    const y = 304+(i>=24?40:0);
    roof(ctx,x,y,23,20,'#ebc19b','#98664f',people);
  }
  ctx.fillStyle='#96c4cf';
  ctx.fillRect(0,384,780,54);
  path(ctx,[[0,385],[780,385]],{color:'#407b85',width:3});
  // Het vervoer dat echt werkt, volgt uit de vrachtkosten van het model (spoor pas vanaf het spoorjaar van de stad).
  const rail = city.shipping===transports.rail.cost;
  const canal = city.shipping===transports.canal.cost && (city.year>1780 || settings.transport!=='road');
  const track = rail ? {name:'Spoor',y:375} : canal ? {name:'Kanaal',y:416} : {name:'Weg',y:374};
  if (rail) {
    path(ctx,[[0,371],[780,371]],{color:ink,width:2});
    path(ctx,[[0,379],[780,379]],{color:ink,width:2});
    for(let i=0;i<780;i+=13) path(ctx,[[i,366],[i,383]],{color:'#735242',width:2.5});
    // Een goederentrein met balen katoen.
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
  } else if (canal) {
    path(ctx,[[572,407],[644,407],[636,420],[585,420]],{closed:true,color:ink,fill:'#915e40',width:2});
    ctx.fillStyle='#dcb977';
    ctx.fillRect(590,397,39,10);
  } else path(ctx,[[0,373],[780,373]],{color:'#947d5b',width:5});
  text(ctx,city.year,20,40,{size:30});
  text(ctx,'Fabrieken',22,151,{size:22});
  text(ctx,'Woningen',18,289,{size:22});
  text(ctx,track.name,755,track.y+(canal?12:-9),{size:20,align:'right'});
}
