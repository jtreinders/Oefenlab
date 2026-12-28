/* Lijnenlab: lineaire functies, formules van lijnen, snijpunten, px + qy = r en stelsels. */
const G=OefenGrafiek,grafiek=G.grafiek,venster=G.venster;
const lin=(a,b,naam='y')=>{const d=[];if(a)d.push([a<0,(Math.abs(a)===1?'':nl(Math.abs(a)))+'x']);if(b||!a)d.push([b<0,nl(Math.abs(b))]);return `${naam} = `+d.map(([n,t],i)=>i===0?(n?'−':'')+t:(n?' − ':' + ')+t).join('');};
const pqr=(p,q,r)=>{const d=[];if(p)d.push([p<0,(Math.abs(p)===1?'':nl(Math.abs(p)))+'x']);if(q)d.push([q<0,(Math.abs(q)===1?'':nl(Math.abs(q)))+'y']);return d.map(([n,t],i)=>i===0?(n?'−':'')+t:(n?' − ':' + ')+t).join('')+' = '+nl(r);};
const nzi=(m=6)=>kies([-1,1])*rnd(1,m);
const A_LIJN=[1,-1,2,-2,3,-3,0.5,-0.5,1.5];

function vFunctiewaarde(){
  const a=kies([2,-2,3,-3,4,-4,5,-1]),b=rnd(-9,9),x=nzi(5),y=a*x+b,F=lin(a,b,'f(x)'),v=venster([[x,y],[0,b]]);
  return {tag:'functiewaarde',ask:`Gegeven is ${F}.`,big:`Bereken f(${nl(x)}).`,cap:[F,'Vul de x in en reken uit.'],
    scene:fa=>fa>=1?grafiek({v,titel:F,f:[{f:t=>a*t+b}],punten:[{x,y,t:pt(x,y)}]}):leegBeeld(v,F),
    steps:[{t:`Bereken f(${nl(x)})`,type:'getal',hint:`Vervang x door ${nl(x)}: ${nl(a)} · ${nl(x)} ${b<0?'−':'+'} ${nl(Math.abs(b))}.`,velden:[{l:`f(${nl(x)})`,a:y}],diag:[[-a*x+b,'Let op het teken: min keer min is plus.'],[a+x+b,'Je hebt opgeteld. ax betekent a keer x.']].filter(d=>d[0]!==y),tip:`${nl(a)} × ${nl(x)} ${b<0?'−':'+'} ${nl(Math.abs(b))}`,uit:`f(${nl(x)}) = ${nl(y)}`}],
    res:`${F}: f(${nl(x)}) = ${nl(y)}`};
}
function vOpstellen(){
  const a=kies(A_LIJN),b=rnd(-6,6);let x1=rnd(-6,2);if(a%1)x1=2*Math.round(x1/2);const x2=x1+(a%1?kies([2,4]):rnd(1,4)),y1=a*x1+b,y2=a*x2+b,F=lin(a,b),v=venster([[x1,y1],[x2,y2],[0,b]]);
  const opGrafiek=Math.random()<.5;
  return {tag:'formule van een lijn',ask:opGrafiek?'De lijn gaat door de punten A en B in de figuur.':`De lijn gaat door A${pt(x1,y1)} en B${pt(x2,y2)}.`,big:'Stel de formule op.',cap:['Formule van een lijn','a = verschil y : verschil x. Vul dan een punt in voor b.'],
    scene:fa=>grafiek({v,f:opGrafiek||fa>=2?[{f:t=>a*t+b}]:[],titel:fa>=2?F:'',punten:[{x:x1,y:y1,t:'A'+pt(x1,y1)},{x:x2,y:y2,t:'B'+pt(x2,y2)}],segment:fa>=1?[{x1,y1,x2,y2:y1,cls:'g-seg2',t:nl(x2-x1)},{x1:x2,y1,x2,y2,cls:'g-seg2',t:nl(y2-y1)}]:[]}),
    steps:[{t:'Richtingscoëfficiënt',type:'getal',hint:`a = (${nl(y2)} − ${nl(y1)}) : (${nl(x2)} − ${nl(x1)})`.replace(/− −/g,'+ '),velden:[{l:'a',a}],diag:[[1/a,'Je hebt omgekeerd gedeeld: verschil y gedeeld door verschil x.'],[-a,'Let op het teken. Stijgt of daalt de lijn?']].filter(d=>Math.abs(d[0]-a)>1e-9),tip:'verschil y : verschil x',uit:`a = ${nl(y2-y1)} : ${nl(x2-x1)} = ${nl(a)}`},
      {t:'Het getal b',type:'getal',hint:`Vul A in: ${nl(y1)} = ${nl(a)} · ${x1<0?'('+nl(x1)+')':nl(x1)} + b.`,velden:[{l:'b',a:b}],diag:[[y1+a*x1,'Let op het teken als je naar de andere kant brengt.']].filter(d=>Math.abs(d[0]-b)>1e-9),tip:`b = ${nl(y1)} − ${nl(a)} · ${x1<0?'('+nl(x1)+')':nl(x1)}`,uit:F}],
    res:F};
}
function vAssen(){
  const a=kies([2,-2,3,-3,4,-4,0.5,-0.5,1,-1]),x0=nzi(6),b=-a*x0,F=lin(a,b,'f(x)'),v=venster([[x0,0],[0,b]]);
  return {tag:'snijpunten met de assen',ask:`Gegeven is ${F}.`,big:'Bereken de snijpunten met de x-as en de y-as.',cap:['Snijpunten met de assen','y-as: x = 0. x-as: f(x) = 0.'],
    scene:fa=>fa>=2?grafiek({v,titel:F,f:[{f:t=>a*t+b}],punten:[{x:0,y:b,t:pt(0,b)},{x:x0,y:0,t:pt(x0,0),plaats:'onder'}]}):leegBeeld(v,F),
    steps:[{t:'Snijpunt met de y-as',type:'getal',hint:'Op de y-as is x = 0. Vul x = 0 in.',velden:[{l:'y',a:b}],tip:'f(0) = b',uit:`(0, ${nl(b)})`},
      {t:'Snijpunt met de x-as',type:'getal',hint:`Op de x-as is y = 0. Los op: ${lin(a,b,'0').replace('0 = ','')} = 0.`,velden:[{l:'x',a:x0}],diag:[[-x0,'Let op het teken als je b naar de andere kant brengt.'],[b/a,'Let op het teken: −b : a.']].filter(d=>Math.abs(d[0]-x0)>1e-9),tip:`${nl(a)}x = ${nl(-b)}`,uit:`(${nl(x0)}, 0)`}],
    res:`${F}: (0, ${nl(b)}) en (${nl(x0)}, 0)`};
}
function vSnijpunt(){
  let a,c;do{a=kies([2,-2,3,-1,1,4,-3]);c=kies([1,-1,2,-2,-4,3]);}while(a===c);const x=nzi(5),y0=rnd(-6,6),b=y0-a*x,d=y0-c*x;
  const F=lin(a,b,'f(x)'),Gf=lin(c,d,'g(x)'),v=venster([[x,y0],[0,b],[0,d]]);
  return {tag:'snijpunt van twee grafieken',ask:`Gegeven zijn ${F} en ${Gf}.`,big:'Bereken de coördinaten van het snijpunt.',cap:['Snijpunt','Stel f(x) = g(x) en los op.'],
    scene:fa=>fa>=1?grafiek({v,f:[{f:t=>a*t+b},{f:t=>c*t+d,cls:'g-f2'}],punten:fa>=2?[{x,y:y0,t:'S'+pt(x,y0)}]:[]}):leegBeeld(v,''),
    steps:[{t:'Stel gelijk en los op',type:'getal',hint:`${lin(a,b,'').replace('= ','')} = ${lin(c,d,'').replace('= ','')}. Breng de x'en naar links.`,velden:[{l:'x =',a:x}],diag:[[-x,'Let op de tekens bij het overbrengen.']],tip:`${nl(a-c)}x = ${nl(d-b)}`,uit:`${nl(a-c)}x = ${nl(d-b)}, dus x = ${nl(x)}`},
      {t:'Bereken y',type:'getal',hint:`Vul x = ${nl(x)} in f of g in.`,velden:[{l:'y =',a:y0}],tip:`f(${nl(x)})`,uit:`S${pt(x,y0)}`}],
    res:`S${pt(x,y0)}`};
}
function vOmzetten(){
  const q=kies([1,2,3,-1,-2,4]),a=kies([1,-1,2,-2,0.5,-0.5,3,-3]),b=rnd(-6,6);
  // y = ax + b  ⇔  −qa·x + q·y = q·b
  const p=-q*a,r=q*b;if(!Number.isInteger(p))return vOmzetten();const v=venster([[0,b],[b?-b/a:0,0]]);
  return {tag:'px + qy = r',ask:`Gegeven is de lijn ${pqr(p,q,r)}.`,big:'Schrijf in de vorm y = ax + b.',cap:['Omzetten','Maak y vrij: x-term naar rechts, dan delen door het getal voor y.'],
    scene:fa=>fa>=2?grafiek({v,titel:lin(a,b),f:[{f:t=>a*t+b}],punten:[{x:0,y:b,t:pt(0,b)}]}):leegBeeld(v,pqr(p,q,r)),
    steps:[{t:'Breng de x-term naar rechts',tussen:true,type:'keuze',hint:`Trek ${pqr(p,0,0).replace(' = 0','')} van beide kanten af.`,opts:hussel([{t:`${q===1?'':q===-1?'−':nl(q)}y = ${nl(-p)}x ${r<0?'−':'+'} ${nl(Math.abs(r))}`.replace('+ −','− '),ok:true},{t:`${q===1?'':q===-1?'−':nl(q)}y = ${nl(p)}x ${r<0?'−':'+'} ${nl(Math.abs(r))}`.replace('+ −','− '),f:'Als je de x-term naar de andere kant brengt, verandert het teken.'}].filter((o,i,arr)=>arr.findIndex(x=>x.t===o.t)===i)),uit:'x-term naar rechts'},
      {t:'Maak y vrij',type:'getal',hint:`Deel alles door ${nl(q)}.`,velden:[{l:'a',a},{l:'b',a:b}],diagFn:w=>Math.abs(w[0]+a)<1e-9&&a?'Het teken van de x-term verandert als je hem naar rechts brengt.':Math.abs(w[0]-p)<1e-9&&q!==1?`Deel ook de x-term door ${nl(q)}.`:null,tip:`a = ${nl(-p)} : ${nl(q)} en b = ${nl(r)} : ${nl(q)}`,uit:lin(a,b)}],
    res:`${pqr(p,q,r)} → ${lin(a,b)}`};
}
function vStelsel(){
  const x=nzi(5),y=nzi(5);let p1,q1,p2,q2;do{p1=nzi(4);q1=nzi(4);p2=nzi(4);q2=nzi(4);}while(p1*q2-p2*q1===0);
  const r1=p1*x+q1*y,r2=p2*x+q2*y,E1=pqr(p1,q1,r1),E2=pqr(p2,q2,r2),v=venster([[x,y],[0,r1/q1],[0,r2/q2]]);
  return {tag:'stelsel oplossen',ask:`Los het stelsel op: ${E1} en ${E2}.`,big:'Bereken x en y.',cap:['Stelsel van twee vergelijkingen','De oplossing is het snijpunt van de twee lijnen.'],
    scene:fa=>fa>=1?grafiek({v,f:[{f:t=>(r1-p1*t)/q1},{f:t=>(r2-p2*t)/q2,cls:'g-f2'}],punten:[{x,y,t:pt(x,y)}],alt:'Twee lijnen met hun snijpunt'}):leegBeeld(v,''),
    steps:[{t:'Los op',type:'getal',hint:`Maak bij één vergelijking het getal voor x of y gelijk aan dat in de andere, en trek af of tel op. Of maak y vrij en stel gelijk.`,velden:[{l:'x =',a:x},{l:'y =',a:y}],
        diagFn:w=>Math.abs(w[0]-y)<1e-9&&Math.abs(w[1]-x)<1e-9&&x!==y?'Je hebt x en y omgewisseld.':(Math.abs(p1*w[0]+q1*w[1]-r1)<1e-9?'Dat klopt voor de eerste vergelijking, maar niet voor de tweede.':Math.abs(p2*w[0]+q2*w[1]-r2)<1e-9?'Dat klopt voor de tweede vergelijking, maar niet voor de eerste.':null),
        tip:'Controleer door je antwoord in beide vergelijkingen in te vullen.',uit:`x = ${nl(x)} en y = ${nl(y)}. Controle: ${nl(p1*x+q1*y)} = ${nl(r1)} en ${nl(p2*x+q2*y)} = ${nl(r2)}.`}],
    res:`x = ${nl(x)}, y = ${nl(y)}`};
}
/* ---------- vmbo-TL (4 TL: 4.3, 4.4, 7F, 7M, 7Q, 7R) ---------- */
function vZelfde(){
  const k=kies([2,4,5,0.5,0.25]),b=kies([10,20,40,50,60,100]),juist=Math.random()<.5;
  // h = b + k·t; omgekeerd: t = −b/k + (1/k)·h
  let c=-b/k,d=1/k;if(!juist){if(Math.random()<.5)c=c+kies([2,-2,5]);else d=d*2;}
  const f1=`h = ${nl(b)} + ${nl(k)}t`,f2=`t = ${c<0?'−'+nl(-c):nl(c)} + ${nl(d)}h`,t1=kies([2,4,6,10]),h1=b+k*t1,t2=t1+kies([4,10]),h2=b+k*t2,tt=h=>c+d*h;
  const ok2=Math.abs(tt(h1)-t1)<1e-9&&Math.abs(tt(h2)-t2)<1e-9;
  return {tag:'hetzelfde verband?',ask:`Twee formules gaan over dezelfde variabelen: ${f1} en ${f2}.`,big:'Beschrijven ze hetzelfde verband?',cap:['Formules bij hetzelfde verband','Kies een waarde, reken heen en terug. Klopt het twee keer, dan is het hetzelfde verband.'],
    scene:()=>leegBeeld({x0:0,x1:20,y0:0,y1:200,xnaam:'t',ynaam:'h'},`${f1}   ·   ${f2}`),
    steps:[{t:`Bereken h bij t = ${t1}`,type:'getal',hint:`Vul t = ${t1} in ${f1}.`,velden:[{l:'h =',a:h1}],tip:`${nl(b)} + ${nl(k)} × ${t1}`,uit:`t = ${t1} → h = ${nl(h1)}`},
      {t:`Vul h = ${nl(h1)} in de tweede formule`,type:'getal',hint:`Vul h = ${nl(h1)} in ${f2}. Komt er ${t1} uit?`,velden:[{l:'t =',a:tt(h1)}],tip:`${nl(c)} + ${nl(d)} × ${nl(h1)}`,uit:`h = ${nl(h1)} → t = ${nl(tt(h1))}`},
      {t:`Nog een keer: t = ${t2}`,tussen:true,type:'getal',hint:`Bereken eerst h met de eerste formule en vul die h in de tweede formule in. Welke t komt eruit?`,velden:[{l:'t =',a:tt(h2)}],tip:`h = ${nl(h2)}, dan t = ${nl(c)} + ${nl(d)} × ${nl(h2)}`,uit:`t = ${t2} → h = ${nl(h2)} → t = ${nl(tt(h2))}`},
      {t:'Conclusie',type:'keuze',hint:'Klopt het heen en terug bij beide waarden?',opts:[{t:'ja, hetzelfde verband',ok:ok2,f:'Bij minstens één waarde kom je niet terug op dezelfde t.'},{t:'nee, een ander verband',ok:!ok2,f:'Het klopt twee keer, dus de formules beschrijven hetzelfde verband.'}]}],
    res:`${f1} en ${f2}: ${ok2?'hetzelfde':'ander'} verband`};
}
function vSomVerschil(){
  if(Math.random()<.5){
    const v1=kies([20,30,50]),a1=kies([5,8,10]),v2=kies([10,25,40]),a2=kies([6,12,15]),w=kies([4,6,10]);
    return {tag:'somformule',ask:`Sanne heeft € ${v1} en spaart € ${a1} per week: S = ${v1} + ${a1}w. Tim heeft € ${v2} en spaart € ${a2} per week: T = ${v2} + ${a2}w.`,big:'Stel de somformule op voor het bedrag dat ze samen hebben.',cap:['Somformule','Tel de vaste getallen bij elkaar op en de getallen voor w.'],
      scene:fa=>grafiek({v:{x0:0,x1:12,y0:0,y1:Math.ceil((v1+v2+(a1+a2)*12)/50)*50,xnaam:'w (weken)',ynaam:'bedrag (€)'},f:[{f:x=>v1+a1*x,cls:'g-spook'},{f:x=>v2+a2*x,cls:'g-spook'}].concat(fa>=2?[{f:x=>v1+v2+(a1+a2)*x}]:[]),alt:'Spaargrafieken'}),
      steps:[{t:'Vast bedrag samen',type:'getal',hint:'Tel de beginbedragen op.',velden:[{l:'begingetal',a:v1+v2}],uit:`${v1} + ${v2} = ${v1+v2}`},
        {t:'Per week samen',type:'getal',hint:'Tel de bedragen per week op.',velden:[{l:'per week',a:a1+a2}],uit:`Samen = ${v1+v2} + ${a1+a2}w`},
        {t:`Samen na ${w} weken`,type:'getal',hint:`Vul w = ${w} in de somformule in.`,velden:[{l:'samen (€)',a:v1+v2+(a1+a2)*w}],tip:`${v1+v2} + ${a1+a2} × ${w}`,uit:`€ ${v1+v2+(a1+a2)*w}`}],
      res:`samen = ${v1+v2} + ${a1+a2}w`};
  }
  const vk=kies([40,60,80,120]),pk=kies([1.5,2,2.5]),po=kies([4,5,6]),n=kies([30,50,80]);
  return {tag:'verschilformule',ask:`Een schoolclub verkoopt broodjes. De kosten zijn K = ${vk} + ${nl(pk)}b (in euro, b is het aantal broodjes). De opbrengst is O = ${po}b.`,big:'Stel de verschilformule op voor de winst W = O − K.',cap:['Verschilformule','Winst = opbrengst − kosten. Let op: het vaste bedrag gaat eraf.'],
    scene:fa=>grafiek({v:{x0:0,x1:100,y0:-vk-20,y1:Math.ceil(po*100/100)*100,xnaam:'b',ynaam:'€'},f:[{f:x=>vk+pk*x,cls:'g-spook'},{f:x=>po*x,cls:'g-spook'}].concat(fa>=2?[{f:x=>(po-pk)*x-vk}]:[]),alt:'Kosten, opbrengst en winst'}),
    steps:[{t:'Getal voor b',type:'getal',hint:`Per broodje: opbrengst ${po} min kosten ${nl(pk)}.`,velden:[{l:'per broodje',a:po-pk}],uit:`${po} − ${nl(pk)} = ${nl(po-pk)}`},
      {t:'Vast getal',type:'getal',hint:'De opbrengst heeft geen vast bedrag. De kosten wel: dat gaat eraf.',velden:[{l:'vast getal',a:-vk}],diag:[[vk,'Het vaste bedrag zijn kosten: het wordt afgetrokken, dus negatief.']],uit:`W = ${nl(po-pk)}b − ${vk}`},
      {t:`Winst bij ${n} broodjes`,type:'getal',hint:`Vul b = ${n} in.`,velden:[{l:'W (€)',a:(po-pk)*n-vk}],tip:`${nl(po-pk)} × ${n} − ${vk}`,uit:`€ ${nl((po-pk)*n-vk)}`}],
    res:`W = ${nl(po-pk)}b − ${vk}`};
}
const DAGEN=['maandag','dinsdag','woensdag','donderdag','vrijdag','zaterdag','zondag'];
function vTijd(){
  const d0=rnd(0,6),u0=rnd(0,23),dt=kies([-26,-14,-5,-3,7,20,30,45]),tot=d0*24+u0+dt,d=((Math.floor(tot/24))%7+7)%7,u=((tot%24)+24)%24;
  return {tag:'assenstelsel en tijd',ask:`In een grafiek hoort t = 0 bij ${DAGEN[d0]} ${u0}:00 uur. De tijd t is in uren.`,big:`Welk tijdstip hoort bij t = ${nl(dt)}?`,cap:['Assenstelsel en tijd',`Een negatieve t ligt vóór het startmoment. Tel vanaf ${DAGEN[d0]} ${u0}:00 uur ${Math.abs(dt)} uur ${dt<0?'terug':'verder'}.`],
    scene:()=>grafiek({v:{x0:Math.min(dt,0)-2,x1:Math.max(dt,0)+2,y0:0,y1:4,xnaam:'t (uren)',ynaam:''},punten:[{x:0,y:1,t:`${DAGEN[d0]} ${u0}:00`},{x:dt,y:2,t:`t = ${nl(dt)}`,cls:'top'}],alt:'Tijdas'}),
    steps:[{t:'Hoe laat?',type:'getal',hint:`${dt<0?'Ga terug':'Ga verder'}: ${u0} ${dt<0?'−':'+'} ${Math.abs(dt)}. Kom je onder 0 of boven 23, ga dan een dag verder of terug.`,velden:[{l:'uur',a:u,e:':00'}],tip:`${u0} ${dt<0?'−':'+'} ${Math.abs(dt)} = ${u0+dt} → ${u}:00`,uit:`${u}:00 uur`},
      {t:'Welke dag?',type:'keuze',hint:'Tel hoeveel keer je over middernacht gaat.',opts:hussel([d,(d+1)%7,(d+6)%7].map(i=>({t:DAGEN[i],ok:i===d,f:`Tel opnieuw: ${Math.abs(dt)} uur ${dt<0?'terug':'verder'} vanaf ${DAGEN[d0]} ${u0}:00.`})))}],
    res:`t = ${nl(dt)}: ${DAGEN[d]} ${u}:00`};
}

