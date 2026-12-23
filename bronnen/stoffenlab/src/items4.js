/* ============================================================
   VEILIG WERKEN · CHEMISCHE REACTIES · uitbreidingen fasen
   en de onderdelen van het Scheidingslab en het Meetlab
   ============================================================ */

/* ---------- gevarensymbolen (eigen tekening, naar de GHS-pictogrammen) ---------- */
const SYM_X={oxiderend:{n:'oxiderend',b:'De stof geeft zuurstof af en kan een brand heviger maken.'},gassen:{n:'gassen onder druk',b:'Een gas in een fles onder druk. De fles kan ontploffen bij verwarmen.'},gezondheid:{n:'op lange termijn gezondheidsgevaarlijk',b:'De stof kan op lange termijn ernstige schade aan je gezondheid geven.'},milieu:{n:'gevaarlijk voor waterrijk milieu',b:'De stof is schadelijk voor planten en dieren in het water.'}};
const SYM={
 ontvlambaar:{n:'ontvlambaar',b:'De stof vat makkelijk vlam. Houd hem weg van vuur en vonken.',ex:'alcohol, aceton, wasbenzine',
  d:'<path d="M50 66 C36 60 38 44 46 36 C46 44 50 46 52 46 C50 34 56 26 62 22 C60 32 70 38 68 52 C67 60 60 66 50 66Z" fill="#111"/><rect x="30" y="70" width="40" height="5" fill="#111"/>'},
 explosief:{n:'explosief',b:'De stof kan ontploffen, bijvoorbeeld door een schok, wrijving of vuur.',ex:'vuurwerk',
  d:'<circle cx="50" cy="60" r="11" fill="#111"/>'+[[-20,-10],[-14,-24],[0,-30],[14,-24],[22,-10],[24,6],[-24,6]].map(([x,y])=>`<path d="M${50+x*.55} ${60+y*.55} L${50+x} ${60+y}" stroke="#111" stroke-width="3"/>`).join('')+'<circle cx="32" cy="38" r="3" fill="#111"/><circle cx="70" cy="40" r="3.5" fill="#111"/><circle cx="52" cy="26" r="3" fill="#111"/>'},
 corrosief:{n:'corrosief (bijtend)',b:'De stof tast huid, ogen en metaal aan. Draag een bril en handschoenen.',ex:'geconcentreerd zoutzuur, natronloog, ontstopper',
  d:'<path d="M28 30 l10 -6 l4 7 l-10 6z M58 24 l10 6 l-4 7 l-10 -6z" fill="#111"/><path d="M35 40 v8 M37 44 v6 M63 40 v8 M65 44 v6" stroke="#111" stroke-width="2.5"/><path d="M24 62 h20 v8 h-20z" fill="#111"/><path d="M26 62 l3 -4 l3 4 l3 -5 l3 5" stroke="#fff" stroke-width="1.6" fill="none"/><path d="M54 70 q6 -12 16 -10 q6 2 4 10z" fill="#111"/><path d="M62 62 l2 -4 l2 4" stroke="#fff" stroke-width="1.6" fill="none"/>'},
 schadelijk:{n:'schadelijk',b:'De stof is schadelijk als je hem inslikt, inademt of op je huid krijgt. Hij kan irriteren.',ex:'aceton (damp), sommige schoonmaakmiddelen',
  d:'<rect x="45" y="26" width="10" height="30" rx="4" fill="#111"/><circle cx="50" cy="66" r="5.5" fill="#111"/>'},
 giftig:{n:'giftig',b:'Al een kleine hoeveelheid is gevaarlijk voor je gezondheid of dodelijk.',ex:'methanol, kwik',
  d:'<path d="M38 44 a12 12 0 1 1 24 0 v6 h-4 v4 h-16 v-4 h-4z" fill="#111"/><circle cx="45" cy="44" r="3.4" fill="#fff"/><circle cx="55" cy="44" r="3.4" fill="#fff"/><path d="M30 60 L70 74 M70 60 L30 74" stroke="#111" stroke-width="5" stroke-linecap="round"/>'},
};
function symSVG(k,size=110){ if(typeof GHS!=='undefined'&&GHS[k]) return `<img class="ghs" src="${GHS[k]}" width="${size}" height="${size}" alt="gevarensymbool ${esc(symAny(k).n)}">`; return `<svg viewBox="0 0 100 100" width="${size}" height="${size}" role="img" aria-label="gevarensymbool ${esc(SYM[k].n)}"><rect x="15" y="15" width="70" height="70" transform="rotate(45 50 50)" fill="#fff" stroke="#d71920" stroke-width="7"/>${SYM[k].d}</svg>`; }
const symAny=k=>SYM[k]||SYM_X[k];
const symOpt=k=>({v:k,h:`<span class="symopt">${symSVG(k,64)}</span>`,sub:''});

