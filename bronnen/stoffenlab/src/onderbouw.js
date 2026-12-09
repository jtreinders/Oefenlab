/* ============================================================
   ONDERBOUW (klas 1-2, Nova NaSk 1-2 vmbo-KGT hoofdstuk 2 Stoffen)
   Alleen in het Stoffenlab (tag :o in apps.js). Een onderbouw-onderdeel (ovw, oeig, …) gebruikt de
   opgaven, Vrij proberen en Uitleg van het vmbo-onderdeel waar het naar verwijst (ONDER_ALIAS in core.js).
   De opgaven krijgen daarom altijd niveau 'vmbo' mee: zo blijven ze precies gelijk aan die van vmbo.
   Nieuwe onderdelen die alleen bij de onderbouw horen, staan ook in dit bestand.
   ============================================================ */
for(const [o,b] of Object.entries(ONDER_ALIAS)) if(!GEN[o]) GEN[o]=(sup)=>GEN[b](sup,'vmbo');

/* ------------------------------------------------------------
   Tekeningen: bekerglas en blokje op de weegschaal, kogel en ring
   ------------------------------------------------------------ */
const OB_INK='#344b60';
let obBeeldNummer=0;
function obGlas(vul=0,kleur='#a9d1ef'){
  const y=76-41*vul,hull='M77 31L82 71Q83 79 94 79H129Q139 79 140 70L144 31';
  return `<g data-ob-glas=""><path d="${hull}" fill="#f3f9fc" stroke="${OB_INK}" stroke-width="1.5"/>
    <path d="M75 31q9-6 34-6q24 0 36 6q-8 7-35 7q-20 0-28-3l-7-4z" fill="#e2eff5" stroke="${OB_INK}" stroke-width="1.4"/>
    ${vul>0?`<path d="M${81+4*(1-vul)} ${y}Q110 ${y+4} ${141-4*(1-vul)} ${y}L137 72Q136 77 128 77H93Q85 77 85 71Z" fill="${kleur}" opacity=".79"/>
      <path d="M${81+4*(1-vul)} ${y}Q110 ${y+4} ${141-4*(1-vul)} ${y}" fill="none" stroke="#698fa8" stroke-width="1.12"/>`:''}
    <path d="M85 39l3 28q1 7 8 7m39-34-4 30" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M116 44h13m-9 5h9m-13 5h13m-9 5h9m-13 5h13" fill="none" stroke="#7895a8" stroke-width="1.1"/></g>`;
}
const OB_KLEUR={
  aluminium:['#d9e3ea','#a7b9c9','#667f95'],ijzer:['#b8c5cc','#8093a1','#495e70'],
  koper:['#edb08b','#cc825c','#8c462e'],lood:['#a7abb7','#777b8d','#575d6b'],
  zink:['#cad8dc','#9cacac','#6a7e8d'],eikenhout:['#e2bc82','#c09158','#936842'],
  kurk:['#d8ae71','#c3945b','#94693c'],tin:['#d9e4e6','#b8c9cd','#748991'],
  goud:['#f5d477','#deb04c','#a8792f'],zilver:['#eff4f7','#c2d0db','#8499aa']
};
function obBlok(st,schaal=1,label=true){
  if(st==='ijzer'&&!label&&schaal<.5)return `<g data-ob-voorwerp="spijker"><path d="M100 78h17l4-1.6-4-1.6h-17z" fill="#94a7b3" stroke="#445a6b" stroke-width=".8"/><path d="M100 73v6" stroke="#4e6577" stroke-width="2"/></g>`;
  const w=34*schaal,h=27*schaal,d=9*schaal,x=110-w/2-d/2,y=80-h;
  const [licht,front,donker]=OB_KLEUR[st]||OB_KLEUR.ijzer;
  const hout=st==='eikenhout',kurk=st==='kurk';
  return `<g data-ob-voorwerp="${esc(st)}">
    <path d="M${x} ${y}l${d} ${-d*.72}h${w}l${-d} ${d*.72}Z" fill="${licht}" stroke="${donker}" stroke-width="1"/>
    <path d="M${x+w} ${y}l${d} ${-d*.72}v${h}l${-d} ${d*.72}Z" fill="${donker}" stroke="${donker}" stroke-width="1"/>
    <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${front}" stroke="${donker}" stroke-width="1"/>
    ${hout ? [1,2,3,4].map(i=>`<path d="M${x+.8} ${y+(i/5)*h}q${w*.27} ${-2*schaal} ${w*.54} 0t${w*.44} 0" fill="none" stroke="${donker}" opacity=".56" stroke-width=".7"/>`).join('')
      : kurk ? Array.from({length:15},(_,i)=>`<ellipse cx="${x+w*(.1+((i*37)%77)/100)}" cy="${y+h*(.12+((i*53)%75)/100)}" rx="${.6*schaal}" ry="${.49*schaal}" fill="${donker}" opacity=".6"/>`).join('')
      : `<path d="M${x+2} ${y+2}h${w-4}m${-w+4} 0v${Math.max(1,h-6)}" opacity=".8" fill="none" stroke="${licht}" stroke-width="1.2"/>`}
    ${label?`<text x="110" y="${Math.max(18,y-d-6)}" text-anchor="middle" font-size="12" font-weight="700" fill="${OB_INK}">${esc(st)}</text>`:''}</g>`;
}
function obWeegschaal(m,unit='g',obj=''){
  const id='ob-w-'+(++obBeeldNummer);
  return `<svg viewBox="0 0 220 166" role="img" aria-label="Weegschaal: ${esc(m)} ${esc(unit)}" data-ob-weegschaal="">
    <defs><linearGradient id="${id}-pan" x2="0%" y2="100%"><stop stop-color="#f2f6f7"/><stop offset="1" stop-color="#8f9daa"/></linearGradient>
    <linearGradient id="${id}-front" x2="0%" y2="100%"><stop stop-color="#5a7187"/><stop offset="1" stop-color="#344b60"/></linearGradient></defs>
    <ellipse cx="110" cy="148" rx="93" ry="7" fill="#b5c5d0" opacity=".5"/>
    <path d="M47 91h126l21 32v20H26v-20z" fill="url(#${id}-front)" stroke="#344b60" stroke-width="1.7" stroke-linejoin="round"/>
    <path d="M47 91h126l18 30H29Z" fill="#9bafbf" stroke="#455d72" stroke-width="1"/>
    <ellipse cx="110" cy="92" rx="76" ry="12" fill="#607587"/>
    <ellipse cx="110" cy="88" rx="76" ry="12" fill="url(#${id}-pan)" stroke="#687e8e" stroke-width="1.2"/>
    <path d="M44 87q13-7 64-7m8 0q38 0 61 6" fill="none" stroke="#fff" opacity=".72"/>
    ${obj}
    <rect x="65" y="115" width="91" height="24" rx="3" fill="#192b34" stroke="#b7c8ce" stroke-width="1.05"/>
    <text x="150" y="132" text-anchor="end" font-size="16" font-family="monospace" font-weight="700" fill="#d4f3e7">${esc(m)} ${esc(unit)}</text>
    <rect x="31" y="121" width="26" height="14" rx="4" fill="#4a6478" stroke="#c1d0d8" stroke-width=".8"/>
    <rect x="163" y="121" width="25" height="14" rx="4" fill="#4a6478" stroke="#c1d0d8" stroke-width=".8"/>
    <text x="176" y="130.5" text-anchor="middle" font-size="7" fill="#fff">TARRA</text>
  </svg>`;
}
function obKogel(T,ringT=20){
  // De opening blijft meetkundig gekoppeld aan de bestaande simulatie.
  const k=3.5e-5/3*25,r=30*(1+k*(T-20)),ri=30*(1+k*(ringT-20))+.6;
  const past=r<=ri, id='ob-k-'+(++obBeeldNummer), x=154, y=105, kap=ri*.26, cy=past?y-5:y-r+3;
  const rullet=Math.round(r*10)/10;
  return `<svg viewBox="0 0 260 175" role="img" aria-label="${past?'De kogel past door de ring':'De kogel past niet door de ring'}" data-ob-kogel="${past?'past':'klemt'}">
    <defs><radialGradient id="${id}-bal" cx=".28" cy=".2" r=".8"><stop stop-color="#f4f8fa"/><stop offset=".46" stop-color="${T>300?'#ba9b86':'#9dafbb'}"/><stop offset="1" stop-color="#43545f"/></radialGradient>
      <linearGradient id="${id}-ring" x2="0%" y2="100%"><stop stop-color="#f0d7a1"/><stop offset=".5" stop-color="#b39766"/><stop offset="1" stop-color="#8d7046"/></linearGradient></defs>
    <ellipse cx="134" cy="144" rx="100" ry="7" fill="#c6d3dc"/>
    <path d="M20 31h9v106h-9zm-8 102h52v10H12z" fill="#526b7e" stroke="#354d5e" stroke-width="1.1"/>
    <path d="M26 104h${x-ri-24}" fill="none" stroke="#8193a1" stroke-width="7" stroke-linecap="round"/>
    <ellipse cx="${x}" cy="${y}" rx="${ri+5}" ry="${kap+4}" fill="none" stroke="#796444" stroke-width="7"/>
    <path d="M${x-ri-5} ${y}a${ri+5} ${kap+4} 0 0 1 ${2*ri+10} 0" fill="none" stroke="url(#${id}-ring)" stroke-width="6"/>
    <path d="M${x+r*.65} ${cy-r*.68}l${75-r*.65} ${-24+r*.68}" stroke="#637889" stroke-width="5.8" stroke-linecap="round"/>
    <circle cx="${x}" cy="${cy}" r="${rullet}" fill="url(#${id}-bal)" stroke="#4d6170" stroke-width="1.25"/>
    <path d="M${x-ri-5} ${y}a${ri+5} ${kap+4} 0 0 0 ${2*ri+10} 0" fill="none" stroke="#8f754f" stroke-width="7"/>
    <path d="M${x-ri-5} ${y-1.3}a${ri+5} ${kap+4} 0 0 0 ${2*ri+10} 0" fill="none" stroke="url(#${id}-ring)" stroke-width="5"/>
    <text x="130" y="166" text-anchor="middle" font-size="12" font-weight="700" fill="${OB_INK}">${past?'De kogel past door de ring':'De kogel past niet door de ring'}</text></svg>`;
}
function obFoto(naam,alt,bijschrift,gegenereerd=true) {
  const bron=naam.startsWith('../img/')||naam.startsWith('./schoonmaak/')?naam:`./stoffenlab-onderbouw/beeld/${naam}.webp`;
  return `<figure class="ob-praktijk"><img src="${bron}" alt="${esc(alt)}" loading="lazy" decoding="async"><figcaption>${esc(bijschrift)}${gegenereerd?' Gegenereerde praktijkillustratie.':''}</figcaption></figure>`;
}
const obKijk=(v,naam,alt,bijschrift,gegenereerd=true)=>!window.SITE_NAV?v:({...v,cap:v.cap+`<details class="ob-kijk"><summary>Bekijk het praktijkbeeld</summary>${obFoto(naam,alt,bijschrift,gegenereerd)}</details>`});
const obMengselFoto=()=>!window.SITE_NAV?vSVG(oplDroog(),cap('Een droog mengsel van zand en zout.')):({html:obFoto('zand-zout','Schaaltje met grof wit zout gemengd met fijn zand.','Droog mengsel op de practicumtafel: witte zoutkristallen en fijn zand.'),cap:cap('Zand en zout: de korrels zijn door elkaar gemengd.')});
const obVolT=(V0,T,beta=3.5e-5)=>V0*(1+beta*(T-20));

