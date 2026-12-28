/* Sinusregel en cosinusregel: zijden, hoeken en oppervlakte in willekeurige driehoeken; het geval met twee driehoeken; hoogte en koers. */
const TOL=.061,GR=['α','β','γ'];
const NAMEN=[['A','B','C'],['A','B','C'],['P','Q','R'],['K','L','M'],['D','E','F']];
/* ---------- een driehoek ----------
   h = hoeken en z = zijden, zijde i ligt tegenover hoek i. */
const metHoeken=(h0,h1,i,zi)=>{const h=[h0,h1,180-h0-h1],k=zi/sin(h[i]);return {h,z:h.map((g,j)=>j===i?zi:k*sin(g))};};
const metZijden=z=>({z,h:[0,1,2].map(i=>{const [a,b,c]=[z[i],z[(i+1)%3],z[(i+2)%3]];return acos((b*b+c*c-a*a)/(2*b*c));})});
const metZHZ=(b,c,al)=>metZijden([Math.sqrt(b*b+c*c-2*b*c*cos(al)),b,c]);
function hoekpunten(d,rot=0,spiegel=1){return [[0,0],[d.z[2],0],[d.z[1]*cos(d.h[0]),d.z[1]*sin(d.h[0])*spiegel]].map(p=>draaiP(p,rot));}
/* Teken driehoek d. o = {n: namen, z: teksten bij de zijden, h: teksten bij de hoeken, hl: gemarkeerde zijde, rot, spiegel, extra(K,P)} */
function dhBeeld(d,o={}){
  const P=hoekpunten(d,o.rot||0,o.spiegel||1),n=o.n||['A','B','C'],zw=maal(1/3,plus(plus(P[0],P[1]),P[2])),z=o.z||[],h=o.h||[];
  return meetvlak(P.concat(o.mee?o.mee(P):[]),K=>K.vorm(P)+(o.hl!=null?K.lijn(P[(o.hl+1)%3],P[(o.hl+2)%3],'m-hl'):'')+
    P.map((p,i)=>h[i]!=null?K.hoek(p,P[(i+1)%3],P[(i+2)%3],h[i],{r:34}):'').join('')+(o.extra?o.extra(K,P):'')+
    P.map((p,i)=>z[i]!=null?K.zijde(P[(i+1)%3],P[(i+2)%3],z[i],{weg:p,af:19}):'').join('')+
    P.map((p,i)=>{const w=min(p,zw),l=lengte(w)||1;return K.tekst(p,n[i],{dx:w[0]/l*24,dy:-w[1]/l*24+7,c:'m-letter'});}).join(''),{alt:o.alt||`Driehoek ${n.join('')}`,marge:64});
}
const stand=()=>({rot:kies([0,0,20,75,140,200,250,320]),spiegel:kies([1,-1])});
const klein=(n,i)=>n[i].toLowerCase(),L3=f=>[0,1,2].map(f);
const graadfout=(rad,juist,t=TOL)=>Number.isFinite(rad)&&Math.abs(rad-juist)>t*2?[[rad,'Staat je rekenmachine op graden? Zet hem op D (degrees).',t]]:[];
const sinR=x=>Math.sin(x),cosR=x=>Math.cos(x);

