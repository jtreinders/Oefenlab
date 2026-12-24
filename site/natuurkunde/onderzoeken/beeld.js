/* beeld.js – tekeningen van Onderzoeken. Geen DOM. p = voortgang van de proef, van 0 tot 1. */
import {proef,factor,toonFactor,nl,tweeBallonnen,draagRuimte} from './kern.js';
const INK='#16233b',METAAL='#5c6872',VAK='#c2410c';
const PAL={glas:['#8cb3c5','#e8f8fb','#fff','#bfdce6','#809ba9'],water:['#b8e3f2','#85bfda','#70aed1','#5188a9'],staal:['#5f6b73','#dbe7ed','#fbfcfd','#b4c0c6','#4f5c64'],hout:['#8e623a','#d7ad75','#f3d09e','#b58450','#80532d'],steen:['#e9eef1','#cfd8de','#b7c3cb'],tapijt:['#c4675a','#a94a3e','#8c382e']};
const BOL={blauw:['#d6ecff','#5aa9e6','#1f6fb2'],rood:['#ffd9d2','#e2574a','#a12a20'],geel:['#fffbd0','#dfe04c','#a3a524'],wit:['#fff','#f3eee2','#c9bfa8'],paars:['#f0dcff','#a865d6','#6b2f99'],staalbol:['#fff','#b9c5cd','#58646c'],groen:['#dcf7df','#5cb86a','#26783a']};
const defs=()=>`<defs>${Object.entries(PAL).map(([n,c])=>`<linearGradient id="oz-${n}" ${['glas','staal','hout'].includes(n)?'x2="1" y2="0"':'x2="0" y2="1"'}>${c.map((k,i)=>`<stop offset="${i/(c.length-1)}" stop-color="${k}"${n==='glas'?` stop-opacity="${[.8,.22,.11,.44,.7][i]}"`:''}/>`).join('')}</linearGradient>`).join('')}${Object.entries(BOL).map(([n,c])=>`<radialGradient id="oz-${n}" cx=".36" cy=".3" r=".75">${c.map((k,i)=>`<stop offset="${i/2}" stop-color="${k}"/>`).join('')}</radialGradient>`).join('')}<radialGradient id="oz-schaduw"><stop stop-color="#29343c" stop-opacity=".3"/><stop offset="1" stop-color="#29343c" stop-opacity="0"/></radialGradient></defs>`;
const g=n=>`url(#oz-${n})`,r1=x=>Math.round(x*10)/10;
const p_=(d,f='none',s=METAAL,w=1.6,x='')=>`<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" ${x}/>`;
const rect=(x,y,w,h,r,f,s='none',sw=1.4,e='')=>`<rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}" rx="${r}" fill="${f}" stroke="${s}" stroke-width="${sw}" ${e}/>`;
const el=(x,y,a,b,f,s='none',w=1.4)=>`<ellipse cx="${r1(x)}" cy="${r1(y)}" rx="${r1(a)}" ry="${r1(b)}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
const txt=(x,y,t,m=15,a='middle',e='')=>`<text x="${r1(x)}" y="${r1(y)}" font-size="${m}" text-anchor="${a}" fill="${INK}" ${e}>${t}</text>`;
const vet='font-weight="700"',rij=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
let NR=0;
export function tekening(body,label,vak='0 0 320 400'){
  const pre=`oz${++NR}-`,t=String(label).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vak}" role="img" aria-label="${t}"><g stroke-linejoin="round" stroke-linecap="round">${(defs()+body).replace(/(id="|url\(#)oz-/g,`$1${pre}`)}</g></svg>`;
}
const klok=(x,y,t)=>rect(x,y,84,38,9,'#303940','#20282d',2)+rect(x+6,y+6,72,26,5,'#dcefe4','#4d665a')+`<text x="${x+72}" y="${y+26}" text-anchor="end" font-size="18" font-weight="700" fill="#1a2b25">${t}</text>`;

