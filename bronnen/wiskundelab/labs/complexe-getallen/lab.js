/* Rekenen met complexe getallen: optellen, vermenigvuldigen, geconjugeerde, modulus, argument en delen.
   Gebruikt delen/complexvlak.js (C, mul, cz, vlak, …). Vervolg op Imaginaire getallen. */
const min=(a,b)=>C(a.re-b.re,a.im-b.im);
const som=(a,b)=>C(a.re+b.re,a.im+b.im);
const conj=z=>C(z.re,-z.im);
const deel=(a,b)=>{const n=b.re*b.re+b.im*b.im;return C((a.re*b.re+a.im*b.im)/n,(a.im*b.re-a.re*b.im)/n);};
const argD=z=>Math.atan2(z.im,z.re)*180/Math.PI;
const hoek=g=>`${nl(r1(g))}°`;
const ZET='Vul het reële deel en het getal voor i in. Bij 4 − i is dat 4 en −1.';
const VELDEN=z=>[{l:'reëel deel',a:z.re,toon:nl(z.re)},{l:'imaginair deel (het getal voor i)',a:z.im,toon:nl(z.im)}];
// schaal zodat alle punten in beeld passen
const past=(...ps)=>Math.min(1,4.6/Math.max(1,...ps.flatMap(p=>[Math.abs(p.re),Math.abs(p.im)])));
const nz=(lo,hi)=>{let k=0;while(!k)k=rnd(lo,hi);return k;};
// Een hoek in graden telt goed als hij op een veelvoud van 360° na klopt.
const hoekVeld=(l,g,tol=.06)=>({l,a:g,toon:nl(r1(g)),e:'°',tekst:true,check:t=>{const w=getal(t);if(w==null)return false;const d=((w-g)%360+540)%360-180;return Math.abs(d)<=tol;}});
const KWADRANT=z=>z.re>0?(z.im>0?'rechtsboven':'rechtsonder'):(z.im>0?'linksboven':'linksonder');
const kies2=()=>[C(nz(-3,3),nz(-3,3)),C(nz(-3,3),nz(-3,3))];