/* ---------- vwo 3, 1.5: getallenparen en de grafiek van px + qy = r ---------- */
function vGetallenpaar(){
  let p,q,r;do{p=nzi(5);q=nzi(5);const xa=nzi(4),yb=nzi(4);r=p*q*kies([1,2])*(Math.random()<.5?1:-1);}while(r%p||r%q);
  const xs=r/p,ys=r/q,goed=Math.random()<.5,m=nzi(2),x0=xs+q*m,y0=-p*m+(goed?0:kies([1,-1,2])),v=venster([[xs,0],[0,ys],[x0,y0]]);
  const isOpl=Math.abs(p*x0+q*y0-r)<1e-9,E=pqr(p,q,r);
  return {tag:'getallenpaar en grafiek',ask:`Gegeven is de vergelijking ${E}.`,big:`Is (${nl(x0)}, ${nl(y0)}) een oplossing? Bereken daarna de snijpunten met de assen om de lijn te tekenen.`,
    cap:['Vergelijking met twee variabelen','Elk getallenpaar (x, y) dat klopt, is een oplossing. Samen vormen alle oplossingen een rechte lijn.'],
    scene:fa=>fa>=1?grafiek({v,f:fa>=2?[{f:t=>(r-p*t)/q}]:[],punten:[{x:x0,y:y0,t:pt(x0,y0)}].concat(fa>=1?[{x:xs,y:0,t:pt(xs,0)},{x:0,y:ys,t:pt(0,ys)}]:[]),alt:`Lijn ${E}`}):leegBeeld(v,E),
    steps:[{t:'Is het een oplossing?',type:'keuze',hint:`Vul x = ${nl(x0)} en y = ${nl(y0)} in: ${nl(p)} · ${nl(x0)} + ${nl(q)} · ${nl(y0)}. Komt er ${nl(r)} uit?`,
        opts:[{t:'ja',ok:isOpl,f:`${nl(p*x0+q*y0)} is niet ${nl(r)}. Het punt ligt niet op de lijn.`},{t:'nee',ok:!isOpl,f:`Invullen geeft precies ${nl(r)}: het punt ligt wel op de lijn.`}],uit:`${nl(p)} · ${nl(x0)} + ${nl(q)} · ${nl(y0)} = ${nl(p*x0+q*y0)}: ${isOpl?'wel':'geen'} oplossing.`},
      {t:'Snijpunt met de x-as',type:'getal',hint:`Op de x-as is y = 0. Dan ${nl(p)}x = ${nl(r)}.`,velden:[{l:'x =',a:xs}],diag:[[ys,'Dat is het snijpunt met de y-as. Op de x-as is y = 0.']].filter(d=>d[0]!==xs),uit:pt(xs,0)},
      {t:'Snijpunt met de y-as',type:'getal',hint:`Op de y-as is x = 0. Dan ${nl(q)}y = ${nl(r)}.`,velden:[{l:'y =',a:ys}],diag:[[xs,'Op de y-as is x = 0.']].filter(d=>d[0]!==ys),uit:`${pt(0,ys)}. Teken de lijn door ${pt(xs,0)} en ${pt(0,ys)}.`}],
    res:`${E}: door ${pt(xs,0)} en ${pt(0,ys)}`};
}
/* ---------- vwo 3, 1.6B: stelsel oplossen met vrijmaken en invullen ---------- */
function vInvullen(){
  const x=nzi(5),y=nzi(5),k=nzi(3),p2=nzi(4);let q2;do{q2=nzi(4);}while(p2*k+q2===0);
  // vergelijking 1: x + k·y = r1 → x = r1 − k·y
  const r1=x+k*y,r2=p2*x+q2*y,E1=pqr(1,k,r1),E2=pqr(p2,q2,r2),vrij=`x = ${nl(r1)} ${k>0?'−':'+'} ${Math.abs(k)===1?'':nl(Math.abs(k))}y`;
  const v=venster([[x,y],[0,r1/k],[0,r2/q2]]);
  return {tag:'vrijmaken en invullen',ask:`Los het stelsel op: ${E1} en ${E2}.`,big:'Gebruik het werkschema: vrijmaken en invullen.',cap:['Vrijmaken en invullen','Maak in één vergelijking x of y vrij. Vul dat in de andere vergelijking in.'],
    scene:fa=>fa>=2?grafiek({v,f:[{f:t=>(r1-t)/k},{f:t=>(r2-p2*t)/q2,cls:'g-f2'}],punten:[{x,y,t:pt(x,y)}],alt:'Twee lijnen met hun snijpunt'}):leegBeeld(v,`${E1} en ${E2}`),
    steps:[{t:'1. Maak x vrij',tussen:true,type:'keuze',hint:`In ${E1} staat x zonder getal ervoor. Breng de y-term naar rechts.`,
        opts:hussel([{t:vrij,ok:true},{t:`x = ${nl(r1)} ${k>0?'+':'−'} ${Math.abs(k)===1?'':nl(Math.abs(k))}y`,f:'Bij het overbrengen verandert het teken van de y-term.'},{t:`x = ${nl(r1)}`,f:'De y-term verdwijnt niet: breng hem naar rechts.'}]),uit:vrij},
      {t:'2 en 3. Invullen en y berekenen',type:'getal',hint:`Vervang x in ${E2} door (${vrij.slice(4)}). Werk de haakjes weg en los op.`,velden:[{l:'y =',a:y}],diag:[[x,'Je berekende x. Na het invullen staat alleen y nog in de vergelijking.']].filter(d=>d[0]!==y),tip:`${nl(p2)}(${vrij.slice(4)}) ${q2<0?'−':'+'} ${nl(Math.abs(q2))}y = ${nl(r2)}`,uit:`y = ${nl(y)}`},
      {t:'4. Bereken x',type:'getal',hint:`Vul y = ${nl(y)} in ${vrij}.`,velden:[{l:'x =',a:x}],tip:`${nl(r1)} ${k>0?'−':'+'} ${nl(Math.abs(k))} · ${nl(y)}`,uit:`x = ${nl(x)}. De oplossing is ${pt(x,y)}.`}],
    res:`x = ${nl(x)}, y = ${nl(y)}`};
}

