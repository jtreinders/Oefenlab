/* beeld.js – alle tekeningen van Gereedschap en machines. Eigen tekeningen, geen foto's.
   Zelfde tekenstijl als Veilig werken (natuurkunde/veilig-werken/beeld.js).
   Geen DOM, dus te testen met Node. Elk ding: tekenvlak 240 x 270, schaduw onderaan. */

import {BORDSVG} from './borden.js';
const g=(n)=>`url(#gm-${n})`;
const pal={steel:['#5f6b73','#dbe7ed','#fbfcfd','#b4c0c6','#4f5c64'],dark:['#666c70','#3a454c','#303940','#212a31'],
  wood:['#8e623a','#d7ad75','#f3d09e','#b58450','#80532d'],red:['#6d1d19','#bd342b','#e5634e','#871e19'],
  yellow:['#a87a12','#f2c230','#fbe27a','#d9a514'],green:['#1f5c3a','#2f8a57','#58b37f','#24683f'],
  blue:['#1d3f66','#2f6aa3','#5b93c8','#244f7c'],grey:['#5d6b77','#a9b6c1','#d3dce3','#8796a3'],
  sand:['#b59351','#f2d79b','#fff1cc','#d8b874'],cork:['#7b5634','#b98a5c','#d4a879','#9a6f45'],orange:['#9a3d0c','#e0661c','#f59a56','#c2410c']};
const axis=n=>['steel','wood'].includes(n)?'x2="100%" y2="0%"':'x2="0%" y2="100%"';
const defsBeeld=()=>`<defs>${Object.entries(pal).map(([n,stops])=>`<linearGradient id="gm-${n}" ${axis(n)}>${stops.map((c,k)=>`<stop offset="${k/(stops.length-1)}" stop-color="${c}"/>`).join('')}</linearGradient>`).join('')}<radialGradient id="gm-shadow"><stop stop-color="#29343c" stop-opacity=".32"/><stop offset="1" stop-color="#29343c" stop-opacity="0"/></radialGradient></defs>`;
const p=(d,f='none',s='#4f5c64',sw=1.6)=>`<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${sw}"/>`;
const rect=(x,y,w,h,r,f,s='none',sw=1.3)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" stroke="${s}" stroke-width="${sw}"/>`;
const el=(x,y,rx,ry,f,s='none',sw=1.3)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" stroke="${s}" stroke-width="${sw}"/>`;
const shadow=(x=120,y=250,rx=104,ry=12)=>el(x,y,rx,ry,g('shadow'));
const cols=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const light=(d,op=.7,w=1.8)=>`<path d="${d}" fill="none" stroke="#fff" opacity="${op}" stroke-width="${w}"/>`;
const rot=(a,x,y,body)=>`<g transform="rotate(${a} ${x} ${y})">${body}</g>`;
const metal='#4f5c64',ink='#16233b';

