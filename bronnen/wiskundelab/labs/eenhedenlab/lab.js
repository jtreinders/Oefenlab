/* Eenhedenlab: afronden, grote getallen, wetenschappelijke notatie, eenheden, tijd, snelheid en vuistregels (4 TL H5). */
const ex=x=>Math.abs(x)>=1e6?Math.round(x):Math.round(x*1e10)/1e10;   // rekenfouten met kommagetallen wegwerken
// Getal voluit, met komma en zonder afronden op drie decimalen (voor 0,000345 enzovoort).
const nlx=x=>{x=ex(x);let s=Math.abs(x)>=1e21?String(x):x.toFixed(12).replace(/\.?0+$/,'');return (s==='-0'?'0':s).replace('.',',').replace('-','−');};
const nlg=x=>{const s=nlx(ex(x));if(Math.abs(x)<1e15&&Number.isInteger(ex(x))&&Math.abs(x)>=10000)return s.replace(/\B(?=(\d{3})+(?!\d))/g,' ');return s;};
const SUPX={'-':'⁻','0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'};
const macht10=n=>'10'+String(n).split('').map(c=>SUPX[c]).join('');

/* ---------- Beelden ---------- */
const kaart=(groot,klein='',alt='Opgave')=>({svg:tekst(280,210,groot,'e-groot')+(klein?tekst(280,270,klein,'e-klein'):''),vb:'0 0 560 460',alt});
// Omrekentrap: treden van groot (links boven) naar klein (rechts onder).
function trap(namen,stap,van,naar){
  const n=namen.length,w=480/n,h=320/n;let o='';
  namen.forEach((t,i)=>{const x=40+i*w,y=60+i*h,act=(i===van||i===naar),tus=(i>Math.min(van,naar)&&i<Math.max(van,naar));
    o+=`<rect class="e-trede${act?' act':tus?' tus':''}" x="${f1(x)}" y="${f1(y)}" width="${f1(w-6)}" height="${f1(h-6)}" rx="6"/>`+tekst(x+(w-6)/2,y+(h-6)/2+7,t,'e-eenh');
    if(i<n-1)o+=tekst(x+w+2,y+h*0.55,`× ${stap}`,'e-stap','start');});
  if(van!==naar)o+=tekst(280,435,van<naar?`naar rechts omlaag: keer ${stap} per trede`:`naar links omhoog: gedeeld door ${stap} per trede`,'e-klein');
  return {svg:o,vb:'0 0 560 460',alt:`Omrekentrap van ${namen[van]} naar ${namen[naar]}`};
}
const LENGTE=['km','hm','dam','m','dm','cm','mm'],GEWICHT=['kg','hg','dag','g','dg','cg','mg'],OPP=['km²','hm²','dam²','m²','dm²','cm²','mm²'],INH=['m³','dm³','cm³','mm³'];