const LEVELS=[
  {id:1,title:'Functiewaarden',ex:'f(x) = 3x − 2 · f(−4)',desc:'Vul een x in en bereken f(x).',maak:vFunctiewaarde},
  {id:2,title:'Formule van een lijn',ex:'a = Δy : Δx, dan b',desc:'Stel de formule op met twee punten.',maak:vOpstellen},
  {id:3,title:'Snijpunten met de assen',ex:'x = 0 · y = 0',desc:'Bereken waar de lijn de assen snijdt.',maak:vAssen},
  {id:4,title:'Snijpunt van twee lijnen',ex:'f(x) = g(x)',desc:'Stel gelijk en bereken het snijpunt.',maak:vSnijpunt},
  {id:5,niv:['havo', 'vwo'],title:'px + qy = r',ex:'maak y vrij',desc:'Schrijf een lijn in de vorm y = ax + b.',maak:vOmzetten},
  {id:12,niv:['havo', 'vwo'],title:'Getallenparen en grafiek',ex:'(x, y) invullen · snijpunten met de assen',desc:'Controleer een oplossing en teken de lijn px + qy = r.',maak:vGetallenpaar},
  {id:13,niv:['havo', 'vwo'],title:'Stelsel: vrijmaken en invullen',ex:'x = … , invullen',desc:'Los een stelsel op met het werkschema.',maak:vInvullen},
  {id:6,niv:['havo', 'vwo'],title:'Stelsels oplossen',ex:'twee vergelijkingen, één snijpunt',desc:'Los een stelsel van twee vergelijkingen op.',maak:vStelsel},
  {id:7,niv:['havo', 'vwo'],title:'Alles door elkaar',ex:'welke aanpak past?',desc:'Alle onderdelen door elkaar.',maak:()=>kies([vFunctiewaarde,vOpstellen,vAssen,vSnijpunt,vOmzetten,vStelsel,vGetallenpaar,vInvullen])()},
  {id:9,niv:['vmbo'],title:'Hetzelfde verband?',ex:'heen en terug, twee keer',desc:'Controleer of twee formules hetzelfde verband beschrijven.',maak:vZelfde},
  {id:10,niv:['vmbo'],title:'Som- en verschilformule',ex:'winst = opbrengst − kosten',desc:'Tel formules op of trek ze af.',maak:vSomVerschil},
  {id:11,niv:['vmbo'],title:'Assenstelsel en tijd',ex:'t = −3: drie uur eerder',desc:'Vertaal een t-waarde naar een dag en tijdstip.',maak:vTijd},
  {id:8,niv:['vmbo'],title:'Alles door elkaar',ex:'welke aanpak past?',desc:'Functiewaarden, formules en snijpunten door elkaar.',maak:()=>kies([vFunctiewaarde,vOpstellen,vAssen,vSnijpunt,vZelfde,vSomVerschil,vTijd])()},
];
const startBeeld=()=>grafiek({v:G.VAST,f:[{f:x=>2*x-3},{f:x=>-x+3,cls:'g-f2'}],punten:[{x:2,y:1,t:'S(2, 1)'}],letters:[{x:5.5,y:9,t:'f',kleur:'var(--green)'},{x:-6,y:8,t:'g',kleur:'#b45309'}],alt:'Twee lijnen met snijpunt'});

