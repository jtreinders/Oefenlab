/* Aardolie en kunststoffen op havo/vwo: kookpunt en vanderwaalsbinding, kraken met meer producten, van aardolie naar plastic en terug.
   Geen DOM. Getest met: node --test bronnen/tests/koolstof-hv.test.mjs
   Bron: syllabi scheikunde havo en vwo 2027: bindingen en eigenschappen (M), kraken en polymerisatie (R), olieraffinage (havo T2), recycling (T).
   Kookpunten in kelvin, afgerond op hele graden (Binas tabel 42; vertakte alkanen: PubChem). */
import {alkaan,alkeen,fCH} from './kern.js';
export const KOOK={1:112,2:185,3:231,4:273,5:309,6:342,7:371,8:399,9:424,10:447};
export const ISOMEER=[
  {n:4,naam:'2-methylpropaan',k:261,recht:'butaan',vorm:'één zijtak'},
  {n:5,naam:'2-methylbutaan',k:301,recht:'pentaan',vorm:'één zijtak'},
  {n:5,naam:'2,2-dimethylpropaan',k:283,recht:'pentaan',vorm:'bijna rond'},
];
const CK=k=>String(k-273).replace('-','−')+' °C';
export {CK};
/* kraken tot één alkaan en twee alkenen */
export function kraak3(n,m,a){const b=n-m-a;if(m<1||a<2||b<2)throw new RangeError('ongeldige kraak');return {start:alkaan(n),alkaan:alkaan(m),a:alkeen(a),b:alkeen(b),vgl:a===b?`${alkaan(n).f} → ${alkaan(m).f} + 2 ${alkeen(a).f}`:`${alkaan(n).f} → ${alkaan(m).f} + ${alkeen(a).f} + ${alkeen(b).f}`};}
/* polyetheen verbranden: 1 C₂H₄-eenheid (28,05 g) geeft 2 CO₂ (88,02 g) */
export const co2PE=kg=>kg*88.02/28.05;
const nl=(x,d)=>x.toFixed(d).replace('.',',');

