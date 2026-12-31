/* beeld.js – alle tekeningen van Veilig werken en practicummateriaal.
   Glaswerk en veiligheidsmiddelen komen uit het vroegere practicumdeel van Starten met NaSk.
   De brander is de gedeelde tekening uit gedeeld/brander.js. Geen DOM, dus te testen met Node.
   Het bord van de nooduitgang is het officiële ISO 7010 E002, zie borden.js. */
import {branderSVG} from '../../gedeeld/brander.js';
import {NOODUITGANG} from './borden.js';

const g=(n)=>`url(#vw-${n})`;
const pal={glass:['#8cb3c5','#e8f8fb','#fff','#bfdce6','#809ba9'],edge:['#759ab0','#e3edf2','#fff','#9aafbb','#657e8c'],liquid:['#b8e3f2','#85bfda','#70aed1','#5188a9'],steel:['#5f6b73','#dbe7ed','#fbfcfd','#b4c0c6','#4f5c64'],dark:['#666c70','#3a454c','#303940','#212a31'],wood:['#8e623a','#d7ad75','#f3d09e','#b58450','#80532d'],white:['#c8d3dd','#f8fbff','#fff','#dce4ec'],red:['#6d1d19','#bd342b','#e5634e','#871e19'],green:['#0b5e46','#159879','#3cac88','#12684e'],lcd:['#779b8c','#dbefe4','#c2dcce','#799589'],sand:['#b59351','#f9e3ac','#fff7db','#dfc17b']};
const axis=n=>['glass','edge','steel','wood'].includes(n)?'x2="100%" y2="0%"':'x2="0%" y2="100%"';
const defsBeeld=()=>`<defs>${Object.entries(pal).map(([n,stops])=>`<linearGradient id="vw-${n}" ${axis(n)}>${stops.map((c,k)=>`<stop offset="${k/(stops.length-1)}" stop-color="${c}"${n==='glass'?` stop-opacity="${[.8,.22,.11,.44,.7][k]}"`:''}/>`).join('')}</linearGradient>`).join('')}<radialGradient id="vw-shadow"><stop stop-color="#29343c" stop-opacity=".32"/><stop offset="1" stop-color="#29343c" stop-opacity="0"/></radialGradient></defs>`;
const p=(d,f='none',s='#5c747d',sw=1.6)=>`<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${sw}"/>`;
const light=(d,op=.8,w=1.8)=>`<path d="${d}" fill="none" stroke="#fff" opacity="${op}" stroke-width="${w}"/>`;
const rect=(x,y,w,h,r,f,s='none',sw=1.3)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" stroke="${s}" stroke-width="${sw}"/>`;
const el=(x,y,rx,ry,f,s='none',sw=1.3)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" stroke="${s}" stroke-width="${sw}"/>`;
const shadow=(x=120,y=249,rx=106,ry=13)=>el(x,y,rx,ry,g('shadow'));
const cols=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const metal='#5c6872', grim='#3a4145';
const rim=(x,y,w,h=5)=>el(x,y,w,h,g('glass'),'#6a899a')+el(x,y,w-3,h-2,'none','#effcff',.95);
const woodgrain=(y,x=40,w=160,n=5)=>cols(n,i=>`<path d="M${x} ${y+i*4}q${w*.22} ${i%2?'-2':'3'} ${w*.52} 0t${w*.48} 0" fill="none" stroke="#744921" stroke-width=".66" opacity=".34"/>`);
const skroef=(x,y,r=5)=>el(x,y,r,r,g('steel'),metal,.8)+p(`M${x-r*.55} ${y+r*.4}l${r*1.1} ${-r*.8}`,'none',grim,.8);
const tik=(x,y,n,gap)=>cols(n,i=>p(`M${x} ${y+i*gap}h-${i%2?9:17}`,'none','#4e6374',i%2?.95:1.55));
const GLAS={
 maatcilinder:shadow(120,254,64,11)+p('M83 236l12-12h49l16 12-6 13H85Z',g('edge'))+el(120,241,34,6,'#d7e8ef','#7997a5')+p('M100 31h40v196q-20 12-40 0Z',g('glass'))+p('M104 146q16 4 32 0v78q-16 7-32 0Z',g('liquid'),'none')+p('M104 146q16 4 32 0','none','#537e94',1.25)+rim(120,31,22,5)+light('M106 42V220 M135 53v71',.75,2.1)+tik(138,58,14,12),
 bekerglas:shadow(120,239,92,12)+p('M49 66 Q72 62 81 62 H174 L171 223 Q121 247 68 223 L65 82Z',g('glass'))+p('M70 151Q118 165 166 151l-2 69q-46 17-92 0Z',g('liquid'),'none')+p('M70 151q48 14 96 0','none','#537e94',1.2)+el(121,222,50,12,'none','#8aaebd',1.1)+p('M49 66 Q51 52 117 50 Q175 50 177 64 Q172 81 119 83 Q76 81 49 66Z',g('glass'))+light('M54 66q28 13 65 13 46 0 55-13 M75 90l3 126 M161 87l-2 57',.8,2.1)+tik(163,103,7,14),
 erlenmeyer:shadow(120,241,100,13)+p('M101 35h38v66q3 19 14 41l39 79q5 11-14 17H62q-17-7-13-17l38-79q11-24 14-41Z',g('glass'))+p('M83 155q37 10 74 0l31 65q3 5-7 11H59q-8-4-7-10Z',g('liquid'),'none')+p('M83 155q37 10 74 0','none','#537e94',1.2)+rim(120,36,22)+light('M108 44v56q-3 19-16 49l-30 65 M132 46v42',.8,2.2)+p('M161 159h-12m19 17h-16m24 17h-13','none','#72858e',1.4),
 kookkolf:shadow(120,242,86,13)+p('M104 29h32v70q0 12 13 18a65 65 0 1 1-58 0q13-7 13-18Z',g('glass'))+p('M57 183q63 10 126 0a64 54 0 0 1-126 0Z',g('liquid'),'none')+p('M57 183q63 10 126 0','none','#537e94',1.2)+rim(120,30,19)+light('M109 40v53q1 23-22 34-15 9-21 27 M132 47v47 A14 21 0 0 0 145 116',.78,2.3)+p('M71 215q48 32 96-2','none','#9fc0ce',1.5),
 reageerbuis:shadow(120,252,42,9)+p('M96 30h48v196a24 24 0 0 1-48 0Z',g('glass'))+p('M100 157q20 6 40 0v68a20 20 0 0 1-40 0Z',g('liquid'),'none')+p('M100 157q20 6 40 0','none','#537e94',1.2)+rim(120,31,26,4.7)+light('M104 44v177q0 12 8 19 M138 44v96',.8,2.1)
};
function basisMateriaal(id) {
  if(Object.hasOwn(GLAS,id))return GLAS[id];
  if(id==='borstel')return shadow()+el(120,36,13,16,'none',metal,3)+p('M119 49V235m4-185v185','none',metal,2)+p('M117 134l8 3m-8 9 8 3m-8 9 8 3m-8 9 8 3m-8 9 8 3m-8 9 8 3m-8 9 8 3m-8 9 8 3m-8 9 8 3', 'none','#c4ced0',1.05)+cols(32,i=>{const y=148+i*2.7,w=20-(i>26?(i-26)*1.8:0);return p(`M120 ${y}q-${w*.45} 0 -${w} ${-3+i%3} M120 ${y}q${w*.45} 0 ${w} ${-3+(i+1)%3}`,'none',['#ccb184','#e1c89f','#bba077','#f2dfbd'][i%4],1.2);});
  if(id==='rek')return shadow(120,241)+p('M39 99h18v124H39Zm145 0h18v124h-18Z',g('wood'),'#765330')+p('M38 182h161l14 12H27Z',g('wood'),'#765330')+p('M27 194h186v28H27Z',g('wood'),'#765330')+p('M52 93h146l15 18H26Z',g('wood'),'#765330')+p('M26 111h187v24H26Z',g('wood'),'#765330')+woodgrain(115,28,183,4)+woodgrain(201,29,181,4)+[72,120,168].map(x=>el(x,102,12,4,'#573e2a','#926741')+el(x,103,7,2,'#483225')).join('')+skroef(42,122,2.2)+skroef(197,122,2.2);
  if(id==='statief')return shadow()+p('M42 216h137l26 20H32Z',g('steel'),metal)+p('M32 236h173v14H32Z',g('dark'),metal)+el(91,233,12,5,g('steel'),metal)+rect(86,34,10,199,4,g('steel'),metal)+el(91,34,5,2,g('steel'),metal)+rect(96,99,77,8,2,g('steel'),metal)+rect(80,92,25,24,4,g('steel'),metal)+skroef(90,104,7)+p('M164 95l26-17 18 2m-44 27 26 15 18-2','none',metal,6)+p('M190 78l18 2m-18 42 18-2','none',grim,8)+rect(151,88,14,24,3,g('steel'),metal)+skroef(157,93,4.5);
  if(id==='klem')return shadow(120,197,107,10)+rect(31,119,124,11,4,g('steel'),metal)+p('M153 115l38-27 21 1v13l-21 2-36 25Zm0 10 37 25h23v14h-24l-38-25Z',g('steel'),metal)+p('M191 94h22m-23 63h23','none',grim,8)+rect(131,105,24,44,4,g('steel'),metal)+p('M143 107V84','none',metal,5)+rect(132,79,22,9,3,g('steel'),metal)+skroef(146,125,6)+light('M35 122h91 M162 118l25-18',.7,1.4);
  if(id==='voet')return shadow(120,238,106,13)+p('M25 174l35 42 154-25v19L64 238l-39-45Z',g('dark'),grim)+p('M56 133h134l24 58-154 25-35-42Z',g('steel'),metal)+p('M62 145h119l18 38-134 21-26-31Z','#4a555b','#8796a0',1.2)+el(102,167,10,6,'#1f272c','#b2c3ca',1.8)+el(102,167,5,2,'#182027')+light('M63 212l139-23 M59 135h125',.55,1.3);
  return '';
}
const sign=(f,x=17,y=11,w=86,h=98)=>rect(x,y,w,h,7,f,'#465b58',1.2);
const sproei=(x,y,n=5)=>cols(n,i=>p(`M${x+i*6} ${y}q${i-2} 7 ${i-2} 14`,'none','#4e97bd',1.6));
export function middelTekening(id) {
  const sh=shadow(60,106,48,6), ww=g('white'), rd=g('red'), gg=g('green'), st=g('steel');
  switch(id) {
  case 'brandblusser':return sh+p('M44 21V14h27l6 8H61v9',st,metal)+p('M45 31q-24-9-24 20v33','none',grim,4.1)+rect(17,77,8,12,2,g('dark'))+rect(37,29,44,74,13,rd,'#801e1a')+rect(40,52,38,29,3,ww,'#a23930')+p('M52 71h14m-14-6h10','none','#574541',1.2)+light('M44 41v8m0 36v8',.8,2)+el(62,23,4,4,ww,metal);
  case 'branddeken':return sh+sign(rd,22,17,76,77)+rect(30,26,60,55,3,'#c64434','#bf2b25')+p('M38 40h44v26H38Z',ww,'#693125')+p('M39 41l21 8 21-8m-21 8v16','none','#a78578',1)+p('M44 88v22m32-22v22','none',grim,5)+skroef(30,25,2)+skroef(90,25,2);
  case 'oogdouche':return sh+rect(53,60,13,40,3,st,metal)+el(60,67,38,10,gg,metal)+p('M29 66q31 23 62 0l-10 12q-21 9-42 0Z',st,metal)+p('M41 63V50m37 13V50','none',metal,5)+p('M38 49h10m27 0h8','none','#338765',5)+p('M40 43q10-15 18-21m20 21q-10-15-18-21','none','#4e97bd',1.7)+el(60,101,17,4,st,metal);
  case 'nooddouche':return sh+p('M83 100V22q0-9-8-9H54q-7 0-7 9v8','none',metal,7)+p('M83 100V23q0-10-8-10','none','#cae2e4',2.2)+p('M33 33h28l10 10H23Z',st,metal)+sproei(34,48,5)+p('M78 26v43l-8 9h15Z','none','#16795b',2)+el(83,101,14,4,st,metal);
  case 'nooduitgang':return `<svg x="20" y="24" width="78" height="78" viewBox="0 0 105.83333 105.83333">${NOODUITGANG}</svg>`;
  case 'noodstop':return sh+sign(g('sand'),23,20,74,78)+skroef(29,27,2)+skroef(92,27,2)+skroef(28,92,2)+skroef(92,92,2)+el(61,62,27,27,'#3b454b',metal)+el(61,59,23,23,rd,'#7f251d',1.3)+light('M44 54q5-13 17-11',.75,2.1);
  case 'bril':return sh+p('M23 47Q60 32 97 47l-4 25-12 6-14-12H53L38 78 25 71Z',g('glass'),metal,2)+p('M23 49l-14 3 6 12 10-1m72-14 14 3-6 12-10-1','none','#455f71',3)+light('M28 52q30-11 60-1 M35 58l-5 7m58-10-6 8',.9,1.9);
  default:return '';
  }
}
/* ---------- practicummateriaal (vak van 240 x 270) ---------- */
function knijper(){
  // Liggende houten knijper: links de bek, rechts een lang en een kort handvat.
  return shadow(120,222,100,10)+`<g transform="rotate(-38 120 140)">`
    +p('M8 119L22 112Q32 130 46 130Q58 130 66 114L214 120Q226 121 226 129Q226 136 214 136L20 138Q8 138 8 130Z',g('wood'),'#7d5735')
    +p('M8 164L22 171Q32 150 46 150Q58 150 66 168L138 160Q146 158 146 151Q146 144 138 143L20 142Q8 142 8 152Z',g('wood'),'#7d5735')
    +p('M70 121l138 5M76 160l60-7','none','#aa7950',1)
    +p('M92 108v66M98 108v66M104 108v66','none',metal,2.6)+el(98,141,9,9,g('steel'),metal)+el(98,141,3.5,3.5,grim)+`</g>`;
}
function driepoot(){
  return shadow(120,246,104,11)
    +p('M120 62V214','none',metal,9)+p('M118 62V214','none','#dfe8ed',3)
    +p('M42 60L22 238','none',metal,9)+p('M40 60L20 238','none','#dfe8ed',3)
    +p('M198 60L218 238','none',metal,9)+p('M196 60L216 238','none','#dfe8ed',3)
    +rect(14,234,15,9,3,g('dark'))+rect(211,234,15,9,3,g('dark'))+rect(112,210,15,9,3,g('dark'))
    +el(120,56,100,17,g('steel'),metal,2)
    +p('M8 50L56 34H184L232 50L190 68H50Z','#c9d3d9',metal,1.6)
    +cols(11,i=>p(`M${59+i*12.5} 34L${22+i*19.6} ${i<2||i>8?58:66}`,'none','#8d9aa2',.8))
    +cols(5,i=>p(`M${48-i*8+(i>2?(i-2)*18:0)} ${39+i*6}H${192+i*8-(i>2?(i-2)*18:0)}`,'none','#8d9aa2',.8))
    +el(120,50,46,11,'#f3f1ea','#b9b6aa');
}
export function materiaal(id){
  if(id==='knijper')return knijper();
  if(id==='driepoot')return driepoot();
  if(id==='brander')return branderSVG({lucht:.5,gas:0,los:true,x:112,y:250,schaal:1.08});
  return basisMateriaal(id);
}