/* ---------- Vrij proberen ---------- */
let V=Object.assign({a:2,b:-3,c:-1,d:3,twee:true},lees('vrij',{}));
function renderVrij(){
  $('#left').innerHTML=`<section class="card">${vrijKop('<p>Verander a en b, of sleep de punten in de grafiek: het groene punt is het snijpunt met de y-as, het tweede punt ligt bij x = 1. a is hoeveel de lijn stijgt als x één groter wordt.</p>','Verander de lijnen en kijk naar de richtingscoëfficiënt en het snijpunt.')}
    ${schuif('a','a',-5,5,.5,V.a)+schuif('b','b',-9,9,1,V.b)}
    <div class="actions"><button type="button" class="chipbtn" id="vtwee" aria-pressed="${V.twee}">Tweede lijn erbij</button></div>
    ${V.twee?schuif('c','c',-5,5,.5,V.c)+schuif('d','d',-9,9,1,V.d):''}
    <p class="formule" id="vform" aria-live="polite"></p><table class="telling"><tbody id="vtab"></tbody></table></section>`;
  $('#vtwee').onclick=()=>{V.twee=!V.twee;renderVrij();$('#vtwee').focus();};
  $('#left').querySelectorAll('input[type=range]').forEach(s=>s.oninput=()=>{V[s.id.slice(2)]=+s.value;$('#o_'+s.id.slice(2)).textContent=nl(+s.value);vrijBeeld();});
  vrijBeeld();
}
function vrijBeeld(){
  bewaar('vrij',V);const rw=(a,b)=>`<tr><td>${a}</td><td>${b}</td></tr>`,f=x=>V.a*x+V.b,g=x=>V.c*x+V.d;
  const sn=V.twee&&V.a!==V.c?(V.d-V.b)/(V.a-V.c):null;
  toon(grafiek({v:G.VAST,f:[{f},...(V.twee?[{f:g,cls:'g-f2'}]:[])],segment:[{x1:0,y1:V.b,x2:1,y2:V.b,cls:'g-seg2',t:'1'},{x1:1,y1:V.b,x2:1,y2:V.b+V.a,cls:'g-seg2',t:nl(V.a)}],
    punten:sn!=null?[{x:sn,y:f(sn),t:'S'+pt(r2(sn),r2(f(sn)))}]:[],handles:[{k:'b',x:0,y:V.b,naam:'Snijpunt met de y-as'},{k:'p',x:1,y:V.a+V.b,naam:'Punt bij x = 1'}],alt:'Lijnen'}));
  TK={get:k=>k==='b'?[0,V.b]:[1,V.a+V.b],alleenY:{b:true,p:true},zet:(k,x,y)=>{if(k==='b')V.b=klem(y,-9,9);else V.a=klem(y-V.b,-5,5);['a','b'].forEach(n=>{const s=$('#s_'+n);if(s){s.value=V[n];$('#o_'+n).textContent=nl(V[n]);}});vrijBeeld();}};
  $('#vform').textContent=lin(V.a,V.b,'f(x)')+(V.twee?'  ·  '+lin(V.c,V.d,'g(x)'):'');
  $('#vtab').innerHTML=rw('richtingscoëfficiënt',`${nl(V.a)}: ${V.a>0?'stijgend':V.a<0?'dalend':'horizontaal'}`)+rw('snijpunt y-as',pt(0,V.b))+rw('snijpunt x-as',V.a?pt(r2(-V.b/V.a),0):(V.b?'geen':'de hele x-as'))
    +(V.twee?rw('snijpunt f en g',sn!=null?pt(r2(sn),r2(f(sn))):(V.b===V.d?'de lijnen vallen samen':'evenwijdig: geen snijpunt')):'');
  caption('Lineaire functies',V.twee&&sn==null?'Gelijke richtingscoëfficiënt: de lijnen zijn evenwijdig.':'Het stippeltrapje: 1 naar rechts, a omhoog.');
}

