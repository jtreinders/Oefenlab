// Starten met NaSk: uitsluitend beeldlagen; bedieningen en model staan apart.
const g=(n)=>`url(#nask-${n})`;
const pal={glass:['#8cb3c5','#e8f8fb','#fff','#bfdce6','#809ba9'],edge:['#759ab0','#e3edf2','#fff','#9aafbb','#657e8c'],liquid:['#b8e3f2','#85bfda','#70aed1','#5188a9'],steel:['#5f6b73','#dbe7ed','#fbfcfd','#b4c0c6','#4f5c64'],dark:['#666c70','#3a454c','#303940','#212a31'],wood:['#8e623a','#d7ad75','#f3d09e','#b58450','#80532d'],white:['#c8d3dd','#f8fbff','#fff','#dce4ec'],red:['#6d1d19','#bd342b','#e5634e','#871e19'],green:['#0b5e46','#159879','#3cac88','#12684e'],lcd:['#779b8c','#dbefe4','#c2dcce','#799589'],sand:['#b59351','#f9e3ac','#fff7db','#dfc17b']};
const axis=n=>['glass','edge','steel','wood'].includes(n)?'x2="100%" y2="0%"':'x2="0%" y2="100%"';
export const defsBeeld=()=>`<defs>${Object.entries(pal).map(([n,stops])=>`<linearGradient id="nask-${n}" ${axis(n)}>${stops.map((c,k)=>`<stop offset="${k/(stops.length-1)}" stop-color="${c}"${n==='glass'?` stop-opacity="${[.8,.22,.11,.44,.7][k]}"`:''}/>`).join('')}</linearGradient>`).join('')}<radialGradient id="nask-shadow"><stop stop-color="#29343c" stop-opacity=".32"/><stop offset="1" stop-color="#29343c" stop-opacity="0"/></radialGradient></defs>`;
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
export function herkenMateriaal(id) {
  if(Object.hasOwn(GLAS,id))return GLAS[id];
  if(id==='knijper')return shadow()+`<g transform="rotate(32 118 140)">`+p('M93 242V119l8-21-8-21V42q0-9 10-9h12v209Z',g('wood'),'#7d5735')+p('M145 242V119l-8-21 8-21V42q0-9-10-9h-12v209Z',g('wood'),'#7d5735')+p('M97 183V119m7 117V135m33 104v-110','none','#aa7950',1)+p('M106 137L139 118 M106 142L139 123 M106 147L139 128','none',metal,2.4)+skroef(119,134,8)+`</g>`;
  if(id==='borstel')return shadow()+el(120,36,13,16,'none',metal,3)+p('M119 49V235m4-185v185','none',metal,2)+p('M117 134l8 3m-8 9 8 3m-8 9 8 3m-8 9 8 3m-8 9 8 3m-8 9 8 3m-8 9 8 3m-8 9 8 3m-8 9 8 3', 'none','#c4ced0',1.05)+cols(32,i=>{const y=148+i*2.7,w=20-(i>26?(i-26)*1.8:0);return p(`M120 ${y}q-${w*.45} 0 -${w} ${-3+i%3} M120 ${y}q${w*.45} 0 ${w} ${-3+(i+1)%3}`,'none',['#ccb184','#e1c89f','#bba077','#f2dfbd'][i%4],1.2);});
  if(id==='rek')return shadow(120,241)+p('M39 99h18v124H39Zm145 0h18v124h-18Z',g('wood'),'#765330')+p('M38 182h161l14 12H27Z',g('wood'),'#765330')+p('M27 194h186v28H27Z',g('wood'),'#765330')+p('M52 93h146l15 18H26Z',g('wood'),'#765330')+p('M26 111h187v24H26Z',g('wood'),'#765330')+woodgrain(115,28,183,4)+woodgrain(201,29,181,4)+[72,120,168].map(x=>el(x,102,12,4,'#573e2a','#926741')+el(x,103,7,2,'#483225')).join('')+skroef(42,122,2.2)+skroef(197,122,2.2);
  if(id==='statief')return shadow()+p('M42 216h137l26 20H32Z',g('steel'),metal)+p('M32 236h173v14H32Z',g('dark'),metal)+el(91,233,12,5,g('steel'),metal)+rect(86,34,10,199,4,g('steel'),metal)+el(91,34,5,2,g('steel'),metal)+rect(96,99,77,8,2,g('steel'),metal)+rect(80,92,25,24,4,g('steel'),metal)+skroef(90,104,7)+p('M164 95l26-17 18 2m-44 27 26 15 18-2','none',metal,6)+p('M190 78l18 2m-18 42 18-2','none',grim,8)+rect(151,88,14,24,3,g('steel'),metal)+skroef(157,93,4.5);
  if(id==='klem')return shadow(120,197,107,10)+rect(31,119,124,11,4,g('steel'),metal)+p('M153 115l38-27 21 1v13l-21 2-36 25Zm0 10 37 25h23v14h-24l-38-25Z',g('steel'),metal)+p('M191 94h22m-23 63h23','none',grim,8)+rect(131,105,24,44,4,g('steel'),metal)+p('M143 107V84','none',metal,5)+rect(132,79,22,9,3,g('steel'),metal)+skroef(146,125,6)+light('M35 122h91 M162 118l25-18',.7,1.4);
  if(id==='voet')return shadow(120,238,106,13)+p('M25 174l35 42 154-25v19L64 238l-39-45Z',g('dark'),grim)+p('M56 133h134l24 58-154 25-35-42Z',g('steel'),metal)+p('M62 145h119l18 38-134 21-26-31Z','#4a555b','#8796a0',1.2)+el(102,167,10,6,'#1f272c','#b2c3ca',1.8)+el(102,167,5,2,'#182027')+light('M63 212l139-23 M59 135h125',.55,1.3);
  return '';
}
const sign=(f,x=17,y=11,w=86,h=98)=>rect(x,y,w,h,7,f,'#465b58',1.2);
const sproei=(x,y,n=5)=>cols(n,i=>p(`M${x+i*6} ${y}q${i-2} 7 ${i-2} 14`,'none','#4e97bd',1.6));
export function herkenVeilig(id) {
  const sh=shadow(60,106,48,6), ww=g('white'), rd=g('red'), gg=g('green'), st=g('steel');
  switch(id) {
  case 'brandblusser':return sh+p('M44 21V14h27l6 8H61v9',st,metal)+p('M45 31q-24-9-24 20v33','none',grim,4.1)+rect(17,77,8,12,2,g('dark'))+rect(37,29,44,74,13,rd,'#801e1a')+rect(40,52,38,29,3,ww,'#a23930')+p('M52 71h14m-14-6h10','none','#574541',1.2)+light('M44 41v8m0 36v8',.8,2)+el(62,23,4,4,ww,metal);
  case 'branddeken':return sh+sign(rd,22,17,76,77)+rect(30,26,60,55,3,'#c64434','#bf2b25')+p('M38 40h44v26H38Z',ww,'#693125')+p('M39 41l21 8 21-8m-21 8v16','none','#a78578',1)+p('M44 88v22m32-22v22','none',grim,5)+skroef(30,25,2)+skroef(90,25,2);
  case 'oogdouche':return sh+rect(53,60,13,40,3,st,metal)+el(60,67,38,10,gg,metal)+p('M29 66q31 23 62 0l-10 12q-21 9-42 0Z',st,metal)+p('M41 63V50m37 13V50','none',metal,5)+p('M38 49h10m27 0h8','none','#338765',5)+p('M40 43q10-15 18-21m20 21q-10-15-18-21','none','#4e97bd',1.7)+el(60,101,17,4,st,metal);
  case 'nooddouche':return sh+p('M83 100V22q0-9-8-9H54q-7 0-7 9v8','none',metal,7)+p('M83 100V23q0-10-8-10','none','#cae2e4',2.2)+p('M33 33h28l10 10H23Z',st,metal)+sproei(34,48,5)+p('M78 26v43l-8 9h15Z','none','#16795b',2)+el(83,101,14,4,st,metal);
  case 'nooduitgang':return sign(gg,13,24,94,68)+p('M77 36h17v44H77Z','none','#fff',3)+el(50,41,4,4,'#fff')+p('M49 48l-8 14-13 12m14-12 15 1 4 13m-11-28 11 7 11 0','none','#fff',4)+p('M22 51h14m-6-5 6 5-6 5','none','#fff',2.4);
  case 'noodstop':return sh+sign(g('sand'),23,20,74,78)+skroef(29,27,2)+skroef(92,27,2)+skroef(28,92,2)+skroef(92,92,2)+el(61,62,27,27,'#3b454b',metal)+el(61,59,23,23,rd,'#7f251d',1.3)+light('M44 54q5-13 17-11',.75,2.1);
  case 'docent':return sh+p('M21 98l8-40 20-9h22l20 9 8 40Z',ww,'#778694')+p('M49 49l11 15-12 10-7-20m30-5L60 64l12 10 7-20','none','#82929f',1.2)+p('M60 67v29m11-15h14v11H70Z','none','#82929f',1.2)+el(60,29,15,17,'#deb497','#876956')+p('M45 27q1-18 17-17 12 0 15 16l-7-7-14-4Z','#72513f','none');
  case 'bril':return sh+p('M23 47Q60 32 97 47l-4 25-12 6-14-12H53L38 78 25 71Z',g('glass'),metal,2)+p('M23 49l-14 3 6 12 10-1m72-14 14 3-6 12-10-1','none','#455f71',3)+light('M28 52q30-11 60-1 M35 58l-5 7m58-10-6 8',.9,1.9);
  default:return '';
  }
}
export function kastMeet(id) {
  switch(id) {
    case 'analoog':return shadow(240,305,137,19)+el(240,23,16,15,'none',metal,3)+rect(226,26,28,21,5,g('steel'),metal)+p('M231 28v15m5-15v15m5-15v15m5-15v15m5-15v15','none',metal,1.25)+p('M324 71l18-20 15 14-18 22Z',g('steel'),metal)+el(240,175,131,131,g('steel'),metal,2)+el(240,175,122,122,'none','#eff8fb',2)+el(240,175,117,117,'#fcfaf3','#8e9da8',1.2);
    case 'digitaal':return shadow(300,286,186,20)+p('M202 81l25-27h146l25 27',g('dark'),metal)+rect(275,55,50,24,9,g('red'),grim)+p('M243 271q20 63 58 61 39 0 61-61','none',grim,8)+rect(132,78,336,198,33,g('dark'),metal,2)+rect(151,109,298,111,12,g('steel'),metal,1.7)+rect(160,120,280,90,8,g('lcd'),'#3e5a56',2)+light('M176 130H424 M147 108Q151 91 169 89',.55,2.2);
    case 'weegschaal':return shadow(300,289,208,20)+rect(148,264,31,20,6,g('dark'),metal)+rect(421,264,31,20,6,g('dark'),metal)+p('M157 92h286l33 171q-1 16-18 16H142q-16 0-18-16Z',g('white'),metal,2)+p('M158 92l24-40h237l24 40Z',g('steel'),metal,1.8)+p('M157 92h286v12H157Z',g('dark'),metal,1.1)+rect(151,114,298,106,7,g('steel'),metal)+rect(160,120,280,90,5,g('lcd'),'#3e5a56',1.8)+rect(404,232,39,20,5,g('dark'),metal)+rect(155,232,39,20,5,g('dark'),metal)+light('M183 56h233 M151 257h298',.68,1.8);
    default:return '';
  }
}
export function naderOnderwerp(name) {
  const st=g('steel'), wd=g('wood'), sh=shadow(300,274,210,22);
  switch(name) {
    case 'plant':return sh+p('M248 219h104l-11 57h-82Z',g('red'),'#824133',2)+el(300,220,53,11,'#664c36','#855b44',2)+p('M300 226q-9-65 11-126m-15 79-32-37m35 18 42-38','none','#316d47',4)+p('M295 166q-61 7-70-48 53-6 70 48Zm7-13q5-56 70-52-12 45-70 52Zm1-29q-31-26-12-52 29 18 12 52Z',g('green'),'#28634f',1.6)+p('M235 125q45 25 58 41m13-16 55-43','none','#89be90',1.2);
    case 'geluid':return sh+p('M185 151h49l55-46v164l-55-41h-49Z',g('dark'),metal,2)+p('M208 163h29l39-30v103l-39-21h-29Z',st,metal)+el(284,186,13,75,g('steel'),grim,2)+p('M320 163q70 32 0 67m31-98q105 63 0 134m42-158q139 92 0 183','none','#275b91',4);
    case 'bliksem':return p('M147 133q16-49 61-43 27-44 80-21 24-32 58-19 38-1 58 41 38-1 48 36l-3 15H149Z',g('dark'),metal,2)+p('M310 101l-57 96h47l-37 88 88-112h-49l34-72Z',g('sand'),'#b77924',1.5)+light('M310 109l-48 84h45l-36 78',.7,2);
    case 'pan':return sh+p('M200 141q100-25 200 0v86q-100 61-200 0Z',st,metal,2)+el(300,142,101,30,st,metal,2)+el(300,144,91,23,'#657780','#d4e4e6',2)+p('M398 159l93-18 13 13-105 27Z',g('dark'),metal,2)+skroef(411,168,4)+light('M214 160v57q23 10 48 14 M210 141q90-35 177-2',.7,2);
    case 'stoel':return sh+p('M219 110l-20 156h13l23-93m128-62 28 158h-13l-26-93m-118 42-2 68h-14l-2-70m128 2 4 68h14l1-70',wd,'#755230',2)+p('M216 109l16-25h113l16 25v53H216Z',wd,'#755230',2)+p('M214 188l140-8 26 39-154 8Z',wd,'#755230',2)+woodgrain(122,225,129,8);
    case 'draad':return sh+p('M130 198q70-130 150 0t170 0','none','#62392f',23)+p('M130 198q70-130 150 0t170 0','none','#b26549',17)+p('M130 195q70-130 150 0t170 0','none','#f8bd83',5);
    default:return '';
  }
}
export function onderzoekPictogram(i,x,y){
  const px='#406578',accent='#ba623c', paper=g('white');
  const kinds=[
    p('M-16 7Q-20-10-6-10Q6-15 10-4Q13 4 3 8l-1 6','none',px,2)+el(2,18,1.8,1.8,px),
    el(-2,0,10,11,g('sand'),accent,1.1)+p('M-6 10v7h8v-7m-6 4h3m12-21 7-5m-8 12h8','none',px,1.5),
    p('M-19 10h38v3h-38Z',g('steel'),px,1.1)+p('M-14 3h31v7h-31Z',g('dark'),px,1)+p('M-9 3l4-7h11l5 7','none',px,1.35)+el(-8,10,3,3,paper,px)+el(11,10,3,3,paper,px),
    rect(-19,-8,38,19,3,g('sand'),accent)+p('M-13-8v7m6-7v4m6-4v7m6-7v4m6-4v7','none',px,1.2),
    p('M-17 11h34m-30 0V6h6v5m4 0V2h6v9m4 0V-7h6v18','none',px,1.75),
    p('M-14-12h25l5 5v21h-30Z',paper,px,1.5)+p('M-7 1l5 5 10-12','none','#21816a',2.4)
  ];
  return `<g aria-hidden="true" transform="translate(${x} ${y})">${kinds[i]||''}</g>`;
}
export function veranderingDetail(id,t){
  if(id!=='rust')return '';
  const shape='M131 171l34-14h301l14 21-19 39H153l-22-15Z';
  return shadow(306,224,193,23)+p(shape,g('steel'),metal,2)+p('M152 213l15-19 286 2 24-16','none','#4e5960',1.8)+light('M137 171l31-11h285 M176 180h268',.75,2.1)+cols(32,i=>{
    const x=150+(i*53)%312,y=168+(i*19)%37,r=Math.max(0,Number(t))*((i%3)+4);
    return p(`M${x-r} ${y}q${r*.9} ${-r*1.6} ${r*2} ${-r*.4}q${-r*.4} ${r*1.8} ${-r*2} ${r*.4}Z`,i%3===0?'#693021':i%3===1?'#b6522a':'#d48245','none');
  });
}
export function waterbadB(x, verkoeling, handen, thermometer=false) {
  const rand='#728d9c', waterkleur=verkoeling==='warm'?'#dca680':verkoeling==='koud'?'#7db6ce':'#83c2d1';
  let s=shadow(x,267,78,11)+p(`M${x-70} 122H${x+70}l-9 128q-61 24-122 0Z`,g('glass'),rand,2);
  s+=p(`M${x-65} 177q65 12 130 0l-5 71q-60 17-120 0Z`,g('liquid'),'none')+el(x,177,65,6,waterkleur,'#739aac',1.3);
  for (const [label, dx] of handen) {
    const sign=label==='L'?1:-1;
    s+=`<g transform="translate(${x+dx} 0) scale(${sign} 1)" aria-hidden="true">`;
    s+=p('M-16 123l-3 17 2 33-10-9q-5-3-7 1-3 4 1 8l17 17q8 6 19 3 11-2 17-8l5-8q3-5-1-8-3-2-6 2l-4 5 5-12q2-6-2-7-3-1-6 4l-6 10 5-16q2-6-3-7-4-1-5 6l-4 12 1-11q2-6-2-7-5-1-6 5l-3 13-1-23 4-20Z','#e7ba95','#a47763',1.2)+p('M-20 124l3 15 21 3 2-17Z',g('white'),'#8ea0ab',1.2);
    s+='</g>';
  }
  if(typeof thermometer==='number') s+=p(`M${x+46} 142h10v70h-10Z`,g('glass'),rand)+p(`M${x+51} ${214-((thermometer-0)/50)*64}V214`,'none','#a5302f',2)+el(x+51,215,5,6,g('red'),'#7d5364');
  return s+rim(x,121,70,10)+light(`M${x-61} 132l6 112 M${x+61} 133l-4 44`,.78,1.8);
}

