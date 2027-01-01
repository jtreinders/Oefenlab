// Rekenkern van het lab Lenzen (natuurkunde/NaSk 1).
// Bevat: dunne-lensmodel (beeld, stralen, onscherpte), het oog met bril, de vergrotingscontexten
// en de opgavengenerators voor Oefenen. Geen DOM: getest met node (bronnen/tests/lenzenlab.test.mjs).
import {getalGoed,leesGetal as leesGedeeld} from '../../gedeeld/nakijken.js';

/* ---------- niveaus ---------- */
export const NIVEAUS=[
  {id:'bb',naam:'basis',rang:0},
  {id:'kb',naam:'kader',rang:1,extra:'een beeld construeren en de lenzenformule'},
  {id:'gt',naam:'gl/tl',rang:2,extra:'een beeld construeren en de lenzenformule'},
  {id:'hv',naam:'havo/vwo',rang:3,extra:'een beeld construeren, de lenzenformule, lenssterkte en twee lenzen achter elkaar'},
];
const rang=id=>(NIVEAUS.find(n=>n.id===id)||NIVEAUS[2]).rang;
export const vanaf=(nv,min)=>rang(nv)>=rang(min);
// Schrijfwijze: vmbo-Binas gebruikt ":" en "×", havo/vwo een breukstreep en "·".
export const deel=nv=>vanaf(nv,'hv')?' / ':' : ';
export const maal=nv=>vanaf(nv,'hv')?' · ':' × ';

/* ---------- getallen ---------- */
export function komma(x,dec){
  if(!Number.isFinite(x))return '∞';
  let s;
  if(dec===undefined){
    const a=Math.abs(x);
    if(a!==0&&(a<0.01||a>=1e5)){const e=Math.floor(Math.log10(a)),m=x/10**e;return `${komma(+m.toFixed(1))} × 10${sup(e)}`;}
    s=String(+x.toPrecision(3));
  }else s=x.toFixed(dec);
  return s.replace('-','−').replace('.',',');
}
const SUP={'-':'⁻','0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'};
const sup=n=>String(n).split('').map(c=>SUP[c]).join('');
// Leest "1,5", "1.5", "3,3e-3", "3,3 × 10^-3", "3,3·10⁻³", "−2", "+4" en "1/300".
// Getallen lezen en nakijken staat voor de hele site in gedeeld/nakijken.js.
// nv = het niveau van de leerling: op het vmbo is de marge minstens 5 %. Een opzoekvraag ('Zoek … op') houdt zijn eigen marge.
export const leesGetal=t=>leesGedeeld(t,{breuk:true});
export const klopt=(gegeven,goed,rel=0.02,nv)=>getalGoed({antwoord:goed,tol:rel,niveau:nv==='hv'?'havo':nv},gegeven);
export const kloptStap=(st,gegeven,nv)=>klopt(gegeven,st.antwoord,st.rel,/^Zoek /.test(st.vraag)?undefined:nv);

/* ---------- dunne lens ----------
   Afstanden in cm, gemeten vanaf de lens. v > 0 links (voorwerp). b > 0 rechts (echt beeld),
   b < 0 links (virtueel beeld). fS is de brandpuntsafstand met teken: bolle lens +, holle lens −. */
export function beeld(fS,v,h=1){
  if(Math.abs(v-fS)<1e-9)return {b:Infinity,N:Infinity,hb:-Infinity,soort:'geen'};
  const b=1/(1/fS-1/v),N=Math.abs(b)/v,hb=-h*b/v;
  return {b,N,hb,soort:b>0?'echt':'virtueel'};
}
// Lenzenformule zoals in Binas: 1/f = 1/v + 1/b.
export const fUit=(v,b)=>1/(1/v+1/b);
export const bUit=(f,v)=>1/(1/f-1/v);
export const vUit=(f,b)=>1/(1/f-1/b);
// Een straal die de lens raakt op hoogte y0 met helling m (dy/dx) gaat verder met helling m − y0/f.
export const uitHelling=(m,y0,fS)=>m-y0/fS;
// De drie constructiestralen vanuit de top van het voorwerp (-v, h). Geeft per straal: raakhoogte y0,
// helling ervoor en erna. Een straal die niet kan (evenwijdig aan de as door F) krijgt null.
export function constructie(fS,v,h){
  const r=[];
  const evenwijdig={id:'evenwijdig',y0:h,mIn:0};
  const midden={id:'midden',y0:0,mIn:-h/v};
  // naar (bolle lens) of in de richting van (holle lens) het brandpunt aan de voorkant
  const xF=-fS;   // bolle lens: F links op −f; holle lens: richting F' rechts op +|f|
  const noemer=xF-(-v);
  const doorF=Math.abs(noemer)<1e-9?null:{id:'brandpunt',mIn:(0-h)/noemer};
  if(doorF)doorF.y0=h+doorF.mIn*v;
  for(const s of [evenwijdig,midden,doorF])if(s){s.mUit=uitHelling(s.mIn,s.y0,fS);r.push(s);}
  return r;
}
// Diameter van de lichtvlek op een scherm op afstand s achter een lens met diameter D.
export function vlek(fS,v,s,D=4){
  const {b}=beeld(fS,v);
  if(!(b>0)||!Number.isFinite(b))return D*(1+s/Math.max(Math.abs(b)||1,1));
  return D*Math.abs(s-b)/b;
}
// Hoogte van het (eventueel onscherpe) beeld op het scherm: daar komt de straal door het midden.
export const schermHoogte=(v,s,h)=>-h*s/v;
export const scherp=(fS,v,s,D=4)=>vlek(fS,v,s,D)<0.12;

/* ---------- sterkte ---------- */
export const sterkte=fCm=>100/fCm;   // dioptrie, f in cm
export const fUitSterkte=S=>100/S;   // cm

