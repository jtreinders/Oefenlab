/* Herleidlab: haakjes wegwerken, merkwaardige producten, breuken met letters, wortels. */
const VB=560,VH=520;
const f1=n=>+n.toFixed(1);
const tekst=(x,y,t,c,a='middle')=>`<text x="${f1(x)}" y="${f1(y)}" text-anchor="${a}" class="${c}">${esc(t)}</text>`;

/* ---------- formules lezen en vergelijken ---------- */
// Maakt van invoer als "2x(x−3)", "x^2+5x+6" of "x²+5x+6" een functie van x. Geeft null bij onleesbare invoer.
function leesFormule(s){
  s=String(s).toLowerCase().replace(/\s/g,'').replace(/[−–]/g,'-').replace(/[×·*]/g,'*').replace(/:/g,'/').replace(/,/g,'.').replace(/²/g,'^2').replace(/³/g,'^3').replace(/^[a-z]\(x\)=|^y=/,'');
  if(!s||/[^0-9x.+\-*/^()]/.test(s))return null;
  let i=0;const kijk=()=>s[i];
  function som(){let v=prod();while(kijk()==='+'||kijk()==='-'){const op=s[i++],w=prod();if(!w)return null;const a=v;v=op==='+'?x=>a(x)+w(x):x=>a(x)-w(x);}return v;}
  function prod(){let v=macht();if(!v)return null;
    while(true){const c=kijk();
      if(c==='*'||c==='/'){i++;const w=macht();if(!w)return null;const a=v;v=c==='*'?x=>a(x)*w(x):x=>a(x)/w(x);}
      else if(c==='x'||c==='('||(c&&/[0-9.]/.test(c)&&/[x)]/.test(s[i-1]))){const w=macht();if(!w)return null;const a=v;v=x=>a(x)*w(x);}
      else return v;}}
  function macht(){let v=una();if(!v)return null;if(kijk()==='^'){i++;const w=una();if(!w)return null;const a=v;return x=>Math.pow(a(x),w(x));}return v;}
  function una(){if(kijk()==='-'){i++;const v=macht();return v?x=>-v(x):null;}if(kijk()==='+'){i++;return macht();}return atoom();}
  function atoom(){const c=kijk();
    if(c==='('){i++;const v=som();if(kijk()!==')')return null;i++;return v;}
    if(c==='x'){i++;return x=>x;}
    const m=s.slice(i).match(/^\d*\.?\d+/);if(m){i+=m[0].length;const n=+m[0];return ()=>n;}
    return null;}
  const f=som();return f&&i===s.length?f:null;
}
const PROEF=[1.37,-2.21,0.53,3.17,-0.71];
function gelijk(f,g){return PROEF.every(x=>{const a=f(x),b=g(x);return Number.isFinite(a)&&Number.isFinite(b)?Math.abs(a-b)<1e-6*(1+Math.abs(b)):!Number.isFinite(b);});}
const termen=s=>String(s).replace(/\s/g,'').replace(/[−–]/g,'-').replace(/^[+-]/,'').split(/[+-]/).filter(Boolean).length;
// Veld voor een formule: goed als hij gelijk is aan g en zonder haakjes/breuk en met hooguit max termen.
function formuleVeld(l,g,toonTxt,{max=9,breuk=false,haakjes=false}={}){
  return {l,tekst:true,toon:toonTxt,a:0,check:t=>{const f=leesFormule(t);if(!f||!gelijk(f,g))return false;if(!haakjes&&/[()]/.test(t))return false;if(!breuk&&/[/:]/.test(t))return false;return termen(t)<=max;}};
}
// Waarom is het niet goed? Zoek een bekende fout.
function formuleDiag(inv,g,fouten,{breuk=false,haakjes=false,max=9}={}){
  const t=inv[0],f=leesFormule(t);
  if(!f)return 'Dat kan ik niet lezen. Schrijf bijvoorbeeld x^2 + 5x + 6 of x² + 5x + 6.';
  if(gelijk(f,g)){if(!haakjes&&/[()]/.test(t))return 'Dat klopt, maar er staan nog haakjes. Werk ze weg.';if(!breuk&&/[/:]/.test(t))return 'Dat klopt, maar er staat nog een breuk. Vereenvoudig verder.';if(termen(t)>max)return 'Dat klopt, maar neem gelijksoortige termen nog samen.';}
  for(const [h,m] of fouten)if(gelijk(f,h))return m;
  return null;
}
const xs=(k,macht='')=>k===1?'x'+macht:k===-1?'−x'+macht:nl(k)+'x'+macht;
// Polynoom [c0,c1,c2,c3] netjes schrijven.
function poly(c){const d=[];for(let p=c.length-1;p>=0;p--){const k=c[p];if(!k)continue;const v=p===0?'':p===1?'x':'x'+['','','²','³'][p];const abs=Math.abs(k);d.push([k<0,(v&&abs===1)?v:nl(abs)+v]);}
  if(!d.length)return '0';return d.map(([neg,t],i)=>i===0?(neg?'−':'')+t:(neg?' − ':' + ')+t).join('');}
const pf=c=>x=>c.reduce((s,k,p)=>s+k*Math.pow(x,p),0);
const mul=(a,b)=>{const r=Array(a.length+b.length-1).fill(0);a.forEach((x,i)=>b.forEach((y,j)=>r[i+j]+=x*y));return r;};
const haak=(a,b)=>b===0?xs(a):`(${xs(a)} ${b<0?'−':'+'} ${nl(Math.abs(b))})`; // (ax + b)

/* ---------- het beeld ---------- */
// Rekenblad: de opgave groot en daaronder de stappen die al klaar zijn.
function blad(titel,regels,extra=''){
  let o=tekst(VB/2,70,titel,'h-titel');
  regels.forEach((r,i)=>o+=tekst(VB/2,140+i*54,r,i===regels.length-1&&regels.length>1?'h-regel laatst':'h-regel'));
  return {svg:o+extra,vb:`0 0 ${VB} ${VH}`,alt:titel+'. '+regels.join('. ')};
}
// Oppervlaktemodel van (p + q)(r + s): vakjes met de deelproducten.
function oppModel(kop1,kop2,cellen,maten,titel){
  const [w1,w2]=maten[0],[h1,h2]=maten[1],tot=Math.max(w1+w2,h1+h2),s=330/tot,x0=(VB-(w1+w2)*s)/2+20,y0=120;
  let o=titel?tekst(VB/2,60,titel,'h-titel'):'';
  const vak=(x,y,w,h,t,k)=>{o+=`<rect class="h-vak v${k}" x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}"/>`;if(t)o+=tekst(x+w/2,y+h/2+8,t,'h-vaktxt');};
  vak(x0,y0,w1*s,h1*s,cellen[0],0);vak(x0+w1*s,y0,w2*s,h1*s,cellen[1],1);vak(x0,y0+h1*s,w1*s,h2*s,cellen[2],1);vak(x0+w1*s,y0+h1*s,w2*s,h2*s,cellen[3],2);
  o+=tekst(x0+w1*s/2,y0-14,kop1[0],'h-kop')+tekst(x0+w1*s+w2*s/2,y0-14,kop1[1],'h-kop');
  o+=tekst(x0-14,y0+h1*s/2+6,kop2[0],'h-kop','end')+tekst(x0-14,y0+h1*s+h2*s/2+6,kop2[1],'h-kop','end');
  return {svg:o,vb:`0 0 ${VB} ${VH}`,alt:'Oppervlaktemodel: '+cellen.filter(Boolean).join(', ')};
}

