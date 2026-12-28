/* Verbandenlab: periodieke verbanden, machtsfuncties en hogeremachtsvergelijkingen. */
const G=OefenGrafiek,grafiek=G.grafiek,venster=G.venster;
const SUP={2:'²',3:'³',4:'⁴',5:'⁵',6:'⁶'};
const macht=(a,p,q,n,naam='f(x)')=>{const kern=p===0?`x${SUP[n]}`:`(x ${p>0?'−':'+'} ${nl(Math.abs(p))})${SUP[n]}`;return `${naam} = ${a===1?'':a===-1?'−':nl(a)}${kern}${q===0?'':(q<0?' − ':' + ')+nl(Math.abs(q))}`;};
// Een periodieke grafiek: golf (sinus), zaagtand of blok, met periode P, evenwichtsstand e en amplitude A.
function golf(soort,P,e,A,fase=0){return t=>{const u=(((t-fase)/P)%1+1)%1;
  if(soort==='zaag')return e-A+2*A*u;if(soort==='blok')return u<.5?e+A:e-A;if(soort==='driehoek')return e+A*(u<.5?4*u-1:3-4*u);return e+A*Math.sin(2*Math.PI*u);};}

/* ---------- Oefenen ---------- */
function vPeriodiek(){
  const soort=kies(['golf','golf','driehoek','zaag']),P=kies([2,3,4,5,6,8,10,12]),A=kies([1,2,3,4,5,10,15,20]),e=kies([0,2,5,10,20,50])+A,t1=P*3.2;
  const f=golf(soort,P,e,A),st=G.stapVoor(e+A*1.3),v={x0:0,x1:Math.ceil(t1),y0:0,y1:Math.ceil((e+A)*1.25/st)*st,xnaam:'t',ynaam:'y'};
  const max=e+A,min=e-A,tp={golf:P/4,driehoek:P/2,zaag:P*.999}[soort];
  const q={tag:'periode en amplitude',ask:'In de figuur zie je een periodieke grafiek.',big:'Bepaal de periode, de evenwichtsstand en de amplitude.',cap:['Periodiek verband','Hetzelfde stuk grafiek herhaalt zich steeds.'],
    scene:fa=>grafiek({v,f:[{f}],hlijn:fa>=2?[{y:e,t:`evenwichtsstand ${nl(e)}`}]:[],vlijn:fa>=1?[{x:tp},{x:tp+P,t:`periode ${nl(P)}`}]:[],alt:'Periodieke grafiek'}),
    steps:[{t:'Periode',type:'getal',hint:'Hoe lang duurt het voordat de grafiek zich herhaalt? Meet van top tot top.',velden:[{l:'periode',a:P}],diag:[[P/2,'Dat is een halve periode: meet van top tot de volgende top.'],[2*P,'Dat zijn twee perioden.']],tip:'Afstand tussen twee toppen',uit:`periode = ${nl(P)}`},
      {t:'Evenwichtsstand',type:'getal',hint:'De evenwichtsstand ligt midden tussen het hoogste en het laagste punt.',velden:[{l:'evenwichtsstand',a:e}],diag:[[max-min,'Dat is het verschil. Tel hoogste en laagste op en deel door 2.']],tip:`(${nl(max)} + ${nl(min)}) : 2`,uit:`evenwichtsstand = (${nl(max)} + ${nl(min)}) : 2 = ${nl(e)}`},
      {t:'Amplitude',type:'getal',hint:'De amplitude is de afstand van de evenwichtsstand tot het hoogste punt.',velden:[{l:'amplitude',a:A}],diag:[[2*A,'Dat is het verschil tussen hoogste en laagste punt. De amplitude is de helft.'],[max,'Dat is het hoogste punt. Trek de evenwichtsstand eraf.']],tip:`${nl(max)} − ${nl(e)}`,uit:`amplitude = ${nl(max)} − ${nl(e)} = ${nl(A)}`}],
    res:`P = ${nl(P)}, evenwicht ${nl(e)}, A = ${nl(A)}`};
  // vmbo-TL (4 TL, 7U): ook de frequentie, met t in seconden
  if(NIV==='vmbo'){q.steps.push({t:'Frequentie',type:'getal',hint:`t is in seconden. De frequentie is het aantal perioden per seconde: 1 : periode.`,velden:[{l:'frequentie (Hz)',a:Math.round(1/P*1000)/1000,tol:.0051,toon:nl(Math.round(100/P)/100)}],diag:[[P,'Dat is de periode. De frequentie is 1 gedeeld door de periode.']],tip:`1 : ${nl(P)}`,uit:`frequentie = 1 : ${nl(P)} ≈ ${nl(Math.round(100/P)/100)} Hz`});q.cap=['Periodiek verband','Frequentie = 1 : periode (t in seconden).'];}
  return q;
}
function vVooruit(){
  const P=kies([4,5,6,8]),vals=Array.from({length:P},()=>rnd(1,9));const f=t=>{const i=((Math.round(t)%P)+P)%P;return vals[i];};
  const T=rnd(20,90),r=T%P,v={x0:0,x1:2*P,y0:0,y1:10,xnaam:'t',ynaam:'N'};
  const pts=Array.from({length:2*P+1},(_,t)=>({x:t,y:f(t),t:t<P?String(f(t)):''}));
  return {tag:'vooruit rekenen',ask:`Het patroon in de figuur herhaalt zich steeds. De periode is ${P}.`,big:`Wat is N bij t = ${T}?`,cap:['Periodiek vooruit','Haal er hele perioden af: je komt uit op een t die je in de figuur kunt aflezen.'],
    scene:fa=>grafiek({v,segment:pts.slice(1).map((p,i)=>({x1:pts[i].x,y1:pts[i].y,x2:p.x,y2:p.y})),punten:pts.concat(fa>=1?[{x:r,y:f(r),t:`t = ${r}`,cls:'top'}]:[]),alt:'Periodiek patroon'}),
    steps:[{t:'Hele perioden eraf',tussen:true,type:'getal',hint:`Deel ${T} door ${P}. Wat blijft er over (de rest)?`,velden:[{l:'rest',a:r}],tip:`${T} = ${Math.floor(T/P)} × ${P} + ${r}`,uit:`${T} = ${Math.floor(T/P)} × ${P} + ${r}: N(${T}) = N(${r})`},
      {t:'Lees af',type:'getal',hint:`Lees N af bij t = ${r}.`,velden:[{l:`N(${T})`,a:f(r)}],tip:`N(${r})`,uit:`N(${T}) = N(${r}) = ${f(r)}`}],
    res:`N(${T}) = ${f(r)}`};
}
function vVorm(){
  const n=kies([2,3,4,5]),a=kies([1,-1,0.5,-0.5,2]),fx=macht(a,0,0,n),even=n%2===0;
  const KL=['var(--green)','#b45309','#7c3aed'],CL=['g-f','g-f2','g-f3'],L=['A','B','C'];
  const kand=hussel([{n,a,ok:true},{n:even?n+1:n+1,a,f:`Dat is een ${(n+1)%2===0?'even':'oneven'} macht: de vorm klopt niet.`},{n,a:-a,f:`Het teken van a klopt niet: bij a ${a>0?'<':'>'} 0 klapt de grafiek om.`}]);
  const v={x0:-3,x1:3,y0:-8,y1:8};
  return {tag:'vorm van een machtsfunctie',ask:`Gegeven is ${fx}.`,big:'Welke grafiek hoort erbij?',cap:['Machtsfuncties','Even macht: dal of berg. Oneven macht: een S-vorm.'],
    scene:()=>grafiek({v,f:kand.map((k,i)=>({f:x=>k.a*x**k.n,cls:CL[i]})),letters:kand.map((k,i)=>({x:[-2.2,0.6,2.2][i],y:klem(k.a*[-2.2,0.6,2.2][i]**k.n+(i===1?1.2:0),-7,7),t:L[i],kleur:KL[i]})),alt:'Drie grafieken A, B en C'}),
    steps:[{t:'Even of oneven macht?',tussen:true,type:'keuze',hint:`De macht is ${n}.`,opts:[{t:'even: dal- of bergvorm',ok:even,f:'Bij een oneven macht gaat de grafiek aan één kant omhoog en aan de andere kant omlaag.'},{t:'oneven: S-vorm',ok:!even,f:'Bij een even macht gaan beide kanten dezelfde kant op.'}],uit:even?'Even macht: dal- of bergvorm.':'Oneven macht: S-vorm.'},
      {t:'Kies de grafiek',type:'keuze',hint:`Let ook op het teken van a = ${nl(a)}.`,opts:kand.map((k,i)=>({t:'grafiek '+L[i],ok:!!k.ok,f:k.f})),uit:`${fx}: grafiek ${L[kand.findIndex(k=>k.ok)]}`}],
    res:`${fx}: grafiek ${L[kand.findIndex(k=>k.ok)]}`};
}
function vTop(){
  const n=kies([3,4,5,6]),a=kies([1,-1,2,-2,0.5]),p=rnd(-5,5),q=rnd(-6,6),fx=macht(a,p,q,n),even=n%2===0,v=venster([[p,q],[p+1.5,q+a*1.5**n],[p-1.5,q+a*(-1.5)**n]],6);
  const naam=even?'top':'symmetriepunt';
  return {tag:even?'top':'symmetriepunt',ask:`Gegeven is ${fx}.`,big:`Geef het soort punt en de coördinaten.`,cap:['Verschoven machtsfunctie','y = a(x − p)ⁿ + q heeft (p, q) als top (n even) of symmetriepunt (n oneven).'],
    scene:fa=>fa>=2?grafiek({v,titel:fx,f:[{f:x=>a*(x-p)**n+q}],punten:[{x:p,y:q,t:`${naam} ${pt(p,q)}`,cls:'top'}]}):leegBeeld(v,fx),
    steps:[{t:'Top of symmetriepunt?',type:'keuze',hint:`De macht is ${n}: ${even?'even':'oneven'}.`,opts:[{t:'top',ok:even,f:'Bij een oneven macht heeft de grafiek geen top maar een symmetriepunt.'},{t:'symmetriepunt',ok:!even,f:'Bij een even macht heeft de grafiek een top.'}],uit:`${naam}`},
      {t:'Coördinaten',type:'getal',hint:'Bij a(x − p)ⁿ + q is het punt (p, q). Let op het teken van p.',velden:[{l:'x',a:p},{l:'y',a:q}],diagFn:w=>Math.abs(w[0]+p)<1e-9&&p!==0?`Let op het teken: (x ${p>0?'−':'+'} ${Math.abs(p)}) is 0 bij x = ${nl(p)}.`:null,tip:'Het haakje is 0 bij x = p.',uit:`${naam} ${pt(p,q)}`}],
    res:`${fx}: ${naam} ${pt(p,q)}`};
}
function vVergelijking(){
  const n=kies([3,4,5,6]),even=n%2===0,mooi=Math.random()<.5,neg=even&&Math.random()<.2;
  let c,opl;if(mooi){const r=rnd(2,4);c=r**n*(even?1:kies([1,-1]));opl=even?[r,-r]:[Math.sign(c)*r];}else{c=rnd(5,90)*(even?1:kies([1,-1]));opl=even?[c**(1/n),-(c**(1/n))]:[Math.sign(c)*Math.abs(c)**(1/n)];}
  const k=kies([1,1,2,3]),b=rnd(-9,9),rechts=k*c+b;if(neg){c=-rnd(2,40);opl=[];}
  const R=neg?k*c+b:rechts,opg=`${k===1?'':k}x${SUP[n]} ${b<0?'−':'+'} ${Math.abs(b)} = ${R}`.replace(' + 0',''),v={x0:-4,x1:4,y0:Math.min(-10,c-5),y1:Math.max(10,c+5)};
  const tol=mooi?.005:.0051,steps=[];
  if(k!==1||b!==0)steps.push({t:`Maak x${SUP[n]} vrij`,tussen:true,type:'getal',hint:`${b?`Haal ${b} van beide kanten af`:''}${b&&k!==1?', dan ':''}${k!==1?`deel door ${k}`:''}.`,velden:[{l:`x${SUP[n]} =`,a:c}],tip:`(${R} − ${b}) : ${k}`.replace('− −','+ '),uit:`x${SUP[n]} = ${nl(c)}`});
  steps.push({t:'Hoeveel oplossingen?',tussen:!neg,type:'keuze',hint:even?'Even macht: een kwadraat-achtige grafiek. Is de rechterkant positief of negatief?':'Oneven macht: elke uitkomst komt precies één keer voor.',
    opts:[{t:'geen',ok:opl.length===0,f:opl.length?'Er zijn wel oplossingen.':''},{t:'één',ok:opl.length===1,f:even?'Bij een even macht is −x net zo goed een oplossing.':''},{t:'twee',ok:opl.length===2,f:even?`x${SUP[n]} is nooit negatief.`:'Bij een oneven macht is er precies één oplossing.'}],uit:opl.length===0?`Geen oplossing: x${SUP[n]} is nooit negatief.`:`${opl.length} oplossing${opl.length>1?'en':''}`});
  if(opl.length)steps.push({t:'Los op',type:'getal',paar:opl.length===2,hint:`Neem de ${n}e-machtswortel: ${nl(Math.abs(c))} ^ (1/${n}).${even?' Vergeet de negatieve oplossing niet.':''}`,velden:opl.map((x,i)=>({l:i?'of x =':'x =',a:x,tol,toon:nl(r2(x))})),
    diagFn:w=>opl.length===2&&w.every(x=>x>0)?'Ook een negatief getal tot een even macht geeft een positief getal.':Math.abs(w[0]-Math.abs(c)/n)<.01?`Je hebt gedeeld door ${n}. Neem de ${n}e-machtswortel.`:null,tip:`${nl(Math.abs(c))} ^ (1 ÷ ${n})`,uit:opl.map(x=>`x = ${mooi?nl(x):'≈ '+nl(r2(x))}`).join(' of ')});
  return {tag:'hogeremachtsvergelijking',ask:'Los op. Rond zo nodig af op twee decimalen.',big:opg,cap:['xⁿ = c','Even n: twee oplossingen of geen. Oneven n: één oplossing.'],
    scene:fa=>fa>=steps.length?grafiek({v,f:[{f:x=>x**n},{f:()=>c,cls:'g-f2'}],punten:opl.map(x=>({x,y:c,t:`x ≈ ${nl(r2(x))}`})),alt:`Grafiek van y = x${SUP[n]} en y = ${nl(c)}`}):leegBeeld(v,opg),
    steps,res:`${opg}: ${opl.length?opl.map(x=>nl(r2(x))).join(' of '):'geen oplossing'}`};
}
/* ---------- vmbo-TL (en wortelverband ook havo): formules in een context ---------- */
// Assenstelsel dat bij een tabel past; x vanaf 0.
function tlVenster(xs,ys,xnaam,ynaam){const st=G.stapVoor(Math.max(...ys)*1.15),y1=Math.ceil(Math.max(...ys)*1.12/st)*st||1;return {x0:0,x1:Math.max(...xs),y0:0,y1,xnaam,ynaam};}
// Inklemmen: de kleinste x op het rooster (stap) waarbij f(x) groter is dan doel. f moet stijgend zijn.
function eerstBoven(f,doel,stap,van=0){let x=van;for(let i=0;i<5000&&f(x)<=doel;i++)x=Math.round((x+stap)*1000)/1000;return x;}
const CONTEXT_MACHT=[
  {wat:'Het gewicht G (gram) van een vis hangt af van de lengte L (cm)',fx:'G = 0,02L³',f:L=>0.02*L**3,x:'L',y:'G',ex:'L (cm)',ey:'G (gram)',xs:[0,5,10,15,20,25],doel:[150,400,700],ronde:1,ve:'cm',vg:'gram'},
  {wat:'De remweg r (meter) van een auto hangt af van de snelheid v (km/u)',fx:'r = 0,008v²',f:v=>0.008*v*v,x:'v',y:'r',ex:'v (km/u)',ey:'r (m)',xs:[0,20,40,60,80,100,120],doel:[30,50,90],ronde:1,ve:'km/u',vg:'meter'},
  {wat:'De hoogte h (meter) van een raket hangt af van de tijd t (seconden)',fx:'h = 3 + 0,5t³',f:t=>3+0.5*t**3,x:'t',y:'h',ex:'t (s)',ey:'h (m)',xs:[0,1,2,3,4,5],doel:[20,45,80],ronde:.1,ve:'seconden',vg:'meter'}];
