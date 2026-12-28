/* Rekenen met letters (havo leerjaar 2 en 3): gelijksoortige termen, producten van termen, haakjes wegwerken,
   machten (ook delen, exponent 0 en negatief), breuken met letters, wetenschappelijke notatie en formules omschrijven.
   Eigen nakijker: de invoer wordt exact herleid tot een veelterm in meerdere letters. Een antwoord is goed
   als het gelijk is aan het goede antwoord én helemaal herleid: geen haakjes, elke letter één keer per term,
   hooguit één getal per term en geen gelijksoortige termen meer. */
const VB=560,VH=520;
const f1=n=>+n.toFixed(1);
const tekst=(x,y,t,c,a='middle')=>`<text x="${f1(x)}" y="${f1(y)}" text-anchor="${a}" class="${c}">${esc(t)}</text>`;

/* =====================================================================
   VEELTERMEN IN MEERDERE LETTERS
   Een veelterm is een Map van sleutel → {c: coëfficiënt, e: {letter: exponent}}.
   ===================================================================== */
const sleutelVan=e=>Object.keys(e).filter(k=>e[k]).sort().map(k=>k+e[k]).join('');
function vt(termen){const m=new Map();for(const [c,e] of termen)voegToe(m,c,e);return m;}
function voegToe(m,c,e){const e2={};for(const k in e)if(e[k])e2[k]=e[k];const s=sleutelVan(e2),o=m.get(s);
  if(o){o.c+=c;if(Math.abs(o.c)<1e-12)m.delete(s);}else if(Math.abs(c)>1e-12)m.set(s,{c,e:e2});}
const getalVT=c=>vt([[c,{}]]);
const letterVT=l=>vt([[1,{[l]:1}]]);
function som(a,b,teken=1){const m=new Map();for(const t of a.values())voegToe(m,t.c,t.e);for(const t of b.values())voegToe(m,teken*t.c,t.e);return m;}
function prod(a,b){const m=new Map();for(const s of a.values())for(const t of b.values()){const e={...s.e};for(const k in t.e)e[k]=(e[k]||0)+t.e[k];voegToe(m,s.c*t.c,e);}return m;}
function macht(a,n){if(!Number.isInteger(n))return null;if(n<0){if(a.size!==1)return null;const [t]=a.values(),e={};for(const k in t.e)e[k]=t.e[k]*n;return vt([[Math.pow(t.c,n),e]]);}let r=getalVT(1);for(let i=0;i<n;i++)r=prod(r,a);return r;}
function deel(a,b){if(b.size!==1)return null;const [t]=b.values();if(!t.c)return null;const inv=new Map(),e={};for(const k in t.e)e[k]=-t.e[k];inv.set(sleutelVan(e),{c:1/t.c,e});return prod(a,inv);}
function gelijkVT(a,b){if(!a||!b)return false;const ks=new Set([...a.keys(),...b.keys()]);for(const k of ks){const x=a.get(k)?.c||0,y=b.get(k)?.c||0;if(Math.abs(x-y)>1e-9*(1+Math.abs(y)))return false;}return true;}