/* ---------- Oefenen ---------- */
function vOptel(){
  const [z,w]=kies2(),plus=Math.random()<.6,r=plus?som(z,w):min(z,w),op=plus?'+':'−';
  return {tag:plus?'optellen':'aftrekken',ask:plus?'Optellen is verschuiven: tel de reële delen op en de imaginaire delen.':'Aftrekken: trek de reële delen af en de imaginaire delen.',big:`${haak(z)} ${op} ${haak(w)} = ?`,cap:[plus?'Optellen':'Aftrekken',plus?'z + w: schuif z op met w.':'z − w: de pijl van w naar z.'],
    scene:fa=>{const klaar=fa>=2,s=past(z,w,r),beeld=t=>{
      // optellen: w schuift naar de punt van z; aftrekken: de pijl van w naar z schuift naar 0
      const v=plus?C(z.re*t,z.im*t):C(w.re*(1-t),w.im*(1-t)),e=plus?som(v,w):som(v,min(z,w)),af=klaar&&t>=1;
      return vlak({s,pijlen:[{z},{z:w,kleur:AMB},...(klaar?[{van:v,z:e,kleur:plus?AMB:INKT,stippel:!af}]:[])],
      vlakken:af&&plus?[{pts:[C(0),z,r,w]}]:[],punten:[{z,t:`z = ${cz(z)}`,links:z.re<0},{z:w,t:`w = ${cz(w)}`,kleur:AMB,links:w.re<0},...(af?[{z:r,t:cz(r),kleur:INKT,links:r.re<0}]:[])],
      alt:klaar?`z ${op} w = ${cz(r)}`:`z = ${cz(z)} en w = ${cz(w)}`});};
      return klaar?beweeg(beeld,2000):beeld(0);},
    steps:[{t:'Reken het reële deel uit',tussen:true,type:'getal',hint:`De reële delen zijn ${nl(z.re)} en ${nl(w.re)}.`,velden:[{l:'reëel deel',a:r.re}],tip:`${nl(z.re)} ${op} ${haak(C(w.re))}`,uit:`Reëel deel: ${nl(r.re)}`},
      {t:'Schrijf de uitkomst op',type:'getal',hint:ZET,velden:VELDEN(r),
        diagFn:w2=>!plus&&w2[0]===r.re&&w2[1]===z.im+w.im?'Let op: je moet ook de imaginaire delen aftrekken.':'',tip:`(${nl(z.re)} ${op} ${haak(C(w.re))}) + (${nl(z.im)} ${op} ${haak(C(w.im))})i`,uit:`${haak(z)} ${op} ${haak(w)} = ${cz(r)}`}],
    res:`${haak(z)} ${op} ${haak(w)} = ${cz(r)}`};
}
function vMaal(){
  const [z,w]=kies2(),r=mul(z,w),t2=-z.im*w.im;
  return {tag:'vermenigvuldigen',ask:'Werk de haakjes uit, net als bij (a + b)(c + d). Gebruik i² = −1.',big:`${haak(z)} · ${haak(w)} = ?`,cap:['Vermenigvuldigen','De afstanden worden vermenigvuldigd, de hoeken opgeteld.'],
    scene:fa=>{const klaar=fa>=2,s=past(z,w,r),beeld=t=>{const u=mul(z,deelW(w,t));return vlak({s,pijlen:[{z},{z:w,kleur:AMB},...(klaar?[{z:u,kleur:INKT}]:[])],hoeken:klaar?[{z,r:.7},{z:u,r:1.1,kleur:INKT}]:[],
      punten:[{z,t:`z = ${cz(z)}`,links:z.re<0},{z:w,t:`w = ${cz(w)}`,kleur:AMB,links:w.re<0},...(klaar?[{z:u,t:t>=1?cz(r):'',kleur:INKT,links:r.re<0}]:[])],alt:klaar?`z · w = ${cz(r)}`:`z = ${cz(z)} en w = ${cz(w)}`});};
      return klaar?beweeg(beeld,2200):beeld(0);},
    steps:[{t:'Welk getal geeft de term met i²?',tussen:true,type:'getal',hint:`De term met i² is ${nl(z.im)}i · ${haak(C(0,w.im))} = ${nl(z.im*w.im)}i². Vervang i² door −1.`,velden:[{l:'term met i²',a:t2}],
        diag:t2?[[-t2,'Vergeet niet: i² = −1. Het teken draait om.']]:[],tip:`${nl(z.im*w.im)} · −1`,uit:`${nl(z.im*w.im)}i² = ${nl(t2)}`},
      {t:'Schrijf de uitkomst op',type:'getal',hint:`Vier termen: ${nl(z.re)} · ${haak(C(w.re))}, ${nl(z.re)} · ${haak(C(0,w.im))}, ${cz(C(0,z.im))} · ${haak(C(w.re))} en de term met i². Tel de gewone getallen bij elkaar en de termen met i.`,velden:VELDEN(r),
        diagFn:v=>v[0]===z.re*w.re+z.im*w.im&&v[1]===r.im?'Het reële deel klopt niet. Gebruik i² = −1.':v[0]===z.re*w.re&&v[1]===z.im*w.im?'Je vermenigvuldigde alleen de reële delen en de imaginaire delen. Werk alle vier de termen uit.':'',
        tip:`(${nl(z.re*w.re)} ${t2<0?'−':'+'} ${nl(Math.abs(t2))}) + (${nl(z.re*w.im)} ${z.im*w.re<0?'−':'+'} ${nl(Math.abs(z.im*w.re))})i`,uit:`${haak(z)} · ${haak(w)} = ${cz(r)}`}],
    res:`${haak(z)} · ${haak(w)} = ${cz(r)}`};
}
function vConj(){
  const z=C(nz(-4,4),nz(-4,4)),c=conj(z),p=z.re**2+z.im**2;
  const opts=[[c,true],[C(-z.re,z.im),false],[C(-z.re,-z.im),false],[C(z.im,z.re),false]];
  const gezien=new Set();
  return {tag:'geconjugeerde',ask:`De geconjugeerde van z = a + bi is z̄ = a − bi: het spiegelbeeld in de reële as.`,big:`z = ${cz(z)}. Wat is z̄ en wat is z · z̄?`,cap:['Geconjugeerde','Spiegelen in de reële as.'],
    scene:fa=>vlak({punten:[{z,t:`z = ${cz(z)}`,links:z.re<0},...(fa>=1?[{z:c,t:`z̄ = ${cz(c)}`,kleur:AMB,links:z.re<0}]:[])],vlakken:fa>=1?[{pts:[z,c]}]:[],alt:fa>=1?`z en z̄ = ${cz(c)} gespiegeld in de reële as`:`Het punt z = ${cz(z)}`}),
    steps:[{t:'Kies z̄',tussen:true,type:'keuze',hint:'Het reële deel blijft gelijk. Het teken van het imaginaire deel draait om.',
        opts:hussel(opts.filter(([o])=>{const t=cz(o);if(gezien.has(t))return false;gezien.add(t);return true;}).map(([o,ok])=>({t:cz(o),ok,f:'Bij z̄ blijft het reële deel gelijk en draait alleen het teken van het imaginaire deel om.'}))),uit:`z̄ = ${cz(c)}`},
      {t:'Bereken z · z̄',type:'getal',hint:'(a + bi)(a − bi) = a² − b²i² = a² + b². Er blijft een gewoon getal over.',velden:[{l:'z · z̄',a:p}],
        diag:[[z.re**2-z.im**2,'Gebruik i² = −1: −b²i² wordt + b².'],[z.re+z.im,'Kwadrateer de delen en tel ze op.']].filter(d=>d[0]!==p),tip:`${nl(z.re)}² + ${haak(C(z.im))}²`,uit:`z · z̄ = ${nl(z.re)}² + ${haak(C(z.im))}² = ${nl(p)}`}],
    res:`z = ${cz(z)}: z̄ = ${cz(c)}, z · z̄ = ${nl(p)}`};
}
function vMod(){
  const tr=kies([[3,4],[4,3],[6,8],[5,12],[8,6],[1,2],[2,3],[1,3],[2,2],[3,1]]),z=C(tr[0]*kies([1,-1]),tr[1]*kies([1,-1])),m=absC(z),heel=Number.isInteger(m);
  return {tag:'modulus',ask:'De modulus |z| is de afstand van z tot 0. Reken hem uit met Pythagoras.',big:`Bereken |${cz(z)}|${heel?'':'. Rond af op twee decimalen'}.`,cap:['Modulus','|a + bi| = √(a² + b²)'],
    scene:fa=>vlak({s:past(z),pijlen:[{z}],vlakken:[{pts:[C(0),C(z.re),z]}],punten:[{z,t:cz(z),links:z.re<0}],hoeken:[],alt:fa>=1?`De afstand van ${cz(z)} tot 0 is ${nl(r2(m))}`:`Het punt ${cz(z)} met een rechthoekige driehoek`}),
    steps:[{t:'Bereken de modulus',type:'getal',hint:`De rechthoekszijden zijn ${nl(Math.abs(z.re))} en ${nl(Math.abs(z.im))}. De modulus is de schuine zijde.`,velden:[{l:'|z|',a:m,tol:heel?.005:.0051,toon:nl(r2(m))}],
      diag:[[Math.abs(z.re)+Math.abs(z.im),'Je telde de delen op. Gebruik Pythagoras: kwadrateren, optellen, wortel.'],[m*m,'Neem nog de wortel.']].filter(d=>Math.abs(d[0]-m)>.01),tip:`√(${nl(z.re)}² + ${haak(C(z.im))}²)`,uit:`|${cz(z)}| = √${nl(m*m)}${heel?' = '+nl(m):' ≈ '+nl(r2(m))}`}],
    res:`|${cz(z)}| ${heel?'=':'≈'} ${nl(r2(m))}`};
}
function vArg(){
  const z=C(nz(-4,4),nz(-4,4)),g=argD(z),ruw=Math.atan(z.im/z.re)*180/Math.PI,kw=KWADRANT(z);
  return {tag:'argument',ask:'Het argument arg(z) is de hoek tussen de positieve reële as en de pijl naar z. Linksom is positief.',big:`Bereken arg(${cz(z)}) in graden, op één decimaal.`,cap:['Argument','tan(hoek) = b / a, maar let op het kwadrant.'],
    scene:fa=>vlak({pijlen:[{z}],hoeken:[{z,r:.9,tekst:fa>=2?hoek(g):'?'}],punten:[{z,t:cz(z),links:z.re<0}],alt:fa>=2?`arg(${cz(z)}) = ${hoek(g)}`:`De pijl naar ${cz(z)}`}),
    steps:[{t:'In welk kwadrant ligt z?',tussen:true,type:'keuze',hint:'Kijk naar de tekens van het reële en het imaginaire deel.',
        opts:hussel(['rechtsboven','linksboven','linksonder','rechtsonder'].map(t=>({t,ok:t===kw,f:'Reëel deel positief is rechts, negatief is links. Imaginair deel positief is boven.'}))),uit:`${cz(z)} ligt ${kw}.`},
      {t:'Bereken het argument',type:'getal',hint:z.re>0?'Rechts van de imaginaire as: arg(z) = tan⁻¹(b / a).':'Links van de imaginaire as geeft tan⁻¹(b / a) de verkeerde kant. Tel er 180° bij op (of trek 180° af).',velden:[hoekVeld('arg(z)',g)],
        diagFn:v=>z.re<0&&Math.abs(v[0]-ruw)<.06?'Je rekenmachine geeft de hoek aan de verkeerde kant van 0. Links van de imaginaire as tel je 180° bij tan⁻¹(b / a).':Math.abs(v[0]-(90-g))<.06?'Je deelde a door b. Het is tan⁻¹(b / a).':'',
        tip:`tan⁻¹(${nl(z.im)} / ${haak(C(z.re))})${z.re<0?' + 180°':''}`,uit:`arg(${cz(z)}) = ${hoek(g)}${g<0?` (of ${hoek(g+360)})`:''}`}],
    res:`arg(${cz(z)}) = ${hoek(g)}`};
}
function vDeel(){
  const q=C(nz(-3,3),rnd(-3,3)),w=C(nz(-2,2),nz(-2,2)),z=mul(q,w),n=w.re**2+w.im**2,t=mul(z,conj(w));
  return {tag:'delen',ask:'Vermenigvuldig teller en noemer met de geconjugeerde van de noemer. Dan wordt de noemer een gewoon getal.',big:`${haak(z)} : ${haak(w)} = ?`,cap:['Delen','Delen: afstanden delen, hoeken aftrekken.'],
    scene:fa=>{const klaar=fa>=3;return vlak({pijlen:[{z},{z:w,kleur:AMB},...(klaar?[{z:q,kleur:INKT}]:[])],punten:[{z,t:`z = ${cz(z)}`,links:z.re<0},{z:w,t:`w = ${cz(w)}`,kleur:AMB,links:w.re<0},...(klaar?[{z:q,t:cz(q),kleur:INKT,links:q.re<0}]:[])],
      s:past(z,w,q),alt:klaar?`z : w = ${cz(q)}`:`z = ${cz(z)} en w = ${cz(w)}`});},
    steps:[{t:'Bereken de nieuwe noemer w · w̄',tussen:true,type:'getal',hint:`w̄ = ${cz(conj(w))}. w · w̄ = a² + b².`,velden:[{l:'w · w̄',a:n}],diag:[[w.re**2-w.im**2,'Gebruik i² = −1: het wordt a² + b².']].filter(d=>d[0]!==n),tip:`${nl(w.re)}² + ${haak(C(w.im))}²`,uit:`${haak(w)} · ${haak(conj(w))} = ${nl(n)}`},
      {t:'Bereken de nieuwe teller z · w̄',tussen:true,type:'getal',hint:`Vermenigvuldig ${haak(z)} met ${haak(conj(w))}. Gebruik i² = −1.`,velden:VELDEN(t),tip:`${haak(z)} · ${haak(conj(w))}`,uit:`${haak(z)} · ${haak(conj(w))} = ${cz(t)}`},
      {t:'Deel door de noemer',type:'getal',hint:`Deel het reële en het imaginaire deel van de teller door ${nl(n)}.`,velden:VELDEN(q),
        diagFn:v=>v[0]===t.re&&v[1]===t.im?`Deel nog door de noemer ${nl(n)}.`:'',tip:`(${cz(t)}) : ${nl(n)}`,uit:`${haak(z)} : ${haak(w)} = ${cz(q)}. Controle: ${haak(q)} · ${haak(w)} = ${cz(z)}.`}],
    res:`${haak(z)} : ${haak(w)} = ${cz(q)}`};
}
function vPool(){
  const r1_=kies([1,1.5,2,3]),r2_=kies([1.5,2,2.5,3]),g1=kies([15,30,45,60,75,90,120,135,150]),g2=kies([15,30,45,60,90,120,-30,-45,-60]);
  const rr=r1_*r2_,gg=((g1+g2+540)%360)-180===-180?180:((g1+g2+540)%360)-180,P=(r,g)=>C(r*Math.cos(g*Math.PI/180),r*Math.sin(g*Math.PI/180)),z=P(r1_,g1),w=P(r2_,g2),u=P(rr,gg);
  const s=rr>4.5?4.5/rr:1;
  return {tag:'meetkundig vermenigvuldigen',ask:`|z| = ${nl(r1_)}, arg(z) = ${g1}°. |w| = ${nl(r2_)}, arg(w) = ${g2}°.`,big:'Bereken |z · w| en arg(z · w).',cap:['Vermenigvuldigen in het vlak','Afstanden vermenigvuldigen, hoeken optellen.'],
    scene:fa=>vlak({s,pijlen:[{z},{z:w,kleur:AMB},...(fa>=1?[{z:u,kleur:INKT}]:[])],hoeken:[{z,r:.6,tekst:`${g1}°`},{z:w,r:.95,kleur:AMB,tekst:`${g2}°`},...(fa>=1?[{z:u,r:1.35,kleur:INKT,tekst:`${gg}°`}]:[])],
      punten:[{z,t:'z'},{z:w,t:'w',kleur:AMB},...(fa>=1?[{z:u,t:'z · w',kleur:INKT,links:u.re<0}]:[])],alt:fa>=1?`z · w heeft modulus ${nl(rr)} en argument ${gg}°`:'De pijlen naar z en w'}),
    steps:[{t:'Bereken modulus en argument van z · w',type:'getal',hint:'Vermenigvuldigen: de moduli vermenigvuldigen en de argumenten optellen.',velden:[{l:'|z · w|',a:rr},hoekVeld('arg(z · w)',gg,.5)],
      diagFn:v=>Math.abs(v[0]-(r1_+r2_))<.01&&r1_+r2_!==rr?'De moduli vermenigvuldig je, niet optellen.':Math.abs(v[1]-g1*g2)<.5?'De argumenten tel je op, niet vermenigvuldigen.':'',tip:`${nl(r1_)} × ${nl(r2_)} en ${g1}° + ${g2<0?'('+g2+'°)':g2+'°'}`,uit:`|z · w| = ${nl(rr)} en arg(z · w) = ${gg}°${g1+g2!==gg?` (${g1+g2}° is dezelfde richting)`:''}`}],
    res:`|z · w| = ${nl(rr)}, arg = ${gg}°`};
}
const LEVELS=[
  {id:1,title:'Optellen en aftrekken',desc:'Tel de reële delen en de imaginaire delen apart op. In het vlak is dat verschuiven.',ex:'(2 + i) + (1 + 3i) = 3 + 4i',maak:vOptel},
  {id:2,title:'Vermenigvuldigen',desc:'Werk de haakjes uit en gebruik i² = −1.',ex:'(2 + i)(1 + 3i) = −1 + 7i',maak:vMaal},
  {id:3,title:'Geconjugeerde',desc:'Spiegel in de reële as. z · z̄ is altijd een gewoon getal.',ex:'z = 3 + 2i, z̄ = 3 − 2i',maak:vConj},
  {id:4,title:'Modulus',desc:'De afstand tot 0, met Pythagoras.',ex:'|3 + 4i| = 5',maak:vMod},
  {id:5,title:'Argument',desc:'De hoek met de positieve reële as. Let op het kwadrant.',ex:'arg(−3 + 3i) = 135°',maak:vArg},
  {id:6,title:'Delen',desc:'Vermenigvuldig teller en noemer met de geconjugeerde van de noemer.',ex:'(5 + 5i) : (1 + 2i) = 3 − i',maak:vDeel},
  {id:7,title:'Vermenigvuldigen in het vlak',desc:'Moduli vermenigvuldigen, argumenten optellen.',ex:'2 · 3 = 6 en 30° + 45° = 75°',maak:vPool},
  {id:8,title:'Alles door elkaar',desc:'Kies zelf de goede aanpak.',ex:'mix',maak:()=>kies([vOptel,vMaal,vConj,vMod,vArg,vDeel,vPool])()},
];
const startBeeld=()=>{const z=C(2,1),w=C(1,2),r=mul(z,w);return vlak({s:.8,pijlen:[{z},{z:w,kleur:AMB},{z:r,kleur:INKT}],hoeken:[{z,r:.7},{z:r,r:1.1,kleur:INKT}],punten:[{z,t:'2 + i'},{z:w,t:'1 + 2i',kleur:AMB},{z:r,t:'(2 + i)(1 + 2i) = 5i',kleur:INKT}],alt:'2 + i keer 1 + 2i is 5i: de hoeken tellen op'});};