/* ---------- 1. Afronden ---------- */
function vAfronden(){
  const soort=kies(['dec','dec','rond','geld']);
  if(soort==='geld'){const p=rnd(2,40),n=kies([3,6,7]),bedrag=ex(p*1.37+rnd(1,99)/100),per=bedrag/n,a=Math.ceil(per*100-1e-9)/100;
    return {tag:'afronden',ask:`${n} vrienden delen een rekening van € ${nlx(bedrag)} eerlijk.`,big:'Hoeveel betaalt ieder? Rond af op centen.',cap:['Afronden op centen','Geld rond je af op twee decimalen. Kijk naar het derde cijfer achter de komma.'],
      scene:()=>kaart(`€ ${nlx(bedrag)} : ${n}`,'rond af op centen'),
      steps:[{t:'Ieder betaalt',type:'getal',hint:`${nlx(bedrag)} : ${n} = ${nlx(Math.round(per*10000)/10000)}… Kijk naar het derde decimaal.`,velden:[{l:'€',a:Math.round(per*100)/100,tol:.004,toon:nlx(Math.round(per*100)/100)}],diag:[[Math.floor(per*100)/100,'Kijk naar het derde cijfer achter de komma: is dat 5 of meer, dan rond je naar boven af.',.004]].filter(d=>Math.abs(d[0]-Math.round(per*100)/100)>.001),uit:`€ ${nlx(Math.round(per*100)/100)}`}],
      res:`€ ${nlx(Math.round(per*100)/100)}`};}
  if(soort==='rond'){const x=rnd(12345,987654),op=kies([['tientallen',10],['honderdtallen',100],['duizendtallen',1000],['tienduizendtallen',10000]]),a=Math.round(x/op[1])*op[1];
    return {tag:'afronden',ask:`Een festival had ${nlg(x)} bezoekers.`,big:`Rond af op ${op[0]}.`,cap:['Afronden op ronde getallen',`Kijk naar het cijfer rechts van de ${op[0]}. Is dat 5 of meer, dan rond je naar boven af.`],
      scene:()=>kaart(nlg(x),`afronden op ${op[0]}`),
      steps:[{t:`Op ${op[0]}`,type:'getal',hint:`Welk veelvoud van ${nlg(op[1])} ligt het dichtst bij ${nlg(x)}?`,velden:[{l:'afgerond',a,toon:nlg(a)}],diag:[[Math.floor(x/op[1])*op[1],'Kijk naar het cijfer erna: misschien moet je naar boven afronden.'],[Math.ceil(x/op[1])*op[1],'Kijk naar het cijfer erna: misschien moet je naar beneden afronden.']].filter(d=>d[0]!==a),uit:`${nlg(x)} ≈ ${nlg(a)}`}],
      res:`${nlg(x)} ≈ ${nlg(a)}`};}
  const d=kies([0,1,2]),x=ex(rnd(1,999)+rnd(1,9999)/10000),a=Math.round(x*10**d)/10**d;
  return {tag:'afronden',ask:`Je rekenmachine geeft ${nlx(x)}.`,big:`Rond af op ${d===0?'een geheel getal':d===1?'één decimaal':'twee decimalen'}.`,cap:['Afronden','Kijk naar het eerste cijfer dat wegvalt. 0 t/m 4: naar beneden. 5 t/m 9: naar boven.'],
    scene:()=>kaart(nlx(x),d===0?'op een geheel getal':`op ${d} decima${d===1?'al':'len'}`),
    steps:[{t:'Afgerond',type:'getal',hint:`Kijk naar het ${d+1}e cijfer achter de komma.`,velden:[{l:'afgerond',a,tol:Math.pow(10,-d)/2.5,toon:nlx(a)}],diag:[[Math.trunc(x*10**d)/10**d,'Je hebt de cijfers alleen weggestreept. Kijk of je naar boven moet afronden.',Math.pow(10,-d)/4]].filter(q=>Math.abs(q[0]-a)>1e-9),uit:`${nlx(x)} ≈ ${nlx(a)}`}],
    res:`${nlx(x)} ≈ ${nlx(a)}`};
}

/* ---------- 2. Grote getallen ---------- */
const WOORD=[['duizend',3],['miljoen',6],['miljard',9]];
function vGroot(){
  const [w,e]=kies(WOORD.slice(1)),m=kies([2.4,3.75,12.5,0.8,1.2,45.6]),x=ex(m*10**e);
  if(Math.random()<.5)return {tag:'grote getallen',ask:`In een krant staat: ${nlx(m)} ${w}.`,big:'Schrijf dit als gewoon getal.',cap:['Grote getallen',`1 ${w} = 1 met ${e} nullen. Typ het getal zonder punten.`],
    scene:()=>kaart(`${nlx(m)} ${w}`,`1 ${w} = ${nlg(10**e)}`),
    steps:[{t:'Als getal',type:'getal',hint:`${nlx(m)} × ${nlg(10**e)}`,velden:[{l:'getal',a:x,toon:nlg(x)}],diag:[[m*10**(e-3),'Tel de nullen: één miljoen heeft er 6, één miljard 9.'],[m*10**(e+3),'Tel de nullen: één miljoen heeft er 6, één miljard 9.']],uit:`${nlx(m)} ${w} = ${nlg(x)}`}],
    res:`${nlx(m)} ${w} = ${nlg(x)}`};
  const [w2,e2]=WOORD[1],[w1,e1]=WOORD[2],deel=ex(m*10**e1/(kies([2,4,5,8])*10**e2)),noemer=ex(m*10**e1/deel/10**e2);
  return {tag:'grote getallen',ask:`Een land geeft ${nlx(m)} ${w1} euro uit aan ${nlx(noemer)} ${w2} inwoners.`,big:'Hoeveel euro is dat per inwoner?',cap:['Rekenen met grote getallen','Schrijf beide getallen eerst helemaal uit, of reken met de nullen.'],
    scene:()=>kaart(`${nlx(m)} ${w1} : ${nlx(noemer)} ${w2}`),
    steps:[{t:'Per inwoner',type:'getal',hint:`${nlg(ex(m*10**e1))} : ${nlg(noemer*10**e2)}`,velden:[{l:'€',a:deel,toon:nlx(deel)}],diag:[[m/noemer,'Je vergat de nullen: '+w1+' en '+w2+' zijn niet even groot.']],uit:`€ ${nlx(deel)} per inwoner`}],
    res:`€ ${nlx(deel)} per inwoner`};
}

