/* Waterlab: visuele lagen zonder meetwaarden of warmteberekening te wijzigen. */
const glasrand = '#5c7889', wit = '#fff';
const p = (d, f='none', s='none', w=1) => `<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const e = (x,y,rx,ry,f,s='none',w=1) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
const r = (x,y,w,h,rx,f,s='none',sw=1) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}" stroke="${s}" stroke-width="${sw}"/>`;
const kleurstops = k => k.map(([q,c,o=1])=>`<stop offset="${q}" stop-color="${c}" stop-opacity="${o}"/>`).join('');
const g = (id,k,x2='100%',y2='0%') => `<linearGradient id="${id}" x1="0%" y1="0%" x2="${x2}" y2="${y2}">${kleurstops(k)}</linearGradient>`;
const rad = (id,k,cx='.31',cy='.22',radius='.75') => `<radialGradient id="${id}" cx="${cx}" cy="${cy}" r="${radius}">${kleurstops(k)}</radialGradient>`;
export const glasDef = g('water-glas',[[0,'#95b3c2',.4],[.035,'#fafefe',.94],[.068,'#a9c2ce',.35],[.14,'#f8fcff',.50],[.29,'#edf5f8',.22],[.80,'#fdfefe',.36],[.925,'#c0d0d7',.36],[.967,'#fff',.9],[1,'#7899ae',.48]])
 + g('water-rand',[[0,'#a2bcc9',.85],[.16,'#fdfefe',.85],[.54,'#ecf5f9',.45],[.78,'#f5faff',.82],[1,'#9fb5c3',.9]])
 + g('water-vulling',[[0,'#80aabf',.68],[.07,'#b3d2e0',.63],[.18,'#e6f4f9',.72],[.48,'#bddde9',.8],[.84,'#d7eaf0',.76],[1,'#739aaf',.65]])
 + g('water-meniscus',[[0,'#ddf2f8',.75],[.40,'#f3fcff',.64],[1,'#89b4c9',.53]],'0%','100%')
 + rad('water-dampbel',[[0,'#fff',.83],[.27,'#f5fdff',.27],[.70,'#e2f4fb',.13],[.90,'#6398b3',.44],[1,'#d2e8f4',.83]])
 + rad('water-nevel',[[0,'#eef5f9',.88],[.40,'#f6fbfd',.75],[.71,'#e2edf2',.26],[1,'#d7e8ee',0]],'.48','.48','.5')
 + g('water-frame',[[0,'#39444b'],[.16,'#b5babc'],[.31,'#798488'],[.58,'#555d62'],[1,'#313b44']])
 + g('water-gaas',[[0,'#dde0df'],[.65,'#8e9ba3'],[1,'#5b6b75']],'.1','100%')
 + rad('water-tafelschaduw',[[0,'#626b70',.30],[.68,'#6f7a82',.13],[1,'#8f999f',0]],'.5','.5','.5')
 + `<clipPath id="water-gaasclip"><path d="M108 278 H323 L342 302 H90 Z"/></clipPath>`;
export const ijsDef = g('ijsg',[[0,'#edfbff',.69],[.35,'#cce2eb',.63],[.64,'#94c1d2',.72],[1,'#c8dfe8',.84]],'100%','100%')
 + g('water-ijszij',[[0,'#a4c7d7',.74],[.45,'#6e9dae',.65],[1,'#bbd9e3',.68]],'65%','100%')
 + rad('water-ijskern',[[0,'#fff',.79],[.5,'#eefaff',.38],[1,'#d1e8f6',0]],'.49','.51','.5');
export const thermoDefs = g('water-th',[[0,'#7998a8',.64],[.13,'#c4d7de',.85],[.22,'#fff',.98],[.46,'#eff7fa',.65],[.74,'#ddeaf0',.69],[.93,'#fafefe',.94],[1,'#577687',.71]])
 + g('water-kol',[[0,'#82191d'],[.19,'#b42325'],[.38,'#f46761'],[.59,'#df3435'],[1,'#962426']])
 + rad('water-reservoir',[[0,'#ffb0a8'],[.27,'#e94d45'],[.68,'#bf222a'],[1,'#85191d']])
 + g('water-kaart',[[0,'#fcfdfe'],[.76,'#eef5f7'],[1,'#dbe6ea']])
 + g('water-sonde',[[0,'#526776'],[.31,'#eeeef0'],[.63,'#adb8c0'],[1,'#617381']]);