/* ---------- Vrij proberen ---------- */
const BEW=[['plus','z + w'],['min','z − w'],['maal','z · w'],['deel','z : w'],['conj','z̄']];
let V=(()=>{const v=lees('vrij',null);return v&&v.z&&v.w&&BEW.some(b=>b[0]===v.b)?v:{z:C(2,1),w:C(1,2),b:'maal'};})();
function vrijUitkomst(){const {z,w,b}=V;
  if(b==='deel'&&absC(w)<1e-9)return null;
  return {plus:som(z,w),min:min(z,w),maal:mul(z,w),deel:b==='deel'?deel(z,w):null,conj:conj(z)}[b];}
function vrijBeeld(){
  bewaar('vrij',V);
  const {z,w,b}=V,u=vrijUitkomst(),eenmaal=b==='conj',hs=[{k:'z',z,naam:'Punt z',t:'z'},...(eenmaal?[]:[{k:'w',z:w,naam:'Punt w',t:'w'}])];
  const o={handles:hs,pijlen:[{z},...(eenmaal?[]:[{z:w,kleur:AMB}])],punten:[],hoeken:[],vlakken:[]};
  if(u){o.punten.push({z:u,t:cz(u),kleur:INKT,links:u.re<0});
    if(b==='plus'){o.vlakken.push({pts:[C(0),z,u,w]});o.pijlen.push({van:z,z:u,kleur:AMB,stippel:true});}
    if(b==='min')o.pijlen.push({van:w,z,kleur:INKT,stippel:true},{z:u,kleur:INKT});
    if(b==='maal'||b==='deel'){o.pijlen.push({z:u,kleur:INKT});if(absC(z)>1e-9)o.hoeken.push({z,r:.6});if(absC(w)>1e-9)o.hoeken.push({z:w,r:.9,kleur:AMB});if(absC(u)>1e-9)o.hoeken.push({z:u,r:1.25,kleur:INKT});}
    if(b==='conj')o.vlakken.push({pts:[z,u]});}
  o.alt=`z = ${cz(z)}${eenmaal?'':`, w = ${cz(w)}`}. ${u?`Uitkomst ${cz(u)}`:'Delen door 0 kan niet'}`;
  TK={get:k=>[V[k].re,V[k].im],zet:(k,x,y)=>{V[k]=C(x,y);vrijBeeld();},stap:.5};
  o.s=Math.max(.35,past(z,w,...(u?[u]:[])));
  toon(vlak(o));
  const naam=BEW.find(x=>x[0]===b)[1];
  caption(esc(`${naam} = ${u?cz(u):'?'}`),u?esc(b==='maal'||b==='deel'?`Modulus ${nl(r2(absC(u)))}, argument ${absC(u)>1e-9?hoek(argD(u)):'—'}.`:'Sleep z en w in het beeld.'):'Delen door 0 kan niet. Verplaats w.');
  const rw=(a,c)=>`<tr><td>${a}</td><td>${esc(c)}</td></tr>`,info=p=>absC(p)>1e-9?`${cz(p)} · modulus ${nl(r2(absC(p)))} · argument ${hoek(argD(p))}`:'0';
  if($('#vtab'))$('#vtab').innerHTML=rw('z',info(z))+(eenmaal?'':rw('w',info(w)))+rw(naam,u?info(u):'delen door 0 kan niet');
  if($('#vuit')){const t={plus:'Tel de reële delen op en de imaginaire delen. In het beeld: schuif z op met w.',min:'Trek de delen af. In het beeld: de pijl van w naar z.',
    maal:'De moduli worden vermenigvuldigd en de argumenten opgeteld.',deel:'De moduli worden gedeeld en de argumenten afgetrokken.',conj:'Spiegel z in de reële as. z · z̄ = |z|².'}[b];$('#vuit').textContent=t;}
}
function renderVrij(){
  $('#left').innerHTML=`<section class="card">${vrijKop('<p>Sleep de punten z en w in het beeld, of gebruik Tab en de pijltjes. Kies een bewerking. Je ziet de uitkomst als punt, met de modulus en het argument.</p>','Sleep z en w en kies een bewerking.')}
    <div class="pick"><h3 id="blbl">Kies een bewerking</h3><div class="actions" role="group" aria-labelledby="blbl">${BEW.map(([k,t])=>`<button type="button" class="chipbtn" data-b="${k}" aria-pressed="${V.b===k}">${t}</button>`).join('')}</div>
      <p class="hand" id="vuit"></p></div>
    <div class="actions"><button type="button" class="btn sec" id="vreset">Opnieuw</button></div>
    <table class="telling"><tbody id="vtab"></tbody></table></section>`;
  $('#left').querySelectorAll('[data-b]').forEach(x=>x.onclick=()=>{V.b=x.dataset.b;renderVrij();$(`[data-b="${V.b}"]`)?.focus();});
  $('#vreset').onclick=()=>{V={z:C(2,1),w:C(1,2),b:V.b};vrijBeeld();};
  vrijBeeld();
}