/* ---------- 1. De namen en de regel ---------- */
function vNamen(){
  const n=kies(NAMEN.slice(1)),d=metHoeken(rnd(40,80),rnd(35,65),0,6),st=stand(),i=rnd(0,2),j=(i+rnd(1,2))%3,k=3-i-j,z=x=>klein(n,x),br=(a,b)=>`${a} / sin ${b}`;
  const zijdeNaam=x=>[n[(x+1)%3],n[(x+2)%3]].sort().join('');
  return {tag:'namen en sinusregel',ask:`Bekijk driehoek ${n.join('')}.`,big:`Welke zijde heet ${z(i)}? En hoe schrijf je de sinusregel op?`,cap:['Namen in een driehoek','Een zijde en de hoek ertegenover hebben dezelfde letter.'],
    scene:fa=>dhBeeld(d,{n,...st,h:L3(x=>x===i?'':null),z:fa?L3(z):[],hl:fa?i:null}),
    steps:[{t:`Zijde ${z(i)}`,type:'keuze',hint:`Zijde ${z(i)} ligt tegenover hoek ${n[i]}. Hij raakt hoekpunt ${n[i]} dus niet.`,opts:hussel(L3(x=>({t:zijdeNaam(x),ok:x===i,f:`${zijdeNaam(x)} zit vast aan hoekpunt ${n[i]}. Zoek de zijde aan de overkant.`}))),uit:`${z(i)} = ${zijdeNaam(i)}, de zijde tegenover hoek ${n[i]}.`},
      {t:'De sinusregel',type:'keuze',hint:'Elke zijde deel je door de sinus van de hoek ertegenover.',opts:hussel([{t:`${br(z(i),n[i])} = ${br(z(j),n[j])}`,ok:true},{t:`${br(z(i),n[j])} = ${br(z(j),n[i])}`,f:'Hier staan een zijde en een andere hoek bij elkaar. Een zijde hoort bij de hoek ertegenover.'},{t:`${z(i)} · sin ${n[i]} = ${z(j)} · sin ${n[j]}`,f:'Je deelt door de sinus. Bij een grotere hoek hoort een grotere zijde.'}]),uit:`${br(z(i),n[i])} = ${br(z(j),n[j])} = ${br(z(k),n[k])}`}],
    res:`${z(i)} = ${zijdeNaam(i)}`};
}
/* ---------- 2. Zijde met de sinusregel ---------- */
function vZijde(){
  let h0,h1;do{h0=rnd(25,110);h1=rnd(25,100);}while(h0+h1>150||h0===90||h1===90||h0+h1===90||Math.min(Math.abs(h0-h1),Math.abs(180-h0-2*h1),Math.abs(180-2*h0-h1))<6);
  const n=kies(NAMEN),st=stand(),p=hussel([0,1,2]),h=[];h[p[0]]=h0;h[p[1]]=h1;h[p[2]]=180-h0-h1;
  const gz=r1(rnd(30,120)/10),i=p[0],derde=Math.random()<.45,j=derde?p[2]:p[1],bek=[p[0],p[1]],d=metHoeken(h[0],h[1],i,gz),x=d.z[j],z=y=>klein(n,y);
  const som=`${nl(gz)} · sin ${h[j]}° : sin ${h[i]}°`;
  const steps=[];
  if(derde)steps.push({t:`Bereken hoek ${n[j]}`,tussen:true,type:'getal',hint:`Zijde ${z(j)} ligt tegenover hoek ${n[j]}. Die hoek ken je nog niet. Samen zijn de hoeken 180°.`,velden:[{l:`∠${n[j]}`,a:h[j],e:'°'}],diag:[[h0+h1,'Dit is de som van de twee andere hoeken. Trek die van 180 af.']],tip:`180 − ${h0} − ${h1}`,uit:`∠${n[j]} = 180° − ${h0}° − ${h1}° = ${h[j]}°`});
  steps.push({t:'Vul de sinusregel in',tussen:true,type:'keuze',hint:`Je kent zijde ${z(i)} en hoek ${n[i]}: dat is een compleet paar. Zoek ${z(j)} bij hoek ${n[j]}.`,
    opts:hussel([{t:`${z(j)} / sin ${h[j]}° = ${nl(gz)} / sin ${h[i]}°`,ok:true},{t:`${z(j)} / sin ${h[i]}° = ${nl(gz)} / sin ${h[j]}°`,f:'De hoeken staan verwisseld. Elke zijde hoort bij de hoek ertegenover.'},{t:`${z(j)} / ${h[j]} = ${nl(gz)} / ${h[i]}`,f:'Een hoek die twee keer zo groot is, geeft geen zijde die twee keer zo groot is. Je hebt de sinus nodig.'}]),uit:`${z(j)} = ${som}`});
  steps.push({t:`Bereken ${z(j)}`,type:'getal',hint:`Vermenigvuldig links en rechts met de sinus van ${h[j]}°. Rond pas aan het eind af.`,velden:[{l:z(j),a:x,tol:TOL,toon:rondaf(x)}],
    diag:[[gz*sin(h[i])/sin(h[j]),'De sinussen staan verwisseld. Controleer: bij de grootste hoek hoort de grootste zijde.',TOL],[gz*h[j]/h[i],'Je rekende met de hoeken zelf. Neem eerst de sinus.',TOL],...graadfout(gz*sinR(h[j])/sinR(h[i]),x)],tip:som,uit:`${z(j)} = ${som} ≈ ${rondaf(x)}`});
  const nh=derde?1:0;
  return {tag:'zijde met de sinusregel',ask:`In driehoek ${n.join('')} is ∠${n[bek[0]]} = ${h[bek[0]]}°, ∠${n[bek[1]]} = ${h[bek[1]]}° en ${z(i)} = ${nl(gz)}.`,big:`Bereken ${z(j)}. Rond af op één decimaal.`,cap:['Sinusregel','a / sin A = b / sin B = c / sin C'],
    scene:fa=>dhBeeld(d,{n,...st,h:L3(y=>bek.includes(y)?h[y]+'°':nh&&fa>=1?h[y]+'°':null),z:L3(y=>y===i?nl(gz):y===j?(fa>=2+nh?`≈ ${rondaf(x)}`:'?'):null)}),steps,res:`${z(j)} ≈ ${rondaf(x)}`};
}
/* ---------- 3. Hoek met de sinusregel (de gegeven hoek ligt tegenover de langste van de twee zijden: één antwoord) ---------- */
function vHoek(){
  const n=kies(NAMEN),st=stand(),[i,j,k]=hussel([0,1,2]);let al,a,b,s,be;
  do{al=rnd(35,125);a=r1(rnd(50,130)/10);b=r1(rnd(25,125)/10);s=b*sin(al)/a;be=asin(s);}while(al===90||b>a-.4||be<14||180-al-be<14);
  const h=[];h[i]=al;h[j]=be;h[k]=180-al-be;const d=metHoeken(h[0],h[1],i,a),z=y=>klein(n,y),derde=Math.random()<.35;
  const steps=[{t:`Bereken sin ${n[j]}`,tussen:true,type:'getal',hint:`${nl(b)} / sin ${n[j]} = ${nl(a)} / sin ${al}°. Dus sin ${n[j]} = ${nl(b)} · sin ${al}° : ${nl(a)}.`,velden:[{l:`sin ${n[j]}`,a:s,tol:.0051,toon:nl(Math.round(s*1000)/1000)}],
      diag:[[a*sin(al)/b,'De zijden staan verwisseld. Een sinus is nooit groter dan 1.',.006]],tip:`${nl(b)} · sin ${al}° : ${nl(a)}`,uit:`sin ${n[j]} ≈ ${nl(Math.round(s*1000)/1000)}`},
    {t:`Bereken ∠${n[j]}`,type:'getal',hint:`Gebruik sin⁻¹. Zijde ${z(j)} is korter dan ${z(i)}, dus ∠${n[j]} is kleiner dan ∠${n[i]}: een scherpe hoek.`,velden:[{l:`∠${n[j]}`,a:be,tol:TOL,e:'°',toon:rondaf(be)}],
      diag:[[s,'Dit is de sinus van de hoek. Gebruik nog sin⁻¹.',.006],[180-be,`Die hoek past niet: samen met ${al}° kom je boven 180°.`,TOL],[al*b/a,'Je rekende met de hoeken zelf. Neem eerst de sinus.',TOL]],tip:`sin⁻¹(${nl(b)} · sin ${al}° : ${nl(a)})`,uit:`∠${n[j]} ≈ ${graden(be)}`}];
  if(derde)steps.push({t:`Bereken ∠${n[k]}`,type:'getal',hint:'De drie hoeken zijn samen 180°.',velden:[{l:`∠${n[k]}`,a:h[k],tol:.11,e:'°',toon:rondaf(h[k])}],tip:`180 − ${al} − ${rondaf(be)}`,uit:`∠${n[k]} ≈ 180° − ${al}° − ${graden(be)} = ${graden(h[k])}`});
  return {tag:'hoek met de sinusregel',ask:`In driehoek ${n.join('')} is ∠${n[i]} = ${al}°, ${z(i)} = ${nl(a)} en ${z(j)} = ${nl(b)}.`,big:`Bereken ∠${n[derde?k:j]}. Rond af op één decimaal.`,cap:['Hoek met de sinusregel','Eerst de sinus van de hoek, dan sin⁻¹.'],
    scene:fa=>dhBeeld(d,{n,...st,h:L3(y=>y===i?al+'°':y===j?(fa>=2?graden(be):'?'):fa>=3?graden(h[k]):null),z:L3(y=>y===i?nl(a):y===j?nl(b):null)}),steps,res:`∠${n[derde?k:j]} ≈ ${graden(derde?h[k]:be)}`};
}
/* ---------- 4. Nul, één of twee driehoeken ---------- */
// Hoek A links onder, C boven, zijde a hangt aan C en zwaait naar de onderlijn.
function zwaaiBeeld(al,b,a,{toonB=true,cirkel=true,tekst=true,l=''}={}){
  const A=[0,0],C=pool(b,al),hg=b*sin(al),w=Math.sqrt(Math.max(0,a*a-hg*hg)),r=a>=hg-1e-9?[C[0]-w,C[0]+w].filter((x,i,q)=>x>.02&&(i===0||Math.abs(x-q[0])>1e-6)):[],rechts=Math.max(b*1.25,(r.at(-1)||0)*1.12,C[0]+a*.6);
  return meetvlak([[-.05*b,-.12*b],[rechts,C[1]*1.05],[C[0],C[1]*1.05]],K=>K.lijn(A,[rechts,0],'m-hulp')+(toonB?r.map((x,i)=>K.vorm([A,[x,0],C],i===0&&r.length>1?'m-vlak2':'m-vlak')).reverse().join(''):'')+
    K.lijn(A,C)+K.hoek(A,[1,0],C,`${nl(al)}°`,{r:40})+(cirkel&&toonB?K.boog(C,a,-170,0,'m-hulp'):'')+(toonB&&!r.length?K.lijn(C,[C[0],C[1]-a],'m-lijn2'):'')+
    (tekst?K.zijde(A,C,`b = ${nl(b)}`,{weg:[rechts,0]}):'')+(toonB?r.map((x,i)=>K.punt([x,0],r.length>1?`B${'₁₂'[i]}`:'B',{dy:28,c:i===0&&r.length>1?'m-pt2':'m-pt'})).join(''):'')+
    (toonB&&r.length?K.zijde(C,[r.at(-1),0],`a = ${nl(a)}`,{weg:A}):toonB?K.tekst([C[0],C[1]-a/2],`a = ${nl(a)}`,{dx:14,a:'start',c:'m-txt2'}):K.tekst([C[0],C[1]],`a = ${nl(a)}, maar welke kant op?`,{dy:-42}))+
    K.tekst(A,'A',{dx:-14,dy:22,c:'m-letter'})+K.punt(C,'C'),{alt:`Hoek A van ${nl(al)} graden, zijde b van ${nl(b)} en zijde a van ${nl(a)} die vanuit C naar de onderlijn zwaait${l}`,marge:52});
}
function vAantal(){
  const wil=kies([2,2,2,1,0]);let al,a,b,s;
  do{al=rnd(25,62);b=r1(rnd(60,120)/10);a=r1(rnd(25,150)/10);s=b*sin(al)/a;}while(wil===2?!(s<.96&&a<b-.5&&s>.4):wil===1?!(a>b+.6):!(s>1.06&&s<1.6));
  const be=s<=1?asin(s):null,b2=be&&180-be;
  const steps=[{t:'Bereken sin B',type:'getal',hint:`${nl(b)} / sin B = ${nl(a)} / sin ${al}°. Dus sin B = ${nl(b)} · sin ${al}° : ${nl(a)}.`,velden:[{l:'sin B',a:s,tol:.0051,toon:nl(Math.round(s*1000)/1000)}],diag:[[a*sin(al)/b,'De zijden staan verwisseld. Bij sin B hoort zijde b boven de streep.',.006]],tip:`${nl(b)} · sin ${al}° : ${nl(a)}`,uit:`sin B ≈ ${nl(Math.round(s*1000)/1000)}`},
    {t:'Hoeveel driehoeken passen er?',type:'keuze',hint:'Is sin B groter dan 1, dan bestaat er geen driehoek. Anders: probeer ook 180° − ∠B. Past die nog naast hoek A?',opts:[
      {t:'geen',ok:wil===0,f:'sin B is kleiner dan 1. Er bestaat dus wel een hoek B.'},
      {t:'één',ok:wil===1,f:wil===2?`Ook 180° − ${graden(be)} = ${graden(b2)} heeft deze sinus. En ${al}° + ${graden(b2)} is minder dan 180°.`:'sin B is groter dan 1. Dat kan niet: zijde a is te kort.'},
      {t:'twee',ok:wil===2,f:wil===1?`De andere hoek is ${graden(b2)}. Samen met ${al}° is dat meer dan 180°. Die past niet.`:'sin B is groter dan 1. Dat kan niet: zijde a is te kort.'}],uit:wil===0?'Geen: sin B is groter dan 1. Zijde a is te kort om de onderlijn te halen.':wil===1?`Eén: ${graden(b2)} past niet naast ${al}°.`:'Twee: een scherpe hoek B en een stompe hoek B.'}];
  if(wil===1)steps.push({t:'Bereken ∠B',type:'getal',hint:'Gebruik sin⁻¹.',velden:[{l:'∠B',a:be,tol:TOL,e:'°',toon:rondaf(be)}],tip:'sin⁻¹ van je antwoord bij stap 1',uit:`∠B ≈ ${graden(be)}`});
  if(wil===2)steps.push({t:'Bereken de twee hoeken B',type:'getal',hint:'De scherpe hoek vind je met sin⁻¹. De stompe hoek is 180° min de scherpe hoek.',velden:[{l:'scherpe hoek',a:be,tol:TOL,e:'°',toon:rondaf(be)},{l:'stompe hoek',a:b2,tol:TOL,e:'°',toon:rondaf(b2)}],
    diagFn:w=>w[0]!=null&&Math.abs(w[0]-b2)<=TOL&&Math.abs(w[1]-be)<=TOL?'Je hebt ze omgewisseld: scherp is kleiner dan 90°.':'',tip:'sin⁻¹ geeft de scherpe hoek; 180 min die hoek geeft de stompe.',uit:`∠B ≈ ${graden(be)} of ∠B ≈ ${graden(b2)}`});
  return {tag:'twee driehoeken?',ask:`Van driehoek ABC weet je ∠A = ${al}°, a = ${nl(a)} en b = ${nl(b)}.`,big:'Hoeveel verschillende driehoeken passen hierbij?',cap:['Nul, één of twee','Zijde a hangt aan C. Waar raakt hij de onderlijn?'],
    scene:fa=>zwaaiBeeld(al,b,a,{toonB:fa>=2}),steps,res:`${['geen driehoek','één driehoek','twee driehoeken'][wil]}`};
}
/* ---------- 5. Zijde met de cosinusregel ---------- */
function vCosZijde(){
  const n=kies(NAMEN),st=stand(),[i,j,k]=hussel([0,1,2]),z=y=>klein(n,y);let b,c,al;do{b=rnd(3,12);c=rnd(3,12);al=rnd(25,140);}while(al===90||Math.abs(b-c)>6);
  const d0=metZHZ(b,c,al),d={z:[],h:[]};[i,j,k].forEach((y,q)=>{d.z[y]=d0.z[q];d.h[y]=d0.h[q];});const a=d.z[i],a2=a*a,som=`${b}² + ${c}² − 2 · ${b} · ${c} · cos ${al}°`;
  return {tag:'zijde met de cosinusregel',ask:`In driehoek ${n.join('')} is ${z(j)} = ${b}, ${z(k)} = ${c} en ∠${n[i]} = ${al}°.`,big:`Bereken ${z(i)}. Rond af op één decimaal.`,cap:['Cosinusregel','a² = b² + c² − 2bc · cos A'],
    scene:fa=>dhBeeld(d,{n,...st,h:L3(y=>y===i?al+'°':null),z:L3(y=>y===i?(fa>=3?`≈ ${rondaf(a)}`:'?'):y===j?b:c)}),
    steps:[{t:'Vul de cosinusregel in',tussen:true,type:'keuze',hint:`De hoek van ${al}° ligt tussen de zijden ${b} en ${c}. De zijde ertegenover staat alleen.`,opts:hussel([{t:`${z(i)}² = ${som}`,ok:true},{t:`${z(i)}² = ${b}² + ${c}² + 2 · ${b} · ${c} · cos ${al}°`,f:'Er staat een min. Hoe kleiner de hoek, hoe meer eraf gaat.'},{t:`${z(i)}² = ${b}² + ${c}²`,f:'Dat is Pythagoras. Die geldt alleen als de hoek 90° is.'}]),uit:`${z(i)}² = ${som}`},
      {t:`Bereken ${z(i)}²`,tussen:true,type:'getal',hint:al>90?'De cosinus van een stompe hoek is negatief. Min keer min wordt plus.':'Reken eerst de vermenigvuldiging uit, dan pas aftrekken.',velden:[{l:`${z(i)}²`,a:a2,tol:.11,toon:rondaf(a2)}],diag:[[b*b+c*c+2*b*c*cos(al),al>90?'De cosinus is negatief. Dan komt er juist iets bij.':'Je hebt opgeteld. Er staat een min.',.11],[(b*b+c*c-2*b*c)*cos(al),'De cosinus hoort alleen bij 2 · b · c. Reken dat stuk eerst uit.',.2]],tip:som,uit:`${z(i)}² ≈ ${rondaf(a2)}`},
      {t:`Bereken ${z(i)}`,type:'getal',hint:'Neem de wortel.',velden:[{l:z(i),a:a,tol:TOL,toon:rondaf(a)}],diag:[[a2,'Dit is het kwadraat. Neem nog de wortel.',.2],[Math.hypot(b,c),'Dit is Pythagoras. Die geldt alleen bij een rechte hoek.',TOL],[Math.sqrt(b*b+c*c+2*b*c*cos(al)),'Let op het minteken in de cosinusregel.',TOL],...graadfout(Math.sqrt(b*b+c*c-2*b*c*cosR(al)),a)],tip:`√(${som})`,uit:`${z(i)} = √${rondaf(a2)} ≈ ${rondaf(a)}`}],
    res:`${z(i)} ≈ ${rondaf(a)}`};
}
/* ---------- 6. Hoek met de cosinusregel ---------- */
function vCosHoek(){
  const n=kies(NAMEN),st=stand(),[i,j,k]=hussel([0,1,2]),z=y=>klein(n,y);let Z,d;do{Z=[rnd(4,15),rnd(4,13),rnd(4,13)];d=null;if(2*Math.max(...Z)<Z[0]+Z[1]+Z[2]-1.5)d=metZijden([0,1,2].map(y=>Z[[i,j,k].indexOf(y)]));}while(!d||Math.min(...d.h)<16||Math.abs(d.h[i]-90)<1||new Set(Z).size<3);
  const [a,b,c]=Z,ca=(b*b+c*c-a*a)/(2*b*c),al=d.h[i],br=`(${b}² + ${c}² − ${a}²) : (2 · ${b} · ${c})`;
  return {tag:'hoek met de cosinusregel',ask:`In driehoek ${n.join('')} is ${[i,j,k].map((y,q)=>[y,Z[q]]).sort((p,q)=>p[0]-q[0]).map(([y,w])=>`${z(y)} = ${w}`).join(', ').replace(/, ([^,]*)$/,' en $1')}.`,big:`Bereken ∠${n[i]}. Rond af op één decimaal.`,cap:['Hoek met de cosinusregel','cos A = (b² + c² − a²) : (2bc)'],
    scene:fa=>dhBeeld(d,{n,...st,h:L3(y=>y===i?(fa>=3?graden(al):'?'):null),z:L3(y=>nl(d.z[y])).map((t,y)=>nl(Z[[i,j,k].indexOf(y)])),hl:fa===0?null:i}),
    steps:[{t:`Welke zijde ligt tegenover hoek ${n[i]}?`,tussen:true,type:'keuze',hint:'Die zijde staat in de cosinusregel alleen, en gaat er straks af.',opts:L3(y=>({t:`${z(y)} = ${Z[[i,j,k].indexOf(y)]}`,ok:y===i,f:`${z(y)} zit vast aan hoekpunt ${n[i]}.`})),uit:`${z(i)} = ${a}`},
      {t:`Bereken cos ${n[i]}`,tussen:true,type:'getal',hint:`cos ${n[i]} = ${br}`,velden:[{l:`cos ${n[i]}`,a:ca,tol:.0051,toon:nl(Math.round(ca*1000)/1000)}],diag:[[-ca,'Let op de volgorde: de overstaande zijde gaat eraf.',.006],[(b*b+c*c-a*a)/2*b*c,'Zet haakjes om 2 · b · c.',.5],[b*b+c*c-a*a/(2*b*c),'Zet haakjes om de hele teller.',.5]],tip:br,uit:`cos ${n[i]} = ${b*b+c*c-a*a} : ${2*b*c} ≈ ${nl(Math.round(ca*1000)/1000)}`},
      {t:`Bereken ∠${n[i]}`,type:'getal',hint:'Gebruik cos⁻¹. Is de cosinus negatief, dan is de hoek stomp.',velden:[{l:`∠${n[i]}`,a:al,tol:TOL,e:'°',toon:rondaf(al)}],diag:[[180-al,'De cosinus heeft het verkeerde teken. De overstaande zijde gaat eraf.',TOL],[ca,'Dit is de cosinus. Gebruik nog cos⁻¹.',.006],[d.h[j],`Dit is ∠${n[j]}. Begin met de zijde tegenover ${n[i]}.`,TOL],[d.h[k],`Dit is ∠${n[k]}. Begin met de zijde tegenover ${n[i]}.`,TOL]],tip:`cos⁻¹(${br})`,uit:`∠${n[i]} ≈ ${graden(al)}`}],
    res:`∠${n[i]} ≈ ${graden(al)}`};
}
/* ---------- 7. Oppervlakte ---------- */
function vOpp(){
  const n=kies(NAMEN),st=stand(),[i,j,k]=hussel([0,1,2]),z=y=>klein(n,y),terug=Math.random()<.35;let b,c,al;do{b=rnd(4,14);c=rnd(4,14);al=rnd(25,150);}while(al===90);
  const d0=metZHZ(b,c,al),d={z:[],h:[]};[i,j,k].forEach((y,q)=>{d.z[y]=d0.z[q];d.h[y]=d0.h[q];});
  const extra=(K,P)=>{const v=P[i],w=P[k],u=P[j],t=((w[0]-v[0])*(u[0]-v[0])+(w[1]-v[1])*(u[1]-v[1]))/afst(v,u)**2,F=plus(v,maal(t,min(u,v)));return (t<0||t>1?K.lijn(F,t<0?v:u,'m-hulp'):'')+K.lijn(w,F,'m-hulp')+K.recht(F,w,t<.5?u:v);};
  if(!terug){const O=.5*b*c*sin(al);return {tag:'oppervlakte',ask:`In driehoek ${n.join('')} is ${z(j)} = ${b}, ${z(k)} = ${c} en ∠${n[i]} = ${al}°.`,big:'Bereken de oppervlakte. Rond af op één decimaal.',cap:['Oppervlakte met de sinus','oppervlakte = ½ · zijde · zijde · sin(hoek ertussen)'],
    scene:fa=>dhBeeld(d,{n,...st,h:L3(y=>y===i?al+'°':null),z:L3(y=>y===j?b:y===k?c:null),extra:fa?extra:null,alt:`Driehoek ${n.join('')}, twee zijden en de ingesloten hoek`}),
    steps:[{t:`Bereken de hoogte op zijde ${z(k)}`,tussen:true,type:'getal',hint:`De hoogte staat loodrecht op ${z(k)}. In de rechthoekige driehoek is ${z(j)} de schuine zijde: hoogte = ${b} · sin ${al}°.`,velden:[{l:'hoogte',a:b*sin(al),tol:TOL,toon:rondaf(b*sin(al))}],diag:[[Math.abs(b*cos(al)),'Gebruik de sinus: de hoogte ligt tegenover de hoek.',TOL],[c*sin(al),`Dit is de hoogte op ${z(j)}. Gebruik ${b} als schuine zijde.`,TOL]],tip:`${b} · sin ${al}°`,uit:`hoogte = ${b} · sin ${al}° ≈ ${rondaf(b*sin(al))}`},
      {t:'Bereken de oppervlakte',type:'getal',hint:`½ · ${b} · ${c} · sin ${al}°`,velden:[{l:'oppervlakte',a:O,tol:TOL,toon:rondaf(O)}],diag:[[2*O,'Vergeet de helft niet: dit is het hele parallellogram.',.12],[.5*b*c,'Dit klopt alleen bij een rechte hoek. Vermenigvuldig nog met de sinus.',.02],[.5*b*c*Math.abs(cos(al)),'Gebruik de sinus, niet de cosinus.',TOL],[.5*c*r1(b*sin(al)),'Bijna. Reken met de hoogte die je niet hebt afgerond.',.02]],tip:`½ · ${b} · ${c} · sin ${al}°`,uit:`½ · ${b} · ${c} · sin ${al}° ≈ ${rondaf(O)}`}],res:`oppervlakte ≈ ${rondaf(O)}`};}
  const O=Math.round(.5*b*c*sin(al)),x=2*O/(b*sin(al));
  return {tag:'zijde uit de oppervlakte',ask:`Driehoek ${n.join('')} heeft oppervlakte ${O}. Verder is ${z(j)} = ${b} en ∠${n[i]} = ${al}°.`,big:`Bereken ${z(k)}. Rond af op één decimaal.`,cap:['Oppervlakte met de sinus','oppervlakte = ½ · zijde · zijde · sin(hoek ertussen)'],
    scene:fa=>dhBeeld(d,{n,...st,h:L3(y=>y===i?al+'°':null),z:L3(y=>y===j?b:y===k?(fa>=2?`≈ ${rondaf(x)}`:'?'):null)}),
    steps:[{t:'Vul de formule in',tussen:true,type:'keuze',hint:'De bekende hoek ligt tussen de twee zijden uit de formule.',opts:hussel([{t:`${O} = ½ · ${b} · ${z(k)} · sin ${al}°`,ok:true},{t:`${O} = ${b} · ${z(k)} · sin ${al}°`,f:'Dit is de oppervlakte van een parallellogram. Een driehoek is de helft.'},{t:`${O} = ½ · ${b} · ${z(k)}`,f:'Dit klopt alleen bij een rechte hoek.'}]),uit:`${O} = ½ · ${b} · ${z(k)} · sin ${al}°`},
      {t:`Bereken ${z(k)}`,type:'getal',hint:`Deel ${O} door ½ · ${b} · sin ${al}°.`,velden:[{l:z(k),a:x,tol:TOL,toon:rondaf(x)}],diag:[[x/2,'Vergeet de ½ niet.',TOL],[2*O/b,'Deel ook nog door de sinus van de hoek.',TOL]],tip:`${O} : (½ · ${b} · sin ${al}°)`,uit:`${z(k)} = ${O} : (½ · ${b} · sin ${al}°) ≈ ${rondaf(x)}`}],res:`${z(k)} ≈ ${rondaf(x)}`};
}
/* ---------- 8. Welke regel? ---------- */
const REGELS={sin:'de sinusregel',cos:'de cosinusregel'};
function vKies(){
  const [f,r,w]=kies([[vZijde,'sin','Je kent een zijde én de hoek ertegenover. Dat is een compleet paar.'],[vHoek,'sin','Je kent een zijde én de hoek ertegenover. Dat is een compleet paar.'],[vCosZijde,'cos','Je kent twee zijden en de hoek ertussen. Er is geen compleet paar.'],[vCosHoek,'cos','Je kent drie zijden en geen enkele hoek.']]),v=f(),laatste=v.steps.filter(s=>!s.tussen);
  // Zonder de tussenstappen; `gelijk` = hoeveel fasen van het oude beeld bij een afgeronde stap horen.
  const oud=v.steps.map((s,i)=>s.tussen?-1:i+1).filter(x=>x>0);
  return {...v,tag:'welke regel?',cap:['Welke regel past?','Zoek eerst een compleet paar: een zijde en de hoek ertegenover.'],
    scene:fa=>v.scene(fa<=1?0:oud[fa-2]),
    steps:[{t:'Kies de regel',type:'keuze',hint:'Compleet paar: sinusregel. Geen compleet paar: cosinusregel. Is er een rechte hoek, dan heb je geen van beide nodig.',opts:[
      {t:'sinusregel',ok:r==='sin',f:w},{t:'cosinusregel',ok:r==='cos',f:w+' Dan gaat het sneller met de sinusregel.'},{t:'stelling van Pythagoras',f:'Die geldt alleen bij een rechte hoek. Die heb je hier niet.'}],uit:`${w} Gebruik ${REGELS[r]}.`},...laatste]};
}
/* ---------- 9. Hoogte en koers ---------- */
const koers=g=>String(Math.round(g)).padStart(3,'0')+'°',richting=(k,r)=>[r*sin(k),r*cos(k)];
function torenBeeld(al,be,d,{fa=0,h=null}={}){
  const bt=d*sin(al)/sin(be-al),T=[d+bt*cos(be),bt*sin(be)],A=[0,0],B=[d,0],F=[T[0],0],br=T[1]*.09;
  return meetvlak([A,[T[0]+T[1]*.42,0],[T[0],T[1]],[0,-T[1]*.1]],K=>K.vorm([[T[0]-br,0],[T[0]-br*.75,T[1]*.8],T,[T[0]+br*.75,T[1]*.8],[T[0]+br,0]],'m-toren')+K.lijn(A,[T[0]+br*2,0])+K.lijn(A,T)+K.lijn(B,T)+
    K.hoek(A,F,T,`${al}°`,{r:44})+K.hoek(B,F,T,`${be}°`,{r:34})+(fa>=1?K.hoek(T,A,B,`${be-al}°`,{r:60,ct:'m-hoektxt2',c:'m-boog2',vul:false}):'')+K.zijde(A,B,`${d} m`,{weg:T})+K.tekst(A,'A',{dy:26,c:'m-letter',dx:-6})+K.tekst(B,'B',{dy:26,c:'m-letter'})+K.tekst(T,'T',{dy:-10,c:'m-letter'})+
    (fa>=2?K.zijde(B,T,`≈ ${rondaf(bt)}`,{weg:F}):'')+(h?K.lijn(F,T,'m-hulp')+K.tekst([T[0],T[1]*.45],h,{dx:12,a:'start'}):''),{alt:`Vanuit A en B zie je de top van een toren onder ${al} en ${be} graden`,marge:50});
}
function vaarBeeld(k1,s1,k2,s2,{hoek=null,ac=null,labels=true}={}){
  const A=[0,0],B=richting(k1,s1),C=plus(B,richting(k2,s2)),m=Math.max(s1,s2)*.42;
  return meetvlak([A,B,C,plus(A,[0,m]),plus(B,[0,m]),plus(A,[-1,-.6]),plus(C,[1,0])],K=>K.vorm([A,B,C],'m-vlaklicht')+K.pijl(A,plus(A,[0,m]),'m-pijldun')+K.pijl(B,plus(B,[0,m]),'m-pijldun')+K.tekst(plus(A,[0,m]),'N',{dy:-8})+K.tekst(plus(B,[0,m]),'N',{dy:-8})+
    (k1>8?K.boog(A,m*.55,90,90-k1):'')+K.boog(B,m*.55,90,90-k2)+(labels?K.tekst(plus(A,[0,m*.6]),koers(k1),{dx:-10,c:'m-hoektxt',a:'end'})+K.tekst(plus(B,richting(Math.min(k2/2,60),m*.55)),koers(k2),{dx:12,dy:-8,c:'m-hoektxt',a:'start'}):'')+
    K.pijl(A,B)+K.pijl(B,C)+K.lijn(A,C,'m-hulp')+(hoek?K.hoek(B,A,C,hoek,{r:26,ct:'m-hoektxt2',c:'m-boog2',vul:false}):'')+K.zijde(A,B,`${s1} km`,{weg:C})+K.zijde(B,C,`${s2} km`,{weg:A})+(ac?K.zijde(A,C,ac,{weg:B}):'')+K.punt(A,'A',{dy:26,dx:-8})+K.punt(B,'B',{dx:-18,dy:6})+K.punt(C,'C',{dx:18,dy:6}),{alt:`Een boot vaart van A naar B met koers ${koers(k1)} en dan naar C met koers ${koers(k2)}`,marge:46});
}
function rivierBeeld(al,be,c,{ap=null,br=null}={}){
  const d=metHoeken(al,be,2,c),P=[d.z[1]*cos(al),d.z[1]*sin(al)],y=P[1];
  return meetvlak([[-.12*c,-.14*c],[c*1.12,y*1.12]],K=>K.vorm([[-.25*c,0],[c*1.25,0],[c*1.25,y],[-.25*c,y]],'m-water')+K.lijn([-.25*c,0],[c*1.25,0])+K.lijn([-.25*c,y],[c*1.25,y])+K.lijn([0,0],P,'m-lijn')+K.lijn([c,0],P,'m-lijn')+K.hoek([0,0],[c,0],P,`${al}°`)+K.hoek([c,0],[0,0],P,`${be}°`)+(ap?K.zijde([0,0],P,ap,{weg:[c,0]}):'')+(br?K.lijn(P,[P[0],0],'m-hulp')+K.recht([P[0],0],P,[c,0])+K.tekst([P[0],y*.38],br,{dx:10,a:'start'}):'')+K.zijde([0,0],[c,0],`${c} m`,{weg:P})+K.punt([0,0],'A',{dx:-18,dy:8})+K.punt([c,0],'B',{dx:18,dy:8})+K.punt(P,'boom'),{alt:`Een rivier; vanaf A en B zie je een boom aan de overkant onder ${al} en ${be} graden met de oever`,marge:44});
}
function vPraktijk(){
  const soort=kies(['toren','boot','rivier']);
  if(soort==='toren'){const al=rnd(20,38),be=al+rnd(12,26),d=kies([20,25,30,40,50,60]),bt=d*sin(al)/sin(be-al),h=bt*sin(be);
    return {tag:'hoogte',ask:`Vanuit A zie je de top T van een toren onder een hoek van ${al}°. Je loopt ${d} m naar de toren toe, tot B. Nu is de hoek ${be}°.`,big:'Hoe hoog is de toren? Rond af op één decimaal.',cap:['Hoogte meten zonder erbij te kunnen','Eerst driehoek ABT, dan de rechthoekige driehoek bij de toren.'],
      scene:fa=>torenBeeld(al,be,d,{fa,h:fa>=3?`≈ ${rondaf(h)} m`:'?'}),
      steps:[{t:'Hoek ATB',tussen:true,type:'getal',hint:`In driehoek ABT is hoek B gelijk aan 180° − ${be}° = ${180-be}°. De hoeken zijn samen 180°.`,velden:[{l:'∠ATB',a:be-al,e:'°'}],diag:[[180-al-be,`Hoek B in driehoek ABT is niet ${be}°, maar 180° − ${be}°.`]],tip:`180 − ${al} − ${180-be}`,uit:`∠ATB = ${be-al}°`},
        {t:'Bereken BT',tussen:true,type:'getal',hint:`BT ligt tegenover ${al}°. AB = ${d} ligt tegenover ${be-al}°. Gebruik de sinusregel.`,velden:[{l:'BT',a:bt,tol:.11,e:'m',toon:rondaf(bt)}],diag:[[d*sin(be-al)/sin(al),'De sinussen staan verwisseld.',.11],[d*sin(be)/sin(be-al),'Dit is AT. BT ligt tegenover de hoek bij A.',.11]],tip:`${d} · sin ${al}° : sin ${be-al}°`,uit:`BT = ${d} · sin ${al}° : sin ${be-al}° ≈ ${rondaf(bt)} m`},
        {t:'De hoogte',type:'getal',hint:`Bij de toren zit een rechte hoek. Hoogte = BT · sin ${be}°. Reken met de niet-afgeronde BT.`,velden:[{l:'hoogte',a:h,tol:.11,e:'m',toon:rondaf(h)}],diag:[[bt*cos(be),'Dit is de afstand van B tot de toren. De hoogte ligt tegenover de hoek: sinus.',.11],[bt,'Dit is BT, de schuine zijde.',.11]],tip:`${rondaf(bt)} · sin ${be}°`,uit:`hoogte = BT · sin ${be}° ≈ ${rondaf(h)} m`}],res:`toren ≈ ${rondaf(h)} m`};}
  if(soort==='boot'){const k1=rnd(2,14)*5,dk=rnd(8,24)*5,k2=k1+dk,s1=rnd(5,15),s2=rnd(5,15),B=180-dk,x=Math.sqrt(s1*s1+s2*s2-2*s1*s2*cos(B));if(B===90)return vPraktijk();
    return {tag:'koers',ask:`Een boot vaart ${s1} km met koers ${koers(k1)} van A naar B. Daarna vaart hij ${s2} km met koers ${koers(k2)} naar C.`,big:'Hoe ver is C van A? Rond af op één decimaal.',cap:['Koers','De koers is de hoek met het noorden, met de klok mee.'],
      scene:fa=>vaarBeeld(k1,s1,k2,s2,{hoek:fa>=1?`${B}°`:null,ac:fa>=2?`≈ ${rondaf(x)} km`:'?'}),
      steps:[{t:'Hoek B in driehoek ABC',tussen:true,type:'getal',hint:`De boot draait bij B ${k2}° − ${k1}° = ${dk}°. Zonder draaien vaart hij rechtdoor: dat is een hoek van 180°.`,velden:[{l:'∠ABC',a:B,e:'°'}],diag:[[dk,'Dit is hoeveel de boot draait. De hoek in de driehoek is 180° min die draaiing.']],tip:`180 − (${k2} − ${k1})`,uit:`∠ABC = 180° − ${dk}° = ${B}°`},
        {t:'Afstand AC',type:'getal',hint:`Je kent twee zijden en de hoek ertussen. Gebruik de cosinusregel met ${s1}, ${s2} en hoek B.`,velden:[{l:'AC',a:x,tol:TOL,e:'km',toon:rondaf(x)}],diag:[[x*x,'Dit is AC². Neem nog de wortel.',.2],[Math.sqrt(s1*s1+s2*s2-2*s1*s2*cos(dk)),`Gebruik de hoek in de driehoek: 180° − ${dk}°.`,TOL],[s1+s2,'Dit is de afgelegde weg. Gevraagd is de rechte afstand.',.01]],tip:`√(${s1}² + ${s2}² − 2 · ${s1} · ${s2} · cos(hoek B))`,uit:`AC = √(${s1}² + ${s2}² − 2 · ${s1} · ${s2} · cos ${B}°) ≈ ${rondaf(x)} km`}],res:`AC ≈ ${rondaf(x)} km`};}
  let al,be;do{al=rnd(35,80);be=rnd(35,80);}while(al+be>140);const c=kies([20,30,40,50,60,80]),ga=180-al-be,ap=c*sin(be)/sin(ga),w=ap*sin(al);
  return {tag:'breedte van een rivier',ask:`Je staat aan een rivier. A en B liggen ${c} m uit elkaar op jouw oever. Een boom staat precies op de andere oever. Je meet bij A een hoek van ${al}° en bij B een hoek van ${be}°.`,big:'Hoe breed is de rivier? Rond af op één decimaal.',cap:['Meten zonder over te steken','De breedte staat loodrecht op de oever.'],
    scene:fa=>rivierBeeld(al,be,c,{ap:fa>=1?`≈ ${rondaf(ap)}`:null,br:fa>=2?`≈ ${rondaf(w)} m`:'?'}),
    steps:[{t:'Afstand van A tot de boom',tussen:true,type:'getal',hint:`De hoek bij de boom is 180° − ${al}° − ${be}° = ${ga}°. Daartegenover ligt AB = ${c}. De gevraagde afstand ligt tegenover hoek B.`,velden:[{l:'A tot boom',a:ap,tol:.11,e:'m',toon:rondaf(ap)}],diag:[[c*sin(al)/sin(ga),'Dit is de afstand van B tot de boom.',.11],[c*sin(ga)/sin(be),'De sinussen staan verwisseld.',.11]],tip:`${c} · sin ${be}° : sin ${ga}°`,uit:`${c} · sin ${be}° : sin ${ga}° ≈ ${rondaf(ap)} m`},
      {t:'De breedte',type:'getal',hint:`In de rechthoekige driehoek is breedte = afstand · sin ${al}°. Reken met de niet-afgeronde afstand.`,velden:[{l:'breedte',a:w,tol:.11,e:'m',toon:rondaf(w)}],diag:[[ap,'Dit is de schuine afstand. De breedte staat loodrecht op de oever.',.11],[ap*cos(al),'Gebruik de sinus: de breedte ligt tegenover de hoek bij A.',.11]],tip:`(${c} · sin ${be}° : sin ${ga}°) · sin ${al}°`,uit:`breedte ≈ ${rondaf(ap)} · sin ${al}° ≈ ${rondaf(w)} m`}],res:`rivier ≈ ${rondaf(w)} m`};
}

