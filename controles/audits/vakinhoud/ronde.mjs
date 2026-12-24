const [,, pad, MAXV='14', W='250', UW='190'] = process.argv; const M = await import(process.cwd()+'/'+pad);
const strip=s=>String(s??'').replace(/<\/?[a-zA-Z][^>]*>/g,'').replace(/\s+/g,' ').trim(); const sig=(x,k)=>Number(x.toPrecision(k));
if(M.UITLEG&&+UW){ let i=0; for(const [k,v] of Object.entries(M.UITLEG)) for(const u of (Array.isArray(v)?v:[v])) console.log(`[${++i}] ${strip(u.h||u.t)}: ${strip(u.p)}`.slice(0,+UW)); }
const ids=(M.ONDERDELEN||[]).map(o=>o.id); const seen=new Map(); let tot=0,kb=0,n=0,ex=0,r2=0,z=0; const vb=[];
for(const id of ids)for(let i=0;i<80;i++){ let R; try{R=M.maakRonde(id)}catch(e){ if(!i)console.log('FOUT',id,String(e).slice(0,90)); break}
  for(const q of R){ tot++; const uit=[];
    for(const s of q.stappen||[]){ const o=s.opties||s.ids||s.keuzes; const a=s.goed??s.antwoord;
      if(o){ const os=o.map(x=>strip(x.t??x.tekst??x)); const bad=typeof a==='number'&&!os.includes(String(a))?!(a>=0&&a<os.length):!os.includes(strip(a)); if(new Set(os).size!==os.length||bad){kb++; if(vb.length<4)vb.push('KEUZE? '+strip(q.groot||q.vraag).slice(0,50)+JSON.stringify(os).slice(0,100)+' g='+a)} uit.push(strip(typeof a==='number'&&!os.includes(String(a))?os[a]:a)); }
      else if(typeof a==='number'){ n++; let e; try{e=M.klopt(s,a)}catch(x){e=null} if(e!==true){ex++; if(vb.length<4)vb.push('EXACT? '+a)} else { try{ if(a!==0&&M.klopt(s,0))z++; if(a!==0&&!M.klopt(s,sig(a,2))){r2++; if(vb.length<4)vb.push(a+'→'+sig(a,2)+' marge '+s.marge)} }catch(x){} } uit.push(a+(s.eenheid?' '+s.eenheid:'')+' ±'+s.marge); }
      else uit.push(strip(JSON.stringify(a)).slice(0,50)); }
    const k=strip(q.groot||'')+' '+strip(q.vraag||''); if(!seen.has(k))seen.set(k,uit.join('; ')); } }
const sm=[...seen]; const st=Math.max(1,Math.ceil(sm.length/+MAXV)); for(let i=0;i<sm.length;i+=st)console.log(`· ${sm[i][0]} ⇒ ${sm[i][1]}`.slice(0,+W));
console.log(`== ${pad}: onderdelen ${ids.length}, vragen ${tot}, verschillende ${sm.length}; getalstappen ${n}, exact fout ${ex}, 0 goed ${z}, afgekeurd bij 2 cijfers ${r2}; keuzefouten ${kb}`); if(vb.length)console.log('   vb:',vb.join(' | ').slice(0,400));