/* ------------------------------------------------------------
   OPGAVEN
   ------------------------------------------------------------ */
GEN.omas=(sup)=>{
  const v=pick(['aftrek','aftrek','tarra','vergeten','knop']);
  if(v==='aftrek'){ const leeg=pick([48.2,62.4,85.0,104.6,121.3]), inh=pick([25.0,40.5,73.2,98.6,120.0]), vol=+(leeg+inh).toFixed(1), stof=pick(['water','olie','zout water','alcohol']);
    const steps=[nf(`Hoeveel gram ${stof} zit in het bekerglas?`,[{id:'m',want:inh,tol:.06,unit:'g',aria:'massa',msg:x=>near(x,vol,.1)?'Dat is de massa van glas én inhoud samen. Trek de massa van het lege glas eraf.':near(x,leeg,.1)?'Dat is het lege glas.':'massa inhoud = massa vol − massa leeg'}],
      {hint:'massa van de inhoud = massa vol glas − massa leeg glas',why:`${nl(vol,1)} − ${nl(leeg,1)} = ${nl(inh,1)} g`})];
    return {key:'oa'+leeg+inh,label:'Massa van de inhoud',prompt:`<div class="ask">Je weegt een bekerglas eerst leeg en daarna met ${stof}.</div><div class="meas"><span>leeg: <b>${nl(leeg,1)} g</b></span><span>met ${stof}: <b>${nl(vol,1)} g</b></span></div>`,steps,
      view:()=>vPair(obWeegschaal(nl(leeg,1),'g',obGlas(0)),obWeegschaal(nl(vol,1),'g',obGlas(.55,stof==='olie'?'#f1d77a':'#a9d1ef')),cap('Links leeg, rechts met inhoud.'))}; }
  if(v==='tarra'){ const inh=pick([12.4,23.6,31.8,47.5,8.9]), stof=pick(['zout','suiker','zand','meel']);
    const steps=[];
    if(sup!=='none') steps.push(ch('Je zet het lege bakje op de weegschaal en drukt op tarra. Wat wijst de weegschaal dan aan?',['0,0 g','de massa van het bakje','niets: hij staat uit'],'0,0 g',{hint:'Tarra zet de weegschaal op nul, met het bakje erop.',why:'Na tarra wijst de weegschaal 0,0 g aan. Het bakje telt niet meer mee.'}));
    steps.push(nf(`Daarna doe je ${stof} in het bakje. Hoeveel gram ${stof} is het?`,[{id:'m',want:inh,tol:.06,unit:'g',aria:'massa'}],{hint:'Na tarra meet de weegschaal alleen wat je erbij doet.',why:`De weegschaal wijst ${nl(inh,1)} g aan: dat is alleen het ${stof}.`}));
    return {key:'ot'+inh+stof,label:'De tarra-knop',prompt:`<div class="ask">Je gebruikt de tarra-knop.</div><div class="meas"><span>na tarra en ${stof} erbij: <b>${nl(inh,1)} g</b></span></div>`,steps,
      view:()=>vSVG(obWeegschaal(nl(inh,1),'g',obGlas(.25,'#f0ece2')),cap('Tarra: de weegschaal op nul zetten met het bakje erop.'))}; }
  if(v==='vergeten'){ const bak=pick([12.5,18.0,24.6,9.4]), inh=pick([32.5,45.0,27.8,60.2]), tot=+(bak+inh).toFixed(1);
    const steps=[nf('Hoeveel gram meel zit er in het bakje?',[{id:'m',want:inh,tol:.06,unit:'g',aria:'massa',msg:x=>near(x,tot,.1)?'De weegschaal telt het bakje nog mee. Trek de massa van het bakje eraf.':'meel = totaal − bakje'}],{hint:'Je bent tarra vergeten: het bakje telt mee.',why:`${nl(tot,1)} − ${nl(bak,1)} = ${nl(inh,1)} g`})];
    return {key:'ov'+bak+inh,label:'Tarra vergeten',prompt:`<div class="ask">Een bakje weegt ${nl(bak,1)} g. Je doet er meel in, maar je vergeet de tarra-knop.</div><div class="meas"><span>de weegschaal wijst: <b>${nl(tot,1)} g</b></span></div>`,steps,
      view:()=>vSVG(obWeegschaal(nl(tot,1),'g',obGlas(.35,'#f0ece2')),cap('Zonder tarra telt het bakje mee.'))}; }
  const steps=[ch('Waarvoor gebruik je de tarra-knop van een weegschaal?',['om de weegschaal op nul te zetten met het bakje erop','om het volume te meten','om de massa in kilogram te zien','om de weegschaal uit te zetten'],'om de weegschaal op nul te zetten met het bakje erop',{hint:'Je wilt alleen de massa van de inhoud weten.',why:'Met tarra zet je de weegschaal op nul terwijl het lege bakje erop staat. Dan meet je daarna alleen de inhoud.'}),
    ch('In welke eenheid meet een weegschaal in het lokaal meestal?',['gram (g)','milliliter (mL)','centimeter (cm)','graden Celsius (°C)'],'gram (g)',{hint:'Massa meet je in gram of kilogram.',why:'Massa meet je in gram (g) of kilogram (kg).'})];
  return {key:'ok'+Math.random().toString(36).slice(2,4),label:'De weegschaal',prompt:'<div class="ask">De weegschaal</div>',steps:sup==='none'?steps.slice(0,1):steps,view:()=>vSVG(obWeegschaal('0,0','g',obGlas(0)),cap('Een weegschaal meet de massa.'))};
};
GEN.over=(sup)=>{
  const ST=['aluminium','ijzer','koper','lood','zink','eikenhout','kurk','tin'];
  const v=pick(['gelijk','gelijk','zelfde','wat','eig']);
  if(v==='gelijk'){ const [a,b]=sample(ST,2), V=pick([5,10,20,25]), ma=+(DENS[a]*V).toFixed(1), mb=+(DENS[b]*V).toFixed(1), groot=DENS[a]>DENS[b]?a:b;
    const steps=[ch('Welke stof heeft de grootste dichtheid?',[a,b],groot,{hint:'De blokjes zijn even groot. Het zwaarste blokje is van de stof met de grootste dichtheid.',why:`Even groot, maar ${groot} is zwaarder: ${groot} heeft de grootste dichtheid.`})];
    if(sup!=='none'||Math.random()<.5) steps.push(nf(`Hoeveel gram is 1 cm³ ${a}?`,[{id:'r',want:+(ma/V).toFixed(2),tol:.011,unit:'g',aria:'massa per cm³',msg:x=>near(x,V/ma,.02)?'Andersom gedeeld: massa : volume.':'massa : volume'}],{hint:`Deel de massa door het volume: ${nl(ma,1)} : ${V}.`,why:`${nl(ma,1)} : ${V} = ${nl(ma/V,2)} g per cm³`}));
    return {key:'og'+a+b+V,label:'Even grote blokjes',prompt:`<div class="ask">Twee blokjes zijn allebei ${V} cm³.</div><div class="meas"><span>${a}: <b>${nl(ma,1)} g</b></span><span>${b}: <b>${nl(mb,1)} g</b></span></div>`,steps,
      view:()=>vPair(obWeegschaal(nl(ma,1),'g',obBlok(a)),obWeegschaal(nl(mb,1),'g',obBlok(b)),cap('Even groot: dan kun je eerlijk vergelijken.'))}; }
  if(v==='zelfde'){ const st=pick(['aluminium','ijzer','koper','zink']), V1=pick([5,8,10]), k=pick([2,3,4]), V2=V1*k, m1=+(DENS[st]*V1).toFixed(1), m2=+(DENS[st]*V2).toFixed(1);
    const steps=[];
    if(sup==='full') steps.push(nf('Hoeveel gram is 1 cm³ van het kleine blok?',[{id:'r',want:+(m1/V1).toFixed(2),tol:.011,unit:'g',aria:'massa per cm³'}],{hint:'massa : volume',why:`${nl(m1,1)} : ${V1} = ${nl(m1/V1,2)} g`}));
    steps.push(ch('Hebben de twee blokken dezelfde dichtheid?',['ja, het is dezelfde stof','nee, het grote blok heeft een grotere dichtheid','nee, het kleine blok heeft een grotere dichtheid'],'ja, het is dezelfde stof',{hint:'Reken voor beide blokken de massa van 1 cm³ uit.',why:`${nl(m1,1)} : ${V1} = ${nl(m2,1)} : ${V2} = ${nl(DENS[st],2)} g per cm³. Dichtheid is een stofeigenschap: groot of klein maakt niet uit.`}));
    return {key:'oz'+st+V1+k,label:'Groot en klein blok',prompt:`<div class="ask">Twee blokken ${st}.</div><div class="meas"><span>klein: <b>${V1} cm³, ${nl(m1,1)} g</b></span><span>groot: <b>${V2} cm³, ${nl(m2,1)} g</b></span></div>`,steps,
      view:()=>vPair(obWeegschaal(nl(m1,1),'g',obBlok(st,.8)),obWeegschaal(nl(m2,1),'g',obBlok(st,1.3)),cap('Hetzelfde materiaal, een ander volume.'))}; }
  if(v==='wat') return {key:'ow'+ri(0,99),label:'Eerlijk vergelijken',prompt:'<div class="ask">Is hout lichter dan ijzer? Een grote balk hout is zwaarder dan een klein spijkertje.</div>',
    steps:[ch('Wat moet gelijk zijn om eerlijk te vergelijken?',['het volume','de massa','de vorm','de kleur'],'het volume',{hint:'Vergelijk stukjes die even groot zijn.',why:'Vergelijk de massa van even grote stukjes, bijvoorbeeld van 1 cm³. Dan zie je welke stof echt zwaarder is.'})],
    view:()=>vPair(obWeegschaal('2400','g',obBlok('eikenhout',1.8,false)),obWeegschaal('3,9','g',obBlok('ijzer',.25,false)),cap('Een grote balk hout tegen een klein spijkertje: niet eerlijk.'))};
  return {key:'oe'+ri(0,99),label:'Een stofeigenschap',prompt:'<div class="ask">Dichtheid is een stofeigenschap.</div>',
    steps:[ch('Wat betekent dat?',['elk stuk van dezelfde stof heeft dezelfde dichtheid','een groot stuk heeft een grotere dichtheid','de dichtheid hangt af van de vorm','alle stoffen hebben dezelfde dichtheid'],'elk stuk van dezelfde stof heeft dezelfde dichtheid',{hint:'Een klein en een groot blok koper: hoeveel gram is 1 cm³?',why:'Groot of klein, elke cm³ koper weegt 8,96 g. Daarom kun je een stof aan zijn dichtheid herkennen.'})],
    view:()=>vPair(obWeegschaal('44,8','g',obBlok('koper',.8)),obWeegschaal('179,2','g',obBlok('koper',1.3)),cap('5 cm³ en 20 cm³ koper: allebei 8,96 g per cm³.'))};
};
GEN.ouit=(sup)=>{
  const v=pick(['mvd','mvd','kogel','warmkoud','praktijk']);
  if(v==='mvd'){ const st=pick(['een ijzeren kogel','een koperen staaf','water','de lucht in een ballon']);
    const steps=[ch('Wat gebeurt er met de massa?',['die blijft gelijk','die wordt groter','die wordt kleiner'],'die blijft gelijk',{hint:'Er komt geen stof bij en er gaat geen stof af.',why:'De massa blijft gelijk: er komt niets bij en er gaat niets af.'}),
      ch('Wat gebeurt er met het volume?',['dat wordt groter','dat blijft gelijk','dat wordt kleiner'],'dat wordt groter',{hint:'De deeltjes bewegen meer en gaan verder uit elkaar.',why:'Het volume wordt groter: de stof zet uit.'}),
      ch('Wat gebeurt er met de dichtheid?',['die wordt kleiner','die blijft gelijk','die wordt groter'],'die wordt kleiner',{hint:'Dezelfde massa in een groter volume.',why:'Dezelfde massa in een groter volume: de dichtheid wordt kleiner.'})];
    return {key:'om'+st,label:'Verwarmen',prompt:`<div class="ask">Je verwarmt ${st}.</div>`,steps:sup==='none'?steps.slice(1):steps,view:()=>vPair(obKogel(20),obKogel(500,20),cap('Links koud, rechts heet (het uitzetten is overdreven getekend).'))}; }
  if(v==='kogel') return {key:'ok'+ri(0,9),label:'Kogel en ring',prompt:'<div class="ask">Een koude kogel past precies door een ring. Je verwarmt de kogel.</div>',
    steps:[ch('Past de kogel nu nog door de ring?',['nee, de kogel is uitgezet','ja, er verandert niets','ja, de kogel is gekrompen'],'nee, de kogel is uitgezet',{hint:'Wat doet een stof als hij warmer wordt?',why:'De warme kogel is uitgezet: zijn volume is groter. Hij past niet meer door de ring.'})],
    view:()=>vSVG(obKogel(500,20),cap('Het uitzetten is overdreven getekend.'))};
  if(v==='warmkoud') return {key:'ow'+ri(0,9),label:'Warm en koud water',prompt:'<div class="ask">Warm water en koud water.</div>',
    steps:[ch('Welk water heeft de kleinste dichtheid?',['het warme water','het koude water','allebei even groot'],'het warme water',{hint:'Warm water is uitgezet.',why:'Warm water is uitgezet. Het heeft een kleinere dichtheid en blijft bovenop koud water drijven.'})],
    view:()=>vSVG(`<svg viewBox="0 0 220 150" role="img" aria-label="Bak met warm water boven koud water"><rect x="40" y="20" width="140" height="110" fill="#fff" stroke="var(--ink)" stroke-width="2.5"/><rect x="42" y="30" width="136" height="45" fill="#f6c3b4"/><rect x="42" y="75" width="136" height="53" fill="#a9d1ef"/><text x="110" y="58" text-anchor="middle" font-size="13">warm</text><text x="110" y="106" text-anchor="middle" font-size="13">koud</text></svg>`,cap('Warm water drijft op koud water.'))};
  const P=[['Waarom zit er een naad in een brug of tussen spoorrails?','zodat het metaal ruimte heeft om uit te zetten als het warm is','zodat regenwater weg kan','om gewicht te besparen'],
    ['Waarom stijgt een heteluchtballon op?','warme lucht heeft een kleinere dichtheid dan koude lucht','warme lucht heeft een grotere massa','de ballon wordt kleiner']];
  const [q,g,...f]=pick(P);
  return {key:'op'+q.length,label:'Uitzetten in de praktijk',prompt:`<div class="ask">${q}</div>`,steps:[ch(q,[g,...f],g,{hint:'Een stof zet uit als hij warmer wordt.',why:g[0].toUpperCase()+g.slice(1)+'.'})],
    view:()=>vSVG(obKogel(300,20),cap('Stoffen zetten uit als ze warmer worden.'))};
};