/* ---------- 3. Wetenschappelijke notatie ---------- */
function vNotatie(){
  const klein=Math.random()<.5,c=kies([1.5,2.3,4.06,7.8,3,9.1]),n=klein?-rnd(2,7):rnd(4,9),x=ex(c*10**n),txt=klein?nlx(x):nlg(x);
  if(Math.random()<.6)return {tag:'wetenschappelijke notatie',ask:`Het getal is ${txt}.`,big:'Schrijf het in de wetenschappelijke notatie.',cap:['Wetenschappelijke notatie',`Een getal tussen 1 en 10, keer een macht van 10. ${klein?'Een klein getal krijgt een negatieve macht.':'Tel hoeveel plaatsen de komma naar links schuift.'}`],
    scene:()=>kaart(txt,'… × 10^…'),
    steps:[{t:'Getal tussen 1 en 10',type:'getal',hint:'Schuif de komma tot er één cijfer (geen 0) voor de komma staat.',velden:[{l:'getal',a:c}],uit:`${nlx(c)}`},
      {t:'De macht van 10',type:'getal',hint:`Hoeveel plaatsen schoof de komma? ${klein?'Naar rechts: dan is de macht negatief.':'Naar links: dan is de macht positief.'}`,velden:[{l:'macht',a:n}],diag:[[-n,'Let op het teken: '+(klein?'een getal kleiner dan 1 heeft een negatieve macht.':'een groot getal heeft een positieve macht.')],[n+(klein?-1:1),'Tel de plaatsen opnieuw.']],uit:`${txt} = ${nlx(c)} × ${macht10(n)}`}],
    res:`${nlx(c)} × ${macht10(n)}`};
  return {tag:'wetenschappelijke notatie',ask:`Het getal is ${nlx(c)} × ${macht10(n)}.`,big:'Schrijf het als gewoon getal.',cap:['Wetenschappelijke notatie',`× ${macht10(n)}: schuif de komma ${Math.abs(n)} plaatsen naar ${n>0?'rechts':'links'}.`],
    scene:()=>kaart(`${nlx(c)} × ${macht10(n)}`),
    steps:[{t:'Als gewoon getal',type:'getal',hint:`Schuif de komma ${Math.abs(n)} plaatsen naar ${n>0?'rechts':'links'}. Typ zonder punten.`,velden:[{l:'getal',a:x,tol:Math.abs(x)*1e-6,toon:txt}],diag:[[ex(c*10**(-n)),'De komma moet de andere kant op.',Math.abs(c*10**(-n))*1e-6]],uit:`${nlx(c)} × ${macht10(n)} = ${txt}`}],
    res:`= ${txt}`};
}

/* ---------- 4. Lengte en gewicht ---------- */
function vLengteGewicht(){
  const L=Math.random()<.6?LENGTE:GEWICHT,i=kies(L===LENGTE?[0,3,5]:[0,3]),j=kies([0,1,2,3,4,5,6].filter(k=>k!==i&&Math.abs(k-i)<=4&&(L===GEWICHT?[0,3,6].includes(k):[0,3,4,5,6].includes(k)))),w=kies([2.5,0.75,12,345,0.06,4.8]),a=ex(w*10**(j-i));
  const ctx=L===LENGTE?'Een wandelroute':'Een pakket';
  return {tag:'eenheden',ask:`${ctx} is ${nlx(w)} ${L[i]}.`,big:`Hoeveel ${L[j]} is dat?`,cap:[L===LENGTE?'Lengte':'Gewicht',`Elke trede is × 10. Van ${L[i]} naar ${L[j]} is ${Math.abs(j-i)} trede${Math.abs(j-i)>1?'n':''} ${j>i?'omlaag: keer':'omhoog: gedeeld door'} ${nlg(10**Math.abs(j-i))}.`],
    scene:()=>trap(L,10,i,j),
    steps:[{t:`In ${L[j]}`,type:'getal',hint:`${j>i?'Vermenigvuldig met':'Deel door'} ${nlg(10**Math.abs(j-i))}.`,velden:[{l:L[j],a,tol:Math.abs(a)*1e-6,toon:nlx(a)}],diag:[[ex(w*10**(i-j)),'Andersom: van groot naar klein wordt het getal groter.',Math.abs(w*10**(i-j))*1e-6]],uit:`${nlx(w)} ${L[i]} = ${nlx(a)} ${L[j]}`}],
    res:`${nlx(w)} ${L[i]} = ${nlx(a)} ${L[j]}`};
}

