import {voorbeeldCollecties} from './browser/config.js';
const grid=document.getElementById('voorbeelden');
const lazy=new IntersectionObserver(entries=>{
 for(const e of entries)if(e.isIntersecting){
  const node=e.target.querySelector('image');node.setAttribute('href',node.dataset.href);lazy.unobserve(e.target);
 }
},{rootMargin:'240px 0px'});
for(const c of Object.values(voorbeeldCollecties)){
 if(!c.preview)continue;
 const card=document.createElement('article');card.className='ol-card voorbeeld';
 const ns='http://www.w3.org/2000/svg',img=document.createElementNS(ns,'svg'),sprite=document.createElementNS(ns,'image');
 const [w,height]=c.previewSize;img.setAttribute('class','preview');img.setAttribute('viewBox',`0 0 ${w} ${height}`);
 img.setAttribute('aria-hidden','true');sprite.dataset.href=c.preview;sprite.setAttribute('width',w);sprite.setAttribute('height',height);sprite.setAttribute('preserveAspectRatio','none');img.append(sprite);
 const h=document.createElement('h2');h.textContent=c.title;
 const a=document.createElement('a');a.className='ol-btn-ghost';a.textContent='Naar de collectie';a.setAttribute('aria-label',a.textContent+': '+c.title);a.href='index.html?collectie='+encodeURIComponent(c.id)+'#winkel';
 card.append(img,h,a);grid.append(card);lazy.observe(card);
}
