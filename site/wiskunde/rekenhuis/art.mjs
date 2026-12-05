// Compatibiliteitsingang: ook oude gebruikers van art.mjs krijgen de nieuwe assets.
import {project} from './world.mjs';
import {resolveVisual} from './visual-resolver.mjs';
export {thumbnail} from './renderer.mjs';
export function objectSvg(item,x=0,y=0,rotation=0){const p=project(x,y),v=resolveVisual(item,rotation);return `<image href="${v.href}" x="${p.x-v.anchor.x}" y="${p.y-v.anchor.y}" width="${v.size.width}" height="${v.size.height}"/>`;}
