/* Rente en beleggen: winst en verlies, rente, afschrijving, inleg, contante waarde en een eenvoudig optiemodel. */
const {kd,beeld,rond,sup,T:TX,L:LN,R:RH,C:CI,lijnpad:PAD}=KB;
const HV=['vwo','ho'],HO=['ho'],ROOD=KB.ROOD,BRUIN=KB.BRUIN;
/* 1234.5 → 1.234,50 */
const eur=(x,d=Number.isInteger(rond(x,2))?0:2)=>`€ ${x<0?'−':''}${Math.abs(x).toFixed(d).replace('.',',').replace(/\B(?=(\d{3})+(?!\d))/g,'.')}`;
const geld=(l,a,ruim=0)=>({l,a,tol:Math.max(.0051,ruim),toon:Number.isInteger(rond(a,2))?String(rond(a,2)).replace('-','−'):kd(a,2)}),pc=(l,a,d=1)=>({l,a,tol:.5001*10**-d+1e-9,toon:nl(rond(a,d)),e:'%'});
const gf=p=>nl4(1+p/100),nl4=x=>String(rond(x,5)).replace('.',',').replace('-','−');

/* ---------- tekenen ---------- */
/* Lijngrafiek van geldreeksen: r = [[punten [t, y], kleur, stippel], …]; h: hoogte van het vlak. */
function graf(r,{h=200,xn='jaar',punt=true,lijn,x1,van0=true}={}){const al=r.flatMap(q=>q[0]),xm=x1??Math.max(...al.map(p=>p[0])),hi=Math.max(...al.map(p=>p[1]))*1.05,laag=van0?0:Math.min(...al.map(p=>p[1]))*.95,X=x=>56+288*x/xm,Y=y=>22+h*(1-(y-laag)/(hi-laag)),stap=v=>{const p=10**Math.floor(Math.log10(v)),f=v/p;return p*(f>5?10:f>2?5:f>1?2:1);},sy=stap((hi-laag)/5),sx=Math.max(1,stap(xm/8)),uit=[];
  for(let y=Math.ceil(laag/sy)*sy;y<=hi;y+=sy)uit.push(LN(56,Y(y),344,Y(y),{k:'#d5dbe5',d:1})+TX(50,Y(y)+5,String(rond(y,2)).replace('.',',').replace(/\B(?=(\d{3})+(?!\d))/g,'.'),{m:14,a:'end'}));
  for(let x=0;x<=xm+1e-9;x+=sx)uit.push(LN(X(x),22+h,X(x),27+h,{d:2})+TX(X(x),22+h+20,nl(x),{m:14}));
  return uit.join('')+LN(56,16,56,22+h)+LN(56,22+h,344,22+h)+TX(344,22+h+38,xn,{m:14,a:'end',k:BRUIN})+TX(50,13,'€',{m:14,a:'end',k:BRUIN})+(lijn!=null?LN(56,Y(lijn),344,Y(lijn),{k:BRUIN,s:1}):'')+r.map(([p,k,s])=>PAD(p.map(([x,y])=>[X(x),Y(y)]),{k:k||KB.VAK,d:3,s})+(punt&&p.length<26?p.map(([x,y])=>CI(X(x),Y(y),4,{k:k===ROOD?2:1,d:1.3})).join(''):'')).join('');}
const reeks=(n,f)=>Array.from({length:n+1},(_,t)=>[t,f(t)]);
/* Staven naast elkaar: [[naam, bedrag, kleur], …] */
const bal=(l,h=150)=>{const m=Math.max(...l.map(q=>Math.abs(q[1])),1),st=300/l.length;return LN(24,30+h,336,30+h)+l.map(([n,v,k],i)=>{const H=Math.abs(v)/m*(h-10),x=30+st*(i+.5);return RH(x-st*.32,30+h-H,st*.64,H,{k:k??1})+TX(x,30+h-H-8,eur(v),{m:15})+TX(x,30+h+20,n,{m:14,k:BRUIN});}).join('');};
/* Koersboom: k = koersen per laag, v = waarde van de optie per laag (of null). */
function koersboom(k,v,{hl}={}){const n=k.length,X=i=>50+260*i/(n-1),Y=(i,j)=>124-(i-2*j)*[62,62,62,46,34][n],uit=[];
  k.forEach((r,i)=>r.forEach((_,j)=>{if(i<n-1)uit.push(LN(X(i),Y(i,j),X(i+1),Y(i+1,j),{k:'#6b7a94',d:2.5})+LN(X(i),Y(i,j),X(i+1),Y(i+1,j+1),{k:'#6b7a94',d:2.5}));}));
  k.forEach((r,i)=>r.forEach((s,j)=>{const w=v?.[i]?.[j];uit.push(RH(X(i)-40,Y(i,j)-17,80,34,{k:'licht',d:1.6})+TX(X(i),Y(i,j)+6,eur(s),{m:15})+(w!=null?TX(X(i),Y(i,j)+36,`optie ${eur(w)}`,{m:14,k:ROOD}):''));}));return uit.join('');}

