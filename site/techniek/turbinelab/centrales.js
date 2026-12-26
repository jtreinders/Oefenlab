// De vier centrales als doorsneden: ketel, turbine, condensor, pomp en generator bewegen van binnen. Schematisch, niet op schaal.
import {flow,pipe,shaft,text,blue,orange} from '../machines/beeld.js';
const INK='#30495d', STOOM='#8fa6b5', HEET='#e2703a', KOUD='#2f7f9c', KOPER='#c77945';
const n=x=>Number(x.toFixed(1)), fr=x=>((x%1)+1)%1, meng=(a,b,f)=>a+(b-a)*f, reeks=(k,f)=>Array.from({length:k},(_,i)=>f(i)).join('');
/** Punt op fractie f van een lijn van punten. */
export function opLijn(p,f){
  const L=[0];p.slice(1).forEach((q,i)=>L.push(L[i]+Math.hypot(q[0]-p[i][0],q[1]-p[i][1])));
  const s=f*L.at(-1);let i=1;while(i<L.length-1&&L[i]<s)i++;
  const u=(s-L[i-1])/(L[i]-L[i-1]||1);return [meng(p[i-1][0],p[i][0],u),meng(p[i-1][1],p[i][1],u)];
}
const pad=p=>'M'+p.map(q=>q.join(' ')).join('L');
const stip=(x,y,r,k,rand='none')=>`<circle cx="${n(x)}" cy="${n(y)}" r="${r}" fill="${k}" stroke="${rand}"/>`;
const stoet=(p,t,k,kleur,r=3,tempo=.5)=>reeks(k,i=>{const f=fr(t*tempo+i/k),[x,y]=opLijn(p,f);return stip(x,y,r,typeof kleur==='function'?kleur(f,i):kleur);});
const leiding=(p,w,vul,t,aan,kleur)=>pipe(pad(p),w,vul)+(aan?flow(pad(p),t,kleur,2.4):'');