const CONTEXT_WORTEL=[
  {wat:'Hoe ver je bij helder weer over zee kunt kijken: kijkafstand k (km) bij ooghoogte h (meter)',fx:'k = 3,6√h',f:h=>3.6*Math.sqrt(h),x:'h',y:'k',ex:'h (m)',ey:'k (km)',xs:[0,1,4,9,16,25],doel:[8,12,15],ronde:.1,ve:'meter',vg:'km'},
  {wat:'De slingertijd T (seconden) van een schommel hangt af van de touwlengte L (meter)',fx:'T = 2√L',f:L=>2*Math.sqrt(L),x:'L',y:'T',ex:'L (m)',ey:'T (s)',xs:[0,1,2,3,4,5],doel:[3,3.6,4.2],ronde:.1,ve:'meter',vg:'seconden'},
  {wat:'De snelheid v (m/s) van een vallende steen hangt af van de valhoogte h (meter)',fx:'v = 4,4√h',f:h=>4.4*Math.sqrt(h),x:'h',y:'v',ex:'h (m)',ey:'v (m/s)',xs:[0,5,10,15,20,25],doel:[12,16,20],ronde:.1,ve:'meter',vg:'m/s'}];
function tlTabelVraag(C,soort){
  const xs=C.xs,ys=xs.map(C.f),r1=x=>Math.round(x*10)/10;
  const i1=rnd(1,2),i2=rnd(3,xs.length-1),doel=kies(C.doel),xa=eerstBoven(C.f,doel,C.ronde),xb=Math.round((xa-C.ronde)*1000)/1000;
  const rij=ys.map((y,i)=>i===i1||i===i2?null:r1(y)),v=tlVenster(xs,ys.concat([doel]),C.ex,C.ey);
  const stap=C.ronde===1?'hele getallen':'één decimaal',ronde=x=>C.ronde===1?nl(x):nl(Math.round(x*10)/10);
  const vul=i=>({t:`Bereken ${C.y} bij ${C.x} = ${nl(xs[i])}`,tussen:i===i2,type:'getal',hint:`Vul ${C.x} = ${nl(xs[i])} in de formule ${C.fx} in. Rond af op één decimaal.`,velden:[{l:`${C.y} =`,a:r1(ys[i]),tol:.051}],tip:`Reken ${C.fx.replace(C.x,'('+nl(xs[i])+')').split(' = ')[1]} uit met je rekenmachine.`,uit:`${C.y}(${nl(xs[i])}) ≈ ${nl(r1(ys[i]))}`});
  return {tag:soort,ask:`${C.wat}. Daarbij hoort de formule ${C.fx}.`,big:`Vul de tabel aan. Bij welke ${C.x} is ${C.y} voor het eerst meer dan ${nl(doel)}?`,cap:[C.fx,`De grafiek is een vloeiende kromme. Inklemmen: probeer waarden van ${C.x} tot je net boven ${nl(doel)} uitkomt.`],
    tabel:{rijen:[[C.ex,...xs],[C.ey,...rij]]},
    scene:fa=>fa>=2?grafiek({v,f:[{f:C.f,van:0}],hlijn:fa>=3?[{y:doel,t:`${C.y} = ${nl(doel)}`}]:[],punten:xs.map((x,i)=>({x,y:ys[i]})).concat(fa>=4?[{x:xa,y:C.f(xa),t:`${C.x} = ${ronde(xa)}`,cls:'top'}]:[]),alt:`Grafiek van ${C.fx}`}):leegBeeld(v,C.fx),
    steps:[vul(i1),vul(i2),
      {t:'Wat voor grafiek?',tussen:true,type:'keuze',hint:`In de formule staat ${soort==='wortel'?'een wortel':'een macht'} bij ${C.x}.`,opts:[{t:'een vloeiende kromme',ok:true},{t:'een rechte lijn',f:'Bij een rechte lijn komt er steeds hetzelfde bij. Kijk naar de tabel: dat is hier niet zo.'},{t:'losse stippen',f:`Elke waarde van ${C.x} kan, ook tussenliggende. Je tekent dus een doorgetrokken kromme.`}]},
      {t:'Inklemmen',type:'getal',hint:`Probeer waarden van ${C.x} in stappen van ${C.ronde===1?'1':'0,1'}. Zoek de eerste waarde waarbij ${C.y} meer dan ${nl(doel)} is.`,velden:[{l:`${C.x} =`,a:xa,tol:C.ronde/2-1e-9,toon:ronde(xa)}],
        diag:[[xb,`Bij ${C.x} = ${ronde(xb)} is ${C.y} = ${nl(r1(C.f(xb)))}: nog niet meer dan ${nl(doel)}. Neem de volgende waarde.`]],
        tip:`${C.x} = ${ronde(xb)} geeft ${nl(r1(C.f(xb)))} (te weinig) en ${C.x} = ${ronde(xa)} geeft ${nl(r1(C.f(xa)))} (meer dan ${nl(doel)}).`,uit:`Voor het eerst meer dan ${nl(doel)} bij ${C.x} = ${ronde(xa)} ${C.ve}.`}],
    res:`${C.fx}: ${C.y} > ${nl(doel)} vanaf ${C.x} = ${ronde(xa)}`};
}
function vMachtsverband(){return tlTabelVraag(kies(CONTEXT_MACHT),'machtsverband');}
function vWortelverband(){return tlTabelVraag(kies(CONTEXT_WORTEL),'wortel');}
// Havo: dezelfde situaties, maar de vergelijking los je exact op door de wortel vrij te maken en te kwadrateren.
const WORTEL_HAVO=[{a:3.6,w:[2.5,3.5,4.5]},{a:2,w:[1.5,1.8,2.2]},{a:4.4,w:[2.5,3.5,4.5]}];
function vWortelHavo(){
  const i=rnd(0,2),C=CONTEXT_WORTEL[i],{a,w}=WORTEL_HAVO[i],r1=x=>Math.round(x*10)/10,r4=x=>Math.round(x*1e4)/1e4,wortel=kies(w),doel=r4(a*wortel),xa=r4(wortel**2);
  const xs=C.xs,ys=xs.map(C.f),i1=rnd(1,2),i2=rnd(3,xs.length-1),v=tlVenster(xs,ys,C.ex,C.ey),opg=`${nl(a)}√${C.x} = ${nl(doel)}`;
  return {tag:'wortelverband',ask:`${C.wat}. Daarbij hoort de formule ${C.fx}.`,big:`Vul de tabel aan. Bij welke ${C.x} is ${C.y} gelijk aan ${nl(doel)}?`,cap:[C.fx,`De grafiek begint in (0, 0). Maak eerst √${C.x} vrij. Kwadrateer dan.`],
    tabel:{rijen:[[C.ex,...xs],[C.ey,...ys.map((y,k)=>k===i1||k===i2?null:r1(y))]]},
    scene:fa=>fa>=1?grafiek({v,f:[{f:C.f,van:0}],hlijn:fa>=2?[{y:doel,t:`${C.y} = ${nl(doel)}`}]:[],punten:xs.map((x,k)=>({x,y:ys[k]})).concat(fa>=4?[{x:xa,y:doel,t:`${C.x} = ${nl(xa)}`,cls:'top'}]:[]),alt:`Grafiek van ${C.fx}`}):leegBeeld(v,C.fx),
    steps:[{t:'Vul de tabel aan',tussen:true,type:'getal',hint:`Vul ${C.x} = ${xs[i1]} en ${C.x} = ${xs[i2]} in de formule in. Rond af op één decimaal.`,velden:[i1,i2].map(k=>({l:`${C.x} = ${xs[k]}: ${C.y} =`,a:r1(ys[k]),tol:.051})),tip:`Neem eerst de wortel van ${C.x} en doe dan keer ${nl(a)}.`,uit:[i1,i2].map(k=>`${C.y}(${xs[k]}) ≈ ${nl(r1(ys[k]))}`).join(' en ')},
      {t:'Hoe loopt de grafiek?',tussen:true,type:'keuze',hint:'Kijk naar de tabel. Komt er steeds evenveel bij?',opts:[{t:'Hij stijgt steeds langzamer.',ok:true},{t:'Hij stijgt steeds sneller.',f:'Dat hoort bij een kwadraat of een hogere macht. Kijk hoeveel er per stap bij komt.'},{t:'Het is een rechte lijn.',f:'Bij een rechte lijn komt er per stap steeds evenveel bij. Dat is hier niet zo.'}]},
      {t:`Maak √${C.x} vrij`,tussen:true,type:'getal',hint:`${opg}. Deel links en rechts door ${nl(a)}.`,velden:[{l:`√${C.x} =`,a:wortel}],diag:[[r4(doel*a),`Er staat keer ${nl(a)}. Het omgekeerde is delen.`,.006],[r4(doel-a),`Er staat keer ${nl(a)}. Haal dat weg door te delen, niet door af te trekken.`]],tip:`${nl(doel)} : ${nl(a)}`,uit:`√${C.x} = ${nl(doel)} : ${nl(a)} = ${nl(wortel)}`},
      {t:`Bereken ${C.x}`,type:'getal',hint:`Het omgekeerde van een wortel is het kwadraat: ${nl(wortel)}².`,velden:[{l:`${C.x} =`,a:xa}],diag:[[wortel,`Dat is √${C.x}. Kwadrateer nog.`],[r4(wortel*2),'Kwadrateren is keer zichzelf, niet keer 2.'],[r4(Math.sqrt(wortel)),'Je nam nog een keer de wortel. Je moet juist kwadrateren.',.006],[r4(doel**2/a),`Kwadrateer pas als √${C.x} alleen staat.`,.006]],tip:`${nl(wortel)} · ${nl(wortel)}`,uit:`${C.x} = ${nl(wortel)}² = ${nl(xa)} ${C.ve}`}],
    res:`${opg} geeft ${C.x} = ${nl(xa)}`};
}
const isNiv=n=>typeof NIV!=='undefined'&&NIV===n;