export function bekerAchter({x0,x1,top,bodem}) {
  const x = (x0+x1)/2, m = top-15;
  return p(`M${x0-18} ${m+7} Q${x0-10} ${m-4} ${x0+2} ${m-3} V${m} H${x1} L${x1-3} ${m+11} V${bodem-6} Q${x1-4} ${bodem+7} ${x1-20} ${bodem+7} H${x0+20} Q${x0+4} ${bodem+7} ${x0+3} ${bodem-6} V${m+21} Q${x0+2} ${m+14} ${x0-18} ${m+7} Z`,'url(#water-glas)',glasrand,1.55)
    + p(`M${x0-18} ${m+7} C${x0-1} ${m-15} ${x1+21} ${m-16} ${x1+1} ${m+1} C${x1-13} ${m+16} ${x0-1} ${m+14} ${x0-18} ${m+7}Z`,'url(#water-rand)','#7d98a7',1.45)
    + p(`M${x0-6} ${m+4} C${x0+30} ${m-8} ${x1-25} ${m-11} ${x1-7} ${m-3}`,'none',wit,2.1)
    + p(`M${x0+26} ${bodem-4} Q${x} ${bodem-11} ${x1-21} ${bodem-3}`,'none','#a0bdca',1.1);
}

export function bekerVoor({x0,x1,top,bodem}) {
  const x = (x0+x1)/2, m = top-15;
  return p(`M${x0-17} ${m+7} Q${x0+26} ${m+24} ${x1-4} ${m+5} M${x0-8} ${m+10} Q${x0+4} ${m+14} ${x0+3} ${m+24}`,'none','#6d8392',1.1)
    + p(`M${x0-16} ${m+6} Q${x} ${m+19} ${x1-4} ${m+4} M${x0+9} ${m+26}V${bodem-16} M${x1-9} ${m+19}V${bodem-10}`,'none',wit,2)
    + p(`M${x0+5} ${bodem-2} Q${x} ${bodem+13} ${x1-5} ${bodem-2} M${x0+22} ${bodem} Q${x} ${bodem+6} ${x1-24} ${bodem-1}`,'none',wit,1.9)
    + p(`M${x0+19} ${bodem+5} Q${x} ${bodem+11} ${x1-16} ${bodem+3}`,'none','#8fabba',1.3);
}

export function waterSpiegel({x0,x1,bodem},y,golf,t) {
  const m = (x0+x1)/2;
  const punten = Array.from({length:28},(_,i)=>{
    const x = x0+6+(x1-x0-12)*i/27;
    return `L${x.toFixed(1)} ${(y+3+Math.sin(x/11+t)*golf).toFixed(1)}`;
  }).join(' ');
  return `<g clip-path="url(#glasclip)" data-waterbeeld="meniscus">${r(x0,y,x1-x0,Math.max(0,bodem-y),0,'url(#water-vulling)')}
    ${e(m,y,(x1-x0)/2-2,7,'url(#water-meniscus)','#8eb1bf',.8)}
    ${p(`M${x0+2} ${y-4} Q${x0+4} ${y+2} ${x0+6} ${y+3} ${punten}Q${x1-3} ${y+1} ${x1-2} ${y-4}`,'none','#638da1',1)}
    ${p(`M${x0+14} ${y-1} Q${m} ${y-11} ${x1-18} ${y-1}`,'none','#f8fdff',1.2)}</g>`;
}

export function driepootBeeld() {
  const poten = 'M126 299L101 452 M303 299L327 452 M182 296L168 432';
  return `<g data-waterbeeld="driepoot">
  ${e(215,461,154,10,'url(#water-tafelschaduw)')}
  ${p(poten,'none','#39454f',11)}
  ${p(poten,'none','url(#water-frame)',8)}
  ${p('M124 301L99 449 M301 300L325 449 M180 297L166 428','none','#c2c8c8',1.25)}
  ${p('M93 453L108 455 M321 454L335 452 M163 432H174','none','#37414a',6)}
  ${p('M108 278H323L342 302H90Z','url(#water-gaas)','#47535c',1.4)}
  <g clip-path="url(#water-gaasclip)">${Array.from({length:40},(_,i)=>p(`M${90+i*6.4} 278l${(i-18)*.9} 24`,'none','#53636c',.85)).join('')}
  ${Array.from({length:8},(_,i)=>p(`M90 ${279+i*3.1}H342`,'none',i%2?'#e1e5e5':'#687476',.9)).join('')}</g>
  ${p('M90 302H342L337 305H95Z','#5a6770','#465259',1)}
  ${p('M94 302H337','none','#d5d9d9',1)}</g>`;
}