/* ---------- glaswerk en gereedschap ---------- */
const GLAS={
 bekerglas:'<path d="M20 20 L20 100 Q20 108 28 108 L72 108 Q80 108 80 100 L80 20" fill="#e9f3fa" stroke="var(--ink)" stroke-width="3"/><path d="M14 18 Q20 18 20 24" fill="none" stroke="var(--ink)" stroke-width="3"/>'+[50,65,80].map(y=>`<line x1="64" x2="76" y1="${y}" y2="${y}" stroke="var(--ink)" stroke-width="1.5"/>`).join(''),
 erlenmeyer:'<path d="M40 14 L40 46 L16 102 Q14 108 22 108 L78 108 Q86 108 84 102 L60 46 L60 14" fill="#e9f3fa" stroke="var(--ink)" stroke-width="3"/>',
 reageerbuis:'<path d="M42 8 L42 96 Q42 110 50 110 Q58 110 58 96 L58 8" fill="#e9f3fa" stroke="var(--ink)" stroke-width="3"/>',
 maatcilinder:'<path d="M38 8 L38 98 M62 8 L62 98" stroke="var(--ink)" stroke-width="3"/><path d="M26 98 L74 98 L74 106 L26 106Z" fill="var(--card)" stroke="var(--ink)" stroke-width="3"/>'+[20,32,44,56,68,80].map(y=>`<line x1="38" x2="48" y1="${y}" y2="${y}" stroke="var(--ink)" stroke-width="1.5"/>`).join(''),
 trechter:'<path d="M14 20 L86 20 L56 62 L56 106 L44 106 L44 62Z" fill="#e9f3fa" stroke="var(--ink)" stroke-width="3" stroke-linejoin="round"/>',
 indampschaaltje:'<path d="M12 50 Q50 98 88 50" fill="#f3efe6" stroke="var(--ink)" stroke-width="3"/><path d="M84 52 l8 -4" stroke="var(--ink)" stroke-width="3"/>',
 druppelpipet:'<path d="M46 50 L46 96 L50 108 L54 96 L54 50Z" fill="#e9f3fa" stroke="var(--ink)" stroke-width="2.5"/><path d="M42 50 L42 26 Q42 12 50 12 Q58 12 58 26 L58 50Z" fill="#d84a4a" stroke="var(--ink)" stroke-width="2.5"/>',
 spuitfles:'<path d="M28 44 L28 102 Q28 108 34 108 L66 108 Q72 108 72 102 L72 44 Q72 34 60 32 L40 32 Q28 34 28 44Z" fill="#eef2f6" stroke="var(--ink)" stroke-width="3"/><path d="M44 32 L44 22 L56 22 L56 32" fill="#ccc" stroke="var(--ink)" stroke-width="2.5"/><path d="M50 22 L50 12 L84 8" fill="none" stroke="var(--ink)" stroke-width="3"/>',
 driepoot:'<path d="M14 40 L86 40" stroke="var(--ink)" stroke-width="5"/><path d="M22 40 L12 108 M50 40 L50 108 M78 40 L88 108" stroke="var(--ink)" stroke-width="4"/>',
 gaasje:'<rect x="12" y="44" width="76" height="24" fill="#d6d6d6" stroke="var(--ink)" stroke-width="2.5"/>'+[20,30,40,50,60,70,80].map(x=>`<line x1="${x}" x2="${x}" y1="44" y2="68" stroke="#888" stroke-width="1"/>`).join('')+'<circle cx="50" cy="56" r="8" fill="#eee" stroke="#888"/>',
 reageerbuisknijper:'<path d="M10 70 L60 60 L62 66 L12 76Z" fill="#c9a26a" stroke="var(--ink)" stroke-width="2.5"/><path d="M60 60 Q80 50 90 58 M62 66 Q82 74 90 64" fill="none" stroke="var(--ink)" stroke-width="3"/>',
 kroezentang:'<path d="M14 100 L50 40 L86 100" fill="none" stroke="var(--ink)" stroke-width="4"/><path d="M42 50 Q50 20 58 50" fill="none" stroke="var(--ink)" stroke-width="4"/><circle cx="50" cy="56" r="4" fill="var(--ink)"/>',
 spatel:'<path d="M50 8 L50 100" stroke="var(--ink)" stroke-width="4"/><ellipse cx="50" cy="12" rx="7" ry="9" fill="#c8ccd2" stroke="var(--ink)" stroke-width="2"/><rect x="45" y="96" width="10" height="12" fill="#c8ccd2" stroke="var(--ink)" stroke-width="2"/>',
 statief:'<rect x="14" y="98" width="72" height="10" fill="#777" stroke="var(--ink)" stroke-width="2.5"/><path d="M26 98 L26 8" stroke="var(--ink)" stroke-width="5"/><path d="M26 40 L70 40" stroke="var(--ink)" stroke-width="4"/><path d="M70 34 L82 40 L70 46" fill="none" stroke="var(--ink)" stroke-width="3"/>',

 brander:null,
};
function onderMateriaalSVG(k){
  const id='ob-materiaal-'+(++onderBeeldId), rand='#4c6c82';
  const w=(d,fill='none',sw=1.6)=>`<path d="${d}" fill="${fill}" stroke="${rand}" stroke-width="${sw}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const glas=`url(#${id})`;
  const ovaal=(x,y,r,d)=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${d}" fill="#e1eff5" stroke="${rand}" stroke-width="1.15"/>`;
  const mark=(x,y)=>[0,1,2,3,4].map(i=>w(`M${x-i%2*4} ${y+i*8}H${x+7}`,'none',1)).join('');
  const vormen={
    bekerglas:w('M12 27L22 38L24 96Q24 104 31 104H75Q82 104 82 96L85 30Z',glas,2.1)
      +w('M85 30C85 19 42 17 12 27C18 27 22 36 49 37C67 38 85 34 85 30Z','#e7f2f7',1.8)
      +w('M28 42L30 91Q30 96 34 97M77 40L75 94','#ffffff',.9)
      +w('M33 99H72','none',1)+mark(61,49),
    erlenmeyer:w('M40 23v24L19 93q-6 15 10 15h42q16 0 10-15L60 47V23Z',glas)+ovaal(50,23,10,3)+w('M44 28v21L28 87', '#f7fbfd',.9)+mark(62,71),
    reageerbuis:w('M38 18v69q0 19 12 19t12-19V18Z',glas)+ovaal(50,18,12,3)+w('M42 25v62q0 10 5 13','none',.85),
    maatcilinder:w('M40 14v82h20V14Z',glas)+ovaal(50,14,10,3)+w('M34 95h32l8 5v8H26v-8z','#7896a9')+mark(48,31),
    trechter:w('M14 25l29 35v44h14V60l29-35Z',glas)+ovaal(50,25,36,6)+w('M22 30l25 31v42','none',1.0),
    druppelpipet:w('M45 34h10v45l-3 19-2 9-2-9-3-19z',glas)+w('M39 37V22q0-9 11-9t11 9v15z','#a35656')+w('M44 19h8','none',1),
  };
  return vormen[k]?`<defs><linearGradient id="${id}"><stop stop-color="#b5cddb"/><stop offset=".25" stop-color="#edf7fb"/><stop offset=".66" stop-color="#fcfeff"/><stop offset="1" stop-color="#abc6d7"/></linearGradient></defs>${vormen[k]}`:null;
}
const glasSVG=(k,size=120)=>`<svg viewBox="0 0 100 116" width="${size}" height="${size*1.16}" role="img" aria-label="${esc(k)}">${k==='brander'?`<g transform="translate(6 -53) scale(.44)">${tecluLijf({gas:0,slang:false})}</g>`:stoffenOnderbouwBeeld()?onderMateriaalSVG(k)||GLAS[k]:GLAS[k]}</svg>`;

/* ---------- de brander: lucht = 0 (dicht) … 1 (open) ---------- */
function vlamSoort(l){ return l<.25?'geel':l<.75?'blauw':'ruis'; }
const VLAM={geel:{n:'gele vlam',lucht:'luchttoevoer dicht',gebruik:'pauzevlam (ruststand)',eig:'goed zichtbaar, geeft roet, matig warm'},
 blauw:{n:'blauwe vlam',lucht:'luchttoevoer half open',gebruik:'normaal verwarmen',eig:'ruisloos, geen roet, heet'},
 ruis:{n:'ruisende (kleurloze) vlam',lucht:'luchttoevoer helemaal open',gebruik:'sterk verhitten',eig:'ruisend en zeer heet; het heetste punt ligt vlak boven de blauwe kern'}};
function branderSVG(l,t=0){ const k=vlamSoort(l), w=Math.sin(t*20)*3;
  let f='';
  if(k==='geel') f=`<path d="M100 ${40+w} Q${128} 110 112 150 L88 150 Q${72} 110 100 ${40+w}Z" fill="#f6b928" opacity=".9"/><path d="M100 ${70+w} Q114 120 106 150 L94 150 Q86 120 100 ${70+w}Z" fill="#fde68a"/>`;
  else if(k==='blauw') f=`<path d="M100 ${70+w/2} Q122 116 110 150 L90 150 Q78 116 100 ${70+w/2}Z" fill="#7aa7f0" opacity=".55"/><path d="M100 112 Q108 134 104 150 L96 150 Q92 134 100 112Z" fill="#2457c5"/>`;
  else f=`<path d="M100 ${84+w/3} Q118 122 108 150 L92 150 Q82 122 100 ${84+w/3}Z" fill="#cfe0ff" opacity=".45"/><path d="M100 124 Q106 138 103 150 L97 150 Q94 138 100 124Z" fill="#2457c5"/><circle cx="100" cy="118" r="4" fill="var(--red)"/><text x="112" y="116" font-size="12" font-weight="700" fill="var(--red)">heetste punt</text>${[0,1,2].map(i=>`<path d="M${136+i*8} ${81+i*4} q6 6 0 12" fill="none" stroke="var(--muted)" stroke-width="2"/>`).join('')}`;
  const lucht = k==='geel' ? 0 : k==='blauw' ? .35+.6*(l-.25) : .7+1.2*(l-.75);
  const ringY=82.5+.45*(278+14*lucht);
  return `<svg viewBox="0 0 200 260" role="img" aria-label="brander met ${VLAM[k].n}">${f}
    <g transform="translate(55 82.5) scale(.45)">${tecluLijf({lucht})}</g>
    <text x="72" y="203" text-anchor="end" font-size="11.5" fill="var(--ink)">luchtschijf</text><path d="M75 199L85 ${ringY.toFixed(1)}" fill="none" stroke="var(--muted)" stroke-width="1.2"/><text x="182" y="235" text-anchor="end" font-size="12" fill="var(--ink)">gasslang</text></svg>`; }

/* ---------- chemiekaarten (vereenvoudigd, voor de les) ---------- */
const KAART=[
 {n:'ethanol (alcohol)',kp:'78 °C',smp:'−114 °C',rho:'0,79 g/cm³',uit:'kleurloze vloeistof, kenmerkende geur',sym:['ontvlambaar'],veilig:'Weg van vuur en vonken. Fles goed dicht.',ehbo:'In de ogen: minstens 15 minuten spoelen met water.'},
 {n:'aceton',kp:'56 °C',smp:'−95 °C',rho:'0,79 g/cm³',uit:'kleurloze vloeistof, zoetige geur',sym:['ontvlambaar','schadelijk'],veilig:'Weg van vuur. Werk in een goed geventileerde ruimte of in de zuurkast.',ehbo:'Ingeademd: frisse lucht. In de ogen: spoelen met water.'},
 {n:'methanol',kp:'65 °C',smp:'−98 °C',rho:'0,79 g/cm³',uit:'kleurloze vloeistof, alcoholgeur',sym:['ontvlambaar','giftig'],veilig:'Niet inademen of inslikken. Weg van vuur. Handschoenen aan.',ehbo:'Ingeslikt: direct een arts waarschuwen.'},
 {n:'zoutzuur (geconcentreerd)',kp:'—',smp:'—',rho:'1,18 g/cm³',uit:'kleurloze vloeistof, stekende geur',sym:['corrosief','schadelijk'],veilig:'Bril en handschoenen. Werk in de zuurkast.',ehbo:'Op de huid: direct met veel water spoelen.'},
 {n:'natronloog',kp:'—',smp:'—',rho:'1,1 g/cm³',uit:'kleurloze vloeistof, geurloos',sym:['corrosief'],veilig:'Bril en handschoenen. Nooit in een drinkfles bewaren.',ehbo:'In de ogen: minstens 15 minuten spoelen met water en naar een arts.'},
 {n:'wasbenzine',kp:'40–100 °C (kooktraject)',smp:'—',rho:'0,7 g/cm³',uit:'kleurloze vloeistof, benzinegeur',sym:['ontvlambaar','schadelijk'],veilig:'Weg van vuur. Niet inademen.',ehbo:'Ingeslikt: niet laten braken, direct een arts waarschuwen.'},
 {n:'kwik',kp:'357 °C',smp:'−39 °C',rho:'13,5 g/cm³',uit:'zilverkleurige vloeistof, geurloos',sym:['giftig'],veilig:'Damp niet inademen. Gemorst kwik direct laten opruimen door de docent.',ehbo:'Ingeademd: frisse lucht en een arts waarschuwen.'},
];
function kaartHTML(K,hl=null){ const row=(k,l,v)=>`<tr class="${hl===k?'hi':''}"><th>${l}</th><td>${v}</td></tr>`;
  return `<div class="chemkaart"><div class="ckhead"><b>Chemiekaart</b><span>${esc(K.n)}</span></div><div class="cksym">${K.sym.map(s=>symSVG(s,52)).join('')}</div>
   <table>${row('uit','uiterlijk',K.uit)}${row('kp','kookpunt',K.kp)}${row('smp','smeltpunt',K.smp)}${row('rho','dichtheid',K.rho)}${row('veilig','veilig werken',K.veilig)}${row('ehbo','eerste hulp',K.ehbo)}</table></div>`; }

const REGELS=[
 ['Sanne ruikt aan een stof met haar neus boven de reageerbuis.',0,'Wapper de damp met je hand naar je neus toe.'],
 ['Tim draagt een veiligheidsbril tijdens de proef.',1,'Een bril draag je altijd tijdens een proef.'],
 ['Lisa heeft lang haar en heeft het opgebonden.',1,'Lang haar kan vlam vatten bij de brander.'],
 ['Ahmed eet een koekje in het practicumlokaal.',0,'Eet, drink en proef nooit in het practicumlokaal.'],
 ['Joris richt de reageerbuis bij het verwarmen naar zijn buurman.',0,'Richt een reageerbuis bij verwarmen nooit op jezelf of op anderen.'],
 ['Emma schenkt uit een fles met het etiket naar haar handpalm.',1,'Zo loopt er geen vloeistof over het etiket.'],
 ['Daan begint meteen, zonder het voorschrift te lezen.',0,'Lees vooraf het voorschrift goed door.'],
 ['Noor proeft of de oplossing zout is.',0,'Proef nooit in het practicumlokaal.'],
 ['Bram schenkt uit een fles met het etiket naar beneden.',0,'Houd het etiket naar je handpalm, dan blijft het leesbaar.'],
 ['Fatima zet de brander op de gele vlam als ze even niets verwarmt.',1,'De gele vlam is de pauzevlam: je ziet hem goed.'],
 ['Milan zet zijn bril af omdat hij beslagen is, terwijl de brander nog brandt.',0,'Houd je bril op zolang er een proef bezig is.'],
];
const GLASOPTS=Object.keys(GLAS);

GEN.vw=(sup,niv)=>{
  const v=pick(['sym','sym','bet','kaart','kaart','regel','regel','glas','vlam']);
  const SK=Object.keys(SYM);
  if(v==='sym'){ const k=pick(SK);
    return {key:'s'+k,label:`Gevarensymbool: ${SYM[k].n}`,prompt:`<div class="ask">Wat betekent dit gevarensymbool?</div>`,
      steps:[ch('Kies de betekenis',SK.map(x=>({v:SYM[x].n})),SYM[k].n,{hint:'Kijk naar het plaatje: een vlam, een ontploffing, een bijtende druppel, een uitroepteken of een doodshoofd.',why:SYM[k].b})],
      view:Q=>({html:`<div class="symbig">${symSVG(k,170)}</div>`,cap:cap(Q.done?`${cap1(SYM[k].n)}: ${SYM[k].b}`:'Een rode ruit met een zwart plaatje.')})}; }
  if(v==='bet'){ const k=pick(SK);
    return {key:'b'+k,label:`Welk symbool: ${SYM[k].n}`,prompt:`<div class="ask">Welk gevarensymbool hoort hierbij?</div><div class="big" style="font-size:1.2rem">${SYM[k].b}</div>`,
      steps:[ch('Kies het symbool',shuffle(SK).map(symOpt),k,{why:`Dit is het symbool voor <b>${SYM[k].n}</b>. Voorbeeld: ${SYM[k].ex}.`})],
      view:Q=>({html:`<div class="symrow">${SK.map(x=>`<figure>${symSVG(x,76)}<figcaption>${Q.done?SYM[x].n:''}</figcaption></figure>`).join('')}</div>`,cap:cap('De vijf gevarensymbolen.')})}; }
  if(v==='kaart'){ const K=pick(KAART), q=pick([['kp','Wat is het kookpunt?',K.kp],['sym','Welk gevaar heeft deze stof?',null],['veilig','Waar moet je op letten bij het werken met deze stof?',K.veilig],['ehbo','Wat doe je volgens de kaart bij een ongeluk?',K.ehbo]].filter(x=>x[2]!=='—'));
    let st;
    if(q[0]==='sym') st=ch(q[1],Object.keys(SYM).map(x=>({v:SYM[x].n})),K.sym.map(x=>SYM[x].n),{hint:'Kijk naar de symbolen bovenaan de kaart.',why:`${cap1(K.n)}: ${K.sym.map(x=>SYM[x].n).join(' en ')}.`});
    else { const others=shuffle(KAART.filter(x=>x!==K&&x[q[0]]!==q[2]&&x[q[0]]!=='—')).slice(0,3).map(x=>x[q[0]]); st=ch(q[1],shuffle([q[2],...others]).map(x=>({v:x})),q[2],{wide:1,hint:'Zoek de goede regel op de chemiekaart.',why:'Dat staat op de chemiekaart.'}); }
    return {key:'k'+K.n+q[0],label:`Chemiekaart ${K.n}`,prompt:`<div class="ask">Zoek op de chemiekaart van</div><div class="big">${esc(K.n)}</div>`,steps:[st],
      view:Q=>({html:kaartHTML(K,Q.done?q[0]:null),cls:'scrollview',cap:cap('Een chemiekaart vertelt hoe je veilig met een stof werkt.')})}; }
  if(v==='regel'){ const [t,ok,why]=pick(REGELS);
    return {key:'r'+t,label:'Veiligheidsregel',prompt:`<div class="ask">Gaat dit goed of fout?</div><div class="big" style="font-size:1.2rem">${esc(t)}</div>`,
      steps:[ch('Goed of fout?',[{v:'goed'},{v:'fout'}],ok?'goed':'fout',{why})],view:()=>({html:`<div class="symbig">${veiligSVG()}</div>`,cap:cap('Veilig werken in het practicumlokaal.')})}; }
  if(v==='glas'){ const k=pick(GLASOPTS), opts=shuffle([k,...sample(GLASOPTS.filter(x=>x!==k),3)]);
    return {key:'g'+k,label:`Materiaal: ${k}`,prompt:`<div class="ask">Hoe heet dit?</div>`,steps:[ch('Kies de naam',opts.map(x=>({v:x})),k,{why:`Dit is een ${k}.`})],
      view:Q=>({html:`<div class="symbig">${glasSVG(k,170)}</div>`,cap:cap(Q.done?cap1(k):'Practicummateriaal')})}; }
  // brander
  const k=pick(Object.keys(VLAM)), L=VLAM[k], q=pick([['lucht','Hoe staat de luchttoevoer?'],['gebruik','Waarvoor gebruik je deze vlam?']]);
  return {key:'v'+k+q[0],label:`Brander: ${L.n}`,prompt:`<div class="ask">Je ziet een</div><div class="big">${L.n}</div><div class="kind">${L.eig}</div>`,
    steps:[ch(q[1],Object.values(VLAM).map(x=>({v:x[q[0]]})),L[q[0]],{wide:1,hint:'Meer lucht = een hetere vlam.',why:`${cap1(L.n)}: ${L.lucht}, voor ${L.gebruik}.`})],
    view:Q=>({html:'<div class="svgwrap wa"></div>',cap:cap(L.n),after:el=>{ const box=el.querySelector('.wa'); const lv={geel:0,blauw:.5,ruis:1}[k]; const tick=()=>{ if(!box.isConnected) return; box.innerHTML=branderSVG(lv,window.OefenlabAnimatie.now()/1000); if(!reduced) window.OefenlabAnimatie.timeout(()=>window.OefenlabAnimatie.frame(tick),90); }; tick(); }})};
};
function veiligSVG(){ return `<svg viewBox="0 0 200 160" width="220" role="img" aria-label="veiligheidsbril"><path d="M20 70 Q20 50 50 50 L150 50 Q180 50 180 70 Q180 100 150 100 Q120 100 112 80 L88 80 Q80 100 50 100 Q20 100 20 70Z" fill="#cfe6f7" stroke="var(--ink)" stroke-width="4"/><path d="M20 66 L4 60 M180 66 L196 60" stroke="var(--ink)" stroke-width="4"/><text x="100" y="140" text-anchor="middle" font-size="16" font-weight="700" fill="var(--ink)">bril op, haren vast</text></svg>`; }


/* ---------- veiligheidsborden (Binas) ---------- */
const BORDSOORT={gebod:'gebod: dit moet',verbod:'verbod: dit mag niet',redding:'redding: veilige weg of hulp',brand:'brandbestrijding'};
const bordIMG=(k,size=120)=>typeof BORD!=='undefined'&&BORD[k]?`<img class="bord" src="${BORD[k].src}" width="${size}" height="${size}" alt="${esc(BORD[k].t)}">`:'';
/* ---------- gevaarlijke chemicaliën (gegevens zoals in Binas) ---------- */
const GEVTAB=[
 ['aceton','zeer brandbaar','','ontvlambaar'],['ammoniak','gevaarlijke dampen','explosief met halogenen, kwik of zilver(I)oxide',null],['azijnzuur','bijtend','','corrosief'],
 ['benzine','explosiegevaar','',null],['calcium','brandgevaar','branden blussen met zand','ontvlambaar'],['chloor','zeer giftig','explosief met waterstof, acetyleen of ammoniak','giftig'],
 ['koolstofmono-oxide','giftig','bij vergiftiging zuurstof toedienen','giftig'],['kwik','uiterst giftig','explosief met ammoniak, acetyleen of oxaalzuur','giftig'],
 ['magnesium','uiterst brandbaar','fijn verdeeld magnesium kan explosief ontbranden; blussen met zand','ontvlambaar'],['natrium','zeer brandbaar','branden blussen met zand; onder petroleum bewaren','ontvlambaar'],
 ['natronloog','bijtend','','corrosief'],['salpeterzuur','bijtend','kan papier en hout doen verkolen; geeft gele vlekken op de huid','corrosief'],
 ['waterstof','explosiegevaar','explosief met zuurstof, chloor of fluor','explosief'],['waterstofperoxide','explosiegevaar','explosief door verhitten, licht of katalysatoren; in donker bewaren','explosief'],
];
const gevTabHTML=(hl=null)=>`<table class="ctab gevtab"><thead><tr><th>stof</th><th>meest opmerkelijke gevaar</th><th>bijzonderheden</th></tr></thead><tbody>${GEVTAB.map(r=>`<tr class="${hl===r[0]?'hi':''}"><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]||'—'}</td></tr>`).join('')}</tbody></table>`;
const GEN_VW0=GEN.vw;
GEN.vw=(sup,niv)=>{ const r=Math.random();
  if(r<.18&&typeof BORD!=='undefined'&&Object.keys(BORD).length){ const K=Object.keys(BORD), k=pick(K), B=BORD[k];
    const others=sample(K.filter(x=>x!==k),3).map(x=>BORD[x].t);
    const steps=[ch('Wat betekent dit bord?',shuffle([B.t,...others]).map(x=>({v:x})),B.t,{wide:1,why:`${B.t}.`})];
    if(sup!=='none') steps.push(ch('Wat voor soort bord is het?',Object.keys(BORDSOORT).map(x=>({v:BORDSOORT[x]})),BORDSOORT[B.g],{wide:1,hint:'Blauw rond: moet. Rood rond met streep: mag niet. Groen: redding. Rood vierkant: brand.',why:'Blauw en rond = gebod, rood rond met een streep = verbod, groen = redding, rood vierkant = brandbestrijding.'}));
    return {key:'bo'+k,label:`Veiligheidsbord: ${B.t}`,prompt:'<div class="ask">Welk veiligheidsbord is dit?</div>',steps,view:()=>({html:`<div class="symbig">${bordIMG(k,170)}</div>`,cap:cap('Veiligheidsborden vind je in elk practicumlokaal.')})}; }
  if(r<.36){ const R=pick(GEVTAB), q=R[3]&&Math.random()<.4?'sym':R[2]&&Math.random()<.5?'bij':'asp';
    let st;
    if(q==='asp') st=ch(`Wat is het meest opmerkelijke gevaar van ${R[0]}?`,shuffle([R[1],...sample([...new Set(GEVTAB.map(x=>x[1]).filter(x=>x!==R[1]))],3)]).map(x=>({v:x})),R[1],{hint:'Zoek de stof op in de tabel en lees de kolom “meest opmerkelijke gevaar”.',why:`${cap1(R[0])}: ${R[1]}.`});
    else if(q==='bij') st=ch(`Wat staat er bij ${R[0]} onder bijzonderheden?`,shuffle([R[2],...sample(GEVTAB.filter(x=>x[2]&&x[2]!==R[2]).map(x=>x[2]),2)]).map(x=>({v:x})),R[2],{wide:1,hint:'Kijk in de laatste kolom.',why:R[2]});
    else st=ch(`${cap1(R[0])} is ${R[1]}. Welk gevarensymbool hoort daarbij?`,shuffle(Object.keys(SYM)).map(symOpt),R[3],{why:`${R[1]} → ${SYM[R[3]].n}.`});
    return {key:'gt'+R[0]+q,label:`Tabel gevaarlijke chemicaliën: ${R[0]}`,prompt:`<div class="ask">Zoek op in de tabel gevaarlijke chemicaliën</div><div class="big">${esc(R[0])}</div>`,steps:[st],
      table:{t:'Tabel: gevaarlijke chemicaliën',h:gevTabHTML()},view:Q=>({html:gevTabHTML(Q.done?R[0]:null),cls:'scrollview',cap:cap('Gegevens zoals in Binas. Uitgebreide gegevens staan op de chemiekaarten.')})}; }
  const it=GEN_VW0(sup,niv);
  if(it.key[0]==='r'&&typeof FOTO!=='undefined'&&FOTO.leerling) it.view=()=>({html:`<img class="stoffoto groot" src="${FOTO.leerling}" alt="leerling met veiligheidsbril en opgebonden haar">`,cap:cap('Bril op, haren vast.')});
  return it; };

