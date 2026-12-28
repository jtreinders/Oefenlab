/* Goniometrielab: hellingen, tangens, sinus en cosinus in rechthoekige driehoeken. */
const RAD=Math.PI/180,sin=g=>Math.sin(g*RAD),cos=g=>Math.cos(g*RAD),tan=g=>Math.tan(g*RAD);
const asin=x=>Math.asin(x)/RAD,acos=x=>Math.acos(x)/RAD,atan=x=>Math.atan(x)/RAD;
const T=.061; // tolerantie bij afronden op één decimaal
const VH_NAAM={sin:'sinus',cos:'cosinus',tan:'tangens'};
const graden=g=>`${nl(r1(g))}°`;
// Een rechthoekige driehoek met de rechte hoek bij hoekpunt 2. h = 0 (hoek A) of 1 (hoek B) is de hoek waar het om gaat.
function maakDh(alfa,h,schuin){
  const o=schuin*sin(alfa),a=schuin*cos(alfa),len=[0,0,schuin];len[h]=o;len[1-h]=a;
  const n=kies(LETTERS),rot=kies([0,0,90,180,270,25,200,330]);
  return {n,h,alfa,len,rot,O:zn(n,h),A:zn(n,1-h),S:zn(n,2),hoek:n[h]};
}
function beeldDh(d,labels,boogTekst,extra={}){
  return rechth(d.len[0],d.len[1],d.rot,d.n,labels,{boog:{i:d.h,t:boogTekst},...extra,alt:`Rechthoekige driehoek ${d.n.join('')}, rechte hoek bij ${d.n[2]}`});
}
// labels in de volgorde van de zijden tegenover hoek 0, 1, 2
function lbl(d,o,a,s){const L=[null,null,null];L[d.h]=o;L[1-d.h]=a;L[2]=s;return L;}
const radDiag=(waarde,juist)=>Math.abs(waarde-juist)>T?[[waarde,'Staat je rekenmachine op graden? Zet hem op D (degrees).',T]]:[];