/* ---------- het oog ----------
   Ooglens als één dunne lens; netvlies op afstand L. Een normaal oog is ontspannen scherp voor ver weg
   en kan 4 dioptrie bijstellen (accommoderen), net genoeg voor 25 cm. */
export const OOG={normaal:2.3,bijziend:2.45,verziend:2.15};
export const S_ONTSPANNEN=1/OOG.normaal, ACCOMMODATIE=0.04;     // in 1/cm
export const NABIJ=25;
export const BRILAFSTAND=1.2;   // cm tussen brillenglas en ooglens
// Ooglens bij een voorwerp op afstand a (vanaf de ooglens) en een bril met sterkte Sb (1/cm) op BRILAFSTAND.
// Geeft de afstand van het (tussen)voorwerp tot de ooglens; zonder bril is dat gewoon a.
function voorOoglens(a,Sb){
  if(!Sb)return a;
  const d=BRILAFSTAND,inv=Number.isFinite(a)?1/(a-d):0;
  const b1=1/(Sb-inv);              // beeld van de bril (negatief = virtueel, vóór de bril)
  return d-b1;
}
export function oog(type,afstand,brilS=0){
  const L=OOG[type],a2=voorOoglens(afstand,brilS),inv=Number.isFinite(a2)?1/a2:0;
  const nodig=1/L+inv;
  const lensS=Math.min(Math.max(nodig,S_ONTSPANNEN),S_ONTSPANNEN+ACCOMMODATIE);
  const b=1/(lensS-inv);
  const goed=Math.abs(b-L)<0.005;
  return {L,lensS,b,scherp:goed,waar:goed?'op':b<L?'voor':'achter',accommodeert:lensS>S_ONTSPANNEN+1e-9,max:lensS>=S_ONTSPANNEN+ACCOMMODATIE-1e-9};
}
// Brilsterkte (1/cm) die het oog net scherp maakt: bijziend voor ver weg (ontspannen), verziend voor 25 cm (maximaal bol).
function brilVoor(type){
  const L=OOG[type];
  const S=type==='bijziend'?S_ONTSPANNEN:S_ONTSPANNEN+ACCOMMODATIE;
  const a2=1/(S-1/L);               // gewenste voorwerpsafstand voor de ooglens
  const b1=BRILAFSTAND-a2;          // daar moet de bril het beeld maken
  const a=type==='bijziend'?Infinity:NABIJ;
  return 1/b1+(Number.isFinite(a)?1/(a-BRILAFSTAND):0);
}
export const BRIL={bijziend:brilVoor('bijziend'),verziend:brilVoor('verziend')};
export const dpt=Scm=>Scm*100;

/* ---------- twee lenzen ----------
   De eerste lens (objectief) maakt een echt tussenbeeld. Dat ligt precies in het brandpunt van de tweede lens (oculair).
   Het licht komt er dan evenwijdig uit en je oog kijkt ontspannen. Afstanden in cm. */
export const microscoop=(f1,v,f2)=>{const b=bUit(f1,v),N1=b/v,N2=NABIJ/f2;return {b,N1,N2,N:N1*N2,lengte:b+f2};};
export const telescoop=(f1,f2)=>({b:f1,N:f1/f2,lengte:f1+f2});
// Plek achter het oculair waar alle bundels elkaar kruisen: daar houd je je oog.
export const oogplek=(lengte,f2)=>1/(1/f2-1/lengte);
/* Stralen van één punt van het voorwerp door beide lenzen. T={soort,f1,v,f2}. Geeft per straal de punten [x,y] in cm, eerste lens op x = 0. */
export function tweeStralen(T,h){
  const mic=T.soort==='microscoop',m=mic?microscoop(T.f1,T.v,T.f2):telescoop(T.f1,T.f2),L=m.lengte,hb=mic?-h*m.b/T.v:-h,oog=oogplek(L,T.f2),eind=L+oog;
  const stralen=(mic?[-.7,0,.7]:[-1,0,1]).map(y=>{
    const voor=mic?[-T.v,h]:[-L*.35,y+h/T.f1*L*.35],m2=(hb-y)/m.b,y2=y+m2*L,mu=uitHelling(m2,y2,T.f2);
    return {p:[voor,[0,y],[m.b,hb],[L,y2],[eind,y2+mu*oog]],mUit:mu};});
  return {...m,hb,oog,eind,stralen};
}

/* ---------- vergroting: contexten ---------- */
// V = voorwerpsgrootte, B = beeldgrootte. N = B : V (zelfde eenheid!).
export const VERGROTING=[
  {id:'poster',naam:'Foto → poster',voorwerp:'de foto',beeld:'de poster',V:[15,'cm'],B:[60,'cm'],zin:'Je laat een foto van 15 cm breed afdrukken als poster van 60 cm breed.'},
  {id:'gebouw',naam:'Gebouw → foto',voorwerp:'de toren',beeld:'de toren op de foto',V:[24,'m'],B:[8,'cm'],zin:'Een toren van 24 m hoog staat op een foto 8 cm hoog.'},
  {id:'chip',naam:'Persoon → fotochip',voorwerp:'de persoon',beeld:'het beeld op de chip',V:[1.8,'m'],B:[12,'mm'],zin:'Een persoon van 1,80 m maakt in een camera een beeld van 12 mm op de fotochip.'},
  {id:'beamer',naam:'Plaatje → beamerbeeld',voorwerp:'het plaatje in de beamer',beeld:'het beeld op de muur',V:[2,'cm'],B:[1.5,'m'],zin:'Het plaatje in een beamer is 2 cm breed. Op de muur is het beeld 1,5 m breed.'},
  {id:'loep',naam:'Mier → loep',voorwerp:'de mier',beeld:'het beeld in de loep',V:[6,'mm'],B:[2.4,'cm'],zin:'Een mier van 6 mm lijkt door een loep 2,4 cm lang.'},
];
export const NAAR_CM={mm:0.1,cm:1,dm:10,m:100};
export const inCm=([x,e])=>x*NAAR_CM[e];
export const vergrotingVan=c=>inCm(c.B)/inCm(c.V);