/* ---------- lezen ---------- */
const SUP={'⁰':'0','¹':'1','²':'2','³':'3','⁴':'4','⁵':'5','⁶':'6','⁷':'7','⁸':'8','⁹':'9','⁻':'-'};
function normaal(s){return String(s).replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+/g,m=>'^'+[...m].map(c=>SUP[c]).join('')).replace(/\s/g,'').replace(/[−–]/g,'-').replace(/[×·]/g,'*').replace(/:/g,'/').replace(/,/g,'.').toLowerCase();}
// Lees een formule als veelterm. Geeft null bij onleesbare invoer of iets dat geen veelterm is.
function leesVT(invoer){
  const s=normaal(invoer);if(!s||/[^0-9a-z.+\-*/^()]/.test(s))return null;
  let i=0;const kijk=()=>s[i];
  function expr(){let v=term();if(!v)return null;while(kijk()==='+'||kijk()==='-'){const op=s[i++],w=term();if(!w)return null;v=som(v,w,op==='+'?1:-1);}return v;}
  function term(){let v=factor();if(!v)return null;
    while(true){const c=kijk();
      if(c==='*'||c==='/'){i++;const w=factor();if(!w)return null;v=c==='*'?prod(v,w):deel(v,w);if(!v)return null;}
      else if(c&&(/[a-z(]/.test(c))){const w=factor();if(!w)return null;v=prod(v,w);}
      else return v;}}
  function factor(){if(kijk()==='-'){i++;const v=factor();return v?prod(getalVT(-1),v):null;}if(kijk()==='+'){i++;return factor();}
    let v=primair();if(!v)return null;
    if(kijk()==='^'){i++;const m=s.slice(i).match(/^-?\d+/);if(!m)return null;i+=m[0].length;v=macht(v,+m[0]);}
    return v;}
  function primair(){const c=kijk();
    if(c==='('){i++;const v=expr();if(kijk()!==')')return null;i++;return v;}
    if(c&&/[a-z]/.test(c)){i++;if(/[0-9]/.test(kijk()||''))return null;return letterVT(c);}  // a2 is onduidelijk: schrijf a^2
    const m=s.slice(i).match(/^\d*\.?\d+/);if(m){i+=m[0].length;return getalVT(+m[0]);}
    return null;}
  const v=expr();return v&&i===s.length?v:null;
}

/* ---------- netjes schrijven ---------- */
const SUPS='⁰¹²³⁴⁵⁶⁷⁸⁹';
const supTxt=n=>(n<0?'⁻':'')+String(Math.abs(n)).split('').map(d=>SUPS[+d]).join('');
const graad=t=>Object.values(t.e).reduce((a,b)=>a+b,0);
function breukTxt(c){for(const d of [1,2,3,4,5,6,7,8,9,10,11,12,14,15,16,18,20,24]){const n=c*d;if(Math.abs(n-Math.round(n))<1e-9)return [Math.round(n),d];}return [c,1];}
function termTxt(t,eerste){
  const neg=t.c<0,[n,d]=breukTxt(Math.abs(t.c));
  const pos=Object.keys(t.e).filter(k=>t.e[k]>0).sort().map(k=>k+(t.e[k]>1?supTxt(t.e[k]):'')).join('');
  const negL=Object.keys(t.e).filter(k=>t.e[k]<0).sort().map(k=>k+(t.e[k]<-1?supTxt(-t.e[k]):'')).join('');
  let teller=(n===1&&pos?'':nl(n))+pos;if(!teller)teller='1';
  const noemer=(d>1?nl(d):'')+negL;
  const body=noemer?`${teller}/${noemer}`:teller;
  return (eerste?(neg?'−':''):(neg?' − ':' + '))+body;
}
function toonVT(m){
  const ts=[...m.values()].sort((a,b)=>graad(b)-graad(a)||sleutelVan(a.e).localeCompare(sleutelVan(b.e)));
  if(!ts.length)return '0';return ts.map((t,i)=>termTxt(t,i===0)).join('');
}

/* ---------- is het helemaal herleid? ---------- */
// Splits op + en − buiten haakjes en controleer elke term.
function vorm(invoer,{breuk=false}={}){
  const s=normaal(invoer);
  if(/[()]/.test(s))return 'haakjes';
  const termen=s.replace(/^[+-]/,'').split(/(?<=[a-z0-9.])[+-]/).filter(Boolean);
  for(const t of termen){
    const delen=t.split('/');if(delen.length>2)return 'breuk2';if(delen.length===2&&!breuk)return 'breuk';
    const letters=[];let getallen=0;
    for(const [di,d] of delen.entries()){
      const toks=d.split('*').filter(Boolean);let gGetal=0;
      for(const tok of toks){const m=tok.match(/^(\d*\.?\d+)?((?:[a-z](?:\^-?\d+)?)*)$/);if(!m)return 'onleesbaar';
        if(m[1]){gGetal++;getallen++;}
        for(const l of (m[2]||'').match(/[a-z]/g)||[]){if(letters.includes(l))return 'letter';letters.push(l);}}
      if(gGetal>1)return 'getallen';
      if(di===1&&!d)return 'onleesbaar';
    }
    if(delen.length===2){const a=(delen[0].match(/^\d*\.?\d+/)||['1'])[0],b=(delen[1].match(/^\d*\.?\d+/)||['1'])[0];if(Number.isInteger(+a)&&Number.isInteger(+b)&&ggd(+a,+b)>1)return 'vereenvoudig';}
  }
  return {termen:termen.length};
}
const VORMFOUT={haakjes:'Dat klopt, maar er staan nog haakjes. Werk ze weg.',letter:'Dat klopt, maar een letter staat twee keer in één term. Schrijf a · a als a².',getallen:'Dat klopt, maar er staan twee getallen in één term. Reken ze uit.',breuk:'Dat klopt, maar schrijf het zonder breuk.',breuk2:'Schrijf het als één breuk.',vereenvoudig:'Dat klopt, maar de breuk kan nog eenvoudiger: deel teller en noemer door hetzelfde getal.',onleesbaar:'Dat kan ik niet lezen. Schrijf bijvoorbeeld 3a² + 2ab of 5a/6.'};
// Veld dat een formule nakijkt.
function formuleVeld(l,goed,{breuk=false}={}){
  const n=goed.size||1;
  return {l,tekst:true,toon:toonVT(goed),a:0,check:t=>{const v=leesVT(t);if(!v||!gelijkVT(v,goed))return false;const f=vorm(t,{breuk});return typeof f==='object'&&f.termen<=n;}};
}
// Waarom is het niet goed?
function formuleDiag(inv,goed,fouten=[],{breuk=false}={}){
  const t=inv[0],v=leesVT(t);
  if(!v)return /[a-z]\d/i.test(normaal(t))?'Schrijf een macht met ^ of met de knop ², bijvoorbeeld a^2 of a².':VORMFOUT.onleesbaar;
  if(gelijkVT(v,goed)){const f=vorm(t,{breuk});if(typeof f==='string')return VORMFOUT[f];return 'Dat klopt, maar neem gelijksoortige termen nog samen.';}
  for(const [h,m] of fouten)if(h&&gelijkVT(v,h))return m;
  if(gelijkVT(v,prod(getalVT(-1),goed)))return 'Let op de tekens: alles is precies andersom.';
  return null;
}
const KNOP=['²','³','·','(',')','/'];

/* =====================================================================
   HET BEELD
   ===================================================================== */
function blad(titel,regels,extra=''){
  let o=tekst(VB/2,70,titel,'h-titel');
  regels.forEach((r,i)=>o+=tekst(VB/2,140+i*54,r,i===regels.length-1&&regels.length>1?'h-regel laatst':'h-regel'));
  return {svg:o+extra,vb:`0 0 ${VB} ${VH}`,alt:titel+'. '+regels.join('. ')};
}
// Algebra-tegels: a², a, b, ab en 1, positief of negatief.
const TEGEL={a2:{w:86,h:86,k:'t-a2',t:'a²'},ab:{w:86,h:64,k:'t-ab',t:'ab'},a:{w:26,h:86,k:'t-a',t:'a'},b:{w:26,h:64,k:'t-b',t:'b'},'1':{w:26,h:26,k:'t-1',t:''}};
function soortVan(t){const k=sleutelVan(t.e);return k==='a2'?'a2':k==='a1b1'?'ab':k==='a1'?'a':k==='b1'?'b':k===''?'1':null;}
function tegels(m,titel,ondertitel=''){
  let o=tekst(VB/2,50,titel,'h-titel');if(ondertitel)o+=tekst(VB/2,84,ondertitel,'h-onder');
  let y=110;
  for(const s of ['a2','ab','a','b','1']){
    const t=[...m.values()].find(t=>soortVan(t)===s);if(!t)continue;
    const n=Math.round(Math.abs(t.c)),neg=t.c<0,T=TEGEL[s];if(!n)continue;
    let x=40,rij=0;
    for(let i=0;i<n;i++){if(x+T.w>VB-40){x=40;rij++;}
      const yy=y+rij*(T.h+10);
      o+=`<rect x="${x}" y="${yy}" width="${T.w}" height="${T.h}" rx="5" class="${T.k}${neg?' neg':''}"/>`;
      if(T.t)o+=tekst(x+T.w/2,yy+T.h/2+7,(neg?'−':'')+T.t,'t-txt');else if(neg)o+=tekst(x+T.w/2,yy+T.h/2+7,'−','t-txt');
      x+=T.w+8;}
    y+=(rij+1)*(T.h+10)+12;
  }
  return {svg:o,vb:`0 0 ${VB} ${Math.max(VH,y+20)}`,alt:titel+': tegels per soort term.'};
}
const kanTegels=m=>[...m.values()].every(t=>soortVan(t)&&Math.abs(t.c)<=8&&Number.isInteger(t.c));
// Een macht uitgeschreven als losse factoren.
function factorRij(titel,groepen,uitkomst){
  let o=tekst(VB/2,70,titel,'h-titel');
  const alle=groepen.flat(),w=Math.min(52,(VB-60)/Math.max(1,alle.length+groepen.length-1)),tot=alle.length*w+(groepen.length-1)*w*.6;let x=(VB-tot)/2;
  groepen.forEach((g,gi)=>{const x0=x;g.forEach(f=>{o+=`<rect x="${f1(x+2)}" y="190" width="${f1(w-4)}" height="54" rx="8" class="t-fac g${gi%3}"/>`+tekst(x+w/2,226,f,'t-txt');x+=w;});
    o+=`<path d="M${f1(x0+4)} 256 q ${f1((x-x0)/2-4)} 22 ${f1(x-x0-8)} 0" class="t-boog"/>`;x+=w*.6;});
  if(uitkomst)o+=tekst(VB/2,330,uitkomst,'h-regel laatst');
  return {svg:o,vb:`0 0 ${VB} ${VH}`,alt:titel+(uitkomst?'. '+uitkomst:'')};
}
// Rechthoekmodel voor a(b + c).
function rechthoek(links,boven,cellen,titel){
  const x0=150,y0=150,h=150,ws=boven.map(()=>300/boven.length);let o=tekst(VB/2,70,titel,'h-titel'),x=x0;
  boven.forEach((b,i)=>{o+=`<rect x="${x}" y="${y0}" width="${ws[i]}" height="${h}" class="h-vak v${i%3}"/>`+tekst(x+ws[i]/2,y0-14,b,'h-kop');if(cellen[i])o+=tekst(x+ws[i]/2,y0+h/2+8,cellen[i],'h-vaktxt');x+=ws[i];});
  o+=tekst(x0-14,y0+h/2+8,links,'h-kop','end');
  return {svg:o,vb:`0 0 ${VB} ${VH}`,alt:'Rechthoekmodel: '+titel};
}

/* =====================================================================
   OEFENEN
   ===================================================================== */
const L=(s)=>leesVT(s);
const sg=k=>k<0?'−':'+';
const co=(k,v)=>v===''?nl(k):(k===1?'':k===-1?'−':nl(k))+v;     // coëfficiënt + variabele, voor de opgave
const sterm=(k,v,eerste)=>eerste?co(k,v):` ${sg(k)} ${co(Math.abs(k),v)}`;
const opgave=termen=>termen.map(([k,v],i)=>sterm(k,v,i===0)).join('');
const asc=t=>t.replace(/−/g,'-').replace(/·/g,'*').replace(/²/g,'^2').replace(/³/g,'^3').replace(/⁴/g,'^4').replace(/⁵/g,'^5').replace(/⁶/g,'^6').replace(/⁷/g,'^7').replace(/⁸/g,'^8').replace(/⁹/g,'^9');
const nz=(a=1,b=6)=>kies([-1,1])*rnd(a,b);

function vTermen(){
  for(let i=0;i<50;i++){const q=vTermen1();if(q)return q;}
  return vTermen1(true);
}
function vTermen1(forceer){
  const soort=forceer?0:rnd(0,3);let ts,fouten=[],uitleg;
  if(soort===0){const v=kies(['a','x','p']);ts=[[rnd(2,9),v],[rnd(2,9),v],[-rnd(1,6),v]];uitleg=`Alle termen hebben ${v}: tel de getallen op.`;}
  else if(soort===1){ts=hussel([[rnd(2,7),'a'],[rnd(2,6),'b'],[-rnd(1,4),'a'],[nz(1,5),'b']]);uitleg='Neem de termen met a samen en de termen met b samen.';}
  else if(soort===2){ts=hussel([[rnd(2,5),'a²'],[rnd(2,6),'a'],[-1,'a²'],[nz(1,4),'a']]);uitleg='a² en a zijn niet gelijksoortig. Neem de a²-termen samen en de a-termen samen.';}
  else{const v=kies(['x','a']);ts=hussel([[rnd(2,8),v],[rnd(2,9),''],[-rnd(1,4),v],[nz(1,6),'']]);uitleg=`Neem de termen met ${v} samen en de getallen samen.`;}
  if(ts[0][0]<0)ts.unshift(ts.splice(ts.findIndex(t=>t[0]>0),1)[0]);
  const opg=opgave(ts.map(([k,v])=>[k,v||''])),goed=L(asc(opg));
  if(!goed||goed.size!==new Set(ts.map(x=>x[1])).size||[...goed.values()].some(x=>x.c===1&&!forceer&&false))return null;
  const ks=[...goed.values()],totaal=ks.reduce((a,t)=>a+t.c,0);
  if(goed.size>1)fouten.push([vt([[totaal,Object.assign({},...ks.map(t=>t.e))]]),'Je mag alleen gelijksoortige termen samennemen. Termen met verschillende letters of machten blijven apart staan.']);
  ts.filter(t=>t[0]<0).forEach(t=>{const zonder=L(asc(opgave(ts.map(x=>x===t?[-x[0],x[1]]:x))));fouten.push([zonder,`Let op het minteken bij ${co(Math.abs(t[0]),t[1])}.`]);});
  const eerste=ks.sort((a,b)=>graad(b)-graad(a))[0],ev=Object.keys(eerste.e).map(k=>k+(eerste.e[k]>1?supTxt(eerste.e[k]):'')).join('')||'getal';
  return {tag:'gelijksoortige termen',ask:'Herleid: neem gelijksoortige termen samen.',big:opg,cap:['Gelijksoortige termen','Termen met precies dezelfde letters en machten mag je samennemen.'],
    scene:fa=>kanTegels(goed)&&kanTegels(L(asc(opg)))?(fa>=1?tegels(goed,opg,'= '+toonVT(goed)):tegels(L(asc(opg)),opg,'= ?')):blad(opg,fa>=1?['= '+toonVT(goed)]:['= ?']),
    steps:[{t:`Hoeveel is het getal bij ${ev} samen?`,tussen:true,type:'getal',hint:uitleg,velden:[{l:`getal bij ${ev}`,a:eerste.c}],tip:uitleg,uit:`Samen ${nl(eerste.c)}${ev==='getal'?'':ev}.`},
      {t:'Schrijf zo kort mogelijk',type:'getal',hint:uitleg,velden:[formuleVeld('=',goed)],knoppen:KNOP,diagFn:(w,inv)=>formuleDiag(inv,goed,fouten),tip:uitleg,uit:`${opg} = ${toonVT(goed)}`}],
    res:`${opg} = ${toonVT(goed)}`};
}

function vProduct(){
  const soort=rnd(0,3);let opg;
  if(soort===0)opg=`${rnd(2,6)}a · ${rnd(2,6)}b`;
  else if(soort===1){const v=kies(['a','x']);opg=`${rnd(2,6)}${v} · ${rnd(2,6)}${v}`;}
  else if(soort===2)opg=`${nz(2,5)}x · ${rnd(2,5)}xy`.replace(/^-/,'−');
  else opg=`${rnd(2,4)}a · ${rnd(2,5)}b · ${kies(['a','b'])}`;
  const goed=L(asc(opg)),[t]=goed.values(),getallen=(opg.match(/−?\d+/g)||[]).map(x=>+x.replace('−','-'));
  const plus=getallen.reduce((a,b)=>a+b,0),fouten=[[vt([[plus,t.e]]),'Bij keer vermenigvuldig je de getallen: niet optellen.']];
  if(Object.values(t.e).some(e=>e>1)){const e1={};for(const k in t.e)e1[k]=1;fouten.push([vt([[t.c,e1]]),`Een letter die twee keer voorkomt, schrijf je als kwadraat: a · a = a².`]);}
  return {tag:'termen vermenigvuldigen',ask:'Herleid.',big:opg,cap:['Termen vermenigvuldigen','Vermenigvuldig de getallen. Zet de letters op alfabet erachter; dezelfde letter wordt een macht.'],
    scene:fa=>blad(opg,fa>=1?[`= ${nl(t.c)} · ${Object.keys(t.e).sort().map(k=>Array(t.e[k]).fill(k).join(' · ')).join(' · ')}`,'= '+toonVT(goed)]:['= ?']),
    steps:[{t:'Getallen keer elkaar',tussen:true,type:'getal',hint:`Reken ${getallen.map(nl).join(' · ')} uit.`,velden:[{l:'getal',a:t.c}],tip:'Vermenigvuldig alleen de getallen.',uit:`${getallen.map(nl).join(' · ')} = ${nl(t.c)}`},
      {t:'Schrijf het product',type:'getal',hint:'Zet het getal voorop en dan de letters op alfabet. Komt een letter twee keer voor, schrijf dan een macht.',velden:[formuleVeld('=',goed)],knoppen:KNOP,diagFn:(w,inv)=>formuleDiag(inv,goed,fouten),tip:'Getal voorop, dan de letters.',uit:`${opg} = ${toonVT(goed)}`}],
    res:`${opg} = ${toonVT(goed)}`};
}

function vHaakjes(){
  const soort=rnd(0,3);let opg,fouten=[],sc;
  if(soort===0){const k=nz(2,5),p=rnd(2,6),q=nz(1,7),v=kies(['a','x']);opg=`${k<0?'−':''}${Math.abs(k)}(${p}${v} ${sg(q)} ${Math.abs(q)})`;
    fouten.push([L(asc(`${k}*${p}${v}+${q}`)),`Vermenigvuldig ook ${nl(q)} met ${nl(k)}.`],[L(asc(`${p}${v}+${k*q}`)),`Vermenigvuldig ook ${p}${v} met ${nl(k)}.`]);
    sc=fa=>rechthoek(nl(k),[`${p}${v}`,nl(q)],fa>=1?[`${nl(k*p)}${v}`,nl(k*q)]:[null,null],opg);}
  else if(soort===1){const q=rnd(2,7),v=kies(['b','c']);opg=`a(${v} ${kies(['+','−'])} ${q})`;
    sc=fa=>rechthoek('a',[v,opg.includes('−')?'−'+q:String(q)],fa>=1?[`a${v}`,`${opg.includes('−')?'−':''}${q}a`]:[null,null],opg);
    fouten.push([L(asc(`a${v}${opg.includes('−')?'-':'+'}${q}`)),`Vermenigvuldig ook ${q} met a.`]);}
  else if(soort===2){const k=rnd(2,4),p=rnd(2,5),v=kies(['b','a']),min=Math.random()<.5,tw=v==='a'?'1':'b';opg=`${k}a(${p}a ${min?'−':'+'} ${tw})`;
    sc=fa=>blad(opg,fa>=1?['= '+toonVT(L(asc(opg)))]:['= ?']);fouten.push([som(vt([[k*p,{a:1}]]),L(asc(`${k}a*${tw}`)),min?-1:1),'a · a = a², niet a.']);}
  else{const k=rnd(2,5),p=nz(1,5),m=rnd(2,4),q=nz(1,5),v=kies(['a','x']);opg=`${k}(${v} ${sg(p)} ${Math.abs(p)}) − ${m}(${v} ${sg(q)} ${Math.abs(q)})`;
    fouten.push([L(asc(`${k}*(${v}+(${p}))-${m}*${v}+(${m*q})`)),`Let op: −${m} · ${q<0?'−':''}${Math.abs(q)} = ${nl(-m*q)}. De min hoort bij ${m}.`]);
    sc=fa=>blad(opg,fa>=1?[`= ${nl(k)}${v} ${sg(k*p)} ${nl(Math.abs(k*p))} ${sg(-m)} ${m}${v} ${sg(-m*q)} ${nl(Math.abs(m*q))}`,'= '+toonVT(L(asc(opg)))]:['= ?']);}
  const goed=L(asc(opg));
  const stappen=[{t:'Schrijf zonder haakjes en herleid',type:'getal',hint:'Vermenigvuldig wat voor de haakjes staat met elke term erin. Let op de tekens. Neem daarna gelijksoortige termen samen.',velden:[formuleVeld('=',goed)],knoppen:KNOP,diagFn:(w,inv)=>formuleDiag(inv,goed,fouten),tip:'Elke term in de haakjes keer wat ervoor staat.',uit:`${opg} = ${toonVT(goed)}`}];
  if(soort===3)stappen.unshift({t:'Werk eerst alle haakjes weg (nog niet samennemen)',tussen:true,type:'getal',hint:'Doe beide haakjes apart. De min voor het tweede deel hoort bij het getal.',velden:[{l:'=',tekst:true,toon:'(alle termen)',a:0,check:t=>{const v2=leesVT(t);return !!v2&&gelijkVT(v2,goed)&&!/[()]/.test(t);}}],knoppen:KNOP,diagFn:(w,inv)=>formuleDiag(inv,goed,fouten)||(/[()]/.test(inv[0])?VORMFOUT.haakjes:null),tip:'Vier termen zonder haakjes.',uit:'Alle haakjes zijn weg.'});
  return {tag:'haakjes wegwerken',ask:'Werk de haakjes weg en herleid.',big:opg,cap:['Haakjes wegwerken','Wat voor de haakjes staat, gaat keer elke term in de haakjes.'],scene:sc,steps:stappen,res:`${opg} = ${toonVT(goed)}`};
}

function vMachten(){
  const soort=rnd(0,5),v=kies(['a','x','p']);let opg,fouten=[],sc,regel;
  const m=rnd(2,5),n=rnd(2,4),k=rnd(2,3),k2=rnd(2,5);
  if(soort===0){opg=`${v}${supTxt(m)} · ${v}${supTxt(n)}`;regel=`${v}ᵐ · ${v}ⁿ = ${v}ᵐ⁺ⁿ: tel de exponenten op.`;fouten.push([vt([[1,{[v]:m*n}]]),'Bij keer tel je de exponenten op, niet vermenigvuldigen.'],[vt([[2,{[v]:m+n}]]),`Er staat maar één ${v}${supTxt(m+n)}: geen 2 ervoor.`]);
    sc=fa=>factorRij(opg,[Array(m).fill(v),Array(n).fill(v)],fa>=1?`= ${v}${supTxt(m+n)}`:'');}
  else if(soort===1){opg=`(${v}${supTxt(m)})${supTxt(n)}`;regel=`(${v}ᵐ)ⁿ = ${v}ᵐ·ⁿ: vermenigvuldig de exponenten.`;fouten.push([vt([[1,{[v]:m+n}]]),'Bij een macht van een macht vermenigvuldig je de exponenten.']);
    sc=fa=>factorRij(opg,Array(n).fill(Array(m).fill(v)),fa>=1?`= ${v}${supTxt(m*n)}`:'');}
  else if(soort===2){opg=`(${k}${v})${supTxt(n)}`;regel=`(k${v})ⁿ = kⁿ · ${v}ⁿ: ook het getal gaat tot de macht.`;fouten.push([vt([[k,{[v]:n}]]),`Ook ${k} gaat tot de macht ${n}: ${k}${supTxt(n)} = ${k**n}.`],[vt([[k*n,{[v]:n}]]),`${k}${supTxt(n)} is ${k} · ${k}${n>2?' · '+k:''}, niet ${k} · ${n}.`]);
    sc=fa=>factorRij(opg,Array(n).fill([String(k),v]),fa>=1?`= ${k**n}${v}${supTxt(n)}`:'');}
  else if(soort===3){opg=`${k}${v}${supTxt(m)} · ${k2}${v}${supTxt(n)}`;regel='Getallen keer elkaar, exponenten optellen.';fouten.push([vt([[k+k2,{[v]:m+n}]]),'De getallen vermenigvuldig je.'],[vt([[k*k2,{[v]:m*n}]]),'De exponenten tel je op.']);
    sc=fa=>blad(opg,fa>=1?[`= ${k} · ${k2} · ${v}${supTxt(m)} · ${v}${supTxt(n)}`,`= ${k*k2}${v}${supTxt(m+n)}`]:['= ?']);}
  else if(soort===4){opg=`${k}${v}${supTxt(m)} + ${k2}${v}${supTxt(m)}`;regel='Bij optellen blijft de macht gelijk: alleen gelijksoortige termen tel je op.';fouten.push([vt([[k+k2,{[v]:2*m}]]),'Bij optellen blijft de exponent gelijk. Alleen bij keer tel je exponenten op.'],[vt([[k*k2,{[v]:2*m}]]),'Dit is optellen, geen vermenigvuldigen.']);
    sc=fa=>blad(opg,fa>=1?[`= ${k+k2}${v}${supTxt(m)}`]:['= ?']);}
  else{opg=`${v}${supTxt(m)} · ${v} + ${k}${v}${supTxt(m+1)}`;regel=`Eerst keer: ${v}${supTxt(m)} · ${v} = ${v}${supTxt(m+1)}. Dan optellen.`;fouten.push([vt([[k,{[v]:m+1}],[1,{[v]:m}]]),`${v} betekent ${v}¹. ${v}${supTxt(m)} · ${v} = ${v}${supTxt(m+1)}.`]);
    sc=fa=>blad(opg,fa>=1?[`= ${v}${supTxt(m+1)} + ${k}${v}${supTxt(m+1)}`,`= ${k+1}${v}${supTxt(m+1)}`]:['= ?']);}
  const goed=L(asc(opg));
  return {tag:'machten',ask:'Herleid.',big:opg,cap:['Rekenen met machten',regel],scene:sc,
    steps:[{t:'Kies de regel',tussen:true,type:'keuze',hint:'Kijk of er keer, tot de macht of plus staat.',opts:hussel([
        {t:'Keer: exponenten optellen',ok:soort===0||soort===3||soort===5,f:'Staat er wel keer tussen dezelfde letters?'},
        {t:'Macht van een macht: exponenten vermenigvuldigen',ok:soort===1,f:'Staat er een macht om haakjes met een macht erin?'},
        {t:'Macht van een product: alles tot de macht',ok:soort===2,f:'Staat er een getal en een letter samen tussen haakjes?'},
        {t:'Plus: macht blijft gelijk, getallen optellen',ok:soort===4,f:'Staat er een plus tussen twee termen?'}]),uit:regel},
      {t:'Schrijf zo kort mogelijk',type:'getal',hint:regel,velden:[formuleVeld('=',goed)],knoppen:['²','³','⁴','⁵','⁶','^','·'],diagFn:(w,inv)=>formuleDiag(inv,goed,fouten),tip:regel,uit:`${opg} = ${toonVT(goed)}`}],
    res:`${opg} = ${toonVT(goed)}`};
}

function vBreuk(){
  const soort=rnd(0,4);let opg,fouten=[],tussen=null,regel;
  if(soort===0){const n=kies([5,7,9]),p=rnd(1,3),q=rnd(1,3);opg=`${p===1?'':p}a/${n} + ${q===1?'':q}a/${n}`;regel='Gelijknamig: tel de tellers op, de noemer blijft.';fouten.push([vt([[(p+q)/(2*n),{a:1}]]),'De noemer blijft gelijk: tel de noemers niet op.']);}
  else if(soort===1){const p=rnd(2,7),q=rnd(1,5),v=kies(['a','x']);opg=`${p}/${v} + ${q}/${v}`;regel=`Gelijknamig: tel de tellers op, ${v} blijft in de noemer.`;fouten.push([vt([[(p+q)/2,{[v]:-1}]]),'De noemer blijft gelijk: tel de noemers niet op.']);}
  else if(soort===2){const [d1,d2]=kies([[2,3],[3,4],[2,5],[4,6],[3,6]]),D=d1*d2/ggd(d1,d2);opg=`a/${d1} + a/${d2}`;regel=`Maak eerst gelijknamig: noemer ${D}.`;fouten.push([vt([[2/(d1+d2),{a:1}]]),'Je mag niet de tellers en de noemers apart optellen. Maak eerst gelijknamig.']);
    tussen={t:'Welke noemer maak je?',tussen:true,type:'getal',hint:`Zoek het kleinste getal dat deelbaar is door ${d1} en door ${d2}.`,velden:[{l:'noemer',a:D}],tip:`Een veelvoud van ${d1} en ${d2}.`,uit:`a/${d1} = ${D/d1}a/${D} en a/${d2} = ${D/d2}a/${D}`};}
  else if(soort===3){const p=rnd(2,5),q=kies([3,4,6]),r=q*rnd(1,3);opg=`${p}a/${q} · ${r}/a`;regel='Teller keer teller, noemer keer noemer, en dan vereenvoudigen.';fouten.push([vt([[p*r/q,{a:2}]]),'a in de teller en a in de noemer vallen tegen elkaar weg.']);}
  else{const p=rnd(1,3),q=kies([2,3,4]),r=rnd(2,4);opg=`${p===1?'':p}a/${q} : ${r}`;regel=`Delen door ${r}: de noemer wordt ${r} keer zo groot.`;fouten.push([vt([[p*r/q,{a:1}]]),`Delen door ${r} is niet hetzelfde als keer ${r}.`]);}
  const goed=L(asc(opg));
  const st=[{t:'Schrijf als één breuk, zo eenvoudig mogelijk',type:'getal',hint:regel,velden:[formuleVeld('=',goed,{breuk:true})],knoppen:['/','²','·'],diagFn:(w,inv)=>formuleDiag(inv,goed,fouten,{breuk:true}),tip:regel,uit:`${opg} = ${toonVT(goed)}`}];
  if(tussen)st.unshift(tussen);
  return {tag:'breuken met letters',ask:'Herleid. Schrijf een breuk als teller/noemer, bijvoorbeeld 5a/6.',big:opg,cap:['Breuken met letters',regel],
    scene:fa=>blad(opg,fa>=st.length?['= '+toonVT(goed)]:soort===2&&fa>=1?[`= ${(()=>{const [d1,d2]=opg.match(/\d+/g).map(Number),D=d1*d2/ggd(d1,d2);return `${D/d1}a/${D} + ${D/d2}a/${D}`;})()}`]:['= ?']),
    steps:st,res:`${opg} = ${toonVT(goed)}`};
}

/* ---------- wetenschappelijke notatie ---------- */
function leesWet(s){
  const t=String(s).replace(/\s/g,'').replace(/[−–]/g,'-').replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+/g,m=>'^'+[...m].map(c=>SUP[c]).join('')).replace(',','.');
  const m=t.match(/^(-?\d+(?:\.\d+)?)[*·x×]10\^?\(?(-?\d+)\)?$/i);if(m)return {m:+m[1],e:+m[2]};
  const g=t.match(/^-?\d+(?:\.\d+)?$/);if(g)return {m:+t,e:0,gewoon:true};
  return null;
}
const wetTxt=(m,e)=>`${nl(m)} · 10${supTxt(e)}`;
function wetVeld(l,M,E){return {l,tekst:true,toon:wetTxt(M,E),a:0,check:t=>{const w=leesWet(t);return !!w&&!w.gewoon&&Math.abs(w.m-M)<1e-9&&w.e===E;}};}
function wetDiag(inv,M,E){
  const w=leesWet(inv[0]);if(!w)return 'Schrijf het als getal · 10^macht, bijvoorbeeld 4,5 · 10^6 of met de knoppen.';
  const waarde=w.m*Math.pow(10,w.e),goed=M*Math.pow(10,E);
  if(Math.abs(waarde-goed)<=1e-9*Math.abs(goed)){if(w.gewoon)return 'Dat getal klopt, maar schrijf het in de wetenschappelijke notatie.';return `Dat is gelijk, maar het getal voor de 10-macht moet tussen 1 en 10 liggen. Schrijf ${nl(w.m)} als ${wetTxt(w.m/Math.pow(10,Math.floor(Math.log10(Math.abs(w.m)))),Math.floor(Math.log10(Math.abs(w.m))))}.`;}
  if(Math.abs(w.m-M)<1e-9)return w.e===-E?'Let op het teken van de exponent: bij een getal kleiner dan 1 is de exponent negatief.':'Het getal klopt, maar de exponent niet. Tel hoeveel plaatsen de komma opschuift.';
  return null;
}
function vWetenschap(){
  const soort=rnd(0,4);
  if(soort<=1){
    let M,E,getal;
    if(soort===0){M=kies([2.5,3.2,4.5,6.8,7.05,1.2,9.3]);E=rnd(4,8);getal=Math.round(M*Math.pow(10,E));}
    else{M=kies([3.2,4.5,2.7,8.1,1.6]);E=-rnd(3,6);getal=M*Math.pow(10,E);}
    const gTxt=soort===0?String(getal).replace(/\B(?=(\d{3})+(?!\d))/g,' '):nl(+getal.toFixed(-E+2)).replace(/0+$/,'');
    return {tag:'wetenschappelijke notatie',ask:'Schrijf in de wetenschappelijke notatie.',big:gTxt,cap:['Wetenschappelijke notatie','Een getal tussen 1 en 10, keer een macht van 10.'],
      scene:fa=>blad(gTxt,fa>=1?['= '+wetTxt(M,E)]:['= … · 10^…']),
      steps:[{t:'Schrijf het getal',type:'getal',hint:soort===0?'Zet de komma na het eerste cijfer. Tel hoeveel plaatsen hij opschuift: dat is de exponent.':'Zet de komma na het eerste cijfer dat geen 0 is. Schuift hij naar rechts, dan is de exponent negatief.',velden:[wetVeld('=',M,E)],knoppen:['·','10','^','−','⁻'],diagFn:(w,inv)=>wetDiag(inv,M,E),tip:'Een getal tussen 1 en 10 keer 10 tot een macht.',uit:`${gTxt} = ${wetTxt(M,E)}`}],
      res:`${gTxt} = ${wetTxt(M,E)}`};
  }
  let a,b,ea,eb,opg,M,E,tus;
  if(soort===2){a=rnd(2,4);b=rnd(2,4);ea=rnd(2,6);eb=rnd(2,6);opg=`(${a} · 10${supTxt(ea)}) · (${b} · 10${supTxt(eb)})`;M=a*b;E=ea+eb;tus=[{l:'getal',a:a*b},{l:'exponent',a:ea+eb}];}
  else if(soort===3){a=kies([4,5,6,8]);b=kies([5,6,4]);ea=rnd(2,5);eb=rnd(2,5);opg=`(${a} · 10${supTxt(ea)}) · (${b} · 10${supTxt(eb)})`;M=a*b;E=ea+eb;tus=[{l:'getal',a:a*b},{l:'exponent',a:ea+eb}];}
  else{b=kies([2,4]);a=b*rnd(2,4);ea=rnd(5,9);eb=rnd(1,4);opg=`(${a} · 10${supTxt(ea)}) : (${b} · 10${supTxt(eb)})`;M=a/b;E=ea-eb;tus=[{l:'getal',a:a/b},{l:'exponent',a:ea-eb}];}
  while(M>=10){M/=10;E++;}
  return {tag:'rekenen met machten van 10',ask:'Bereken. Schrijf het antwoord in de wetenschappelijke notatie.',big:opg,cap:['Rekenen in de wetenschappelijke notatie','Getallen met elkaar, machten van 10 met de regels voor machten.'],
    scene:fa=>blad(opg,fa>=2?[`= ${nl(tus[0].a)} · 10${supTxt(tus[1].a)}`,'= '+wetTxt(M,E)]:fa>=1?[`= ${nl(tus[0].a)} · 10${supTxt(tus[1].a)}`]:['= ?']),
    steps:[{t:'Getallen apart, machten van 10 apart',tussen:true,type:'getal',hint:soort===4?'Deel de getallen. Bij delen trek je de exponenten van elkaar af.':'Vermenigvuldig de getallen. Bij keer tel je de exponenten op.',velden:tus,tip:soort===4?'10ᵐ : 10ⁿ = 10ᵐ⁻ⁿ':'10ᵐ · 10ⁿ = 10ᵐ⁺ⁿ',uit:`${nl(tus[0].a)} · 10${supTxt(tus[1].a)}`},
      {t:'Schrijf in de wetenschappelijke notatie',type:'getal',hint:'Ligt het getal voor de 10-macht niet tussen 1 en 10? Schuif de komma en pas de exponent aan.',velden:[wetVeld('=',M,E)],knoppen:['·','10','^','⁻'],diagFn:(w,inv)=>wetDiag(inv,M,E),tip:'Getal tussen 1 en 10.',uit:`${opg} = ${wetTxt(M,E)}`}],
    res:`${opg} = ${wetTxt(M,E)}`};
}

