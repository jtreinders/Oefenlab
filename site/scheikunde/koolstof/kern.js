/* =====================================================================
   Koolstoflab – kern: alkanen en alkenen (namen, formules, structuur),
   aardoliefracties, kraken, polymeren, kunststoffen, milieu en vraaggenerators.
   Geen DOM. Getest met node --test bronnen/tests/koolstof.test.mjs.
   Inhoud volgt de leerdoelen van NaSk2 4 vmbo-TL, hoofdstuk Koolstofchemie.
   ===================================================================== */

/* ---------- namen en formules ---------- */
export const STAM=['','meth','eth','prop','but','pent','hex','hept','oct','non','dec','undec','dodec','tridec','tetradec','pentadec','hexadec'];
const SUB='₀₁₂₃₄₅₆₇₈₉';
export const sub=n=>n===1?'':String(n).split('').map(d=>SUB[d]).join('');
export const fCH=(c,h)=>`C${sub(c)}H${sub(h)}`;
export function alkaan(n){if(n<1||n>16)throw new RangeError('n tussen 1 en 16');return {n,h:2*n+2,naam:STAM[n]+'aan',f:fCH(n,2*n+2),soort:'alkaan'};}
export function alkeen(n){if(n<2||n>16)throw new RangeError('n tussen 2 en 16');return {n,h:2*n,naam:STAM[n]+'een',f:fCH(n,2*n),soort:'alkeen'};}
export const molecuul=(n,isAlkeen)=>isAlkeen?alkeen(n):alkaan(n);

// Structuurformule als atomen en bindingen (rooster: x per C, y −1/0/1). Elk C-atoom krijgt 4 bindingen.
export function structuur(n,isAlkeen){
  const at=[],bd=[];const C=i=>at.push({e:'C',x:i,y:0})-1;
  const cs=[];for(let i=0;i<n;i++)cs.push(C(i));
  for(let i=0;i<n-1;i++)bd.push({a:cs[i],b:cs[i+1],orde:isAlkeen&&i===0?2:1});
  const H=(ci,dx,dy)=>{const j=at.push({e:'H',x:at[ci].x+dx,y:dy})-1;bd.push({a:ci,b:j,orde:1});};
  for(let i=0;i<n;i++){
    const vrij=4-bd.filter(b=>b.a===cs[i]||b.b===cs[i]).reduce((s,b)=>s+b.orde,0);
    const plekken=[];if(i===0)plekken.push([-1,0]);if(i===n-1)plekken.push([1,0]);plekken.push([0,-1],[0,1]);
    // bij een alkeen: C1 en C2 houden de H boven, zodat de dubbele binding vrij ligt
    for(const [dx,dy] of plekken.slice(0,vrij))H(cs[i],dx,dy);
  }
  return {atomen:at,bindingen:bd};
}
export const telBindingen=(s,i)=>s.bindingen.filter(b=>b.a===i||b.b===i).reduce((t,b)=>t+b.orde,0);

/* ---------- aardolie ---------- */
// van boven naar beneden in de destillatiekolom; c = aantal C-atomen (methode), alleen waar bekend
export const FRACTIES=[
  {id:'gas',naam:'flessengas',nodig:'gas voor een campingbrander',c:'1–4',toep:'campinggas, flessengas (lpg)',kleur:'#dfeaf7'},
  {id:'benzine',naam:'benzine',nodig:'brandstof voor een benzineauto',c:'5–10',toep:'autobrandstof',kleur:'#f6e7a8'},
  {id:'nafta',naam:'nafta',nodig:'een grondstof om plastics van te maken',c:null,toep:'grondstof voor de petrochemie: plastics, medicijnen (vaak eerst gekraakt)',kleur:'#f3d98a'},
  {id:'kerosine',naam:'kerosine',nodig:'brandstof voor een vliegtuig',c:'11–13',toep:'vliegtuigbrandstof',kleur:'#efc66d'},
  {id:'diesel',naam:'diesel (gasolie)',nodig:'brandstof voor een vrachtwagen',c:'14–18',toep:'brandstof voor vrachtwagens en auto’s',kleur:'#e2a94c'},
  {id:'smeerolie',naam:'smeerolie',nodig:'olie om een motor te smeren',c:null,toep:'smeermiddel voor motoren; ook vaseline en kaarsen',kleur:'#c98a3c'},
  {id:'stookolie',naam:'stookolie',nodig:'brandstof voor een groot zeeschip',c:'19–25',toep:'scheepsbrandstof',kleur:'#8c5a2b'},
  {id:'bitumen',naam:'asfaltbitumen',nodig:'asfalt voor een nieuwe weg',c:null,toep:'residu: asfalt voor wegen, daken',kleur:'#3a2b20'},
];
export const fractie=id=>FRACTIES.find(f=>f.id===id);

