/* Broeikaseffect op havo/vwo: CO₂ per joule, de koolstofkringloop en brandstoffen vergelijken.
   Geen DOM. Getest met: node --test bronnen/tests/broeikaseffect-hv.test.mjs
   Bron: syllabi scheikunde havo (T2) en vwo (T5) 2027: C/H-verhouding, CO₂ per joule, emissies, koolstofkringloop.
   Verbrandingswarmte: Binas tabel 56 (water als vloeistof). Molaire massa CO₂ 44,01 g/mol (Binas tabel 99). */
const nl=(x,d=0)=>x.toFixed(d).replace('.',',');
export const sig=x=>{const d=Math.max(0,2-Math.floor(Math.log10(Math.abs(x))+1e-9));return nl(x,d);};
export const MCO2=44.01;
/* e = verbrandingswarmte in MJ per mol */
export const BRANDSTOF=[
  {id:'h2',naam:'waterstof',f:'H₂',c:0,h:2,e:.286,kleur:'#dbe7f5'},
  {id:'methaan',naam:'aardgas (methaan)',kort:'methaan',f:'CH₄',c:1,h:4,e:.890,kleur:'#8fb8e8'},
  {id:'propaan',naam:'propaan',f:'C₃H₈',c:3,h:8,e:2.22,kleur:'#7ba7c9'},
  {id:'octaan',naam:'benzine (octaan)',kort:'octaan',f:'C₈H₁₈',c:8,h:18,e:5.47,kleur:'#e8b04a'},
  {id:'ethanol',naam:'ethanol',f:'C₂H₆O',c:2,h:6,e:1.367,kleur:'#9ac59a',bio:true},
  {id:'kool',naam:'steenkool (koolstof)',kort:'koolstof',f:'C',c:1,h:0,e:.3935,kleur:'#6b6b6b'},
];
export const brandstof=id=>BRANDSTOF.find(b=>b.id===id);
export const perMJ=b=>b.c*MCO2/b.e;          // gram CO₂ per MJ warmte
export const kortNaam=b=>b.kort||b.naam;

/* De pijlen van de kringloop. kort: jaren tot tientallen jaren; lang: miljoenen jaren. */
export const PROCES=[
  {id:'foto',naam:'fotosynthese',van:'lucht',naar:'planten',kort:true,uitleg:'Planten nemen CO₂ op en maken er glucose van.'},
  {id:'adem',naam:'verbranding in cellen (ademhaling) en rotting',van:'planten',naar:'lucht',kort:true,uitleg:'Planten, dieren en bacteriën breken glucose af. Er komt CO₂ vrij.'},
  {id:'bio',naam:'verbranden van biobrandstof',van:'planten',naar:'lucht',kort:true,uitleg:'De CO₂ is kort geleden door de plant opgenomen.'},
  {id:'zee',naam:'oplossen in zeewater',van:'lucht',naar:'zee',kort:true,uitleg:'Een deel van de CO₂ lost op in zee. Het water wordt daardoor iets zuurder.'},
  {id:'fossiel',naam:'vorming van fossiele brandstof',van:'planten',naar:'bodem',kort:false,uitleg:'Resten van planten en plankton worden in miljoenen jaren steenkool, aardolie of aardgas.'},
  {id:'stook',naam:'verbranden van fossiele brandstof',van:'bodem',naar:'lucht',kort:true,uitleg:'Koolstof die miljoenen jaren in de bodem zat, komt in korte tijd in de lucht.'},
];
export const proces=id=>PROCES.find(p=>p.id===id);
const PLEK={lucht:'de lucht',planten:'planten en dieren',zee:'de zee',bodem:'de bodem'};

