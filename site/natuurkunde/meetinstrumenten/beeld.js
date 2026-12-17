/* beeld.js – tekeningen van Meetinstrumenten aflezen. Geen DOM. Alle standen komen uit kern.js. */
import {schaal,nl,decimalen,schijnbaar,OOG,ins as instr} from './kern.js';
const INK='#16233b',METAAL='#5c6872',VAK='#c2410c';
const PAL={glas:['#8cb3c5','#e8f8fb','#fff','#bfdce6','#809ba9'],water:['#b8e3f2','#85bfda','#70aed1','#5188a9'],staal:['#5f6b73','#dbe7ed','#fbfcfd','#b4c0c6','#4f5c64'],donker:['#666c70','#3a454c','#303940','#212a31'],hout:['#f6d9a6','#ebc27f','#dcab60'],wit:['#dfe6ec','#fbfdfe','#fff','#e3e9ee'],rood:['#8f241c','#d8473c','#ee7868','#a12a20'],lcd:['#b9d2c4','#dcefe4','#c7dfd1'],geel:['#e3b04b','#f6d177','#d99f35']};
const defs=()=>`<defs>${Object.entries(PAL).map(([n,c])=>`<linearGradient id="mi-${n}" ${['glas','staal','rood','geel'].includes(n)?'x2="1" y2="0"':'x2="0" y2="1"'}>${c.map((k,i)=>`<stop offset="${i/(c.length-1)}" stop-color="${k}"${n==='glas'?` stop-opacity="${[.8,.22,.11,.44,.7][i]}"`:''}/>`).join('')}</linearGradient>`).join('')}<radialGradient id="mi-schaduw"><stop stop-color="#29343c" stop-opacity=".3"/><stop offset="1" stop-color="#29343c" stop-opacity="0"/></radialGradient></defs>`;
const g=n=>`url(#mi-${n})`;
const p=(d,f='none',s=METAAL,w=1.6,x='')=>`<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" ${x}/>`;
const rect=(x,y,w,h,r,f,s='none',sw=1.4,e='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" stroke="${s}" stroke-width="${sw}" ${e}/>`;
const el=(x,y,a,b,f,s='none',w=1.4)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
const txt=(x,y,t,m=16,a='middle',x2='')=>`<text x="${x}" y="${y}" font-size="${m}" text-anchor="${a}" fill="${INK}" ${x2}>${t}</text>`;
const rij=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const r1=x=>Math.round(x*10)/10;
let NR=0;
export function tekening(body,label,vak,rol='img'){
  const pre=`mi${++NR}-`,t=String(label).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vak}" role="${rol}" aria-label="${t}"><g stroke-linejoin="round" stroke-linecap="round">${(defs()+body).replace(/(id="|url\(#)mi-/g,`$1${pre}`)}</g></svg>`;
}

/* ---------- staande schaal: maatcilinder en thermometer ----------
   ppe = pixels per eenheid; nul = y van de laagste waarde. Dezelfde functie tekent het hele instrument en de vergroting. */
function streepjes(s,x,y,o={}){
  const n=Math.round((s.max-s.min)/s.stap),per=Math.round(s.getal/s.stap),half=per%2===0&&per>2?per/2:per===5?0:0;
  return rij(n+1,i=>{const w=s.min+i*s.stap,yy=y(w);if(o.van!==undefined&&(yy<o.van-1||yy>o.tot+1))return '';
    const groot=i%per===0,mid=half&&i%half===0,l=(groot?22:mid?16:11)*(o.k||1);
    return `<path d="M${r1(x)} ${r1(yy)}h${r1(o.links?-l:l)}" stroke="${INK}" stroke-width="${(groot?2:1.2)*(o.k>1?1.3:1)}"/>${groot?txt(x+(o.links?-1:1)*(l+6),yy+(o.m||14)*.35,nl(w),o.m||14,o.links?'end':'start'):''}`;});
}
function kolom(s,w,x,y,br,o){ // glas + vloeistof
  const yw=y(w),b=Math.min(o.k>1?11:5,br*.12);
  if(s.ins==='thermometer'){const m=x+br/2,c=br*.28;
    return rect(x,o.van,br,o.tot-o.van,o.rond?br/2:0,g('glas'),'#7692a1',1.8)+rect(m-c/2,o.van+6,c,o.tot-o.van-6,c/2,'#fff','#b6c6cf',.8)+rect(m-c/2,yw,c,o.tot-yw+2,0,g('rood'));}
  return rect(x,o.van,br,o.tot-o.van,0,g('glas'),'#7692a1',1.8)
    +p(`M${x+1.5} ${yw-b}Q${x+br*.12} ${yw} ${x+br/2} ${yw}Q${x+br*.88} ${yw} ${x+br-1.5} ${yw-b}V${o.tot}H${x+1.5}Z`,g('water'),'none')
    +p(`M${x+1.5} ${yw-b}Q${x+br*.12} ${yw} ${x+br/2} ${yw}Q${x+br*.88} ${yw} ${x+br-1.5} ${yw-b}`,'none','#3f7593',o.k>1?2.4:1.4);
}
function staand(s,w,o){
  const boven=48,onder=s.ins==='thermometer'?350:372,y=v=>onder-(v-s.min)/(s.max-s.min)*(onder-boven);
  const br=s.ins==='thermometer'?26:62,x=s.ins==='thermometer'?84:56;let b='';
  // het hele instrument, links
  if(s.ins==='thermometer'){b+=el(x+13,398,40,6,g('schaduw'))+kolom(s,w,x,y,br,{van:26,tot:onder+14,rond:true})+el(x+13,onder+24,19,19,g('rood'),'#7d5364',1.6)+el(x+7,onder+18,5,4,'#fff','none');}
  else b+=el(x+br/2,402,70,8,g('schaduw'))+p(`M${x-22} 398L${x-4} 380H${x+br+4}L${x+br+22} 398V404H${x-22}Z`,g('staal'),METAAL)+rect(x,onder,br,10,0,g('glas'),'#7692a1')+kolom(s,w,x,y,br,{van:22,tot:onder})+el(x+br/2,22,br/2,5,g('glas'),'#7692a1',1.6);
  b+=streepjes(s,x+br,y,{m:13})+txt(x+br/2,12,s.eenheid,14);
  if(o.kaal)return b;
  // de vergroting, rechts
  const per=Math.round(s.getal/s.stap),zicht=Math.min(per*2.5,per<=5?13:18)*s.stap,h=330,ppe=h/zicht;
  const naarRand=s.getal*.35;let mid=w;if(o.tussen)mid=(o.tussen[0]+o.tussen[1])/2;
  mid=Math.max(s.min+zicht/2-naarRand,Math.min(s.max-zicht/2+naarRand,mid));
  const Y=v=>205-(v-mid)*ppe,X=s.ins==='thermometer'?330:310,B=s.ins==='thermometer'?58:130;
  const y1=y(Math.min(s.max,mid+zicht/2)),y2=y(Math.max(s.min,mid-zicht/2));
  b+=rect(x-8,y1-3,br+(s.ins==='thermometer'?70:74),y2-y1+6,8,'none',VAK,2,'stroke-dasharray="6 5"')+p(`M${x+br+66} ${y1-3}L272 36M${x+br+66} ${y2+3}L272 374`,'none',VAK,1.2,'stroke-dasharray="4 5" opacity=".6"');
  const laagste=Math.min(374,Y(s.min)),hoogste=Math.max(36,Y(s.max)-18);
  b+=`<clipPath id="mi-klem"><rect x="272" y="36" width="350" height="338" rx="14"/></clipPath>`+rect(272,36,350,338,14,'#fbfdfe',VAK,2)
    +`<g clip-path="url(#mi-klem)">${kolom(s,w,X,Y,B,{van:hoogste,tot:laagste,k:2})}${streepjes(s,X+B,Y,{van:40,tot:370,k:1.9,m:26})}`;
  const R=X+B;
  if(o.tussen){const [a,c]=o.tussen;b+=p(`M${R+136} ${Y(a)}V${Y(c)}M${R+128} ${Y(a)}h16M${R+128} ${Y(c)}h16`,'none',VAK,3)+`<text x="${R+148}" y="${(Y(a)+Y(c))/2+7}" font-size="20" font-weight="700" fill="${VAK}">${nl(c-a)}</text>`;
    if(o.tel)b+=rij(per,i=>`<text x="${R+102}" y="${Y(a+(i+.5)*s.stap)+6}" font-size="17" font-weight="700" fill="${VAK}">${i+1}</text>`);}
  if(o.pijl)b+=p(`M${X-6} ${Y(w)}H${R}`,'none',VAK,2.5,'stroke-dasharray="7 5"')+p(`M${R+104} ${Y(w)}H${R+50}m11-8-11 8 11 8`,'none',VAK,3.5);
  return b+'</g>';
}

/* ---------- wijzerplaten ---------- */
function wijzer(s,w,o){
  const sw=s.ins==='stopwatch',cx=320,cy=sw?222:206,R=sw?170:158,n=Math.round((s.max-s.min)/s.stap),per=Math.round(s.getal/s.stap);
  const hoek=v=>(v-s.min)/(s.max-s.min)*Math.PI*2,P=(a,r)=>[r1(cx+Math.sin(a)*r),r1(cy-Math.cos(a)*r)];
  let b=sw?el(cx,408,150,9,g('schaduw'))+rect(cx-16,18,32,30,5,g('staal'),METAAL)+p('M448 82l20-20 16 16-20 20Z',g('staal'),METAAL)+el(cx,cy,R+12,R+12,g('staal'),METAAL,2)
    :el(cx,410,230,10,g('schaduw'))+rect(170,366,300,38,12,g('staal'),METAAL)+rect(130,14,380,366,34,g('wit'),METAAL,2);
  b+=el(cx,cy,R,R,'#fffdf8','#8e9da8',1.6);
  b+=rij(n,i=>{const a=hoek(s.min+i*s.stap),gr=i%per===0,half=!gr&&per===10&&i%5===0,[x1,y1]=P(a,R-6),[x2,y2]=P(a,R-(gr?30:half?24:17)),[x3,y3]=P(a,R-48);
    return `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${INK}" stroke-width="${gr?3:1.5}"/>${gr?txt(x3,y3+7,nl(i===0&&!sw?0:s.min+i*s.stap),sw?19:20,'middle','font-weight="700"'):''}`;});
  const a=hoek(w),[x1,y1]=P(a,R-12),[x0,y0]=P(a+Math.PI,26);
  b+=txt(cx,cy+(sw?62:58),s.eenheid,20);
  return b+p(`M${x0} ${y0}L${x1} ${y1}`,'none','#b3261e',4.5)+el(cx,cy,10,10,g('donker'),INK);
}

/* ---------- liniaal met potlood ---------- */
export function liniaal({begin=0,lengte=5,waarde,label='',lijnen=true}={}){
  if(waarde!==undefined)lengte=waarde-begin;
  const s=schaal('liniaal'),x0=40,c=69,X=v=>x0+v*c,a=X(begin),e=X(begin+lengte);let b=el(320,300,290,10,g('schaduw'));
  const punt=Math.min(44,(e-a)*.4);
  b+=p(`M${a} 92H${e-punt}V136H${a}Z`,g('geel'),'#8a6a1b',1.6)+p(`M${a} 106H${e-punt}M${a} 122H${e-punt}`,'none','#b98a2c',1.2)+rect(a,92,16,44,3,'#d98a94','#8c4a54')+rect(a+16,92,9,44,0,g('staal'),METAAL)+p(`M${e-punt} 92L${e} 114L${e-punt} 136Z`,g('hout'),'#8a6a1b',1.6)+p(`M${e-punt*.32} ${114-22*.32}L${e} 114L${e-punt*.32} ${114+22*.32}Z`,'#2b2f36','#2b2f36',1);
  if(lijnen)b+=p(`M${a} 140V168M${e} 120V168`,'none',VAK,1.6,'stroke-dasharray="5 4"');
  b+=rect(14,168,612,112,7,g('hout'),'#8a6230',2);
  b+=rij(81,i=>{const v=i/10,gr=i%10===0,h=!gr&&i%5===0;return `<path d="M${r1(X(v))} 169v${gr?40:h?30:20}" stroke="${INK}" stroke-width="${gr?2.2:h?1.7:1.1}"/>${gr?txt(X(v),238,i/10,23,'middle','font-weight="700"'):''}`;})+txt(612,268,'cm',18,'end');
  return tekening(b,label||`Liniaal met een potlood erboven. Het potlood begint ${begin?'niet bij nul':'bij nul'}.`,'0 60 640 260');
}

/* ---------- digitale instrumenten ---------- */
const LCD=(x,y,w,h,t,m,e)=>rect(x,y,w,h,8,g('lcd'),'#4d665a',2)+`<text x="${x+w-(e?58:18)}" y="${y+h/2+m*.35}" text-anchor="end" font-size="${m}" font-weight="700" fill="#1a2b25" style="font-family:'Share Tech Mono',monospace">${t}</text>`+(e?txt(x+w-14,y+h/2+m*.35,e,24,'end'):'');
function digitaalBody(id,t){
  if(id==='stopwatch')return el(320,380,170,11,g('schaduw'))+p('M250 90V60h44v30m52 0V60h44v30',g('rood'),'#7d231c',2)+rect(160,86,320,276,60,g('donker'),'#20282d',2.4)+rect(182,108,276,232,44,g('staal'),METAAL)+LCD(202,146,236,96,t,56)+txt(320,276,'min : s',20)+el(258,312,15,10,g('donker'),'#20282d')+el(382,312,15,10,g('donker'),'#20282d');
  if(id==='thermometer')return el(320,372,200,10,g('schaduw'))+rect(120,116,300,190,28,g('wit'),METAAL,2.2)+LCD(146,146,248,98,t,62,'°C')+rect(240,262,60,24,12,g('donker'),'#20282d')+rect(420,196,130,16,0,g('staal'),METAAL)+p('M550 196h34l14 8-14 8h-34Z',g('staal'),METAAL);
  return el(320,382,240,12,g('schaduw'))+rect(150,120,340,26,10,g('staal'),METAAL,2)+p('M120 160H520L548 354Q549 368 534 368H106Q91 368 92 354Z',g('wit'),METAAL,2.2)+p('M180 146h280l10 14H170Z',g('donker'),'#20282d')+LCD(186,196,268,92,t,60,'g')+rect(190,312,90,32,9,g('donker'),'#20282d')+`<text x="235" y="334" text-anchor="middle" font-size="17" font-weight="700" fill="#fff">TARE</text>`+rect(360,312,90,32,9,g('donker'),'#20282d')+`<text x="405" y="334" text-anchor="middle" font-size="17" font-weight="700" fill="#fff">AAN</text>`;
}
export const digitaal=(id,scherm)=>tekening(digitaalBody(id,scherm),`Digitale ${id}. Op het scherm staat ${scherm}.`,({stopwatch:'130 50 380 350',thermometer:'100 70 500 320',weegschaal:'70 100 500 300'})[id]);

/* ---------- aflezen op een schaal ---------- */
export function schaalBeeld(id,waarde,o={}){
  const s=schaal(id),naam=o.label||`${s.naam} met een schaal van ${nl(s.min)} tot ${nl(s.max)} ${s.eenheid}.`;
  if(s.ins==='liniaal')return liniaal({waarde,label:naam});
  return s.ins==='stopwatch'||s.ins==='weegschaal'?tekening(wijzer(s,waarde,o),naam,s.ins==='stopwatch'?'110 6 420 414':'110 4 420 418'):tekening(staand(s,waarde,o),naam,'20 0 612 412');
}
/* voor keuzekaarten en uitleg: het instrument zonder vergroting */
export function instrument(id,label=''){
  const naam=label||instr(id).naam;
  if(id==='liniaal')return liniaal({begin:0,lengte:5.4,label:naam,lijnen:false});
  if(id==='stopwatch')return tekening(wijzer(schaal('stopwatch'),18,{}),naam,'110 6 420 414');
  if(id==='weegschaal')return digitaal2('weegschaal','248',naam);
  const s=schaal(id==='thermometer'?'buiten':'mc100');return tekening(staand(s,id==='thermometer'?22:46,{kaal:true}),naam,'0 0 190 412');
}
const digitaal2=(id,t,naam)=>tekening(digitaalBody(id,t),naam,'60 100 520 300');
/* hetzelfde meetresultaat op een analoog en een digitaal instrument */
export const PAREN={weegschaal:{schaal:'keuken',max:490},stopwatch:{schaal:'stopwatch',max:59},thermometer:{schaal:'buiten',max:40}};
export function paar(id='weegschaal',w=240){
  const s=schaal(PAREN[id].schaal),scherm=id==='stopwatch'?`00:${String(w).padStart(2,'0')},0`:id==='thermometer'?nl(w,1):nl(w);
  const links=id==='thermometer'?`<g transform="translate(110 22) scale(.86)">${staand(s,w,{kaal:true})}</g>`:`<g transform="translate(-60 30) scale(.82)">${wijzer(s,w,{})}</g>`;
  return tekening(`${links}<g transform="translate(${id==='thermometer'?290:300} 62) scale(.68)">${digitaalBody(id,scherm)}</g>${txt(202,398,'analoog',24,'middle','font-weight="700"')}${txt(518,398,'digitaal',24,'middle','font-weight="700"')}`,`Links een ${id} met een schaal (analoog). Rechts een ${id} met cijfers (digitaal). Beide wijzen dezelfde waarde aan.`,'30 20 680 392');
}

/* ---------- ooghoogte ---------- */
export function oog({hoogte=0,lijn=false,label=''}={}){
  const cx=180,R=OOG.straal*1.9,k=1.9,wand=cx+R,yw=210,ye=yw-hoogte*OOG.opslag,xe=wand+OOG.afstandOog*1.35; // schematisch
  const schuif=(yw-ye)*(R/(xe-cx)),ys=yw-schuif,stap=13;
  let b=el(cx,398,130,10,g('schaduw'))+p(`M${cx-R-28} 396L${cx-R-4} 374H${wand+4}L${wand+28} 396V402H${cx-R-28}Z`,g('staal'),METAAL)+rect(cx-R,20,R*2,354,0,g('glas'),'#7692a1',2)
    +p(`M${cx-R+2} ${yw-14}Q${cx-R+14} ${yw} ${cx} ${yw}Q${wand-14} ${yw} ${wand-2} ${yw-14}V374H${cx-R+2}Z`,g('water'),'none')+p(`M${cx-R+2} ${yw-14}Q${cx-R+14} ${yw} ${cx} ${yw}Q${wand-14} ${yw} ${wand-2} ${yw-14}`,'none','#3f7593',2.4);
  b+=rij(23,i=>{const y=yw+(i-11)*stap,v=50-(i-11),gr=v%5===0;return `<path d="M${wand} ${y}h${gr?-26:-15}" stroke="${INK}" stroke-width="${gr?2.2:1.3}"/>${gr?txt(wand-32,y+6,v,17,'end','font-weight="700"'):''}`;});
  if(lijn){b+=p(`M${xe-26} ${ye+(yw-ye)*26/(xe-cx)}L${cx} ${yw}`,'none',VAK,3)+el(cx,yw,5,5,VAK)+el(wand,ys,7,7,'#fff',VAK,3);
    const v=50+schuif/stap;b+=rect(wand+16,ys+(hoogte<0?-58:20),150,38,8,'#fff',VAK,2)+`<text x="${wand+91}" y="${ys+(hoogte<0?-58:20)+26}" text-anchor="middle" font-size="19" font-weight="700" fill="${VAK}">leest ${Math.abs(hoogte)<.02?'50':nl(Math.round(v*10)/10)} mL</text>`;}
  // oog, van opzij
  b+=`<g transform="translate(${xe} ${ye}) rotate(${r1(-Math.atan2(yw-ye,xe-cx)*180/Math.PI)})">${p('M34-30Q-6-30-24 0Q-6 30 34 30','#fff',INK,3)}${p('M34-30Q-6-30-24 0Q-6 30 34 30Z','#fff',INK,3)}${el(-8,0,8,15,'#4a7fa8',INK,2)}${el(-12,0,4,8,INK)}${p('M36-40Q0-44-26-16M-28-14l-12-6M-18-26l-10-9','none',INK,3)}</g>`;
  return tekening(b,label||`Iemand kijkt ${hoogte>.1?'van boven':hoogte<-.1?'van onder':'op ooghoogte'} naar de waterspiegel in een maatcilinder.`,'60 6 560 408');
}

/* ---------- grootheid = meetwaarde eenheid ---------- */
export function meting(delen,namen=false){
  const x=[140,370,515],k=['#1d4fd8','#17703f',VAK],n=['grootheid','meetwaarde','eenheid'],u=['wat je meet','het getal','de maat'];
  return tekening(rect(20,60,600,240,16,'#fbfdfe','#c9d4e5',2)+txt(272,172,'=',48)+delen.map((d,i)=>`<text x="${x[i]}" y="172" text-anchor="middle" font-size="${d.length>9?34:44}" font-weight="700" fill="${k[i]}">${d}</text>`+(namen?p(`M${x[i]} 190v26`,'none',k[i],2.5)+txt(x[i],240,n[i],21,'middle','font-weight="700"')+txt(x[i],266,u[i],17):'')).join(''),`${delen[0]} is ${delen[1]} ${delen[2]}`,'10 50 620 260');
}
