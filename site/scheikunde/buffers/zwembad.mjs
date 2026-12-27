/* Het zwembad en het glaasje — één verklarende animatie voor de hulpknoppen in Uitleg (issue #2266).

   Dezelfde druppel valt in een vol zwembad (HCO₃⁻) en in een bijna leeg glaasje (H₃O⁺). Alleen in het glaasje zie je verschil.

   Gebruik, in bloed-uitleghulp.mjs van dit lab:
     import {zwembadAnimatie} from './zwembad.mjs';
     zwembadAnimatie('zwembad');
   De getallen komen uit bloed-evenwicht.mjs, hetzelfde model als de grafiek. Geen DOM.
   Getest met: node --test bronnen/tests/buffers-animaties.test.mjs */
import {evenwicht} from './bloed-evenwicht.mjs';
const INKT='#16233b', WATER='#a9d3f0', DRUP='#c2410c';
const klem=x=>Math.max(0,Math.min(1,x)), deel=(x,a,b)=>klem((x-a)/(b-a)), glad=u=>u*u*(3-2*u), f1=x=>(+x).toFixed(1);
export const FASEN=4;
/** extra: hoeveel CO₂ erbij komt, in mol/L (0,010, zoals in de stap ervoor). */
export const STANDAARD={extra:.01};
/* Vereenvoudiging: een deel van het nieuwe H₃O⁺ reageert met OH⁻. Er komt dus iets meer HCO₃⁻ bij dan H₃O⁺ (0,0009 tegen 0,00033 mmol/L).
   Op 24 mmol/L zie je dat niet. Het staat in Leg me meer uit. */
/** Rekenmodel, in mmol/L: wat er was, wat er per deeltje bij komt en wat het wordt. */
export function voorraden(inst){const m={...STANDAARD,...inst},a=evenwicht(0),b=evenwicht(m.extra),mmol=x=>1000*x;
  return {hco3:{was:mmol(a.b),wordt:mmol(b.b)},h3o:{was:mmol(a.h),wordt:mmol(b.h)},erbij:mmol(b.h-a.h),keer:b.h/a.h}}
const ZIN=[.27,.6,.72];
/** Wat er op tijdstip t te zien is. val: hoe ver de druppels zijn · op: hoe ver het peil gestegen is. */
export function toestand(t){return {fase:ZIN.filter(g=>t>=g).length,druppel:glad(deel(t,.14,.26)),val:deel(t,.38,.47)**2,op:glad(deel(t,.47,.6)),merk:deel(t,.72,.78)}}
const twee=x=>{const d=Math.max(0,1-Math.floor(Math.log10(x)));return x.toFixed(d).replace(/(\.\d*?)0+$/,'$1').replace(/\.$/,'').replace('.',',')};
export const mmolL=twee;
/** De vier vaste zinnen, één per fase. */
export function teksten(inst){const V=voorraden(inst);return [
  `Het volle zwembad is HCO₃⁻: ${twee(V.hco3.was)} mmol/L. Het bijna lege glaasje is H₃O⁺: ${twee(V.h3o.was)} mmol/L.`,
  `CO₂ reageert. Er ontstaat evenveel H₃O⁺ als HCO₃⁻. In allebei valt dus dezelfde druppel: ${twee(V.erbij)} mmol/L.`,
  `In het zwembad zie je geen verschil. In het glaasje stijgt het peil flink.`,
  `HCO₃⁻ blijft ${twee(V.hco3.wordt)} mmol/L. H₃O⁺ wordt ${twee(V.h3o.wordt)} mmol/L: ruim ${Math.floor(V.keer)} keer zo veel als eerst. Het zwembad is hier veel te klein getekend.`]}
