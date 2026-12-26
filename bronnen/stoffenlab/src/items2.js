/* ============================================================
   5. MASSA EN VOLUME
   ============================================================ */
const MF={mg:1e-3,g:1,kg:1e3,t:1e6};            // in gram
const VF={'mL':1,'cm³':1,'L':1e3,'dm³':1e3,'m³':1e6}; // in cm³
function niceVal(){ return pick([pick([12,35,56,75,250,500,840]),pick([1.2,3.2,4.5,0.56,0.025,0.75,2.4,6.8])]); }
function factorTxt(f){ const big=f>=1, e=Math.round(Math.log10(big?f:1/f)); return (big?'× ':': ')+Math.pow(10,e).toLocaleString('nl-NL').replace(/\./g,' '); }
function convItem(kind,sup,niv){
  const F=kind==='massa'?MF:VF, U=Object.keys(F); let from,to,x,ans;
  for(let k=0;k<200;k++){ from=pick(U); to=pick(U.filter(u=>F[u]!==F[from])); const nst=Math.round(Math.abs(Math.log10(F[from]/F[to]))/3); if(niv==='vmbo'&&nst>2) continue;
    x=niceVal(); ans=+(x*F[from]/F[to]).toPrecision(6); if(ans>5e7||ans<1e-4) continue; if(niv==='vmbo'&&(ans>1e6||ans<1e-3)) continue; break; }
  const f=F[from]/F[to];
  const fOpts=[...new Set([f,1/f,f*1000,f/1000].map(factorTxt))].filter(t=>t!=='× 1'&&t!==': 1').slice(0,4);
  const steps=[];
  if(sup==='full') steps.push(ch(`Van ${from} naar ${to}: wat doe je?`,shuffle(fOpts).map(x=>({v:x})),factorTxt(f),{hint:kind==='massa'?'Naar een kleinere eenheid (naar beneden op de trap): × 1000 per stap. Naar een grotere eenheid: : 1000 per stap.':'mL = cm³ en L = dm³. Per stap op de trap is het × 1000 of : 1000.',why:`${from} → ${to}: ${factorTxt(f)}.`}));
  steps.push(nf(`Reken om: ${nl(x)} ${from} = … ${to}`,[{id:'a',want:ans,rel:.001,unit:to,w:'9em',aria:'antwoord',msg:v=>nearRel(v,x,0.001)?'Je hebt het getal niet omgerekend.':nearRel(v,x/f,0.001)?'Andersom! Kijk op de trap welke kant je op moet.':'Nog niet goed. Tel de stappen op de trap: elke stap is × 1000 of : 1000.'}],{why:`${nl(x)} ${from} ${factorTxt(f)} = ${nl(ans)} ${to}`}));
  return {key:'c'+x+from+to,label:`${nl(x)} ${from} → ${to}`,prompt:`<div class="ask">Reken om</div><div class="big">${nl(x)} ${from} = … ${to}</div>`,steps,
    view:Q=>vSVG(ladderSVG(kind,from,to),cap(`Van <b style="color:var(--red)">${from}</b> naar <b style="color:var(--green)">${to}</b>.`,kind==='volume'?'1 mL = 1 cm³ en 1 L = 1 dm³':''))};
}
GEN.eh=(sup,niv,force)=>{
  const v=force||pick(['m','m','v','v','cyl','dompel','doos']);
  if(v==='m') return convItem('massa',sup,niv);
  if(v==='v') return convItem('volume',sup,niv);
  if(v==='cyl'){ const cap0=pick([10,25,50,100,250]); const div=cap0<=10?.2:cap0<=25?.5:cap0<=100?1:2; const lev=+(div*ri(Math.ceil(cap0*.15/div),Math.floor(cap0*.9/div))).toFixed(1);
    const steps=[]; if(sup==='full') steps.push(nf('Hoeveel mL is één klein streepje?',[{id:'d',want:div,tol:1e-6,unit:'mL',aria:'streepje'}],{hint:'Kijk tussen twee getallen: hoeveel streepjes zitten ertussen?',why:`Eén streepje is ${nl(div)} mL.`}));
    steps.push(nf('Lees de maatcilinder af',[{id:'v',want:lev,tol:div*.51,unit:'mL',aria:'volume',msg:x=>near(x,lev,div*2.1)?'Bijna. Lees af aan de onderkant van de holle vloeistofrand (meniscus) en tel de streepjes precies.':'Kijk goed naar de schaal: welke getallen staan er en hoeveel is één streepje?'}],{hint:sup==='full'?'Lees af aan de onderkant van de meniscus (de holle rand van de vloeistof).':'',why:`Het volume is ${nl(lev)} mL.`}));
    return {key:'cy'+cap0+lev,label:`Maatcilinder aflezen (${nl(lev)} mL)`,prompt:`<div class="ask">Hoeveel vloeistof zit er in de maatcilinder?</div><div class="big">maatcilinder ${cap0} mL</div>`,steps,
      view:()=>({html:`<div class="cylpair">${cylinderSVG({cap:cap0,lev,w:120})}</div>`,cap:cap('Lees af op ooghoogte, aan de onderkant van de meniscus.')})}; }
  if(v==='dompel'){ const cap0=pick([100,150,250]); const div=cap0<=100?1:cap0<=150?1:2; const b=div*ri(Math.ceil(cap0*.3/div),Math.floor(cap0*.5/div)), V=div*ri(Math.ceil(8/div),Math.floor(cap0*.3/div)), e=b+V;
    const steps=[]; if(sup!=='none') steps.push(nf('Lees beide maatcilinders af',[{id:'b',pre:'begin',want:b,tol:div*.51,unit:'mL',aria:'beginstand'},{id:'e',pre:'eind',want:e,tol:div*.51,unit:'mL',aria:'eindstand'}],{hint:'Links zonder steen, rechts met steen.',why:`Begin ${nl(b)} mL, eind ${nl(e)} mL.`}));
    steps.push(nf('Wat is het volume van de steen?',[{id:'V',want:V,tol:div*1.01,unit:'cm³',aria:'volume steen',msg:x=>near(x,e,div)?'Dat is de eindstand. Het volume van de steen is het verschil.':'Volume steen = eindstand − beginstand.'}],{hint:'Onderdompelmethode: V = eindstand − beginstand. 1 mL = 1 cm³.',why:`V = ${nl(e)} − ${nl(b)} = ${nl(V)} mL = ${nl(V)} cm³.`}));
    return {key:'dp'+b+V,label:`Onderdompelmethode (${nl(V)} cm³)`,prompt:`<div class="ask">Bepaal het volume van de steen met de onderdompelmethode.</div><div class="big">steen in maatcilinder</div>`,steps,
      view:()=>({html:`<div class="cylpair">${cylinderSVG({cap:cap0,lev:b,w:110,label:'zonder steen'})}${cylinderSVG({cap:cap0,lev:e,stone:true,w:110,label:'met steen'})}</div>`,cap:cap('Links: zonder steen. Rechts: met steen.')})}; }
  // doos
  if(niv==='vmbo'){ const l=ri(2,8)*5,b=ri(2,6)*5,h=ri(2,6)*5, V=l*b*h; const steps=[nf('Bereken het volume van de doos',[{id:'V',want:V,rel:.001,unit:'cm³',w:'8em',aria:'volume'}],{hint:'V = l × b × h',why:`V = ${l} × ${b} × ${h} = ${nl(V)} cm³`})];
    if(sup!=='full') steps.push(nf('Hoeveel liter is dat?',[{id:'L',want:V/1000,rel:.001,unit:'L',aria:'liter'}],{hint:'1 L = 1 dm³ = 1000 cm³',why:`${nl(V)} cm³ : 1000 = ${nl(V/1000)} L`}));
    return {key:'dz'+l+b+h,label:`Volume doos ${l}×${b}×${h} cm`,prompt:`<div class="ask">Bereken het volume van de doos.</div><div class="big">${l} cm × ${b} cm × ${h} cm</div>`,steps,view:()=>vSVG(boxSVG(l+' cm',b+' cm',h+' cm'),cap('V = lengte × breedte × hoogte'))}; }
  const l=ri(4,9)/10, b=ri(3,7)*100, h=ri(3,8)*10; // l in m→dm, b in mm, h in cm
  const lm=l, bm=b/1000, hm=h/100, V=+(lm*bm*hm).toPrecision(4);
  const steps=[]; if(sup!=='none') steps.push(nf('Zet alle maten om naar meter',[{id:'l',pre:'ℓ =',want:lm,rel:.001,unit:'m',aria:'lengte'},{id:'b',pre:'b =',want:bm,rel:.001,unit:'m',aria:'breedte'},{id:'h',pre:'h =',want:hm,rel:.001,unit:'m',aria:'hoogte'}],{hint:'1 m = 10 dm = 100 cm = 1000 mm',why:`${nl(l*10)} dm = ${nl(lm)} m, ${b} mm = ${nl(bm)} m, ${h} cm = ${nl(hm)} m`}));
  steps.push(nf('Bereken het volume in m³',[{id:'V',want:V,rel:.01,unit:'m³',aria:'volume'}],{hint:'V = ℓ · b · h (alles in meter)',why:`V = ${nl(lm)} · ${nl(bm)} · ${nl(hm)} = ${nl(V)} m³`}));
  return {key:'dh'+l+b+h,label:'Volume doos in m³',prompt:`<div class="ask">Bepaal het volume van de doos in m³.</div><div class="big">${nl(l*10)} dm × ${b} mm × ${h} cm</div>`,steps,view:()=>vSVG(boxSVG(nl(l*10)+' dm',b+' mm',h+' cm'),cap('Let op: verschillende eenheden!'))};
};