/* ---------- Leerpad ---------- */
const LEVELS=[
  {id:1,title:'Namen en sinusregel',ex:'a / sin A = b / sin B',desc:'Zoek de zijde bij een hoek en schrijf de regel goed op.',maak:vNamen},
  {id:2,title:'Zijde met de sinusregel',ex:'b = a · sin B : sin A',desc:'Bereken een zijde als je een compleet paar kent.',maak:vZijde},
  {id:3,title:'Hoek met de sinusregel',ex:'sin B = b · sin A : a',desc:'Bereken een hoek met sin⁻¹.',maak:vHoek},
  {id:4,title:'Twee driehoeken?',ex:'∠B of 180° − ∠B',desc:'Beslis of er nul, één of twee driehoeken passen.',maak:vAantal},
  {id:5,title:'Zijde met de cosinusregel',ex:'a² = b² + c² − 2bc · cos A',desc:'Twee zijden en de hoek ertussen zijn bekend.',maak:vCosZijde},
  {id:6,title:'Hoek met de cosinusregel',ex:'cos A = (b² + c² − a²) : 2bc',desc:'Alleen de drie zijden zijn bekend.',maak:vCosHoek},
  {id:7,title:'Oppervlakte',ex:'½ · b · c · sin A',desc:'Bereken de oppervlakte met twee zijden en de hoek ertussen.',maak:vOpp},
  {id:8,title:'Welke regel?',ex:'compleet paar of niet',desc:'Kies zelf de regel en reken het uit.',maak:vKies},
  {id:9,title:'Hoogte en koers',ex:'toren · boot · rivier',desc:'Maak van een verhaal een driehoek en bereken een hoogte of afstand.',maak:vPraktijk},
  {id:10,title:'Alles door elkaar',ex:'welke aanpak past?',desc:'Alle onderdelen door elkaar.',maak:()=>kies([vZijde,vHoek,vAantal,vCosZijde,vCosHoek,vOpp,vPraktijk])()}];