/* ---------- vragen ---------- */
let RNG=Math.random;export const zetRandom=f=>{RNG=f;};
const kies=a=>a[Math.floor(RNG()*a.length)],hussel=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const j=Math.floor(RNG()*(i+1));[b[i],b[j]]=[b[j],b[i]];}return b;};
const keuze=(titel,goed,afl,{hint='',fb={},kern=false,na=null}={})=>{const o=hussel([...new Set([goed,...afl.filter(x=>x!==goed)])].slice(0,4));return {titel,type:'keuze',opties:o,goed:o.indexOf(goed),fb:Object.fromEntries(o.map((x,i)=>[i,fb[x]]).filter(([,v])=>v)),hint,kern,na};};
const Groot=s=>s[0].toUpperCase()+s.slice(1);
export const LEVELS=[
  {id:8,title:'CO₂ per joule',ex:'aardgas 49 g · benzine 64 g per MJ',desc:'Vergelijk brandstoffen met de C/H-verhouding en reken uit hoeveel CO₂ er per MJ ontstaat.'},
  {id:9,title:'De koolstofkringloop',ex:'lucht → plant → lucht',desc:'Volg de koolstof en leg het verschil uit tussen biobrandstof en fossiele brandstof.'},
  {id:10,title:'Brandstoffen vergelijken',ex:'CO₂ · NOₓ · SO₂',desc:'Beoordeel een brandstof: wat komt er vrij, en waar komt de brandstof vandaan?'},
];
function l8(){
  const v=kies(['paar','paar','reken','reken','waarom','verhouding']);
  if(v==='waarom')return {tag:'C/H-verhouding',ask:'Bij dezelfde hoeveelheid warmte geeft aardgas minder CO₂ dan steenkool.',big:'Hoe komt dat?',beeld:{modus:'staaf',merk:['methaan','kool'],waarde:false},
    stappen:[keuze('Wat ontstaat er uit de H-atomen van een brandstof?','water',['koolstofdioxide','waterstofgas'],{hint:'H-atomen binden bij een verbranding aan O-atomen.'}),
      keuze('Kies de uitleg.','In aardgas zitten veel H-atomen. Die geven ook warmte, maar geen CO₂.',['Aardgas bevat geen koolstof.','Aardgas verbrandt zonder zuurstof.','Aardgas is een gas en steenkool een vaste stof.'],{kern:true,hint:'Kijk naar de formules: CH₄ en C.',na:{waarde:true}})]};
  if(v==='verhouding'){const b=kies(['methaan','propaan','octaan'].map(brandstof)),r=b.h/b.c,fm=x=>nl(x,2).replace(/,?0+$/,'');
    return {tag:'C/H-verhouding',ask:`De formule van ${kortNaam(b)} is ${b.f}.`,big:'Hoeveel H-atomen zijn er per C-atoom?',beeld:{modus:'staaf',merk:[b.id],waarde:false},
      stappen:[keuze('Bereken het aantal H-atomen per C-atoom.',fm(r),[fm(b.c/b.h),fm(r+1),fm(b.h),fm(b.c*2)],{kern:true,hint:`Deel het aantal H-atomen door het aantal C-atomen: ${b.h} : ${b.c}.`}),
        keuze('Wat betekent een groot aantal H-atomen per C-atoom?','minder CO₂ per joule',['meer CO₂ per joule','geen CO₂'],{hint:'H-atomen geven wel warmte, maar geen CO₂.',na:{waarde:true}})]};}
  if(v==='paar'){const p=hussel(['methaan','propaan','octaan','kool'].map(brandstof)).slice(0,2),[a,b]=p,m=perMJ(a)>perMJ(b)?a:b,l=m===a?b:a;
    return {tag:'CO₂ per joule',ask:`Je verwarmt water met ${kortNaam(a)} (${a.f}) of met ${kortNaam(b)} (${b.f}). Het water neemt even veel warmte op.`,big:'Bij welke brandstof ontstaat de meeste CO₂?',beeld:{modus:'staaf',merk:[a.id,b.id],waarde:false},
      stappen:[keuze('Welke brandstof heeft de minste H-atomen per C-atoom?',kortNaam(m),[kortNaam(l)],{hint:'Deel bij elke formule het aantal H door het aantal C. Koolstof heeft geen H-atomen.'}),
        keuze('Kies de brandstof met de meeste CO₂ per joule.',kortNaam(m),[kortNaam(l),'dat is gelijk'],{kern:true,hint:'Hoe meer C ten opzichte van H, hoe meer CO₂ per joule.',na:{waarde:true}})]};}
  const b=kies(['methaan','propaan','octaan','ethanol','kool'].map(brandstof)),g=b.c*MCO2,u=perMJ(b),E=sig(b.e);
  return {tag:'CO₂ per MJ berekenen',ask:`Bij de verbranding van 1 mol ${kortNaam(b)} (${b.f}) komt ${E} MJ warmte vrij. M(CO₂) = 44,01 g/mol.`,big:'Hoeveel gram CO₂ ontstaat er per MJ?',beeld:{modus:'staaf',merk:[b.id],waarde:false},
    stappen:[keuze('Hoeveel gram CO₂ ontstaat er uit 1 mol brandstof?',`${sig(g)} g`,[`${sig((b.c+1)*MCO2)} g`,`${sig(MCO2/2*b.c)} g`,`${sig(b.c*12.01)} g`],{hint:`Elk C-atoom geeft één CO₂. Er zit${b.c>1?'ten':''} ${b.c} C-ato${b.c>1?'men':'om'} in de formule.`}),
      keuze('Deel door de warmte in MJ.',`${sig(u)} g per MJ`,[`${sig(g*b.e)} g per MJ`,`${sig(MCO2/b.e*(b.c===1?2:1))} g per MJ`,`${sig(b.e/g*1000)} g per MJ`,`${sig(u*1.5)} g per MJ`],{kern:true,hint:`${sig(g)} g CO₂ hoort bij ${E} MJ. Reken terug naar 1 MJ.`,na:{waarde:true}})]};
}
function l9(){
  const v=kies(['welk','welk','plek','verschil','lang','netto','foto','zee']);
  if(v==='welk'){const p=kies(PROCES.filter(x=>x.id!=='bio'));return {tag:'proces',ask:`${p.uitleg}`,big:'Welk proces is dit?',beeld:{modus:'kring',merk:p.id},
    stappen:[keuze('Kies het proces.',p.naam,hussel(PROCES.filter(x=>x!==p&&x.id!=='bio').map(x=>x.naam)).slice(0,3),{kern:true,hint:`De koolstof gaat van ${PLEK[p.van]} naar ${PLEK[p.naar]}.`})]};}
  if(v==='plek'){const p=kies(PROCES);return {tag:'waar gaat de koolstof heen?',ask:`Proces: ${p.naam}.`,big:'Waar gaat de koolstof heen?',beeld:{modus:'kring',merk:null},
    stappen:[keuze('Kies de route.',`van ${PLEK[p.van]} naar ${PLEK[p.naar]}`,[`van ${PLEK[p.naar]} naar ${PLEK[p.van]}`,...['lucht','planten','zee','bodem'].filter(x=>x!==p.naar&&x!==p.van).map(x=>`van ${PLEK[p.van]} naar ${PLEK[x]}`)],{kern:true,hint:'Zit de koolstof na afloop in CO₂-gas, in glucose, opgelost in water of in de bodem?',na:{merk:p.id}})]};}
  if(v==='verschil')return {tag:'biobrandstof',ask:'Bij het verbranden van 1 liter bio-ethanol ontstaat even veel CO₂ als bij 1 liter ethanol uit aardolie.',big:'Waarom telt bio-ethanol toch minder mee voor het klimaat?',beeld:{modus:'kring',merk:'bio'},
    stappen:[keuze('Waar komt de koolstof in bio-ethanol vandaan?','uit CO₂ die de plant kort geleden opnam',['uit aardolie','uit de bodem, als mineraal'],{hint:'De plant maakte glucose. Daar is de ethanol van gemaakt.'}),
      keuze('Kies de uitleg.','De koolstof zat al in de korte kringloop. Er komt bijna geen extra CO₂ bij.',['Bij bio-ethanol ontstaat geen CO₂.','Bio-ethanol geeft meer warmte per liter.','De CO₂ van bio-ethanol neemt geen infrarood op.'],{kern:true,hint:'CO₂ is altijd CO₂. Het gaat om de herkomst van de koolstof.'})]};
  if(v==='lang')return {tag:'fossiele brandstof',ask:'Aardolie is ook ontstaan uit levende organismen.',big:'Waarom is aardolie dan geen hernieuwbare brandstof?',beeld:{modus:'kring',merk:'fossiel'},
    stappen:[keuze('Kies de uitleg.','Het ontstaan duurt miljoenen jaren. Wij verbranden het in ongeveer 200 jaar.',['Aardolie bevat geen koolstof uit de lucht.','Aardolie kan niet volledig verbranden.','Er ontstaat nergens meer CO₂ uit aardolie.'],{kern:true,hint:'Vergelijk hoe snel de voorraad groeit en hoe snel hij krimpt.'})]};
  if(v==='netto')return {tag:'biobrandstof',ask:'De productie van bio-ethanol uit mais is niet helemaal CO₂-neutraal.',big:'Hoe komt dat?',beeld:{modus:'kring',merk:'bio'},
    stappen:[keuze('Kies de uitleg.','Voor kunstmest, transport en destillatie is vaak fossiele energie nodig.',['Mais neemt geen CO₂ op.','Bio-ethanol bevat fossiele koolstof.','Ethanol verbrandt altijd onvolledig.'],{kern:true,hint:'Kijk niet alleen naar het verbranden, maar naar de hele keten van akker tot tank.'})]};
  if(v==='foto')return {tag:'fotosynthese',ask:'Een plant maakt glucose (C₆H₁₂O₆) uit koolstofdioxide en water. Er ontstaat ook zuurstof.',big:'Welke vergelijking klopt?',beeld:{modus:'kring',merk:'foto'},
    stappen:[keuze('Hoeveel CO₂-moleculen zijn nodig voor één glucosemolecuul?','6',['1','3','12'],{hint:'Tel de C-atomen in glucose.'}),
      keuze('Kies de vergelijking.','6 CO₂ + 6 H₂O → C₆H₁₂O₆ + 6 O₂',['6 CO₂ + 12 H₂O → C₆H₁₂O₆ + 6 O₂','C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O','6 CO₂ + 6 H₂O → C₆H₁₂O₆ + 3 O₂'],{kern:true,hint:'Tel links en rechts de O-atomen. Glucose staat rechts van de pijl.',fb:{'C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O':'Dit is de omgekeerde reactie: de verbranding van glucose.'}})]};
  return {tag:'de zee',ask:'De zee neemt ongeveer een kwart op van de CO₂ die mensen uitstoten.',big:'Welk nadeel heeft dat?',beeld:{modus:'kring',merk:'zee'},
    stappen:[keuze('Kies het gevolg.','Het zeewater wordt zuurder.',['Het zeewater wordt zouter.','Het zeewater bevat meer O₂.','Het zeewater bevriest eerder.'],{kern:true,hint:'CO₂ in water vormt een zwak zuur: CO₂ + H₂O ⇌ H⁺ + HCO₃⁻.'})]};
}
const L10=[
  ['waterstof','Een bus rijdt op waterstof: 2 H₂ + O₂ → 2 H₂O.','Welke stof ontstaat er niet bij het verbranden van waterstof?','CO₂',['water','Er ontstaat altijd CO₂ bij een verbranding.'],'Kijk welke atomen er in de brandstof zitten.',['h2']],
  ['waterstof','In een motor verbrandt waterstof met lucht bij hoge temperatuur.','Welke schadelijke stof kan toch ontstaan?','stikstofoxiden (NOₓ)',['zwaveldioxide','koolstofmonoxide','roet'],'Lucht bestaat voor 78% uit stikstof. Bij hoge temperatuur reageert die met zuurstof.',['h2']],
  ['grijze waterstof','Veel waterstof wordt gemaakt uit aardgas: CH₄ + 2 H₂O → CO₂ + 4 H₂.','Is een auto op deze waterstof klimaatneutraal?','Nee. Bij het maken van de waterstof komt CO₂ vrij.',['Ja. Bij het verbranden ontstaat alleen water.','Ja. Methaan is hernieuwbaar.'],'Kijk naar de hele keten, niet alleen naar de uitlaat.',['h2','methaan']],
  ['groene waterstof','Je wilt waterstof maken zonder uitstoot van CO₂.','Welke manier is geschikt?','elektrolyse van water met stroom van windmolens',['reactie van steenkool met stoom','kraken van aardolie','elektrolyse van water met stroom uit een kolencentrale'],'Er mag geen fossiele koolstof in het proces zitten.',['h2']],
  ['zwavel','Steenkool bevat vaak een beetje zwavel.','Welke stof komt er daardoor vrij bij het verbranden?','zwaveldioxide',['lachgas','methaan','ozon'],'Zwavel reageert met zuurstof: S + O₂ → …',['kool']],
  ['stikstofoxiden','Bij elke verbranding in lucht met een hoge temperatuur ontstaan stikstofoxiden.','Waar komt de stikstof vooral vandaan?','uit de lucht',['uit de koolstof in de brandstof','uit het water dat ontstaat','uit de CO₂'],'Kijk naar de samenstelling van lucht.',['octaan']],
  ['kolen of gas','Een centrale stapt over van steenkool op aardgas en levert even veel elektriciteit.','Wat gebeurt er met de uitstoot van CO₂?','Die daalt, maar wordt niet nul.',['Die wordt nul.','Die stijgt.','Die blijft gelijk.'],'Vergelijk de CO₂ per joule. In CH₄ zit ook koolstof.',['kool','methaan']],
  ['methaanlek','Uit een gasleiding lekt methaan de lucht in.','Waarom is dat slechter voor het klimaat dan als het methaan was verbrand?','Methaan is per molecuul een sterker broeikasgas dan CO₂.',['Methaan bevat meer koolstof dan CO₂.','Methaan breekt de ozonlaag af.','Methaan warmt de lucht op doordat het brandt.'],'Eén CH₄ geeft bij verbranding één CO₂. Vergelijk die twee gassen.',['methaan']],
  ['hout','Een centrale stookt houtsnippers. Een boom groeit in tientallen jaren weer aan.','Wanneer is dit ongeveer CO₂-neutraal?','als er even veel hout bij groeit als er wordt verbrand',['altijd, want hout is geen fossiele brandstof','nooit, want hout bevat koolstof','als het hout volledig verbrandt'],'De CO₂ moet weer worden vastgelegd in nieuwe bomen.',[]],
  ['afvangen','Een fabriek vangt CO₂ af en slaat die op in een leeg gasveld onder zee.','Wat is een nadeel?','Het afvangen en samenpersen kost energie.',['Er ontstaat extra CO₂ uit het gasveld.','CO₂ verandert onder de grond in aardgas.','De lucht bevat daarna te weinig CO₂ voor planten.'],'Een gas samenpersen en vervoeren gaat niet vanzelf.',['methaan','kool']],
];
function l10(){const [tag,ask,big,goed,afl,hint,merk]=kies(L10);return {tag,ask,big,beeld:merk.length?{modus:'staaf',merk,waarde:false}:{modus:'kring',merk:'bio'},stappen:[keuze('Kies het antwoord.',goed,afl,{kern:true,hint,na:merk.length?{waarde:true}:null})]};}
const GEN={8:l8,9:l9,10:l10};
export const sleutel=q=>JSON.stringify([q.level,q.tag,q.ask,q.big]);
export function maakVraag(level,vorige){let q,n=0;do{q=GEN[level]();q.level=level;n++;}while(n<20&&vorige&&sleutel(q)===vorige);return q;}

