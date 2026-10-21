// Onafhankelijk rekenorakel: leest de opgavetekst (wat de leerling ziet) en rekent met BigInt.
// Gebruikt niets uit de generatoren: eigen vergelijkingsoplosser, eigen stappencontrole
// en eigen implementaties van de foutprocedures.
const NB=/ /g;
export const getallen=s=>(s.match(/\d{1,3}(?: \d{3})+|\d+/g)||[]).map(x=>BigInt(x.replace(NB,'')));

// ---------- uitdrukkingen met + en −, hoogstens één … ----------
function tokens(expr){
 const out=[];const re=/\d{1,3}(?: \d{3})+|\d+|…|[+−]/g;let m;
 while((m=re.exec(expr)))out.push(m[0]);
 return out;
}
function lineair(expr){ // geeft {c: constante, u: coëfficiënt van …}
 const t=tokens(expr);let sign=1n,c=0n,u=0n,expectTerm=true;
 for(const x of t){
  if(x==='+'){sign=1n;expectTerm=true;}else if(x==='−'){sign=-1n;expectTerm=true;}
  else{if(!expectTerm)throw Error('Twee termen achter elkaar in '+expr);if(x==='…')u+=sign;else c+=sign*BigInt(x.replace(NB,''));expectTerm=false;}
 }
 return {c,u};
}
export function los(eq){
 const [l,r]=eq.split('=');const L=lineair(l),R=lineair(r);const u=L.u-R.u,c=R.c-L.c;
 if(u!==1n&&u!==-1n)throw Error('Geen enkele onbekende in '+eq);
 return c*u;
}
export const waarde=expr=>{const x=lineair(expr);if(x.u)throw Error('Onbekende in '+expr);return x.c;};

// ---------- tussenstappen ----------
export function stappenUit(prompt){
 return [...prompt.matchAll(/Stap (\d): ([\d ]+) ([+−]) ([\d ]+) = ([\d ]+)\./g)].map(m=>({i:Number(m[1])-1,x:BigInt(m[2].replace(NB,'')),op:m[3],y:BigInt(m[4].replace(NB,'')),z:BigInt(m[5].replace(NB,''))}));
}
function stappenOordeel(q){
 const p=q.prompt,som=/rekent (.+?) uit\./.exec(p)[1],doel=waarde(som),st=stappenUit(p),start=getallen(som)[0];
 const waar=s=>(s.op==='+'?s.x+s.y:s.x-s.y)===s.z;
 const fout=st.find(s=>!waar(s));
 const sleutel=i=>q.data.options[i].value;
 if(fout)return sleutel(fout.i);
 if(st.at(-1).z===doel)return sleutel(st.length);
 // Alle stappen rekenkundig goed, maar uitkomst fout: de stap waarvan het teken omgedraaid de som laat kloppen.
 const net=st.reduce((a,s)=>a+(s.op==='+'?s.y:-s.y),0n),nodig=doel-start;
 const kandidaat=st.filter(s=>net-2n*(s.op==='+'?s.y:-s.y)===nodig);
 if(kandidaat.length!==1)throw Error('Stappen niet eenduidig: '+p);
 return sleutel(kandidaat[0].i);
}

