/* Steeds dezelfde druppel — één verklarende animatie voor de hulpknoppen in Uitleg (issue #2266).

   Een buffer met evenveel zuur als base. Elke druppel natronloog zet evenveel zuur om in base.
   De verhouding base : zuur groeit eerst langzaam en aan het eind opeens hard. De pH volgt de logaritme daarvan.

   Gebruik, in titratie-uitleghulp.mjs van dit lab:
     import {druppelAnimatie} from './druppel.mjs';
     druppelAnimatie('druppel');
   Geen DOM. Getest met: node --test bronnen/tests/buffers-animaties.test.mjs */
const INKT='#16233b', ZUUR='#c9d8ff', BASE='#0f7f69', LIJN='#6d28d9', ZACHT='#4f5a6e';
const klem=x=>Math.max(0,Math.min(1,x)), deel=(x,a,b)=>klem((x-a)/(b-a)), glad=u=>u*u*(3-2*u), f1=x=>(+x).toFixed(1);
export const FASEN=4;
/** half: mmol zuur (en base) aan het begin. Eén druppel zet 1 mmol om (in de tekening uitvergroot). laat: het aantal druppels vóór de laatste. */
export const STANDAARD={half:10,laat:8};
const maak=inst=>({...STANDAARD,...inst});
/** Rekenmodel: na d druppels de hoeveelheden, de verhouding en hoeveel de pH boven pKz ligt. */
export function stand(d,inst){const m=maak(inst),base=m.half+d,zuur=m.half-d,v=base/zuur;return {base,zuur,v,boven:Math.log10(v)}}
const VENSTER=[[.08,.27],[.38,.6],[.74,.92]], ZIN=[.29,.62,.72];
/** Het aantal druppels dat op tijdstip t is omgezet: eerst één, dan snel door tot `laat`, dan nog één. */
export function druppels(t,inst){const m=maak(inst);return glad(deel(t,...VENSTER[0]))+(m.laat-1)*deel(t,...VENSTER[1])+glad(deel(t,...VENSTER[2]))}
export function toestand(t,inst){const d=druppels(t,inst);return {fase:ZIN.filter(g=>t>=g).length,d,...stand(d,inst)}}
export const komma=(x,n)=>x.toFixed(n).replace('.',',');
const verh=v=>komma(v,1).replace(',0','');
/** De vier vaste zinnen, één per fase. */
export function teksten(inst){
  const m=maak(inst),A=stand(0,inst),B=stand(1,inst),C=stand(m.laat,inst),D=stand(m.laat+1,inst);
  return [
    `Er is ${A.base} mmol base en ${A.zuur} mmol zuur. De verhouding is ${verh(A.v)}, dus de pH is gelijk aan pKz. Dan komt er een druppel natronloog bij, die 1 mmol zuur omzet.`,
    `Het wordt ${B.base} base en ${B.zuur} zuur. De verhouding is nu ${verh(B.v)}. De pH stijgt maar ${komma(B.boven-A.boven,2)}.`,
    `Veel druppels later is er ${C.base} base en ${C.zuur} zuur. De verhouding is ${verh(C.v)}. Nu komt er nog eens precies zo'n druppel bij.`,
    `De verhouding springt van ${verh(C.v)} naar ${verh(D.v)}. De pH stijgt ${komma(D.boven-C.boven,2)}. Dat is ongeveer ${Math.round((D.boven-C.boven)/(B.boven-A.boven))} keer zo veel als bij de eerste druppel.`
  ];
}
/** De grafiek: pH boven pKz tegen het aantal druppels. */
const GX=64,GY=250,GB=270,GH=96,MAX=1.4;
/** Tekent het beeld op tijdstip t. Geeft {svg, tekst} terug, zoals gedeeld/uitleghulp.js vraagt. */
export function beeld(t,inst){
  const m=maak(inst),S=toestand(t,inst),n=2*m.half,B=332,x0=14,xs=x0+B*S.base/n,px=d=>GX+GB*d/m.half,py=b=>GY-GH*b/MAX;
  let s=`<svg viewBox="0 0 360 280" xmlns="http://www.w3.org/2000/svg" font-family="inherit">`;
  /* de druppel valt vlak voordat hij werkt */
  const val=[VENSTER[0],VENSTER[2]].map(([a])=>deel(t,a-.05,a+.02)).find(u=>u>0&&u<1);
  /* de balk: base links, zuur rechts; per mmol een vakje */
  const y=36,h=30;
  s+=`<rect x="${x0}" y="${y}" width="${B}" height="${h}" fill="${ZUUR}"/><rect data-base x="${x0}" y="${y}" width="${f1(xs-x0)}" height="${h}" fill="${BASE}"/>`;
  for(let i=1;i<n;i++)s+=`<line x1="${f1(x0+B*i/n)}" y1="${y}" x2="${f1(x0+B*i/n)}" y2="${y+h}" stroke="${x0+B*i/n<xs?'#fff':INKT}" stroke-opacity=".45"/>`;
  s+=`<rect x="${x0}" y="${y}" width="${B}" height="${h}" fill="none" stroke="${INKT}" stroke-width="2"/>`;
  const af=x=>Math.abs(x-Math.round(x))<1e-6?String(Math.round(x)):komma(x,1);
  s+=`<text x="${x0}" y="88" fill="${BASE}"><tspan data-getal="base" font-size="19" font-weight="700">${af(S.base)}</tspan><tspan font-size="14"> mmol base</tspan></text><text x="${x0+B}" y="88" text-anchor="end" fill="${INKT}"><tspan data-getal="zuur" font-size="19" font-weight="700">${af(S.zuur)}</tspan><tspan font-size="14"> mmol zuur</tspan></text>`;
  if(val)s+=`<path data-druppel d="M${f1(xs)} ${f1(2+18*val)}q8 11 0 15q-8 -4 0 -15z" fill="#4d8fe0" stroke="${INKT}" stroke-width="1.4"/>`;
  s+=`<text x="${x0}" y="118" font-size="14" fill="${INKT}">base : zuur = <tspan data-getal="v" font-size="19" font-weight="700">${verh(S.v)}</tspan></text>`;
  s+=`<text x="${x0+B}" y="118" font-size="14" text-anchor="end" fill="${INKT}">pH = pKz + <tspan data-getal="boven" font-size="19" font-weight="700">${komma(S.boven,2)}</tspan></text>`;
  /* de grafiek: de lijn groeit mee */
  s+=`<path d="M${GX} ${GY-GH-6}V${GY}H${GX+GB}" fill="none" stroke="${INKT}" stroke-width="2"/><text x="${GX-8}" y="${GY+5}" font-size="14" text-anchor="end" fill="${INKT}">pKz</text><text x="${GX-8}" y="${f1(py(1)+5)}" font-size="14" text-anchor="end" fill="${INKT}">+1</text><line x1="${GX}" y1="${f1(py(1))}" x2="${GX+GB}" y2="${f1(py(1))}" stroke="${ZACHT}" stroke-dasharray="3 4"/>`;
  s+=`<text x="${GX+GB}" y="${GY+20}" font-size="14" text-anchor="end" fill="${INKT}">druppels natronloog →</text><text x="${GX+8}" y="${GY-GH+4}" font-size="14" fill="${INKT}">pH</text>`;
  /* de treden van de eerste en de laatste druppel */
  for(const [i,d] of [[0,0],[1,m.laat]]){if(S.d<d+1-1e-9)continue;const a=stand(d,inst).boven,b=stand(d+1,inst).boven;s+=`<path data-trede="${komma(b-a,2)}" d="M${f1(px(d))} ${f1(py(a))}H${f1(px(d+1))}V${f1(py(b))}" fill="none" stroke="#c2410c" stroke-width="3"/><text x="${f1(i?px(d)-6:GX)}" y="${f1(i?py((a+b)/2)-4:GY+20)}" font-size="16" font-weight="700" text-anchor="${i?'end':'start'}" fill="#a33a08">+${komma(b-a,2)}</text>`}
  let p='';for(let i=0;i<=60;i++){const d=S.d*i/60;p+=`${i?'L':'M'}${f1(px(d))} ${f1(py(stand(d,inst).boven))}`}
  s+=`<path d="${p}" fill="none" stroke="${LIJN}" stroke-width="3.5"/><circle cx="${f1(px(S.d))}" cy="${f1(py(S.boven))}" r="6" fill="${LIJN}" stroke="#fff" stroke-width="2"/>`;
  return {svg:s+'</svg>',tekst:teksten(inst)[S.fase]};
}
/** Registreert de animatie onder een naam. Doet niets buiten de browser (of het controlescript). */
export function druppelAnimatie(naam,inst){
  if(typeof window==='undefined'||!window.UitlegHulp)return;
  window.UitlegHulp.animaties[naam]={duur:21000,fasen:FASEN,naam:'Steeds dezelfde druppel natronloog bij een buffer. Eerst verandert de verhouding van base en zuur weinig, aan het eind veel. De pH volgt.',teken:t=>beeld(t,inst)};
}