/* ------------------------------------------------------------
   VRIJ PROBEREN
   ------------------------------------------------------------ */
const obW={glas:false,tarra:0,water:0,zout:0};
function labWeeg(ui){
  const totaal=()=>(obW.glas?85.0:0)+obW.water+obW.zout, lees=()=>totaal()-obW.tarra;
  ui.innerHTML=`<div class="actions"><button class="btn sec" id="wglas" type="button">${obW.glas?'Bekerglas eraf':'Leeg bekerglas erop'}</button><button class="btn" id="wtar" type="button">Tarra</button></div>
   <div class="actions"><button class="btn sec" id="wwat" type="button" ${obW.glas?'':'disabled'}>Water erbij (+ 25,0 g)</button><button class="btn sec" id="wzou" type="button" ${obW.glas?'':'disabled'}>Zout erbij (+ 5,0 g)</button><button class="btn sec" id="wleeg" type="button">Opnieuw</button></div><div class="fb info" id="wfb"></div>`;
  const teken=m=>{ showView(vSVG(obWeegschaal(nl(lees(),1),'g',obW.glas?obGlas(Math.min(.9,(obW.water+obW.zout)/150),obW.zout?'#cfe3f0':'#a9d1ef'):''),cap(`${obW.glas?'bekerglas 85,0 g':'geen bekerglas'} · water ${nl(obW.water,1)} g · zout ${nl(obW.zout,1)} g`))); fbSet($('#wfb'),'info',m); };
  $('#wglas').onclick=()=>{ obW.glas=!obW.glas; if(!obW.glas){ obW.water=obW.zout=0; } labWeeg(ui); teken(obW.glas?'Het lege bekerglas weegt 85,0 g. Druk op Tarra om de weegschaal op nul te zetten.':'De weegschaal is leeg.'); };
  $('#wtar').onclick=()=>{ obW.tarra=totaal(); teken('<b>Tarra:</b> de weegschaal staat op 0,0 g. Wat je er nu bij doet, meet je apart.'); };
  $('#wwat').onclick=()=>{ obW.water+=25; teken(obW.tarra?`Je ziet alleen wat je na de tarra erbij hebt gedaan: ${nl(lees(),1)} g.`:`Glas en water samen: ${nl(lees(),1)} g. Wil je alleen het water? Trek 85,0 g af, of gebruik eerst Tarra.`); };
  $('#wzou').onclick=()=>{ obW.zout+=5; teken(`De weegschaal wijst ${nl(lees(),1)} g aan.`); };
  $('#wleeg').onclick=()=>{ Object.assign(obW,{glas:false,tarra:0,water:0,zout:0}); labWeeg(ui); teken('Begin opnieuw: zet een leeg bekerglas op de weegschaal.'); };
  teken(obW.glas?`De weegschaal wijst ${nl(lees(),1)} g aan.`:'Zet een leeg bekerglas op de weegschaal.');
}
const obV={a:'aluminium',b:'koper',V:10,gelijk:true,Vb:10};
function labVergelijk(ui){
  const ST=['aluminium','ijzer','koper','lood','zink','eikenhout','kurk','tin','goud','zilver'];
  ui.innerHTML=`<div>${segHTML('vgel',[['1','Even groot'],['0','Zelf volume kiezen']],obV.gelijk?'1':'0')}</div>
   <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px"><label class="small">Blok A<select id="va">${ST.map(s=>`<option ${s===obV.a?'selected':''}>${s}</option>`).join('')}</select></label><label class="small">Blok B<select id="vb">${ST.map(s=>`<option ${s===obV.b?'selected':''}>${s}</option>`).join('')}</select></label></div>
   <label class="small">Volume blok A: <b id="vVa">${obV.V} cm³</b><input type="range" id="vV" min="1" max="40" value="${obV.V}"></label>
   ${obV.gelijk?'':`<label class="small">Volume blok B: <b id="vVb">${obV.Vb} cm³</b><input type="range" id="vVB" min="1" max="40" value="${obV.Vb}"></label>`}<div class="fb info" id="vfb"></div>`;
  const teken=()=>{ const Vb=obV.gelijk?obV.V:obV.Vb, ma=DENS[obV.a]*obV.V, mb=DENS[obV.b]*Vb;
    showView(vPair(obWeegschaal(nl(ma,1),'g',obBlok(obV.a,Math.cbrt(obV.V/10))),obWeegschaal(nl(mb,1),'g',obBlok(obV.b,Math.cbrt(Vb/10))),cap(`A: ${obV.V} cm³ · B: ${Vb} cm³`)));
    fbSet($('#vfb'),'info',obV.gelijk?`Even groot (${obV.V} cm³). 1 cm³ ${obV.a}: <b>${nl(DENS[obV.a],2)} g</b> · 1 cm³ ${obV.b}: <b>${nl(DENS[obV.b],2)} g</b>. ${DENS[obV.a]===DENS[obV.b]?'Even zwaar.':`<b>${DENS[obV.a]>DENS[obV.b]?obV.a:obV.b}</b> heeft de grootste dichtheid.`}`
      :`Niet even groot: het zwaarste blok zegt nu niets over de stof. Reken de massa van 1 cm³ uit: A ${nl(ma,1)} : ${obV.V} = ${nl(DENS[obV.a],2)} g, B ${nl(mb,1)} : ${Vb} = ${nl(DENS[obV.b],2)} g.`); };
  wireSeg('vgel',v=>{ obV.gelijk=v==='1'; labVergelijk(ui); });
  $('#va').onchange=e=>{ obV.a=e.target.value; teken(); }; $('#vb').onchange=e=>{ obV.b=e.target.value; teken(); };
  $('#vV').oninput=e=>{ obV.V=+e.target.value; $('#vVa').textContent=obV.V+' cm³'; teken(); };
  if(!obV.gelijk) $('#vVB').oninput=e=>{ obV.Vb=+e.target.value; $('#vVb').textContent=obV.Vb+' cm³'; teken(); };
  teken();
}
const obU={T:20};
function labUitzet(ui){
  ui.innerHTML=`<label class="small">Temperatuur van de ijzeren kogel: <b id="uT">${obU.T} °C</b><input type="range" id="uS" min="20" max="600" step="10" value="${obU.T}"></label><div class="fb info" id="ufb"></div>`;
  const teken=()=>{ const V=obVolT(10,obU.T), m=78.7, rho=m/V;
    showView(vSVG(obKogel(obU.T,20),cap('Het uitzetten is 25 × overdreven getekend.')));
    fbSet($('#ufb'),'info',`massa <b>${nl(m,1)} g</b> (blijft gelijk) · volume <b>${nl(V,2)} cm³</b> · dichtheid <b>${nl(rho,2)} g/cm³</b>. ${obU.T>20?'Warmer: het volume wordt groter, de dichtheid kleiner.':'Koud: de kogel past precies door de ring.'}`); };
  $('#uS').oninput=e=>{ obU.T=+e.target.value; $('#uT').textContent=obU.T+' °C'; teken(); };
  teken();
}
LABFN.omas=[labWeeg,'Zet een bekerglas op de weegschaal, druk op tarra en doe er iets in.'];
LABFN.over=[labVergelijk,'Kies twee stoffen. Vergelijk blokjes die even groot zijn.'];
LABFN.ouit=[labUitzet,'Verwarm een ijzeren kogel en kijk of hij nog door de ring past.'];

