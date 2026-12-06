// Gegenereerd door bronnen/rekenhuis/bouw-browser.py; wijzig de .mjs-bron.
import {treeReviewState} from './tree-review.js';
import {renderEstate} from './estate-renderer.js';
import {applyVisualQuality} from './visual-quality.js';
import {applyTreeImage,applyTreeQuality} from './tree-quality.js';
const ns='http://www.w3.org/2000/svg',versions=[['4','Fase 4 · oorspronkelijke boom'],['4b','Fase 4B · materiaalproef'],['4c','Fase 4C · nieuwe illustratie']];
function imageCard(version,label,r){
 const figure=document.createElement('figure');figure.className='tree-card';figure.dataset.version=version;
 const caption=document.createElement('figcaption');caption.textContent=label;
 const svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','-110 -160 220 260');svg.setAttribute('role','img');svg.setAttribute('aria-label',label+', aanzicht '+(r+1));
 svg.innerHTML=`<image href="assets/${version==='4b'?'visual-quality':'outdoor'}/garden-tree-${r}.svg" x="-512" y="-240" width="1024" height="768"/>`;
 if(version==='4c')applyTreeImage(svg.querySelector('image'),r);figure.append(caption,svg);return figure;
}
function render(){
 const r=Number(document.getElementById('tree-rotation').value);document.getElementById('tree-comparison').replaceChildren(...versions.map(([v,l])=>imageCard(v,l,r)));
 const s=treeReviewState();for(const i of s.inventory.filter(i=>i.catalogId==='garden-tree'))i.placement.rotation=r;
 const gardens=document.getElementById('tree-gardens');gardens.replaceChildren();
 for(const [version,label]of versions){const figure=document.createElement('figure');figure.className='tree-garden';figure.dataset.version=version;const caption=document.createElement('figcaption');caption.textContent=label;const svg=document.createElementNS(ns,'svg');svg.classList.add('tree-scene');svg.setAttribute('aria-hidden','true');figure.append(caption,svg);gardens.append(figure);renderEstate(svg,s,{camera:{x:0,y:0,zoom:1},profile:'illustratieproef'});if(version!=='4')applyVisualQuality(svg,s,{outside:true});if(version==='4c')applyTreeQuality(svg,s);for(const el of svg.querySelectorAll('[tabindex]'))el.removeAttribute('tabindex');}
 document.getElementById('tree-status').textContent='Aanzicht '+(r+1)+' van 4. De tuinindeling en het vloeranker zijn gelijk voor alle versies.';
}
document.getElementById('tree-rotation').addEventListener('change',render);render();