/* ---------- 1.1.1: wat doet een scheikundige? ---------- */
const CHEMQ=[
 ['Hoe maak je een nieuw medicijn?',1],['Hoe maak je plastic dat afbreekt in de natuur?',1],['Hoe sla je meer energie op in een accu?',1],['Hoe onderzoek je DNA?',1],['Welke stof zit er in deze rode verf?',1],
 ['Hoe snel valt een appel naar beneden?',0],['Waar ligt de hoofdstad van Japan?',0],['Hoe lang is een voetbalveld?',0],['Hoe vaak klopt je hart per minuut?',0],
];
const GEN_EIG0=GEN.eig;
GEN.eig=(sup,niv)=>{ if(Math.random()>.15) return GEN_EIG0(sup,niv);
  const [q,ja]=pick(CHEMQ);
  return {key:'ch'+q,label:'Wat doet een scheikundige?',prompt:`<div class="ask">Is dit een vraag voor een scheikundige?</div><div class="big" style="font-size:1.25rem">${esc(q)}</div>`,
    steps:[ch('Kies',yn,ja?'ja':'nee',{why:'Scheikundigen onderzoeken stoffen: hoe je nieuwe stoffen maakt en hoe je bestaande stoffen verandert. Bijvoorbeeld medicijnen, plastics en accu’s.'})],
    view:()=>({html:`<div class="cards">${['koper','zwavel','alcohol'].map(n=>stofCard(STOF.find(s=>s.n===n))).join('')}</div>`,cap:cap('Scheikunde (chemie) gaat over stoffen.')})}; };