/* ---------- Oefenen ---------- */
function vBenoemen(){
  const d=maakDh(rnd(20,70),rnd(0,1),rnd(5,9));
  const vraag=kies(['overstaand','aanliggend']);
  const opts=[{t:d.O,r:'overstaand'},{t:d.A,r:'aanliggend'},{t:d.S,r:'schuin'}];
  const uitleg={overstaand:`ligt tegenover hoek ${d.hoek}`,aanliggend:`zit vast aan hoek ${d.hoek} en aan de rechte hoek`,schuin:'ligt tegenover de rechte hoek'};
  const stap=(r,t)=>({t,type:'keuze',hint:r==='overstaand'?`De overstaande rechthoekszijde ligt tegenover hoek ${d.hoek}; hij raakt hoek ${d.hoek} niet.`:`De aanliggende rechthoekszijde zit vast aan hoek ${d.hoek}. Het is niet de schuine zijde.`,
    opts:hussel(opts.map(o=>({t:o.t,ok:o.r===r,f:`${o.t} ${uitleg[o.r]}: dat is de ${o.r==='schuin'?'schuine zijde':o.r+'e rechthoekszijde'}.`}))),uit:`${r==='overstaand'?d.O:d.A} is de ${r}e rechthoekszijde van hoek ${d.hoek}.`});
  return {tag:'zijden benoemen',ask:`Driehoek ${d.n.join('')} heeft een rechte hoek bij ${d.n[2]}. Bekijk hoek ${d.hoek}.`,big:`Welke zijde is de ${vraag}e rechthoekszijde van hoek ${d.hoek}?`,cap:['Zijden bij een hoek','Overstaand, aanliggend of schuin: het hangt af van de hoek.'],
    scene:fa=>beeldDh(d,fa>=2?lbl(d,`${d.O} (overstaand)`,`${d.A} (aanliggend)`,`${d.S} (schuin)`):[null,null,null],`hoek ${d.hoek}`),
    steps:[stap(vraag,`De ${vraag}e rechthoekszijde`),stap(vraag==='overstaand'?'aanliggend':'overstaand',`En de ${vraag==='overstaand'?'aanliggende':'overstaande'} rechthoekszijde?`)],
    res:`Hoek ${d.hoek}: overstaand ${d.O}, aanliggend ${d.A}`};
}
function hellingBeeld(hor,ver,lab,txt){return rechth(hor,ver,0,['top','voet',''],lab,{boog:{i:1,t:txt},alt:'Helling als rechthoekige driehoek'});}
function vHelling(){
  if(Math.random()<.5){
    const hor=kies([50,80,100,120,150,200,250,400]),ver=r1(hor*rnd(3,18)/100),g=ver/hor;
    return {tag:'helling berekenen',ask:`Een weg stijgt ${nl(ver)} m over een horizontale afstand van ${hor} m.`,big:'Bereken het hellingsgetal en het hellingspercentage.',cap:['Helling','hellingsgetal = verticaal : horizontaal'],
      scene:fa=>hellingBeeld(hor,ver,[`${hor} m`,`${nl(ver)} m`,null],fa>=2?`${nl(r1(g*100))}%`:'?'),
      steps:[{t:'Hellingsgetal',type:'getal',hint:'Deel de verticale afstand door de horizontale afstand.',velden:[{l:'hellingsgetal',a:g,tol:.0051,toon:nl(r2(g))}],diag:[[hor/ver,'Je hebt het omgekeerd gedeeld: verticaal : horizontaal.',.06]],tip:`${nl(ver)} : ${hor}`,uit:`${nl(ver)} : ${hor} = ${nl(Math.round(g*1000)/1000)}`},
        {t:'Hellingspercentage',type:'getal',hint:'Vermenigvuldig het hellingsgetal met 100.',velden:[{l:'percentage',a:g*100,tol:.6,e:'%',toon:nl(r1(g*100))}],tip:'hellingsgetal × 100',uit:`${nl(r1(g*100))}%`}],
      res:`helling ${nl(r1(g*100))}%`};}
  const p=rnd(3,15),hor=kies([200,300,500,800,1200]),ver=p/100*hor;
  return {tag:'stijging berekenen',ask:`Een weg heeft een helling van ${p}%.`,big:`Hoeveel meter stijgt de weg over een horizontale afstand van ${hor} m?`,cap:['Helling','verticaal = hellingsgetal × horizontaal'],
    scene:fa=>hellingBeeld(hor,ver,[`${hor} m`,fa>=2?`${nl(ver)} m`:'?',null],`${p}%`),
    steps:[{t:'Hellingsgetal',tussen:true,type:'getal',hint:'Deel het percentage door 100.',velden:[{l:'hellingsgetal',a:p/100}],tip:`${p} : 100`,uit:`${p}% geeft hellingsgetal ${nl(p/100)}`},
      {t:'Stijging',type:'getal',hint:'verticaal = hellingsgetal × horizontaal',velden:[{l:'stijging',a:ver,tol:.06,e:'m'}],diag:[[hor/(p/100),'Vermenigvuldig, niet delen.',.5],[p*hor,'Deel het percentage eerst door 100.',.5]],tip:`${nl(p/100)} × ${hor}`,uit:`${nl(p/100)} × ${hor} = ${nl(ver)} m`}],
    res:`${p}% over ${hor} m: ${nl(ver)} m`};
}
function vTangens(){
  const alfa=rnd(15,75),d=maakDh(alfa,rnd(0,1),1);const k=r1(rnd(30,120)/10),zoekO=Math.random()<.6;
  const o=zoekO?k*tan(alfa):k,a=zoekO?k:k/tan(alfa),schaal=o;d.len[d.h]=o;d.len[1-d.h]=a;d.len[2]=Math.hypot(o,a);
  const doel=zoekO?o:a,gevr=zoekO?d.O:d.A,gegeven=zoekO?d.A:d.O;
  const opts=hussel([{t:`tan ${d.hoek} = ${d.O} / ${d.A}`,ok:true},{t:`tan ${d.hoek} = ${d.A} / ${d.O}`,f:'Bij de tangens staat de overstaande zijde boven.'},{t:`tan ${d.hoek} = ${d.O} / ${d.S}`,f:'Dat is de sinus. Bij de tangens gebruik je de twee rechthoekszijden.'}]);
  return {tag:'zijde met tangens',ask:`In driehoek ${d.n.join('')} is hoek ${d.n[2]} recht, ∠${d.hoek} = ${alfa}° en ${gegeven} = ${nl(k)}.`,big:`Bereken ${gevr}. Rond af op één decimaal.`,cap:['Tangens','tan = overstaand : aanliggend'],
    scene:fa=>beeldDh(d,lbl(d,zoekO?(fa>=2?`≈ ${nl(r1(o))}`:'?'):nl(k),zoekO?nl(k):(fa>=2?`≈ ${nl(r1(a))}`:'?'),null),`${alfa}°`),
    steps:[{t:'Kies de verhouding',tussen:true,type:'keuze',hint:`De twee rechthoekszijden doen mee: dat is de tangens.`,opts,uit:`tan ${d.hoek} = ${d.O} / ${d.A}`},
      {t:`Bereken ${gevr}`,type:'getal',hint:zoekO?`${d.O} = tan ${alfa}° × ${nl(k)}`:`${d.A} = ${nl(k)} : tan ${alfa}°`,velden:[{l:gevr,a:doel,tol:T,toon:nl(r1(doel))}],
        diag:[...(zoekO?[[k/tan(alfa),'Je hebt gedeeld. De onbekende staat boven de breukstreep: vermenigvuldig.',T]]:[[k*tan(alfa),'Je hebt vermenigvuldigd. De onbekende staat onder de breukstreep: deel.',T]]),...radDiag(zoekO?k*Math.tan(alfa):k/Math.tan(alfa),doel)],
        tip:zoekO?`tan ${alfa}° × ${nl(k)}`:`${nl(k)} : tan ${alfa}°`,uit:`${gevr} = ${zoekO?`tan ${alfa}° × ${nl(k)}`:`${nl(k)} : tan ${alfa}°`} ≈ ${nl(r1(doel))}`}],
    res:`${gevr} ≈ ${nl(r1(doel))}`};
}
function vSinCos(){
  const alfa=rnd(15,75),d=maakDh(alfa,rnd(0,1),r1(rnd(40,130)/10)),s=d.len[2],o=d.len[d.h],a=d.len[1-d.h];
  const soort=kies(['o','a','s_o','s_a']),fn=soort==='o'||soort==='s_o'?'sin':'cos';
  const gegeven={o:[d.S,s],a:[d.S,s],s_o:[d.O,r1(o)],s_a:[d.A,r1(a)]}[soort];
  // bij s_o en s_a rekenen we met de afgeronde gegeven zijde
  const k=gegeven[1],doel=soort==='o'?k*sin(alfa):soort==='a'?k*cos(alfa):soort==='s_o'?k/sin(alfa):k/cos(alfa);
  const gevr={o:d.O,a:d.A,s_o:d.S,s_a:d.S}[soort],boven=soort==='o'||soort==='a';
  const f=`${fn} ${d.hoek} = ${fn==='sin'?d.O:d.A} / ${d.S}`;
  const L=lbl(d,soort==='o'?'?':soort==='s_o'?nl(k):null,soort==='a'?'?':soort==='s_a'?nl(k):null,boven?nl(k):'?');
  return {tag:fn==='sin'?'zijde met sinus':'zijde met cosinus',ask:`In driehoek ${d.n.join('')} is hoek ${d.n[2]} recht, ∠${d.hoek} = ${alfa}° en ${gegeven[0]} = ${nl(k)}.`,big:`Bereken ${gevr}. Rond af op één decimaal.`,cap:['Sinus en cosinus','sin = overstaand : schuin · cos = aanliggend : schuin'],
    scene:fa=>beeldDh(d,fa>=2?L.map(x=>x==='?'?`≈ ${nl(r1(doel))}`:x):L,`${alfa}°`),
    steps:[{t:'Kies de verhouding',tussen:true,type:'keuze',hint:`Welke twee zijden doen mee: ${gegeven[0]} en ${gevr}? Is een van beide de schuine zijde?`,
        opts:hussel([{t:'sinus',ok:fn==='sin',f:fn==='cos'?'De aanliggende zijde en de schuine zijde: dat is de cosinus.':''},{t:'cosinus',ok:fn==='cos',f:'De overstaande zijde en de schuine zijde: dat is de sinus.'},{t:'tangens',ok:false,f:'Bij de tangens doet de schuine zijde niet mee.'}]),uit:f},
      {t:`Bereken ${gevr}`,type:'getal',hint:boven?`${gevr} = ${fn} ${alfa}° × ${nl(k)}`:`${gevr} = ${nl(k)} : ${fn} ${alfa}°`,velden:[{l:gevr,a:doel,tol:T,toon:nl(r1(doel))}],
        diag:[...(boven?[[k/(fn==='sin'?sin(alfa):cos(alfa)),'Je hebt gedeeld. De onbekende staat boven de breukstreep: vermenigvuldig.',T],[k*(fn==='sin'?cos(alfa):sin(alfa)),`Gebruik de ${VH_NAAM[fn]}, niet de ${fn==='sin'?'cosinus':'sinus'}.`,T]]:[[k*(fn==='sin'?sin(alfa):cos(alfa)),'Je hebt vermenigvuldigd. De schuine zijde staat onder de breukstreep: deel.',T]]),
          ...radDiag(boven?k*(fn==='sin'?Math.sin(alfa):Math.cos(alfa)):k/(fn==='sin'?Math.sin(alfa):Math.cos(alfa)),doel)],
        tip:boven?`${fn} ${alfa}° × ${nl(k)}`:`${nl(k)} : ${fn} ${alfa}°`,uit:`${gevr} = ${boven?`${fn} ${alfa}° × ${nl(k)}`:`${nl(k)} : ${fn} ${alfa}°`} ≈ ${nl(r1(doel))}`}],
    res:`${gevr} ≈ ${nl(r1(doel))}`};
}
function vHoek(){
  const d=maakDh(rnd(15,75),rnd(0,1),1);const o=r1(rnd(20,110)/10),a=r1(rnd(20,110)/10);d.len[d.h]=o;d.len[1-d.h]=a;const s0=Math.hypot(o,a),s=r1(s0+rnd(0,1)*.1);
  const paar=kies(['tan','sin','cos']);let zij,alfa;
  if(paar==='tan'){zij=[[d.O,o],[d.A,a]];alfa=atan(o/a);d.len[2]=Math.hypot(o,a);}
  else{const S=Math.max(s,r1(Math.max(o,a)+.3));d.len[2]=S;if(paar==='sin'){zij=[[d.O,o],[d.S,S]];alfa=asin(o/S);}else{zij=[[d.A,a],[d.S,S]];alfa=acos(a/S);}
    // houd de tekening kloppend met de berekende hoek
    d.len[d.h]=S*sin(alfa);d.len[1-d.h]=S*cos(alfa);}
  const ratio=paar==='tan'?zij[0][1]/zij[1][1]:zij[0][1]/zij[1][1],inv={tan:'tan⁻¹',sin:'sin⁻¹',cos:'cos⁻¹'}[paar];
  const L=lbl(d,null,null,null);zij.forEach(([nm,v])=>{const i=nm===d.O?d.h:nm===d.A?1-d.h:2;L[i]=`${nm} = ${nl(v)}`;});
  return {tag:'hoek berekenen',ask:`In driehoek ${d.n.join('')} is hoek ${d.n[2]} recht, ${zij.map(z=>`${z[0]} = ${nl(z[1])}`).join(' en ')}.`,big:`Bereken ∠${d.hoek}. Rond af op één decimaal.`,cap:['Hoek berekenen','Bereken de verhouding en gebruik de inverse.'],
    scene:fa=>beeldDh(d,L,fa>=3?graden(alfa):'?'),
    steps:[{t:'Kies de verhouding',tussen:true,type:'keuze',hint:`Welke zijden ken je, gezien vanuit hoek ${d.hoek}? Overstaand, aanliggend of schuin?`,
        opts:['sin','cos','tan'].map(x=>({t:`${x} ${d.hoek} = ${x==='sin'?d.O+' / '+d.S:x==='cos'?d.A+' / '+d.S:d.O+' / '+d.A}`,ok:x===paar,f:`Dan heb je ${x==='tan'?d.O+' en '+d.A:x==='sin'?d.O+' en '+d.S:d.A+' en '+d.S} nodig. Kijk welke zijden je kent.`})),uit:`${paar} ${d.hoek} = ${nl(zij[0][1])} / ${nl(zij[1][1])}`},
      {t:'Bereken de verhouding',tussen:true,type:'getal',hint:'Deel de twee zijden. Laat de uitkomst in je rekenmachine staan.',velden:[{l:`${paar} ${d.hoek}`,a:ratio,tol:.0051,toon:nl(Math.round(ratio*1000)/1000)}],diag:[[1/ratio,'Je hebt omgekeerd gedeeld.',.006]],tip:`${nl(zij[0][1])} : ${nl(zij[1][1])}`,uit:`${paar} ${d.hoek} = ${nl(Math.round(ratio*1000)/1000)}`},
      {t:`Bereken ∠${d.hoek}`,type:'getal',hint:`Gebruik ${inv} op je rekenmachine (SHIFT ${paar}).`,velden:[{l:`∠${d.hoek}`,a:alfa,tol:T,e:'°',toon:nl(r1(alfa))}],
        diag:[[90-alfa,'Je hebt de andere hoek berekend. Kijk vanuit hoek '+d.hoek+'.',T],[ratio,`Dit is de verhouding. Gebruik nog ${inv}.`,.006],...(paar==='tan'?[]:[])],
        tip:`${inv}(${nl(Math.round(ratio*1000)/1000)})`,uit:`∠${d.hoek} = ${inv}(${nl(Math.round(ratio*1000)/1000)}) ≈ ${graden(alfa)}`}],
    res:`∠${d.hoek} ≈ ${graden(alfa)}`};
}
function vToepassen(){
  const soort=kies(['weg','ladder','vlieger']);
  if(soort==='weg'){const p=rnd(4,25),alfa=atan(p/100);
    return {tag:'hellingshoek',ask:`Een weg heeft een helling van ${p}%.`,big:'Bereken de hellingshoek. Rond af op één decimaal.',cap:['Hellingshoek','tan(hellingshoek) = hellingsgetal'],
      scene:fa=>hellingBeeld(100,p,['100',String(p),null],fa>=2?graden(alfa):'?'),
      steps:[{t:'Hellingsgetal',tussen:true,type:'getal',hint:'Deel het percentage door 100.',velden:[{l:'hellingsgetal',a:p/100}],tip:`${p} : 100`,uit:`${nl(p/100)}`},
        {t:'Hellingshoek',type:'getal',hint:'Het hellingsgetal is de tangens van de hellingshoek. Gebruik tan⁻¹.',velden:[{l:'hoek',a:alfa,tol:T,e:'°',toon:nl(r1(alfa))}],diag:[[p,'Een helling van 10% is geen hoek van 10°. Gebruik tan⁻¹.',.5],[asin(p/100),'Gebruik de tangens: verticaal en horizontaal zijn rechthoekszijden.',T]],tip:`tan⁻¹(${nl(p/100)})`,uit:`tan⁻¹(${nl(p/100)}) ≈ ${graden(alfa)}`}],
      res:`${p}% ≈ ${graden(alfa)}`};}
  if(soort==='ladder'){const L=r1(rnd(30,70)/10),voet=r1(rnd(6,18)/10),alfa=acos(voet/L),h=Math.sqrt(L*L-voet*voet);
    return {tag:'ladder',ask:`Een ladder van ${nl(L)} m staat tegen een muur. De voet staat ${nl(voet)} m van de muur.`,big:'Hoe groot is de hoek tussen de ladder en de grond? Rond af op één decimaal.',cap:['Ladder tegen de muur','Grond en muur maken een rechte hoek.'],
      scene:fa=>driehoek({pts:[[0,h],[voet,0],[0,0]],namen:['','',''],zijden:[`${nl(voet)} m`,null,`${nl(L)} m`],recht:2,boog:{i:1,t:fa>=2?graden(alfa):'?'},alt:'Ladder tegen een muur'}),
      steps:[{t:'Kies de verhouding',tussen:true,type:'keuze',hint:'Vanuit de hoek bij de grond: de afstand tot de muur ligt aan de hoek, de ladder is schuin.',opts:hussel([{t:'cosinus',ok:true},{t:'sinus',f:'De afstand tot de muur zit vast aan de hoek: aanliggend.'},{t:'tangens',f:'De ladder is de schuine zijde; die doet bij de tangens niet mee.'}]),uit:`cos = ${nl(voet)} / ${nl(L)}`},
        {t:'Bereken de hoek',type:'getal',hint:`cos⁻¹(${nl(voet)} : ${nl(L)})`,velden:[{l:'hoek',a:alfa,tol:T,e:'°',toon:nl(r1(alfa))}],diag:[[90-alfa,'Dit is de hoek bij de muur.',T]],tip:`cos⁻¹(${nl(voet)} : ${nl(L)})`,uit:`≈ ${graden(alfa)}`}],
      res:`ladder: ${graden(alfa)}`};}
  const L=rnd(30,90),alfa=rnd(25,65),h=L*sin(alfa);
  return {tag:'vlieger',ask:`Een vlieger hangt aan een touw van ${L} m. Het touw maakt een hoek van ${alfa}° met de grond.`,big:'Hoe hoog hangt de vlieger (boven de hand)? Rond af op één decimaal.',cap:['Vlieger','Het touw is de schuine zijde.'],
    scene:fa=>driehoek({pts:[[L*cos(alfa),h],[0,0],[L*cos(alfa),0]],namen:['vlieger','hand',''],zijden:[null,fa>=1?`≈ ${nl(r1(h))} m`:'?',`${L} m`].map((x,i)=>i===0?x:x),recht:2,boog:{i:1,t:`${alfa}°`},alt:'Vlieger aan een touw'}),
    steps:[{t:'Bereken de hoogte',type:'getal',hint:'De hoogte ligt tegenover de hoek, het touw is schuin: sinus.',velden:[{l:'hoogte',a:h,tol:T,e:'m',toon:nl(r1(h))}],diag:[[L*cos(alfa),'Dat is de afstand over de grond. De hoogte is overstaand: gebruik de sinus.',T],[L*tan(alfa),'Het touw is de schuine zijde: gebruik de sinus.',T]],tip:`sin ${alfa}° × ${L}`,uit:`sin ${alfa}° × ${L} ≈ ${nl(r1(h))} m`}],
    res:`vlieger ≈ ${nl(r1(h))} m`};
}
function vRuimte(){
  const l=rnd(3,10),b=rnd(2,8),h=rnd(2,10),soort=kies(['AG','BG','AG']);
  if(soort==='AG'){const ac=Math.hypot(l,b),hk=atan(h/ac);
    return {tag:'hoek in de ruimte',ask:`Balk ABCD.EFGH heeft AB = ${l}, BC = ${b} en CG = ${h}.`,big:'Bereken de hoek tussen AG en het grondvlak (∠GAC). Rond af op één decimaal.',cap:['Goniometrie in de ruimte','Zoek een rechthoekige driehoek: hier driehoek ACG met de rechte hoek bij C.'],
      scene:fa=>balk(l,b,h,fa,[`AB = ${l}`,`BC = ${b}`,`CG = ${h}`],{lijnen:[...(fa>=1?[[0,2,'p-diag']]:[]),[0,6,'p-diag2'],...(fa>=1?[[2,6,'p-diag']]:[])],hoek:{i:0,t:fa>=2?graden(hk):'?',dx:44,dy:-6}}),
      steps:[{t:'Bereken AC',tussen:true,type:'getal',hint:'AC is de diagonaal van het grondvlak. Driehoek ABC is rechthoekig bij B: gebruik Pythagoras.',velden:[{l:'AC',a:ac,tol:T,toon:nl(r1(ac))}],diag:[[l+b,'Gebruik Pythagoras: AC² = AB² + BC².',T]],tip:`√(${l}² + ${b}²)`,uit:`AC = √${l*l+b*b} ≈ ${nl(r1(ac))}`},
        {t:'Bereken de hoek',type:'getal',hint:'In driehoek ACG is CG overstaand en AC aanliggend vanuit A: gebruik de tangens.',velden:[{l:'∠GAC',a:hk,tol:T,e:'°',toon:nl(r1(hk))}],diag:[[90-hk,'Dat is de hoek bij G. Kijk vanuit A.',T],[atan(h/l),'Gebruik AC, niet AB: de hoek ligt in driehoek ACG.',T],[atan(ac/h),'Je hebt de zijden omgewisseld: tan = overstaand : aanliggend.',T]],tip:`tan⁻¹(${h} : ${nl(r2(ac))})`,uit:`∠GAC = tan⁻¹(${h} : ${nl(r2(ac))}) ≈ ${graden(hk)}`}],
      res:`∠GAC ≈ ${graden(hk)}`};}
  const hk=atan(h/b);
  return {tag:'hoek in de ruimte',ask:`Balk ABCD.EFGH heeft AB = ${l}, BC = ${b} en CG = ${h}.`,big:'Bereken de hoek tussen BG en het grondvlak (∠GBC). Rond af op één decimaal.',cap:['Goniometrie in de ruimte','Driehoek BCG is rechthoekig bij C.'],
    scene:fa=>balk(l,b,h,fa,[`AB = ${l}`,`BC = ${b}`,`CG = ${h}`],{lijnen:[[1,6,'p-diag2']],hoek:{i:1,t:fa>=1?graden(hk):'?',dx:30,dy:-10}}),
    steps:[{t:'Bereken de hoek',type:'getal',hint:'Vanuit B: CG is overstaand, BC is aanliggend.',velden:[{l:'∠GBC',a:hk,tol:T,e:'°',toon:nl(r1(hk))}],diag:[[90-hk,'Dat is de hoek bij G. Kijk vanuit B.',T],[atan(h/l),'Gebruik BC, niet AB.',T]],tip:`tan⁻¹(${h} : ${b})`,uit:`∠GBC = tan⁻¹(${h} : ${b}) ≈ ${graden(hk)}`}],
    res:`∠GBC ≈ ${graden(hk)}`};
}
const svgBeeld=(binnen,alt,vb='0 0 600 300')=>({svg:binnen,vb,alt});
const sT=(x,y,t,a='middle',w='')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="currentColor" font-size="20"${w?` font-weight="${w}"`:''}>${t}</text>`;
const sL=(x1,y1,x2,y2,d='',b=3)=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="currentColor" stroke-width="${b}"${d?` stroke-dasharray="${d}"`:''}/>`;

