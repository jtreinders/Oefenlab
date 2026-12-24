/* =====================================================================
   Aromatische substitutie – kern (geen DOM).
   Leerlijn en gegevens: McMurry, Organic Chemistry (OpenStax), H16:
   §16.1–16.3 (bromering, nitrering, sulfonering, Friedel-Crafts),
   figuur 16.9 (grenzen van Friedel-Crafts), §16.4, tabel 16.1
   (oriëntatie bij nitrering, %) en figuur 16.12 (indeling substituenten).
   Getest met: node --test bronnen/tests/aromatische-substitutie.test.mjs
   ===================================================================== */

/* ---------- substituenten (op de ring) ---------- */
// klasse: 'op-act' (ortho/para, activerend), 'op-deact' (ortho/para, deactiverend: halogenen),
//         'm-deact' (meta, deactiverend). vp: vrij elektronenpaar op het atoom aan de ring.
// nitro: [ortho, meta, para] in % bij nitrering (tabel 16.1); null = niet in de tabel.
export const SUBSTRATEN=[
  {id:'benzeen',naam:'benzeen',y:null,yNaam:'',cond:'C₆H₆',klasse:null},
  {id:'tolueen',naam:'methylbenzeen (tolueen)',y:'CH₃',yNaam:'methyl',klasse:'op-act',vp:false,nitro:[63,3,34]},
  {id:'fenol',naam:'fenol',y:'OH',yNaam:'hydroxy',klasse:'op-act',vp:true,nitro:[50,0,50]},
  {id:'anisool',naam:'methoxybenzeen (anisool)',y:'OCH₃',yNaam:'methoxy',klasse:'op-act',vp:true,nitro:null},
  {id:'acetanilide',naam:'N-fenylethaanamide (acetanilide)',y:'NHCOCH₃',yNaam:'acetamido',klasse:'op-act',vp:true,nitro:[19,2,79]},
  {id:'chloorbenzeen',naam:'chloorbenzeen',y:'Cl',yNaam:'chloor',klasse:'op-deact',vp:true,nitro:[35,1,64]},
  {id:'broombenzeen',naam:'broombenzeen',y:'Br',yNaam:'broom',klasse:'op-deact',vp:true,nitro:[43,1,56]},
  {id:'nitrobenzeen',naam:'nitrobenzeen',y:'NO₂',yNaam:'nitro',klasse:'m-deact',vp:false,nitro:[7,91,2]},
  {id:'benzonitril',naam:'benzonitril',y:'CN',yNaam:'cyaan',klasse:'m-deact',vp:false,nitro:[17,81,2]},
  {id:'benzaldehyde',naam:'benzaldehyde',y:'CHO',yNaam:'formyl',klasse:'m-deact',vp:false,nitro:[19,72,9]},
  {id:'acetofenon',naam:'1-fenylethanon (acetofenon)',y:'COCH₃',yNaam:'acetyl',klasse:'m-deact',vp:false,nitro:[26,72,2]},
  {id:'benzoezuur',naam:'benzeencarbonzuur (benzoëzuur)',y:'CO₂H',yNaam:'carboxy',klasse:'m-deact',vp:false,nitro:[22,76,2]},
  {id:'methylbenzoaat',naam:'methylbenzoaat',y:'CO₂CH₃',yNaam:'methoxycarbonyl',klasse:'m-deact',vp:false,nitro:null},
  // nitro:null: de cijfers 28/66/6 staan in McMurry tabel 16.1 bij –CO₂CH₂CH₃ (ethylbenzoaat), niet bij
  // methylbenzoaat. Tot JT dit heeft nagekeken: geen getallen, alleen 'vooral meta' (audit r3).
];
SUBSTRATEN.forEach(s=>{if(s.y)s.cond=`C₆H₅${s.y}`;});
export const substraat=id=>SUBSTRATEN.find(s=>s.id===id);
export const KLASSE_TEKST={'op-act':'ortho/para-sturend en activerend','op-deact':'ortho/para-sturend en deactiverend','m-deact':'meta-sturend en deactiverend'};

