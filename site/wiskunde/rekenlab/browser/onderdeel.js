// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
import {startRekenlab} from './app.js';
import {skills} from './skills.js';

import {labRoot} from './paths.js';

export async function mountRekenlab(el, {titel, vaardigheden}){
 if(!(el instanceof HTMLElement) || typeof titel !== 'string' || !titel.trim() ||
  !Array.isArray(vaardigheden) || !vaardigheden.length ||
  vaardigheden.some(id => !Object.hasOwn(skills, id))){
  throw new TypeError('Geef een element, een titel en geldige Rekenlab-vaardigheden op.');
 }

 const response = await fetch(new URL('index.html', labRoot));
 if(!response.ok) throw new Error('De Rekenlab-interface kon niet worden geladen.');
 const page = new DOMParser().parseFromString(await response.text(), 'text/html');
 const main = page.querySelector('main');
 main.querySelector('h1').textContent = titel;
 for(const link of main.querySelectorAll('a[href]')){
  link.href = new URL(link.getAttribute('href'), labRoot);
 }
 const stylesheets = [];
 for(const source of page.querySelectorAll('link[rel="stylesheet"]')){
  const url = new URL(source.getAttribute('href'), labRoot).href;
  if([...document.querySelectorAll('link[rel="stylesheet"]')].some(link => link.href === url)) continue;
  const stylesheet = document.createElement('link');
  stylesheet.rel = 'stylesheet';
  stylesheet.href = url;
  stylesheets.push(new Promise((resolve, reject) => {
   stylesheet.addEventListener('load', resolve, {once:true});
   stylesheet.addEventListener('error', () => {
    stylesheet.remove();
    reject(new Error('De opmaak van het Rekenlab kon niet worden geladen.'));
   }, {once:true});
  }));
  document.head.append(stylesheet);
 }
 await Promise.all(stylesheets);
 el.classList.add(...main.classList);
 el.replaceChildren(...main.childNodes);
 return startRekenlab(el, {scope:[...new Set(vaardigheden)], defaultTab:'free'});
}
