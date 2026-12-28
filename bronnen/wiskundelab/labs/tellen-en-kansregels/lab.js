/* Tellen en kansregels: permutaties, combinaties, Pascal, binomium, Venndiagram, voorwaardelijke kans, voortbrengende functies. */
const {fac,nPr,nCr,kd,sup,kans,kansDiag,beeld}=KB;
const HV=['vwo','ho'],boven=(n,k)=>`${n} nCr ${k}`;
const keerRij=(n,k)=>Array.from({length:k},(_,i)=>n-i).join(' × ');

/* ---------- Oefenen: tellen ---------- */
function vSoort(){
  const C=kies([
    ()=>{const k=kies([3,4,5]);return {w:`Een cijferslot heeft ${k} ringen. Op elke ring staan de cijfers 0 tot en met 9.`,q:'Hoeveel codes zijn er?',n:10,k,vol:true,her:true};},
    ()=>{const k=kies([4,5,6,8]);return {w:`Een toets heeft ${k} vragen met elk 3 antwoorden. Je vult bij elke vraag iets in.`,q:'Op hoeveel manieren kan dat?',n:3,k,vol:true,her:true};},
    ()=>{const n=rnd(6,12);return {w:`Aan een sprint doen ${n} lopers mee. De eerste krijgt goud, de tweede zilver en de derde brons.`,q:'Hoeveel uitslagen zijn er voor de medailles?',n,k:3,vol:true,her:false};},
    ()=>{const n=rnd(7,14),k=kies([2,3]);return {w:`Uit een klas van ${n+10} leerlingen worden er ${k} gekozen. De eerste wordt ${k===2?'voorzitter en de tweede penningmeester':'voorzitter, de tweede penningmeester en de derde secretaris'}.`,q:'Op hoeveel manieren kan dat?',n:n+10,k,vol:true,her:false};},
    ()=>{const n=rnd(6,12),k=kies([2,3,4]);return {w:`Uit een groep van ${n} vrienden mogen er ${k} mee in de auto. Wie waar zit, maakt niet uit.`,q:'Hoeveel groepjes zijn er?',n,k,vol:false,her:false};},
    ()=>{const n=rnd(6,10),k=kies([2,3]);return {w:`Je kiest ${k} verschillende toppings uit ${n} voor je pizza.`,q:'Hoeveel keuzes zijn er?',n,k,vol:false,her:false};}])();
  const {n,k,vol,her}=C,a=her?n**k:vol?nPr(n,k):nCr(n,k);
  const som=her?`${n}${sup(k)}`:vol?keerRij(n,k):`(${keerRij(n,k)}) : ${k}!`;
  return {tag:'welke telregel?',ask:C.w,big:C.q,cap:['Twee vragen vooraf','Telt de volgorde mee? En mag je iets vaker kiezen?'],
    scene:f=>f>=3?beeld(her?KB.vakjes(Array(k).fill(n),{y:90})+KB.tekst(`${som} = ${a}`,200):vol?KB.vakjes(Array.from({length:k},(_,i)=>n-i),{y:90})+KB.tekst(`${som} = ${a}`,200):KB.vakjes(Array.from({length:k},(_,i)=>n-i),{y:70})+KB.tekst([`elk groepje ${fac(k)} keer geteld`,`${boven(n,k)} = ${a}`],170),som)
      :beeld(KB.vakjes(Array(k).fill(n),{y:90,toon:0})+KB.tekst(f===0?'volgorde? herhaling?':f===1?(vol?'volgorde telt':'volgorde telt niet'):(her?'herhaling mag':'geen herhaling'),200,{m:18,k:KB.BRUIN}),`${k} lege vakjes`),
    steps:[{t:'Telt de volgorde mee?',type:'keuze',hint:'Wissel in gedachten de eerste twee keuzes om. Heb je dan iets anders?',opts:[{t:'ja, omwisselen geeft iets anders',ok:vol,f:'Wissel je twee keuzes om, dan heb je hier hetzelfde groepje.'},{t:'nee, het blijft hetzelfde groepje',ok:!vol,f:'Wissel je twee keuzes om, dan krijg je hier een andere uitkomst.'}],uit:vol?'De volgorde telt.':'De volgorde telt niet.'},
      {t:'Mag je iets vaker kiezen?',type:'keuze',hint:'Kan dezelfde keuze nog een keer voorkomen?',opts:[{t:'ja, herhaling mag',ok:her,f:'Wie of wat al gekozen is, kan hier niet nog een keer.'},{t:'nee, elk ding hoogstens één keer',ok:!her,f:'Hier kan dezelfde keuze vaker voorkomen.'}],uit:her?'Elke keer weer evenveel keuzes.':'Elke keer één keuze minder.'},
      {t:'Bereken het aantal',type:'getal',hint:her?`${k} keer ${n} keuzes: ${n} tot de macht ${k}.`:vol?`Begin bij ${n} en neem steeds één minder, ${k} getallen lang.`:`Neem ${boven(n,k)} op je rekenmachine.`,velden:[{l:'aantal',a}],
        diag:[[n*k,'Je hebt n keer k gedaan. Bij elke keuze vermenigvuldig je opnieuw.'],[n**k,'Dan zou herhaling mogen.'],[nPr(n,k),'Dan telt de volgorde mee. Deel nog door het aantal volgordes.'],[nCr(n,k),'Dan telt de volgorde niet mee.'],[k**n,'Je hebt grondtal en exponent omgewisseld.']].filter(d=>d[0]!==a),tip:som,uit:`${som} = ${a}`}],
    res:`${C.w.split('.')[0]}: ${a}`};
}
function vPermutatie(){
  const alles=Math.random()<.4,n=alles?rnd(3,7):rnd(5,12),k=alles?n:rnd(2,4),a=nPr(n,k),r=Array.from({length:k},(_,i)=>n-i);
  const w=alles?kies([`Je zet ${n} verschillende boeken naast elkaar op een plank.`,`${n} bandleden gaan op een rij staan voor een foto.`,`Een playlist heeft ${n} nummers. Je speelt ze in willekeurige volgorde.`]):kies([`Uit ${n} schilderijen kies je er ${k}. Je hangt ze naast elkaar op ${k} plekken.`,`Bij een wedstrijd met ${n} boten gaat het om de eerste ${k} plaatsen.`,`Je maakt een code van ${k} verschillende letters uit ${n} letters.`]);
  return {tag:alles?'faculteit':'permutaties',ask:w,big:'Hoeveel volgordes zijn er?',cap:['Volgorde telt','Elke keer is er één keuze minder.'],
    scene:f=>beeld(KB.vakjes(r,{y:90,toon:f>=2?k:f,onder:r.map((_,i)=>`${i+1}e`)})+(f>=2?KB.tekst(`${alles?`${n}! = `:''}${a}`,210):''),`${k} plekken achter elkaar`),
    steps:[{t:'Keuzes voor de eerste plek',tussen:true,type:'getal',hint:'Er is nog niets gebruikt.',velden:[{l:'keuzes',a:n}],tip:'Alles kan nog.',uit:`${n} keuzes. Voor de tweede plek blijven er ${n-1} over.`},
      {t:'Aantal volgordes',type:'getal',hint:`Vermenigvuldig ${k} getallen: begin bij ${n} en neem steeds één minder.`,velden:[{l:'aantal',a}],diag:[[n**k,'Elke keer is er één minder over: je kunt niet twee keer hetzelfde kiezen.'],[r.reduce((x,y)=>x+y,0),'Je hebt opgeteld. Bij elke keuze horen alle volgende keuzes, dus vermenigvuldig.'],[n*k,'Vermenigvuldig de aantallen keuzes per plek.'],[nCr(n,k),'De volgorde telt hier wel mee: niet delen.']].filter(d=>d[0]!==a),tip:keerRij(n,k),uit:`${keerRij(n,k)} = ${a}`}],
    res:`${alles?`${n}!`:`${k} uit ${n}, met volgorde`}: ${a}`};
}
function vCombinatie(){
  const n=rnd(5,12),k=rnd(2,4),p=nPr(n,k),a=nCr(n,k);
  const w=kies([`Van ${n} spelers mogen er ${k} een strafschop nemen. De volgorde maakt niet uit.`,`Uit ${n} boeken kies je er ${k} voor op vakantie.`,`Een docent kiest ${k} van de ${n} leerlingen om te helpen opruimen.`,`Van ${n} steden kies je er ${k} voor een rondreis. De volgorde bepaal je later.`]);
  return {tag:'combinaties',ask:w,big:'Hoeveel verschillende groepjes zijn er?',cap:[`${k} uit ${n}, zonder volgorde`,'Tel eerst met volgorde. Deel dan door het aantal volgordes per groepje.'],
    scene:f=>beeld(KB.vakjes(Array.from({length:k},(_,i)=>n-i),{y:36,toon:f>=1?k:0})+(f>=1?KB.tekst(`met volgorde: ${p}`,125,{m:18}):'')+(f>=2?KB.tekst(`volgordes per groepje: ${k}! = ${fac(k)}`,165,{m:17,k:KB.BRUIN}):'')+(f>=3?KB.tekst(`${p} : ${fac(k)} = ${a}`,215):''),`${k} uit ${n}`),
    steps:[{t:'Tel met volgorde',tussen:true,type:'getal',hint:`Doe alsof de volgorde telt: ${k} plekken, steeds één keuze minder.`,velden:[{l:'met volgorde',a:p}],diag:[[n**k,'Je kunt niet twee keer hetzelfde kiezen.']],tip:keerRij(n,k),uit:`${keerRij(n,k)} = ${p}`},
      {t:'Volgordes per groepje',tussen:true,type:'getal',hint:`Op hoeveel manieren kun je ${k} dingen op volgorde zetten?`,velden:[{l:'volgordes',a:fac(k)}],diag:k>2?[[k,`Bij ${k} dingen zijn er meer volgordes: ${keerRij(k,k)}.`]]:[],tip:keerRij(k,k),uit:`${k}! = ${fac(k)}. Elk groepje is dus ${fac(k)} keer geteld.`},
      {t:'Aantal groepjes',type:'getal',hint:`Deel door ${fac(k)}, of gebruik ${boven(n,k)}.`,velden:[{l:'aantal',a}],diag:[[p,'Nu telt elk groepje nog dubbel. Deel door het aantal volgordes.'],[n*k,'Gebruik nCr op je rekenmachine.']].filter(d=>d[0]!==a),tip:`${p} : ${fac(k)}`,uit:`${p} : ${fac(k)} = ${a}, dus ${boven(n,k)} = ${a}`}],
    res:`${boven(n,k)} = ${a}`};
}
function vRoute(){
  const b=rnd(2,5),h=rnd(2,4),a=nCr(b+h,h);
  if(Math.random()<.4){ // een getal in de driehoek
    const n=rnd(4,7),k=rnd(1,n-1),l=nCr(n-1,k-1),r=nCr(n-1,k);
    return {tag:'driehoek van Pascal',ask:`Rij ${n-1} van de driehoek van Pascal staat in beeld. Rij ${n} nog niet.`,big:`Welk getal komt op de plek met het vraagteken?`,cap:['Driehoek van Pascal','Elk getal is de som van de twee getallen erboven. De randen zijn 1. De bovenste rij is rij 0.'],
      scene:f=>beeld(KB.pascal(n,{toon:(i,j)=>i<n?nCr(i,j):j===k?(f>=1?nCr(n,k):'?'):null,hl:(i,j)=>i===n&&j===k?2:null}),'Driehoek van Pascal'),
      steps:[{t:'Vul het getal in',type:'getal',hint:'Kijk naar de twee getallen er schuin boven.',velden:[{l:'getal',a:l+r}],diag:[[l*r,'Tel de twee getallen op, niet vermenigvuldigen.']],tip:`${l} + ${r}`,uit:`${l} + ${r} = ${l+r}`},
        {t:'Als combinatie',type:'keuze',hint:`Rij ${n}, en van links tellen vanaf 0.`,opts:hussel([{t:boven(n,k),ok:true},{t:boven(n-1,k),f:'Dat staat één rij hoger.'},{t:boven(n,k+1),f:'Je bent links bij 1 begonnen met tellen. De eerste plek is 0.'}]),uit:`${boven(n,k)} = ${l+r}`}],
      res:`${l} + ${r} = ${l+r} = ${boven(n,k)}`};
  }
  const vb=hussel([...'R'.repeat(b),...'O'.repeat(h)]).join('');
  return {tag:'routes in een rooster',ask:`Je loopt van start naar eind. Je gaat alleen naar rechts of omhoog.`,big:`Hoeveel kortste routes zijn er door een rooster van ${b} bij ${h}?`,cap:['Routes tellen',`Eén route is een rij van R (rechts) en O (omhoog). Getekend: ${vb}.`],
    scene:f=>beeld(KB.rooster(b,h,{route:f>=2?'':vb,getal:f>=2?(i,j)=>nCr(i+j,j):()=>null})+(f>=2?KB.tekst(`${boven(b+h,h)} = ${a}`,290,{m:18}):''),'Rooster met een route',306),
    steps:[{t:'Lengte van een route',tussen:true,type:'getal',hint:'Tel alle stapjes naar rechts en omhoog bij elkaar.',velden:[{l:'stappen',a:b+h}],diag:[[b*h,'Dat is het aantal hokjes. Een route heeft stappen naar rechts en omhoog.']],tip:`${b} + ${h}`,uit:`Elke route heeft ${b} + ${h} = ${b+h} stappen.`},
      {t:'Aantal routes',type:'getal',hint:`Kies welke ${h} van de ${b+h} stappen omhoog gaan.`,velden:[{l:'routes',a}],diag:[[b*h,'Dat is het aantal hokjes, niet het aantal routes.'],[2**(b+h),`Je hebt niet elke stap twee keuzes: er moeten precies ${h} stappen omhoog zijn.`],[fac(b+h),'De stappen naar rechts zijn onderling gelijk. Gebruik combinaties.']].filter(d=>d[0]!==a),tip:boven(b+h,h),uit:`${boven(b+h,h)} = ${a}`}],
    res:`rooster ${b} bij ${h}: ${a} routes`};
}
function vGroep(){
  const m=rnd(4,8),j=rnd(4,8),kind=kies([['meisjes','jongens'],['rode kaarten','blauwe kaarten'],['violisten','cellisten']]);
  if(Math.random()<.4){
    const k=rnd(2,4),tot=nCr(m+j,k),geen=nCr(j,k),a=tot-geen;
    return {tag:'ten minste één',ask:`Er zijn ${m} ${kind[0]} en ${j} ${kind[1]}. Je kiest er ${k}.`,big:`Hoeveel groepjes hebben ten minste één uit de groep ${kind[0]}?`,cap:['Ten minste één','Reken met het tegendeel: alle groepjes min de groepjes zonder.'],
      scene:f=>beeld(KB.vaas([[m,1,'A'],[j,2,'B']],{y:20})+KB.tekst([f>=1?`alle groepjes: ${tot}`:'alle groepjes: ?',f>=2?`zonder A: ${geen}`:'zonder A: ?',...(f>=3?[`${tot} − ${geen} = ${a}`]:[])],170,{m:18}),'Twee groepen A en B'),
      steps:[{t:'Alle groepjes',tussen:true,type:'getal',hint:`${k} uit ${m+j}.`,velden:[{l:'aantal',a:tot}],tip:boven(m+j,k),uit:`${boven(m+j,k)} = ${tot}`},
        {t:`Groepjes zonder ${kind[0]}`,tussen:true,type:'getal',hint:`Dan kies je alle ${k} uit de ${j} ${kind[1]}.`,velden:[{l:'aantal',a:geen}],tip:boven(j,k),uit:`${boven(j,k)} = ${geen}`},
        {t:'Ten minste één',type:'getal',hint:'Alle groepjes min de groepjes zonder.',velden:[{l:'aantal',a}],diag:[[m*nCr(m+j-1,k-1),'Zo tel je groepjes met twee of meer dubbel. Gebruik het tegendeel.']].filter(d=>d[0]!==a),tip:`${tot} − ${geen}`,uit:`${tot} − ${geen} = ${a}`}],
      res:`ten minste één: ${a}`};
  }
  const p=rnd(1,3),q=rnd(1,3),x=nCr(m,p),y=nCr(j,q);
  return {tag:'groep samenstellen',ask:`Er zijn ${m} ${kind[0]} en ${j} ${kind[1]}.`,big:`Hoeveel groepen met precies ${p} uit de groep ${kind[0]} en ${q} uit de groep ${kind[1]} zijn er?`,cap:['En is keer','Bij elk groepje A kun je elk groepje B kiezen.'],
    scene:f=>beeld(KB.vaas([[m,1,'A'],[j,2,'B']],{y:20})+KB.tekst([f>=1?`A: ${boven(m,p)} = ${x}`:'A: ?',f>=2?`B: ${boven(j,q)} = ${y}`:'B: ?',...(f>=3?[`${x} × ${y} = ${x*y}`]:[])],170,{m:18}),'Twee groepen A en B'),
    steps:[{t:`Kies de ${kind[0]}`,tussen:true,type:'getal',hint:`${p} uit ${m}, zonder volgorde.`,velden:[{l:'aantal',a:x}],tip:boven(m,p),uit:`${boven(m,p)} = ${x}`},
      {t:`Kies de ${kind[1]}`,tussen:true,type:'getal',hint:`${q} uit ${j}, zonder volgorde.`,velden:[{l:'aantal',a:y}],tip:boven(j,q),uit:`${boven(j,q)} = ${y}`},
      {t:'Alle groepen',type:'getal',hint:'Je kiest A en ook B. Bij "en" vermenigvuldig je.',velden:[{l:'aantal',a:x*y}],diag:[[x+y,'Bij elke keuze voor A horen alle keuzes voor B: vermenigvuldig.'],[nCr(m+j,p+q),'Zo tel je ook groepen met een andere verdeling mee.']].filter(d=>d[0]!==x*y),tip:`${x} × ${y}`,uit:`${x} × ${y} = ${x*y}`}],
    res:`${x} × ${y} = ${x*y} groepen`};
}
const WOORDEN=['BANAAN','ANANAS','KOFFIE','LEPEL','TOMAAT','PAPRIKA','MAMMOET','KAASSAUS','PANNENKOEK','RADAR','KOKOS','BESSEN'];
function vWoord(){
  const w=kies(WOORDEN),n=w.length,tel={};[...w].forEach(c=>tel[c]=(tel[c]||0)+1);const g=Object.entries(tel).filter(([,c])=>c>1),d=g.reduce((s,[,c])=>s*fac(c),1),a=fac(n)/d,som=g.map(([,c])=>`${c}!`).join(' × ');
  const b=Math.min(34,330/n),x0=180-n*b/2,kl=c=>{const i=g.findIndex(z=>z[0]===c);return i<0?0:Math.min(i+1,3);};
  return {tag:'gelijke letters',ask:`Je husselt de letters van het woord ${w}.`,big:'Hoeveel verschillende rijtjes zijn er?',cap:['Gelijke letters','Twee dezelfde letters omwisselen geeft hetzelfde rijtje.'],
    scene:f=>beeld([...w].map((c,i)=>KB.R(x0+i*b,50,b-3,40,{k:kl(c)})+KB.T(x0+i*b+(b-3)/2,77,c,{m:18})).join('')+KB.tekst([...(f>=1?[`${n}! = ${fac(n)}`]:[]),...(f>=2?[`dubbel geteld: ${som} = ${d}`]:[]),...(f>=3?[`${fac(n)} : ${d} = ${a}`]:[])],145,{m:18}),`De letters van ${w}`),
    steps:[{t:'Als alle letters verschillend waren',tussen:true,type:'getal',hint:`Er zijn ${n} letters.`,velden:[{l:'volgordes',a:fac(n)}],tip:`${n}!`,uit:`${n}! = ${fac(n)}`},
      {t:'Hoe vaak telt elk rijtje mee?',tussen:true,type:'getal',hint:`${g.map(([c,k])=>`De ${c} komt ${k} keer voor`).join('. ')}. ${g.length>1?'Vermenigvuldig de faculteiten.':'Neem de faculteit.'}`,velden:[{l:'keer',a:d}],diag:[[g.reduce((s,[,c])=>s+fac(c),0),'Vermenigvuldig de faculteiten, niet optellen.'],[g.reduce((s,[,c])=>s*c,1),'Neem de faculteit van elk aantal.']].filter(z=>z[0]!==d),tip:som,uit:`${som} = ${d}`},
      {t:'Aantal rijtjes',type:'getal',hint:`Deel ${fac(n)} door ${d}.`,velden:[{l:'aantal',a}],diag:[[fac(n),'Zo telt elk rijtje meer dan één keer.']],tip:`${fac(n)} : ${d}`,uit:`${n}! : (${som}) = ${a}`}],
    res:`${w}: ${a} rijtjes`};
}
function vBinomium(){
  const n=rnd(3,6),a=kies([1,1,2,3]),b=kies([1,2,3,-1,-2,5]),k=rnd(1,n-1),c=nCr(n,k),u=c*a**k*b**(n-k),fx=`(${a===1?'':a}x ${b<0?'−':'+'} ${Math.abs(b)})${sup(n)}`;
  const pa=`${a===1?'':`${a}${sup(k)} × `}`,pb=`${b<0?`(−${-b})`:b}${sup(n-k)}`;
  return {tag:'binomium van Newton',ask:`Werk ${fx} uit.`,big:`Welk getal staat er voor x${k===1?'':sup(k)}?`,cap:[fx,`In elke term is de som van de exponenten ${n}. De aantallen staan in rij ${n} van de driehoek van Pascal.`],
    scene:f=>beeld(KB.pascal(n,{toon:(i,j)=>i<n||f>=1?nCr(i,j):null,hl:(i,j)=>f>=1&&i===n&&j===n-k?2:null})+(f>=2?KB.tekst(`${u}x${k===1?'':sup(k)}`.replace('-','−'),260):''),'Driehoek van Pascal'),
    steps:[{t:'Getal uit de driehoek van Pascal',type:'getal',tussen:true,hint:`Kies ${k} keer de term met x uit ${n} haakjes: ${boven(n,k)}.`,velden:[{l:'aantal',a:c}],tip:`Rij ${n}: ${Array.from({length:n+1},(_,i)=>nCr(n,i)).join(', ')}`,uit:`${boven(n,k)} = ${c}`},
      {t:`Getal voor x${k===1?'':sup(k)}`,type:'getal',hint:`${c} keer ${a===1?'':`${a}${sup(k)} keer `}${pb}.`,velden:[{l:'getal',a:u}],diag:[[c,`Vergeet de macht van ${nl(b)} niet: die komt uit de andere ${n-k} haakjes.`],[-u,'Let op het minteken: een oneven macht van een negatief getal is negatief.'],[c*a*b**(n-k),`Ook de ${a} hoort bij de macht: (${a}x)${sup(k)}.`],[c*a**k*b,`De ${nl(b)} komt uit ${n-k} haakjes, dus neem de macht ${n-k}.`]].filter(z=>z[0]!==u),tip:`${c} × ${pa}${pb}`,uit:`${c} × ${pa}${pb} = ${nl(u)}`}],
    res:`${fx}: ${nl(u)} voor x${k===1?'':sup(k)}`};
}
/* ---------- Oefenen: kansregels ---------- */
function vKansTellen(){
  const r=rnd(3,8),w=rnd(3,8),k=rnd(2,4),j=rnd(Math.max(0,k-w),Math.min(k,r)),g=nCr(r,j)*nCr(w,k-j),t=nCr(r+w,k),p=g/t;
  return {tag:'kans met combinaties',ask:`In een vaas zitten ${r} rode en ${w} witte ballen. Je pakt er ${k} tegelijk.`,big:`Hoe groot is de kans op precies ${j} rode?`,cap:['Gunstig gedeeld door totaal','Alle grepen zijn even waarschijnlijk. Rood is R, wit is W.'],
    scene:f=>beeld(KB.vaas([[r,3,'R'],[w,0,'W']],{y:20})+KB.tekst([`gunstig: ${f>=1?g:'?'}`,`totaal: ${f>=2?t:'?'}`,...(f>=3?[`${g} : ${t} ≈ ${kd(p)}`]:[])],170,{m:18}),'Vaas met rode en witte ballen'),
    steps:[{t:'Gunstige grepen',tussen:true,type:'getal',hint:`${j} uit ${r} rode en ${k-j} uit ${w} witte.`,velden:[{l:'gunstig',a:g}],diag:[[nCr(r,j)+nCr(w,k-j),'Rood én wit: vermenigvuldig.'],[nCr(r,j),`Kies ook nog ${k-j} witte.`]].filter(d=>d[0]!==g),tip:`${boven(r,j)} × ${boven(w,k-j)}`,uit:`${boven(r,j)} × ${boven(w,k-j)} = ${nCr(r,j)} × ${nCr(w,k-j)} = ${g}`},
      {t:'Alle grepen',tussen:true,type:'getal',hint:`${k} uit alle ${r+w} ballen.`,velden:[{l:'totaal',a:t}],tip:boven(r+w,k),uit:`${boven(r+w,k)} = ${t}`},
      {t:'De kans',type:'getal',hint:'Gunstig gedeeld door totaal. Rond af op drie decimalen, of geef een breuk.',velden:[kans('kans',p)],diagFn:kansDiag(p,[[nCr(k,j)*(r/(r+w))**j*(w/(r+w))**(k-j),'Dat is met terugleggen. Hier pak je de ballen tegelijk, dus de vaas verandert.'],[j/k,'Dat is het deel rood in je greep, niet de kans.']].filter(d=>Math.abs(d[0]-p)>.0011)),tip:`${g} : ${t}`,uit:`${g} : ${t} ≈ ${kd(p)}`}],
    res:`P(${j} rood) ≈ ${kd(p)}`};
}
const VENN=[['sport','muziek','leerlingen',n=>`doen er ${n} aan sport`,n=>`spelen er ${n} een instrument`],['fiets','bus','leerlingen',n=>`komen er ${n} weleens met de fiets`,n=>`komen er ${n} weleens met de bus`],['hond','kat','gezinnen',n=>`hebben er ${n} een hond`,n=>`hebben er ${n} een kat`],['Frans','Duits','leerlingen',n=>`kiezen er ${n} Frans`,n=>`kiezen er ${n} Duits`]];
function vSom(){
  const [A,B,wie,za,zb]=kies(VENN),ab=rnd(3,15),a=rnd(5,30),b=rnd(5,30),geen=rnd(4,25),n=a+b+ab+geen,NA=a+ab,NB=b+ab,of=a+b+ab,vr=kies(['of','geen','alleen']);
  const doel=vr==='of'?of:vr==='geen'?geen:a,wat=vr==='of'?`${A} of ${B} (of allebei)`:vr==='geen'?`geen van beide`:`alleen ${A}`,p=doel/n;
  return {tag:'Venndiagram',ask:`Van de ${n} ${wie} ${za(NA)}. Ook ${zb(NB)}. Voor ${ab} geldt allebei.`,big:`Je kiest er één willekeurig. Hoe groot is de kans op ${wat}?`,cap:['Venndiagram','Begin met de overlap. Trek die af van A en van B.'],
    scene:f=>beeld(KB.venn({A,B,ab:f>=1?ab:'?',a:f>=1?a:'?',b:f>=1?b:'?',buiten:f>=2?geen:'?',hl:f>=3?(vr==='of'?'of':vr==='geen'?'niet':'A-'):''}),'Venndiagram',260),
    steps:[{t:'Vul de cirkels',type:'getal',hint:`De overlap is ${ab}. Die zit ook in de ${NA} en in de ${NB}.`,velden:[{l:`alleen ${A}`,a},{l:`alleen ${B}`,a:b}],diagFn:x=>x[0]===NA||x[1]===NB?`Trek de overlap eraf: die ${ab} horen bij allebei.`:null,tip:`${NA} − ${ab} en ${NB} − ${ab}`,uit:`${NA} − ${ab} = ${a} en ${NB} − ${ab} = ${b}`},
      {t:'Buiten de cirkels',tussen:true,type:'getal',hint:`Trek alles in de cirkels af van ${n}.`,velden:[{l:'geen van beide',a:geen}],diag:[[n-NA-NB,'Zo trek je de overlap twee keer af.']],tip:`${n} − (${a} + ${ab} + ${b})`,uit:`${n} − ${of} = ${geen}`},
      {t:'De kans',type:'getal',hint:`Deel het juiste aantal door ${n}. Rond af op drie decimalen.`,velden:[kans('kans',p)],diagFn:kansDiag(p,vr==='of'?[[(NA+NB)/n,'De overlap telt nu dubbel. Trek hem er één keer af.'],[(a+b)/n,`Bij "of" hoort de overlap van ${ab} er ook bij.`]]:vr==='alleen'?[[NA/n,`Daar zitten ook de ${ab} bij die allebei hebben.`]]:[[of/n,'Dat is de kans op minstens één van de twee.']]),tip:`${doel} : ${n}`,uit:vr==='of'?`(${NA} + ${NB} − ${ab}) : ${n} = ${of} : ${n} ≈ ${kd(p)}`:`${doel} : ${n} ≈ ${kd(p)}`}],
    res:`P(${wat}) ≈ ${kd(p)}`};
}
const TABEL=[{r:['klas 4','klas 5'],k:['bus','fiets'],w:'leerlingen',zr:['uit klas 4 komt','uit klas 5 komt'],zk:['met de bus komt','met de fiets komt']},{r:['jonger','ouder'],k:['app','krant'],w:'lezers',zr:['jonger dan 30 is','30 of ouder is'],zk:['nieuws via de app leest','nieuws in de krant leest']},{r:['vmbo','havo'],k:['wel','niet'],w:'leerlingen',zr:['op het vmbo zit','op de havo zit'],zk:['een bijbaan heeft','geen bijbaan heeft']}];
const kruis=(c,m,hl={})=>KB.tabel([['',...c.k,'totaal'],[c.r[0],m[0][0],m[0][1],m[0][0]+m[0][1]],[c.r[1],m[1][0],m[1][1],m[1][0]+m[1][1]],['totaal',m[0][0]+m[1][0],m[0][1]+m[1][1],m.flat().reduce((x,y)=>x+y,0)]],{y:50,h:46,hl,b0:92});
function vVoorwaarde(){
  const c=kies(TABEL),m=[[rnd(8,40),rnd(8,40)],[rnd(8,40),rnd(8,40)]],i=rnd(0,1),j=rnd(0,1),opRij=Math.random()<.5,n=m.flat().reduce((x,y)=>x+y,0);
  const groep=opRij?m[i][0]+m[i][1]:m[0][j]+m[1][j],g=m[i][j],p=g/groep,anders=g/(opRij?m[0][j]+m[1][j]:m[i][0]+m[i][1]);
  const geg=opRij?c.zr[i]:c.zk[j],vr=opRij?c.zk[j]:c.zr[i],hl=f=>{const h={};if(f>=1)(opRij?[1,2,3].map(k=>`${i+1},${k}`):[1,2,3].map(k=>`${k},${j+1}`)).forEach(k=>h[k]=1);if(f>=2)h[`${i+1},${j+1}`]=2;return h;};
  return {tag:'voorwaardelijke kans',ask:`De tabel gaat over ${n} ${c.w}. Je kiest één persoon. Je weet al dat die persoon ${geg}.`,big:`Hoe groot is de kans dat die persoon ${vr}?`,cap:['Voorwaardelijke kans','Wat je al weet, bepaalt de groep waar je door deelt.'],
    scene:f=>beeld(kruis(c,m,hl(f))+(f>=2?KB.tekst(`${g} : ${groep} ≈ ${kd(p)}`,275):''),'Kruistabel'),
    steps:[{t:'Hoe groot is de groep?',type:'getal',hint:`Je weet al dat de persoon ${geg}. Kijk alleen naar die ${opRij?'rij':'kolom'}.`,velden:[{l:'groep',a:groep}],diag:[[n,'Je weet al iets over de persoon. De hele groep is dus te groot.'],[g,'Dat is het vakje zelf. Je zoekt het totaal van de groep.']],tip:`Het totaal van de ${opRij?'rij':'kolom'}.`,uit:`De groep is ${groep}.`},
      {t:'De kans',type:'getal',hint:`Hoeveel van die ${groep} voldoen? Rond af op drie decimalen.`,velden:[kans('kans',p)],diagFn:kansDiag(p,[[g/n,`Je deelde door alle ${n}. Deel door de groep van ${groep}.`],[anders,'Je hebt de voorwaarde omgedraaid.']].filter(d=>Math.abs(d[0]-p)>.0011)),tip:`${g} : ${groep}`,uit:`${g} : ${groep} ≈ ${kd(p)}`}],
    res:`${g} : ${groep} ≈ ${kd(p)}`};
}
function vOnafhankelijk(){
  const n=kies([100,200,400]),pa=kies([.2,.3,.4,.5,.6]),pb=kies([.1,.2,.25,.5]),ja=Math.random()<.5,NA=Math.round(n*pa),NB=Math.round(n*pb),v=n*pa*pb;let ab=v;if(!ja){const ruim=Math.min(NA,NB);do ab=rnd(Math.max(1,NA+NB-n+1),ruim-1);while(Math.abs(ab-v)<Math.max(2,v*.15));}
  if(!Number.isInteger(v))return vOnafhankelijk();
  const [A,B,wie]=kies(VENN),p=NA/n*NB/n;
  return {tag:'onafhankelijk?',ask:`Van ${n} ${wie} horen er ${NA} bij "${A}" en ${NB} bij "${B}". Bij allebei horen er ${ab}.`,big:'Zijn deze twee gebeurtenissen onafhankelijk?',cap:['Onafhankelijk','A en B zijn onafhankelijk als P(A en B) = P(A) × P(B).'],
    scene:f=>beeld(KB.venn({A,B,ab,a:NA-ab,b:NB-ab,buiten:n-NA-NB+ab,hl:f>=1?'en':''})+(f>=1?KB.tekst(`P(A) × P(B) = ${kd(p)}`,275,{m:18}):'')+(f>=2?KB.tekst(`P(A en B) = ${kd(ab/n)}`,300,{m:18}):''),'Venndiagram',312),
    steps:[{t:'P(A) × P(B)',type:'getal',hint:`Bereken ${NA} : ${n} en ${NB} : ${n}. Vermenigvuldig ze.`,velden:[kans('P(A) × P(B)',p)],diagFn:kansDiag(p,[[NA/n+NB/n,'Vermenigvuldig de kansen, niet optellen.']]),tip:`${nl(NA/n)} × ${nl(NB/n)}`,uit:`${nl(NA/n)} × ${nl(NB/n)} = ${nl(p)}`},
      {t:'P(A en B) uit de aantallen',tussen:true,type:'getal',hint:`${ab} van de ${n} horen bij allebei.`,velden:[kans('P(A en B)',ab/n)],diagFn:kansDiag(ab/n),tip:`${ab} : ${n}`,uit:`${ab} : ${n} = ${nl(ab/n)}`},
      {t:'Conclusie',type:'keuze',hint:'Zijn de twee uitkomsten gelijk?',opts:[{t:'ja, onafhankelijk',ok:ja,f:`${nl(p)} en ${nl(ab/n)} zijn niet gelijk.`},{t:'nee, afhankelijk',ok:!ja,f:`${nl(p)} en ${nl(ab/n)} zijn wel gelijk.`}],uit:ja?`Allebei ${nl(p)}: onafhankelijk.`:`${nl(ab/n)} is niet ${nl(p)}: afhankelijk.`}],
    res:`${ja?'onafhankelijk':'afhankelijk'} (${nl(p)} en ${nl(ab/n)})`};
}
function vBayes(){
  const N=10000,c=kies([['een ziekte','ziek','gezond','test'],['spam','spam','geen spam','filter'],['een fout onderdeel','fout','goed','controle']]),basis=kies([1,2,5,10]),raak=kies([80,90,95]),vals=kies([2,5,10]),Z=N*basis/100,G=N-Z,zp=Z*raak/100,gp=G*vals/100,tot=zp+gp,p=zp/tot;
  const zeg=c[0]==='spam'?`Van alle berichten is ${basis}% spam. Het filter geeft bij ${raak}% van de spam een melding. Bij gewone berichten geeft het in ${vals}% van de gevallen ook een melding.`:c[0]==='een ziekte'?`Van alle mensen heeft ${basis}% een ziekte. De test geeft bij ${raak}% van de zieken een melding. Bij gezonde mensen geeft hij in ${vals}% van de gevallen ook een melding.`:`Van alle onderdelen is ${basis}% fout. De controle geeft bij ${raak}% van de foute onderdelen een melding. Bij goede onderdelen geeft hij in ${vals}% van de gevallen ook een melding.`;
  const wat=c[0]==='spam'?'dat het echt spam is':c[0]==='een ziekte'?'dat de persoon echt ziek is':'dat het onderdeel echt fout is';
  return {tag:'omgekeerde kans',ask:zeg,big:`Er is een melding. Hoe groot is de kans ${wat}?`,cap:['Reken met 10.000 gevallen','Aantallen zijn duidelijker dan procenten.'],
    scene:f=>beeld(KB.boom('10.000',[[c[1]==='geen spam'?'':c[1],f>=1?Z:'?'],[c[2]==='geen spam'?'niet':c[2],f>=1?G:'?']],[[['meldt',`${raak}%`,f>=2?zp:'?'],['niets',`${100-raak}%`]],[['meldt',`${vals}%`,f>=2?gp:'?'],['niets',`${100-vals}%`]]],{hl:f>=3?[[0,0],[1,0]]:[],y:16,h:230})+(f>=3?KB.tekst(`${nl(zp)} : ${nl(tot)} ≈ ${kd(p)}`,285):''),'Boom met aantallen op 10.000',300),
    steps:[{t:'Verdeel 10.000 gevallen',tussen:true,type:'getal',hint:`${basis}% van 10.000. De rest hoort bij de andere groep.`,velden:[{l:c[1],a:Z},{l:c[2],a:G}],tip:`${basis}% van 10.000`,uit:`${Z} en ${G}`},
      {t:'Hoeveel meldingen per groep?',tussen:true,type:'getal',hint:`${raak}% van ${Z} en ${vals}% van ${G}.`,velden:[{l:`melding bij ${c[1]}`,a:zp},{l:`melding bij ${c[2]}`,a:gp}],tip:'Neem van elke groep het juiste percentage.',uit:`${nl(zp)} terecht en ${nl(gp)} onterecht`},
      {t:'De omgekeerde kans',type:'getal',hint:`Welk deel van alle ${nl(tot)} meldingen is terecht? Rond af op drie decimalen.`,velden:[kans('kans',p)],diagFn:kansDiag(p,[[raak/100,`Dat is de kans op een melding als het raak is. Nu weet je de melding al.`],[zp/N,'Deel door alle meldingen, niet door 10.000.']].filter(d=>Math.abs(d[0]-p)>.0011)),tip:`${nl(zp)} : (${nl(zp)} + ${nl(gp)})`,uit:`${nl(zp)} : ${nl(tot)} ≈ ${kd(p)}`}],
    res:`${raak}% raak, toch kans ${kd(p)}`};
}
/* ---------- hoger onderwijs: voortbrengende functies ---------- */
const polyMaal=(p,q)=>{const u=Array(p.length+q.length-1).fill(0);p.forEach((a,i)=>q.forEach((b,j)=>u[i+j]+=a*b));return u;};
const polyTekst=(p,z='x')=>p.map((c,i)=>c?`${c===1&&i?'':c}${i?z+(i>1?sup(i):''):''}`:null).filter(Boolean).join(' + ');
function vVoortbrengend(){
  const m=[rnd(2,3),rnd(2,4),rnd(1,3)],P=m.map(k=>Array(k+1).fill(1)),alles=P.reduce(polyMaal),s=rnd(2,m[0]+m[1]+m[2]-2),a=alles[s],f12=polyMaal(P[0],P[1]),dr=['appels','peren',m[2]===1?'kiwi':'kiwi’s'],fx=P.map(p=>`(${polyTekst(p)})`).join('');
  return {tag:'voortbrengende functie',ask:`Je mag hoogstens ${m[0]} ${dr[0]}, ${m[1]} ${dr[1]} en ${m[2]} ${dr[2]} pakken. Fruit van dezelfde soort is gelijk.`,big:`Op hoeveel manieren pak je precies ${s} stuks?`,cap:['Voortbrengende functie','De exponent is het aantal stuks. Het getal ervoor is het aantal manieren.'],
    scene:f=>beeld(KB.tabel([['stuks',...f12.map((_,i)=>i)],['appel + peer',...f12.map(c=>f>=2?c:'?')]],{y:40,h:44,b0:104,m:15})+KB.tekst(f>=1?fx:'( … )( … )( … )',170,{m:fx.length>30?14:16})+(f>=3?KB.tekst(`${a}x${sup(s)}: ${a} manieren`,220):''),'Voortbrengende functie'),
    steps:[{t:`Welke factor hoort bij de ${dr[1]}?`,tussen:true,type:'keuze',hint:`Je pakt er 0, 1, … of ${m[1]}. Elk aantal kan op één manier.`,opts:hussel([{t:polyTekst(P[1]),ok:true},{t:`${m[1]}x`,f:'Zo zie je niet dat je er ook minder mag pakken.'},{t:polyTekst(P[1].slice(1).reduce((u,c)=>[...u,c],[0])),f:'De 1 ontbreekt: je mag ook 0 stuks pakken.'}]),uit:`${polyTekst(P[1])}`},
      {t:'Vermenigvuldig de eerste twee factoren',tussen:true,type:'getal',hint:`In (${polyTekst(P[0])})(${polyTekst(P[1])}): welke paren geven samen exponent 2?`,velden:[{l:'getal voor x²',a:f12[2]}],tip:'0 + 2, 1 + 1 en 2 + 0',uit:polyTekst(f12)},
      {t:`Getal voor x${sup(s)}`,type:'getal',hint:`Neem ook de derde factor mee: ${polyTekst(P[2])}. Tel de termen op die samen exponent ${s} geven.`,velden:[{l:'manieren',a}],diag:[[f12[s]||0,'Je hebt de derde factor nog niet meegenomen.'],[nCr(s+2,2),'Zo mag je van elke soort onbeperkt pakken. Er is een maximum.']].filter(d=>d[0]!==a),tip:Array.from({length:m[2]+1},(_,i)=>f12[s-i]||0).join(' + '),uit:`${Array.from({length:m[2]+1},(_,i)=>f12[s-i]||0).join(' + ')} = ${a}`}],
    res:`${s} stuks: ${a} manieren`};
}
const BASIS=[vSoort,vPermutatie,vCombinatie,vRoute,vGroep,vKansTellen,vSom,vVoorwaarde,vOnafhankelijk];
const LEVELS=[
  {id:1,title:'Welke telregel past?',ex:'volgorde? herhaling?',desc:'Stel twee vragen en kies de juiste berekening.',maak:vSoort},
  {id:2,title:'Permutaties',ex:'8 × 7 × 6',desc:'Tel volgordes, ook met faculteit.',maak:vPermutatie},
  {id:3,title:'Combinaties',ex:'8 nCr 3 = 56',desc:'Tel groepjes waarbij de volgorde niet telt.',maak:vCombinatie},
  {id:4,title:'Routes en Pascal',ex:'5 bij 3 → 56 routes',desc:'Tel kortste routes en gebruik de driehoek van Pascal.',maak:vRoute},
  {id:5,title:'Groepen samenstellen',ex:'en → keer',desc:'Combineer combinaties en gebruik het tegendeel bij ten minste één.',maak:vGroep},
  {id:6,niv:HV,title:'Gelijke letters',ex:'BANAAN → 60',desc:'Tel rijtjes waarin dezelfde letter vaker voorkomt.',maak:vWoord},
  {id:7,niv:HV,title:'Binomium van Newton',ex:'(2x + 3)⁴',desc:'Vind het getal voor een macht van x.',maak:vBinomium},
  {id:8,title:'Kans met combinaties',ex:'gunstig : totaal',desc:'Bereken een kans bij trekken zonder terugleggen.',maak:vKansTellen},
  {id:9,title:'Somregel en Venndiagram',ex:'A + B − overlap',desc:'Vul een Venndiagram en bereken een kans.',maak:vSom},
  {id:10,title:'Voorwaardelijke kans',ex:'P(A | B)',desc:'Deel door de groep waarvan je al iets weet.',maak:vVoorwaarde},
  {id:11,title:'Onafhankelijk?',ex:'P(A) × P(B)',desc:'Controleer of twee gebeurtenissen onafhankelijk zijn.',maak:vOnafhankelijk},
  {id:12,niv:HV,title:'De voorwaarde omkeren',ex:'melding → echt ziek?',desc:'Reken met aantallen terug van melding naar oorzaak (regel van Bayes).',maak:vBayes},
  {id:13,niv:['ho'],title:'Voortbrengende functies',ex:'(1 + x + x²)(1 + x)',desc:'Tel met het uitwerken van haakjes.',maak:vVoortbrengend},
  {id:14,title:'Alles door elkaar',ex:'kies zelf de aanpak',desc:'Alle onderdelen van jouw niveau door elkaar.',maak:()=>kies(NIV==='havo'?BASIS:NIV==='ho'?[...BASIS,vWoord,vBinomium,vBayes,vVoortbrengend]:[...BASIS,vWoord,vBinomium,vBayes])()},
];
const startBeeld=()=>beeld(KB.pascal(6,{hl:(r,k)=>r===6&&k===2?2:r===5&&(k===1||k===2)?1:null})+KB.tekst('5 + 10 = 15',262,{m:18}),'Driehoek van Pascal: 5 en 10 zijn samen 15');

