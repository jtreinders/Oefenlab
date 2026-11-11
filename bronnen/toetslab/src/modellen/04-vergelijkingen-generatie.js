/* Seedvarianten van de huidige l2/l3/l4/haakjes/context-aanpak uit gen.js,
   genPair uit pg.js en genAB/tableStep/plotStep/klemStep. Gegevens los van DOM
   en lesvoortgang; geen recursieve toevalslussen of automatische oplossing. */
(()=>{
'use strict';
const A=window.ToetslabAlgebra,N=x=>A.fmt(A.number(String(x))),K=x=>A.key(typeof x==='object'?x:A.number(String(x)));
const lin=(a,b,v)=>A.lin(String(a),String(b),v),times=(a,x,b=0)=>A.add(A.mul(A.number(String(a)),A.number(String(x))),A.number(String(b)));
const equationData=(eq,x,v)=>{const e=A.equation(eq,v);if(!e)throw Error('Onleesbare modelvergelijking');return {variabele:v,vergelijking:eq,a:K(x),bron:{left:e.l.ast,right:e.r.ast},model:`${v} = ${N(K(x))}. Controleer door invullen in beide leden.`,hint:'Doe aan beide kanten dezelfde bewerking. Controleer de oplossing door invullen.'};};
function exact(eq,x,v,context=''){const d=equationData(eq,x,v);d.q=`${context?context+' ':''}Los exact op: <span class="alg-eq">${A.esc(eq)}</span> Geef ${v}. Een breuk mag je als 7/3 typen.`;d.uitleg=d.model;return d;}
function steps(eq,x,v,models,extra={}){const d=equationData(eq,x,v);return Object.assign(d,{q:`Los op: <span class="alg-eq">${A.esc(eq)}</span> Laat met één of meer andere equivalente vergelijkingen zien hoe je oplost. Een eindvergelijking mag ook. Geef daarna ${v}.`,stappenModel:models,uitleg:models.map(A.esc).join(' → ')+'. Geldige andere routes mogen ook.'},extra);}
function mc(d,opts,a=0){return Object.assign(d,{opts,a});}
function lineData(a,b,v){const expr=lin(a,b,v),f=A.expression(expr,v);return {variabele:v,expressie:expr,bron:{expr:f.ast},coefficienten:[K(a),K(b)]};}
function table(a,b,v,xs){const d=lineData(a,b,v);return Object.assign(d,{xs:xs.map(String),a:xs.map(x=>K(times(a,x,b))),q:`Vul de tabel in bij <span class="alg-eq">y = ${A.esc(d.expressie)}</span> Geef exacte getallen; breuken en decimalen mogen.`,model:'Vul iedere waarde voor '+v+' in de formule in.',uitleg:'Vermenigvuldig eerst met het getal voor de letter en tel daarna het losse getal erbij.',hint:'Vervang de letter door het getal boven het vakje.'});}
function graph(a,b,v,extra={}){const d=lineData(a,b,v);return Object.assign(d,{grenzen:{x0:-6,x1:6,y0:-12,y1:12,xstap:2,ystap:4},a:[["0",K(b)],["2",K(times(a,2,b))]],tolerantieY:.2,q:`Teken de grafiek van <span class="alg-eq">y = ${A.esc(d.expressie)}</span> Plaats twee punten met verschillende horizontale waarden. De rechte lijn wordt door jouw punten getrokken. Je mag ook coördinaten invullen.`,model:`Bijvoorbeeld de punten (0; ${N(b)}) en (2; ${N(K(times(a,2,b)))}).`,hint:'Maak eerst een kleine tabel. Twee punten met verschillende horizontale waarden bepalen een rechte lijn.',uitleg:'Ook andere punten op dezelfde lijn zijn goed.'},extra);}
function intersect(a,b,c,d,x,v,extra={}){
  const y=times(a,x,b),left=lin(a,b,v),right=lin(c,d,v),eq=left+' = '+right,data=equationData(eq,x,v);
  return Object.assign(data,{formules:[left,right],a:[K(x),K(y)],grenzen:{x0:-6,x1:6,y0:-15,y1:15,xstap:2,ystap:5},q:`Bepaal het snijpunt van <span class="alg-eq">y = ${A.esc(left)}</span> en <span class="alg-eq">y = ${A.esc(right)}</span> Geef beide coördinaten (${v}; y).`,model:`(${N(x)}; ${N(K(y))}). Vul de horizontale coördinaat in beide formules in.`,hint:'Bij het snijpunt leveren beide formules dezelfde uitkomst.',uitleg:`De horizontale coördinaat volgt uit ${A.esc(eq)}. De verticale coördinaat is ${N(K(y))}.`},extra);
}
A.maak=(id,seed)=>{
  const r=A.toeval(seed),v=r.kies(['x','t','p','n']),a=r.int(2,8),b=r.kies([-12,-9,-6,-3,2,4,7,11]),x=r.kies([-6,-4,-2,-1,1,2,3,5,7,9]),c=r.int(1,a-1),rhs=K(times(a,x,b));
  let q,eq,opts;
  switch(id){
    case 'e01':{
      const good=r.int(0,1)===1,probe=good?x:x+r.kies([-2,-1,1,2]);eq=lin(a,b,v)+' = '+N(rhs);q=equationData(eq,x,v);
      return mc(Object.assign(q,{q:`Is ${v} = ${probe} een oplossing van <span class="alg-eq">${A.esc(eq)}</span>?`,proefwaarde:String(probe),uitleg:'Een oplossing maakt het linkerlid en het rechterlid gelijk.'}),['Ja','Nee'],good?0:1);}
    case 'e02':return exact(lin(a,Math.abs(b),v)+' = '+N(K(times(a,x,Math.abs(b)))),x,v);
    case 'e03':return exact(lin(-a,b,v)+' = '+N(K(times(-a,x,b))),x,v);
    case 'e04':{
      const factor=r.kies([.2,.5,1.5,2.5]),sol=r.int(-8,8)/2;return exact(lin(factor,b,v)+' = '+N(K(times(factor,sol,b))),sol,v);}
    case 'e05':{
      const sol=r.kies(['1/2','3/2','5/2','7/3','-2/3','-5/4']),target=K(times(a,sol,b));return exact(lin(a,b,v)+' = '+N(target),sol,v);}
    case 'b01':eq=lin(a,b,v)+' = '+lin(c,(a-c)*x+b,v);return steps(eq,x,v,[lin(a-c,0,v)+' = '+((a-c)*x),v+' = '+x]);
    case 'b02':return exact(lin(-a,b,v)+' = '+lin(c,(-a-c)*x+b,v),x,v);
    case 'b03':{
      const sol=r.kies(['1/2','3/2','-3/2','4/3','-5/3']),d=K(times(a-c,sol,b));return exact(lin(a,b,v)+' = '+lin(c,d,v),sol,v);}
    case 'b04':{
      const same=r.int(0,1)===1,d=same?b:b+r.int(1,5);eq=lin(a,b,v)+' = '+lin(a,d,v);const e=A.equation(eq,v);
      return mc({variabele:v,vergelijking:eq,bron:{left:e.l.ast,right:e.r.ast},q:`Hoeveel oplossingen heeft <span class="alg-eq">${A.esc(eq)}</span>?`,uitleg:same?'Beide leden zijn voor iedere waarde gelijk.':'Na aftrekken van de lettertermen blijven twee verschillende getallen over.'},['Geen oplossing','Precies één oplossing','Iedere waarde is een oplossing'],same?2:0);}
    case 'b05':
      eq=lin(a,b,v)+' = '+lin(c,(a-c)*x+b,v);q=equationData(eq,x,v);q.q=`Welke waarde lost <span class="alg-eq">${A.esc(eq)}</span> op?`;return mc(q,[N(x),N(x+1),N(x-1),N(x+2)]);
    case 'h01':{
      const plus=r.int(1,8);return exact(`${a}(${v} + ${plus}) = ${a*(x+plus)}`,x,v);}
    case 'h02':return exact(`−${a}(${lin(2,b,v)}) + ${c} = ${-a*(2*x+b)+c}`,x,v);
    case 'h03':return exact(`(${lin(a,b,v)})/${c+1} = ${N(K(A.div(times(a,x,b),A.Q(c+1))))}`,x,v);
    case 'h04':{
      const sol=r.kies(['1/2','3/2','-1/2','5/3']),n=r.int(2,6),d=r.kies([2,3,4,5,6].filter(d=>a*d!==c*n)),R=A.div(times(a,sol,b),A.Q(n)),rightConst=A.sub(R,A.div(times(c,sol),A.Q(d)));
      return exact(`(${lin(a,b,v)})/${n} = (${lin(c,0,v)})/${d} + (${N(K(rightConst))})`,sol,v);}
    case 'h05':{
      const k=r.int(2,5),coef=k*a-c,d=coef*x+k*b;eq=`${k}(${lin(a,b,v)}) = ${lin(c,d,v)}`;
      return steps(eq,x,v,[lin(k*a,k*b,v)+' = '+lin(c,d,v),lin(coef,0,v)+' = '+coef*x,v+' = '+x]);}
    case 'h06':{
      const k=r.int(2,5),b=r.int(1,9),expression=`${k}(${v} + ${b})`,e=A.expression(expression,v);return mc({variabele:v,expressie:expression,bron:{expr:e.ast},q:`Sam werkt de haakjes weg in <span class="alg-eq">${expression}</span> Welke uitwerking is juist?`,uitleg:'Vermenigvuldig zowel de letterterm als het losse getal met de factor buiten de haakjes.'},[lin(k,k*b,v),lin(k,b,v),lin(1,k*b,v),lin(k,-k*b,v)]);}
    case 's01':{
      const b=r.int(2,12);eq=lin(a,b,v)+' = '+N(K(times(a,x,b)));q=equationData(eq,x,v);return mc(Object.assign(q,{q:`Welke bewerking doe je aan beide kanten van <span class="alg-eq">${eq}</span> om het losse getal ${b} weg te werken?`,bewerking:{getal:b},uitleg:`Trek aan beide kanten ${b} af. De gelijkheid blijft behouden.`}),[`Trek ${b} af.`,`Tel ${b} op.`,`Vermenigvuldig met ${a}.`,`Deel door ${a}.`]);}
    case 's02':eq=lin(a,b,v)+' = '+N(rhs);return steps(eq,x,v,[lin(a,0,v)+' = '+a*x,v+' = '+x]);
    case 's03':eq=lin(a,b,v)+' = '+lin(c,(a-c)*x+b,v);return steps(eq,x,v,[lin(a-c,b,v)+' = '+((a-c)*x+b),lin(a-c,0,v)+' = '+((a-c)*x),v+' = '+x]);
    case 's04':{
      eq=lin(a,b,v)+' = '+N(rhs);q=equationData(eq,x,v);const good=lin(a,0,v)+' = '+a*x,wrong=lin(a,0,v)+' = '+N(K(A.add(A.number(rhs),A.Q(b))));
      opts=[...new Set([good,wrong,lin(a,0,v)+' = '+a*(x+1),lin(a,0,v)+' = '+a*(x-1)])];if(opts.length<4)opts.push(v+' = '+(x+3));
      return mc(Object.assign(q,{q:`Een leerling verandert <span class="alg-eq">${eq}</span> in <span class="alg-eq">${wrong}</span> Dat is fout. Welke regel herstelt deze stap?`,uitleg:'Het losse getal moet aan beide kanten worden afgetrokken, niet alleen links.'}),opts);}
    case 's05':{
      eq=lin(a,b,v)+' = '+N(rhs);const first=lin(a,0,v)+' = '+a*x;
      return steps(eq,x,v,[first,v+' = '+x],{eersteModel:first,q:`Los op: <span class="alg-eq">${eq}</span> Procespunt: werk in je eerste regel het losse getal ${N(b)} weg door aan beide kanten ${b>0?b+' af te trekken':Math.abs(b)+' op te tellen'}. Een andere geldige route blijft wiskundig correct; het aparte procespunt krijg je voor de gevraagde eerste bewerking. Geef daarna ${v}.`});}
    case 's06':{
      eq=lin(a,b,v)+' = '+N(rhs);q=equationData(eq,x,v);return Object.assign(q,{q:'Zet deze drie gegeven vergelijkingen in de volgorde: start, losse getal wegwerken, eindantwoord. Andere oplossingsroutes worden hier niet gevraagd.',items:[eq,lin(a,0,v)+' = '+a*x,v+' = '+x],uitleg:'Eerst werk je het losse getal weg. Daarna deel je door het getal voor de letter.'});}
    case 't01':return table(r.int(1,5),b,v,[-2,-1,0,2]);
    case 't02':return table(r.kies([-.5,.5,1.5,2.5]),b,v,[-4,-2,1,3]);
    case 't03':{
      const d=table(-r.int(1,4),r.int(15,25),'t',[0,1,2,3]);d.q=`Een tank wordt gelijkmatig geleegd. De inhoud in liter is <span class="alg-eq">I = ${d.expressie}</span>, met t in minuten. Vul de inhoud in de tabel in.`;d.labelY='I (liter)';return d;}
    case 't04':{
      const d=table(r.int(1,5),b,v,[-2,0,1,3]),bad=r.int(0,3),vals=d.a.slice();vals[bad]=K(A.add(A.number(vals[bad]),A.Q(r.int(1,4))));
      return mc(Object.assign(d,{q:`In deze tabel bij <span class="alg-eq">y = ${d.expressie}</span> staat precies één fout. Welke kolom moet worden hersteld?`,gegevenTabel:vals,ctx:`<table class="alg-table"><caption>Controleer de ingevulde waarden</caption><tr><th>${v}</th>${d.xs.map(x=>`<td>${N(x)}</td>`).join('')}</tr><tr><th>y</th>${vals.map(y=>`<td>${N(y)}</td>`).join('')}</tr></table>`,uitleg:'Vul iedere horizontale waarde in de formule in en vergelijk de uitkomsten.'}),d.xs.map(x=>`De kolom bij ${v} = ${N(x)}`),bad);}
    case 'g01':return graph(r.kies([-3,-2,-1,.5,1,2,3]),r.int(-4,4),v);
    case 'g02':return graph(0,r.int(-12,12)/2,v);
    case 'g03':{
      const a=r.int(1,3),b=r.int(1,8);return graph(a,b,'t',{grenzen:{x0:0,x1:6,y0:0,y1:24,xstap:1,ystap:4},domein:[0,6],labelY:'kosten (€)',q:`Een rit kost € ${b} plus € ${a} per minuut. Teken de grafiek <span class="alg-eq">K = ${lin(a,b,'t')}</span>, met t in minuten. Kies twee punten in het zichtbare venster. Vul coördinaten in of plaats de punten in het rooster.`});}
    case 'g04':return graph(r.kies([-.5,-1,-2]),r.int(-4,6),v);
    case 'p01':{
      const aa=r.kies([-2,-1,1,2]),cc=aa+r.kies([1,2]),xx=r.int(-2,2),bb=r.int(-3,3),dd=(aa-cc)*xx+bb;return intersect(aa,bb,cc,dd,xx,v);}
    case 'p02':{
      const aa=r.int(3,6),cc=aa-r.int(1,2),xx=r.int(2,6),bb=r.int(1,8),dd=(aa-cc)*xx+bb;return intersect(aa,bb,cc,dd,xx,'n',{eenheid:'maanden',eenheidAliassen:['maand'],eenheidConversies:{maanden:1,maand:1,jaar:12,jaren:12},q:`Twee abonnementen hebben totale kosten <span class="alg-eq">K = ${lin(aa,bb,'n')}</span> en <span class="alg-eq">K = ${lin(cc,dd,'n')}</span>, in euro, met n in maanden. Bij welk punt zijn de kosten gelijk? Geef (maanden; euro).`});}
    case 'p03':{
      const aa=r.kies([-2,-1,1,2]),cc=aa+r.kies([1,2]),xx=r.int(-4,4)/2,bb=r.int(-3,3),dd=(aa-cc)*xx+bb,d=intersect(aa,bb,cc,dd,xx,v,{aflezen:true,tol:.15});
      d.fig=A.plot(d.grenzen,{lijnen:[[aa,bb],[cc,dd]]});d.q='Lees het snijpunt van de twee getekende lijnen af. Geef beide coördinaten.';return d;}
    case 'p04':{
      const same=r.int(0,1)===1,d=same?b:b+r.int(1,6),left=lin(a,b,v),right=lin(a,d,v),parsed=A.equation(left+' = '+right,v);
      return mc({variabele:v,vergelijking:left+' = '+right,formules:[left,right],bron:{left:parsed.l.ast,right:parsed.r.ast},q:`Hoeveel snijpunten hebben <span class="alg-eq">y = ${left}</span> en <span class="alg-eq">y = ${right}</span>?`,uitleg:same?'De formules zijn gelijk: de lijnen vallen op elkaar.':'Gelijke helling, verschillende begingetallen: de lijnen zijn evenwijdig.'},['Geen snijpunt','Eén snijpunt','Oneindig veel snijpunten'],same?2:0);}
    case 'k01':case 'k02':case 'k03':{
      const aa=(id==='k02'?-1:1)*r.int(2,7),xx=r.kies(['1/3','2/3','4/3','5/3','7/3','8/3']),bb=r.int(-5,8),cc=K(times(aa,xx,bb)),eq=lin(aa,bb,v)+' = '+N(cc),d=equationData(eq,xx,v);
      return Object.assign(d,{breedte:id==='k03'?'1/100':'1/10',q:`Klem de oplossing van <span class="alg-eq">${eq}</span> in. Bereken minstens twee verschillende proefwaarden met de knop. Geef daarna een onder- en bovengrens; het interval mag hoogstens ${id==='k03'?'0,01':'0,1'} breed zijn. Een exacte treffer mag als beide grenzen, mits je ook een andere proefwaarde hebt berekend.`,uitleg:'Kijk naar de uitkomsten van beide leden. Aan weerszijden van de oplossing wisselt het teken van links − rechts; dit werkt ook bij dalende formules.',hint:'Probeer waarden aan beide kanten van de oplossing. Maak het interval steeds smaller.'});}
    case 'c01':{
      const a=r.int(2,9),b=r.int(1,12),n=r.int(2,15),target=a*n+b;eq=lin(a,b,'n')+' = '+target;return steps(eq,n,'n',[lin(a,0,'n')+' = '+a*n,'n = '+n],{eenheid:'maanden',eenheidAliassen:['maand'],eenheidConversies:{maanden:1,maand:1,jaar:12,jaren:12},q:`Een abonnement kost € ${b} bij aanvang en € ${a} per maand. Na n maanden is totaal € ${target} betaald. Los <span class="alg-eq">${eq}</span> op. Laat een equivalente regel zien en geef het aantal maanden.`});}
    case 'c02':{
      const rate=r.int(2,6),minutes=r.int(2,12),start=r.int(90,150),target=start-rate*minutes;return Object.assign(exact(`${lin(-rate,start,'t')} = ${target}`,minutes,'t',`Een tank bevat ${start} liter en verliest ${rate} liter per minuut. Na hoeveel minuten bevat de tank nog ${target} liter?`),{eenheid:'minuten',eenheidAliassen:['minuut','min'],eenheidConversies:{minuten:1,minuut:1,min:1,uur:60,uren:60,h:60}});}
    case 'c03':{
      const n=r.int(2,9),aa=r.int(3,8),cc=aa-1,bb=r.int(1,12),dd=bb+n;eq=lin(aa,bb,'n')+' = '+lin(cc,dd,'n');q=equationData(eq,n,'n');
      return mc(Object.assign(q,{q:`Twee abonnementen hebben totale kosten K = ${lin(aa,bb,'n')} en K = ${lin(cc,dd,'n')}, in euro. n is het aantal maanden. De vergelijking van de totale kosten heeft oplossing n = ${n}. Wat betekent dit?`,uitleg:'De oplossing vertelt wanneer de totale kosten gelijk zijn, niet wat de maandprijs is.'}),[`Na ${n} maanden zijn de totale kosten gelijk.`,`De maandprijs is € ${n}.`,`Ieder abonnement kost in totaal € ${n}.`,`Het prijsverschil groeit iedere maand met € ${n}.`]);}
    default:throw Error('Onbekende algebra-template '+id);
  }
};
})();
