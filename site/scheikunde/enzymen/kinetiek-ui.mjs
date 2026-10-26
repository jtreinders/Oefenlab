import {beginsnelheid,curve} from './kinetiek.mjs';
const $=id=>document.getElementById(id),svg=$('kinetiekGrafiek'),ns='http://www.w3.org/2000/svg';
function make(tag,attrs,text){const el=document.createElementNS(ns,tag);for(const [k,v]of Object.entries(attrs))el.setAttribute(k,String(v));if(text!==undefined)el.textContent=text;svg.append(el);return el}
function render(){const S=Number($('substraat').value),E=Number($('enzym').value);$('sWaarde').textContent=S.toFixed(1);$('eWaarde').textContent=E.toFixed(1);const result=beginsnelheid({substraat:S,enzym:E}),x0=45,y0=20,w=410,h=195,ymax=25;
$('snelheidResult').textContent='Beginsnelheid: '+result.v.toFixed(2)+' mmol/(L·min), Vmax: '+result.vmax.toFixed(2)+' mmol/(L·min)';
svg.replaceChildren();make('rect',{x:0,y:0,width:470,height:250,rx:10,fill:'#f7f9ff'});
for(let i=0;i<=5;i++){const y=y0+h-i*h/5;make('line',{x1:x0,y1:y,x2:x0+w,y2:y,stroke:'#d9e2f2'});make('text',{x:4,y:y+4,'font-size':12,fill:'#475569'},String(i*5))}
for(let i=0;i<=4;i++)make('text',{x:x0+i*w/4-5,y:235,'font-size':12,fill:'#475569'},String(i*5));
let d='';for(const [i,p]of curve(E).entries()){const x=x0+w*p.s/20,y=y0+h-h*p.v/ymax;d+=(i?' L':'M')+x.toFixed(1)+' '+y.toFixed(1)}make('path',{d,fill:'none',stroke:'#0e7490','stroke-width':3});
const px=x0+w*S/20,py=y0+h-h*result.v/ymax;make('line',{x1:px,y1:y0,x2:px,y2:y0+h,stroke:'#6d28d9','stroke-dasharray':'5 5'});make('circle',{cx:px,cy:py,r:6,fill:'#6d28d9',stroke:'#fff','stroke-width':2});make('text',{x:250,y:248,'text-anchor':'middle','font-size':12},'[S] (mmol/L)');}
for(const id of ['substraat','enzym'])$(id).addEventListener('input',render);render();