/* ============================================================
   6. MASSA- EN VOLUMEPERCENTAGE
   ============================================================ */
const PCT_M=[ // naam, stof, massa mengsel bereik, percentage bereik, kleur etiket
 ['energiedrank','suiker',[250,500],[9,12],'#2d6a3a'],['cola','suiker',[330,500],[10,11],'#b3262c'],['chocoladereep','vet',[50,200],[28,34],'#6b3e1f'],
 ['zeewater','zout',[500,2000],[3,4],'#2f6fb0'],['pindakaas','vet',[250,400],[45,52],'#b9772f'],['ketchup','suiker',[300,600],[20,24],'#c0392b'],
];
const PCT_V=[['bier','alcohol',[250,500],[4,6],'#b5651d'],['wijn','alcohol',[375,750],[11,14],'#7a1f3d'],['spiritus','alcohol',[500,1000],[85,90],'#2a52be']];
const PCT_KIES=[['mondwater','alcohol',500,506,30,23.7,'#2f8f9a'],['wijn','alcohol',750,742,90,71.1,'#8e2d4a'],['likeur','alcohol',700,735,140,110.6,'#b5651d'],['ruitenreiniger','alcohol',1000,985,150,118.5,'#2f6fb0'],['slasaus','olie',250,240,100,92,'#c9a227'],['handgel','alcohol',300,262,210,166,'#3f8f5a']];
GEN.pc=(sup,niv)=>{
  const v=pick(niv==='havo'?['m','m','v','vr','maak','goud','kies','kies']:['m','m','v','vr','maak','mr','kies','kies']);
  const stepsPct=(isM,part,tot,unit,why0)=>{ const p=part/tot*100, w=isM?'Massapercentage':'Volumepercentage', S=[];
    if(sup==='full') S.push(nf('Zet de gegevens op een rij',[{id:'s',pre:`${isM?'massa':'volume'} stof =`,want:part,rel:.001,unit,aria:'stof'},{id:'m',pre:`${isM?'massa':'volume'} mengsel =`,want:tot,rel:.001,unit,aria:'mengsel'}],{hint:'Het mengsel is alles samen. De stof is het deel waarvan je het percentage wilt weten.',why:why0||''}));
    S.push(nf(`Bereken het ${w.toLowerCase()}`,[{id:'p',want:p,tol:Math.max(.051,p*.006),unit:'%',aria:'percentage',msg:x=>near(x,p/100,.006)?'Vergeet niet × 100%.':near(x,tot/part*100,1)?'Andersom gedeeld: stof gedeeld door mengsel.':`${w} = stof : mengsel × 100%.`}],{hint:`${w} = ${frac(isM?'massa stof':'volume stof',isM?'massa mengsel':'volume mengsel')} × 100%`,why:`${nl(part)} : ${nl(tot)} × 100% = ${nl(p,1)}%`}));
    return S; };
  if(v==='m'||v==='v'){ const [n,s,mr,pr,col]=pick(v==='m'?PCT_M:PCT_V); const tot=Math.round(rnd(mr[0],mr[1])/10)*10; const p=rnd(pr[0],pr[1]); const part=+(tot*p/100).toFixed(tot>=1000?0:1);
    const isM=v==='m', unit=isM?'g':'mL', p2=part/tot*100;
    return {key:'p'+n+tot,label:`${isM?'massa':'volume'}% ${s} in ${n}`,prompt:`<div class="ask">Bereken het ${isM?'massa':'volume'}percentage ${s} in</div><div class="big">${esc(n)}</div><div class="meas"><span>${isM?'massa':'inhoud'} ${n}: <b>${nl(tot)} ${unit}</b></span><span>${s}: <b>${nl(part)} ${unit}</b></span></div>`,
      steps:stepsPct(isM,part,tot,unit,`stof = ${s} = ${nl(part)} ${unit}, mengsel = ${n} = ${nl(tot)} ${unit}`),
      view:Q=>({html:`<div class="labwrap">${labelSVG(n,[`${isM?'netto':'inhoud'}: ${nl(tot)} ${unit}`,`${s}: ${nl(part)} ${unit}`],col)}</div>${pctBar(Q.done?p2:0,Q.done?`${nl(p2,1)}% ${s}`:`? % ${s}`)}`,cap:cap('Van het hele mengsel is een deel de stof.')})}; }
  if(v==='vr'){ const [n,s,mr,pr,col]=pick(PCT_V); const tot=pick(n==='bier'?[250,330,500]:n==='wijn'?[375,500,750]:[500,1000]); const p=ri(pr[0],pr[1]); const part=tot*p/100;
    const steps=[]; if(sup==='full') steps.push(ch('Hoe reken je het volume alcohol uit?',[{v:`${p} : 100 × ${tot}`},{v:`${tot} : ${p} × 100`},{v:`${p} × ${tot}`}],`${p} : 100 × ${tot}`,{why:`${p}% = ${p} : 100 = ${nl(p/100)} deel van het mengsel.`}));
    steps.push(nf('Hoeveel mL alcohol zit erin?',[{id:'a',want:part,tol:Math.max(.051,part*.006),unit:'mL',aria:'volume alcohol',msg:x=>near(x,p*tot,1)?'Je bent vergeten door 100 te delen.':'Volume stof = percentage : 100 × volume mengsel.'}],{hint:'Volume stof = volumepercentage : 100 × volume mengsel',why:`${p} : 100 × ${tot} = ${nl(part,1)} mL`}));
    return {key:'vr'+n+tot+p,label:`mL alcohol in ${n}`,prompt:`<div class="ask">Hoeveel mL alcohol zit er in dit flesje?</div><div class="big">${esc(n)}: ${tot} mL, ${p}% vol.</div>`,steps,
      view:Q=>({html:`<div class="labwrap">${labelSVG(n,[`inhoud: ${tot>=100&&tot%10===0&&n==='bier'?tot/10+' cL':tot+' mL'}`,`alc. ${p}% vol.`],col)}</div>${pctBar(p,`${p}% alcohol`,'#b5651d')}`,cap:cap(Q.done?`${nl(part,1)} mL van de ${tot} mL is alcohol.`:'% vol. = volumepercentage alcohol.',n==='bier'?'1 cL = 10 mL':'')})}; }
  if(v==='maak'){ const isM=Math.random()<.5; const a=isM?pick([10,15,20,25,30,40]):pick([10,15,20,25,30,50]), w=isM?pick([150,180,200,250,300]):pick([200,250,300]);
    const s=isM?'zout':'siroop', o=isM?'water':'water', unit=isM?'g':'mL', tot=a+w, p=a/tot*100;
    const steps=[nf(`Wat is de ${isM?'massa':'volume'} van het mengsel?`,[{id:'t',want:tot,rel:.001,unit,aria:'mengsel',msg:x=>near(x,w,.1)?'Het mengsel is water én '+s+' samen.':'Tel de stof en het water bij elkaar op.'}],{hint:'Mengsel = stof + water',why:`${a} + ${w} = ${tot} ${unit}`}),
      nf(`Bereken het ${isM?'massa':'volume'}percentage ${s}`,[{id:'p',want:p,tol:Math.max(.051,p*.006),unit:'%',aria:'percentage',msg:x=>near(x,a/w*100,.1)?'Je deelt door het water, maar je moet delen door het hele mengsel.':'Percentage = stof : mengsel × 100%.'}],{hint:'Percentage = stof : mengsel × 100%',why:`${a} : ${tot} × 100% = ${nl(p,1)}%`})];
    return {key:'mk'+a+w+isM,label:`${s} + water mengen`,prompt:`<div class="ask">Je mengt</div><div class="big">${a} ${unit} ${s} + ${w} ${unit} water</div><div class="kind">${isM?'massa':'volume'}percentage ${s}?</div>`,steps,
      view:Q=>({html:`${vBeaker(isM?LOOK.zoutwater:LOOK.limonade,null,'').html}${pctBar(Q.done?p:0,Q.done?`${nl(p,1)}% ${s}`:'?')}`,cap:cap(`${a} ${unit} ${s} + ${w} ${unit} water = ${Q.si>0||Q.done?tot+' '+unit:'?'}`)})}; }
  if(v==='mr'){ const [n,s,mr,pr,col]=pick(PCT_M); const tot=Math.round(rnd(mr[0],mr[1])/10)*10, p=ri(pr[0],pr[1]), part=tot*p/100;
    return {key:'mr'+n+tot+p,label:`gram ${s} in ${n}`,prompt:`<div class="ask">Hoeveel gram ${s} zit erin?</div><div class="big">${esc(n)}: ${tot} g, ${p}% ${s}</div>`,
      steps:[nf(`Hoeveel gram ${s}?`,[{id:'a',want:part,tol:Math.max(.051,part*.006),unit:'g',aria:'massa',msg:x=>near(x,p*tot,1)?'Je bent vergeten door 100 te delen.':'Massa stof = percentage : 100 × massa mengsel.'}],{hint:'Massa stof = massapercentage : 100 × massa mengsel',why:`${p} : 100 × ${tot} = ${nl(part,1)} g`})],
      view:Q=>({html:`<div class="labwrap">${labelSVG(n,[`netto: ${tot} g`,`${s}: ${p}%`],col)}</div>${pctBar(p,`${p}% ${s}`)}`,cap:cap('')})}; }
  if(v==='kies'){ // massa én volume gegeven: kies de goede gegevens
    const [n,s,Vm,mm,Vs,ms,col]=pick(PCT_KIES), isM=Math.random()<.5, part=isM?ms:Vs, tot=isM?mm:Vm, unit=isM?'g':'mL', p=part/tot*100;
    const A=`${nl(ms)} g en ${nl(mm)} g`, B=`${nl(Vs)} mL en ${nl(Vm)} mL`, C=`${nl(ms)} g en ${nl(Vm)} mL`, D=`${nl(Vs)} mL en ${nl(mm)} g`, right=isM?A:B;
    const steps=[];
    if(sup!=='none') steps.push(ch('Welke twee gegevens heb je nodig?',[A,B,C,D],right,{wide:true,hint:isM?'Massapercentage: twee massa’s, allebei in gram.':'Volumepercentage: twee volumes, allebei in mL.',
      why:`Voor het ${isM?'massa':'volume'}percentage gebruik je alleen ${isM?'massa’s (g)':'volumes (mL)'}: stof = ${nl(part)} ${unit}, mengsel = ${nl(tot)} ${unit}.`,
      wrong:x=>x===(isM?B:A)?`Dat zijn ${isM?'volumes':'massa’s'}. Je zoekt het ${isM?'massa':'volume'}percentage.`:'Je mag g en mL niet door elkaar gebruiken. Kies twee gegevens met dezelfde eenheid.'}));
    steps.push(nf(`Bereken het ${isM?'massa':'volume'}percentage ${s}`,[{id:'p',want:p,tol:Math.max(.051,p*.008),unit:'%',aria:'percentage',msg:x=>near(x,(isM?ms/Vm:Vs/mm)*100,.2)?'Je hebt g en mL door elkaar gebruikt.':near(x,(isM?Vs/Vm:ms/mm)*100,.2)?`Dat is het ${isM?'volume':'massa'}percentage. Gebruik ${isM?'de massa’s':'de volumes'}.`:'Percentage = stof : mengsel × 100%.'}],{hint:`${isM?'Massa':'Volume'}percentage = ${isM?'massa':'volume'} stof : ${isM?'massa':'volume'} mengsel × 100%`,why:`${nl(part)} : ${nl(tot)} × 100% = ${nl(p,1)}%`}));
    return {key:'k'+n+isM,label:`goede gegevens kiezen (${isM?'massa':'volume'}%)`,prompt:`<div class="ask">Bereken het <b>${isM?'massa':'volume'}percentage</b> ${s} in</div><div class="big">${esc(n)}</div><div class="kind">Op het etiket staan massa’s én volumes. Kies de goede!</div>`,steps,
      view:Q=>({html:`<div class="labwrap">${labelSVG(n,[`inhoud: ${nl(Vm)} mL`,`massa: ${nl(mm)} g`,`${s}: ${nl(Vs)} mL`,`${s}: ${nl(ms)} g`],col)}</div>${pctBar(Q.done?p:0,Q.done?`${nl(p,1)}% ${s}`:`? % ${s}`)}`,cap:cap(`${isM?'Massa':'Volume'}percentage: gebruik alleen ${isM?'grammen':'milliliters'}.`)})}; }
  // havo: goud + zilver met dichtheid
  const mz=pick([0.8,1.0,1.2,1.5]), Vg=pick([0.05,0.10,0.15,0.20]), mg=19.3*Vg, tot=mz+mg, p=mg/tot*100;
  return {key:'gz'+mz+Vg,label:'Massa% goud (met dichtheid)',prompt:`<div class="ask">Je smelt ${nl(mz)} kg zilver en ${nl(Vg)} dm³ goud samen.</div><div class="big">massapercentage goud?</div>`,table:{t:'Tabel: dichtheid',h:densTable(['goud','zilver'],'kg/dm³')},
    steps:[nf('Bereken de massa van het goud',[{id:'m',want:mg,rel:.01,unit:'kg',aria:'massa goud'}],{hint:'m = ρ · V, met ρ(goud) = 19,3 kg/dm³',why:`m = 19,3 · ${nl(Vg)} = ${nl(mg,3)} kg`}),
      nf('Bereken het massapercentage goud',[{id:'p',want:p,tol:p*.012,unit:'%',aria:'percentage',msg:x=>near(x,mg/mz*100,1)?'Deel door de massa van het hele mengsel (zilver + goud).':'Massapercentage = massa goud : massa mengsel × 100%.'}],{hint:'Massa mengsel = zilver + goud',why:`${nl(mg,3)} : (${nl(mz)} + ${nl(mg,3)}) × 100% = ${nl(p,0)}%`})],
    view:Q=>({html:`<div class="cards"><figure class="stofkaart big">${jarSVG('#c8c8cf','vast',{w:90})}<figcaption>${nl(mz)} kg zilver</figcaption></figure><figure class="stofkaart big">${jarSVG('#e6c34a','vast',{w:90})}<figcaption>${nl(Vg)} dm³ goud</figcaption></figure></div>${pctBar(Q.done?p:0,Q.done?`${nl(p,0)}% goud`:'?','#e6c34a')}`,cap:cap('Eerst de massa van het goud met de dichtheid.')})};
};