/* ---------- reacties ---------- */
export const REACTIES=[
  {id:'brom',naam:'bromering',reagens:'Br₂, FeBr₃',e:'Br',eNaam:'Br⁺ (Br₂ geactiveerd door FeBr₃)',base:'FeBr₄',
    vorming:'FeBr₃ trekt aan Br₂. Het buitenste Br-atoom wordt zo sterk elektrofiel dat het zich gedraagt als Br⁺.'},
  {id:'chloor',naam:'chlorering',reagens:'Cl₂, FeCl₃',e:'Cl',eNaam:'Cl⁺ (Cl₂ geactiveerd door FeCl₃)',base:'FeCl₄',
    vorming:'FeCl₃ trekt aan Cl₂. Het buitenste Cl-atoom gedraagt zich als Cl⁺.'},
  {id:'nitr',naam:'nitrering',reagens:'HNO₃, H₂SO₄',e:'NO₂',eNaam:'NO₂⁺ (nitroniumion)',base:'HSO₄',
    vorming:'Zwavelzuur protoneert salpeterzuur; er gaat water af en het nitroniumion NO₂⁺ blijft over.'},
  {id:'sulf',naam:'sulfonering',reagens:'SO₃, H₂SO₄',e:'SO₃H',eNaam:'HSO₃⁺ (of SO₃)',base:'HSO₄',
    vorming:'In rokend zwavelzuur ontstaat het elektrofiel HSO₃⁺. Deze reactie is omkeerbaar: in heet, verdund zuur gaat de SO₃H-groep er weer af.'},
  {id:'alk',naam:'Friedel-Crafts-alkylering',reagens:'CH₃Cl, AlCl₃',e:'CH₃',eNaam:'CH₃⁺ (methylkation, via AlCl₃)',base:'AlCl₄',fc:true,
    vorming:'AlCl₃ haalt Cl⁻ weg van het alkylhalogenide; er ontstaat een carbokation (of een complex dat zich zo gedraagt).'},
  {id:'acyl',naam:'Friedel-Crafts-acylering',reagens:'CH₃COCl, AlCl₃',e:'COCH₃',eNaam:'CH₃CO⁺ (acyliumion)',base:'AlCl₄',fc:true,
    vorming:'AlCl₃ haalt Cl⁻ weg van het zuurchloride; het acyliumion is door resonantie gestabiliseerd en legt zich niet om.'},
];
export const reactie=id=>REACTIES.find(r=>r.id===id);

/* ---------- voorspelling ---------- */
export function voorspel(sid,rid){
  const s=substraat(sid),r=reactie(rid);
  // figuur 16.9: geen Friedel-Crafts bij een sterk elektronenzuigende groep (C=O, NO₂, CN, ...)
  if(r.fc&&s.klasse==='m-deact')return {s,r,reactie:false,
    reden:`Geen reactie. Friedel-Crafts lukt niet als de ring een sterk elektronenzuigende groep heeft (hier ${s.y}): de ring is te elektronenarm (figuur 16.9).`};
  // OH, OCH₃ en NHCOCH₃ binden met hun vrije elektronenpaar aan AlCl₃; daar zegt dit lab niets over
  // Uitzondering: de acylering van anisool tot 4-methoxyacetofenon is een standaardvoorbeeld (Clayden).
  const anisoolAcyl=sid==='anisool'&&rid==='acyl';
  if(r.fc&&s.vp&&s.klasse==='op-act'&&!anisoolAcyl)return {s,r,reactie:null,
    reden:`Geen voorspelling in dit lab. ${s.y} heeft een vrij elektronenpaar dat zich aan AlCl₃ kan binden; dat maakt Friedel-Crafts hier lastig.`};
  const plek=!s.klasse?'overal gelijk (alle zes posities zijn gelijk)':s.klasse==='m-deact'?'meta':'ortho en para';
  const snelheid=!s.klasse?'—':s.klasse==='op-act'?'sneller dan benzeen':'langzamer dan benzeen';
  const prod=!s.y?`C₆H₅${r.e}`:`C₆H₄(${s.y})${r.e}, ${anisoolAcyl?'vooral para (4-methoxyacetofenon)':s.klasse==='m-deact'?'vooral meta':'vooral ortho en para'}`;
  const naam=!s.y?{brom:'broombenzeen',chloor:'chloorbenzeen',nitr:'nitrobenzeen',sulf:'benzeensulfonzuur',alk:'methylbenzeen (tolueen)',acyl:'1-fenylethanon (acetofenon)'}[rid]:null;
  let extra='';
  if(rid==='alk')extra=' Let op: het product reageert sneller dan de uitgangsstof, dus er treedt vaak polyalkylering op. Bij langere alkylgroepen kan het carbokation omleggen.';
  if(rid==='acyl')extra=' Het product (een keton) is deactiverend: er komt maar één acylgroep op.';
  if(anisoolAcyl)extra+=' Bij anisool ontstaat vooral het para-product, 4-methoxyacetofenon: de grote acylgroep komt moeilijk op ortho.';
  if(rid==='sulf')extra=' Sulfonering is omkeerbaar.';
  const tabel=rid==='nitr'&&s.nitro?{o:s.nitro[0],m:s.nitro[1],p:s.nitro[2]}:null;
  return {s,r,reactie:true,plek,snelheid,prod,naam,tabel,
    reden:`${!s.klasse?'Benzeen heeft geen substituent: elke positie is gelijk.':`${s.y} is ${KLASSE_TEKST[s.klasse]}.`} ${r.vorming}${extra}`};
}

