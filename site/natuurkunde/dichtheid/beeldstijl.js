/* Uitsluitend beeldlagen voor Dichtheid; maten, massa en drijfplaats komen uit de les. */
const n = x => Math.round(x*10)/10;
const rect = (x,y,w,h,rx,f,s='none',sw=1) => `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="${rx}" fill="${f}" stroke="${s}" stroke-width="${sw}"/>`;
const p = (d,fill='none',stroke='none',sw=1) => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"/>`;
const c = (x,y,r,fill,stroke='none',sw=1) => `<circle cx="${n(x)}" cy="${n(y)}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;
const e = (x,y,rx,ry,fill,stroke='none',sw=1) => `<ellipse cx="${n(x)}" cy="${n(y)}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;
const stop = ([o,k,a=1])=>`<stop offset="${o}" stop-color="${k}" stop-opacity="${a}"/>`;
const g = (id,ks,vert=false) => `<linearGradient id="dh-${id}" x2="${vert?0:1}" y2="${vert?1:0}">${ks.map(stop).join('')}</linearGradient>`;
const rad = (id,ks,cx='.5',cy='.5')=>`<radialGradient id="dh-${id}" cx="${cx}" cy="${cy}" r=".5">${ks.map(stop).join('')}</radialGradient>`;
const url = id=>`url(#dh-${id})`;
const staal = '#536475', glas = '#7598ab';
export const materiaalIds = ['piepschuim','kurk','hout','ijs','pvc','aluminium','ijzer','koper','lood','goud'];
const materiaalkleuren = ['#eef0ee','#b78b5e','#b98350','#b7dbe9','#2b67ab','#c4cbd0','#646971','#be724e','#737983','#e2b451'];
const textures = materiaalIds.map((id,i)=>`<pattern id="dh-mat-${id}" width="1" height="1" patternUnits="objectBoundingBox" patternContentUnits="objectBoundingBox">
  <rect x="0" y="0" width="1" height="1" fill="${materiaalkleuren[i]}"/>
  <image href="../../img/dichtheid-materiaal/${id}.webp" width="1" height="1" opacity=".90" preserveAspectRatio="none" pointer-events="none"/>
</pattern>`).join('');
const beelderig =
    g('metaal',[[0,'#67737d'],[.16,'#c7cdd0'],[.35,'#f1f3f5'],[.54,'#85929d'],[.78,'#58636e'],[1,'#414a53']])
  + g('schaal',[[0,'#e1e4e6'],[.3,'#838f97'],[.66,'#626970'],[.86,'#a4a8aa'],[1,'#444d54']],true)
  + g('schaalbinnen',[[0,'#656e72'],[.5,'#cbd1d3'],[1,'#8a949a']],true)
  + g('voet',[[0,'#ab754c'],[.35,'#9b613d'],[.8,'#6e3f2a'],[1,'#482b21']],true)
  + g('werkblad',[[0,'#fbfcfd',0],[.44,'#edf1f4',.5],[1,'#e1e6e9',.85]],true)
  + g('glas',[[0,'#7fa4b6',.72],[.028,'#fff',.95],[.061,'#9cbac7',.5],[.12,'#f5fbfd',.43],[.38,'#eaf3f7',.10],[.8,'#eef7fa',.17],[.91,'#b3cbd4',.24],[.966,'#e8f7fd',.74],[1,'#638ea3',.69]])
  + g('water',[[0,'#95c3d7',.79],[.046,'#e4f6fb',.75],[.14,'#b9dbe9',.67],[.42,'#9bc7dc',.59],[.83,'#d7eaf2',.69],[1,'#7babc1',.84]])
  + g('onderwater',[[0,'#ecfbff',.20],[.34,'#c2e8f3',.19],[1,'#a1cfdf',.27]],true)
  + g('kubusrand',[[0,'#fff',.60],[.1,'#fff',.31],[.40,'#fff',0],[.8,'#16233b',0],[1,'#16233b',.40]],true)
  + rad('schaduw',[[0,'#535d65',.38],[.59,'#5d6770',.18],[1,'#787f88',0]])
  + rad('druif',[[0,'#b0a7d3'],[.32,'#7f71b2'],[.65,'#534373'],[1,'#3b2b56']],'.30','.28')
  + rad('pingpong',[[0,'#fff'],[.48,'#fff8e6'],[.84,'#e1cf9d'],[1,'#ae9865']],'.32','.28')
  + rad('tomaat',[[0,'#ffd3ab'],[.31,'#ff815e'],[.70,'#e63e31'],[1,'#971d1b']],'.31','.26')
  + rad('mais',[[0,'#ffe6a2'],[.43,'#ffc251'],[.76,'#e9a225'],[1,'#aa6729']],'.35','.28')
  + g('dop',[[0,'#1a4f86'],[.20,'#499bdf'],[.55,'#1d6cb3'],[1,'#174a7b']])
  + rad('kraal',[[0,'#fff5fb'],[.38,'#f28cb9'],[.73,'#ce5b99'],[1,'#98456c']],'.29','.25');