/* ============================================================
   7. DICHTHEID
   ============================================================ */
const DENS={aluminium:2.70,eikenhout:0.78,goud:19.3,ijzer:7.87,koper:8.96,kurk:0.24,kwik:13.5,lood:11.35,magnesium:1.74,tin:7.28,zink:7.13,zilver:10.5,ijs:0.92,keukenzout:2.17,water:1.00,alcohol:0.80,olie:0.92,glas:2.60,suiker:1.58}; // waarden zoals in Binas (kurk staat er niet in)
const SOLIDS=['aluminium','eikenhout','goud','ijzer','koper','kurk','lood','zilver','ijs','glas','zink','tin','magnesium'];
const BLOCKC={zink:'#b8bec6',tin:'#cfd2d6',magnesium:'#dcdde0',aluminium:'#c8ccd2',eikenhout:'#a87b45',goud:'#e6c34a',ijzer:'#8a8d91',koper:'#c9763f',kurk:'#c9a272',lood:'#6f7680',zilver:'#d4d6dc',ijs:'#d9f0ff',glas:'#cde9ef',paraffine:'#f3eedb'};
function densTable(hl=[],unit='g/cm³'){ const names=Object.keys(DENS); return `<table class="ctab dtab"><thead><tr><th>stof</th><th>ρ (${unit==='g/cm³'?'g/cm³':unit})</th></tr></thead><tbody>${names.map(n=>`<tr class="${hl.includes(n)?'hi':''}"><td>${n}</td><td class="num2">${nl(DENS[n],2)}</td></tr>`).join('')}</tbody></table><p class="small" style="margin:4px 0 0">${unit==='g/cm³'?'In kg/dm³ zijn de getallen hetzelfde; in kg/m³ keer 1000.':'1 g/cm³ = 1 kg/dm³ = 1000 kg/m³.'} Afgeronde waarden.</p>`; }
GEN.rho=(sup,niv)=>{
  const v=pick(['rho','rho','m','V','float','float']);
  const tbl={t:'Tabel: dichtheid',h:densTable()};
  if(v==='rho'){ const st=pick(SOLIDS), V=pick([5,8,10,12,15,20,25,40,50]), m=+(DENS[st]*V).toFixed(1);
    const viaDompel=Math.random()<.5&&niv==='vmbo'||sup==='full'&&Math.random()<.4; const b=50, e=b+V;
    const steps=[]; if(viaDompel&&sup!=='none') steps.push(nf('Bepaal het volume met de maatcilinders',[{id:'V',want:V,tol:.6,unit:'cm³',aria:'volume'}],{hint:'V = eindstand − beginstand; 1 mL = 1 cm³',why:`V = ${e} − ${b} = ${V} mL = ${V} cm³`}));
    steps.push(nf('Bereken de dichtheid',[{id:'r',want:m/V,tol:Math.max(.011,m/V*.01),unit:'g/cm³',aria:'dichtheid',msg:x=>near(x,V/m,.02)?'Andersom gedeeld: ρ = m : V.':'ρ = m : V'}],{hint:'ρ = m : V',why:`ρ = ${nl(m)} : ${V} = ${nl(m/V,2)} g/cm³`}));
    steps.push(ch('Van welke stof is het voorwerp gemaakt?',shuffle([st,...sample(SOLIDS.filter(x=>x!==st),3)]).map(x=>({v:x})),st,{hint:'Zoek de dichtheid op in de tabel.',why:`${st} heeft een dichtheid van ${nl(DENS[st],2)} g/cm³.`}));
    /* Het voorwerp past bij de stof: geen sleutel van kurk of steentje van ijs (audit Vakinhoud, #2269). */
    const METAAL=['aluminium','goud','ijzer','koper','lood','zilver','zink','tin','magnesium'];
    const obj=pick(METAAL.includes(st)?['blokje','sleutel','schaakstuk']:st==='eikenhout'?['blokje','schaakstuk']:st==='glas'?['blokje','knikker']:['blokje']), dit=obj==='sleutel'||obj==='knikker'?'deze':'dit';
    return {key:'r'+st+V,label:`Dichtheid → ${st}`,prompt:`<div class="ask">Van welke stof is ${dit} ${obj} gemaakt?</div><div class="meas"><span>massa: <b>${nl(m)} g</b></span>${viaDompel?'':`<span>volume: <b>${V} cm³</b></span>`}</div>`,steps,table:tbl,
      view:()=>({html:`<div class="cylpair">${scaleSVG(nl(m),'g',`<rect x="85" y="${50}" width="50" height="30" rx="4" fill="${BLOCKC[st]}" stroke="var(--ink)" stroke-width="2"/>`)}${viaDompel?cylinderSVG({cap:100,lev:b,w:90})+cylinderSVG({cap:100,lev:e,stone:true,w:90}):''}</div>`,cap:cap(viaDompel?'Weeg het voorwerp en bepaal het volume met de onderdompelmethode.':'ρ = m : V')})}; }
  if(v==='m'||v==='V'){ const st=pick(SOLIDS.filter(x=>x!=='ijs')); const big=niv==='havo'&&Math.random()<.6;
    if(v==='m'){ const Vd=pick([0.5,1.2,2.3,4.0,0.25]), Vc=Vd*1000, m=DENS[st]*Vc;
      const steps=[]; if(big) steps.push(nf('Reken het volume om naar cm³',[{id:'V',want:Vc,rel:.001,unit:'cm³',aria:'volume'}],{hint:'1 dm³ = 1000 cm³',why:`${nl(Vd)} dm³ = ${nl(Vc)} cm³`}));
      const Vs=big?Vc:pick([10,20,25,50,120,250]), mm=DENS[st]*Vs;
      steps.push(nf('Bereken de massa',[{id:'m',want:mm,rel:.012,unit:'g',w:'8em',aria:'massa',msg:x=>nearRel(x,Vs/DENS[st],.02)?'Je hebt gedeeld. m = ρ × V.':'m = ρ × V'}],{hint:'m = ρ × V (ρ in de tabel)',why:`m = ${nl(DENS[st],2)} × ${nl(Vs)} = ${nl(+mm.toPrecision(4))} g`}));
      return {key:'m'+st+Vs,label:`Massa van ${st}`,prompt:`<div class="ask">Bereken de massa van een blok ${st}.</div><div class="big">V = ${big?nl(Vd)+' dm³':nl(Vs)+' cm³'}</div>`,steps,table:tbl,
        view:()=>vSVG(`<svg viewBox="0 0 200 160"><rect x="50" y="40" width="100" height="80" rx="6" fill="${BLOCKC[st]}" stroke="var(--ink)" stroke-width="3"/><text x="100" y="86" text-anchor="middle" font-size="16" font-weight="700" fill="#1d211c">${st}</text></svg>`,cap('m = ρ × V'))}; }
    const m=pick([29000,500,1000,250,2000]), Vv=m/DENS[st];
    const steps=[]; if(big&&m>=1000) steps.push(nf('Massa in gram?',[{id:'g',want:m,rel:.001,unit:'g',aria:'massa'}],{hint:'1 kg = 1000 g',why:`${nl(m/1000)} kg = ${nl(m)} g`}));
    steps.push(nf('Bereken het volume',[{id:'V',want:Vv,rel:.012,unit:'cm³',w:'8em',aria:'volume',msg:x=>nearRel(x,m*DENS[st],.02)?'Je hebt vermenigvuldigd. V = m : ρ.':'V = m : ρ'}],{hint:'V = m : ρ',why:`V = ${nl(m)} : ${nl(DENS[st],2)} = ${nl(+Vv.toPrecision(4))} cm³`}));
    return {key:'v'+st+m,label:`Volume van ${st}`,prompt:`<div class="ask">Bereken het volume van ${big&&m>=1000?nl(m/1000)+' kg':nl(m)+' g'} ${st}.</div><div class="big">V = ?</div>`,steps,table:tbl,
      view:()=>vSVG(scaleSVG(big&&m>=1000?nl(m/1000):nl(m),big&&m>=1000?'kg':'g',`<rect x="80" y="40" width="60" height="40" rx="4" fill="${BLOCKC[st]}" stroke="var(--ink)" stroke-width="2"/>`),cap('V = m : ρ'))}; }
  // drijven, zweven of zinken
  const liq=pick(niv==='havo'?['water','water','kwik','olie','alcohol','zoutwater']:['water','water','kwik','olie']);
  let st; do{ st=pick([...SOLIDS,'paraffine']); } while(Math.abs((st==='paraffine'?.9:DENS[st])-LIQ[liq].rho)<.04);
  const rho=st==='paraffine'?.9:DENS[st], out=rho<LIQ[liq].rho?'drijft':'zinkt';
  return {key:'f'+st+liq,label:`${st} in ${LIQ[liq].n}: ${out}`,prompt:`<div class="ask">Voorspel: je legt een blokje ${st} in ${LIQ[liq].n}.</div><div class="meas"><span>ρ ${st} = <b>${nl(rho,2)} g/cm³</b></span><span>ρ ${LIQ[liq].n} = <b>${nl(LIQ[liq].rho,2)} g/cm³</b></span></div>`,
    steps:[ch('Wat gebeurt er?',[{v:'drijft'},{v:'zweeft'},{v:'zinkt'}],out,{predict:1,why:out==='drijft'?`De dichtheid van ${st} is kleiner dan die van ${LIQ[liq].n}: het blokje drijft.`:`De dichtheid van ${st} is groter dan die van ${LIQ[liq].n}: het blokje zinkt.`}),
      ch('Wanneer zweeft een voorwerp?',[{v:'als de dichtheden gelijk zijn'},{v:'als het voorwerp groter is'},{v:'als de vloeistof warm is'}],'als de dichtheden gelijk zijn',{wide:1,why:'Is de dichtheid van het voorwerp gelijk aan die van de vloeistof, dan zweeft het.'})],
    view:Q=>{ const blk=[{n:st,rho,c:BLOCKC[st]||'#ddd'}]; if(!Q.st.tested) return vSVG(tankSVG(liq,blk,{dropped:false}),cap('Wat gebeurt er als je loslaat?'));
      return {html:'<div class="svgwrap" id="tk"></div>',cap:cap(out==='drijft'?'Kleinere dichtheid dan de vloeistof: drijven.':'Grotere dichtheid dan de vloeistof: zinken.'),after:el=>animate(el.querySelector('#tk'),1400,t=>tankSVG(liq,blk,{t:1-Math.pow(1-t,3)}))}; }};
};