/* ---------- de vier meetproeven ---------- */
const SCENE={
  stuiterbal(c,p,w){
    const y0=366,k=1.6,Y=h=>y0-h*k,r={stuiter:8,tennis:11,tafel:8}[c.bal],kl={stuiter:'blauw',tennis:'geel',tafel:'wit'}[c.bal],top=w??proef('stuiterbal').model(c);
    const fase=p<.45?1-(p/.45)**2:null,h=fase!==null?c.hoogte*fase:top*(1-((1-Math.min(1,(p-.45)/.5)))**2);
    let s=rect(0,y0,320,34,0,g(c.vloer==='tapijt'?'tapijt':'steen'),c.vloer==='tapijt'?'#7c3028':'#8596a3',1.6)+(c.vloer==='tapijt'?rij(40,i=>p_(`M${4+i*8} ${y0}v-5`,'none','#b85a4d',3)):rij(5,i=>p_(`M${i*80} ${y0}v34`,'none','#9fafba',1.2)));
    s+=rect(26,Y(206),42,206*k,3,'#f6e2a8','#a5801b',1.5)+rij(21,i=>p_(`M68 ${r1(Y(i*10))}h${i%2?-8:-14}`,'none',INK,i%2?1:1.7)+(i%2?'':txt(52,Y(i*10)+(i?4:-2),i*10,11,'end',vet)))+txt(47,Y(206)-6,'cm',12);
    s+=p_(`M72 ${r1(Y(c.hoogte))}H196`,'none','#8397ab',1.6,'stroke-dasharray="5 5"')+txt(204,Y(c.hoogte)+5,'loslaten',13,'start');
    if(p>=.95)s+=p_(`M72 ${r1(Y(top))}H196`,'none',VAK,2.4,'stroke-dasharray="6 4"')+`<text x="204" y="${r1(Y(top)+(Math.abs(Y(top)-Y(c.hoogte))<16?18:5))}" font-size="15" font-weight="700" fill="${VAK}">stuitert tot hier</text>`;
    return s+el(150,y0+2,r*(1.6-Math.min(1,h/200)*.6),3.5,g('schaduw'))+el(150,Y(h)-r,r,r,g(kl),INK,1.2);
  },
  slinger(c,p,w){
    const L=c.lengte*2.55,x0=160,y0=52,T=proef('slinger').model(c)/10,r=7+Math.cbrt(c.massa)*1.7,duur=w??T*10; // precies tien slingeringen, versneld getoond
    const a=c.hoek*Math.PI/180*(p>=1?0:Math.cos(p*10*Math.PI*2)),x=x0+Math.sin(a)*L,y=y0+Math.cos(a)*L;
    let s=rect(40,28,240,16,4,g('hout'),'#7d5735')+rect(48,44,12,318,2,g('hout'),'#7d5735')+rect(26,362,150,16,4,g('hout'),'#7d5735')+rect(151,42,18,12,3,g('staal'),METAAL);
    const b=c.hoek*Math.PI/180;s+=p_(`M${x0} ${y0}V${r1(y0+L)}`,'none','#8397ab',1.4,'stroke-dasharray="5 5"')+p_(`M${r1(x0+Math.sin(b)*L*.5)} ${r1(y0+Math.cos(b)*L*.5)}A${r1(L*.5)} ${r1(L*.5)} 0 0 1 ${x0} ${r1(y0+L*.5)}`,'none','#8397ab',1.6)+txt(x0+Math.sin(b)*L*.5+6,y0+Math.cos(b)*L*.5+4,nl(c.hoek)+'°',13,'start');
    s+=el(x,382,r,3.5,g('schaduw'))+p_(`M${x0} ${y0}L${r1(x)} ${r1(y)}`,'none','#4a3324',2)+el(x,y,r,r,g('staalbol'),INK,1.3)+txt(x,y+4,c.massa,r>14?12:10,'middle',vet);
    return s+klok(226,340,nl(duur*Math.min(1,p),1)+' s')+txt(268,334,Math.floor(10*Math.min(1,p)+1e-6)+' ×',13)+txt(268,322,'versneld',11);
  },
  oplossen(c,p,w){
    const tijd=w??proef('oplossen').model(c),rest=Math.max(0,1-p),warm=Math.min(1,Math.max(0,(c.temperatuur-45)/35));
    let s=rect(0,352,320,48,0,g('steen'),'#8596a3',1.6)+el(150,356,104,9,g('schaduw'));
    if(warm)s+=`<g opacity="${r1(.25+warm*.5)}">${[110,150,190].map((x,i)=>p_(`M${x} 108q-12-16 0-32q12-16 0-32`,'none','#a9bcc8',4)).join('')}</g>`;
    s+=p_('M66 124Q62 120 72 118H228V340Q228 352 216 352H84Q72 352 72 340V134Z',g('glas'),'#7692a1',2)+p_('M74 186H226V340Q226 350 216 350H84Q74 350 74 340Z',g('water'),'none')+el(150,186,76,7,'#cdeaf5','#4f86a3',1.5)+rij(5,i=>p_(`M228 ${210+i*28}h-${i%2?10:18}`,'none','#4e6374',1.4));
    // opgeloste suiker: kleine stipjes die zich verdelen
    s+=rij(Math.round(p*34),i=>el(84+((i*67)%132),206+((i*41)%132),1.6,1.6,'#fff','#7fa9bd',.6));
    if(rest>.01)s+=c.vorm==='klontje'?rect(150-19*Math.cbrt(rest),348-30*Math.cbrt(rest),38*Math.cbrt(rest),30*Math.cbrt(rest),4,'#fdfdfb','#aeb9c2',1.6)
      :rij(Math.ceil(rest*70),i=>{const laag=i<32?0:i<56?1:2,q=i<32?i:i<56?i-32:i-56;return rect(108+laag*9+q*(2.6+laag*.1),344-laag*5,3.6,3.6,.8,'#fdfdfb','#9fb0bb',.8);});
    s+=rect(96,96,9,196,4,'#fff','#8d9aa2',1.4)+rect(99,292-Math.max(10,c.temperatuur*1.9),3.4,Math.max(10,c.temperatuur*1.9),1,'#d8473c')+el(100.5,294,7,7,'#d8473c','#7d231c',1.2)+rect(22,96,66,28,7,'#fff',METAAL,1.5)+txt(55,115,nl(c.temperatuur)+' °C',15,'middle',vet);
    if(c.roeren==='ja'){const q=p>0&&p<1?Math.sin(p*60)*26:0;s+=p_(`M${196-q*.2} 84L${176+q} 326`,'none','#8aa5b3',8)+p_(`M${196-q*.2} 84L${176+q} 326`,'none','#f2fafc',4);}
    return s+klok(234,96,Math.round(tijd*Math.min(1,p))+' s');
  },
  rijst(c,p,w){
    const n=w??proef('rijst').model(c),r=c.diameter*2.5,k=Number(c.bakjes),y=26+(34-c.diameter)*2.5+r;
    let s=rect(0,372,320,28,0,g('hout'),'#7d5735',1.6)+ballonVorm(160,y,r,'rood')+txt(160,y+6,'He',26,'middle',`fill-opacity=".75" ${vet}`);
    const yb=y+r+14;s+=p_(`M160 ${r1(yb)}V${k>1?322:312}`,'none','#8397ab',1.6)+(k>1?'':draadjes(160,312,336));
    s+=rij(k,i=>bakje(160+(k>1?(i?30:-30):0),346,Math.min(1,p)*n/k))+(k>1?p_('M160 322L130 336M160 322L190 336','none','#8397ab',1.6):'');
    return s+rect(212,300,100,30,8,'#fff',METAAL,1.5)+txt(262,320,`${Math.round(n*Math.min(1,p))} korrels`,14.5,'middle',vet);
  },
};
/* het bakje hangt aan drie draadjes die boven het bakje samenkomen */
const draadjes=(x,y,yr)=>p_(`M${x} ${y}L${x-22} ${yr}M${x} ${y}L${x} ${yr}M${x} ${y}L${x+22} ${yr}`,'none','#8397ab',1.3);
function bakje(x,y,n){ // bakje van een waxinelichtje met rijst
  const h=Math.min(15,n/40);return (n>0?p_(`M${x-21} ${y-9}Q${x} ${r1(y-9-h*1.6)} ${x+21} ${y-9}Z`,'#fffdf3','#cfc7ac',1.3)+rij(Math.min(22,Math.ceil(n/14)),i=>`<ellipse cx="${x-17+(i*37%35)}" cy="${r1(y-10-(i*13%10)/10*h*.6)}" rx="3" ry="1.2" fill="#fff" stroke="#b9b08f" stroke-width=".7" transform="rotate(${i*47%180} ${x-17+(i*37%35)} ${r1(y-10-(i*13%10)/10*h*.6)})"/>`):'')
    +p_(`M${x-24} ${y-10}H${x+24}L${x+20} ${y+14}H${x-20}Z`,g('staal'),METAAL,1.5)+rij(7,i=>p_(`M${x-17+i*5.7} ${y-7}v18`,'none','#8d9aa2',.8));
}
function ballonVorm(x,y,r,kl='rood',o={}){ // knoop onderaan; draai in graden
  const b=r*.92,h=r*1.08;return `<g transform="rotate(${o.draai||0} ${r1(x)} ${r1(y)})">${p_(`M${r1(x)} ${r1(y+h)}C${r1(x-b*.75)} ${r1(y+h*.78)} ${r1(x-b)} ${r1(y+h*.3)} ${r1(x-b)} ${r1(y-h*.12)}C${r1(x-b)} ${r1(y-h*.72)} ${r1(x-b*.5)} ${r1(y-h)} ${r1(x)} ${r1(y-h)}C${r1(x+b*.5)} ${r1(y-h)} ${r1(x+b)} ${r1(y-h*.72)} ${r1(x+b)} ${r1(y-h*.12)}C${r1(x+b)} ${r1(y+h*.3)} ${r1(x+b*.75)} ${r1(y+h*.78)} ${r1(x)} ${r1(y+h)}Z`,g(kl),{rood:'#8f241c',blauw:'#1b5a8f',geel:'#8f9020',paars:'#57257d',groen:'#205f2e'}[kl],1.6)}${p_(`M${r1(x)} ${r1(y+h-1)}l-6 9h12Z`,g(kl),INK,1.2)}</g>`;
}
export function proefBeeld(id,c,p=0,w){const P=proef(id);return tekening(SCENE[id](c,p,w),`${P.naam}: ${P.factoren.map(f=>`${f.naam} ${toonFactor(f,c[f.id])}`).join(', ')}.${p>=1?' De proef is klaar.':''}`);}