/* ---------- vragen ---------- */
let RNG=Math.random;export const zetRandom=f=>{RNG=f;};
const kies=a=>a[Math.floor(RNG()*a.length)],tussen=(a,b)=>a+Math.floor(RNG()*(b-a+1)),hussel=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const j=Math.floor(RNG()*(i+1));[b[i],b[j]]=[b[j],b[i]];}return b;};
const keuze=(titel,goed,afl,{hint='',fb={},kern=false,na=null}={})=>{const o=hussel([...new Set([goed,...afl.filter(x=>x!==goed)])].slice(0,4));return {titel,type:'keuze',opties:o,goed:o.indexOf(goed),fb:Object.fromEntries(o.map((x,i)=>[i,fb[x]]).filter(([,v])=>v)),hint,kern,na};};
const getal=(titel,goed,{hint='',kern=false,na=null,fouten=[]}={})=>({titel,type:'getal',goed,tol:0,abs:.01,eenheid:'',hint,kern,na,fouten});
const Groot=s=>s[0].toUpperCase()+s.slice(1);
export const LEVELS=[
  {id:8,title:'Kookpunt en vanderwaalsbinding',ex:'butaan 273 K · hexaan 342 K',desc:'Verklaar kookpunten met de ketenlengte, vertakkingen en de vanderwaalsbinding.'},
  {id:9,title:'Kraken met meer producten',ex:'C₁₀H₂₂ → C₅H₁₂ + C₂H₄ + C₃H₆',desc:'Vul langere kraakreacties aan en leg uit welke bindingen breken.'},
  {id:10,title:'Van aardolie naar plastic en terug',ex:'nafta → etheen → polyetheen',desc:'Volg het blokschema en vergelijk manieren om plastic te recyclen.'},
];
const VDW='de vanderwaalsbinding';
function l8(){
  const v=kies(['keten','keten','tak','tak','breekt','fase','fase','kolom']);
  if(v==='keten'){let a,b;do{a=tussen(1,9);b=tussen(1,10);}while(Math.abs(a-b)<2);const [A,B]=[alkaan(a),alkaan(b)],h=a>b?A:B,l=a>b?B:A;
    return {tag:'ketenlengte',ask:`Je vergelijkt ${A.naam} (${A.f}) en ${B.naam} (${B.f}). Beide hebben een onvertakte keten.`,big:'Welke stof heeft het hoogste kookpunt, en waarom?',beeld:{kook:true,merk:[a,b],waarde:false},
      stappen:[keuze('Welke binding zit er tussen de moleculen?',VDW,['de atoombinding','de waterstofbrug','de ionbinding'],{hint:'Alkanen hebben geen OH- of NH-groep. Er blijft één soort binding tussen de moleculen over.'}),
        keuze('Welke stof heeft het hoogste kookpunt?',h.naam,[l.naam],{hint:'Kijk welk molecuul het grootst is.',na:{waarde:true}}),
        keuze('Kies de uitleg.','Grotere moleculen trekken elkaar sterker aan: de vanderwaalsbinding is sterker.',['In grotere moleculen zijn de atoombindingen sterker.','Grotere moleculen vormen waterstofbruggen.','Grotere moleculen bewegen niet.'],{kern:true,hint:'Bij koken gaan de moleculen uit elkaar. De moleculen zelf blijven heel.',fb:{'In grotere moleculen zijn de atoombindingen sterker.':'Atoombindingen breken niet bij koken.'}})]};}
  if(v==='tak'){const i=kies(ISOMEER);
    return {tag:'vertakking',ask:`${Groot(i.recht)} en ${i.naam} hebben allebei de formule ${alkaan(i.n).f}. ${Groot(i.naam)} is vertakt.`,big:'Welke stof heeft het laagste kookpunt?',beeld:{kook:true,merk:[i.n],iso:i.naam,waarde:false},
      stappen:[keuze('Kies de stof.',i.naam,[i.recht,'dat is gelijk, want de formule is gelijk'],{hint:'Vertakte moleculen passen minder goed tegen elkaar.',na:{waarde:true}}),
        keuze('Kies de uitleg.','Vertakte moleculen raken elkaar over een kleiner oppervlak. De vanderwaalsbinding is zwakker.',['Vertakte moleculen hebben een kleinere massa.','Vertakte moleculen hebben minder atoombindingen.','Vertakte moleculen hebben een dubbele binding.'],{kern:true,hint:'De massa is gelijk. Denk aan twee rechte stokken en twee ballen: welke raken elkaar het meest?'})]};}
  if(v==='breekt'){const x=kies([['Octaan kookt.',VDW,'fase'],['Octaan wordt gekraakt.','de atoombinding','reactie'],['Een laagje benzine verdampt.',VDW,'fase'],['Aardolie wordt gedestilleerd.',VDW,'fase'],['Octaan verbrandt.','de atoombinding','reactie']]);
    return {tag:'welke binding breekt?',ask:x[0],big:'Welke binding breekt er?',beeld:{kook:true,merk:[],waarde:true},
      stappen:[keuze('Blijven de moleculen heel?',x[2]==='fase'?'ja, ze gaan alleen uit elkaar':'nee, er ontstaan andere moleculen',['ja, ze gaan alleen uit elkaar','nee, er ontstaan andere moleculen'],{hint:'Bij een faseovergang verandert de stof niet. Bij een reactie wel.'}),
        keuze('Kies de binding.',x[1],[VDW,'de atoombinding','de waterstofbrug'],{kern:true,hint:'De vanderwaalsbinding zit tussen moleculen, de atoombinding in een molecuul.'})]};}
  if(v==='fase'){let n,t;do{n=tussen(2,8);t=kies([200,253,263,293,303,350,373,423]);}while(Math.abs(KOOK[n]-t)<12);const m=alkaan(n),gas=t>KOOK[n];
    return {tag:'gas of vloeistof',ask:`Het kookpunt van ${m.naam} is ${KOOK[n]} K. De temperatuur is ${t} K (${CK(t)}).`,big:`Is ${m.naam} dan een gas of een vloeistof?`,beeld:{kook:true,merk:[n],lijn:t,waarde:true},
      stappen:[keuze('Vergelijk de temperatuur met het kookpunt.',gas?'De temperatuur is hoger dan het kookpunt.':'De temperatuur is lager dan het kookpunt.',['De temperatuur is hoger dan het kookpunt.','De temperatuur is lager dan het kookpunt.'],{hint:`Vergelijk ${t} K met ${KOOK[n]} K.`}),
        keuze('Kies de fase.',gas?'gas':'vloeistof',['gas','vloeistof'],{kern:true,hint:'Boven het kookpunt is een stof een gas.'})]};}
  return {tag:'destillatiekolom',ask:'In een destillatiekolom stijgt de damp van aardolie op. Hoe hoger, hoe kouder.',big:'Welke moleculen worden onderin al vloeibaar?',beeld:{kolom:null},
    stappen:[keuze('Kies de moleculen.','lange moleculen',['korte moleculen','vertakte, kleine moleculen'],{hint:'Onderin is het heet. Alleen stoffen met een hoog kookpunt condenseren daar.'}),
      keuze('Kies de uitleg.','Hun vanderwaalsbinding is sterk, dus hun kookpunt is hoog.',['Hun atoombindingen zijn sterk, dus ze breken niet.','Ze zijn te zwaar om te bewegen.','Ze reageren onderin met zuurstof.'],{kern:true,hint:'Condenseren gebeurt als de temperatuur lager is dan het kookpunt.'})]};
}
function l9(){
  const v=kies(['drie','drie','drie','aantal','aantal','waarom','verschil']);
  if(v==='drie'){const n=tussen(8,16),a=tussen(2,3),m=tussen(1,n-a-2),k=kraak3(n,m,a),ontb=kies(['alkaan','alkeen']),g=ontb==='alkaan'?k.alkaan:k.b,rest=ontb==='alkaan'?[k.a.f,k.b.f]:[k.alkaan.f,k.a.f];
    return {tag:'kraakreactie',ask:`${k.start.f} → ${rest.join(' + ')} + …`,big:'Welke formule hoort op de puntjes?',beeld:{balans:[k.start.f,...rest],mist:g.f,toon:false},
      stappen:[getal('Hoeveel C-atomen heeft het ontbrekende molecuul?',g.n,{hint:`Links staan ${n} C-atomen. Trek alle C-atomen af die al rechts staan.`}),
        getal('Hoeveel H-atomen heeft het ontbrekende molecuul?',g.h,{hint:`Links staan ${2*n+2} H-atomen. Trek alle H-atomen af die al rechts staan.`}),
        keuze('Kies de formule.',g.f,[fCH(g.n,g.soort==='alkaan'?2*g.n:2*g.n+2),fCH(g.n+1,2*g.n+2),fCH(g.n,2*g.n-2||4)],{kern:true,hint:'De atomen links en rechts moeten gelijk zijn.',na:{toon:true}}),
        keuze('Is dit een alkaan of een alkeen?',g.soort,['alkaan','alkeen'],{hint:'Alkaan: CₙH₂ₙ₊₂. Alkeen: CₙH₂ₙ.'})]};}
  if(v==='aantal'){const e=kies([2,3]),x=tussen(2,4),m=tussen(2,16-e*x),n=m+e*x,E=alkeen(e);
    return {tag:'coëfficiënt',ask:`${alkaan(n).f} → ${alkaan(m).f} + … ${E.f}`,big:`Hoeveel moleculen ${E.naam} ontstaan er?`,beeld:{balans:[alkaan(n).f,alkaan(m).f],mist:`${x} ${E.f}`,toon:false},
      stappen:[getal(`Hoeveel C-atomen zijn er over voor ${E.naam}?`,n-m,{hint:`${n} − ${m}.`}),
        getal(`Hoeveel moleculen ${E.naam} zijn dat?`,x,{kern:true,hint:`Elk molecuul ${E.naam} heeft ${e} C-atomen.`,na:{toon:true},fouten:[[n-m,'Dit is het aantal C-atomen, niet het aantal moleculen.']]})]};}
  if(v==='waarom')return {tag:'waarom kraken?',ask:'Een raffinaderij houdt na destillatie veel zware fracties over.',big:'Waarom worden die gekraakt?',beeld:{schema:'kraken'},
    stappen:[keuze('Kies de uitleg.','Naar benzine en alkenen is meer vraag dan naar zware olie.',['Zware olie kan niet branden.','Zware olie bevat geen koolstof.','Kraken levert energie op.'],{kern:true,hint:'Vergelijk hoeveel er van elke fractie is en hoeveel mensen ervan nodig hebben.'}),
      keuze('Waarvoor gebruik je de alkenen die ontstaan?','als grondstof voor kunststoffen',['als smeerolie','als asfalt'],{hint:'Een alkeen heeft een dubbele binding die open kan klappen.'})]};
  const d=RNG()<.5;return {tag:'destilleren of kraken',ask:d?'Aardolie wordt verhit en in fracties verdeeld. De moleculen veranderen niet.':'Lange moleculen worden bij hoge temperatuur in kleinere moleculen gesplitst.',big:'Is dit destilleren of kraken?',beeld:{schema:null},
    stappen:[keuze('Kies het proces.',d?'gefractioneerde destillatie':'kraken',['gefractioneerde destillatie','kraken','polymerisatie'],{kern:true,hint:'Ontstaan er nieuwe moleculen?'}),
      keuze('Is het een chemische reactie?',d?'nee, het is een scheidingsmethode':'ja, er ontstaan andere stoffen',['nee, het is een scheidingsmethode','ja, er ontstaan andere stoffen'],{hint:'Bij een chemische reactie ontstaan andere stoffen.'})]};
}
export const SCHEMA=[['destillatie','gefractioneerde destillatie'],['kraken','kraken'],['poly','polymerisatie'],['gebruik','vormen en gebruiken']];
const PROCES={destillatie:'aardolie verdelen in fracties, zoals nafta',kraken:'moleculen uit nafta splitsen in kleine alkenen, zoals etheen',poly:'moleculen etheen koppelen tot polyetheen',gebruik:'plastic korrels smelten en vormen'};
function l10(){
  const v=kies(['schema','schema','mech','harder','chem','week','lengte','co2','co2','keuze']);
  if(v==='schema'){const i=tussen(0,2),[id,naam]=SCHEMA[i];return {tag:'blokschema',ask:`In dit blok gebeurt het volgende: ${PROCES[id]}.`,big:'Welk proces hoort bij het vraagteken?',beeld:{schema:id,vraag:true},
    stappen:[keuze('Kies het proces.',naam,SCHEMA.map(x=>x[1]),{kern:true,hint:'Volg het schema van boven naar beneden: aardolie, nafta, etheen, polyetheen.',na:{vraag:false}})]};}
  if(v==='mech')return {tag:'recyclen',ask:'Bij mechanische recycling wordt plastic gewassen, versnipperd, gesmolten en opnieuw gevormd.',big:'Voor welke kunststoffen kan dit?',beeld:{ketens:'plast'},
    stappen:[keuze('Kies de soort.','thermoplasten',['thermoharders','allebei'],{kern:true,hint:'Het plastic moet kunnen smelten.',na:{warm:true}}),
      keuze('Welke binding houdt de ketens van een thermoplast bij elkaar?',VDW+' (soms ook waterstofbruggen)',['atoombindingen tussen de ketens','ionbindingen'],{hint:'Bij verwarmen kunnen de ketens langs elkaar schuiven. De binding is dus niet zo sterk.'})]};
  if(v==='harder')return {tag:'crosslinks',ask:'Een steelpan heeft een handvat van bakeliet, een thermoharder.',big:'Waarom smelt bakeliet niet?',beeld:{ketens:'harder'},
    stappen:[keuze('Kies de uitleg.','De ketens zitten met atoombindingen (crosslinks) aan elkaar vast.',['De ketens zijn heel kort.','De vanderwaalsbinding tussen de ketens is heel zwak.','Bakeliet bevat geen koolstof.'],{kern:true,hint:'Het materiaal is één groot netwerk.',na:{warm:true}})]};
  if(v==='chem')return {tag:'recyclen',ask:'Bij chemische recycling worden polymeerketens afgebroken tot kleine moleculen.',big:'Wat is een voordeel vergeleken met smelten?',beeld:{schema:'poly',terug:true},
    stappen:[keuze('Kies het voordeel.','Je kunt er weer nieuw plastic van goede kwaliteit van maken.',['Het kost geen energie.','Er breken geen atoombindingen.','Het werkt zonder het plastic in te zamelen.'],{kern:true,hint:'Uit monomeren kun je opnieuw een polymeer maken.'})]};
  if(v==='week')return {tag:'weekmaker',ask:'Pvc is hard. Een tuinslang van pvc is toch soepel. Er is een weekmaker toegevoegd.',big:'Hoe werkt een weekmaker?',beeld:{ketens:'plast'},
    stappen:[keuze('Kies de uitleg.','Kleine moleculen zitten tussen de ketens. De ketens trekken elkaar minder sterk aan.',['De weekmaker knipt de ketens door.','De weekmaker vormt crosslinks tussen de ketens.','De weekmaker maakt dubbele bindingen.'],{kern:true,hint:'Soepel betekent dat de ketens makkelijker langs elkaar schuiven.'})]};
  if(v==='lengte')return {tag:'ketenlengte',ask:'Twee soorten polyetheen verschillen alleen in de lengte van de ketens.',big:'Welke soort is het sterkst?',beeld:{ketens:'plast'},
    stappen:[keuze('Kies de soort.','de soort met de lange ketens',['de soort met de korte ketens','dat maakt niet uit'],{hint:'Vergelijk het met het kookpunt van korte en lange alkanen.'}),
      keuze('Kies de uitleg.','Lange ketens hebben samen meer vanderwaalsbinding en zitten meer in elkaar gedraaid.',['Lange ketens hebben sterkere atoombindingen.','Lange ketens hebben altijd crosslinks.'],{kern:true,hint:'Het gaat om de krachten tussen de ketens.'})]};
  if(v==='co2'){const kg=kies([1,2,5,10,20]),u=co2PE(kg),f=x=>nl(x,x<10?2:1)+' kg';return {tag:'plastic verbranden',ask:`Je verbrandt ${kg} kg polyetheen. Per C₂H₄-eenheid (28,05 u) ontstaan er 2 moleculen CO₂ (44,01 u per stuk).`,big:'Hoeveel kg CO₂ ontstaat er?',beeld:{balans:['C₂H₄'],mist:'2 CO₂',toon:true,massa:true},
    stappen:[keuze('Wat is de massaverhouding C₂H₄ : CO₂?','28,05 : 88,02',['28,05 : 44,01','88,02 : 28,05','1 : 2'],{hint:'Reken met 2 × 44,01 u.'}),
      keuze('Bereken de massa CO₂.',f(u),[f(u/2),f(kg*28.05/88.02),f(kg*2)],{kern:true,hint:`Vermenigvuldig ${kg} kg met 88,02 en deel door 28,05.`})]};}
  return {tag:'recyclen',ask:'Een fabriek krijgt sterk vervuild, gemengd plastic. Scheiden lukt niet.',big:'Welke verwerking levert nog wel warmte, maar geen nieuw plastic?',beeld:{schema:'gebruik'},
    stappen:[keuze('Kies de verwerking.','verbranden en de warmte gebruiken',['mechanische recycling','chemische recycling','hergebruik als verpakking'],{kern:true,hint:'Bij deze verwerking blijven CO₂ en water over.'})]};
}
const GEN={8:l8,9:l9,10:l10};
export const sleutel=q=>JSON.stringify([q.level,q.tag,q.ask,q.big]);
export function maakVraag(level,vorige){let q,n=0;do{q=GEN[level]();q.level=level;n++;}while(n<20&&vorige&&sleutel(q)===vorige);return q;}