const VB1=metZijden([7,6,8]);
const startBeeld=()=>dhBeeld(VB1,{h:['','',''],z:['a','b','c']});

/* ---------- Vrij proberen ---------- */
const VBN={scherp:['Scherpe driehoek',[[0,0],[7,0],[3,6]]],stomp:['Stompe driehoek',[[0,0],[5,0],[8.5,4]]],recht:['Rechthoekige driehoek',[[0,0],[4,0],[0,3]]],gelijk:['Gelijkbenige driehoek',[[0,0],[6,0],[3,5.5]]]};
let V=Object.assign({soort:'bouw',P:VBN.scherp[1],al:35,b:8,a:5.5},lees('vrij',{}));
if(!Array.isArray(V.P)||V.P.length!==3)V.P=VBN.scherp[1];
function renderVrij(){
  const bouw=V.soort==='bouw';
  $('#left').innerHTML=`<section class="card">${vrijKop('<p><b>Driehoek bouwen:</b> sleep de hoekpunten, of kies een punt en gebruik de pijltjes. De tabel rekent mee.</p><p><b>Zwaaiende zijde:</b> hoek A, zijde b en zijde a staan vast. Kijk hoeveel driehoeken er passen.</p>',bouw?'Sleep een hoekpunt. Voorspel eerst: welke zijde wordt de langste?':'Maak zijde a langer en korter. Wanneer passen er twee driehoeken?')}
    <div class="pick"><h3>Kies een proef</h3><span class="seg" role="group" aria-label="Proef">${[['bouw','Driehoek bouwen'],['zwaai','Zwaaiende zijde']].map(([k,t])=>`<button type="button" data-soort="${k}" aria-pressed="${V.soort===k}">${t}</button>`).join('')}</span></div>
    ${bouw?`<div class="actions">${Object.entries(VBN).map(([k,[t]])=>`<button type="button" class="chipbtn" data-vb="${k}">${t}</button>`).join('')}</div>`:schuif('al','∠A',20,130,1,V.al)+schuif('b','b',3,10,.1,V.b)+schuif('a','a',1,14,.1,V.a)}
    <p class="formule" id="vform" aria-live="polite"></p><table class="telling vtab"><thead id="vkop"></thead><tbody id="vtab"></tbody></table><p id="vzin"></p></section>`;
  $('#left').querySelectorAll('[data-soort]').forEach(b=>b.onclick=()=>{V.soort=b.dataset.soort;TK=null;renderVrij();$(`[data-soort="${V.soort}"]`).focus();});
  $('#left').querySelectorAll('[data-vb]').forEach(b=>b.onclick=()=>{V.P=VBN[b.dataset.vb][1].map(p=>p.slice());vrijBeeld();});
  $('#left').querySelectorAll('input[type=range]').forEach(s=>s.oninput=()=>{const k=s.id.slice(2);V[k]=+s.value;$('#o_'+k).textContent=nl(+s.value);vrijBeeld();});
  TK=bouw?{get:k=>V.P[+k],zet:(k,x,y)=>{V.P=V.P.map((p,i)=>i===+k?[x,y]:p);vrijBeeld();},stap:.5}:null;
  vrijBeeld();
}
function vrijBeeld(){
  bewaar('vrij',V);const rij=c=>`<tr>${c.map((x,i)=>i?`<td>${x}</td>`:`<th scope="row">${x}</th>`).join('')}</tr>`,D=(x,n=2)=>nl(Math.round(x*10**n)/10**n);
  if(V.soort==='zwaai'){
    const {al,a,b}=V,s=b*sin(al)/a,h=b*sin(al),nu=s>1+1e-9?0:al>=90?(a>b?1:0):a>=b||Math.abs(s-1)<1e-9?1:2,be=s<=1?asin(s):null;
    toon(zwaaiBeeld(al,b,a));$('#vform').textContent=['Geen driehoek','Eén driehoek','Twee driehoeken'][nu];$('#vkop').innerHTML='';
    $('#vtab').innerHTML=rij(['hoogte van C: b · sin A',D(h)])+rij(['sin B = b · sin A : a',D(s,3)])+(nu?rij([nu===2?'∠B₂ (scherp)':'∠B',graden(be)]):'')+(nu===2?rij(['∠B₁ (stomp)',graden(180-be)]):'');
    $('#vzin').textContent=nu===0?(a<h?`Zijde a is korter dan de hoogte ${D(h)}. Hij raakt de onderlijn niet.`:'Hoek A is stomp of recht, en a is niet de langste zijde. Zo past er geen driehoek.'):nu===1?'Er is precies één plek waar a de onderlijn raakt, rechts van A.':'Zijde a raakt de onderlijn op twee plekken. Beide hoeken B hebben dezelfde sinus.';
    caption('Zwaaiende zijde','Zijde a draait om C. De stippelboog laat zien waar het uiteinde kan komen.');return;}
  const P=V.P,z=L3(i=>afst(P[(i+1)%3],P[(i+2)%3])),opp=Math.abs((P[1][0]-P[0][0])*(P[2][1]-P[0][1])-(P[2][0]-P[0][0])*(P[1][1]-P[0][1]))/2,ok=opp>.05,d=ok?metZijden(z):null,zw=maal(1/3,plus(plus(P[0],P[1]),P[2]));
  toon(meetvlak({x0:-1,x1:11,y0:-1.5,y1:9.5},K=>K.vorm(P)+(ok?P.map((p,i)=>K.hoek(p,P[(i+1)%3],P[(i+2)%3],graden(d.h[i]),{r:30})+K.zijde(P[(i+1)%3],P[(i+2)%3],`${'abc'[i]} = ${D(z[i],1)}`,{weg:p,af:18})).join(''):'')+P.map((p,i)=>{const w=min(p,zw),l=lengte(w)||1;return K.greep(i,p,'Hoekpunt '+'ABC'[i])+K.tekst(p,'ABC'[i],{dx:w[0]/l*28,dy:-w[1]/l*28+7,c:'m-letter'});}).join(''),{rooster:true,marge:14,alt:'Driehoek ABC met verplaatsbare hoekpunten'}));
  if(!ok){$('#vform').textContent='De punten liggen op één lijn.';$('#vkop').innerHTML=$('#vtab').innerHTML='';$('#vzin').textContent='Zo is het geen driehoek. Versleep een punt.';caption('Driehoek ABC','Versleep de hoekpunten.');return;}
  $('#vform').textContent=`oppervlakte = ½ · b · c · sin A ≈ ${D(opp,1)}`;
  $('#vkop').innerHTML='<tr><th>bij</th><th>zijde</th><th>hoek</th><th>zijde : sinus</th></tr>';
  $('#vtab').innerHTML=L3(i=>rij(['ABC'[i],D(z[i]),graden(d.h[i]),D(z[i]/sin(d.h[i]))])).join('');
  const v=z[1]**2+z[2]**2-z[0]**2;$('#vzin').textContent=`b² + c² = ${D(z[1]**2+z[2]**2,1)} en a² = ${D(z[0]**2,1)}. Het verschil is 2 · b · c · cos A = ${D(v,1)}. ${Math.abs(v)<.05?'Hoek A is recht.':v>0?'Hoek A is scherp.':'Hoek A is stomp.'}`;
  caption('Driehoek ABC','De laatste kolom is steeds drie keer hetzelfde getal. Dat is de sinusregel.');
}

