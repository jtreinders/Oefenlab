/* ============================================================
   OPGAVEN — hulpjes
   ============================================================ */
const ch=(title,opts,right,o={})=>Object.assign({t:'choice',title,opts:opts.map(x=>typeof x==='string'?{v:x}:x),right},o);
const nf=(title,fields,o={})=>Object.assign({t:'num',title,fields},o);
const rw=(title,rows,opts,o={})=>Object.assign({t:'rows',title,rows,opts},o);
const vBox=(groups,o={},cap='')=>({html:'<canvas class="pcan" role="img" aria-label="Deeltjesmodel" aria-describedby="caption"></canvas>',cap,after:el=>new PBox(el.querySelector('canvas'),Object.assign({groups},o))});
const vBeaker=(look,zoom,cap,zo={})=>({html:`<div class="duo"><div class="bk">${beakerSVG(look)}</div>${zoom?`<div class="zoomwrap"><canvas class="zoom" role="img" aria-label="Ingezoomd: de deeltjes" aria-describedby="caption"></canvas><span>ingezoomd</span></div>`:''}</div>`,cap,
  after:el=>{ if(zoom) new PBox(el.querySelector('.zoom'),Object.assign({fill:.96,s:6.5,border:false,dense:.17},zo,{groups:zoom})); }});
const vSVG=(svg,cap,cls='')=>({html:`<div class="svgwrap ${cls}">${svg}</div>`,cap});
/* animeer: fn(t) geeft html voor t van 0 naar 1 */
function animate(box,dur,fn,done){ if(reduced){ box.innerHTML=fn(1); done&&done(); return; } const t0=window.OefenlabAnimatie.now(); const tick=now=>{ if(!box.isConnected) return; const t=Math.min(1,(now-t0)/dur); box.innerHTML=fn(t); if(t<1) window.OefenlabAnimatie.frame(tick); else done&&done(); }; window.OefenlabAnimatie.frame(tick); }
const cap=(t,small)=>`<div class="hand">${t}</div>${small?`<div class="small">${small}</div>`:''}`;
const yn=[{v:'ja',h:'ja'},{v:'nee',h:'nee'}];
const GEN={};

/* ============================================================
   1. STOFEIGENSCHAPPEN
   ============================================================ */
const EIG=[
 ['kleur',1,'Elke stof heeft zijn eigen kleur: koper is roodbruin, zwavel is geel.'],
 ['geur',1,'Veel stoffen herken je aan hun geur. Ruik voorzichtig: wapper de lucht naar je neus toe.'],
 ['smaak',1,'Smaak is een stofeigenschap, maar je proeft nooit iets in het lokaal!'],
 ['brandbaarheid',1,'Of een stof brandt, hangt af van de stof: benzine brandt, water niet.'],
 ['geleidbaarheid (stroom)',1,'Metalen geleiden stroom, glas en plastic niet. Dat hoort bij de stof.'],
 ['dichtheid',1,'Elke stof heeft zijn eigen dichtheid: ijzer 7,87 g/cm³, water 1,00 g/cm³.'],
 ['smeltpunt',1,'Elke zuivere stof smelt bij zijn eigen temperatuur: ijs bij 0 °C.'],
 ['kookpunt',1,'Elke zuivere stof kookt bij zijn eigen temperatuur: water bij 100 °C, alcohol bij 78 °C.'],
 ['oplosbaarheid in water',1,'Suiker lost op in water, zand niet. Dat hoort bij de stof.'],
 ['magnetisch zijn',1,'IJzer wordt door een magneet aangetrokken, koper niet.'],
 ['vorm',0,'Vorm kun je veranderen: een suikerklontje kun je fijnmaken tot poeder. Het blijft suiker.'],
 ['volume',0,'Je kunt meer of minder van een stof nemen. Het volume hoort dus niet bij de stof.'],
 ['massa',0,'Een grote en een kleine ijzeren spijker zijn allebei ijzer. Massa hoort niet bij de stof.'],
 ['temperatuur',0,'Je kunt een stof opwarmen of afkoelen. Het blijft dezelfde stof.'],
 ['lengte',0,'Een lange en een korte draad koper zijn allebei koper.'],
 ['prijs',0,'De prijs zegt niets over de stof zelf.'],
];
/* stoffen met eigenschappen bij kamertemperatuur */
const STOF=[
 {n:'ijzer',c:'#8a8d91',s:'vast',kleur:'grijs',geur:'geurloos',brand:'niet brandbaar',stroom:'geleidt stroom',mag:'magnetisch',opl:'lost niet op in water',door:'niet doorzichtig'},
 {n:'koper',c:'#c9763f',s:'vast',kleur:'roodbruin',geur:'geurloos',brand:'niet brandbaar',stroom:'geleidt stroom',mag:'niet magnetisch',opl:'lost niet op in water',door:'niet doorzichtig'},
 {n:'aluminium',c:'#c8ccd2',s:'vast',kleur:'zilvergrijs',geur:'geurloos',brand:'niet brandbaar',stroom:'geleidt stroom',mag:'niet magnetisch',opl:'lost niet op in water',door:'niet doorzichtig'},
 {n:'glas',c:'#d9eef5',s:'vast',kleur:'kleurloos',geur:'geurloos',brand:'niet brandbaar',stroom:'geleidt geen stroom',mag:'niet magnetisch',opl:'lost niet op in water',door:'doorzichtig'},
 {n:'water',c:'#bfe0f5',s:'vloeibaar',kleur:'kleurloos',geur:'geurloos',brand:'niet brandbaar',stroom:'geleidt (bijna) geen stroom',mag:'niet magnetisch',opl:'—',door:'doorzichtig'},
 {n:'benzine',c:'#f3f0d0',s:'vloeibaar',kleur:'kleurloos',geur:'sterke geur',brand:'brandbaar',stroom:'geleidt geen stroom',mag:'niet magnetisch',opl:'lost niet op in water',door:'doorzichtig'},
 {n:'alcohol',c:'#eef2f6',s:'vloeibaar',kleur:'kleurloos',geur:'sterke geur',brand:'brandbaar',stroom:'geleidt geen stroom',mag:'niet magnetisch',opl:'mengt met water',door:'doorzichtig'},
 {n:'suiker',c:'#ffffff',s:'korrels',kleur:'wit',geur:'geurloos',brand:'brandbaar',stroom:'geleidt geen stroom',mag:'niet magnetisch',opl:'lost op in water',door:'niet doorzichtig'},
 {n:'keukenzout',c:'#f4f4f4',s:'korrels',kleur:'wit',geur:'geurloos',brand:'niet brandbaar',stroom:'geleidt geen stroom',mag:'niet magnetisch',opl:'lost op in water',door:'niet doorzichtig'},
 {n:'zand',c:'#d8b46a',s:'korrels',kleur:'geelbruin',geur:'geurloos',brand:'niet brandbaar',stroom:'geleidt geen stroom',mag:'niet magnetisch',opl:'lost niet op in water',door:'niet doorzichtig'},
 {n:'zwavel',c:'#f1d03a',s:'korrels',kleur:'geel',geur:'geurloos',brand:'brandbaar',stroom:'geleidt geen stroom',mag:'niet magnetisch',opl:'lost niet op in water',door:'niet doorzichtig'},
 {n:'kwik',c:'#b9bec7',s:'vloeibaar',kleur:'zilvergrijs',geur:'geurloos',brand:'niet brandbaar',stroom:'geleidt stroom',mag:'niet magnetisch',opl:'lost niet op in water',door:'niet doorzichtig'},
 {n:'olie',c:'#f2cf3c',s:'vloeibaar',kleur:'geel',geur:'zwakke geur',brand:'brandbaar',stroom:'geleidt geen stroom',mag:'niet magnetisch',opl:'lost niet op in water',door:'doorzichtig'},
 {n:'terpentine',c:'#f3f0e0',s:'vloeibaar',kleur:'kleurloos',geur:'sterke geur',brand:'brandbaar',stroom:'geleidt geen stroom',mag:'niet magnetisch',opl:'lost niet op in water',door:'doorzichtig'},
 {n:'goud',c:'#e6c34a',s:'vast',kleur:'goudgeel',geur:'geurloos',brand:'niet brandbaar',stroom:'geleidt stroom',mag:'niet magnetisch',opl:'lost niet op in water',door:'niet doorzichtig'},
 {n:'kaarsvet',c:'#f6f1e1',s:'vast',kleur:'wit',geur:'geurloos',brand:'brandbaar',stroom:'geleidt geen stroom',mag:'niet magnetisch',opl:'lost niet op in water',door:'niet doorzichtig'},
];
const EKEYS={kleur:'kleur',fase:'fase bij kamertemperatuur',geur:'geur',brand:'brandbaarheid',stroom:'stroom geleiden',mag:'magnetisch',opl:'oplosbaarheid in water',door:'doorzichtigheid'};
const stFase=s=>s.s==='korrels'?'vast':s.s;
const val=(s,k)=>k==='fase'?stFase(s):s[k];
// Bestaande, goedgekeurde foto's uit de genummerde stoffenreeks van Jan Tiemen Reinders.
const STOFMONSTERS = {
  koper: ['04','Roodbruin kopervijlsel onder in een reageerbuis'],
  terpentine: ['05','Kleurloze vloeistof in een reageerbuis'],
  zand: ['07','Lichtgele zandkorrels onder in een reageerbuis'],
  keukenzout: ['09','Witte zoutkorrels onder in een reageerbuis'],
  olie: ['14','Lichtgele olijfolie in een reageerbuis','Voorbeeld: olijfolie'],
  ijzer: ['16','IJzerpoeder onder in een reageerbuis'],
};
document.addEventListener('error', event => {
  const img = event.target;
  if (!img.classList?.contains('stofmonsterfoto')) return;
  const kaart = img.closest('.stofkaart');
  kaart?.querySelector('.stofmonsterreserve')?.removeAttribute('hidden');
  kaart?.querySelector('.stofmonsterbron')?.remove();
  img.remove();
}, true);
function stofCard(s,{props=null,big=false,foto=true}={}) {
  // Blijf bij een schema in antwoordknoppen en bij kleine vergelijkingen om geen visuele hints te geven.
  const monster = window.APP_ID==='stoffenlab' && big && foto ? STOFMONSTERS[s.n] : null;
  const beeld = monster
    ? `<img class="stoffoto stofmonsterfoto" src="../img/stoffen/fotos/stof-buis-${monster[0]}.webp" alt="${esc(monster[1])}" width="150" height="130" decoding="async"><span class="stofmonsterreserve" hidden>${jarSVG(s.c,s.s,{w:96})}</span>`
    : foto && typeof FOTO!=='undefined' && FOTO[s.n]
      ? `<img class="stoffoto" src="${FOTO[s.n]}" alt="foto van ${esc(s.n)}" width="${big?150:110}" height="${big?150:110}">`
      : jarSVG(s.c,s.s,{w:big?96:70});
  return `<figure class="stofkaart${big?' big':''}" data-stof-voorbeeld="${big&&foto?esc(s.n):''}">${beeld}<figcaption><b>${esc(s.n)}</b>${props?`<span class="small">${props.map(k=>esc(val(s,k))).join(' · ')}</span>`:''}${monster?`<small class="stofmonsterbron">${monster[2]?esc(monster[2])+' · ':''}Foto: Jan Tiemen Reinders</small>`:''}</figcaption></figure>`;
}

