import land from './land.js';
import {path,trace} from './tekenen.js';
export {path,text,point} from './tekenen.js';

export const palette = ['#9b5224','#17656b','#654883'];
export const sea = '#dcebf0';
export const earth = '#f6f1e5';
export const coast = '#a9987d';

// Projectie van lengte/breedte naar beeldpunten, met de inverse voor aanwijzen en zoomen.
export function projection(canvas, bounds) {
  const {width,height} = canvas;
  const [west,south,east,north] = bounds;
  const aspect = Math.cos((south+north)*Math.PI/360);
  const midX = (west+east)/2;
  const midY = (south+north)/2;
  const scale = Math.min((width-28)/((east-west)*aspect),(height-24)/(north-south));
  const project = ([lon,lat]) => [width/2+(lon-midX)*scale*aspect,height/2-(lat-midY)*scale];
  project.invert = ([x,y]) => [midX+(x-width/2)/(scale*aspect),midY-(y-height/2)/scale];
  project.degreesPerPixel = 1/scale;
  return project;
}

export function map(ctx, bounds, {land: polygons = land} = {}) {
  const {width,height} = ctx.canvas;
  const [west,south,east,north] = bounds;
  const project = projection(ctx.canvas,bounds);
  ctx.fillStyle = sea;
  ctx.fillRect(0,0,width,height);
  const grid = east-west < 10 ? 1 : east-west < 80 ? 10 : 30;
  for (let lon = Math.ceil(west/grid)*grid; lon < east; lon+=grid) {
    path(ctx,[project([lon,south-35]),project([lon,north+35])],{color:'#c4dbe3',width:1});
  }
  for (let lat = Math.ceil(south/grid)*grid; lat < north; lat+=grid) {
    path(ctx,[project([west-55,lat]),project([east+55,lat])],{color:'#c4dbe3',width:1});
  }
  ctx.beginPath();
  for (const polygon of polygons) {
    for (const ring of polygon) { trace(ctx,ring.map(project)); ctx.closePath(); }
  }
  ctx.fillStyle = earth;
  ctx.fill('evenodd');
  ctx.strokeStyle = coast;
  ctx.lineWidth = 1.15;
  ctx.stroke();
  return project;
}

export function clipToLand(ctx, project, polygons = land) {
  ctx.beginPath();
  for (const polygon of polygons) {
    for (const ring of polygon) { trace(ctx,ring.map(project)); ctx.closePath(); }
  }
  ctx.clip('evenodd');
}

export function routeLine(ctx, points, {color='#17656b',dash=[],phase}={}) {
  path(ctx,points,{color,width:4,dash});
  const lengths = points.slice(1).map(([x,y],index) => Math.hypot(x-points[index][0],y-points[index][1]));
  const total = lengths.reduce((sum,n) => sum+n,0);
  let progress = total*(phase === undefined ? .65 : (phase/8)%1);
  let index = 0;
  while (progress > lengths[index] && index < lengths.length-1) progress -= lengths[index++];
  const [fromX,fromY] = points[index];
  const [toX,toY] = points[index+1];
  const ratio = lengths[index] ? progress/lengths[index] : 0;
  ctx.save();
  ctx.translate(fromX+(toX-fromX)*ratio,fromY+(toY-fromY)*ratio);
  ctx.rotate(Math.atan2(toY-fromY,toX-fromX));
  path(ctx,[[9,0],[-8,-7],[-4,0],[-8,7]],{color:'#fff',width:1.6,closed:true,fill:color});
  ctx.restore();
}

export function legendDot(color, label) {
  return `<span><i class="dot" style="background:${color}"></i>${label}</span>`;
}

export const naturalEarth = ['Natural Earth · 1:110m Land (publiek domein)','https://github.com/nvkelso/natural-earth-vector/blob/master/geojson/ne_110m_land.geojson'];