function vOmgekeerd(){
  const C=kies([
    {wat:'Een rechthoekig terras heeft een oppervlakte van K m². Bij de diepte d (m) hoort de breedte b (m)',x:'d',y:'b',ex:'diepte (m)',ey:'breedte (m)',Ks:[12,18,24,36],xs:[1,2,3,4,6]},
    {wat:'Een groep huurt samen een bus voor € K. Bij het aantal personen p hoort de prijs per persoon q (euro)',x:'p',y:'q',ex:'personen',ey:'prijs p.p. (€)',Ks:[600,720,900],xs:[10,15,20,30,40]},
    {wat:'Je fietst een route van K km. Bij de snelheid v (km/u) hoort de tijd t (uur)',x:'v',y:'t',ex:'v (km/u)',ey:'t (uur)',Ks:[24,30,60],xs:[5,10,12,15,20]}]);
  const K=kies(C.Ks),xs=C.xs.filter(x=>Number.isInteger(K/x*100)),ys=xs.map(x=>K/x),wat=C.wat.replace('K',nl(K));
  const i1=rnd(1,xs.length-1),rij=ys.map((y,i)=>i===i1?null:y),fx=`${C.y} = ${nl(K)} : ${C.x}`,v=tlVenster([0,...xs,xs.at(-1)*1.1],ys.concat([K/(xs[0]*0.8)]),C.ex,C.ey);
  return {tag:'omgekeerd evenredig',ask:`${wat}.`,big:'Onderzoek het verband.',cap:['Omgekeerd evenredig','Wordt de ene twee keer zo groot, dan wordt de andere twee keer zo klein. Het product blijft gelijk.'],
    tabel:{rijen:[[C.ex,...xs],[C.ey,...rij]]},
    scene:fa=>fa>=2?grafiek({v,f:[{f:x=>K/x,van:xs[0]*0.8}],punten:xs.map((x,i)=>({x,y:ys[i]})),alt:'Hyperbool'}):leegBeeld(v,'omgekeerd evenredig?'),
    steps:[{t:'Het product',tussen:true,type:'getal',hint:`Vermenigvuldig de getallen die onder elkaar staan, bijvoorbeeld ${nl(xs[0])} × ${nl(ys[0])}.`,velden:[{l:'product',a:K}],tip:`${nl(xs[0])} × ${nl(ys[0])} = ${nl(K)}`,uit:`Het product is steeds ${nl(K)}.`},
      {t:`Vul de tabel aan bij ${C.x} = ${nl(xs[i1])}`,type:'getal',hint:`Het product moet ${nl(K)} zijn. Deel ${nl(K)} door ${nl(xs[i1])}.`,velden:[{l:`${C.y} =`,a:ys[i1]}],diag:[[K*xs[i1],'Vermenigvuldigen klopt niet: als de ene groter wordt, wordt de andere kleiner.']],tip:`${nl(K)} : ${nl(xs[i1])} = ${nl(ys[i1])}`,uit:`${C.y} = ${nl(ys[i1])}`},
      {t:'Welke formule?',type:'keuze',hint:'Het product blijft gelijk. Dan deel je het vaste getal door de variabele.',opts:hussel([{t:fx,ok:true},{t:`${C.y} = ${nl(K)} × ${C.x}`,f:'Dan wordt de ene groter als de andere groter wordt. Dat is evenredig, niet omgekeerd evenredig.'},{t:`${C.y} = ${nl(K)} − ${C.x}`,f:'Dan blijft de som gelijk, niet het product.'}])},
      {t:`Kun je ${C.x} = 0 invullen?`,tussen:true,type:'keuze',hint:'Kijk naar de formule. Wat gebeurt er als je door 0 deelt?',opts:[{t:'nee, delen door 0 kan niet',ok:true},{t:`ja, dan is ${C.y} ook 0`,f:`${nl(K)} : 0 bestaat niet. De grafiek komt nooit bij de verticale as.`}]}],
    res:`${fx}: omgekeerd evenredig`};
}