/* ---------- Oefenen ---------- */
const nz=()=>kies([-1,1])*rnd(1,7);
function vHaakjes(){
  const a=kies([2,3,4,5,-2,-3]),b=rnd(1,5),c=nz(),e=nz(),k=kies([2,3,-2]),soort=rnd(0,2);
  let d=kies([2,3,-2,-3,-1]);if(a+d===0)d=-1; // anders kan alles wegvallen (uitkomst 0)
  let opg,coef,fout;
  if(soort===0){opg=`${nl(a)}${haak(b,c)}`;coef=[a*c,a*b];fout=[[pf([c,a*b]),`Vermenigvuldig ook ${nl(c)} met ${nl(a)}.`],[pf([a*c,b]),`Vermenigvuldig ook ${xs(b)} met ${nl(a)}.`],[pf([-a*c,a*b]),'Let op het teken: min keer min is plus, min keer plus is min.']];}
  else if(soort===1){opg=`${xs(k)}${haak(b,c)}`;coef=[0,k*c,k*b];fout=[[pf([c,0,k*b]),`Vermenigvuldig ook ${nl(c)} met ${xs(k)}.`],[pf([0,k*c,k*b/1]).length?pf([0,k*c+k*b]):null,'x · x = x², niet 2x.']].filter(f=>f[0]);}
  else{opg=`${nl(a)}${haak(1,c)} ${d<0?'−':'+'} ${nl(Math.abs(d))}${haak(1,e)}`;coef=[a*c+d*e,a+d];fout=[[pf([a*c-d*e,a+d]),`Let op het teken bij ${nl(d)} · ${nl(e)}.`],[pf([a*c+e,a+d]),`Vermenigvuldig ook ${nl(e)} met ${nl(d)}.`]];}
  const g=pf(coef),ant=poly(coef),max=coef.filter(Boolean).length;
  return {tag:'haakjes wegwerken',ask:'Werk de haakjes weg en herleid.',big:opg,cap:['Haakjes wegwerken','Vermenigvuldig het getal voor de haakjes met elke term erin.'],
    scene:fa=>blad(opg,fa>=1?['= '+ant]:['= ?']),
    steps:[{t:'Schrijf zonder haakjes',type:'getal',hint:'Vermenigvuldig met elke term binnen de haakjes. Let op de tekens. Neem daarna gelijksoortige termen samen.',
      velden:[formuleVeld('=',g,ant,{max})],diagFn:(w,inv)=>formuleDiag(inv,g,fout,{max}),tip:'Het getal voor de haakjes gaat naar elke term.',uit:`${opg} = ${ant}`}],
    res:`${opg} = ${ant}`};
}
function vTweeHaakjes(){
  const a=nz(),b=nz(),coef=[a*b,a+b,1],g=pf(coef),opg=`${haak(1,a)}${haak(1,b)}`,ant=poly(coef);
  const cel=[`x²`,`${xs(b)}`,`${xs(a)}`,nl(a*b)];
  return {tag:'twee haakjes',ask:'Werk de haakjes weg en herleid.',big:opg,cap:['Twee haakjes','Elke term van de eerste haakjes keer elke term van de tweede: 4 producten.'],
    scene:fa=>oppModel(['x',nl(b)],['x',nl(a)],fa>=1?cel:[null,null,null,null],[[5,Math.max(1,Math.abs(b))],[5,Math.max(1,Math.abs(a))]],opg),
    steps:[{t:'De vier producten',tussen:true,type:'getal',hint:`x · x, x · ${nl(b)}, ${nl(a)} · x en ${nl(a)} · ${nl(b)}.`,velden:[{l:'getal bij x (samen)',a:a+b},{l:'getal zonder x',a:a*b}],tip:`${nl(b)} + ${nl(a)} en ${nl(a)} · ${nl(b)}`,uit:`x² + ${xs(b)} + ${xs(a)} + ${nl(a*b)}`.replace(/\+ −/g,'− ')},
      {t:'Schrijf het antwoord',type:'getal',hint:'Neem de termen met x samen.',velden:[formuleVeld('=',g,ant,{max:3})],diagFn:(w,inv)=>formuleDiag(inv,g,[[pf([a*b,0,1]),'Je mist de termen met x: vermenigvuldig ook kruiselings.'],[pf([a+b,a*b,1]),'Je hebt optellen en vermenigvuldigen omgewisseld.']],{max:3}),tip:'Schrijf x² + … x + …',uit:`${opg} = ${ant}`}],
    res:`${opg} = ${ant}`};
}
function vMerkwaardig(){
  const a=rnd(1,9),k=kies([1,1,1,2,3]),soort=kies(['plus','min','verschil']);
  let opg,coef,regel;
  if(soort==='plus'){opg=`(${xs(k)} + ${a})²`;coef=[a*a,2*k*a,k*k];regel='(a + b)² = a² + 2ab + b²';}
  else if(soort==='min'){opg=`(${xs(k)} − ${a})²`;coef=[a*a,-2*k*a,k*k];regel='(a − b)² = a² − 2ab + b²';}
  else{opg=`(${xs(k)} + ${a})(${xs(k)} − ${a})`;coef=[-a*a,0,k*k];regel='(a + b)(a − b) = a² − b²';}
  const g=pf(coef),ant=poly(coef),s=soort==='min'?-1:1;
  const fout=[[pf([soort==='verschil'?a*a:a*a,0,k*k]),soort==='verschil'?'Let op: + b · − b geeft − b².':'Je bent de middelste term 2ab vergeten. (a + b)² is (a + b)(a + b).'],[pf([a*a,s*k*a,k*k]),'De middelste term is 2ab: twee keer het product.'],[pf([s*a*a,s*2*k*a,k]),`Ook ${xs(k)} moet in het kwadraat.`]];
  return {tag:'merkwaardig product',ask:'Werk de haakjes weg met een merkwaardig product.',big:opg,cap:['Merkwaardige producten',regel],
    scene:fa=>soort==='verschil'?blad(opg,fa>=1?[regel,'= '+ant]:[regel]):oppModel([xs(k),String(s*a).replace('-','−')],[xs(k),String(s*a).replace('-','−')],fa>=1?[poly([0,0,k*k]),poly([0,s*k*a]),poly([0,s*k*a]),nl(a*a)]:[null,null,null,null],[[4,Math.min(4,a/k*1.2+.6)],[4,Math.min(4,a/k*1.2+.6)]],opg),
    steps:[{t:'Kies de regel',tussen:true,type:'keuze',hint:'Kijk naar de vorm: een kwadraat van een som, van een verschil, of som keer verschil?',
        opts:hussel([{t:'(a + b)² = a² + 2ab + b²',ok:soort==='plus',f:'Kijk naar het teken en of het een kwadraat is.'},{t:'(a − b)² = a² − 2ab + b²',ok:soort==='min',f:'Kijk naar het teken en of het een kwadraat is.'},{t:'(a + b)(a − b) = a² − b²',ok:soort==='verschil',f:'Dat is alleen bij (a + b)(a − b).'}]),uit:regel},
      {t:'Schrijf het antwoord',type:'getal',hint:`a = ${xs(k)} en b = ${a}.`,velden:[formuleVeld('=',g,ant,{max:3})],diagFn:(w,inv)=>formuleDiag(inv,g,fout,{max:3}),tip:regel,uit:`${opg} = ${ant}`}],
    res:`${opg} = ${ant}`};
}
function vDrieterm(){
  if(Math.random()<.4){const k=kies([2,3,-2,-1]),a=nz(),coef=[k*a*a,2*k*a,k],g=pf(coef),opg=`${k===-1?'−':nl(k)}${haak(1,a)}²`,ant=poly(coef);
    return {tag:'factor voor een kwadraat',ask:'Werk de haakjes weg en herleid.',big:opg,cap:['Eerst het kwadraat','Werk eerst het kwadraat uit, dan pas vermenigvuldigen.'],scene:fa=>blad(opg,fa>=1?[`= ${k===-1?'−':nl(k)}(${poly([a*a,2*a,1])})`,'= '+ant]:['= ?']),
      steps:[{t:'Werk eerst het kwadraat uit',tussen:true,type:'getal',hint:'Gebruik (a + b)² = a² + 2ab + b².',velden:[formuleVeld(`${haak(1,a)}² =`,pf([a*a,2*a,1]),poly([a*a,2*a,1]),{max:3})],diagFn:(w,inv)=>formuleDiag(inv,pf([a*a,2*a,1]),[[pf([a*a,0,1]),'Vergeet de middelste term 2ab niet.']],{max:3}),tip:'(a + b)² = a² + 2ab + b²',uit:`${haak(1,a)}² = ${poly([a*a,2*a,1])}`},
        {t:'Vermenigvuldig',type:'getal',hint:`Vermenigvuldig elke term met ${nl(k)}.`,velden:[formuleVeld('=',g,ant,{max:3})],diagFn:(w,inv)=>formuleDiag(inv,g,[[pf([(k*a)**2,2*k*k*a,k*k]),`Je hebt ${nl(k)} mee gekwadrateerd. Het kwadraat hoort alleen bij de haakjes.`]],{max:3}),tip:`${nl(k)} keer elke term`,uit:`${opg} = ${ant}`}],
      res:`${opg} = ${ant}`};}
  const a=nz(),p=rnd(-4,4),q=nz(),coef=mul([a,1],[q,p,1]),g=pf(coef),drie=poly([q,p,1]),opg=`${haak(1,a)}(${drie})`,ant=poly(coef);
  return {tag:'tweeterm × drieterm',ask:'Werk de haakjes weg en herleid.',big:opg,cap:['Tweeterm keer drieterm','Elke term van de eerste haakjes keer elke term van de tweede: 6 producten.'],
    scene:fa=>blad(opg,fa>=1?[`= x(${drie}) ${a<0?'−':'+'} ${nl(Math.abs(a))}(${drie})`,'= '+ant]:['= x(…) + …(…)']),
    steps:[{t:'Schrijf het antwoord',type:'getal',hint:`Doe eerst x keer de drieterm, dan ${nl(a)} keer de drieterm. Neem gelijksoortige termen samen.`,velden:[formuleVeld('=',g,ant,{max:4})],diagFn:(w,inv)=>formuleDiag(inv,g,[[pf(mul([0,1],[q,p,1])),`Vermenigvuldig ook ${nl(a)} met de drieterm.`]],{max:4}),tip:'6 producten, dan samennemen.',uit:`${opg} = ${ant}`}],
    res:`${opg} = ${ant}`};
}
function vBreuk(){
  const soort=rnd(0,3);let opg,g,ant,fout=[],tip;
  if(soort===0){const k=kies([2,3,4,5]),m=kies([2,3,4]),n=rnd(1,2);opg=`${k*m}x² / ${m}x`.replace(/^1x/,'x');g=x=>k*x;ant=xs(k);tip=`Deel de getallen: ${k*m} : ${m}. Deel de letters: x² : x = x.`;fout=[[x=>k*x*x,'x² : x = x. Streep één x weg.']];}
  else if(soort===1){const k=kies([2,3,4,5]),a=nz();opg=`(${xs(k)} ${k*a<0?'−':'+'} ${nl(Math.abs(k*a))}) / ${k}`;g=pf([a,1]);ant=poly([a,1]);tip=`Deel beide termen door ${k}.`;fout=[[pf([k*a,1]),`Deel ook ${nl(k*a)} door ${k}.`],[pf([a,k]),`Deel ook ${xs(k)} door ${k}.`]];}
  else if(soort===2){const a=nz();opg=`(x² ${a<0?'−':'+'} ${xs(Math.abs(a))}) / x`;g=pf([a,1]);ant=poly([a,1]);tip='Deel beide termen door x.';fout=[[pf([0,a,1]),'Deel ook x² door x.'],[pf([a,0,1]),'Deel x² door x: dat geeft x.']];}
  else{const a=rnd(2,9);opg=`(x² − ${a*a}) / (x − ${a})`;g=pf([a,1]);ant=poly([a,1]);tip=`x² − ${a*a} = (x + ${a})(x − ${a}). Streep (x − ${a}) weg.`;fout=[[pf([-a,1]),`Ontbind x² − ${a*a} = (x + ${a})(x − ${a}).`],[x=>x+a*a/a,'']];}
  return {tag:'breuk vereenvoudigen',ask:'Vereenvoudig.',big:opg,cap:['Breuken met letters','Je mag alleen wegstrepen wat met keer aan elkaar vastzit.'],
    scene:fa=>blad(opg,fa>=1?['= '+ant]:['= ?']),
    steps:[{t:'Vereenvoudig',type:'getal',hint:tip,velden:[formuleVeld('=',g,ant,{max:2})],diagFn:(w,inv)=>formuleDiag(inv,g,fout.filter(f=>f[1]),{max:2}),tip,uit:`${opg} = ${ant}`}],
    res:`${opg} = ${ant}`};
}
function vGebroken(){
  const soort=rnd(0,2);let opg,x,stap1,tip;
  if(soort===0){const b=kies([2,3,4,5,6]),x0=kies([2,3,4,5,6,8,10,12]),a=b*x0;opg=`${a} / x = ${b}`;x=x0;stap1=`${b} · x = ${a}`;tip=`Kruislings: ${b} · x = ${a}, dus x = ${a} : ${b}.`;}
  else if(soort===1){const c=kies([2,3,4,-2]),x0=nz(),a=x0*(c-1);if(!a)return vGebroken();opg=`(x ${a<0?'−':'+'} ${nl(Math.abs(a))}) / x = ${nl(c)}`;x=x0;stap1=`x ${a<0?'−':'+'} ${nl(Math.abs(a))} = ${nl(c)}x`;tip=`Vermenigvuldig met x: x + ${nl(a)} = ${nl(c)}x. Breng de x'en naar één kant.`.replace('+ −','− ');}
  else{const c=kies([2,3,4,5]),x0=nz(),b=rnd(1,6),a=c*(x0+b);opg=`${a} / (x + ${b}) = ${c}`;x=x0;stap1=`${c}(x + ${b}) = ${a}`;tip=`Kruislings: ${c}(x + ${b}) = ${a}. Dan x + ${b} = ${a/c}.`;}
  return {tag:'gebroken vergelijking',ask:'Los op.',big:opg,cap:['Gebroken vergelijking','Haal de breuk weg met kruislings vermenigvuldigen.'],
    scene:fa=>blad(opg,fa>=1?[stap1,`x = ${nl(x)}`]:['…']),
    steps:[{t:'Los op',type:'getal',hint:tip,velden:[{l:'x =',a:x}],diag:[[1/x,'Je hebt omgekeerd gedeeld.'],[-x,'Let op het teken.']].filter(d=>Math.abs(d[0]-x)>1e-9),tip,uit:`${stap1}, dus x = ${nl(x)}`},
      {t:'Controleer',tussen:true,type:'keuze',hint:'Vul je antwoord in de vergelijking in. Wordt de noemer 0?',opts:[{t:'klopt, de noemer is niet 0',ok:true},{t:'de noemer wordt 0',f:`Vul x = ${nl(x)} in: de noemer is niet 0.`}],uit:'De oplossing klopt.'}],
    res:`${opg}: x = ${nl(x)}`};
}
/* wortels: a√b, met b zonder kwadraat erin */
function wortelVorm(n){let a=1,b=n;for(let k=Math.floor(Math.sqrt(n));k>1;k--)if(n%(k*k)===0){a=k;b=n/(k*k);break;}return [a,b];}
const wTxt=(a,b)=>b===1?String(a):(a===1?'':a)+'√'+b;
function wortelVeld(l,a,b){return {l,tekst:true,toon:wTxt(a,b),a:0,check:t=>{t=t.replace(/\s/g,'').replace(/wortel|v(?=\d)/gi,'√').replace(/[·*×]/g,'');const m=t.match(/^(\d*)√\(?(\d+)\)?$/);
  if(b===1)return /^\d+$/.test(t)&&+t===a;if(!m)return false;return (+(m[1]||1))===a&&+m[2]===b;}};}