/* ============================================================
   8. FASEN EN FASEOVERGANGEN
   ============================================================ */
const CONTEXT=[
 ['Een ijsblokje ligt lang in de zon.','smelten'],['Een druppel kaarsvet valt op tafel en wordt hard.','stollen'],['Van een blokje jood komt een paars gas af.','sublimeren'],
 ['Na het zwemmen worden je haren vanzelf droog.','verdampen'],['Als het koud is, zie je wolkjes als je uitademt.','condenseren'],['Op het raam ontstaan ijsbloemen.','rijpen'],
 ['De spiegel beslaat als je doucht.','condenseren'],['Een plas water verdwijnt in de zon.','verdampen'],['Water in de vriezer wordt ijs.','stollen'],
 ['Droogijs (vaste koolstofdioxide) wordt meteen gas.','sublimeren'],['’s Winters ligt er rijp op het gras.','rijpen'],['Chocolade wordt zacht in je hand.','smelten'],
 ['Gloeiende lava wordt steen.','stollen'],['Natte was droogt aan de lijn.','verdampen'],['Een koude fles uit de koelkast wordt nat aan de buitenkant.','condenseren'],['IJzer wordt vloeibaar in een hoogoven.','smelten'],
];
const FASE_EIG=[
 ['heeft een eigen vorm en een vast volume','vast'],['heeft geen eigen vorm, maar wel een vast volume','vloeibaar'],['heeft geen eigen vorm en geen vast volume','gas'],
 ['de moleculen trillen op een vaste plaats','vast'],['de moleculen bewegen langs elkaar, maar blijven bij elkaar','vloeibaar'],['de moleculen bewegen vrij en blijven niet bij elkaar','gas'],
];
const WATERFASE=[['een ijsblokje','vast'],['een glas water','vloeibaar'],['mist','vloeibaar'],['wolken','vloeibaar'],['de wolkjes die je uitademt als het koud is','vloeibaar'],['waterdamp in de lucht om je heen','gas'],['sneeuw','vast'],['hagel','vast'],['regen','vloeibaar']];
const SMKP=[['water',0,100],['alcohol',-114,78],['kwik',-39,357],['ijzer',1535,2862],['zuurstof',-219,-183],['tin',232,2602],['lood',328,1749],['aceton',-95,56]];
const fOpts=[{v:'vast'},{v:'vloeibaar'},{v:'gas'}];
const tOpts=Object.keys(TRANS).map(x=>({v:x}));
GEN.fa=(sup,niv)=>{
  const v=pick(['pijl','ctx','ctx','model','eig','water','temp']);
  if(v==='pijl'){ const t=pick(Object.keys(TRANS)); const [a,b]=TRANS[t];
    return {key:'pl'+t,label:`${a} → ${b}: ${t}`,prompt:`<div class="ask">Hoe heet de faseovergang van</div><div class="big">${a} → ${b}</div>`,
      steps:[ch('Kies de naam',tOpts,t,{hint:'Kijk naar de rode pijl in de driehoek.',why:`Van ${a} naar ${b} heet ${t}.`,wrong:x=>`${x} is van ${TRANS[x][0]} naar ${TRANS[x][1]}.`})],
      view:Q=>vSVG(triangleSVG({hi:Q.done?t:null,ask:Q.done?null:t,names:Q.done||sup==='full'}),cap(Q.done?'De zes faseovergangen.':'Welke pijl is het?'))}; }
  if(v==='ctx'){ const [c,t]=pick(CONTEXT);
    const steps=[]; if(sup==='full'){ const [a,b]=TRANS[t]; steps.push(rw('Van welke fase naar welke fase?',[{l:'van',right:a},{l:'naar',right:b}],['vast','vloeibaar','gas'],{why:`Van ${a} naar ${b}.`})); }
    steps.push(ch('Om welke faseovergang gaat het?',tOpts,t,{hint:'Bedenk eerst: van welke fase naar welke fase?',why:`${c} Dat is ${t} (${TRANS[t][0]} → ${TRANS[t][1]}).`,wrong:x=>`${x} is van ${TRANS[x][0]} naar ${TRANS[x][1]}.`}));
    return {key:'c'+c,label:`${c.replace(/\.$/,'')} → ${t}`,prompt:`<div class="ask">Om welke faseovergang gaat het?</div><div class="big" style="font-size:1.45rem">${esc(c)}</div>`,steps,
      view:Q=>vSVG(triangleSVG({hi:Q.done?t:null}),cap('De zes faseovergangen.'))}; }
  if(v==='model'){ const f=pick(['vast','vloeibaar','gas']);
    return {key:'m'+f+Math.random(),label:`Deeltjesmodel: ${f}`,prompt:`<div class="ask">Bekijk de bewegende deeltjes rechts.</div><div class="big">Welke fase is dit?</div>`,
      steps:[ch('Welke fase?',fOpts,f,{hint:'Vast: trillen op een vaste plek. Vloeibaar: bewegen langs elkaar, blijven bij elkaar. Gas: vliegen vrij rond.',why:{vast:'De deeltjes trillen op een vaste plaats en blijven bij elkaar.',vloeibaar:'De deeltjes trillen en hebben geen vaste plaats, maar blijven bij elkaar.',gas:'De deeltjes bewegen snel, hebben geen vaste plaats en blijven niet bij elkaar.'}[f]})],
      view:()=>vBox([{sp:'grijs',n:f==='gas'?10:24,mode:f==='vast'?'solid':f==='vloeibaar'?'liquid':'gas',cols:6}],{fill:f==='vloeibaar'?.55:0,s:12,temp:f==='gas'?.6:.5,tint:'rgba(0,0,0,0)'},cap('Deeltjesmodel'))}; }
  if(v==='eig'){ const [d,f]=pick(FASE_EIG);
    return {key:'e'+d,label:`${d} → ${f}`,prompt:`<div class="ask">Welke fase past hierbij?</div><div class="big" style="font-size:1.45rem">${esc(d)}</div>`,steps:[ch('Kies de fase',fOpts,f,{why:`Een stof die ${d}, is ${f}.`})],
      view:Q=>vBox([{sp:'grijs',n:f==='gas'?10:24,mode:Q.done?(f==='vast'?'solid':f==='vloeibaar'?'liquid':'gas'):'liquid',cols:6}],{fill:Q.done&&f!=='vloeibaar'?0:.55,s:12,tint:'rgba(0,0,0,0)'},cap(Q.done?f:'…'))}; }
  if(v==='water'){ const [w,f]=pick(WATERFASE);
    return {key:'w'+w,label:`Water: ${w} → ${f}`,prompt:`<div class="ask">Welke fase heeft het water in</div><div class="big">${esc(w)}</div>`,
      steps:[ch('Kies de fase',fOpts,f,{hint:'Let op: alles wat je kunt zien (mist, wolken, wolkjes) zijn kleine druppeltjes. Waterdamp (gas) is onzichtbaar.',why:f==='gas'?'Waterdamp is een onzichtbaar gas.':f==='vloeibaar'&&!/glas|regen/.test(w)?'Dit zijn hele kleine druppeltjes water: vloeibaar.':`Dat is ${f}.`})],
      view:Q=>Q.done?vBox([{sp:'water',n:f==='gas'?8:22,mode:f==='vast'?'solid':f==='vloeibaar'?'liquid':'gas',cols:5}],{fill:f==='vloeibaar'?.6:0,s:10},cap(`water: ${f}`)):{html:'<div class="bigq">?</div>',cap:cap('Kun je het zien? Dan is het geen gas.')}}; }
  // temperatuur + tabel
  const [s,mp,bp]=pick(SMKP); const T=pick([mp-20,Math.round((mp+bp)/2),bp+20,mp+5,bp-5].map(x=>Math.round(x))); const f=T<mp?'vast':T<bp?'vloeibaar':'gas';
  const tbl=`<table class="ctab"><thead><tr><th>stof</th><th>smeltpunt (°C)</th><th>kookpunt (°C)</th></tr></thead><tbody>${SMKP.map(([n,a,b])=>`<tr class="${n===s?'hi':''}"><td>${n}</td><td class="num2">${a}</td><td class="num2">${b}</td></tr>`).join('')}</tbody></table>`;
  return {key:'t'+s+T,label:`${s} bij ${T} °C: ${f}`,prompt:`<div class="ask">Welke fase heeft ${s} bij</div><div class="big">${T} °C</div>`,table:{t:'Tabel: smelt- en kookpunten',h:tbl},
    steps:[ch('Kies de fase',fOpts,f,{hint:'Onder het smeltpunt: vast. Tussen smeltpunt en kookpunt: vloeibaar. Boven het kookpunt: gas.',why:`${s}: smeltpunt ${mp} °C, kookpunt ${bp} °C. Bij ${T} °C is het ${f}.`})],
    view:()=>vSVG(thermoSVG(T,mp,bp,s),cap(`smeltpunt ${mp} °C · kookpunt ${bp} °C`))};
};
function thermoSVG(T,mp,bp,s){ // schematisch: drie even hoge zones
  const yB=262, yM=190, yK=110, yT=30, span=Math.max(20,(bp-mp)*.4);
  const Y=v=>v<mp?yM+(yB-yM)*Math.min(.9,(mp-v)/span):v<bp?yM-(yM-yK)*(v-mp)/(bp-mp):yK-(yK-yT)*Math.min(.9,(v-bp)/span);
  const zone=(y1,y2,t,c)=>`<rect x="100" y="${y1}" width="170" height="${y2-y1}" fill="${c}" opacity=".18"/><text x="185" y="${(y1+y2)/2+6}" text-anchor="middle" font-size="18" font-family="var(--font-hand)" fill="var(--green)">${t}</text>`;
  return `<svg viewBox="0 0 300 300" role="img" aria-label="thermometer">${zone(yT,yK,'gas','#8cc4ec')}${zone(yK,yM,'vloeibaar','#5b8fd9')}${zone(yM,yB,'vast','#7d7f80')}
   <rect x="60" y="20" width="22" height="250" rx="11" fill="var(--card)" stroke="var(--ink)" stroke-width="2.5"/><rect x="66" y="${Y(T)}" width="10" height="${270-Y(T)}" fill="var(--red)"/><circle cx="71" cy="278" r="15" fill="var(--red)" stroke="var(--ink)" stroke-width="2.5"/>
   <line x1="88" x2="270" y1="${yM}" y2="${yM}" stroke="#7a3fb0" stroke-dasharray="5 4" stroke-width="2"/><text x="268" y="${yM-5}" text-anchor="end" font-size="12" fill="#7a3fb0">smeltpunt ${mp} °C</text>
   <line x1="88" x2="270" y1="${yK}" y2="${yK}" stroke="#7a3fb0" stroke-dasharray="5 4" stroke-width="2"/><text x="268" y="${yK-5}" text-anchor="end" font-size="12" fill="#7a3fb0">kookpunt ${bp} °C</text>
   <text x="54" y="${Y(T)+5}" text-anchor="end" font-size="15" font-weight="700" fill="var(--red)">${T} °C ▶</text></svg>`; }