/* ---------- machten delen, exponent 0 en negatieve exponenten (id 8) ---------- */
const machtTxt=(c,v,e)=>`${c===1?'':nl(c)}${v}${e===1?'':supTxt(e)}`;
// Als breuk zonder negatieve exponent ('zonder'), of als macht zonder breuk ('macht').
function machtVeld(goed,wens,toon){
  return {l:'=',tekst:true,toon,a:0,check:t=>{const v=leesVT(t),s=normaal(t);return !!v&&gelijkVT(v,goed)&&(wens==='macht'?!s.includes('/'):!s.includes('^-'))&&typeof vorm(t,{breuk:true})==='object';}};
}
function machtDiag(inv,goed,wens,fouten){
  const v=leesVT(inv[0]),s=normaal(inv[0]);
  if(v&&gelijkVT(v,goed)){if(wens==='macht'&&s.includes('/'))return 'Dat klopt, maar schrijf het als macht, zonder breuk.';if(wens!=='macht'&&s.includes('^-'))return 'Dat klopt, maar er staat nog een negatieve exponent. Schrijf een breuk.';if(!/[a-z]/.test(s)&&s.includes('^'))return 'Dat klopt, maar reken de macht nog uit.';}
  return formuleDiag(inv,goed,fouten,{breuk:true});
}
function vDelen(){
  const soort=rnd(0,5),v=kies(['a','x','p']),n=rnd(2,4),d=rnd(2,5),m=n+d,K=['²','³','⁴','⁵','⁶','^','⁻','/'];
  const maak=(opg,goed,regel,sc,steps,uitk)=>({tag:'machten delen',ask:'Herleid.',big:opg,cap:['Machten delen',regel],scene:sc,steps,res:`${opg} = ${uitk}`});
  if(soort<=1){                                             // delen, zonder of met getallen
    const c=soort?rnd(2,6):1,g=soort?rnd(2,5):1,opg=soort?`(${c*g}${v}${supTxt(m)}) : (${g}${v}${supTxt(n)})`:`${v}${supTxt(m)} : ${v}${supTxt(n)}`,goed=vt([[c,{[v]:d}]]),uitk=machtTxt(c,v,d);
    const regel=soort?'Deel de getallen. Trek de exponenten van elkaar af.':`${v}ᵐ : ${v}ⁿ = ${v}ᵐ⁻ⁿ: trek de exponenten van elkaar af.`;
    const fouten=[[vt([[c,{[v]:m+n}]]),'Optellen hoort bij keer. Bij delen trek je de exponenten van elkaar af.'],[vt([[c,{[v]:m/n}]]),'Deel de exponenten niet. Trek ze van elkaar af.'],[vt([[c*g-g,{[v]:d}]]),'Deel de getallen op elkaar, trek ze niet af.']].filter(([h])=>[...h.values()].every(t=>Number.isInteger(t.e[v]))&&!gelijkVT(h,goed));
    return maak(opg,goed,regel,fa=>fa>=1?blad(opg,soort?[`${c*g} : ${g} = ${c}`,`${v}${supTxt(m)} : ${v}${supTxt(n)} = ${v}${supTxt(m)}⁻${supTxt(n)}`,...(fa>=2?['= '+uitk]:[])]:[`= ${v}${supTxt(m)}⁻${supTxt(n)}`,...(fa>=2?['= '+uitk]:[])]):blad(opg,['= ?']),[
      {t:'De exponent',tussen:true,type:'getal',hint:`Trek de exponenten van elkaar af: ${m} − ${n}.`,velden:[{l:`exponent van ${v}`,a:d}],diag:[[m+n,'Bij delen trek je af. Optellen hoort bij keer.']],tip:`${m} − ${n}`,uit:`${m} − ${n} = ${d}`},
      {t:'Schrijf zo kort mogelijk',type:'getal',hint:regel,velden:[formuleVeld('=',goed)],knoppen:K,diagFn:(w,inv)=>formuleDiag(inv,goed,fouten),tip:regel,uit:`${opg} = ${uitk}`}],uitk);}
  if(soort===2){                                            // exponent 0
    const k=rnd(2,9),[opg,uit,foutG,fm]=kies([[`${v}${supTxt(m)} : ${v}${supTxt(m)}`,1,0,`${v}⁰ is niet 0. Een getal gedeeld door zichzelf is 1.`],[`${k} · ${v}⁰`,k,0,`${v}⁰ is 1, niet 0.`],[`${v}⁰ + ${k}`,k+1,k,`${v}⁰ is 1, niet 0.`],[`(${k}${v})⁰`,1,k,'Alles tussen de haakjes staat tot de macht 0. Dan komt er 1 uit.']]),regel=`${v}⁰ = 1 (als ${v} niet 0 is).`;
    return maak(opg,getalVT(uit),regel,fa=>blad(opg,fa>=1?['= '+uit]:['= ?']),[{t:'Reken uit',type:'getal',hint:`Een macht met exponent 0 is altijd 1. (Alleen 0⁰ bestaat niet.)`,velden:[{l:'=',a:uit}],diag:[[foutG,fm]].filter(x=>x[0]!==uit),tip:regel,uit:`${opg} = ${uit}`}],String(uit));}
  if(soort===3){                                            // zonder negatieve exponent
    const c=kies([1,1,rnd(2,7)]),opg=machtTxt(c,v,-n),goed=vt([[c,{[v]:-n}]]),uitk=toonVT(goed),regel=`${v}⁻ⁿ = 1/${v}ⁿ: de min in de exponent betekent delen.`;
    const q=maak(opg,goed,regel,fa=>blad(opg,fa>=1?[...(c>1?[`= ${c} · 1/${v}${supTxt(n)}`]:[]),'= '+uitk]:['= ?']),[{t:'Schrijf zonder negatieve exponent',type:'getal',hint:`${v}${supTxt(-n)} is 1 gedeeld door ${v}${supTxt(n)}.${c>1?` De ${c} blijft in de teller.`:''}`,velden:[machtVeld(goed,'zonder',uitk)],knoppen:K,
      diagFn:(w,inv)=>machtDiag(inv,goed,'zonder',[[vt([[-c,{[v]:n}]]),'De min in de exponent maakt het getal niet negatief. Hij betekent: delen.'],...(c>1?[[vt([[1/c,{[v]:-n}]]),`De exponent hoort alleen bij ${v}. De ${c} blijft in de teller.`]]:[])]),tip:regel,uit:`${opg} = ${uitk}`}],uitk);
    q.ask='Schrijf zonder negatieve exponent. Typ een breuk als teller/noemer.';return q;}
  if(soort===4){                                            // als macht, met negatieve exponent
    const breuk=Math.random()<.5,opg=breuk?`1/${v}${supTxt(d)}`:`${v}${supTxt(n)} : ${v}${supTxt(m)}`,goed=vt([[1,{[v]:-d}]]),uitk=v+supTxt(-d),regel=breuk?`1/${v}ⁿ = ${v}⁻ⁿ`:'Trek de exponenten af. Komt er een negatief getal uit? Dat mag.';
    const q=maak(opg,goed,regel,fa=>blad(opg,fa>=1?[...(breuk?[]:[`= ${v}${supTxt(n)}⁻${supTxt(m)}`]),'= '+uitk]:['= ?']),[{t:`Schrijf als macht van ${v}`,type:'getal',hint:breuk?`Eén gedeeld door ${v}${supTxt(d)}: de exponent wordt negatief.`:`${n} − ${m} = ${nl(-d)}`,velden:[machtVeld(goed,'macht',uitk)],knoppen:K,
      diagFn:(w,inv)=>machtDiag(inv,goed,'macht',[[vt([[1,{[v]:d}]]),breuk?`${v}${supTxt(d)} staat in de noemer. Dan krijgt de exponent een min.`:`Let op de volgorde: ${n} − ${m}, niet ${m} − ${n}.`],[vt([[-1,{[v]:d}]]),'De min hoort in de exponent, niet voor de letter.']]),tip:regel,uit:`${opg} = ${uitk}`}],uitk);
    q.ask=`Schrijf als macht van ${v}, zonder breuk.`;return q;}
  const g=kies([2,3,4,5,10]),e=g>3?2:rnd(2,3),N=g**e,opg=g+supTxt(-e),goed=getalVT(1/N),uitk=`1/${N}`,regel=`g⁻ⁿ = 1/gⁿ: reken eerst ${g}${supTxt(e)} uit.`;
  const q=maak(opg,goed,regel,fa=>blad(opg,fa>=1?[`= 1/${g}${supTxt(e)}`,...(fa>=2?['= '+uitk]:[])]:['= ?']),[
    {t:`Reken ${g}${supTxt(e)} uit`,tussen:true,type:'getal',hint:Array(e).fill(g).join(' · '),velden:[{l:g+supTxt(e),a:N}],diag:[[g*e,`${g}${supTxt(e)} is ${Array(e).fill(g).join(' · ')}, niet ${g} · ${e}.`]].filter(x=>x[0]!==N),tip:Array(e).fill(g).join(' · '),uit:`${g}${supTxt(e)} = ${N}`},
    {t:'Schrijf als breuk',type:'getal',hint:'De min in de exponent betekent: 1 gedeeld door de macht.',velden:[machtVeld(goed,'zonder',uitk)],knoppen:['/'],diagFn:(w,inv)=>machtDiag(inv,goed,'zonder',[[getalVT(-N),'Er komt geen negatief getal uit. De min betekent: 1 gedeeld door de macht.'],[getalVT(N),'Dat hoort bij de positieve exponent. De min betekent: 1 gedeeld door de macht.']]),tip:regel,uit:`${opg} = ${uitk}`}],uitk);
  q.ask='Schrijf als breuk.';return q;
}

