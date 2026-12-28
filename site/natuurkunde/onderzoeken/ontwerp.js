/* ontwerp.js – het onderdeel Ontwerpen van Onderzoeken: model van een theebeker, eisen, vragen, uitleg en tekeningen. Geen DOM. */
const komma=(x,d=0)=>x.toFixed(d).replace('.',',');
const INK='#16233b',VAK='#c2410c',METAAL='#5c6872';

/* ---------- model ---------- een beker met een laag eromheen; warmte lekt weg via de wand, de bodem en de bovenkant */
export const MATERIAAL={
  karton:{naam:'karton',lambda:.06,prijs:.03,kleur:'#cfa06b'},
  kurk:{naam:'kurk',lambda:.045,prijs:.10,kleur:'#a8743f'},
  schuim:{naam:'piepschuim',lambda:.035,prijs:.05,kleur:'#eef3f8'},
  kunststof:{naam:'massief kunststof',lambda:.20,prijs:.04,kleur:'#9cc3e0'},
};
export const DIKTES=[2,4,6,8,10,12];
export const BEKER={thee:85,kamer:20,straal:.035,vulling:.065,massa:.25,minuten:20,h:10,open:60,dicht:6,beker:.20,deksel:.20};
/* temperatuur van de thee na t minuten */
export function theeNa(o,t=BEKER.minuten){
  const B=BEKER,R=o.dikte/1000/MATERIAAL[o.materiaal].lambda+1/B.h,rond=Math.PI*B.straal**2,wand=2*Math.PI*B.straal*B.vulling+rond;
  const G=wand/R+rond*(o.deksel==='ja'?B.dicht:B.open);
  return B.kamer+(B.thee-B.kamer)*Math.exp(-G*t*60/(B.massa*4180));
}
/* buitenkant, net na het inschenken */
export const buitenkant=o=>{const w=1/BEKER.h;return BEKER.kamer+(BEKER.thee-BEKER.kamer)*w/(o.dikte/1000/MATERIAAL[o.materiaal].lambda+w);};
export const breedte=o=>7+o.dikte/5;
export const kosten=o=>BEKER.beker+(o.deksel==='ja'?BEKER.deksel:0)+o.dikte*MATERIAAL[o.materiaal].prijs;
export const EISEN=[
  {id:'warm',kort:'thee',eis:'De thee is na 20 minuten nog minstens 75 °C.',waarde:theeNa,toon:v=>`${komma(v)} °C`,goed:v=>Math.round(v)>=75,mis:'De thee koelt te snel af.',tip:'Waar lekt de meeste warmte weg? Kijk naar de bovenkant en naar de wand.'},
  {id:'buiten',kort:'buitenkant',eis:'De buitenkant wordt hoogstens 45 °C.',waarde:buitenkant,toon:v=>`${komma(v)} °C`,goed:v=>Math.round(v)<=45,mis:'De buitenkant is te heet om vast te houden.',tip:'Kies een materiaal dat warmte slechter doorlaat, of maak de laag dikker.'},
  {id:'past',kort:'breedte',eis:'De beker is hoogstens 9 cm breed. Dan past hij in een bekerhouder.',waarde:breedte,toon:v=>`${komma(v,1)} cm`,goed:v=>v<=9.001,mis:'De beker past niet in de houder.',tip:'Maak de laag dunner.'},
  {id:'prijs',kort:'kosten',eis:'Het materiaal kost hoogstens € 1,00.',waarde:kosten,toon:v=>`€ ${komma(v,2)}`,goed:v=>v<=1.001,mis:'De beker is te duur.',tip:'Kies een goedkoper materiaal of een dunnere laag.'},
];
export const keuring=o=>EISEN.map(e=>{const v=e.waarde(o);return {id:e.id,v,t:e.toon(v),ok:e.goed(v)};});
export const haalt=o=>keuring(o).every(k=>k.ok);
export const naamOntwerp=o=>`${o.dikte} mm ${MATERIAAL[o.materiaal].naam}, ${o.deksel==='ja'?'met':'zonder'} deksel`;
export const verschil=(a,b)=>['materiaal','dikte','deksel'].filter(k=>a[k]!==b[k]);
export const ALLE=Object.keys(MATERIAAL).flatMap(materiaal=>DIKTES.flatMap(dikte=>['nee','ja'].map(deksel=>({materiaal,dikte,deksel}))));
const O=(materiaal,dikte,deksel)=>({materiaal,dikte,deksel});