export const defs = `<defs>${beelderig}${textures}</defs>`;
export const achtergrond = (defs+rect(0,0,640,400,0,'#fff')+rect(0,290,640,110,0,url('werkblad')));

export function kubusArtefact(x,y,z,kleur,id) {
  const patroon = materiaalIds.includes(id)?url('mat-'+id):kleur;
  // De materiaalafwerking blijft volledig binnen het meetbare vierkante voorvlak.
  return `<g data-dichtheid-kubus data-materiaal="${materiaalIds.includes(id)?id:''}">
    ${rect(x,y,z,z,Math.min(1.6,z*.06),patroon,'#4e5962',1)}
    ${rect(x+.45,y+.45,z-.9,z-.9,Math.min(1.4,z*.05),url('kubusrand'))}
    ${p(`M${n(x+1.8)} ${n(y+z-2)} V${n(y+2)} H${n(x+z-2)}`,'none','#fff',.64)}
  </g>`;
}

function klink(x,y,r=5) {
  return c(x,y,r,url('metaal'),'#495462',1)+p(`M${n(x-r*.43)} ${n(y+r*.4)}l${n(r*.8)} ${n(-r*.8)}`,'none','#54616b',.8);
}
function ketting(ax,ay,bx,by){
  const lengte=Math.hypot(ax-bx,ay-by),hoek=Math.atan2(bx-ax,by-ay)*-180/Math.PI;
  let s=p(`M${n(ax)} ${n(ay)}L${n(bx)} ${n(by)}`,'none','#586671',1.45);
  // Eén ketting volgt precies de ophanging; het aantal schakels zegt niets over massa.
  for(let t=7,i=0;t<lengte-3;t+=8,i++){
    const a=t/lengte,x=n(ax+a*(bx-ax)),y=n(ay+a*(by-ay));
    s+=`<ellipse cx="${x}" cy="${y}" rx="${i%2?1.9:2.55}" ry="4.25" transform="rotate(${n(hoek)} ${x} ${y})" fill="none" stroke="${i%2?'#8a959a':'#73808c'}" stroke-width="1.15"/>`;
  }
  return s;
}
export function balansBeeld(cx,cy,pl,pr,hoek) {
  return e(cx,375,117,13,url('schaduw'))+rect(cx-79,364,158,11,4,'#544235')
    + rect(cx-90,352,180,22,6,url('voet'),'#5f493e',1.5)
    + p(`M${cx-85} 356H${cx+83}`,'none','#d2a27d',1.6)
    + rect(cx-46,344,92,16,5,url('metaal'),staal,1.3)
    + p(`M${cx-27} 344L${cx-20} 318H${cx+20}L${cx+27} 344Z`,url('metaal'),staal,1.35)
    + p(`M${cx-13} 318L${cx-8} ${cy-12}H${cx+8}L${cx+13} 318Z`,url('metaal'),staal,1.5)
    + rect(cx-4,cy-22,8,11,3,url('metaal'),staal,.8)+c(cx,cy-26,8,url('metaal'),staal,1.25)
    + `<g transform="rotate(${hoek} ${cx} ${cy})" data-dichtheid-balk>${rect(cx-200,cy-5,400,10,5,url('schaal'),'#4b596a',1.4)}${p(`M${cx-196} ${cy-3} H${cx+196}`,'none','#d8e0e5',1.1)}</g>`
    + klink(pl.x,pl.y,6)+klink(pr.x,pr.y,6)+rect(cx-13,cy-13,26,26,6,url('metaal'),staal,1.2)+klink(cx,cy,6);
}
export function schaalBeeld(x,hoog,y) {
  const l=n(x-75),r=n(x+75),b=n(y+11),yy=n(y);
  return ketting(x,hoog,x-60,y)+ketting(x,hoog,x+60,y)
    + p(`M${l} ${yy}Q${n(x-64)} ${n(y+24)} ${n(x)} ${n(y+21)}Q${n(x+63)} ${n(y+24)} ${r} ${yy}Z`,url('schaal'),staal,1.4)
    + e(x,y,75,7,url('schaalbinnen'),'#677681',1.5)
    + p(`M${n(x-67)} ${n(y+2)}Q${n(x)} ${n(y+14)} ${n(x+67)} ${n(y+2)} M${n(x-55)} ${b}Q${n(x)} ${n(y+20)} ${n(x+50)} ${b}`,'none','#eef3f6',1.25);
}
export function digitaleWeegschaal(){
  return e(320,358,203,14,url('schaduw'))
    + p('M150 306H490L502 344Q502 356 490 360H150Q138 356 138 344Z',url('schaal'),'#4d606e',1.6)
    + rect(130,286,380,15,6,url('metaal'),'#516573',1.5)+p('M139 289H501','none','#f8fbfc',1.25)
    + rect(246,308,148,45,7,'#35424a','#838f96')+rect(250,312,140,38,5,'#142d31')
    + rect(417,320,26,17,5,'#aebac0','#6c8088')+rect(454,320,26,17,5,'#aebac0','#6c8088');
}