/* ---------- ballonproeven ---------- */
const BAL={
  fles(k,p){
    const open=k==='gat',q=open?p:p*.12,r=12+q*62;
    let s=el(160,384,74,8,g('schaduw'));
    const cy=150+r*1.02;s+=p_(`M149 80V138C149 146 ${r1(160-r)} ${r1(cy-r*.62)} ${r1(160-r)} ${r1(cy)}C${r1(160-r)} ${r1(cy+r*.62)} ${r1(160-r*.55)} ${r1(cy+r)} 160 ${r1(cy+r)}C${r1(160+r*.55)} ${r1(cy+r)} ${r1(160+r)} ${r1(cy+r*.62)} ${r1(160+r)} ${r1(cy)}C${r1(160+r)} ${r1(cy-r*.62)} 171 146 171 138V80Z`,g('rood'),'#8f241c',1.6);
    s+=p_('M142 70H178V118Q180 134 206 152Q238 172 238 204V362Q238 382 220 382H100Q82 382 82 362V204Q82 172 114 152Q140 134 142 118Z',g('glas'),'#6a899a',2.4)+p_('M98 208V352','none','#fff',5,'opacity=".7"')+rect(138,62,44,16,6,g('rood'),'#8f241c',1.6);
    if(open)s+=el(238,340,4,7,'#fff',INK,2)+(p>0&&p<1?[0,1,2].map(i=>p_(`M${250+((p*300+i*18)%48)} 340h14m-5-5 5 5-5 5`,'none','#3f7f9f',2.6)).join(''):'')+txt(317,318,'lucht eruit',13,'end');
    else if(p>.5)s+=[[112,250],[206,250],[130,330],[192,330]].map(([x,y])=>p_(`M${x} ${y}l${x<160?14:-14} ${y<300?-10:-16}`,'none','#3f7f9f',2.6)).join('')+txt(160,300,'lucht zit vast',14,'middle',vet);
    if(p>0&&p<1)s+=p_('M160 18V50m-8-9 8 9 8-9','none',VAK,3.4);
    return s;
  },
  spiek(k,p){
    const m=k==='groot'?1-p*.72:.28+p*.72,r=112*m,tek=(k==='groot'?22:40)*m;
    const t=k==='groot'?['water: 100 °C','ijs: 0 °C','1 L = 1000 mL']:['ijs:','0 °C'];
    return el(160,388,80*m+16,7,g('schaduw'))+ballonVorm(160,200+(1-m)*70,r,'blauw')+t.map((x,i)=>`<text x="160" y="${r1(200+(1-m)*70+(i-(t.length-1)/2+.2)*tek*1.3)}" text-anchor="middle" font-size="${r1(tek)}" font-weight="700" fill="#0d1f33">${x}</text>`).join('')+txt(160,30,m>.6?'opgeblazen':'slap',17,'middle',vet);
  },
  twee(k,p){
    const pad=k==='half'?tweeBallonnen(3.6,2.1):[[3.1,3.1]],[a,b]=pad[Math.min(pad.length-1,Math.floor(p*(pad.length-1)+1e-6))],R=x=>x*21;
    let s=p_('M112 206H208','none','#9fb6c2',13)+p_('M112 206H208','none','#eaf4f8',8);
    s+=ballonVorm(112-R(a)*1.0,206,R(a),'rood',{draai:-90})+ballonVorm(208+R(b)*1.0,206,R(b),'blauw',{draai:90});
    if(p===0)s+=rect(152,184,16,44,4,g('staal'),METAAL,1.6)+txt(160,172,'klem',14);
    else if(k==='half')s+=p_('M186 206H138m9-8-9 8 9 8','none',VAK,4)+txt(160,172,'lucht',14);
    else s+=txt(160,172,'geen stroming',14);
    return s;
  },
  rijst(k,p){
    const n=Number(k),zweeft=draagRuimte(28)>n*.022,dy=zweeft?p*70:0;
    return rect(0,372,320,28,0,g('hout'),'#7d5735',1.6)+`<g transform="translate(0 ${r1(-dy)})">${ballonVorm(160,170,70,'rood')}${txt(160,176,'He',24,'middle',vet)}${p_('M160 254V326','none','#8397ab',1.6)}${draadjes(160,326,348)}${bakje(160,358,n)}</g>`+txt(250,352,`${n} korrels`,15,'middle',vet)+(p>=1&&zweeft?p_('M226 330V290m-8 9 8-9 8 9','none',VAK,3.4):'');
  },
  prik(k,p){
    const knal=k==='zij'&&p>.55,r=92;let s=el(160,388,80,7,g('schaduw'));
    if(knal){const u=(p-.55)/.45;s+=rij(12,i=>{const a=i/12*Math.PI*2,d=50+u*80,x=160+Math.cos(a)*d,y=190+Math.sin(a)*d+u*u*50;return `<path d="M${r1(x-12)} ${r1(y)}q8-14 22-4q-4 16-22 4Z" fill="${'#d8473c'}" stroke="#8f241c" stroke-width="1.4" transform="rotate(${i*40+u*120} ${r1(x)} ${r1(y)})"/>`;})+txt(160,196,'knal!',26,'middle',vet)+p_('M34 190H136','none','#b58450',5);return s;}
    const voor=k==='knoop'?`M160 ${r1(390-p*70)}V${r1(330-p*290)}`:`M${r1(-70+p*110)} 190H${r1(40+p*(k==='tape'?230:60))}`;
    const prikker=p_(voor,'none','#8e623a',6)+p_(voor,'none','#e0b77d',3);
    s+=(k==='tape'&&p>.3?'':'')+`<g>${ballonVorm(160,190,r,'rood')}</g>`;
    if(k==='tape')s+=rect(66,172,24,36,2,'#fff','#8d9aa2',1.2,'opacity=".75"')+rect(230,172,24,36,2,'#fff','#8d9aa2',1.2,'opacity=".75"');
    if(k==='knoop')s+=el(160,96,20,9,'#8f241c','none')+el(160,280,16,9,'#8f241c','none');
    // binnenin is de prikker lichter te zien
    const uitloop=k==='knoop'?`M160 ${r1(Math.max(91,330-p*290))}V${r1(Math.min(289,390-p*70))}`:`M${r1(Math.max(76,-70+p*110))} 190H${r1(Math.min(244,40+p*230))}`;
    s+=prikker.replace('<path','<path')+(p>.2&&k!=='zij'?p_(uitloop,'none','#e2574a',8,'opacity=".55"'):'');
    return s;
  },
  plafond(k,p){
    const blijft=k==='wol',val=blijft?0:Math.min(1,Math.max(0,(p-.25)/.75))**2*180,y=118+val;
    let s=rect(0,0,320,26,0,g('steen'),'#8596a3',1.6)+txt(160,18,'plafond',13)+rect(0,384,320,16,0,g('hout'),'#7d5735',1.4)+ballonVorm(160,y,80*.98,'geel');
    if(blijft)s+=rij(5,i=>{const x=116+i*22,cy=y-58+Math.abs(i-2)**2*4;return el(x,cy,8,8,'#fff',INK,1.4)+p_(`M${x-4.5} ${cy}h9`,'none',INK,2);});
    else if(p>.25&&p<1)s+=p_(`M262 ${r1(y-20)}v44m-8-9 8 9 8-9`,'none',VAK,3.4);
    return s;
  },
};
export const ballonBeeld=(id,k,p=0,label='')=>tekening(BAL[id](k,p),label||`Ballonproef ${id}`,id==='twee'?'-64 60 448 290':'0 0 320 400');