/* ---------- Kijkhoek (4 TL: 6O) ---------- */
function vKijkhoek(){
  const C=kies([{wat:'een vuurtoren',H:[30,40,52]},{wat:'een windmolen',H:[60,80,100]},{wat:'een flatgebouw',H:[24,36,45]}]),H=kies(C.H),oog=kies([1.5,1.6,1.8]),d=kies([20,35,50,80,120]);
  const hoek=Math.atan((H-oog)/d)*180/Math.PI,heel=Math.round(hoek);
  const sx=Math.min(480/d,220/H),bx=60,by=260,tx=bx+d*sx,ty=by-H*sx,oy=by-Math.max(oog*sx,14);
  return {tag:'kijkhoek',ask:`Je staat ${d} m van ${C.wat} van ${H} m hoog. Je ogen zijn ${nl(oog)} m boven de grond.`,big:'Onder welke hoek kijk je omhoog naar de top? Rond af op hele graden.',cap:['Kijkhoek','Teken de rechthoekige driehoek vanaf je ogen: horizontaal naar het gebouw en schuin naar de top.'],
    scene:fa=>svgBeeld(sL(30,by,570,by)+sL(tx,by,tx,ty,'',6)+sL(bx,by,bx,oy,'',4)+sL(bx,oy,tx,oy,'6 6',2)+(fa>=1?sL(bx,oy,tx,ty,'',2):'')+sT((bx+tx)/2,by+28,`${d} m`)+sT(tx+12,(by+ty)/2,`${H} m`,'start')+sT(bx+50,oy-8,fa>=2?`${heel}°`:'?','start'),'Kijkhoek naar de top'),
    steps:[{t:'Hoogte boven je ogen',tussen:true,type:'getal',hint:`De rechthoekige driehoek begint bij je ogen: ${H} − ${nl(oog)}.`,velden:[{l:'m',a:H-oog}],diag:[[H,'Je ogen zitten niet op de grond: trek de ooghoogte eraf.']],uit:`${nl(H-oog)} m`},
      {t:'De kijkhoek',type:'getal',hint:`Je kent overstaand (${nl(H-oog)}) en aanliggend (${d}): gebruik tan⁻¹.`,velden:[{l:'hoek (°)',a:heel,tol:.5}],diag:[[Math.round(Math.atan(H/d)*180/Math.PI),'Gebruik de hoogte boven je ogen, niet de hele hoogte.',.4],[Math.round(90-hoek),'Dat is de hoek bij de top. Je zoekt de hoek bij je ogen.',.4]],
        tip:`tan α = ${nl(H-oog)} : ${d}`,uit:`α = tan⁻¹(${nl(H-oog)} : ${d}) ≈ ${heel}°`}],
    res:`kijkhoek ≈ ${heel}°`};
}