/* ---------- gereedschap ---------- */
function duimstok(){
  const lid=(x,y,a,n)=>rot(a,x,y,rect(x,y-9,112,18,2,g('yellow'),'#8a6410',1.2)+cols(11,i=>p(`M${x+6+i*10} ${y-9}v${i%5===0?9:5}`,'none','#3a2e10',.9))+`<text x="${x+50}" y="${y+6}" font-size="8" font-weight="700" fill="#b3261e">${n}</text>`+el(x+3,y,3,3,g('steel'),metal,.7));
  return shadow(120,236,104,10)+lid(150,222,-56,30)+lid(87,129,56,20)+lid(24,222,-56,10);
}
function rolmaat(){
  return shadow(120,240,100,10)+p('M100 168H226v14H100Z',g('yellow'),'#8a6410',1.2)+cols(13,i=>p(`M${104+i*9.4} 168v${i%5===0?9:5}`,'none','#3a2e10',.9))+p('M224 164h6v22h-6Z',g('steel'),metal,1)
    +rect(22,134,92,92,18,g('yellow'),'#8a6410',2)+rect(34,146,68,68,14,g('dark'),'#212a31',1.5)+el(68,180,16,16,g('steel'),metal,1.2)+rect(88,214,22,10,3,g('red'),'#6d1d19',1)+p('M30 150q10-10 24-12','none','#fff',2).replace('/>',' opacity=".6"/>');
}
function schuifmaat(){
  return shadow(120,226,104,10)+p('M18 90H226v20H18Z',g('steel'),metal,1.4)+cols(30,i=>p(`M${60+i*5.4} 90v${i%5===0?8:4}`,'none','#2b343a',.8))
    +p('M18 90h22v100l-10 18H18Z',g('steel'),metal,1.4)+p('M18 90h14V58H22Z',g('steel'),metal,1.2)
    +p('M64 82h46v36H92v76l-10 14H64Z',g('steel'),metal,1.4)+p('M64 82h14V56H70Z',g('steel'),metal,1.2)+rect(70,98,34,8,2,'#cfd8de','#5f6b73',.8)+cols(10,i=>p(`M${72+i*3.2} 98v${i%5===0?5:3}`,'none','#2b343a',.7))
    +p('M112 110h10l6 6','none',metal,2)+light('M24 94H220');
}
function winkelhaak(){
  return shadow(120,240,100,10)+rect(30,48,34,186,4,g('wood'),'#6b4422',1.6)+rect(64,52,154,20,2,g('steel'),metal,1.4)+cols(15,i=>p(`M${70+i*10} 72v-${i%5===0?9:5}`,'none','#2b343a',.9))+el(47,62,4,4,g('steel'),metal,.8)+el(47,88,4,4,g('steel'),metal,.8)+light('M68 56H214');
}
function potlood(){
  return shadow(120,236,96,10)+rot(-30,120,140,p('M36 128H176v24H36Z',g('red'),'#6d1d19',1.4)+p('M176 128l30 7v10l-30 7Z',g('wood'),'#8e623a',1.2)+p('M200 134l14 3v6l-14 3Z','#2b2f36','#1a1d22',1)+`<text x="70" y="145" font-size="11" font-weight="700" fill="#fff" opacity=".85">TIMMERMAN</text>`+light('M40 132H172',.5));
}
function kraspen(){
  return shadow(120,236,96,10)+rot(-28,120,140,p('M30 136l24-4h132l24 8-24 8H54l-24-4Z',g('steel'),metal,1.4)+cols(16,i=>p(`M${92+i*4} 132v16`,'none','#5f6b73',.7))+rect(88,131,68,18,3,'none','#4f5c64',1)+light('M56 135H184',.6,1.4));
}
function centerpons(){
  return shadow(120,246,56,9)+p('M100 32h40l-2 8v150l-18 46-18-46V40Z',g('steel'),metal,1.6)+cols(18,i=>p(`M102 ${70+i*5}h36`,'none','#6d7a84',.8))+el(120,32,20,5,g('steel'),metal,1.2)+light('M106 44V188',.6,2);
}
function lijmklem(){
  return shadow(120,246,100,10)+rect(48,20,14,214,2,g('steel'),metal,1.4)+p('M40 20h120v26H40Z',g('red'),'#6d1d19',1.4)+p('M150 46v12h18V46Z',g('dark'),'#212a31',1)
    +p('M40 160h120v26H40Z',g('red'),'#6d1d19',1.4)+rect(152,120,10,40,2,g('steel'),metal,1)+cols(7,i=>p(`M152 ${124+i*5}h10`,'none','#2b343a',.7))+p('M146 112h22v10h-22Z',g('dark'),'#212a31',1)
    +rect(140,186,34,52,10,g('wood'),'#6b4422',1.4)+light('M52 26V230',.5,1.4);
}
function bankschroef(){
  return shadow(120,248,108,11)+p('M20 222h200v16H20Z',g('dark'),'#212a31',1.4)+p('M40 160h86v62H40Z',g('blue'),'#1d3f66',1.6)+p('M126 130h22v92h-22Z',g('blue'),'#1d3f66',1.6)
    +p('M60 104h66v56H60Z',g('blue'),'#1d3f66',1.6)+p('M150 104h52v118h-52Z',g('blue'),'#1d3f66',1.6)+rect(118,98,14,30,1,g('steel'),metal,1)+rect(146,98,14,30,1,g('steel'),metal,1)
    +cols(6,i=>p(`M${119+(i%2)*28} ${101+Math.floor(i/2)*9}h12`,'none','#5f6b73',.8))+rect(196,150,40,12,3,g('steel'),metal,1.2)+el(214,156,9,9,g('steel'),metal,1)+rect(206,96,12,120,3,g('steel'),metal,1.2)+el(212,96,9,5,g('dark'),'#212a31')+el(212,216,9,5,g('dark'),'#212a31')
    +light('M64 110h58',.5);
}
function fijnzaag(){
  return shadow(120,236,104,10)+p('M18 92H170v74H18Z',g('steel'),metal,1.4)+p(`M18 166${cols(38,i=>`l2 5l2-5`)}`,'#dbe7ed',metal,.8)+p('M16 84H172v12H16Z',g('dark'),'#212a31',1.4)
    +p('M170 82q24-8 44 6l8 52q0 20-18 30l-34 2Z',g('wood'),'#6b4422',1.6)+p('M186 108q16-2 22 8l2 24q-6 8-20 8Z','#f4f8fb','#6b4422',1.4)+el(176,104,3.5,3.5,g('steel'),metal)+el(176,140,3.5,3.5,g('steel'),metal)+light('M24 104H164',.5,2);
}
function ijzerzaag(){
  return shadow(120,236,104,10)+p('M28 160V92q0-10 10-10H192q10 0 10 10v68','none','#3a454c',10)+p('M28 160V92q0-10 10-10H192q10 0 10 10v68','none','#8796a3',6)
    +p('M24 156H206v8H24Z','#dbe7ed',metal,1)+p(`M24 164${cols(45,i=>`l2 3l2-3`)}`,'#dbe7ed',metal,.6)+el(28,160,5,5,g('steel'),metal)+el(202,160,5,5,g('steel'),metal)
    +p('M196 96q30 0 34 28l-4 52q-4 18-20 14l-8-50Z',g('blue'),'#1d3f66',1.6);
}
function figuurzaag(){
  return shadow(120,250,80,10)+p('M70 30H200V214H184','none','#3a454c',9)+p('M70 30H200V214H184','none','#a9b6c1',5)
    +rect(64,22,14,18,2,g('steel'),metal,1)+rect(64,204,14,18,2,g('steel'),metal,1)+p('M71 40V204','none','#4f5c64',1.4)+cols(30,i=>p(`M71 ${44+i*5.4}l3 2`,'none','#4f5c64',.7))
    +p('M60 222h22v8H60Z',g('dark'),'#212a31')+rect(56,228,30,22,6,g('wood'),'#6b4422',1.4).replace('height="22"','height="22"')+p('M62 230v-4',`none`,metal);
}
function vijl(){
  return shadow(120,236,104,10)+rot(-14,120,140,p('M22 128H154l24 4v16l-24 4H22l-8-6v-12Z',g('steel'),metal,1.4)+cols(24,i=>p(`M${24+i*5.4} 129l4 22`,'none','#6d7a84',.7))+cols(24,i=>p(`M${28+i*5.4} 129l-4 22`,'none','#8796a3',.5))
    +p('M178 136h12v8h-12Z',g('steel'),metal)+p('M190 126h26q10 0 12 14t-12 14h-26Z',g('red'),'#6d1d19',1.4));
}
function rasp(){
  return shadow(120,236,104,10)+rot(-14,120,140,p('M22 126H154l24 6v16l-24 6H22l-10-8q-4-6 0-12Z',g('steel'),metal,1.4)+cols(48,i=>el(26+(i%16)*8+(Math.floor(i/16)%2)*4,132+Math.floor(i/16)*8,1.8,1.6,'#3a454c'))
    +p('M178 136h12v8h-12Z',g('steel'),metal)+p('M190 124h26q10 0 12 16t-12 16h-26Z',g('wood'),'#6b4422',1.4));
}
function schuurblok(){
  return shadow(120,232,96,12)+p('M40 120l120-26 52 40-120 28Z',g('sand'),'#8a6a35',1.4)+p('M40 120v40l52 42v-40Z',g('sand'),'#8a6a35',1.4)+p('M92 162v40l120-28v-40Z',g('cork'),'#6b4422',1.4)
    +cols(60,i=>el(60+(i*37)%140,108+((i*53)%40)+((i*37)%140)*-.2+((i*37)%140>80?6:0),.9,.9,'#8a6a35'));
}
function schroevendraaier(){
  return shadow(120,236,104,10)+rot(-24,120,140,p('M22 126q-6 14 0 28h80q8-14 0-28Z',g('yellow'),'#8a6410',1.6)+cols(5,i=>p(`M${32+i*14} 128v24`,'none','#8a6410',1.2))+p('M102 132h12v16h-12Z',g('dark'),'#212a31')
    +p('M114 136H200v8H114Z',g('steel'),metal,1.2)+p('M200 136l16 4-16 4Z',g('steel'),metal,1)+p('M204 140h10','none','#2b343a',1)+light('M118 138H198',.6,1.2));
}
function klauwhamer(){
  return shadow(120,246,96,10)+rot(30,120,140,rect(110,96,20,148,7,g('wood'),'#6b4422',1.6)+p('M70 64h70l8 8v26l-8 8H70Z',g('steel'),metal,1.6)+p('M70 72h-14v18h14Z',g('steel'),metal,1.4)
    +p('M148 70q34-6 52 22l-6 4q-18-18-46-14Z',g('steel'),metal,1.4)+p('M148 92q30 0 46 22l-6 4q-14-14-40-14Z',g('steel'),metal,1.4)+light('M76 70h60',.6));
}
function combinatietang(){
  return shadow(120,246,96,10)+p('M106 120Q92 170 74 236','none','#6d1d19',16)+p('M106 120Q92 170 74 236','none','#c84a3c',12)+p('M134 120Q148 170 166 236','none','#6d1d19',16)+p('M134 120Q148 170 166 236','none','#c84a3c',12)
    +p('M104 122L96 40Q104 24 118 30L128 118Z',g('steel'),metal,1.4)+p('M136 122L144 40Q136 24 122 30L112 118Z',g('steel'),metal,1.4)+cols(6,i=>p(`M104 ${46+i*8}h32`,'none','#6d7a84',.7))+el(120,118,10,10,g('steel'),metal,1.2)+el(120,118,3,3,'#2b343a');
}
function accuboor(){
  return shadow(120,250,100,10)+p('M44 66H170q14 0 14 14v34q0 14-14 14H112l-12 84H64l10-84H44q-14 0-14-14V80q0-14 14-14Z',g('green'),'#1f5c3a',1.8)
    +p('M44 66H96v62H44q-14 0-14-14V80q0-14 14-14Z',g('dark'),'#212a31',1.2)+rect(56,206,80,30,6,g('dark'),'#212a31',1.6)+rect(86,132,12,22,3,g('dark'),'#212a31')
    +p('M184 82h24v30h-24Z',g('steel'),metal,1.4)+cols(4,i=>p(`M188 ${85+i*7}h16`,'none','#6d7a84',.8))+p('M208 92h26v10h-26Z',g('steel'),metal,1)+cols(5,i=>p(`M${211+i*4.5} 92l3 10`,'none','#4f5c64',.8))+light('M50 72H160',.5,2);
}