function wortelDiag(inv,a,b){const t=inv[0].replace(/\s/g,'').replace(/[·*×]/g,''),m=t.match(/^(\d*)√\(?(\d+)\)?$/);if(!m)return 'Schrijf een wortel met de knop √, bijvoorbeeld 5√2.';
  const A=+(m[1]||1),B=+m[2];if(A*A*B===a*a*b){const [c,d]=wortelVorm(B);return c>1?`Dat is gelijk, maar ${B} heeft nog een kwadraat ${c*c} in zich. Haal het eruit.`:null;}return 'Dat is niet gelijk. Reken terug: '+(A>1?A+'² · ':'')+B+' moet '+(a*a*b)+' zijn.';}
function vWortel(){
  const soort=kies(['herleid','herleid','keer','noemer']);
  if(soort==='herleid'){const b=kies([2,3,5,6,7,10]),a=rnd(2,7),n=a*a*b;
    return {tag:'wortel herleiden',ask:'Herleid. Haal zo veel mogelijk buiten de wortel.',big:`√${n}`,cap:['Wortels herleiden','Zoek het grootste kwadraat dat in het getal past.'],
      scene:fa=>blad(`√${n}`,fa>=1?[`= √(${a*a} · ${b})`,`= √${a*a} · √${b}`,`= ${wTxt(a,b)}`]:['= √(… · …)']),
      steps:[{t:'Grootste kwadraat',tussen:true,type:'getal',hint:'Kwadraten zijn 4, 9, 16, 25, 36, 49. Welk grootste kwadraat past in '+n+'?',velden:[{l:'kwadraat',a:a*a}],diag:[[4,'4 past erin, maar er is een groter kwadraat.']].filter(d=>a*a!==4),tip:`${n} = ${a*a} · ${b}`,uit:`${n} = ${a*a} · ${b}`},
        {t:'Herleid',type:'getal',hint:`√(${a*a} · ${b}) = √${a*a} · √${b}. Gebruik de knop √.`,velden:[wortelVeld('=',a,b)],knoppen:['√'],diagFn:(w,inv)=>wortelDiag(inv,a,b),tip:`√${a*a} = ${a}`,uit:`√${n} = ${wTxt(a,b)}`}],
      res:`√${n} = ${wTxt(a,b)}`};}
  if(soort==='keer'){const p=kies([2,3,5,6]),q=kies([2,3,6,8,10,12]),[A,B]=wortelVorm(p*q);
    return {tag:'wortels vermenigvuldigen',ask:'Herleid.',big:`√${p} · √${q}`,cap:['Wortels vermenigvuldigen','√a · √b = √(ab)'],
      scene:fa=>blad(`√${p} · √${q}`,fa>=1?[`= √${p*q}`,`= ${wTxt(A,B)}`]:['= √…']),
      steps:[{t:'Herleid',type:'getal',hint:`√${p} · √${q} = √${p*q}. Haal daarna het kwadraat eruit.`,velden:[wortelVeld('=',A,B)],knoppen:['√'],diagFn:(w,inv)=>wortelDiag(inv,A,B),tip:`√${p*q}`,uit:`√${p} · √${q} = √${p*q} = ${wTxt(A,B)}`}],
      res:`√${p} · √${q} = ${wTxt(A,B)}`};}
  const b=kies([2,3,5,6,7]),k=rnd(1,5)*b;const [A,B]=[k/b,b];
  return {tag:'wortel uit de noemer',ask:'Schrijf zonder wortel in de noemer.',big:`${k} / √${b}`,cap:['Wortel uit de noemer','Vermenigvuldig teller en noemer met dezelfde wortel.'],
    scene:fa=>blad(`${k} / √${b}`,fa>=1?[`= (${k} · √${b}) / (√${b} · √${b})`,`= ${k}√${b} / ${b}`,`= ${wTxt(A,B)}`]:['= …']),
    steps:[{t:'Herleid',type:'getal',hint:`Vermenigvuldig teller en noemer met √${b}. √${b} · √${b} = ${b}.`,velden:[wortelVeld('=',A,B)],knoppen:['√'],diagFn:(w,inv)=>wortelDiag(inv,A,B),tip:`${k}√${b} : ${b}`,uit:`${k} / √${b} = ${k}√${b} / ${b} = ${wTxt(A,B)}`}],
    res:`${k} / √${b} = ${wTxt(A,B)}`};
}
function vWortelVgl(){
  const soort=kies(['gewoon','gewoon','factor','geen']);
  if(soort==='geen'){const a=rnd(1,9),b=rnd(1,6);const opg=`√(x + ${a}) = −${b}`;
    return {tag:'wortelvergelijking',ask:'Los op.',big:opg,cap:['Wortelvergelijking','Een wortel is nooit negatief.'],scene:fa=>blad(opg,fa>=1?['Een wortel is nooit negatief.','Geen oplossing.']:['…']),
      steps:[{t:'Heeft de vergelijking een oplossing?',type:'keuze',hint:'Wat komt er uit een wortel: een positief of een negatief getal?',opts:hussel([{t:'geen oplossing',ok:true},{t:`x = ${b*b-a}`,f:`Vul in: √(${b*b-a} + ${a}) = √${b*b} = ${b}, niet −${b}. Controleer altijd.`}]),uit:'Een wortel is nooit negatief: geen oplossing.'}],
      res:`${opg}: geen oplossing`};}
  if(soort==='factor'){const k=kies([2,3]),c=k*rnd(2,6),x=(c/k)**2;const opg=`${k}√x = ${c}`;
    return {tag:'wortelvergelijking',ask:'Los op.',big:opg,cap:['Wortelvergelijking','Eerst de wortel vrijmaken, dan kwadrateren.'],scene:fa=>blad(opg,fa>=2?[`√x = ${c/k}`,`x = ${x}`]:fa>=1?[`√x = ${c/k}`]:['…']),
      steps:[{t:'Maak de wortel vrij',tussen:true,type:'getal',hint:`Deel beide kanten door ${k}.`,velden:[{l:'√x =',a:c/k}],tip:`${c} : ${k}`,uit:`√x = ${c/k}`},
        {t:'Kwadrateer',type:'getal',hint:'Kwadrateer beide kanten.',velden:[{l:'x =',a:x}],diag:[[c*c,`Maak eerst de wortel vrij: deel door ${k}.`],[(c/k)*2,'Kwadrateren is keer zichzelf, niet keer 2.']],tip:`${c/k}²`,uit:`x = ${c/k}² = ${x}. Controle: ${k}√${x} = ${c}. Klopt.`}],
      res:`${opg}: x = ${x}`};}
  const a=rnd(-6,9)||3,b=rnd(2,8),x=b*b-a,opg=`√(x ${a<0?'−':'+'} ${Math.abs(a)}) = ${b}`;
  return {tag:'wortelvergelijking',ask:'Los op.',big:opg,cap:['Wortelvergelijking','Kwadrateer beide kanten en controleer je antwoord.'],
    scene:fa=>blad(opg,fa>=2?[`x ${a<0?'−':'+'} ${Math.abs(a)} = ${b*b}`,`x = ${x}`]:fa>=1?[`x ${a<0?'−':'+'} ${Math.abs(a)} = ${b*b}`]:['…']),
    steps:[{t:'Kwadrateer beide kanten',tussen:true,type:'getal',hint:`Links verdwijnt de wortel. Rechts staat ${b}².`,velden:[{l:`x ${a<0?'−':'+'} ${Math.abs(a)} =`,a:b*b}],diag:[[2*b,'Kwadrateren is keer zichzelf.']],tip:`${b}² = ${b*b}`,uit:`x ${a<0?'−':'+'} ${Math.abs(a)} = ${b*b}`},
      {t:'Los op',type:'getal',hint:'Maak x vrij.',velden:[{l:'x =',a:x}],diag:[[b-a,'Kwadrateer eerst beide kanten.'],[b*b+a,'Let op het teken: haal '+a+' van beide kanten af.']].filter(d=>d[0]!==x),tip:`${b*b} − ${a}`.replace('− −','+ '),uit:`x = ${x}. Controle: √(${x} ${a<0?'−':'+'} ${Math.abs(a)}) = √${b*b} = ${b}. Klopt.`}],
    res:`${opg}: x = ${x}`};
}
function vAfsplitsen(){
  const p=nz(),c=rnd(-9,9),b=2*p,q=c-p*p,opg=poly([c,b,1]),ant=`(x ${p<0?'−':'+'} ${Math.abs(p)})² ${q<0?'−':'+'} ${Math.abs(q)}`.replace(/ \+ 0$| − 0$/,'');
  return {tag:'kwadraatafsplitsen',ask:'Schrijf in de vorm (x + p)² + q.',big:opg,cap:['Kwadraatafsplitsen','x² + bx = (x + b/2)² − (b/2)²'],
    scene:fa=>blad(opg,fa>=1?[`x² ${b<0?'−':'+'} ${Math.abs(b)}x = (x ${p<0?'−':'+'} ${Math.abs(p)})² − ${p*p}`,'= '+ant]:['= (x + …)² + …']),
    steps:[{t:'Het getal in de haakjes',tussen:true,type:'getal',hint:`Neem de helft van het getal bij x: ${b} : 2.`,velden:[{l:'p',a:p}],diag:[[b,'Neem de helft van het getal bij x.'],[-p,'Let op het teken: het teken bij x blijft.']],tip:`${b} : 2`,uit:`p = ${p}: (x ${p<0?'−':'+'} ${Math.abs(p)})² = ${poly([p*p,b,1])}`},
      {t:'Het losse getal',type:'getal',hint:`(x ${p<0?'−':'+'} ${Math.abs(p)})² geeft ${p*p} te veel. Trek dat af van ${c}.`,velden:[{l:'q',a:q}],diag:[[c+p*p,`(x ${p<0?'−':'+'} ${Math.abs(p)})² geeft al + ${p*p}. Trek dat eraf.`],[c,`Je moet nog ${p*p} aftrekken.`]],tip:`${c} − ${p*p}`,uit:`${opg} = ${ant}`}],
    res:`${opg} = ${ant}`};
}
/* ---------- breuken met letters optellen en vermenigvuldigen (vwo 3, 5.3B) ---------- */
const plx=q=>`x ${q<0?'−':'+'} ${Math.abs(q)}`;
function vBreukOptel(){
  const soort=kies(['gelijk','gelijk','ongelijk','ongelijk','keer']);
  if(soort==='gelijk'){const q=nz(),a=rnd(1,6),b=rnd(-6,6),d=rnd(-6,6),min=Math.random()<.5,c=min?kies([1,2,3,4,5].filter(v=>v!==a)):rnd(1,5),A=min?a-c:a+c,B=min?b-d:b+d,n=plx(q);
    const t1=poly([b,a]),t2=poly([d,c]),opg=`(${t1}) / (${n}) ${min?'−':'+'} (${t2}) / (${n})`,teller=poly([B,A])||'0';
    return {tag:'gelijknamige breuken',ask:`Herleid tot één breuk.`,big:opg,cap:['Gelijknamige breuken','Dezelfde noemer: neem de tellers samen, de noemer blijft gelijk.'],
      scene:fa=>blad(opg,fa>=1?[`= (${t1} ${min?'−':'+'} (${t2})) / (${n})`,`= (${teller}) / (${n})`]:['= (…) / ('+n+')']),
      steps:[{t:'De nieuwe teller',type:'getal',hint:min?`Let op: de min staat voor de hele tweede teller. ${t2} wordt ${poly([-d,-c])}.`:'Tel de tellers op. De noemer blijft '+n+'.',
        velden:[{l:'getal bij x',a:A},{l:'los getal',a:B}],diag:min?[[a-c,b+d,'De min geldt voor de hele teller: ook het losse getal krijgt een ander teken.']]:[],uit:`= (${teller}) / (${n})`}],
      res:`${opg} = (${teller}) / (${n})`};}
  if(soort==='ongelijk'){const p=rnd(1,6),r=rnd(1,6),q=nz(),n=plx(q),opg=`${p} / x + ${r} / (${n})`,A=p+r,B=p*q,teller=poly([B,A]);
    return {tag:'ongelijknamige breuken',ask:'Herleid tot één breuk.',big:opg,cap:['Ongelijknamige breuken','Maak de breuken eerst gelijknamig. De gemeenschappelijke noemer is het product van de noemers.'],
      scene:fa=>blad(opg,fa>=2?[`= ${p}(${n}) / (x(${n})) + ${r}x / (x(${n}))`,`= (${teller}) / (x(${n}))`]:fa>=1?[`noemer: x(${n})`]:['= … / …']),
      steps:[{t:'Gemeenschappelijke noemer',tussen:true,type:'keuze',hint:'Welke noemer is deelbaar door x én door '+n+'?',
          opts:hussel([{t:`x(${n})`,ok:true},{t:`x + (${n})`,f:'Noemers tel je niet op. Vermenigvuldig ze.'},{t:`${n}`,f:'Die noemer is niet deelbaar door x.'}]),uit:`De noemer wordt x(${n}).`},
        {t:'De nieuwe teller',type:'getal',hint:`${p} / x = ${p}(${n}) / (x(${n})) en ${r} / (${n}) = ${r}x / (x(${n})). Tel de tellers op.`,
          velden:[{l:'getal bij x',a:A},{l:'los getal',a:B}],diag:[[A,q,`Vermenigvuldig ook het losse getal ${q} met ${p}.`],[p+r,0,`${p}(${n}) geeft ook een los getal: ${p} · ${q}.`]].filter(d=>d[1]!==B),uit:`= (${teller}) / (x(${n}))`}],
      res:`${opg} = (${teller}) / (x(${n}))`};}
  const a=rnd(2,6),b=kies([2,3,4,6]),c=b*rnd(1,4),k=a*c/b,opg=`${a}x / ${b} · ${c} / x²`;
  return {tag:'breuken vermenigvuldigen',ask:'Herleid. Schrijf als k / x.',big:opg,cap:['Breuken vermenigvuldigen','Teller keer teller en noemer keer noemer. Vereenvoudig daarna.'],
    scene:fa=>blad(opg,fa>=1?[`= ${a*c}x / ${b}x²`,`= ${nl(k)} / x`]:['= … / …']),
    steps:[{t:'k',type:'getal',hint:`Teller keer teller: ${a}x · ${c} = ${a*c}x. Noemer keer noemer: ${b} · x² = ${b}x². Streep daarna x weg.`,velden:[{l:'k',a:k}],diag:[[a*c,`Deel ook door de ${b} uit de noemer.`]],uit:`${opg} = ${a*c}x / ${b}x² = ${nl(k)} / x`}],
    res:`${opg} = ${nl(k)} / x`};
}