/* ---------- formule omschrijven (id 9): één letter vrijmaken ---------- */
const zonderIs=t=>String(t).replace(/^\s*[a-z]\s*=/i,'');
// Goed is elke formule zonder =-teken die gelijk is aan het antwoord; "y = " ervoor mag.
const vrijVeld=(l,goed,toon)=>({l,tekst:true,toon,a:0,check:t=>{const v=leesVT(zonderIs(t));return !!v&&gelijkVT(v,goed);}});
const vrijDiag=(inv,goed,fouten)=>{const v=leesVT(zonderIs(inv[0]));if(!v)return 'Dat kan ik niet lezen. Schrijf bijvoorbeeld 5 − 3x of (K − 5)/2.';for(const [h,m] of fouten)if(h&&!gelijkVT(h,goed)&&gelijkVT(v,h))return m;return gelijkVT(v,prod(getalVT(-1),goed))?'Let op de tekens: alles is precies andersom.':null;};
const OMSCHRIJF=[
  {f:'O = l · b',ctx:'De oppervlakte O van een rechthoek is de lengte l keer de breedte b.',vrij:'b',uit:'O/l',doe:'delen door l',nee:['keer l','l eraf trekken'],fout:[['o*l','Bij O = l · b staat er keer l. Het omgekeerde is delen door l.'],['l/o','Andersom: deel O door l.'],['o-l','Er staat keer l. Dan haal je l weg door te delen, niet door af te trekken.']]},
  {f:'E = P · t',ctx:'De energie E is het vermogen P keer de tijd t.',vrij:'t',uit:'E/P',doe:'delen door P',nee:['keer P','P eraf trekken'],fout:[['e*p','Het omgekeerde van keer P is delen door P.'],['p/e','Andersom: deel E door P.'],['e-p','Er staat keer P. Dan haal je P weg door te delen, niet door af te trekken.']]},
  {f:'U = I · R',ctx:'De spanning U is de stroomsterkte I keer de weerstand R.',vrij:'I',uit:'U/R',doe:'delen door R',nee:['keer R','R eraf trekken'],fout:[['u*r','Het omgekeerde van keer R is delen door R.'],['r/u','Andersom: deel U door R.'],['u-r','Er staat keer R. Dan haal je R weg door te delen, niet door af te trekken.']]},
  {f:'d = m : V',ctx:'De dichtheid d is de massa m gedeeld door het volume V.',vrij:'m',uit:'d · V',doe:'keer V',nee:['delen door V','V eraf trekken'],fout:[['d/v','Het omgekeerde van delen door V is keer V.'],['v/d','Het omgekeerde van delen door V is keer V.']]}];
