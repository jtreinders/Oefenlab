// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Bewijs uit "Onder elkaar oefenen" (site/rekenen/cijferen.js, #927).
// De motor rekent zelf na: alleen de opgave (a, b) en het eindantwoord komen binnen.
// Een som telt alleen als hij past bij een bestaande tier en structuur van de vaardigheid;
// anders is het oefening zonder bewijs. Geen nieuwe generator: de generatorversie blijft gelijk.
import {generatorVersion} from './versions.js';
import {signalsFor} from './rekenen4j/runtime.js';

export const externSkills=['rk.g.008','rk.g.009','rk.g.012','rk.g.014'];
const geheel=(x,min,max)=>Number.isSafeInteger(x)&&x>=min&&x<=max;
const cijfersVan=n=>String(n).split('').reverse().map(Number);
const tierNaarGrootte=n=>n<=100?2:n<=1000?3:n<=10000?4:5;

// Overdrachten bij optellen: 0, 1, of meer (meervoudige hergroepering = chain-carry).
export function overdrachten(a,b){
 const A=cijfersVan(a),B=cijfersVan(b);let carry=0,n=0;
 for(let i=0;i<Math.max(A.length,B.length);i++){const s=(A[i]||0)+(B[i]||0)+carry;carry=s>=10?1:0;n+=carry;}
 return n;
}
// Lenen bij aftrekken: geen, gewoon lenen, of lenen over een nul (zero-chain-borrow).
export function leensoort(a,b){
 const A=cijfersVan(a),B=cijfersVan(b);let leen=false,overNul=false;
 for(let i=0;i<A.length;i++){
  if(A[i]<(B[i]||0)){
   leen=true;let j=i+1;while(A[j]===0){overNul=true;A[j]=9;j++;}
   A[j]--;A[i]+=10;
  }
 }
 return !leen?'no-borrow':overNul?'zero-chain-borrow':'one-borrow';
}

// Zet een afgeronde som om naar een opgave in de vorm die record() verwacht.
// Geeft {q, correct} of {reden} terug.
export function externOpgave(p){
 if(!p||typeof p!=='object')return {reden:'ongeldig'};
 const {skillId,a,b,antwoord,opgaveId,deelproducten=false}=p;
 if(typeof p.eersteKeerGoed!=='boolean')return {reden:'ongeldig'};
 if(!externSkills.includes(skillId))return {reden:'vaardigheid'};
 if(typeof opgaveId!=='string'||!/^[\w:.-]{1,60}$/.test(opgaveId))return {reden:'id'};
 if(!geheel(a,0,100000)||!geheel(b,1,100000)||!geheel(antwoord,0,10000000))return {reden:'getallen'};
 let tier,variant,coverageKey,goed,data={};
 if(skillId==='rk.g.008'){
  goed=a+b;if(goed<21||goed>100000)return {reden:'bereik'};
  const n=overdrachten(a,b);coverageKey=n===0?'no-carry':n===1?'one-carry':'chain-carry';
  tier=goed<=100?(n?2:1):tierNaarGrootte(goed);variant='sum';
 }else if(skillId==='rk.g.009'){
  if(b>a||a<21)return {reden:'bereik'};
  goed=a-b;coverageKey=leensoort(a,b);
  tier=a<=100?(coverageKey==='no-borrow'?1:2):tierNaarGrootte(a);variant='difference';
 }else if(skillId==='rk.g.012'){
  goed=a*b;
  const tweecijferig=x=>x>=11&&x<=99&&x%10!==0;
  // Tier 2: tweecijferig maal één cijfer met overdracht. Tier 3: twee niet-ronde tweecijferige factoren.
  if(tweecijferig(a)&&b>=2&&b<=9&&(a%10)*b>=10)tier=2;
  else if(tweecijferig(a)&&tweecijferig(b))tier=3;
  else return {reden:'past-niet'};
  variant=deelproducten&&tier===3?'deelproducten':'product';coverageKey=variant;
 }else{
  // Exact delen door één cijfer; een rest valt buiten deze vaardigheid.
  if(b<2||b>9||a%b!==0)return {reden:'past-niet'};
  goed=a/b;
  if(goed>=11&&goed<=99&&(goed%10)*b>=10)tier=2;
  else if(goed>=101&&goed<=899&&Math.floor(goed/10)%10===0&&goed%10!==0)tier=3;
  else return {reden:'past-niet'};
  variant='controle';coverageKey=variant;
 }
 const q={questionId:'extern:'+opgaveId,skillId,tier,variant,generatorVersion,
  features:{contentKey:JSON.stringify([skillId,'extern',a,b]),coverageKey,primaryEvidenceEligible:true,
   ...(skillId==='rk.g.012'||skillId==='rk.g.014'?{coverageSignals:signalsFor({skillId,tier,variant,data})}:{})}};
 // Goed = in één keer goed: geen enkele stap fout, en het eindantwoord klopt.
 return {q,correct:antwoord===goed&&p.eersteKeerGoed===true};
}