/* Oordeel na een test. vorige = de versie ervoor. */
export function oordeel(o,vorige){
  const k=keuring(o),n=k.filter(x=>x.ok).length,mis=EISEN.filter((e,i)=>!k[i].ok),dv=vorige?verschil(vorige,o):[];
  const twee=dv.length>1?' Je veranderde meer dan één ding. Je weet nu niet zeker wat er hielp.':'';
  if(!mis.length)return ['good',`<b>Dit ontwerp haalt alle vier de eisen.</b>${twee} Kijk nu naar de wens: kan de beker nog dunner of goedkoper?`];
  return ['hint',`<b>Dit ontwerp haalt ${n} van de 4 eisen.</b> ${mis[0].mis} ${mis[0].tip}${twee}`];
}

/* ---------- vragen ---------- */
const VAAG=[
  ['tas','een schooltas','De tas moet sterk zijn.','De tas draagt 8 kg zonder te scheuren.',['De tas is van goede kwaliteit.','De tas gaat lang mee.'],'Doe er 8 kg boeken in en til hem op.',['Vraag of mensen hem sterk vinden.','Kijk of hij er stevig uitziet.']],
  ['lamp','een bureaulamp','De lamp moet veel licht geven.','Op het bureau meet je minstens 500 lux.',['De lamp geeft fijn licht.','De lamp is heel fel.'],'Leg een lichtmeter op het bureau.',['Kijk in de lamp of hij fel is.','Meet hoe hoog de lamp is.']],
  ['ei','een verpakking voor een ei','Het ei moet goed beschermd zijn.','Het ei blijft heel na een val van 2 m.',['Het ei ligt lekker zacht.','De verpakking is veilig.'],'Laat de verpakking van 2 m hoogte vallen.',['Weeg het ei.','Knijp zachtjes in de verpakking.']],
  ['boot','een speelgoedboot','De boot moet goed drijven.','De boot blijft drijven met 200 g lading.',['De boot ziet er waterdicht uit.','De boot is een echte topper.'],'Zet er gewichtjes in tot 200 g.',['Meet hoe lang de boot is.','Vraag of een klasgenoot hem mooi vindt.']],
  ['alarm','een deuralarm','Het alarm moet goed hoorbaar zijn.','Op 5 m afstand meet je minstens 70 dB.',['Het alarm klinkt hard.','Je schrikt van het alarm.'],'Meet het geluid op 5 m met een decibelmeter.',['Luister of je het hard vindt.','Meet hoe lang het alarm duurt.']],
  ['kar','een karretje met een elastiek','Het karretje moet ver rijden.','Het karretje rijdt minstens 3 m op een vlakke vloer.',['Het karretje rijdt verder dan je denkt.','Het karretje rijdt lekker.'],'Laat het rijden en meet de afstand met een rolmaat.',['Weeg het karretje.','Draai het elastiek zo ver mogelijk op.']],
];
const SOORTEN=['een eis','een randvoorwaarde','een wens'];
const LIJST=[
  ['een vogelhuisje','Het gat is precies 32 mm breed, want dan past een koolmees erdoor.',0,'Dit moet het vogelhuisje kunnen. Anders lost het je probleem niet op.'],
  ['een vogelhuisje','Je mag alleen hout uit de restbak gebruiken.',1,'Dit is een grens bij het maken. Het zegt niet wat het vogelhuisje moet kunnen.'],
  ['een vogelhuisje','Het zou leuk zijn als het bij de schutting kleurt.',2,'Het is mooi als het lukt. Het hoeft niet.'],
  ['een telefoonhouder','De telefoon staat rechtop en valt niet om als je erop tikt.',0,'Dit moet de houder kunnen.'],
  ['een telefoonhouder','Hij moet binnen twee lesuren af zijn.',1,'Tijd is een grens waar je binnen moet blijven.'],
  ['een telefoonhouder','Het liefst kun je hem ook opvouwen.',2,'“Het liefst” betekent: het hoeft niet.'],
];
const DOELEN=[
  ['Hoe hangt de draagkracht van een brug af van de dikte van het karton?',true,'Je wilt iets te weten komen. Je antwoord is een conclusie.'],
  ['Maak een brug van karton die 2 kg draagt.',false,'Je maakt iets dat moet werken. Je eindigt met een product.'],
  ['Welk materiaal houdt warmte het best tegen?',true,'Je wilt iets te weten komen. Met het antwoord kun je daarna wel een beter ontwerp maken.'],
  ['Maak een doosje dat een ijsblokje een uur lang koud houdt.',false,'Je maakt iets voor een probleem: het ijsblokje smelt.'],
];
const SITUATIE=[
  ['Je hebt een probleem gekozen: je drinken wordt te snel koud.','Eerst opschrijven aan welke eisen je beker moet voldoen',['Meteen gaan knippen en plakken','Een conclusie schrijven'],'Zonder eisen weet je straks niet of je beker goed genoeg is.',1],
  ['Je hebt drie schetsen gemaakt. Je kunt er maar één bouwen.','De schets kiezen die het best bij alle eisen past',['De schets kiezen die het mooist getekend is','Alle drie een beetje mengen'],'Je loopt per schets de eisen langs. Zo kies je met een reden.',2],
  ['Je eerste model is af. Het ziet er goed uit.','Elke eis testen en de uitkomst opschrijven',['Stoppen, want het ziet er goed uit','De eisen makkelijker maken'],'Of iets werkt, zie je pas als je het test.',3],
  ['Je model haalt één eis niet.','Eén ding verbeteren en opnieuw testen',['Die eis van je lijst halen','Alles tegelijk veranderen'],'Verander je één ding, dan weet je of dát hielp.',4],
];
const hoofd=t=>t[0].toUpperCase()+t.slice(1);
const VERBETER={materiaal:o=>`Een laag van ${MATERIAAL[o.materiaal].naam} nemen`,dikte:o=>`De laag ${o.dikte} mm dik maken`,deksel:o=>o.deksel==='ja'?'Een deksel erop doen':'Het deksel weglaten'};
/* keuze en schud komen uit kern.js */
export function ontwerpVragen(ond,r,{keuze,schud}){
  const uit=[],kies=a=>a[Math.floor(r()*a.length)],v=(id,soort,label,tag,rest)=>uit.push({id,soort,ond,label,tag,...rest});
  for(const [id,ding,vaag,goed,fout,test,mis] of VAAG)v('o-'+id,'o-'+id,'toetsbaar','eisen toetsbaar maken',{vraag:`Je ontwerpt ${ding}. Iemand schrijft als eis:`,groot:`“${vaag}”`,beeld:{k:'cyclus',op:1},kort:goed,stappen:[
    keuze('Welke eis kun je testen?',[goed,...fout],'Zoek een eis met een getal of met een duidelijke proef.','Hier staat precies wanneer het goed is. Iedereen komt op hetzelfde oordeel uit.','Wat de een zo vindt, vindt de ander niet.',r),
    keuze('Hoe test je die eis?',[test,...mis],'Je test moet precies meten wat er in de eis staat.','Zo zie je of het ontwerp de eis haalt.','Dan weet je nog niet of het ontwerp deze eis haalt.',r)]});
  LIJST.forEach(([ding,zin,g,w],i)=>v('w-'+i,'w-'+i,'lijst'+g,'eis, randvoorwaarde of wens',{vraag:`Je ontwerpt ${ding}. Op je lijst staat:`,groot:`“${zin}”`,beeld:{k:'cyclus',op:1},kort:`${zin} → ${SOORTEN[g]}`,stappen:[
    {soort:'keuze',titel:'Wat is dit?',goed:g,opties:SOORTEN.map((t,j)=>({v:j,t:hoofd(t)})),hint:'Moet het product dit kunnen? Is het een grens bij het maken? Of is het mooi als het lukt?',waarom:w,tip:'Lees de zin nog eens.'}]}));
  DOELEN.forEach(([zin,onderzoek,w],i)=>v('d-'+i,'d-'+i,'doel','onderzoeken of ontwerpen',{vraag:'Lees de opdracht.',groot:zin,beeld:{k:'cyclus'},kort:`${onderzoek?'Onderzoeken':'Ontwerpen'}: ${zin}`,stappen:[
    {soort:'keuze',titel:'Wat ga je doen?',goed:onderzoek?0:1,opties:[{v:0,t:'Onderzoeken'},{v:1,t:'Ontwerpen'}],hint:'Wil je iets weten, of wil je iets maken dat werkt?',waarom:w,tip:'Kijk wat je aan het eind hebt: een antwoord of een product.'}]}));
  SITUATIE.forEach(([zin,goed,fout,w,op],i)=>v('s-'+i,'s-'+i,'cyclus','wat doe je nu?',{vraag:'Je bent aan het ontwerpen.',groot:zin,beeld:{k:'cyclus'},na:{k:'cyclus',op},kort:goed,stappen:[
    keuze('Wat doe je nu?',[goed,...fout],'Kijk naar het schema. Welke stap komt hierna?',w,'Dan sla je een stap over.',r)]}));
  /* één eis niet gehaald: welke, en welke ene verandering helpt? */
  const bijna=ALLE.filter(o=>keuring(o).filter(k=>!k.ok).length===1).map(o=>{const buur=ALLE.filter(b=>verschil(o,b).length===1);return {o,ja:buur.filter(haalt),nee:buur.filter(b=>!haalt(b))};}).filter(x=>x.ja.length&&x.nee.length>1);
  for(const id of ['a','b']){const {o,ja,nee}=kies(bijna),k=keuring(o),i=k.findIndex(x=>!x.ok),b=kies(ja),zin=x=>VERBETER[verschil(o,x)[0]](x),n=schud(nee,r).slice(0,2);
    v('t-'+id,'t-'+id,'verbeter','testen en verbeteren',{vraag:'Je testte een beker voor thee.',groot:hoofd(naamOntwerp(o)),beeld:{k:'keuring',versies:[o],kaal:true},na:{k:'keuring',versies:[o,b]},kort:`${naamOntwerp(o)}: ${EISEN[i].mis} ${zin(b)} helpt.`,stappen:[
      {soort:'keuze',titel:'Welke eis haalt de beker niet?',goed:i,opties:EISEN.map((e,j)=>({v:j,t:e.eis})),hint:'Vergelijk elk testresultaat met de grens in de eis.',waarom:`Gemeten: ${k[i].t}. ${EISEN[i].mis}`,tip:'Die eis haalt de beker wel. Kijk goed of er “minstens” of “hoogstens” staat.'},
      keuze('Welke ene verandering lost dat op?',[zin(b),...n.map(zin)],EISEN[i].tip,`Dan wordt het ${keuring(b)[i].t}. De andere eisen blijven gehaald.`,'Dan haalt de beker nog steeds niet alle eisen.',r)]});}
  /* drie ontwerpen: welk haalt alles? */
  const g=kies(ALLE.filter(haalt)),drie=schud([g,...schud(ALLE.filter(o=>!haalt(o)&&keuring(o).filter(k=>k.ok).length>=2),r).slice(0,2)],r),j=drie.indexOf(g);
  v('k-0','k-0','kiezen','ontwerpen vergelijken',{vraag:'Je testte drie bekers.',groot:'Welke beker haalt alle vier de eisen?',beeld:{k:'keuring',versies:drie,kaal:true},na:{k:'keuring',versies:drie},kort:`${hoofd(naamOntwerp(g))} haalt alle eisen.`,stappen:[
    {soort:'keuze',titel:'Kies de beker',goed:j,opties:drie.map((o,i)=>({v:i,t:`Beker ${i+1}: ${naamOntwerp(o)}`})),hint:'Loop per beker alle rijen langs. Eén rij fout is al genoeg om af te vallen.',waarom:`Alle vier de waarden vallen binnen de grenzen.`,tip:'Bij deze beker klopt minstens één rij niet.'}]});
  return uit;
}