/** Turbine of compressor in doorsnede op een as (y). h0 en h1: halve hoogte links en rechts. Schoepenrijen schuiven langs: het rotorwiel draait. */
function schoepenhuis(x0,x1,y,h0,h1,t,rijen){
  const h=x=>meng(h0,h1,(x-x0)/(x1-x0)),stap=(x1-x0)/(rijen+.5);
  return `<path d="M${x0} ${y-h0-6}L${x1} ${y-h1-6}V${y+h1+6}L${x0} ${y+h0+6}Z" fill="url(#snede)" stroke="${INK}" stroke-width="2"/><path d="M${x0} ${y-h0}L${x1} ${y-h1}V${y+h1}L${x0} ${y+h0}Z" fill="#eef7fb" stroke="${INK}"/>`
    +reeks(rijen,i=>{const x=x0+stap*(i+.35),H=h(x)-2,xs=x+stap*.5,S=h(xs)-1;
      return `<path d="M${n(xs)} ${n(y-S)}V${y-11}M${n(xs)} ${n(y+S)}V${y+11}" stroke="${KOPER}" stroke-width="4"/><g data-schoepen>`+
        reeks(9,k=>{const a=2*Math.PI*(k/9+t*.5);if(Math.sin(a)<0)return '';const c=Math.cos(a);return `<path d="M${n(x-3)} ${n(y-9*c)}L${n(x-4)} ${n(y-H*c)}L${n(x+6)} ${n(y-H*c-5*Math.sin(a))}L${n(x+3)} ${n(y-9*c)}Z" fill="url(#staal)" stroke="${INK}" stroke-width=".9"/>`;})+'</g>';});
}
/** Generator op dezelfde as: magneet draait tussen spoelen. Van opzij wisselen noord (rood) en zuid (blauw) van plaats. */
function generator(x,y,b,h,t){
  const c=Math.cos(2*Math.PI*t*.5),m=h*.52,boven=c>0?'#c8372d':'#2563a8',onder=c>0?'#2563a8':'#c8372d',deel=m/2*(1+Math.abs(c));
  return `<rect x="${x}" y="${y-h/2}" width="${b}" height="${h}" rx="9" fill="url(#snede)" stroke="${INK}" stroke-width="2"/>`
    +[-1,1].map(s=>`<rect x="${x+9}" y="${n(y+s*(h*.38)-h*.075)}" width="${b-18}" height="${n(h*.15)}" rx="3" fill="${KOPER}" stroke="#7a4522"/>`+reeks(Math.floor((b-18)/8),i=>`<path d="M${x+13+i*8} ${n(y+s*h*.38-h*.07)}v${n(h*.14)}" stroke="#7a4522" stroke-width="1"/>`)).join('')
    +`<g data-magneet="${c>0?'N':'Z'}"><rect x="${x+13}" y="${n(y-m/2)}" width="${b-26}" height="${n(m)}" rx="4" fill="${onder}" stroke="${INK}"/><rect x="${x+13}" y="${n(y-m/2)}" width="${b-26}" height="${n(deel)}" rx="4" fill="${boven}"/></g>${shaft(x-8,y,b+16,8)}`;
}
const vlam=(x,y,s,t,i)=>{const q=1+.18*Math.sin(t*23+i*2.1);return `<path d="M${x-7*s} ${y}Q${x-8*s} ${n(y-11*s*q)} ${n(x+2*Math.sin(t*17+i))} ${n(y-24*s*q)}Q${x+8*s} ${n(y-11*s)} ${x+7*s} ${y}Z" fill="#f08a2c"/><path d="M${x-3.5*s} ${y}Q${x-4*s} ${n(y-6*s)} ${x} ${n(y-13*s*q)}Q${x+4*s} ${n(y-6*s)} ${x+3.5*s} ${y}Z" fill="#ffd34d"/>`;};
/** Condensor: stoom komt boven binnen, wordt druppels op de koude buizen en valt als water omlaag. Koelwater stroomt door de buizen en blijft apart. */
function condensor(x,y,b,h,t,aan,inX,phase){
  const [upper,middle,lower]=[.3,.46,.62].map(f=>y+h*f),pool=y+h*.86;
  const coolant=[[640,lower],[x+14,lower],[x+14,middle],[x+b-14,middle],[x+b-14,upper],[640,upper]];
  const coolantPath=pad(coolant);
  return `<rect x="${x}" y="${y}" width="${b}" height="${h}" rx="6" fill="#f4f9fc" stroke="${INK}" stroke-width="3"/><rect x="${x+2}" y="${n(pool)}" width="${b-4}" height="${n(h*.14-2)}" fill="#7dbfda"/>`
    +`<defs><linearGradient id="centrale-koelmedium" x2="0%" y2="100%"><stop stop-color="#e9b48f"/><stop offset="1" stop-color="#a9d8ea"/></linearGradient></defs>
    <g data-koelwater>${pipe(coolantPath,7,'url(#centrale-koelmedium)')}</g>`
    +(aan?stoet(coolant,t,16,f=>f<.5?KOUD:'#b5562a',2.4,.16)
      +reeks(18,i=>{
        const f=fr(t*.42+i*.382),plek=x+23+fr(i*.618)*(b-46);
        const zy=y+2+f*(pool-y-3);
        const xx=meng(inX,plek,Math.min(1,f*3));
        if ([upper,middle,lower].some(q=>Math.abs(zy-q)<6 && xx>x+14 && xx<x+b-14)) return '';
        const gas = phase ? phase(f).x > fr(i*.519) : f<.42;
        return gas?stip(xx,zy,2.7,'#f8fdff',STOOM):
          `<path d="M${n(xx)} ${n(zy)}q-3.4 5 0 7q3.4 -2 0 -7Z" fill="${KOUD}"/>`;
      }):'');
}
/** Centrifugaalpomp: het schoepenwiel slingert het water naar buiten. */
const pomp=(x,y,r,t)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#a5d6e8" stroke="${INK}" stroke-width="3"/><g transform="rotate(${n(fr(t*.6)*360)} ${x} ${y})">${reeks(6,i=>`<path transform="rotate(${i*60} ${x} ${y})" d="M${x} ${y-4}Q${n(x+r*.5)} ${n(y-r*.35)} ${n(x+r*.35)} ${n(y-r*.8)}" fill="none" stroke="#40586c" stroke-width="3.4"/>`)}<circle cx="${x}" cy="${y}" r="4.5" fill="#40586c"/></g>`;

