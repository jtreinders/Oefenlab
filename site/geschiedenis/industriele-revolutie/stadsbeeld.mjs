import {fmt} from '../lab.mjs';
import {path,text,point} from '../tekenen.mjs';

const ink = '#263d4a';
const colors = ['#7a4c24','#146771'];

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

export function trendLegend(graph,baseline) {
  return series[graph].map(([,label],i) =>
    `<span><i class="dot" style="background:${seriesColors[i]}"></i>${label}</span>`).join('')
    +(baseline ? '<span><strong>┄</strong> Bewaard scenario</span>' : '');
}

function roof(ctx,x,y,w,h,body,cap) {
  ctx.fillStyle=body;
  ctx.fillRect(x,y,w,h);
  path(ctx,[[x-3,y],[x+w/2,y-w*.33],[x+w+3,y]],{closed:true,color:ink,fill:cap,width:1.6});
  ctx.strokeStyle=ink;
  ctx.lineWidth=1.6;
  ctx.strokeRect(x,y,w,h);
  ctx.fillStyle='#fff5c9';
  ctx.fillRect(x+4,y+5,Math.min(w-8,10),8);
  ctx.fillStyle='#415358';
  ctx.fillRect(x+w-8,y+h-10,5,10);
}

function factory(ctx,x,y) {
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
  for(let i=0;i<Math.min(18,Math.ceil(city.factories/3));i++){
    factory(ctx,47+(i%9)*77,217+(i>=9?42:0));
  }
  for(let i=0;i<Math.min(48,Math.ceil(city.homes/150));i++){
    const x = 33+(i%24)*30;
    const y = 304+(i>=24?40:0);
    roof(ctx,x,y,23,20,'#ebc19b','#98664f');
  }
  ctx.fillStyle='#96c4cf';
  ctx.fillRect(0,384,780,54);
  path(ctx,[[0,385],[780,385]],{color:'#407b85',width:3});
  const rail = settings.transport==='rail' && city.year>=1830;
  const canal = settings.transport!=='road' && !rail;
  const track = rail ? {name:'Spoor',y:375} : canal ? {name:'Kanaal',y:416} : {name:'Weg',y:374};
  if (rail) {
    path(ctx,[[0,371],[780,371]],{color:ink,width:2});
    path(ctx,[[0,379],[780,379]],{color:ink,width:2});
    for(let i=0;i<780;i+=13) path(ctx,[[i,366],[i,383]],{color:'#735242',width:2.5});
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