/* ---------- fasen: toestandsaanduidingen en waarom ---------- */
const TOEST=[['ijs','s'],['waterdamp','g'],['alcohol bij kamertemperatuur','l'],['suiker opgelost in thee','aq'],['zout opgelost in zeewater','aq'],['zuurstof in de lucht','g'],['kwik in een thermometer','l'],['een koperen draad','s'],['koolstofdioxide opgelost in frisdrank','aq'],['gesmolten kaarsvet','l'],['droogijs','s'],['alcohol opgelost in water','aq'],['aardgas','g'],['olijfolie','l']];
const TOPTS=[{v:'s',h:'(s)',sub:'vast'},{v:'l',h:'(l)',sub:'vloeibaar'},{v:'g',h:'(g)',sub:'gas'},{v:'aq',h:'(aq)',sub:'opgelost in water'}];
const TNAAM={s:'(s) van solid: vast',l:'(l) van liquid: vloeibaar',g:'(g) van gaseous: gas',aq:'(aq) van aqua: opgelost in water'};
const WAAROM=[
 ['Je verwarmt ijs. Waarom gaat het smelten?','De moleculen gaan sneller bewegen en kunnen hun vaste plek loslaten.',['De moleculen worden groter.','De moleculen smelten zelf.','Er komen nieuwe moleculen bij.']],
 ['Waarom condenseert waterdamp op een koude spiegel?','De moleculen worden afgekoeld en langzamer; de aantrekkingskracht houdt ze weer bij elkaar.',['De moleculen worden kleiner.','De spiegel maakt nieuwe watermoleculen.','De moleculen gaan juist sneller bewegen.']],
 ['Wat gebeurt er met de moleculen als de temperatuur stijgt?','Ze bewegen sneller en komen verder uit elkaar, dus de aantrekkingskracht houdt ze minder goed vast.',['Ze bewegen langzamer en trekken elkaar sterker aan.','Ze worden zwaarder.','Er verandert niets aan de moleculen.']],
 ['Waarom heeft een gas geen vast volume?','De moleculen bewegen zo snel dat de aantrekkingskracht ze niet bij elkaar houdt.',['Gasmoleculen trekken elkaar heel sterk aan.','Gasmoleculen zijn veel groter.','Tussen gasmoleculen zit lucht.']],
 ['Waarom stolt water als je het in de vriezer zet?','De moleculen worden langzamer; de aantrekkingskracht zet ze weer op een vaste plek.',['De moleculen worden kouder en krimpen.','Er komen ijsmoleculen bij.','De moleculen gaan sneller bewegen.']],
];
const GEN_FA0=GEN.fa;
GEN.fa=(sup,niv)=>{ const r=Math.random(); if(r>.36) return GEN_FA0(sup,niv);
  if(r<.2){ const [s,t]=pick(TOEST);
    return {key:'ta'+s,label:`Toestandsaanduiding: ${s}`,prompt:`<div class="ask">Welke toestandsaanduiding hoort bij</div><div class="big">${esc(s)}</div>`,
      steps:[ch('Kies de toestandsaanduiding',TOPTS,t,{hint:'s = solid (vast), l = liquid (vloeibaar), g = gaseous (gas), aq = aqua (opgelost in water).',why:TNAAM[t]})],
      view:Q=>({html:`<div class="bigformula small2">${Object.entries(TNAAM).map(([k,x])=>`<div style="${Q.done&&k===t?'color:var(--green);font-weight:700':''}">${x}</div>`).join('')}</div>`,cap:cap('Toestandsaanduidingen')})}; }
  const [q,a,w]=pick(WAAROM);
  return {key:'wa'+q,label:'Snelheid en aantrekkingskracht',prompt:`<div class="ask">${esc(q)}</div>`,steps:[ch('Kies de beste uitleg',shuffle([a,...w]).map(x=>({v:x})),a,{wide:1,hint:'Denk aan twee dingen: hoe snel bewegen de moleculen, en hoe sterk houdt de aantrekkingskracht ze vast?',why:a})],
    view:()=>Object.assign(vBox([{sp:'water',n:16,mode:'liquid'}],{fill:.6,s:11,temp:.7}),{cap:cap('Temperatuur = snelheid van de moleculen.')})}; };

