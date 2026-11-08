// Gegenereerd door bronnen/rekenhuis/bouw-browser.py; wijzig de .mjs-bron.
import {gamingAssets} from './gaming-assets.js';
// Pure presentatiekeuze. Geen spelregels, opslag of DOM-nabewerking.
import {gardenAssets} from './visual-assets.js';
export const visualProfiles=Object.freeze({'garden-4d':gardenAssets});
export function resolveVisual(item,rotation=0,profile='standard',{phase,frame=0,vector=false}={}){
 if(profile==='cozy-trial'&&item.style==='cozy-nature')return {href:`assets/cozy-trial/${item.asset}-${rotation}.svg`,size:item.visual.size,anchor:item.visual.anchor};
 if(profile==='cozy-trial'&&item.id==='garden-path')return {href:`assets/cozy-trial/cozy-garden-path-${rotation}.svg`,size:item.visual.size,anchor:item.visual.anchor};
 if(profile==='gaming-trial'&&!vector&&gamingAssets[item.id]?.[rotation])return gamingAssets[item.id][rotation];
 if(profile==='gaming-trial'&&!vector&&['gaming-chair','gaming-sofa'].includes(item.id))return {href:`assets/gaming-hybrid/${item.id}-${rotation}.webp`,size:item.visual.size,anchor:item.visual.anchor};
 if(profile==='gaming-trial'&&item.style==='hardcore-gaming')return {href:`assets/gaming-trial/${item.asset}-${rotation}.svg`,size:item.visual.size,anchor:item.visual.anchor};
 const view=visualProfiles[profile]?.[item.id]?.[rotation];
 if(view)return view;
 const v=item.visual;
 const href=item.stages?item.stages[Math.max(0,Math.min(item.stages.length-1,(phase??item.stages.length)-1))].views[rotation]:v.animation?.frames?.[frame]?.[rotation]??v.views[rotation];
 return {href,size:v.size,anchor:v.anchor};
}