/* ---------- Oefenen ---------- */
/* Tussenstappen die bij Zelfstandig vervallen; zie gedeeld/oefensteun.js. */
export const TUSSEN = [/\|Welke formule/, /\|Hoe schrijf je/, /\|In welke eenheid zet je f/, /\|Hoeveel keer vergroot het/];
export const LEVELS=[
  {id:'begrip',titel:'Begrippen',ex:'F · f · hoofdas',desc:'Wijs het brandpunt, de hoofdas en het optisch midden aan.',min:'bb'},
  {id:'bolhol',titel:'Bolle en holle lens',ex:'samenkomen of uitwaaieren',desc:'Wat doet een lens met een evenwijdige bundel?',min:'bb'},
  {id:'beeld',titel:'Het beeld',ex:'groter · kleiner · omgekeerd',desc:'Komt er een beeld op het scherm, en hoe ziet het eruit?',min:'bb'},
  {id:'teken',titel:'Constructie tekenen',ex:'drie bijzondere stralen',desc:'Teken de stralen en vind het beeld.',min:'kb'},
  {id:'vergroting',titel:'Vergroting',ex:'N = beeldgrootte : voorwerpsgrootte',desc:'Foto en poster, gebouw en foto, voorwerp en fotochip.',min:'bb'},
  {id:'formule',titel:'Lenzenformule',ex:'1/f = 1/v + 1/b',desc:'Bereken beeldafstand, voorwerpsafstand of brandpuntsafstand.',min:'kb'},
  {id:'sterkte',titel:'Sterkte',ex:'S = 1/f',desc:'Reken met dioptrie, ook bij een bril.',min:'hv'},
  {id:'twee',titel:'Twee lenzen',ex:'microscoop · telescoop',desc:'Bereken de vergroting met een objectief en een oculair.',min:'hv'},
  {id:'toepassing',titel:'Oog, bril en apparaten',ex:'loep · camera · beamer · bril',desc:'Welke lens, en waar staat het voorwerp?',min:'bb'},
  {id:'mix',titel:'Alles door elkaar',ex:'alles van dit lab',desc:'Vragen uit alle onderdelen van jouw niveau.',min:'bb'},
];
export const levelsVoor=nv=>LEVELS.filter(l=>vanaf(nv,l.min));

const kies=(r,a)=>a[Math.floor(r()*a.length)];
const schud=(r,a)=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
// Keuzestap: opties worden geschud; 'goed' is de tekst van het goede antwoord.
function keuze(r,vraag,goed,fout,extra={}){return {soort:'keuze',vraag,opties:schud(r,[goed,...fout]),goed,...extra};}
function getal(vraag,antwoord,eenheid,extra={}){return {soort:'getal',vraag,antwoord,eenheid,rel:0.02,...extra};}

/* 1. Begrippen: letters op vaste plekken in het beeld */
export const BEGRIPPEN=[
  {id:'F',naam:'een brandpunt',uitleg:'Een brandpunt ligt op de hoofdas. Een evenwijdige bundel komt daar samen.'},
  {id:'O',naam:'het optisch midden',uitleg:'Het optisch midden is het midden van de lens. Een straal daardoor gaat rechtdoor.'},
  {id:'as',naam:'de hoofdas',uitleg:'De hoofdas is de lijn door het midden van de lens, loodrecht op de lens.'},
  {id:'f',naam:'de brandpuntsafstand',uitleg:'De brandpuntsafstand f is de afstand van het optisch midden tot het brandpunt.'},
  {id:'lens',naam:'de lens',uitleg:'De lens is het glas dat de stralen breekt.'},
];
function genBegrip(r,nv){
  const wat=kies(r,BEGRIPPEN),letters=schud(r,['A','B','C','D','E']);
  const plek={};BEGRIPPEN.forEach((b,i)=>plek[b.id]=letters[i]);
  const goed=plek[wat.id];
  return {tag:'aanwijzen',prompt:'Welke letter wijst het aan?',groot:wat.naam,
    bank:{lens:'bol',f:12,v:null,labels:plek,F:true},
    stappen:[keuze(r,`Welke letter wijst ${wat.naam} aan?`,goed,letters.filter(l=>l!==goed).slice(0,3),
      {hint:wat.uitleg,uitleg:wat.uitleg})],
    samen:`${wat.naam}: letter ${goed}`};
}