function vOmschrijven(){
  const soort=rnd(0,3);
  if(soort===3){const F=kies(OMSCHRIJF),goed=L(asc(F.uit)),fouten=F.fout.map(([h,m])=>[L(h),m]);
    return {tag:'formule omschrijven',ask:F.ctx,big:`${F.f}. Maak ${F.vrij} vrij.`,cap:['Formule omschrijven',`Je wilt een formule die begint met ${F.vrij} = …`],
      scene:fa=>blad(F.f,fa>=2?['↓ '+F.doe,`${F.vrij} = ${F.uit}`]:fa>=1?['↓ '+F.doe]:[`${F.vrij} = ?`]),
      steps:[{t:'Wat doe je aan beide kanten?',tussen:true,type:'keuze',hint:`Kijk wat er met ${F.vrij} gebeurt. Doe het omgekeerde.`,opts:hussel([{t:F.doe,ok:true},...F.nee.map(t=>({t,f:`Kijk wat er met ${F.vrij} gebeurt in ${F.f}. Doe het omgekeerde.`}))]),uit:F.doe},
        {t:`Schrijf ${F.vrij} = …`,type:'getal',hint:`Aan beide kanten ${F.doe}.`,velden:[vrijVeld(`${F.vrij} =`,goed,F.uit)],knoppen:['/','·','(',')'],diagFn:(w,inv)=>vrijDiag(inv,goed,fouten),tip:`Aan beide kanten ${F.doe}.`,uit:`${F.vrij} = ${F.uit}`}],
      res:`${F.f} geeft ${F.vrij} = ${F.uit}`};}
  if(soort===2){const F=kies([{A:'K',n:'n',a:6,b:40,c:'De kosten K (euro) van een feest met n gasten.'},{A:'K',n:'t',a:2,b:3,c:'De kosten K (euro) van een taxirit van t kilometer.'},{A:'H',n:'t',a:4,b:12,c:'De hoogte H (cm) van een plant na t weken.'},{A:'F',n:'C',a:1.8,b:32,c:'De temperatuur in graden Fahrenheit (F) bij C graden Celsius.'}]),A=F.A.toLowerCase(),k=F.a,g=L(`(${A}-${F.b})/${k}`),toonG=`(${F.A} − ${F.b})/${nl(k)}`,f=`${F.A} = ${nl(k)}${F.n} + ${F.b}`;
    return {tag:'formule omschrijven',ask:F.c,big:`${f}. Maak ${F.n} vrij.`,cap:['Formule omschrijven','Werk terug: wat er het laatst bij kwam, haal je er het eerst af.'],
      scene:fa=>blad(f,fa>=1?[`${F.A} − ${F.b} = ${nl(k)}${F.n}`,...(fa>=2?[`${F.n} = ${toonG}`]:[])]:[`${F.n} = ?`]),
      steps:[{t:`Haal eerst ${F.b} weg`,tussen:true,type:'getal',hint:`Trek aan beide kanten ${F.b} af. Rechts blijft ${nl(k)}${F.n} over.`,velden:[vrijVeld(`${nl(k)}${F.n} =`,L(`${A}-${F.b}`),`${F.A} − ${F.b}`)],knoppen:['−','+'],diagFn:(w,inv)=>vrijDiag(inv,L(`${A}-${F.b}`),[[L(`${A}+${F.b}`),`Er staat + ${F.b}. Het omgekeerde is ${F.b} eraf trekken.`]]),tip:`Aan beide kanten − ${F.b}.`,uit:`${nl(k)}${F.n} = ${F.A} − ${F.b}`},
        {t:`Schrijf ${F.n} = …`,type:'getal',hint:`Deel nu alles door ${nl(k)}. Zet haakjes om ${F.A} − ${F.b}.`,velden:[vrijVeld(`${F.n} =`,g,toonG)],knoppen:['(',')','/','−'],diagFn:(w,inv)=>vrijDiag(inv,g,[[L(`${A}-${F.b}/${k}`),`Je deelt nu alleen ${F.b} door ${nl(k)}. Zet haakjes: (${F.A} − ${F.b})/${nl(k)}.`],[L(`${A}/${k}-${F.b}`),`Deel ook ${F.b} door ${nl(k)}.`],[L(`(${A}-${F.b})*${k}`),`Er staat keer ${nl(k)}. Het omgekeerde is delen door ${nl(k)}.`]]),tip:`Deel ${F.A} − ${F.b} in z’n geheel door ${nl(k)}.`,uit:`${F.n} = ${toonG}`}],
      res:`${f} geeft ${F.n} = ${toonG}`};}
  // ax + by = c met b een deler van a en c
  const b=soort===0?1:kies([2,3,4,5,-2,-3]),p=nz(1,4),q=nz(1,6),a=-p*b,c=q*b,y=vt([[p,{x:1}],[q,{}]]),by=vt([[-a,{x:1}],[c,{}]]);
  const f=`${opgave([[a,'x'],[b,'y']])} = ${nl(c)}`,yT=toonVT(y),byT=toonVT(by),bT=co(b,'y');
  const stap1={t:`Breng ${co(a,'x')} naar de andere kant`,type:'getal',tussen:b!==1,hint:`Aan beide kanten ${a>0?`${co(a,'x')} eraf trekken`:`${co(-a,'x')} erbij optellen`}. Links blijft ${bT} over.`,velden:[vrijVeld(`${bT} =`,by,byT)],knoppen:['+','−'],
    diagFn:(w,inv)=>vrijDiag(inv,by,[[vt([[a,{x:1}],[c,{}]]),`Links verdwijnt ${co(a,'x')} als je aan beide kanten ${a>0?'aftrekt':'optelt'}. Let op het teken rechts.`],[vt([[c-a,{x:1}]]),`Een term met x en een getal mag je niet samennemen.`]]),tip:`Aan beide kanten ${a>0?'−':'+'} ${co(Math.abs(a),'x')}.`,uit:`${bT} = ${byT}`};
  const steps=[stap1];
  if(b!==1)steps.push({t:`Deel alles door ${nl(b)}`,type:'getal',hint:`Deel elke term aan de rechterkant door ${nl(b)}.${b<0?' Delen door een negatief getal draait de tekens om.':''}`,velden:[vrijVeld('y =',y,yT)],knoppen:['+','−'],
    diagFn:(w,inv)=>vrijDiag(inv,y,[[vt([[p,{x:1}],[c,{}]]),`Deel ook ${nl(c)} door ${nl(b)}.`],[vt([[-a,{x:1}],[q,{}]]),`Deel ook ${co(-a,'x')} door ${nl(b)}.`]]),tip:`Elke term gedeeld door ${nl(b)}.`,uit:`y = ${yT}`});
  return {tag:'formule omschrijven',ask:'Schrijf de formule in de vorm y = …',big:f,cap:['y vrijmaken','Doe steeds links en rechts hetzelfde, tot y alleen staat.'],
    scene:fa=>blad(f,fa>=steps.length?[...(b!==1?[`${bT} = ${byT}`]:[]),`y = ${yT}`]:fa>=1?[`${bT} = ${byT}`]:['y = ?']),steps,res:`${f} geeft y = ${yT}`};
}