GEN.eig=(sup,niv)=>{
  const v=pick(['is','is','wie','wie','samen']);
  if(v==='is'){ const [p,ja,why]=pick(EIG);
    const steps=[ch(`Is <b>${p}</b> een stofeigenschap?`,yn,ja?'ja':'nee',{hint:'Een stofeigenschap hoort bij de stof zelf. Die kun je niet veranderen zonder dat het een andere stof wordt.',why,wrong:()=>ja?'Kun je dit veranderen zonder dat het een andere stof wordt? Nee, dus …':'Kun je dit veranderen? Ja, en het blijft dezelfde stof. Dus …'})];
    const pair=ja?sample(STOF,2):null;
    return {key:'is'+p,label:`Is ${p} een stofeigenschap?`,prompt:`<div class="ask">Stofeigenschap of niet?</div><div class="big">${esc(p)}</div>`,steps,
      view:()=>ja?{html:`<div class="cards">${pair.map(s=>stofCard(s,{big:true})).join('')}</div>`,cap:cap('Stoffen herken je aan hun stofeigenschappen.','Een stofeigenschap kun je niet veranderen.')}
        :{html:`<div class="cards">${stofCard(STOF[7],{big:true})}<div class="arrowtxt">→</div><figure class="stofkaart big">${jarSVG('#fff','vast',{w:96}).replace('<rect x="22" y="58"','<rect x="34" y="66" width="22" height="22" rx="2" fill="#fff" stroke="rgba(0,0,0,.35)"/><rect x="999"')}<figcaption><b>suikerklontje</b></figcaption></figure></div>`,cap:cap('Poeder of klontje: allebei suiker.','Vorm, volume en massa kun je veranderen. Het blijft dezelfde stof.')}}; }
  if(v==='wie'){ // welke stof is het?
    for(let k=0;k<50;k++){ const opts=sample(STOF,4), tgt=opts[0]; const keys=shuffle(Object.keys(EKEYS)); const clues=[]; let rest=opts.slice(1);
      for(const key of keys){ const vv=val(tgt,key); if(vv==='—') continue; if(rest.some(o=>val(o,key)!==vv)){ clues.push(key); rest=rest.filter(o=>val(o,key)===vv); } if(!rest.length) break; }
      if(rest.length||clues.length<2) continue; if(clues.length<3){ const extra=keys.find(x=>!clues.includes(x)&&val(tgt,x)!=='—'); if(extra) clues.push(extra); }
      const sh=shuffle(opts);
      return {key:'wie'+tgt.n+sh.map(s=>s.n).join(''),label:`Welke stof: ${tgt.n}`,prompt:`<div class="ask">Je hebt een onbekende stof. Dit weet je ervan:</div><div class="clues">${clues.map(c=>`<span class="clue">${esc(val(tgt,c))}</span>`).join('')}</div><div class="kind">welke stof is het?</div>`,
        steps:[ch('Welke stof is het?',sh.map(s=>({v:s.n,h:stofCard(s)})),tgt.n,{hint:'Streep per eigenschap de stoffen weg die niet passen.',why:`${tgt.n}: ${clues.map(c=>val(tgt,c)).join(', ')}.`,
          wrong:v2=>{ const o=STOF.find(s=>s.n===v2); const c=clues.find(c=>val(o,c)!==val(tgt,c)); return c?`${o.n} past niet: ${o.n} is ${val(o,c)}.`:'Kijk nog eens naar alle eigenschappen.'; }})],
        view:Q=>({html:`<div class="cards">${sh.map(s=>`<div class="${Q.done&&s===tgt?'hilite':''}">${stofCard(s,{props:Q.done?clues:null})}</div>`).join('')}</div>`,cap:cap('Elke stof heeft zijn eigen combinatie van stofeigenschappen.')})}; } }
  // gemeenschappelijk / verschil
  for(let k=0;k<60;k++){ const [a,b]=sample(STOF,2); const ks=Object.keys(EKEYS).filter(x=>val(a,x)!=='—'&&val(b,x)!=='—'); const same=ks.filter(x=>val(a,x)===val(b,x)), diff=ks.filter(x=>val(a,x)!==val(b,x)); if(same.length<1||diff.length<2) continue;
    const askSame=Math.random()<.5;
    if(askSame){ const right=same.map(x=>val(a,x)); const wrongs=shuffle(diff).slice(0,3).map(x=>Math.random()<.5?val(a,x):val(b,x)); const opts=shuffle([pick(right),...wrongs]);
      const r=opts.find(o=>right.includes(o));
      return {key:'sam'+a.n+b.n,label:`Overeenkomst ${a.n} en ${b.n}`,prompt:`<div class="ask">Welke stofeigenschap hebben ze <b>allebei</b>?</div><div class="big">${esc(a.n)} en ${esc(b.n)}</div>`,
        steps:[ch(`Wat hebben ${a.n} en ${b.n} allebei?`,opts.map(o=>({v:o})),r,{hint:'Kijk naar de stofkaartjes rechts: wat is bij allebei hetzelfde?',why:`${a.n} en ${b.n} zijn allebei ${r}.`,wrong:v2=>`Dat geldt niet voor allebei: ${[a,b].map(s=>`${s.n} – ${val(s,Object.keys(EKEYS).find(x=>val(a,x)===v2||val(b,x)===v2))}`).join(', ')}.`})],
        view:()=>({html:`<div class="cards">${stofCard(a,{big:true,props:sup==='full'?ks:null})}${stofCard(b,{big:true,props:sup==='full'?ks:null})}</div>`,cap:cap('Vergelijk de stofeigenschappen.')})}; }
    const dk=pick(diff), wrongK=shuffle(same).slice(0,2), opts=shuffle([dk,...wrongK,...shuffle(diff.filter(x=>x!==dk)).slice(0,1)]);
    return {key:'ver'+a.n+b.n+dk,label:`Verschil ${a.n} en ${b.n}`,prompt:`<div class="ask">In welke stofeigenschap <b>verschillen</b> ze?</div><div class="big">${esc(a.n)} en ${esc(b.n)}</div>`,
      steps:[ch(`Waarin verschillen ${a.n} en ${b.n}?`,opts.map(o=>({v:o,h:esc(EKEYS[o])})),diff,{hint:'Zoek een eigenschap waarbij de twee stoffen iets anders hebben.',why:`${EKEYS[dk]}: ${a.n} – ${val(a,dk)}, ${b.n} – ${val(b,dk)}.`,wrong:v2=>`Bij ${EKEYS[v2]} zijn ze hetzelfde: allebei ${val(a,v2)}.`})],
      view:()=>({html:`<div class="cards">${stofCard(a,{big:true,props:sup==='full'?ks:null})}${stofCard(b,{big:true,props:sup==='full'?ks:null})}</div>`,cap:cap('Vergelijk de stofeigenschappen.')})}; }
};