/* ---------- Hulplijn tekenen (vwo 3, 6.5B) ---------- */
function hulpBeeld(P,Q,R,lab,mat,hulp,alt,hoek,dn='D'){
  // P, Q onderaan, R boven; hulp = voetpunt D of null; hoek = tekst bij hoekpunt P
  let o='';
  if(hoek){const u=(a)=>{const dx=a[0]-P[0],dy=a[1]-P[1],l=Math.hypot(dx,dy);return [dx/l,dy/l];},a=u(Q),c=u(R),m=[a[0]+c[0],a[1]+c[1]],ml=Math.hypot(...m);o+=sT(f1(P[0]+m[0]/ml*46),f1(P[1]+m[1]/ml*46+7),hoek);}
  o+=sL(P[0],P[1],Q[0],Q[1])+sL(Q[0],Q[1],R[0],R[1])+sL(R[0],R[1],P[0],P[1]);
  o+=sT(P[0]-14,P[1]+8,lab[0],'end','700')+sT(Q[0]+14,Q[1]+8,lab[1],'start','700')+sT(R[0],R[1]-12,lab[2],'middle','700');
  if(hulp){o+=sL(R[0],R[1],hulp[0],hulp[1],'7 6',2)+`<polyline points="${hulp[0]+14},${hulp[1]} ${hulp[0]+14},${hulp[1]-14} ${hulp[0]},${hulp[1]-14}" fill="none" stroke="currentColor" stroke-width="2"/>`+sT(hulp[0]-8,hulp[1]+24,dn,'end','700');}
  mat.forEach(m=>o+=sT(m[0],m[1],m[2],m[3]||'middle'));
  return svgBeeld(o,alt,'0 0 600 330');
}
function vHulplijn(){
  const n=kies(LETTERS),[A,B,C]=n,Dn=['D','H','P','S'].find(x=>!n.includes(x));
  if(Math.random()<.5){
    const s=rnd(5,14),al=rnd(25,70),ad=s*cos(al),ab=2*ad,h=s*sin(al),sc=Math.min(200/ab,170/h)*1.0;
    const P=[300-ab*sc/2,250],Q=[300+ab*sc/2,250],R=[300,250-h*sc],D=[300,250];
    return {tag:'hulplijn: gelijkbenig',ask:`Driehoek ${A}${B}${C} is gelijkbenig met ${A}${C} = ${B}${C} = ${s} en ∠${A} = ∠${B} = ${al}°.`,big:`Bereken ${A}${B}. Rond af op één decimaal.`,
      cap:['Hulplijn tekenen','Er is geen rechte hoek. Teken eerst een hulplijn die een rechthoekige driehoek maakt.'],
      scene:fa=>hulpBeeld(P,Q,R,[A,B,C],[[(P[0]+R[0])/2-14,(P[1]+R[1])/2,String(s),'end'],[(Q[0]+R[0])/2+14,(Q[1]+R[1])/2,String(s),'start'],[300,312,fa>=2?`${A}${B} ≈ ${nl(r1(ab))}`:`${A}${B} = ?`]],fa>=1?D:null,`Gelijkbenige driehoek ${A}${B}${C}`,`${al}°`,Dn),
      steps:[{t:'Welke hulplijn?',type:'keuze',hint:'Je wilt een rechte hoek. Welke lijn staat loodrecht op een zijde?',
          opts:hussel([{t:`de hoogtelijn ${C}${Dn}, loodrecht op ${A}${B}`,ok:true},{t:`de lijn van ${A} naar het midden van ${B}${C}`,f:'Die lijn maakt geen rechte hoek. Je hebt een rechthoekige driehoek nodig.'},{t:'geen hulplijn nodig',f:'Sinus, cosinus en tangens werken alleen in een rechthoekige driehoek. Die is er nog niet.'}]),uit:`${C}${Dn} staat loodrecht op ${A}${B}. In een gelijkbenige driehoek ligt D precies in het midden van ${A}${B}.`},
        {t:`${A}${Dn}`,tussen:true,type:'getal',hint:`In driehoek ${A}${Dn}${C} ken je de schuine zijde ${A}${C} = ${s} en ∠${A}. ${A}${Dn} is aanliggend: gebruik de cosinus.`,velden:[{l:`${A}${Dn}`,a:ad,tol:T,toon:nl(r1(ad))}],diag:[[s*sin(al),`Je gebruikte de sinus. ${A}${Dn} ligt aan de hoek vast: aanliggend, dus cosinus.`,T]],tip:`${A}${Dn} = cos ${al}° × ${s}`,uit:`${A}${Dn} = cos ${al}° × ${s} ≈ ${nl(r1(ad))}`},
        {t:`${A}${B}`,type:'getal',hint:`${Dn} ligt in het midden van ${A}${B}. Dus ${A}${B} = 2 × ${A}${Dn}.`,velden:[{l:`${A}${B}`,a:ab,tol:T*2,toon:nl(r1(ab))}],diag:[[ad,`Dat is ${A}${Dn}, de helft van ${A}${B}.`,T]],tip:`2 × ${nl(r1(ad))}`,uit:`${A}${B} = 2 × cos ${al}° × ${s} ≈ ${nl(r1(ab))}`}],
      res:`${A}${B} ≈ ${nl(r1(ab))}`};}
  let b,c,al;do{b=rnd(5,12);c=rnd(8,16);al=rnd(30,70);}while(b*cos(al)>c-2);const h=b*sin(al),ax=b*cos(al),opp=c*h/2,sc=Math.min(440/Math.max(c,ax),190/h);
  const P=[80,250],Q=[80+c*sc,250],R=[80+ax*sc,250-h*sc],D=[R[0],250];
  return {tag:'hulplijn: oppervlakte',ask:`In driehoek ${A}${B}${C} is ${A}${B} = ${c}, ${A}${C} = ${b} en ∠${A} = ${al}°.`,big:'Bereken de oppervlakte van de driehoek. Rond af op één decimaal.',
    cap:['Hulplijn tekenen','Voor de oppervlakte heb je de hoogte nodig. Teken de hoogtelijn: dan ontstaat een rechthoekige driehoek.'],
    scene:fa=>hulpBeeld(P,Q,R,[A,B,C],[[(P[0]+Q[0])/2,312,`${A}${B} = ${c}`],[(P[0]+R[0])/2-12,(P[1]+R[1])/2,String(b),'end']].concat(fa>=2?[[R[0]+10,(R[1]+250)/2,`≈ ${nl(r1(h))}`,'start']]:[]),fa>=1?D:null,`Driehoek ${A}${B}${C}`,`${al}°`,Dn),
    steps:[{t:'Welke hulplijn?',type:'keuze',hint:'Voor de oppervlakte heb je de hoogte nodig.',opts:hussel([{t:`de hoogtelijn ${C}${Dn}, loodrecht op ${A}${B}`,ok:true},{t:`de lijn van ${C} naar het midden van ${A}${B}`,f:`Dat is een zwaartelijn. Die staat niet loodrecht op ${A}${B}: het is geen hoogte.`},{t:'geen hulplijn nodig',f:'Zonder hoogte kun je de oppervlakte niet berekenen.'}]),uit:`De hoogtelijn ${C}${Dn} maakt driehoek ${A}${Dn}${C} rechthoekig.`},
      {t:`Hoogte ${C}${Dn}`,tussen:true,type:'getal',hint:`In driehoek ${A}${Dn}${C}: ${A}${C} = ${b} is schuin, ${C}${Dn} is overstaand bij ∠${A}. Gebruik de sinus.`,velden:[{l:`${C}${Dn}`,a:h,tol:T,toon:nl(r1(h))}],diag:[[b*cos(al),`Je gebruikte de cosinus. ${C}${Dn} ligt tegenover hoek ${A}: overstaand, dus sinus.`,T]],tip:`${C}${Dn} = sin ${al}° × ${b}`,uit:`${C}${Dn} = sin ${al}° × ${b} ≈ ${nl(r1(h))}`},
      {t:'Oppervlakte',type:'getal',hint:`Oppervlakte = ½ × basis × hoogte = ½ × ${c} × ${C}${Dn}. Reken met de niet-afgeronde hoogte.`,velden:[{l:'oppervlakte',a:opp,tol:.06*Math.max(1,c/4),toon:nl(r1(opp))}],diag:[[c*h,'Vergeet de ½ niet.',.5]],tip:`½ × ${c} × ${nl(r2(h))}`,uit:`oppervlakte = ½ × ${c} × sin ${al}° × ${b} ≈ ${nl(r1(opp))}`}],
    res:`oppervlakte ≈ ${nl(r1(opp))}`};
}