/* ---------- 5. Oppervlakte en inhoud ---------- */
function vOppInhoud(){
  if(Math.random()<.5){const i=kies([3,4,5]),j=kies([3,4,5,6].filter(k=>k!==i)),w=kies([2.5,0.4,1200,36,0.08]),a=ex(w*100**(j-i));
    return {tag:'oppervlakte',ask:`Een vloer is ${nlx(w)} ${OPP[i]}.`,big:`Hoeveel ${OPP[j]} is dat?`,cap:['Eenheden van oppervlakte','Bij oppervlakte is elke trede × 100: 1 m² = 100 dm² = 10 000 cm².'],
      scene:()=>trap(OPP,100,i,j),
      steps:[{t:`In ${OPP[j]}`,type:'getal',hint:`Elke trede × 100. ${Math.abs(j-i)} trede${Math.abs(j-i)>1?'n':''}: ${j>i?'keer':'gedeeld door'} ${nlg(100**Math.abs(j-i))}.`,velden:[{l:OPP[j],a,tol:Math.abs(a)*1e-6,toon:nlx(a)}],diag:[[ex(w*10**(j-i)),'Bij oppervlakte is elke trede × 100, niet × 10.',Math.abs(w*10**(j-i))*1e-6]],uit:`${nlx(w)} ${OPP[i]} = ${nlx(a)} ${OPP[j]}`}],
      res:`${nlx(w)} ${OPP[i]} = ${nlx(a)} ${OPP[j]}`};}
  const k=kies([['m³','liter',1000],['dm³','liter',1],['cm³','ml',1],['liter','ml',1000],['m³','dm³',1000],['cm³','liter',0.001]]),w=kies([1.5,0.25,4,750,0.6]),a=ex(w*k[2]);
  return {tag:'inhoud',ask:`Een bak heeft een inhoud van ${nlx(w)} ${k[0]}.`,big:`Hoeveel ${k[1]} is dat?`,cap:['Eenheden van inhoud','1 dm³ = 1 liter · 1 cm³ = 1 ml · 1 m³ = 1000 liter. Bij inhoud is elke trede × 1000.'],
    scene:()=>trap(['m³','dm³ = L','cm³ = ml','mm³'],1000,{'m³':0,'dm³':1,'liter':1,'cm³':2,'ml':2}[k[0]],{'liter':1,'ml':2,'dm³':1}[k[1]]),
    steps:[{t:`In ${k[1]}`,type:'getal',hint:`1 ${k[0]} = ${nlx(k[2])} ${k[1]}.`,velden:[{l:k[1],a,tol:Math.abs(a)*1e-6,toon:nlx(a)}],diag:[[ex(w/k[2]),'Andersom: van een grote naar een kleine eenheid wordt het getal groter.',Math.abs(w/k[2])*1e-6]].filter(d=>k[2]!==1),uit:`${nlx(w)} ${k[0]} = ${nlx(a)} ${k[1]}`}],
    res:`${nlx(w)} ${k[0]} = ${nlx(a)} ${k[1]}`};
}

