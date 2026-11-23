/* =====================================================================
   Stereolab – vragen voor Oefenen. Geen DOM.
   Elke vraag bestaat uit stappen. Elke stap heeft keuzeopties; precies de
   opties met goed:true zijn goed. Afleiders zijn echte denkfouten en hebben
   een uitleg. `hulp` zegt bij welke hulpstand een stap meedoet
   (0 = Met hulp, 1 = Minder hulp, 2 = Zelfstandig). De laatste stap doet
   altijd mee.
   Getest met: node --test bronnen/tests/stereo-oefen.test.mjs
   ===================================================================== */
import * as K from './kern.js';

export const NIVEAUS=[
  {id:'herken',titel:'Chiraal centrum herkennen',zin:'Zoek C-atomen met vier verschillende groepen.',vb:'Hoeveel chirale centra heeft butaan-2-ol?'},
  {id:'prio',titel:'Prioriteiten',zin:'Zet de vier groepen in volgorde volgens de CIP-regels.',vb:'OH > CHO > CH₂OH > H'},
  {id:'rs3d',titel:'R of S in 3D',zin:'Kijk langs groep 4 en volg 1 → 2 → 3.',vb:'Draai het molecuul en bepaal R of S.'},
  {id:'wig',titel:'R of S uit een wig-streeptekening',zin:'Let op waar groep 4 staat: wig, streep of in het vlak.',vb:'Groep 4 op een wig? Draai om.'},
  {id:'fischer',titel:'R of S uit een Fischerprojectie',zin:'Horizontaal wijst naar je toe, verticaal van je af.',vb:'H horizontaal? Draai om.'},
  {id:'verband',titel:'Wat is het verband?',zin:'Identiek, enantiomeren, diastereomeren of constitutie-isomeren?',vb:'Threonine en allo-threonine'},
  {id:'mix',titel:'Alles door elkaar',zin:'Vragen uit alle niveaus.',vb:'De eindtoets van dit lab.'},
];
export const RONDE=10,BEHEERST=8;