const LEVELS=[
  {id:1,title:'Zijden benoemen',ex:'overstaand · aanliggend · schuin',desc:'Benoem de zijden bij een hoek.',maak:vBenoemen},
  {id:2,title:'Hellingen',ex:'verticaal : horizontaal',desc:'Reken met hellingsgetal en hellingspercentage.',maak:vHelling},
  {id:3,title:'Zijde met de tangens',ex:'tan = o / a',desc:'Bereken een rechthoekszijde met de tangens.',maak:vTangens},
  {id:4,title:'Zijde met sinus of cosinus',ex:'sin = o / s · cos = a / s',desc:'Kies sinus of cosinus en bereken een zijde.',maak:vSinCos},
  {id:5,title:'Hoek berekenen',ex:'sin⁻¹ · cos⁻¹ · tan⁻¹',desc:'Bereken een hoek met de inverse op je rekenmachine.',maak:vHoek},
  {id:6,title:'Toepassen',ex:'weg, ladder, vlieger',desc:'Zoek de rechthoekige driehoek in een situatie.',maak:vToepassen},
  {id:10,title:'Kijkhoek',ex:'tan α = hoogte boven je ogen : afstand',desc:'Bereken onder welke hoek je omhoog kijkt.',maak:vKijkhoek},
  {id:11,niv:['havo', 'vwo'],title:'Hulplijn tekenen',ex:'maak zelf een rechte hoek',desc:'Teken een hoogtelijn en reken in de rechthoekige driehoek.',maak:vHulplijn},
  {id:8,title:'In de ruimte',ex:'zoek de rechthoekige driehoek',desc:'Bereken een hoek in een balk.',maak:vRuimte},
  {id:7,niv:['havo', 'vwo'],title:'Alles door elkaar',ex:'welke verhouding past?',desc:'Alle onderdelen door elkaar.',maak:()=>kies([vBenoemen,vHelling,vTangens,vSinCos,vHoek,vToepassen,vRuimte,vKijkhoek,vHulplijn])()},
  {id:9,niv:['vmbo'],title:'Alles door elkaar',ex:'welke aanpak past?',desc:'Zijden, hellingen, tangens, sinus, cosinus, hoeken en de ruimte door elkaar.',maak:()=>kies([vBenoemen,vHelling,vTangens,vSinCos,vHoek,vToepassen,vRuimte,vKijkhoek])()},
];
const VB_DH={n:['A','B','C'],h:0,rot:0,len:[3,4,5]};
const startBeeld=()=>beeldDh(VB_DH,['overstaand','aanliggend','schuin'],'hoek A');