/* ---------- 6. Tijd ---------- */
const hm=m=>`${Math.floor(m/60)}:${String(m%60).padStart(2,'0')}`;
function vTijd(){
  const soort=kies(['dec','duur','min']);
  if(soort==='dec'){const u=rnd(1,4),q=kies([0.25,0.5,0.75,0.2,0.1,0.4]);
    return {tag:'tijd',ask:`Een fietstocht duurt ${nlx(u+q)} uur.`,big:'Hoeveel uur en minuten is dat?',cap:['Tijd','Een uur heeft 60 minuten, geen 100. 0,25 uur = 0,25 × 60 = 15 minuten.'],
      scene:()=>kaart(`${nlx(u+q)} uur`,'= … uur en … minuten'),
      steps:[{t:'Minuten',type:'getal',hint:`${nlx(q)} × 60`,velden:[{l:'minuten',a:q*60}],diag:[[q*100,'Een uur heeft 60 minuten, niet 100.']],uit:`${nlx(u+q)} uur = ${u} uur en ${nlx(q*60)} minuten`}],
      res:`${u} uur ${nlx(q*60)} min`};}
  if(soort==='min'){const m=kies([75,90,105,135,150,48]);
    return {tag:'tijd',ask:`Een film duurt ${m} minuten.`,big:'Hoeveel uur is dat, als kommagetal?',cap:['Tijd','Deel het aantal minuten door 60.'],
      scene:()=>kaart(`${m} min`,'= … uur'),
      steps:[{t:'In uren',type:'getal',hint:`${m} : 60`,velden:[{l:'uur',a:m/60,tol:.005,toon:nlx(Math.round(m/60*100)/100)}],diag:[[m/100,'Een uur heeft 60 minuten, niet 100.',.005]],uit:`${m} : 60 = ${nlx(Math.round(m/60*100)/100)} uur`}],
      res:`${nlx(Math.round(m/60*100)/100)} uur`};}
  const b=rnd(6*60,14*60)+kies([0,5,10,15,20,25,35,40,45,50]),d=rnd(35,300),e=b+d;
  return {tag:'tijdsduur',ask:`Een trein vertrekt om ${hm(b)} en komt aan om ${hm(e)}.`,big:'Hoeveel minuten duurt de reis?',cap:['Tijdsduur','Reken eerst door tot een heel uur, dan de hele uren, dan de rest.'],
    scene:()=>kaart(`${hm(b)} → ${hm(e)}`),
    steps:[{t:'Reistijd',type:'getal',hint:`Van ${hm(b)} tot ${hm(Math.ceil(b/60)*60)}, dan verder tot ${hm(e)}.`,velden:[{l:'minuten',a:d}],diag:[[(Math.floor(e/60)-Math.floor(b/60))*100+(e%60)-(b%60),'Je rekende alsof een uur 100 minuten heeft.']].filter(q=>q[0]!==d),uit:`${d} minuten = ${Math.floor(d/60)} uur en ${d%60} minuten`}],
    res:`${d} min`};
}

/* ---------- 7. Snelheid ---------- */
function vSnelheid(){
  const soort=kies(['kmu','ms','afstand']);
  if(soort==='afstand'){const v=kies([12,15,18,24,80,100]),t=kies([0.5,1.5,2.25,0.75]);
    return {tag:'snelheid',ask:`Je rijdt ${t<1?'':''}${nlx(t)} uur met een gemiddelde snelheid van ${v} km/u.`,big:'Hoeveel km leg je af?',cap:['Afstand, snelheid en tijd','afstand = snelheid × tijd (met de tijd in uren).'],
      scene:()=>kaart(`${v} km/u × ${nlx(t)} uur`),
      steps:[{t:'Afstand',type:'getal',hint:`${v} × ${nlx(t)}`,velden:[{l:'km',a:v*t}],uit:`${nlx(v*t)} km`}],
      res:`${nlx(v*t)} km`};}
  if(soort==='kmu'){const v=kies([36,54,72,90,108,18,120]);
    return {tag:'snelheid',ask:`Een auto rijdt ${v} km/u.`,big:'Hoeveel m/s is dat? Rond af op één decimaal.',cap:['Snelheid omrekenen','km/u → m/s: delen door 3,6. m/s → km/u: keer 3,6.'],
      scene:()=>kaart(`${v} km/u`,': 3,6 → m/s'),
      steps:[{t:'In m/s',type:'getal',hint:`${v} km/u = ${v*1000} m per 3600 s. Of: ${v} : 3,6.`,velden:[{l:'m/s',a:Math.round(v/3.6*10)/10,tol:.051}],diag:[[v*3.6,'Andersom: van km/u naar m/s deel je door 3,6.',.051]],uit:`${v} : 3,6 ≈ ${nlx(Math.round(v/3.6*10)/10)} m/s`}],
      res:`${nlx(Math.round(v/3.6*10)/10)} m/s`};}
  const v=kies([5,8,10,12.5,25,30]);
  return {tag:'snelheid',ask:`Een sprinter loopt ${nlx(v)} m/s.`,big:'Hoeveel km/u is dat?',cap:['Snelheid omrekenen','m/s → km/u: keer 3,6.'],
    scene:()=>kaart(`${nlx(v)} m/s`,'× 3,6 → km/u'),
    steps:[{t:'In km/u',type:'getal',hint:`${nlx(v)} × 3,6`,velden:[{l:'km/u',a:ex(v*3.6)}],diag:[[Math.round(v/3.6*100)/100,'Andersom: van m/s naar km/u vermenigvuldig je met 3,6.',.01]],uit:`${nlx(v)} × 3,6 = ${nlx(ex(v*3.6))} km/u`}],
    res:`${nlx(ex(v*3.6))} km/u`};
}

