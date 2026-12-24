// Vereenvoudigd lesbeeld: ieder tankdebiet in het model heeft een eigen
// pompkanaal met afsluiter naar buitenwater. Geen ontwerp van een echte installatie.
import {pipe} from '../machines/beeld.js';
import {stream,arrow} from './tekenen.js';

const route=(tank,port,pump,valve,points)=>({tank,port,pump,valve,points});
export const ballastRoutes = {
  aft: route([181,233],[280,254],[262,242],[234,242],[[280,268],[280,254],[280,242],[181,242],[181,233]]),
  fore: route([446,233],[360,254],[378,242],[406,242],[[360,268],[360,254],[360,242],[446,242],[446,233]])
};
export const pointsPath = points => points.map(([x,y],i)=>`${i?'L':'M'}${x} ${y}`).join(' ');
// Positief = van zee naar de tank. Negatief = van tank naar zee.
export const ballastDirection = q => q>0?1:q<0?-1:0;
export const ballastRoute = (name,q) => {
  const r=ballastRoutes[name];
  return ballastDirection(q)<0?[...r.points].reverse():r.points;
};

export const ballastPitch = trim => trim*2.7;
export const ballastShift = draft => (draft-6)*4;
export function tankView(name,x,level,pitch=0) {
  const f=Math.min(1,Math.max(0,level));
  const top=f===1?184:238-f*37, contour=`M${x+2} 201H${x+100}L${x+92} 238H${x+8}Z`;
  return `<g data-ballast-tank="${name}" data-level="${f}"><path d="M${x} 199h103l-9 41h-88Z" fill="#eef5f5" stroke="#264b62" stroke-width="1.5"/>
    <clipPath id="ballast-fill-${name}"><path d="${contour}"/></clipPath>
    <g clip-path="url(#ballast-fill-${name})"><path d="M${x-30} ${top}H${x+133}V280H${x-30}Z" fill="#52a7bf" opacity="${f>0?1:0}" transform="rotate(${-pitch} ${x+51} ${top})"/></g>
    <text x="${x+51}" y="218" text-anchor="middle" font-size="12" font-weight="700" fill="#203849" stroke="#f8fcff" stroke-width="3" paint-order="stroke" aria-hidden="true">${Math.round(f*100)}%</text></g>`;
}

export function ballastChannel(name,q,t){
  const r=ballastRoutes[name], d=ballastDirection(q), [px,py]=r.pump,[vx,vy]=r.valve;
  const [sx,sy]=r.port;
  const mark=name==='aft'?202:427, towardTank=name==='aft'?-1:1;
  // De getekende leiding eindigt bij de doorvoer door de romp, de
  // bewegende waterlijn loopt nog een stukje door naar de open zee.
  const metalPath=pointsPath(r.points.slice(1));
  const flowPath=pointsPath(ballastRoute(name,q));
  const color=d>0?'#006a8c':'#a44a24';
  const rotation=d*t*150*Math.min(1,Math.abs(q)/3);
  return `<g data-ballast-channel="${name}" data-direction="${d}">
    ${pipe(metalPath,6,d?'#c7e4ee':'#aebac1')}
    <path d="M${sx-8} ${sy}h16" stroke="#203c51" stroke-width="3" stroke-linecap="round"/>
    <path d="M${sx-6} ${sy+2}h12" stroke="#e1e9e9" stroke-width="1.5"/>
    ${d?`<g data-ballast-flow="${name}">${stream(flowPath,t*Math.min(1.5,Math.abs(q)/2),color,2.1)}</g>`:''}
    <circle cx="${px}" cy="${py}" r="11.5" fill="#f3e3cb" stroke="#674a37" stroke-width="1.5"/>
    <circle cx="${px}" cy="${py}" r="8" fill="#faf6ee" stroke="#916841"/>
    <g transform="rotate(${rotation} ${px} ${py})"><path d="M${px} ${py-6}q7 1 4 6l-4-1q-3 7-6 2l3-3q-2-4 3-4Z" fill="#956743" stroke="#634732" stroke-width=".6"/><circle cx="${px}" cy="${py}" r="1.7" fill="#634732"/></g>
    <rect x="${vx-9}" y="${vy-7}" width="18" height="14" rx="2" fill="#faf9f2" stroke="#604c41" stroke-width="1.5"/>
    <path d="M${vx-7} ${vy-5}l14 10v-10l-14 10Z" fill="${d?'#95c3d0':'#b4bfc3'}" stroke="#5d6871" stroke-width="1"/>
    <path d="M${vx} ${vy-9}v-6m-5 0h10" stroke="#604c41" stroke-width="2"/>
    ${d?arrow(sx,d>0?sy+16:sy+4,sx,d>0?sy+4:sy+16,color,1.9)+arrow(mark,242,mark+10*d*towardTank,242,color,1.7):`<path d="M${vx} ${vy-6}v12" stroke="#6b3030" stroke-width="2"/>`}
  </g>`;
}