/* ---------- Vrij proberen ---------- */
let V=Object.assign({modus:'dh',hoek:35,s:8,h:0,p:12},lees('vrij',{}));
function renderVrij(){
  const m=V.modus;
  $('#left').innerHTML=`<section class="card">${vrijKop('<p>Verander de hoek en de lengte van de schuine zijde. Kijk hoe de zijden veranderen, en dat sin, cos en tan alleen van de hoek afhangen.</p>','Verander de hoek en kijk wat er met de verhoudingen gebeurt.')}
    <div class="pick"><h3>Kies wat je onderzoekt</h3><span class="seg" role="group" aria-label="Wat onderzoek je">${[['dh','Driehoek'],['helling','Helling']].map(([k,t])=>`<button type="button" data-modus="${k}" aria-pressed="${m===k}">${t}</button>`).join('')}</span></div>
    ${m==='dh'?schuif('hoek','hoek',1,89,1,V.hoek)+schuif('s','schuin',2,12,.5,V.s)+`<div class="actions"><button type="button" class="chipbtn" id="vh" aria-pressed="${V.h===1}">Kijk vanuit hoek B</button></div>`:schuif('p','%',0,100,1,V.p)}
    <table class="telling"><tbody id="vtab"></tbody></table></section>`;
  $('#left').querySelectorAll('[data-modus]').forEach(b=>b.onclick=()=>{V.modus=b.dataset.modus;renderVrij();$(`[data-modus="${V.modus}"]`).focus();});
  if($('#vh'))$('#vh').onclick=()=>{V.h=V.h?0:1;$('#vh').setAttribute('aria-pressed',String(V.h===1));vrijBeeld();};
  $('#left').querySelectorAll('input[type=range]').forEach(s=>s.oninput=()=>{V[s.id.slice(2)]=+s.value;$('#o_'+s.id.slice(2)).textContent=nl(+s.value);vrijBeeld();});
  vrijBeeld();
}
function vrijBeeld(){
  bewaar('vrij',V);const rw=(a,b)=>`<tr><td>${a}</td><td>${b}</td></tr>`;
  if(V.modus==='helling'){const p=V.p,alfa=atan(p/100);
    toon(hellingBeeld(100,Math.max(p,.5),['horizontaal 100','verticaal '+p,null],graden(alfa)));
    $('#vtab').innerHTML=rw('hellingsgetal',`${p} : 100 = ${nl(p/100)}`)+rw('hellingspercentage',`${p}%`)+rw('hellingshoek',`tan⁻¹(${nl(p/100)}) ≈ ${graden(alfa)}`)+rw('let op','100% is een hoek van 45°, niet van 90°');
    caption('Helling en hoek','Een helling van '+p+'% is een hoek van '+graden(alfa)+'.');return;}
  const ang=V.hoek,d={n:['A','B','C'],h:V.h,rot:0,len:[0,0,V.s]},o=V.s*sin(ang),a=V.s*cos(ang);d.len[d.h]=o;d.len[1-d.h]=a;
  const O=zn(d.n,d.h),A=zn(d.n,1-d.h),S=zn(d.n,2),H=d.n[d.h];
  toon(beeldDh(d,lbl(d,`${O} ≈ ${nl(r2(o))}`,`${A} ≈ ${nl(r2(a))}`,`${S} = ${nl(V.s)}`),`${ang}°`));
  $('#vtab').innerHTML=rw(`sin ${H}`,`${O} / ${S} = ${nl(r2(o))} / ${nl(V.s)} ≈ ${nl(Math.round(sin(ang)*1000)/1000)}`)+rw(`cos ${H}`,`${A} / ${S} ≈ ${nl(Math.round(cos(ang)*1000)/1000)}`)+rw(`tan ${H}`,`${O} / ${A} ≈ ${nl(Math.round(tan(ang)*1000)/1000)}`);
  caption(`Hoek ${H} = ${ang}°`,'Maak de schuine zijde langer: de verhoudingen blijven gelijk.');
}