export function doosjeBeeld(x,y,z) {
  return rect(x,y,z,z,3,'#f8fbfc','#6a7f8e',2.2)+rect(x+5,y+5,z-10,z-10,2,'#fff','#e0e8ed',1.4);
}
export function tankAchter({L,R,T,O},rond=false) {
  if(rond)return e((L+R)/2,O+10,(R-L)/2+16,12,url('schaduw'))
    + p(`M${L} ${T}V${O-5}Q${L+2} ${O+11} ${(L+R)/2} ${O+9}Q${R-2} ${O+11} ${R} ${O-5}V${T}Z`,url('glas'),glas,1.5)
    + e((L+R)/2,T,(R-L)/2,11,url('glas'),glas,1.5);
  return e((L+R)/2,O+9,(R-L)/2+24,12,url('schaduw'))
    + p(`M${L} ${T}L${L+18} ${T-13}H${R-18}L${R} ${T}V${O}H${L}Z`,url('glas'),glas,2)
    + p(`M${L+18} ${T-13}V${O-14}H${R-18}V${T-13}`,'none','#adbdc5',1.25);
}
export function tankVoor({L,R,T,O},rond=false) {
  if(rond)return p(`M${L} ${T}V${O-5}Q${L+2} ${O+11} ${(L+R)/2} ${O+9}Q${R-2} ${O+11} ${R} ${O-5}V${T}`,'none','#628ea0',2)
    + p(`M${L+4} ${T+12}V${O-9} M${R-4} ${T+12}V${O-9} M${L+6} ${O-5}Q${(L+R)/2} ${O+12} ${R-6} ${O-5} M${L+1} ${T}Q${(L+R)/2} ${T+19} ${R-1} ${T}`,'none','#f8fdff',1.9);
  return p(`M${L} ${T}H${R}V${O}H${L}Z`,'none','#618ca0',2.15)
    + p(`M${L+5} ${T+5}H${R-5} M${L+5} ${T+8}V${O-5}H${R-5}V${T+8}`,'none','#fcffff',2.35)
    + p(`M${L+7} ${O-5}L${L+19} ${O-15}H${R-19}L${R-7} ${O-5}`,'none','#80aabb',1.4);
}
export function watervulling({L,R,O,opp}) {
  return rect(L+2,opp,R-L-4,O-opp-2,0,url('water'));
}
export function waterspiegel({L,R,opp}) {
  return p(`M${L+2} ${opp}L${L+18} ${opp-11}H${R-18}L${R-2} ${opp}Z`,'#e6f4fb','#9fc3d5',1)
    + p(`M${L+2} ${opp-2}Q${L+7} ${opp+2} ${L+18} ${opp+2}H${R-18}Q${R-7} ${opp+2} ${R-2} ${opp-2}`,'none','#50839b',1.6);
}