/* ---------- zintuigen, woorden en stappen ---------- */
export function lijnen(liniaal=false){
  const lijn=(y,b)=>p_(`M170 ${y}H470`,'none',INK,5)+p_(b?`M140 ${y-30}L170 ${y}L140 ${y+30}M500 ${y-30}L470 ${y}L500 ${y+30}`:`M200 ${y-30}L170 ${y}L200 ${y+30}M440 ${y-30}L470 ${y}L440 ${y+30}`,'none',INK,5);
  const L=y=>rect(156,y,330,40,5,'#f6e2a8','#a5801b',1.6,'opacity=".94"')+rij(11,i=>p_(`M${170+i*30} ${y}v12`,'none',INK,1.7)+txt(170+i*30,y+29,i,14,'middle',vet));
  return tekening(lijn(110,false)+lijn(290,true)+(liniaal?L(120)+L(300)+p_('M170 84V346M470 84V346','none',VAK,2,'stroke-dasharray="7 6"'):''),liniaal?'Twee lijnen met een liniaal erlangs. Beide zijn 10 cm.':'Twee rechte lijnen met schuine streepjes aan de uiteinden.','90 50 460 320');
}
export function handen(fase=1){
  const bak=(x,kl,t)=>el(x,296,92,10,g('schaduw'))+p_(`M${x-86} 180H${x+86}L${x+66} 290H${x-66}Z`,kl,'#5c6872',2.4)+el(x,180,86,15,'#e6f5fb','#5c6872',2)+txt(x,326,t,20,'middle',vet);
  const hand=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s} 1)">${p_('M-20-96V-18Q-26-2-20 22M20-96V-12','none','#876956',1.6)}${p_('M-20-100H20V-10Q24 18 18 34Q14 40 9 34L7 14L6 42Q1 50-4 42L-5 14L-8 38Q-14 44-18 36L-18 10Q-34 4-34-12Q-30-18-24-12L-20-20Z','#e2b795','#876956',1.6)}</g>`;
  return fase===1?tekening(bak(130,'#8fc3ea','koud')+bak(510,'#f0a08c','warm')+bak(320,'#c9dfe4','lauw')+hand(130,168,1)+hand(510,168,-1),'Eén hand zit in koud water, de andere in warm water. In het midden staat lauw water.','20 40 600 310')
    :tekening(bak(130,'#8fc3ea','koud')+bak(510,'#f0a08c','warm')+bak(320,'#c9dfe4','lauw')+hand(286,168,1)+hand(354,168,-1)+txt(196,92,'voelt warm',19,'middle',vet)+txt(448,92,'voelt koud',19,'middle',vet),'Beide handen zitten in hetzelfde lauwe water. De ene hand voelt warm water, de andere koud.','20 40 600 310');
}
export const woorden=()=>tekening([['waarneming','wat je merkt'],['meting','getal met eenheid'],['voorspelling','vóór de proef'],['conclusie','antwoord na de proef']].map(([a,b],i)=>{const x=20+(i%2)*305,y=20+Math.floor(i/2)*150;return rect(x,y,295,136,14,'#fbfdfe','#c9d4e5',2.4)+txt(x+147,y+66,a,28,'middle',vet)+txt(x+147,y+98,b,19);}).join(''),'Vier woorden: waarneming is wat je merkt, meting is een getal met eenheid, voorspelling is vóór de proef, conclusie is het antwoord na de proef.','10 10 620 310');
export const stappen=()=>tekening(['Onderzoeksvraag','Voorspelling','Werkwijze','Waarnemen en meten','Resultaten','Conclusie'].map((t,i)=>{const y=10+i*62;return rect(120,y,400,48,12,i===5?'#fbe9df':'#fbfdfe',i===5?VAK:'#c9d4e5',2.2)+el(150,y+24,15,15,VAK)+`<text x="150" y="${y+30}" text-anchor="middle" font-size="17" font-weight="700" fill="#fff">${i+1}</text>`+txt(182,y+31,t,21,'start',vet)+(i<5?p_(`M320 ${y+49}v12m-5-5 5 5 5-5`,'none','#8397ab',2.2):'');}).join('')+p_('M524 344H572V34H530m9-8-9 8 9 8','none',VAK,2.6)+`<text x="588" y="190" font-size="17" font-weight="700" fill="${VAK}" text-anchor="middle" transform="rotate(90 588 190)">antwoord op je vraag</text>`,'Zes stappen: onderzoeksvraag, voorspelling, werkwijze, waarnemen en meten, resultaten, conclusie. De conclusie geeft antwoord op de vraag.','100 0 510 378');