/* ---------- winst, rente, afschrijving ---------- */
function vWinst(){
  const w=kies(['een fiets','een gitaar','een spelcomputer','een jas','een skateboard']),i=kies([40,50,80,120,160,200,250]),p=kies([-40,-25,-20,-10,15,20,25,30,50,60]),v=rond(i*(1+p/100),2),d=rond(v-i,2);
  return {tag:'winst en verlies',ask:`Een winkel koopt ${w} in voor ${eur(i)} en verkoopt die voor ${eur(v)}.`,big:'Hoeveel procent van de inkoopprijs is de winst of het verlies?',cap:['Winst en verlies','Vergelijk altijd met het bedrag waarmee je begon.'],
    scene:f=>beeld(bal([['inkoop',i,1],['verkoop',v,2]])+(f>=1?TX(180,234,`verschil ${eur(d)}`,{m:17}):'')+(f>=2?TX(180,262,`${nl(p)}%`,{m:19,k:KB.VAK}):''),'Staven met inkoop en verkoop',275),
    steps:[{t:'Winst in euro',tussen:true,type:'getal',hint:'Verkoop min inkoop. Bij verlies krijg je een minteken.',velden:[geld('winst (€)',d)],diag:[[-d,'Doe verkoop min inkoop.']],tip:`${nl(v)} − ${i}`,uit:`${eur(v)} − ${eur(i)} = ${eur(d)}`},
      {t:'Winst in procenten',type:'getal',hint:'Deel de winst door de inkoopprijs. Doe dan keer 100. Zet bij verlies een minteken.',velden:[pc('winst',p)],diag:[[100*d/v,'Deel door de inkoopprijs, niet door de verkoopprijs.'],[-p,'Let op het teken.']],tip:`${nl(d)} : ${i} × 100`,uit:`${nl(d)} : ${i} × 100 = ${nl(p)}%`}],
    res:`${p<0?'verlies':'winst'} ${nl(Math.abs(p))}%`};
}
function vEnkel(){
  const K=kies([400,500,800,1000,1500,2000,5000]),p=kies([1,1.5,2,2.5,3,4,5]),n=rnd(2,8),r=K*p/100,e=K+n*r;
  return {tag:'enkelvoudige rente',ask:`Je leent ${eur(K)} uit tegen ${nl(p)}% enkelvoudige rente per jaar. De rente gaat steeds over het beginbedrag.`,big:`Hoeveel krijg je na ${n} jaar in totaal terug?`,cap:['Enkelvoudige rente','Elk jaar komt er hetzelfde bedrag bij: een rechte lijn.'],
    scene:f=>beeld(graf([[reeks(f>=2?n:f>=1?1:0,t=>K+r*t).concat(f?[]:[[0,K]])]],{x1:n})+(f>=2?TX(200,284,`${eur(K)} + ${n} × ${eur(r)} = ${eur(e)}`,{m:15,k:KB.VAK}):''),'Grafiek van enkelvoudige rente',298),
    steps:[{t:'Rente per jaar',tussen:true,type:'getal',hint:`Neem ${nl(p)}% van ${eur(K)}.`,velden:[geld('rente (€)',r)],diag:[[K*p,'Deel nog door 100.']],tip:`${nl4(p/100)} × ${K}`,uit:`${nl4(p/100)} × ${K} = ${eur(r)}`},
      {t:`Bedrag na ${n} jaar`,type:'getal',hint:`Tel ${n} keer de rente op bij het beginbedrag.`,velden:[geld('totaal (€)',e)],diag:[[n*r,'Dat is alleen de rente. Tel het beginbedrag erbij.'],[K*(1+p/100)**n,'Dat is rente op rente. Hier gaat de rente steeds over het beginbedrag.']].filter(d=>Math.abs(d[0]-e)>.006),tip:`${K} + ${n} × ${nl(r)}`,uit:`${K} + ${n} × ${nl(r)} = ${eur(e)}`}],
    res:eur(e)};
}
function vSamen(){
  const K=kies([500,800,1000,1200,2000,2500,4000]),p=kies([1.5,2,2.5,3,3.5,4,5,6]),n=rnd(3,15),g=1+p/100,e=K*g**n;
  return {tag:'samengestelde rente',ask:`Je zet ${eur(K)} op een rekening met ${nl(p)}% rente per jaar. De rente blijft erop staan.`,big:`Hoeveel staat er na ${n} jaar op de rekening?`,cap:['Rente op rente','eindbedrag = beginbedrag × groeifactorⁿ'],
    scene:f=>beeld(graf([[reeks(f>=2?n:0,t=>K*g**t).concat(f>=2?[]:[[0,K]])]],{x1:n})+(f>=1?TX(200,284,f>=2?`${K} × ${nl4(g)}${sup(n)} ≈ ${eur(e)}`:`groeifactor ${nl4(g)}`,{m:15,k:KB.VAK}):''),'Grafiek van samengestelde rente',298),
    steps:[{t:'Groeifactor per jaar',tussen:true,type:'getal',hint:`Je houdt 100% en er komt ${nl(p)}% bij.`,velden:[{l:'factor',a:g,tol:.00001,toon:nl4(g)}],diag:[[1+p/10,`${nl(p)}% is ${nl4(p/100)}, niet ${nl4(p/10)}.`],[p/100,'Tel er 1 bij op: het beginbedrag blijft staan.']],tip:`1 + ${nl(p)} : 100`,uit:`1 + ${nl(p)} : 100 = ${nl4(g)}`},
      {t:'Eindbedrag',type:'getal',hint:`${K} × ${nl4(g)}${sup(n)}. Rond af op centen.`,velden:[geld('bedrag (€)',e,.011)],diag:[[K*(1+n*p/100),'Dat is enkelvoudige rente. Reken met rente op rente.'],[K*g**(n-1),`Je bent één jaar vergeten: gebruik ${sup(n)}.`]].filter(d=>Math.abs(d[0]-e)>.012),tip:`${K} × ${nl4(g)}${sup(n)}`,uit:`${K} × ${nl4(g)}${sup(n)} ≈ ${eur(e,2)}`}],
    res:eur(e,2)};
}
function vAfschrijf(){
  const w=kies(['Een bestelbus','Een auto','Een machine','Een scooter']),A=kies([1200,2400,8000,15000,24000]),lin=Math.random()<.5;
  if(lin){const n=rnd(4,8),R0=kies([0,.1,.2])*A,a=(A-R0)/n,t=rnd(2,n-1),e=A-t*a;
    return {tag:'afschrijven met een vast bedrag',ask:`${w} kost ${eur(A)}. Na ${n} jaar is de restwaarde ${eur(R0)}. Het bedrijf schrijft elk jaar evenveel af.`,big:`Hoeveel is ${w.replace('Een','de')} na ${t} jaar nog waard?`,cap:['Vast bedrag','Elk jaar gaat er hetzelfde bedrag af.'],
      scene:f=>beeld(graf([[f>=1?reeks(n,x=>A-a*x):[[0,A],[0,A]]]],{x1:n})+(f>=1?TX(200,284,f>=2?`na ${t} jaar: ${eur(e)}`:`per jaar ${eur(a)}`,{m:16,k:KB.VAK}):''),'Dalende rechte lijn',298),
      steps:[{t:'Afschrijving per jaar',tussen:true,type:'getal',hint:'Trek de restwaarde af van de aanschafprijs. Deel door het aantal jaren.',velden:[geld('per jaar (€)',a)],diag:[[A/n,'Trek eerst de restwaarde eraf.']].filter(d=>Math.abs(d[0]-a)>.01),tip:`(${A} − ${R0}) : ${n}`,uit:`(${A} − ${R0}) : ${n} = ${eur(a)}`},
        {t:`Waarde na ${t} jaar`,type:'getal',hint:`Trek ${t} keer de afschrijving af.`,velden:[geld('waarde (€)',e,.011*t)],diag:[[t*a,'Dat is wat er af is gegaan. Trek dat af van de prijs.']].filter(d=>Math.abs(d[0]-e)>.05),tip:`${A} − ${t} × ${nl(rond(a,2))}`,uit:`${A} − ${t} × ${kd(a,2)} ≈ ${eur(e)}`}],
      res:eur(e)};}
  const p=kies([10,15,20,25,30]),g=1-p/100,t=rnd(2,6),e=A*g**t;
  return {tag:'afschrijven met een percentage',ask:`${w} kost ${eur(A)}. Elk jaar gaat er ${p}% van de waarde af.`,big:`Hoeveel is ${w.replace('Een','de')} na ${t} jaar nog waard?`,cap:['Vast percentage','Elk jaar vermenigvuldig je met hetzelfde getal onder de 1.'],
    scene:f=>beeld(graf([[f>=2?reeks(Math.max(t,6),x=>A*g**x):[[0,A],[0,A]]]],{x1:Math.max(t,6)})+(f>=1?TX(200,284,f>=2?`${A} × ${nl(g)}${sup(t)} ≈ ${eur(e,2)}`:`factor ${nl(g)}`,{m:16,k:KB.VAK}):''),'Dalende kromme lijn',298),
    steps:[{t:'Factor per jaar',tussen:true,type:'getal',hint:`Er gaat ${p}% af. Hoeveel procent blijft er over?`,velden:[{l:'factor',a:g,tol:.00001}],diag:[[p/100,'Dat is het deel dat eraf gaat.'],[1+p/100,'De waarde daalt, dus de factor is kleiner dan 1.']],tip:`1 − ${nl(p/100)}`,uit:`1 − ${nl(p/100)} = ${nl(g)}`},
      {t:`Waarde na ${t} jaar`,type:'getal',hint:`${A} × ${nl(g)}${sup(t)}`,velden:[geld('waarde (€)',e,.011)],diag:[[A*(1-t*p/100),'Het percentage gaat elk jaar over een kleiner bedrag. Gebruik een macht.']],tip:`${A} × ${nl(g)}${sup(t)}`,uit:`${A} × ${nl(g)}${sup(t)} ≈ ${eur(e,2)}`}],
    res:eur(e,2)};
}
function vRendement(){
  const a=kies([-50,-40,-30,-20,-10,10,20,25,30,50]),b=kies([-50,-40,-25,-20,-10,10,20,25,40,50]),K=kies([500,1000,2000]),g=(1+a/100)*(1+b/100),tot=100*(g-1),z=x=>x>0?`stijgt de waarde met ${x}%`:`daalt de waarde met ${-x}%`;
  return {tag:'rendement over twee jaar',ask:`Je belegt ${eur(K)}. In jaar 1 ${z(a)}. In jaar 2 ${z(b)}.`,big:'Hoeveel procent heb je na twee jaar gewonnen of verloren?',cap:['Rendement','Percentages na elkaar mag je niet optellen. Factoren mag je vermenigvuldigen.'],
    scene:f=>beeld(bal([['begin',K],['na 1 jaar',f>=1?K*(1+a/100):0,2],['na 2 jaar',f>=2?K*g:0,2]].slice(0,f>=2?3:f>=1?2:1))+(f>=2?TX(180,240,`samen ${nl(rond(tot,2))}%`,{m:18,k:KB.VAK}):''),'Staven met de waarde per jaar',255),
    steps:[{t:'De twee factoren',tussen:true,type:'getal',hint:'Bij een daling is de factor kleiner dan 1.',velden:[{l:'jaar 1',a:1+a/100,tol:.00001},{l:'jaar 2',a:1+b/100,tol:.00001}],tip:`1 ${a<0?'−':'+'} ${nl(Math.abs(a)/100)} en 1 ${b<0?'−':'+'} ${nl(Math.abs(b)/100)}`,uit:`${nl(1+a/100)} en ${nl(1+b/100)}`},
      {t:'Totale verandering',type:'getal',hint:'Vermenigvuldig de factoren. Kijk hoeveel dat van 1 afligt. Zet bij verlies een minteken.',velden:[pc('verandering',tot,2)],diag:[[a+b,'Je mag de percentages niet optellen: het tweede gaat over een ander bedrag.'],[g*100,'Trek er nog 100% af.'],[-tot,'Let op het teken.']].filter(d=>Math.abs(d[0]-tot)>.01),tip:`${nl(1+a/100)} × ${nl(1+b/100)}`,uit:`${nl(1+a/100)} × ${nl(1+b/100)} = ${nl4(g)}, dus ${nl(rond(tot,2))}%`}],
    res:`${nl(rond(tot,2))}%`};
}
/* ---------- vwo ---------- */
function vTerug(){
  if(Math.random()<.5){const K=kies([500,1000,2000,3000]),p0=kies([1.8,2.4,3.1,4.2,5.5,6.3]),n=rnd(3,12),E=rond(K*(1+p0/100)**n,2),g=(E/K)**(1/n),p=100*(g-1);
    return {tag:'percentage zoeken',ask:`${eur(K)} is in ${n} jaar gegroeid tot ${eur(E)}. De rente was elk jaar even hoog.`,big:'Hoeveel procent rente per jaar was dat?',cap:['Terugrekenen','Van n jaar naar 1 jaar: neem de n-demachtswortel.'],
      scene:f=>beeld(graf([[f>=2?reeks(n,t=>K*g**t):[[0,K],[n,E]],f>=2?KB.VAK:ROOD,f<2]],{x1:n})+(f>=1?TX(200,284,f>=2?`${kd(p,1)}% per jaar`:`factor over ${n} jaar ≈ ${kd(E/K,4)}`,{m:16,k:KB.VAK}):''),'Begin- en eindbedrag in een grafiek',298),
      steps:[{t:`Factor over ${n} jaar`,tussen:true,type:'getal',hint:'Nieuw gedeeld door oud. Rond af op vier decimalen.',velden:[{l:'factor',a:E/K,tol:.00011,toon:kd(E/K,4)}],diag:[[K/E,'Deel het eindbedrag door het beginbedrag.']],tip:`${nl(E)} : ${K}`,uit:`${nl(E)} : ${K} ≈ ${kd(E/K,4)}`},
        {t:'Percentage per jaar',type:'getal',hint:`Neem ${kd(E/K,4)} tot de macht 1 : ${n}. Rond het percentage af op één decimaal.`,velden:[pc('rente',p)],diag:[[100*(E/K-1)/n,'Delen door het aantal jaren mag niet bij rente op rente.'],[g,'Dat is de factor. Maak er een percentage van.']].filter(d=>Math.abs(d[0]-p)>.06),tip:`${kd(E/K,4)}^(1 : ${n}) ≈ ${kd(g,4)}`,uit:`factor ≈ ${kd(g,4)}, dus ${kd(p,1)}%`}],
      res:`${kd(p,1)}% per jaar`};}
  const p=kies([1.5,2,3,4,5,6,8]),m=kies([1.5,2,3]),g=1+p/100,n=Math.log(m)/Math.log(g),w={1.5:'anderhalf keer zo groot',2:'verdubbeld',3:'verdrievoudigd'}[m],N=Math.ceil(n-1e-9);
  return {tag:'looptijd zoeken',ask:`Je krijgt ${nl(p)}% samengestelde rente per jaar, aan het eind van elk jaar.`,big:`Na hoeveel hele jaren is je geld minstens ${w}?`,cap:['Looptijd','Los gᵗ = factor op met een logaritme.'],
    scene:f=>beeld(graf([[reeks(N,t=>100*g**t)]],{x1:N,lijn:100*m})+(f>=1?TX(200,284,f>=2?`na ${N} jaar`:`t ≈ ${kd(n,2)}`,{m:16,k:KB.VAK}):''),'Groei van 100 euro met een streeplijn bij het doel',298),
    steps:[{t:`Los op: ${nl4(g)}ᵗ = ${nl(m)}`,type:'getal',hint:`Gebruik t = log(${nl(m)}) : log(${nl4(g)}). Rond af op twee decimalen.`,velden:[{l:'t',a:n,tol:.0101,toon:kd(n,2)}],diag:[[100*(m-1)/p,'Dat geldt bij enkelvoudige rente. Met rente op rente gaat het sneller.']].filter(d=>Math.abs(d[0]-n)>.02),tip:`log(${nl(m)}) : log(${nl4(g)})`,uit:`t ≈ ${kd(n,2)}`},
      {t:'Hele jaren',tussen:true,type:'getal',hint:'De rente komt pas aan het eind van het jaar. Rond naar boven af.',velden:[{l:'jaren',a:N}],diag:[[N-1,'Dan is het bedrag nog net niet bereikt.']],tip:`${kd(n,2)} naar boven`,uit:`${N} jaar`}],
    res:`${N} jaar`};
}
function vMaand(){
  const m=Math.random()<.5;
  if(m){const p=kies([.4,.5,.8,1,1.2,1.5,2]),g=1+p/100,j=100*(g**12-1);
    return {tag:'van maand naar jaar',ask:`Bij een lening betaal je ${nl(p)}% rente per maand, met rente op rente.`,big:'Hoeveel procent is dat per jaar?',cap:['Effectieve rente','Van maand naar jaar: factor tot de macht 12.'],
      scene:f=>beeld(graf([[reeks(12,t=>100*g**t)]],{x1:12,xn:'maand',van0:false})+(f>=2?TX(200,284,`${kd(j,2)}% per jaar`,{m:17,k:KB.VAK}):''),'Groei in twaalf maanden',298),
      steps:[{t:'Factor per maand',tussen:true,type:'getal',hint:`${nl(p)}% erbij.`,velden:[{l:'factor',a:g,tol:.000001,toon:nl4(g)}],diag:[[1+p/10,'Deel het percentage door 100.']],tip:`1 + ${nl(p)} : 100`,uit:`${nl4(g)}`},
        {t:'Percentage per jaar',type:'getal',hint:`${nl4(g)}¹². Rond het percentage af op twee decimalen.`,velden:[pc('per jaar',j,2)],diag:[[12*p,'Er komt ook rente over de rente bij. Gebruik een macht.']],tip:`${nl4(g)}¹² ≈ ${kd(g**12,4)}`,uit:`${nl4(g)}¹² ≈ ${kd(g**12,4)}, dus ${kd(j,2)}%`}],
      res:`${kd(j,2)}% per jaar`};}
  const j=kies([3,4,5,6,8,10,12]),g=(1+j/100)**(1/12),p=100*(g-1);
  return {tag:'van jaar naar maand',ask:`Een spaarrekening geeft ${j}% rente per jaar. De bank schrijft elke maand rente bij, zodat het na een jaar precies klopt.`,big:'Hoeveel procent is dat per maand?',cap:['Van jaar naar maand','Factor tot de macht 1 : 12.'],
    scene:f=>beeld(graf([[reeks(12,t=>100*g**t)]],{x1:12,xn:'maand',van0:false})+(f>=1?TX(200,284,`${kd(p,3)}% per maand`,{m:17,k:KB.VAK}):''),'Groei in twaalf maanden',298),
    steps:[{t:'Percentage per maand',type:'getal',hint:`Neem ${nl4(1+j/100)} tot de macht 1 : 12. Rond het percentage af op drie decimalen.`,velden:[{l:'per maand',a:p,tol:.0011,toon:kd(p,3),e:'%'}],diag:[[j/12,'Delen door 12 is iets te veel, want er komt rente op rente bij.']],tip:`${nl4(1+j/100)}^(1 : 12) ≈ ${kd(g,5)}`,uit:`${nl4(1+j/100)}^(1 : 12) ≈ ${kd(g,5)}, dus ${kd(p,3)}%`}],
    res:`${kd(p,3)}% per maand`};
}
function vContant(){
  const E=kies([1000,2000,5000,10000]),p=kies([2,3,4,5,6]),n=rnd(3,12),g=1+p/100,K=E/g**n;
  return {tag:'contante waarde',ask:`Over ${n} jaar heb je ${eur(E)} nodig. De spaarrente is ${p}% per jaar.`,big:'Hoeveel moet je nu op de rekening zetten?',cap:['Contante waarde','Terug in de tijd: delen door de groeifactor.'],
    scene:f=>beeld(graf([[f>=1?reeks(n,t=>K*g**t):[[n,E],[n,E]]]],{x1:n})+(f>=1?TX(200,284,`nu ${eur(K,2)}`,{m:17,k:KB.VAK}):''),'Grafiek die eindigt bij het doelbedrag',298),
    steps:[{t:'Bedrag nu',type:'getal',hint:`Deel ${E} door ${nl4(g)}${sup(n)}. Rond af op centen.`,velden:[geld('nu (€)',K,.011)],diag:[[E*g**n,'Je rekent de verkeerde kant op. Nu heb je minder nodig dan later.'],[E*(1-p/100)**n,`Terugrekenen is delen door ${nl4(g)}, niet vermenigvuldigen met ${nl4(1-p/100)}.`]],tip:`${E} : ${nl4(g)}${sup(n)}`,uit:`${E} : ${nl4(g)}${sup(n)} ≈ ${eur(K,2)}`}],
    res:eur(K,2)};
}
function vInleg(){
  const a=kies([100,200,500,1000]),p=kies([2,3,4,5]),n=rnd(3,15),g=1+p/100,e=a*g*(g**n-1)/(g-1);
  return {tag:'elk jaar inleggen',ask:`Je zet aan het begin van elk jaar ${eur(a)} op een rekening met ${p}% rente per jaar. Je doet dat ${n} keer.`,big:`Hoeveel staat er aan het eind van jaar ${n} op?`,cap:['Elk jaar inleggen','Som van een meetkundige rij.'],
    scene:f=>beeld(graf([[reeks(n,t=>a*t),ROOD,true],...(f>=2?[[reeks(n,t=>a*g*(g**t-1)/(g-1))]]:[])],{x1:n})+TX(200,284,f>=2?`met rente ${eur(e,2)}`:'stippel: zonder rente',{m:15,k:f>=2?KB.VAK:ROOD}),'Grafiek van de inleg met en zonder rente',298),
    steps:[{t:'De laatste inleg',tussen:true,type:'getal',hint:'De laatste inleg staat er precies één jaar op.',velden:[geld('bedrag (€)',a*g)],diag:[[a,'Ook de laatste inleg krijgt nog één jaar rente.']],tip:`${a} × ${nl4(g)}`,uit:`${a} × ${nl4(g)} = ${eur(a*g)}`},
      {t:'Alles samen',type:'getal',hint:`Som = eerste term × (gⁿ − 1) : (g − 1). De eerste term is ${nl(a*g)}, g is ${nl4(g)} en n is ${n}.`,velden:[geld('totaal (€)',e,.02*n)],diag:[[a*(g**n-1)/(g-1),'Vergeet het laatste jaar rente niet: begin met de eerste term met rente.'],[n*a,'Dat is alleen de inleg, zonder rente.'],[n*a*g**n,'Niet elke inleg staat er even lang op.']],tip:`${nl(a*g)} × (${nl4(g)}${sup(n)} − 1) : ${nl4(g-1)}`,uit:`${nl(a*g)} × (${nl4(g)}${sup(n)} − 1) : ${nl4(g-1)} ≈ ${eur(e,2)}`}],
    res:eur(e,2)};
}
/* ---------- opties ---------- */
function vOptie(){
  const call=Math.random()<.5,K=kies([40,50,80,100]),pr=rnd(3,8),S=K+kies([-20,-12,-6,-3,4,9,15,24]),u=Math.max(0,call?S-K:K-S),w=u-pr;
  return {tag:call?'calloptie':'putoptie',ask:`Je koopt voor ${eur(pr)} een ${call?'calloptie: het recht om een aandeel te kopen':'putoptie: het recht om een aandeel te verkopen'} voor ${eur(K)}. Aan het eind staat de koers op ${eur(S)}.`,big:'Hoeveel winst of verlies maak je?',cap:[call?'Calloptie':'Putoptie','Het is een recht, geen plicht. De uitbetaling is nooit negatief.'],
    scene:f=>{const x0=K-30,x1=K+30,X=x=>40+300*(x-x0)/60,Y=y=>120-y*3,F=x=>Math.max(0,call?x-K:K-x)-pr;return beeld(LN(40,120,340,120)+[K-20,K,K+20].map(t=>LN(X(t),117,X(t),125)+TX(X(t),166,t,{m:14})).join('')+TX(340,186,'koers aan het eind',{m:14,a:'end',k:BRUIN})+TX(30,125,'0',{m:14,a:'end'})+TX(34,20,'winst (€)',{m:14,a:'start',k:BRUIN})+PAD([[x0,F(x0)],[K,-pr],[x1,F(x1)]].map(([x,y])=>[X(x),Y(y)]),{k:KB.VAK,d:4})+(f>=2?LN(X(S),120,X(S),Y(w),{k:ROOD,s:1})+CI(X(S),Y(w),7,{k:2}):'')+TX(180,214,f>=2?`winst ${eur(w)}`:f>=1?`uitbetaling ${eur(u)}`:'',{m:18,k:KB.VAK}),'Winst van de optie bij elke koers',230);},
    steps:[{t:'Uitbetaling aan het eind',type:'getal',hint:call?'Je koopt alleen als de koers hoger is dan de afgesproken prijs.':'Je verkoopt alleen als de koers lager is dan de afgesproken prijs.',velden:[geld('uitbetaling (€)',u)],diag:[[call?S-K:K-S,'Je hoeft het recht niet te gebruiken. De uitbetaling is dan 0.'],[Math.abs(S-K),`Bij deze koers gebruik je een ${call?'calloptie':'putoptie'} niet.`]],tip:call?`het grootste van ${S} − ${K} en 0`:`het grootste van ${K} − ${S} en 0`,uit:u?`${call?`${S} − ${K}`:`${K} − ${S}`} = ${eur(u)}`:'Je gebruikt het recht niet: € 0'},
      {t:'Winst',type:'getal',hint:'Trek de prijs van de optie eraf. Zet bij verlies een minteken.',velden:[geld('winst (€)',w)],diag:[[u,'De optie heeft ook geld gekost.'],[-w,'Let op het teken.']],tip:`${u} − ${pr}`,uit:`${u} − ${pr} = ${eur(w)}`}],
    res:`winst ${eur(w)}`};
}
const model=()=>{const S=kies([50,100,200]),u=kies([1.1,1.2,1.25,1.3]),d=kies([.7,.8,.9]),r=kies([0,.02,.04,.05]);return {S,u,d,r,q:(1+r-d)/(u-d)};};
function vBoom1(){
  const {S,u,d,r,q}=model(),call=Math.random()<.6,K=S,U=S*u,D=S*d,cu=Math.max(0,call?U-K:K-U),cd=Math.max(0,call?D-K:K-D),c=(q*cu+(1-q)*cd)/(1+r);
  return {tag:'optieprijs in één stap',ask:`Een aandeel kost ${eur(S)}. Over een jaar is het ${eur(U)} of ${eur(D)}. De rente is ${nl(100*r)}%. Een ${call?'calloptie (recht om te kopen)':'putoptie (recht om te verkopen)'} heeft als afgesproken prijs ${eur(K)}.`,big:'Wat is de eerlijke prijs van de optie?',cap:['Optiemodel met één stap','q is de kans waarbij het aandeel gemiddeld net zoveel oplevert als de rente.'],
    scene:f=>beeld(koersboom([[S],[U,D]],[[f>=3?c:null],f>=1?[cu,cd]:[null,null]])+(f>=2?TX(180,250,`q ≈ ${kd(q)}`,{m:17,k:KB.VAK}):''),'Koersboom met één stap',265),
    steps:[{t:'Waarde van de optie over een jaar',tussen:true,type:'getal',hint:call?'Koers min afgesproken prijs, maar nooit minder dan 0.':'Afgesproken prijs min koers, maar nooit minder dan 0.',velden:[geld(`bij ${eur(U)}`,cu),geld(`bij ${eur(D)}`,cd)],tip:call?`${nl(U)} − ${K} en 0`:`0 en ${K} − ${nl(D)}`,uit:`${eur(cu)} en ${eur(cd)}`},
      {t:'Rekenkans q op stijgen',type:'getal',hint:'q = (1 + rente − factor omlaag) : (factor omhoog − factor omlaag). Rond af op drie decimalen.',velden:[KB.kans('q',q)],diag:[[1-q,'Dat is de rekenkans op dalen.'],[.5,'q hangt af van de factoren en de rente, niet van een muntworp.']].filter(e=>Math.abs(e[0]-q)>.002),tip:`(${nl(1+r)} − ${nl(d)}) : (${nl(u)} − ${nl(d)})`,uit:`(${nl(1+r)} − ${nl(d)}) : (${nl(u)} − ${nl(d)}) ≈ ${kd(q)}`},
      {t:'Prijs nu',type:'getal',hint:`Neem het gemiddelde met q en 1 − q. Deel door ${nl(1+r)}.`,velden:[geld('prijs (€)',c,.0006*S+.006)],diag:[[c*(1+r),`Reken nog één jaar terug: deel door ${nl(1+r)}.`]].filter(e=>Math.abs(e[0]-c)>.0006*S+.01),tip:`(${kd(q)} × ${nl(cu)} + ${kd(1-q)} × ${nl(cd)}) : ${nl(1+r)}`,uit:`(${kd(q)} × ${nl(cu)} + ${kd(1-q)} × ${nl(cd)}) : ${nl(1+r)} ≈ ${eur(c,2)}`}],
    res:eur(c,2)};
}
function vBoom2(){
  const S=100,[u,d]=kies([[1.1,.9],[1.2,.8],[1.2,.9],[1.3,.8]]),r=kies([0,.02,.04]),q=(1+r-d)/(u-d),K=kies([90,100,110]),L=[S*u*u,S*u*d,S*d*d].map(x=>rond(x,4)),v=L.map(x=>Math.max(0,x-K)),A=(q*v[0]+(1-q)*v[1])/(1+r),B=(q*v[1]+(1-q)*v[2])/(1+r),c=(q*A+(1-q)*B)/(1+r);
  return {tag:'optieprijs in twee stappen',ask:`Een aandeel kost ${eur(S)}. Elk jaar gaat het keer ${nl(u)} of keer ${nl(d)}. De rente is ${nl(100*r)}% per jaar. Een calloptie loopt twee jaar, met afgesproken prijs ${eur(K)}. De rekenkans op stijgen is q = ${kd(q)}.`,big:'Wat is de eerlijke prijs van de optie?',cap:['Optiemodel met twee stappen','Werk van rechts naar links door de boom.'],
    scene:f=>beeld(koersboom([[S],[S*u,S*d],L],[[f>=3?c:null],f>=2?[A,B]:[null,null],f>=1?v:[null,null,null]]),'Koersboom met twee stappen',270),
    steps:[{t:'Waarde na twee jaar',tussen:true,type:'getal',hint:`Koers min ${K}, maar nooit minder dan 0.`,velden:L.map((x,i)=>geld(`bij ${eur(x)}`,v[i])),tip:`Trek ${K} af. Komt het onder 0, vul dan 0 in.`,uit:v.map(x=>eur(x)).join(' · ')},
      {t:'Waarde na één jaar',tussen:true,type:'getal',hint:`Gemiddelde met q en 1 − q, gedeeld door ${nl(1+r)}. Rond af op centen.`,velden:[geld(`bij ${eur(S*u)}`,A,.031),geld(`bij ${eur(S*d)}`,B,.031)],tip:`(${kd(q)} × ${nl(v[0])} + ${kd(1-q)} × ${nl(v[1])}) : ${nl(1+r)}, en daarna met ${nl(v[1])} en ${nl(v[2])}`,uit:`${eur(A,2)} en ${eur(B,2)}`},
      {t:'Prijs nu',type:'getal',hint:'Doe dezelfde stap nog een keer met deze twee waarden.',velden:[geld('prijs (€)',c,.031)],tip:`(${kd(q)} × ${kd(A,2)} + ${kd(1-q)} × ${kd(B,2)}) : ${nl(1+r)}`,uit:`(${kd(q)} × ${kd(A,2)} + ${kd(1-q)} × ${kd(B,2)}) : ${nl(1+r)} ≈ ${eur(c,2)}`}],
    res:eur(c,2)};
}
const BASIS=[vWinst,vEnkel,vSamen,vAfschrijf,vRendement],MEER=[vTerug,vMaand,vContant,vInleg];
const LEVELS=[
  {id:1,title:'Winst en verlies',ex:'verschil : inkoop',desc:'Bereken winst of verlies in procenten.',maak:vWinst},
  {id:2,title:'Enkelvoudige rente',ex:'elk jaar evenveel',desc:'De rente gaat steeds over het beginbedrag.',maak:vEnkel},
  {id:3,title:'Samengestelde rente',ex:'begin × gⁿ',desc:'Je krijgt ook rente over de rente.',maak:vSamen},
  {id:4,title:'Afschrijving',ex:'vast bedrag of percentage',desc:'Hoe snel wordt een ding minder waard?',maak:vAfschrijf},
  {id:5,title:'Winst en verlies na elkaar',ex:'1,2 × 0,8 = 0,96',desc:'Bereken het rendement over twee jaar.',maak:vRendement},
  {id:6,niv:HV,title:'Percentage en looptijd zoeken',ex:'wortel of logaritme',desc:'Reken terug vanuit het eindbedrag.',maak:vTerug},
  {id:7,niv:HV,title:'Rente per maand',ex:'g¹² of g^(1 : 12)',desc:'Reken om tussen maand en jaar.',maak:vMaand},
  {id:8,niv:HV,title:'Contante waarde',ex:'later : gⁿ',desc:'Hoeveel is geld van later nu waard?',maak:vContant},
  {id:9,niv:HV,title:'Elk jaar inleggen',ex:'meetkundige reeks',desc:'Bereken het eindbedrag bij een vaste inleg.',maak:vInleg},
  {id:10,niv:HO,title:'Opties: winst en verlies',ex:'recht, geen plicht',desc:'Bereken wat een optie oplevert.',maak:vOptie},
  {id:11,niv:HO,title:'Optieprijs in één stap',ex:'rekenkans q',desc:'Bereken een eerlijke prijs met een kleine boom.',maak:vBoom1},
  {id:12,niv:HO,title:'Optieprijs in twee stappen',ex:'van rechts naar links',desc:'Werk terug door een grotere boom.',maak:vBoom2},
  {id:13,title:'Alles door elkaar',ex:'kies zelf de aanpak',desc:'Alle onderdelen van jouw niveau door elkaar.',maak:()=>kies(NIV==='havo'?BASIS:NIV==='ho'?[...BASIS,...MEER,vOptie,vBoom1,vBoom2]:[...BASIS,...MEER])()},
];
const startBeeld=()=>beeld(graf([[reeks(30,t=>1000+50*t),ROOD],[reeks(30,t=>1000*1.05**t)]],{h:210,punt:false}),'Enkelvoudige rente als rechte lijn en samengestelde rente als steeds steilere lijn',275);