/* ---------- kraken ---------- */
// C(n)H(2n+2) → alkaan C(m)H(2m+2) + alkeen C(n−m)H(2(n−m)); het alkeen heeft minstens 2 C-atomen.
export function kraak(n,m){if(n-m<2||m<1)throw new RangeError('ongeldige kraak');return {start:alkaan(n),alkaan:alkaan(m),alkeen:alkeen(n-m),vgl:`${alkaan(n).f} → ${alkaan(m).f} + ${alkeen(n-m).f}`};}
export const klopt=(n,m)=>{const k=kraak(n,m);return k.alkaan.n+k.alkeen.n===n&&k.alkaan.h+k.alkeen.h===k.start.h;};

/* ---------- polymeren ---------- */
// zij: zijgroep(en) aan het tweede C-atoom; vol: alle vier de H vervangen (teflon)
export const MONOMEREN=[
  {id:'etheen',naam:'etheen',f:'C₂H₄',polymeer:'polyetheen (PE)',kort:'PE',zij:'H',toep:'boterhamzakjes, flessen, emmers'},
  {id:'propeen',naam:'propeen',f:'C₃H₆',polymeer:'polypropeen (PP)',kort:'PP',zij:'CH₃',toep:'autobumpers, speelgoed, bakjes'},
  {id:'chlooretheen',naam:'chlooretheen (vinylchloride)',f:'C₂H₃Cl',polymeer:'polyvinylchloride (pvc)',kort:'pvc',zij:'Cl',toep:'rioolbuizen, isolatie van draden'},
  {id:'tetrafluoretheen',naam:'tetrafluoretheen',f:'C₂F₄',polymeer:'polytetrafluoretheen (teflon)',kort:'teflon',zij:'F',vol:true,toep:'anti-aanbaklaag van pannen, regenkleding'},
  {id:'styreen',naam:'styreen',f:'C₈H₈',polymeer:'polystyreen (PS)',kort:'PS',zij:'C₆H₅',toep:'piepschuim, koffiebekers, cd-doosjes'},
];
export const monomeer=id=>MONOMEREN.find(m=>m.id===id);
export const polyVgl=m=>`n ${m.f}(g) → (${m.f})ₙ(s)`;

/* ---------- kunststoffen ---------- */
export const KUNSTSTOFFEN=[
  {code:1,naam:'PET',lang:'polyethyleentereftalaat',soort:'thermoplast',toep:'frisdrankflessen'},
  {code:2,naam:'HDPE',lang:'polyetheen, hard',soort:'thermoplast',toep:'flessen voor schoonmaakmiddel en shampoo, emmers'},
  {code:3,naam:'pvc',lang:'polyvinylchloride',soort:'thermoplast',toep:'rioolbuizen, vleesverpakking'},
  {code:4,naam:'LDPE',lang:'polyetheen, zacht',soort:'thermoplast',toep:'boodschappentasjes, broodzakken'},
  {code:5,naam:'PP',lang:'polypropeen',soort:'thermoplast',toep:'autobumpers, speelgoed'},
  {code:6,naam:'PS',lang:'polystyreen',soort:'thermoplast',toep:'piepschuim, koffiebekers'},
  {code:7,naam:'overig',lang:'bijvoorbeeld nylon en polycarbonaat',soort:'thermoplast',toep:'panty’s, veiligheidsbrillen'},
];
export const THERMOHARDERS=[{naam:'polyester',toep:'boten (met glasvezel)'},{naam:'purschuim',toep:'kieren dichtspuiten in de bouw'},{naam:'epoxy',toep:'vloeren en boten'},{naam:'bakeliet',toep:'handvatten van pannen, oude telefoons'}];
export const THERMOPLASTEN=['polyetheen','PET','polypropeen','pvc','polystyreen'];
export const VOORDELEN=['gemakkelijk te vormen','niet aangetast door water en lucht','isoleren warmte en elektriciteit','sterk en licht'];