/* ---------- Uitleg ---------- */
const WALKS=[
  {n:'y = ax + b',s:[
    {id:'b-snijpunt',t:'b: snijpunt met de y-as',p:'Bij y = 2x − 3 snijdt de lijn de y-as in <b>(0, −3)</b>. Bij x = 0 blijft alleen b over.',sc:()=>grafiek({v:G.VAST,titel:'y = 2x − 3',f:[{f:x=>2*x-3}],punten:[{x:0,y:-3,t:'(0, −3)'}]})},
    {id:'a-richting',t:'a: richtingscoëfficiënt',p:'Ga 1 naar rechts: de lijn gaat <b>2 omhoog</b>. a heet de <b>richtingscoëfficiënt</b>. Is a negatief, dan daalt de lijn.',sc:()=>grafiek({v:G.VAST,titel:'y = 2x − 3',f:[{f:x=>2*x-3}],segment:[{x1:0,y1:-3,x2:1,y2:-3,cls:'g-seg2',t:'1'},{x1:1,y1:-3,x2:1,y2:-1,cls:'g-seg2',t:'2'}],punten:[{x:0,y:-3}]})}]},
  {n:'Formule opstellen',s:[
    {id:'a-uitrekenen',t:'a uitrekenen',p:'De lijn gaat door A(1, 3) en B(4, 9). a = verschil y : verschil x = (9 − 3) : (4 − 1) = 6 : 3 = <b>2</b>.',sc:()=>grafiek({v:venster([[1,3],[4,9]]),punten:[{x:1,y:3,t:'A(1, 3)'},{x:4,y:9,t:'B(4, 9)'}],segment:[{x1:1,y1:3,x2:4,y2:3,cls:'g-seg2',t:'3'},{x1:4,y1:3,x2:4,y2:9,cls:'g-seg2',t:'6'}]})},
    {id:'b-uitrekenen',t:'b uitrekenen',p:'y = 2x + b. Vul A(1, 3) in: 3 = 2 · 1 + b, dus b = 1. De formule is <b>y = 2x + 1</b>.',sc:()=>grafiek({v:venster([[1,3],[4,9]]),titel:'y = 2x + 1',f:[{f:x=>2*x+1}],punten:[{x:1,y:3,t:'A(1, 3)'},{x:4,y:9,t:'B(4, 9)'}]})}]},
  {n:'Snijpunten',s:[
    {id:'snij-assen',t:'Met de assen',p:'f(x) = −2x + 6. y-as: f(0) = 6, dus (0, 6). x-as: −2x + 6 = 0 geeft x = 3, dus <b>(3, 0)</b>.',sc:()=>grafiek({v:G.VAST,titel:'f(x) = −2x + 6',f:[{f:x=>-2*x+6}],punten:[{x:0,y:6,t:'(0, 6)'},{x:3,y:0,t:'(3, 0)',plaats:'onder'}]})},
    {id:'snij-lijnen',t:'Van twee lijnen',p:'f(x) = 2x − 3 en g(x) = −x + 3. Stel gelijk: 2x − 3 = −x + 3, dus 3x = 6 en x = 2. y = f(2) = 1. Snijpunt <b>S(2, 1)</b>.',sc:()=>startBeeld()}]},
  {n:'Stelsels',s:[
    {id:'stelsel-twee',t:'Twee vergelijkingen',p:'x + y = 5 en 2x − y = 4. Elke vergelijking is een lijn. Een oplossing van allebei is het <b>snijpunt</b>.',sc:()=>grafiek({v:G.VAST,f:[{f:x=>5-x},{f:x=>2*x-4,cls:'g-f2'}],letters:[{x:-6,y:9,t:'x + y = 5',kleur:'var(--green)'},{x:6,y:9,t:'2x − y = 4',kleur:'#b45309'}]})},
    {id:'vrijmaken',t:'Vrijmaken',p:'Werkschema: <b>1.</b> Maak in één vergelijking x of y vrij. Bij x − 2y = −1 en 2x + 3y = 12 geeft de eerste: <b>x = 2y − 1</b>.',sc:()=>grafiek({v:G.VAST,f:[{f:x=>(x+1)/2},{f:x=>(12-2*x)/3,cls:'g-f2'}],letters:[{x:-6,y:-2,t:'x − 2y = −1',kleur:'var(--green)'},{x:4,y:6,t:'2x + 3y = 12',kleur:'#b45309'}]})},
    {id:'invullen',t:'Invullen',p:'<b>2.</b> Vervang x in de andere vergelijking: 2(2y − 1) + 3y = 12. <b>3.</b> Los op: 4y − 2 + 3y = 12, dus 7y = 14 en <b>y = 2</b>.',sc:()=>grafiek({v:G.VAST,f:[{f:x=>(x+1)/2},{f:x=>(12-2*x)/3,cls:'g-f2'}]})},
    {id:'andere-variabele',t:'De andere variabele',p:'<b>4.</b> Vul y = 2 in x = 2y − 1: x = 3. <b>5.</b> De oplossing is <b>(3, 2)</b>: het snijpunt van de twee lijnen. Controleer in beide vergelijkingen.',sc:()=>grafiek({v:G.VAST,f:[{f:x=>(x+1)/2},{f:x=>(12-2*x)/3,cls:'g-f2'}],punten:[{x:3,y:2,t:'(3, 2)'}]})},
    {id:'optellen',t:'Of: optellen',p:'Soms kun je ook optellen. Bij x + y = 5 en 2x − y = 4 valt y weg: 3x = 9, dus x = 3 en y = 2.',sc:()=>grafiek({v:G.VAST,f:[{f:x=>5-x},{f:x=>2*x-4,cls:'g-f2'}],punten:[{x:3,y:2,t:'(3, 2)'}]})}]},
  {n:'px + qy = r',s:[
    {id:'getallenparen',t:'Getallenparen',p:'Bij 2x + 3y = 12 is (3, 2) een oplossing: 2 · 3 + 3 · 2 = 12. Ook (6, 0) en (0, 4) zijn oplossingen. Alle oplossingen samen vormen een <b>rechte lijn</b>.',sc:()=>grafiek({v:G.VAST,f:[{f:x=>(12-2*x)/3}],punten:[{x:3,y:2,t:'(3, 2)'},{x:6,y:0,t:'(6, 0)'},{x:0,y:4,t:'(0, 4)'}]})},
    {id:'tekenen-assen',t:'Tekenen met de assen',p:'Snijpunt met de x-as: neem y = 0, dan 2x = 12 en x = 6. Snijpunt met de y-as: neem x = 0, dan 3y = 12 en y = 4. Teken de lijn door <b>(6, 0) en (0, 4)</b>.',sc:()=>grafiek({v:G.VAST,f:[{f:x=>(12-2*x)/3}],punten:[{x:6,y:0,t:'(6, 0)'},{x:0,y:4,t:'(0, 4)'}]})},
    {id:'omzetten',t:'Omzetten naar y = ax + b',p:'2x + 3y = 12. Breng 2x naar rechts: 3y = −2x + 12. Deel door 3: <b>y = −⅔x + 4</b>. Andersom kan ook: vermenigvuldig met 3 en breng de x-term naar links.',sc:()=>grafiek({v:G.VAST,f:[{f:x=>(12-2*x)/3}],punten:[{x:0,y:4,t:'(0, 4)'}]})}]},
  {n:'Veelgemaakte fouten',s:[
    {id:'fout-rc',t:"Richtingscoëfficiënt andersom",p:"Door (1, 3) en (3, 7): a = verschil in y : verschil in x = 4 : 2 = <b>2</b>. Deel niet andersom.",sc:()=>foutBeeld("a = (3 − 1) : (7 − 3) = ½","a = (7 − 3) : (3 − 1) = 2")},
    {id:'fout-begingetal',t:"Begingetal uit een tabel",p:"De tabel begint bij x = 2 met y = 7, en a = 2. Het begingetal hoort bij <b>x = 0</b>: 7 − 2 · 2 = <b>3</b>.",sc:()=>foutBeeld("x = 2, y = 7\nb = 7","x = 2, y = 7, a = 2\nb = 7 − 2 · 2 = 3")},
    {id:'fout-delen',t:"Delen vergeten",p:"2x + 3y = 12. Breng 2x naar rechts én deel <b>alles</b> door 3: y = −⅔x + 4.",sc:()=>foutBeeld("3y = −2x + 12\ny = −2x + 4","3y = −2x + 12\ny = −⅔x + 4")}]},
];
const LAB={id:'lijnenlab',uitlegNiv:{havo:['stelsel-twee','vrijmaken','invullen','andere-variabele','optellen','getallenparen','tekenen-assen','omzetten']},NIVEAUS:[['vmbo','vmbo'],['havo','havo'],['vwo','vwo']],titel:'Lijnen en stelsels',LEVELS,startBeeld,startCap:'Lineaire functies',WALKS,HULP,renderVrij,
  leerpadNoot:'Lineaire vergelijkingen oplossen oefen je in <a href="vergelijkingen/index.html">Vergelijkingen</a>.',
  uitlegInfo:['Wat is een lineaire functie?','Bij een lineaire functie hoort een rechte lijn. Het functievoorschrift heeft de vorm f(x) = ax + b.'],
  doelen:['Je kunt functiewaarden berekenen.','Je kunt de formule van een lijn opstellen.','Je kunt de coördinaten van de snijpunten met de assen berekenen.','Je kunt het snijpunt van twee lijnen berekenen.','Je kunt de vormen px + qy = r en y = ax + b in elkaar omzetten.','Je kunt een stelsel van twee vergelijkingen oplossen.','vmbo-TL: je kunt controleren of twee formules hetzelfde verband beschrijven.','vmbo-TL: je kunt een somformule en een verschilformule opstellen.','vmbo-TL: je kunt t-waarden, ook negatieve, vertalen naar een tijdstip.'],
  opRij:`<table><thead><tr><th>Gevraagd</th><th>Zo doe je het</th></tr></thead><tbody>
    <tr><td>richtingscoëfficiënt a</td><td>verschil y : verschil x</td></tr>
    <tr><td>b</td><td>vul een punt in</td></tr>
    <tr><td>snijpunt y-as</td><td>x = 0, dus (0, b)</td></tr>
    <tr><td>snijpunt x-as</td><td>los ax + b = 0 op</td></tr>
    <tr><td>snijpunt twee lijnen</td><td>stel f(x) = g(x)</td></tr></tbody></table>`};