/* 2. Bolle en holle lens */
function genBolHol(r,nv){
  const lens=kies(r,['bol','hol']),bol=lens==='bol';
  const vorm=r()<.5;  // vraag vanaf de vorm, of vanaf wat de stralen doen
  if(vorm){
    return {tag:'van vorm naar stralen',prompt:'Een evenwijdige bundel valt op deze lens.',groot:'Wat doen de stralen?',
      bank:{lens,f:12,v:null,bundel:true,verberg:true},
      stappen:[
        keuze(r,'Wat doen de stralen na de lens?',bol?'Ze komen samen in één punt':'Ze waaieren uit elkaar',
          [bol?'Ze waaieren uit elkaar':'Ze komen samen in één punt','Ze gaan rechtdoor'],
          {hint:bol?'Deze lens is in het midden dikker dan aan de rand.':'Deze lens is in het midden dunner dan aan de rand.',
           toon:{verberg:false}}),
        keuze(r,'Hoe heet deze lens?',bol?(vanaf(nv,'hv')?'bolle (positieve) lens':'bolle lens'):(vanaf(nv,'hv')?'holle (negatieve) lens':'holle lens'),
          [bol?(vanaf(nv,'hv')?'holle (negatieve) lens':'holle lens'):(vanaf(nv,'hv')?'bolle (positieve) lens':'bolle lens')],
          {hint:'Een lens die stralen laat samenkomen heet convergerend: dat is een bolle lens. Uitwaaieren heet divergerend.'}),
      ],samen:bol?'bolle lens: convergerend':'holle lens: divergerend'};
  }
  return {tag:'van stralen naar lens',prompt:'Kijk hoe de stralen achter de lens lopen.',groot:'Welke lens is dit?',
    bank:{lens,f:12,v:null,bundel:true,lensVerborgen:true},
    stappen:[keuze(r,'Welke lens zit er achter het vraagteken?',bol?'Een bolle lens':'Een holle lens',[bol?'Een holle lens':'Een bolle lens','Een vlakke glasplaat'],
      {hint:bol?'De stralen komen samen. Welke lens doet dat?':'De stralen waaieren uit. Welke lens doet dat?',toon:{lensVerborgen:false}}),
      ...(vanaf(nv,'kb')?[keuze(r,bol?'Waar komen de stralen samen?':'Uit welk punt lijken de stralen te komen?',
        bol?'In het brandpunt achter de lens':'Uit het brandpunt vóór de lens',
        [bol?'In het optisch midden':'Uit het optisch midden',bol?'In het brandpunt vóór de lens':'Uit het brandpunt achter de lens'],
        {hint:'Kijk waar de (verlengde) stralen de hoofdas snijden.',toon:{F:true}})]:[])],
    samen:bol?'samenkomen: bolle lens':'uitwaaieren: holle lens'};
}

/* 3. Het beeld: eigenschappen */
export function geval(f,v){
  if(Math.abs(v-f)<1e-9)return 'f';
  if(v<f)return 'binnen';
  if(Math.abs(v-2*f)<1e-9)return '2f';
  return v>2*f?'ver':'tussen';
}
export function eigenschappen(f,v){
  const g=geval(f,v);
  return {
    opScherm:g!=='binnen'&&g!=='f',
    grootte:g==='ver'?'kleiner':g==='2f'?'even groot':'groter',
    stand:g==='binnen'?'rechtop':'omgekeerd',
    soort:g==='binnen'?'virtueel':g==='f'?'geen':'echt',
  };
}
function genBeeld(r,nv){
  const f=kies(r,[5,8,10,12,15]);
  const g=kies(r,vanaf(nv,'kb')?['ver','ver','tussen','tussen','2f','binnen','f']:['ver','tussen','tussen','binnen']);
  const v=g==='ver'?f*kies(r,[2.5,3,4]):g==='tussen'?f*kies(r,[1.25,1.5,1.6]):g==='2f'?2*f:g==='f'?f:f*kies(r,[0.4,0.5,0.6]);
  const e=eigenschappen(f,v);
  const st=[keuze(r,'Kun je een scherp beeld op het scherm vangen?',e.opScherm?'Ja':'Nee',[e.opScherm?'Nee':'Ja'],
    {hint:`Vergelijk de voorwerpsafstand (${komma(v)} cm) met de brandpuntsafstand (${komma(f)} cm).`,
     uitleg:e.opScherm?'Het voorwerp staat verder dan f van de lens. Dan ontstaat er een echt beeld achter de lens.':
       g==='f'?'Het voorwerp staat precies in het brandpunt. De stralen gaan evenwijdig verder: er ontstaat geen beeld.':
       'Het voorwerp staat binnen f. De stralen waaieren uit: je ziet alleen een beeld als je door de lens kijkt (zoals bij een loep).'})];
  if(g!=='f'){
    st.push(keuze(r,e.opScherm?'Hoe groot is het beeld?':'Hoe zie je het voorwerp door de lens?',e.opScherm?e.grootte:'groter',
      e.opScherm?['kleiner','even groot','groter'].filter(x=>x!==e.grootte):['kleiner','even groot'],
      {hint:'Verder dan 2f: kleiner. Precies op 2f: even groot. Tussen f en 2f: groter.'}));
    if(vanaf(nv,'kb'))st.push(keuze(r,'Staat het beeld rechtop of omgekeerd?',e.stand,[e.stand==='rechtop'?'omgekeerd':'rechtop'],
      {hint:'Een echt beeld op een scherm staat altijd omgekeerd. Door een loep zie je het rechtop.'}));
    if(vanaf(nv,'gt'))st.push(keuze(r,'Is het beeld echt of virtueel?',e.soort,[e.soort==='echt'?'virtueel':'echt'],
      {hint:'Echt: je kunt het op een scherm vangen. Virtueel: alleen te zien als je door de lens kijkt.'}));
  }
  st.at(-1).toon={beeld:true,stralen:vanaf(nv,'kb')};
  return {tag:'eigenschappen',prompt:`De lens heeft f = ${komma(f)} cm. Het voorwerp staat ${komma(v)} cm voor de lens.`,groot:'Hoe ziet het beeld eruit?',
    bank:{lens:'bol',f,v,h:2,F:true,scherm:null},stappen:st,samen:`v = ${komma(v)} cm, f = ${komma(f)} cm: ${e.soort==='geen'?'geen beeld':e.grootte+', '+e.stand}`};
}