/* ---------- Vrij proberen ---------- */
let V=Object.assign({modus:'sparen',K:1000,p:5,n:30,a:0,A:20000,R:2000,j:8,ap:25,S:100,X:100,u:1.2,d:.8,r:2,st:2,soort:'call'},lees('vrij',{}));
const VMODI=[['sparen','Sparen en lenen'],['af','Afschrijven'],['optie','Opties']];
const VELD={sparen:[['K','beginbedrag (€)'],['p','rente per jaar (%)'],['a','elk jaar erbij (€)']],af:[['A','aanschafprijs (€)'],['R','restwaarde (€)'],['ap','of: percentage per jaar']],optie:[['S','koers nu (€)'],['X','afgesproken prijs (€)'],['u','factor omhoog'],['d','factor omlaag'],['r','rente per stap (%)']]};
function renderVrij(){
  const m=V.modus;
  $('#left').innerHTML=`<section class="card">${vrijKop('<p>Kies wat je wilt uitrekenen en vul je eigen getallen in. Je kunt ook een opgave van Oefenen narekenen: je vraag blijft daar staan. Dit lab geeft geen advies over geld.</p>','Vul bedragen en percentages in en bekijk het verloop.')}
    <div class="pick"><h3>Wat wil je uitrekenen?</h3><span class="seg" role="group" aria-label="Onderdeel">${VMODI.map(([k,t])=>`<button type="button" data-modus="${k}" aria-pressed="${m===k}">${t}</button>`).join('')}</span></div>
    <form class="velden" id="vf">${VELD[m].map(([k,t])=>`<label class="veld"><span>${t}</span><input id="v_${k}" inputmode="decimal" autocomplete="off" value="${nl4(V[k])}"></label>`).join('')}</form>
    ${m==='sparen'?schuif('n','jaren',1,50,1,V.n):m==='af'?schuif('j','jaren',2,20,1,V.j):`<div class="pick"><span class="seg" role="group" aria-label="Soort optie">${[['call','call: recht om te kopen'],['put','put: recht om te verkopen']].map(([k,t])=>`<button type="button" data-soort="${k}" aria-pressed="${V.soort===k}">${t}</button>`).join('')}</span></div>`+schuif('st','stappen',1,3,1,V.st)}
    <p class="formule" id="vform" aria-live="polite"></p><table class="telling"><tbody id="vtab"></tbody></table></section>`;
  $('#left').querySelectorAll('[data-modus]').forEach(b=>b.onclick=()=>{V.modus=b.dataset.modus;renderVrij();$(`[data-modus="${V.modus}"]`).focus();});
  $('#left').querySelectorAll('[data-soort]').forEach(b=>b.onclick=()=>{V.soort=b.dataset.soort;$('#left').querySelectorAll('[data-soort]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));vrijBeeld();});
  $('#left').querySelectorAll('input[type=range]').forEach(s=>s.oninput=()=>{V[s.id.slice(2)]=+s.value;$('#o_'+s.id.slice(2)).textContent=nl(+s.value);vrijBeeld();});
  $('#vf').onsubmit=e=>e.preventDefault();$('#left').querySelectorAll('#vf input').forEach(i=>i.oninput=()=>{const w=getal(i.value);if(w==null)return;V[i.id.slice(2)]=w;vrijBeeld();});
  vrijBeeld();
}
/* Prijs van een optie in een boom met n stappen; geeft koersen en waarden per laag. */
function optieboom(S,X,u,d,r,n,call){const q=(1+r-d)/(u-d),k=Array.from({length:n+1},(_,i)=>Array.from({length:i+1},(_,j)=>S*u**(i-j)*d**j)),v=[];v[n]=k[n].map(x=>Math.max(0,call?x-X:X-x));for(let i=n-1;i>=0;i--)v[i]=k[i].map((_,j)=>(q*v[i+1][j]+(1-q)*v[i+1][j+1])/(1+r));return {q,k,v};}
function vrijBeeld(){
  bewaar('vrij',V);const rw=(a,b)=>`<tr><td>${a}</td><td>${b}</td></tr>`,zet=(f,t='')=>{$('#vform').textContent=f;$('#vtab').innerHTML=t;};
  if(V.modus==='sparen'){const {K,p,n,a}=V,g=1+p/100;if(!(K>=0&&a>=0&&K+a>0&&K<=1e7&&a<=1e6&&p>-100&&p<=50)){zet('Kies bedragen boven 0 en een rente tot en met 50%.');return;}
    const s=[[0,K]];for(let t=1;t<=n;t++)s.push([t,(s[t-1][1]+a)*g]);const e=s[n][1],enk=reeks(n,t=>K+a*t+p/100*(K*t+a*t*(t+1)/2));
    toon(beeld(graf([[enk,ROOD,true],[s]],{h:210,punt:n<=12}),`Verloop van het bedrag in ${n} jaar`,275));zet(`na ${n} jaar: ${eur(e,2)}`,rw('zelf ingelegd',eur(K+a*n,2))+rw('rente',eur(e-K-a*n,2))+rw('bij enkelvoudige rente',eur(enk[n][1],2))+(p>0?rw('verdubbelt zonder inleg na',`${kd(Math.log(2)/Math.log(g),1)} jaar`):''));caption('Rente op rente','De stippellijn is enkelvoudige rente. Na veel jaren wordt het verschil groot.');return;}
  if(V.modus==='af'){const {A,R,j,ap}=V;if(!(A>0&&R>=0&&R<=A&&ap>=0&&ap<100&&A<=1e7)){zet('De restwaarde ligt tussen 0 en de aanschafprijs. Het percentage ligt onder 100.');return;}const l=reeks(j,t=>A-(A-R)*t/j),e=reeks(j,t=>A*(1-ap/100)**t);
    toon(beeld(graf([[l,ROOD,true],[e]],{h:210}),'Waarde bij afschrijven met een vast bedrag en met een vast percentage',275));zet(`vast bedrag: ${eur((A-R)/j,2)} per jaar`,rw(`met ${nl(ap)}% per jaar, na ${j} jaar`,eur(e[j][1],2))+rw('na 1 jaar: vast bedrag',eur(l[1][1],2))+rw('na 1 jaar: percentage',eur(e[1][1],2))+(R>0?rw(`percentage dat ook op ${eur(R)} uitkomt`,`${kd(100*(1-(R/A)**(1/j)),1)}%`):''));caption('Twee manieren van afschrijven','Stippellijn: vast bedrag. Doorgetrokken lijn: vast percentage.');return;}
  const {S,X,u,d,st}=V,r=V.r/100;if(!(S>0&&X>=0&&S<=9999&&d>0&&d<1+r&&u>1+r&&u<=3)){zet('De factor omlaag moet kleiner zijn dan 1 + rente, en de factor omhoog groter.');return;}
  const b=optieboom(S,X,u,d,r,st,V.soort==='call');toon(beeld(koersboom(b.k,b.v),`Koersboom met ${st} stappen`,st>2?300:270));zet(`prijs nu ≈ ${eur(b.v[0][0],2)}`,rw('rekenkans q op stijgen',kd(b.q))+rw('rekenkans op dalen',kd(1-b.q))+rw('uitbetaling als je het recht nu gebruikt',eur(Math.max(0,V.soort==='call'?S-X:X-S))));caption('Optiemodel','Zwart is de koers, rood de waarde van de optie. Maak de factoren groter: de optie wordt duurder.');
}

/* ---------- Uitleg ---------- */
const WALKS=[
  {n:'Rente',s:[
    {id:'winst',t:'Winst in procenten',p:'Een winkel koopt een fiets in voor € 200 en verkoopt die voor € 250. De winst is € 50. Vergelijk met de <b>inkoopprijs</b>: 50 : 200 × 100 = <b>25%</b>. Deel altijd door het bedrag waarmee je begon.',sc:()=>beeld(bal([['inkoop',200,1],['verkoop',250,2]])+TX(180,236,'50 : 200 = 25%',{m:18,k:KB.VAK}),'Inkoop 200 en verkoop 250',250)},
    {id:'enkelvoudig',t:'Enkelvoudige rente',p:'Je leent € 1000 uit tegen 5% <b>enkelvoudige rente</b>. Elk jaar krijg je 5% van € 1000: € 50. Na 10 jaar is dat 1000 + 10 × 50 = <b>€ 1500</b>. De grafiek is een rechte lijn.',sc:()=>beeld(graf([[reeks(10,t=>1000+50*t),ROOD]],{h:200}),'Rechte lijn van 1000 naar 1500',265)},
    {id:'samengesteld',t:'Samengestelde rente',p:'Laat je de rente staan, dan krijg je <b>rente op rente</b>. Elk jaar gaat het bedrag keer de <b>groeifactor</b> 1,05. Na 10 jaar heb je 1000 × 1,05¹⁰ ≈ <b>€ 1628,89</b>. De grafiek wordt steeds steiler.',sc:()=>beeld(graf([[reeks(10,t=>1000+50*t),ROOD,true],[reeks(10,t=>1000*1.05**t)]],{h:200}),'Kromme lijn boven de rechte lijn',265)},
    {id:'afschrijven',t:'Afschrijving',p:'Spullen worden minder waard. Dat heet <b>afschrijven</b>. Met een vast bedrag: een bus van € 20.000 wordt elk jaar € 4000 minder waard. Met een vast percentage van 20% ga je elk jaar keer 0,8. In het begin gaat er dan veel af, later steeds minder.',sc:()=>beeld(graf([[reeks(5,t=>20000-4000*t),ROOD,true],[reeks(5,t=>20000*.8**t)]],{h:200}),'Rechte en kromme dalende lijn',265)},
    {id:'na-elkaar',t:'Winst en verlies na elkaar',p:'Je belegging stijgt 20% en daalt daarna 20%. Je bent dan <b>niet</b> terug bij af. Reken met factoren: 1,2 × 0,8 = 0,96. Je hebt <b>4% verlies</b>. De daling gaat namelijk over een groter bedrag.',sc:()=>beeld(bal([['begin',1000,1],['na +20%',1200,2],['na −20%',960,3]])+TX(180,236,'1,2 × 0,8 = 0,96',{m:18,k:KB.VAK}),'Van 1000 via 1200 naar 960',250)}]},
  {n:'Terugrekenen',s:[
    {id:'percentage',t:'Percentage zoeken',p:'€ 1000 groeit in 8 jaar tot € 1300. De factor over 8 jaar is 1,3. Voor één jaar neem je de achtstemachtswortel: 1,3^(1 : 8) ≈ 1,0333. Dat is ongeveer <b>3,3%</b> per jaar.',sc:()=>beeld(graf([[reeks(8,t=>1000*1.3**(t/8))]],{h:200})+TX(200,280,'keer 1,3 in 8 jaar',{m:16,k:KB.VAK}),'Groei van 1000 naar 1300 in 8 jaar',292)},
    {id:'looptijd',t:'Looptijd zoeken',p:'Wanneer is je geld <b>verdubbeld</b> bij 5% rente? Los op: 1,05ᵗ = 2. Dat geeft t = log(2) : log(1,05) ≈ 14,2. De rente komt aan het eind van het jaar, dus na <b>15 jaar</b>.',sc:()=>beeld(graf([[reeks(15,t=>1000*1.05**t)]],{h:200,lijn:2000}),'Groei tot voorbij 2000 euro',265)},
    {id:'maand',t:'Van maand naar jaar',p:'Een lening kost 1% per maand. Dat is per jaar niet 12%, maar 1,01¹² ≈ 1,1268: <b>12,68%</b>. Je betaalt namelijk ook rente over de rente. Dat getal per jaar heet de <b>effectieve rente</b>.',sc:()=>beeld(graf([[reeks(12,t=>100+t),ROOD,true],[reeks(12,t=>100*1.01**t)]],{h:200,xn:'maand',van0:false}),'Groei in twaalf maanden',265)},
    {id:'contant',t:'Contante waarde',p:'Over 5 jaar wil je € 1000 hebben. Bij 4% rente moet je nu 1000 : 1,04⁵ ≈ <b>€ 821,93</b> inleggen. Dat heet de <b>contante waarde</b>. Geld van later is nu dus minder waard.',sc:()=>beeld(graf([[reeks(5,t=>821.93*1.04**t)]],{h:200})+TX(200,280,'nu € 821,93 · later € 1.000',{m:16,k:KB.VAK}),'Groei van 821,93 naar 1000',292)},
    {id:'inleg',t:'Elk jaar inleggen',p:'Je legt drie jaar lang aan het begin van het jaar € 100 in, tegen 5%. De eerste inleg groeit 3 jaar, de laatste 1 jaar: 100 × 1,05³ + 100 × 1,05² + 100 × 1,05 ≈ <b>€ 331,01</b>. Dat is een <b>meetkundige reeks</b>. Bij veel jaren gebruik je de somformule.',sc:()=>beeld(bal([['1e inleg',115.7625,1],['2e inleg',110.25,2],['3e inleg',105,3]])+TX(180,236,'samen € 331,01',{m:18,k:KB.VAK}),'Drie keer inleg met rente',250)}]},
  {n:'Hbo en wo',s:[
    {id:'optie',t:'Wat is een optie?',p:'Een <b>calloptie</b> is het recht om een aandeel later te kopen voor een afgesproken prijs. Is de koers dan lager, dan doe je niets. Je bent alleen de prijs van de optie kwijt. Een <b>putoptie</b> is het recht om te verkopen.',sc:()=>vOptieBeeld()},
    {id:'model',t:'Een eerlijke prijs',p:'Een aandeel van € 100 wordt € 120 of € 80. De rente is 0%. Een calloptie met afgesproken prijs € 100 is dan € 20 of € 0 waard. Koop je een <b>half aandeel</b> en leen je € 40, dan krijg je precies hetzelfde: 60 − 40 = 20 of 40 − 40 = 0. Dat kost 50 − 40 = <b>€ 10</b>. Dat is dus de prijs.',sc:()=>beeld(koersboom([[100],[120,80]],[[10],[20,0]]),'Koersboom met één stap',240)},
    {id:'rekenkans',t:'De rekenkans q',p:'Sneller gaat het met q = (1 + r − d) : (u − d). Hier is u de factor omhoog en d de factor omlaag. In het voorbeeld: (1 − 0,8) : (1,2 − 0,8) = 0,5. De prijs is het gemiddelde met q, gedeeld door 1 + r. Let op: q is <b>niet</b> de echte kans op stijgen.',sc:()=>{const b=optieboom(100,100,1.2,.8,0,2,true);return beeld(koersboom(b.k,b.v),'Koersboom met twee stappen',270);}}]},
  {n:'Veelgemaakte fouten',s:[
    {id:'fout-optellen',t:'Procenten optellen',p:'Percentages na elkaar mag je <b>niet optellen</b>. Vermenigvuldig de factoren.',sc:()=>foutBeeld('+50% en dan −50%\nis samen 0%','1,5 × 0,5 = 0,75\nis samen −25%')},
    {id:'fout-terug',t:'Terug met het verkeerde percentage',p:'Terugrekenen na 25% korting doe je niet door er 25% bij te doen. <b>Deel door de factor</b>.',sc:()=>foutBeeld('na −25% is het € 60\noud: 60 × 1,25 = € 75','na −25% is het € 60\noud: 60 : 0,75 = € 80')},
    {id:'fout-factor',t:'Verkeerde factor',p:'Bij 3% hoort de factor 1,03. Bij 1,3 heb je <b>30%</b>.',sc:()=>foutBeeld('3% erbij\nis keer 1,3','3% erbij\nis keer 1,03')}]},
];
function vOptieBeeld(){const X=x=>40+300*(x-70)/60,Y=y=>120-y*3.4;return beeld(LN(40,120,340,120)+[80,100,120].map(t=>LN(X(t),117,X(t),125)+TX(X(t),166,t,{m:14})).join('')+TX(340,186,'koers aan het eind',{m:14,a:'end',k:BRUIN})+TX(34,22,'winst (€)',{m:14,a:'start',k:BRUIN})+PAD([[70,-6],[100,-6],[130,24]].map(([x,y])=>[X(x),Y(y)]),{k:KB.VAK,d:4})+PAD([[70,24],[100,-6],[130,-6]].map(([x,y])=>[X(x),Y(y)+3]),{k:ROOD,d:3,s:1})+TX(300,30,'call',{m:16,k:KB.VAK,a:'start'})+TX(84,40,'put',{m:16,k:ROOD,a:'start'})+TX(180,214,'prijs van de optie: € 6',{m:16}),'Winst van een calloptie en een putoptie bij elke koers',230);}
const LAB={id:'rente-en-beleggen',NIVEAUS:[['havo','havo'],['vwo','vwo'],['ho','hbo/wo']],uitlegNiv:{vwo:['percentage','looptijd','maand','contant','inleg'],ho:['optie','model','rekenkans']},titel:'Rente en beleggen',LEVELS,startBeeld,startCap:'Rechte lijn: enkelvoudig. Kromme lijn: rente op rente.',WALKS,HULP,renderVrij,
  leerpadNoot:'Wil je iets narekenen? Dat kan bij <i>Vrij proberen</i>. Je vraag blijft dan staan. Alle bedragen zijn verzonnen.',
  uitlegInfo:['Waarom rekenen met rente?','Bij sparen, lenen en beleggen verandert een bedrag in de tijd. Met groeifactoren reken je vooruit en terug.'],
  doelen:['Je kunt winst en verlies in procenten berekenen.','Je kunt rekenen met enkelvoudige en samengestelde rente.','Je kunt afschrijven met een vast bedrag en met een vast percentage.','Je kunt het rendement over meer jaren berekenen.','Vwo: je kunt het percentage en de looptijd terugrekenen.','Vwo: je kunt rente omrekenen tussen maand en jaar.','Vwo: je kunt een contante waarde en een vaste jaarlijkse inleg berekenen.','Hbo/wo: je kunt de winst van een optie en een eerlijke prijs berekenen met een boom.'],
  opRij:`<table><thead><tr><th>Vraag</th><th>Berekening</th></tr></thead><tbody>
    <tr><td>winst in procenten</td><td>winst : inkoop × 100</td></tr><tr><td>enkelvoudige rente</td><td>K + n × rente per jaar</td></tr><tr><td>samengestelde rente</td><td>K × gⁿ</td></tr><tr><td>percentage per jaar</td><td>g = (eind : begin)^(1 : n)</td></tr><tr><td>looptijd</td><td>t = log(eind : begin) : log(g)</td></tr>
    <tr><td>van maand naar jaar</td><td>g¹²</td></tr><tr><td>contante waarde</td><td>eindbedrag : gⁿ</td></tr><tr><td>elk jaar inleg a</td><td>a × g × (gⁿ − 1) : (g − 1)</td></tr><tr><td>optieprijs in één stap</td><td>(q × waarde omhoog + (1 − q) × waarde omlaag) : (1 + r)</td></tr></tbody></table>
    <p class="hand">Procenten na elkaar? Vermenigvuldig de factoren. Terug in de tijd? Deel door de factor.</p>`};