/* ---------- exact rekenen in rechthoekige driehoeken (vwo 3, 5.5C) ---------- */
function driehoekExact(lab,{ab,bc,ac}){
  const A=[110,400],B=[420,400],C=[420,130];
  let o=`<polygon points="${A} ${B} ${C}" class="h-drie"/><polyline points="400,400 400,380 420,380" class="h-drie"/>`;
  o+=tekst(A[0]-18,A[1]+8,lab[0],'h-pt')+tekst(B[0]+20,B[1]+8,lab[1],'h-pt')+tekst(C[0]+16,C[1]-6,lab[2],'h-pt');
  o+=tekst(265,438,ab,'h-maat')+tekst(450,270,bc,'h-maat','start')+tekst(240,250,ac,'h-maat','end');
  return {svg:o,vb:`0 0 ${VB} ${VH}`,alt:`Rechthoekige driehoek ${lab}, hoek ${lab[1]} is recht. ${lab[0]}${lab[1]} = ${ab}, ${lab[1]}${lab[2]} = ${bc}, ${lab[0]}${lab[2]} = ${ac}.`};
}
function vExact(){
  const L=kies(['ABC','PQR','KLM']),soort=kies(['schuin','recht','opp']);
  if(soort==='schuin'){let m,n,tot;do{m=kies([2,3,5,6,7,8,10,12,15,18,20,27]);n=rnd(1,6);tot=m+n*n;}while(Math.sqrt(tot)%1===0);const [a,b]=wortelVorm(tot),[c,d]=wortelVorm(m);
    return {tag:'exact: schuine zijde',ask:`In driehoek ${L} is ∠${L[1]} = 90°, ${L[0]}${L[1]} = ${wTxt(c,d)} en ${L[1]}${L[2]} = ${n}.`,big:`Bereken ${L[0]}${L[2]} exact.`,cap:['Exact rekenen','Exact betekent: met wortels, niet afronden.'],
      scene:fa=>driehoekExact(L,{ab:wTxt(c,d),bc:String(n),ac:fa>=1?wTxt(a,b):'?'}),
      steps:[{t:`${L[0]}${L[2]}²`,tussen:true,type:'getal',hint:`Pythagoras: ${L[0]}${L[2]}² = ${L[0]}${L[1]}² + ${L[1]}${L[2]}². (${wTxt(c,d)})² = ${m}.`,velden:[{l:`${L[0]}${L[2]}² =`,a:tot}],diag:[[c*Math.sqrt(d)+n,'Kwadrateer eerst beide zijden.'],[c*d+n*n,`(${wTxt(c,d)})² = ${c}² · ${d} = ${m}.`]].filter(x=>x[0]!==tot),uit:`${L[0]}${L[2]}² = ${m} + ${n*n} = ${tot}`},
        {t:`${L[0]}${L[2]} exact`,type:'getal',hint:`${L[0]}${L[2]} = √${tot}. Haal het grootste kwadraat eruit.`,velden:[wortelVeld(`${L[0]}${L[2]} =`,a,b)],knoppen:['√'],diagFn:(w,inv)=>wortelDiag(inv,a,b),uit:`${L[0]}${L[2]} = √${tot} = ${wTxt(a,b)}`}],
      res:`${L[0]}${L[2]} = ${wTxt(a,b)}`};}
  if(soort==='recht'){let n,M,r;do{n=rnd(1,5);M=n*n+kies([3,5,8,12,18,20,27,32]);r=M-n*n;}while(Math.sqrt(r)%1===0||Math.sqrt(M)%1===0);const [a,b]=wortelVorm(r),[c,d]=wortelVorm(M);
    return {tag:'exact: rechthoekszijde',ask:`In driehoek ${L} is ∠${L[1]} = 90°, ${L[0]}${L[2]} = ${wTxt(c,d)} en ${L[1]}${L[2]} = ${n}.`,big:`Bereken ${L[0]}${L[1]} exact.`,cap:['Exact rekenen','Schuine zijde: groot min klein.'],
      scene:fa=>driehoekExact(L,{ab:fa>=1?wTxt(a,b):'?',bc:String(n),ac:wTxt(c,d)}),
      steps:[{t:`${L[0]}${L[1]}²`,tussen:true,type:'getal',hint:`${L[0]}${L[1]}² = ${L[0]}${L[2]}² − ${L[1]}${L[2]}² = ${M} − ${n*n}.`,velden:[{l:`${L[0]}${L[1]}² =`,a:r}],diag:[[M+n*n,`${L[0]}${L[2]} is de schuine zijde. Trek af in plaats van optellen.`]],uit:`${L[0]}${L[1]}² = ${M} − ${n*n} = ${r}`},
        {t:`${L[0]}${L[1]} exact`,type:'getal',hint:`${L[0]}${L[1]} = √${r}. Haal het grootste kwadraat eruit.`,velden:[wortelVeld(`${L[0]}${L[1]} =`,a,b)],knoppen:['√'],diagFn:(w,inv)=>wortelDiag(inv,a,b),uit:`${L[0]}${L[1]} = √${r} = ${wTxt(a,b)}`}],
      res:`${L[0]}${L[1]} = ${wTxt(a,b)}`};}
  let p,q,pr;do{p=kies([2,3,5,6]);q=kies([3,5,6,10,12,15]);pr=p*q;}while(p===q||Math.sqrt(pr)%1===0);const k=2*rnd(1,3),[a,b]=wortelVorm(pr),opp=k/2*a;
  return {tag:'exact: oppervlakte',ask:`In driehoek ${L} is ∠${L[1]} = 90°, ${L[0]}${L[1]} = ${k}√${p} en ${L[1]}${L[2]} = √${q}.`,big:'Bereken de oppervlakte exact.',cap:['Exacte oppervlakte','Oppervlakte = ½ · rechthoekszijde · rechthoekszijde.'],
    scene:fa=>driehoekExact(L,{ab:`${k}√${p}`,bc:`√${q}`,ac:''}),
    steps:[{t:'Oppervlakte',type:'getal',hint:`½ · ${k}√${p} · √${q} = ${k/2} · √${pr}. Haal daarna het kwadraat uit √${pr}.`,velden:[wortelVeld('opp =',opp,b)],knoppen:['√'],diagFn:(w,inv)=>wortelDiag(inv,opp,b),uit:`½ · ${k}√${p} · √${q} = ${k/2}√${pr} = ${wTxt(opp,b)}`}],
    res:`oppervlakte = ${wTxt(opp,b)}`};
}