/* ---------- uitleg ---------- */
const V1=O('karton',4,'nee'),V2=O('karton',4,'ja'),V3=O('karton',10,'ja');
export const ONTWERPUITLEG=[
  {id:'ontwerpen-verschil',h:'Onderzoeken of ontwerpen?',p:'Bij <b>onderzoeken</b> wil je iets weten. Je eindigt met een antwoord. Bij <b>ontwerpen</b> wil je iets maken dat een probleem oplost. Je eindigt met een product dat werkt.',b:{k:'cyclus'}},
  {id:'ontwerpen-eisen',h:'Begin met eisen',p:'Het probleem: je thee wordt snel koud en je brandt je vingers. Schrijf op wat jouw beker <b>moet kunnen</b>. Dat zijn de <b>eisen</b>. Een grens bij het maken, zoals geld of tijd, heet een <b>randvoorwaarde</b>.',b:{k:'eisen'}},
  {id:'ontwerpen-toetsbaar',h:'Maak elke eis toetsbaar',p:'“De thee blijft lekker warm” kun je niet testen. <b>“Na 20 minuten nog minstens 75 °C”</b> wel. Een goede eis heeft een getal of een duidelijke proef.',b:{k:'beker',o:V2,p:1}},
  {id:'ontwerpen-maken',h:'Schets en maak',p:'Bedenk meer dan één idee. Kies het idee dat het best bij de eisen past. Maak daarvan een eerste model: een <b>prototype</b>. Dat hoeft nog niet mooi te zijn.',b:{k:'beker',o:V1,p:0}},
  {id:'ontwerpen-testen',h:'Test elke eis',p:'Test het prototype eerlijk en schrijf alle uitkomsten op. Deze beker past in de houder en is goedkoop. Maar de thee koelt te snel af en de buitenkant is te heet.',b:{k:'keuring',versies:[V1]}},
  {id:'ontwerpen-verbeteren',h:'Verbeter en test opnieuw',p:'Verander steeds <b>één ding</b>. Met een deksel blijft de thee warmer. Met een dikkere laag wordt de buitenkant minder heet. Versie 3 haalt alle eisen.',b:{k:'keuring',versies:[V1,V2,V3]}},
];

