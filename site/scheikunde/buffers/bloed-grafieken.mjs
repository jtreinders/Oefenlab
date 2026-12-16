import {evenwicht,reeks,KZ_SCHIJNBAAR} from './bloed-evenwicht.mjs';import {verstoring} from './bloed-verstoring.mjs';import {verzadiging,zuurstofCurve} from './hemoglobine.mjs';
const $=id=>document.getElementById(id),ns='http://www.w3.org/2000/svg';
const SUP={'-':'⁻','0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'};
const sci=v=>{const [m,e]=v.toExponential(2).split('e');return m.replace('.',',')+' × 10'+String(Number(e)).replace(/./g,c=>SUP[c]||c);};
function el(svg,t,a,txt){const e=document.createElementNS(ns,t);for(const [k,v] of Object.entries(a))e.setAttribute(k,String(v));if(txt!==undefined)e.textContent=txt;svg.append(e);return e}
function plot(svg,series,xmax,ymax,ylabel,selected,ymin=0){const deel=y=>(y-ymin)/(ymax-ymin);svg.replaceChildren();el(svg,'rect',{width:500,height:260,rx:10,fill:'#f7f9ff'});const L=65,T=36,W=405,H=164;
for(let i=0;i<5;i++){let y=T+i*H/4;el(svg,'line',{x1:L,y1:y,x2:L+W,y2:y,stroke:'#d7dfed'});el(svg,'text',{x:L-8,y:y+4,'text-anchor':'end','font-size':15,fill:'#172238'},String(ymax-(ymax-ymin)*i/4).replace('.',','))}
for(let i=0;i<=3;i++)el(svg,'text',{x:L+W*i/3,y:224,'text-anchor':'middle','font-size':15,fill:'#172238'},String(Math.round(xmax*i/3)));
el(svg,'text',{x:10,y:20,'font-size':14,fill:'#475569'},ylabel);el(svg,'text',{x:L+W-10,y:252,'text-anchor':'end','font-size':14,fill:'#475569'},'x: '+(xmax===100?'pO₂ (mmHg)':'extra CO₂ (mmol/L)'));
for(const {values,color} of series){let d='';values.forEach(([x,y],i)=>{d+=(i?'L':'M')+(L+W*x/xmax).toFixed(2)+' '+(T+H*(1-deel(y))).toFixed(2)+' '});el(svg,'path',{d,stroke:color,'stroke-width':3,fill:'none'})}
for(const [x,y,color] of selected??[])el(svg,'circle',{cx:L+W*x/xmax,cy:T+H*(1-deel(y)),r:5,fill:color,stroke:'white','stroke-width':2})}
function draw(){const add=Number($('co2').value)/1000,s=evenwicht(add),arr=reeks();$('co2out').textContent=(add*1000).toFixed(1).replace('.',',');$('waarden').textContent='pH '+s.pH.toFixed(2).replace('.',',')+' · HCO₃⁻ '+(s.b*1000).toFixed(2).replace('.',',')+' mmol/L · CO₂* '+(s.co2*1000).toFixed(2).replace('.',',')+' mmol/L';$('kzStatus').textContent='K′z = '+sci(KZ_SCHIJNBAAR)+' mol/L. Berekend quotiënt = '+sci(s.quotient)+' mol/L. Een klein verschil komt alleen door afronden.';$('effect').textContent='Als CO₂* stijgt, ontstaat een nieuwe verdeling. De pH verandert maar K′z blijft bij 37 °C gelijk.';
plot($('concentratieGrafiek'),[{values:arr.map(v=>[v.extraCO2molPerL*1000,v.co2*1000]),color:'#b45309'},{values:arr.map(v=>[v.extraCO2molPerL*1000,v.b*1000]),color:'#2563eb'}],30,40,'Concentratie (mmol/L)',[[add*1000,s.co2*1000,'#b45309'],[add*1000,s.b*1000,'#2563eb']]);
plot($('zuurgraadGrafiek'),[{values:arr.map(v=>[v.extraCO2molPerL*1000,v.pH]),color:'#7c3aed'}],30,7.5,'pH',[[add*1000,s.pH,'#7c3aed']],5.5);
const q=verstoring(add);$('verstoringStatus').textContent='Direct na toevoeging: Q / K′z = '+q.directRelatief.toFixed(3).replace('.',',')+'. Na het instellen van het nieuwe evenwicht: Q / K′z = 1,000. Dit is geen tijdsimulatie.';
const po=Number($('pO2').value),ph=Number($('hbPh').value)/100,base=verzadiging(po,7.4),cur=verzadiging(po,ph);$('pO2Waarde').textContent=String(po);$('hbPhWaarde').textContent=ph.toFixed(2).replace('.',',');$('verzadigingWaarde').textContent='O₂-verzadiging model: '+(cur.fractie*100).toFixed(1).replace('.',',')+'% · referentie pH 7,40: '+(base.fractie*100).toFixed(1).replace('.',',')+'%';
plot($('hbGrafiek'),[{values:zuurstofCurve(7.4).map(v=>[v.po2,100*v.verzadiging]),color:'#2563eb'},{values:zuurstofCurve(ph).map(v=>[v.po2,100*v.verzadiging]),color:'#b45309'}],100,100,'O₂-verzadiging (%)',[[po,100*cur.fractie,'#b45309']])}
for(const id of ['co2','pO2','hbPh'])$(id).addEventListener('input',draw);
$('spier').addEventListener('click',()=>{$('co2').value='15';$('hbPh').value='710';$('pO2').value='40';draw()});$('long').addEventListener('click',()=>{$('co2').value='0';$('hbPh').value='740';$('pO2').value='100';draw()});$('reset').addEventListener('click',()=>{$('co2').value='0';$('hbPh').value='740';$('pO2').value='80';draw()});
// Stand van de regelaars lezen en zetten (Oefenen en Uitleg lenen het beeld van Vrij proberen).
export const leesStand=()=>({co2:+$('co2').value,pO2:+$('pO2').value,hbPh:+$('hbPh').value});
export function zetStand(s){for(const id of ['co2','pO2','hbPh'])if(s[id]!==undefined)$(id).value=String(s[id]);draw();}
draw();