/* 4. Constructie tekenen: de leerling klikt de richting van de straal na de lens. */
function genTeken(r,nv){
  const hol=vanaf(nv,'hv')&&r()<.4;
  const f=kies(r,[8,10,12]),fS=hol?-f:f;
  const v=hol?f*kies(r,[1.5,2,2.5]):f*kies(r,[1.5,1.6,2.5,3]),h=kies(r,[2,2.5,3]);
  const stralen=constructie(fS,v,h);
  const pick=id=>stralen.find(s=>s.id===id);
  const tweede=vanaf(nv,'hv')?kies(r,['midden','brandpunt']):'midden';
  const tekst={evenwijdig:'de straal die evenwijdig aan de hoofdas loopt',midden:'de straal door het optisch midden',
    brandpunt:hol?'de straal die naar het brandpunt achter de lens wijst':'de straal door het brandpunt vóór de lens'};
  const hintVan={evenwijdig:hol?'Na een holle lens lijkt deze straal uit het brandpunt vóór de lens te komen.':'Na een bolle lens gaat deze straal door het brandpunt achter de lens.',
    midden:'Een straal door het optisch midden gaat rechtdoor.',
    brandpunt:'Deze straal gaat na de lens evenwijdig aan de hoofdas verder.'};
  const B=beeld(fS,v,h),e=hol?{grootte:'kleiner',stand:'rechtop',soort:'virtueel'}:eigenschappen(f,v);
  const st=[1,2].map(n=>{const s=pick(n===1?'evenwijdig':tweede);
    return {soort:'straal',vraag:`Teken ${tekst[s.id]} na de lens.`,straal:s.id,y0:s.y0,mIn:s.mIn,mUit:s.mUit,hint:hintVan[s.id]};});
  st.push(keuze(r,'Bekijk waar de stralen (of hun verlengden) elkaar snijden. Hoe is het beeld?',
    `${e.grootte}, ${e.stand}, ${e.soort}`,
    hol?['groter, omgekeerd, echt','kleiner, omgekeerd, echt']:
      [`${e.grootte}, ${e.stand==='omgekeerd'?'rechtop':'omgekeerd'}, ${e.soort==='echt'?'virtueel':'echt'}`,
       `${e.grootte==='kleiner'?'groter':'kleiner'}, ${e.stand}, ${e.soort}`],
    {hint:hol?'Bij een holle lens snijden alleen de verlengden elkaar, vóór de lens.':'Het snijpunt is de top van het beeld.',toon:{beeld:true}}));
  return {tag:hol?'holle lens':'bolle lens',prompt:`${hol?'Holle':'Bolle'} lens met f = ${komma(f)} cm. Het voorwerp staat ${komma(v)} cm voor de lens.`,groot:'Construeer het beeld',
    bank:{lens:hol?'hol':'bol',f,v,h,F:true,teken:true},stappen:st,
    samen:`${hol?'holle':'bolle'} lens, v = ${komma(v)} cm: beeld ${e.grootte}, ${e.stand}`,B};
}

/* 5. Vergroting */
function genVergroting(r,nv){
  const lensVariant=vanaf(nv,'kb')&&r()<.25;
  if(lensVariant){
    const f=kies(r,[5,10,15]),v=f*kies(r,[1.25,1.5,3]),b=bUit(f,v),N=b/v;
    return {tag:'N = b : v',prompt:`Een lens maakt een scherp beeld. De voorwerpsafstand is ${komma(v)} cm en de beeldafstand is ${komma(b)} cm.`,groot:'Bereken de vergroting',
      bank:{lens:'bol',f,v,h:2,scherm:b,F:true},
      stappen:[getal(`Bereken N.${vanaf(nv,'hv')?'':' (N heeft geen eenheid.)'}`,N,'',{hint:`N = b${deel(nv)}v = ${komma(b)}${deel(nv)}${komma(v)}`,toon:{beeld:true,stralen:true}})],
      samen:`N = ${komma(b)} : ${komma(v)} = ${komma(N)}`};
  }
  const basis=!vanaf(nv,'kb');
  const pool=basis?VERGROTING.filter(c=>c.id==='poster'||c.id==='loep'||c.id==='beamer'):VERGROTING;
  const c0=kies(r,pool);
  // varieer de getallen een beetje, zodat het niet steeds hetzelfde is
  const fac=kies(r,[1,1.2,1.5,0.8]);
  const c={...c0,V:[+(c0.V[0]*fac).toPrecision(3),c0.V[1]],B:[+(c0.B[0]*fac*kies(r,[1,1.25,0.8])).toPrecision(3),c0.B[1]]};
  const N=vergrotingVan(c);
  const zin=zinVoor(c);
  const omgekeerd=!basis&&r()<.3;
  const zelfdeEenheid=c.V[1]===c.B[1];
  const eenheidHint=zelfdeEenheid?'':` Maak eerst de eenheden gelijk: ${komma(c.V[0])} ${c.V[1]} = ${komma(inCm(c.V))} cm en ${komma(c.B[0])} ${c.B[1]} = ${komma(inCm(c.B))} cm.`;
  if(omgekeerd){
    return {tag:'beeldgrootte',prompt:`${c.voorwerp[0].toUpperCase()+c.voorwerp.slice(1)} is ${komma(c.V[0])} ${c.V[1]}. De vergroting is ${komma(N)}.`,groot:`Hoe groot is ${c.beeld}?`,
      bank:{vergroting:c.id},
      stappen:[getal(`Bereken de beeldgrootte in ${c.V[1]}.`,N*c.V[0],c.V[1],{hint:`beeldgrootte = N${maal(nv)}voorwerpsgrootte = ${komma(N)}${maal(nv)}${komma(c.V[0])} ${c.V[1]}`})],
      samen:`${komma(N)} × ${komma(c.V[0])} = ${komma(N*c.V[0])} ${c.V[1]}`,ctx:c};
  }
  return {tag:N>=1?'vergroting':'verkleining',prompt:zin,groot:basis?`Hoeveel keer zo groot is ${c.beeld}?`:'Bereken de vergroting N',
    bank:{vergroting:c.id},
    stappen:[getal(basis?'Hoeveel keer zo groot?':'N = ?',N,'',{rel:0.03,
      hint:`N = beeldgrootte${deel(nv)}voorwerpsgrootte.${eenheidHint}${N<1?' Is het beeld kleiner dan het voorwerp, dan is N kleiner dan 1.':''}`})],
    samen:`N = ${komma(inCm(c.B))} : ${komma(inCm(c.V))} = ${komma(N)}`,ctx:c};
}
const zinVoor=c=>({
  poster:`Je laat een foto van ${komma(c.V[0])} ${c.V[1]} breed afdrukken als poster van ${komma(c.B[0])} ${c.B[1]} breed.`,
  gebouw:`Een toren van ${komma(c.V[0])} ${c.V[1]} hoog staat op een foto ${komma(c.B[0])} ${c.B[1]} hoog.`,
  chip:`Een persoon van ${komma(c.V[0])} ${c.V[1]} maakt in een camera een beeld van ${komma(c.B[0])} ${c.B[1]} op de fotochip.`,
  beamer:`Het plaatje in een beamer is ${komma(c.V[0])} ${c.V[1]} breed. Op de muur is het beeld ${komma(c.B[0])} ${c.B[1]} breed.`,
  loep:`Een mier van ${komma(c.V[0])} ${c.V[1]} lijkt door een loep ${komma(c.B[0])} ${c.B[1]} lang.`,
})[c.id];