/* ---------- milieu ---------- */
export const MILIEU=[
  {begrip:'olieramp',uitleg:'Aardolie stroomt in zee of op land. Dieren en kust raken vervuild.'},
  {begrip:'schaliegas',uitleg:'Aardgas opgesloten in steenlagen. Bij het winnen (fracking) kan grondwater vervuild raken.'},
  {begrip:'zwavel verwijderen',uitleg:'Bij het raffineren haal je zwavel uit de olie. Anders ontstaat bij verbranden zwaveldioxide (zure regen).'},
  {begrip:'plasticsoep',uitleg:'Delen van de oceaan zijn vol drijvend plastic.'},
  {begrip:'microplastics',uitleg:'Microscopisch kleine stukjes plastic, bijvoorbeeld uit kleding en cosmetica. Ze komen in de voedselketen.'},
  {begrip:'downcyclen',uitleg:'Hergebruik waarbij de kwaliteit omlaaggaat, zoals een bankje van gemengd plastic.'},
  {begrip:'afbreekbaar plastic',uitleg:'Plastic dat micro-organismen kunnen afbreken, bijvoorbeeld zakken voor de gft-bak.'},
];

/* ---------- temperatuur ---------- */
export const naarK=c=>c+273,naarC=k=>k-273;

/* ---------- random en meerkeuze ---------- */
let RNG=Math.random;
export const zetRandom=f=>{RNG=f;};
const kies=a=>a[Math.floor(RNG()*a.length)];
const tussen=(a,b)=>a+Math.floor(RNG()*(b-a+1));
const hussel=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const j=Math.floor(RNG()*(i+1));[b[i],b[j]]=[b[j],b[i]];}return b;};
function mk(goed,afl,fb={}){const uniek=[...new Set([goed,...afl.filter(x=>x!==goed)])].slice(0,5),o=hussel(uniek);return {opties:o,goed:o.indexOf(goed),fb:Object.fromEntries(o.map((x,i)=>[i,fb[x]]).filter(([,v])=>v))};}
const keuze=(titel,goed,afl,{hint='',fb={},kern=false,na=null}={})=>({titel,type:'keuze',...mk(goed,afl,fb),hint,kern,na});
const getal=(titel,goed,{hint='',eenheid='',kern=false,na=null,fouten=[]}={})=>({titel,type:'getal',goed,tol:0,abs:.01,eenheid,hint,kern,na,fouten});

export const LEVELS=[
  {id:1,title:'Aardolie en aardgas',ex:'fossiel · fracties · nafta',desc:'Fossiele brandstoffen, de destillatiekolom en producten uit aardolie.'},
  {id:2,title:'Alkanen en alkenen',ex:'CₙH₂ₙ₊₂ · CₙH₂ₙ',desc:'Namen, molecuulformules en structuurformules.'},
  {id:3,title:'Kraken en kelvin',ex:'C₁₀H₂₂ → C₈H₁₈ + C₂H₄',desc:'Vul een kraakreactie aan en reken °C en K om.'},
  {id:4,title:'Kunststoffen maken',ex:'n C₂H₄ → (C₂H₄)ₙ',desc:'Monomeer, polymeer en de polymerisatievergelijking.'},
  {id:5,title:'Kunststoffen gebruiken',ex:'thermoplast · thermoharder',desc:'Toepassingen, voordelen, recyclingcodes en composieten.'},
  {id:6,title:'Koolstofchemie en milieu',ex:'plasticsoep · afbreekbaar',desc:'Olie, schaliegas, plastic in het milieu en afbreekbaar plastic.'},
  {id:7,title:'Alles door elkaar',ex:'koolstof',desc:'Vragen uit alle onderdelen.'},
];