/* ============================================================
   2. ZUIVERE STOF OF MENGSEL; HOMOGEEN OF HETEROGEEN
   ============================================================ */
const MIXES=[ // n = naam, g = deeltjes, z = zuiver, het = heterogeen, o = extra opties
 {n:'gedestilleerd water',g:[{sp:'water',n:30,mode:'liquid'}],z:1},
 {n:'alcohol',g:[{sp:'alcohol',n:22,mode:'liquid'}],z:1},
 {n:'zuurstof',g:[{sp:'o2',n:16,mode:'gas'}],z:1,o:{fill:0}},
 {n:'koolstofdioxide',g:[{sp:'co2',n:14,mode:'gas'}],z:1,o:{fill:0}},
 {n:'ijzer',g:[{sp:'ijzer',n:30,mode:'solid'}],z:1,o:{fill:0}},
 {n:'suiker',g:[{sp:'suiker',n:24,mode:'solid'}],z:1,o:{fill:0}},
 {n:'diamant',g:[{sp:'grijs',n:30,mode:'solid'}],z:1,o:{fill:0}},
 {n:'goud (24 karaat)',g:[{sp:'goud',n:30,mode:'solid'}],z:1,o:{fill:0}},
 {n:'zout water',g:[{sp:'water',n:26,mode:'liquid'},{sp:'na',n:4,mode:'liquid'},{sp:'cl',n:4,mode:'liquid'}],z:0,het:0},
 {n:'suikerwater',g:[{sp:'water',n:24,mode:'liquid'},{sp:'suiker',n:6,mode:'liquid'}],z:0,het:0},
 {n:'lucht',g:[{sp:'n2',n:16,mode:'gas'},{sp:'o2',n:5,mode:'gas'},{sp:'co2',n:1,mode:'gas'}],z:0,het:0,o:{fill:0}},
 {n:'alcohol met water',g:[{sp:'water',n:20,mode:'liquid'},{sp:'alcohol',n:8,mode:'liquid'}],z:0,het:0},
 {n:'krijt in water',g:[{sp:'water',n:24,mode:'liquid'},{sp:'krijt',n:4,mode:'cluster'}],z:0,het:1},
 {n:'zand in water',g:[{sp:'water',n:22,mode:'liquid'},{sp:'zand',n:3,mode:'cluster'}],z:0,het:1},
 {n:'olie in water (geschud)',g:[{sp:'water',n:22,mode:'liquid'},{sp:'druppel',n:3,mode:'drop'}],z:0,het:1},
 {n:'thee',g:[{sp:'water',n:26,mode:'liquid'},{sp:'kleur',n:6,mode:'liquid'}],z:0,het:0},
 {n:'melk',g:[{sp:'water',n:22,mode:'liquid'},{sp:'druppel',n:3,mode:'drop'}],z:0,het:1},
 {n:'18-karaats goud',g:[{sp:'goud',n:22,mode:'solid'},{sp:'koper',n:8,mode:'solid'}],z:0,het:0,o:{fill:0,lattice:true},havo:1},
];
const ITEMS_ZM=[ // dagelijks leven
 ['kraanwater',0,'Kraanwater bevat naast water ook opgeloste stoffen (zouten, kalk). Daarom is het een mengsel.'],
 ['gedestilleerd water',1,'Gedestilleerd water bevat alleen watermoleculen.'],
 ['frisdrank',0,'Frisdrank bevat water, suiker, koolzuur, kleur- en smaakstoffen.'],
 ['thee',0,'Thee bestaat uit water met kleur-, geur- en smaakstoffen.'],
 ['keukenzout',1,'Keukenzout is één stof.'],
 ['kristalsuiker',1,'Op het pak staat: ingrediënten: kristalsuiker. Eén stof.'],
 ['lucht',0,'Lucht is een mengsel van vooral stikstof en zuurstof, en een beetje koolstofdioxide.'],
 ['zeewater',0,'Zeewater is water met zout en andere stoffen.'],
 ['melk',0,'Melk bevat water, vet, eiwitten en suikers.'],
 ['brood',0,'Brood bevat meel, water, gist, zout en nog meer.'],
 ['zuurstof',1,'Zuurstof bestaat uit één soort moleculen.'],
 ['bronwater',0,'Op het etiket van bronwater staan opgeloste zouten (calcium, magnesium …).'],
 ['mayonaise',0,'Mayonaise bevat olie, water, eigeel en azijn.'],
 ['ijzer',1,'Een zuiver metaal is één stof.'],
];
GEN.zm=(sup,niv)=>{
  const v=Math.random()<.62?'box':'item';
  if(v==='box'){ const M=pick(MIXES.filter(m=>!m.havo||niv==='havo')); const kinds=new Set(M.g.map(g=>g.sp)).size;
    const steps=[];
    if(sup==='full') steps.push(ch('Hoeveel soorten deeltjes zie je?',['1','2','3'].map(x=>({v:x})),String(kinds),{hint:'Deeltjes met dezelfde kleur en vorm zijn van dezelfde soort.',why:`Er ${kinds===1?'is één soort':`zijn ${kinds} soorten`} deeltjes.`}));
    steps.push(ch('Is dit een zuivere stof of een mengsel?',[{v:'zuivere stof'},{v:'mengsel'}],M.z?'zuivere stof':'mengsel',{hint:'Zuivere stof: één soort deeltjes. Mengsel: twee of meer soorten.',why:M.z?`Er is maar één soort deeltjes: ${M.n} is een zuivere stof.`:`Er zijn meer soorten deeltjes: ${M.n} is een mengsel.`}));
    if(!M.z) steps.push(ch('Is het mengsel homogeen of heterogeen?',[{v:'homogeen',sub:'deeltjes perfect verdeeld'},{v:'heterogeen',sub:'deeltjes niet perfect verdeeld'}],M.het?'heterogeen':'homogeen',{wide:1,hint:'Zijn de deeltjes overal gelijk verdeeld (homogeen), of zitten ze in klontjes of druppels bij elkaar (heterogeen)?',why:M.het?'De deeltjes zitten in klontjes of druppels bij elkaar: heterogeen. Zo’n mengsel is makkelijker te scheiden.':'De deeltjes zijn perfect verdeeld: homogeen. Zo’n mengsel is moeilijker te scheiden.'}));
    return {key:'box'+M.n,label:`Deeltjes: ${M.n}`,prompt:`<div class="ask">Bekijk de deeltjes rechts.</div><div class="big">Zuivere stof of mengsel?</div>`,steps,
      view:Q=>Object.assign(vBox(M.g,Object.assign({fill:.85,s:10,dense:.2},M.o||{})),{cap:Q.done?cap(`Dit is ${M.n}.`):cap('Zo ziet het eruit als je heel erg ver inzoomt.')})}; }
  const [n,z,why]=pick(ITEMS_ZM);
  const steps=[ch(`Is ${n} een zuivere stof of een mengsel?`,[{v:'zuivere stof'},{v:'mengsel'}],z?'zuivere stof':'mengsel',{hint:'Een zuivere stof bestaat uit één soort moleculen. Een mengsel uit twee of meer soorten.',why})];
  const M=MIXES.find(m=>m.n===n||(n==='kristalsuiker'&&m.n==='suiker')||(n==='zeewater'&&m.n==='zout water')||(n==='kraanwater'&&m.n==='zout water'));
  return {key:'it'+n,label:`${n}: ${z?'zuivere stof':'mengsel'}`,prompt:`<div class="ask">Zuivere stof of mengsel?</div><div class="big">${esc(n)}</div>`,steps,
    view:Q=>Q.done&&M?Object.assign(vBox(M.g,Object.assign({fill:.85,s:10,dense:.2},M.o||{})),{cap:cap(`Ingezoomd: ${z?'één soort deeltjes':'meer soorten deeltjes'}.`)}):{html:`<div class="bigq">?</div>`,cap:cap('Denk aan wat er allemaal in zit. Staat er een lijst met ingrediënten op het etiket?')}};
};