/* ---------- 8. Vuistregels ---------- */
function vVuistregel(){
  const R=kies([
    ()=>{const s=kies([3,6,9,12,15]);return {ctx:`Bij onweer tel je de seconden tussen bliksem en donder. Vuistregel: deel door 3, dan heb je de afstand in km.`,q:`Je telt ${s} seconden. Hoe ver weg is het onweer?`,a:s/3,e:'km',uit:`${s} : 3 = ${nlx(s/3)} km`,hint:`${s} : 3`};},
    ()=>{const h=kies([500,1000,1500,2500]),t=kies([15,20,24]);return {ctx:`Vuistregel: per 100 m hoger wordt het ongeveer 0,6 °C kouder. Beneden is het ${t} °C.`,q:`Hoe warm is het ongeveer op ${h} m hoogte?`,a:ex(t-h/100*0.6),e:'°C',uit:`${t} − ${h/100} × 0,6 = ${nlx(ex(t-h/100*0.6))} °C`,hint:`${h} m is ${h/100} keer 100 m.`};},
    ()=>{const v=kies([30,50,80,100,120]);return {ctx:`Vuistregel voor de remweg op een droge weg: (snelheid in km/u : 10)², in meter.`,q:`Wat is volgens de vuistregel de remweg bij ${v} km/u?`,a:(v/10)**2,e:'m',uit:`(${v} : 10)² = ${nlx(v/10)}² = ${nlx((v/10)**2)} m`,hint:`Eerst ${v} : 10, dan in het kwadraat.`};}])();
  return {tag:'vuistregels',ask:R.ctx,big:R.q,cap:['Vuistregels','Een vuistregel geeft een snelle schatting, geen precieze uitkomst.'],
    scene:()=>kaart('≈','vuistregel'),
    steps:[{t:'Schatting',type:'getal',hint:R.hint,velden:[{l:R.e,a:R.a,tol:.051}],uit:R.uit}],
    res:R.uit};
}

/* ---------- Leerpad ---------- */
const LEVELS=[
  {id:1,title:'Afronden',ex:'0 t/m 4 omlaag · 5 t/m 9 omhoog',desc:'Rond af op decimalen, ronde getallen en centen.',maak:vAfronden},
  {id:2,title:'Grote getallen',ex:'1 miljoen = 1 000 000',desc:'Schrijf en reken met miljoenen en miljarden.',maak:vGroot},
  {id:3,title:'Wetenschappelijke notatie',ex:'45 000 000 = 4,5 × 10⁷',desc:'Grote en kleine getallen als getal × macht van 10.',maak:vNotatie},
  {id:4,title:'Lengte en gewicht',ex:'km · hm · dam · m · dm · cm · mm',desc:'Reken om met de trap: elke trede × 10.',maak:vLengteGewicht},
  {id:5,title:'Oppervlakte en inhoud',ex:'× 100 · × 1000 · 1 dm³ = 1 L',desc:'Reken oppervlakte en inhoud om.',maak:vOppInhoud},
  {id:6,title:'Tijd',ex:'1 uur = 60 min',desc:'Kommagetallen van uren, minuten en reistijden.',maak:vTijd},
  {id:7,title:'Snelheid',ex:'km/u : 3,6 = m/s',desc:'Reken snelheid om en bereken de afstand.',maak:vSnelheid},
  {id:8,title:'Vuistregels',ex:'snel schatten',desc:'Gebruik een vuistregel om iets te schatten.',maak:vVuistregel},
  {id:9,title:'Alles door elkaar',ex:'welke aanpak past?',desc:'Alle onderdelen door elkaar.',maak:()=>kies([vAfronden,vGroot,vNotatie,vLengteGewicht,vOppInhoud,vTijd,vSnelheid,vVuistregel])()}];