function stoomcentrale(t,aan,d,states){
  const stoom=[[96,74],[96,50],[250,50],[250,96]],water=[[330,312],[330,338],[232,338]],terug=[[208,320],[176,320],[176,206],[150,206]];
  const exhaust = [[404,170],[404,230]];
  return leiding(stoom,14,'#e3edf2',t,aan,'#607a8d')+leiding(water,12,'#a5d6e8',t,aan,blue)+leiding(terug,12,'#a5d6e8',t,aan,blue)
    +pipe(pad(exhaust),26,'#e3edf2')
    // ketel: vuur, kokend water, stoom
    +`<rect x="30" y="72" width="122" height="214" rx="14" fill="#f4f9fc" stroke="${INK}" stroke-width="3"/><path d="M32 152H150V238H32Z" fill="#7dbfda"/><rect x="32" y="238" width="118" height="46" fill="#4a2a1c"/><path d="M32 238H150" stroke="${INK}" stroke-width="4"/>`
    +(aan?reeks(6,i=>vlam(46+i*18,282,1.35,t,i))+reeks(16,i=>{const f=fr(t*.55+i*.618),x=42+fr(i*.754)*98;return stip(x+2*Math.sin(t*9+i),meng(234,152,f),n(1.6+2.6*f),'#eefaff','#4f9dbe');})+reeks(14,i=>{const f=fr(t*.35+i*.618);return stip(meng(42+fr(i*.754)*98,96,f*f),meng(150,78,f),3,STOOM);}):'')
    +schoepenhuis(236,424,138,30,58,d,4)+(aan?[-1,1].map(s=>stoet([[246,138+s*20],[420,138+s*40]],t,7,STOOM,2.8,.7)).join(''):'')
    +shaft(222,138,240,9)+generator(462,138,120,96,d)
    +condensor(306,226,176,90,t,aan,404,states ? f=>states.at('Condensor',f) : null)
    +(aan?stoet([[404,187],exhaust[1]],t,7,(_f,i)=>states && states.states[3].x<fr(i*.618)?KOUD:STOOM,2.7,.8):'')
    +leiding([[152,206],[137,206]],12,'#a5d6e8',t,aan,blue)+pomp(224,328,21,d)
    +text('Ketel',91,308)+text('Stoomturbine',330,72)+text('Generator',522,80)+text('Condensor',394,336)+text('Pomp',224,298)+text('Koelwater uit',638,246,'end')+text('Koelwater in',638,304,'end');
}
function gascentrale(t,aan,d){
  const y=186,lucht=s=>[[176,y+s*56],[290,y+s*36],[318,y+s*44]],heet=s=>[[318,y+s*44],[410,y+s*40],[428,y+s*30],[548,y+s*56],[636,y+s*48]];
  return pipe(`M556 ${y}H640`,116,'#ffe3cf')
    +schoepenhuis(172,300,y,62,34,d,4)+schoepenhuis(422,556,y,34,62,d,3)
    +[-1,1].map(s=>`<rect x="302" y="${s<0?y-70:y+16}" width="118" height="54" rx="16" fill="url(#snede)" stroke="${INK}" stroke-width="2"/><rect x="309" y="${s<0?y-63:y+23}" width="104" height="40" rx="12" fill="${aan?'#ffd9b8':'#eef4f7'}" stroke="${INK}"/><path d="M336 ${s<0?y-100:y+100}V${s<0?y-66:y+66}" stroke="${INK}" stroke-width="8"/><path d="M336 ${s<0?y-100:y+100}V${s<0?y-66:y+66}" stroke="#e0b64a" stroke-width="4.5"/>`+(aan?`<g transform="rotate(90 340 ${y+s*43})">${vlam(340,y+s*43,1.5,t,s+2)}</g>`:'')).join('')
    +(aan?[-1,1].map(s=>stoet(lucht(s),t,8,KOUD,2.8,.7)+stoet(heet(s),t,14,HEET,2.8,.45)+flow(`M${188} ${y+s*104}V${y+s*74}`,t,blue,3)).join(''):'')
    +shaft(142,y,420,9)+generator(24,y,120,96,d)
    +text('Generator',84,128)+text('Compressor',236,102)+text('Brandkamer',400,98)+text('Gasturbine',489,102)+text('Rookgas',602,118)+text('Brandstof',336,76)+text('Lucht',188,72);
}
function combi(t,aan,d){
  const y=104,gas=s=>[[196,y+s*18],[232,y+s*16],[296,y+s*30],[330,y+s*30],[482,y+s*30],[514,y],[514,20]];
  const water=[[338,336],[338,348],[240,348]],naarKetel=[[218,330],[200,330],[200,190],[352,190],[352,152]],stoom=[[452,152],[452,176],[388,176],[388,206]];
  return pipe(`M514 ${y+39}V14`,34,'#ffe3cf')+pipe(`M300 ${y}H494`,78,'#ffe3cf')+`<rect x="490" y="${y-39}" width="14" height="78" fill="#ffe3cf"/><path d="M488 ${y+41}H534" stroke="${INK}" stroke-width="4"/>`+leiding(water,9,'#a5d6e8',t,aan,blue)
    +leiding(stoom,10,'#e3edf2',t,aan,'#607a8d')+leiding(naarKetel,9,'#a5d6e8',t,aan,blue)
    +schoepenhuis(102,182,y,40,24,d,3)+`<rect x="184" y="${y-34}" width="42" height="68" rx="9" fill="${aan?'#ffd9b8':'#eef4f7'}" stroke="${INK}" stroke-width="2"/>`+(aan?vlam(196,y-10,.8,t,1)+vlam(196,y+32,.8,t,2):'')+schoepenhuis(228,304,y,24,42,d,2)
    +shaft(80,y,222,7)+generator(10,y,76,62,d)
    // afgassenketel: hete gassen langs de buizen met water
    +`<path d="${pad([[352,150],[352,68],[372,68],[372,140],[392,140],[392,68],[412,68],[412,140],[432,140],[432,68],[452,68],[452,150]])}" fill="none" stroke="${INK}" stroke-width="10" stroke-linejoin="round"/><path d="${pad([[352,150],[352,68],[372,68],[372,140],[392,140],[392,68],[412,68],[412,140],[432,140],[432,68],[452,68],[452,150]])}" fill="none" stroke="#a5d6e8" stroke-width="6.5" stroke-linejoin="round"/>`
    +(aan?stoet([[352,150],[352,68],[372,68],[372,140],[392,140],[392,68],[412,68],[412,140],[432,140],[432,68],[452,68],[452,150]],t,18,f=>f<.55?KOUD:'#7a8f9e',2.3,.14)+[-1,1].map(s=>stoet(gas(s),t,16,f=>f<.55?HEET:f<.8?'#e0a07c':'#b7a79c',2.7,.3)).join('')+stoet([[104,y-30],[196,y-18]],t,4,KOUD,2.4,.8)+stoet([[104,y+30],[196,y+18]],t,4,KOUD,2.4,.8):'')
    +schoepenhuis(374,466,236,20,32,d,3)+pipe('M452 266V288',16,'#e3edf2')+shaft(362,236,128,7)+generator(488,236,92,62,d)+condensor(318,284,168,58,t,aan,452)+pomp(230,340,15,d)
    +text('Generator',48,60)+text('Compressor',142,46)+text('Gasturbine',264,46)+text('Afgassenketel',400,46)+text('Schoorsteen',540,64,'start')+text('Stoomturbine',314,222)+text('Generator',534,196)+text('Condensor',266,310)+text('Pomp',176,346)+text('Koelwater',606,286);
}
function waterkracht(t,aan,d){
  const buis=[[196,186],[236,196],[330,292],[352,300]],uit=[[404,318],[404,344],[470,344],[520,322],[636,322]];
  return `<path d="M0 96H200V330H0Z" fill="#7dbfda"/><path d="M0 330H640V362H0Z" fill="#b59a78"/><path d="M196 74H224L352 330H196Z" fill="#c9ced2" stroke="${INK}" stroke-width="2"/><path d="M464 306H640V340H464Z" fill="#7dbfda"/>`
    +pipe(pad(buis),24,'#a5d6e8')+`<path d="M372 330V346H470V330" fill="#a5d6e8"/><rect x="330" y="100" width="148" height="172" rx="4" fill="#f4f7f9" stroke="${INK}" stroke-width="2"/><path d="M322 102L404 70L486 102Z" fill="#9fb0bd" stroke="${INK}" stroke-width="2"/>`
    +`<path d="M344 272H464V326H344Z" fill="#a5d6e8" stroke="${INK}" stroke-width="3"/><path d="M384 324H424V348H384Z" fill="#a5d6e8"/>`
    +(aan?stoet([[20,300],[120,230],[196,186]],t,5,KOUD,3,.2)+stoet(buis,t,9,KOUD,3.2,.5)+stoet([[352,300],[384,300],[398,316],...uit],t,14,KOUD,3.2,.28)+stoet([[456,300],[424,300],[410,316],...uit],t,14,KOUD,3.2,.28):'')
    +`<rect x="399" y="190" width="10" height="110" fill="url(#staal)" stroke="${INK}"/><g>${reeks(8,k=>{const a=2*Math.PI*(k/8+d*.5),c=Math.cos(a);return Math.sin(a)<0?'':`<path d="M${n(404+9*c)} 288L${n(404+34*c)} 284L${n(404+30*c+5*Math.sin(a))} 314L${n(404+8*c)} 312Z" fill="url(#staal)" stroke="${INK}"/>`;})}</g>`
    +`<g transform="rotate(90 404 164)">${generator(366,164,76,104,d)}</g>`
    +`<path d="M604 100V304" stroke="${INK}" stroke-width="2" stroke-dasharray="5 4"/><path d="M200 96H616" stroke="${INK}" stroke-width="1.2" stroke-dasharray="4 5"/><path d="M604 96l-6 12h12ZM604 306l-6 -12h12Z" fill="${INK}"/>`
    +text('Stuwmeer',90,84)+text('Stuwdam',210,64)+text('Generator',404,62)+text('Waterturbine',470,292,'start')+text('Hoogteverschil',598,206,'end')+text('Benedenstrooms',560,354);
}
/** aan: laat de stromen zien. draait: de machines werken (ingangsvermogen groter dan nul). */
export function centraleBeeld(type,t,aan,draait=aan,states){
  return ({Stoomcentrale:stoomcentrale,Gasturbinecentrale:gascentrale,Combinatiecentrale:combi,Waterkrachtcentrale:waterkracht})[type](t,aan&&draait,draait?t:0,states);
}