function vTrap(){
  if(Math.random()<.5){
    const eerste=kies([2,2.5,3]),extra=kies([1.5,2,2.5]),max=6,prijs=u=>u<=0?0:eerste+extra*(Math.ceil(u)-1);
    const t=kies([1.5,2.25,2.5,3.75,4.5]),grens=kies([2,3,4]);
    const seg=[];for(let u=0;u<max;u++)seg.push({x1:u,y1:prijs(u+1),x2:u+1,y2:prijs(u+1)});
    const pts=[];for(let u=0;u<max;u++){pts.push({x:u,y:prijs(u+1),open:true,zonderStip:false});pts.push({x:u+1,y:prijs(u+1)});}
    const v={x0:0,x1:max,y0:0,y1:Math.ceil((prijs(max)+2)/2)*2,xnaam:'tijd (uur)',ynaam:'prijs (€)'};
    return {tag:'trapgrafiek',ask:`Een parkeergarage rekent € ${nl(eerste)} voor het eerste uur en € ${nl(extra)} voor elk volgend begonnen uur. De trapgrafiek laat de prijs zien.`,big:`Wat kost ${nl(t)} uur parkeren? En precies ${grens} uur?`,cap:['Trapgrafiek','Een open rondje hoort niet bij de trede, een dicht rondje wel.'],
      scene:()=>grafiek({v,segment:seg,punten:pts,alt:'Trapgrafiek van de parkeerprijs'}),
      steps:[{t:`Prijs bij ${nl(t)} uur`,type:'getal',hint:`${nl(t)} uur is ${Math.ceil(t)} begonnen uren. Zoek de trede boven t = ${nl(t)}.`,velden:[{l:'prijs (€)',a:prijs(t),toon:nl(prijs(t))}],diag:[[prijs(Math.floor(t)),'Een begonnen uur telt als heel uur: kijk naar de volgende trede.']],tip:`€ ${nl(eerste)} + ${Math.ceil(t)-1} × € ${nl(extra)}`,uit:`${nl(t)} uur kost € ${nl(prijs(t))}.`},
        {t:`Precies ${grens} uur`,type:'keuze',hint:`Bij t = ${grens} raken twee treden elkaar. Welk rondje is dicht?`,opts:[{t:`€ ${nl(prijs(grens))} (de lage trede)`,ok:true},{t:`€ ${nl(prijs(grens+1))} (de hoge trede)`,f:'Bij de hoge trede staat een open rondje: die waarde hoort er niet bij. Je kiest de laagste trede.'}]}],
      res:`${nl(t)} uur: € ${nl(prijs(t))}`};
  }
  const per=kies([4,6,8]),p=kies([3,3.6,4.8,5]),n=kies([2,3,4,5]),pts=[1,2,3,4,5,6].map(k=>({x:k*per,y:k*p}));
  const v={x0:0,x1:per*6+per,y0:0,y1:Math.ceil(p*6*1.15/2)*2,xnaam:'aantal blikjes',ynaam:'prijs (€)'};
  return {tag:'stippengrafiek',ask:`Blikjes frisdrank koop je alleen per verpakking van ${per}. Een verpakking kost € ${nl(p)}.`,big:`Wat kosten ${n*per} blikjes? Waarom trek je geen lijn door de stippen?`,cap:['Stippengrafiek','Alleen hele verpakkingen zijn mogelijk: daarom zijn er alleen losse stippen.'],
    scene:()=>grafiek({v,punten:pts,alt:'Stippengrafiek'}),
    steps:[{t:`Prijs van ${n*per} blikjes`,type:'getal',hint:`${n*per} blikjes zijn ${n} verpakkingen.`,velden:[{l:'prijs (€)',a:n*p,toon:nl(n*p)}],diag:[[n*per*p,'Je rekende per blikje met de prijs van een verpakking.']],tip:`${n} × € ${nl(p)}`,uit:`€ ${nl(n*p)}`},
      {t:'Waarom geen lijn?',type:'keuze',hint:'Kun je 5 blikjes los kopen?',opts:[{t:'je kunt alleen hele verpakkingen kopen',ok:true},{t:'de punten liggen niet op een rechte lijn',f:'Ze liggen wel op een rechte lijn. Het gaat erom dat tussenliggende aantallen niet kunnen.'},{t:'een lijn tekenen mag nooit bij prijzen',f:'Bij een prijs per liter mag het wel: elke hoeveelheid is mogelijk.'}]}],
    res:`${n*per} blikjes: € ${nl(n*p)}`};
}