/* ============================================================
   3. SOORTEN MENGSELS
   ============================================================ */
const MGT={ // naam: [verdeelde stof, in, helder?]
 oplossing:{d:'Een stof is opgelost in een vloeistof. Het mengsel is helder: je kunt erdoorheen kijken.'},
 suspensie:{d:'Een vaste stof is fijn verdeeld in een vloeistof, maar niet opgelost. Het mengsel is troebel.'},
 emulsie:{d:'Een vloeistof is in kleine druppeltjes verdeeld in een andere vloeistof. Het mengsel is troebel.'},
 rook:{d:'Een vaste stof is fijn verdeeld in een gas.'},
 nevel:{d:'Een vloeistof is in kleine druppeltjes verdeeld in een gas.'},
 schuim:{d:'Een gas is verdeeld in een vloeistof of een vaste stof.'},
};
const MG_DESC=[
 ['vaste stof in een vloeistof, troebel','suspensie'],['vloeistof in een vloeistof, helder','oplossing'],['vaste stof in een vloeistof, helder','oplossing'],
 ['vloeistof in een vloeistof, troebel','emulsie'],['vaste stof in een gas','rook'],['vloeistof in een gas','nevel'],['gas in een vloeistof','schuim'],['gas in een vaste stof','schuim'],
];
const MG_EX=[ // voorbeeld, soort, uiterlijk, zoomdeeltjes
 ['thee (zonder blaadjes)','oplossing','thee',[{sp:'water',n:24,mode:'liquid'},{sp:'kleur',n:6,mode:'liquid'}]],
 ['limonade','oplossing','limonade',[{sp:'water',n:24,mode:'liquid'},{sp:'suiker',n:4,mode:'liquid'},{sp:'kleur',n:3,mode:'liquid'}]],
 ['zout water','oplossing','zoutwater',[{sp:'water',n:24,mode:'liquid'},{sp:'na',n:4,mode:'liquid'},{sp:'cl',n:4,mode:'liquid'}]],
 ['suikerwater','oplossing','suiker',[{sp:'water',n:24,mode:'liquid'},{sp:'suiker',n:5,mode:'liquid'}]],
 ['krijt in water','suspensie','krijt',[{sp:'water',n:22,mode:'liquid'},{sp:'krijt',n:3,mode:'cluster'}]],
 ['modderwater','suspensie','modder',[{sp:'water',n:22,mode:'liquid'},{sp:'zand',n:3,mode:'cluster'}]],
 ['muurverf','suspensie','verf',[{sp:'water',n:22,mode:'liquid'},{sp:'krijt',n:3,mode:'cluster'}]],
 ['melk','emulsie','melk',[{sp:'water',n:22,mode:'liquid'},{sp:'druppel',n:3,mode:'drop'}]],
 ['mayonaise','emulsie','emulsie',[{sp:'water',n:16,mode:'liquid'},{sp:'druppel',n:4,mode:'drop'}]],
 ['handcrème','emulsie','emulsie',[{sp:'water',n:18,mode:'liquid'},{sp:'druppel',n:3,mode:'drop'}]],
 ['rook van een kampvuur','rook','rook',[{sp:'n2',n:10,mode:'gas'},{sp:'roet',n:3,mode:'gas'}]],
 ['mist','nevel','nevel',[{sp:'n2',n:10,mode:'gas'},{sp:'druppel',n:2,mode:'gas'}]],
 ['spray uit een plantenspuit','nevel','nevel',[{sp:'n2',n:10,mode:'gas'},{sp:'druppel',n:2,mode:'gas'}]],
 ['slagroom','schuim','schuim',[{sp:'water',n:14,mode:'liquid'},{sp:'bel',n:4,mode:'drop'}]],
 ['scheerschuim','schuim','schuim',[{sp:'water',n:14,mode:'liquid'},{sp:'bel',n:4,mode:'drop'}]],
 ['piepschuim','schuim','schuim',[{sp:'grijs',n:14,mode:'liquid'},{sp:'bel',n:4,mode:'drop'}]],
];
const MGOPTS=['oplossing','suspensie','emulsie','rook','nevel','schuim'];
const HOMHET={oplossing:'homogeen',suspensie:'heterogeen',emulsie:'heterogeen',rook:'heterogeen',nevel:'heterogeen',schuim:'heterogeen'};
const OPL=[ // [oplossing, oplosmiddel, opgeloste stoffen]
 ['limonade','water',['suiker','kleurstof','smaakstof']],['thee','water',['kleurstof','geurstof','smaakstof']],['zout water','water',['zout']],
 ['jodiumtinctuur (jood opgelost in alcohol)','alcohol',['jood']],['terpentine met opgeloste verf (kwast schoonmaken)','terpentine',['verf']],['wasbenzine met opgelost vet (vlek verwijderen)','wasbenzine',['vet']],['suikerwater','water',['suiker']],['frisdrank','water',['suiker','koolzuur','kleurstof']],
];
GEN.mg=(sup,niv)=>{
  const v=pick(['desc','ex','ex','pred','opl','emu']);
  const mgOpts=MGOPTS.map(x=>({v:x}));
  if(v==='desc'){ const [d,r]=pick(MG_DESC); const ex=MG_EX.filter(e=>e[1]===r);
    return {key:'d'+d,label:`${d} → ${r}`,prompt:`<div class="ask">Hoe heet dit soort mengsel?</div><div class="big" style="font-size:1.5rem">${esc(d)}</div>`,
      steps:[ch('Kies de naam',mgOpts,r,{hint:'Kijk eerst wat er verdeeld is (vaste stof, vloeistof of gas) en waarin. Bij een vloeistof in een vloeistof: helder of troebel?',why:MGT[r].d,wrong:v2=>`Dat is een ${v2}: ${MGT[v2].d.toLowerCase()}`})],
      view:Q=>{ const e=Q.done?pick(ex):null; return e?vBeaker(LOOK[e[2]],e[3],cap(`Voorbeeld: ${e[0]}.`)):{html:`<div class="tablewrap">${mgTable(null)}</div>`,cap:cap('Gebruik de tabel.')}; }}; }
  if(v==='ex'){ const e=pick(MG_EX); const steps=[ch(`Wat voor mengsel is ${e[0]}?`,mgOpts,e[1],{hint:'Bekijk het bekerglas en de deeltjes. Wat is waarin verdeeld? Helder of troebel?',why:MGT[e[1]].d,wrong:v2=>`Een ${v2} is: ${MGT[v2].d.toLowerCase()} Past dat bij ${e[0]}?`})];
    if(niv==='havo'||sup!=='full') steps.push(ch('Is dit mengsel homogeen of heterogeen?',[{v:'homogeen'},{v:'heterogeen'}],HOMHET[e[1]],{hint:'Homogeen: deeltjes perfect verdeeld (helder). Heterogeen: klontjes of druppeltjes.',why:HOMHET[e[1]]==='homogeen'?'In een oplossing zijn de deeltjes perfect verdeeld.':'De verdeelde stof zit in klontjes, druppels of belletjes: niet perfect verdeeld.'}));
    return {key:'e'+e[0],label:`${e[0]} → ${e[1]}`,prompt:`<div class="ask">Wat voor mengsel is dit?</div><div class="big">${esc(e[0])}</div>`,steps,view:()=>vBeaker(LOOK[e[2]],e[3],cap(e[0]),{fill:e[3][0].mode==='gas'?0:.96})}; }
  if(v==='pred'){ const sc=pick([
      {n:'krijt in water',look:'krijt',after:'bezonken',r:'Er komt een laag krijt op de bodem; het water erboven wordt helder.',z:[{sp:'water',n:22,mode:'liquid'},{sp:'krijt',n:3,mode:'cluster'}],why:'Een suspensie bezinkt: de vaste deeltjes zakken langzaam naar beneden. Daarom moet je verf eerst roeren.'},
      {n:'modderwater',look:'modder',after:'bezonken',r:'Er komt een laag krijt op de bodem; het water erboven wordt helder.',z:[{sp:'water',n:22,mode:'liquid'},{sp:'zand',n:3,mode:'cluster'}],why:'Een suspensie bezinkt: het zand en de modder zakken naar de bodem.'},
      {n:'olie en water, net geschud',look:'emulsie',after:'ontmengd',r:'Er komt een laag olie bovenop het water.',z:[{sp:'water',n:20,mode:'liquid'},{sp:'druppel',n:3,mode:'drop'}],why:'Zonder emulgator ontmengt een emulsie: de oliedruppeltjes komen bij elkaar en drijven boven.'},
      {n:'zout water',look:'zoutwater',after:'zoutwater',r:'Er gebeurt niets: het blijft helder.',z:[{sp:'water',n:24,mode:'liquid'},{sp:'na',n:4,mode:'liquid'},{sp:'cl',n:4,mode:'liquid'}],why:'In een oplossing is de stof echt opgelost. Die zakt niet uit en ontmengt niet.'},
    ]);
    const opts=['Er komt een laag krijt op de bodem; het water erboven wordt helder.','Er komt een laag olie bovenop het water.','Er gebeurt niets: het blijft helder.'].map(x=>({v:x,h:esc(x.replace('krijt',sc.n==='modderwater'?'modder':'krijt'))}));
    return {key:'p'+sc.n,label:`Laten staan: ${sc.n}`,prompt:`<div class="ask">Voorspel: je laat dit mengsel een uur staan.</div><div class="big">${esc(sc.n)}</div><div class="kind">wat zie je daarna?</div>`,
      steps:[ch('Wat voorspel jij?',opts,sc.r,{predict:1,wide:1,why:sc.why}),
        ch('Hoe heet dit mengsel?',mgOpts,sc.look==='emulsie'?'emulsie':sc.look==='zoutwater'?'oplossing':'suspensie',{hint:'Troebel met vaste deeltjes, troebel met druppels, of helder?',why:''})],
      view:Q=>{ const tested=Q.st.tested; if(!tested) return vBeaker(LOOK[sc.look],sc.z,cap('Net geroerd of geschud.'));
        const z=sc.z.map(g=>Object.assign({},g)); return {html:`<div class="duo"><div class="bk" id="bkA"></div><div class="zoomwrap"><canvas class="zoom" role="img" aria-label="Ingezoomd: de deeltjes" aria-describedby="caption"></canvas><span>ingezoomd</span></div></div>`,cap:cap('Een uur later …'),
          after:el=>{ const b=new PBox(el.querySelector('.zoom'),{fill:.96,s:6.5,border:false,groups:z,settle:sc.after==='zoutwater'?0:.6}); const bk=el.querySelector('#bkA'); const L0=LOOK[sc.look], L1=LOOK[sc.after];
            animate(bk,1800,t=>beakerSVG(t<.5?L0:Object.assign({},L1,sc.after==='bezonken'?{sediment:sc.n==='modderwater'?'#7a5a32':'#d8d2c2'}:{}))); }}; }}; }
  if(v==='opl'){ const [n,om,os]=pick(OPL); const askOm=Math.random()<.5; const pool=shuffle(['water','alcohol','suiker','zout','kleurstof','smaakstof','jood','geurstof','koolzuur','olie']);
    if(askOm){ const opts=shuffle([om,...pool.filter(x=>x!==om&&!os.includes(x)).slice(0,1),...os.slice(0,2)]).slice(0,4); if(!opts.includes(om)) opts[0]=om;
      return {key:'om'+n,label:`Oplosmiddel in ${n}`,prompt:`<div class="ask">Wat is het oplosmiddel in</div><div class="big">${esc(n)}</div>`,steps:[ch('Kies het oplosmiddel',shuffle(opts).map(x=>({v:x})),om,{hint:'Het oplosmiddel is de vloeistof waarin de andere stoffen zijn opgelost. Vaak (maar niet altijd) is dat water.',why:`${om} is de vloeistof; daarin zijn ${os.join(', ')} opgelost.`})],
        view:()=>vBeaker(LOOK[n.startsWith('thee')?'thee':n.startsWith('zout')?'zoutwater':n.startsWith('jodium')?'thee':'limonade'],[{sp:om==='water'?'water':'alcohol',n:22,mode:'liquid'},{sp:'kleur',n:5,mode:'liquid'}],cap('Oplosmiddel + opgeloste stof = oplossing.'))}; }
    const r=pick(os), opts=shuffle([r,...shuffle(['water','alcohol','zand','olie'].filter(x=>x!==om)).slice(0,2),om]).slice(0,4); if(!opts.includes(r)) opts[0]=r;
    return {key:'os'+n,label:`Opgeloste stof in ${n}`,prompt:`<div class="ask">Noem een opgeloste stof in</div><div class="big">${esc(n)}</div>`,steps:[ch('Kies een opgeloste stof',shuffle(opts).map(x=>({v:x})),os,{hint:'De opgeloste stof zit in het oplosmiddel. Het oplosmiddel zelf is het dus niet.',why:`Opgeloste stoffen in ${n}: ${os.join(', ')}. Het oplosmiddel is ${om}.`,wrong:x=>x===om?`${om} is het oplosmiddel, niet de opgeloste stof.`:`${x} zit niet opgelost in ${n}.`})],
      view:()=>vBeaker(LOOK[n.startsWith('thee')?'thee':n.startsWith('zout')?'zoutwater':'limonade'],[{sp:'water',n:22,mode:'liquid'},{sp:'kleur',n:5,mode:'liquid'}],cap('Oplosmiddel + opgeloste stof = oplossing.'))}; }
  // emulgator
  const sc=pick([['mayonaise','eigeel'],['melk','eiwitten'],['handcrème','een emulgator (bijv. lecithine)']]);
  const opts=sc[0]==='mayonaise'?['eigeel','azijn','zout','olie']:sc[0]==='melk'?['eiwitten','water','suiker','kalk']:['een emulgator (bijv. lecithine)','water','parfum','kleurstof'];
  return {key:'em'+sc[0],label:`Emulgator in ${sc[0]}`,prompt:`<div class="ask">${esc(sc[0])} is een emulsie die niet ontmengt.</div><div class="big">Welke stof zorgt daarvoor?</div>`,
    steps:[ch('Welke stof is de emulgator?',shuffle(opts).map(x=>({v:x})),sc[1],{hint:'Een emulgator zorgt ervoor dat de vloeistoffen in een emulsie gemengd blijven.',why:`In ${sc[0]} is ${sc[1]} de emulgator. Daardoor ontmengt ${sc[0]} niet.`}),
      ch('Wat gebeurt er met een emulsie zonder emulgator?',[{v:'Hij ontmengt: er komen twee lagen.'},{v:'Hij wordt helder.'},{v:'Hij gaat koken.'}],'Hij ontmengt: er komen twee lagen.',{wide:1,why:'Zonder emulgator komen de druppeltjes weer bij elkaar: olie boven, water onder.'})],
    view:()=>vBeaker(LOOK.emulsie,[{sp:'water',n:18,mode:'liquid'},{sp:'druppel',n:3,mode:'drop'}],cap('Druppeltjes van de ene vloeistof in de andere.'))};
};
function mgTable(hi){ return `<table class="mgtab"><thead><tr><th>mengsel</th><th>naam</th></tr></thead><tbody>${MG_DESC.map(([d,r])=>`<tr class="${hi===r?'hi':''}"><td>${esc(d)}</td><td><b>${r}</b></td></tr>`).join('')}</tbody></table>`; }

