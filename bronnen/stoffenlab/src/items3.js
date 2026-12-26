/* ============================================================
   HAVO/VWO: REK, SPANNING, ELASTICITEITSMODULUS
   ============================================================ */
const G=9.81, Rgas=8.31, NA=6.02e23;
/* Elasticiteitsmodulus in Pa, gelijk aan Binas 7e, tabel 8 (10⁹ Pa: lood 15, aluminium 71, koper 124, ijzer 220, wolfraam 360). */
const EMOD={lood:1.5e10,aluminium:7.1e10,koper:1.24e11,ijzer:2.2e11,wolfraam:3.6e11};
/* Aantal cijfers om een E-modulus te tonen zoals in Binas: 1,24·10¹¹ krijgt er drie, de rest twee. */
const eSig=v=>+v.toPrecision(2)===v?2:3;
const TREK={koper:2.1e8,messing:4.9e8,staal:5.0e8,aluminium:9.0e7};
/* Treksterkte (Pa) bij de metalen van de E-modulustabel. Koper en aluminium gelijk aan TREK en Vrij proberen;
   lood, ijzer en wolfraam zijn voorzichtige richtwaarden (zacht/gegloeid materiaal). Alleen om de E-modulusvragen
   fysisch kloppend te houden: de draad mag niet breken en moet ruim in het elastische gebied blijven. */
const TREK_E={lood:1.5e7,aluminium:9.0e7,koper:2.1e8,ijzer:2.1e8,wolfraam:1.0e9};
const EMOD_VEILIG=.5;   // σ blijft onder de helft van de treksterkte
/* Alle combinaties (lengte, dikte, massa) voor een E-modulusvraag over dit metaal waarbij de draad heel blijft
   (σ ≤ 0,5 · treksterkte) en de uitrekking nog goed te meten is (Δℓ tussen 0,5 en 30 mm). */
function emodCombis(met,soort){
  const E=EMOD[met], uit=[];
  const L=soort==='wie'?[2.00,3.00,4.00,5.00]:[2.0,4.0,5.0], D=soort==='wie'?[1.00,2.00,3.00,4.00]:[1.0,2.0,3.0,5.0], M=[2.0,5.0,10,20,50,80,113];
  for(const l0 of L) for(const d of D) for(const m of M){
    const A=Math.PI*(d/2000)**2, s=m*G/A, dl=s/E*l0*1000;
    if(s<=EMOD_VEILIG*TREK_E[met]&&dl>=.5&&dl<=30) uit.push({l0,d,m,s,dl});
  }
  return uit;
}
const eTable=()=>`<table class="ctab"><thead><tr><th>metaal</th><th>E (Pa)</th></tr></thead><tbody>${Object.entries(EMOD).map(([k,v])=>`<tr><td>${k}</td><td class="num2">${sciHTML(v,eSig(v))}</td></tr>`).join('')}</tbody></table><p class="small" style="margin:4px 0 0">Waarden uit Binas (tabel 8: metalen).</p>`;
const sciF=(id,pre,want,unit,o={})=>Object.assign({id,pre,want,unit,rel:.02,w:'9em',show:sci(want,3)},o);
const pctF=(id,want,o={})=>Object.assign({id,want,unit:'%',tol:Math.max(.051,want*.01),msg:x=>near(x,want/100,want/100*.02)?'Je antwoord is een decimaal getal. Gevraagd is in %: doe × 100%.':null},o);
const sciTip='Tip: typ grote getallen als 2,5e6 of 2,5·10^6.';