/* ---------- chemische reacties ---------- */
const REAC=[
 {n:'magnesium verbranden',d:'Je houdt een magnesiumlint in een vlam. Het brandt met een fel wit licht. Er blijft een wit poeder over: magnesiumoxide.',b:[['magnesium','s'],['zuurstof','g']],p:[['magnesiumoxide','s']]},
 {n:'papier verbranden',d:'Papier verbrandt. Er ontstaan koolstof (roet), waterdamp en koolstofdioxide.',b:[['papier','s'],['zuurstof','g']],p:[['koolstof','s'],['water','g'],['koolstofdioxide','g']]},
 {n:'gisting',d:'Gist zet de glucose in druivensap om. Er ontstaan belletjes koolstofdioxide en alcohol.',b:[['glucose','aq']],p:[['koolstofdioxide','g'],['alcohol','l']]},
 {n:'roesten',d:'Een ijzeren fiets staat buiten. Met water en zuurstof uit de lucht ontstaat langzaam roest.',b:[['ijzer','s'],['water','l'],['zuurstof','g']],p:[['roest','s']]},
 {n:'een kaars brandt',d:'Kaarsvet verbrandt met zuurstof. Er ontstaan koolstofdioxide en waterdamp.',b:[['kaarsvet','s'],['zuurstof','g']],p:[['koolstofdioxide','g'],['water','g']]},
 {n:'aardgas verbranden',d:'Op het gasfornuis verbrandt aardgas met zuurstof. Er ontstaan koolstofdioxide en waterdamp.',b:[['aardgas','g'],['zuurstof','g']],p:[['koolstofdioxide','g'],['water','g']]},
 {n:'suiker sterk verhitten',d:'Je verhit suiker in een reageerbuis. Het wordt zwart (koolstof) en er ontstaat waterdamp.',b:[['suiker','s']],p:[['koolstof','s'],['water','g']]},
 {n:'koper en zwavel',d:'Je verhit een mengsel van koper en zwavel. Er ontstaat een zwarte stof: kopersulfide.',b:[['koper','s'],['zwavel','s']],p:[['kopersulfide','s']]},
 {n:'water ontleden met stroom',d:'Je stuurt stroom door water. Er ontstaan twee gassen: waterstof en zuurstof.',b:[['water','l']],p:[['waterstof','g'],['zuurstof','g']]},
 {n:'marmer in zoutzuur',d:'Je doet een stukje marmer in zoutzuur. Het bruist: er ontstaat koolstofdioxide. Ook ontstaan water en calciumchloride, dat oplost.',b:[['marmer','s'],['zoutzuur','aq']],p:[['calciumchloride','aq'],['water','l'],['koolstofdioxide','g']]},
];
const T_=x=>`${x[0]} (${x[1]})`;
const schemaTxt=(R,tst=true)=>`${R.b.map(x=>tst?T_(x):x[0]).join(' + ')} → ${R.p.map(x=>tst?T_(x):x[0]).join(' + ')}`;
function schemaHTML(R,{tst=true,hideP=false,hideB=false}={}){ const tile=(x,h)=>`<span class="stile">${h?'?':esc(x[0])}${tst&&!h?` <i>(${x[1]})</i>`:''}</span>`;
  return `<div class="schema"><div class="sgroup"><small>beginstoffen</small><div>${R.b.map(x=>tile(x,hideB)).join('<span class="splus">+</span>')}</div></div><span class="sarrow">→</span><div class="sgroup"><small>reactieproducten</small><div>${R.p.map(x=>tile(x,hideP)).join('<span class="splus">+</span>')}</div></div></div>`; }