const startBeeld=()=>trap(LENGTE,10,0,3);

/* ---------- Vrij proberen ---------- */
let V=Object.assign({soort:'lengte',w:1,van:3,naar:5},lees('vrij',{}));
const SOORTEN={lengte:[LENGTE,10],gewicht:[GEWICHT,10],opp:[OPP,100],inhoud:[INH,1000]};
function renderVrij(){
  const [L]=SOORTEN[V.soort];if(V.van>=L.length)V.van=0;if(V.naar>=L.length)V.naar=L.length-1;
  $('#left').innerHTML=`<section class="card">${vrijKop('<p>Kies een soort eenheid. Typ een getal en kies van welke naar welke eenheid je omrekent.</p>','Kijk hoeveel treden je omhoog of omlaag gaat.')}
    <div class="pick"><h3>Soort</h3><span class="seg" role="group" aria-label="Soort eenheid">${[['lengte','Lengte'],['gewicht','Gewicht'],['opp','Oppervlakte'],['inhoud','Inhoud']].map(([k,t])=>`<button type="button" data-soort="${k}" aria-pressed="${V.soort===k}">${t}</button>`).join('')}</span></div>
    <p><label>Getal <input id="vw" inputmode="decimal" value="${nlx(V.w)}" style="width:8em"></label></p>
    <div class="pick"><h3>Van</h3><span class="seg" role="group" aria-label="Van">${L.map((t,i)=>`<button type="button" data-van="${i}" aria-pressed="${V.van===i}">${t}</button>`).join('')}</span></div>
    <div class="pick"><h3>Naar</h3><span class="seg" role="group" aria-label="Naar">${L.map((t,i)=>`<button type="button" data-naar="${i}" aria-pressed="${V.naar===i}">${t}</button>`).join('')}</span></div>
    <p class="formule" id="vform" aria-live="polite"></p></section>`;
  $('#left').querySelectorAll('[data-soort]').forEach(b=>b.onclick=()=>{V.soort=b.dataset.soort;V.van=0;V.naar=1;renderVrij();$(`[data-soort="${V.soort}"]`).focus();});
  $('#left').querySelectorAll('[data-van]').forEach(b=>b.onclick=()=>{V.van=+b.dataset.van;renderVrij();$(`[data-van="${V.van}"]`).focus();});
  $('#left').querySelectorAll('[data-naar]').forEach(b=>b.onclick=()=>{V.naar=+b.dataset.naar;renderVrij();$(`[data-naar="${V.naar}"]`).focus();});
  $('#vw').oninput=()=>{const g=getal($('#vw').value);if(g!=null){V.w=g;vrijBeeld();}};
  vrijBeeld();
}
function vrijBeeld(){
  bewaar('vrij',V);const [L,stap]=SOORTEN[V.soort],a=ex(V.w*stap**(V.naar-V.van));
  toon(trap(V.soort==='inhoud'?['m³','dm³ = L','cm³ = ml','mm³']:L,stap,V.van,V.naar));
  $('#vform').textContent=`${nlx(V.w)} ${L[V.van]} = ${nlx(a)} ${L[V.naar]}`;
  caption(`${nlx(V.w)} ${L[V.van]} = ${nlx(a)} ${L[V.naar]}`,V.van===V.naar?'Zelfde eenheid.':`${Math.abs(V.naar-V.van)} trede${Math.abs(V.naar-V.van)>1?'n':''}: ${V.naar>V.van?'keer':'gedeeld door'} ${nlg(stap**Math.abs(V.naar-V.van))}`);
}