const LEVELS=[
  {id:1,title:'Gelijksoortige termen',ex:'3a + 5a − 2a = 6a',desc:'Neem termen met dezelfde letters en machten samen.',maak:vTermen},
  {id:2,title:'Termen vermenigvuldigen',ex:'3a · 4b = 12ab',desc:'Getallen keer elkaar, letters erachter.',maak:vProduct},
  {id:3,title:'Haakjes wegwerken',ex:'−2(x − 4) = −2x + 8',desc:'Wat voor de haakjes staat, keer elke term erin.',maak:vHaakjes},
  {id:4,title:'Machten',ex:'a³ · a⁴ = a⁷',desc:'Keer, macht van een macht, macht van een product, en optellen.',maak:vMachten},
  {id:8,title:'Machten delen',ex:'a⁷ : a³ = a⁴ · a⁰ = 1 · a⁻² = 1/a²',desc:'Delen, exponent 0 en negatieve exponenten.',maak:vDelen},
  {id:5,title:'Breuken met letters',ex:'a/2 + a/3 = 5a/6',desc:'Optellen, vermenigvuldigen en delen.',maak:vBreuk},
  {id:6,title:'Wetenschappelijke notatie',ex:'(3 · 10⁴) · (2 · 10³) = 6 · 10⁷',desc:'Schrijven en rekenen met machten van 10.',maak:vWetenschap},
  {id:9,title:'Formule omschrijven',ex:'6x + 2y = 10 → y = −3x + 5',desc:'Maak één letter vrij, ook in formules uit andere vakken.',maak:vOmschrijven},
  {id:7,title:'Alles door elkaar',ex:'welke regel past?',desc:'Alle onderdelen door elkaar.',maak:()=>kies([vTermen,vProduct,vHaakjes,vMachten,vDelen,vBreuk,vWetenschap,vOmschrijven])()},
];
const startBeeld=()=>tegels(vt([[2,{a:2}],[3,{a:1}],[2,{b:1}],[4,{}]]),'2a² + 3a + 2b + 4','vier soorten termen');