function vInklemmen(){
  const C=kies([
    {vgl:'−5t² + 20t = 12',f:t=>-5*t*t+20*t,doel:12,x:'t',van:0,tot:2,uitleg:'de hoogte van een bal (m) na t seconden'},
    {vgl:'−5t² + 15t = 8',f:t=>-5*t*t+15*t,doel:8,x:'t',van:0,tot:1.5,uitleg:'de hoogte van een bal (m) na t seconden'},
    {vgl:'500 · 1,08ᵗ = 900',f:t=>500*1.08**t,doel:900,x:'t',van:0,tot:12,uitleg:'een spaarbedrag (€) na t jaar'},
    {vgl:'3√x = 10',f:x=>3*Math.sqrt(x),doel:10,x:'x',van:0,tot:20,uitleg:'een wortelformule'},
    {vgl:'0,4x³ = 60',f:x=>0.4*x**3,doel:60,x:'x',van:0,tot:8,uitleg:'een machtsformule'}]);
  // de waarde op het 0,1-rooster met de uitkomst het dichtst bij het doel (binnen [van, tot])
  let best=C.van,bd=1e9;for(let x=C.van;x<=C.tot+1e-9;x=Math.round((x+.1)*10)/10){const d=Math.abs(C.f(x)-C.doel);if(d<bd-1e-12){bd=d;best=x;}}
  const lo=Math.floor(best),heel=lo===0?1:lo,r1=x=>Math.round(x*100)/100,v={x0:C.van,x1:C.tot,y0:0,y1:Math.max(C.f(C.tot),C.doel)*1.2,xnaam:C.x,ynaam:'uitkomst'};
  return {tag:'inklemmen',ask:`Bij ${C.uitleg} hoort de vergelijking ${C.vgl}.`,big:`Los op met inklemmen. Geef je antwoord in één decimaal.`,cap:['Inklemmen',`Probeer waarden van ${C.x}. Kijk of de uitkomst te klein of te groot is, en klem de oplossing steeds nauwer in.`],
    scene:fa=>grafiek({v,f:[{f:C.f,van:C.van,tot:C.tot}],hlijn:[{y:C.doel,t:`${nl(C.doel)}`}],punten:fa>=2?[{x:best,y:C.f(best),t:`${C.x} ≈ ${nl(best)}`,cls:'top'}]:[],alt:`Grafiek bij ${C.vgl}`}),
    steps:[{t:`Probeer ${C.x} = ${heel}`,tussen:true,type:'getal',hint:`Vul ${C.x} = ${heel} in de linkerkant in.`,velden:[{l:'uitkomst',a:r1(C.f(heel)),tol:.051,toon:nl(r1(C.f(heel)))}],tip:'Reken uit met je rekenmachine.',uit:`${C.x} = ${heel} geeft ${nl(r1(C.f(heel)))}: ${C.f(heel)<C.doel?'te weinig':'te veel'}.`},
      {t:'Klem in op één decimaal',type:'getal',hint:`De oplossing ligt tussen ${lo} en ${lo+1}. Probeer ${nl(lo+.1)}, ${nl(lo+.2)}, … en kies de waarde waarbij de uitkomst het dichtst bij ${nl(C.doel)} ligt.`,velden:[{l:`${C.x} =`,a:best,tol:.049,toon:nl(best)}],
        diag:[[Math.round((best-.1)*10)/10,'Bijna: kijk welke van de twee waarden het dichtst bij het doel uitkomt.'],[Math.round((best+.1)*10)/10,'Bijna: kijk welke van de twee waarden het dichtst bij het doel uitkomt.']],
        tip:`${C.x} = ${nl(Math.round((best-.1)*10)/10)} geeft ${nl(r1(C.f(best-.1)))}, ${C.x} = ${nl(best)} geeft ${nl(r1(C.f(best)))}, ${C.x} = ${nl(Math.round((best+.1)*10)/10)} geeft ${nl(r1(C.f(best+.1)))}.`,uit:`${C.x} ≈ ${nl(best)}`}],
    res:`${C.vgl}: ${C.x} ≈ ${nl(best)}`};
}

/* ---------- 7E: welk verband past bij de tabel? ---------- */
const VERBAND_UITLEG={lineair:'gelijke verschillen: er komt steeds hetzelfde bij',exponentieel:'gelijke quotiënten: steeds keer hetzelfde getal',kwadratisch:'de verschillen nemen steeds met hetzelfde toe',omgekeerd:'het product x · y is steeds hetzelfde'};
function vKiesFormule(){
  const soort=kies(['lineair','exponentieel','kwadratisch','omgekeerd']);let xs=[0,1,2,3,4],f,fx;
  if(soort==='lineair'){const a=kies([-3,-2,2,3,4,5,1.5]),b=a<0?rnd(-a*5+2,30):rnd(2,20);f=x=>b+a*x;fx=`y = ${b} ${a<0?'−':'+'} ${nl(Math.abs(a))}x`;}
  else if(soort==='exponentieel'){const b=kies([2,3,5,10]),g=kies([2,3,1.5]);f=x=>b*g**x;fx=`y = ${b} · ${nl(g)}ˣ`;}
  else if(soort==='kwadratisch'){const a=kies([1,2,3,0.5]),c=rnd(0,10);f=x=>a*x*x+c;fx=`y = ${nl(a)}x² + ${c}`;}
  else {const K=kies([12,24,36,60,120]);xs=[1,2,3,4,6];f=x=>K/x;fx=`y = ${K} : x`;}
  const ys=xs.map(x=>Math.round(f(x)*1000)/1000),xn=soort==='omgekeerd'?12:5,yn=Math.round(f(xn)*1000)/1000;
  const v=tlVenster([...xs,xn],[...ys,yn],'x','y'),opts=['lineair','exponentieel','kwadratisch','omgekeerd'];
  const naam={lineair:'lineair',exponentieel:'exponentieel',kwadratisch:'kwadratisch',omgekeerd:'omgekeerd evenredig'};
  return {tag:'welk verband?',ask:'Bekijk de tabel.',big:'Welk verband past bij de tabel?',cap:['Formule kiezen','Onderzoek de verschillen, de quotiënten en het product.'],
    tabel:{rijen:[['x',...xs],['y',...ys]]},
    scene:fa=>fa>=2?grafiek({v,f:[{f,van:soort==='omgekeerd'?0.8:0}],punten:xs.map((x,i)=>({x,y:ys[i]})),alt:`Grafiek van ${fx}`}):leegBeeld(v,'welk verband?'),
    steps:[{t:'Welk verband?',type:'keuze',hint:'Bereken de verschillen tussen opvolgende y-waarden. Zijn die niet gelijk? Bereken dan de quotiënten of het product.',
        opts:opts.map(o=>({t:naam[o],ok:o===soort,f:`Bij ${naam[o]}: ${VERBAND_UITLEG[o]}. Klopt dat bij deze tabel?`}))},
      {t:`Bereken y bij x = ${xn}`,type:'getal',hint:`Gebruik het patroon. De formule is ${fx}.`,velden:[{l:'y =',a:yn,tol:.051}],uit:`${fx}: bij x = ${xn} is y = ${nl(yn)}`}],
    res:`${naam[soort]}: ${fx}`};
}