/* ---------- Uitleg ---------- */
const HG=(d,o)=>dhBeeld(d,{extra:(K,P)=>{const F=[P[2][0],0];return K.lijn(P[2],F,'m-lijn2')+K.recht(F,P[2],P[1])+K.tekst([P[2][0],P[2][1]*.4],'h',{dx:10,a:'start',c:'m-txt2'});},...o});
const UD=metHoeken(50,60,2,8),UK=metZHZ(5,8,60),US=metZHZ(5,8,120);
const WALKS=[
  {n:'Sinusregel',s:[
    {id:'namen',t:'Elke zijde hoort bij een hoek',p:'Zijde <b>a</b> ligt <b>tegenover</b> hoek A. Zo ligt b tegenover B en c tegenover C. Een zijde en de hoek ertegenover noemen we samen een <b>paar</b>.',sc:()=>dhBeeld(UD,{h:['',null,null],z:['a','b','c'],hl:0})},
    {id:'waarom-sinusregel',t:'Waarom de sinusregel klopt',p:'Teken de hoogtelijn h uit C. Links is h = b · sin A. Rechts is h = a · sin B. Het is dezelfde h, dus <b>b · sin A = a · sin B</b>. Deel door beide sinussen: <b>a / sin A = b / sin B</b>.',sc:()=>HG(UD,{h:['A','B',null],z:['a','b',null]})},
    {id:'zijde',t:'Een zijde berekenen',p:'Zoek een paar dat compleet is. Hier is dat c = 8 met ∠C = 70°. Je zoekt a bij ∠A = 50°. Dus a / sin 50° = 8 / sin 70°. Dat geeft <b>a = 8 · sin 50° : sin 70° ≈ 6,5</b>.',sc:()=>dhBeeld(UD,{h:['50°',null,'70°'],z:['a = ?',null,'8']})},
    {id:'hoek',t:'Een hoek berekenen',p:'Ken je a = 9, ∠A = 70° en b = 6? Dan is <b>sin B = 6 · sin 70° : 9 ≈ 0,626</b>. Met sin⁻¹ vind je ∠B ≈ 38,8°.',sc:()=>dhBeeld(metHoeken(70,asin(6*sin(70)/9),0,9),{h:['70°','?',null],z:['9','6',null]})},
    {id:'twee-driehoeken',t:'Soms passen er twee',p:'Hier is ∠A = 35°, b = 8 en a = 5,5. Zijde a kan op <b>twee plekken</b> de onderlijn raken. Een hoek en <b>180° min die hoek</b> hebben dezelfde sinus. Controleer dus altijd of de stompe hoek ook past.',sc:()=>zwaaiBeeld(35,8,5.5)}]},
  {n:'Cosinusregel',s:[
    {id:'waarom-cosinusregel',t:'Pythagoras met een correctie',p:'Bij een rechte hoek geldt a² = b² + c². Is hoek A kleiner, dan is a korter. Er gaat iets af: <b>a² = b² + c² − 2 · b · c · cos A</b>. Bij 90° is cos A = 0 en houd je Pythagoras over.',sc:()=>dhBeeld(UK,{h:['A',null,null],z:['a','b','c']})},
    {id:'cos-zijde',t:'Een zijde berekenen',p:'Je kent twee zijden en de hoek <b>ertussen</b>: b = 5, c = 8 en ∠A = 60°. Dan is a² = 25 + 64 − 2 · 5 · 8 · cos 60° = 89 − 40 = 49. Dus <b>a = 7</b>.',sc:()=>dhBeeld(UK,{h:['60°',null,null],z:['a = 7','5','8']})},
    {id:'stompe-hoek',t:'Een stompe hoek',p:'Bij ∠A = 120° is de cosinus <b>negatief</b>: cos 120° = −0,5. Nu komt er iets bij: a² = 89 + 40 = 129. Dus a ≈ 11,4. Een grotere hoek geeft een langere zijde.',sc:()=>dhBeeld(US,{h:['120°',null,null],z:['a ≈ 11,4','5','8']})},
    {id:'cos-hoek',t:'Een hoek berekenen',p:'Ken je alle drie de zijden? Maak dan de cosinus vrij: <b>cos A = (b² + c² − a²) : (2 · b · c)</b>. Bij a = 7, b = 6 en c = 8 is dat (36 + 64 − 49) : 96 ≈ 0,531. Dus ∠A ≈ 57,9°.',sc:()=>dhBeeld(VB1,{h:['?',null,null],z:['7','6','8'],hl:0})}]},
  {n:'Oppervlakte en kiezen',s:[
    {id:'oppervlakte',t:'Oppervlakte met de sinus',p:'De oppervlakte is ½ · basis · hoogte. De hoogte op c is b · sin A. Samen: <b>oppervlakte = ½ · b · c · sin A</b>. De hoek ligt <b>tussen</b> de twee zijden.',sc:()=>HG(UD,{h:['A',null,null],z:[null,'b','c']})},
    {id:'kiezen',t:'Welke regel kies je?',p:'Is er een <b>rechte hoek</b>? Gebruik gewoon sinus, cosinus of tangens. Is er een <b>compleet paar</b>? Neem de sinusregel. Ken je drie zijden, of twee zijden en de hoek ertussen? Neem de <b>cosinusregel</b>.',sc:()=>kiesBeeld()}]},
  {n:'Hoogte en koers',s:[
    {id:'toren',t:'Een hoogte meten',p:'Je meet de hoek naar de top op <b>twee plekken</b>. In de schuine driehoek ABT ken je dan een zijde en alle hoeken. De sinusregel geeft BT. Daarna is de hoogte BT · sin 48°.',sc:()=>torenBeeld(30,48,40,{fa:1,h:'h'})},
    {id:'koers',t:'Koers varen',p:'De <b>koers</b> is de hoek met het noorden, met de klok mee, in drie cijfers. Deze boot vaart eerst koers 040° en dan 110°. Hij draait dus 70°. De hoek in de driehoek is <b>180° − 70° = 110°</b>.',sc:()=>vaarBeeld(40,12,110,8,{hoek:'110°'})}]},
  {n:'Veelgemaakte fouten',s:[
    {id:'fout-paar',t:'Verkeerd paar',p:'Zet een zijde altijd bij de hoek <b>ertegenover</b>. Controleer aan het eind: ligt de langste zijde tegenover de grootste hoek?',sc:()=>foutBeeld('a / sin B = b / sin A','a / sin A = b / sin B')},
    {id:'fout-volgorde',t:'Te vroeg aftrekken',p:'Reken 2 · b · c · cos A <b>eerst</b> helemaal uit. Trek dat getal daarna pas af. Vermenigvuldigen gaat voor aftrekken.',sc:()=>foutBeeld('89 − 80 · cos 60°\n= 9 · 0,5 = 4,5','89 − 80 · cos 60°\n= 89 − 40 = 49')},
    {id:'fout-wortel',t:'De wortel vergeten',p:'De cosinusregel geeft a <b>in het kwadraat</b>. Neem nog de wortel. Past je antwoord bij de andere zijden? Een zijde is altijd korter dan de twee andere samen.',sc:()=>foutBeeld('a² = 49\na = 49','a² = 49\na = √49 = 7')}]}
];
// Drie kleine driehoeken naast elkaar: welke gegevens horen bij welke regel.
function kiesBeeld(){
  const D=[[0,0],[5,0],[1.6,3]],v=(x,y,h,z,t,u)=>K=>{const P=D.map(p=>plus(p,[x,y])),w=maal(1/3,plus(plus(P[0],P[1]),P[2]));return K.vorm(P)+P.map((p,i)=>h[i]?K.hoek(p,P[(i+1)%3],P[(i+2)%3],'',{r:26}):'').join('')+P.map((p,i)=>z[i]?K.lijn(P[(i+1)%3],P[(i+2)%3],'m-hl'):'').join('')+K.tekst([x+6,y+1.9],t,{a:'start'})+K.tekst([x+6,y+.9],u,{a:'start',c:'m-klein'});};
  const r=[v(0,8.4,[1,0,0],[1,0,0],'sinusregel','zijde + hoek ertegenover'),v(0,4.2,[1,0,0],[0,1,1],'cosinusregel','twee zijden + hoek ertussen'),v(0,0,[0,0,0],[1,1,1],'cosinusregel','drie zijden')];
  return meetvlak([[0,-.3],[13.6,11.6]],K=>r.map(f=>f(K)).join(''),{alt:'Een zijde met de hoek ertegenover: sinusregel. Twee zijden met de hoek ertussen of drie zijden: cosinusregel.',marge:24});
}

