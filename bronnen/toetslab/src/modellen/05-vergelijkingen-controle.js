/* Onafhankelijke AST-evaluatie tegenover gekozen oplossingen/normalisatie.
   Generatorantwoorden worden niet teruggevoerd als enig bewijs. */
(()=>{
'use strict';
const A=window.ToetslabAlgebra,Q=A.Q,zero=Q(0),one=Q(1),two=Q(2),cmp=(a,b)=>a.n*b.d<b.n*a.d?-1:a.n*b.d>b.n*a.d?1:0;
A.cmp=cmp;
const calc=(tree,x)=>A.evalAST(tree,x),same=A.eq;
function checkExpr(text,v,tree){const p=A.expression(text,v);return !!p&&[zero,one,two].every(x=>same(calc(tree,x),A.add(A.mul(p.a,x),p.b)));}
function rawSolve(bron){const l0=calc(bron.left,zero),r0=calc(bron.right,zero),slope=A.sub(A.sub(calc(bron.left,one),l0),A.sub(calc(bron.right,one),r0));return A.zero(slope)?{kind:same(l0,r0)?'all':'none'}:{kind:'one',value:A.div(A.sub(r0,l0),slope)};}
function validBounds(g){return g&&['x0','x1','y0','y1','xstap','ystap'].every(k=>Number.isFinite(g[k]))&&g.x1>g.x0&&g.y1>g.y0&&g.xstap>0&&g.ystap>0&&g.x1-g.x0<100&&g.y1-g.y0<200;}
A.controleer=q=>{
  try{
    if(!/^[a-z]$/.test(q.variabele)||!q.bron)return false;
    const v=q.variabele,id=q.id.slice(3);
    if(q.expressie){
      if(!checkExpr(q.expressie,v,q.bron.expr))return false;
      if(id==='h06'){
        const good=q.opts.map(text=>{const e=A.expression(text,v);return e&&[zero,one,two].every(x=>same(A.add(A.mul(e.a,x),e.b),calc(q.bron.expr,x)));});
        return good.filter(Boolean).length===1&&good[q.a]===true;
      }
      const origin=calc(q.bron.expr,zero),slope=A.sub(calc(q.bron.expr,one),origin);
      if(!same(A.number(q.coefficienten[0]),slope)||!same(A.number(q.coefficienten[1]),origin))return false;
      if(id==='t04'){
        const bad=q.xs.map((x,i)=>!same(A.number(q.gegevenTabel[i]),calc(q.bron.expr,A.number(x))));return bad.filter(Boolean).length===1&&bad[q.a]===true;
      }
      if(q.type==='tabel')return q.a.length===q.xs.length&&q.xs.length===4&&q.xs.every((x,i)=>same(A.number(q.a[i]),calc(q.bron.expr,A.number(x))));
      if(q.type==='grafiek')return validBounds(q.grenzen)&&q.a.length===2&&q.a[0][0]!==q.a[1][0]&&q.a.every(([x,y])=>same(A.number(y),calc(q.bron.expr,A.number(x)))&&A.value(A.number(x))>=q.grenzen.x0&&A.value(A.number(x))<=q.grenzen.x1&&A.value(A.number(y))>=q.grenzen.y0&&A.value(A.number(y))<=q.grenzen.y1);
      return false;
    }
    const e=A.equation(q.vergelijking,v);
    if(!e||!checkExpr(q.vergelijking.split('=')[0],v,q.bron.left)||!checkExpr(q.vergelijking.split('=')[1],v,q.bron.right))return false;
    const solved=rawSolve(q.bron),normal=A.solve(e);
    if(solved.kind!==normal.kind||(solved.kind==='one'&&!same(solved.value,normal.value)))return false;
    if(id==='b04'||id==='p04')return (solved.kind==='none'&&q.a===0)||(solved.kind==='all'&&q.a===2);
    if(solved.kind!=='one')return false;
    if(q.type==='mc'){
      if(id==='e01'){const x=A.number(q.proefwaarde),good=same(calc(q.bron.left,x),calc(q.bron.right,x));return q.opts[q.a]===(good?'Ja':'Nee');}
      if(id==='b05')return q.opts.filter(x=>same(A.number(x),solved.value)).length===1&&same(A.number(q.opts[q.a]),solved.value);
      if(id==='s01')return q.a===0&&q.bewerking.getal===Number(e.l.b.n)/Number(e.l.b.d)&&q.opts[0]===`Trek ${q.bewerking.getal} af.`;
      if(id==='s04'){const good=q.opts.map(t=>A.equivalent(A.equation(t,v),e));return good.filter(Boolean).length===1&&good[q.a]===true;}
      if(id==='c03')return q.a===0&&q.opts[0]===`Na ${A.fmt(solved.value)} maanden zijn de totale kosten gelijk.`;
      return false;
    }
    if(q.type==='puntpaar')return Array.isArray(q.a)&&same(A.number(q.a[0]),solved.value)&&same(A.number(q.a[1]),calc(q.bron.left,solved.value))&&q.formules[0]+' = '+q.formules[1]===q.vergelijking&&(!q.aflezen||validBounds(q.grenzen));
    if(!same(A.number(q.a),solved.value)||!same(calc(q.bron.left,solved.value),calc(q.bron.right,solved.value)))return false;
    if(q.type==='vergelijking-stappen')return q.stappenModel.length>0&&q.stappenModel.every(t=>A.equivalent(e,A.equation(t,v)))&&(!q.eersteModel||A.equivalent(e,A.equation(q.eersteModel,v)));
    if(q.type==='volgorde')return q.items.length===3&&q.items[0]===q.vergelijking&&q.items.every(t=>A.equivalent(e,A.equation(t,v)));
    if(q.type==='inklemmen')return cmp(A.number(q.breedte),zero)>0&&cmp(A.number(q.breedte),A.number('1/10'))<=0;
    return q.type==='getal-exact';
  }catch(e){return false;}
};
const result=parts=>({pt:parts.filter(p=>p[1]).reduce((s,p)=>s+p[2],0),criteria:parts.map(([naam,goed,punten])=>({naam,goed,punten})),msg:parts.filter(p=>!p[1]).map(p=>p[0]).join(' ')});
const within=(a,b,tol)=>{if(!a||!b)return false;const diff=A.sub(a,b);return cmp(diff.n<0n?A.neg(diff):diff,A.number(String(tol)))<=0;};
A.beoordeelExact=(q,v)=>result([['Geef de exacte oplossing; een gelijkwaardige breuk mag.',!!A.answer(q,v)&&same(A.answer(q,v),A.number(q.a)),q.p]]);
A.beoordeelStappen=(q,v)=>{
  v=v&&typeof v==='object'?v:{};const raw=String(v.stappen||''),lines=raw.split(/\n|;/).map(s=>s.trim()).filter(Boolean),e=A.equation(q.vergelijking,q.variabele);
  const regels=raw.length<=2000&&lines.length>0&&lines.length<=12&&lines.every(s=>A.equivalent(A.equation(s,q.variabele),e))&&lines.some(s=>s.replace(/\s/g,'')!==q.vergelijking.replace(/\s/g,''));
  const answer=A.answer(q,v.antwoord),last=!!answer&&same(answer,A.number(q.a)),parts=[['Laat een andere, equivalente vergelijking zien. Alle ingevulde regels moeten kloppen.',regels,q.eersteModel?1:2]];
  if(q.eersteModel)parts.push(['Je route kan wiskundig kloppen; het aparte procespunt vraagt de aangegeven eerste bewerking.',regels&&A.sameSides(A.equation(lines[0],q.variabele),A.equation(q.eersteModel,q.variabele)),1]);
  parts.push(['De eindoplossing klopt nog niet.',last,1]);return result(parts);
};
A.beoordeelTabel=(q,v)=>{const cells=Array.isArray(v?.cellen)?v.cellen:[];return result(q.xs.map((x,i)=>{const n=A.number(cells[i]);return [`Controleer de waarde bij ${q.variabele} = ${A.fmt(A.number(x))}.`,!!n&&same(n,calc(q.bron.expr,A.number(x))),q.p/q.xs.length];}));};
function point(q,p){const x=A.number(p?.x),y=A.number(p?.y);if(!x||!y)return null;const xx=A.value(x),yy=A.value(y),g=q.grenzen;if(xx<g.x0||xx>g.x1||yy<g.y0||yy>g.y1||(q.domein&&(xx<q.domein[0]||xx>q.domein[1])))return null;return {x,y};}
A.beoordeelGrafiek=(q,v)=>{
  const p=(Array.isArray(v?.punten)?v.punten:[]).slice(0,2).map(p=>point(q,p));
  const good=p.map(p=>!!p&&within(p.y,calc(q.bron.expr,p.x),q.tolerantieY)),different=!!p[0]&&!!p[1]&&!same(p[0].x,p[1].x);
  // Ook de hele zichtbare rechte controleren: twee bijna samenvallende
  // punten binnen de puntmarge kunnen samen toch een verkeerde helling geven.
  let lijn=false;
  if(different&&good[0]&&good[1]){
    const a=A.number(q.coefficienten[0]),b=A.number(q.coefficienten[1]),g=q.grenzen;
    let lo=A.Q(g.x0),hi=A.Q(g.x1);
    if(!A.zero(a)){const ys=[A.div(A.sub(A.Q(g.y0),b),a),A.div(A.sub(A.Q(g.y1),b),a)].sort(cmp);if(cmp(ys[0],lo)>0)lo=ys[0];if(cmp(ys[1],hi)<0)hi=ys[1];}
    const slope=A.div(A.sub(p[1].y,p[0].y),A.sub(p[1].x,p[0].x));
    const at=x=>A.add(p[0].y,A.mul(slope,A.sub(x,p[0].x)));
    lijn=cmp(lo,hi)<0&&[lo,hi].every(x=>within(at(x),calc(q.bron.expr,x),q.tolerantieY));
  }
  return result([['Het eerste punt ligt nog niet op de gevraagde lijn.',!!good[0],1],['Het tweede punt moet op de lijn liggen en een andere horizontale waarde hebben.',!!good[1]&&different,1],['De hele zichtbare lijn moet bij de formule passen. Kies zo nodig punten verder uit elkaar.',lijn,1]]);
};
A.beoordeelPuntpaar=(q,v)=>{
  const x=A.answer(q,v?.x),y=A.answer({eenheid:q.eenheid?'euro':'',eenheidAliassen:['€']},v?.y),expected=q.a.map(A.number);
  return result([['Controleer de horizontale coördinaat.',q.aflezen?within(x,expected[0],q.tol):!!x&&same(x,expected[0]),1],['Controleer de verticale coördinaat.',q.aflezen?within(y,expected[1],q.tol):!!y&&same(y,expected[1]),1]]);
};
A.beoordeelInklemmen=(q,v)=>{
  const lo=A.number(v?.onder),hi=A.number(v?.boven),proeven=Array.isArray(v?.proeven)?v.proeven.slice(0,20).map(A.number).filter(Boolean):[],distinct=new Set(proeven.map(A.key));
  const f=x=>A.sub(calc(q.bron.left,x),calc(q.bron.right,x));
  const ordered=!!lo&&!!hi&&cmp(lo,hi)<=0,straddle=ordered&&f(lo).n*f(hi).n<=0n,width=ordered&&cmp(A.sub(hi,lo),A.number(q.breedte))<=0;
  const bewijs=ordered&&distinct.size>=2&&proeven.some(x=>same(x,lo))&&proeven.some(x=>same(x,hi));
  return result([['De grenzen moeten in de juiste volgorde aan weerszijden van de oplossing liggen, of beide exact op de oplossing.',straddle,1],['Maak het geldige interval klein genoeg.',straddle&&width,1],['Bereken beide grenzen met de proefknop. Bij een exacte treffer is ook een andere proefwaarde nodig.',bewijs,1]]);
};
A.proef=(q,s)=>{const x=A.number(s);if(!x)return null;return {x:A.fmt(x),links:A.fmt(calc(q.bron.left,x)),rechts:A.fmt(calc(q.bron.right,x))};};
A.voorbeeldInterval=q=>{
  const x=A.number(q.a),w=A.number(q.breedte),ratio=A.div(x,w);let k=ratio.n/ratio.d;if(ratio.n<0n&&ratio.n%ratio.d)k--;
  const lo=A.mul(Q(k),w);return {onder:A.key(lo),boven:A.key(A.add(lo,w)),proeven:[A.key(lo),A.key(A.add(lo,w))]};
};
})();
