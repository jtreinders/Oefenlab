/* De vinger op de rij — één verklarende animatie voor de hulpknoppen in Uitleg (issue #2266).

   Drie vormen van een zuur op een rij, met de pKz van elke stap ertussen. De vinger begint op de amfolyt. Staat die H⁺ af (Kz), dan
   gaat de vinger naar rechts. Neemt hij H⁺ op (Kb), dan gaat de vinger naar links. De pKz waar de vinger langs komt, heb je nodig.

   Gebruik, in uitleghulp.mjs van dit lab:
     import {ladderAnimatie} from './vinger.mjs';
     ladderAnimatie('vinger-kz', {rol: 'zuur'});   ladderAnimatie('vinger-kb', {rol: 'base'});
   Kz en Kb worden uitgerekend met rekenen.mjs van dit lab. Geen DOM. Getest met: node --test bronnen/tests/amfolyten-animaties.test.mjs */
import {kaUitPka,kbUitPkaVooraf} from './rekenen.mjs';
const INKT='#16233b', VAK='#6d28d9', ROOD='#b3261e', ZACHT='#4f5a6e', HUID='#f3c9a5';
const klem=x=>Math.max(0,Math.min(1,x)), deel=(x,a,b)=>klem((x-a)/(b-a)), glad=u=>u*u*(3-2*u), f1=x=>(+x).toFixed(1);
export const FASEN=4;
/** Het verzonnen zuur uit de hulptekst, zodat er geen antwoord van een oefenvraag in staat. */
export const STANDAARD={rol:'zuur',vormen:['H₂X','HX⁻','X²⁻'],pKz:[4,9]};
const maak=inst=>{const m={...STANDAARD,...inst};if(m.rol!=='zuur'&&m.rol!=='base')throw new Error('vinger: rol is zuur of base');return m};
/** Rekenmodel: welke stap (pKz) je nodig hebt, waar de vinger heen gaat en wat de constante wordt. */
export function reken(inst){const m=maak(inst),zuur=m.rol==='zuur',stap=zuur?1:0,p=m.pKz[stap];return {zuur,stap,p,naar:m.vormen[zuur?2:0],waarde:zuur?kaUitPka(p):kbUitPkaVooraf(p)}}
const VENSTER=[.1,.3], ZIN=[.3,.6,.7];
export function toestand(t){return {fase:ZIN.filter(g=>t>=g).length,schuif:glad(deel(t,...VENSTER)),stap:deel(t,.3,.33),pk:deel(t,.4,.46),som:deel(t,.7,.76)}}
const SUP='⁰¹²³⁴⁵⁶⁷⁸⁹', hoog=n=>(n<0?'⁻':'')+[...String(Math.abs(n))].map(c=>SUP[+c]).join('');
export const komma=x=>x.toFixed(2).replace('.',',');
/** Een getal als a × 10ⁿ met twee cijfers. */
export const wet=x=>{let e=Math.floor(Math.log10(x)+1e-9),a=x/10**e;if(a>=9.95){a/=10;e++}return `${a.toFixed(1).replace('.',',')} × 10${hoog(e)}`};
/** De vier vaste zinnen, één per fase. */
export function teksten(inst){const m=maak(inst),R=reken(inst),am=m.vormen[1];return R.zuur?[
  `Zet je vinger op ${am}. Voor Kz staat ${am} een H⁺ af.`,
  `Er gaat een H⁺ af, dus je gaat naar rechts. ${am} wordt ${R.naar}.`,
  `Je vinger kwam langs ${komma(R.p)}. Dat is de pKz die je nodig hebt. De ${komma(m.pKz[0])} hoort bij een ander zuur: ${m.vormen[0]}.`,
  `Kz = 10 tot de macht −${komma(R.p)}. Dat is ${wet(R.waarde)}.`
 ]:[
  `Zet je vinger op ${am}. Voor Kb neemt ${am} een H⁺ op.`,
  `Er komt een H⁺ bij, dus je gaat naar links. ${am} wordt ${R.naar}.`,
  `Je vinger kwam langs ${komma(R.p)}. Dat is de pKz van het zuur ${R.naar}, nog geen pKb. Je moet dus omrekenen.`,
  `Kb = Kw / Kz van ${R.naar} = 10⁻¹⁴ / 10 tot de macht −${komma(R.p)}. Dat is ${wet(R.waarde)}.`
 ]}