/* 6. Lenzenformule */
const NETTE=[[10,15,30],[10,30,15],[12,18,36],[12,36,18],[15,20,60],[15,60,20],[5,7.5,15],[8,12,24],[10,12,60],[20,30,60],[6,10,15],[20,25,100],[10,20,20],[15,45,22.5]];
function genFormule(r,nv){
  const [f,v,b]=kies(r,NETTE);
  const wat=kies(r,['b','b','v','f']);
  const ctx={b:`Een lamp staat ${komma(v)} cm voor een bolle lens met f = ${komma(f)} cm.`,
    v:`Een bolle lens met f = ${komma(f)} cm maakt een scherp beeld op een scherm ${komma(b)} cm achter de lens.`,
    f:`Bij een practicum staat de lamp ${komma(v)} cm voor de lens. Het beeld is scherp op ${komma(b)} cm achter de lens.`}[wat];
  const naam={b:'de beeldafstand b',v:'de voorwerpsafstand v',f:'de brandpuntsafstand f'}[wat];
  const omvorm={b:'1/b = 1/f − 1/v',v:'1/v = 1/f − 1/b',f:'1/f = 1/v + 1/b'}[wat];
  const fout={b:['1/b = 1/f + 1/v','b = f − v'],v:['1/v = 1/f + 1/b','v = b − f'],f:['f = v + b','1/f = 1/v − 1/b']}[wat];
  const ant={b,v,f}[wat];
  const inv={b:1/f-1/v,v:1/f-1/b,f:1/v+1/b}[wat];
  const st=[
    keuze(r,'Welke formule gebruik je?','1/f = 1/v + 1/b',['N = b/v','f = v + b','S = 1/f'].filter(x=>vanaf(nv,'hv')||x!=='S = 1/f').slice(0,2),
      {hint:`Je kent twee van de drie afstanden en zoekt ${naam}. Kijk in Binas ${vanaf(nv,'hv')?'tabel 35B3':'tabel 11'}.`}),
    keuze(r,`Hoe schrijf je de formule om naar ${wat}?`,omvorm,fout,{hint:'Haal de bekende breuk naar de andere kant. Let op: je mag de breuken niet zomaar omdraaien.'}),
    getal(`Bereken ${naam} in cm.`,ant,'cm',{rel:0.015,hint:`1/${wat} = ${komma(inv,4)} → ${wat} = 1 / ${komma(inv,4)}`,toon:{beeld:true,stralen:true}}),
  ];
  if(wat==='b'&&vanaf(nv,'gt')&&r()<.4)st.push(getal('Bereken ook de vergroting N.',b/v,'',{hint:`N = b${deel(nv)}v`}));
  return {tag:`${wat} berekenen`,prompt:ctx,groot:`Bereken ${naam}`,
    bank:{lens:'bol',f,v,h:2,F:true,scherm:wat==='b'?null:b},stappen:st,samen:`${wat} = ${komma(ant)} cm`};
}