/* ---------- beelden (380 × 250) ---------- */
const INK='#1d211c',VAK='#6d28d9',T=(x,y,t,{s=13,w=400,a='start',c=INK}={})=>`<text x="${x}" y="${y}" font-size="${s}" font-weight="${w}" text-anchor="${a}" fill="${c}">${t}</text>`,S0='<svg viewBox="0 0 380 250" xmlns="http://www.w3.org/2000/svg"><rect width="380" height="250" fill="#fff"/>';
/* kookpunt tegen ketenlengte; merk = ketens die opvallen, waarde=false verbergt hun punt */
export function kookSVG({merk=[],iso=null,lijn=null,waarde=true}={}){const X=n=>54+(n-1)*34,Y=k=>214-(k-90)*.5;let s=S0+T(54,20,'kookpunt van alkanen',{w:700,s:14});
  for(const k of [100,200,300,400])s+=`<path d="M46 ${Y(k)}H370" stroke="#e3e7ec"/>`+T(42,Y(k)+4,k+' K',{a:'end',s:12});
  s+=`<path d="M46 28V214H370" fill="none" stroke="${INK}" stroke-width="1.6"/>`+T(370,244,'aantal C-atomen',{a:'end',s:12});
  if(lijn)s+=`<path d="M46 ${Y(lijn)}H370" stroke="#c2410c" stroke-width="2" stroke-dasharray="6 4"/>`+T(368,Y(lijn)-6,lijn+' K',{a:'end',w:700,c:'#c2410c'});
  for(let n=1;n<=10;n++){const m=merk.includes(n),y=Y(KOOK[n]);s+=T(X(n),230,String(n),{a:'middle',w:m?700:400,s:12});
    if(m&&!waarde)s+=T(X(n),y+6,'?',{a:'middle',w:700,s:18,c:VAK});
    else s+=`<circle cx="${X(n)}" cy="${y}" r="${m?7:5}" fill="${m?VAK:'#8a94a6'}" stroke="${INK}"/>`+(m?T(X(n)-10,y-9,KOOK[n]+' K',{w:700,a:n<3?'start':'end'}).replace('<text','<text stroke="#fff" stroke-width="4" paint-order="stroke"'):'');}
  if(iso){const i=ISOMEER.find(x=>x.naam===iso),y=Y(i.k);if(waarde)s+=`<rect x="${X(i.n)-6}" y="${y-6}" width="12" height="12" fill="#fff" stroke="${VAK}" stroke-width="2.5"/>`+T(X(i.n)+12,y+16,`${i.naam}: ${i.k} K`,{w:700,s:12});}
  return [s+'</svg>',`Grafiek: het kookpunt van alkanen stijgt met het aantal koolstofatomen, van 112 K bij methaan tot 447 K bij decaan.${iso&&waarde?` ${iso}: ${ISOMEER.find(x=>x.naam===iso).k} K, lager dan de rechte keten.`:''}${lijn?` De stippellijn staat bij ${lijn} K.`:''}`];}