/* ============================================================
   9. OPWARMKROMME EN KOOKTRAJECT
   ============================================================ */
const KT_STOF=[['water',0,100],['stof A',45,140],['stof B',-20,65],['stof C',80,210],['stof D',20,120],['aceton',-95,56]];
GEN.kt=(sup,niv)=>{
  const v=pick(['lees','lees','fase','zm','wie']);
  const [s,mp,bp]=pick(KT_STOF.filter(x=>x[1]>-60)); const t0=mp-20, tEnd=bp+40;
  if(v==='lees'){ const M=heatModel({mp,bp,t0,tEnd}); const tol=(bp-mp)>120?5.1:2.6;
    return {key:'l'+s,label:`Smelt- en kookpunt aflezen (${s})`,prompt:`<div class="ask">Een zuivere stof wordt opgewarmd.</div><div class="big">Lees het smeltpunt en het kookpunt af.</div>`,
      steps:[nf('Lees af in de grafiek',[{id:'m',pre:'smeltpunt',want:mp,tol,unit:'°C',aria:'smeltpunt'},{id:'k',pre:'kookpunt',want:bp,tol,unit:'°C',aria:'kookpunt'}],{hint:'Zoek de vlakke stukken: daar blijft de temperatuur even gelijk. Het eerste vlakke stuk is het smeltpunt, het tweede het kookpunt.',why:`smeltpunt ${mp} °C, kookpunt ${bp} °C.`})],
      view:Q=>vSVG(curveSVG(M,{showVal:Q.done,mp,bp}),cap(Q.done?'De vlakke stukken: smelten en koken.':'Opwarmkromme'))}; }
  if(v==='fase'){ const M=heatModel({mp,bp,t0,tEnd}); const tm=M[M.length-1][0]; const ts=[]; // kies punten op verschillende stukken
    const seg=i=>(M[i][0]+M[i+1][0])/2; const marks=shuffle([0,1,2,3,4]).slice(0,1).map(i=>seg(i)); const t=marks[0]; const ph=phaseAt(M,t,mp,bp);
    const opts=[{v:'vast'},{v:'smelt',h:'vast en vloeibaar (smelten)'},{v:'vloeibaar'},{v:'kook',h:'vloeibaar en gas (koken)'},{v:'gas'}];
    return {key:'f'+s+ph,label:`Fase in punt A (${({smelt:'smelten',kook:'koken'})[ph]||ph})`,prompt:`<div class="ask">In welke fase is de stof in punt A?</div><div class="big">punt A</div>`,
      steps:[ch('Kies',opts,ph,{wide:1,hint:'Vóór het eerste vlakke stuk: vast. Op het eerste vlakke stuk: smelten. Tussen de vlakke stukken: vloeibaar. Op het tweede vlakke stuk: koken. Daarna: gas.',why:{vast:'Onder het smeltpunt is de stof vast.',smelt:'Op het vlakke stuk bij het smeltpunt smelt de stof: vast en vloeibaar tegelijk.',vloeibaar:'Tussen smeltpunt en kookpunt is de stof vloeibaar.',kook:'Op het vlakke stuk bij het kookpunt kookt de stof: vloeibaar en gas tegelijk.',gas:'Boven het kookpunt is de stof een gas.'}[ph]})],
      view:()=>vSVG(curveSVG(M,{marks:[{t,l:'A'}]}),cap('Opwarmkromme'))}; }
  if(v==='zm'){ const pure=Math.random()<.5; const M=heatModel({mp,bp,t0,tEnd,pure});
    return {key:'z'+s+pure,label:`Kromme: ${pure?'zuivere stof':'mengsel'}`,prompt:`<div class="ask">Hoort deze opwarmkromme bij een zuivere stof of bij een mengsel?</div><div class="big">zuiver of mengsel?</div>`,
      steps:[ch('Kies',[{v:'zuivere stof'},{v:'mengsel'}],pure?'zuivere stof':'mengsel',{hint:'Een zuivere stof heeft een vast smeltpunt en kookpunt: de lijn wordt helemaal vlak. Bij een mengsel loopt de temperatuur tijdens het koken langzaam door: een kooktraject.',why:pure?'De lijn is helemaal vlak bij smelten en koken: een zuivere stof.':'De lijn wordt niet helemaal vlak, maar loopt schuin: een smelttraject en kooktraject. Dus een mengsel.'})],
      view:Q=>vSVG(curveSVG(M,{title:Q.done?(pure?'zuivere stof':'mengsel'):''}),cap(Q.done?(pure?'Vlak = vast kookpunt.':'Schuin = kooktraject.'):'Kijk goed naar de stukken waar de stof smelt en kookt.'))}; }
  const S=KT_STOF.filter(x=>x[1]>-60), tgt=pick(S), M=heatModel({mp:tgt[1],bp:tgt[2],t0:tgt[1]-20,tEnd:tgt[2]+40});
  const tbl=`<table class="ctab"><thead><tr><th>stof</th><th>smeltpunt (°C)</th><th>kookpunt (°C)</th></tr></thead><tbody>${S.map(([n,a,b])=>`<tr><td>${n}</td><td class="num2">${a}</td><td class="num2">${b}</td></tr>`).join('')}</tbody></table>`;
  return {key:'w'+tgt[0],label:`Welke stof: ${tgt[0]}`,prompt:`<div class="ask">Bij welke stof hoort deze opwarmkromme?</div><div class="big">welke stof?</div>`,table:{t:'Tabel: smelt- en kookpunten',h:tbl},
    steps:[ch('Kies de stof',S.map(x=>({v:x[0]})),tgt[0],{hint:'Lees het smeltpunt en het kookpunt af en zoek ze op in de tabel.',why:`Smeltpunt ${tgt[1]} °C en kookpunt ${tgt[2]} °C: ${tgt[0]}.`})],
    view:Q=>vSVG(curveSVG(M,{showVal:Q.done,mp:tgt[1],bp:tgt[2]}),cap('Opwarmkromme'))};
};