/* ============================================================
   MECHANISME: beelden voor de animatie (via ../additie/animatie.js)
   Ring in skeletnotatie; aanval steeds op ring-C1 (boven).
   Een o/p-sturende groep staat para (r4), een meta-sturende groep meta (r3):
   zo zie je het product dat echt ontstaat.
   ===================================================================== */
export const VIEWBOX='110 20 400 330';
const CX=300,CY=195,RR=62;
const hoek=[-90,-30,30,90,150,210];
const RING=hoek.map(a=>[CX+RR*Math.cos(a*Math.PI/180),CY+RR*Math.sin(a*Math.PI/180)]);
const A=(t,x,y,o={})=>({t,x,y,...o});
function ring(plus){ // ring-atomen; plus = index (0..5) met de positieve lading
  const at={};RING.forEach(([x,y],i)=>{at['r'+(i+1)]=A('',x,y,{q:plus===i?'+':undefined,lq:[(CX-x)*.42,(CY-y)*.42]});});return at;}
const ringBind=(dubbel)=>[[1,2],[2,3],[3,4],[4,5],[5,6],[6,1]].map(([a,b])=>['r'+a,'r'+b,dubbel.some(d=>(d[0]===a&&d[1]===b)||(d[0]===b&&d[1]===a))?2:1]);
const buiten=(i,f=1.75)=>[CX+(RING[i][0]-CX)*f,CY+(RING[i][1]-CY)*f];
export function mechanisme(sid,rid){
  const v=voorspel(sid,rid);if(!v.reactie)return null;
  const s=v.s,r=v.r;
  const yi=!s.klasse?null:s.klasse==='m-deact'?2:3;  // r3 = meta, r4 = para
  const yAf=yi===3?1.85:1.75;
  const Y=yi==null?{}:{Y:A(s.y,...buiten(yi,yAf),{klein:true,anker:yi===2?'begin':undefined})};
  const Yb=yi==null?[]:[['r'+(yi+1),'Y',1]];
  const E=r.e,B=r.base;
  const top=[CX,RING[0][1]-52];
  const f=[];
  const kek=[[1,2],[3,4],[5,6]];
  // 0: aanval van E⁺ op de π-elektronen
  f.push({atomen:{...ring(null),...Y,H:A('H',top[0],top[1]),E:A(E,392,62,{q:'+',klein:true})},bindingen:[...ringBind(kek),...Yb,['r1','H',1]],
    pijlen:[{van:['b','r1','r2'],naar:['a','E'],bocht:-.6}],
    tekst:`Stap 1. ${r.vorming} De π-elektronen van de ring vallen het elektrofiel aan. De ring verliest even zijn aromatische stabiliteit: dit is de langzame stap.`});
  const sig=(plus,dub,pijlen,tekst,extra={})=>({atomen:{...ring(plus),...Y,H:A('H',258,86),E:A(E,342,86,{klein:true}),...extra.at},
    bindingen:[...ringBind(dub),...(extra.yb||Yb),['r1','H',1],['r1','E',1]],pijlen,tekst});
  const yTekst=(pos)=>{
    if(yi==null)return '';
    if(s.klasse==='m-deact')return ' De + komt nooit op het C-atoom met '+s.y+'. Bij aanval op ortho of para zou dat wél gebeuren, en '+s.y+' trekt elektronen weg: dat is extra ongunstig. Daarom meta.';
    if(pos!==3)return '';
    return s.vp?` Nu staat de + op het C-atoom met ${s.y}. Het vrije elektronenpaar van ${s.y} kan helpen.`:` Nu staat de + op het C-atoom met CH₃: een tertiair carbokation, extra stabiel. Daarom ortho/para.`;};
  f.push(sig(1,[[3,4],[5,6]],[{van:['b','r3','r4'],naar:['b','r2','r3'],bocht:-.7}],
    'Stap 2. Er is een carbokation ontstaan (het σ-complex of areniumion). C1 heeft nu vier bindingen. De positieve lading is verdeeld over drie C-atomen; de pijlen laten de resonantie zien.'));
  const naPara=s.vp&&yi===3;
  f.push(sig(3,[[2,3],[5,6]],naPara?[{van:['a','Y'],naar:['b','r4','Y'],bocht:-.8}]:[{van:['b','r5','r6'],naar:['b','r4','r5'],bocht:-.7}],
    'Resonantievorm 2: de + staat nu tegenover C1 (para-positie).'+yTekst(3)));
  if(naPara)f.push(sig(null,[[2,3],[5,6]],[{van:['b','r4','Y'],naar:['a','Y'],bocht:-.8},{van:['b','r5','r6'],naar:['b','r4','r5'],bocht:-.7}],
    `Extra resonantievorm: ${s.y} geeft een elektronenpaar aan de ring. Nu heeft elk atoom een octet. Deze vorm maakt het σ-complex stabieler. ${s.klasse==='op-deact'?'Bij halogenen is dit effect zwak; omdat ze ook elektronen wegtrekken, zijn ze toch deactiverend.':'Daarom is '+s.y+' activerend en ortho/para-sturend.'}`,
    {at:{Y:A(s.y,...buiten(3,yAf),{klein:true,q:'+'})},yb:[['r4','Y',2]]}));
  f.push(sig(5,[[2,3],[4,5]],[{van:['a','B'],naar:['a','H'],bocht:.3},{van:['b','r1','H'],naar:['b','r1','r6'],bocht:.8}],
    `Resonantievorm 3: de + op het andere ortho-C-atoom.${yTekst(5)} Stap 3. Een base (${B}⁻) neemt H⁺ weg van C1. De ring wordt weer aromatisch.`,
    {at:{B:A(B,165,78,{q:'-',klein:true,anker:'eind'})}}));
  // Bij FeBr₄⁻, FeCl₄⁻ en AlCl₄⁻ neemt een halogeenatoom de H mee; het lewiszuur komt los terug.
  const los={'FeBr₄':['FeBr₃','Br'],'FeCl₄':['FeCl₃','Cl'],'AlCl₄':['AlCl₃','Cl']}[B];
  const rest=los?{B:A(los[0],165,128,{klein:true,anker:'eind'}),Hal:A(los[1],168,78,{klein:true})}:{B:A(B,165,78,{klein:true,anker:'eind'})};
  f.push({atomen:{...ring(null),...Y,H:A('H',212,78),E:A(E,top[0],top[1],{klein:true}),...rest},
    bindingen:[...ringBind([[1,6],[2,3],[4,5]]),...Yb,['r1','E',1],[los?'Hal':'B','H',1]],
    tekst:`Product: ${v.naam||v.prod}. De ring is weer aromatisch. Netto is één H vervangen door ${E}: substitutie.${s.klasse?(s.klasse==='m-deact'?' De nieuwe groep zit meta ten opzichte van '+s.y+'.':' Hier zie je het para-product; ook ortho ontstaat.'):''}${los?` Ook ontstaat H${los[1]}. De katalysator ${los[0]} komt vrij en kan opnieuw meedoen.`:''}`});
  return f;
}