/* ---------- beelden ---------- */
const T=(x,y,t,{s=13,w=400,a='start',c='#1d211c'}={})=>`<text x="${x}" y="${y}" font-size="${s}" font-weight="${w}" text-anchor="${a}" fill="${c}">${t}</text>`,S0='<svg viewBox="0 0 360 260" xmlns="http://www.w3.org/2000/svg"><rect width="360" height="260" fill="#fff"/>';
/* staven: gram CO₂ per MJ. waarde=false: de gemarkeerde brandstoffen krijgen een ? */
export function staafSVG(merk=[],waarde=true){let s=S0+T(180,20,'gram CO₂ per MJ warmte',{a:'middle',w:700,s:14});
  BRANDSTOF.forEach((b,i)=>{const y=34+i*36,m=merk.includes(b.id),v=perMJ(b),toon=waarde||!merk.length,w=v*1.35;
    s+=`<rect x="4" y="${y}" width="352" height="32" rx="6" fill="${m?'#ede4fb':'#fff'}" ${m?'stroke="#6d28d9" stroke-width="2"':''}/>`+T(12,y+14,kortNaam(b),{w:700})+T(12,y+28,b.f,{s:12});
    s+=toon?`<rect x="98" y="${y+6}" width="${Math.max(2,w).toFixed(1)}" height="20" rx="2" fill="${b.kleur}" stroke="#1d211c"/>`+T(98+w+8,y+21,v?sig(v):'0',{w:700}):T(98,y+22,'?',{w:700,s:18});});
  return [s+'</svg>',`Staafdiagram met gram CO₂ per megajoule. ${BRANDSTOF.map(b=>`${kortNaam(b)}: ${waarde||!merk.length?(b.c?sig(perMJ(b)):'0'):'onbekend'}`).join(', ')}.`];}