/* ---------- tekeningen ---------- tekening(body,label,vak) komt uit beeld.js */
const t_=(x,y,t,m=15,a='middle',e='')=>`<text x="${x}" y="${y}" font-size="${m}" text-anchor="${a}" fill="${INK}" ${e}>${t}</text>`,vet='font-weight="700"',a1=x=>Math.round(x*10)/10;
export const STAPPEN=['Probleem','Eisen','Schetsen en maken','Testen','Verbeteren'];
export function cyclus(tekening,op){
  const P=[[110,60],[320,60],[530,60],[530,240],[210,240]];
  const pijl=d=>`<path d="${d}" fill="none" stroke="${METAAL}" stroke-width="3" marker-end="url(#oz-punt)"/>`;
  return tekening(`<defs><marker id="oz-punt" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="${METAAL}"/></marker></defs>`
    +pijl('M192 60H234')+pijl('M402 60H444')+pijl('M530 96V200')+pijl('M448 240H296')+pijl('M210 204C220 150 400 170 476 98')
    +P.map(([x,y],i)=>`<rect x="${x-80}" y="${y-34}" width="160" height="68" rx="14" fill="${i===op?'#fbe9df':'#fbfdfe'}" stroke="${i===op?VAK:'#8397ab'}" stroke-width="${i===op?4:2}"/>`+(i===2?t_(x,y-4,'Schetsen',19,'middle',vet)+t_(x,y+19,'en maken',19,'middle',vet):t_(x,y+7,STAPPEN[i],19,'middle',vet))).join('')
    +t_(320,306,'net zo vaak tot alle eisen gehaald zijn',17),`Schema van ontwerpen: probleem, eisen, schetsen en maken, testen, verbeteren en dan weer maken en testen.${op===undefined?'':` Je bent bij: ${STAPPEN[op].toLowerCase()}.`}`,'10 10 620 306');
}
export function beker(tekening,o,p=0){
  const M=MATERIAAL[o.materiaal],T=theeNa(o,20*p),d=o.dikte*2.4,x0=92,x1=228,y0=150,y1=336,u=(T-60)/25,thee=`rgb(${a1(176+40*u)},${a1(112-24*u)},${a1(70-40*u)})`,L=(1/(o.dikte/1000/M.lambda+.1))/10*30,q=o.deksel==='ja'?9:42;
  const pijl=(x,y,dx,dy,w)=>{const n=Math.hypot(dx,dy),a=Math.atan2(dy,dx)*180/Math.PI;return `<g transform="translate(${a1(x)} ${a1(y)}) rotate(${a1(a)})"><path d="M0 0H${a1(n)}" stroke="${VAK}" stroke-width="${w}"/><path d="M${a1(n)} ${-w-3}L${a1(n+w+6)} 0L${a1(n)} ${w+3}z" fill="${VAK}"/></g>`;};
  let s=`<rect x="0" y="${a1(y1+d)}" width="320" height="${a1(400-y1-d)}" fill="#e2e8ee"/>`
    +`<path d="M${a1(x0-d)} ${y0-8}H${x0}V${y1}H${x1}V${y0-8}H${a1(x1+d)}V${a1(y1+d)}H${a1(x0-d)}Z" fill="${M.kleur}" stroke="${INK}" stroke-width="1.8"/>`
    +`<path d="M${x0} ${y0+22}H${x1}V${y1}H${x0}Z" fill="${thee}"/><path d="M${x0} ${y0-8}V${y1}H${x1}V${y0-8}" fill="none" stroke="${INK}" stroke-width="4"/>`
    +(o.deksel==='ja'?`<rect x="${a1(x0-d-3)}" y="${y0-24}" width="${a1(x1-x0+2*d+6)}" height="16" rx="5" fill="#5b7ea6" stroke="${INK}" stroke-width="1.8"/>`:[126,160,194].map(x=>`<path d="M${x} ${y0+8}q-10-14 0-28q10-14 0-28" fill="none" stroke="#a9bcc8" stroke-width="4"/>`).join(''))
    +pijl(160,y0-34,0,-q,o.deksel==='ja'?3:9)+pijl(x1+d+6,250,L,0,3+L/6)+pijl(x0-d-6,250,-L,0,3+L/6)
    +`<rect x="116" y="226" width="88" height="36" rx="8" fill="#fff" stroke="${METAAL}" stroke-width="1.5"/>`+t_(160,251,`${komma(T)} °C`,19,'middle',vet)
    +`<rect x="222" y="16" width="84" height="38" rx="9" fill="#303940"/><rect x="228" y="22" width="72" height="26" rx="5" fill="#dcefe4"/>`+t_(264,41,`${Math.round(20*p)} min`,17,'middle',vet)
    +t_(12,34,M.naam,16,'start',vet)+t_(12,56,`laag van ${o.dikte} mm`,15,'start')+t_(12,78,o.deksel==='ja'?'met deksel':'zonder deksel',15,'start')
    +`<path d="M${a1(x0-d)} 376H${a1(x1+d)}M${a1(x0-d)} 370v12M${a1(x1+d)} 370v12" fill="none" stroke="${INK}" stroke-width="1.8"/>`+`<rect x="122" y="380" width="76" height="20" fill="#e2e8ee"/>`+t_(160,396,`${komma(breedte(o),1)} cm`,15,'middle',vet);
  return tekening(s,`Doorsnede van een theebeker: ${naamOntwerp(o)}. Na ${Math.round(20*p)} minuten is de thee ${komma(T)} graden. De pijlen laten zien waar warmte weglekt.`);
}
/* tabel met de eisen en één of meer versies; kaal = zonder oordeel */
export function keuringTabel(versies,{kaal=false,woord='versie',kortEis=true}={}){
  const K=versies.map(keuring);
  return `<table class="mtab ontwerptab"><thead><tr><th>eis</th>${versies.map((o,i)=>`<th>${woord} ${i+1}<small>${naamOntwerp(o)}</small></th>`).join('')}</tr></thead><tbody>${EISEN.map((e,j)=>`<tr><td>${kortEis?KORT[e.id]:e.eis}</td>${K.map(k=>`<td class="${kaal?'':k[j].ok?'ja':'nee'}">${kaal?'':k[j].ok?'✓ ':'✗ '}${k[j].t}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
}
const KORT={warm:'thee na 20 min: minstens 75 °C',buiten:'buitenkant: hoogstens 45 °C',past:'breedte: hoogstens 9 cm',prijs:'kosten: hoogstens € 1,00'};
export const eisenLijst=()=>`<table class="mtab ontwerptab"><thead><tr><th>Eisen voor de theebeker</th></tr></thead><tbody>${EISEN.map((e,i)=>`<tr><td>${i+1}. ${e.eis}</td></tr>`).join('')}<tr><td><b>Wens:</b> een zo dun mogelijke beker.</td></tr></tbody></table>`;
/* Zelf maken: opdrachten met spullen van school of thuis */
export const ZELF=[
  ['Verpakking voor een ei','Een rauw ei blijft heel na een val van 2 m.','Alleen papier, plakband en rietjes. Je hebt 30 minuten.'],
  ['Brug van papier','De brug overspant 30 cm en draagt 500 g.','Hoogstens vijf vellen A4 en plakband.'],
  ['Koeldoosje','Een ijsblokje is na een uur nog niet gesmolten.','Het doosje is hoogstens 15 cm breed.'],
];