/* ------------------------------------------------------------
   UITLEG
   ------------------------------------------------------------ */
EXTRA_WALKS.omas=()=>[
  {h:'Massa meet je met een weegschaal',p:'De <b>massa</b> zegt hoeveel stof er is. Je meet massa met een <b>weegschaal</b>, in gram (g) of kilogram (kg).',v:()=>obKijk(vSVG(obWeegschaal('0,0','g',''),cap('Een lege weegschaal wijst 0,0 g aan.')),'weegschaal','Een bekerglas met water op de metalen schaal van een digitale laboratoriumweegschaal.','Hier zie je waar het bekerglas op een echte labweegschaal staat. Lees de massa af in het model.')},
  {h:'Weeg eerst het lege glas',p:'Wil je weten hoeveel water er in een bekerglas zit? Weeg dan eerst het <b>lege</b> bekerglas: 85,0 g.',v:()=>vSVG(obWeegschaal('85,0','g',obGlas(0)),cap('Leeg bekerglas: 85,0 g.'))},
  {h:'Weeg daarna met inhoud',p:'Doe het water erin en weeg opnieuw: 160,0 g. Trek de massa van het lege glas eraf: 160,0 − 85,0 = <b>75,0 g water</b>.',v:()=>vPair(obWeegschaal('85,0','g',obGlas(0)),obWeegschaal('160,0','g',obGlas(.5)),cap('massa inhoud = massa vol − massa leeg'))},
  {h:'Sneller: de tarra-knop',p:'Zet het lege glas op de weegschaal en druk op <b>tarra</b>. De weegschaal springt op 0,0 g. Doe je er daarna water in, dan zie je meteen alleen de massa van het water.',v:()=>vPair(obWeegschaal('0,0','g',obGlas(0)),obWeegschaal('75,0','g',obGlas(.5)),cap('Tarra: op nul zetten met het glas erop.'))},
];
EXTRA_WALKS.over=()=>[
  {h:'Welke stof is zwaarder?',p:'Een grote balk hout is zwaarder dan een klein ijzeren spijkertje. Toch zeggen we dat ijzer "zwaarder" is dan hout. Hoe zit dat?',v:()=>vPair(obWeegschaal('2400','g',obBlok('eikenhout',1.8,false)),obWeegschaal('3,9','g',obBlok('ijzer',.25,false)),cap('Groot hout tegen een klein spijkertje: niet eerlijk.'))},
  {h:'Eerlijk vergelijken',p:'Vergelijk stukjes die <b>even groot</b> zijn. Twee blokjes van 10 cm³: hout 7,8 g, ijzer 78,7 g. Nu zie je het: ijzer is echt zwaarder.',v:()=>vPair(obWeegschaal('7,8','g',obBlok('eikenhout')),obWeegschaal('78,7','g',obBlok('ijzer')),cap('Even groot: 10 cm³.'))},
  {h:'De massa van 1 cm³',p:'Deel de massa door het volume. 78,7 g : 10 cm³ = <b>7,87 g per cm³</b>. Dat heet de <b>dichtheid</b>.',v:()=>vSVG(obWeegschaal('7,87','g',obBlok('ijzer',.46)),cap('1 cm³ ijzer weegt 7,87 g.'))},
  {h:'Een stofeigenschap',p:'Groot of klein: elke cm³ ijzer weegt 7,87 g. De dichtheid hangt dus niet af van de grootte, maar van de <b>stof</b>. Dichtheid is een <b>stofeigenschap</b>.',v:()=>vPair(obWeegschaal('39,4','g',obBlok('ijzer',.8)),obWeegschaal('157,4','g',obBlok('ijzer',1.3)),cap('5 cm³ en 20 cm³ ijzer: allebei 7,87 g per cm³.'))},
];
EXTRA_WALKS.ouit=()=>[
  {h:'Een kogel en een ring',p:'Een koude ijzeren kogel past precies door een ring.',v:()=>obKijk(vSVG(obKogel(20),cap('Koud: de kogel past.')),'kogel-ring','Een stalen kogel en een messing ring aan twee metalen handgrepen.','Zo ziet de kogel-en-ringproef eruit. De echte uitzetting is veel kleiner dan in het model.')},
  {h:'Verwarmen: de stof zet uit',p:'Verwarm je de kogel, dan bewegen de deeltjes meer en gaan ze iets verder uit elkaar. Het <b>volume</b> wordt groter: de kogel <b>zet uit</b>. Hij past niet meer door de ring.',v:()=>vSVG(obKogel(500),cap('Heet: de kogel past niet meer (overdreven getekend).'))},
  {h:'Massa gelijk, dichtheid kleiner',p:'De <b>massa</b> blijft gelijk: er komt niets bij. Dezelfde massa in een groter volume: de <b>dichtheid</b> wordt kleiner.',v:()=>vPair(obKogel(20),obKogel(500),cap('78,7 g · 10,00 cm³ → 78,7 g · 10,17 cm³'))},
  {h:'In de praktijk',p:'Bruggen en spoorrails hebben naden: zo kan het metaal uitzetten als het warm is. Warme lucht heeft een kleinere dichtheid dan koude lucht: daarom stijgt een heteluchtballon op.',v:()=>vSVG(obKogel(300),cap('Stoffen zetten uit als ze warmer worden.'))},
];

