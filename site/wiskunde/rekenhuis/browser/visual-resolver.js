// Gegenereerd door bronnen/rekenhuis/bouw-browser.py; wijzig de .mjs-bron.
import {data as inrichting} from './inrichting-data.js';
// Pure presentatiekeuze. Geen spelregels, opslag of DOM-nabewerking.
import {gardenAssets} from './visual-assets.js';
import {refreshAssets} from './production-gaming-cozy.js';
import {urbanRefreshAssets} from './production-urban-refresh.js';
import {product} from './config.js';
export const visualProfiles=Object.freeze({'garden-4d':gardenAssets});
export function resolveVisual(item,rotation=0,profile='standard',{phase,frame=0,legacy=false}={}){
 if(item.visual.exact)return item.visual.exact[rotation]??item.visual.exact[0];
 if(profile==='standard'){const garden=inrichting.tuinbeelden[item.id]?.[rotation]??gardenAssets[item.id]?.[rotation];if(garden)return garden;}
 if(item.finish)return {href:item.visual.views[0],size:item.visual.size,anchor:item.visual.anchor};
 if(profile==='cozy-trial'&&item.style==='cozy-nature')return {href:`assets/cozy-trial/${item.asset}-${rotation}.svg`,size:item.visual.size,anchor:item.visual.anchor};
 if(profile==='cozy-trial'&&item.id==='garden-path')return {href:`assets/cozy-trial/cozy-garden-path-${rotation}.svg`,size:item.visual.size,anchor:item.visual.anchor};
 // Alleen het bestaande artikel zelf krijgt de beeldupdate. Een andere
 // collectie of een expliciet gegeven beeldset behoudt haar eigen presentatie.
 const original=!legacy&&['standard','urban-trial'].includes(profile)?product(item.id):null;
 const refreshed=original?.style===item.style&&original?.visual===item.visual
  ?urbanRefreshAssets[item.id]?.[rotation]??(profile==='standard'?refreshAssets[item.id]?.[rotation]:null):null;
 const view=refreshed??visualProfiles[profile]?.[item.id]?.[rotation];
 if(view)return view;
 const v=item.visual;
 const href=item.stages?item.stages[Math.max(0,Math.min(item.stages.length-1,(phase??item.stages.length)-1))].views[rotation]:v.animation?.frames?.[frame]?.[rotation]??v.views[rotation];
 return {href,size:v.size,anchor:v.anchor};
}