/* ---------- losse tekeningen bij situaties (240 x 270) ---------- */
function fles(tekst='',open=false){
  return shadow(120,240,60,11)+p('M98 60h44v28q0 10 18 22 12 9 12 22v92q0 12-12 12H80q-12 0-12-12v-92q0-13 12-22 18-12 18-22Z','#a86a2c','#5f3a14',2)
    +p('M82 138v84','none','#dba663',6)+(open?el(120,60,22,5,'#3a2410','#5f3a14'):rect(92,40,56,26,5,g('dark'),grim))
    +(tekst?rect(80,146,80,50,4,'#fff','#8b8f94')+`<text x="120" y="178" text-anchor="middle" font-size="21" font-weight="700" fill="#16233b">${tekst}</text>`:'');
}
const poeder=()=>shadow(120,226,96,12)+p('M30 178Q120 250 210 178Z',g('glass'),'#6a899a',2)+el(120,178,90,15,g('glass'),'#6a899a')+p('M66 180Q92 132 120 130Q150 133 174 180Q120 196 66 180Z','#fbfcfd','#b9c4cc',1.5)+p('M92 164l4 2m18-18 3 3m20 4 4 1m-30 16 4 1','none','#aeb9c2',2);
const scherven=()=>shadow(120,232,104,12)+p('M50 214L66 150L104 170L112 224Q78 232 50 214Z',g('glass'),'#6a899a',2)+p('M126 226L138 160L182 138L192 214Q160 232 126 226Z',g('glass'),'#6a899a',2)+p('M96 128l22 12-16 18Z',g('glass'),'#6a899a',2)+p('M152 106l20 6-12 18Z',g('glass'),'#6a899a',2)+p('M20 222l22-8-4 18ZM200 224l20-12 4 16Z',g('glass'),'#6a899a',2);
const heet=()=>`<g transform="translate(52 -8) scale(.62)"><g transform="rotate(24 150 120)">${basisMateriaal('reageerbuis').replace(/^<ellipse[^>]*>/,'')}</g></g>`+branderSVG({lucht:.5,gas:.7,los:true,x:122,y:262,schaal:.34});
const rennen=()=>shadow(120,246,90,10)+`<g fill="none" stroke="#16233b" stroke-linecap="round" stroke-linejoin="round">
  <path d="M118 88L104 150" stroke="#f8fbff" stroke-width="40"/><path d="M118 88L104 150" stroke-width="2" opacity="0"/>
  <path d="M106 152L146 176L136 224" stroke="#39506b" stroke-width="17"/><path d="M102 152L76 190L34 188" stroke="#39506b" stroke-width="17"/>
  <path d="M120 90L158 118L182 98" stroke="#dce4ec" stroke-width="14"/><path d="M110 92L74 112L56 92" stroke="#dce4ec" stroke-width="14"/>
  <path d="M136 226h20M34 188l-6 16" stroke-width="9"/><path d="M10 96h26M4 126h34M14 156h22" stroke="#8397ab" stroke-width="4"/></g>`
  +el(134,54,20,23,'#deb497','#876956')+p('M114 54q0-26 22-25 18 1 20 18-12-8-22-6-10 2-20 13Z','#4a3324','none')+el(183,96,7,7,'#deb497','#876956')+el(55,90,7,7,'#deb497','#876956');
