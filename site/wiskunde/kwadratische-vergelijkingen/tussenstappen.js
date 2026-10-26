/* Controleerbare stappen; alleen exacte breuken en polynomen, geen eval. */
(function(root){
'use strict';
const E=typeof module!=='undefined'&&module.exports?require('./exact.js'):root.KwadratischeExact;
const Q=typeof module!=='undefined'&&module.exports?require('./rekenen.js'):root.Quadratic;
const F=typeof module!=='undefined'&&module.exports?require('./formules.js'):root.KwadratischeFormule;
function rat(n,d=1){if(!Number.isSafeInteger(n)||!Number.isSafeInteger(d)||!d)throw Error('Deze berekening is te groot of deelt door nul.');if(d<0){n=-n;d=-d;}let a=Math.abs(n),b=d;while(b)[a,b]=[b,a%b];return [n/(a||1),d/(a||1)];}
const add=(a,b)=>rat(a[0]*b[1]+b[0]*a[1],a[1]*b[1]);
const mul=(a,b)=>rat(a[0]*b[0],a[1]*b[1]);
const neg=a=>[-a[0],a[1]];
const eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
const text=a=>a[1]===1?String(a[0]):a[0]+'/'+a[1];
const zero=()=>[[0,1],[0,1],[0,1]];
function plus(a,b){return a.map((x,i)=>add(x,b[i]));}
function times(a,b){const out=zero();for(let i=0;i<3;i++)for(let j=0;j<3;j++){const v=mul(a[i],b[j]);if(i+j>2){if(v[0])throw Error('Gebruik hoogstens een kwadraat.');}else out[i+j]=add(out[i+j],v);}return out;}
const scale=(a,r)=>a.map(v=>mul(v,r));
const same=(a,b)=>a.every((x,i)=>eq(x,b[i]));
function polynomial(input){
 if(typeof input!=='string'||input.length>120)throw Error('Gebruik een korte uitdrukking met x.');
 const s=input.replace(/\s/g,'').replace(/−/g,'-').replace(/²/g,'^2').replace(/[×·]/g,'*');
 if(!s||!/^[0-9x+*/()^\-]+$/.test(s))throw Error('Gebruik x, gehele getallen, breuken, haakjes en + − * / of ².');
 const tokens=s.match(/\d+|./g);let i=0;
 function eat(t){if(tokens[i]===t){i++;return true;}return false;}
 function atom(){let p;if(eat('(')){p=expression();if(!eat(')'))throw Error('Sluit het haakje.');}else if(eat('x'))p=[[0,1],[1,1],[0,1]];else{const t=tokens[i++];if(!/^\d+$/.test(t||''))throw Error('Vul een getal of x in.');p=[[Number(t),1],[0,1],[0,1]];p[0]=rat(p[0][0]);}if(eat('^')){if(!eat('2'))throw Error('Alleen de macht 2 wordt ondersteund.');p=times(p,p);}return p;}
 function unary(){if(eat('+'))return unary();if(eat('-'))return scale(unary(),[-1,1]);return atom();}
 function product(){let p=unary();while(i<tokens.length){if(eat('*'))p=times(p,unary());else if(eat('/')){const q=unary();if(q[1][0]||q[2][0]||!q[0][0])throw Error('Deel alleen door een getal dat niet nul is.');p=scale(p,rat(q[0][1],q[0][0]));}else if(tokens[i]==='x'||tokens[i]==='(')p=times(p,unary());else break;}return p;}
 function expression(){let p=product();while(i<tokens.length){if(eat('+'))p=plus(p,product());else if(eat('-'))p=plus(p,scale(product(),[-1,1]));else break;}return p;}
 const p=expression();if(i!==tokens.length)throw Error('Controleer de haakjes en bewerkingen.');return p;
}
function equation(s){const sides=s.split('=');if(sides.length!==2)throw Error('Schrijf een vergelijking met één =, bijvoorbeeld x + 3 = 0.');const left=polynomial(sides[0]),right=polynomial(sides[1]);return {left,right,p:plus(left,scale(right,[-1,1]))};}
function linearSame(a,b){if(a[2][0]||b[2][0]||!a[1][0]||!b[1][0])return false;return eq(mul(a[0],b[1]),mul(b[0],a[1]));}
function radicalEquation(input){
 try{const v=equation(input);if(v.p[2][0]||!v.p[1][0])return {root:null};return {root:text(mul(neg(v.p[0]),rat(v.p[1][1],v.p[1][0])))};}catch(original){
  const sides=input.replace(/\s/g,'').replace(/−/g,'-').split('=');if(sides.length!==2)throw original;
  const parts=sides.map(s=>{
   const matches=[...s.matchAll(/(^|[+\-])(?:(\d+(?:\/\d+)?)\*?)?x(?:\/(\d+))?/g)];
   if((s.match(/x/g)||[]).length!==matches.length||matches.length>1)throw Error('Gebruik een lineaire vergelijking, bijvoorbeeld 2x + 1 = √2.');
   if(!matches.length){scalar(s);return {coefficient:[0,1],constant:s};}
   const m=matches[0],coefficient=scalar((m[1]==='-'?'-':'')+(m[2]||'1')+'/'+(m[3]||'1'));if(coefficient.b[0])throw original;
   const constant=s.slice(0,m.index)+(m[1]||'')+'0'+s.slice(m.index+m[0].length);scalar(constant);return {coefficient:coefficient.a,constant};
  });
  const coefficient=add(parts[0].coefficient,neg(parts[1].coefficient));if(!coefficient[0])return {root:null};
  return {root:'(('+parts[1].constant+')-('+parts[0].constant+'))/('+text(coefficient)+')'};
 }
}
function scalar(s){s=s.replace(/[×·]/g,'*');try{return E.parse(s);}catch(original){if(/[x]/.test(s))throw original;const p=polynomial(s);return {a:p[0],b:[0,1],n:1};}}
function scalarSame(s,t){try{const x=scalar(s),y=scalar(t);return eq(x.a,y.a)&&eq(x.b,y.b)&&(!x.b[0]||x.n===y.n);}catch{return false;}}
function numberSame(s,r){return scalarSame(s,text(r));}
// Weergave via de centrale formulemodule. De antwoorden blijven invoerbaar en worden exact gecontroleerd.
const polyText=(a,b,c)=>F.veelterm(a,b,c);
const linearText=h=>F.veelterm(0,1,h);
const g=F.getal,inv=F.invul;
function stage(id,title,prompt,labels,answers,direction,concrete,why){return {id,title,prompt,labels,answers,hints:[direction,concrete,why,'Antwoord: '+answers.map(F.antwoord).join(' ; ')]};}
function create(kind,coefficients){
 if(!['factoren','kwadraat','abc'].includes(kind))throw Error('Onbekende stappenreeks.');
 const {a,b,c}=coefficients||Q.generate(kind);
 if(![a,b,c].every(Number.isSafeInteger)||a===0||[a,b,c].some(x=>Math.abs(x)>10000))throw Error('Gebruik kleine gehele coëfficiënten en a ≠ 0.');
 const D=b*b-4*a*c,unique=E.quadraticRoots(a,b,c);
 if(D>1000000)throw Error('Deze discriminant valt buiten het ondersteunde exacte bereik.');
 const h=rat(b,2*a),k=add(mul(h,h),rat(-c,a)),minusC=rat(-c,a),bn=rat(b,a);
 const stages=[];
 if(kind==='factoren'){
  // De fase-2A-generator levert gehele wortels; geen afgeronde factoren toestaan.
  const solved=unique.map(r=>E.parse(r));if(!solved.length||solved.some(v=>v.b[0]))throw Error('Deze ontbindreeks vereist rationale wortels.');
  const r1=solved[0].a,r2=solved[1]?.a??r1;
  const f=F.product(a,[F.factor(r1)]),g2=F.factor(r2);
  stages.push(stage('factoren','Factoren bepalen','Schrijf het linkerlid als een product van twee lineaire factoren. Vul elke factor apart in. Een lineaire factor bevat x, maar geen x².',['Eerste factor','Tweede factor'],[f,g2],'Zoek twee getallen met de juiste som en het juiste product.','Eén passende factor is '+f+'. Zoek de factor die daarbij hoort.','Werk je twee factoren uit: de coëfficiënten van x², x en de constante moeten alle drie kloppen.'));
  stages.push(stage('nulproduct','Nulproductregel toepassen','Stel elke factor afzonderlijk gelijk aan nul. Verbind de twee mogelijkheden met “of”.',['Eerste vergelijking','Tweede vergelijking'],[f+' = 0',g2+' = 0'],'Een product is nul als minstens één factor nul is.','Schrijf bij beide factoren afzonderlijk = 0.','Je hoeft niet beide factoren tegelijk nul te maken. Delen door x kan een nuloplossing verliezen.'));
 }else if(kind==='kwadraat'){
  stages.push(stage('herleiden','Herleiden','Deel zo nodig door a. Zet de constante rechts. Schrijf de vergelijking met coëfficiënt 1 voor x² en zonder constante links.',['Herleide vergelijking'],[F.vergelijking(polyText(1,bn,0),g(minusC))],'Doe aan beide kanten dezelfde bewerking.',(a===1?'De constante links is ':'Na delen door '+g(a)+' wordt de constante ')+g(rat(c,a))+'. Verplaats die: rechts komt '+g(minusC)+'.','Je krijgt x² + (b/a)x = −c/a. Let op het teken bij verplaatsen.'));
  stages.push(stage('helft','De helft bepalen','Bepaal h: de helft van de coëfficiënt van x ná het delen door a.',['De helft h'],[g(h)],'Neem de helft van de hele coëfficiënt, inclusief het teken.','Bereken '+inv(bn)+' / 2.','Gebruik h = b/(2a). Halveren is delen door 2, niet kwadrateren.'));
  stages.push(stage('kwadraat','Een kwadraat vormen','Vul het bordje en het rechterlid in: (bordje)² = rechterlid. Tel h² aan beide kanten op.',['Bordje binnen het kwadraat','Rechterlid'],[linearText(h),g(k)],'Gebruik (x + h)² = x² + 2hx + h².','Tel '+inv(h)+'² aan beide kanten op.','Links vormt zich een volledig kwadraat. Rechts komt h² − c/a; verander beide kanten evenveel.'));
  if(D>=0){
   const r=F.exact('sqrt('+D+')/('+2*Math.abs(a)+')'),minusR=F.exact('-sqrt('+D+')/('+2*Math.abs(a)+')');
   const branches=[F.vergelijking(linearText(h),r)];if(D>0)branches.push(F.vergelijking(linearText(h),minusR));
   stages.push(stage('wortels','Worteltrekken','Schrijf de vergelijking(en) zonder kwadraat. Bij een positief rechterlid zijn er twee mogelijkheden. Laat bij één mogelijkheid het tweede vak leeg.',['Eerste vergelijking','Tweede vergelijking'],branches,'Een positief getal heeft een positieve én een negatieve wortelmogelijkheid.','De niet-negatieve wortel van '+g(k)+' is '+r+'.','Als u² = k > 0, dan u = √k of u = −√k. Bij k = 0 vallen de twee mogelijkheden samen.'));
  }else stages.push(stage('geen','Negatief kwadraat onderzoeken','Kan een kwadraat van een reëel getal negatief zijn? Typ nee.',['Kan dit?'],['nee'],'Denk aan het teken van een kwadraat.','Het rechterlid is '+g(k)+'.','Een reëel kwadraat is minstens nul. Een negatief rechterlid geeft geen reële oplossingen.'));
 }else{
  stages.push(stage('abc','a, b en c bepalen','Lees a, b en c af uit ax² + bx + c = 0. Neem de tekens mee.',['a','b','c'],[g(a),g(b),g(c)],'Zoek de termen met x², met x en zonder x.','De x²-term is '+polyText(a,0,0)+'. '+(Math.abs(a)===1?'Staat er geen getal voor x², dan is a gelijk aan 1 of −1.':'Het getal voor x² is a.')+' Lees daarna b en c af.','Het teken hoort bij de coëfficiënt: bij −3x is b = −3.'));
  stages.push(stage('D','Discriminant berekenen','Bereken D = b² − 4ac.',['Discriminant D'],[g(D)],'Bereken b² en 4ac eerst apart.','Hier wordt dat '+inv(b)+'² − 4 · '+inv(a)+' · '+inv(c)+'.','Het kwadraat van een negatief getal is positief. Trek het volledige product 4ac af.'));
  if(D>=0)stages.push(stage('formule','De abc-formule invullen','Vul de drie onderdelen van x = (−b ± √D)/(2a) in. De hele teller wordt door 2a gedeeld.',['−b (vóór ±)','D (onder de wortel)','2a (de noemer)'],[g(-b),g(D),g(2*a)],'Vervang de letters door hun getallen, met haakjes om negatieve waarden.','Hier is −b = '+g(-b)+'. Bereken ook de volledige noemer 2 · '+inv(a)+'.','Typ de waarde van elk benoemd onderdeel. Je mag exacte equivalente berekeningen invoeren, zoals 2*3 in plaats van 6.'));
  else stages.push(stage('geen','Negatieve discriminant onderzoeken','Er staat een negatieve waarde onder de wortel. Zijn er reële oplossingen? Typ nee.',['Reële oplossingen?'],['nee'],'Een negatief getal heeft geen reële vierkantswortel.','D = '+g(D)+' is kleiner dan nul.','De abc-formule geeft dan geen reële oplossingen.'));
 }
 stages.push(stage('oplossingen','Oplossingen geven','Geef alle verschillende oplossingen exact, zonder x =. Laat bij één oplossing het tweede vak leeg. Typ bij geen reële oplossingen “geen” in het eerste vak.',['Eerste oplossing','Tweede oplossing'],unique.length?unique:['geen'],'Maak x vrij en controleer je uitkomsten in de beginvergelijking.',D<0?'De vorige stap laat zien dat er geen reële wortels zijn. Schrijf je conclusie op.':kind==='factoren'?'Los eerst '+stages[1].answers[0]+' op.':kind==='kwadraat'?(h[0]===0?'In de wortelvergelijkingen staat x al vrij.':h[0]>0?'Trek '+g(h)+' af in de wortelvergelijkingen.':'Tel '+g(neg(h))+' op in de wortelvergelijkingen.'):(b===0?'Bereken eerst √'+D+' / '+inv(2*a)+' en de tegengestelde waarde.':'Bereken eerst ('+g(-b)+' − √'+D+') / '+inv(2*a)+' en ('+g(-b)+' + √'+D+') / '+inv(2*a)+'.'),'Gebruik breuken of exacte wortels. Bij worteltrekken vergeet je de negatieve mogelijkheid niet.'));
 const normalQuestion=polyText(a,b,c)+' = 0';
 if(coefficients?.needsRewrite){
  stages.unshift(stage('normaliseren','Eerst herleiden','Werk de haakjes uit, breng alles links en werk breuken weg. Geef een equivalente vergelijking met gehele coëfficiënten en 0 rechts. Vanaf de volgende stap gebruiken we de vereenvoudigde vorm.',['Vergelijking met 0 rechts'],[normalQuestion],'Voer aan beide kanten dezelfde bewerking uit.','Trek de termen rechts aan beide kanten af. Vermenigvuldig daarna alle termen met een gemeenschappelijke noemer.','Een niet-nul getalfactor verandert de oplossingen niet. Je mag beide kanten door een gemeenschappelijke factor delen.'));
 }
 return {kind,a,b,c,D,h,k,roots:unique,question:coefficients?.needsRewrite?coefficients.question:normalQuestion,normalQuestion:coefficients?.needsRewrite?normalQuestion:null,stages};
}
function evaluate(task,index,values){
 const s=task.stages[index];if(s.assess){if(!Array.isArray(values)||values.some(v=>typeof v!=='string'||v.length>300))return {valid:false,correct:false,feedback:'Gebruik een kort antwoord.',field:0};return s.assess(values);}
 let parsed=[];
 try{
  if(values.length!==s.labels.length||values.every(v=>!String(v).trim()))return {valid:false,correct:false,feedback:'Vul eerst deze stap in.',field:0};
  for(let i=0;i<s.labels.length;i++){
   const v=String(values[i]??'').trim();
   if(!v){if((s.id==='oplossingen'||s.id==='wortels')&&i===1){parsed.push(null);continue;}return {valid:false,correct:false,feedback:'Vul '+s.labels[i]+' in.',field:i};}
   try{parsed.push(['factoren','kwadraat'].includes(s.id)&&!(s.id==='kwadraat'&&i===1)?polynomial(v):s.id==='wortels'?radicalEquation(v):['herleiden','nulproduct','normaliseren'].includes(s.id)?equation(v):s.id==='geen'||(s.id==='oplossingen'&&v.toLowerCase()==='geen')?v.toLowerCase():scalar(v));}catch(error){return {valid:false,correct:false,feedback:'Controleer je invoer: '+error.message,field:i};}
  }
  let correct=false,feedback='Controleer de bewerking en probeer deze stap opnieuw.';
  if(s.id==='factoren'){
   correct=parsed.every(p=>p[1][0]!==0&&p[2][0]===0)&&same(times(parsed[0],parsed[1]),[[task.c,1],[task.b,1],[task.a,1]]);
   feedback='Werk beide factoren uit. Controleer zowel de som van de kruistermen als het product van de constanten.';
  }else if(s.id==='wortels'){
   const actual=parsed.filter(Boolean).map(v=>v.root),used=new Set();correct=actual.length===task.roots.length&&actual.every(v=>{const i=task.roots.findIndex((e,j)=>!used.has(j)&&v!==null&&scalarSame(v,e));if(i<0)return false;used.add(i);return true;});
   feedback='Neem beide wortelmogelijkheden. Bij een positief kwadraat hoort ook de negatieve mogelijkheid; bij nul is er maar één.';
  }else if(s.id==='normaliseren'){
   const v=parsed[0],wanted=[[task.c,1],[task.b,1],[task.a,1]];
   correct=v.right.every(x=>x[0]===0)&&v.left.every(x=>x[1]===1)&&v.left[2][0]!==0&&v.left.every((x,i)=>eq(mul(x,wanted[2]),mul(wanted[i],v.left[2])));
   feedback='Breng alle termen links, werk breuken weg en schrijf 0 rechts. Alle coëfficiënten moeten met dezelfde niet-nul factor veranderen.';
  }else if(s.id==='nulproduct'){
   const expected=task.roots.map(r=>{const v=E.parse(r);if(v.b[0])throw Error('Deze tussenstap vereist rationale wortels.');return [neg(v.a),[1,1],[0,1]];});
   if(s.id==='nulproduct'&&expected.length===1)expected.push(expected[0]);
   const actual=parsed.filter(Boolean).map(v=>v.p),used=new Set();
   correct=actual.length===expected.length&&actual.every(p=>{const i=expected.findIndex((q,j)=>!used.has(j)&&linearSame(p,q));if(i<0)return false;used.add(i);return true;});
   feedback=s.id==='nulproduct'?'Stel beide factoren afzonderlijk gelijk aan nul. Schrijf twee lineaire vergelijkingen met “of”; verlies x = 0 niet.':'Neem beide wortelmogelijkheden. Bij een positief kwadraat hoort ook de negatieve mogelijkheid; bij nul is er maar één.';
  }else if(s.id==='herleiden'){
   const wanted=[[0,1],rat(task.b,task.a),[1,1]],constant=[rat(-task.c,task.a),[0,1],[0,1]],v=parsed[0];
   correct=(same(v.left,wanted)&&same(v.right,constant))||(same(v.right,wanted)&&same(v.left,constant));
   feedback='Zorg voor coëfficiënt 1 bij x². Deel alle termen door a en verplaats de constante met het tegengestelde teken.';
  }else if(s.id==='kwadraat'){
   const wanted=[task.h,[1,1],[0,1]];
   correct=(same(parsed[0],wanted)||same(parsed[0],scale(wanted,[-1,1])))&&numberSame(values[1],task.k);
   feedback='Het bordje is x plus de halve coëfficiënt. Rechts komt h² − c/a: tel h² aan beide kanten op.';
  }else if(s.id==='oplossingen'){
   const actual=values.filter(v=>v.trim()),used=new Set();correct=task.roots.length?actual.length===task.roots.length&&actual.every(v=>{const i=task.roots.findIndex((e,j)=>!used.has(j)&&scalarSame(v,e));if(i<0)return false;used.add(i);return true;}):actual.length===1&&actual[0].trim().toLowerCase()==='geen';
   feedback='Maak x helemaal vrij. Controleer beide uitkomsten en geef elke verschillende oplossing één keer, zonder afronden.';
  }else if(s.id==='geen'){correct=parsed[0]==='nee';feedback='Een reëel kwadraat is nooit negatief; een negatieve discriminant geeft geen reële oplossingen.';}
  else{
   correct=values.every((v,i)=>scalarSame(v,s.answers[i]));
   feedback=s.id==='abc'?'Lees de coëfficiënten inclusief hun tekens af. Een ontbrekende term heeft coëfficiënt 0.':s.id==='helft'?'Halveer de coëfficiënt van x ná het delen door a. Behoud het teken.':s.id==='D'?'Gebruik b² − 4ac. Zet negatieve getallen tussen haakjes en trek het hele product af.':'Controleer −b, D en 2a afzonderlijk. De noemer is twee keer a, niet alleen a.';
  }
  if(!correct&&s.id==='abc'){
   const i=values.findIndex((v,j)=>!scalarSame(v,s.answers[j]));feedback='De coëfficiënt '+s.labels[i]+' klopt nog niet. Lees de term inclusief het teken af; bij een ontbrekende term hoort 0.';
  }
  if(!correct&&s.id==='helft'&&scalarSame(values[0],text(rat(task.b,task.a))))feedback='Je hebt de hele coëfficiënt van x ingevuld. Deel deze nog door 2.';
  if(!correct&&s.id==='D'&&scalarSame(values[0],String(task.b*task.b+4*task.a*task.c)))feedback='Je hebt 4ac opgeteld. In D = b² − 4ac trek je het volledige product 4ac af.';
  return {valid:true,correct,feedback:correct?'Deze stap klopt. '+(s.id==='oplossingen'?'Alle oplossingen zijn gecontroleerd.':'Ga door naar de volgende stap.'):feedback};
 }catch(error){return {valid:false,correct:false,feedback:error.message,field:0};}
}
function initial(task){return {task,index:0,values:task.stages.map(s=>s.labels.map(()=>'')),hints:task.stages.map(()=>0),accepted:task.stages.map(()=>false),checked:false,help:false,done:false};}
function submit(state,values){
 if(state.accepted[state.index])return {state,result:{valid:true,correct:true,feedback:'Deze stap is al goedgekeurd.'},events:[]};
 const result=evaluate(state.task,state.index,values),next={...state,values:state.values.map((v,i)=>i===state.index?[...values]:v),accepted:[...state.accepted]},events=[];
 if(result.valid){if(!next.checked){next.checked=true;events.push({type:'assessed'});}if(!result.correct)next.help=true;else{if(next.task.stages[next.index].onAccept){next.task.stages[next.index].onAccept(values);next.values[next.index+1]=next.task.stages[next.index+1].labels.map(()=>'');}next.accepted[next.index]=true;if(next.index===next.task.stages.length-1&&!next.done){next.done=true;events.push({type:'completed',independent:!next.help});}}}
 return {state:next,result,events};
}
function hint(state){if(state.accepted[state.index])return {state,message:'Deze stap is al goedgekeurd.'};const levels=[...state.hints];levels[state.index]=Math.min(4,levels[state.index]+1);return {state:{...state,help:true,hints:levels},message:state.task.stages[state.index].hints[levels[state.index]-1]};}
function advance(state){return state.accepted[state.index]&&state.index<state.task.stages.length-1?{...state,index:state.index+1}:state;}
function restart(state){return {...initial(state.task),checked:state.checked,done:state.done,help:true};}
const api=Object.freeze({polynomial,equation,create,evaluate,initial,submit,hint,advance,restart});
if(typeof module!=='undefined'&&module.exports)module.exports=api;root.KwadratischeStappen=api;
})(globalThis);