const VAK={lucht:[110,14,140,40,'#e4eefb','CO₂ in de lucht'],planten:[8,120,120,40,'#dff0d8','planten, dieren'],zee:[244,120,108,40,'#d3e8f3','zee'],bodem:[100,208,160,44,'#e6dccd','fossiele brandstof']};
const LIJN={foto:'M124 56L62 116',adem:'M92 118L150 58',bio:'M112 118L172 58',zee:'M236 56L296 116',fossiel:'M66 162L110 204',stook:'M200 206V58'};
export function kringSVG(merk){let s=S0+`<defs>${[['a','#7a8291'],['b','#6d28d9']].map(([i,k])=>`<marker id="kr${i}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="4.5" markerHeight="4.5" orient="auto"><path d="M0 0L10 5L0 10z" fill="${k}"/></marker>`).join('')}</defs>`;
  for(const p of PROCES){const m=p.id===merk;s+=`<path d="${LIJN[p.id]}" fill="none" stroke="${m?'#6d28d9':'#7a8291'}" stroke-width="${m?6:3}" ${p.kort?'':'stroke-dasharray="7 5"'} marker-end="url(#kr${m?'b':'a'})"/>`;}
  for(const [x,y,b,h,k,t] of Object.values(VAK))s+=`<rect x="${x}" y="${y}" width="${b}" height="${h}" rx="8" fill="${k}" stroke="#1d211c" stroke-width="1.6"/>`+T(x+b/2,y+h/2+5,t,{a:'middle',w:700});
  s+=T(350,206,'stippellijn:',{a:'end',s:12})+T(350,222,'miljoenen',{a:'end',s:12})+T(350,238,'jaren',{a:'end',s:12});
  const p=proces(merk);return [s+'</svg>',`Koolstofkringloop met de lucht, planten en dieren, de zee en fossiele brandstof. ${p?`Aangewezen: de pijl van ${PLEK[p.van]} naar ${PLEK[p.naar]}.`:''}`];}
export const beeld=B=>B.modus==='kring'?kringSVG(B.merk):staafSVG(B.merk||[],B.waarde!==false);
