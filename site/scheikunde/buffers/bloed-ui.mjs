import {evenwicht,reeks,KZ_SCHIJNBAAR} from './bloed-evenwicht.mjs';
const $=id=>document.getElementById(id),svg=$('grafiek'),ns='http://www.w3.org/2000/svg';
const fmt=(x,n=2)=>x.toFixed(n).replace('.',',');
function elem(tag,attrs,txt){const e=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))e.setAttribute(k,String(v));if(txt!==undefined)e.textContent=txt;svg.append(e);return e}
function render(){const addition=Number($('co2').value)/1000,s=evenwicht(addition);$('co2out').textContent=fmt(addition*1000,1);
$('waarden').textContent='pH '+fmt(s.pH)+' · [HCO₃⁻] '+fmt(s.b*1000)+' mmol/L · [CO₂] '+fmt(s.co2*1000)+' mmol/L';
$('effect').textContent=addition===0?'Beginsituatie: de evenwichtsverhouding is gelijk aan K′z.':'Meer opgelost CO₂ leidt in dit gesloten rekenvoorbeeld tot een lagere pH. De evenwichtsverhouding herstelt zich bij dezelfde K′z.';
$('kzStatus').textContent='K′z (37 °C, model): '+KZ_SCHIJNBAAR.toExponential(2).replace('.',',')+' mol/L · berekend quotiënt: '+s.quotient.toExponential(2).replace('.',',')+' mol/L.';
svg.replaceChildren();elem('rect',{x:0,y:0,width:500,height:270,rx:12,fill:'#f6f8fd'});
const x0=54,y0=24,w=419,h=206;for(let i=0;i<=4;i++){const y=y0+h-i*h/4;elem('line',{x1:x0,y1:y,x2:x0+w,y2:y,stroke:'#dbe3ef'});elem('text',{x:9,y:y+4,'font-size':12,fill:'#475569'},String(4+i))}
elem('text',{x:15,y:17,'font-size':12,fill:'#475569'},'pH');elem('text',{x:330,y:256,'font-size':12,fill:'#475569'},'Extra CO₂ (mmol/L)');
let d='';for(const [i,v] of reeks().entries()){const x=x0+w*i/80,y=y0+h-(v.pH-4)/4*h;d+=(i?'L':'M')+x.toFixed(1)+' '+y.toFixed(1)+' '}elem('path',{d,stroke:'#6553af','stroke-width':3,fill:'none'});
const x=x0+w*addition/.03,y=y0+h-(s.pH-4)/4*h;elem('circle',{cx:x,cy:y,r:6,fill:'#db6c35',stroke:'#fff','stroke-width':2});}
$('co2').addEventListener('input',render);$('spier').addEventListener('click',()=>{$('co2').value='15';render()});$('long').addEventListener('click',()=>{$('co2').value='0';render()});$('reset').addEventListener('click',()=>{$('co2').value='0';render()});document.querySelectorAll('.antwoord').forEach(b=>b.addEventListener('click',()=>{$('feedback').textContent=b.dataset.goed==='1'?'Juist. Bij constante temperatuur verandert de zuurconstante niet; het evenwicht past de concentraties aan.':'Probeer opnieuw. Kijk welke grootheid constant moet blijven: de evenwichtsconstante, niet de pH.'}));render();
