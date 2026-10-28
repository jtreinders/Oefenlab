// Gegenereerd door bronnen/rekenhuis/bouw-browser.py; wijzig de .mjs-bron.
// Optionele illustratieproef. Logische geometrie, hitgebieden en spelgegevens blijven van de engine.
import {treeViews} from './tree-assets.js';
import {inTrialGarden} from './visual-quality.js';
export {treeViews};
export function treeRotation(href){
 const match=/^assets\/(?:outdoor|visual-quality)\/garden-tree-([0-3])\.svg$/.exec(href??'');
 return match?Number(match[1]):null;
}
export function applyTreeImage(image,rotation){
 const v=treeViews[rotation],x=Number(image.getAttribute('x'))+512,y=Number(image.getAttribute('y'))+240;
 image.setAttribute('href',v.href);image.setAttribute('x',x-v.anchor.x);image.setAttribute('y',y-v.anchor.y);
 image.setAttribute('width',v.size.width);image.setAttribute('height',v.size.height);
 image.dataset.treeQuality='4c';
}
export function applyTreeQuality(svg,s,{allGardens=false}={}){
 for(const image of svg.querySelectorAll('image')){
  const rotation=treeRotation(image.getAttribute('href'));if(rotation===null)continue;
  const group=image.closest('[data-instance]');
  if(!allGardens&&group){const item=s.inventory.find(i=>i.id===group.dataset.instance);if(!item||!inTrialGarden(s,item))continue;}
  else if(!allGardens&&s.design.estate.zoneId!=='garden-1')continue;
  applyTreeImage(image,rotation);
 }
}
export function treeThumbnails(panel){for(const image of panel.querySelectorAll('image')){const r=treeRotation(image.getAttribute('href'));if(r!==null)applyTreeImage(image,r);}}