const letters=(x,y,t,m=13,k='#16233b')=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="${m}" font-weight="700" fill="${k}">${t}</text>`;
/* gevarenruit met een teken erin: bijtend, vlam of schadelijk */
const ruit=(x,y,k,teken)=>`<g transform="translate(${x} ${y}) scale(${k})"><path d="M0-30L30 0L0 30L-30 0Z" fill="#fff" stroke="#c62828" stroke-width="5"/>${({bijtend:'<path d="M-15-9l8-7 4 4-8 7zM4-14l8-5 3 4-8 6zM-17 10h13l-2 4h-9zM2 12q4-8 12-6l5 4q-6 4-17 2z" fill="#16233b"/><path d="M-8-4v8M8-5v7" stroke="#16233b" stroke-width="2"/>',longen:'<circle cy="-14" r="5" fill="#16233b"/><path d="M-10 16V-2q0-6 10-6t10 6v18z" fill="#16233b"/><path d="M0-4l3 6 6-1-4 5 3 6-7-3-5 5v-7l-6-3 7-2z" fill="#fff"/>'})[teken]}</g>`;
const gifbijtend=()=>shadow(120,238,60,10)+p('M80 236V112Q80 92 104 84V62H138V84Q160 92 160 112V236Z','#e9a23b','#7a4d10',2.4)+rect(100,42,42,22,5,'#c62828','#7d231c',2)+rect(86,122,68,96,4,'#fff','#7a4d10',1.6)+letters(120,140,'ontstopper',12)+ruit(120,180,.95,'bijtend')+p('M186 90q-8 14 0 22q10-6 0-22M202 124q-7 12 0 19q9-5 0-19','#e9a23b','#7a4d10',1.6);
const gifolie=()=>shadow(120,238,72,10)+p('M70 236V120Q70 98 100 90V58H132V90Q162 98 162 120V236Z','#b9d3f2','#3f5f86',2.4)+p('M73 233V150H159V233Z','#7fb0ea','none')+rect(97,38,38,22,5,'#fff','#3f5f86',2)+rect(80,128,72,92,4,'#fff','#3f5f86',1.6)+letters(116,146,'lampolie',13)+ruit(116,184,.95,'longen')+p('M196 236V204H220V236ZM190 204h36M208 204q-14-20 0-42q14 22 0 42','#f4b03c','#7a4d10',2);
const gifwijzer=()=>rect(30,14,180,236,8,'#fff','#16233b',3)+rect(30,14,180,40,8,'#c2410c','#16233b',3)+letters(120,41,'GIFWIJZER',19,'#fff')
  +ruit(66,92,.72,'bijtend')+letters(148,84,'bijtend',14)+letters(148,102,'niet overgeven',13,'#b3261e')+p('M42 122H198','none','#9aa6b6',1.4)
  +ruit(66,152,.72,'longen')+letters(148,144,'lampolie',14)+letters(148,162,'niet overgeven',13,'#b3261e')+p('M42 182H198','none','#9aa6b6',1.4)
  +p('M50 200q-4 12 8 24t26 10l6-9-11-8-7 4q-9-5-11-12l5-6-6-11z','#17703f','#16233b',2)+letters(148,212,'bel meteen',15)+letters(148,232,'huisarts of 112',14);
export function situatieTekening(id){return ({gifbijtend,gifolie,gifwijzer,fles:()=>fles(),etiket:()=>fles('zout?'),poeder,scherven,heet,rennen}[id]||(()=>''))();}

/* ---------- het practicumlokaal (1000 x 680) ---------- */
export const PLEKKEN={   // uitsnede [x,y,breedte,hoogte] en het klikvlak
  haar:{zoom:[50,200,330,270],vak:[92,232,212,212],wie:'Leerling links'},
  bril:{zoom:[290,200,330,270],vak:[322,232,168,212],wie:'Leerling midden'},
  fles:{zoom:[400,290,240,196],vak:[494,356,60,104],wie:'Flesje op de tafel'},
  ruiken:{zoom:[560,200,330,270],vak:[622,232,164,212],wie:'Leerling rechts'},
  vlam:{zoom:[700,290,240,196],vak:[796,326,66,134],wie:'Brander op de rechtertafel'},
  eten:{zoom:[770,330,220,180],vak:[868,390,96,72],wie:'Rand van de rechtertafel'},
  uitgang:{zoom:[740,20,260,360],vak:[840,104,116,278],wie:'Deur'},
  tas:{zoom:[430,470,290,200],vak:[536,548,98,106],wie:'Gangpad'},
};
const VINK={haar:[170,392],bril:[406,392],fles:[524,344],ruiken:[704,396],vlam:[828,322],eten:[915,436],uitgang:[898,262],tas:[670,502]};
const TASKLAAR=[618,500,98,104]; // de tas staat dan onder de tafel
export const MIDDELPLEK={
  nooddouche:[14,118,128,232],oogdouche:[224,186,106,108],branddeken:[540,212,90,106],brandblusser:[752,174,80,110],noodstop:[646,74,68,74],nooduitgang:[836,18,120,84],
};
const ink='#16233b';
const arm=(d,w=25)=>p(d,'none','#8b9cab',w+3)+p(d,'none','#f4f8fb',w);
const hand=(x,y,h)=>el(x,y,11,11,h,'#876956',1.4);
/* leerling achter de tafel; (0,0) is het midden van de tafelrand */
function leerling({x,y,huid='#e2b795',haar='#5b3b24',los=false,staart=false,bril=false,voor=''}){
  const achter=los?p('M-34-182Q-40-230 0-232Q42-230 37-180Q40-128 52-92Q42-70 26-84L-30-92Q-50-84-54-106Q-34-140-34-182Z',haar,'none')
    :staart?p('M16-212Q48-212 46-176Q46-146 58-128Q40-128 34-152Q32-180 16-196Z',haar,'none'):'';
  return `<g transform="translate(${x} ${y})" stroke-linejoin="round" stroke-linecap="round">${achter}
    ${p('M-12-150h24v28h-24Z',huid,'#876956',1.2)}
    ${p('M-72 8L-66-92Q-62-120-34-126L-12-132Q0-118 12-132L34-126Q62-120 66-92L72 8Z',g('white'),'#8b9cab',2)}
    ${p('M-12-132L-2-96L-20-108Zm24 0L2-96L20-108Z','#fff','#8b9cab',1.4)}${p('M0-94V8','none','#a9b7c3',1.5)}${[-70,-40,-12].map(k=>el(6,k,2.4,2.4,'#8b9cab')).join('')}
    ${el(-28,-178,5,8,huid,'#876956',1)}${el(28,-178,5,8,huid,'#876956',1)}${p('M-28-186Q-28-212 0-212Q28-212 28-186Q28-158 14-148Q0-140-14-148Q-28-158-28-186Z',huid,'#876956',1.4)}
    ${p('M-31-176Q-40-230 0-232Q41-230 31-176Q27-200 10-206Q-12-202-31-176Z',haar,'none')}
    ${el(-11,-180,2.6,3.4,'#2b2f36')}${el(11,-180,2.6,3.4,'#2b2f36')}${p('M-16-189q5-3 9-1m14 1q5-2 9 1','none','#5b4636',1.6)}${p('M0-177l-2 9 4 1','none','#a5795a',1.3)}${p('M-7-158q7 5 14 0','none','#8c4a3e',2)}
    ${los?p('M30-200Q44-150 48-104Q42-84 36-92Q36-150 24-192Z',haar,'none')+p('M-30-196Q-42-150-48-112Q-40-96-32-104Q-34-150-24-192Z',haar,'none'):''}
    ${bril?`<g transform="translate(-36 -206) scale(.6)">${middelTekening('bril').replace(/^<ellipse[^>]*>/,'')}</g>`:''}${voor}</g>`;
}
const klein=(id,x,y,s,r=0)=>`<g transform="translate(${x} ${y}) scale(${s})${r?` rotate(${r} 120 130)`:''}">${materiaal(id).replace(/^<ellipse[^>]*shadow[^>]*>/,'')}</g>`;
function tafel(x1,x2,y){
  return p(`M${x1+16} ${y-6}H${x2-16}L${x2} ${y+44}H${x1}Z`,'#cfd8de','#8596a3',2)+p(`M${x1} ${y+44}H${x2}V${y+58}H${x1}Z`,'#a9b7c1','#8596a3',2)
    +p(`M${x1+12} ${y+58}H${x2-12}V${y+176}H${x1+12}Z`,'#e9eef1','#8596a3',2)+cols(Math.round((x2-x1)/120),i=>{const w=(x2-x1-24)/Math.round((x2-x1)/120),x=x1+12+i*w;return rect(x+6,y+66,w-12,102,4,'#f6f9fa','#b4c1ca',1.4)+rect(x+w/2-14,y+76,28,5,2,'#8596a3');});
}
/* open = verzameling gevaren die nog niet zijn opgelost */
export function lokaal({open=[],klikbaar='',gekozen='',klaar=[],zoom=null,hulp=false,label=''}={}){
  const o=new Set(open),s=[];
  s.push(rect(0,0,1000,372,0,'#eef4f6'),rect(0,366,1000,10,0,'#c3cfd6'),rect(0,376,1000,304,0,'#dde4e6'));
  s.push(cols(9,i=>p(`M${500+(i-4)*70} 376L${500+(i-4)*190} 680`,'none','#cbd5d9',1.4)),[430,510,610].map(y=>p(`M0 ${y}H1000`,'none','#cbd5d9',1.4)).join(''));
  // bord
  s.push(rect(330,56,286,140,6,'#fff','#8596a3',4),rect(350,196,120,7,2,'#b4c1ca'),`<text x="473" y="104" text-anchor="middle" font-size="24" font-weight="700" fill="${ink}">Practicum</text><text x="473" y="138" text-anchor="middle" font-size="19" fill="#3d4d63">1. Lees het voorschrift</text><text x="473" y="166" text-anchor="middle" font-size="19" fill="#3d4d63">2. Bril op, haar vast</text>`);
  // deur en uitgang
  s.push(rect(846,108,104,264,3,'#b9cdd3','#6d808c',3),rect(862,126,72,96,3,'#e7f3f6','#6d808c',2),el(934,250,5,5,g('steel'),metal));
  if(o.has('uitgang'))s.push(p('M836 300h82v78h-82Z','#d2a56c','#7d5735',2),p('M918 300l26-12v78l-26 12Z','#b88a52','#7d5735',2),p('M836 300l28-12h80l-26 12Z','#e4bd88','#7d5735',2),p('M870 300v22h14v-22','#efe0bd','#b89a66',1),p('M850 246h66v52h-66Z','#d2a56c','#7d5735',2),p('M916 246l18-9v52l-18 9ZM850 246l20-9h64l-18 9Z','#b88a52','#7d5735',2));
  // wastafelkast en veiligheidsmiddelen
  s.push(rect(212,292,128,80,3,'#f6f9fa','#8596a3',2),rect(206,284,140,11,3,'#a9b7c1','#8596a3',1.5),p('M276 295v77','none','#b4c1ca',2));
  const midden={nooddouche:[4,112,1.18,2.1],oogdouche:[218,180,1,1],branddeken:[528,204,.95,.95],brandblusser:[742,168,1,1],noodstop:[640,66,.66,.66],nooduitgang:[834,-6,1,1]};
  for(const [id,[x,y,a,b]] of Object.entries(midden))s.push(`<g transform="translate(${x} ${y}) scale(${a} ${b})">${middelTekening(id).replace(/^<ellipse[^>]*shadow[^>]*>/,'')}</g>`);
  // leerlingen staan achter de tafels
  s.push(leerling({x:170,y:440,haar:'#5b3b24',los:o.has('haar'),staart:!o.has('haar'),bril:true,huid:'#e2b795'}));
  s.push(leerling({x:406,y:440,haar:'#231c1b',bril:!o.has('bril'),huid:'#a8744e'}));
  const fout=o.has('ruiken');
  s.push(leerling({x:704,y:440,haar:'#c08d43',staart:true,bril:true,huid:'#eec4a6'}));
  s.push(tafel(56,566,436),tafel(606,972,436));
  // links: brander bij de leerling
  s.push(arm('M112 336Q100 400 128 440'),hand(132,446,'#e2b795'),branderSVG({lucht:.5,gas:.6,los:true,x:258,y:470,schaal:.4}),arm('M228 336Q244 384 222 432'),hand(218,440,'#e2b795'));
  // midden: overschenken
  s.push(klein('bekerglas',424,372,.4),klein('erlenmeyer',420,296,.36,64),p('M477 350q8 4 7 40','none','#70aed1',4),arm('M464 334Q486 342 470 330'),hand(466,326,'#a8744e'),arm('M350 336Q338 400 372 440'),hand(378,446,'#a8744e'));
  if(o.has('bril'))s.push(`<g transform="translate(322 440) scale(.5)">${middelTekening('bril').replace(/^<ellipse[^>]*>/,'')}</g>`);
  // flesje zonder etiket
  s.push(`<g transform="translate(490 350) scale(.42)">${fles('',o.has('fles'))}</g>`);
  if(!o.has('fles'))s.push(rect(494,420,60,42,4,'#fff3c4','#a5801b',2),`<text x="524" y="437" text-anchor="middle" font-size="12" font-weight="700" fill="${ink}">Niet</text><text x="524" y="453" text-anchor="middle" font-size="12" font-weight="700" fill="${ink}">gebruiken</text>`);
  // rechts: ruiken
  if(fout)s.push(klein('erlenmeyer',664,272,.34),p('M700 278q-6-8 0-14m8 14q-6-8 0-14','none','#8fb2c4',2.6),arm('M650 336Q640 376 676 350'),hand(682,342,'#eec4a6'),arm('M758 336Q772 378 734 350'),hand(728,342,'#eec4a6'));
  else s.push(klein('erlenmeyer',606,384,.34),arm('M650 336Q626 372 632 412'),hand(636,420,'#eec4a6'),arm('M758 336Q776 372 728 346'),hand(720,338,'#eec4a6'),p('M660 382q12-34 32-52m-14 4l15-5-1 16','none','#3f7f9f',3));
  // brander zonder toezicht
  s.push(branderSVG({lucht:o.has('vlam')?.5:.1,gas:o.has('vlam')?.75:0,los:true,x:828,y:468,schaal:.4}));
  if(o.has('eten'))s.push(p('M880 452l40-30 22 30Z','#e8c88f','#8a6a35',2),p('M884 449h56v-6l-50-1Z','#8fbf63','#5f8a3a',1),p('M882 456h60v6h-60Z','#e8c88f','#8a6a35',1.6),rect(944,400,22,56,4,'#d8473c','#7d231c',2),el(955,400,11,3.6,'#d6dee3','#7d8a93'),p('M950 420q10 8 0 18','none','#fff',3));
  // tas
  const tas=(x,y,k=1)=>`<g transform="translate(${x} ${y}) scale(${k})">${el(48,98,52,8,g('shadow'))}${p('M30 18Q30-4 48-4Q66-4 66 18','none','#1f3f5d',6)}${p('M8 96V40Q8 10 48 10Q88 10 88 40V96Z','#356a96','#1f3f5d',2.4)}${p('M20 58h56v34H20Z','#4b84b3','#1f3f5d',2)}${p('M20 66h56M16 34q32-12 64 0','none','#1f3f5d',2)}${rect(44,62,8,12,2,'#e3c463','#8a6a1b')}</g>`;
  s.push(o.has('tas')?tas(538,552):tas(626,506,.9));
  // ring om een gekozen plek, vinkjes en klikvlakken
  const ring=([x,y,w,h],k='#c2410c',d='')=>`<rect x="${x-4}" y="${y-4}" width="${w+8}" height="${h+8}" rx="14" fill="none" stroke="#fff" stroke-width="8"/><rect x="${x-4}" y="${y-4}" width="${w+8}" height="${h+8}" rx="14" fill="none" stroke="${k}" stroke-width="4" ${d}/>`;
  const vakVan=id=>id==='tas'&&!o.has('tas')?TASKLAAR:PLEKKEN[id]?.vak||MIDDELPLEK[id];
  if(hulp)for(const id of open)s.push(ring(vakVan(id),'#8a5a00','stroke-dasharray="10 8"'));
  if(gekozen&&vakVan(gekozen))s.push(ring(vakVan(gekozen)));
  for(const id of klaar){const [x,y]=VINK[id];s.push(`<circle cx="${x}" cy="${y}" r="17" fill="#17703f" stroke="#fff" stroke-width="3"/><path d="M${x-8} ${y}l6 7 11-13" fill="none" stroke="#fff" stroke-width="4"/>`);}
  const klik=(id,[x,y,w,h],naam)=>`<g class="hot" data-plek="${id}" role="button" tabindex="0" aria-label="${naam}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="transparent"/></g>`;
  if(klikbaar==='gevaar')for(const [id,v] of Object.entries(PLEKKEN))s.push(klik(id,vakVan(id),v.wie));
  if(klikbaar==='middel')Object.entries(MIDDELPLEK).forEach(([id,v],i)=>s.push(klik(id,v,`Voorziening ${i+1}: ${VORM[id]}`)));
  return tekening(s.join(''),label||'Practicumlokaal met leerlingen aan twee tafels',(zoom||[0,0,1000,680]).join(' '),klikbaar?'group':'img');
}
const VORM={nooddouche:'grote douchekop aan een buis',oogdouche:'bakje met twee waterstralen omhoog',branddeken:'rode kast met twee banden eraan',brandblusser:'rode fles met een slang',noodstop:'rode drukknop op een geel plaatje',nooduitgang:'groen bord met een rennende figuur'};