/* =====================================================================
   VRIJ PROBEREN: typ een formule, het lab herleidt
   ===================================================================== */
let V=Object.assign({f:'3(a + 2) − 2(a − 1) + a²',a:2,b:3},lees('vrij',{}));
function renderVrij(){
  $('#left').innerHTML=`<section class="card">${vrijKop('<p>Typ een formule met letters. Het lab herleidt hem: haakjes weg, gelijksoortige termen samen, machten uitgerekend. Met de schuiven vul je getallen in voor a en b. Voor en na het herleiden komt er hetzelfde uit.</p>','Typ een formule en kijk wat er na het herleiden overblijft.')}
    <label class="veld" style="display:grid"><span><b>Formule</b></span><input id="vf" type="text" autocomplete="off" spellcheck="false" style="width:100%" value="${esc(V.f)}"></label>
    <div class="actions toetsen">${['²','³','·','(',')','/'].map(t=>`<button type="button" class="chipbtn" data-vins="${esc(t)}">${esc(t)}</button>`).join('')}</div>
    <p class="formule" id="vform" aria-live="polite"></p>
    ${schuif('a','a',-5,5,1,V.a)}${schuif('b','b',-5,5,1,V.b)}
    <table class="telling"><tbody id="vtab"></tbody></table>
    <p class="small">Voorbeelden: <button type="button" class="link" data-vb="2a · 3a²">2a · 3a²</button> · <button type="button" class="link" data-vb="(2a)³">(2a)³</button> · <button type="button" class="link" data-vb="4a + 3b − a + 2b">4a + 3b − a + 2b</button> · <button type="button" class="link" data-vb="a/2 + a/3">a/2 + a/3</button> · <button type="button" class="link" data-vb="a² : a⁵">a² : a⁵</button> · <button type="button" class="link" data-vb="(3a)⁰">(3a)⁰</button> · <button type="button" class="link" data-vb="(a + b)(a − b)">(a + b)(a − b)</button></p></section>`;
  const inp=$('#vf');inp.oninput=()=>{V.f=inp.value;vrijBeeld();};
  $('#left').querySelectorAll('[data-vins]').forEach(b=>b.onclick=()=>{const p=inp.selectionStart??inp.value.length;inp.value=inp.value.slice(0,p)+b.dataset.vins+inp.value.slice(inp.selectionEnd??p);inp.focus();V.f=inp.value;vrijBeeld();});
  $('#left').querySelectorAll('[data-vb]').forEach(b=>b.onclick=()=>{inp.value=b.dataset.vb;V.f=inp.value;vrijBeeld();});
  $('#left').querySelectorAll('input[type=range]').forEach(s=>s.oninput=()=>{V[s.id.slice(2)]=+s.value;$('#o_'+s.id.slice(2)).textContent=nl(+s.value);vrijBeeld();});
  vrijBeeld();
}
function waardeVT(m,w){let s=0;for(const t of m.values()){let p=t.c;for(const k in t.e){const x=w[k]??0;if(x===0&&t.e[k]<0)return NaN;p*=Math.pow(x,t.e[k]);}s+=p;}return s;}
function vrijBeeld(){
  bewaar('vrij',V);const rw=(a,b)=>`<tr><td>${a}</td><td>${b}</td></tr>`;
  const m=leesVT(V.f);
  if(!m){$('#vform').textContent='Dat kan ik (nog) niet lezen.';$('#vtab').innerHTML=rw('tip','Schrijf bijvoorbeeld 3a² + 2ab of 2(a + 1). Een macht met ² of ^.');toon(blad(V.f||'…',['?']));caption('Herleiden','Typ een formule met letters.');return;}
  const uit=toonVT(m),w={a:V.a,b:V.b},letters=[...new Set([...m.values()].flatMap(t=>Object.keys(t.e)))].sort();
  $('#vform').textContent=`${V.f} = ${uit}`;
  const voor=waardeVT(m,w);
  $('#vtab').innerHTML=rw('herleid',uit)+rw('aantal termen',m.size)+rw('letters',letters.join(', ')||'geen')+
    rw(`invullen a = ${nl(V.a)}, b = ${nl(V.b)}`,Number.isFinite(voor)?`voor en na: ${nl(Math.round(voor*1000)/1000)}`:'kan niet (delen door 0)');
  toon(kanTegels(m)?tegels(m,V.f,'= '+uit):blad(V.f,['= '+uit]));
  caption('Herleiden',m.size===1?'Er blijft één term over.':`Er blijven ${m.size} termen over: die zijn niet gelijksoortig.`);
}

/* =====================================================================
   UITLEG
   ===================================================================== */