/* ---------- Vrij proberen ---------- */
let V=Object.assign({modus:'tellen',n:4,k:2,r:5,p:2,a:12,ab:6,b:8,o:14},lees('vrij',{}));
/* Alle rijtjes van k letters uit n, per groepje op een regel. */
function alleRijtjes(n,k){const L='ABCDE'.slice(0,n).split(''),uit=[];const perm=a=>a.length<2?[a]:a.flatMap((x,i)=>perm([...a.slice(0,i),...a.slice(i+1)]).map(r=>[x,...r]));
  const co=(s,van)=>{if(s.length===k){uit.push(perm(s).map(r=>r.join('')));return;}for(let i=van;i<n;i++)co([...s,L[i]],i+1);};co([],0);return uit;}
function rijtjesBeeld(n,k){const g=alleRijtjes(n,k),h=Math.min(27,260/g.length);
  return beeld(KB.T(48,20,'groepje',{m:14,k:KB.BRUIN})+KB.T(210,20,'alle volgordes van dat groepje',{m:14,k:KB.BRUIN})+g.map((r,i)=>KB.R(12,30+i*h,72,h-3,{k:2,d:1.2})+KB.T(48,30+i*h+h/2+4,r[0],{m:14})+r.map((w,j)=>KB.T(116+j*43,30+i*h+h/2+4,w,{m:14})).join('')).join(''),`${g.length} groepjes met elk ${g[0].length} volgordes`,300);}