/* atomen links en rechts van de pijl */
export function balansSVG({balans,mist,toon=false,massa=false}){const blok=(x,y,t,o)=>`<rect x="${x}" y="${y}" width="104" height="44" rx="8" fill="${o?'#ede4fb':'#f5f7fa'}" stroke="${o?VAK:INK}" stroke-width="${o?2.5:1.5}"/>`+T(x+52,y+28,t,{a:'middle',w:700,s:16}),R=[...balans.slice(1),toon?mist:'?'],h=54,y0=122-(R.length*h-10)/2;
  let s=S0+T(76,24,'vóór',{a:'middle',w:700})+T(268,24,'na',{a:'middle',w:700})+blok(24,100,balans[0])+`<path d="M140 122H200M191 115l9 7-9 7" fill="none" stroke="${INK}" stroke-width="2.4"/>`;
  R.forEach((t,i)=>{s+=blok(216,y0+i*h,t,i===R.length-1);});
  s+=T(190,234,massa?'28,05 u geeft 88,02 u':'Er verdwijnen geen atomen.',{a:'middle'});
  return [s+'</svg>',`Vóór: ${balans[0]}. Na: ${R.join(', ')}.`];}
export function schemaSVG({schema=null,vraag=false,terug=false}={}){const ST=['aardolie','nafta','etheen','polyetheen','product'];let s=S0;
  ST.forEach((t,i)=>{const y=6+i*50;s+=`<rect x="14" y="${y}" width="104" height="30" rx="15" fill="#fff" stroke="${INK}" stroke-width="1.5"/>`+T(66,y+20,t,{a:'middle',w:700});
    if(i<4){const [id,n]=SCHEMA[i],m=schema===id;s+=`<path d="M66 ${y+30}V${y+48}M61 ${y+42}l5 7 5-7" fill="none" stroke="${INK}" stroke-width="2"/><rect x="142" y="${y+25}" width="${terug?148:206}" height="28" rx="4" fill="${m?'#ede4fb':'#f5f7fa'}" stroke="${m?VAK:'#8a94a6'}" stroke-width="${m?2.5:1.2}"/><path d="M72 ${y+39}H140" stroke="#8a94a6" stroke-width="1.5"/>`+T(142+(terug?74:103),y+44,m&&vraag?'?':terug?n.replace('gefractioneerde ',''):n,{a:'middle',w:m?700:400,s:13});}});
  if(terug)s+=`<path d="M118 221H302V121H124M133 114l-9 7 9 7" fill="none" stroke="#17703f" stroke-width="3" stroke-dasharray="7 4"/>`+T(310,166,'chemisch',{w:700,s:12,c:'#17703f'})+T(310,182,'recyclen',{w:700,s:12,c:'#17703f'});
  return [s+'</svg>',`Blokschema: aardolie, ${SCHEMA.map(([id,n],i)=>`${vraag&&schema===id?'onbekend proces':n}, ${ST[i+1]}`).join(', ')}.${terug?' Een pijl gaat van het product terug naar etheen: chemisch recyclen.':''}`];}
export const beeld=b=>b.kook?kookSVG(b):b.balans?balansSVG(b):schemaSVG(b);
