import {simuleer} from '../../../bronnen/weerlab/kern/pakketje.mjs';
import {terreinhoogte} from '../../../bronnen/weerlab/kern/landschap.mjs';
export const resultaat=simuleer({berghoogte:2500,wind:'aanlandig'});
window.stijlResultaat=resultaat;
const mode=document.body.dataset.style,host=document.querySelector('#beeld'),s=resultaat.samenvatting;
const fmt=n=>n.toLocaleString('nl-NL',{maximumFractionDigits:1});
document.querySelector('#cijfers').innerHTML=`<div><small>Berekende wolkenbasis</small><strong>${fmt(s.wolkenbasis)} m</strong>boven zeeniveau</div><div><small>Berekende neerslag · loefzijde</small><strong>${fmt(s.regenLoef)} g/kg</strong>per kg droge lucht</div><div><small>Berekende neerslag · lijzijde</small><strong>${fmt(s.regenLij)} g/kg</strong>per kg droge lucht</div>`;
document.querySelector('#uitleg').onclick=e=>{const d=document.querySelector('#details');d.hidden=!d.hidden;e.target.setAttribute('aria-expanded',!d.hidden);};
let show=false;document.querySelector('#processen').onclick=e=>{show=!show;window.dispatchEvent(new CustomEvent('stijl-processen',{detail:show}));e.target.setAttribute('aria-pressed',show);e.target.textContent=show?'Verberg procespijlen':'Toon procespijlen';draw();};
const X=x=>x*20,Y=h=>370-h*.101,H=x=>terreinhoogte(x/20,2500),surface=x=>Y(H(x));
let seed=17;function rand(){seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;}
const points=resultaat.punten.map(p=>[X(p.x),Y(p.z)]),land=[[240,370],...points.filter(p=>p[0]>=240),[1000,500],[240,500]];
// Beide 2D-stijlen gebruiken dezelfde vectorgeometrie. Canvas voegt penseeltextuur toe.
let nodes=[],ctx,canvas;
function path(p,fill,stroke='none',width=1,opacity=1){const d=p.map((v,i)=>(i?'L':'M')+v.join(',')).join(' ');nodes.push(`<path d="${d}${fill!=='none'?'Z':''}" fill="${fill}" stroke="${stroke}" stroke-width="${width}" opacity="${opacity}" stroke-linejoin="round" stroke-linecap="round"/>`);}
function ellipse(x,y,rx,ry,fill,opacity=1){nodes.push(`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" opacity="${opacity}"/>`);}
function arrow(x,y,xx,yy,color){path([[x,y],[xx,yy]],'none',color,3);const a=Math.atan2(yy-y,xx-x);path([[xx,yy],[xx-11*Math.cos(a-.5),yy-11*Math.sin(a-.5)],[xx-11*Math.cos(a+.5),yy-11*Math.sin(a+.5)]],color);}
function scene(){seed=17;nodes=[];
nodes.push(`<defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="#75adca"/><stop offset="1" stop-color="#eef3e6"/></linearGradient><linearGradient id="earth" x2=".2" y2="1"><stop stop-color="#ad9b7b"/><stop offset="1" stop-color="#645c51"/></linearGradient><linearGradient id="sea" x2=".4" y2="1"><stop stop-color="#83c5cc"/><stop offset=".5" stop-color="#398eac"/><stop offset="1" stop-color="#235f7e"/></linearGradient><linearGradient id="slope"><stop stop-color="#9cae75"/><stop offset=".48" stop-color="#a7ad96"/><stop offset=".64" stop-color="#5b6c61"/><stop offset="1" stop-color="#acb47e"/></linearGradient><radialGradient id="sun"><stop stop-color="#fffce1"/><stop offset=".2" stop-color="#fff7d1" stop-opacity=".9"/><stop offset="1" stop-color="#fff5cf" stop-opacity="0"/></radialGradient><radialGradient id="cloud" cx=".35" cy=".2" r=".9"><stop stop-color="#fffef5"/><stop offset=".55" stop-color="#e5e9e5"/><stop offset="1" stop-color="#849ba3"/></radialGradient><clipPath id="land"><path d="${land.map((v,i)=>(i?'L':'M')+v.join(',')).join(' ')}Z"/></clipPath></defs>`);
path([[0,0],[1000,0],[1000,500],[0,500]],'url(#sky)');ellipse(115,85,115,115,'url(#sun)');ellipse(115,85,17,17,'#fffbe3');
// Coupe: alle zichtbare ruggen volgen het profiel; geen fictieve achtergrondberg.
path(land,'url(#earth)');nodes.push('<g clip-path="url(#land)">');
for(let j=0;j<7;j++){const p=[];for(let x=230;x<=1010;x+=8)p.push([x,382+j*18+Math.sin(x/120+j)*7]);path([...p,[1010,510],[230,510]],['#b5aa8f','#a69b82','#c4b69a','#8c887a','#aaa58e','#687e7c','#526e70'][j]);path(p,'none','#6e6c5e',1,.5);}
path([...points,[1000,402],[240,402]],'url(#slope)');
// Geplooide gesteentebanden volgen de berg; het oppervlak blijft exact gelijk.
for(let j=1;j<15;j++){const p=[];for(let x=240;x<=1000;x+=4){const depth=j*19;p.push([x,Math.min(402,surface(x)+depth+Math.sin(x/47+j*.5)*6)]);}path(p,'none',j%3===0?'#e0d2ad':j%2?'#657266':'#b6b699',mode==='b'?8:3,mode==='b'?.22:.3);}
if(mode==='b')for(let i=0;i<7500;i++){const x=240+rand()*760,y=surface(x)+rand()*(403-surface(x));const alt=H(x);if(alt>650){path([[x,y],[x+rand()*7,y+rand()*3]],'none',rand()>.5?'#d8d2b5':'#4f6155',.4+rand()*1.7,.08+rand()*.14);}}
// Rosse lijzijde, belichte loefzijde, rotsen boven de boomgrens.
for(let i=0;i<110;i++){const x=330+rand()*420,y=surface(x);if(H(x)>1300){path([[x,y],[x+10+rand()*24,y+25+rand()*55],[x+3,y+10]],rand()>.5?'#c7c6ad':'#4b5a56','none',1,.4);}}
const cold=resultaat.punten.filter(p=>p.T<=0&&p.z>0);if(cold.length){const snowline=Math.min(...cold.map(p=>p.z));for(let x=240;x<1000;x+=4)if(H(x)>=snowline){path([[x,surface(x)],[x+5,surface(x+5)],[x+7,surface(x+5)+9+rand()*16],[x,surface(x)+8]],'#f1f4ed');}}
// Textuur ligt binnen het berekende oppervlak, nooit als achtergrondmateriaal.
if(mode==='b')for(let i=0;i<13500;i++){const x=240+rand()*760,y=surface(x)+rand()*Math.min(35,500-surface(x));ellipse(x,y,.4+rand()*2.8,.25+rand(),rand()>.5?'#e6d9ab':'#304c40',.1+rand()*.16);}
nodes.push('</g>');
// Zee met ondiepe kust, golven en zonreflectie.
path([[0,370],[240,370],[240,500],[0,500]],'url(#sea)');for(let i=0;i<95;i++){const x=rand()*237,y=373+rand()*125;path([[x,y],[Math.min(239,x+5+rand()*20),y-1]],'none',i%3?'#d7ede5':'#3d8fa1',i%3?1:2,.25+rand()*.4);}
path([[233,371],[243,373],[255,375]],'none','#ece0bc',5);path([[230,374],[238,377],[249,379]],'none','#f5f6e8',2);
// Een schematische beek volgt de loefhelling omlaag naar de kust.
const river=[];for(let x=480;x>=242;x-=3)river.push([x,surface(x)+12+Math.sin(x*.06)*3]);path(river,'none','#dde9e0',6);path(river,'none','#357f9e',3);
// Bossen worden aan het profiel verankerd. Geen bomen boven de schematische boomgrens.
for(let i=0;i<240;i++){const x=258+rand()*720;if(H(x)>1650|| (x>530&&rand()>.32))continue;const y=surface(x)+rand()*16,h=8+rand()*15;ellipse(x+5,y+2,h*.55,2,'#30483b',.18);path([[x,y],[x,y-h]],'none','#655c42',1.5);path([[x,y-h],[x-h*.26,y-h*.42],[x-h*.16,y-h*.42],[x-h*.4,y-2],[x+h*.4,y-2],[x+h*.16,y-h*.42],[x+h*.26,y-h*.42]],i%3?'#3a6650':'#64805a');path([[x,y-h],[x-h*.26,y-h*.42],[x,y-h*.28]],'#7b9866','none',1,.65);}
// Regen hangt aan condenserende lucht; elk spoor eindigt op het terrein.
const wet=resultaat.punten.filter(p=>p.regen>0.003&&p.x>=12);for(const p of wet.filter((_,i)=>i%2===0)){const x=X(p.x),y=Y(p.z),top=Math.max(34,y-74);for(let j=0;j<3;j++){const yy=top+27+j*14;if(yy>y-3)continue;if(p.T<=0){path([[x-3,yy],[x+3,yy]],'none','#f7fcff',1.5);path([[x,yy-3],[x,yy+3]],'none','#f7fcff',1.5);}else path([[x,yy],[x-2,yy+7]],'none','#3c7c9b',1.3,.7);}}
for(const p of wet.filter((_,i)=>i%13===3)){const x=X(p.x),y=Math.max(30,Y(p.z)-72);ellipse(x,y+12,44,15,'url(#cloud)',.95);for(let j=0;j<(mode==='b'?32:9);j++){const dx=(rand()-.5)*72,dy=-rand()*22,r=8+rand()*13;ellipse(x+dx,y+dy,r,r*.8,'url(#cloud)',.85);}}
if(mode==='b'){// Een fijne atmosferische sluier, binnen dezelfde doorsnede.
for(let i=0;i<12;i++)ellipse(450+i*14,242-i*3,55,5,'#f3f4df',.024);
}
if(show){arrow(95,333,95,277,'#237ca0');arrow(310,411,310,453,'#237ca0');arrow(700,463,280,463,'#237ca0');arrow(345,344,345,307,'#2d7843');arrow(156,115,202,165,'#be6c24');for(let x=460;x>280;x-=80)arrow(x,surface(x)+12,x-24,surface(x-24)+12,'#237ca0');}
return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 500" preserveAspectRatio="none" role="img" aria-label="Doorsnede van zee, begroeide loefhelling, besneeuwde berg en drogere lijzijde. Regen aan zeezijde; grondlagen zichtbaar."><title>Regenschaduw bij 2500 meter</title>${nodes.join('')}</svg>`;
}
function draw(){const svg=scene();if(mode==='a'){host.innerHTML=svg;return;}if(!canvas){canvas=document.createElement('canvas');canvas.setAttribute('role','img');canvas.setAttribute('aria-label','Geschilderd landschap met berekende regenschaduw; beschrijving via Lees het landschap.');host.append(canvas);ctx=canvas.getContext('2d');}const im=new Image();im.onload=()=>{const d=Math.min(devicePixelRatio||1,2);canvas.width=Math.round(host.clientWidth*d);canvas.height=Math.round(host.clientHeight*d);ctx.drawImage(im,0,0,canvas.width,canvas.height);host.dataset.drawn='true';};im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);}
new ResizeObserver(draw).observe(host);draw();
if(mode==='c')import('./ruimte.mjs').then(m=>m.start(host,resultaat)).catch(()=>{const p=document.createElement('p');p.textContent='3D kan niet worden geladen. De 2D-weergave blijft beschikbaar.';host.after(p);});