/* ---------- Uitleg ---------- */
const z0=C(2,1),w0=C(1,3);
const WALKS=[
  {n:'Optellen',s:[
    {id:'cg-optellen',t:'Optellen is verschuiven',p:'(2 + i) + (1 + 3i): tel de reële delen op (2 + 1 = 3) en de imaginaire delen (1 + 3 = 4). De uitkomst is <b>3 + 4i</b>. In het beeld schuif je de pijl van z op met w.',sc:()=>beweeg(t=>{const v=C(z0.re*t,z0.im*t);return vlak({pijlen:[{z:z0},{z:w0,kleur:AMB},{van:v,z:som(v,w0),kleur:AMB,stippel:true}],vlakken:t>=1?[{pts:[C(0),z0,som(z0,w0),w0]}]:[],punten:[{z:z0,t:'2 + i'},{z:w0,t:'1 + 3i',kleur:AMB},...(t>=1?[{z:som(z0,w0),t:'3 + 4i',kleur:INKT}]:[])],alt:'2 + i plus 1 + 3i is 3 + 4i, een parallellogram'});},2000)},
    {id:'cg-aftrekken',t:'Aftrekken',p:'(3 + 2i) − (1 + 3i) = (3 − 1) + (2 − 3)i = <b>2 − i</b>. Trek ook de imaginaire delen af. In het beeld is z − w de pijl van w naar z.',sc:()=>vlak({pijlen:[{z:C(3,2)},{z:w0,kleur:AMB},{van:w0,z:C(3,2),kleur:INKT,stippel:true},{z:C(2,-1),kleur:INKT}],punten:[{z:C(3,2),t:'3 + 2i'},{z:w0,t:'1 + 3i',kleur:AMB},{z:C(2,-1),t:'2 − i',kleur:INKT}],alt:'3 + 2i min 1 + 3i is 2 − i'})}]},
  {n:'Vermenigvuldigen',s:[
    {id:'cg-haakjes',t:'Haakjes uitwerken',p:'(2 + i)(1 + 3i) = 2 + 6i + i + 3i². Omdat i² = −1 wordt 3i² gelijk aan −3. Samen: 2 − 3 + 7i = <b>−1 + 7i</b>.',sc:()=>vlak({s:.6,pijlen:[{z:z0},{z:w0,kleur:AMB},{z:mul(z0,w0),kleur:INKT}],punten:[{z:z0,t:'2 + i'},{z:w0,t:'1 + 3i',kleur:AMB},{z:mul(z0,w0),t:'−1 + 7i',kleur:INKT,links:true}],alt:'2 + i keer 1 + 3i is −1 + 7i'})},
    {id:'cg-hoeken',t:'Hoeken optellen',p:'Kijk naar de hoeken. 2 + i maakt 26,57° met de reële as, 1 + 3i maakt 71,57°. Het product maakt 26,57° + 71,57° = <b>98,13°</b>. In het beeld staan de hoeken afgerond. Vermenigvuldigen <b>telt de hoeken op</b>.',sc:()=>beweeg(t=>{const u=mul(z0,deelW(w0,t));return vlak({s:.6,pijlen:[{z:z0},{z:w0,kleur:AMB},{z:u,kleur:INKT}],hoeken:[{z:z0,r:1.2,tekst:'26,6°'},{z:w0,r:2.1,kleur:AMB,tekst:'71,6°'},{z:u,r:3.2,kleur:INKT,tekst:t>=1?'98,1°':''}],alt:'z draait 71,6° verder en rekt: de hoeken tellen op tot 98,1°'});},2400)},
    {id:'cg-afstanden',t:'Afstanden vermenigvuldigen',p:'De afstanden tot 0 zijn √5 ≈ 2,24 en √10 ≈ 3,16. Het product ligt op √50 ≈ 7,07 = 2,24 × 3,16. Vermenigvuldigen <b>vermenigvuldigt de afstanden</b>. Dat is precies het draaien en rekken uit Imaginaire getallen.',sc:()=>vlak({s:.6,pijlen:[{z:z0},{z:w0,kleur:AMB},{z:mul(z0,w0),kleur:INKT}],punten:[{z:z0,t:'2,24'},{z:w0,t:'3,16',kleur:AMB},{z:mul(z0,w0),t:'7,07',kleur:INKT,links:true}],alt:'De afstanden 2,24 en 3,16 geven samen 7,07'})}]},
  {n:'Geconjugeerde en modulus',s:[
    {id:'cg-spiegelen',t:'Spiegelen',p:'De <b>geconjugeerde</b> van z = 3 + 2i is z̄ = <b>3 − 2i</b>. Het reële deel blijft gelijk, het teken van het imaginaire deel draait om. In het vlak: spiegelen in de reële as.',sc:()=>vlak({punten:[{z:C(3,2),t:'z = 3 + 2i'},{z:C(3,-2),t:'z̄ = 3 − 2i',kleur:AMB}],vlakken:[{pts:[C(3,2),C(3,-2)]}],alt:'3 + 2i en 3 − 2i, gespiegeld in de reële as'})},
    {id:'cg-z-zbar',t:'z · z̄ is een gewoon getal',p:'(3 + 2i)(3 − 2i) = 9 − 6i + 6i − 4i² = 9 + 4 = <b>13</b>. De termen met i vallen weg. Zo is het altijd: z · z̄ = a² + b².',sc:()=>vlak({punten:[{z:C(3,2),t:'z'},{z:C(3,-2),t:'z̄',kleur:AMB},{z:C(13),t:'13',kleur:INKT}],s:.38,alt:'z keer z̄ is 13, op de reële as'})},
    {id:'cg-modulus',t:'Modulus',p:'De <b>modulus</b> |z| is de afstand van z tot 0. Met Pythagoras: |3 + 4i| = √(3² + 4²) = √25 = <b>5</b>. Ook geldt z · z̄ = |z|².',sc:()=>vlak({pijlen:[{z:C(3,4)}],vlakken:[{pts:[C(0),C(3),C(3,4)]}],punten:[{z:C(3,4),t:'3 + 4i'}],kop:'|3 + 4i| = 5',alt:'Een rechthoekige driehoek met zijden 3 en 4 en schuine zijde 5'})}]},
  {n:'Argument',s:[
    {id:'cg-argument',t:'De hoek',p:'Het <b>argument</b> arg(z) is de hoek tussen de positieve reële as en de pijl naar z. Linksom is positief. Bij z = 3 + 2i: tan⁻¹(2 / 3) ≈ <b>33,7°</b>.',sc:()=>vlak({pijlen:[{z:C(3,2)}],hoeken:[{z:C(3,2),r:1.3,tekst:'33,7°'}],punten:[{z:C(3,2),t:'3 + 2i'}],alt:'Het argument van 3 + 2i is 33,7°'})},
    {id:'cg-kwadrant',t:'Let op het kwadrant',p:'Bij z = −3 + 3i geeft tan⁻¹(3 / −3) = −45°. Maar z ligt linksboven! Links van de imaginaire as tel je <b>180°</b> erbij: arg(z) = −45° + 180° = <b>135°</b>.',sc:()=>vlak({pijlen:[{z:C(-3,3)}],hoeken:[{z:C(-3,3),r:1.3,tekst:'135°'}],punten:[{z:C(-3,3),t:'−3 + 3i',links:true}],alt:'Het argument van −3 + 3i is 135°'})},
    {id:'cg-onder-de-as',t:'Onder de reële as',p:'Onder de reële as is het argument negatief, bijvoorbeeld arg(2 − 2i) = −45°. Je mag ook 315° zeggen: dat is dezelfde richting.',sc:()=>vlak({pijlen:[{z:C(2,-2)}],hoeken:[{z:C(2,-2),r:1.3,tekst:'−45°'}],punten:[{z:C(2,-2),t:'2 − 2i'}],alt:'Het argument van 2 − 2i is −45°'})}]},
  {n:'Delen',s:[
    {id:'cg-delen-truc',t:'De truc',p:'Bereken (5 + 5i) : (1 + 2i). Vermenigvuldig teller en noemer met de geconjugeerde van de noemer: <b>1 − 2i</b>. De noemer wordt (1 + 2i)(1 − 2i) = 1 + 4 = <b>5</b>.',sc:()=>vlak({pijlen:[{z:C(5,5)},{z:C(1,2),kleur:AMB}],punten:[{z:C(5,5),t:'5 + 5i'},{z:C(1,2),t:'1 + 2i',kleur:AMB}],s:.75,alt:'De punten 5 + 5i en 1 + 2i'})},
    {id:'cg-delen-uitrekenen',t:'Uitrekenen',p:'De teller: (5 + 5i)(1 − 2i) = 5 − 10i + 5i − 10i² = 15 − 5i. Deel door 5: <b>3 − i</b>. Controle: (3 − i)(1 + 2i) = 3 + 6i − i + 2 = 5 + 5i. Klopt!',sc:()=>vlak({pijlen:[{z:C(5,5)},{z:C(1,2),kleur:AMB},{z:C(3,-1),kleur:INKT}],punten:[{z:C(5,5),t:'5 + 5i'},{z:C(1,2),t:'1 + 2i',kleur:AMB},{z:C(3,-1),t:'3 − i',kleur:INKT}],s:.75,alt:'5 + 5i gedeeld door 1 + 2i is 3 − i'})},
    {id:'cg-delen-vlak',t:'Delen in het vlak',p:'Delen is het omgekeerde van vermenigvuldigen: de afstanden <b>delen</b> en de hoeken <b>aftrekken</b>. 45° − 63,4° = −18,4°: dat is het argument van 3 − i.',sc:()=>vlak({pijlen:[{z:C(5,5)},{z:C(1,2),kleur:AMB},{z:C(3,-1),kleur:INKT}],hoeken:[{z:C(5,5),r:2.2,tekst:'45°'},{z:C(1,2),r:1.2,kleur:AMB,tekst:'63,4°'},{z:C(3,-1),r:3,kleur:INKT,tekst:'−18,4°'}],s:.75,alt:'De hoeken 45° min 63,4° geven −18,4°'})}]}
];

