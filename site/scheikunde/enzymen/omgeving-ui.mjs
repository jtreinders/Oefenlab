import {activiteitsfactor} from './omgeving.mjs';
import {beginsnelheid} from './kinetiek.mjs';
const $=id=>document.getElementById(id);
const svg=$('omgevingGrafiek'),ns='http://www.w3.org/2000/svg';
function element(tag,attrs,txt){const x=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))x.setAttribute(k,String(v));if(txt!==undefined)x.textContent=txt;svg.append(x);return x}
function render(){const temperatuur=Number($('omgevingT').value),ph=Number($('omgevingPh').value),f=activiteitsfactor({temperatuur,ph});$('omgevingTWaarde').textContent=temperatuur+' °C';$('omgevingPhWaarde').textContent=ph.toFixed(1).replace('.',',');const S=Number($('substraat').value),E=Number($('enzym').value),basis=beginsnelheid({substraat:S,enzym:E}).v;
$('omgevingResult').textContent='Relatieve modelactiviteit: '+(100*f.relatief).toFixed(1).replace('.',',')+'%. Illustratieve beginsnelheid bij deze omstandigheden: '+(basis*f.relatief).toFixed(2).replace('.',',')+' mmol/(L·min).';
svg.replaceChildren();element('rect',{width:470,height:240,fill:'#f7f9ff',rx:8});
const x0=48,y0=18,w=405,h=186;for(let j=0;j<=4;j++){const y=y0+h-j*h/4;element('line',{x1:x0,y1:y,x2:x0+w,y2:y,stroke:'#dce2eb'});element('text',{x:4,y:y+4,'font-size':12,fill:'#475569'},String(j*25)+'%')}
for(const [color,fn,max,marker,label] of [['#6d28d9',x=>activiteitsfactor({temperatuur:x,ph:7}).relatief,80,temperatuur,'T (°C)'],['#0e7490',x=>activiteitsfactor({temperatuur:37,ph:x}).relatief,14,ph,'pH']]){let d='';for(let i=0;i<=100;i++){const x=i*max/100;d+=(i?'L':'M')+(x0+w*i/100).toFixed(1)+' '+(y0+h*(1-fn(x))).toFixed(1)+' '};element('path',{d,fill:'none',stroke:color,'stroke-width':3});element('circle',{cx:x0+w*marker/max,cy:y0+h*(1-fn(marker)),r:5,fill:color})}
element('text',{x:115,y:230,'font-size':12,fill:'#6d28d9'},'Paars: temperatuur (0–80 °C)');element('text',{x:321,y:230,'font-size':12,fill:'#0e7490'},'Blauw: pH (0–14)');
}
for(const id of ['omgevingT','omgevingPh','substraat','enzym'])$(id).addEventListener('input',render);render();