// ---------- antwoord ----------
export function orakel(q){
 const p=q.prompt;
 if(q.answer.kind==='choice')return stappenOordeel(q);
 const zin=p.replace(/ Typ het getal zonder punt of spatie\./,'');
 let m;
 if((m=/^Reken handig\. Vul in: (.+)$/.exec(zin)))return String(los(m[1]));
 if((m=/^Splits (\d+) in drie delen: \d+ is (\d+), (\d+) en …$/.exec(zin)))return String(BigInt(m[1])-BigInt(m[2])-BigInt(m[3]));
 if((m=/^Splits (\d+): \d+ is (\d+) en …$/.exec(zin)))return String(BigInt(m[1])-BigInt(m[2]));
 if((m=/^Je weet: .+\. Hoeveel is (.+)\?$/.exec(zin)))return String(waarde(m[1]));
 if((m=/^Hoeveel moet je bij ([\d ]+) optellen om ([\d ]+) te krijgen\?$/.exec(zin)))return String(getallen(m[2])[0]-getallen(m[1])[0]);
 if((m=/^Reken (.+?) (?:uit )?door aan te vullen/.exec(zin)))return String(waarde(m[1]));
 if(zin.includes('=')&&zin.includes('…'))return String(los(zin));
 // context: optellen bij samen/totaal/nu; aftrekken bij nog/over/meer
 const ns=getallen(zin);
 if(/meer\?|nog\?|over\?/.test(zin)){if(ns.length!==2)throw Error(zin);return String(ns[0]-ns[1]);}
 if(/samen\?|totaal\?|nu\?|nu in de bus\?/.test(zin))return String(ns.reduce((a,b)=>a+b,0n));
 throw Error('Onbekende opgavevorm: '+p);
}

// ---------- eigen foutprocedures ----------
const ds=n=>String(n).split('').reverse().map(Number);
const uit=xs=>BigInt(xs.map(String).reverse().join('').replace(/^0+(?=\d)/,''));
function kolomZonderOnthouden(terms){const L=Math.max(...terms.map(t=>String(t).length));const out=[];for(let k=0;k<L;k++)out.push(terms.reduce((s,t)=>s+(ds(t)[k]||0),0)%10);return uit(out);}
function kolomsommen(terms){const L=Math.max(...terms.map(t=>String(t).length));let s='';for(let k=L-1;k>=0;k--)s+=String(terms.reduce((a,t)=>a+(ds(t)[k]||0),0));return BigInt(s);}
function onthoudPlaatsen(terms){const L=Math.max(...terms.map(t=>String(t).length))+1;const out=[];let c=0;for(let k=0;k<L;k++){const s=terms.reduce((a,t)=>a+(ds(t)[k]||0),0)+c;c=Math.floor(s/10);if(c)out.push(k);}return out;}
function kleinVanGroot(a,b){const A=ds(a),B=ds(b);return uit(A.map((x,k)=>Math.abs(x-(B[k]||0))));}
function lenenZonderVerlagen(a,b){const A=ds(a),B=ds(b);return uit(A.map((x,k)=>{let d=x-(B[k]||0);return d<0?d+10:d;}));}
function nulOverslaan(a,b){const A=ds(a),B=ds(b);let tot=0n;for(let k=0;k<A.length;k++){const bk=B[k]||0;if(A[k]<bk){let j=k+1;while(j<A.length&&A[j]===0)j++;if(j<A.length)A[j]--;A[k]+=10;}tot+=BigInt(A[k]-bk)*10n**BigInt(k);}return tot;}