/* ---------- hulpjes ---------- */
const kies=(r,lijst)=>lijst[Math.floor(r()*lijst.length)];
function schud(r,lijst){const a=[...lijst];for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
const MASSA={H:1,C:12,N:14,O:16,F:19,S:32,Cl:35.5,Br:80,I:127};
const ZN={H:1,C:6,N:7,O:8,F:9,S:16,Cl:17,Br:35,I:53};
const sym=(m,i)=>m.atomen[i].iso===2?'D':m.atomen[i].e;
const groepMassa=(m,c,i)=>K.tak(m,c,i).reduce((s,j)=>s+(m.atomen[j].iso||MASSA[m.atomen[j].e]),0);
const naam=(m,c,i)=>K.groepNaam(m,c,i);
function set2(m,c,i){const a=[];for(const y of m.atomen[i].buren){if(y===c)continue;const b=m.bindingen.find(x=>(x.a===i&&x.b===y)||(x.b===i&&x.a===y));for(let k=0;k<b.o;k++)a.push(sym(m,y));}
  while(a.length<3)a.push('–');return a.sort((x,y)=>(ZN[y]||0)-(ZN[x]||0)).join(', ');}
// willekeurige draaiing (alleen draaien, nooit spiegelen)
export function draaiWillekeurig(m,r){
  const u1=r(),u2=r(),u3=r(),q=[Math.sqrt(1-u1)*Math.sin(2*Math.PI*u2),Math.sqrt(1-u1)*Math.cos(2*Math.PI*u2),Math.sqrt(u1)*Math.sin(2*Math.PI*u3),Math.sqrt(u1)*Math.cos(2*Math.PI*u3)];
  const [x,y,z,w]=q,R=[[1-2*(y*y+z*z),2*(x*y-z*w),2*(x*z+y*w)],[2*(x*y+z*w),1-2*(x*x+z*z),2*(y*z-x*w)],[2*(x*z-y*w),2*(y*z+x*w),1-2*(x*x+y*y)]];
  const k=K.kopie(m);k.pos=m.pos.map(p=>R.map(rij=>rij[0]*p[0]+rij[1]*p[1]+rij[2]*p[2]));return k;
}
const CHIRAAL=()=>K.MOLECULEN.filter(d=>d.groep!=='achiraal');
const opt=(t,goed,uitleg='')=>({t,goed,uitleg});

/* ---------- 1. herkennen ---------- */
function vraagHerken(r){
  const d=kies(r,K.MOLECULEN),m=K.molecuul(d.id),cs=K.stereocentra(m);
  // C-atomen met vier enkele bindingen en hoogstens twee H's: kandidaten
  const kand=m.atomen.map((a,i)=>i).filter(i=>m.atomen[i].e==='C'&&m.atomen[i].buren.length===4&&m.atomen[i].buren.filter(y=>m.atomen[y].e==='H'&&!m.atomen[y].iso).length<=2);
  const beschrijf=c=>'C met '+m.atomen[c].buren.map(y=>naam(m,c,y)).join(', ');
  const fout=c=>{const n=m.atomen[c].buren.map(y=>naam(m,c,y)),dub=n.find((x,i)=>n.indexOf(x)!==i);return `Dit C-atoom heeft twee keer ${dub}. Dan is het geen chiraal centrum.`;};
  const keuzes=schud(r,[...cs,...schud(r,kand.filter(c=>!cs.includes(c))).slice(0,Math.max(1,3-cs.length))]);
  const welk={id:'welk',hulp:[0,1],vraag:'Welk C-atoom heeft vier verschillende groepen?',hint:'Schrijf bij elk C-atoom de vier groepen op. Zijn er twee gelijk, dan is het geen chiraal centrum.',
    opties:[...keuzes.map(c=>cs.includes(c)?opt(beschrijf(c),true,'Vier verschillende groepen: een chiraal centrum.'):opt(beschrijf(c),false,fout(c))),
      cs.length?opt('Geen van deze',false,'Kijk nog eens: één van deze C-atomen heeft vier verschillende groepen.'):opt('Geen van deze',true,'Klopt: elk C-atoom heeft minstens twee gelijke groepen.')]};
  const aantal={id:'aantal',vraag:'Hoeveel chirale centra heeft dit molecuul?',hint:'Een chiraal centrum is een C-atoom met vier verschillende groepen. Een CH₃- of CH₂-groep is het nooit.',
    opties:['0','1','2'].map(x=>opt(x,Number(x)===cs.length,Number(x)<cs.length?'Je mist er een. Kijk ook naar C-atomen in de keten met één H.':'Te veel. Heeft elk C-atoom dat je telt echt vier verschillende groepen?'))};
  return {niveau:'herken',d,m,centrum:null,beeld:{weergave:'3d',willekeurig:true},stappen:[welk,aantal]};
}

/* ---------- 2. prioriteiten ---------- */
function volgordes(r,m,c){
  const p=K.prioriteiten(m,c),t=o=>o.map(i=>naam(m,c,i)).join(' > ');
  const uit=[{o:p,goed:true,uitleg:'Klopt.'}];
  const massa=[...p].sort((a,b)=>groepMassa(m,c,b)-groepMassa(m,c,a));
  uit.push({o:massa,uitleg:'Je ordende op de massa van de hele groep. Kijk naar het atoomnummer van het eerste atoom. Bij gelijk: vergelijk de set atomen erachter.'});
  const aantal=[...p].sort((a,b)=>K.tak(m,c,b).length-K.tak(m,c,a).length);
  uit.push({o:aantal,uitleg:'Je telde het aantal atomen in de groep. Dat telt niet: het eerste verschil in atoomnummer beslist.'});
  for(let i=0;i<3;i++){const o=[...p];[o[i],o[i+1]]=[o[i+1],o[i]];
    const a=p[i],b=p[i+1],z=(m.atomen[a].iso||0)!==(m.atomen[b].iso||0)&&m.atomen[a].e===m.atomen[b].e;
    uit.push({o,uitleg:z?`${naam(m,c,a)} gaat voor ${naam(m,c,b)}: hetzelfde atoomnummer, maar een hoger massagetal.`
      :m.atomen[a].e!==m.atomen[b].e?`${naam(m,c,a)} gaat voor ${naam(m,c,b)}: ${sym(m,a)} (${ZN[m.atomen[a].e]}) heeft een hoger atoomnummer dan ${sym(m,b)} (${ZN[m.atomen[b].e]}).`
      :`${naam(m,c,a)} gaat voor ${naam(m,c,b)}: vergelijk de set atomen erachter, (${set2(m,c,a)}) tegen (${set2(m,c,b)})${K.beslisBol(m,c,a,b)>2?', en daarna de volgende laag':''}.`});}
  const gezien=new Set(),opties=[];
  for(const x of uit){const k=t(x.o);if(gezien.has(k))continue;gezien.add(k);opties.push(opt(k,!!x.goed,x.uitleg));}
  // goed + 3 afleiders, met voorrang voor de denkfouten bovenaan de lijst
  return schud(r,[opties[0],...opties.slice(1,4)]);
}
function vraagPrio(r){
  const d=kies(r,CHIRAAL()),m=K.molecuul(d.id),cs=K.stereocentra(m),c=kies(r,cs),p=K.prioriteiten(m,c);
  const groepOpties=(goed,wat)=>schud(r,p).map(i=>opt(naam(m,c,i),i===goed,i===goed?'Klopt.':
    wat==='1'?`Vergelijk de atomen direct aan het centrum: ${sym(m,goed)} (${ZN[m.atomen[goed].e]}) tegen ${sym(m,i)} (${ZN[m.atomen[i].e]}).${m.atomen[goed].e===m.atomen[i].e?' Gelijk? Kijk naar de set erachter.':''}`
    :`De laagste prioriteit heeft het atoom met het laagste atoomnummer${m.atomen.some(a=>a.iso)?' (bij gelijk: laagste massagetal)':''}.`));
  return {niveau:'prio',d,m,centrum:c,beeld:{weergave:'3d',willekeurig:true},stappen:[
    {id:'p1',hulp:[0],vraag:'Welke groep krijgt prioriteit 1?',hint:'Kijk naar het atoom dat direct aan het chirale centrum zit: hoogste atoomnummer wint.',opties:groepOpties(p[0],'1')},
    {id:'p4',hulp:[0],vraag:'Welke groep krijgt prioriteit 4?',hint:'Meestal is dat H. Staat er D, dan gaat D voor H.',opties:groepOpties(p[3],'4')},
    {id:'volgorde',vraag:'Welke volgorde klopt (1 > 2 > 3 > 4)?',hint:'Hoger atoomnummer wint. Gelijk? Vergelijk de set van drie atomen erachter, atoom voor atoom. Een dubbele binding telt dubbel.',opties:volgordes(r,m,c)},
  ]};
}

/* ---------- 3. R of S in 3D ---------- */
function rsOpties(m,c,fout){const r=K.rs(m,c);return ['R','S'].map(x=>opt(x,x===r,x===r?'Klopt.':fout));}
function vraagRS3D(r){
  const d=kies(r,CHIRAAL());let m=K.molecuul(d.id);if(r()<.5)m=K.spiegel(m);
  const c=kies(r,K.stereocentra(m)),p=K.prioriteiten(m,c);
  return {niveau:'rs3d',d,m,centrum:c,beeld:{weergave:'3d',willekeurig:true},stappen:[
    {id:'p4',hulp:[0,1],vraag:'Welke groep heeft prioriteit 4?',hint:'Het atoom met het laagste atoomnummer.',naGoed:{prio:true},
      opties:schud(r,p).map(i=>opt(naam(m,c,i),i===p[3],i===p[3]?'Klopt. De prioriteiten staan nu in het beeld.':'Dit is niet de groep met de laagste prioriteit.'))},
    {id:'langs',hulp:[0],actie:'langs',vraag:'Draai het molecuul zo dat groep 4 van je af wijst.',hint:'Klik op de knop, of draai zelf.'},
    {id:'rs',vraag:'Is het gekleurde chirale centrum R of S?',hint:'Groep 4 van je af. 1 → 2 → 3 met de klok mee: R. Tegen de klok in: S.',
      opties:rsOpties(m,c,'Kijk nog eens: wijst groep 4 echt van je af? Volg dan 1 → 2 → 3.')},
  ],naAntwoord:{langs:true,pijl:true,prio:true}};
}

/* ---------- 4. wig-streep ---------- */
function vraagWig(r){
  const kand=[];
  for(const d of CHIRAAL())for(const sp of [false,true]){const m=sp?K.spiegel(K.molecuul(d.id)):K.molecuul(d.id);
    for(const c of K.stereocentra(m))if(K.leesWig(m,c).soort4!=='lijn')kand.push({d,sp,c});}
  const k=kies(r,kand),m=k.sp?K.spiegel(K.molecuul(k.d.id)):K.molecuul(k.d.id),c=k.c,w=K.leesWig(m,c),p=K.prioriteiten(m,c);
  const plek={wig:'Op een wig (naar je toe)',streep:'Op een streep (van je af)',lijn:'In het tekenvlak'};
  return {niveau:'wig',d:k.d,m,centrum:c,beeld:{weergave:'wig',prio:[0]},stappen:[
    {id:'plek4',hulp:[0,1],vraag:`Waar staat groep 4 (${naam(m,c,p[3])})?`,hint:'Wig = dikke driehoek. Streep = gestreepte driehoek. Gewone lijn = in het vlak.',
      opties:['wig','streep','lijn'].map(x=>opt(plek[x],x===w.soort4,x===w.soort4?'Klopt.':`Kijk naar de binding tussen het chirale centrum en ${naam(m,c,p[3])}.`))},
    {id:'richting',hulp:[0],vraag:'Hoe gaat 1 → 2 → 3 in de tekening?',hint:'Volg de rode nummers. Let alleen op de plek in de tekening.',
      opties:[['met','Met de klok mee'],['tegen','Tegen de klok in']].map(([x,t])=>opt(t,x===w.richting,x===w.richting?'Klopt.':'Volg 1 → 2 → 3 nog eens in de tekening.'))},
    {id:'rs',vraag:'Is het gekleurde chirale centrum R of S?',hint:'Groep 4 op een streep: lees af. Groep 4 op een wig: lees af en draai om.',
      opties:rsOpties(m,c,w.soort4==='wig'?`Groep 4 staat op een wig en wijst naar je toe. Je leest ${w.richting==='met'?'met de klok mee':'tegen de klok in'} af: draai je antwoord om.`:`Groep 4 wijst van je af. Wat je afleest (${w.richting==='met'?'met de klok mee':'tegen de klok in'}), is meteen het antwoord.`)},
  ]};
}

/* ---------- 5. Fischer ---------- */
function vraagFischer(r){
  const kand=[];
  for(const d of K.MOLECULEN.filter(x=>x.fischer))for(const sp of [false,true]){const m=sp?K.spiegel(K.molecuul(d.id)):K.molecuul(d.id);for(const c of K.stereocentra(m))kand.push({d,sp,c});}
  const k=kies(r,kand),m=k.sp?K.spiegel(K.molecuul(k.d.id)):K.molecuul(k.d.id),c=k.c,l=K.leesFischer(m,c),p=K.prioriteiten(m,c);
  return {niveau:'fischer',d:k.d,m,centrum:c,beeld:{weergave:'fischer',prio:[0]},stappen:[
    {id:'plek4',hulp:[0,1],vraag:`Staat groep 4 (${naam(m,c,p[3])}) horizontaal of verticaal?`,hint:'Horizontaal wijst naar je toe, verticaal van je af.',
      opties:[['horizontaal','Horizontaal (naar je toe)'],['verticaal','Verticaal (van je af)']].map(([x,t])=>opt(t,x===l.soort4,x===l.soort4?'Klopt.':'Kijk in welke richting de binding naar groep 4 loopt.'))},
    {id:'richting',hulp:[0],vraag:'Hoe gaat 1 → 2 → 3 in de projectie?',hint:'Volg de rode nummers rond het gekleurde kruispunt.',
      opties:[['met','Met de klok mee'],['tegen','Tegen de klok in']].map(([x,t])=>opt(t,x===l.richting,x===l.richting?'Klopt.':'Volg 1 → 2 → 3 nog eens.'))},
    {id:'rs',vraag:'Is het gekleurde chirale centrum R of S?',hint:'Groep 4 horizontaal (naar je toe): lees af en draai om. Verticaal: lees af.',
      opties:rsOpties(m,c,l.soort4==='horizontaal'?'Groep 4 staat horizontaal en wijst naar je toe: draai je antwoord om.':'Groep 4 staat verticaal en wijst van je af: wat je afleest, is het antwoord.')},
  ]};
}

/* ---------- 6. verband ---------- */
const PAREN={
  diastereomeren:[['threonine','allo-threonine'],['dibroombutaan-rr','dibroombutaan-meso'],['wijnsteenzuur','wijnsteenzuur-meso'],['efedrine','pseudo-efedrine']],
  constitutie:[['butaan-2-ol','butaan-1-ol'],['butaan-2-ol','2-methylpropaan-1-ol'],['pentaan-3-ol','2-methylbutaan-1-ol']],
};
function vraagVerband(r){
  const soort=kies(r,['identiek','enantiomeren','diastereomeren','constitutie']);
  let a,b;
  if(soort==='identiek'){const d=kies(r,[...CHIRAAL(),...CHIRAAL(),K.MOLECULEN.find(x=>x.id==='wijnsteenzuur-meso')]);a=K.molecuul(d.id);b=d.id.endsWith('meso')?K.spiegel(a):K.kopie(a);}
  else if(soort==='enantiomeren'){const d=kies(r,CHIRAAL().filter(x=>!K.isMeso(K.molecuul(x.id))));a=K.molecuul(d.id);b=K.spiegel(a);}
  else{const [x,y]=kies(r,PAREN[soort]);a=K.molecuul(x);b=K.molecuul(y);if(r()<.5)[a,b]=[b,a];if(soort==='diastereomeren'&&r()<.3){a=K.spiegel(a);b=K.spiegel(b);}}
  b=draaiWillekeurig(b,r);if(r()<.5)a=draaiWillekeurig(a,r);
  const juist=K.verband(a,b);
  const T={identiek:'Identiek (dezelfde stof)',enantiomeren:'Enantiomeren',diastereomeren:'Diastereomeren',constitutie:'Constitutie-isomeren'};
  const U={identiek:'Identiek kan alleen als alle chirale centra gelijk zijn (of het een mesovorm is).',enantiomeren:'Enantiomeren zijn elkaars spiegelbeeld: álle chirale centra zijn omgekeerd.',
    diastereomeren:'Diastereomeren hebben dezelfde atoomvolgorde, maar zijn geen spiegelbeelden.',constitutie:'Constitutie-isomeren hebben dezelfde formule, maar de atomen zitten in een andere volgorde.'};
  const zelfdeF=K.formule(a)===K.formule(b),zelfdeC=K.constitutie(a)===K.constitutie(b);
  return {niveau:'verband',m:a,paar:b,centrum:null,beeld:{weergave:'3d',paar:true},stappen:[
    {id:'formule',hulp:[0],vraag:'Hebben A en B dezelfde molecuulformule?',hint:'Tel de atomen per soort.',
      opties:[opt('Ja',zelfdeF,zelfdeF?`Klopt: allebei ${K.formule(a)}.`:''),opt('Nee',!zelfdeF,'Tel de atomen nog eens.')]},
    {id:'volgorde',hulp:[0,1],vraag:'Zitten de atomen in dezelfde volgorde aan elkaar?',hint:'Volg de keten: welk atoom zit waaraan vast? Draaien mag.',
      opties:[opt('Ja',zelfdeC,zelfdeC?'Klopt: het verschil zit dus alleen in de ruimtelijke bouw.':'Kijk waar de OH-groep of de vertakking zit.'),opt('Nee',!zelfdeC,zelfdeC?'Draai B: de atomen zitten in dezelfde volgorde.':'Klopt.')]},
    {id:'verband',vraag:'Wat is het verband tussen A en B?',hint:'Bepaal R of S van elk chiraal centrum in A en B. Alles omgekeerd = enantiomeren; een deel omgekeerd = diastereomeren.',
      opties:['identiek','enantiomeren','diastereomeren','constitutie'].map(x=>opt(T[x],x===juist,x===juist?'Klopt.':U[x]))},
  ],uitleg:{a:K.beschrijving(a).map(x=>x.rs).join(','),b:K.beschrijving(b).map(x=>x.rs).join(',')}};
}

/* ---------- maken ---------- */
const MAKER={herken:vraagHerken,prio:vraagPrio,rs3d:vraagRS3D,wig:vraagWig,fischer:vraagFischer,verband:vraagVerband};
export function maakVraag(niveau,r=Math.random){
  const id=niveau==='mix'?kies(r,['prio','rs3d','wig','fischer','verband']):niveau;
  return MAKER[id](r);
}
// stappen die meedoen bij een hulpstand (de laatste altijd)
export const stappenBij=(v,hulp)=>v.stappen.filter((s,i)=>i===v.stappen.length-1||!s.hulp||s.hulp.includes(hulp));

/* ---------- adaptieve hulp (LABSTIJL §5) ---------- */
export function pasHulpAan(hulp,reeks,goed){
  if(!goed)return {hulp:Math.max(0,hulp-1),reeks:0};
  reeks++;
  if(hulp===0&&reeks>=2)return {hulp:1,reeks:0};
  if(hulp===1&&reeks>=3)return {hulp:2,reeks:0};
  return {hulp,reeks};
}