/* ---------- opstellingen (640 x 470) ---------- */
const PLAATS={
  verwarmen:{driepoot:[188,173,1.1],brander:[320,452,.62],bekerglas:[217,30,.85]},
  buis:{brander:[226,452,.6],reageerbuis:[170,20,1,34],knijper:[287,-57,1,30]},
  kolf:{statief:[-30,5,1.75],kookkolf:[230,132,.8],brander:[326,456,.45]},
  afmeten:{maatcilinder:[90,80,1.4],erlenmeyer:[300,110,1.3]},
  opruimen:{rek:[60,120,1.35],reageerbuis:[164,70,.82],borstel:[340,60,1.4]},
};
const zonderSchaduw=s=>s.replace(/^<ellipse[^>]*shadow[^>]*>/,'');
export function opstelling(id,gekozen=[],label=''){
  const pl=PLAATS[id],s=[rect(0,0,640,470,0,'#f7fafb'),rect(0,440,640,30,0,'#cfd8de'),p('M0 440H640','none','#8596a3',2)];
  const volgorde=[...Object.keys(pl),...gekozen.filter(x=>!pl[x])];let rij=0;
  for(const m of volgorde){
    if(!gekozen.includes(m))continue;
    if(pl[m]){const [x,y,k,r]=pl[m];
      s.push(m==='brander'?branderSVG({lucht:.5,gas:id==='opruimen'?0:.7,los:true,x,y,schaal:k}):`<g transform="translate(${x} ${y}) scale(${k})${r?` rotate(${r} 120 130)`:''}">${zonderSchaduw(materiaal(m))}</g>`);}
    else s.push(`<g transform="translate(${540} ${14+rij++*104}) scale(.36)">${zonderSchaduw(materiaal(m))}</g>`);
  }
  if(rij)s.push(p('M530 10V430','none','#8596a3',2).replace('/>',' stroke-dasharray="6 6"/>'));
  return tekening(s.join(''),label||'Jouw opstelling op de tafel','0 0 640 470');
}