/* ---------- 7G: verdeling van de verticale as ---------- */
const NETTE_STAP=[1,2,5,10,20,25,50,100,200,250,500,1000,2000,2500,5000];
function vAsVerdeling(){
  const C=kies([{wat:'Een bedrijf verkoopt elk jaar fietsen',ey:'aantal fietsen',max:[380,760,1450,2300,4300]},{wat:'Je meet elke maand de temperatuur',ey:'temperatuur (°C)',max:[18,27,38]},{wat:'Een website telt elke week het aantal bezoekers',ey:'bezoekers',max:[90,170,640,8800]}]);
  const M=kies(C.max),hok=kies([8,10,12]),stap=NETTE_STAP.find(st=>st*hok>=M),i=NETTE_STAP.indexOf(stap),te=NETTE_STAP[i-1],groot=NETTE_STAP[Math.min(i+2,NETTE_STAP.length-1)];
  const W=Math.round(M*kies([.5,.6,.7,.8])/stap)*stap||stap,n=W/stap;
  const data=[0.4,0.55,0.7,0.85,1].map(k=>Math.round(M*k)),v={x0:0,x1:6,y0:0,y1:stap*hok,xnaam:'periode',ynaam:C.ey};
  return {tag:'verdeling van de as',ask:`${C.wat}. De grootste waarde is ${nl(M)}. Op je ruitjespapier heb je ${hok} hokjes omhoog voor de verticale as.`,big:'Welke stap per hokje is het handigst? Daarna: hoeveel hokjes hoog teken je een waarde?',
    cap:['Verdeling van de as','Kies een mooie stap (1, 2, 5, 10, 20, 25, 50, …). De grootste waarde moet passen, en de grafiek moet de as zo goed mogelijk vullen.'],
    scene:fa=>fa>=2?grafiek({v,punten:data.map((y,k)=>({x:k+1,y})),alt:`Assenstelsel met stap ${nl(stap)} per hokje`}):leegBeeld(v,`${hok} hokjes`),
    steps:[{t:'Stap per hokje',type:'keuze',hint:`${hok} hokjes × stap moet minstens ${nl(M)} zijn. Neem de kleinste mooie stap waarvoor dat lukt.`,
        opts:[{t:`${nl(stap)} per hokje`,ok:true},...(te?[{t:`${nl(te)} per hokje`,f:`${hok} × ${nl(te)} = ${nl(hok*te)}. Dan past ${nl(M)} niet op de as.`}]:[]),{t:`${nl(groot)} per hokje`,f:`Dat past wel, maar de grafiek wordt dan erg plat. Kies een kleinere stap.`}]},
      {t:`Hoeveel hokjes hoog teken je ${nl(W)}?`,type:'getal',hint:`Deel ${nl(W)} door de stap van ${nl(stap)}.`,velden:[{l:'hokjes',a:n,tol:.051}],uit:`${nl(W)} : ${nl(stap)} = ${nl(n)} hokjes hoog`}],
    res:`stap ${nl(stap)} per hokje (${hok} hokjes tot ${nl(stap*hok)})`};
}

/* ---------- periodieke grafiek tekenen (vwo 3, 8.3B) ---------- */
function vPeriodiekTekenen(){
  const P=kies([4,6,8,10,12,20]),A=kies([1,2,3,4,5,10]),e=kies([0,2,5,10,20])+A,f=golf('golf',P,e,A),t1=P*2;
  const st=G.stapVoor(e+A*1.3),v={x0:0,x1:t1,y0:0,y1:Math.ceil((e+A)*1.25/st)*st,xnaam:'t',ynaam:'y'};
  const pts=[{x:0,y:e,t:'start'},{x:P/4,y:e+A,t:'top'},{x:P/2,y:e},{x:3*P/4,y:e-A,t:'dal'},{x:P,y:e}];
  return {tag:'periodieke grafiek tekenen',ask:`Een periodiek verband heeft evenwichtsstand ${nl(e)}, amplitude ${nl(A)} en periode ${nl(P)}. Bij t = 0 zit de grafiek op de evenwichtsstand en gaat hij omhoog.`,big:'Bereken de punten die je nodig hebt om de grafiek te tekenen.',
    cap:['Periodieke grafiek tekenen','Een periode bestaat uit vier gelijke stukken: omhoog naar de top, terug naar de evenwichtsstand, omlaag naar het dal en terug.'],
    scene:fa=>grafiek({v,f:fa>=2?[{f}]:[],hlijn:[{y:e,t:`evenwichtsstand ${nl(e)}`}],punten:fa>=1?pts:[{x:0,y:e,t:'start'}],alt:'Assenstelsel voor een periodieke grafiek'}),
    steps:[{t:'Tijdstip van de eerste top',type:'getal',hint:`De top ligt een kwart periode na de start: ${nl(P)} : 4.`,velden:[{l:'t =',a:P/4}],diag:[[P/2,'Dat is een halve periode. De top komt na een kwart.'],[P,'Na een hele periode ben je weer terug bij de start.']],uit:`t = ${nl(P)} : 4 = ${nl(P/4)}`},
      {t:'Hoogte van de top',type:'getal',hint:'Evenwichtsstand plus amplitude.',velden:[{l:'y =',a:e+A}],diag:[[e+2*A,'De amplitude tel je één keer op bij de evenwichtsstand.'],[A,'Tel de amplitude op bij de evenwichtsstand.']],uit:`top: (${nl(P/4)}, ${nl(e+A)})`},
      {t:'Tijdstip van het eerste dal',type:'getal',hint:`Het dal ligt drie kwart periode na de start: 3 × ${nl(P)} : 4.`,velden:[{l:'t =',a:3*P/4}],diag:[[P/2,'Na een halve periode ben je terug op de evenwichtsstand. Het dal komt een kwart later.']],uit:`dal: (${nl(3*P/4)}, ${nl(e-A)}). Teken de grafiek door start, top, evenwichtsstand, dal en weer evenwichtsstand.`}],
    res:`top (${nl(P/4)}, ${nl(e+A)}), dal (${nl(3*P/4)}, ${nl(e-A)})`};
}

const LEVELS=[
  {id:1,title:'Periode en amplitude',ex:'periode · evenwichtsstand · amplitude',desc:'Lees de kenmerken af van een periodieke grafiek.',maak:vPeriodiek},
  {id:15,title:'Periodieke grafiek tekenen',ex:'start · top · evenwicht · dal',desc:'Bereken de punten om een periodieke grafiek te tekenen.',maak:vPeriodiekTekenen},
  {id:2,title:'Periodiek vooruit',ex:'t = 47, periode 5: rest 2',desc:'Gebruik de periode om ver vooruit te rekenen.',maak:vVooruit},
  {id:3,niv:['havo', 'vwo'],title:'Vorm van machtsfuncties',ex:'even: dal · oneven: S',desc:'Herken de grafiek van y = axⁿ.',maak:vVorm},
  {id:4,niv:['havo', 'vwo'],title:'Top of symmetriepunt',ex:'a(x − p)ⁿ + q → (p, q)',desc:'Bepaal het bijzondere punt van een verschoven machtsfunctie.',maak:vTop},
  {id:5,niv:['havo', 'vwo'],title:'Hogeremachtsvergelijkingen',ex:'x⁴ = 81 → x = 3 of x = −3',desc:'Los xⁿ = c op, ook na eerst vrijmaken.',maak:vVergelijking},
  {id:8,niv:['vmbo'],title:'Machtsverband',ex:'G = 0,02L³: tabel, kromme, inklemmen',desc:'Vul een tabel in bij een machtsformule en zoek met inklemmen een waarde.',maak:vMachtsverband},
  {id:9,niv:['vmbo','havo'],title:'Wortelverband',ex:'k = 3,6√h',desc:'Vul een tabel in bij een wortelformule en zoek terug welke waarde erbij hoort.',maak:()=>isNiv('havo')?vWortelHavo():vWortelverband()},
  {id:10,title:'Omgekeerd evenredig',ex:'2 keer zo groot → 2 keer zo klein',desc:'Herken het vaste product, vul de tabel aan en kies de formule.',maak:vOmgekeerd},
  {id:11,niv:['vmbo'],title:'Stippen- en trapgrafiek',ex:'begonnen uur telt als heel uur',desc:'Lees prijzen af uit een trapgrafiek en een stippengrafiek.',maak:vTrap},
  {id:13,niv:['vmbo'],title:'Welk verband?',ex:'verschil · quotiënt · product',desc:'Kies bij een tabel het passende verband en reken verder.',maak:vKiesFormule},
  {id:14,niv:['vmbo'],title:'Verdeling van de as',ex:'10 hokjes, max 4300 → 500 per hokje',desc:'Kies een handige verdeling voor de verticale as.',maak:vAsVerdeling},
  {id:12,niv:['vmbo'],title:'Inklemmen',ex:'te weinig · te veel · dichtstbij',desc:'Los een vergelijking op door waarden te proberen.',maak:vInklemmen},
  {id:6,niv:['havo', 'vwo'],title:'Alles door elkaar',ex:'welke aanpak past?',desc:'Alle onderdelen door elkaar.',maak:()=>kies([vPeriodiek,vVooruit,vPeriodiekTekenen,vOmgekeerd,vVorm,vTop,vVergelijking,...(isNiv('vwo')?[]:[vWortelHavo])])()},
  {id:7,niv:['vmbo'],title:'Alles door elkaar',ex:'welke aanpak past?',desc:'Periodiek, machts- en wortelverband, omgekeerd evenredig, trapgrafiek, inklemmen, verband kiezen en asverdeling door elkaar.',maak:()=>kies([vPeriodiek,vVooruit,vPeriodiekTekenen,vMachtsverband,vWortelverband,vOmgekeerd,vTrap,vInklemmen,vKiesFormule,vAsVerdeling])()},
];
const startBeeld=()=>grafiek({v:{x0:0,x1:24,y0:0,y1:12,xnaam:'t',ynaam:'y'},f:[{f:golf('golf',8,6,4)}],hlijn:[{y:6,t:'evenwichtsstand'}],alt:'Periodieke grafiek'});