GEN.rek=(sup,niv)=>{
  const v=pick(['eps','dl','bungee','eps']);
  if(v==='eps'){ const sc=pick([{w:'Een elastiekje',l0:pick([6,8,10]),u:'cm',f:[.3,.8]},{w:'Een rubberen koord',l0:pick([40,50,60]),u:'cm',f:[.2,.6]},{w:'Een nylon vislijn',l0:pick([2.0,2.5,3.0]),u:'m',f:[.04,.12]}]);
    const l=+(sc.l0*(1+rnd(sc.f[0],sc.f[1]))).toFixed(sc.u==='m'?2:1), dl=+(l-sc.l0).toFixed(2), eps=dl/sc.l0*100;
    const steps=[]; if(sup!=='none') steps.push(nf('Hoeveel is de verlenging Δℓ?',[{id:'d',pre:'Δℓ =',want:dl,tol:.011,unit:sc.u,aria:'verlenging'}],{hint:'Δℓ = lengte met kracht − lengte zonder kracht',why:`Δℓ = ${nl(l)} − ${nl(sc.l0)} = ${nl(dl)} ${sc.u}`}));
    steps.push(nf('Bereken de relatieve rek in %',[pctF('e',eps,{aria:'rek'})],{hint:'ε = Δℓ / ℓ₀ (× 100%)',why:`ε = ${nl(dl)} / ${nl(sc.l0)} = ${nl(dl/sc.l0,3)} = ${nl(eps,1)}%`}));
    return {key:'e'+sc.w+l,label:`Rek van ${sc.w.toLowerCase().replace(/^een /,'')}`,prompt:`<div class="ask">${sc.w} van ${nl(sc.l0)} ${sc.u} wordt uitgerekt tot ${nl(l)} ${sc.u}.</div><div class="big">relatieve rek ε?</div>`,steps,
      view:Q=>vSVG(wireSVG({l0:nl(sc.l0)+' '+sc.u,dl:Q.si>0||Q.done?nl(dl)+' '+sc.u:'?',m:'F',stretch:Math.min(.6,dl/sc.l0)}),cap('ε = Δℓ / ℓ₀'))}; }
  if(v==='dl'){ const l0=pick([12.0,15.0,20.0,25.0,8.0]), e=pick([2,5,8,10,12]), dl=l0*e/100;
    const steps=[nf('Hoeveel meter rekt de kabel maximaal uit?',[{id:'d',pre:'Δℓ =',want:dl,rel:.01,unit:'m',aria:'verlenging',msg:x=>near(x,l0*e,.1)?`Gebruik ε = ${e}% = ${nl(e/100)}.`:null}],{hint:`ε = Δℓ / ℓ₀, dus Δℓ = ε · ℓ₀ met ε = ${e}% = ${nl(e/100)}`,why:`Δℓ = ${nl(e/100)} · ${nl(l0)} = ${nl(dl)} m`}),
      nf('Hoe lang is de kabel dan maximaal?',[{id:'L',want:l0+dl,rel:.005,unit:'m',aria:'lengte'}],{hint:'Lengte = ℓ₀ + Δℓ',why:`${nl(l0)} + ${nl(dl)} = ${nl(l0+dl)} m`})];
    return {key:'d'+l0+e,label:`Maximale lengte kabel`,prompt:`<div class="ask">Een kabel van ${nl(l0,1)} m breekt bij een rek van ${e}%.</div><div class="big">Hoe lang kan de kabel maximaal worden?</div>`,steps,
      view:Q=>vSVG(wireSVG({l0:nl(l0,1)+' m',dl:Q.done?nl(dl)+' m':'?',m:'',stretch:e/100*2}),cap('Δℓ = ε · ℓ₀'))}; }
  const e=pick([200,250,300,400]), h=pick([100,120,150,200]), l0=h/(1+e/100);
  return {key:'b'+e+h,label:`Bungeetouw (${e}%)`,prompt:`<div class="ask">Een bungeetouw heeft een maximale rek van ${e}%. De sprong is ${h} m diep.</div><div class="big">Hoe lang mag het touw maximaal zijn?</div>`,
    steps:[...(sup!=='none'?[ch('Welke vergelijking klopt?',[{v:`${h} = ℓ₀ + ${nl(e/100)} · ℓ₀`},{v:`${h} = ${nl(e/100)} · ℓ₀`},{v:`ℓ₀ = ${nl(e/100)} · ${h}`}],`${h} = ℓ₀ + ${nl(e/100)} · ℓ₀`,{hint:`De totale lengte is ℓ₀ + Δℓ, met Δℓ = ε · ℓ₀ = ${nl(e/100)} · ℓ₀.`,why:`${h} = ℓ₀ + ${nl(e/100)}ℓ₀ = ${nl(1+e/100)} · ℓ₀`})]:[]),
      nf('Bereken ℓ₀',[{id:'l',pre:'ℓ₀ =',want:l0,rel:.01,unit:'m',aria:'lengte',msg:x=>near(x,h/(e/100),1)?`Vergeet niet dat de totale lengte ℓ₀ + Δℓ is.`:null}],{why:`ℓ₀ = ${h} / ${nl(1+e/100)} = ${nl(l0,1)} m`})],
    view:()=>vSVG(wireSVG({l0:'ℓ₀',dl:`= ${nl(e/100)} ℓ₀`,m:'',stretch:.7}),cap(`ε = ${e}% = ${nl(e/100)}`))};
};
GEN.spa=(sup,niv)=>{
  const v=pick(['sig','sig','mmax','dmin']);
  const met=pick(Object.keys(TREK)), d=pick([0.50,1.0,1.5,2.0,2.5,3.0,5.0]), r=d/2000, A=Math.PI*r*r;
  const stA=nf('Bereken de doorsnede A',[sciF('A','A =',A,'m²',{aria:'oppervlak',msg:x=>nearRel(x,Math.PI*(d/1000)**2,.03)?'Je hebt de diameter gebruikt. Neem de straal: r = ½d.':nearRel(x,Math.PI*(d/2)**2,.03)?'Reken eerst om naar meter: 1 mm = 0,001 m.':null})],{hint:`A = π · r², r = ½d = ${nl(d/2)} mm = ${sci(r,3)} m. ${sciTip}`,why:`A = π · (${sci(r,3)})² = ${sci(A,3)} m²`});
  if(v==='sig'){ const m=pick([5,10,20,50,80,120]), F=m*G, s=F/A;
    const steps=[]; if(sup!=='none') steps.push(nf('Bereken de kracht F',[{id:'F',pre:'F =',want:F,rel:.01,unit:'N',aria:'kracht',msg:x=>near(x,m,.1)?'Massa is geen kracht: F = m · g.':null}],{hint:'F = m · g, met g = 9,81 N/kg',why:`F = ${m} · 9,81 = ${nl(F,1)} N`}),stA);
    steps.push(nf('Bereken de mechanische spanning σ',[sciF('s','σ =',s,'Pa',{aria:'spanning'})],{hint:`σ = F / A. ${sciTip}`,why:`σ = ${nl(F,1)} / ${sci(A,3)} = ${sci(s,2)} Pa`}));
    return {key:'s'+m+d,label:`Spanning in draad (${d} mm, ${m} kg)`,prompt:`<div class="ask">Aan een draad met een diameter van ${nl(d)} mm hangt een massa van ${m} kg.</div><div class="big">mechanische spanning σ?</div>`,steps,
      view:()=>vSVG(wireSVG({l0:null,dl:null,m:m+' kg',stretch:.05}),cap('σ = F / A, met A = π r²'))}; }
  if(v==='mmax'){ const s=TREK[met], F=s*A, m=F/G;
    const steps=[]; if(sup!=='none') steps.push(stA,nf('Bereken de maximale kracht',[sciF('F','F =',F,'N',{aria:'kracht'})],{hint:'F = σ · A',why:`F = ${sci(s,2)} · ${sci(A,3)} = ${sci(F,3)} N`}));
    steps.push(nf('Bereken de maximale massa',[{id:'m',pre:'m =',want:m,rel:.02,unit:'kg',w:'8em',aria:'massa',msg:x=>nearRel(x,F,.02)?'Dat is de kracht in N. Deel door g = 9,81 N/kg.':null}],{hint:'m = F / g',why:`m = ${sci(F,3)} / 9,81 = ${sci(m,2)} kg`}));
    return {key:'m'+met+d,label:`Maximale massa aan ${met}draad`,prompt:`<div class="ask">De treksterkte van ${met} is ${sciHTML(s)} Pa. De draad heeft een diameter van ${nl(d)} mm.</div><div class="big">Hoeveel kg kun je er maximaal aan hangen?</div>`,steps,
      view:()=>vSVG(wireSVG({l0:null,dl:null,m:'? kg',stretch:.08}),cap('Treksterkte = de maximale spanning voordat het materiaal breekt.'))}; }
  const m=pick([50,100,160,250,400]), s=TREK[met], F=m*G, Amin=F/s, rmin=Math.sqrt(Amin/Math.PI), dmin=2*rmin;
  const steps=[]; if(sup!=='none') steps.push(nf('Bereken de kracht en de minimale doorsnede',[{id:'F',pre:'F =',want:F,rel:.01,unit:'N',aria:'kracht'},sciF('A','A =',Amin,'m²',{aria:'doorsnede'})],{hint:'F = m · g en A = F / σ',why:`F = ${nl(F,0)} N, A = ${nl(F,0)} / ${sci(s,2)} = ${sci(Amin,2)} m²`}));
  steps.push(nf('Hoe dik moet de kabel minimaal zijn?',[{id:'d',pre:'d =',want:dmin*1000,rel:.03,unit:'mm',aria:'diameter',msg:x=>nearRel(x,rmin*1000,.03)?'Dat is de straal. d = 2r.':nearRel(x,dmin,.03)?'Dat is in meter; gevraagd in mm.':null}],{hint:'A = π r², dus r = √(A / π), en d = 2r',why:`r = √(${sci(Amin,2)} / π) = ${sci(rmin,2)} m, d = ${nl(dmin*1000,1)} mm`}));
  return {key:'dm'+met+m,label:`Minimale dikte kabel (${met})`,prompt:`<div class="ask">Je wilt ${m} kg ophangen aan een kabel van ${met} (treksterkte ${sciHTML(s)} Pa).</div><div class="big">Hoe dik moet de kabel minimaal zijn?</div>`,steps,
    view:()=>vSVG(wireSVG({l0:null,dl:null,m:m+' kg',stretch:.05}),cap('σ = F / A en A = π r²'))};
};
GEN.emod=(sup,niv)=>{
  const v=pick(['wie','wie','dl']);
  const met=pick(Object.keys(EMOD)), E=EMOD[met];
  if(v==='wie'){ const {l0,d,m}=pick(emodCombis(met,'wie')), F=m*G, A=Math.PI*(d/2000)**2, s=F/A, eps=s/E, dl=eps*l0;
    const dlmm=+(dl*1000).toPrecision(3), eps2=dlmm/1000/l0, E2=s/eps2;
    const steps=[]; if(sup!=='none') steps.push(nf('Bereken de spanning σ',[sciF('s','σ =',s,'Pa',{aria:'spanning'})],{hint:`F = m · g, A = π r², σ = F / A. ${sciTip}`,why:`F = ${nl(F,1)} N, A = ${sci(A,3)} m², σ = ${sci(s,3)} Pa`}),
      nf('Bereken de rek ε',[sciF('e','ε =',eps2,'',{aria:'rek'})],{hint:'ε = Δℓ / ℓ₀ (Δℓ in meter!)',why:`ε = ${nl(dlmm/1000,6)} / ${nl(l0)} = ${sci(eps2,3)}`}));
    steps.push(nf('Bereken de elasticiteitsmodulus E',[sciF('E','E =',E2,'Pa',{rel:.03,aria:'E'})],{hint:'E = σ / ε',why:`E = ${sci(s,3)} / ${sci(eps2,3)} = ${sci(E2,2)} Pa`}));
    steps.push(ch('Van welk metaal is de draad?',Object.keys(EMOD).map(x=>({v:x})),met,{hint:'Zoek E op in de tabel.',why:`${met}: E = ${sci(E,eSig(E))} Pa.`}));
    return {key:'w'+met+l0+d+m,label:`Welk metaal (E): ${met}`,prompt:`<div class="ask">Een draad van ${nl(l0,2)} m met een dikte van ${nl(d,2)} mm rekt ${nl(dlmm)} mm uit als je er ${m} kg aan hangt.</div><div class="big">Van welk metaal is de draad?</div>`,steps,table:{t:'Tabel: elasticiteitsmodulus',h:eTable()},
      view:()=>vSVG(wireSVG({l0:nl(l0,2)+' m',dl:nl(dlmm)+' mm',m:m+' kg',stretch:.15}),cap('E = σ / ε'))}; }
  const {l0,d,m}=pick(emodCombis(met,'dl')), F=m*G, A=Math.PI*(d/2000)**2, s=F/A, eps=s/E, dl=eps*l0;
  const steps=[]; if(sup!=='none') steps.push(nf('Bereken σ',[sciF('s','σ =',s,'Pa',{aria:'spanning'})],{hint:`σ = F / A met F = m · g en A = π r². ${sciTip}`,why:`σ = ${nl(F,1)} / ${sci(A,3)} = ${sci(s,3)} Pa`}),nf('Bereken ε',[sciF('e','ε =',eps,'',{aria:'rek'})],{hint:`ε = σ / E, E(${met}) = ${sci(E,eSig(E))} Pa`,why:`ε = ${sci(s,3)} / ${sci(E,eSig(E))} = ${sci(eps,3)}`}));
  steps.push(nf('Hoeveel rekt de draad uit?',[sciF('d','Δℓ =',dl*1000,'mm',{rel:.05,aria:'verlenging',show:nl(+(dl*1000).toPrecision(2)),msg:x=>nearRel(x,dl,.03)?'Dat is in meter; gevraagd in mm.':null})],{hint:'Δℓ = ε · ℓ₀',why:`Δℓ = ${sci(eps,3)} · ${nl(l0)} = ${sci(dl,2)} m = ${nl(+(dl*1000).toPrecision(2))} mm`}));
  return {key:'d'+met+l0+d+m,label:`Uitrekken ${met}draad`,prompt:`<div class="ask">Een ${met}draad van ${nl(l0,1)} m met een diameter van ${nl(d,1)} mm. Je hangt er ${nl(m)} kg aan.</div><div class="big">Hoeveel mm rekt de draad uit?</div>`,steps,table:{t:'Tabel: elasticiteitsmodulus',h:eTable()},
    view:()=>vSVG(wireSVG({l0:nl(l0,1)+' m',dl:'?',m:nl(m)+' kg',stretch:.1}),cap('ε = σ / E en Δℓ = ε · ℓ₀'))};
};