/* 7. Sterkte (havo/vwo) */
function genSterkte(r,nv){
  const soort=kies(r,['S','S','f','bril']);
  if(soort==='S'){
    const hol=r()<.35,f=kies(r,[20,25,40,50,10,12.5]),fS=hol?-f:f,S=sterkte(fS);
    return {tag:'sterkte',prompt:`Een ${hol?'holle':'bolle'} lens heeft een brandpuntsafstand van ${komma(f)} cm.`,groot:'Bereken de sterkte S',
      bank:{lens:hol?'hol':'bol',f,v:null,bundel:true,F:true},
      stappen:[keuze(r,'In welke eenheid zet je f in de formule S = 1/f?','in meter',['in centimeter','in millimeter'],{hint:'Dioptrie (dpt) is 1 per meter.'}),
        getal('Bereken S in dioptrie. Let op het teken.',S,'dpt',{hint:`f = ${hol?'−':''}${komma(f/100)} m, dus S = 1 / ${hol?'−':''}${komma(f/100)} = ${komma(S)} dpt. Een holle lens heeft een negatieve sterkte.`})],
      samen:`S = 1 / ${komma(fS/100)} m = ${komma(S)} dpt`};
  }
  if(soort==='f'){
    const S=kies(r,[2,2.5,4,5,-2,-4,8]),f=fUitSterkte(S);
    return {tag:'brandpuntsafstand',prompt:`Een lens heeft een sterkte van ${S>0?'+':''}${komma(S)} dpt.`,groot:'Bereken f in cm',
      bank:{lens:S>0?'bol':'hol',f:Math.abs(f),v:null,bundel:true},
      stappen:[keuze(r,'Is dit een bolle of een holle lens?',S>0?'bolle lens':'holle lens',[S>0?'holle lens':'bolle lens'],{hint:'Positieve sterkte: bolle lens. Negatieve sterkte: holle lens.'}),
        getal('Bereken de brandpuntsafstand in cm (zonder minteken).',Math.abs(f),'cm',{hint:`f = 1 / S = 1 / ${komma(S)} = ${komma(1/S)} m = ${komma(f)} cm`})],
      samen:`f = 1 / ${komma(S)} = ${komma(Math.abs(f))} cm`};
  }
  const type=kies(r,['bijziend','verziend']),S=Math.round(dpt(BRIL[type])*10)/10;
  return {tag:'bril',prompt:`Iemand is ${type}. De brillenglazen hebben een sterkte van ${S>0?'+':''}${komma(S)} dpt.`,groot:'Wat voor glazen zijn dit?',
    bank:{oog:type,afstand:type==='bijziend'?Infinity:NABIJ,bril:false},
    stappen:[keuze(r,`Wat ziet iemand die ${type} is wazig?`,type==='bijziend'?'dingen ver weg':'dingen dichtbij',[type==='bijziend'?'dingen dichtbij':'dingen ver weg'],
      {hint:type==='bijziend'?'Bijziend: je ziet alleen dichtbij scherp.':'Verziend: je ziet alleen ver weg scherp.'}),
      keuze(r,'Welke lens zit in de bril?',type==='bijziend'?'holle lens, negatieve sterkte':'bolle lens, positieve sterkte',
        [type==='bijziend'?'bolle lens, positieve sterkte':'holle lens, negatieve sterkte'],{hint:'Kijk naar het teken van de sterkte.',toon:{bril:true}}),
      getal('Bereken de brandpuntsafstand van het brillenglas in cm (zonder minteken).',Math.abs(100/S),'cm',{rel:0.02,hint:`f = 1 / S = 1 / ${komma(S)} m`})],
    samen:`${type}: ${S>0?'+':''}${komma(S)} dpt`};
}

/* 7a. Twee lenzen (havo/vwo) */
function genTwee(r,nv){
  if(r()<.5){
    const [f1,v,b]=kies(r,[[3,4,12],[3,3.75,15],[2,2.4,12],[4,5,20],[4,6,12]]),f2=kies(r,[2.5,5]),m=microscoop(f1,v,f2);
    return {tag:'microscoop',prompt:`Bij een microscoop ligt het voorwerp ${komma(v)} cm voor het objectief. Het tussenbeeld ligt ${komma(b)} cm erachter. Het oculair heeft f = ${komma(f2)} cm.`,groot:'Bereken de totale vergroting',
      bank:{twee:{soort:'microscoop',f1,v,f2}},stappen:[
        getal('Hoeveel keer vergroot het objectief?',m.N1,'',{hint:`N = b/v = ${komma(b)}/${komma(v)}`}),
        getal('Hoeveel keer vergroot het oculair? Reken met N = 25/f, met f in cm.',m.N2,'',{hint:`Het oculair is een loep. Met een normaal oog kun je iets op 25 cm nog scherp zien. N = 25/${komma(f2)}`}),
        getal('Bereken de totale vergroting.',m.N,'',{hint:'De tweede lens vergroot het tussenbeeld nog een keer. Vermenigvuldig dus.'})],
      samen:`N = ${komma(m.N1)} · ${komma(m.N2)} = ${komma(m.N)}`};
  }
  const f1=kies(r,[20,30,40]),f2=kies(r,[4,5,10]),m=telescoop(f1,f2),twee={soort:'telescoop',f1,f2};
  if(r()<.35)return {tag:'tussenbeeld',prompt:'Een telescoop bestaat hier uit twee bolle lenzen.',groot:'Wat doen de twee lenzen?',bank:{twee},stappen:[
    keuze(r,'Waar ligt het tussenbeeld van een ster?','in het brandpunt van het objectief',['in het optisch midden van het objectief','vlak voor je oog'],{hint:'Licht van een ster komt evenwijdig binnen. Waar komt evenwijdig licht samen?'}),
    keuze(r,'Hoe zie je de maan door deze telescoop?','ondersteboven',['rechtop','op ware grootte'],{hint:'Het tussenbeeld is een echt beeld. Een echt beeld staat omgekeerd. Het oculair draait het niet terug.'})],
    samen:'tussenbeeld in het brandpunt, beeld ondersteboven'};
  return {tag:'telescoop',prompt:`Een telescoop heeft een objectief met f = ${komma(f1)} cm en een oculair met f = ${komma(f2)} cm.`,groot:'Bereken de lengte en de vergroting',bank:{twee},stappen:[
    getal('Hoe ver staan de lenzen uit elkaar?',m.lengte,'cm',{hint:'Het tussenbeeld ligt in het brandpunt van allebei de lenzen. Tel de brandpuntsafstanden op.'}),
    getal('Hoeveel keer zo groot zie je de maan?',m.N,'',{hint:'Bij een telescoop is N = f van het objectief / f van het oculair.'})],
    samen:`lengte ${komma(m.lengte)} cm, N = ${komma(f1)}/${komma(f2)} = ${komma(m.N)}`};
}

