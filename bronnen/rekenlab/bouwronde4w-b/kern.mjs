// Rekenlab 4W-B: standalone broncontracten voor rk.g.008 en rk.g.039.
// Niet aangesloten op de productiegenerator. Geen automatische beheersingsclaim.
export const sourceVersion='4w-b-1';
function uint(x,name,min=0,max=0xffffffff){
 if(!Number.isSafeInteger(x)||x<min||x>max)throw new RangeError(name);
 return x;
}
const draw=(seed,min,max)=>min+(seed%(max-min+1));
const same=(xs,ys)=>Array.isArray(xs)&&xs.length===ys.length&&xs.every((x,i)=>x===ys[i]);

export function additionPlan({tier=1,seed=1}={}){
 uint(tier,'tier',1,5);uint(seed,'seed');
 const a=tier===1?draw(seed,11,45):tier===2?draw(seed,42,78):tier===3?draw(seed,126,398):tier===4?draw(seed,1126,4498):draw(seed,1125,4499);
 let b=tier===1?draw(seed>>>4,11,35):tier===2?draw(seed>>>4,14,39):tier===3?draw(seed>>>4,128,395):tier===4?draw(seed>>>4,1153,3988):draw(seed>>>4,1281,3999);
 const base=tier<=2?10:tier===3?100:1000;
 if(b%base===0)b++; // twee werkelijk verschillende rekenroutes, ook bij ronde getallen
 const roundUp=Math.ceil(b/base)*base;
 const toward=roundUp-b;
 // Twee verschillende geldige rekenroutes: splitsen in grotere/kleinere
 // plaatswaarde en compenseren naar een rond getal. Beide zijn correct.
 const split=b-b%base,remain=b%base;
 const plans=[
  {id:'splitsen',steps:[a+split,a+split+remain],parts:[split,remain]},
  {id:'compenseren',steps:[a+roundUp,a+roundUp-toward],parts:[roundUp,toward]}
 ];
 return {id:'rk.g.008',tier,seed,prompt:`Reken ${a} + ${b}. Kies een aanpak en vul de twee tussenuitkomsten in.`,
  factors:{a,b},plans,expectedTotal:a+b,
  evidence:{plan:'gekozen aangeboden aanpak',steps:'uitgevoerde tussenstappen',total:'uitkomst'},
  limits:'Aangeboden aanpak kiezen is geen bewijs voor een zelfstandig bedachte of verantwoorde aanpak.'};
}
export function assessAddition(q,response){
 const plan=q.plans.find(p=>p.id===response?.plan);
 const components={plan:!!plan,steps:!!plan&&same(response.steps,plan.steps),total:response?.total===q.expectedTotal};
 return {correct:Object.values(components).every(Boolean),components,primaryEvidenceEligible:false};
}

const power=x=>10**x;
function fmt(amount,scale){
 const sign=amount<0?'-':'',abs=Math.abs(amount),factor=power(scale);
 return scale===0?sign+String(abs):sign+String(Math.floor(abs/factor))+','+String(abs%factor).padStart(scale,'0');
}
function columns(n,scale,width){
 return String(n*power(width-scale)).padStart(width+3,'0').split('').map(Number);
}
export function decimalAlignment({tier=1,seed=1,operation='optellen'}={}){
 uint(tier,'tier',1,5);uint(seed,'seed');
 if(!['optellen','aftrekken'].includes(operation))throw new RangeError('operation');
 const scaleA=tier<=2?1:tier===3?1:2,scaleB=tier<=2?1:tier===3?2:3;
 const unitsA=draw(seed,15,85)*power(scaleA-1)+(tier>=3?draw(seed>>>7,1,9):0);
 const unitsB=draw(seed>>>5,11,65)*power(scaleB-1)+(tier>=3?draw(seed>>>10,1,9):0);
 const width=Math.max(scaleA,scaleB),base=power(width);
 let a=unitsA*power(width-scaleA),b=unitsB*power(width-scaleB);
 if(operation==='aftrekken'&&a<b)[a,b]=[b,a];
 const lhs=fmt(a,width),rhs=fmt(b,width);
 const expected={aDigits:columns(a,width,width),bDigits:columns(b,width,width),scale:width,amount:operation==='optellen'?a+b:a-b};
 // De leerling moet zelf het aanvullen met nullen aantonen én de
 // cijferposities invullen. Een eindantwoord alleen is onvoldoende.
 return {id:'rk.g.039',tier,seed,operation,
  prompt:`Zet ${lhs} en ${rhs} onder elkaar met de komma's recht en bereken ${operation==='optellen'?'de som':'het verschil'}.`,
  operands:{a,b,scale:width},expected,
  displayResult:fmt(expected.amount,width),
  evidence:{aDigits:'uitgelijnde bovenste rij',bDigits:'uitgelijnde onderste rij',amount:'correcte uitkomst'},
  limits:'Alleen expliciet ingevoerde uitlijning, geen zelfgekozen alternatieve decimale rekenstrategie.'};
}
export function assessDecimal(q,response){
 const e=q.expected;
 const components={
  aDigits:same(response?.aDigits,e.aDigits),
  bDigits:same(response?.bDigits,e.bDigits),
  amount:response?.amount===e.amount
 };
 return {correct:Object.values(components).every(Boolean),components,primaryEvidenceEligible:false};
}