/* ---------- machines (240 x 270) ---------- */
const werkbank=(x=10,w=220,y=232)=>p(`M${x} ${y}h${w}v10h-${w}Z`,g('wood'),'#6b4422',1.4);
function kolomboor({hand=false}={}){
  return shadow(120,252,100,10)+werkbank()+p('M60 218h100v14H60Z',g('grey'),'#5d6b77',1.4)+rect(76,40,18,180,3,g('steel'),metal,1.4)
    +p('M60 26h92q14 0 14 14v40q0 10-10 10H60Z',g('grey'),'#5d6b77',1.6)+p('M52 30h12v52H52Z',g('dark'),'#212a31',1.2)+rect(70,16,72,14,5,g('dark'),'#212a31',1.2)
    +p('M136 90h14v26h-14Z',g('steel'),metal,1.2)+p('M139 116h8l-2 34h-4Z',g('steel'),metal,1)+p('M141 150h4l-2 12Z','#3a454c')
    +p('M166 60l40-24M166 60l44 6M166 60l18 38','none','#3a454c',4)+el(206,36,6,6,'#212a31')+el(210,66,6,6,'#212a31')+el(184,98,6,6,'#212a31')+el(166,60,8,8,g('steel'),metal)
    +p('M70 168h110v12H70Z',g('grey'),'#5d6b77',1.4)+(hand?'':p('M112 160h52v8h-52Z',g('blue'),'#1d3f66',1)+rect(118,152,40,8,1,'#c9d3da','#5f6b73',.8))
    +rect(112,166,46,3,1,'#c9d3da',metal,.6)+rect(98,190,8,30,2,g('steel'),metal);
}
function lintzaag({hand=false}={}){
  return shadow(120,252,100,10)+werkbank()+p('M56 30h96q30 0 30 30v150H56Z',g('grey'),'#5d6b77',1.6)+p('M82 60h66q16 0 16 16v60H82Z','#eef3f6','#8796a3',1.2)
    +p('M120 52V230','none','#3a454c',2.2)+rect(110,90,20,40,3,g('blue'),'#1d3f66',1.2)+p('M120 130v12','none','#3a454c',2)+p('M40 142h168v12H40Z',g('steel'),metal,1.4)+light('M44 145h160',.6)
    +el(118,44,30,14,'none','#8796a3',1.2)+p('M56 160h126v58H56Z',g('grey'),'#5d6b77',1.4)+rect(150,170,22,14,3,g('green'),'#1f5c3a')+rect(150,190,22,14,3,g('red'),'#6d1d19')
    +(hand?'':rect(62,128,42,14,2,g('wood'),'#6b4422',1));
}
function decoupeerzaag({hand=false}={}){
  return shadow(120,252,104,10)+werkbank()+p('M34 196h172v36H34Z',g('green'),'#1f5c3a',1.6)+p('M50 196V70q0-16 16-16h96q8 0 8 10v38','none','#1f5c3a',18)+p('M50 196V70q0-16 16-16h96q8 0 8 10v38','none','#3f9e6a',12)
    +p('M166 100v20','none','#3a454c',3)+p('M166 120V200','none','#4f5c64',1.4)+p('M20 182h200v12H20Z',g('steel'),metal,1.4)+p('M150 172h32v8h-32Z',g('steel'),metal,1)+p('M166 120v52','none','#3a454c',2)
    +(hand?'':rect(140,176,60,6,1,g('wood'),'#6b4422',1))+rect(44,206,22,14,3,g('red'),'#6d1d19');
}
function schuurmachine({stof=false}={}){
  return shadow(120,252,104,10)+werkbank()+p('M36 150h168v82H36Z',g('grey'),'#5d6b77',1.6)+el(78,150,46,46,g('sand'),'#8a6a35',1.6)+el(78,150,8,8,g('steel'),metal)+p('M24 176h90v10H24Z',g('steel'),metal,1.2)
    +p('M128 92h88v24h-88Z',g('sand'),'#8a6a35',1.4)+el(130,104,13,13,g('steel'),metal,1.2)+el(214,104,13,13,g('steel'),metal,1.2)+p('M134 118h76v30h-76Z',g('grey'),'#5d6b77',1.2)
    +rect(170,200,22,14,3,g('green'),'#1f5c3a')+(stof?cols(14,i=>el(60+(i*31)%120,60+(i*17)%70,9+(i%3)*4,8+(i%2)*4,'#c9b48a').replace('/>',' opacity=".55"/>'))+p('M200 232q20 6 30-10','none','#2b343a',6):p('M196 150q30-4 34 30v52','none','#2b343a',8)+p('M196 150q30-4 34 30v52','none','#5d6b77',4));
}
function slijpmachine(){
  return shadow(120,252,104,10)+werkbank()+p('M86 120h68v80H86Z',g('grey'),'#5d6b77',1.6)+p('M96 200h48v32H96Z',g('dark'),'#212a31',1.2)
    +[52,188].map(x=>el(x,150,32,32,'#9aa3a8','#5f6b73',1.4)+p(`M${x-36} 150a36 36 0 0 1 72 0v14h-72Z`,g('steel'),metal,1.4)+p(`M${x-30} 186h${x<120?28:-28}`,'none','#3a454c',4)+rect(x-20,100,40,12,2,'#d9ecf4','#5f6b73',1).replace('/>',' opacity=".8"/>')).join('')
    +rect(110,156,20,12,3,g('green'),'#1f5c3a')+p('M84 150h-10m82 0h10','none','#3a454c',5);
}
function draaibank({hand=false}={}){
  return shadow(120,252,110,10)+werkbank(6,228)+p('M14 186h214v14H14Z',g('dark'),'#212a31',1.4)+p('M14 120h54v66H14Z',g('grey'),'#5d6b77',1.6)+el(76,150,10,26,g('steel'),metal,1.4)+p('M70 134l8-6M70 166l8 6','none','#3a454c',3)
    +p('M84 144h88v12H84Z',g('steel'),metal,1.2)+p('M182 130h40v56h-40Z',g('grey'),'#5d6b77',1.4)+p('M172 146h10l-8 4Z',g('steel'),metal)+p('M112 162h46v24h-46Z',g('grey'),'#5d6b77',1.2)+p('M126 156h16l-4 6h-8Z','#3a454c')
    +rect(24,128,20,10,2,g('red'),'#6d1d19')+rect(24,144,20,10,2,g('green'),'#1f5c3a')+cols(4,i=>p(`M${96+i*18} 152q4 8 10 4`,'none','#8a6a35',1.2))+(hand?'':p('M40 126l-12-14','none','#3a454c',3));
}
function soldeerstation({los=false}={}){
  const bout=los?rot(8,140,214,rect(70,208,120,12,6,g('blue'),'#1d3f66',1.4)+p('M190 211h30l10 3-10 3h-30Z',g('steel'),metal,1)+el(232,214,4,4,'#e5634e'))+p('M228 200q-4-8 2-14m8 14q-4-8 2-14','none','#8796a3',2)
    :rot(-38,168,150,rect(120,140,96,12,6,g('blue'),'#1d3f66',1.4)+p('M216 143h28l10 3-10 3h-28Z',g('steel'),metal,1));
  return shadow(120,252,104,10)+werkbank()+p('M24 150h90v82H24Z',g('dark'),'#212a31',1.6)+rect(36,162,52,22,3,'#9fd0b5','#1f5c3a',1)+`<text x="62" y="178" text-anchor="middle" font-size="14" font-weight="700" fill="#173d2a">350°</text>`+el(70,208,11,11,g('steel'),metal,1.2)+el(42,208,7,7,g('red'),'#6d1d19')
    +p('M146 232l10-30h40l10 30Z',g('dark'),'#212a31',1.2)+rect(150,222,52,10,3,'#e2c43f','#8a6410')+(los?'':p('M160 202q16-60 40-80','none','#8796a3',6)+p('M160 202q16-60 40-80','none','#3a454c',2)+cols(5,i=>el(170+i*6,178-i*12,8,4,'none','#5f6b73',1.4)))
    +p('M114 196q14 2 26 30','none','#2b343a',3)+bout;
}