const HERKEN=[
 ['Een kaars brandt.',1,'Kaarsvet en zuurstof worden koolstofdioxide en water: nieuwe stoffen.'],['Kaarsvet smelt.',0,'Vloeibaar kaarsvet is nog steeds kaarsvet: een faseovergang.'],
 ['IJs smelt.',0,'Water blijft water: een faseovergang.'],['Water kookt.',0,'Waterdamp is nog steeds water: een faseovergang.'],
 ['Suiker lost op in thee.',0,'De suiker is er nog: je proeft hem. Oplossen is geen reactie.'],['Brood wordt zwart in het broodrooster.',1,'Er ontstaat koolstof: een nieuwe stof.'],
 ['Een ijzeren fiets gaat roesten.',1,'Roest is een nieuwe stof met andere eigenschappen.'],['Je mengt zand en water.',0,'Het zand en het water blijven dezelfde stoffen: een mengsel.'],
 ['Melk wordt zuur.',1,'Er ontstaat een nieuwe stof met een andere smaak en geur.'],['Druivensap wordt wijn.',1,'Bij gisting ontstaan alcohol en koolstofdioxide.'],
 ['Een plas water verdampt in de zon.',0,'Waterdamp is nog steeds water.'],['Hout verbrandt in de open haard.',1,'Er ontstaan as, koolstofdioxide en waterdamp.'],
 ['Je maakt limonade van siroop en water.',0,'Mengen is geen reactie: alle stoffen zijn er nog.'],['Een pannenkoek wordt bruin in de pan.',1,'Er ontstaan nieuwe stoffen met een andere kleur, geur en smaak.'],
 ['Een bruistablet bruist in water.',1,'Er ontstaat een gas dat er eerst niet was.'],['Waterdamp condenseert op de spiegel.',0,'Het blijft water: een faseovergang.'],
];
GEN.re=(sup,niv)=>{
  const v=pick(['her','her','her','rol','rol','schema','schema','toest','def']);
  if(v==='def') return {key:'def',label:'Wat is een chemische reactie?',prompt:'<div class="ask">Wat is een chemische reactie?</div>',
    steps:[ch('Kies',[{v:'Beginstoffen verdwijnen en er ontstaan nieuwe stoffen met andere eigenschappen.'},{v:'Een stof gaat van vast naar vloeibaar.'},{v:'Twee stoffen worden door elkaar gemengd.'},{v:'Een stof lost op in water.'}],'Beginstoffen verdwijnen en er ontstaan nieuwe stoffen met andere eigenschappen.',{wide:1,why:'Bij een faseovergang, mengen of oplossen blijven de stoffen hetzelfde. Bij een reactie niet.'})],
    view:()=>({html:schemaHTML(REAC[0]),cap:cap('beginstoffen → reactieproducten')})};
  if(v==='her'){ const [t,ja,why]=pick(HERKEN);
    return {key:'h'+t,label:`Reactie of niet: ${t}`,prompt:`<div class="ask">Is dit een chemische reactie?</div><div class="big" style="font-size:1.3rem">${esc(t)}</div>`,
      steps:[ch('Reactie of geen reactie?',[{v:'reactie'},{v:'geen reactie'}],ja?'reactie':'geen reactie',{hint:'Ontstaat er een nieuwe stof met andere eigenschappen? Of blijft het dezelfde stof (faseovergang, mengen, oplossen)?',why})],
      view:Q=>({html:`<div class="bigformula small2"><div>nieuwe stof? → <b>reactie</b></div><div>dezelfde stof? → <b>geen reactie</b></div><div class="small">(faseovergang, mengen, oplossen)</div></div>`,cap:cap(Q.done?why:'Let op: verandert de stof zelf?')})}; }
  const R=pick(REAC);
  if(v==='rol'){ const all=shuffle([...R.b.map(x=>[x[0],'beginstof']),...R.p.map(x=>[x[0],'reactieproduct'])]);
    return {key:'r'+R.n,label:`Beginstoffen en producten: ${R.n}`,prompt:`<div class="ask">${esc(R.d)}</div><div class="kind">Is het een beginstof of een reactieproduct?</div>`,
      steps:[rw('Kies bij elke stof',all.map(([n,r])=>({l:esc(n),right:r})),['beginstof','reactieproduct'],{hint:'Beginstoffen heb je aan het begin. Reactieproducten ontstaan bij de reactie.',why:schemaTxt(R,false)})],
      view:Q=>({html:schemaHTML(R,{tst:false,hideB:!Q.done,hideP:!Q.done}),cap:cap(R.n)})}; }
  if(v==='schema'){ const good=schemaTxt(R,false), wrong=[`${R.p.map(x=>x[0]).join(' + ')} → ${R.b.map(x=>x[0]).join(' + ')}`];
    if(R.b.some(x=>x[0]==='zuurstof')) wrong.push(`${R.b.filter(x=>x[0]!=='zuurstof').map(x=>x[0]).join(' + ')} → ${R.p.map(x=>x[0]).join(' + ')}`);
    wrong.push(`${R.b.map(x=>x[0]).join(' + ')} + ${R.p[0][0]} → ${R.p.slice(1).map(x=>x[0]).join(' + ')||R.b[0][0]}`);
    return {key:'s'+R.n,label:`Reactieschema: ${R.n}`,prompt:`<div class="ask">${esc(R.d)}</div><div class="kind">Welk reactieschema hoort hierbij?</div>`,
      steps:[ch('Kies het goede reactieschema',shuffle([good,...wrong.slice(0,3)]).map(x=>({v:x})),good,{wide:1,hint:'Links van de pijl de beginstoffen, rechts de reactieproducten. Bij verbranden doet zuurstof altijd mee.',why:good})],
      view:Q=>({html:schemaHTML(R,{tst:false,hideB:!Q.done,hideP:!Q.done}),cap:cap(R.n)})}; }
  const all=[...R.b,...R.p];
  return {key:'t'+R.n,label:`Toestandsaanduidingen: ${R.n}`,prompt:`<div class="ask">${esc(R.d)}</div><div class="kind">Zet de toestandsaanduidingen in het reactieschema.</div>`,
    steps:[rw('Kies bij elke stof',all.map(x=>({l:esc(x[0]),right:'('+x[1]+')'})),['(s)','(l)','(g)','(aq)'],{hint:'Denk aan de toestand tijdens de reactie: vast (s), vloeibaar (l), gas (g) of opgelost in water (aq).',why:schemaTxt(R)})],
    view:Q=>({html:schemaHTML(R,{tst:Q.done}),cap:cap(R.n)})};
};
/* magnesium in de vlam (animatie): het uiteinde hangt in de punt van de vlam en brandt daarna door naar de tang */
function mgSVG(t){ const burn=t>.25&&t<.8, left=Math.max(0,Math.min(1,(t-.25)/.55)), y=136, eind=154-left*70;
  return `<svg viewBox="0 0 300 240" role="img" aria-label="magnesium verbrandt">${burner(150,170)}
   <path d="M4 ${y} L72 ${y}" stroke="#8a5a2a" stroke-width="6"/><path d="M70 ${y-8} l14 8 l-14 8" fill="#999" stroke="var(--ink)" stroke-width="2"/>
   <rect x="84" y="${y-3}" width="${(1-left)*70}" height="6" fill="#c8ccd2" stroke="var(--ink)" stroke-width="1"/>
   ${left>0?`<path d="M${eind} ${y} L154 ${y+2}" stroke="#aab2bb" stroke-width="8" stroke-linecap="round"/><path d="M${eind} ${y} L154 ${y+2}" stroke="#fff" stroke-width="6" stroke-linecap="round"/>`:''}
   ${burn?`<circle cx="${eind}" cy="${y}" r="34" fill="#fff3b0" opacity=".6"/><circle cx="${eind}" cy="${y}" r="${20+Math.sin(t*90)*3}" fill="#fff" stroke="#f3dc7a"/>`:''}
   <text x="150" y="234" text-anchor="middle" font-size="14" font-weight="700" fill="var(--ink)">${t<.25?'magnesium: grijs, glanzend':t<.8?'fel wit licht!':'magnesiumoxide: wit poeder'}</text></svg>`; }