export function ijsblok({x,y,z,variant=0}) {
  const u = x-z/2, s = z/32, breuk = variant%2 ? 'M9 10L15 17 11 22 17 24' : 'M11 10L20 16 15 21 22 24';
  return `<g transform="translate(${u.toFixed(2)} ${y.toFixed(2)}) scale(${s.toFixed(3)})" data-waterbeeld="ijs">
    ${p('M1 7Q5 3 8 1L27 2 31 7 31 24Q30 28 25 31L7 29Q3 28 2 25Z','url(#ijsg)','#729eaf',.85)}
    ${p('M1 7L8 1 27 2 31 7 23 10 5 9Z','#eefbff','#a3c4d1',.66)}
    ${p('M23 10L31 7 31 24 25 31 23 27Z','url(#water-ijszij)','#80aabb',.75)}
    ${e(13,17,10,9,'url(#water-ijskern)')}
    ${p(breuk,'none','#e5f7fb',1.13)}
    ${p('M5 10L6 23Q6 26 10 26L21 28 M8 4L24 5','none','#fff',1.12)}
    ${e(8+variant%4,19,1.15,.85,'#f6fdff','#9cbfcc',.4)}
    ${e(17,14+variant%4,.65,1.15,'#f1ffff','#9cbfcc',.4)}
    ${e(18+variant%3,23,1,.6,'#effaff','#97bbc9',.35)}
  </g>`;
}

export function belBeeld(x,y,radius,lucht=false) {
  const b = Math.max(.3,radius);
  return e(x,y,b,b,'url(#water-dampbel)',lucht?'#739baa':'#638fa6',lucht?.54:.82)
    + (b>2.9?e(x-b*.33,y-b*.38,b*.28,b*.11,'#f8feff'):'');
}

export function nevelBeeld({x,y,r:maat,t}) {
  // Subtiele optische nevel: druppeltjes pas boven de rand; het gas zelf tekenen we niet.
  const a = Math.min(1,t*2)*(1-t/2.6)*.57;
  if (a<=0) return '';
  const f = n => n.toFixed(1);
  return `<g data-waterbeeld="condensnevel" opacity="${a.toFixed(2)}" aria-hidden="true">
    ${e(f(x),f(y),f(maat*.53),f(maat*1.14),'url(#water-nevel)')}
    ${e(f(x+Math.sin(t*5)*maat*.43),f(y-maat*.45),f(maat*.46),f(maat*.92),'url(#water-nevel)')}
    ${e(f(x-maat*.22),f(y-maat*.21),'.7','.55','#fcffff')}
  </g>`;
}

export function thermometerHuls(x,top,bol,breed,radius,{schaalkaart=false}={}) {
  const y = bol+(radius===9?4:14);
  return (schaalkaart?r(x+12,top-11,88,bol-top+10,7,'url(#water-kaart)','#bfd3df'):'')
    + r(x-breed/2,top,breed,bol-top,breed/2,'url(#water-th)',glasrand,1.45)
    + e(x,y,radius+1,radius+1,'url(#water-th)',glasrand,1.45)
    + p(`M${x-breed*.28} ${top+7}V${bol-11}`,'none','#fff',1.65)
    + p(`M${x+breed*.26} ${top+9}V${bol-12}`,'none','#c2d6e0',.85);
}

export function rodeKolom(x,kol,bol,breed,radius) {
  const y = bol+(radius===9?4:14);
  return r(x-breed/2,kol.toFixed(1),breed,(y-kol).toFixed(1),breed/2,'url(#water-kol)')
    + e(x,y,radius-2,radius-2,'url(#water-reservoir)','#852a2b',.72)
    + e(x-radius*.28,y-radius*.36,radius*.19,radius*.11,'#ffc4b4');
}