/* ============================================================
   4. SCHEIDINGSMETHODEN
   ============================================================ */
const METH={
 filtreren:{op:'deeltjesgrootte',d:'De grote deeltjes (vaste stof) blijven in het filter achter, de kleine deeltjes (vloeistof) gaan erdoorheen. Alleen voor suspensies: opgeloste stoffen gaan door het filter.'},
 bezinken:{op:'dichtheid',d:'Door te wachten zakken de deeltjes met de grootste dichtheid naar de bodem. Daarna kun je de heldere vloeistof afschenken.'},
 centrifugeren:{op:'dichtheid',d:'Net als bezinken, maar sneller: door snel rond te draaien worden de zware deeltjes naar de bodem van de buis geslingerd. Werkt bij suspensies en emulsies.'},
 extraheren:{op:'oplosbaarheid',d:'Je voegt een oplosmiddel (extractiemiddel) toe. De stoffen die oplossen, gaan mee met het oplosmiddel; de rest blijft achter. Meestal volgt daarna filtreren.'},
 adsorberen:{op:'aanhechtingsvermogen',d:'Een stof blijft plakken aan een adsorptiemiddel, zoals actieve kool. Zo haal je bijvoorbeeld kleur- en geurstoffen uit water.'},
 indampen:{op:'kookpunt',d:'Door verwarmen verdampt het oplosmiddel. De opgeloste stof blijft over. Het oplosmiddel ben je kwijt.'},
 destilleren:{op:'kookpunt',d:'Je vangt de gecondenseerde damp op (destillaat). Die kan meer van de makkelijk verdampende stof bevatten dan het beginmengsel. Wat achterblijft in de kolf is het residu.'},
};
const OPS=['deeltjesgrootte','dichtheid','oplosbaarheid','aanhechtingsvermogen','kookpunt'];
const SCEN=[
 {m:'zand en water',w:'Je wilt het zand eruit halen.',r:['filtreren','bezinken'],app:'filtreren',why:'Zand lost niet op: het blijft in het filter achter. Wachten (bezinken) en afschenken kan ook.'},
 {m:'zout water',w:'Je wilt het zout overhouden.',r:['indampen'],app:'indampen',why:'Het water verdampt, het zout blijft over.'},
 {m:'zout water',w:'Je wilt er drinkwater van maken.',r:['destilleren'],app:'destilleren',why:'Bij indampen verdwijnt het water. Bij destilleren vang je het water op als destillaat.'},
 {m:'alcohol en water',w:'Je wilt beide stoffen apart houden.',r:['destilleren'],app:'destilleren',why:'In dit voorbeeld bevat het eerste destillaat relatief meer alcohol dan het beginmengsel. Ook water kan mee verdampen.'},
 {m:'theeblaadjes',w:'Je wilt de kleur-, geur- en smaakstoffen eruit halen.',r:['extraheren'],app:'extraheren',why:'Met heet water (extractiemiddel) los je de stoffen uit de blaadjes op.'},
 {m:'suikerbieten',w:'Je wilt de suiker eruit halen.',r:['extraheren'],app:'extraheren',why:'De suiker lost op in heet water; de rest van de biet niet.'},
 {m:'water met een vieze kleur en geur',w:'Je wilt de kleur- en geurstoffen eruit halen.',r:['adsorberen'],app:'adsorberen',why:'De kleur- en geurstoffen blijven plakken aan actieve kool.'},
 {m:'bloed',w:'Je wilt snel de bloedcellen scheiden van het bloedplasma.',r:['centrifugeren'],app:'centrifugeren',why:'In een centrifuge worden de zware bloedcellen snel naar de bodem van de buis geslingerd.'},
 {m:'koffie met koffiedik',w:'Je wilt het koffiedik eruit halen.',r:['filtreren'],app:'filtreren',why:'Het koffiedik blijft in het koffiefilter achter (residu); de koffie gaat erdoor (filtraat).'},
 {m:'modderwater',w:'Je hebt geen filter. Je wilt toch helder water.',r:['bezinken'],app:'bezinken',why:'Laat het staan: de modder zakt naar de bodem. Daarna schenk je het heldere water af.'},
 {m:'zeewater in zoutpannen',w:'Je wilt zeezout winnen met de zon.',r:['indampen'],app:'indampen',why:'De zon laat het water verdampen; het zout blijft achter.'},
 {m:'melk',w:'Je wilt snel de room (vet) scheiden van de rest.',r:['centrifugeren'],app:'centrifugeren',why:'Melk is een emulsie. In een centrifuge scheiden room en ondermelk snel.'},
];
const LABELSETS={
 filtreren:{opts:['filter','residu','filtraat','trechter'],right:['filter','residu','filtraat','trechter'],svg:n=>APP.filtreren({t:.6,nums:n})},
 destilleren:{opts:['thermometer','koelwater','destillaat','residu','verwarming'],right:['thermometer','koelwater','destillaat','residu','verwarming'],svg:n=>APP.destilleren({t:.5,nums:n})},
 bezinken:{opts:['helder','neerslag'],right:['helder','neerslag'],svg:n=>APP.bezinken({t:1,nums:n})},
};
const BP=[['water',100],['alcohol',78],['aceton',56],['azijnzuur',118],['olie',300]];
GEN.sch=(sup,niv,force,allow)=>{
  const v=force||pick(['kies','kies','kies','label','pred','dest','twee']);
  const mOpts=Object.keys(METH).map(x=>({v:x}));
  if(v==='kies'){ const S=pick(SCEN.filter(x=>!allow||allow.includes(x.app))); const r0=S.r[0];
    return {key:'k'+S.m+S.w,label:`${S.m}: ${S.r.join(' of ')}`,prompt:`<div class="ask">${esc(S.w)}</div><div class="big">${esc(S.m)}</div><div class="kind">welke scheidingsmethode?</div>`,
      steps:[ch('Welke scheidingsmethode kies je?',mOpts,S.r,{hint:'Denk na: is de stof opgelost of niet? Wil je de vloeistof houden? Wil je iets eruit oplossen of laten plakken?',why:S.why,wrong:x=>`${x}: ${METH[x].d}`}),
        ch(`${cap1(r0)} berust op verschil in …`,OPS.map(x=>({v:x})),METH[r0].op,{hint:'Waarin verschillen de stoffen die je scheidt?',why:METH[r0].d})],
      view:Q=>{ const app=S.app; if(!Q.done) return {html:`<div class="methgrid">${Object.keys(METH).map(k=>`<figure><div class="mini">${APP[k]({t:0})}</div><figcaption>${k}</figcaption></figure>`).join('')}</div>`,cap:cap('Zeven scheidingsmethoden.')};
        return {html:`<div class="svgwrap" id="appv"></div>`,cap:cap(`${cap1(app)}: ${METH[app].d}`),after:el=>animate(el.querySelector('#appv'),2400,t=>APP[app]({t,labels:true}))}; }}; }
  if(v==='label'){ const k=pick(Object.keys(LABELSETS).filter(x=>!allow||allow.includes(x))), L=LABELSETS[k], ord=shuffle(L.right.map((_,i)=>i)), nums=L.right.map((_,i)=>ord.indexOf(i)+1);
    return {key:'l'+k,label:`Onderdelen bij ${k}`,prompt:`<div class="ask">Benoem de onderdelen bij</div><div class="big">${k}</div>`,
      steps:[rw('Welk woord hoort bij welk nummer?',ord.map((ri0,j)=>({l:`<span class="ntag2">${j+1}</span>`,right:L.right[ri0]})),L.opts,{hint:k==='filtreren'?'Wat in het filter achterblijft heet residu. Wat erdoorheen gaat heet filtraat.':k==='destilleren'?'Het destillaat vang je op na de koeler. Het residu blijft in de kolf.':'De vaste stof die naar beneden zakt heet neerslag.',why:METH[k].d})],
      view:Q=>vSVG(Q.done?APP[k]({t:.6,labels:true}):L.svg(nums),cap(Q.done?k:'Kijk naar de nummers.'))}; }
  if(v==='pred'){ const sc=pick([
      {m:'suikerwater',q:'Wat zit er in het filtraat?',o:['water én suiker','alleen water','alleen suiker'],r:'water én suiker',why:'Suiker is opgelost. Opgeloste deeltjes zijn zo klein dat ze door het filter gaan. Filtreren werkt alleen bij suspensies.',liq:'#cfe6f7',res:'none'},
      {m:'krijt in water',q:'Wat blijft er in het filter achter?',o:['krijt','water','niets'],r:'krijt',why:'Krijt lost niet op: de klontjes zijn te groot voor de gaatjes in het filter. Het krijt is het residu.',liq:'#e8e4da',res:'#f2f0ea'},
      {m:'thee met blaadjes',q:'Welke kleur heeft het filtraat?',o:['bruin (de kleurstof gaat mee)','kleurloos (de kleurstof blijft in het filter)'],r:'bruin (de kleurstof gaat mee)',why:'De kleurstof is opgelost en gaat door het filter. Alleen de blaadjes blijven achter.',liq:'#b9631f',res:'#3f8a3a',filt:'#b9631f'},
      {m:'zout water',q:'Wat zit er in het filtraat?',o:['water én zout','alleen water','alleen zout'],r:'water én zout',why:'Zout is opgelost en gaat door het filter. Om het zout eruit te halen moet je indampen.',liq:'#bfe0f5',res:'none'},
    ]);
    return {key:'pf'+sc.m,label:`Filtreren van ${sc.m}`,prompt:`<div class="ask">Voorspel: je filtreert</div><div class="big">${esc(sc.m)}</div><div class="kind">${esc(sc.q)}</div>`,
      steps:[ch('Wat voorspel jij?',sc.o.map(x=>({v:x})),sc.r,{predict:1,wide:1,why:sc.why}),
        ch('Filtreren berust op verschil in …',OPS.map(x=>({v:x})),'deeltjesgrootte',{hint:'Een filter heeft gaatjes.',why:METH.filtreren.d})],
      view:Q=>{ const o={liq:sc.liq,filt:sc.filt||sc.liq,res:sc.res==='none'?'rgba(0,0,0,0)':sc.res,labels:true}; if(!Q.st.tested) return vSVG(APP.filtreren(Object.assign({},o,{t:0})),cap('Klaar om te filtreren.'));
        return {html:`<div class="svgwrap" id="appv"></div>`,cap:cap(sc.why),after:el=>animate(el.querySelector('#appv'),2600,t=>APP.filtreren(Object.assign({},o,{t}))) }; }}; }
  if(v==='dest'){ let a,b; do{ [a,b]=sample(BP.slice(0,4),2); } while(Math.abs(a[1]-b[1])<15); if(a[1]>b[1]) [a,b]=[b,a];
    const tbl=`<table class="ctab"><thead><tr><th>stof</th><th>kookpunt (°C)</th></tr></thead><tbody>${BP.map(([n,t])=>`<tr><td>${n}</td><td class="num2">${t}</td></tr>`).join('')}</tbody></table>`;
    return {key:'d'+a[0]+b[0],label:`Destilleren ${a[0]} en ${b[0]}`,prompt:`<div class="ask">Je wilt een mengsel van ${a[0]} en ${b[0]} scheiden en beide stoffen houden.</div><div class="big">${a[0]} + ${b[0]}</div>`,table:{t:'Tabel: kookpunten',h:tbl},
      steps:[ch('Welke scheidingsmethode gebruik je?',mOpts,'destilleren',{hint:'Je wilt beide vloeistoffen houden. Ze hebben een verschillend kookpunt.',why:METH.destilleren.d}),
        ch('Welke stof wordt het destillaat?',[{v:a[0]},{v:b[0]}],a[0],{hint:'In dit model kijken we naar de stof met het laagste kookpunt. In een echt mengsel kan de andere stof ook mee verdampen.',why:`${a[0]} kookt bij ${a[1]} °C, eerder dan ${b[0]} (${b[1]} °C).`}),
        nf('Op welke temperatuur stel je de verwarming in?',[{id:'T',unit:'°C',want:(a[1]+b[1])/2,ok:x=>x>a[1]&&x<b[1],show:`${Math.round((a[1]+b[1])/2)}`,aria:'temperatuur',msg:x=>x<=a[1]?`${nl(x)} °C is niet hoger dan het kookpunt van zuiver ${a[0]}.`:`${nl(x)} °C is niet lager dan het kookpunt van zuiver ${b[0]}.`}],{hint:`Boven het kookpunt van ${a[0]}, maar onder dat van ${b[0]}.`,why:`In dit model kies je een temperatuur tussen de kookpunten van de twee zuivere stoffen. Het mengsel kan bij een andere temperatuur koken en beide stoffen kunnen verdampen.`})],
      view:Q=>{ const T=Q.si>=3||Q.done?Math.round((a[1]+b[1])/2):null; return {html:`<div class="svgwrap" id="appv"></div>`,cap:cap(T?`Vereenvoudigd model: ${T} °C ligt tussen de kookpunten van de zuivere stoffen.`:'Destilleren'),after:el=>{ if(T) animate(el.querySelector('#appv'),2600,t=>APP.destilleren({t,temp:T,labels:true})); else el.querySelector('#appv').innerHTML=APP.destilleren({t:0,labels:true}); }}; }}; }
  // twee stappen: zand + zout + water
  const sc=pick([{m:'zand, zout en water',a:'zand',b:'zout'},{m:'krijt, suiker en water',a:'krijt',b:'suiker'}]);
  return {key:'tw'+sc.m,label:`${sc.m} scheiden`,prompt:`<div class="ask">Je hebt een mengsel van</div><div class="big">${sc.m}</div><div class="kind">je wilt het ${sc.b} overhouden</div>`,
    steps:[ch('Wat doe je eerst?',mOpts,['filtreren','bezinken'],{hint:`${cap1(sc.a)} lost niet op, ${sc.b} wel.`,why:`Het ${sc.a} blijft in het filter achter (residu).`}),
      ch('Wat zit er in het filtraat?',[{v:`${sc.b} opgelost in water`},{v:`alleen water`},{v:`${sc.a} en water`}],`${sc.b} opgelost in water`,{wide:1,why:`${cap1(sc.b)} is opgelost en gaat door het filter.`}),
      ch(`Hoe krijg je het ${sc.b} uit het filtraat?`,mOpts,'indampen',{hint:'Je wilt de opgeloste stof overhouden; het water mag weg.',why:`Het water verdampt, het ${sc.b} blijft over.`})],
    view:Q=>{ if(Q.si<1) return vBeaker(LOOK.krijt,[{sp:'water',n:20,mode:'liquid'},{sp:sc.a==='zand'?'zand':'krijt',n:2,mode:'cluster'},{sp:sc.b==='zout'?'na':'suiker',n:sc.b==='zout'?3:6,mode:'liquid'},...(sc.b==='zout'?[{sp:'cl',n:3,mode:'liquid'}]:[])],cap('Het mengsel.'));
      const app=Q.si<3&&!Q.done?'filtreren':'indampen'; return {html:`<div class="svgwrap" id="appv"></div>`,cap:cap(app==='filtreren'?`${cap1(sc.a)} = residu, ${sc.b}-oplossing = filtraat.`:`Indampen: ${sc.b} blijft over.`),after:el=>animate(el.querySelector('#appv'),2400,t=>APP[app]({t,labels:true,liq:'#e8e4da',filt:'#cfe6f7',res:'#d8b46a'}))}; }};
};
const cap1=s=>s.charAt(0).toUpperCase()+s.slice(1);