/* deeltjes bij een reactie: waterstof + zuurstof → water (atomen hergroeperen) */
function regroupSVG(t){ const e=easeIO(Math.max(0,Math.min(1,(t-.2)/.6)));
  const H0=[[50,70],[50,100],[50,150],[50,180]], O0=[[130,110],[130,140]], H1=[[222,62],[258,62],[222,158],[258,158]], O1=[[240,82],[240,178]];
  const at=(a,b)=>[lerp(a[0],b[0],e),lerp(a[1],b[1],e)];
  return `<svg viewBox="0 0 300 240" role="img" aria-label="atomen hergroeperen">
   ${H0.map((p,i)=>{ const [x,y]=at(p,H1[i]); return bl(x,y,9,'#f4f4f4'); }).join('')}${O0.map((p,i)=>{ const [x,y]=at(p,O1[i]); return bl(x,y,13,'#d83a3a'); }).join('')}
   <text x="90" y="226" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)" opacity="${1-e}">waterstof + zuurstof</text><text x="240" y="226" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)" opacity="${e}">water</text></svg>`; }
/* proefjes voor het lab: reactie of niet? */
const PROEF={
 ijs:{n:'ijs verwarmen',r:0,obs:'Het ijs smelt tot water. Het is nog steeds water.',why:'Een faseovergang: geen nieuwe stof.',c0:'#e8f6ff',c1:'#bfe0f5',heat:1},
 suiker:{n:'suiker sterk verhitten',r:1,obs:'De witte suiker wordt bruin en dan zwart. Er komt waterdamp uit.',why:'Er ontstaan nieuwe stoffen: koolstof en water.',c0:'#ffffff',c1:'#2a1a10',heat:1,schema:'suiker (s) → koolstof (s) + water (g)'},
 oplos:{n:'suiker oplossen in water',r:0,obs:'De suiker verdwijnt in het water, maar het water smaakt zoet.',why:'Oplossen: de suiker is er nog. Geen nieuwe stof.',c0:'#cfe6f7',c1:'#cfe6f7',heat:0},
 mg:{n:'magnesium in de vlam',r:1,obs:'Fel wit licht. Er blijft een wit poeder over.',why:'Er ontstaat een nieuwe stof: magnesiumoxide.',schema:'magnesium (s) + zuurstof (g) → magnesiumoxide (s)'},
 kaarsvet:{n:'kaarsvet verwarmen',r:0,obs:'Het kaarsvet smelt en wordt doorzichtig. Laat je het afkoelen, dan wordt het weer wit en hard.',why:'Een faseovergang: het blijft kaarsvet.',c0:'#f6f1e1',c1:'#fdf8e8',heat:1},
 koper:{n:'koper en zwavel verhitten',r:1,obs:'Het mengsel gloeit op en wordt een zwarte stof.',why:'Er ontstaat een nieuwe stof: kopersulfide.',c0:'#d9a54a',c1:'#1f1f1f',heat:1,schema:'koper (s) + zwavel (s) → kopersulfide (s)'},
 water:{n:'water koken',r:0,obs:'Het water kookt: er ontstaan bellen waterdamp.',why:'Een faseovergang: waterdamp is nog steeds water.',c0:'#bfe0f5',c1:'#bfe0f5',heat:1,bub:1},
 bruis:{n:'bruistablet in water',r:1,obs:'Het tablet bruist: er ontstaan gasbellen die er eerst niet waren.',why:'Er ontstaat een nieuw gas: koolstofdioxide.',c0:'#cfe6f7',c1:'#e7f0f7',heat:0,bub:1},
};
function proefSVG(k,t){ const P=PROEF[k]; if(k==='mg') return mgSVG(t);
  const mix=(a,b,f)=>{ const h=x=>[1,3,5].map(i=>parseInt(x.slice(i,i+2),16)); const A=h(a),B=h(b); return `rgb(${A.map((v,i)=>Math.round(v+(B[i]-v)*f)).join(',')})`; };
  const f=Math.max(0,Math.min(1,(t-.15)/.7)), col=mix(P.c0,P.c1,f);
  // Vloeistof: het oppervlak blijft horizontaal, ook in een schuine buis (die staat 20 graden gedraaid).
  const helling=P.heat?5.8:0, vol=(top,kl)=>`<path d="M139 ${top-helling} L139 150 Q139 163 155 163 Q171 163 171 150 L171 ${top+helling}Z" fill="${kl}"/>`;
  const smelt=k==='ijs'||k==='kaarsvet', nat=['oplos','water','bruis'].includes(k), top=nat?100:126;
  let inhoud;
  if(smelt){ // ijs drijft en wordt bij smelten iets kleiner; kaarsvet zakt en wordt iets groter
    const vast=(1-f)*(k==='ijs'?43:40), water=f*(k==='ijs'?39.5:44), s0=k==='ijs'?163-water-vast:163-vast;
    const blok=vast>1?`<rect x="140" y="${s0.toFixed(1)}" width="30" height="${vast.toFixed(1)}" rx="4" fill="${P.c0}" stroke="#7aa7c7" stroke-width="1.2"/>`:'';
    inhoud=(water>6?vol(163-water-(k==='ijs'?vast*.9:vast),k==='ijs'?'#9fd0ec':P.c1):'')+blok;
  } else inhoud=nat?vol(top,col):`<path d="M139 ${top} L139 150 Q139 163 155 163 Q171 163 171 150 L171 ${top}Z" fill="${col}" stroke="${k==='suiker'&&f<.2?'#bbb':'none'}"/>`;
  // bellen blijven binnen het glas en verdwijnen aan het oppervlak
  const bub=P.bub&&t>.2?[...Array(8)].map((_,i)=>`<circle cx="${145+((i*37)%21)}" cy="${(154-((t*400+i*30)%(154-top-10))).toFixed(1)}" r="3.5" fill="#fff" stroke="#2f6fb0"/>`).join(''):'';
  const damp=(k==='suiker'||k==='water')&&t>.4?[...Array(5)].map((_,i)=>{ const h=(t*160+i*7)%35; return `<path d="M${122+i*5} ${(34-h).toFixed(1)} q5 -5 0 -10" stroke="var(--muted)" stroke-width="2" fill="none" opacity="${(1-h/40).toFixed(2)}"/>`; }).join(''):'';
  return `<svg viewBox="0 0 300 240" role="img" aria-label="${esc(P.n)}">${P.heat?burner(155,176):''}
   <g transform="${P.heat?'rotate(-20 155 100)':''}">${inhoud}<path d="M136 30 L136 150 Q136 166 155 166 Q174 166 174 150 L174 30" fill="none" stroke="var(--ink)" stroke-width="3"/>
   ${k==='bruis'&&t<.9?`<rect x="145" y="${120+t*20}" width="20" height="${10*(1-t)+2}" fill="#fff" stroke="#999"/>`:''}${bub}</g>${damp}
   <text x="150" y="234" text-anchor="middle" font-size="14" font-weight="700" fill="var(--ink)">${esc(P.n)}</text></svg>`; }