/* ---------- Vrij proberen ---------- */
let V=Object.assign({modus:'macht',n:3,a:1,p:0,q:0,soort:'golf',P:6,A:3,e:5},lees('vrij',{}));
function renderVrij(){
  const m=V.modus;
  $('#left').innerHTML=`<section class="card">${vrijKop('<p>Bij <i>Machtsfunctie</i> verander je n, a, p en q van y = a(x − p)ⁿ + q. Bij <i>Periodiek</i> kies je een vorm en verander je periode, amplitude en evenwichtsstand.</p>','Verander de getallen en kijk wat er met de grafiek gebeurt.')}
    <div class="pick"><h3>Kies wat je onderzoekt</h3><span class="seg" role="group" aria-label="Wat onderzoek je">${[['macht','Machtsfunctie'],['per','Periodiek']].map(([k,t])=>`<button type="button" data-modus="${k}" aria-pressed="${m===k}">${t}</button>`).join('')}</span></div>
    ${m==='macht'?schuif('n','n',1,6,1,V.n)+schuif('a','a',-3,3,.5,V.a)+schuif('p','p',-6,6,1,V.p)+schuif('q','q',-6,6,1,V.q)
      :`<div class="pick"><span class="seg" role="group" aria-label="Vorm">${[['golf','Golf'],['driehoek','Driehoek'],['zaag','Zaagtand'],['blok','Blok']].map(([k,t])=>`<button type="button" data-soort="${k}" aria-pressed="${V.soort===k}">${t}</button>`).join('')}</span></div>`+schuif('P','periode',1,12,1,V.P)+schuif('A','amplitude',0,6,.5,V.A)+schuif('e','evenwicht',0,10,.5,V.e)}
    <p class="formule" id="vform" aria-live="polite"></p><table class="telling"><tbody id="vtab"></tbody></table></section>`;
  $('#left').querySelectorAll('[data-modus]').forEach(b=>b.onclick=()=>{V.modus=b.dataset.modus;renderVrij();$(`[data-modus="${V.modus}"]`).focus();});
  $('#left').querySelectorAll('[data-soort]').forEach(b=>b.onclick=()=>{V.soort=b.dataset.soort;$('#left').querySelectorAll('[data-soort]').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.soort===V.soort)));vrijBeeld();});
  $('#left').querySelectorAll('input[type=range]').forEach(s=>s.oninput=()=>{V[s.id.slice(2)]=+s.value;$('#o_'+s.id.slice(2)).textContent=nl(+s.value);vrijBeeld();});
  vrijBeeld();
}
function vrijBeeld(){
  bewaar('vrij',V);const rw=(a,b)=>`<tr><td>${a}</td><td>${b}</td></tr>`;
  if(V.modus==='per'){const f=golf(V.soort,V.P,V.e,V.A);
    toon(grafiek({v:{x0:0,x1:30,y0:0,y1:18,xnaam:'t',ynaam:'y'},f:[{f}],hlijn:[{y:V.e,t:'evenwichtsstand'}],alt:'Periodieke grafiek'}));
    $('#vform').textContent=`periode ${V.P} · amplitude ${nl(V.A)} · evenwichtsstand ${nl(V.e)}`;
    $('#vtab').innerHTML=rw('hoogste punt',nl(V.e+V.A))+rw('laagste punt',nl(V.e-V.A))+rw('herhaalt zich na',`${V.P}`);
    caption('Periodiek verband','De evenwichtsstand ligt midden tussen hoogste en laagste punt.');return;}
  const {n,a,p,q}=V,f=x=>a*(x-p)**n+q,even=n%2===0,soort=n===1?'lijn':even?'top':'symmetriepunt';
  toon(grafiek({v:G.VAST,titel:macht(a,p,q,n).replace('x¹','x').replace('¹',''),f:[{f:x=>x**n,cls:'g-spook'},{f}],punten:a&&n>1?[{x:p,y:q,t:`${soort} ${pt(p,q)}`,cls:'top'}]:[],alt:'Machtsfunctie'}));
  $('#vform').textContent=n===1?'n = 1: een rechte lijn':`${even?'even':'oneven'} macht: ${soort} ${pt(p,q)}`;
  $('#vtab').innerHTML=rw('vorm',n===1?'lijn':even?(a>0?'dalvorm':'bergvorm'):'S-vorm')+rw('a',a>0?'positief':a<0?'negatief: omgeklapt':'0: horizontale lijn')+rw('verschoven',`${Math.abs(p)} naar ${p>=0?'rechts':'links'}, ${Math.abs(q)} ${q>=0?'omhoog':'omlaag'}`);
  caption(macht(a,p,q,Math.max(n,2)).replace(/[²³⁴⁵⁶]/,SUP[n]||''),'De stippellijn is y = xⁿ.');
}