/* ---------- brander met nummers (onderdelen) ---------- */
export const BRANDERPUNT={schoorsteen:[109,190,158,180],luchtschijf:[68,287,26,276],gasregelknop:[60,308,16,316],gasslang:[172,312,186,284],voet:[48,338,14,352]};
export function branderNummers(gemarkeerd=''){
  const s=branderSVG({lucht:.5,gas:0,los:true});
  return tekening(s+Object.entries(BRANDERPUNT).map(([id,[a,b,x,y]],i)=>p(`M${a} ${b}L${x} ${y}`,'none',ink,1.2)+el(x,y,10,10,id===gemarkeerd?'#c2410c':'#fff',ink,1.4)+`<text x="${x}" y="${y+4.4}" text-anchor="middle" font-size="12.5" font-weight="700" fill="${id===gemarkeerd?'#fff':ink}">${i+1}</text>`).join(''),'Gasbrander met vijf genummerde onderdelen','-10 130 220 235');
}

/* ---------- omhulsel: eigen verloop-id's per tekening ---------- */
let NR=0;
export function tekening(body,label,vak='0 0 240 270',rol='img'){
  const pre=`vw${++NR}-`,tekst=String(label).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vak}" role="${rol}" aria-label="${tekst}"><g stroke-linejoin="round" stroke-linecap="round">${(defsBeeld()+body).replace(/(id="|url\(#)vw-/g,`$1${pre}`)}</g></svg>`;
}