const LEVELS=[
  {id:1,title:'Haakjes wegwerken',ex:'3(x − 4) = 3x − 12',desc:'Eén paar haakjes, ook met een min ervoor.',maak:vHaakjes},
  {id:2,title:'Twee haakjes',ex:'(x + 2)(x + 3)',desc:'Vier producten en dan samennemen.',maak:vTweeHaakjes},
  {id:3,niv:['havo', 'vwo'],title:'Merkwaardige producten',ex:'(a + b)² = a² + 2ab + b²',desc:'Kwadraat van een som of verschil, en (a + b)(a − b).',maak:vMerkwaardig},
  {id:4,niv:['havo', 'vwo'],title:'Grotere producten',ex:'(x + 1)(x² − 2x + 3)',desc:'Tweeterm keer drieterm en een getal voor een kwadraat.',maak:vDrieterm},
  {id:5,niv:['havo', 'vwo'],title:'Breuken met letters',ex:'6x² / 2x = 3x',desc:'Vereenvoudig breuken met letters.',maak:vBreuk},
  {id:6,niv:['havo', 'vwo'],title:'Gebroken vergelijkingen',ex:'12 / x = 3',desc:'Los op met kruislings vermenigvuldigen.',maak:vGebroken},
  {id:7,niv:['havo', 'vwo'],title:'Wortels herleiden',ex:'√50 = 5√2',desc:'Haal kwadraten uit de wortel, ook uit de noemer.',maak:vWortel},
  {id:8,niv:['havo', 'vwo'],title:'Wortelvergelijkingen',ex:'√(x + 3) = 5',desc:'Kwadrateer en controleer.',maak:vWortelVgl},
  {id:9,niv:['havo', 'vwo'],title:'Kwadraatafsplitsen',ex:'x² + 6x + 2 = (x + 3)² − 7',desc:'Schrijf in de vorm (x + p)² + q.',maak:vAfsplitsen},
  {id:12,niv:['havo', 'vwo'],title:'Breuken optellen',ex:'3 / x + 2 / (x + 1)',desc:'Maak breuken gelijknamig, tel op en vermenigvuldig.',maak:vBreukOptel},
  {id:13,niv:['vwo'],title:'Exact rekenen in driehoeken',ex:'√12 = 2√3',desc:'Pythagoras en oppervlakte exact, met wortels.',maak:vExact},
  {id:10,niv:['havo', 'vwo'],title:'Alles door elkaar',ex:'welke aanpak past?',desc:'Alle onderdelen door elkaar.',maak:()=>kies([vHaakjes,vTweeHaakjes,vMerkwaardig,vDrieterm,vBreuk,vGebroken,vWortel,vWortelVgl,vAfsplitsen,vBreukOptel].concat(NIV==='vwo'?[vExact]:[]))()},
  {id:11,niv:['vmbo'],title:'Alles door elkaar',ex:'welke aanpak past?',desc:'Haakjes wegwerken en twee haakjes door elkaar.',maak:()=>kies([vHaakjes,vTweeHaakjes])()},
];
const startBeeld=()=>oppModel(['a','b'],['a','b'],['a²','ab','ab','b²'],[[4,2],[4,2]],'(a + b)² = a² + 2ab + b²');

