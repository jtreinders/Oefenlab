// Gegenereerd door bronnen/rekenhuis/bouw-browser.py; wijzig de .mjs-bron.
// Afzonderlijke, optionele ontwerpproef. Geen catalogus-, economie- of opslagmutaties.
import {catalog} from './config.js';
import {floorPolygon} from './renderer.js';
import {footprint,project} from './world.js';

export const visualPalette=Object.freeze({
 grass:'#58ad32',grassLight:'#83cc45',grassDark:'#337c29',leaf:'#308937',leafLight:'#82bd42',leafDark:'#155e2c',
 oak:'#b86e2c',oakLight:'#edbd70',oakDark:'#74411e',plaster:'#fff0d0',plasterShade:'#d3b58b',
 stone:'#aaa995',stoneLight:'#eee5cd',stoneDark:'#666e60',water:'#129ec9',waterLight:'#71e1eb',waterDark:'#096d99',
 cozy:'#67973e',cozyLight:'#a5c76a',cozyDark:'#355e2c',clay:'#c35d32',clayLight:'#f2a365',clayDark:'#883c23',
 gaming:'#252b31',gamingRed:'#bc2830',gamingWhite:'#eef7f5',ink:'#163345',panel:'#ffffff',accent:'#1d4fd8'
});
export const trialIds=Object.freeze(['bed','chair','desk','plant','cabinet','lamp','sofa','rug','side-table','wall-art',
 'garden-tree','garden-shrub','garden-flowers','garden-bench','garden-pond','garden-shed','garden-path','garden-vegetables']);
export const trialAssets=Object.fromEntries(trialIds.map(id=>[id,[0,1,2,3].map(r=>`assets/visual-quality/${id}-${r}.svg`)]));
export const trialRoom=(s,r)=>r?.style==='cozy-nature'&&r.id==='room-1';
export function inTrialGarden(s,item){
 const p=item.placement,z=s.estate.parcels.find(z=>z.id==='garden-1');if(!p||p.roomId!=='outdoors'||!z)return false;
 const spec=catalog.find(c=>c.id===item.catalogId);if(!spec)return false;const [w,d]=footprint(spec,p.rotation);
 return p.x>=z.x&&p.y>=z.y&&p.x+w<=z.x+z.width&&p.y+d<=z.y+z.depth;
}
const ns='http://www.w3.org/2000/svg';
function fragment(markup){const g=document.createElementNS(ns,'g');g.innerHTML=markup;return g;}
const roomColors={
 '#c6a27b':'url(#vq-oak-floor)','#ded3b9':'url(#vq-ash-floor)','#eee7d9':'url(#vq-plaster)',
 '#e6dfce':'url(#vq-plaster)','#f0eade':'#e0c6a0','#d9d1bf':'#d3b58b','#c2cbb9':'#8caf65','#a8b5a0':'#668943',
 '#c7dfd7':'#8edce2','#c9e4dc':'#8edce2','#abc0a4':'#8ac555','#73967a':'#369348','#6e9275':'#308a40',
 '#9a7654':'#75421f','#e2c5a1':'#efbd77','#faf7ed':'#fff4d7','#faf7ef':'#fff4d7','#f1d5ac':'#ffe2a2'
};
function roomFinish(group,w,d){
 for(const el of group.querySelectorAll('[fill],[stroke],[stop-color]'))for(const attr of ['fill','stroke','stop-color']){
  const color=el.getAttribute(attr);if(roomColors[color])el.setAttribute(attr,attr==='stop-color'&&roomColors[color].startsWith('url(')?visualPalette.plaster:roomColors[color]);
 }
 const corners=floorPolygon(0,0,w,d),a=project(.4,1),b=project(3.1,1),c=project(Math.min(w,5.9),Math.min(d,5.8)),e=project(Math.min(w,3.2),Math.min(d,5.8));
 const overlay=fragment(`<g class="quality-sunlight" pointer-events="none"><defs><clipPath id="vq-light-clip"><polygon points="${corners}"/></clipPath></defs><g clip-path="url(#vq-light-clip)"><polygon points="${a.x},${a.y} ${b.x},${b.y} ${c.x},${c.y} ${e.x},${e.y}" fill="#ffe7a2" opacity=".22"/><path d="M${floorPolygon(0,0,w,d).replaceAll(' ','L')}Z" fill="none" stroke="#573616" stroke-width="13" opacity=".11"/></g></g>`);
 const firstImage=group.querySelector(':scope > image');group.insertBefore(overlay,firstImage??group.querySelector('#tiles'));
}
function definitions(){const p=visualPalette;return `<defs id="quality-defs">
 <linearGradient id="vq-plaster" x2=".8" y2="1"><stop stop-color="${p.plaster}"/><stop offset="1" stop-color="${p.plasterShade}"/></linearGradient>
 <pattern id="vq-oak-floor" width="96" height="32" patternUnits="userSpaceOnUse" patternTransform="matrix(1 .5 -1 .5 300 100)"><rect width="96" height="32" fill="${p.oakLight}"/><path d="M0 0H96M0 16H96M48 0V16M12 16V32" stroke="${p.oakDark}" stroke-width=".8" opacity=".65"/><path d="M3 5Q30 2 47 6T94 5M3 10Q40 13 92 10M2 23Q35 18 93 23M6 27Q48 31 90 27" fill="none" stroke="${p.oak}" opacity=".55" stroke-width=".65"/></pattern>
 <pattern id="vq-ash-floor" href="#vq-oak-floor"><rect width="96" height="32" fill="#eddaa9"/><path d="M0 0H96M0 16H96M48 0V16M12 16V32M2 8Q44 3 94 8M2 25Q44 30 94 25" fill="none" stroke="#92713c" stroke-width=".7" opacity=".5"/></pattern>
 <linearGradient id="vq-grass-shade" x2="1" y2="1"><stop stop-color="${p.grassLight}"/><stop offset=".5" stop-color="${p.grass}"/><stop offset="1" stop-color="${p.grassDark}"/></linearGradient>
 <pattern id="vq-grass" width="91" height="67" patternUnits="userSpaceOnUse"><rect width="91" height="67" fill="${p.grass}"/><path d="M3 17l2-4 2 4m17 26l2-5 2 4m25-28l1-3 3 4m23 30l2-4 3 4M11 58l2-3 2 3m31-10l2-3 2 4M71 6l2-4 2 5M39 26l1-3 3 3" fill="none" stroke="${p.grassLight}" stroke-width="1.1"/><path d="M15 31l2-3 2 4m41 20l2-4 2 4M80 28l1-3 2 4" fill="none" stroke="${p.grassDark}" stroke-width=".8" opacity=".6"/></pattern>
 </defs>`;}