const VMODI=[['tellen','Rijtjes en groepjes'],['pascal','Driehoek van Pascal'],['venn','Venndiagram']];
function renderVrij(){
  const m=V.modus;
  $('#left').innerHTML=`<section class="card">${vrijKop('<p><i>Rijtjes en groepjes</i>: kies k dingen uit n en zie alle volgordes. <i>Driehoek van Pascal</i>: kies een plek en zie waar het getal vandaan komt. <i>Venndiagram</i>: vul vier aantallen in en vergelijk de kansen.</p>','Verander de getallen en kijk wat er gebeurt.')}
    <div class="pick"><h3>Kies wat je onderzoekt</h3><span class="seg" role="group" aria-label="Wat onderzoek je">${VMODI.map(([k,t])=>`<button type="button" data-modus="${k}" aria-pressed="${m===k}">${t}</button>`).join('')}</span></div>
    ${m==='tellen'?schuif('n','n',2,12,1,V.n)+schuif('k','k',1,6,1,V.k):m==='pascal'?schuif('r','rij',1,7,1,V.r)+schuif('p','plek',0,7,1,V.p):schuif('a','A',0,30,1,V.a)+schuif('ab','A en B',0,30,1,V.ab)+schuif('b','B',0,30,1,V.b)+schuif('o','buiten',0,30,1,V.o)}
    ${m==='venn'?'<p class="small">A en B zijn hier de aantallen die alleen bij A of alleen bij B horen.</p>':''}
    <p class="formule" id="vform" aria-live="polite"></p><table class="telling"><tbody id="vtab"></tbody></table></section>`;
  $('#left').querySelectorAll('[data-modus]').forEach(b=>b.onclick=()=>{V.modus=b.dataset.modus;renderVrij();$(`[data-modus="${V.modus}"]`).focus();});
  $('#left').querySelectorAll('input[type=range]').forEach(s=>s.oninput=()=>{V[s.id.slice(2)]=+s.value;$('#o_'+s.id.slice(2)).textContent=nl(+s.value);vrijBeeld();});
  vrijBeeld();
}
function vrijBeeld(){
  bewaar('vrij',V);const rw=(a,b)=>`<tr><td>${a}</td><td>${b}</td></tr>`,zet=(f,t)=>{$('#vform').textContent=f;$('#vtab').innerHTML=t;};
  if(V.modus==='tellen'){const {n,k}=V;
    if(k>n){toon(beeld(KB.tekst([`Je kunt geen ${k} verschillende`,`dingen kiezen uit ${n}.`],130),'Kan niet'));zet('Kies k kleiner dan of gelijk aan n.',rw('met herhaling: nᵏ',n**k));caption('k is groter dan n','Alleen met herhaling kan dit.');return;}
    toon(n<=5&&k<=3?rijtjesBeeld(n,k):beeld(KB.vakjes(Array.from({length:k},(_,i)=>n-i),{y:70})+KB.tekst([`met volgorde: ${nPr(n,k)}`,`volgordes per groepje: ${fac(k)}`,`groepjes: ${nCr(n,k)}`],170,{m:18}),`${k} uit ${n}`));
    zet(`${nPr(n,k)} : ${fac(k)} = ${nCr(n,k)}`,rw('volgorde telt, geen herhaling',nPr(n,k))+rw('volgorde telt niet (nCr)',nCr(n,k))+rw('volgorde telt, herhaling mag',n**k));
    caption(`${k} uit ${n}`,n<=5&&k<=3?`Elke regel is één groepje. Je ziet per groepje ${fac(k)} volgorde${fac(k)>1?'s':''}.`:'Met n tot 5 en k tot 3 zie je alle rijtjes uitgeschreven.');return;}
  if(V.modus==='pascal'){const r=V.r,p=Math.min(V.p,r),a=nCr(r,p);
    toon(beeld(KB.pascal(7,{hl:(i,j)=>i===r&&j===p?2:i===r-1&&(j===p||j===p-1)?1:null}),`Driehoek van Pascal, rij ${r} plek ${p}`));
    zet(p>0&&p<r?`${nCr(r-1,p-1)} + ${nCr(r-1,p)} = ${a}`:'De randen zijn altijd 1.',rw(boven(r,p),a)+rw(`som van rij ${r}`,2**r)+rw(`(a + b)${sup(r)}`,Array.from({length:r+1},(_,i)=>nCr(r,i)).join(' · ')));
    caption(`Rij ${r}, plek ${p}`,'Tel rijen en plekken vanaf 0.');return;}
  const {a,ab,b,o}=V,n=a+ab+b+o;if(!n){toon(beeld(KB.venn({a,ab,b,buiten:o}),'Leeg Venndiagram',260));zet('Vul minstens één aantal in.','');caption('Venndiagram','');return;}
  const PA=(a+ab)/n,PB=(b+ab)/n,PAB=ab/n;toon(beeld(KB.venn({a,ab,b,buiten:o,hl:'en'}),`Venndiagram met ${a}, ${ab}, ${b} en ${o}`,260));
  zet(`P(A en B) = ${kd(PAB)} · P(A) × P(B) = ${kd(PA*PB)}`,rw('P(A)',kd(PA))+rw('P(B)',kd(PB))+rw('P(A of B)',kd((a+ab+b)/n))+rw('P(A | B)',b+ab?kd(ab/(b+ab)):'bestaat niet')+rw('P(B | A)',a+ab?kd(ab/(a+ab)):'bestaat niet')+rw('onafhankelijk?',Math.abs(ab*n-(a+ab)*(b+ab))<1e-9?'ja':'nee'));
  caption('Venndiagram','A en B zijn onafhankelijk als P(A en B) gelijk is aan P(A) × P(B).');
}