/* ============================================================
   10. COHESIE, ADHESIE, CAPILLAIRE WERKING
   ============================================================ */
GEN.co=(sup,niv)=>{
  const v=pick(['def','sit','sit','sit','cap']);
  if(v==='def'){ const c=Math.random()<.5;
    return {key:'d'+c,label:c?'Cohesie = dezelfde soort':'Adhesie = andere soort',prompt:`<div class="ask">Hoe heet de aantrekkingskracht tussen</div><div class="big">${c?'dezelfde soort moleculen':'een andere soort moleculen'}</div>`,
      steps:[ch('Kies',[{v:'cohesie'},{v:'adhesie'},{v:'capillaire werking'}],c?'cohesie':'adhesie',{hint:'Ezelsbruggetje: COhesie = COöperatief (samen met je eigen soort). ADhesie = Andere soort.',why:c?'Cohesie: moleculen van dezelfde soort trekken elkaar aan.':'Adhesie: moleculen van een andere soort trekken elkaar aan, bijvoorbeeld water en glas.'})],
      view:()=>vSVG(meniscusSVG(c?'blad':'hol'),cap(c?'Waterdruppels: water trekt water aan.':'Water kruipt omhoog langs het glas.'))}; }
  if(v==='sit'){ const s=pick([
      {k:'blad',q:'Waterdruppels blijven bolle druppels op een blad.',r:'meer cohesie dan adhesie',why:'Het water trekt zichzelf sterker aan dan het blad: de druppel blijft bol.'},
      {k:'hol',q:'Water in een glazen buisje kruipt aan de randen omhoog (holle rand).',r:'meer adhesie dan cohesie',why:'Water wordt sterk aangetrokken door het glas: de rand kruipt omhoog.'},
      {k:'bol',q:'Kwik in een glazen buisje heeft een bolle rand.',r:'meer cohesie dan adhesie',why:'Kwik trekt zichzelf veel sterker aan dan het glas: een bolle rand. Een druppel kwik blijft ook een bolletje.'},
      {k:'draad',q:'Een waterdruppel hangt aan een draad.',r:'zowel cohesie als adhesie',why:'Het water hecht aan de draad (adhesie) en blijft één druppel (cohesie).'},
    ]);
    return {key:'s'+s.k,label:s.q.replace(/\.$/,''),prompt:`<div class="ask">Wat is hier het sterkst?</div><div class="big" style="font-size:1.4rem">${esc(s.q)}</div>`,
      steps:[ch('Kies',[{v:'meer cohesie dan adhesie'},{v:'meer adhesie dan cohesie'},{v:'zowel cohesie als adhesie'}],s.r,{wide:1,hint:'Cohesie: de vloeistof trekt zichzelf aan. Adhesie: de vloeistof trekt aan het andere materiaal.',why:s.why})],
      view:()=>vSVG(meniscusSVG(s.k),cap(s.q))}; }
  const s=pick([['Water stijgt vanzelf omhoog in een dun glazen buisje.','capillaire werking'],['Keukenpapier zuigt gemorst water op.','capillaire werking'],['Water gaat vanzelf omhoog door de stengel van een plant.','capillaire werking'],['Koffie trekt omhoog in een suikerklontje.','capillaire werking']]);
  return {key:'c'+s[0],label:s[0].replace(/\.$/,''),prompt:`<div class="ask">Hoe heet dit verschijnsel?</div><div class="big" style="font-size:1.4rem">${esc(s[0])}</div>`,
    steps:[ch('Kies',[{v:'capillaire werking'},{v:'cohesie'},{v:'condenseren'}],s[1],{why:'Cohesie en adhesie samen zorgen in een dun buisje voor capillaire werking: de vloeistof gaat vanzelf omhoog.'}),
      ch('In welk buisje stijgt het water het hoogst?',[{v:'in het dunne buisje'},{v:'in het dikke buisje'},{v:'even hoog'}],'in het dunne buisje',{predict:1,wide:1,why:'Hoe dunner het buisje, hoe hoger het water stijgt.'})],
    view:Q=>vSVG(Q.st.tested||Q.done?meniscusSVG('cap'):`<svg viewBox="0 0 240 260"><rect x="30" y="170" width="180" height="70" fill="#4747c8" opacity=".85"/><rect x="70" y="170" width="18" height="70" fill="#4747c8" opacity=".85"/><rect x="150" y="170" width="34" height="70" fill="#4747c8" opacity=".85"/><path d="M28 120 L28 242 L212 242 L212 120 M68 20 L68 200 M90 20 L90 200 M148 90 L148 200 M186 90 L186 200" fill="none" stroke="var(--ink)" stroke-width="3"/><text x="79" y="14" text-anchor="middle" font-size="12" fill="var(--ink)">dun</text><text x="167" y="84" text-anchor="middle" font-size="12" fill="var(--ink)">dik</text></svg>`,cap('Capillaire werking'))};
};