export const DINGEN={duimstok,rolmaat,schuifmaat,winkelhaak,potlood,kraspen,centerpons,lijmklem,bankschroef,fijnzaag,ijzerzaag,figuurzaag,vijl,rasp,schuurblok,schroevendraaier,klauwhamer,combinatietang,accuboor,
  kolomboor,lintzaag,decoupeerzaag,schuurmachine,slijpmachine,draaibank,soldeerstation};
export const dingTekening=(id,opt={})=>(DINGEN[id]||(()=>''))(opt);

/* ---------- borden (120 x 120): echte ISO 7010-borden, zie borden.js ---------- */
export function bordTekening(id,{nee=false}={}){
  const k=nee&&id==='handschoen'?'geenhandschoen':id;
  return BORDSVG[k]?`<svg x="2" y="2" width="116" height="116" viewBox="0 0 265 265">${BORDSVG[k]}</svg>`:'';
}
export const noodstop=()=>rect(30,30,180,180,14,'#f2c230','#8a6410',3)+`<text x="120" y="62" text-anchor="middle" font-size="20" font-weight="700" fill="${ink}">NOODSTOP</text>`
  +el(120,140,62,62,'#3a454c')+el(120,134,56,52,g('red'),'#6d1d19',2)+light('M86 116q20-24 56-18',.6,4);