/* ---------- Uitleg ---------- */
const WALKS=[
  {n:'Periodiek',s:[
    {id:'herhaling',t:'Herhaling',p:'Bij een <b>periodiek verband</b> herhaalt de grafiek zich steeds. Een stuk dat één keer helemaal voorkomt, heet een <b>periode</b>. De lengte daarvan is ook de periode: hier 8.',sc:()=>grafiek({v:{x0:0,x1:24,y0:0,y1:12,xnaam:'t',ynaam:'y'},f:[{f:golf('golf',8,6,4)}],vlijn:[{x:2},{x:10,t:'periode 8'}]})},
    {id:'evenwicht',t:'Evenwichtsstand en amplitude',p:'Hoogste punt 10, laagste punt 2. De <b>evenwichtsstand</b> ligt midden: (10 + 2) : 2 = 6. De <b>amplitude</b> is de afstand van de evenwichtsstand tot het hoogste punt: 10 − 6 = 4.',sc:()=>startBeeld()},
    {id:'vooruit',t:'Ver vooruit',p:'Periode 8. Wat is y bij t = 50? 50 = 6 × 8 + 2. Dus y(50) = y(2): lees af bij t = 2.',sc:()=>grafiek({v:{x0:0,x1:24,y0:0,y1:12,xnaam:'t',ynaam:'y'},f:[{f:golf('golf',8,6,4)}],punten:[{x:2,y:10,t:'t = 2'}]})},
    {id:'golf-tekenen',t:'Grafiek tekenen',p:'Evenwichtsstand 6, amplitude 4, periode 8, start op de evenwichtsstand omhoog. Verdeel de periode in <b>vier gelijke stukken</b> van 2. Top bij t = 2 (y = 10), evenwichtsstand bij t = 4, dal bij t = 6 (y = 2), en bij t = 8 weer de evenwichtsstand. Teken een vloeiende golf door deze punten.',sc:()=>grafiek({v:{x0:0,x1:16,y0:0,y1:12,xnaam:'t',ynaam:'y'},f:[{f:golf('golf',8,6,4)}],hlijn:[{y:6,t:'evenwichtsstand 6'}],punten:[{x:0,y:6},{x:2,y:10,t:'top'},{x:4,y:6},{x:6,y:2,t:'dal'},{x:8,y:6}],alt:'Golf met top bij t = 2 en dal bij t = 6'})}]},
  {n:'Machtsfuncties',s:[
    {id:'even-macht',t:'Even macht',p:'y = x², y = x⁴, y = x⁶: een <b>dalvorm</b>, met een top in (0, 0). Hoe hoger de macht, hoe platter bij 0 en hoe steiler daarbuiten.',sc:()=>grafiek({v:{x0:-3,x1:3,y0:-2,y1:8},f:[{f:x=>x*x,cls:'g-spook'},{f:x=>x**4}],punten:[{x:0,y:0,t:'top (0, 0)',cls:'top'}]})},
    {id:'oneven-macht',t:'Oneven macht',p:'y = x³, y = x⁵: een <b>S-vorm</b>. De grafiek is puntsymmetrisch in (0, 0): dat heet het <b>symmetriepunt</b>.',sc:()=>grafiek({v:{x0:-3,x1:3,y0:-8,y1:8},f:[{f:x=>x**3}],punten:[{x:0,y:0,t:'symmetriepunt (0, 0)',cls:'top'}]})},
    {id:'verschuiven',t:'Verschuiven',p:'y = 2(x − 3)⁴ + 1 is y = 2x⁴, 3 naar rechts en 1 omhoog. De top is <b>(3, 1)</b>. Bij een oneven macht is (p, q) het symmetriepunt.',sc:()=>grafiek({v:G.VAST,titel:'y = 2(x − 3)⁴ + 1',f:[{f:x=>2*x**4,cls:'g-spook'},{f:x=>2*(x-3)**4+1}],punten:[{x:3,y:1,t:'top (3, 1)',cls:'top'}]})}]},
  {n:'xⁿ = c',s:[
    {id:'xn-even',t:'Even macht',p:'x⁴ = 81. Zowel 3⁴ als (−3)⁴ is 81. Dus <b>x = 3 of x = −3</b>. En x⁴ = −16 heeft <b>geen</b> oplossing.',sc:()=>grafiek({v:{x0:-4,x1:4,y0:-20,y1:100},f:[{f:x=>x**4},{f:()=>81,cls:'g-f2'}],punten:[{x:3,y:81,t:'x = 3'},{x:-3,y:81,t:'x = −3'}]})},
    {id:'xn-oneven',t:'Oneven macht',p:'x³ = −64 heeft precies één oplossing: <b>x = −4</b>. Bij een oneven macht kan c ook negatief zijn.',sc:()=>grafiek({v:{x0:-5,x1:5,y0:-80,y1:80},f:[{f:x=>x**3},{f:()=>-64,cls:'g-f2'}],punten:[{x:-4,y:-64,t:'x = −4'}]})},
    {id:'vrijmaken',t:'Eerst vrijmaken',p:'2x⁵ + 3 = 67. Eerst x⁵ vrijmaken: 2x⁵ = 64, x⁵ = 32. Dan x = 32^(1/5) = <b>2</b>.',sc:()=>leegBeeld({x0:-3,x1:3,y0:-40,y1:40},'2x⁵ + 3 = 67')}]},
  {n:'Veelgemaakte fouten',s:[
    {id:'fout-periode',t:"Periode aflezen",p:"De periode is de tijd van <b>top tot top</b>. Van top tot dal is maar een halve periode.",sc:()=>foutBeeld("top bij 2, dal bij 6\nperiode = 4","top bij 2, volgende top bij 10\nperiode = 8")},
    {id:'fout-amplitude',t:"Amplitude",p:"Hoogste waarde 10, laagste 2. De amplitude is de afstand van de evenwichtsstand tot de top: (10 − 2) : 2 = <b>4</b>.",sc:()=>foutBeeld("amplitude = 10 − 2 = 8","amplitude = (10 − 2) : 2 = 4")},
    {id:'fout-macht',t:"Macht eerst",p:"y = 2x³ bij x = 3. Eerst de macht, dan keer 2: 2 · 27 = <b>54</b>.",sc:()=>foutBeeld("2x³ = (2 · 3)³ = 216","2x³ = 2 · 3³ = 2 · 27 = 54")}]},
];
WALKS.push({n:'Formules in een context',s:[
    {id:'machtsverband',t:'Machtsverband',p:'In G = 0,02L³ staat een macht bij de variabele L. Dat is een <b>machtsverband</b>. Maak een tabel, zet de punten in een assenstelsel en teken een <b>vloeiende kromme</b> erdoorheen.',sc:()=>grafiek({v:{x0:0,x1:25,y0:0,y1:350,xnaam:'L (cm)',ynaam:'G (gram)'},f:[{f:L=>0.02*L**3,van:0}],punten:[0,5,10,15,20,25].map(L=>({x:L,y:0.02*L**3}))})},
    {id:'wortelverband',t:'Wortelverband',p:'In k = 3,6√h staat h onder het wortelteken: een <b>wortelverband</b>. Ook dat is een vloeiende kromme. Hij begint in (0, 0) en stijgt steeds langzamer. Een negatieve h kan niet: de wortel van een negatief getal bestaat niet.',sc:()=>grafiek({v:{x0:0,x1:25,y0:0,y1:20,xnaam:'h (m)',ynaam:'k (km)'},f:[{f:h=>3.6*Math.sqrt(h),van:0}],punten:[0,1,4,9,16,25].map(h=>({x:h,y:3.6*Math.sqrt(h)}))})},
    {id:'wortel-oplossen',t:'Wortelvergelijking oplossen',p:'Bij welke h is k = 18? Los 3,6√h = 18 op. Deel eerst door 3,6: √h = 5. Het omgekeerde van een wortel is het <b>kwadraat</b>: h = 5² = <b>25</b>. Lukt dat niet, of hoeft het niet precies? Dan kun je inklemmen.',sc:()=>grafiek({v:{x0:0,x1:30,y0:0,y1:24,xnaam:'h (m)',ynaam:'k (km)'},f:[{f:h=>3.6*Math.sqrt(h),van:0}],hlijn:[{y:18,t:'k = 18'}],punten:[{x:25,y:18,t:'h = 25',cls:'top'}]})},
    {id:'inklemmen',t:'Inklemmen',p:'Bij welke h is k voor het eerst meer dan 12? Probeer: h = 11,1 geeft 11,99 (te weinig), h = 11,2 geeft 12,05 (meer dan 12). Dus bij <b>h = 11,2</b>.',sc:()=>grafiek({v:{x0:0,x1:25,y0:0,y1:20,xnaam:'h (m)',ynaam:'k (km)'},f:[{f:h=>3.6*Math.sqrt(h),van:0}],hlijn:[{y:12,t:'k = 12'}],punten:[{x:11.2,y:3.6*Math.sqrt(11.2),t:'h = 11,2',cls:'top'}]})},
    {id:'omgekeerd',t:'Omgekeerd evenredig',p:'Terras van 24 m²: diepte × breedte = 24. Twee keer zo diep is twee keer zo smal. De formule is b = 24 : d. De grafiek is een <b>hyperbool</b>. d = 0 kan niet: delen door 0 bestaat niet.',sc:()=>grafiek({v:{x0:0,x1:12,y0:0,y1:16,xnaam:'d (m)',ynaam:'b (m)'},f:[{f:d=>24/d,van:1.5}],punten:[2,3,4,6,8,12].map(d=>({x:d,y:24/d}))})},
    {id:'trapgrafiek',t:'Trapgrafiek',p:'Parkeren: € 2 voor het eerste uur, € 1,50 per volgend begonnen uur. Bij 2,5 uur betaal je 3 uur: € 5. Precies op een grens kies je de <b>lage</b> trede: daar staat het dichte rondje.',sc:()=>grafiek({v:{x0:0,x1:5,y0:0,y1:10,xnaam:'tijd (uur)',ynaam:'prijs (€)'},segment:[0,1,2,3,4].map(u=>({x1:u,y1:2+1.5*u,x2:u+1,y2:2+1.5*u})),punten:[0,1,2,3,4].flatMap(u=>[{x:u,y:2+1.5*u,open:true},{x:u+1,y:2+1.5*u}])})}]});
const LAB={id:'verbandenlab',uitlegNiv:{havo:['even-macht','oneven-macht','verschuiven','xn-even','xn-oneven','vrijmaken']},NIVEAUS:[['vmbo','vmbo'],['havo','havo'],['vwo','vwo']],titel:'Periodieke functies en machten',LEVELS,startBeeld,startCap:'Allerlei verbanden',WALKS,HULP,renderVrij,
  leerpadNoot:'Lineaire en exponentiële groei oefen je bij <a href="groeilab.html">Groei</a>, parabolen bij <a href="parabolenlab.html">Parabolen</a>.',
  uitlegInfo:['Wat is een verband?','Een verband beschrijft hoe twee grootheden van elkaar afhangen, bijvoorbeeld met een formule, een tabel of een grafiek.'],
  doelen:['Je kunt bij een periodiek verband de periode, de evenwichtsstand en de amplitude bepalen.','Je kunt met de periode ver vooruit rekenen.','Je kunt de grafiek van een machtsfunctie herkennen.','Je kunt de top of het symmetriepunt van y = a(x − p)ⁿ + q geven.','Je kunt vergelijkingen van de vorm xⁿ = c oplossen.','vmbo-TL: je kunt bij een machts- en wortelformule een tabel en grafiek maken en met inklemmen een waarde vinden.','havo: je kunt bij een wortelformule een tabel maken en de vergelijking oplossen door te kwadrateren.','Je kunt een omgekeerd evenredig verband herkennen en gebruiken.','vmbo-TL: je kunt een stippengrafiek en een trapgrafiek aflezen.'],
  opRij:`<table><thead><tr><th></th><th>n even</th><th>n oneven</th></tr></thead><tbody>
    <tr><td>vorm van y = axⁿ</td><td>dal (a &gt; 0) of berg (a &lt; 0)</td><td>S-vorm</td></tr>
    <tr><td>bijzonder punt van a(x − p)ⁿ + q</td><td>top (p, q)</td><td>symmetriepunt (p, q)</td></tr>
    <tr><td>xⁿ = c</td><td>c &gt; 0: twee oplossingen · c &lt; 0: geen</td><td>altijd één oplossing</td></tr></tbody></table>
    <p class="hand">Periodiek: evenwichtsstand = (hoogste + laagste) : 2 · amplitude = hoogste − evenwichtsstand.</p>
    <p class="hand">Wortelverband: maak de wortel vrij en kwadrateer. 3,6√h = 18 → √h = 5 → h = 25.</p>`};