/* L1 aardolie en aardgas */
function l1(){
  const v=kies(['fractie','fractie','plek','fossiel','aardgas','nafta']);
  if(v==='fractie'){const f=kies(FRACTIES),r=RNG()<.5;
    return r?{tag:'fractie → toepassing',ask:`Bij de destillatie van aardolie vang je de fractie ${f.naam} op.`,big:'Waarvoor gebruik je die?',beeld:{kolom:f.id,verberg:true},
        stappen:[keuze('Kies de toepassing.',f.toep,FRACTIES.map(x=>x.toep),{kern:true,hint:'Bovenin: gassen en lichte brandstoffen. Onderin: zware olie en asfalt.',na:{onthul:true}})]}
      :{tag:'toepassing → fractie',ask:`Je hebt ${f.nodig} nodig.`,big:'Uit welke fractie haal je dat?',beeld:{kolom:null},
        stappen:[keuze('Kies de fractie.',f.naam,FRACTIES.map(x=>x.naam),{kern:true,hint:'Kijk naar de destillatiekolom rechts of in Binas.',na:{kolom:f.id}})]};}
  if(v==='plek'){const [a,b]=hussel(FRACTIES).slice(0,2),ia=FRACTIES.indexOf(a),ib=FRACTIES.indexOf(b),hoog=ia<ib?a:b;
    return {tag:'destillatiekolom',ask:`Je vergelijkt de fracties ${a.naam} en ${b.naam}.`,big:'Welke condenseert hoger in de kolom?',beeld:{kolom:null},
      stappen:[keuze('Welke fractie heeft het laagste kookpunt?',hoog.naam,[a.naam,b.naam],{hint:'Kleinere moleculen (minder C-atomen) hebben een lager kookpunt.'}),
        keuze('Waar condenseert die fractie?','hoger in de kolom, waar het kouder is',['hoger in de kolom, waar het kouder is','lager in de kolom, waar het heter is','helemaal onderin, bij het residu'],{kern:true,hint:'Onderin is het heet (ongeveer 375 °C), bovenin koud (ongeveer 20 °C).',na:{kolom:hoog.id}})]};}
  if(v==='fossiel'){const x=kies([['steenkool',true],['aardolie',true],['aardgas',true],['hout',false],['biogas',false],['waterstof',false]]);
    return {tag:'fossiele brandstof',ask:`Is ${x[0]} een fossiele brandstof?`,big:x[0],beeld:{kolom:null},
      stappen:[keuze('Kies het goede antwoord.',x[1]?'ja: in miljoenen jaren ontstaan in de aardkorst':'nee: niet in miljoenen jaren in de aardkorst ontstaan',['ja: in miljoenen jaren ontstaan in de aardkorst','nee: niet in miljoenen jaren in de aardkorst ontstaan'],{kern:true,hint:'Fossiele brandstoffen zijn aardgas, aardolie en steenkool: ontstaan uit resten van planten, dieren en plankton.'})]};}
  if(v==='aardgas')return {tag:'aardgas',ask:'Thuis kook en stook je op aardgas.',big:'Uit welke stof bestaat aardgas vooral?',beeld:{molecuul:[1,false],verberg:true},
    stappen:[keuze('Kies de stof.','methaan (CH₄)',['methaan (CH₄)','ethaan (C₂H₆)','propaan (C₃H₈)','etheen (C₂H₄)'],{kern:true,hint:'De eenvoudigste koolwaterstof: één C-atoom.',na:{onthul:true}})]};
  return {tag:'nafta',ask:'In een raffinaderij gaat de fractie nafta naar de petrochemische industrie.',big:'Wat maak je van nafta?',beeld:{kolom:'nafta'},
    stappen:[keuze('Kies het product.','plastics (na kraken)',['plastics (na kraken)','asfalt voor wegen','scheepsbrandstof','smeerolie'],{kern:true,hint:'Nafta is de grondstof voor de chemische industrie.'})]};
}