/* De tekening: het peil van het glaasje is op schaal met H₃O⁺, dat van het zwembad met HCO₃⁻. */
const ZW={x:14,b:212,top:112,onder:206,vol:80}, GL={x:268,b:66,top:92,onder:206}, SCHAAL=80;
/** Het peil in de tekening (hoogte van het water), met het model als bron. */
export function peil(t,inst){const V=voorraden(inst),u=toestand(t).op;return {zwembad:ZW.vol*(V.hco3.was+(V.hco3.wordt-V.hco3.was)*u)/V.hco3.was,glaasje:SCHAAL*(V.h3o.was+(V.h3o.wordt-V.h3o.was)*u)/V.h3o.wordt}}
/** Tekent het beeld op tijdstip t. Geeft {svg, tekst} terug, zoals gedeeld/uitleghulp.js vraagt. */
export function beeld(t,inst){
  const V=voorraden(inst),S=toestand(t),P=peil(t,inst),na=S.op>=1;
  let s=`<svg viewBox="0 0 360 262" xmlns="http://www.w3.org/2000/svg" font-family="inherit">`;
  const zy=ZW.onder-P.zwembad,gy=GL.onder-P.glaasje;
  /* zwembad met tegelrand en trapje */
  s+=`<rect data-peil="zwembad" x="${ZW.x}" y="${f1(zy)}" width="${ZW.b}" height="${f1(P.zwembad)}" fill="${WATER}"/>`;
  s+=`<path d="M${ZW.x} ${ZW.top}V${ZW.onder}H${ZW.x+ZW.b}V${ZW.top}" fill="none" stroke="${INKT}" stroke-width="3"/>`;
  s+=`<path d="M34 ${ZW.top-14}V176M52 ${ZW.top-14}V176M34 ${ZW.top-14}q-14 -6 -14 14M52 ${ZW.top-14}q-14 -6 -14 14M34 138H52M34 154H52M34 170H52" fill="none" stroke="${INKT}" stroke-width="2.4"/>`;
  for(let i=0;i<4;i++)s+=`<path d="M${72+i*38} ${142+(i%2)*26}q7 -5 14 0t14 0" fill="none" stroke="#fff" stroke-width="2"/>`;
  /* glaasje: het oude peil blijft als streepjeslijn staan */
  s+=`<rect data-peil="glaasje" x="${GL.x}" y="${f1(gy)}" width="${GL.b}" height="${f1(P.glaasje)}" fill="${WATER}"/><path d="M${GL.x} ${GL.top}V${GL.onder}H${GL.x+GL.b}V${GL.top}" fill="none" stroke="${INKT}" stroke-width="3"/>`;
  const oud=GL.onder-peil(0,inst).glaasje;
  if(S.op>0)s+=`<line x1="${GL.x-10}" y1="${f1(oud)}" x2="${GL.x+GL.b+10}" y2="${f1(oud)}" stroke="${DRUP}" stroke-width="2" stroke-dasharray="4 3"/>`;
  if(S.merk>0){const x=GL.x-14;s+=`<g opacity="${f1(S.merk)}"><path d="M${x} ${f1(oud)}V${f1(gy+3)}m-5 7l5 -8l5 8" fill="none" stroke="${DRUP}" stroke-width="2.5"/></g>`}
  /* twee even grote druppels */
  if(S.druppel>0&&S.op<=0)for(const [k,x,doel] of [['zwembad',130,zy],['glaasje',GL.x+GL.b/2,gy]]){const y=50+(doel-58)*S.val,r=S.druppel;s+=`<g data-druppel="${k}" transform="translate(${x} ${f1(y)}) scale(${f1(r)})"><path d="M0 -13q12 16 0 21q-12 -5 0 -21z" fill="${DRUP}" stroke="${INKT}" stroke-width="1.5"/></g>`}
  /* de getallen */
  for(const [k,naam,x] of [['hco3','HCO₃⁻',120],['h3o','H₃O⁺',GL.x+GL.b/2]])s+=`<text x="${x}" y="228" font-size="15" text-anchor="middle" fill="${INKT}">${naam} <tspan font-size="14">(mmol/L)</tspan></text><text data-getal="${k}" x="${x}" y="252" font-size="19" font-weight="700" text-anchor="middle" fill="${INKT}">${twee(na?V[k].wordt:V[k].was)}</text>`;
  s+=`<text x="120" y="22" font-size="15" text-anchor="middle" fill="${INKT}">vol zwembad</text><text x="352" y="22" font-size="15" text-anchor="end" fill="${INKT}">bijna leeg glaasje</text>`;
  return {svg:s+'</svg>',tekst:teksten(inst)[S.fase]};
}
/** Registreert de animatie onder een naam. Doet niets buiten de browser (of het controlescript). */
export function zwembadAnimatie(naam,inst){
  if(typeof window==='undefined'||!window.UitlegHulp)return;
  window.UitlegHulp.animaties[naam]={duur:19000,fasen:FASEN,naam:'Dezelfde druppel valt in een vol zwembad en in een bijna leeg glaasje. Alleen het peil in het glaasje stijgt zichtbaar.',teken:t=>beeld(t,inst)};
}
