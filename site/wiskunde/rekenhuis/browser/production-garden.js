// Gegenereerd door bronnen/rekenhuis/bouw-browser.py; wijzig de .mjs-bron.
import {gardenAssets} from './visual-assets.js';
import {gardenNewAssets} from './garden-production-assets.js';
// JT 18-11-2026: de boom is in deze proeftuin te klein. Vergroot rond de stamvoet
// (midden van de 2x2-footprint = 40 scene-eenheden onder het anker); de plaats op de vloer blijft gelijk.
export const TREE_SCALE=1.45;
const grow=v=>({...v,size:{width:v.size.width*TREE_SCALE,height:v.size.height*TREE_SCALE},
 anchor:{x:v.anchor.x*TREE_SCALE,y:(v.anchor.y+40)*TREE_SCALE-40}});
export const assets=Object.freeze({...gardenAssets,...gardenNewAssets,'garden-tree':gardenAssets['garden-tree'].map(grow)});