/* ---------- Vrij proberen ---------- */
let V=Object.assign({modus:'opp',a:3,b:2,n:72},lees('vrij',{}));
function renderVrij(){
  const m=V.modus;
  $('#left').innerHTML=`<section class="card">${vrijKop('<p>Bij <i>Oppervlaktemodel</i> zie je (x + a)(x + b) als een rechthoek met vier vakken. Bij <i>Wortels</i> kies je een getal en zie je hoe de wortel herleid wordt.</p>','Verander de getallen en kijk hoe de uitwerking verandert.')}
    <div class="pick"><h3>Kies wat je onderzoekt</h3><span class="seg" role="group" aria-label="Wat onderzoek je">${[['opp','Oppervlaktemodel'],['wortel','Wortels']].map(([k,t])=>`<button type="button" data-modus="${k}" aria-pressed="${m===k}">${t}</button>`).join('')}</span></div>
    ${m==='opp'?schuif('a','a',0,8,1,V.a)+schuif('b','b',0,8,1,V.b):schuif('n','getal',1,200,1,V.n)}
    <p class="formule" id="vform" aria-live="polite"></p><table class="telling"><tbody id="vtab"></tbody></table></section>`;
  $('#left').querySelectorAll('[data-modus]').forEach(b=>b.onclick=()=>{V.modus=b.dataset.modus;renderVrij();$(`[data-modus="${V.modus}"]`).focus();});
  $('#left').querySelectorAll('input[type=range]').forEach(s=>s.oninput=()=>{V[s.id.slice(2)]=+s.value;$('#o_'+s.id.slice(2)).textContent=nl(+s.value);vrijBeeld();});
  vrijBeeld();
}
function vrijBeeld(){
  bewaar('vrij',V);const rw=(a,b)=>`<tr><td>${a}</td><td>${b}</td></tr>`;
  if(V.modus==='wortel'){const n=V.n,[a,b]=wortelVorm(n);
    toon(blad(`√${n}`,a>1?[`= √(${a*a} · ${b})`,`= ${wTxt(a,b)}`]:b===1?[`= ${a}`]:['kan niet eenvoudiger']));
    $('#vform').textContent=`√${n} = ${wTxt(a,b)}`;
    $('#vtab').innerHTML=rw('grootste kwadraat in '+n,a>1?`${a*a} = ${a}²`:'geen (behalve 1)')+rw('controle',`${a}² · ${b} = ${a*a*b}`)+rw('benadering',`√${n} ≈ ${nl(Math.round(Math.sqrt(n)*1000)/1000)}`);
    caption('Wortels herleiden',b===1?`${n} is zelf een kwadraat.`:'Onder het wortelteken blijft een getal zonder kwadraat over.');return;}
  const a=V.a,b=V.b,coef=[a*b,a+b,1];
  toon(oppModel(['x',String(b)],['x',String(a)],['x²',b?xs(b):'',a?xs(a):'',a*b?String(a*b):''],[[5,Math.max(.01,b*.6)],[5,Math.max(.01,a*.6)]],`(x + ${a})(x + ${b})`));
  $('#vform').textContent=`(x + ${a})(x + ${b}) = ${poly(coef)}`;
  $('#vtab').innerHTML=rw('vier vakken',`x² + ${b}x + ${a}x + ${a*b}`)+rw('samen',poly(coef))+(a===b?rw('merkwaardig','(x + '+a+')² = x² + 2 · '+a+'x + '+a+'²'):'');
  caption('Oppervlaktemodel',a===b?'Een vierkant: de twee rechthoeken ax zijn even groot. Daarom staat er 2ab.':'Elk vak is een product. Samen is het de hele rechthoek.');
}