/* ---------- leerling (achter de werkbank, (0,0) = midden van de bankrand) ---------- */
const arm=(d,kl='#3f6a8f',w=22)=>p(d,'none','#24425c',w+3)+p(d,'none',kl,w);
const handje=(x,y,h,hs='')=>el(x,y,10,10,hs||h,hs?'#8a6410':'#876956',1.4);
function leerling({x,y,s=1,huid='#e2b795',haar='#5b3b24',los=false,staart=false,bril=true,voor=''}){
  const achter=los?p('M-34-182Q-40-230 0-232Q42-230 37-180Q40-128 52-92Q42-70 26-84L-30-92Q-50-84-54-106Q-34-140-34-182Z',haar,'none')
    :staart?p('M16-212Q48-212 46-176Q46-146 58-128Q40-128 34-152Q32-180 16-196Z',haar,'none'):'';
  const b=bril?rect(-26,-188,22,13,5,'#d9ecf4','#24425c',2.2)+rect(4,-188,22,13,5,'#d9ecf4','#24425c',2.2)+p('M-4-182h8M-26-182l-6-3M26-182l6-3','none','#24425c',2.2):'';
  return `<g transform="translate(${x} ${y}) scale(${s})" stroke-linejoin="round" stroke-linecap="round">${achter}
    ${p('M-12-150h24v28h-24Z',huid,'#876956',1.2)}
    ${p('M-72 8L-66-92Q-62-120-34-126L-12-132Q0-118 12-132L34-126Q62-120 66-92L72 8Z',g('blue'),'#1d3f66',2)}${p('M-12-132L0-104L12-132','none','#1d3f66',1.6)}${rect(-30,-80,24,18,3,'none','#1d3f66',1.4)}
    ${el(-28,-178,5,8,huid,'#876956',1)}${el(28,-178,5,8,huid,'#876956',1)}${p('M-28-186Q-28-212 0-212Q28-212 28-186Q28-158 14-148Q0-140-14-148Q-28-158-28-186Z',huid,'#876956',1.4)}
    ${p('M-31-176Q-40-230 0-232Q41-230 31-176Q27-200 10-206Q-12-202-31-176Z',haar,'none')}
    ${el(-11,-180,2.6,3.4,'#2b2f36')}${el(11,-180,2.6,3.4,'#2b2f36')}${p('M-16-191q5-3 9-1m14 1q5-2 9 1','none','#5b4636',1.6)}${p('M0-177l-2 9 4 1','none','#a5795a',1.3)}${p('M-7-158q7 5 14 0','none','#8c4a3e',2)}
    ${los?p('M30-200Q44-150 48-104Q42-84 36-92Q36-150 24-192Z',haar,'none')+p('M-30-196Q-42-150-48-112Q-40-96-32-104Q-34-150-24-192Z',haar,'none'):''}${b}${voor}</g>`;
}
function bank(x1,x2,y,k=1){
  const h=150*k;
  return p(`M${x1} ${y}H${x2}V${y+14*k}H${x1}Z`,g('wood'),'#6b4422',2)+p(`M${x1+10} ${y+14*k}H${x2-10}V${y+h}H${x1+10}Z`,'#c9d3da','#7d8a93',2)
    +cols(Math.max(1,Math.round((x2-x1)/140)),i=>{const n=Math.max(1,Math.round((x2-x1)/140)),w=(x2-x1-20)/n,x=x1+10+i*w;return rect(x+6,y+22*k,w-12,h-30*k,4,'#e3e9ed','#9aa8b2',1.4)+rect(x+w/2-14,y+32*k,28,5,2,'#7d8a93');});
}
const plaats=(id,x,y,s,opt)=>`<g transform="translate(${x} ${y}) scale(${s})">${dingTekening(id,opt).replace(/^<ellipse[^>]*shadow[^>]*>/,'')}</g>`;