export function qualityApplies(s,outside,roomId){return outside?s.design.estate.zoneId==='garden-1':s.design.mode==='cozy-nature'||s.design.mode==='own'&&trialRoom(s,s.world.rooms.find(r=>r.id===roomId));}

// Alleen de presentatielaag wordt aangekleed; selectie, hits, volgorde en logische maten blijven intact.
export function applyVisualQuality(svg,s,{outside=false,roomId='room-1',overview=false}={}){
 const scene=svg.querySelector('#scene');scene.prepend(fragment(definitions()));
 const rooms=outside||overview?[...scene.querySelectorAll('[data-rendered-room]')].filter(g=>trialRoom(s,s.world.rooms.find(r=>r.id===g.dataset.renderedRoom))):qualityApplies(s,false,roomId)?[scene]:[];
 const allowedImages=new Set();
 for(const group of rooms){const room=s.world.rooms.find(r=>r.id===(group.dataset.renderedRoom??roomId));roomFinish(group,room?.width??6,room?.depth??6);for(const el of group.querySelectorAll('image'))allowedImages.add(el);}
 if(outside){const garden=scene.querySelector('[data-parcel="garden-1"]');if(garden){garden.setAttribute('fill','url(#vq-grass)');garden.setAttribute('stroke',visualPalette.grassDark);const light=document.createElementNS(ns,'polygon');light.setAttribute('points',garden.getAttribute('points'));light.setAttribute('fill','url(#vq-grass-shade)');light.setAttribute('opacity','.3');light.setAttribute('pointer-events','none');garden.after(light);}
  for(const g of scene.querySelectorAll('[data-instance]')){const item=s.inventory.find(i=>i.id===g.dataset.instance);if(item&&inTrialGarden(s,item))for(const el of g.querySelectorAll('image'))allowedImages.add(el);}
 }
 for(const image of allowedImages){const href=image.getAttribute('href'),item=catalog.find(p=>p.visual.views.includes(href));if(item&&trialAssets[item.id])image.setAttribute('href',trialAssets[item.id][item.visual.views.indexOf(href)]);}
 svg.dataset.visualQuality='trial';
}
export function qualityThumbnails(panel,s,active){if(!active)return;for(const image of panel.querySelectorAll('image')){const item=catalog.find(p=>p.visual.views.includes(image.getAttribute('href')));if(item&&trialAssets[item.id])image.setAttribute('href',trialAssets[item.id][0]);}}
