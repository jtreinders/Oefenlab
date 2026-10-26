import {profiel,waarden} from './energie.mjs';
const svg=document.getElementById('energiegrafiek'),note=document.getElementById('energieToelichting');
const ns='http://www.w3.org/2000/svg';const W=470,H=238,L=49,R=14,T=18,B=38;
function elem(tag,attrs,text){const e=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))e.setAttribute(k,String(v));if(text!==undefined)e.textContent=text;svg.append(e);return e}
function render(){svg.replaceChildren();elem('rect',{x:0,y:0,width:W,height:H,rx:12,fill:'#f7f9ff'});
elem('line',{x1:L,y1:T,x2:L,y2:H-B,stroke:'#344054','stroke-width':2});elem('line',{x1:L,y1:H-B,x2:W-R,y2:H-B,stroke:'#344054','stroke-width':2});
elem('text',{x:20,y:112,transform:'rotate(-90 20 112)','text-anchor':'middle','font-size':12,fill:'#475569'},'Energie');elem('text',{x:260,y:226,'text-anchor':'middle','font-size':12,fill:'#475569'},'Reactievoortgang');
const py=v=>H-B-(v/135)*(H-B-T),px=x=>L+x*(W-R-L);
for(const [c,k,label] of [['#b45309',false,'Zonder enzym'],['#2563eb',true,'Met enzym']]){let d='';for(let i=0;i<=120;i++){const x=i/120;d+=(i?'L':'M')+px(x).toFixed(2)+' '+py(profiel(x,k)).toFixed(2)+' '}elem('path',{d,stroke:c,'stroke-width':3,fill:'none','stroke-linejoin':'round'});elem('text',{x:270,y:k?92:38,fill:c,'font-size':12},label)}
const e=waarden();note.textContent='Activeringsenergie: zonder enzym '+e.activeringZonder+', met enzym '+e.activeringMet+' (relatieve eenheden). Reactie-energie blijft '+e.reactieEnergie+'. Dit is een schematisch profiel, geen gemeten dataset.'}
render();