/* ============================================================
   HAVO/VWO: GASWETTEN
   ============================================================ */
const Kf=(id,pre,t)=>({id,pre,want:t+273.15,tol:.21,unit:'K',aria:'temperatuur in kelvin',show:nl(t+273),msg:x=>near(x,t,.01)?'In kelvin: T = t + 273.':null});
GEN.gas=(sup,niv)=>{
  const v=pick(['K','pT','pT','pV','pn']);
  if(v==='K'){ const t=pick([-196,-40,0,20,37,100,300]); const toK=Math.random()<.6;
    if(toK) return {key:'k'+t,label:`${t} °C in kelvin`,prompt:`<div class="ask">Reken om naar kelvin</div><div class="big">${t} °C</div>`,steps:[nf('Absolute temperatuur',[Kf('T','T =',t)],{hint:'T (K) = t (°C) + 273',why:`T = ${t} + 273 = ${t+273} K`})],view:()=>({html:'<div class="bigq">°C → K</div>',cap:cap('0 K = −273 °C: het absolute nulpunt. Kelvin is nooit negatief.')})};
    const T=t+273; return {key:'c'+t,label:`${T} K in °C`,prompt:`<div class="ask">Reken om naar graden Celsius</div><div class="big">${T} K</div>`,steps:[nf('Temperatuur in °C',[{id:'t',want:t,tol:.21,unit:'°C',aria:'temperatuur'}],{hint:'t (°C) = T (K) − 273',why:`${T} − 273 = ${t} °C`})],view:()=>({html:'<div class="bigq">K → °C</div>',cap:cap('0 K = −273 °C')})}; }
  if(v==='pT'){ const tb=pick([15,20,25]), te=pick([100,200,300,-20]), pb=pick([1.0,2.0,2.5,3.0])*1e5, Tb=tb+273.15, Te=te+273.15, pe=pb*Te/Tb;
    const steps=[]; if(sup!=='none') steps.push(nf('Reken de temperaturen om naar kelvin',[Kf('b','T<sub>b</sub> =',tb),Kf('e','T<sub>e</sub> =',te)],{hint:'T = t + 273',why:`T_b = ${tb+273} K, T_e = ${te+273} K`}));
    steps.push(nf('Bereken de druk aan het eind',[sciF('p','p<sub>e</sub> =',pe,'Pa',{aria:'druk',msg:x=>nearRel(x,pb*te/tb,.02)?'Reken met kelvin, niet met °C!':null})],{hint:`V en n blijven gelijk: p / T = constant, dus p_e = p_b · T_e / T_b. ${sciTip}`,why:`p_e = ${sci(pb,2)} · ${nl(Te,2)} / ${nl(Tb,2)} = ${sci(pe,2)} Pa`}));
    return {key:'pt'+tb+te+pb,label:'p / T = constant',prompt:`<div class="ask">Een gesloten gasfles ${te>tb?'wordt verwarmd':'koelt af'} van ${tb} °C naar ${te} °C. De druk was ${sciHTML(pb)} Pa.</div><div class="big">druk aan het eind?</div>`,steps,
      view:Q=>({html:'<canvas class="gcan"></canvas>',cap:cap('V = constant en n = constant → p / T = constant'),after:el=>{ const g=new GasBox(el.querySelector('canvas'),{T:Tb,fixedV:true,pLabel:sci(pb,2)+' Pa'}); if(Q.done) window.OefenlabAnimatie.timeout(()=>g.set({T:Te,pLabel:sci(pe,2)+' Pa'}),500); }})}; }
  if(v==='pV'){ const Vb=pick([2.0,5.0,8.0])*1e2, pb=pick([1.0,1.2]), pe=pick([0.45,0.6,0.8,2.0,2.5]), Ve=pb*Vb/pe;
    return {key:'pv'+Vb+pb+pe,label:'p · V = constant',prompt:`<div class="ask">Een ballon met ${sciHTML(Vb)} cm³ lucht ${pe<pb?'staat onder een stolp':'ligt in een drukvat'}. De druk gaat van ${nl(pb)} atm naar ${nl(pe)} atm. De temperatuur blijft gelijk.</div><div class="big">volume aan het eind?</div>`,
      steps:[...(sup==='full'?[ch('Wat blijft constant?',[{v:'p · V'},{v:'p / V'},{v:'V / p'}],'p · V',{why:'Bij gelijke T en n is p · V constant: halveer je de druk, dan verdubbelt het volume.'})]:[]),
        nf('Bereken het volume',[{id:'V',pre:'V<sub>e</sub> =',want:Ve,rel:.02,unit:'cm³',w:'8em',aria:'volume',msg:x=>nearRel(x,Vb*pe/pb,.02)?'Andersom: bij een lagere druk wordt het volume groter.':null}],{hint:'p_b · V_b = p_e · V_e. De eenheid van p maakt niet uit, als hij maar aan beide kanten hetzelfde is.',why:`V_e = ${nl(pb)} · ${nl(Vb)} / ${nl(pe)} = ${sci(Ve,2)} cm³`})],
      view:Q=>({html:'<canvas class="gcan"></canvas>',cap:cap('T en n constant → p · V = constant'),after:el=>{ const g=new GasBox(el.querySelector('canvas'),{V:Math.min(1,.5*Vb/Math.max(Vb,Ve)*2),pLabel:nl(pb)+' atm'}); if(Q.done) window.OefenlabAnimatie.timeout(()=>g.set({V:Math.min(1,Ve/Math.max(Vb,Ve)),pLabel:nl(pe)+' atm'}),500); }})}; }
  const nb=pick([0.20,0.40,0.50]), ne=pick([1.0,1.2,1.5]), pb=1.0e5, pe=pb*ne/nb;
  return {key:'pn'+nb+ne,label:'p / n = constant',prompt:`<div class="ask">In een autoband zit ${nl(nb)} mol lucht bij ${sciHTML(pb)} Pa. Je pompt bij tot ${nl(ne)} mol. Volume en temperatuur blijven gelijk.</div><div class="big">druk aan het eind?</div>`,
    steps:[nf('Bereken de druk',[sciF('p','p<sub>e</sub> =',pe,'Pa',{aria:'druk'})],{hint:`p / n = constant, dus p_e = p_b · n_e / n_b. ${sciTip}`,why:`p_e = ${sci(pb,2)} · ${nl(ne)} / ${nl(nb)} = ${sci(pe,2)} Pa`})],
    view:Q=>({html:'<canvas class="gcan"></canvas>',cap:cap('V en T constant → p / n = constant'),after:el=>{ const g=new GasBox(el.querySelector('canvas'),{n:20,fixedV:true,pLabel:sci(pb,2)+' Pa'}); if(Q.done) window.OefenlabAnimatie.timeout(()=>g.set({n:20*ne/nb,pLabel:sci(pe,2)+' Pa'}),500); }})};
};
GEN.pv=(sup,niv)=>{
  const v=pick(['n','n','p','V','R']);
  const conv=(fs,why)=>sup!=='none'?[nf('Zet de gegevens in SI-eenheden',fs,{hint:`p in Pa (1 atm = 1,013·10⁵ Pa), V in m³ (1 L = 10⁻³ m³), T in K. ${sciTip}`,why})]:[];
  if(v==='n'){ const atm=pick([1.2,1.45,2.0,3.5]), VmL=pick([300,450,500,1000]), t=pick([15,20,25]); const p=atm*1.013e5, V=VmL*1e-6, T=t+273.15, n=p*V/(Rgas*T), N=n*NA;
    return {key:'n'+atm+VmL+t,label:'pV = nRT: hoeveelheid gas',prompt:`<div class="ask">In een gasfles van ${VmL} mL zit butaan bij ${nl(atm)} atm en ${t} °C.</div><div class="big">Hoeveel mol en hoeveel deeltjes?</div>`,
      steps:[...conv([sciF('p','p =',p,'Pa',{aria:'druk'}),sciF('V','V =',V,'m³',{aria:'volume'}),Kf('T','T =',t)],`p = ${sci(p,3)} Pa, V = ${sci(V,2)} m³, T = ${t+273} K`),
        nf('Bereken n',[sciF('n','n =',n,'mol',{aria:'mol'})],{hint:'n = p · V / (R · T), R = 8,31 J mol⁻¹ K⁻¹',why:`n = ${sci(p,3)} · ${sci(V,2)} / (8,31 · ${nl(T,2)}) = ${sci(n,3)} mol`}),
        nf('Hoeveel deeltjes zijn dat?',[sciF('N','N =',N,'',{aria:'deeltjes'})],{hint:'N = n · N_A, N_A = 6,02·10²³ mol⁻¹',why:`N = ${sci(n,3)} · 6,02·10²³ = ${sci(N,3)}`})],
      view:()=>({html:'<canvas class="gcan"></canvas>',cap:cap('p · V = n · R · T'),after:el=>new GasBox(el.querySelector('canvas'),{fixedV:true,n:34,pLabel:nl(atm)+' atm'})})}; }
  if(v==='p'){ const n=pick([0.50,1.0,2.0,0.25]), VL=pick([10,20,25,50]), t=pick([0,20,100]); const V=VL*1e-3, T=t+273.15, p=n*Rgas*T/V;
    return {key:'p'+n+VL+t,label:'pV = nRT: druk',prompt:`<div class="ask">${nl(n)} mol gas zit in een vat van ${VL} L bij ${t} °C.</div><div class="big">Bereken de druk.</div>`,
      steps:[...conv([sciF('V','V =',V,'m³',{aria:'volume'}),Kf('T','T =',t)],`V = ${sci(V,2)} m³, T = ${t+273} K`),nf('Bereken p',[sciF('p','p =',p,'Pa',{aria:'druk'})],{hint:'p = n · R · T / V',why:`p = ${nl(n)} · 8,31 · ${nl(T,2)} / ${sci(V,2)} = ${sci(p,3)} Pa`})],
      view:()=>({html:'<canvas class="gcan"></canvas>',cap:cap('p · V = n · R · T'),after:el=>new GasBox(el.querySelector('canvas'),{fixedV:true,n:Math.round(20+n*10)})})}; }
  if(v==='V'){ const n=pick([1.0,2.0,0.10]), t=pick([0,25]), p=pick([1.0e5,2.0e5]); const T=t+273.15, V=n*Rgas*T/p;
    return {key:'v'+n+t+p,label:'pV = nRT: volume',prompt:`<div class="ask">Hoeveel liter neemt ${nl(n)} mol gas in bij ${t} °C en ${sciHTML(p)} Pa?</div><div class="big">V in liter?</div>`,
      steps:[nf('Bereken V in m³',[sciF('V','V =',V,'m³',{aria:'volume'})],{hint:'V = n · R · T / p (T in kelvin)',why:`V = ${nl(n)} · 8,31 · ${nl(T,2)} / ${sci(p,2)} = ${sci(V,3)} m³`}),nf('Hoeveel liter is dat?',[{id:'L',want:V*1000,rel:.02,unit:'L',aria:'liter'}],{hint:'1 m³ = 1000 L',why:`${sci(V,3)} m³ = ${nl(V*1000,1)} L`})],
      view:()=>({html:'<canvas class="gcan"></canvas>',cap:cap('p · V = n · R · T'),after:el=>new GasBox(el.querySelector('canvas'),{n:30})})}; }
  const t=pick([18,20,22]), n=pick([1.30,0.80,2.10]), VL=pick([24.0,26.4,30.0]), T=t+273.15, R0=8.31*(1+rnd(-.004,.004)), p=+(n*R0*T/(VL*1e-3)).toPrecision(3), Rm=p*VL*1e-3/(n*T);
  return {key:'r'+t+n+VL,label:'Gasconstante bepalen',prompt:`<div class="ask">Bij ${t},0 °C zit ${nl(n,2)} mol gas in ${nl(VL,1)} L. Je meet een druk van ${sciHTML(p,3)} Pa.</div><div class="big">Bereken de gasconstante R.</div>`,
    steps:[...conv([sciF('V','V =',VL*1e-3,'m³',{aria:'volume'}),Kf('T','T =',t)],`V = ${sci(VL*1e-3,3)} m³, T = ${t+273} K`),nf('Bereken R',[{id:'R',pre:'R =',want:Rm,rel:.01,unit:'J mol⁻¹ K⁻¹',aria:'R',show:nl(Rm,2)}],{hint:'R = p · V / (n · T)',why:`R = ${sci(p,3)} · ${sci(VL*1e-3,3)} / (${nl(n,2)} · ${nl(T,2)}) = ${nl(Rm,2)} J mol⁻¹ K⁻¹`})],
    view:()=>({html:'<canvas class="gcan"></canvas>',cap:cap('R = 8,31 J mol⁻¹ K⁻¹ (Binas)'),after:el=>new GasBox(el.querySelector('canvas'),{fixedV:true,n:30})})};
};
