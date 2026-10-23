// Gegenereerd door bronnen/rekenhuis/bouw-browser.py; wijzig de .mjs-bron.
import {gardenIds} from './garden-review.js';
import {product} from './config.js';
import {thumbnail} from './renderer.js';
const gallery=document.getElementById('garden-gallery');
for(const id of gardenIds){const item=product(id),article=document.createElement('article');article.className='garden-card';article.dataset.catalog=id;article.innerHTML=`<div class="garden-object"></div><h2>${item.name}</h2><p>${item.price} munten · ${item.width} × ${item.depth} tegels</p>`;const button=document.createElement('button');button.className='ol-btn-ghost';let rotation=0;const show=()=>{article.querySelector('.garden-object').innerHTML=thumbnail(item,rotation,'garden-4d');button.textContent=`Draai ${item.name.toLowerCase()} · ${rotation*90}°`;article.dataset.rotation=rotation;};button.onclick=()=>{rotation=(rotation+1)%4;show();};article.setRotation=r=>{rotation=r;show();};article.append(button);gallery.append(article);show();}
document.getElementById('garden-rotation').onchange=e=>{for(const article of gallery.children)article.setRotation(Number(e.target.value));};