export function vloeistofLaag(x,y,w,h,kleur){
  if(h<=.1)return '';
  return rect(x,y,w,h,Math.min(h*.2,5),kleur)
    + rect(x,y,w,h,Math.min(h*.2,5),url('glas'))
    + p(`M${n(x+1)} ${n(y+1)}Q${n(x+w/2)} ${n(y+9)} ${n(x+w-1)} ${n(y+1)}`,'none','#f2fbff',1.1);
}

export function torenObject(id,x,y){
  let s='';
  if(id==='moer'){
    const punten=[0,60,120,180,240,300].map(a=>[n(x+11*Math.cos(a*Math.PI/180)),n(y+11*Math.sin(a*Math.PI/180))]);
    s=p('M'+punten.map(v=>v.join(' ')).join('L')+'Z',url('metaal'),'#4f5c69',1.35)
      + c(x,y,5.1,'#4d5663','#eef2f3',.75)+c(x,y,3,'#73808c','#2d4352',.8)
      + p(`M${n(x-5)} ${n(y-6)}L${n(x+3)} ${n(y-8)}`,'none','#f3f6f7',1.1);
  } else if(id==='kurk') {
    s=rect(x-9,y-7,18,14,2,url('mat-kurk'),'#80583d',.9)+e(x,y-6,9,3,'#c8a47f','#997554',.7)
      + p(`M${n(x-6)} ${n(y-1)}l2 1m5 1l2-1`,'none','#836342',.8);
  } else if(id==='pingpongbal') {
    s=c(x,y,10,url('pingpong'),'#9c8b68',.9)+p(`M ${n(x-9)} ${n(y+2)}Q ${n(x)} ${n(y+5)} ${n(x+9)} ${n(y+2)}`,'none','#eadcba',.75);
  } else if(id==='flessendop') {
    s=rect(x-10,y-4,20,10,2,url('dop'),'#274e73',.9)
      + e(x,y-4,10,4,'#529ee2','#2a5890',.85)
      + p(`M ${n(x-8)} ${n(y)}v4m3-4v4m3-4v4m3-4v4m3-4v4m3-4v4`,'none','#b8daf2',.7);
  } else if(id==='tomaat') {
    s=e(x,y+1,9.5,8.4,url('tomaat'),'#9b3429',.85)
      + p(`M ${n(x)} ${n(y-6)}l-6-2 4 4-2 2 4-2 3 2-1-3 5-2-5 0 0-5z`,'#51803d','#405c34',.55);
  } else if(id==='dobbelsteen') {
    s=rect(x-8,y-7,16,16,2,'#efe7dc','#786d67',1)
      + p(`M ${n(x-8)} ${n(y-7)}l4-3h14l-2 3z`,'#fffcf4','#9d8c85',.75)
      + p(`M ${n(x+8)} ${n(y-7)}l2-3v15l-2 4z`,'#baa899','#927e77',.75)
      + c(x-4,y-3,1.15,'#413437')+c(x,y+1,1.15,'#413437')+c(x+4,y+5,1.15,'#413437');
  } else if(id==='popcornkorrel') {
    s=p(`M ${n(x-8)} ${n(y-5)}q5-6 13-1 5 4 0 9l-7 6q-8-4-6-14z`,url('mais'),'#a06832',.88)
      + p(`M ${n(x-1)} ${n(y+3)}l-1 5 4-2z`,'#fce5a3','#b6813c',.48);
  } else if(id==='bout') {
    s=`<g transform="rotate(-16 ${n(x)} ${n(y)})">${rect(x-5,y-3,15,7,1,url('metaal'),'#5a6674',.9)}
      ${p(`M ${n(x-10)} ${n(y-5)}l2-2 5 2v10l-5 2-2-2z`,url('metaal'),'#5a6674',.9)}
      ${p(`M ${n(x)} ${n(y-3)}l-2 7m5-7l-2 7m5-7l-2 7m5-7l-2 7`,'none','#566570',.77)}</g>`;
  } else if(id==='druif') {
    s=e(x,y,8.7,9.3,url('druif'),'#4d3e64',1.05)+e(x-3,y-3,2.4,1.1,'#c5b7df')
      + p(`M${n(x+2)} ${n(y-8)}l2-2`,'none','#5d6a35',1.2);
  } else {
    s=c(x,y,9,url('kraal'),'#456079',1.1)+e(x,y-1,2.5,4,'#244353','#d5e0e9',.86);
  }
  return `<g data-dichtheid-object="${id}">${s}</g>`;
}