/* ---------- SCHEIDINGSLAB: onderdelen op methode ---------- */
const GEN_SCH0=GEN.sch;
const PRED2={
 bezinken:{m:'modderwater',q:'Je laat modderwater een nacht staan. Wat zie je de volgende ochtend?',o:['helder water met modder op de bodem','helder water met modder bovenop','nog steeds troebel water'],r:'helder water met modder op de bodem',why:'De modder heeft een grotere dichtheid dan water en zakt naar de bodem.'},
 centrifugeren:{m:'melk',q:'Je centrifugeert melk. Waar komt de room (vet)?',o:['bovenin de buis','onderin de buis','overal verdeeld'],r:'bovenin de buis',why:'Vet heeft een kleinere dichtheid dan de rest van de melk. De zwaardere delen worden naar de bodem geslingerd.'},
 extraheren:{m:'theezakje in heet water',q:'Wat gaat er van het theeblad in het water?',o:['de kleur-, geur- en smaakstoffen','de hele blaadjes','niets'],r:'de kleur-, geur- en smaakstoffen',why:'Die stoffen lossen op in heet water. De rest van het blad niet.'},
 adsorberen:{m:'cola door actieve kool',q:'Je giet cola door een buis met actieve kool. Wat gebeurt er met de kleur?',o:['de cola wordt (bijna) kleurloos','de cola wordt donkerder','er verandert niets'],r:'de cola wordt (bijna) kleurloos',why:'De kleurstoffen blijven aan de actieve kool plakken.'},
 indampen:{m:'suikerwater',q:'Je dampt suikerwater in. Wat blijft er over?',o:['suiker','water','niets'],r:'suiker',why:'Het water verdampt. De suiker blijft over in de indampschaal.'},
};
function schByMeth(meths,extra){ return (sup,niv)=>{
  const mOpts=Object.keys(METH).map(x=>({v:x}));
  const r=Math.random();
  if(r<.3){ const k=pick(meths);
    return {key:'op'+k,label:`${cap1(k)} berust op …`,prompt:`<div class="ask">Waarop berust</div><div class="big">${k}</div>`,
      steps:[ch(`${cap1(k)} berust op verschil in …`,OPS.map(x=>({v:x})),METH[k].op,{why:METH[k].d})],view:Q=>({html:'<div class="svgwrap wa"></div>',cap:cap(METH[k].d),after:el=>animate(el.querySelector('.wa'),2600,t=>APP[k]({t,labels:true}))})}; }
  if(r<.55){ const k=pick(meths.filter(x=>PRED2[x])); if(k){ const P=PRED2[k];
    return {key:'p2'+k,label:`Voorspel: ${P.m}`,prompt:`<div class="ask">Voorspel</div><div class="big" style="font-size:1.25rem">${esc(P.q)}</div>`,
      steps:[ch('Wat voorspel jij?',P.o.map(x=>({v:x})),P.r,{predict:1,wide:1,why:P.why}),ch(`${cap1(k)} berust op verschil in …`,OPS.map(x=>({v:x})),METH[k].op,{why:METH[k].d})],
      view:Q=>Q.st.tested?{html:'<div class="svgwrap wa"></div>',cap:cap(P.why),after:el=>animate(el.querySelector('.wa'),2600,t=>APP[k]({t,labels:true}))}:vSVG(APP[k]({t:0,labels:true}),cap('Voorspel eerst.'))}; } }
  const V=['kies','kies']; if(meths.some(m=>LABELSETS[m])) V.push('label'); if(meths.includes('filtreren')) V.push('pred'); if(meths.includes('destilleren')) V.push('dest','dest');
  return GEN.sch(sup,niv,pick(V),meths); }; }
GEN.sf=schByMeth(['filtreren','bezinken','centrifugeren']);
GEN.se=schByMeth(['extraheren','adsorberen']);
GEN.sk=schByMeth(['indampen','destilleren']);

/* ---------- MEETLAB: massa en volume apart ---------- */
const GEN_EH0=GEN.eh;
GEN.em=(sup,niv)=>convItem('massa',sup,niv);
GEN.ev=(sup,niv)=>GEN_EH0(sup,niv,pick(['v','v','cyl','dompel','doos']));
