// Bronprototype 4W-A. Niet aansluiten op productie voordat integratiebewijs is geleverd.
// Zelfstandig bewijs wordt niet uit alleen het eindantwoord afgeleid.
// Geen datum, klok, externe toestand of Math.random: opgaven deterministisch.
const assertInteger=(value,name,min=0,max=1000000)=>{
 if(!Number.isSafeInteger(value)||value<min||value>max)throw new RangeError(name);
 return value;
};
const pick=(seed,min,max)=>min+(seed%(max-min+1));
export const sourceVersion='4w-a-1';
export function productStrategy({tier=1,seed=1}={}){
 assertInteger(tier,'tier',1,5);assertInteger(seed,'seed',0,0xffffffff);
 const tens=pick(seed,2,8)*10,ones=pick(seed>>>5,1,9),hundreds=pick(seed>>>10,1,7)*100;
 const a=tier===1?tens:tier===2?tens+ones:tier===3?tens+ones:tier===4?hundreds+ones:hundreds+tens+ones;
 const b=tier<3?pick(seed>>>13,2,9):pick(seed>>>13,2,7)*10+pick(seed>>>17,1,9);
 const parts=[Math.floor(a/100)*100,Math.floor(a%100/10)*10,a%10].filter(x=>x!==0);
 const reverse=seed%2===1;
 // De leerling kiest tussen twee *geldige* ontledingen. Het doel is niet
 // de ene geldige keuze boven de andere te belonen.
 const alternatives=[parts,reverse?[a-b%2,b%2].filter(x=>x>0):[a]];
 // Een alternatieve verdeling moet exact a vormen en mag nul bevatten, maar
 // moet herkenbaar anders zijn dan de plaatswaardeontleding.
 const shifted=parts.length===1?[a]:[parts[0]+parts[1],...parts.slice(2)];
 const choices=[parts,shifted];
 const chosen=choices[seed%choices.length],products=chosen.map(part=>part*b);
 const expected={choice:seed%choices.length+1,parts:chosen,products,total:a*b};
 return {
  id:'rk.g.012',tier,seed,prompt:`Bereken ${a} × ${b}. Kies één van de twee gegeven ontledingen en laat de deelproducten zien.`,
  choices:choices.map((xs,i)=>({code:i+1,parts:xs})),expected,
  evidence:{choice:'keuze van een gegeven geldige ontleding',parts:'gekozen ontleding',products:'deelproducten',total:'uitkomst'},
  limits:'Geen zelfstandige vrije strategiekeuze of mondelinge verantwoording; geen automatische volledige doelclaim.'
 };
}
export function divisionMeaning({tier=1,seed=1,variant='verdelen'}={}){
 assertInteger(tier,'tier',1,5);assertInteger(seed,'seed',0,0xffffffff);
 if(!['verdelen','groeperen'].includes(variant))throw new RangeError('variant');
 const groups=pick(seed,2,9),size=pick(seed>>>5,2,12),total=groups*size;
 const sharing=variant==='verdelen',given=sharing?groups:size;
 const isGroups=sharing?false:true;
 const expected={role:isGroups?'aantal groepen':'aantal per groep',given,total,quotient:total/given,check:total};
 const prompt=sharing
  ?`Er zijn ${total} fiches voor ${given} even grote groepjes. Hoeveel fiches zitten er in één groepje?`
  :`Er zijn ${total} fiches. Maak groepjes met ${given} fiches per groep. Hoeveel groepjes ontstaan er?`;
 return {
  id:'rk.g.013',tier,seed,variant,prompt,
  expected,evidence:{role:'betekenis gevraagd getal',given:'betekenis gegeven getal',quotient:'aantal',check:'groepsaantal × groepsgrootte'},
  limits:'Slechts exact deelbare aantallen; geen delen met rest of vrije modelkeuze.'
 };
}
export function assessProduct(question,response){
 const e=question.expected;
 const choice=question.choices.find(x=>x.code===response?.choice);
 if(!choice)return {correct:false,components:{choice:false,parts:false,products:false,total:false},primaryEvidenceEligible:false};
 const numbers=xs=>Array.isArray(xs)&&xs.every(Number.isSafeInteger);
 const parts=numbers(response.parts)&&response.parts.length===choice.parts.length&&response.parts.every((n,i)=>n===choice.parts[i]);
 const products=parts&&numbers(response.products)&&response.products.length===choice.parts.length&&response.products.every((n,i)=>n===choice.parts[i]*e.total/e.parts.reduce((a,b)=>a+b,0));
 const total=Number.isSafeInteger(response.total)&&response.total===e.total;
 const components={choice:true,parts,products,total};
 return {correct:Object.values(components).every(Boolean),components,primaryEvidenceEligible:false};
}
export function assessDivision(question,response){
 const e=question.expected;
 const components={
  role:response?.role===e.role,
  given:response?.given===e.given,
  quotient:response?.quotient===e.quotient,
  check:response?.check===e.check
 };
 return {correct:Object.values(components).every(Boolean),components,primaryEvidenceEligible:false};
}