const X=[52,180,308], Y=84;
const hand=(x,y)=>`<g data-vinger transform="translate(${f1(x)} ${f1(y)})"><path d="M0 0q-7 0 -7 7V30q-7 12 -3 22q4 10 14 10h6q12 0 13 -12V32q0 -7 -6 -7q-1 -6 -7 -5q-2 -4 -8 -2V7q-1 -7 -2 -7z" fill="${HUID}" stroke="${INKT}" stroke-width="2" stroke-linejoin="round"/><path d="M8 27v13M16 25v13" stroke="${INKT}" stroke-width="1.5"/></g>`;
/** Tekent het beeld op tijdstip t. Geeft {svg, tekst} terug, zoals gedeeld/uitleghulp.js vraagt. */
export function beeld(t,inst){
  const m=maak(inst),R=reken(inst),S=toestand(t),doel=R.zuur?2:0;
  let s=`<svg viewBox="0 0 360 236" xmlns="http://www.w3.org/2000/svg" font-family="inherit"><text x="180" y="20" font-size="15" text-anchor="middle" fill="${INKT}">naar rechts: steeds één H⁺ eraf</text>`;
  m.pKz.forEach((p,i)=>{const aan=i===R.stap&&S.pk>0,a=X[i]+39,b=X[i+1]-39,mid=(a+b)/2,kleur=aan?ROOD:ZACHT;
    s+=`<path d="M${a} ${Y}H${b-3}m-7 -6l8 6l-8 6" fill="none" stroke="${kleur}" stroke-width="${aan?4:2.5}"/>`;
    if(aan)s+=`<rect x="${mid-27}" y="${Y-42}" width="54" height="28" rx="6" fill="#fff" stroke="${ROOD}" stroke-width="2.5" opacity="${f1(S.pk)}"/>`;
    s+=`<text data-pkz="${i}"${aan?' data-aan':''} x="${mid}" y="${Y-21}" font-size="19" font-weight="700" text-anchor="middle" fill="${kleur}">${komma(p)}</text>`});
  m.vormen.forEach((v,i)=>{const op=i===1||(i===doel&&S.stap>0);s+=`<rect x="${X[i]-34}" y="${Y-20}" width="68" height="40" rx="8" fill="${op?'#ece3ff':'#fff'}" stroke="${op?VAK:INKT}" stroke-width="${op?3:2}"/><text x="${X[i]}" y="${Y+7}" font-size="19" font-weight="700" text-anchor="middle" fill="${INKT}">${v}</text>`});
  /* het H⁺ dat eraf gaat of erbij komt, op de plek van de vinger */
  const vx=X[1]+(X[doel]-X[1])*S.schuif;
  s+=hand(vx,Y+24);
  if(S.schuif>0&&S.fase<2){const u=S.schuif,x=(X[1]+X[doel])/2,y=R.zuur?Y+96+8*u:Y+112-8*u;s+=`<g data-h><circle cx="${f1(x)}" cy="${f1(y)}" r="15" fill="#fff" stroke="${INKT}" stroke-width="1.6"/><text x="${f1(x)}" y="${f1(y+5)}" font-size="14" font-weight="700" text-anchor="middle" fill="${INKT}">H⁺</text><text x="${f1(x+22)}" y="${f1(y+5)}" font-size="14" fill="${INKT}">${R.zuur?'eraf':'erbij'}</text></g>`}
  if(S.som>0)s+=`<g opacity="${f1(S.som)}"><text x="180" y="196" font-size="16" text-anchor="middle" fill="${INKT}">${R.zuur?`Kz van ${m.vormen[1]} = 10<tspan font-size="14" dy="-6">−${komma(R.p)}</tspan>`:`Kb van ${m.vormen[1]} = 10<tspan font-size="14" dy="-6">−14</tspan><tspan dy="6"> / 10</tspan><tspan font-size="14" dy="-6">−${komma(R.p)}</tspan>`}</text><text data-uitkomst x="180" y="224" font-size="19" font-weight="700" text-anchor="middle" fill="${ROOD}">= ${wet(R.waarde)}</text></g>`;
  return {svg:s+'</svg>',tekst:teksten(inst)[S.fase]};
}
/** Registreert de animatie onder een naam. Doet niets buiten de browser (of het controlescript). */
export function ladderAnimatie(naam,inst){
  if(typeof window==='undefined'||!window.UitlegHulp)return;const R=reken(inst);
  window.UitlegHulp.animaties[naam]={duur:19000,fasen:FASEN,naam:`Drie vormen van een zuur op een rij. De vinger gaat van de middelste vorm naar ${R.zuur?'rechts':'links'} en wijst zo de goede pKz aan.`,teken:t=>beeld(t,inst)};
}