// Mogelijke waarden per foutcode, afgeleid uit de opgavetekst.
export function foutWaarden(q,code){
 const p=q.prompt.replace(/ Typ het getal zonder punt of spatie\./,''),ns=getallen(p).map(Number),ans=Number(q.answer.value),S=new Set();
 const add=v=>{if(Number.isSafeInteger(v)&&v>=0)S.add(String(v));};
 const lhs=p.includes('=')?p.replace(/^.*?: /,'').split('=')[0]:'';
 const eqNums=p.includes('=')?getallen(p.replace(/^Reken handig\. Vul in: /,'')).map(Number):p.startsWith('Splits')?getallen(p.slice(p.indexOf(': ')+2)).map(Number):ns;
 switch(code){
  case 'counting-off-by-one':add(ans+1);add(ans-1);break;
  case 'ten-forgotten':add(ans-10);break;
  case 'notation-thousands-point':{const s=String(ans);S.add(s.slice(0,-3)+'.'+s.slice(-3));break;}
  case 'operation-swap':add(eqNums.reduce((a,b)=>a+b,0));break;
  case 'wrong-inverse':{for(const x of eqNums)for(const y of eqNums){add(x+y);add(Math.abs(x-y));}break;}
  case 'wrong-part':add(ns.at(-1));break;
  case 'part-for-whole':add(ns[2]+ns[3]);break;
  case 'one-part-forgotten':add(ns[0]-ns[2]);add(ns[0]-ns[3]);break;
  case 'decade-confusion':{const x=ns.find(v=>v>10&&v<20);add(20-x%10);break;}
  case 'whole-number-not-split':case 'part-already-used':for(const v of getallen(lhs).map(Number))add(v);break;
  case 'first-part-repeated':add(eqNums[3]);break;
  case 'full-result':case 'full-sum':case 'full-difference':add(Number(waarde(lhs)));break;
  case 'rounded-number':{const rhs=getallen(p.split('=')[1]).map(Number);for(const v of rhs)add(v);break;}
  case 'shift-direction':{const [a,b]=getallen(lhs).map(Number),a2=getallen(p.split('=')[1]).map(Number)[0];add(b+(a-a2));break;}
  case 'smaller-from-larger':case 'borrow-not-reduced':case 'zero-skipped':{
   const f={'smaller-from-larger':kleinVanGroot,'borrow-not-reduced':lenenZonderVerlagen,'zero-skipped':nulOverslaan}[code];
   // Paren (groot, klein) uit de getallen in de opgave; bij ontbrekende term ook (uitkomst, som van de rest).
   const xs=eqNums.length?eqNums:ns;
   for(const x of xs)for(const y of xs)if(x>y)add(Number(f(x,y)));
   if(xs.length>=3){const big=Math.max(...xs),rest=xs.reduce((a,b)=>a+b,0)-big;if(big>rest)add(Number(f(big,rest)));}
   for(const x of ns)for(const y of ns)if(x>y)add(Number(f(x,y)));
   break;}
  case 'difference-as-sum':for(const x of ns)for(const y of ns)if(x!==y)add(x+y);break;
  case 'carry-forgotten':{const xs=eqNums.length?eqNums:ns;
   for(let i=0;i<xs.length;i++)for(let j=i+1;j<xs.length;j++)add(Number(kolomZonderOnthouden([xs[i],xs[j]])));
   const terms=getallen(lhs).map(Number);if(terms.length>=2)add(Number(kolomZonderOnthouden(terms)));
   for(const t of [ns.slice(0,-1),ns])if(t.length>=2)add(Number(kolomZonderOnthouden(t)));break;}
  case 'one-carry-forgotten':{const t=getallen(lhs.length?lhs:p).map(Number);const s=t.reduce((a,b)=>a+b,0);for(const k of onthoudPlaatsen(t))add(s-10**(k+1));
   const all=ns;const s2=all.reduce((a,b)=>a+b,0);for(const k of onthoudPlaatsen(all))add(s2-10**(k+1));break;}
  case 'column-sums-written':{const t=getallen(lhs).map(Number);if(t.length>=2)add(Number(kolomsommen(t)));add(Number(kolomsommen(ns)));break;}
  case 'place-value-misaligned':{const t=lhs?getallen(lhs).map(Number):ns;const L=Math.max(...t.map(x=>String(x).length));add(t.map(x=>x*10**(L-String(x).length)).reduce((a,b)=>a+b,0));break;}
  case 'first-jump-only':case 'last-jump-only':{const jumps=[...p.matchAll(/naar ([\d ]+) is ([\d ]+)/g)].map(m=>[Number(m[1].replace(NB,'')),Number(m[2].replace(NB,''))]);
   for(const [,j] of jumps)add(j);const [a]=getallen(/Reken (.+?) door/.exec(p)[1]).map(Number);for(const [to] of jumps)add(a-to);break;}
  case 'error-not-noticed':S.add(q.data.options.at(-1).value);break;
  default:throw Error('Geen orakelregel voor foutcode '+code);
 }
 return S;
}
