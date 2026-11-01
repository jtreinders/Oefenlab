// Gegenereerd door bronnen/rekenhuis/bouw-browser.py; wijzig de .mjs-bron.
import {footprint,project} from './world.js';
// Alleen raakvlakken: catalogusvoetafdrukken en plaatsingsregels blijven leidend.
export function objectHitPolygon(item,p){
 const [w,d]=footprint(item,p.rotation),h=item.height;
 if(item.layer==='wall'){
  // Het lijstvlak hangt boven de vloer, in dezelfde lokale rotatie als de sprite.
  const turn=([x,y,z])=>p.rotation===0?[x,y,z]:p.rotation===1?[item.depth-y,x,z]:p.rotation===2?[item.width-x,item.depth-y,z]:[y,item.width-x,z];
  return [[.18,.025,48],[1.82,.025,48],[1.82,.025,116],[.18,.025,116]].map(v=>{const [x,y,z]=turn(v),q=project(p.x+x,p.y+y);return `${q.x},${q.y-z}`;}).join(' ');
 }
 const a=project(p.x,p.y),b=project(p.x+w,p.y),c=project(p.x+w,p.y+d),e=project(p.x,p.y+d);
 // Omhullende van de geprojecteerde doos: b op de vloer, niet c bovenin.
 return [[a.x,a.y-h],[b.x,b.y-h],[b.x,b.y],[c.x,c.y],[e.x,e.y],[e.x,e.y-h]].map(q=>q.join(',')).join(' ');
}