/* ---------- Uitleg ---------- */
const WALKS=[
  {n:'Afronden en grote getallen',s:[
    {id:'afronden',t:'Afronden',p:'Kijk naar het eerste cijfer dat wegvalt. Is dat 0, 1, 2, 3 of 4, dan rond je <b>naar beneden</b> af. Is het 5 of meer, dan <b>naar boven</b>. 3,4682 op twee decimalen: het derde cijfer is 8, dus 3,47.',sc:()=>kaart('3,4682 ≈ 3,47','op twee decimalen')},
    {id:'grote-getallen',t:'Grote getallen',p:'1 miljoen = 1 000 000 (6 nullen). 1 miljard = 1 000 000 000 (9 nullen). 2,4 miljoen = 2 400 000.',sc:()=>kaart('2,4 miljoen','= 2 400 000')},
    {id:'notatie',t:'Wetenschappelijke notatie',p:'Schrijf een getal als <b>een getal tussen 1 en 10</b> keer een macht van 10. 45 000 000 = 4,5 × 10⁷. 0,00032 = 3,2 × 10⁻⁴: bij kleine getallen is de macht negatief.',sc:()=>kaart('4,5 × 10⁷','= 45 000 000')}]},
  {n:'Eenheden',s:[
    {id:'trap',t:'De trap',p:'Van een grote naar een kleine eenheid ga je de trap <b>af</b>: het getal wordt groter. Bij lengte en gewicht is elke trede × 10.',sc:()=>trap(LENGTE,10,0,3)},
    {id:'opp-inhoud',t:'Oppervlakte en inhoud',p:'Bij oppervlakte is elke trede × <b>100</b>, bij inhoud × <b>1000</b>. Handig: 1 dm³ = 1 liter en 1 cm³ = 1 ml.',sc:()=>trap(OPP,100,3,5)},
    {id:'tijd-snelheid',t:'Tijd en snelheid',p:'Een uur heeft <b>60</b> minuten: 1,5 uur = 1 uur en 30 minuten. Snelheid: km/u gedeeld door 3,6 geeft m/s. Afstand = snelheid × tijd.',sc:()=>kaart('72 km/u = 20 m/s','72 : 3,6 = 20')}]},
  {n:'Veelgemaakte fouten',s:[
    {id:'fout-oppervlakte',t:"Oppervlakte",p:"Bij oppervlakte is elke trede <b>× 100</b>: 1 m² = 100 dm² = 10 000 cm².",sc:()=>foutBeeld("1 m² = 10 dm²","1 m² = 100 dm²")},
    {id:'fout-tijd',t:"Tijd",p:"Een uur heeft 60 minuten, geen 100. 1,5 uur = 1 uur en <b>30</b> minuten.",sc:()=>foutBeeld("1,5 uur = 1 uur 50 min","1,5 uur = 1 uur 30 min")},
    {id:'fout-snelheid',t:"Snelheid",p:"Van km/u naar m/s deel je door 3,6. 72 km/u = <b>20</b> m/s.",sc:()=>foutBeeld("72 km/u = 72 × 3,6 m/s","72 km/u = 72 : 3,6 = 20 m/s")}]},
];

const LAB={id:'eenhedenlab',titel:'Afronden en omrekenen',LEVELS,startBeeld,startCap:'Omrekenen met de trap',WALKS,HULP,renderVrij,vb:'0 0 560 460',
  leerpadNoot:'Procenten oefen je bij <a href="procentenlab/index.html">Procenten</a>, het gemiddelde bij <a href="statistieklab.html">Statistiek</a>.',
  uitlegInfo:['Waarom eenheden?','Een getal zonder eenheid zegt weinig. 5 kan 5 mm zijn, of 5 km. Omrekenen helpt je getallen te vergelijken.'],
  doelen:['Je kunt afronden op decimalen, ronde getallen en centen.','Je kunt werken met grote getallen (miljoen, miljard).','Je kunt de wetenschappelijke notatie gebruiken bij grote en kleine getallen.','Je kunt eenheden van lengte en gewicht omrekenen.','Je kunt eenheden van oppervlakte en inhoud omrekenen.','Je kunt rekenen met tijd.','Je kunt snelheid omrekenen en afstand berekenen.','Je kunt een vuistregel gebruiken om te schatten.'],
  opRij:`<table><thead><tr><th>soort</th><th>per trede</th><th>handig</th></tr></thead><tbody>
    <tr><td>lengte, gewicht</td><td>× 10</td><td>1 km = 1000 m · 1 kg = 1000 g</td></tr><tr><td>oppervlakte</td><td>× 100</td><td>1 m² = 10 000 cm²</td></tr><tr><td>inhoud</td><td>× 1000</td><td>1 dm³ = 1 L · 1 cm³ = 1 ml</td></tr><tr><td>snelheid</td><td></td><td>km/u : 3,6 = m/s</td></tr></tbody></table>`};
