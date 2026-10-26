// Beperkte materiaaldemonstratie: bestaande eigen geometrie blijft de bron.
import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {catalog} from '../../../site/wiskunde/rekenhuis/config.mjs';
import {visualPalette as p,trialIds} from '../../../site/wiskunde/rekenhuis/visual-quality.mjs';
const root=new URL('../../../site/wiskunde/rekenhuis/',import.meta.url),target=new URL('assets/visual-quality/',root);
await mkdir(target,{recursive:true});
const materials={
 wood:[p.oak,p.oakLight,p.oakDark],darkWood:['#915224','#c68b45','#553319'],cream:['#d5bd8d','#fff1ca','#a38b60'],
 sage:[p.cozy,p.cozyLight,p.cozyDark],deepSage:[p.leaf,p.leafLight,p.leafDark],steel:['#54636b','#94a4a5','#293b43'],
 soil:['#67432a','#956c3b','#3d301b'],clay:[p.clay,p.clayLight,p.clayDark],stone:[p.stone,p.stoneLight,p.stoneDark],
 water:[p.water,p.waterLight,p.waterDark]
};
const originals={wood:['#b98654','#e3bc88','#96663e','#ac7f53','#d8b282','#7f5e3e'],darkWood:['#8e6343','#c09365','#6e4931'],cream:['#d9d1bd','#fff7e7','#bdb59f','#d6cbb2','#fff0d2','#b5a68b'],sage:['#9ba98b','#c4cfac','#78896b'],deepSage:['#526e57','#78976e','#3b5343'],steel:['#4a6164','#829395','#304448'],soil:['#584234','#715344','#392e27','#6e5140','#987153','#4e3c2e'],clay:['#bd8265','#e6ad87','#925c49'],stone:['#a7aca6','#d4d6c9','#868f88'],water:['#70a9ad','#88bdc0','#9cd3d4']};
const foliage=['#527b49','#668c50','#789b5b','#8ca96a','#a6bc7e','#7c9f5e','#6f975e','#4c774d','#6b925b','#496d4a','#70945b','#91aa67'];
function finish(svg,id){
 const defs=[];const colors=new Map();
 for(const [name,old]of Object.entries(originals))for(const [i,color]of old.entries()){
  const slot=i%3,base=materials[name][slot],key=`vq-${name}-${slot}`;colors.set(color,key);
  if(i<3){const light=materials[name][Math.max(0,slot-1)]===base?materials[name][1]:materials[name][Math.max(0,slot-1)];
   defs.push(`<linearGradient id="${key}-light" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${slot===1?base:light}"/><stop offset=".5" stop-color="${base}"/><stop offset="1" stop-color="${materials[name][2]}" stop-opacity=".94"/></linearGradient>`);
   const grain=name.toLowerCase().includes('wood')?`<path d="M.02 .15Q.3 .08 .6 .14T.98 .15M.02 .42Q.4 .5 .98 .4M.02 .74Q.5 .63 .98 .74" fill="none" stroke="${materials[name][2]}" stroke-width=".005" opacity=".28"/>`:['sage','cream'].includes(name)?'<path d="M0 .2H1M0 .4H1M0 .6H1M0 .8H1" stroke="#ffffff" stroke-width=".004" opacity=".13"/>':'';
   defs.push(`<pattern id="${key}" width="1" height="1" patternContentUnits="objectBoundingBox"><rect width="1" height="1" fill="url(#${key}-light)"/>${grain}</pattern>`);
  }
 }
 for(const [i,color]of foliage.entries()){const key='vq-leaf-'+i,light=i%3===0?p.leaf:p.leafLight,dark=i%3===0?p.leafDark:p.leaf;
  colors.set(color,key);defs.push(`<radialGradient id="${key}" cx=".3" cy=".22" r=".8"><stop stop-color="${light}"/><stop offset=".55" stop-color="${p.leaf}"/><stop offset="1" stop-color="${dark}"/></radialGradient>`);
 }
 svg=svg.replaceAll('#d89270','#e76679').replaceAll('#ebc879','#ffd04a').replaceAll('#e8ded3','#fff1d3');
 svg=svg.replace(/fill="(#[0-9a-f]{6})"/gi,(match,color)=>colors.has(color.toLowerCase())?`fill="url(#${colors.get(color.toLowerCase())})"`:match);
 // Zachte, gerichte contactschaduw. Alleen de oorspronkelijke grondschaduw krijgt dit filter.
 svg=svg.replace(/(<ellipse[^>]+fill="#(?:173b2d|13201e)"[^>]*)(\/>)/g,(m,a,b)=>a.replace(/opacity="[^"]+"/,'opacity=".28"').replace(/filter="[^"]+"/,'')+' filter="url(#vq-contact-shadow)" transform="translate(6 5)"'+b);
 defs.push('<filter id="vq-contact-shadow" x="-60%" y="-100%" width="240%" height="340%"><feGaussianBlur stdDeviation="3"/></filter>');
 svg=svg.replace(/(<svg[^>]*>)/,`$1<defs>${defs.join('')}</defs>`);
 return svg.replace('role="img"','data-visual-quality="trial" role="img"').replace(/aria-label="([^"]+)"/,`aria-label="$1, materiaalproef 4B"`);
}
for(const id of trialIds){const item=catalog.find(p=>p.id===id);for(let r=0;r<4;r++)await writeFile(new URL(`${id}-${r}.svg`,target),finish(await readFile(new URL(item.visual.views[r],root),'utf8'),id));}
console.log(`${trialIds.length*4} afzonderlijke proefaanzichten; bestaande assets blijven ongewijzigd.`);

