// universeel: node uni.mjs <module> [N] [breedte] [max voorbeelden]
const [,, pad, N='200', W='260', MAXV='40'] = process.argv; const M = await import(process.cwd()+'/'+pad);
const strip=s=>String(s??'').replace(/<(\/?[a-zA-Z][^>]*)>/g,'').replace(/\s+/g,' ').trim(); const sig=(x,n)=>Number(x.toPrecision(n));
const Ls=Object.values(M).find(v=>Array.isArray(v)&&v.length&&v.every(x=>x&&typeof x==='object'&&('id' in x))&&v.length<40&&(v[0].title||v[0].titel||v[0].naam||v[0].kort||v[0].ex));
const ids=Ls?Ls.map(l=>l.id):[undefined];
const opts=s=>s.keuze||s.keuzes||s.opties||s.options||s.opts; const ans=s=>s.goed??s.antwoord??s.ans??s.juist??s.a;
const CAND=[(s,v,t,a)=>M.controleer(s,t),(s,v,t,a)=>M.controleerGetal(s,t),(s,v,t,a)=>M.kijkGetalNa(s,t),(s,v,t,a)=>M.klopt(v,a,s.rel??s.tol??s.marge),(s,v,t,a)=>M.klopt(s,v),(s,v,t,a)=>M.klopt(s,t),(s,v,t,a)=>M.getalGoed(s,v),(s,v,t,a)=>M.isGoed(v,a,s.marge??s.tol),(s,v,t,a)=>M.dichtbij(v,a,s.tol??s.marge??0.02)];
const uit=r=>r===true||r===false?r:(r&&typeof r==='object'&&('ok' in r||'goed' in r)?!!(r.ok??r.goed):null);
let KIES=null; const chk=(s,v)=>{ const a=ans(s), t=String(v).replace('.',',');
  if(!KIES){ for(const f of CAND){ try{ if(uit(f(s,a,String(a).replace('.',','),a))===true){KIES=f;break} }catch(e){} } if(!KIES)return null; }
  try{return uit(KIES(s,v,t,a))}catch(e){return null} };
let n=0,r2=0,r3=0,z=0,ex=0,kb=0,tot=0,nochk=0; const vb=[], samples=new Map();
for(const id of ids){ for(let i=0;i<+N;i++){ let q; try{q=M.maakVraag(id)}catch(e){ if(i===0)console.log('FOUT',id,String(e).slice(0,90)); break} if(!q)break; tot++;
  const st=q.stappen||q.steps||(opts(q)||typeof ans(q)==='number'?[q]:[]);
  for(const s of st){ const o=opts(s), a=ans(s);
    if(o){ const os=o.map(x=>strip(x.t??x.tekst??x.label??x)); const bad=typeof a==='number'&&!os.includes(String(a))?!(a>=0&&a<os.length):!os.includes(strip(a?.t??a)); if(new Set(os).size!==os.length||bad){kb++; if(vb.length<5)vb.push('KEUZE? '+strip(q.ask||q.vraag||q.tekst||q.prompt).slice(0,50)+' '+JSON.stringify(os).slice(0,110)+' goed='+JSON.stringify(a))} }
    else if(typeof a==='number'){ n++; const e=chk(s,a); if(e===null){nochk++;continue} if(!e){ex++; if(vb.length<5)vb.push('EXACT FOUT '+a+' '+strip(s.titel||s.label||s.vraag).slice(0,40));continue}
      if(a!==0&&chk(s,0)){z++; if(vb.length<5)vb.push('NUL GOED bij '+a)} if(!chk(s,sig(a,3)))r3++; if(a!==0&&!chk(s,sig(a,2))){r2++; if(vb.length<5)vb.push(a+'→'+sig(a,2))} } }
  const key=id+'|'+(q.tag||q.soort||q.onderwerp||q.gen||''); if(!samples.has(key)) samples.set(key, strip(q.ask||q.vraag||q.tekst||q.prompt)+' '+strip(q.big||q.groot||'')+' ⇒ '+st.map(s=>{const o=opts(s),a=ans(s); return strip(s.titel||s.label||s.vraag||'')+'='+(o&&typeof a==='number'&&!o.includes(a)?strip(o[a]?.t??o[a]):(typeof a==='number'?sig(a,4):strip(a?.t??a)))+(s.eenheid?' '+strip(s.eenheid):'')}).join('; ')); } }
const sm=[...samples]; const stp=Math.max(1,Math.ceil(sm.length/+MAXV)); for(let i=0;i<sm.length;i+=stp) console.log(`· ${sm[i][0]}: ${sm[i][1]}`.slice(0,+W));
console.log(`== ${pad}: niveaus ${ids.length}, vragen ${tot}, soorten ${sm.length}; getalstappen ${n} (zonder controle ${nochk}); exact fout ${ex}; 0 goed ${z}; afgekeurd 3 cijfers ${r3}, 2 cijfers ${r2} (${n?(100*r2/n).toFixed(1):0}%); keuzefouten ${kb}`); if(vb.length)console.log('   vb:',vb.join(' | ').slice(0,420));