/* L2 alkanen en alkenen */
function l2(){
  const v=kies(['naam','formule','formule','structuur','soort','groot']);
  const al=RNG()<.5,n=al?tussen(2,5):tussen(1,5),m=molecuul(n,al);
  if(v==='naam'){const afl=[molecuul(n,!al&&n>=2?false:al).naam,...[1,2,3,4,5].filter(k=>k!==n).map(k=>alkaan(k).naam),...(n>=2?[al?alkaan(n).naam:alkeen(n).naam]:[])];
    return {tag:'naam',ask:`Een molecuul heeft de formule ${m.f}.`,big:'Hoe heet deze stof?',beeld:{molecuul:[n,al],verberg:true},
      stappen:[keuze('Alkaan of alkeen?',m.soort,['alkaan','alkeen'],{hint:'Alkaan: CₙH₂ₙ₊₂ (alleen enkele bindingen). Alkeen: CₙH₂ₙ (één dubbele binding).'}),
        keuze('Kies de naam.',m.naam,afl,{kern:true,hint:'meth = 1, eth = 2, prop = 3, but = 4, pent = 5 C-atomen. -aan of -een.',na:{onthul:true}})]};}
  if(v==='formule'){const N=tussen(al?2:1,10),M=molecuul(N,al);
    return {tag:'algemene formule',ask:`Een ${M.soort} heeft ${N} ${N===1?'koolstofatoom':'koolstofatomen'}.`,big:'Hoeveel H-atomen heeft één molecuul?',beeld:{molecuul:[N,al],leeg:true},
      stappen:[getal(`Hoeveel H-atomen? (${M.soort}: ${al?'CₙH₂ₙ':'CₙH₂ₙ₊₂'})`,M.h,{kern:true,hint:al?`2 × ${N} = ?`:`2 × ${N} + 2 = ?`,fouten:[[al?2*N+2:2*N,al?'Dat is de formule van een alkaan. Een alkeen heeft 2 H minder.':'Dat is de formule van een alkeen. Een alkaan heeft er 2 meer.'],[N,'Je hebt het aantal C-atomen ingevuld.']],na:{onthul:true}}),
        keuze('Wat is de molecuulformule?',M.f,[M.f,fCH(N,al?2*N+2:2*N),fCH(N,2*N+1),fCH(N+1,M.h)],{hint:'Schrijf eerst C met het aantal, dan H met het aantal.'})]};}
  if(v==='structuur'){const s=structuur(n,al),nH=s.atomen.filter(a=>a.e==='H').length;
    return {tag:'structuurformule',ask:`Je tekent de structuurformule van ${m.naam} (${m.f}).`,big:'Hoe ziet hij eruit?',beeld:{molecuul:[n,al],leeg:true},
      stappen:[keuze('Hoeveel bindingen heeft elk C-atoom?','4',['4','2','3','1'],{hint:'Koolstof heeft altijd vier bindingen. Een dubbele binding telt als twee.'}),
        keuze('Hoeveel dubbele bindingen zitten erin?',al?'1':'0',['0','1','2'],{kern:true,hint:'Alkanen hebben geen dubbele binding, alkenen precies één.'}),
        keuze('Hoeveel H-atomen teken je?',String(nH),[String(nH),String(nH+2),String(nH-2),String(2*n)],{kern:true,hint:`Gebruik de formule ${m.f}.`,na:{onthul:true}})]};}
  if(v==='soort'){const N=tussen(2,6),a1=RNG()<.5,M=molecuul(N,a1);
    return {tag:'verzadigd of onverzadigd',ask:`Je bekijkt ${M.naam}.`,big:'Verzadigd of onverzadigd?',beeld:{molecuul:[N,a1]},
      stappen:[keuze('Kies.',a1?'onverzadigd: er zit een dubbele binding in':'verzadigd: alleen enkele bindingen',['verzadigd: alleen enkele bindingen','onverzadigd: er zit een dubbele binding in'],{kern:true,hint:'Kijk naar de bindingen tussen de C-atomen. -een = alkeen = onverzadigd.'})]};}
  const [a,b]=[alkaan(tussen(1,4)),alkaan(tussen(5,10))];
  return {tag:'kookpunt',ask:`Je vergelijkt ${a.naam} (${a.f}) en ${b.naam} (${b.f}).`,big:'Welke stof heeft het hoogste kookpunt?',beeld:{molecuul:[b.n,false]},
    stappen:[keuze('Kies de stof.',b.naam,[a.naam,b.naam],{kern:true,hint:'Hoe langer de koolstofketen, hoe hoger het kookpunt.'})]};
}