const LAB={id:'sinusregel-cosinusregel',titel:'Sinusregel en cosinusregel',LEVELS,startBeeld,startCap:'Driehoek ABC',WALKS,HULP,renderVrij,
  leerpadNoot:'Rechthoekige driehoeken oefen je bij <a href="goniometrielab.html">Sinus, cosinus, tangens</a>.',
  uitlegInfo:['Waarvoor heb je deze regels nodig?','Sinus, cosinus en tangens werken alleen in een rechthoekige driehoek. Met de sinusregel en de cosinusregel reken je in elke driehoek.'],
  doelen:['Je weet welke zijde bij welke hoek hoort en kunt de sinusregel opschrijven.','Je kunt met de sinusregel een zijde of een hoek berekenen.','Je kunt beslissen of er nul, één of twee driehoeken bij de gegevens passen.','Je kunt met de cosinusregel een zijde of een hoek berekenen.','Je kunt de oppervlakte berekenen met twee zijden en de hoek ertussen.','Je kunt kiezen welke regel past.','Je kunt een hoogte, een afstand of een koersprobleem oplossen met een driehoek.'],
  opRij:`<table><thead><tr><th>je kent</th><th>gebruik</th></tr></thead><tbody>
    <tr><td>een zijde met de hoek ertegenover, en nog iets</td><td>a / sin A = b / sin B = c / sin C</td></tr>
    <tr><td>twee zijden en de hoek ertussen</td><td>a² = b² + c² − 2bc · cos A</td></tr>
    <tr><td>drie zijden</td><td>cos A = (b² + c² − a²) : (2bc)</td></tr>
    <tr><td>twee zijden en de hoek ertussen, gevraagd: oppervlakte</td><td>½ · b · c · sin A</td></tr></tbody></table>
    <p class="hand">Zoek je een hoek met de sinusregel? Probeer dan ook 180° min die hoek.</p>`};