/* ---------- Uitleg ---------- */
const D=(h,rot=0)=>({n:['A','B','C'],h,rot,len:[3,4,5]});
const WALKS=[
  {n:'Zijden benoemen',s:[
    {id:'vanuit-hoek',t:'Kijk vanuit een hoek',p:'In driehoek ABC is hoek C recht. Kijk vanuit <b>hoek A</b>. De zijde tegenover A heet de <b>overstaande</b> rechthoekszijde: BC.',sc:()=>beeldDh(D(0),['overstaand',null,null],'hoek A')},
    {id:'aanliggend',t:'Aanliggend en schuin',p:'De rechthoekszijde die aan hoek A vastzit, is de <b>aanliggende</b> rechthoekszijde: AC. De zijde tegenover de rechte hoek is altijd de <b>schuine</b> zijde: AB.',sc:()=>beeldDh(D(0),['overstaand','aanliggend','schuin'],'hoek A')},
    {id:'vanuit-b',t:'Vanuit hoek B',p:'Kijk je vanuit <b>hoek B</b>, dan wisselen overstaand en aanliggend. Nu is AC overstaand en BC aanliggend. De schuine zijde blijft AB.',sc:()=>beeldDh(D(1),['aanliggend','overstaand','schuin'],'hoek B')}]},
  {n:'Helling',s:[
    {id:'hellingsgetal',t:'Hellingsgetal',p:'Een weg stijgt 12 m over 200 m horizontaal. Het <b>hellingsgetal</b> is verticaal : horizontaal = 12 : 200 = <b>0,06</b>.',sc:()=>hellingBeeld(200,12,['200 m','12 m',null],'?')},
    {id:'hellingspercentage',t:'Hellingspercentage',p:'Vermenigvuldig met 100: de helling is <b>6%</b>. Op een verkeersbord staat 6%.',sc:()=>hellingBeeld(200,12,['200 m','12 m',null],'6%')},
    {id:'hellingshoek',t:'Hellingshoek',p:'Het hellingsgetal is de <b>tangens</b> van de hellingshoek. tan⁻¹(0,06) ≈ <b>3,4°</b>. Een helling van 6% is dus geen hoek van 6°.',sc:()=>hellingBeeld(200,12,['200 m','12 m',null],'3,4°')}]},
  {n:'Tangens',s:[
    {id:'tangens',t:'De verhouding',p:'Bij een vaste hoek is overstaand : aanliggend altijd hetzelfde getal. Dat heet de <b>tangens</b>: <b>tan A = overstaand / aanliggend</b>.',sc:()=>beeldDh(D(0),['o','a',null],'hoek A')},
    {id:'boven-streep',t:'Zijde boven de streep',p:'∠A = 35° en AC = 6. Bereken BC. tan 35° = BC / 6, dus BC = tan 35° × 6 ≈ <b>4,2</b>.',sc:()=>beeldDh({n:['A','B','C'],h:0,rot:0,len:[6*tan(35),6,6/cos(35)]},['BC = ?','AC = 6',null],'35°')},
    {id:'onder-streep',t:'Zijde onder de streep',p:'Staat de onbekende onder de streep, dan deel je: tan 35° = 5 / AC, dus AC = 5 : tan 35° ≈ <b>7,1</b>.',sc:()=>beeldDh({n:['A','B','C'],h:0,rot:0,len:[5,5/tan(35),5/sin(35)]},['BC = 5','AC = ?',null],'35°')}]},
  {n:'Sinus en cosinus',s:[
    {id:'sin-cos',t:'Twee nieuwe verhoudingen',p:'Doet de schuine zijde mee, dan gebruik je de <b>sinus</b> of de <b>cosinus</b>.<br>sin A = overstaand / schuin<br>cos A = aanliggend / schuin',sc:()=>beeldDh(D(0),['o','a','s'],'hoek A')},
    {id:'sin-voorbeeld',t:'Voorbeeld',p:'∠A = 40° en AB = 9. Bereken BC: overstaand en schuin, dus sinus. BC = sin 40° × 9 ≈ <b>5,8</b>. AC = cos 40° × 9 ≈ <b>6,9</b>.',sc:()=>beeldDh({n:['A','B','C'],h:0,rot:0,len:[9*sin(40),9*cos(40),9]},['≈ 5,8','≈ 6,9','AB = 9'],'40°')}]},
  {n:'Hoek berekenen',s:[
    {id:'verhouding-uitrekenen',t:'Verhouding uitrekenen',p:'BC = 4 en AB = 7. Gevraagd: ∠A. BC is overstaand en AB is schuin: <b>sin A = 4 / 7</b> ≈ 0,571.',sc:()=>beeldDh({n:['A','B','C'],h:0,rot:0,len:[4,Math.sqrt(33),7]},['BC = 4',null,'AB = 7'],'?')},
    {id:'inverse',t:'Inverse',p:'Met de <b>inverse</b> zoek je de hoek bij de verhouding: ∠A = sin⁻¹(4 / 7) ≈ <b>34,8°</b>. Op de rekenmachine: SHIFT sin. Zet hem op graden (D).',sc:()=>beeldDh({n:['A','B','C'],h:0,rot:0,len:[4,Math.sqrt(33),7]},['BC = 4',null,'AB = 7'],'34,8°')}]},
  {n:'Toepassen',s:[
    {id:'ladder',t:'Zoek de rechthoekige driehoek',p:'Een ladder van 5 m staat tegen een muur. De voet staat 1,5 m van de muur. Muur en grond maken een <b>rechte hoek</b>. De ladder is de schuine zijde.',sc:()=>beeldDh({n:['V','T','M'],h:0,rot:0,len:[Math.sqrt(25-2.25),1.5,5]},['muur',"1,5 m",'ladder 5 m'],'?')},
    {id:'kies-verhouding',t:'Kies de verhouding',p:'Gevraagd: de hoek tussen ladder en grond. Bekend: aanliggend (1,5) en schuin (5). Dus <b>cos</b>: cos α = 1,5 / 5 = 0,3. α = cos⁻¹(0,3) ≈ <b>72,5°</b>.',sc:()=>beeldDh({n:['V','T','M'],h:0,rot:0,len:[Math.sqrt(25-2.25),1.5,5]},['muur','1,5 m','ladder 5 m'],'≈ 72,5°')},
    {id:'kijkhoek',t:'Kijkhoek',p:'Je staat 30 m van een toren van 21,5 m. Je ogen zijn op 1,5 m. Begin de driehoek bij <b>je ogen</b>: hoogteverschil 21,5 − 1,5 = 20. tan α = 20 / 30, dus α ≈ <b>33,7°</b>.',sc:()=>svgBeeld(sL(30,260,570,260)+sL(480,260,480,40,'',6)+sL(60,260,60,236,'',4)+sL(60,236,480,236,'6 6',2)+sL(60,236,480,40,'',2)+sT(270,288,'30 m')+sT(492,150,'20 m boven je ogen','start')+sT(110,228,'α','start'),'Kijkhoek vanaf ooghoogte')}]},
  {n:'Hulplijn tekenen',s:[
    {id:'geen-rechte-hoek',t:'Geen rechte hoek?',p:'Sinus, cosinus en tangens werken alleen in een <b>rechthoekige</b> driehoek. Heeft de driehoek geen rechte hoek, teken dan eerst een <b>hulplijn</b>: meestal een hoogtelijn, loodrecht op een zijde.',sc:()=>hulpBeeld([110,250],[490,250],[300,80],['A','B','C'],[[190,160,'10','end'],[410,160,'10','start']],null,'Gelijkbenige driehoek zonder rechte hoek','40°')},
    {id:'hoogtelijn',t:'Teken de hoogtelijn',p:'In de gelijkbenige driehoek ABC teken je de hoogtelijn CD. Nu is driehoek ADC rechthoekig, en D ligt in het midden van AB.',sc:()=>hulpBeeld([110,250],[490,250],[300,80],['A','B','C'],[[190,160,'10','end'],[410,160,'10','start']],[300,250],'Gelijkbenige driehoek met hoogtelijn CD','40°')},
    {id:'in-stappen',t:'Reken in stappen',p:'AD = cos 40° × 10 ≈ 7,66. AB = 2 × AD ≈ <b>15,3</b>. Rond pas aan het eind af.',sc:()=>hulpBeeld([110,250],[490,250],[300,80],['A','B','C'],[[190,160,'10','end'],[410,160,'10','start'],[300,312,'AB ≈ 15,3']],[300,250],'AB is ongeveer 15,3','40°')}]},
  {n:'In de ruimte',s:[
    {id:'ruimte-driehoek',t:'Zoek een rechthoekige driehoek',p:'In balk ABCD.EFGH zoek je de hoek tussen AG en het grondvlak. Driehoek ACG is rechthoekig bij C: de ribbe CG staat loodrecht op het grondvlak.',sc:()=>beeldDh({n:['A','G','C'],h:0,rot:0,len:[3,5,Math.sqrt(34)]},['CG = 3','AC = 5',null],'?')},
    {id:'grondvlak',t:'Eerst een zijde in het grondvlak',p:'Is AC niet gegeven, bereken die dan eerst met Pythagoras in het grondvlak: AC² = AB² + BC². Bij AB = 4 en BC = 3 is AC = 5.',sc:()=>beeldDh({n:['A','C','B'],h:0,rot:0,len:[3,4,5]},['BC = 3','AB = 4','AC = 5'],'')},
    {id:'ruimte-hoek',t:'Bereken de hoek',p:'CG = 3 is overstaand, AC = 5 aanliggend: tan α = 3 / 5. α = tan⁻¹(0,6) ≈ <b>31,0°</b>.',sc:()=>beeldDh({n:['A','G','C'],h:0,rot:0,len:[3,5,Math.sqrt(34)]},['CG = 3','AC = 5',null],'≈ 31,0°')}]},
  {n:'SOS CAS TOA',s:[
    {id:'sos-cas-toa',t:'Ezelsbruggetje',p:'<b>SOS</b>: sinus = overstaand / schuin. <b>CAS</b>: cosinus = aanliggend / schuin. <b>TOA</b>: tangens = overstaand / aanliggend.',sc:()=>beeldDh(D(0),['o','a','s'],'hoek A')},
    {id:'zo-kies-je',t:'Zo kies je',p:'1. Markeer de hoek. 2. Welke twee zijden doen mee (gegeven en gevraagd)? 3. Benoem ze vanuit de hoek. 4. Kies de verhouding met precies die twee zijden.',sc:()=>beeldDh(D(0,30),['o','a','s'],'hoek A')}]},
  {n:'Veelgemaakte fouten',s:[
    {id:'fout-graden',t:"Rekenmachine op graden",p:"Staat je rekenmachine op RAD, dan krijg je onzin. Zet hem op <b>DEG</b> (graden). Controle: tan 45° = 1.",sc:()=>foutBeeld("tan 30 ≈ −6,41 (RAD)","tan 30° ≈ 0,577 (DEG)")},
    {id:'fout-verhouding',t:"De goede verhouding",p:"Kijk vanuit de hoek: <b>s</b>in = <b>o</b>verstaand : <b>s</b>chuin, <b>c</b>os = <b>a</b>anliggend : <b>s</b>chuin, <b>t</b>an = <b>o</b>verstaand : <b>a</b>anliggend.",sc:()=>foutBeeld("sin α = aanliggend : schuin","sin α = overstaand : schuin")},
    {id:'fout-inverse',t:"Hoek terugrekenen",p:"tan α = 0,75. De hoek vind je met de <b>inverse</b>: α = tan⁻¹(0,75) ≈ 36,9°.",sc:()=>foutBeeld("α = tan(0,75)","α = tan⁻¹(0,75) ≈ 36,9°")}]},
];
const LAB={id:'goniometrielab',uitlegNiv:{havo:['geen-rechte-hoek','hoogtelijn','in-stappen']},NIVEAUS:[['vmbo','vmbo'],['havo','havo'],['vwo','vwo']],titel:'Sinus, cosinus, tangens',LEVELS,startBeeld,startCap:'Goniometrie',WALKS,HULP,renderVrij,
  leerpadNoot:'Eerst de stelling van Pythagoras? Die oefen je bij <a href="pythagoraslab.html">Stelling van Pythagoras</a>.',
  uitlegInfo:['Wat is goniometrie?','Goniometrie betekent hoekmeting. Je rekent met de verhoudingen tussen de zijden van een rechthoekige driehoek om hoeken en zijden te vinden.'],
  doelen:['Je kunt bij een hoek de overstaande en aanliggende rechthoekszijde en de schuine zijde aanwijzen.','Je kunt rekenen met hellingsgetal en hellingspercentage.','Je kunt met de tangens een zijde en een hellingshoek berekenen.','Je kunt met de sinus en de cosinus een zijde berekenen.','Je kunt met de inverse sinus, cosinus en tangens een hoek berekenen.','Je kunt kiezen welke verhouding je nodig hebt.','Je kunt hoeken berekenen in een balk.'],
  opRij:`<table><thead><tr><th>Verhouding</th><th>Zijden</th></tr></thead><tbody>
    <tr><td>sin A</td><td>overstaand / schuin (SOS)</td></tr>
    <tr><td>cos A</td><td>aanliggend / schuin (CAS)</td></tr>
    <tr><td>tan A</td><td>overstaand / aanliggend (TOA)</td></tr></tbody></table>
    <p class="hand">Onbekende boven de streep: vermenigvuldig. Onbekende onder de streep: deel. Hoek gevraagd: inverse (SHIFT).</p>`};