/* L3 kraken en kelvin */
function l3(){
  const v=kies(['kraak','kraak','soortkraak','kelvin','kelvin']);
  if(v==='kraak'){const n=tussen(5,14),m=tussen(1,n-2),k=kraak(n,m),vraagAlkeen=RNG()<.6;
    const goed=vraagAlkeen?k.alkeen.f:k.alkaan.f;
    const afl=vraagAlkeen?[fCH(n-m,2*(n-m)+2),fCH(n-m+1,2*(n-m)),fCH(n-m,2*(n-m)-2)]:[fCH(m,2*m),fCH(m+1,2*m+2),fCH(m,2*m+4)];
    return {tag:'kraakreactie',ask:`${k.start.naam[0].toUpperCase()+k.start.naam.slice(1)} (${k.start.f}) wordt gekraakt: ${k.start.f} → ${vraagAlkeen?k.alkaan.f+' + …':'… + '+k.alkeen.f}`,big:'Welke formule hoort op de puntjes?',beeld:{kraak:[n,m],stap:0},
      stappen:[getal('Hoeveel C-atomen heeft het ontbrekende molecuul?',vraagAlkeen?n-m:m,{hint:`Links staan ${n} C-atomen. Trek de C-atomen af die al rechts staan.`}),
        keuze('Kies de formule.',goed.replace(/ /g,''),afl,{kern:true,hint:vraagAlkeen?'Bij kraken ontstaat een alkaan en een alkeen. Het alkeen heeft CₙH₂ₙ.':'Het andere product is een alkaan: CₙH₂ₙ₊₂.',na:{kraak:true}})]};}
  if(v==='soortkraak'){const r=RNG()<.5;
    return {tag:'kraken',ask:r?'Een kraker gebruikt een katalysator.':'Een kraker verhit de stookolie heel sterk, zonder zuurstof.',big:'Hoe heet deze manier van kraken?',beeld:{kraak:[10,8],stap:1},
      stappen:[keuze('Kies.',r?'katalytisch kraken':'thermisch kraken',['katalytisch kraken','thermisch kraken','polymerisatie','destillatie'],{kern:true,hint:'Met een katalysator: lagere temperatuur nodig, dus minder energie.'}),
        keuze('Wat ontstaat er altijd bij kraken?','een alkaan en een alkeen',['een alkaan en een alkeen','alleen alkanen','koolstofdioxide en water','een polymeer'],{hint:'Een lange keten breekt in twee stukken. Eén stuk krijgt een dubbele binding.'})]};}
  const naarKelvin=RNG()<.5,c=naarKelvin?kies([-196,-42,0,20,25,37,100,150,375]):null,k=naarKelvin?null:kies([77,90,112,231,273,300,373,488,648]);
  return naarKelvin?{tag:'°C → K',ask:`Een temperatuur is ${String(c).replace('-','−')} °C.`,big:'Hoeveel kelvin is dat?',beeld:{thermo:c},
      stappen:[getal('Reken om naar kelvin.',naarK(c),{kern:true,eenheid:'K',hint:'K = °C + 273.',fouten:[[c-273,'Je hebt 273 afgetrokken. Van °C naar K tel je 273 op.']]})]}
    :{tag:'K → °C',ask:`In Binas staat een temperatuur van ${k} K.`,big:'Hoeveel °C is dat?',beeld:{thermo:naarC(k)},
      stappen:[getal('Reken om naar graden Celsius.',naarC(k),{kern:true,eenheid:'°C',hint:'°C = K − 273. Let op een minteken.',fouten:[[k+273,'Je hebt 273 opgeteld. Van K naar °C trek je 273 af.'],[Math.abs(naarC(k)),'Let op het minteken.']]})]};
}