/* 8. Oog, bril en apparaten */
const TOEPASSING=[
  {min:'bb',v:'Welke lens zit in een loep?',g:'een bolle lens',f:['een holle lens','een vlakke glasplaat'],h:'Een loep vergroot. Dat kan alleen een bolle lens.',bank:{lens:'bol',f:10,v:6,h:1.5,F:true,app:'loep'}},
  {min:'kb',v:'Waar staat het voorwerp bij een loep?',g:'binnen de brandpuntsafstand',f:['tussen f en 2f','verder dan 2f'],h:'Je ziet een groot beeld dat rechtop staat. Dat kan alleen binnen f.',bank:{lens:'bol',f:10,v:6,h:1.5,F:true,app:'loep'}},
  {min:'bb',v:'Waar ontstaat het beeld in een fototoestel?',g:'op de fotochip (sensor)',f:['op de lens','vóór de lens'],h:'In een camera vangt de fotochip het beeld, zoals een scherm.',bank:{lens:'bol',f:5,v:35,h:4,app:'camera',zoom:8,scherm:5.8}},
  {min:'kb',v:'Hoe is het beeld op de fotochip van een camera?',g:'kleiner en omgekeerd',f:['groter en omgekeerd','kleiner en rechtop'],h:'Het voorwerp staat ver weg: verder dan 2f.',bank:{lens:'bol',f:5,v:35,h:4,app:'camera',zoom:8,scherm:5.8}},
  {min:'kb',v:'Waar staat het plaatje in een beamer?',g:'tussen f en 2f',f:['verder dan 2f','binnen f'],h:'Het beeld op de muur is veel groter dan het plaatje.',bank:{lens:'bol',f:10,v:12,h:1.2,app:'beamer',scherm:60,zoom:4}},
  {min:'gt',v:'Het plaatje in een beamer staat ondersteboven. Waarom?',g:'Een bolle lens maakt een omgekeerd beeld. Zo komt het rechtop op de muur.',f:['Dat is een fout in de beamer.','Een holle lens draait het om.'],h:'Een echt beeld staat altijd omgekeerd.',bank:{lens:'bol',f:10,v:12,h:1.2,app:'beamer',scherm:60,zoom:4}},
  {min:'bb',v:'Waar ontstaat het beeld in je oog?',g:'op het netvlies',f:['op de ooglens','op het hoornvlies'],h:'Het netvlies achter in je oog werkt als het scherm.',bank:{oog:'normaal',afstand:Infinity}},
  {min:'kb',v:'Je kijkt van ver weg naar dichtbij. Wat doet je ooglens?',g:'Die wordt boller (sterker).',f:['Die wordt platter.','Die blijft gelijk.'],h:'Dichtbij moeten de stralen sterker gebroken worden. Dat heet accommoderen.',bank:{oog:'normaal',afstand:NABIJ}},
  {min:'bb',v:'Iemand is bijziend. Wat ziet hij wazig?',g:'dingen ver weg',f:['dingen dichtbij','alles'],h:'Bijziend: je ziet dichtbij wel scherp.',bank:{oog:'bijziend',afstand:Infinity}},
  {min:'bb',v:'Welke lens zit in de bril van iemand die bijziend is?',g:'een holle lens',f:['een bolle lens'],h:'Het beeld valt vóór het netvlies. De bril moet de stralen eerst wat uit elkaar laten gaan.',bank:{oog:'bijziend',afstand:Infinity,bril:true}},
  {min:'bb',v:'Welke lens zit in de bril van iemand die verziend is?',g:'een bolle lens',f:['een holle lens'],h:'Het beeld valt achter het netvlies. De bril helpt de ooglens de stralen samen te brengen.',bank:{oog:'verziend',afstand:NABIJ,bril:true}},
  {min:'kb',v:'Bij een bijziend oog valt het beeld van iets ver weg…',g:'vóór het netvlies',f:['achter het netvlies','precies op het netvlies'],h:'Het oog is te lang (of de ooglens te sterk).',bank:{oog:'bijziend',afstand:Infinity}},
  {min:'kb',v:'Bij een verziend oog valt het beeld van iets dichtbij…',g:'achter het netvlies',f:['vóór het netvlies','precies op het netvlies'],h:'De ooglens kan niet bol genoeg worden.',bank:{oog:'verziend',afstand:NABIJ}},
  {min:'bb',v:'Wat doet een holle lens met evenwijdige stralen?',g:'Ze waaieren uit elkaar.',f:['Ze komen samen in het brandpunt.','Ze gaan rechtdoor.'],h:'Een holle lens is divergerend.',bank:{lens:'hol',f:12,v:null,bundel:true}},
];
function genToepassing(r,nv){
  const t=kies(r,TOEPASSING.filter(x=>vanaf(nv,x.min)));
  return {tag:'toepassing',prompt:t.v,groot:'',bank:t.bank,
    stappen:[keuze(r,t.v,t.g,t.f,{hint:t.h,uitleg:t.h,toon:{beeld:true}})],samen:`${t.v} ${t.g}`};
}
export const AANTAL_TOEPASSINGEN=nv=>TOEPASSING.filter(x=>vanaf(nv,x.min)).length;

const GEN={begrip:genBegrip,bolhol:genBolHol,beeld:genBeeld,teken:genTeken,vergroting:genVergroting,formule:genFormule,sterkte:genSterkte,twee:genTwee,toepassing:genToepassing};
export function maakVraag(level,nv,r=Math.random){
  let id=level;
  if(level==='mix')id=kies(r,levelsVoor(nv).filter(l=>l.id!=='mix').map(l=>l.id));
  const q=GEN[id](r,nv);q.level=id;return q;
}

// Nakijken van een getekende straal: de leerling geeft een richting (helling op het scherm).
// sx, sy = pixels per cm in x en y. Goed als de hoek op het scherm minder dan tol graden afwijkt.
export function straalHoekVerschil(mGoed,mGegeven,sx=1,sy=1){
  const a=Math.atan(mGoed*sy/sx),b=Math.atan(mGegeven*sy/sx);
  return Math.abs(a-b)*180/Math.PI;
}