/* ============================================================
   11. GAS IN EEN AFGESLOTEN RUIMTE (vmbo, zonder mol)
   ============================================================ */
const GASV=[
 {q:'Je verwarmt het gas. Het volume blijft gelijk.',to:{T:520},r:'hoger',rd:'De deeltjes bewegen sneller en botsen vaker en harder tegen de wand.'},
 {q:'Je koelt het gas af. Het volume blijft gelijk.',from:{T:450},to:{T:250},r:'lager',rd:'De deeltjes bewegen langzamer en botsen minder vaak en minder hard tegen de wand.'},
 {q:'Je duwt de zuiger naar beneden. De temperatuur blijft gelijk.',to:{V:.5},r:'hoger',rd:'De deeltjes hebben minder ruimte en botsen vaker tegen de wand.'},
 {q:'Je trekt de zuiger omhoog. De temperatuur blijft gelijk.',from:{V:.5},to:{V:1},r:'lager',rd:'De deeltjes hebben meer ruimte en botsen minder vaak tegen de wand.'},
 {q:'Je pompt er meer gas bij. Volume en temperatuur blijven gelijk.',to:{n:60},r:'hoger',rd:'Er zijn meer deeltjes, dus er zijn meer botsingen tegen de wand.'},
 {q:'Je laat er gas uit ontsnappen. Volume en temperatuur blijven gelijk.',from:{n:50},to:{n:20},r:'lager',rd:'Er zijn minder deeltjes, dus er zijn minder botsingen tegen de wand.'},
];
GEN.gasv=(sup,niv)=>{
  const s=pick(GASV); const base=Object.assign({V:1,T:293,n:30},s.from||{}), end=Object.assign({},base,s.to);
  const rOpts=shuffle(GASV.map(x=>x.rd).filter((x,i,a)=>a.indexOf(x)===i)).filter(x=>x!==s.rd).slice(0,2).concat([s.rd]);
  const ctx=pick([null,null,'fiets','spuit']);
  return {key:'g'+s.q,label:s.q.split('.')[0],prompt:`<div class="ask">Voorspel: wat gebeurt er met de druk?</div><div class="big" style="font-size:1.4rem">${esc(s.q)}</div>`,
    steps:[ch('De druk wordt …',[{v:'hoger'},{v:'lager'},{v:'gelijk'}],s.r,{predict:1,why:''}),ch('Waarom?',shuffle(rOpts).map(x=>({v:x})),s.rd,{wide:1,hint:'Druk ontstaat doordat gasdeeltjes tegen de wand botsen.',why:'Druk ontstaat door botsingen van de deeltjes tegen de wand. Meer en hardere botsingen = hogere druk.'})],
    view:Q=>({html:'<canvas class="gcan"></canvas>',cap:cap(Q.st.tested?(s.r==='hoger'?'De druk is hoger geworden.':'De druk is lager geworden.'):'Kijk naar de wijzer van de drukmeter.'),
      after:el=>{ const g=new GasBox(el.querySelector('canvas'),Object.assign({},base,{fixedV:!(s.to.V||s.from&&s.from.V)})); if(Q.st.tested){ let k=0; const tgt=end, st0=Object.assign({},base); const tick=()=>{ if(!el.isConnected) return; k=Math.min(1,k+.02); g.set({V:st0.V+(tgt.V-st0.V)*k,T:st0.T+(tgt.T-st0.T)*k,n:st0.n+(tgt.n-st0.n)*k}); if(k<1) window.OefenlabAnimatie.frame(tick); }; window.OefenlabAnimatie.timeout(()=>window.OefenlabAnimatie.frame(tick),300); } }})};
};