/* L4 kunststoffen maken */
function l4(){
  const v=kies(['monomeer','monomeer','vgl','welke','eenheid']);const m=kies(MONOMEREN);
  if(v==='monomeer'){const r=RNG()<.5;
    return r?{tag:'polymeer → monomeer',ask:`Je wilt ${m.polymeer} maken.`,big:'Welk monomeer heb je nodig?',beeld:{polymeer:m.id,verberg:true},
        stappen:[keuze('Kies het monomeer.',m.naam,MONOMEREN.map(x=>x.naam),{kern:true,hint:'De naam van het polymeer = poly + naam van het monomeer.',na:{onthul:true}})]}
      :{tag:'monomeer → polymeer',ask:`Je koppelt heel veel moleculen ${m.naam} aan elkaar.`,big:'Welk polymeer ontstaat?',beeld:{polymeer:m.id,stap:1},
        stappen:[keuze('Kies het polymeer.',m.polymeer,MONOMEREN.map(x=>x.polymeer),{kern:true,hint:'poly + de naam van het monomeer.',na:{polymeer:true}})]};}
  if(v==='vgl'){const goed=polyVgl(m);
    return {tag:'polymerisatievergelijking',ask:`${m.polymeer[0].toUpperCase()+m.polymeer.slice(1)} wordt gemaakt van ${m.naam} (${m.f}).`,big:'Welke vergelijking klopt?',beeld:{polymeer:m.id,stap:1},
      stappen:[keuze('Kies de vergelijking.',goed,[goed,`${m.f}(g) → (${m.f})ₙ(s)`,`n ${m.f}(g) → n ${m.f}(s)`,`(${m.f})ₙ(s) → n ${m.f}(g)`],{kern:true,hint:'n monomeren worden één polymeer: n links voor de formule, rechts haakjes met n erachter.',na:{polymeer:true}})]};}
  if(v==='welke'){const goedM=kies(['etheen','propeen','buteen','chlooretheen','styreen']);
    return {tag:'geschikt monomeer',ask:'Voor deze polymerisatie heb je een molecuul met een dubbele binding nodig.',big:'Welke stof kan een monomeer zijn?',beeld:{molecuul:[3,true],verberg:true},
      stappen:[keuze('Kies de stof.',goedM,[goedM,'methaan','ethaan','propaan','butaan'],{kern:true,hint:'Zoek de stof met een dubbele binding: een alkeen (-een) of een afgeleide daarvan.'})]};}
  return {tag:'monomeereenheid',ask:`Rechts zie je een stukje van een ${m.polymeer.split(' (')[0]}-keten.`,big:'Hoeveel monomeereenheden zie je?',beeld:{polymeer:m.id,stap:3},
    stappen:[getal('Tel de monomeereenheden.',3,{kern:true,hint:'Eén monomeereenheid = twee C-atomen naast elkaar in de keten (met hun zijgroepen).'}),
      keuze('Wat is er met de dubbele binding gebeurd?','Die is een enkele binding geworden; daarmee zitten de monomeren aan elkaar.',['Die is een enkele binding geworden; daarmee zitten de monomeren aan elkaar.','Die is er nog steeds.','Die is een drievoudige binding geworden.'],{hint:'In het polymeer zie je alleen enkele bindingen tussen de C-atomen.'})]};
}