const WALKS=[
  {n:'Termen',s:[
    {id:'term',t:'Wat is een term?',p:'In 3a + 2b − 5 zijn <b>3a</b>, <b>2b</b> en <b>−5</b> de termen. Het getal voor de letter heet de <b>coëfficiënt</b>. Bij a staat eigenlijk 1a.',sc:()=>tegels(vt([[3,{a:1}],[2,{b:1}],[-5,{}]]),'3a + 2b − 5','drie termen')},
    {id:'gelijksoortig',t:'Gelijksoortige termen',p:'Termen met <b>precies dezelfde letters en machten</b> zijn gelijksoortig. Die mag je samennemen: 3a + 5a − 2a = <b>6a</b>. Je telt alleen de getallen op.',sc:()=>tegels(vt([[6,{a:1}]]),'3a + 5a − 2a','= 6a')},
    {id:'niet-gelijksoortig',t:'Niet gelijksoortig',p:'a en b zijn niet gelijksoortig, en a en a² ook niet. 4a + 3b − a + 2b = <b>3a + 5b</b>. En 2a² + 3a kun je niet korter schrijven.',sc:()=>tegels(vt([[3,{a:1}],[5,{b:1}]]),'4a + 3b − a + 2b','= 3a + 5b')}]},
  {n:'Vermenigvuldigen',s:[
    {id:'getallen-letters',t:'Getallen en letters',p:'3a · 4b = 3 · 4 · a · b = <b>12ab</b>. Vermenigvuldig de getallen en zet de letters op alfabet erachter. Het keerteken laat je weg.',sc:()=>blad('3a · 4b',['= 3 · 4 · a · b','= 12ab'])},
    {id:'dezelfde-letter',t:'Dezelfde letter',p:'2a · 5a = 2 · 5 · a · a = <b>10a²</b>. Een letter die twee keer voorkomt, schrijf je als kwadraat. Niet 10a en niet 7a².',sc:()=>blad('2a · 5a',['= 2 · 5 · a · a','= 10a²'])},
    {id:'keer-min',t:'Met een min',p:'−3x · 4xy = <b>−12x²y</b>. Min keer plus is min.',sc:()=>blad('−3x · 4xy',['= −3 · 4 · x · x · y','= −12x²y'])}]},
  {n:'Haakjes',s:[
    {id:'haakjes',t:'Haakjes wegwerken',p:'a(b + 3) = a · b + a · 3 = <b>ab + 3a</b>. Wat voor de haakjes staat, gaat keer <b>elke</b> term in de haakjes. Je ziet het in het rechthoekmodel.',sc:()=>rechthoek('a',['b','3'],['ab','3a'],'a(b + 3)')},
    {id:'min-haakjes',t:'Een min voor de haakjes',p:'−2(x − 4) = −2x <b>+ 8</b>. Min keer min is plus. Een min voor de haakjes verandert alle tekens.',sc:()=>rechthoek('−2',['x','−4'],['−2x','+8'],'−2(x − 4)')},
    {id:'wegwerken',t:'Wegwerken en herleiden',p:'3(a + 2) − 2(a − 1) = 3a + 6 − 2a + 2 = <b>a + 8</b>. Werk eerst alle haakjes weg. Neem daarna gelijksoortige termen samen.',sc:()=>blad('3(a + 2) − 2(a − 1)',['= 3a + 6 − 2a + 2','= a + 8'])}]},
  {n:'Machten',s:[
    {id:'exp-optellen',t:'Keer: exponenten optellen',p:'a³ · a⁴ = (a · a · a) · (a · a · a · a) = <b>a⁷</b>. Dezelfde letter keer elkaar: tel de exponenten op.',sc:()=>factorRij('a³ · a⁴',[['a','a','a'],['a','a','a','a']],'= a⁷')},
    {id:'macht-macht',t:'Macht van een macht',p:'(a³)² = a³ · a³ = <b>a⁶</b>. Vermenigvuldig de exponenten.',sc:()=>factorRij('(a³)²',[['a','a','a'],['a','a','a']],'= a⁶')},
    {id:'macht-product',t:'Macht van een product',p:'(2a)³ = 2a · 2a · 2a = <b>8a³</b>. Ook het getal gaat tot de macht: 2³ = 8.',sc:()=>factorRij('(2a)³',[['2','a'],['2','a'],['2','a']],'= 8a³')},
    {id:'optellen-anders',t:'Optellen is anders',p:'a³ + a³ = <b>2a³</b>, en a³ · a³ = <b>a⁶</b>. Bij optellen blijft de exponent gelijk; alleen bij keer tel je exponenten op. a² + a³ kun je niet korter schrijven.',sc:()=>blad('a³ + a³ en a³ · a³',['a³ + a³ = 2a³','a³ · a³ = a⁶'])}]},
  {n:'Machten delen',s:[
    {id:'machten-delen',t:'Delen: exponenten aftrekken',p:'a⁵ : a² = <b>a³</b>. Boven staan 5 letters a, onder 2. Twee keer valt er een a tegen een a weg. Dus trek je de exponenten van elkaar af: 5 − 2 = 3.',sc:()=>blad('a⁵ : a²',['= a⁵⁻²','= a³'])},
    {id:'exponent-nul',t:'Exponent 0',p:'a³ : a³ = a³⁻³ = a⁰. Maar een getal gedeeld door zichzelf is 1. Dus <b>a⁰ = 1</b>, voor elk getal a behalve 0.',sc:()=>blad('a³ : a³',['= a⁰','= 1'])},
    {id:'exponent-negatief',t:'Negatieve exponent',p:'a² : a⁵ = a²⁻⁵ = <b>a⁻³</b>. Er blijven onder drie letters a over: <b>1/a³</b>. Een min in de exponent betekent dus delen. Zo is 2⁻³ = 1/2³ = 1/8.',sc:()=>blad('a² : a⁵',['= a⁻³','= 1/a³'])}]},
  {n:'Breuken',s:[
    {id:'breuk-gelijknamig',t:'Gelijknamige breuken',p:'a/5 + 2a/5 = <b>3a/5</b>. De noemers zijn gelijk: tel de tellers op, de noemer blijft.',sc:()=>blad('a/5 + 2a/5',['= (a + 2a)/5','= 3a/5'])},
    {id:'breuk-gelijknamig-maken',t:'Eerst gelijknamig maken',p:'a/2 + a/3: maak de noemers gelijk. 6 is deelbaar door 2 en 3. a/2 = 3a/6 en a/3 = 2a/6. Samen <b>5a/6</b>.',sc:()=>blad('a/2 + a/3',['= 3a/6 + 2a/6','= 5a/6'])},
    {id:'breuk-keer',t:'Vermenigvuldigen',p:'2a/3 · 6/a = 12a/3a = <b>4</b>. Teller keer teller, noemer keer noemer. Daarna vereenvoudigen: a valt tegen a weg.',sc:()=>blad('2a/3 · 6/a',['= 12a/3a','= 4'])}]},
  {n:'Wetenschappelijke notatie',s:[
    {id:'notatie-groot',t:'Grote getallen',p:'4 500 000 = <b>4,5 · 10⁶</b>. Zet de komma na het eerste cijfer. De komma schuift 6 plaatsen: dat is de exponent. Het getal voor de 10-macht ligt <b>tussen 1 en 10</b>.',sc:()=>blad('4 500 000',['= 4,5 · 1 000 000','= 4,5 · 10⁶'])},
    {id:'notatie-klein',t:'Kleine getallen',p:'0,00032 = <b>3,2 · 10⁻⁴</b>. De komma schuift 4 plaatsen naar rechts: de exponent is negatief.',sc:()=>blad('0,00032',['= 3,2 · 0,0001','= 3,2 · 10⁻⁴'])},
    {id:'notatie-rekenen',t:'Rekenen',p:'(3 · 10⁴) · (2 · 10³) = 6 · 10⁷. Getallen met elkaar, en 10⁴ · 10³ = 10⁷ (exponenten optellen). Komt er 20 · 10⁷ uit, schrijf dan <b>2 · 10⁸</b>.',sc:()=>blad('(4 · 10⁵) · (5 · 10²)',['= 20 · 10⁷','= 2 · 10⁸'])}]},
  {n:'Formule omschrijven',s:[
    {id:'omschrijf-terug',t:'Eén letter vrijmaken',p:'K = 5n + 25 rekent van n naar K. Wil je van K naar n? Werk dan terug. Eerst 25 eraf: K − 25 = 5n. Dan delen door 5: <b>n = (K − 25)/5</b>. De haakjes zijn nodig: je deelt alles door 5.',sc:()=>blad('K = 5n + 25',['K − 25 = 5n','n = (K − 25)/5'])},
    {id:'omschrijf-y',t:'Naar de vorm y = …',p:'6x + 2y = 10. Trek links en rechts 6x af: 2y = −6x + 10. Deel <b>elke</b> term door 2: <b>y = −3x + 5</b>. Nu zie je meteen het hellingsgetal en het startgetal.',sc:()=>blad('6x + 2y = 10',['2y = −6x + 10','y = −3x + 5'])},
    {id:'omschrijf-product',t:'Formules met keer',p:'s = v · t. Je wilt t weten. Er staat keer v, dus deel je links en rechts door v: <b>t = s/v</b>. Bij een deling doe je het omgekeerde: uit d = m : V volgt m = d · V.',sc:()=>blad('s = v · t',['↓ delen door v','t = s/v'])}]},
  {n:'Veelgemaakte fouten',s:[
    {id:'fout-plus-keer',t:"Plus of keer",p:"Bij <b>optellen</b> blijft de macht gelijk: a³ + a³ = 2a³. Bij <b>vermenigvuldigen</b> tel je de exponenten op: a³ · a³ = a⁶.",sc:()=>foutBeeld("a³ + a³ = a⁶","a³ + a³ = 2a³\na³ · a³ = a⁶")},
    {id:'fout-exponenten',t:"Exponenten bij keer",p:"a³ · a⁴: tel de exponenten op, vermenigvuldig ze niet. Schrijf het uit als je twijfelt: 3 + 4 = 7 factoren.",sc:()=>foutBeeld("a³ · a⁴ = a¹²","a³ · a⁴ = a⁷")},
    {id:'fout-getal-macht',t:"Getal tot de macht",p:"Bij (2a)³ gaat ook de 2 tot de derde macht: 2³ = 8.",sc:()=>foutBeeld("(2a)³ = 2a³","(2a)³ = 8a³")},
    {id:'fout-samennemen',t:"a en b samennemen",p:"3a + 2b kun je niet korter schrijven: a en b zijn <b>niet gelijksoortig</b>.",sc:()=>foutBeeld("3a + 2b = 5ab","3a + 2b blijft 3a + 2b")},
    {id:'fout-min-haakjes',t:"Min voor haakjes",p:"De min geldt voor <b>alle</b> termen tussen de haakjes.",sc:()=>foutBeeld("−(a − 5) = −a − 5","−(a − 5) = −a + 5")},
    {id:'fout-delen',t:'Exponenten bij delen',p:'Bij delen trek je de exponenten <b>af</b>. Je deelt ze niet.',sc:()=>foutBeeld('a⁶ : a² = a³','a⁶ : a² = a⁴')},
    {id:'fout-negatief',t:'Negatieve exponent',p:'Een min in de exponent maakt het getal niet negatief. Hij betekent <b>1 gedeeld door</b> de macht.',sc:()=>foutBeeld('2⁻³ = −8','2⁻³ = 1/2³ = 1/8')},
    {id:'fout-omschrijven',t:'Niet alles gedeeld',p:'Deel je door 2, dan deel je <b>elke</b> term door 2.',sc:()=>foutBeeld('2y = −6x + 10\ny = −3x + 10','2y = −6x + 10\ny = −3x + 5')}]},
];

const LAB={id:'letterslab',titel:'Rekenen met letters',LEVELS,startBeeld,startCap:'Rekenen met letters',WALKS,HULP,renderVrij,
  leerpadNoot:'Typ formules zoals 3a^2 + 2ab of 3a² + 2ab, en een breuk als 5a/6. Herleiden met haakjes in leerjaar 3 oefen je bij <a href="herleidlab.html">Herleiden</a>.',
  uitlegInfo:['Wat is herleiden?','Herleiden is een formule zo kort mogelijk opschrijven zonder dat de waarde verandert. Vul je getallen in voor de letters, dan komt er voor en na het herleiden hetzelfde uit.'],
  doelen:['Je kunt gelijksoortige termen herkennen en samennemen.','Je kunt termen met letters vermenigvuldigen.','Je kunt haakjes wegwerken en daarna herleiden.','Je kunt rekenen met machten: keer, macht van een macht, macht van een product en optellen.','Je kunt machten op elkaar delen en je weet wat een exponent 0 en een negatieve exponent betekenen.','Je kunt breuken met letters optellen, vermenigvuldigen en delen.','Je kunt getallen in de wetenschappelijke notatie schrijven en ermee rekenen.','Je kunt een formule omschrijven: één letter vrijmaken.'],
  opRij:`<table><thead><tr><th>Regel</th><th>Voorbeeld</th></tr></thead><tbody>
    <tr><td>gelijksoortige termen samennemen</td><td>3a + 5a − 2a = 6a</td></tr>
    <tr><td>getallen keer, letters erachter</td><td>3a · 4b = 12ab</td></tr>
    <tr><td>a(b + c) = ab + ac</td><td>−2(x − 4) = −2x + 8</td></tr>
    <tr><td>aᵐ · aⁿ = aᵐ⁺ⁿ</td><td>a³ · a⁴ = a⁷</td></tr>
    <tr><td>(aᵐ)ⁿ = aᵐ·ⁿ</td><td>(a³)² = a⁶</td></tr>
    <tr><td>(ab)ⁿ = aⁿbⁿ</td><td>(2a)³ = 8a³</td></tr>
    <tr><td>aᵐ : aⁿ = aᵐ⁻ⁿ</td><td>a⁷ : a³ = a⁴</td></tr>
    <tr><td>a⁰ = 1 en a⁻ⁿ = 1/aⁿ</td><td>2⁻³ = 1/8</td></tr>
    <tr><td>10ᵐ · 10ⁿ = 10ᵐ⁺ⁿ</td><td>(3 · 10⁴) · (2 · 10³) = 6 · 10⁷</td></tr>
    <tr><td>omschrijven: links en rechts hetzelfde doen</td><td>K = 5n + 25 → n = (K − 25)/5</td></tr></tbody></table>`};
/* testhaak voor modeltests */
if(typeof window!=='undefined')window.Letterslab={leesVT,toonVT,gelijkVT,vorm,leesWet,LEVELS,formuleVeld,formuleDiag};