const swatches=[['Gras',p.grassLight,p.grass,p.grassDark],['Bladeren',p.leafLight,p.leaf,p.leafDark],['Eikenhout',p.oakLight,p.oak,p.oakDark],['Steen',p.stoneLight,p.stone,p.stoneDark],['Water',p.waterLight,p.water,p.waterDark],['Cozy-textiel',p.cozyLight,p.cozy,p.cozyDark],['Terracotta',p.clayLight,p.clay,p.clayDark],['Hardcore Gaming',p.gamingWhite,p.gaming,p.gamingRed],['Bediening',p.panel,p.ink,p.accent]];
const luminance=color=>{const c=color.slice(1).match(/../g).map(n=>parseInt(n,16)/255).map(n=>n<=.04045?n/12.92:((n+.055)/1.055)**2.4);return c[0]*.2126+c[1]*.7152+c[2]*.0722;};
let board='<svg xmlns="http://www.w3.org/2000/svg" width="900" height="650" viewBox="0 0 900 650" role="img" aria-label="Voorgesteld Rekenhuis-palet: licht, basis en schaduw"><rect width="900" height="650" rx="18" fill="#fffdf7"/><g font-family="Atkinson Hyperlegible, sans-serif" fill="#163345"><text x="28" y="40" font-size="25" font-weight="700">Rekenhuis - voorgesteld wereldpalet</text><text x="28" y="66" font-size="16">Fase 4B - ter beoordeling. Tekst en bediening houden eigen contrastrollen.</text>';
for(const [i,row]of swatches.entries()){const y=100+i*58;board+=`<text x="28" y="${y+27}" font-size="17">${row[0]}</text>`;for(let n=1;n<4;n++){const color=row[n],x=205+(n-1)*220,text=luminance(color)>.18?'#000000':'#ffffff';board+=`<rect x="${x}" y="${y}" width="202" height="43" rx="8" fill="${color}" stroke="#a7ac9f"/><text x="${x+14}" y="${y+28}" font-size="17" fill="${text}">${color}</text>`;}}
await writeFile(new URL('palet.svg',import.meta.url),board+'</g></svg>\n');