/* ---------- grafiek ---------- */
const mooi=max=>{const e=10**Math.floor(Math.log10(max)),m=max/e;return (m<=1?.2:m<=2?.5:m<=5?1:2)*e;};
export function grafiek(id,fid,c,punten,{los=[],lijn,raar=[]}={}){
  const P=proef(id),f=factor(P,fid),x0=84,y0=316,B=500,H=270;
  const alleY=[...punten.map(p=>p.y),...los.map(p=>p.y),...raar.map(p=>p.y)],modelMax=Math.max(...(f.soort==='getal'?[f.min,f.max]:f.opties.map(o=>o[0])).map(x=>P.model({...c,[fid]:x})));
  const top=Math.max(...alleY,modelMax)*1.08,st=mooi(top),n=Math.ceil(top/st),Y=v=>y0-v/(n*st)*H;
  let s=rect(x0,y0-H,B,H,0,'#fbfdfe')+rij(n+1,i=>p_(`M${x0} ${r1(Y(i*st))}H${x0+B}`,'none','#d5dee8',1.2)+txt(x0-10,Y(i*st)+5,nl(i*st),15,'end'));
  s+=txt(0,0,`${P.meet.kort||P.meet.naam} (${P.meet.eenheid})`,17,'middle',`${vet} transform="translate(24 ${y0-H/2}) rotate(-90)"`);
  if(f.soort==='getal'){
    const xs=f.id==='diameter'?20:0,xm=f.max*(f.id==='diameter'?1.03:1.05),X=v=>x0+(v-xs)/(xm-xs)*B,k=(f.max-f.min)/f.stap>7?2:1;
    for(let v=f.min,i=0;v<=f.max;v+=f.stap,i++)s+=p_(`M${r1(X(v))} ${y0}V${y0-H}`,'none','#e6ecf2',1)+(i%k===0||k===1?txt(X(v),y0+22,nl(v),15):'');
    if(xs)s+=p_(`M${x0+6} ${y0}l5-8 6 16 5-8`,'#fff',INK,1.6);
    if(lijn){let d='';for(let i=0;i<=40;i++){const v=f.min+(f.max-f.min)*i/40;d+=`${i?'L':'M'}${r1(X(v))} ${r1(Y(P.model({...c,[fid]:v})))}`;}s+=p_(d,'none',VAK,3,'opacity=".65"');}
    s+=raar.map(p=>p_(`M${r1(X(p.x)-5)} ${r1(Y(p.y)-5)}l10 10m0-10-10 10`,'none','#7a8798',2.4)).join('')+los.map(p=>el(X(p.x),Y(p.y),3.4,3.4,'#fff','#5b6b80',1.5)).join('')+punten.map(p=>el(X(p.x),Y(p.y),6.5,6.5,'#1d4fd8','#fff',1.6)).join('');
  }else{
    const b=B/f.opties.length;f.opties.forEach(([k,t],i)=>{const x=x0+b*(i+.5),p=punten.find(p=>p.x===k);if(p)s+=rect(x-b*.27,Y(p.y),b*.54,y0-Y(p.y),3,'#5b86e5','#1d4fd8',1.6);s+=los.filter(q=>q.x===k).map((q,j)=>el(x+(j-1)*9,Y(q.y),3.4,3.4,'#fff','#16233b',1.5)).join('')+raar.filter(q=>q.x===k).map(q=>p_(`M${r1(x-5)} ${r1(Y(q.y)-5)}l10 10m0-10-10 10`,'none','#7a8798',2.4)).join('')+txt(x,y0+22,t,15);});
  }
  s+=p_(`M${x0} ${y0-H-6}V${y0}H${x0+B+6}`,'none',INK,2.4)+txt(x0+B/2,y0+50,f.naam+(f.eenheid?` (${f.eenheid})`:''),17,'middle',vet);
  return tekening(s,`${f.soort==='getal'?'Lijngrafiek':'Staafdiagram'}: ${P.meet.naam} tegen ${f.naam}. ${punten.length?punten.map(p=>`${toonFactor(f,p.x)}: ${nl(p.y,P.meet.d)}`).join('; '):'Nog geen punten'}.`,'0 26 610 346');
}