/* ---------- de werkplaats (1000 x 680) ---------- */
export const PLEKKEN={   // uitsnede [x,y,b,h] en klikvlak [x,y,b,h]
  boor:{zoom:[10,90,330,260],vak:[34,150,240,190],wie:'Kolomboormachine, achter links'},
  draai:{zoom:[250,90,330,260],vak:[290,170,250,170],wie:'Draaibank, achter'},
  lint:{zoom:[520,90,300,260],vak:[560,140,200,200],wie:'Lintzaag, achter'},
  slijp:{zoom:[700,90,300,260],vak:[770,160,210,180],wie:'Slijpmachine, achter rechts'},
  haar:{zoom:[40,300,380,320],vak:[80,350,300,230],wie:'Figuurzaagmachine, voor links'},
  schuur:{zoom:[340,300,340,320],vak:[400,390,250,190],wie:'Schuurmachine, voor'},
  solder:{zoom:[620,300,380,320],vak:[680,420,300,160],wie:'Soldeerplek, voor rechts'},
  snoer:{zoom:[200,520,600,160],vak:[240,600,520,70],wie:'Looppad'},
};
const VINK={boor:[60,164],draai:[310,184],lint:[580,154],slijp:[960,174],haar:[100,364],schuur:[420,404],solder:[960,434],snoer:[260,618]};
export function werkplaats({open=[],klikbaar=false,gekozen='',klaar=[],zoom=null,hulp=false,label=''}={}){
  const o=new Set(open),s=[];
  s.push(rect(0,0,1000,300,0,'#eef3f6'),rect(0,294,1000,8,0,'#c3cfd6'),rect(0,302,1000,378,0,'#d9dfe2'),cols(8,i=>p(`M${500+(i-3.5)*90} 302L${500+(i-3.5)*230} 680`,'none','#c8d0d4',1.3)));
  // muur: gereedschapsbord en borden
  s.push(rect(380,24,240,96,6,'#f4efe4','#8a7b5c',2),cols(6,i=>`<g transform="translate(${392+i*38} 30) scale(.16)">${dingTekening(['duimstok','winkelhaak','fijnzaag','vijl','schroevendraaier','klauwhamer'][i]).replace(/^<ellipse[^>]*shadow[^>]*>/,'')}</g>`));
  ['bril','gehoor','stof'].forEach((b,i)=>s.push(`<g transform="translate(${660+i*54} 40) scale(.42)">${bordTekening(b)}</g>`));
  s.push(`<g transform="translate(250 34) scale(.32)">${noodstop()}</g>`);
  // achterste bank met vier machines
  s.push(bank(20,980,330,.9));
  s.push(leerling({x:200,y:330,s:.58,haar:'#231c1b',huid:'#a8744e',bril:true}),leerling({x:470,y:330,s:.58,haar:'#c08d43',huid:'#eec4a6',staart:true}),leerling({x:700,y:330,s:.58,haar:'#5b3b24',staart:true}),leerling({x:920,y:330,s:.58,haar:'#3b2a1d',huid:'#d4a07a',bril:!o.has('slijp')}));
  s.push(plaats('kolomboor',40,177,.66,{hand:o.has('boor')}),plaats('draaibank',284,149,.78,{hand:true}),plaats('lintzaag',540,177,.66,{hand:true}),plaats('slijpmachine',770,194,.58));
  // handen bij de machines
  s.push(o.has('boor')?arm('M176 268Q160 290 130 290')+handje(124,288,'#a8744e')+rect(98,284,44,6,1,'#c9d3da',metal,.8):arm('M178 268Q186 250 170 220')+handje(166,214,'#a8744e'));
  s.push(o.has('draai')?arm('M446 268Q410 286 356 268')+handje(350,266,'','#f2c230')+arm('M492 268Q470 296 372 282')+handje(366,282,'','#f2c230'):arm('M446 268Q436 290 420 290')+handje(414,290,'#eec4a6')+arm('M492 268Q500 290 470 292')+handje(464,292,'#eec4a6'));
  s.push(o.has('lint')?arm('M676 268Q640 280 626 268')+handje(622,262,'#e2b795'):arm('M676 268Q660 290 640 292')+handje(634,292,'#e2b795')+p('M618 300l-12-16','none','#8a6a35',4)+el(604,280,5,5,'#c9b48a'));
  s.push(arm('M896 268Q870 290 846 286')+handje(840,284,'#d4a07a')+rot(-20,820,282,rect(790,278,40,8,2,g('steel'),metal,1)));
  if(o.has('slijp'))s.push(cols(7,i=>p(`M${822+i*3} 280l${-18-i*4} ${-14+i*5}`,'none','#f59a56',2)));
  // voorste bank met drie plekken
  s.push(leerling({x:230,y:540,s:.82,haar:'#5b3b24',los:o.has('haar'),staart:!o.has('haar'),huid:'#e2b795'}),leerling({x:440,y:540,s:.82,haar:'#231c1b',huid:'#7d5236'}),leerling({x:860,y:540,s:.82,haar:'#c08d43',staart:true,huid:'#eec4a6'}));
  s.push(bank(30,970,540,1));
  s.push(plaats('decoupeerzaag',60,378,.7,{hand:true}),plaats('schuurmachine',440,378,.7,{stof:o.has('schuur')}),plaats('soldeerstation',690,378,.7,{los:o.has('solder')}));
  s.push(arm('M194 454Q170 480 160 512')+handje(158,516,'#e2b795')+arm('M266 454Q280 486 218 514')+handje(212,514,'#e2b795'));
  s.push(arm('M404 454Q400 490 470 500')+handje(476,500,'#7d5236'));
  s.push(arm('M824 454Q800 500 760 506')+handje(754,506,'#eec4a6'));
  // snoer en looppad
  s.push(o.has('snoer')?p('M0 640Q200 604 380 650T760 626Q880 620 1000 660','none','#2b343a',7)+p('M0 640Q200 604 380 650T760 626Q880 620 1000 660','none','#f2c230',3)
    :p('M0 676H1000','none','#2b343a',7)+p('M0 676H1000','none','#f2c230',3));
  // ringen, vinkjes, klikvlakken
  const ring=([x,y,w,h],k='#475569',d='')=>`<rect x="${x-4}" y="${y-4}" width="${w+8}" height="${h+8}" rx="14" fill="none" stroke="#fff" stroke-width="8"/><rect x="${x-4}" y="${y-4}" width="${w+8}" height="${h+8}" rx="14" fill="none" stroke="${k}" stroke-width="4" ${d}/>`;
  if(hulp)for(const id of open)s.push(ring(PLEKKEN[id].vak,'#8a5a00','stroke-dasharray="10 8"'));
  if(gekozen&&PLEKKEN[gekozen])s.push(ring(PLEKKEN[gekozen].vak));
  for(const id of klaar){const [x,y]=VINK[id];s.push(`<circle cx="${x}" cy="${y}" r="17" fill="#17703f" stroke="#fff" stroke-width="3"/><path d="M${x-8} ${y}l6 7 11-13" fill="none" stroke="#fff" stroke-width="4"/>`);}
  if(klikbaar)for(const [id,v] of Object.entries(PLEKKEN))s.push(`<g class="hot" data-plek="${id}" role="button" tabindex="0" aria-label="${v.wie}"><rect x="${v.vak[0]}" y="${v.vak[1]}" width="${v.vak[2]}" height="${v.vak[3]}" rx="12" fill="transparent"/></g>`);
  return tekening(s.join(''),label||'Werkplaats met machines en leerlingen aan twee werkbanken',(zoom||[0,0,1000,680]).join(' '),klikbaar?'group':'img');
}

/* ---------- omhulsel: eigen verloop-id's per tekening ---------- */
let NR=0;
export function tekening(body,label,vak='0 0 240 270',rol='img'){
  const pre=`gm${++NR}-`,tekst=String(label).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vak}" role="${rol}" aria-label="${tekst}"><g stroke-linejoin="round" stroke-linecap="round">${(defsBeeld()+body).replace(/(id="|url\(#)gm-/g,`$1${pre}`)}</g></svg>`;
}