/* ---------- Uitleg ---------- */
const WALKS=[
  {n:'Tellen',s:[
    {id:'volgorde',t:'Telt de volgorde?',p:'Vraag je bij elk telprobleem twee dingen af. Telt de <b>volgorde</b>? En mag je iets <b>vaker</b> kiezen? Goud en zilver omwisselen geeft een andere uitslag. Twee corveehulpen omwisselen niet.',sc:()=>beeld(KB.tabel([['','herhaling','geen herhaling'],['volgorde telt','nᵏ','permutatie'],['telt niet','—','combinatie']],{y:60,h:56,b0:112,m:15}),'Schema met de telregels')},
    {id:'vakjes',t:'Permutaties',p:'Acht lopers, drie medailles. Voor goud zijn er 8 keuzes, daarna 7 en dan nog 6. Samen 8 × 7 × 6 = <b>336</b>. Zo’n volgorde heet een <b>permutatie</b>.',sc:()=>beeld(KB.vakjes([8,7,6],{y:70,onder:['goud','zilver','brons']})+KB.tekst('8 × 7 × 6 = 336',200),'8 × 7 × 6')},
    {id:'faculteit',t:'Faculteit',p:'Zet je álle 5 boeken op volgorde, dan is het aantal 5 × 4 × 3 × 2 × 1 = <b>5!</b> = 120. Je zegt: 5 <b>faculteit</b>.',sc:()=>beeld(KB.vakjes([5,4,3,2,1],{y:70})+KB.tekst('5! = 120',190),'5 faculteit is 120')},
    {id:'groepjes',t:'Combinaties',p:'Kies 2 letters uit A, B, C en D. Met volgorde zijn er 12 rijtjes. Maar AB en BA zijn hetzelfde groepje. Deel dus door 2! = 2. Er zijn <b>6</b> groepjes: 4 nCr 2 = 6. Dat heet een <b>combinatie</b>.',sc:()=>rijtjesBeeld(4,2)}]},
  {n:'Pascal',s:[
    {id:'routes',t:'Routes in een rooster',p:'Je loopt alleen naar rechts (R) of omhoog (O). Door een rooster van 3 bij 2 heeft elke route 5 stappen. Kies welke 2 omhoog gaan: 5 nCr 2 = <b>10</b> routes.',sc:()=>beeld(KB.rooster(3,2,{route:'RORRO',u:80,y:50}),'Rooster 3 bij 2 met route RORRO')},
    {id:'pascal',t:'De driehoek van Pascal',p:'Elk getal is de som van de twee erboven. In rij 6 staat 15 = 5 + 10. Dat is ook 6 nCr 2. De bovenste rij heet rij 0.',sc:()=>startBeeld()},
    {id:'binomium',t:'Het binomium van Newton',p:'(a + b)³ = a³ + 3a²b + 3ab² + b³. De getallen 1, 3, 3, 1 staan in rij 3. Zo vind je in (2x + 1)³ het getal voor x²: 3 × 2² × 1 = <b>12</b>.',sc:()=>beeld(KB.pascal(3,{hl:(r)=>r===3?2:null,dy:38,dx:56,y:34})+KB.tekst(['(a + b)³ =','a³ + 3a²b + 3ab² + b³'],210,{m:19}),'Rij 3 van de driehoek en (a + b)³')}]},
  {n:'Kansregels',s:[
    {id:'gunstig',t:'Gunstig door totaal',p:'Een vaas heeft 4 rode en 6 witte ballen. Je pakt er 3. Precies 1 rode: (4 nCr 1) × (6 nCr 2) = 60 grepen. In totaal zijn er 10 nCr 3 = 120. De kans is 60 : 120 = <b>0,5</b>.',sc:()=>beeld(KB.vaas([[4,3,'R'],[6,0,'W']],{y:30,r:13})+KB.tekst(['gunstig 60, totaal 120','kans = 0,5'],200,{m:18}),'Vaas met 4 rode en 6 witte ballen')},
    {id:'venn',t:'Somregel',p:'Van 40 leerlingen sporten er 18 en spelen er 14 een instrument. Zes doen allebei. Tel je 18 + 14, dan tellen die 6 dubbel. Dus: 18 + 14 − 6 = 26. De kans op sport of muziek is 26 : 40 = <b>0,65</b>.',sc:()=>beeld(KB.venn({A:'sport',B:'muziek',a:12,ab:6,b:8,buiten:14,hl:'of'}),'Venndiagram met 12, 6, 8 en 14',260)},
    {id:'voorwaardelijk',t:'Voorwaardelijke kans',p:'Je weet al dat iemand een instrument speelt. Dan kijk je alleen nog naar die 14. Zes van hen sporten: P(sport | muziek) = 6 : 14 ≈ <b>0,429</b>. Het streepje lees je als: als je weet dat.',sc:()=>beeld(KB.venn({A:'sport',B:'muziek',a:12,ab:6,b:8,buiten:14,hl:'B'})+KB.tekst('6 van de 14',285,{m:18}),'De cirkel muziek is de nieuwe groep',296)},
    {id:'onafhankelijk',t:'Onafhankelijk',p:'P(sport) × P(muziek) = 0,45 × 0,35 = 0,1575. In het echt is P(sport en muziek) = 6 : 40 = 0,15. Dat is niet gelijk, dus de twee zijn (net) <b>niet onafhankelijk</b>.',sc:()=>beeld(KB.venn({A:'sport',B:'muziek',a:12,ab:6,b:8,buiten:14,hl:'en'})+KB.tekst('0,1575 of 0,15?',285,{m:18}),'De overlap is 6 van de 40',296)},
    {id:'omkeren',t:'De voorwaarde omkeren',p:'Een ziekte komt voor bij 1%. Een test meldt 90% van de zieken, en ook 5% van de gezonden. Neem 10.000 mensen: 90 terechte en 495 onterechte meldingen. Na een melding is de kans op ziek dus 90 : 585 ≈ <b>0,154</b>. Dit heet de <b>regel van Bayes</b>.',sc:()=>beeld(KB.boom('10.000',[['ziek',100],['gezond',9900]],[[['meldt','90%',90],['niets','10%',10]],[['meldt','5%',495],['niets','95%',9405]]],{hl:[[0,0],[1,0]],y:16,h:250}),'Boom met aantallen op 10.000 mensen')}]},
  {n:'Hbo en wo',s:[
    {id:'voortbrengend',t:'Voortbrengende functie',p:'Pak hoogstens 2 appels en hoogstens 1 peer. Schrijf dat als (1 + x + x²)(1 + x) = 1 + 2x + 2x² + x³. De <b>exponent</b> is het aantal stuks, het <b>getal</b> ervoor het aantal manieren. Twee stuks kan dus op 2 manieren.',sc:()=>beeld(KB.tabel([['','1','x','x²'],['1','1','x','x²'],['x','x','x²','x³']],{y:40,h:44,b0:60,hl:{'1,3':2,'2,2':2}})+KB.tekst(['1 + 2x + 2x² + x³'],230),'Vermenigvuldigtabel van twee factoren')}]},
  {n:'Veelgemaakte fouten',s:[
    {id:'fout-volgorde',t:'Volgorde vergeten',p:'Je kiest 3 van de 8 leerlingen voor een groepje. Met 8 × 7 × 6 tel je elk groepje <b>zes keer</b>.',sc:()=>foutBeeld('8 × 7 × 6 = 336 groepjes','336 : 3! = 56 groepjes')},
    {id:'fout-dubbel',t:'Dubbel tellen',p:'Bij <b>of</b> tel je de overlap maar één keer mee.',sc:()=>foutBeeld('18 + 14 = 32 leerlingen','18 + 14 − 6 = 26 leerlingen')},
    {id:'fout-omkeren',t:'Voorwaarde omdraaien',p:'P(A | B) en P(B | A) zijn verschillende kansen. Kijk goed <b>wat je al weet</b>: dat is de groep waar je door deelt.',sc:()=>foutBeeld('P(sport | muziek)\n= 6 : 18','P(sport | muziek)\n= 6 : 14')}]},
];
const LAB={id:'tellen-en-kansregels',NIVEAUS:[['havo','havo'],['vwo','vwo'],['ho','hbo/wo']],uitlegNiv:{vwo:['binomium','omkeren'],ho:['voortbrengend']},titel:'Tellen en kansregels',LEVELS,startBeeld,startCap:'De driehoek van Pascal',WALKS,HULP,renderVrij,
  leerpadNoot:'Eerst de basis herhalen? Ga naar <a href="kanslab/index.html">Kans</a>.',
  uitlegInfo:['Waarom leer je tellen?','Een kans is vaak het aantal gunstige uitkomsten gedeeld door alle uitkomsten. Wie handig telt, hoeft niet alles uit te schrijven.'],
  doelen:['Je kunt kiezen of de volgorde telt en of herhaling mag.','Je kunt het aantal permutaties en combinaties berekenen.','Je kunt routes tellen en de driehoek van Pascal gebruiken.','Je kunt een kans berekenen met combinaties.','Je kunt een Venndiagram vullen en de somregel gebruiken.','Je kunt een voorwaardelijke kans berekenen.','Je kunt controleren of twee gebeurtenissen onafhankelijk zijn.','Vwo: je kunt het binomium van Newton gebruiken en een voorwaarde omkeren.','Hbo/wo: je kunt tellen met een voortbrengende functie.'],
  opRij:`<table><thead><tr><th>Situatie</th><th>Berekening</th></tr></thead><tbody>
    <tr><td>volgorde telt, herhaling mag</td><td>nᵏ</td></tr><tr><td>volgorde telt, geen herhaling</td><td>n × (n − 1) × … (k getallen)</td></tr><tr><td>alles op volgorde</td><td>n!</td></tr><tr><td>volgorde telt niet</td><td>n nCr k = n! : (k! × (n − k)!)</td></tr>
    <tr><td>A of B</td><td>P(A) + P(B) − P(A en B)</td></tr><tr><td>A als je B weet</td><td>P(A | B) = P(A en B) : P(B)</td></tr><tr><td>onafhankelijk</td><td>P(A en B) = P(A) × P(B)</td></tr></tbody></table>
    <p class="hand">Ten minste één = 1 − geen enkele.</p>`};
