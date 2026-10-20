// Eigen SVG-blokken. Catalogusmetadata en illustratie zijn bewust gescheiden.
import {footprint,project} from './world.mjs';
export function objectSvg(item,x=0,y=0,rotation=0){
 const p=project(x,y),[w,d]=footprint(item,rotation),q=project(x+w,y),r=project(x+w,y+d),s=project(x,y+d),h=item.height;
 const points=arr=>arr.map(v=>v.join(',')).join(' '),top=points([[p.x,p.y-h],[q.x,q.y-h],[r.x,r.y-h],[s.x,s.y-h]]);
 let shape=`<polygon points="${points([[s.x,s.y-h],[r.x,r.y-h],[r.x,r.y],[s.x,s.y]])}" fill="${item.color}"/><polygon points="${points([[q.x,q.y-h],[r.x,r.y-h],[r.x,r.y],[q.x,q.y]])}" fill="${item.color}"/><polygon points="${top}" fill="var(--vak-soft)"/>`;
 const cx=(p.x+r.x)/2,cy=(p.y+r.y)/2-h;
 if(item.id==='plant')shape+=`<ellipse cx="${cx}" cy="${cy-10}" rx="15" ry="21" fill="${item.color}"/>`;
 if(item.id==='lamp')shape+=`<path d="M${cx-18} ${cy} L${cx-10} ${cy-18} H${cx+10} L${cx+18} ${cy} Z" fill="var(--ol-hint-bg)"/>`;
 if(item.id==='bed')shape+=`<ellipse cx="${cx}" cy="${cy}" rx="15" ry="8" fill="white"/>`;
 return `<g class="object" stroke="var(--ol-ink)" stroke-width="1.2">${shape}<path d="M${cx} ${cy-5} l${rotation%2?'-8':'8'} 4" stroke-width="3"/></g>`;
}
export function thumbnail(item){return `<svg viewBox="180 15 240 160" aria-hidden="true">${objectSvg(item)}</svg>`;}