/* L5 kunststoffen gebruiken */
function l5(){
  const v=kies(['code','thermo','thermo','voordeel','composiet']);
  if(v==='code'){const k=kies(KUNSTSTOFFEN.slice(0,6));
    return {tag:'kunststof en toepassing',ask:`Op een verpakking staat recyclingcode ${k.code}: ${k.naam} (${k.lang}).`,big:'Waarvoor wordt deze kunststof vaak gebruikt?',beeld:{kunststof:k.code},
      stappen:[keuze('Kies de toepassing.',k.toep,KUNSTSTOFFEN.slice(0,6).map(x=>x.toep),{kern:true,hint:'PET flessen · HDPE harde flessen · pvc buizen · LDPE tasjes · PP bumpers · PS piepschuim.'})]};}
  if(v==='thermo'){const harder=RNG()<.45,s=harder?kies(THERMOHARDERS).naam:kies(THERMOPLASTEN);
    return {tag:'thermoplast of thermoharder',ask:`Je verwarmt een voorwerp van ${s}.`,big:'Wat gebeurt er?',beeld:{ketens:harder?'harder':'plast',warm:false},
      stappen:[keuze(`Is ${s} een thermoplast of een thermoharder?`,harder?'thermoharder':'thermoplast',['thermoplast','thermoharder'],{hint:'Thermoplasten: PE, PET, PP, pvc, PS. Thermoharders: polyester, purschuim, epoxy, bakeliet.'}),
        keuze('Wat gebeurt er bij verwarmen?',harder?'Het wordt niet zacht; bij hoge temperatuur ontleedt het.':'Het wordt zacht en je kunt het opnieuw vormen.',['Het wordt zacht en je kunt het opnieuw vormen.','Het wordt niet zacht; bij hoge temperatuur ontleedt het.','Het lost op.'],{kern:true,hint:'Losse ketens schuiven langs elkaar; ketens die aan elkaar vastzitten niet.',na:{warm:true}})]};}
  if(v==='voordeel'){const g=kies(VOORDELEN);
    return {tag:'voordelen',ask:'Kunststoffen worden overal gebruikt.',big:'Wat is een voordeel van kunststoffen?',beeld:{kunststof:kies([1,2,3,4,5,6])},
      stappen:[keuze('Kies het voordeel.',g,[g,'ze breken snel af in de natuur','ze geleiden stroom goed','ze lossen op in water'],{kern:true,hint:'Vormbaar, bestand tegen water en lucht, isolerend, sterk en licht.'})]};}
  return {tag:'composiet',ask:'Een bootbouwer maakt een romp van polyester met glasvezels erin.',big:'Hoe heet zo’n materiaal?',beeld:{leeg:true},
    stappen:[keuze('Kies het begrip.','composiet',['composiet','thermoplast','monomeer','legering'],{kern:true,hint:'Een kunststof versterkt met vezels.'})]};
}

/* L6 milieu */
function l6(){
  const m=kies(MILIEU);
  return {tag:'milieu',ask:m.uitleg,big:'Over welk begrip gaat dit?',beeld:{milieu:m.begrip},
    stappen:[keuze('Kies het begrip.',m.begrip,MILIEU.map(x=>x.begrip),{kern:true,hint:'Lees de beschrijving goed: gaat het over olie, gas of plastic?'})]};
}

const GEN={1:l1,2:l2,3:l3,4:l4,5:l5,6:l6};
function maakEen(level){const id=level===7?kies([1,2,3,4,5,6]):level;const q=GEN[id]();q.level=id;return q;}
/* Geen directe herhaling: dezelfde vraag komt niet twee keer achter elkaar (zoals R.vorige in evenwicht/app.js). */
export const vraagSleutel=q=>JSON.stringify([q.level,q.tag,q.ask,q.big]);
export function maakVraag(level,vorige){let q,n=0;do{q=maakEen(level);n++;}while(n<20&&vorige&&vraagSleutel(q)===vorige);return q;}
export const stappenBijHulp=(q,h)=>h==='none'?q.stappen.filter(s=>s.kern):q.stappen;
export function controleerGetal(stap,invoer){
  const t=String(invoer??'').trim().replace(/\s+/g,'').replace(',','.').replace('−','-').replace(/[a-zA-Z°]+$/,'');
  if(!/^-?\d+(\.\d+)?$/.test(t))return {ok:false,leeg:true,msg:'Vul een getal in.'};
  const v=Number(t);if(Math.abs(v-stap.goed)<=Math.max(stap.abs||0,Math.abs(stap.goed)*(stap.tol||0))+1e-9)return {ok:true};
  for(const [w,m] of stap.fouten||[])if(Math.abs(v-w)<1e-6)return {ok:false,msg:m};
  return {ok:false,msg:'Dat klopt niet. Kijk nog eens naar de hint.'};
}
