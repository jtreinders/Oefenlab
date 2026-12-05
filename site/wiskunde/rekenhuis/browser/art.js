// Gegenereerd door bronnen/rekenhuis/bouw-browser.py; wijzig de .mjs-bron.
// Compatibiliteitsingang: ook oude gebruikers van art.js krijgen de nieuwe assets.
import {project} from './world.js';
import {resolveVisual} from './visual-resolver.js';
export {thumbnail} from './renderer.js';
export function objectSvg(item,x=0,y=0,rotation=0){const p=project(x,y),v=resolveVisual(item,rotation);return `<image href="${v.href}" x="${p.x-v.anchor.x}" y="${p.y-v.anchor.y}" width="${v.size.width}" height="${v.size.height}"/>`;}
