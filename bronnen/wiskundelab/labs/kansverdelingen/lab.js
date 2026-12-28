/* Kansverdelingen: verwachtingswaarde, standaardafwijking, binomiaal, normaal, Poisson en wachttijden. */
const {kd,sup,nCr,kans,kansDiag,beeld,rond}=KB,{norm,phiInv,bin,binCum,pois,poisCum,staven,klok}=VD;
const HV=['vwo','ho'],HO=['ho'],REK='Gebruik je grafische rekenmachine, of het tabblad Vrij proberen.';
const veld=(l,a,d=2)=>({l,a,tol:.5001*10**-d+1e-9,toon:kd(a,d)});
const normVeld=(l,a)=>({l,a,tol:.0021,toon:kd(a)});

/* ---------- toevalsvariabele ---------- */
const VERD=[[.1,.2,.4,.3],[.2,.3,.3,.2],[.5,.3,.1,.1],[.4,.3,.2,.1],[.1,.4,.3,.2],[.3,.3,.3,.1],[.2,.5,.2,.1],[.1,.1,.3,.5]];
const VCTX=[{w:'Een kapper telt hoeveel klanten er per kwartier binnenkomen',e:'klanten',x:[0,1,2,3]},{w:'Een spelcomputer geeft per beurt een aantal sterren',e:'sterren',x:[0,1,2,5]},{w:'Een fabriek telt het aantal krassen op een telefoon',e:'krassen',x:[0,1,2,4]},{w:'Een voetbalclub telt het aantal doelpunten per wedstrijd',e:'doelpunten',x:[0,1,2,3]}];
const tabelBeeld=(xs,ps,extra,kop)=>KB.tabel([['x',...xs.map(x=>nl(x))],['P(X = x)',...ps.map(p=>nl(p))],...(extra?[[kop,...extra.map(x=>nl(x))]]:[])],{y:20,h:38,b0:92});
const stavenTabel=(xs,ps,o)=>staven({f:k=>{const i=xs.indexOf(k);return i<0?0:ps[i];},van:Math.min(0,xs[0]),tot:xs.at(-1),xnaam:'x',b:160,h:88,...o});
function vVerwacht(){
  const c=kies(VCTX),p=kies(VERD),x=c.x,mu=rond(x.reduce((s,v,i)=>s+v*p[i],0),3),i=rnd(1,2),term=x.map((v,k)=>rond(v*p[k],3));
  return {tag:'verwachtingswaarde',ask:`${c.w}. De tabel geeft de kansen. Eén kans ontbreekt.`,big:'Bereken de verwachtingswaarde.',cap:['Verwachtingswaarde','Het gemiddelde op de lange duur: elke waarde keer zijn kans, en dan optellen.'],
    tabel:{rijen:[['x',...x],['P(X = x)',...p.map((q,k)=>k===i?'?':q)]]},
    scene:f=>beeld(KB.tabel([['x',...x],['P(X = x)',...p.map((q,k)=>k===i&&f<1?'?':nl(q))],['keer',...term.map(t=>f>=2?nl(t):'…')]],{y:20,h:38,b0:92})+stavenTabel(x,f>=1?p:p.map((q,k)=>k===i?0:q),f>=2?{lijn:[[mu,`E(X) = ${nl(mu)}`]]}:{}),'Tabel en staafdiagram van de kansen',306),
    steps:[{t:'Vul de tabel aan',tussen:true,type:'getal',hint:'Alle kansen samen zijn 1.',velden:[{l:`P(X = ${x[i]})`,a:p[i]}],diag:[[rond(1-p[i]),'Dat is de som van de andere kansen. Trek die af van 1.']],tip:`1 − ${p.filter((_,k)=>k!==i).map(q=>nl(q)).join(' − ')}`,uit:`1 − ${p.filter((_,k)=>k!==i).map(q=>nl(q)).join(' − ')} = ${nl(p[i])}`},
      {t:'Verwachtingswaarde',type:'getal',hint:'Vermenigvuldig elke waarde met zijn kans. Tel de uitkomsten op.',velden:[{l:'E(X)',a:mu,tol:.0051}],diag:[[rond(x.reduce((s,v)=>s+v,0)/4,3),'Dat is het gewone gemiddelde van de waarden. Neem de kansen mee.'],[1,'Dat is de som van de kansen. Vermenigvuldig eerst met x.']].filter(d=>Math.abs(d[0]-mu)>.006),tip:x.map((v,k)=>`${v} × ${nl(p[k])}`).join(' + '),uit:`${x.map((v,k)=>`${v} × ${nl(p[k])}`).join(' + ')} = ${nl(mu)} ${c.e} per keer`}],
    res:`E(X) = ${nl(mu)}`};
}
function vSpel(){
  const inleg=kies([1,2,3,5]),N=kies([50,100,200]),a=kies([10,20,25,50]),b=kies([2,5]),na=rnd(1,3),nb=rnd(5,12),uit=(na*a+nb*b)/N,w=rond(uit-inleg,3);
  return {tag:'winst per spel',ask:`Een loterij heeft ${N} loten van € ${inleg}. Er zijn ${na} prijzen van € ${a} en ${nb} prijzen van € ${b}. De rest wint niets.`,big:'Hoeveel win of verlies je gemiddeld per lot?',cap:['Eerlijk spel?','Een spel is eerlijk als de gemiddelde winst 0 is.'],
    scene:f=>beeld(KB.tabel([['uitkering','0',`€ ${b}`,`€ ${a}`],['kans',nl((N-na-nb)/N),nl(nb/N),nl(na/N)]],{y:40,h:44,b0:92})+KB.tekst([...(f>=1?[`gemiddeld terug: € ${kd(uit,2)}`]:['inleg: € '+inleg]),...(f>=2?[`€ ${kd(uit,2)} − € ${inleg} = € ${kd(w,2)}`]:[])],185,{m:18}),'Tabel met de uitkering per lot'),
    steps:[{t:'Gemiddelde uitkering',tussen:true,type:'getal',hint:'Tel al het prijzengeld op en deel door het aantal loten.',velden:[veld('per lot (€)',uit)],diag:[[(a+b)/N,'Neem ook het aantal prijzen mee.']],tip:`(${na} × ${a} + ${nb} × ${b}) : ${N}`,uit:`(${na} × ${a} + ${nb} × ${b}) : ${N} = € ${kd(uit,2)}`},
      {t:'Gemiddelde winst',type:'getal',hint:'Trek de inleg eraf. Verlies je geld, zet dan een minteken.',velden:[veld('winst (€)',w)],diag:[[uit,'Je hebt de inleg er nog niet afgetrokken.'],[-w,'Let op het teken: winst is uitkering min inleg.']].filter(d=>Math.abs(d[0]-w)>.006),tip:`${kd(uit,2)} − ${inleg}`,uit:`${kd(uit,2)} − ${inleg} = ${kd(w,2)}`},
      {t:'Is het spel eerlijk?',tussen:true,type:'keuze',hint:'Eerlijk betekent: gemiddelde winst 0.',opts:[{t:'ja',ok:Math.abs(w)<1e-9,f:`Je ${w<0?'verliest':'wint'} gemiddeld € ${kd(Math.abs(w),2)} per lot.`},{t:'nee, je verliest gemiddeld',ok:w<-1e-9,f:'Kijk naar het teken van de gemiddelde winst.'},{t:'nee, je wint gemiddeld',ok:w>1e-9,f:'Kijk naar het teken van de gemiddelde winst.'}],uit:Math.abs(w)<1e-9?'De gemiddelde winst is 0.':`Gemiddeld ${w<0?'verlies':'winst'}: € ${kd(Math.abs(w),2)} per lot.`}],
    res:`gemiddelde winst € ${kd(w,2)}`};
}
function vSd(){
  const [x,p]=kies([[[0,1,2,3],[.1,.2,.3,.4]],[[0,1,2,3],[.4,.3,.2,.1]],[[0,2,4,6],[.1,.3,.1,.5]],[[1,2,3,4],[.4,.1,.1,.4]],[[1,2,3,4],[.1,.4,.4,.1]],[[0,5,10,20],[.2,.4,.2,.2]],[[0,1,2,5],[.3,.3,.2,.2]],[[2,4,6,8],[.2,.3,.3,.2]],[[0,10,20,30],[.3,.4,.2,.1]],[[1,2,5,10],[.5,.2,.2,.1]],[[0,1,3,4],[.2,.3,.3,.2]],[[0,2,3,5],[.1,.4,.4,.1]],[[-1,0,1,4],[.4,.3,.2,.1]],[[-2,0,2,4],[.3,.3,.3,.1]]]),mu=rond(x.reduce((s,v,i)=>s+v*p[i],0),4),va=rond(x.reduce((s,v,i)=>s+(v-mu)**2*p[i],0),4),sd=Math.sqrt(va);
  return {tag:'standaardafwijking',ask:'De tabel geeft een kansverdeling.',big:'Bereken de standaardafwijking van X. Rond af op twee decimalen.',cap:['Standaardafwijking','Hoe ver liggen de waarden meestal van het gemiddelde?'],tabel:{rijen:[['x',...x],['P(X = x)',...p]]},
    scene:f=>beeld((f>=1?tabelBeeld(x,p,x.map(v=>f>=2?rond((v-mu)**2,3):rond(v-mu,3)),f>=2?'(x − μ)²':'x − μ'):tabelBeeld(x,p))+KB.tekst([...(f>=1?[`μ = ${nl(mu)}`]:['σ = ?']),...(f>=2?[`variantie = ${nl(va)}`]:[]),...(f>=3?[`σ = √${nl(va)} ≈ ${kd(sd,2)}`]:[])],175,{m:18}),'Tabel met de kansverdeling'),
    steps:[{t:'Verwachtingswaarde',tussen:true,type:'getal',hint:'Elke waarde keer zijn kans, en optellen.',velden:[{l:'μ',a:mu,tol:.0051}],tip:x.map((v,k)=>`${nl(v)} × ${nl(p[k])}`).join(' + '),uit:`μ = ${nl(mu)}`},
      {t:'Variantie',tussen:true,type:'getal',hint:`Neem van elke waarde het verschil met ${nl(mu)}. Kwadrateer dat, keer de kans, en tel op.`,velden:[{l:'variantie',a:va,tol:.0051}],diag:[[0,'Kwadrateer eerst de verschillen. Anders vallen plus en min tegen elkaar weg.']],tip:x.map((v,k)=>`${nl(rond((v-mu)**2,3))} × ${nl(p[k])}`).join(' + '),uit:`${x.map((v,k)=>`${nl(rond((v-mu)**2,3))} × ${nl(p[k])}`).join(' + ')} = ${nl(va)}`},
      {t:'Standaardafwijking',type:'getal',hint:`Neem de wortel van ${nl(va)}.`,velden:[veld('σ',sd)],diag:[[va,'Dat is de variantie. Neem nog de wortel.']].filter(d=>Math.abs(d[0]-sd)>.006),tip:`√${nl(va)}`,uit:`σ = √${nl(va)} ≈ ${kd(sd,2)}`}],
    res:`σ ≈ ${kd(sd,2)}`};
}
function vOptellen(){
  const c=kies([['Een appel weegt','gram',[120,150,180],[8,10,12,15],'In een zak zitten N appels'],['Een klant staat aan de kassa','seconden',[60,80,90],[15,20,25],'Er zijn N klanten'],['Een pak rijst weegt','gram',[500,1000],[4,5,6,8],'In een doos zitten N pakken']]),mu=kies(c[2]),sd=kies(c[3]),n=kies([4,9,16,25,10,20]),gem=Math.random()<.45,s=gem?sd/Math.sqrt(n):sd*Math.sqrt(n),m=gem?mu:mu*n;
  return {tag:gem?'gemiddelde van n':'som van n',ask:`${c[0]} gemiddeld ${mu} ${c[1]}, met standaardafwijking ${sd} ${c[1]}. ${c[4].replace('N',n)}. Ze zijn onafhankelijk van elkaar.`,big:gem?`Bereken gemiddelde en standaardafwijking van het gemiddelde van die ${n}.`:`Bereken gemiddelde en standaardafwijking van het totaal van die ${n}.`,cap:['Wortel-n-wet',gem?'Bij een gemiddelde deel je de standaardafwijking door √n.':'Bij een som gaat de standaardafwijking keer √n.'],
    scene:f=>beeld(f>=2?klok({mu:m,sd:s,merk:[[m-s,nl(rond(m-s,1))],[m,nl(m)],[m+s,nl(rond(m+s,1))]],vlak:[[m-s,m+s,2]]})+KB.tekst(`μ = ${nl(m)} en σ ≈ ${kd(s,2)}`,265,{m:18}):klok({mu,sd,merk:[[mu-sd,nl(mu-sd)],[mu,nl(mu)],[mu+sd,nl(mu+sd)]],vlak:[[mu-sd,mu+sd,1]]})+KB.tekst('verdeling van één',265,{m:18}),f>=2?'Klokvorm van de som of het gemiddelde':'Klokvorm van één waarneming'),
    steps:[{t:'Gemiddelde',type:'getal',hint:gem?'Het gemiddelde van een gemiddelde blijft gelijk.':`Tel ${n} keer ${mu} op.`,velden:[{l:'μ',a:m,tol:.051}],diag:gem?[[mu*n,'Dat is het gemiddelde van de som.'],[mu/n,'Je middelt: de verwachting blijft gelijk.']]:[[mu,'Dat is het gemiddelde van één.']],tip:gem?`${mu}`:`${n} × ${mu}`,uit:gem?`μ = ${mu}`:`μ = ${n} × ${mu} = ${nl(m)}`},
      {t:'Standaardafwijking',type:'getal',hint:gem?`Deel ${sd} door √${n}. Rond af op twee decimalen.`:`Doe ${sd} keer √${n}. Rond af op twee decimalen.`,velden:[veld('σ',s)],diag:gem?[[sd/n,'Deel door de wortel van n, niet door n.'],[sd,'Een gemiddelde schommelt minder dan één waarneming.']]:[[sd*n,'Afwijkingen vallen deels tegen elkaar weg. Neem keer √n, niet keer n.']],tip:gem?`${sd} : √${n}`:`${sd} × √${n}`,uit:gem?`${sd} : √${n} ≈ ${kd(s,2)}`:`${sd} × √${n} ≈ ${kd(s,2)}`}],
    res:`μ = ${nl(m)}, σ ≈ ${kd(s,2)}`};
}
/* ---------- binomiaal ---------- */
const BCTX=[['Van alle fietsers in een stad rijdt PP% zonder licht. Je bekijkt N willekeurige fietsers.','fietsers zonder licht'],['Een speler scoort PP% van de strafschoppen. Zij neemt er N. De kans blijft steeds gelijk.','doelpunten'],['Een zaadje ontkiemt met kans PP%. Je plant N zaadjes.','ontkiemde zaadjes'],['Van een grote partij lampen is PP% kapot. Je test N lampen.','kapotte lampen'],['Een bus is met kans PP% te laat. Je neemt N keer de bus.','keer te laat']];
const bctx=()=>{const c=kies(BCTX),n=rnd(6,20),pp=c[1]==='doelpunten'||c[1]==='ontkiemde zaadjes'?kies([60,70,75,80]):kies([5,10,15,20,25,30,40]);return {w:c[0].replace('PP',pp).replace('N',n),x:c[1],n,p:pp/100};};
const binBeeld=(n,p,hl,o={})=>{const s=Math.sqrt(n*p*(1-p)),van=Math.max(0,Math.floor(n*p-4.5*s)),tot=Math.min(n,Math.ceil(n*p+4.5*s));return staven({f:k=>bin(n,p,k),van,tot,hl,...o});};
function vBinPrecies(){
  const {w,x,n,p}=bctx(),k=klem(Math.round(n*p)+rnd(-2,2),1,n-1),a=bin(n,p,k);
  return {tag:'precies k',ask:w,big:`Hoe groot is de kans op precies ${k} ${x}?`,cap:[`n = ${n} en p = ${nl(p)}`,'P(X = k) = (n nCr k) × pᵏ × (1 − p)ⁿ⁻ᵏ'],
    scene:f=>beeld(f>=2?binBeeld(n,p,i=>i===k?2:1)+KB.tekst(`P(X = ${k}) ≈ ${kd(a)}`,284,{m:18}):KB.vakjes([f>=1?nCr(n,k):'?',`${nl(p)}${sup(k)}`,`${nl(1-p)}${sup(n-k)}`],{y:90,onder:['aantal','raak','mis'],m:14})+KB.tekst('drie factoren',220,{m:16,k:KB.BRUIN}),'Binomiale kans'),
    steps:[{t:'Aantal volgordes',tussen:true,type:'getal',hint:`Op welke ${k} van de ${n} plekken is het raak?`,velden:[{l:'volgordes',a:nCr(n,k)}],tip:`${n} nCr ${k}`,uit:`${n} nCr ${k} = ${nCr(n,k)}`},
      {t:'De kans',type:'getal',hint:`${nCr(n,k)} × ${nl(p)}${sup(k)} × ${nl(1-p)}${sup(n-k)}. Of binompdf(${n}; ${nl(p)}; ${k}).`,velden:[kans('kans',a)],diagFn:kansDiag(a,[[p**k*(1-p)**(n-k),'Dat is de kans op één volgorde. Vermenigvuldig met het aantal volgordes.'],[binCum(n,p,k),`Dat is de kans op hoogstens ${k}.`]].filter(d=>Math.abs(d[0]-a)>.0011)),tip:`binompdf(${n}; ${nl(p)}; ${k})`,uit:`${nCr(n,k)} × ${nl(p)}${sup(k)} × ${nl(1-p)}${sup(n-k)} ≈ ${kd(a)}`}],
    res:`P(X = ${k}) ≈ ${kd(a)}`};
}
function vBinCum(){
  const {w,x,n,p}=bctx(),m=Math.round(n*p),k=klem(m+rnd(-1,2),1,n-2),s=kies(['hoogstens','minstens','meer dan','minder dan','tussen']),cum=i=>binCum(n,p,i);
  const van={hoogstens:0,'minder dan':0,minstens:k,'meer dan':k+1,tussen:Math.max(1,k-1)}[s],tot={hoogstens:k,'minder dan':k-1,minstens:n,'meer dan':n,tussen:Math.min(n-1,k+1)}[s],a=cum(tot)-(van?cum(van-1):0);
  const zin=s==='tussen'?`${van} tot en met ${tot}`:`${s} ${k}`,uitk=(a1,b1)=>a1===b1?`${a1}`:`${a1} tot en met ${b1}`,v=van===0?`P(X ≤ ${tot})`:tot===n?`1 − P(X ≤ ${van-1})`:`P(X ≤ ${tot}) − P(X ≤ ${van-1})`;
  const fout=van===0?[`P(X ≤ ${tot+1})`,`1 − P(X ≤ ${tot})`]:tot===n?[`1 − P(X ≤ ${van})`,`P(X ≤ ${van-1})`]:[`P(X ≤ ${tot}) − P(X ≤ ${van})`,`P(X ≤ ${tot-1}) − P(X ≤ ${van-1})`];
  return {tag:'cumulatief',ask:w,big:`Hoe groot is de kans op ${zin} ${x}?`,cap:[`n = ${n} en p = ${nl(p)}`,'De rekenmachine geeft alleen P(X ≤ k). Schrijf je vraag dus om.'],
    scene:f=>beeld(binBeeld(n,p,i=>f>=1&&i>=van&&i<=tot?2:1)+(f>=2?KB.tekst(v+(f>=3?` ≈ ${kd(a)}`:''),284,{m:v.length>24?15:18}):''),'Staafdiagram van de binomiale verdeling'),
    steps:[{t:'Welke aantallen horen erbij?',tussen:true,type:'getal',hint:`Het laagste en het hoogste aantal dat past bij "${zin}".`,velden:[{l:'van',a:van},{l:'tot en met',a:tot}],diagFn:g=>s==='meer dan'&&g[0]===k?`Meer dan ${k} begint bij ${k+1}.`:s==='minder dan'&&g[1]===k?`Minder dan ${k} stopt bij ${k-1}.`:g[1]>n?`Er zijn maar ${n} pogingen.`:null,tip:`Hoort ${k} er zelf bij?`,uit:uitk(van,tot)},
      {t:'Schrijf om naar P(X ≤ …)',type:'keuze',hint:'P(X ≤ k) telt alles vanaf 0 tot en met k.',opts:hussel([{t:v,ok:true},...fout.map(t=>({t,f:'Kijk welke staaf nu te veel of te weinig meetelt.'}))]),uit:v},
      {t:'De kans',type:'getal',hint:`Gebruik binomcdf(${n}; ${nl(p)}; …). ${REK}`,velden:[kans('kans',a)],diagFn:kansDiag(a,[[1-a,'Dat is juist de kans op de andere aantallen.']].filter(d=>Math.abs(d[0]-a)>.0011)),tip:v,uit:`${v} ≈ ${kd(a)}`}],
    res:`P(${zin}) ≈ ${kd(a)}`};
}
function vBinEV(){
  const n=kies([20,25,40,50,80,100,150,200,400]),p=kies([.1,.2,.25,.3,.4,.5,.6,.8]),mu=n*p,s=Math.sqrt(n*p*(1-p)),w=kies([`Een quiz heeft ${n} vragen. Per vraag is de kans ${nl(p)} dat je hem goed gokt.`,`Bij ${n} bezoekers is de kans steeds ${nl(p)} dat iemand een folder meeneemt.`,`Je gooit ${n} keer met een oneerlijke munt. De kans op kop is ${nl(p)}.`]);
  if(!Number.isInteger(rond(mu,6)))return vBinEV();
  return {tag:'μ en σ',ask:w,big:'Bereken de verwachtingswaarde en de standaardafwijking.',cap:['Binomiaal','μ = n × p en σ = √(n × p × (1 − p))'],
    scene:f=>beeld(f>=1?binBeeld(n,p,i=>f>=2&&Math.abs(i-mu)<=s?2:1,{lijn:[[mu,`μ = ${nl(mu)}`]]})+(f>=2?KB.tekst(`σ ≈ ${kd(s,2)}`,284,{m:18}):''):KB.tekst([`n = ${n}`,`p = ${nl(p)}`],130),'Binomiale verdeling'),
    steps:[{t:'Verwachtingswaarde',type:'getal',hint:`Neem ${nl(p)} deel van ${n}.`,velden:[{l:'μ',a:rond(mu,6)}],tip:`${n} × ${nl(p)}`,uit:`${n} × ${nl(p)} = ${nl(mu)}`},
      {t:'Standaardafwijking',type:'getal',hint:`Neem de wortel van ${nl(mu)} × ${nl(rond(1-p))}. Rond af op twee decimalen.`,velden:[veld('σ',s)],diag:[[s*s,'Neem nog de wortel.'],[Math.sqrt(mu),'Vermenigvuldig ook nog met 1 − p, onder de wortel.']].filter(d=>Math.abs(d[0]-s)>.006),tip:`√(${n} × ${nl(p)} × ${nl(rond(1-p))})`,uit:`√(${n} × ${nl(p)} × ${nl(rond(1-p))}) ≈ ${kd(s,2)}`}],
    res:`μ = ${nl(mu)}, σ ≈ ${kd(s,2)}`};
}
/* ---------- normaal ---------- */
const NCTX=[['De lengte van volwassen mannen in een groep','cm',[178,180,182],[6,7,8]],['De inhoud van een fles','ml',[500,752,1005],[3,4,5]],['De levensduur van een batterij','uur',[40,60,90],[4,5,8]],['Het gewicht van een brood','gram',[400,810],[10,12,15]],['De reistijd naar school','minuten',[25,32,40],[3,4,5]]];
const nctx=()=>{const c=kies(NCTX);return {w:c[0],e:c[1],mu:kies(c[2]),sd:kies(c[3])};};
function vVuist(){
  const {w,e,mu,sd}=nctx(),V=kies([[-1,1,68],[-2,2,95],[0,1,34],[-1,0,34],[1,9,16],[-9,-1,16],[2,9,2.5],[-9,-2,2.5],[-9,1,84],[-9,2,97.5],[-1,2,81.5],[1,2,13.5],[-2,1,81.5]]),[a,b,pc]=V,x=z=>mu+z*sd,tk=z=>`${z>0?'+':'−'}${Math.abs(z)===1?'':'2'}σ`;
  const zin=a===-9?`minder dan ${x(b)} ${e}`:b===9?`meer dan ${x(a)} ${e}`:`tussen ${x(a)} en ${x(b)} ${e}`,grens=[a,b].filter(z=>Math.abs(z)<9&&z!==0),z1=grens.at(-1);
  return {tag:'vuistregels',ask:`${w} is normaal verdeeld met gemiddelde ${mu} en standaardafwijking ${sd} ${e}.`,big:`Hoeveel procent is ${zin}? Gebruik de vuistregels.`,cap:['Vuistregels','68% ligt binnen 1σ van het gemiddelde, 95% binnen 2σ.'],
    scene:f=>beeld(klok({mu,sd,vlak:f>=2?[[a===-9?-Infinity:x(a),b===9?Infinity:x(b),2]]:[],merk:[-2,-1,0,1,2].map(z=>[x(z),nl(x(z))]).concat(f>=1?[-2,-1,0,1,2].map(z=>[x(z),z?tk(z):'μ',KB.BRUIN,20]):[])})+(f>=2?KB.tekst(`${nl(pc)}%`,272):''),'Klokvorm met grenzen'),
    steps:[{t:`Hoeveel σ ligt ${x(z1)} van het gemiddelde?`,tussen:true,type:'getal',hint:`Het verschil met ${mu} is ${Math.abs(x(z1)-mu)}. Deel door ${sd}.`,velden:[{l:'aantal σ',a:Math.abs(z1)}],diag:[[Math.abs(x(z1)-mu),`Deel dat verschil nog door de standaardafwijking ${sd}.`]],tip:`${Math.abs(x(z1)-mu)} : ${sd}`,uit:`${x(z1)} = μ ${z1>0?'+':'−'} ${Math.abs(z1)}σ`},
      {t:'Percentage',type:'getal',hint:'De klokvorm is symmetrisch. Van μ tot 1σ is 34%, van 1σ tot 2σ is 13,5% en voorbij 2σ is 2,5%.',velden:[{l:'percentage',a:pc,tol:.051,e:'%'}],diag:[[100-pc,'Dat is het andere deel van de klok.'],...(pc===16?[[32,'32% ligt aan twee kanten buiten 1σ. Je hebt maar één kant nodig.']]:[]),...(pc===2.5?[[5,'5% ligt aan twee kanten. Je hebt maar één kant nodig.']]:[]),...(pc===34?[[68,'Dat is aan twee kanten van het gemiddelde.']]:[])],tip:'Tel de stukken 34%, 13,5% en 2,5% op die erbij horen.',uit:`${nl(pc)}%`}],
    res:`${zin}: ${nl(pc)}%`};
}
function vNormaal(){
  const {w,e,mu,sd}=nctx(),s=kies(['links','rechts','tussen']),z1=kies([-1.6,-1.2,-.8,-.4,.4,.8,1.2,1.5]),l=rond(mu+z1*sd,1),r=rond(l+kies([.8,1.2,1.5])*sd,1),z=(l-mu)/sd,zr=(r-mu)/sd,a=s==='links'?norm(-Infinity,l,mu,sd):s==='rechts'?norm(l,Infinity,mu,sd):norm(l,r,mu,sd);
  const zin=s==='links'?`onder ${nl(l)} ${e}`:s==='rechts'?`boven ${nl(l)} ${e}`:`tussen ${nl(l)} en ${nl(r)} ${e}`,cd=s==='links'?`normalcdf(−10⁹⁹; ${nl(l)}; ${mu}; ${sd})`:s==='rechts'?`normalcdf(${nl(l)}; 10⁹⁹; ${mu}; ${sd})`:`normalcdf(${nl(l)}; ${nl(r)}; ${mu}; ${sd})`;
  const st=s==='links'?[-Infinity,l]:s==='rechts'?[l,Infinity]:[l,r];
  return {tag:'normale verdeling',ask:`${w} is normaal verdeeld met μ = ${mu} en σ = ${sd} ${e}.`,big:`Hoe groot is de kans op een waarde ${zin}?`,cap:['Oppervlakte is kans','De hele oppervlakte onder de klok is 1.'],
    scene:f=>beeld(klok({mu,sd,vlak:f>=1?[[...st,2]]:[],merk:[[mu,nl(mu)],[l,nl(l),KB.BRUIN,s==='tussen'||Math.abs(z)>.7?0:20],...(s==='tussen'?[[r,nl(r),KB.BRUIN,Math.abs(zr)>.7?0:20]]:[])]})+(f>=2?KB.tekst(`z = ${kd(z,2)}${s==='tussen'?` en ${kd(zr,2)}`:''}`,250,{m:16,k:KB.BRUIN}):'')+(f>=3?KB.tekst(`kans ≈ ${kd(a)}`,280,{m:18}):''),'Klokvorm met een gekleurd vlak'),
    steps:[{t:'Welk vlak?',tussen:true,type:'keuze',hint:'Schets de klok en zet de grens erin.',opts:[{t:`links van ${nl(l)}`,ok:s==='links',f:'Kijk nog eens naar de vraag: welke waarden doen mee?'},{t:`rechts van ${nl(l)}`,ok:s==='rechts',f:'Kijk nog eens naar de vraag: welke waarden doen mee?'},{t:`tussen ${nl(l)} en ${nl(r)}`,ok:s==='tussen',f:'Er is hier maar één grens.'}],uit:zin},
      {t:s==='tussen'?'De twee z-waarden':'De z-waarde',tussen:true,type:'getal',hint:`z = (grens − ${mu}) : ${sd}. Rond af op twee decimalen.`,velden:s==='tussen'?[veld(`z bij ${nl(l)}`,z),veld(`z bij ${nl(r)}`,zr)]:[veld('z',z)],diag:[[-z,'Let op het teken: grens min gemiddelde.'],[l-mu,'Deel nog door de standaardafwijking.']],tip:`(${nl(l)} − ${mu}) : ${sd}`,uit:`z = ${kd(z,2)}${s==='tussen'?` en ${kd(zr,2)}`:''}`},
      {t:'De kans',type:'getal',hint:`${cd}. ${REK}`,velden:[normVeld('kans',a)],diagFn:kansDiag(a,[[1-a,'Dat is het andere deel van de oppervlakte.']].filter(d=>Math.abs(d[0]-a)>.003)),tip:cd,uit:`${cd} ≈ ${kd(a)}`}],
    res:`kans op een waarde ${zin} ≈ ${kd(a)}`};
}
function vGrens(){
  const {w,e,mu,sd}=nctx(),pc=kies([1,2.5,5,10,20,25,30]),hoog=Math.random()<.5,links=hoog?1-pc/100:pc/100,z=phiInv(links),g=mu+z*sd;
  return {tag:'grens zoeken',ask:`${w} is normaal verdeeld met μ = ${mu} en σ = ${sd} ${e}.`,big:`Bij welke grens hoort de ${hoog?'hoogste':'laagste'} ${nl(pc)}%?`,cap:['Van kans naar grens','invNorm wil de oppervlakte aan de linkerkant weten.'],
    scene:f=>beeld(klok({mu,sd,vlak:[hoog?[g,Infinity,2]:[-Infinity,g,2]],merk:[[mu,nl(mu)],[g,f>=2?kd(g,1):'?',KB.BRUIN,Math.abs(z)>.7?0:20]]})+KB.tekst(f>=1?`links van de grens: ${nl(rond(links,4))}`:`gekleurd: ${nl(pc)}%`,265,{m:17}),'Klokvorm met een staart'),
    steps:[{t:'Oppervlakte links van de grens',type:'getal',hint:hoog?`Rechts ligt ${nl(pc/100)}. Alles samen is 1.`:'De laagste waarden liggen links.',velden:[{l:'links',a:links,tol:.00051}],diag:hoog?[[pc/100,'Dat is de oppervlakte rechts. Neem 1 min dat getal.'],[100-pc,'Geef een getal tussen 0 en 1.']]:[[1-pc/100,'De laagste waarden liggen links van de grens.'],[pc,'Geef een getal tussen 0 en 1.']],tip:hoog?`1 − ${nl(pc/100)}`:`${nl(pc)} : 100`,uit:`links: ${nl(rond(links,4))}`},
      {t:'De grens',type:'getal',hint:`invNorm(${nl(rond(links,4))}; ${mu}; ${sd}). Rond af op één decimaal.`,velden:[{l:`grens (${e})`,a:g,tol:.0701,toon:kd(g,1)}],diag:[[mu-z*sd,`Die grens ligt aan de andere kant van het gemiddelde.`]],tip:`z ≈ ${kd(z,2)}, dus ${mu} ${z<0?'−':'+'} ${kd(Math.abs(z),2)} × ${sd}`,uit:`${mu} ${z<0?'−':'+'} ${kd(Math.abs(z),3)} × ${sd} ≈ ${kd(g,1)} ${e}`}],
    res:`${hoog?'hoogste':'laagste'} ${nl(pc)}%: ${kd(g,1)} ${e}`};
}
function vBenader(){
  const n=kies([60,80,100,120,150]),p=kies([.25,.3,.4,.5]),mu=n*p,s=Math.sqrt(mu*(1-p)),k=Math.round(mu+kies([-1.3,-.8,.6,1.1,1.5])*s),hoog=Math.random()<.5,g=hoog?k-.5:k+.5,a=hoog?1-VD.phi((g-mu)/s):VD.phi((g-mu)/s);
  if(!Number.isInteger(rond(mu,6)))return vBenader();
  return {tag:'normale benadering',ask:`X is binomiaal verdeeld met n = ${n} en p = ${nl(p)}. Je benadert X met een normale verdeling.`,big:`Benader P(X ${hoog?'≥':'≤'} ${k}).`,cap:['Normale benadering',`De staaf van ${k} loopt van ${nl(k-.5)} tot ${nl(k+.5)}.`],
    scene:f=>beeld(binBeeld(n,p,i=>f>=2&&(hoog?i>=k:i<=k)?2:1,{kromme:f>=1?[mu,s]:null})+(f>=2?KB.tekst(`grens ${nl(g)}`,268,{m:16,k:KB.BRUIN}):'')+(f>=3?KB.tekst(`kans ≈ ${kd(a)}`,294,{m:17}):''),'Binomiale staven met klokvorm',304),
    steps:[{t:'μ en σ',tussen:true,type:'getal',hint:'μ = n × p en σ = √(n × p × (1 − p)). Rond σ af op twee decimalen.',velden:[{l:'μ',a:rond(mu,6)},veld('σ',s)],tip:`${n} × ${nl(p)} en √(${nl(mu)} × ${nl(rond(1-p))})`,uit:`μ = ${nl(mu)} en σ ≈ ${kd(s,2)}`},
      {t:'Grens met continuïteitscorrectie',type:'getal',hint:`De hele staaf van ${k} moet meedoen. Neem een halve ${hoog?'eraf':'erbij'}.`,velden:[{l:'grens',a:g}],diag:[[k,'Dan snijd je de staaf middendoor.'],[hoog?k+.5:k-.5,`Dan valt de staaf van ${k} er helemaal buiten.`]],tip:`${k} ${hoog?'−':'+'} 0,5`,uit:`grens ${nl(g)}`},
      {t:'De kans',type:'getal',hint:`${hoog?`normalcdf(${nl(g)}; 10⁹⁹; ${nl(mu)}; ${kd(s,2)})`:`normalcdf(−10⁹⁹; ${nl(g)}; ${nl(mu)}; ${kd(s,2)})`}. ${REK}`,velden:[normVeld('kans',a)],diagFn:kansDiag(a,[[1-a,'Dat is de andere kant.']].filter(d=>Math.abs(d[0]-a)>.003)),tip:`z = (${nl(g)} − ${nl(mu)}) : ${kd(s,2)} ≈ ${kd((g-mu)/s,2)}`,uit:`P(X ${hoog?'≥':'≤'} ${k}) ≈ ${kd(a)}`}],
    res:`P(X ${hoog?'≥':'≤'} ${k}) ≈ ${kd(a)}`};
}
/* ---------- hoger onderwijs ---------- */
function vPoisson(){
  const c=kies([['Bij een helpdesk komen gemiddeld','telefoontjes per uur binnen','telefoontjes'],['Op een weg gebeuren gemiddeld','pechgevallen per dag','pechgevallen'],['Een website krijgt gemiddeld','bestellingen per uur','bestellingen']]),dag=c[1].includes('dag'),l0=kies([1.5,2,3,4]),t=kies([.5,1,2]),l=l0*t,k=rnd(0,Math.ceil(l)+1),cum=Math.random()<.5&&k>0,a=cum?poisCum(l,k):pois(l,k),tw=t===.5?`een half ${dag?'etmaal':'uur'}`:t===1?`één ${dag?'dag':'uur'}`:`twee ${dag?'dagen':'uur'}`;
  return {tag:'Poisson',ask:`${c[0]} ${nl(l0)} ${c[1]}. Ze komen onafhankelijk van elkaar.`,big:`Hoe groot is de kans op ${cum?'hoogstens':'precies'} ${k} ${c[2]} in ${tw}?`,cap:['Poissonverdeling','P(X = k) = e^(−λ) × λᵏ : k!'],
    scene:f=>beeld(f>=1?staven({f:i=>pois(l,i),van:0,tot:Math.ceil(l+3.5*Math.sqrt(l)+1),hl:i=>f>=2&&(cum?i<=k:i===k)?2:1})+KB.tekst(f>=2?`kans ≈ ${kd(a)}`:`λ = ${nl(l)}`,284,{m:18}):KB.tekst([`λ = ?`,`per ${dag?'dag':'uur'}: ${nl(l0)}`],130),'Poissonverdeling'),
    steps:[{t:'Het gemiddelde λ voor deze periode',tussen:t===1,type:'getal',hint:`Gemiddeld ${nl(l0)} per ${dag?'dag':'uur'}. Hoeveel verwacht je in ${tw}?`,velden:[{l:'λ',a:l}],diag:t===1?[]:[[l0,`Dat is per ${dag?'dag':'uur'}. Pas het aan de periode aan.`]],tip:`${nl(l0)} × ${nl(t)}`,uit:`λ = ${nl(l0)} × ${nl(t)} = ${nl(l)}`},
      {t:'De kans',type:'getal',hint:cum?`Tel de kansen op 0 tot en met ${k} op. ${REK}`:`e^(−${nl(l)}) × ${nl(l)}${sup(k)} : ${k}!`,velden:[kans('kans',a)],diagFn:kansDiag(a,[[pois(l,k),`Dat is de kans op precies ${k}.`],[poisCum(l,k),`Dat is de kans op hoogstens ${k}.`]].filter(d=>Math.abs(d[0]-a)>.0011)),tip:cum?`poissoncdf(${nl(l)}; ${k})`:`poissonpdf(${nl(l)}; ${k})`,uit:cum?`P(X ≤ ${k}) ≈ ${kd(a)}`:`e^(−${nl(l)}) × ${nl(l)}${sup(k)} : ${k}! ≈ ${kd(a)}`}],
    res:`λ = ${nl(l)}: kans ≈ ${kd(a)}`};
}
function vWachten(){
  if(Math.random()<.5){
    const p=kies([.1,.2,.25,.3,.5]),k=rnd(2,6),pas=Math.random()<.5,a=pas?(1-p)**(k-1)*p:(1-p)**k,w=kies([`Je gooit tot je raak hebt. De kans op raak is steeds ${nl(p)}.`,`Je opent pakjes tot je een zeldzame kaart vindt. De kans per pakje is ${nl(p)}.`]);
    return {tag:'geometrisch',ask:w,big:pas?`Hoe groot is de kans dat het precies bij poging ${k} voor het eerst lukt?`:`Hoe groot is de kans dat het na ${k} pogingen nog niet gelukt is?`,cap:['Geometrische verdeling','Eerst alleen missers, dan raak.'],
      scene:f=>beeld(staven({f:i=>(1-p)**(i-1)*p,van:1,tot:12,hl:i=>f>=2&&(pas?i===k:i>k)?2:1,xnaam:'poging'})+(f>=2?KB.tekst(`kans ≈ ${kd(a)}`,284,{m:18}):''),'Geometrische verdeling'),
      steps:[{t:'Hoeveel missers eerst?',tussen:true,type:'getal',hint:pas?`Poging ${k} is raak. Wat was er daarvoor?`:'Alle pogingen zijn mis.',velden:[{l:'missers',a:pas?k-1:k}],tip:pas?`${k} − 1`:`${k}`,uit:`${pas?k-1:k} missers, elk met kans ${nl(rond(1-p))}`},
        {t:'De kans',type:'getal',hint:pas?`${nl(rond(1-p))}${sup(k-1)} × ${nl(p)}`:`${nl(rond(1-p))}${sup(k)}`,velden:[kans('kans',a)],diagFn:kansDiag(a,[[(1-p)**k*p,'Je telde één misser te veel.'],[nCr(k,1)*p*(1-p)**(k-1),'Dat is precies één keer raak op een willekeurige plek. Hier is de laatste poging raak.']].filter(d=>Math.abs(d[0]-a)>.0011)),tip:'Vermenigvuldig de kansen van alle pogingen.',uit:`${nl(rond(1-p))}${sup(pas?k-1:k)}${pas?` × ${nl(p)}`:''} ≈ ${kd(a)}`}],
      res:`kans ≈ ${kd(a)}`};
  }
  const g=kies([4,5,8,10,20]),t=kies([2,3,5,8,10,12]),links=Math.random()<.5,a=links?1-Math.exp(-t/g):Math.exp(-t/g);
  return {tag:'exponentieel',ask:`De wachttijd tot de volgende klant is exponentieel verdeeld. Gemiddeld wacht je ${g} minuten.`,big:`Hoe groot is de kans dat je ${links?'korter':'langer'} dan ${t} minuten wacht?`,cap:['Exponentiële verdeling','P(T > t) = e^(−λt), met λ = 1 : gemiddelde.'],
    scene:f=>beeld(klok({g:x=>Math.exp(-x/g)/g,x0:0,x1:Math.max(3.5*g,t*1.3),vlak:f>=2?[links?[0,t,2]:[t,1e9,2]]:[],merk:[[0,'0'],[t,`${t}`]]})+(f>=2?KB.tekst(`kans ≈ ${kd(a)}`,265,{m:18}):''),'Exponentiële verdeling'),
    steps:[{t:'Bereken λ',tussen:true,type:'getal',hint:'λ is het gemiddelde aantal klanten per minuut.',velden:[{l:'λ',a:1/g,tol:.0005}],diag:[[g,'Dat is de gemiddelde wachttijd. λ is 1 gedeeld door dat getal.']],tip:`1 : ${g}`,uit:`λ = 1 : ${g} = ${nl(1/g)}`},
      {t:'De kans',type:'getal',hint:`P(T > ${t}) = e^(−${nl(1/g)} × ${t}).${links?' Je hebt juist de andere kant nodig.':''}`,velden:[kans('kans',a)],diagFn:kansDiag(a,[[1-a,'Dat is de andere kant.']].filter(d=>Math.abs(d[0]-a)>.0011)),tip:links?`1 − e^(−${nl(t/g)})`:`e^(−${nl(t/g)})`,uit:`${links?`1 − e^(−${nl(t/g)})`:`e^(−${nl(t/g)})`} ≈ ${kd(a)}`}],
    res:`kans ≈ ${kd(a)}`};
}
const SOORT={binomiaal:'vast aantal onafhankelijke pogingen met dezelfde kans',hypergeometrisch:'trekken zonder terugleggen uit een kleine groep',Poisson:'aantal gebeurtenissen in een vaste tijd',geometrisch:'aantal pogingen tot het eerste succes',exponentieel:'tijd tot de volgende gebeurtenis'};
function vWelke(){
  const s=kies(Object.keys(SOORT)),n=rnd(5,20),p=kies([.1,.2,.25,.4,.5]),N=kies([20,30,40]),K=N*kies([.1,.2,.5]),h=rnd(3,8),l=kies([2,3,5]),t=rnd(2,4);
  const d={binomiaal:[`Je gooit ${n} keer op een doel. De kans op raak is steeds ${nl(p)}. X is het aantal keer raak.`,n*p,`${n} × ${nl(p)}`],hypergeometrisch:[`In een doos zitten ${N} pennen, waarvan ${K} leeg. Je pakt er ${h} tegelijk. X is het aantal lege pennen.`,h*K/N,`${h} × ${K} : ${N}`],Poisson:[`Op een balie komen gemiddeld ${l} mensen per uur af. X is het aantal mensen in ${t} uur.`,l*t,`${l} × ${t}`],geometrisch:[`Je gooit door tot het raak is. De kans op raak is steeds ${nl(p)}. X is het nummer van de poging die raak is.`,1/p,`1 : ${nl(p)}`],exponentieel:[`Er komen gemiddeld ${l} berichten per uur binnen. X is de tijd in uren tot het volgende bericht.`,1/l,`1 : ${l}`]}[s];
  return {tag:'welke verdeling?',ask:d[0],big:'Welke verdeling past erbij, en wat is de verwachtingswaarde?',cap:['Kies het model','Tel je iets, of wacht je ergens op?'],
    scene:f=>beeld(KB.tekst(f>=1?[s,...(SOORT[s].length>34?[SOORT[s].slice(0,SOORT[s].lastIndexOf(' ',34)),SOORT[s].slice(SOORT[s].lastIndexOf(' ',34)+1)]:[SOORT[s]]),...(f>=2?[`E(X) = ${kd(d[1],2)}`]:[])]:['aantal of tijd?','vast aantal pogingen?','terugleggen?'],90,{m:17}),'Kernwoorden van de verdeling'),
    steps:[{t:'Kies de verdeling',type:'keuze',hint:'Let op: staat het aantal pogingen vast? Leg je terug? Gaat het om tijd?',opts:Object.keys(SOORT).map(q=>({t:q,ok:q===s,f:`Bij ${q}: ${SOORT[q]}.`})),uit:`${s}: ${SOORT[s]}`},
      {t:'Verwachtingswaarde',type:'getal',hint:`Wat verwacht je gemiddeld? Rond zo nodig af op twee decimalen.`,velden:[veld('E(X)',d[1])],tip:d[2],uit:`${d[2]} = ${nl(rond(d[1],3))}`}],
    res:`${s}, E(X) = ${kd(d[1],2)}`};
}
const BASIS=[vVerwacht,vSpel,vBinPrecies,vBinCum,vBinEV,vVuist,vNormaal,vGrens],MEER=[vSd,vOptellen,vBenader];
const LEVELS=[
  {id:1,title:'Verwachtingswaarde',ex:'waarde × kans, optellen',desc:'Bereken het gemiddelde op de lange duur.',maak:vVerwacht},
  {id:2,title:'Eerlijk spel?',ex:'uitkering − inleg',desc:'Bereken de gemiddelde winst van een loterij.',maak:vSpel},
  {id:3,niv:HV,title:'Standaardafwijking',ex:'μ → variantie → σ',desc:'Meet de spreiding van een kansverdeling.',maak:vSd},
  {id:4,niv:HV,title:'Optellen en middelen',ex:'σ × √n of σ : √n',desc:'Bereken μ en σ van een som of een gemiddelde.',maak:vOptellen},
  {id:5,title:'Binomiaal: precies k',ex:'10 nCr 3 × p³ × (1 − p)⁷',desc:'Bereken de kans op een precies aantal keer raak.',maak:vBinPrecies},
  {id:6,title:'Binomiaal: hoogstens en minstens',ex:'P(X ≥ 5) = 1 − P(X ≤ 4)',desc:'Schrijf de vraag om en gebruik cumulatieve kansen.',maak:vBinCum},
  {id:7,title:'Binomiaal: μ en σ',ex:'μ = n × p',desc:'Bereken verwachting en standaardafwijking.',maak:vBinEV},
  {id:8,title:'Vuistregels van de klokvorm',ex:'68% en 95%',desc:'Schat percentages met hele standaardafwijkingen.',maak:vVuist},
  {id:9,title:'Normale verdeling: kans',ex:'oppervlakte = kans',desc:'Bereken een kans bij elke grens.',maak:vNormaal},
  {id:10,title:'Normale verdeling: grens',ex:'laagste 5% → grens',desc:'Reken van een kans terug naar een grens.',maak:vGrens},
  {id:11,niv:HV,title:'Normale benadering',ex:'grens op ,5',desc:'Benader een binomiale kans met de klokvorm.',maak:vBenader},
  {id:12,niv:HO,title:'Poisson',ex:'λ per periode',desc:'Tel gebeurtenissen in een vaste tijd.',maak:vPoisson},
  {id:13,niv:HO,title:'Wachten',ex:'geometrisch en exponentieel',desc:'Bereken kansen op een wachttijd.',maak:vWachten},
  {id:14,niv:HO,title:'Welke verdeling?',ex:'kies uit vijf',desc:'Herken de verdeling in een verhaal.',maak:vWelke},
  {id:15,title:'Alles door elkaar',ex:'kies zelf de aanpak',desc:'Alle onderdelen van jouw niveau door elkaar.',maak:()=>kies(NIV==='havo'?BASIS:NIV==='ho'?[...BASIS,...MEER,vPoisson,vWachten,vWelke]:[...BASIS,...MEER])()},
];
const startBeeld=()=>beeld(staven({f:k=>bin(20,.4,k),van:0,tot:17,hl:k=>k<=6?2:1,kromme:[8,Math.sqrt(4.8)]}),'Binomiale verdeling met een klokvorm eroverheen',260);