/* ------------------------------------------------------------
   OPLOSSEN EN FILTEREN (2.2.3) — met PLUS alcohol als oplosmiddel (2.2.4)
   ------------------------------------------------------------ */
const OB_OPL={ // stof: [lost op in water?, lost op in alcohol?, kleur van de oplossing]
  'keukenzout':[1,0,'#e9f3fb'], 'suiker':[1,0,'#eef5fb'], 'jodium':[0,1,'#b5652b'], 'balpeninkt':[0,1,'#3b4fb8'], 'zand':[0,0,'#e9f3fb']};
function oplGlas(stof,middel){
  const [w,a,kl]=OB_OPL[stof], los=middel==='water'?w:a;
  const kleur=los?kl:middel==='water'?'#dcebf5':'#e7edf1';
  const korrels=stof==='zand'?'#ae8858':stof==='jodium'?'#55425d':stof==='balpeninkt'?'#2d3f83':'#eff0ec';
  return `<svg viewBox="0 0 200 191" role="img" aria-label="${esc(stof)} in ${esc(middel)}: ${los?'lost op':'lost niet op'}" data-ob-oplossen="${los?'helder':'korrels'}">
    <text x="100" y="21" text-anchor="middle" font-size="13" font-weight="700" fill="#334c61">${esc(stof)} in ${esc(middel)}</text>
    <ellipse cx="101" cy="158" rx="54" ry="5" fill="#bdcbd6" opacity=".65"/>
    <path d="M56 48L60 146Q61 157 74 157H126Q139 157 140 146L144 48" fill="#f3f9fc" stroke="#4b667a" stroke-width="1.8"/>
    <path d="M58 91Q100 100 142 91L138 146Q137 154 126 154H74Q63 154 62 146Z" fill="${kleur}" opacity=".79"/>
    <path d="M58 91Q100 100 142 91" fill="none" stroke="#7595ae" stroke-width="1.3"/>
    ${los?'':`<path d="M66 144q14-5 29 1q14-7 36-.5v4H69z" fill="${korrels}" opacity=".68"/>`+Array.from({length:25},(_,i)=>`<circle cx="${67+(i*19)%66}" cy="${148-(i*7)%7.9}" r="${i%4*.28+1}" fill="${korrels}" stroke="#725746" stroke-width=".34"/>`).join('')}
    <ellipse cx="101" cy="47" rx="44" ry="7" fill="#e1edf4" stroke="#4b667a" stroke-width="1.3"/>
    <path d="M57 47l-7-6 13 1m3 13 3 82q0 11 8 12m53-92-2 69" fill="none" stroke="#fff" stroke-width="2.3" stroke-linecap="round"/>
    <path d="M108 68h21m-15 12h15m-21 12h21m-15 12h15m-21 12h21m-15 12h15" stroke="#748c9e" stroke-width="1.1"/>
    <text x="100" y="179" text-anchor="middle" font-size="13" font-weight="700" fill="#334c61">${los?'lost op':'lost niet op'}</text></svg>`;
}
function oplDroog(){ return `<svg viewBox="0 0 200 170" role="img" aria-label="droog mengsel van zand en zout"><path d="M55 30 L60 150 Q60 156 66 156 L134 156 Q140 156 140 150 L145 30" fill="none" stroke="var(--ink)" stroke-width="3"/>
   ${Array.from({length:30},(_,i)=>`<circle cx="${68+(i*37)%64}" cy="${149-(i*11)%16}" r="3.2" fill="${i%2?'#c9a272':'#ffffff'}" stroke="var(--ink)" stroke-width=".8"/>`).join('')}
   <text x="100" y="22" text-anchor="middle" font-size="13" fill="#1d211c">zand en zout</text></svg>`; }