const LAB={id:'complexe-getallen',titel:'Rekenen met complexe getallen',LEVELS,startBeeld,startCap:'Rekenen met complexe getallen',WALKS,HULP,renderVrij,ROUND_LEN:6,MASTER:5,
  leerpadNoot:'Nieuw met i? Begin bij <a href="imaginaire-getallen.html">Imaginaire getallen</a>.',
  uitlegInfo:['Wat is een complex getal?','Een complex getal is a + bi, met a en b gewone getallen en i² = −1. a is het reële deel, b het imaginaire deel. Je tekent het als punt in het complexe vlak.'],
  doelen:['Je kunt complexe getallen optellen en aftrekken, en dat in het vlak zien als verschuiven.','Je kunt complexe getallen vermenigvuldigen met i² = −1.','Je kunt de geconjugeerde bepalen en z · z̄ berekenen.','Je kunt de modulus berekenen.','Je kunt het argument berekenen, ook links van de imaginaire as.','Je kunt delen door een complex getal.','Je weet dat vermenigvuldigen de moduli vermenigvuldigt en de argumenten optelt.'],
  opRij:`<table><thead><tr><th>Bewerking</th><th>Regel</th></tr></thead><tbody>
    <tr><td>optellen</td><td>(a + bi) + (c + di) = (a + c) + (b + d)i</td></tr>
    <tr><td>vermenigvuldigen</td><td>(a + bi)(c + di) = (ac − bd) + (ad + bc)i</td></tr>
    <tr><td>geconjugeerde</td><td>z̄ = a − bi en z · z̄ = a² + b²</td></tr>
    <tr><td>modulus</td><td>|z| = √(a² + b²)</td></tr>
    <tr><td>argument</td><td>tan⁻¹(b / a), links van de imaginaire as + 180°</td></tr>
    <tr><td>delen</td><td>teller en noemer keer de geconjugeerde van de noemer</td></tr></tbody></table>
    <p class="hand">Vermenigvuldigen: moduli keer, argumenten plus. Delen: moduli delen, argumenten min.</p>`};