/* ---------- Vrij proberen ---------- */
let V=Object.assign({modus:'bin',n:20,p:40,a:5,b:9,klok:true,mu:180,sd:7,l:170,r:190,la:3,k:2},lees('vrij',{}));
const VMODI=[['bin','Binomiaal'],['norm','Normaal'],['pois','Poisson']];
function renderVrij(){
  const m=V.modus;
  $('#left').innerHTML=`<section class="card">${vrijKop('<p>Kies een verdeling en verander de getallen. Het gekleurde deel is de kans van <i>van</i> tot en met <i>tot</i>. Je kunt dit ook als rekenmachine gebruiken bij Oefenen: je vraag blijft daar staan.</p>','Verander de getallen en kijk hoe de verdeling verandert.')}
    <div class="pick"><h3>Kies een verdeling</h3><span class="seg" role="group" aria-label="Verdeling">${VMODI.map(([k,t])=>`<button type="button" data-modus="${k}" aria-pressed="${m===k}">${t}</button>`).join('')}</span></div>
    ${m==='bin'?schuif('n','n',1,150,1,V.n)+schuif('p','p (%)',1,99,1,V.p)+schuif('a','van',0,150,1,V.a)+schuif('b','tot',0,150,1,V.b)+`<div class="actions"><button type="button" class="chipbtn" id="klokknop" aria-pressed="${V.klok}">Klokvorm erbij</button></div>`
      :m==='norm'?`<form id="nvelden" class="velden">${[['mu','gemiddelde μ'],['sd','standaardafwijking σ'],['l','van'],['r','tot']].map(([k,t])=>`<label class="veld"><span>${t}</span><input id="v_${k}" inputmode="decimal" autocomplete="off" value="${nl(V[k])}"></label>`).join('')}</form><p class="small">Geen ondergrens of bovengrens? Maak het vak leeg.</p>`
      :`<form id="nvelden" class="velden"><label class="veld"><span>gemiddelde λ</span><input id="v_la" inputmode="decimal" autocomplete="off" value="${nl(V.la)}"></label></form>`+schuif('k','k',0,30,1,V.k)}
    <p class="formule" id="vform" aria-live="polite"></p><table class="telling"><tbody id="vtab"></tbody></table></section>`;
  $('#left').querySelectorAll('[data-modus]').forEach(b=>b.onclick=()=>{V.modus=b.dataset.modus;renderVrij();$(`[data-modus="${V.modus}"]`).focus();});
  $('#left').querySelectorAll('input[type=range]').forEach(s=>s.oninput=()=>{V[s.id.slice(2)]=+s.value;$('#o_'+s.id.slice(2)).textContent=nl(+s.value);vrijBeeld();});
  if($('#klokknop'))$('#klokknop').onclick=()=>{V.klok=!V.klok;$('#klokknop').setAttribute('aria-pressed',String(V.klok));vrijBeeld();};
  if($('#nvelden')){$('#nvelden').onsubmit=e=>e.preventDefault();$('#left').querySelectorAll('#nvelden input').forEach(i=>i.oninput=()=>{const k=i.id.slice(2),w=getal(i.value);if(w==null&&k!=='l'&&k!=='r')return;V[k]=w;vrijBeeld();});}
  vrijBeeld();
}
function vrijBeeld(){
  bewaar('vrij',V);const rw=(a,b)=>`<tr><td>${a}</td><td>${b}</td></tr>`,zet=(f,t)=>{$('#vform').textContent=f;$('#vtab').innerHTML=t;};
  if(V.modus==='bin'){const {n,a}=V,b=Math.min(V.b,n),p=V.p/100,mu=n*p,s=Math.sqrt(mu*(1-p)),k=b<a?0:binCum(n,p,b)-(a?binCum(n,p,a-1):0);
    toon(beeld(binBeeld(n,p,i=>i>=a&&i<=b?2:1,V.klok?{kromme:[mu,s]}:{}),`Binomiale verdeling met n ${n} en p ${V.p} procent`,260));
    zet(b<a?'Kies "van" kleiner dan "tot".':`P(${a} ≤ X ≤ ${b}) = ${kd(k,4)}`,rw('verwachtingswaarde μ',kd(mu,2))+rw('standaardafwijking σ',kd(s,2))+rw(`precies ${b}`,kd(bin(n,p,b),4))+rw(`hoogstens ${b}`,kd(binCum(n,p,b),4))+rw(`minstens ${a}`,kd(a>n?0:1-(a?binCum(n,p,a-1):0),4)));
    caption('Binomiale verdeling','Maak n groter. De staven gaan steeds meer op de klokvorm lijken.');return;}
  if(V.modus==='norm'){const {mu,sd}=V,l=V.l??-Infinity,r=V.r??Infinity;if(!(sd>0)){zet('σ moet groter zijn dan 0.','');return;}const k=r>l?norm(l,r,mu,sd):0,mk=[[mu,nl(mu)]];[l,r].forEach(x=>{if(Number.isFinite(x)&&Math.abs(x-mu)<3.6*sd&&x!==mu)mk.push([x,nl(x),KB.BRUIN,20]);});
    toon(beeld(klok({mu,sd,vlak:r>l?[[l,r,2]]:[],merk:mk}),`Normale verdeling met gemiddelde ${nl(mu)} en standaardafwijking ${nl(sd)}`,250));
    zet(r>l?`kans ≈ ${kd(k,4)}`:'Kies "van" kleiner dan "tot".',(Number.isFinite(l)?rw(`z bij ${nl(l)}`,kd((l-mu)/sd,3)):'')+(Number.isFinite(r)?rw(`z bij ${nl(r)}`,kd((r-mu)/sd,3))+rw(`links van ${nl(r)}`,kd(norm(-Infinity,r,mu,sd),4)):'')+rw('laagste 2,5% tot',nl(rond(mu+phiInv(.025)*sd,2)))+rw('hoogste 2,5% vanaf',nl(rond(mu+phiInv(.975)*sd,2))));
    caption('Normale verdeling','De oppervlakte van het gekleurde vlak is de kans.');return;}
  const la=klem(V.la,.1,30),k=V.k;toon(beeld(staven({f:i=>pois(la,i),van:0,tot:Math.max(6,Math.ceil(la+4*Math.sqrt(la))),hl:i=>i===k?2:1}),`Poissonverdeling met gemiddelde ${nl(la)}`,260));
  zet(`P(X = ${k}) = ${kd(pois(la,k),4)}`,rw('gemiddelde λ',nl(la))+rw('standaardafwijking √λ',kd(Math.sqrt(la),2))+rw(`hoogstens ${k}`,kd(poisCum(la,k),4))+rw(`meer dan ${k}`,kd(1-poisCum(la,k),4)));
  caption('Poissonverdeling',V.la===la?'Zo tel je zeldzame gebeurtenissen in een vaste tijd.':'λ mag hier van 0,1 tot en met 30 lopen.');
}