GEN.oopl=(sup)=>{
  const v=pick(['stappen','stappen','termen','plus','plus']);
  if(v==='stappen'){ const steps=[];
    steps.push(ch('Wat doe je eerst?',['water erbij doen en roeren','filtreren','indampen'],'water erbij doen en roeren',{hint:'Welke stof lost op in water?',why:'Eerst los je het zout op in water. Het zand lost niet op.'}));
    steps.push(ch('Je filtreert. Wat blijft er in het filter achter?',['het zand','het zout','het water'],'het zand',{hint:'De korrels die niet zijn opgelost, gaan niet door het filter.',why:'Het zand blijft in het filter: dat is het residu. Het zoute water gaat erdoor: dat is het filtraat.'}));
    if(sup!=='none') steps.push(ch('Hoe krijg je het zout terug uit het zoute water?',['indampen','nog een keer filtreren','bezinken'],'indampen',{hint:'Het water moet weg, het zout moet blijven.',why:'Bij indampen verdampt het water. Het zout blijft achter.'}));
    return {key:'os'+ri(0,9),label:'Zand en zout scheiden',prompt:'<div class="ask">Je hebt een mengsel van zand en zout. Je wilt het zout terug.</div>',steps,
      view:()=>vSVG(obFilter({t:1,labels:true}),cap('Filtreren: het residu blijft in het filter, het filtraat gaat erdoor.'))}; }
  if(v==='termen'){ const [vr,g,why]=pick([['Hoe heet wat in het filter achterblijft?','residu','Wat in het filter achterblijft, heet het residu.'],['Hoe heet de vloeistof die door het filter gaat?','filtraat','Wat door het filter gaat, heet het filtraat.'],['Een stof lost op in een vloeistof. Hoe heet die vloeistof?','oplosmiddel','De vloeistof waarin een stof oplost, heet het oplosmiddel.']]);
    return {key:'ot'+g,label:'Begrippen',prompt:`<div class="ask">${vr}</div>`,steps:[ch(vr,['residu','filtraat','oplosmiddel','oplossing'],g,{hint:'Residu blijft achter, filtraat gaat erdoor, in een oplosmiddel los je iets op.',why})],
      view:()=>vSVG(obFilter({t:1,labels:true}),cap('Filtreren'))}; }
  const stof=pick(['jodium','balpeninkt','keukenzout','suiker']), [w,a]=OB_OPL[stof], g=w?'in water':'in alcohol';
  return {key:'oa'+stof,label:'PLUS: water of alcohol',prompt:`<div class="ask">Waarin lost ${stof} goed op?</div>`,
    steps:[ch(`Waarin lost ${stof} goed op?`,['in water','in alcohol'],g,{hint:'Niet elke stof lost op in water. Alcohol is ook een oplosmiddel.',why:`${stof[0].toUpperCase()+stof.slice(1)} lost goed op ${g}${w?'.':', niet in water. Een balpenvlek of jodium krijg je weg met alcohol (spiritus).'}`})],
    view:Q=>Q&&Q.done?vPair(oplGlas(stof,'water'),oplGlas(stof,'alcohol'),cap('Links water, rechts alcohol.')):vSVG(`<svg viewBox="0 0 200 170" role="img" aria-label="flesjes water en alcohol"><rect x="40" y="60" width="50" height="90" rx="8" fill="#e9f3fb" stroke="var(--ink)" stroke-width="2.5"/><rect x="110" y="60" width="50" height="90" rx="8" fill="#f1f5f9" stroke="var(--ink)" stroke-width="2.5"/><text x="65" y="165" text-anchor="middle" font-size="12">water</text><text x="135" y="165" text-anchor="middle" font-size="12">alcohol</text></svg>`,cap('Water en alcohol zijn allebei oplosmiddelen.'))};
};
// Alleen deze eigen onderbouwroute gebruikt de nieuwe macro's in het Stoffenlab;
// in de losse oefenexport is een schema altijd beschikbaar.
function obScheid(naam,opties) {
  const b=typeof SCHEIDING_MACRO!=='undefined'?SCHEIDING_MACRO:APP;
  return b[naam](opties);
}
const obFilter=o=>obScheid('filtreren',{liq:'#dac7a8',filt:'#c5e1ef',res:'#af8c63',...o});
const obIndamp=o=>obScheid('indampen',{liq:'#c5e1ef',residu:'#f4f0e2',...o});
const obO={stap:0,stof:'jodium',middel:'water'};
function labOplos(ui){
  const STAP=[['Zand en zout','Een mengsel van zand en zout. Je wilt het zout terug.'],['Water erbij en roeren','Het zout lost op. Het zand lost niet op.'],['Filtreren','Het zand blijft in het filter (residu). Het zoute water gaat erdoor (filtraat).'],['Indampen','Het water verdampt. Het zout blijft achter.']];
  ui.innerHTML=`<div class="small"><b>Zand en zout scheiden</b> (stap ${obO.stap+1} van 4)</div><div class="actions"><button class="btn sec" id="ovor" type="button" ${obO.stap?'':'disabled'}>← Vorige</button><button class="btn" id="ovol" type="button" ${obO.stap<3?'':'disabled'}>Volgende stap →</button></div>
   <div class="fb info" id="ofb">${STAP[obO.stap][1]}</div>
   <div class="small" style="margin-top:6px"><b>PLUS: water of alcohol?</b></div>
   <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px"><label class="small">Stof<select id="ostof">${Object.keys(OB_OPL).map(s=>`<option ${s===obO.stof?'selected':''}>${s}</option>`).join('')}</select></label>
   <div>${segHTML('omid',[['water','water'],['alcohol','alcohol']],obO.middel)}</div></div><div class="actions"><button class="btn sec" id="oprob" type="button">Probeer</button></div>`;
  const toonStap=()=>{ const s=obO.stap; const html=s===0?obMengselFoto().html:s===1?vPair(oplGlas('keukenzout','water'),oplGlas('zand','water'),'').html:s===2?obFilter({t:1,labels:true}):obIndamp({t:1,labels:true});
    showView({html:s<=1?html:`<div class="svgwrap">${html}</div>`,cap:cap(STAP[s][0]+': '+STAP[s][1])}); };
  $('#ovor').onclick=()=>{ obO.stap--; labOplos(ui); }; $('#ovol').onclick=()=>{ obO.stap++; labOplos(ui); };
  $('#ostof').onchange=e=>{ obO.stof=e.target.value; }; wireSeg('omid',v=>{ obO.middel=v; });
  $('#oprob').onclick=()=>{ const los=obO.middel==='water'?OB_OPL[obO.stof][0]:OB_OPL[obO.stof][1]; showView(vSVG(oplGlas(obO.stof,obO.middel),cap(`${obO.stof} ${los?'lost op':'lost niet op'} in ${obO.middel}.`))); fbSet($('#ofb'),'info',`${obO.stof[0].toUpperCase()+obO.stof.slice(1)} ${los?'lost op':'lost niet op'} in ${obO.middel}. ${obO.middel==='alcohol'?'Alcohol is ook een oplosmiddel.':''}`); };
  toonStap();
}
LABFN.oopl=[labOplos,'Scheid zand en zout in stappen. PLUS: lost een stof op in water of in alcohol?'];
EXTRA_WALKS.oopl=()=>[
  {h:'Een mengsel van zand en zout',p:'Zand en zout zijn allebei korrels. Uitzoeken met een pincet duurt veel te lang. Hoe krijg je het zout terug?',v:obMengselFoto},
  {h:'Eerst oplossen',p:'Doe er water bij en roer. Het <b>zout lost op</b>: je ziet het niet meer. Het <b>zand lost niet op</b>.',v:()=>vPair(oplGlas('keukenzout','water'),oplGlas('zand','water'),cap('Het verschil in oplosbaarheid gebruik je om te scheiden.'))},
  {h:'Dan filtreren',p:'Giet het mengsel door een filter. Het zand blijft achter: het <b>residu</b>. Het zoute water gaat erdoor: het <b>filtraat</b>.',v:()=>vSVG(obFilter({t:1,labels:true}),cap('Residu en filtraat.'))},
  {h:'Dan indampen',p:'Verwarm het filtraat. Het water verdampt en het <b>zout</b> blijft achter.',v:()=>obKijk(vSVG(obIndamp({t:1,labels:true}),cap('Indampen: het zout blijft over.')),'./schoonmaak/beeld/indampopstelling.webp','Een porseleinen schaaltje op een metalen gaasje en driepoot boven een Teclubrander.','Een indampopstelling met schaaltje, driepoot en Teclubrander.')},
  {h:'PLUS: alcohol als oplosmiddel',p:'Niet elke stof lost op in water. <b>Jodium</b> en <b>balpeninkt</b> lossen wel op in <b>alcohol</b>. Water en alcohol zijn allebei een <b>oplosmiddel</b>.',v:()=>vPair(oplGlas('jodium','water'),oplGlas('jodium','alcohol'),cap('Jodium: niet in water, wel in alcohol.'))},
];
