// familie model.js met GENERATORS/LEVELS/controleer: per generator 1 voorbeeld + afrondproef
const [,, pad, N='150', W='330'] = process.argv; const M = await import(process.cwd()+'/'+pad);
const strip=s=>String(s??'').replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim(); const sig=(x,n)=>Number(x.toPrecision(n));
let n=0,r2=0,r3=0,z=0,ex=0,mcbad=0; const vb=[];
for(const [naam,gen] of Object.entries(M.GENERATORS)){ let sample='',err=0;
  for(let i=0;i<+N;i++){ let q; try{q=gen()}catch(e){ if(!err++)console.log('FOUT',naam,String(e).slice(0,80)); continue}
    if(!q)continue; const st=q.steps||q.stappen||[];
    for(const s of st){ const a=s.ans??s.antwoord??s.goed;
      if(typeof a==='number'&&(s.t==='num'||s.soort==='getal'||!s.opties&&!s.opts&&!s.options)){ n++; const ok=v=>{try{return M.controleer(s,String(v).replace('.',',')).ok===true}catch(e){return false}};
        if(!ok(a)){ex++; if(vb.length<6)vb.push('EXACT FOUT '+naam+' '+a)} else { if(a!==0&&ok(0)){z++; if(vb.length<6)vb.push('NUL GOED '+naam+' '+a)}
          if(!ok(sig(a,3)))r3++; if(a!==0&&!ok(sig(a,2))){r2++; if(vb.length<6)vb.push(naam+': '+a+'→'+sig(a,2))} } }
      else { const o=s.opties||s.opts||s.options||s.keuzes; if(o){ const g=s.goed??s.ans??s.juist; const os=o.map(x=>strip(x.t??x.tekst??x)); if(new Set(os).size!==os.length||(typeof g==='number'?!(g>=0&&g<os.length):!os.includes(strip(g)))){mcbad++; if(vb.length<6)vb.push('KEUZE? '+naam+' '+JSON.stringify(os).slice(0,80)+' g='+g)} } } }
    if(!sample){ sample=strip(q.ask)+' '+strip(q.big)+' ⇒ '+st.map(s=>{const o=s.opties||s.opts||s.options||s.keuzes; const g=s.ans??s.antwoord??s.goed??s.juist; return strip(s.titel||s.vraag||s.label)+'='+(o&&typeof g==='number'?strip(o[g]?.t??o[g]):(typeof g==='number'?sig(g,4):strip(g)))+(s.eenheid?' '+strip(s.eenheid):'')}).join('; '); }
  }
  console.log(`· ${naam}: ${sample}`.slice(0,+W)); }
console.log(`== ${pad}: getalstappen ${n}; exact fout ${ex}; 0 goed gerekend ${z}; afgekeurd bij 3 cijfers ${r3}, bij 2 cijfers ${r2} (${n?(100*r2/n).toFixed(1):0}%); keuzefouten ${mcbad}`); if(vb.length)console.log('   vb:',vb.join(' | ').slice(0,500));