/* ---------- Uitleg ---------- */
const DOBBEL=[0,1,2,3],DP=[.4,.3,.2,.1];
const WALKS=[
  {n:'Gemiddeld',s:[
    {id:'verwachting',t:'Verwachtingswaarde',p:'Een kapper krijgt per kwartier 0, 1, 2 of 3 klanten, met kansen 0,4 · 0,3 · 0,2 · 0,1. Het gemiddelde op de lange duur is 0 × 0,4 + 1 × 0,3 + 2 × 0,2 + 3 × 0,1 = <b>1</b>. Dat heet de <b>verwachtingswaarde</b> E(X) of μ.',sc:()=>beeld(tabelBeeld(DOBBEL,DP)+stavenTabel(DOBBEL,DP,{lijn:[[1,'E(X) = 1']],b:140,h:105}),'Kansverdeling met verwachtingswaarde 1',306)},
    {id:'eerlijk',t:'Eerlijk spel',p:'Een lot kost € 2. Er zijn 100 loten, met één prijs van € 50 en tien van € 5. Gemiddeld krijg je (50 + 50) : 100 = € 1 terug. Per lot verlies je gemiddeld <b>€ 1</b>. Bij een <b>eerlijk spel</b> is dat 0.',sc:()=>beeld(KB.tabel([['uitkering','€ 0','€ 5','€ 50'],['kans','0,89','0,1','0,01']],{y:50,h:44,b0:92})+KB.tekst(['gemiddeld terug: € 1','1 − 2 = −1'],190,{m:18}),'Tabel van een loterij')},
    {id:'spreiding',t:'Standaardafwijking',p:'Neem dezelfde kapper met μ = 1. De verschillen met 1 zijn −1, 0, 1 en 2. Kwadrateer ze, neem ze keer de kans en tel op: 0,4 + 0 + 0,2 + 0,4 = 1. Dat is de <b>variantie</b>. De wortel daarvan is de <b>standaardafwijking</b> σ = 1.',sc:()=>beeld(tabelBeeld(DOBBEL,DP,[1,0,1,4],'(x − μ)²')+KB.tekst(['variantie = 1','σ = √1 = 1'],190,{m:19}),'Tabel met gekwadrateerde verschillen')},
    {id:'optellen',t:'Optellen en middelen',p:'Een appel weegt 150 gram met σ = 10. Vier appels wegen samen gemiddeld 600 gram. De standaardafwijking is niet 40, maar 10 × √4 = <b>20</b>. Bij het gemiddelde van vier appels is hij 10 : √4 = <b>5</b>. Dit is de <b>wortel-n-wet</b>. De appels moeten onafhankelijk zijn.',sc:()=>beeld(klok({mu:600,sd:20,vlak:[[580,620,2]],merk:[[580,'580'],[600,'600'],[620,'620']]})+KB.tekst('σ = 10 × √4 = 20',262,{m:18}),'Klokvorm rond 600 gram')}]},
  {n:'Binomiaal',s:[
    {id:'binomiaal',t:'Binomiale verdeling',p:'Je neemt 5 strafschoppen. De kans op raak is steeds 0,6. Precies 3 keer raak: er zijn 5 nCr 3 = 10 volgordes, elk met kans 0,6³ × 0,4². Samen 10 × 0,03456 ≈ <b>0,346</b>. Het aantal keer raak is <b>binomiaal verdeeld</b>.',sc:()=>beeld(staven({f:k=>bin(5,.6,k),tot:5,hl:k=>k===3?2:1,getal:true,xnaam:'aantal raak'}),'Binomiale verdeling met n 5 en p 0,6',270)},
    {id:'cumulatief',t:'Hoogstens en minstens',p:'De rekenmachine geeft met binomcdf alleen P(X ≤ k). Schrijf je vraag dus om. Minstens 4 van de 5 is alles <b>behalve</b> 0 tot en met 3: P(X ≥ 4) = 1 − P(X ≤ 3) ≈ 1 − 0,663 = <b>0,337</b>.',sc:()=>beeld(staven({f:k=>bin(5,.6,k),tot:5,hl:k=>k>=4?2:1,xnaam:'aantal raak'})+KB.tekst('1 − P(X ≤ 3)',290,{m:17}),'Binomiale verdeling, 4 en 5 gekleurd',302)},
    {id:'binomiaal-ev',t:'μ en σ bij binomiaal',p:'Bij 100 strafschoppen met kans 0,6 verwacht je 100 × 0,6 = <b>60</b> doelpunten. De standaardafwijking is √(100 × 0,6 × 0,4) = √24 ≈ <b>4,90</b>. Korter: μ = np en σ = √(np(1 − p)).',sc:()=>beeld(binBeeld(100,.6,k=>Math.abs(k-60)<=4.9?2:1,{lijn:[[60,'μ = 60']]}),'Binomiale verdeling rond 60',260)}]},
  {n:'Normaal',s:[
    {id:'klokvorm',t:'De klokvorm',p:'Lengtes, gewichten en meetfouten liggen vaak in een <b>klokvorm</b> rond het gemiddelde. Dat heet een <b>normale verdeling</b>. Je hebt er twee getallen voor nodig: μ (waar de top ligt) en σ (hoe breed de klok is). De <b>oppervlakte</b> onder de grafiek is de kans.',sc:()=>beeld(klok({mu:180,sd:7,vlak:[[180,187,2]],merk:[[166,'166'],[173,'173'],[180,'180'],[187,'187'],[194,'194']]})+KB.tekst('μ = 180 en σ = 7',262,{m:18}),'Klokvorm rond 180')},
    {id:'vuistregels',t:'Vuistregels',p:'Ongeveer <b>68%</b> ligt minder dan 1σ van het gemiddelde. Ongeveer <b>95%</b> ligt minder dan 2σ van het gemiddelde. Boven μ + 2σ ligt dus nog maar 2,5%.',sc:()=>beeld(klok({mu:180,sd:7,vlak:[[166,194,1],[173,187,2]],merk:[[166,'166'],[173,'173'],[180,'180'],[187,'187'],[194,'194']]})+KB.tekst('68% oranje, samen met blauw 95%',262,{m:16}),'Klokvorm met 68 en 95 procent')},
    {id:'normaal-kans',t:'Een kans berekenen',p:'Hoeveel deel is langer dan 190 cm? De z-waarde zegt hoeveel σ je van μ zit: (190 − 180) : 7 ≈ 1,43. De rekenmachine geeft normalcdf(190; 10⁹⁹; 180; 7) ≈ <b>0,077</b>.',sc:()=>beeld(klok({mu:180,sd:7,vlak:[[190,Infinity,2]],merk:[[180,'180'],[190,'190']]})+KB.tekst('z ≈ 1,43 · kans ≈ 0,077',262,{m:17}),'Klokvorm met de rechterstaart gekleurd')},
    {id:'grens',t:'Een grens zoeken',p:'Vanaf welke lengte hoor je bij de langste 10%? Links van die grens ligt 0,90. Dan is invNorm(0,90; 180; 7) ≈ <b>189,0</b> cm. Je rekent dus van kans naar grens.',sc:()=>beeld(klok({mu:180,sd:7,vlak:[[188.97,Infinity,2]],merk:[[180,'180'],[188.97,'189,0']]})+KB.tekst('links 0,90 · rechts 0,10',262,{m:17}),'Klokvorm met de hoogste 10 procent')},
    {id:'benadering',t:'Normale benadering',p:'Bij grote n lijkt de binomiale verdeling op een klok. Neem n = 100 en p = 0,6: μ = 60 en σ ≈ 4,90. Voor P(X ≤ 55) neem je als grens <b>55,5</b>, want de hele staaf van 55 doet mee. Dat heet de <b>continuïteitscorrectie</b>. De kans is ≈ 0,179.',sc:()=>beeld(binBeeld(100,.6,k=>k<=55?2:1,{kromme:[60,Math.sqrt(24)]}),'Binomiale staven met klokvorm',260)}]},
  {n:'Hbo en wo',s:[
    {id:'poisson',t:'Poissonverdeling',p:'Een helpdesk krijgt gemiddeld 3 telefoontjes per uur, onafhankelijk van elkaar. Het aantal in een uur is <b>Poissonverdeeld</b> met λ = 3. De kans op precies 2 is e⁻³ × 3² : 2! ≈ <b>0,224</b>. De standaardafwijking is √λ.',sc:()=>beeld(staven({f:k=>pois(3,k),tot:9,hl:k=>k===2?2:1})+KB.tekst('λ = 3',284,{m:18}),'Poissonverdeling met gemiddelde 3')},
    {id:'wachten',t:'Wachten op het eerste succes',p:'De kans op raak is 0,3. Pas raak bij poging 4: 0,7³ × 0,3 ≈ <b>0,103</b>. Dat is de <b>geometrische</b> verdeling. Wacht je in echte tijd, dan gebruik je de <b>exponentiële</b> verdeling: P(T > t) = e<sup>−λt</sup>.',sc:()=>beeld(staven({f:k=>.7**(k-1)*.3,van:1,tot:12,hl:k=>k===4?2:1,xnaam:'poging'}),'Geometrische verdeling',260)},
    {id:'hypergeometrisch',t:'Zonder terugleggen',p:'Trek je zonder terugleggen uit een kleine groep, dan verandert de kans steeds. Dan geldt de <b>hypergeometrische</b> verdeling. Die reken je uit met combinaties. Is de groep heel groot, dan maakt terugleggen bijna niets uit en mag je binomiaal rekenen.',sc:()=>beeld(KB.vaas([[4,3,'R'],[6,0,'W']],{y:30})+KB.tekst(['P(1 rood bij 3) = 0,5','met terugleggen: 0,432'],190,{m:17}),'Vaas met 4 rode en 6 witte ballen')}]},
  {n:'Veelgemaakte fouten',s:[
    {id:'fout-minstens',t:'Minstens',p:'P(X ≥ 4) is 1 min alles wat <b>kleiner</b> is dan 4. De 4 zelf moet blijven staan.',sc:()=>foutBeeld('P(X ≥ 4)\n= 1 − P(X ≤ 4)','P(X ≥ 4)\n= 1 − P(X ≤ 3)')},
    {id:'fout-sd',t:'Standaardafwijkingen optellen',p:'Tel nooit standaardafwijkingen op. Tel de <b>varianties</b> op en neem dan de wortel.',sc:()=>foutBeeld('vier appels, σ = 10\n10 + 10 + 10 + 10 = 40','√(100 + 100 + 100 + 100)\n= 20')},
    {id:'fout-precies',t:'Precies één waarde',p:'Bij een normale verdeling is de kans op <b>precies</b> 180 cm gelijk aan 0. Een lijn heeft geen oppervlakte. Bedoel je afgerond 180, neem dan het stuk van 179,5 tot 180,5.',sc:()=>foutBeeld('normalpdf bij 180\nis de kans op 180','van 179,5 tot 180,5:\nkans ≈ 0,057')}]},
];
const LAB={id:'kansverdelingen',NIVEAUS:[['havo','havo'],['vwo','vwo'],['ho','hbo/wo']],uitlegNiv:{vwo:['spreiding','optellen','benadering','fout-sd'],ho:['poisson','wachten','hypergeometrisch']},titel:'Kansverdelingen',LEVELS,startBeeld,startCap:'Binomiaal en normaal',WALKS,HULP,renderVrij,
  leerpadNoot:'Heb je een rekenhulp nodig? Bij <i>Vrij proberen</i> kun je elke kans aflezen. Je vraag blijft dan staan.',
  uitlegInfo:['Wat is een kansverdeling?','Een kansverdeling laat zien welke uitkomsten er zijn en hoe groot de kans op elke uitkomst is. Alle kansen samen zijn 1.'],
  doelen:['Je kunt een verwachtingswaarde berekenen en zeggen of een spel eerlijk is.','Je kunt binomiale kansen berekenen: precies, hoogstens en minstens.','Je kunt μ en σ van een binomiale verdeling berekenen.','Je kunt de vuistregels van de normale verdeling gebruiken.','Je kunt bij een normale verdeling een kans of een grens berekenen.','Vwo: je kunt de standaardafwijking berekenen en de wortel-n-wet gebruiken.','Vwo: je kunt een binomiale kans benaderen met de normale verdeling.','Hbo/wo: je kunt rekenen met Poisson en wachttijden, en de juiste verdeling kiezen.'],
  opRij:`<table><thead><tr><th>Verdeling</th><th>Wanneer</th><th>μ</th><th>σ</th></tr></thead><tbody>
    <tr><td>binomiaal</td><td>n pogingen, vaste kans p</td><td>np</td><td>√(np(1 − p))</td></tr><tr><td>normaal</td><td>klokvorm</td><td>μ</td><td>σ</td></tr><tr><td>som van n</td><td>onafhankelijk</td><td>nμ</td><td>σ√n</td></tr><tr><td>gemiddelde van n</td><td>onafhankelijk</td><td>μ</td><td>σ : √n</td></tr>
    <tr><td>Poisson</td><td>aantal in vaste tijd</td><td>λ</td><td>√λ</td></tr><tr><td>geometrisch</td><td>poging van het eerste succes</td><td>1 : p</td><td>√(1 − p) : p</td></tr><tr><td>exponentieel</td><td>wachttijd</td><td>1 : λ</td><td>1 : λ</td></tr></tbody></table>
    <p class="hand">P(X ≥ k) = 1 − P(X ≤ k − 1). Bij een continue verdeling is de kans op precies één waarde 0.</p>`};
