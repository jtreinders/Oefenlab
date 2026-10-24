/* Zelfstandig toepassen en contexten; pure taakbouwers en exacte controles. */
(function(root){
'use strict';
const node=typeof module!=='undefined'&&module.exports;
const E=node?require('./exact.js'):root.KwadratischeExact;
const S=node?require('./tussenstappen.js'):root.KwadratischeStappen;
const G=node?require('./niveaus.js'):root.KwadratischeNiveaus;
const M=node?require('./methodekeuze.js'):root.KwadratischeMethodekeuze;
const F=node?require('./formules.js'):root.KwadratischeFormule;
const g=F.getal,inv=F.invul;
const names={'worteltrekken':'Worteltrekken',ontbinden:'Ontbinden in factoren','kwadraat-afsplitsen':'Kwadraat afsplitsen','abc-formule':'Abc-formule'};
const reasons=[['geenx','Na herleiden ontbreekt de x-term.'],['volledig','Ik herken een volledig kwadraat met rechterlid 0.'],['factorx','Ik kan x buiten haakjes halen.'],['rationaal','Ik kan rationale factoren vinden.'],['reeel','Reële lineaire factoren zijn mogelijk, eventueel na wortels bepalen.'],['afsplitsen','Ik kan met de halve x-coëfficiënt een volledig kwadraat maken.'],['algemeen','De abc-formule werkt voor elke kwadratische vergelijking met a ≠ 0.']].map(([value,label])=>({value,label}));
const number=s=>{const v=E.parse(s);return v.a[0]/v.a[1]+v.b[0]/v.b[1]*Math.sqrt(v.n);};
const rounded=(s,d)=>Number(number(s).toFixed(d));
const result=(correct,feedback,valid=true,field=0)=>({valid,correct,feedback,field});
const valuesFor=xs=>xs.length?xs:['geen'];
function exactSet(values,expected,mode='exact',digits=2){
 const actual=values.filter(v=>v.trim());
 if(!actual.length)return result(false,'Vul een antwoord in, of typ geen als er geen oplossingen zijn.',false);
 if(actual.length===1&&actual[0].trim().toLowerCase()==='geen')return result(expected.length===0,expected.length?'Er zijn wel oplossingen. Onderzoek de vergelijking opnieuw.':'Er zijn inderdaad geen oplossingen.');
 for(let i=0;i<values.length;i++){if(!values[i].trim())continue;try{if(mode==='afgerond'){if(!/^[+\-−]?\d+(?:[.,]\d+)?$/.test(values[i].trim()))throw Error('Typ een decimale benadering met een komma of punt.');}else E.parse(values[i]);}catch(error){return result(false,error.message,false,i);}}
 let correct;if(mode==='afgerond'){
  const used=new Set(),want=expected.map(v=>rounded(v,digits));
  correct=actual.length===want.length&&actual.every(s=>{const n=Number(s.replace(',','.').replace('−','-')),i=want.findIndex((v,j)=>!used.has(j)&&v===n);if(i<0)return false;used.add(i);return true;});
 }else correct=E.compareSets(actual,expected);
 return result(correct,correct?'Alle gevraagde waarden kloppen.':mode==='afgerond'?'Rond pas aan het einde af op '+digits+' decimalen. Controleer alle gevraagde waarden.':'Geef alle verschillende oplossingen exact, ieder één keer. Controleer de tekens en vergeet de minmogelijkheid niet.');
}
function modelEquation(value,coefficients){
 try{
  const p=S.equation(value).p,{a,b,c}=coefficients,w=[c,b,a];
  const correct=p[2][0]!==0&&p.every((v,i)=>BigInt(v[0])*BigInt(a)*BigInt(p[2][1])===BigInt(p[2][0])*BigInt(w[i])*BigInt(v[1]));
  return result(correct,correct?'Je vergelijking beschrijft het model.':'Werk jouw vergelijking uit. Controleer welke grootheden worden vermenigvuldigd en welke doelwaarde rechts hoort.');
 }catch(error){return result(false,error.message,false);}
}
function makeStage(id,title,prompt,labels,answers,hints,assess,options={}){return {id,title,prompt,labels,answers,hints:[...hints,'Antwoord: '+answers.map(F.antwoord).join(' ; ')],assess,...options};}
function domainReason(roots,valid){return !roots.length?'noreel':roots.length===valid.length?'alle':'buiten';}
function context(type='oppervlakte',level='basis',rng=Math.random){
 if(!['oppervlakte','beweging','opbrengst'].includes(type)||!['basis','gevorderd','uitdaging'].includes(level))throw Error('Onbekende context of niveau.');
 const pick=xs=>xs[Math.floor(rng()*xs.length)],chall=level==='uitdaging',basic=level==='basis';
 let a,b,c,story,model,unit,quantity,domain,accept,meta;
 if(type==='oppervlakte'){
  const d=pick([1,2,3,4,5]),r=pick([2,3,4,5,6,7]),w=chall?pick([1,2]):0,extra=basic?0:pick([1,2]);
  const area=(r+2*w)*(r+d+2*w)+extra;
  a=1;b=d+4*w;c=2*w*(d+2*w)-area;
  story='Een rechthoekig terras heeft een korte zijde x meter. De lange zijde is '+d+' meter langer.'+(w?' Rondom het terras ligt een pad van '+w+' meter breed. Terras en pad samen hebben een oppervlakte van '+area+' m².':' De oppervlakte is '+area+' m².')+' Bepaal de korte zijde van het terras.';
  model=F.vergelijking(F.product(1,[F.veelterm(0,1,2*w),F.veelterm(0,1,d+2*w)]),g(area));unit='m';quantity='korte zijde';domain='x > 0: een lengte moet positief zijn.';accept=x=>x>0;meta={d,r,w,area};
 }else if(type==='beweging'){
  const grav=5,t0=pick([2,3,4]),h0=chall?20:pick([0,5,10]);
  const n=basic?pick([0,1,4]):chall?pick([-2,2,3,t0*t0+1,t0*t0+2]):pick([-1,2,3]);
  const target=h0+grav*(t0*t0-n);a=-grav;b=2*grav*t0;c=h0-target;
  story='Een karretje beweegt over een baan. Het hoogtemodel is h(x) = '+F.veelterm(-grav,b,h0)+', met h in meter en x de tijd in seconden na de start. Het model geldt voor x ≥ 0 zolang h ≥ 0. Op welke tijd(en) is het karretje op '+target+' meter hoogte? Een gevraagde hoogte kan ook onbereikbaar zijn.';
  model=F.vergelijking(F.veelterm(-grav,b,h0),g(target));unit='s';quantity='tijd';domain='x ≥ 0: alleen tijden vanaf de start tellen. De gevraagde hoogte is niet negatief.';accept=x=>x>=0;meta={g:grav,t0,h0,n,target};
 }else{
  const k=pick([1,2,3]),B=pick([18,24,30]),r=pick([2,3,4]),p0=chall?pick([2,3,4]):0;
  const target=(p0+r)*(B-k*r)+(basic?0:1);a=-k;b=B-k*p0;c=p0*B-target;
  story=chall?'Een vereniging verhoogt een prijs van '+p0+' euro met x euro. Volgens haar model worden dan '+F.termen([[B,''],[-k,'x']])+' kaarten verkocht. De verwachte omzet is prijs maal aantal kaarten. Welke prijsverhoging(en) leveren volgens dit model '+target+' euro omzet op?':'Een vereniging onderzoekt een toegangsprijs van x euro. Volgens haar model is het verwachte aantal verkochte kaarten '+F.termen([[B,''],[-k,'x']])+'. De verwachte omzet is prijs maal aantal kaarten. Bij welke prijs of prijzen is die omzet '+target+' euro?';
  story+=' De prijs of prijsverhoging mag niet negatief zijn; ook het verwachte aantal kaarten moet minstens 0 zijn. Dit is een schattingsmodel, geen eis van een geheel aantal kaarten.';
  model=F.vergelijking(F.product(1,[F.termen([[1,'x'],[p0,'']]),F.termen([[B,''],[-k,'x']])]),g(target));unit='euro';quantity=chall?'prijsverhoging':'toegangsprijs';domain='0 ≤ x ≤ '+g([B,k])+': geen negatieve '+quantity+' en geen negatief verwacht aantal kaarten.';accept=x=>x>=0&&x<=B/k;meta={B,k,r,p0,target};
 }
 const roots=E.quadraticRoots(a,b,c),valid=roots.filter(v=>accept(number(v)));
 const decimals=chall?2:1,mode=!basic&&(chall||rng()<.5)?'afgerond':'exact';
 story+=' Gebruik x voor de '+quantity+'. Geef uiteindelijk '+(mode==='exact'?'een exact antwoord':'een decimale benadering op '+decimals+' decimalen')+' in '+unit+'.';
 const coef={a,b,c},D=b*b-4*a*c,reason=domainReason(roots,valid),domainOptions=[{value:'alle',label:'Alle wiskundige oplossingen voldoen aan het domein.'},{value:'buiten',label:'Minstens één wiskundige oplossing ligt buiten het domein.'},{value:'noreel',label:'De vergelijking heeft geen reële oplossingen.'}];
 const final=valid.length?valid.map(v=>mode==='exact'?v:rounded(v,decimals).toFixed(decimals)):['geen'];
 const stages=[
  makeStage('model','Vergelijking opstellen','Schrijf een vergelijking bij de context. Gebruik x voor de genoemde onbekende. Je mag haakjes gebruiken of al uitwerken.',['Vergelijking'],[model],['Bepaal welke grootheden je moet vermenigvuldigen of welke doelwaarde bij het model hoort.','Gebruik de beschreven '+quantity+' als onbekende x.','Schrijf eerst de betekenis van de twee kanten op. Verander daarna beide kanten met dezelfde bewerking.'],v=>modelEquation(v[0]||'',coef)),
  makeStage('algebra','Vergelijking oplossen','Los de vergelijking algebraïsch op. Geef hier álle reële oplossingen exact, ook als een oplossing later niet in de context past. Typ geen als er geen reële oplossingen zijn.',['Eerste oplossing','Tweede oplossing'],[...valuesFor(roots),...(!roots.length?['']:[])].slice(0,2),['Kies zelf een passende oplossingsmethode.','Voor de herleide vergelijking is D = '+g(D)+'.','Bewaar wortels en breuken exact. Een negatieve oplossing kan wiskundig correct zijn; filter nog niet op de context.'],v=>exactSet(v,roots)),
  makeStage('domein','Geldigheid in de context','Kies uit de algebraïsche oplossingen de waarden die aan het domein voldoen: '+domain+' Typ geen bij geen geldige waarde. Onderbouw je selectie.',['Eerste geldige x','Tweede geldige x','Waarom deze selectie?'],[valid[0]||'geen',valid[1]||'',reason],['Lees wat x betekent. Niet elke wiskundige oplossing hoeft in het model te passen.',domain,'Beoordeel elke oplossing apart. Verwerp een negatieve lengte of tijd; controleer bij opbrengst ook het verwachte aantal kaarten.'],v=>{if(!v[2])return result(false,'Kies een onderbouwing.',false,2);const r=exactSet(v.slice(0,2),valid);return !r.correct?r:result(v[2]===reason,v[2]===reason?'Je selectie en onderbouwing passen bij het domein.':'Kies de reden die uitlegt waarom jouw selectie wel of niet afwijkt van alle algebraïsche oplossingen.');},{options:{2:domainOptions}}),
  makeStage('antwoord','Antwoord met eenheid',mode==='afgerond'?'Rond nu de geldige waarden af op '+decimals+' decimalen en kies de juiste eenheid. Rond pas aan het einde af.':'Geef de geldige waarden exact en kies de juiste eenheid. Typ geen bij geen geldige uitkomst.',['Eerste waarde','Tweede waarde','Eenheid'],[final[0],final[1]||'',unit],['Kijk welke grootheid werd gevraagd, niet alleen welk getal je hebt gevonden.','Gevraagd is de '+quantity+' in '+unit+'.','Gebruik alleen de geldige waarden. '+(mode==='afgerond'?'Rond elk daarvan af op '+decimals+' decimalen.':'Laat breuken en wortels exact staan.')],v=>{if(!v[2])return result(false,'Kies een eenheid.',false,2);const r=exactSet(v.slice(0,2),valid,mode,decimals);return !r.correct?r:result(v[2]===unit,v[2]===unit?'Het antwoord heeft de gevraagde nauwkeurigheid en eenheid.':'Controleer de eenheid van de gevraagde grootheid. Een lengte heeft bijvoorbeeld m, geen m².');},{options:{2:['m','m²','s','euro'].map(value=>({value,label:value}))}})
 ];
 // Altijd twee invulvakken bij oplossingen, ook wanneer er één oplossing is.
 stages[1].answers=[roots[0]||'geen',roots[1]||''];stages[1].hints[3]='Antwoord: '+stages[1].answers.map(F.antwoord).join(' ; ');
 return {kind:'context-'+type,type,level,a,b,c,D,story,question:'',normalQuestion:G.format([[c,1],[b,1],[a,1]])+' = 0',model,unit,quantity,domain,meta,roots,validRoots:valid,mode,decimals,stages,conclusion:v=>valid.length?'Geldige waarden voor de '+quantity+': '+v.slice(0,2).filter(Boolean).join(' en ')+' '+unit+'.':'De gevraagde waarde wordt binnen dit model en domein niet bereikt.'};
}
function validReasons(method,{a,b,c}){
 const D=b*b-4*a*c;if(method==='abc-formule')return ['algemeen'];if(method==='kwadraat-afsplitsen')return ['afsplitsen'];
 if(method==='worteltrekken')return [...(b===0?['geenx']:[]),...(D===0?['volledig']:[])];
 return [...(c===0?['factorx']:[]),...(D>=0&&Number.isInteger(Math.sqrt(D))?['rationaal']:[]),...(D>=0?['reeel']:[])];
}
function method(level='basis',rng=Math.random,fixture){
 let p=fixture;if(!p){if(level==='basis'){const x=M.create(M.METHODS[Math.floor(rng()*4)],rng);p={...x.coefficients};}else p=G.generate(G.kinds[Math.floor(rng()*G.kinds.length)],level,rng);}
 const {a,b,c}=p,coef={a,b,c},D=b*b-4*a*c,roots=E.quadraticRoots(a,b,c);
 const normalQuestion=G.format([[c,1],[b,1],[a,1]])+' = 0';
 const preferred=M.METHODS.find(m=>M.assess(coef,m).efficient)||'abc-formule';
 const task={kind:'methode-toepassen',level,a,b,c,roots,question:p.question||normalQuestion,normalQuestion,stages:[]};
 function configure(chosen){
  if(chosen==='abc-formule'){
   task.stages[1]=makeStage('toepassen','Aanpak toepassen: discriminant','Bereken D voor de zichtbare herleide vergelijking.',['Discriminant D'],[String(D)],['Lees a, b en c inclusief tekens af.','Vul '+inv(b)+'² − 4 · '+inv(a)+' · '+inv(c)+' in.','Bereken het kwadraat en het product apart.'],v=>{try{E.parse(v[0]);return result(E.equivalent(v[0],String(D)),'Controleer D = b² − 4ac, inclusief de tekens.');}catch(e){return result(false,e.message,false);}});
  }else if(chosen==='kwadraat-afsplitsen'){
   const t=S.create('kwadraat',coef),i=t.stages.findIndex(s=>s.id==='kwadraat'),s=t.stages[i];
   task.stages[1]={...s,id:'toepassen',title:'Aanpak toepassen: kwadraat vormen',assess:v=>S.evaluate(t,i,v)};
  }else if(chosen==='worteltrekken'){
   const answer=b===0?g([-c,a]):'0';
   task.stages[1]=makeStage('toepassen','Aanpak toepassen: kwadraat isoleren','Welke waarde staat rechts als het herkende kwadraat alleen links staat? Deel zo nodig eerst door a. Bij een volledig kwadraat met D = 0 is het rechterlid 0.',['Rechterlid van het kwadraat'],[answer],['Isoleer eerst het volledige kwadraat.',(a===1?'Hier is a = 1: je hoeft niet te delen.':'Deel alle termen door '+g(a)+'.'),'Een positief rechterlid geeft twee wortelmogelijkheden, nul één en een negatief rechterlid geen reële oplossing.'],v=>{try{E.parse(v[0]);return result(E.equivalent(v[0],answer),'Controleer het delen door a en de constante aan de rechterkant.');}catch(e){return result(false,e.message,false);}});
  }else{
   const t=S.create('kwadraat',coef),i=t.stages.findIndex(s=>s.id==='wortels');
   // Lineaire nulvergelijkingen hebben dezelfde oplossingenset als de twee reële factoren.
   task.stages[1]=makeStage('toepassen','Aanpak toepassen: nulproductregel','Schrijf de lineaire nulvergelijkingen bij de factoren. Eén vak mag leeg bij één verschillende oplossing. Ook irrationale factoren zijn mogelijk; die aanpak vraagt meer werk.',['Eerste nulvergelijking','Tweede nulvergelijking'],[...roots.map(r=>'x = '+r),...roots.length===1?['']:[]].slice(0,2),['Een product is nul als minstens één factor nul is.','Stel beide factoren afzonderlijk gelijk aan nul.','Bij irrationale nulpunten moet je die wortels eerst exact bepalen; abc of afsplitsen kan dan korter zijn.'],v=>S.evaluate(t,i,v));
  }
 }
 const first=makeStage('keuze','Methode kiezen en onderbouwen','Bedenk zo nodig eerst de herleide vorm. Kies een methode en de wiskundige reden voor jouw keuze. Je mag de reden in eigen woorden aanvullen.',['Oplossingsmethode','Wiskundige onderbouwing','Eigen toelichting (optioneel)'],[preferred,validReasons(preferred,coef)[0],''],['Bekijk de vorm: een los kwadraat, factoren, een volledige kwadraatvorm of een algemene veelterm.','Onderzoek eerst of een korte aanpak mogelijk is.','Een langere geldige methode is niet wiskundig fout. Kies wel een reden die bij jouw methode en deze vergelijking past.'],v=>{
  if(!M.METHODS.includes(v[0])||!v[1])return result(false,'Kies een methode en een onderbouwing.',false);
  const assessment=M.assess(coef,v[0]);if(!assessment.valid)return result(false,assessment.feedback);
  if(!validReasons(v[0],coef).includes(v[1]))return result(false,'Die reden onderbouwt jouw gekozen methode bij deze vergelijking nog niet. Bekijk de vorm en de tekens.');
  const others=M.METHODS.filter(m=>m!==v[0]&&M.assess(coef,m).valid).map(m=>names[m]+(M.assess(coef,m).efficient?' (efficiënt)':' (geldig, mogelijk langer)'));
  return result(true,assessment.feedback.replace(/^Goed\.\s*/,'')+' Andere correcte mogelijkheden: '+others.join(', ')+'.');
 },{options:{0:M.METHODS.map(value=>({value,label:names[value]})),1:reasons},textareas:[2],onAccept:v=>configure(v[0])});
 task.stages=[first,null,makeStage('oplossingen','Vergelijking oplossen','Gebruik jouw aanpak om de oplossingen af te maken. Geef alle verschillende oplossingen exact. Typ geen bij geen reële oplossingen.',['Eerste oplossing','Tweede oplossing'],[roots[0]||'geen',roots[1]||''],['Maak x vrij en houd beide wortelmogelijkheden in het oog.','Controleer elke gevonden waarde in de beginvergelijking.','Vul elke verschillende oplossing één keer in. Een langere correcte aanpak blijft goed.'],v=>exactSet(v,roots))];configure(preferred);
 return task;
}
function mixed(level='basis',count=14,rng=Math.random){
 if(!Number.isInteger(count)||count<7||count>50)throw Error('Een reeks bevat 7 tot 50 opgaven.');
 const rows=Array.from({length:count},(_,i)=>G.generate(G.kinds[i%G.kinds.length],level,rng));
 if(level!=='basis')for(const [j,u] of [[0,1.5/11],[1,3.5/11],[2,4.5/11]])rows[j]=G.generate('abc',level,()=>u);
 for(let i=rows.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[rows[i],rows[j]]=[rows[j],rows[i]];}
 return rows.map((p,i)=>({...p,position:i+1,seriesSize:count}));
}
const api=Object.freeze({context,method,mixed,exactSet,modelEquation,number,rounded,validReasons});if(node)module.exports=api;root.KwadratischeToepassen=api;
})(globalThis);