/* ---------- Uitleg ---------- */
const WALKS=[
  {n:'Haakjes',s:[
    {id:'een-haakje',t:'Eén paar haakjes',p:'Bij 3(x − 4) vermenigvuldig je 3 met <b>elke</b> term in de haakjes: 3 · x = 3x en 3 · −4 = −12. Dus 3(x − 4) = <b>3x − 12</b>.',sc:()=>blad('3(x − 4)',['= 3 · x + 3 · −4','= 3x − 12'])},
    {id:'min-haakjes',t:'Min voor de haakjes',p:'−2(x − 5) = −2x <b>+ 10</b>. Min keer min is plus. Een min voor de haakjes verandert alle tekens.',sc:()=>blad('−2(x − 5)',['= −2 · x + −2 · −5','= −2x + 10'])},
    {id:'twee-haakjes',t:'Twee haakjes',p:'Bij (x + 2)(x + 3) doe je elke term keer elke term: 4 producten. x² + 3x + 2x + 6 = <b>x² + 5x + 6</b>.',sc:()=>oppModel(['x','3'],['x','2'],['x²','3x','2x','6'],[[5,3*.6],[5,2*.6]],'(x + 2)(x + 3)')},
    {id:'twee-drie',t:'Tweeterm keer drieterm',p:'Bij (x + 1)(x² − 2x + 3) vermenigvuldig je x met alle drie de termen, en daarna 1 met alle drie de termen. Dat zijn <b>6 producten</b>: x³ − 2x² + 3x + x² − 2x + 3 = <b>x³ − x² + x + 3</b>. Neem gelijksoortige termen samen.',sc:()=>blad('(x + 1)(x² − 2x + 3)',['= x³ − 2x² + 3x','  + x² − 2x + 3','= x³ − x² + x + 3'])}]},
  {n:'Merkwaardig',s:[
    {id:'kwadraat-som',t:'Kwadraat van een som',p:'(a + b)² = (a + b)(a + b) = a² + ab + ab + b² = <b>a² + 2ab + b²</b>. In het model zie je twee rechthoeken ab.',sc:()=>oppModel(['a','b'],['a','b'],['a²','ab','ab','b²'],[[4,2],[4,2]],'(a + b)²')},
    {id:'pas-op',t:'Pas op',p:'(x + 3)² is <b>niet</b> x² + 9. Het is x² + 6x + 9. De middelste term 2 · x · 3 = 6x vergeet je snel.',sc:()=>oppModel(['x','3'],['x','3'],['x²','3x','3x','9'],[[5,1.8],[5,1.8]],'(x + 3)² = x² + 6x + 9')},
    {id:'som-verschil',t:'Som keer verschil',p:'(a + b)(a − b) = a² − ab + ab − b² = <b>a² − b²</b>. De middelste termen vallen weg. (x + 5)(x − 5) = x² − 25.',sc:()=>blad('(x + 5)(x − 5)',['= x² − 5x + 5x − 25','= x² − 25'])}]},
  {n:'Breuken',s:[
    {id:'wegstrepen',t:'Wegstrepen',p:'Je mag alleen wegstrepen wat met <b>keer</b> vastzit aan de hele teller en de hele noemer. 6x² / 2x = (6 : 2) · (x² : x) = <b>3x</b>.',sc:()=>blad('6x² / 2x',['= 3 · x² / x','= 3x'])},
    {id:'som-teller',t:'Een som in de teller',p:'(4x + 8) / 4: deel <b>beide</b> termen door 4: x + 2. Je mag niet alleen de 4 en de 8 wegstrepen.',sc:()=>blad('(4x + 8) / 4',['= 4x / 4 + 8 / 4','= x + 2'])},
    {id:'gebroken',t:'Gebroken vergelijking',p:'12 / x = 3. Kruislings vermenigvuldigen: 3 · x = 12, dus <b>x = 4</b>. Controleer: 12 / 4 = 3.',sc:()=>blad('12 / x = 3',['3x = 12','x = 4'])}]},
  {n:'Breuken optellen',s:[
    {id:'gelijknamig',t:'Gelijknamig',p:'Breuken met dezelfde noemer heten <b>gelijknamig</b>. Neem de tellers samen, de noemer blijft gelijk: a / (a − 5) + 2 / (a − 5) = <b>(a + 2) / (a − 5)</b>. Staat er een min, dan geldt die voor de hele tweede teller.',sc:()=>blad('a / (a − 5) + 2 / (a − 5)',['= (a + 2) / (a − 5)'])},
    {id:'gelijknamig-maken',t:'Eerst gelijknamig maken',p:'3 / x + 2 / (x + 1). De noemers zijn verschillend. Vermenigvuldig ze: de nieuwe noemer is <b>x(x + 1)</b>. Teller en noemer van elke breuk vermenigvuldig je met hetzelfde.',sc:()=>blad('3 / x + 2 / (x + 1)',['= 3(x + 1) / x(x + 1)','  + 2x / x(x + 1)'])},
    {id:'tellers',t:'Tellers optellen',p:'3(x + 1) + 2x = 3x + 3 + 2x = 5x + 3. Dus 3 / x + 2 / (x + 1) = <b>(5x + 3) / (x(x + 1))</b>.',sc:()=>blad('3 / x + 2 / (x + 1)',['= (3x + 3 + 2x) / x(x + 1)','= (5x + 3) / x(x + 1)'])},
    {id:'vermenigvuldigen',t:'Vermenigvuldigen',p:'Bij vermenigvuldigen doe je <b>teller keer teller</b> en <b>noemer keer noemer</b>. 2x / 3 · 9 / x² = 18x / 3x² = <b>6 / x</b>.',sc:()=>blad('2x / 3 · 9 / x²',['= 18x / 3x²','= 6 / x'])}]},
  {n:'Wortels',s:[
    {id:'kwadraat-eruit',t:'Kwadraat eruit halen',p:'√50 = √(25 · 2) = √25 · √2 = <b>5√2</b>. Zoek het grootste kwadraat (4, 9, 16, 25, …) dat in het getal past.',sc:()=>blad('√50',['= √(25 · 2)','= √25 · √2','= 5√2'])},
    {id:'wortel-noemer',t:'Wortel uit de noemer',p:'6 / √3: vermenigvuldig teller en noemer met √3. Dat geeft 6√3 / 3 = <b>2√3</b>.',sc:()=>blad('6 / √3',['= 6√3 / (√3 · √3)','= 6√3 / 3','= 2√3'])},
    {id:'wortelvergelijking',t:'Wortelvergelijking',p:'√(x + 3) = 5. Kwadrateer beide kanten: x + 3 = 25, dus x = 22. <b>Controleer</b>: √25 = 5. Bij √(…) = −5 is er geen oplossing: een wortel is nooit negatief.',sc:()=>blad('√(x + 3) = 5',['x + 3 = 25','x = 22'])}]},
  {n:'Kwadraatafsplitsen',s:[
    {id:'halveer',t:'Halveer het getal bij x',p:'x² + 6x + 2. De helft van 6 is 3. (x + 3)² = x² + 6x + 9.',sc:()=>blad('x² + 6x + 2',['(x + 3)² = x² + 6x + 9'])},
    {id:'corrigeer',t:'Corrigeer',p:'(x + 3)² geeft 9, maar je wilt 2. Dus trek 7 af: x² + 6x + 2 = <b>(x + 3)² − 7</b>.',sc:()=>blad('x² + 6x + 2',['= (x + 3)² − 9 + 2','= (x + 3)² − 7'])},
    {id:'met-min',t:'Met een min',p:'x² − 10x + 4. De helft van −10 is −5. (x − 5)² = x² − 10x + 25. Je wilt 4, dus 25 − 21: x² − 10x + 4 = <b>(x − 5)² − 21</b>. Het teken bij x blijft in de haakjes staan.',sc:()=>blad('x² − 10x + 4',['= (x − 5)² − 25 + 4','= (x − 5)² − 21'])},
    {id:'exact-oplossen',t:'Vergelijking exact oplossen',p:'Los op: x² + 6x + 2 = 0. Afsplitsen geeft (x + 3)² − 7 = 0, dus (x + 3)² = 7. Dan x + 3 = √7 of x + 3 = −√7. Dus <b>x = −3 + √7 of x = −3 − √7</b>. Zo krijg je een exact antwoord.',sc:()=>blad('x² + 6x + 2 = 0',['(x + 3)² = 7','x + 3 = √7 ∨ x + 3 = −√7','x = −3 ± √7'])}]},
  {n:'Exact rekenen in driehoeken',s:[
    {id:'exact',t:'Wat is exact?',p:'Exact betekent: <b>niet afronden</b>. Je laat de wortel staan en herleidt hem. √12 ≈ 3,46 is afgerond, maar <b>√12 = 2√3</b> is exact.',sc:()=>blad('√12',['= √(4 · 3)','= 2√3'])},
    {id:'pyth-wortels',t:'Pythagoras met wortels',p:'∠B = 90°, AB = √15 en BC = 3. AC² = (√15)² + 3² = 15 + 9 = 24. Dus AC = √24 = <b>2√6</b>. Let op: (√15)² = 15.',sc:()=>driehoekExact('ABC',{ab:'√15',bc:'3',ac:'2√6'})},
    {id:'exacte-oppervlakte',t:'Exacte oppervlakte',p:'AB = 2√3 en BC = √15. Oppervlakte = ½ · 2√3 · √15 = √45 = <b>3√5</b>. Wortels vermenigvuldig je onder één wortelteken: √3 · √15 = √45.',sc:()=>driehoekExact('ABC',{ab:'2√3',bc:'√15',ac:''})}]},
  {n:'Veelgemaakte fouten',s:[
    {id:'fout-kwadraat',t:"Kwadraat van een som",p:"(x + 3)² = (x + 3)(x + 3) = x² + 6x + 9. De <b>dubbele term</b> 6x vergeet je snel.",sc:()=>foutBeeld("(x + 3)² = x² + 9","(x + 3)² = x² + 6x + 9")},
    {id:'fout-min',t:"Min voor haakjes",p:"−(2x − 5): de min geldt voor <b>alle</b> termen tussen de haakjes. −(2x − 5) = −2x + 5.",sc:()=>foutBeeld("−(2x − 5) = −2x − 5","−(2x − 5) = −2x + 5")},
    {id:'fout-wortel-som',t:"Wortel van een som",p:"√(9 + 16) = √25 = 5. Je mag de wortel <b>niet</b> over een plus verdelen.",sc:()=>foutBeeld("√(9 + 16) = 3 + 4 = 7","√(9 + 16) = √25 = 5")},
    {id:'fout-wegstrepen',t:"Wegstrepen",p:"In (x + 6) : 3 mag je alleen wegstrepen als <b>alle</b> termen deelbaar zijn: (x + 6) : 3 = ⅓x + 2.",sc:()=>foutBeeld("(x + 6) : 3 = x + 2","(x + 6) : 3 = ⅓x + 2")}]},
];
const LAB={id:'herleidlab',uitlegNiv:{havo:['kwadraat-som','pas-op','som-verschil','twee-drie','wegstrepen','som-teller','gebroken','gelijknamig','gelijknamig-maken','tellers','vermenigvuldigen','kwadraat-eruit','wortel-noemer','wortelvergelijking','halveer','corrigeer','met-min','exact-oplossen','fout-kwadraat','fout-wortel-som','fout-wegstrepen'],vwo:['exact','pyth-wortels','exacte-oppervlakte']},NIVEAUS:[['vmbo','vmbo'],['havo','havo'],['vwo','vwo']],titel:'Herleiden',LEVELS,startBeeld,startCap:'Herleiden',WALKS,HULP,renderVrij,
  leerpadNoot:'Typ formules zoals x^2 + 5x + 6 of x² + 5x + 6. Kwadratische vergelijkingen oplossen oefen je in <a href="kwadratische-vergelijkingen/index.html">Kwadratische vergelijkingen</a>.',
  uitlegInfo:['Wat is herleiden?','Herleiden is een formule korter of eenvoudiger opschrijven zonder dat de waarde verandert. Vul je een getal in, dan komt er voor en na het herleiden hetzelfde uit.'],
  doelen:['Je kunt haakjes wegwerken, ook met een min voor de haakjes.','Je kunt twee haakjes en een tweeterm keer een drieterm uitwerken.','Je kunt de merkwaardige producten gebruiken.','Je kunt breuken met letters vereenvoudigen.','Je kunt gebroken vergelijkingen oplossen.','Je kunt wortels herleiden en een wortel uit de noemer wegwerken.','Je kunt wortelvergelijkingen oplossen en controleren.','Je kunt kwadraatafsplitsen en daarmee een vergelijking exact oplossen.','Je kunt breuken met letters optellen, aftrekken en vermenigvuldigen.','Je kunt exact rekenen in rechthoekige driehoeken (vwo).'],
  opRij:`<table><thead><tr><th>Regel</th><th>Voorbeeld</th></tr></thead><tbody>
    <tr><td>(a + b)² = a² + 2ab + b²</td><td>(x + 3)² = x² + 6x + 9</td></tr>
    <tr><td>(a − b)² = a² − 2ab + b²</td><td>(x − 4)² = x² − 8x + 16</td></tr>
    <tr><td>(a + b)(a − b) = a² − b²</td><td>(x + 5)(x − 5) = x² − 25</td></tr>
    <tr><td>√(a · b) = √a · √b</td><td>√50 = 5√2</td></tr>
    <tr><td>a / √b = a√b / b</td><td>6 / √3 = 2√3</td></tr></tbody></table>`};
