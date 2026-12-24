const [,, pad, MAXV='30', W='240'] = process.argv; const M = await import(process.cwd()+'/'+pad);
const strip=s=>String(s??'').replace(/<\/?[a-zA-Z][^>]*>/g,'').replace(/\s+/g,' ').trim(); const seen=new Map(); let tot=0,kb=0,err=0;
for(const l of M.LEVELS){ const arr=typeof l.maak==='function'?[l.maak]:(l.maak||l.vragen||[]); for(const g of arr) for(let i=0;i<25;i++){ let q; try{q=typeof g==='function'?g():g}catch(e){err++;break} if(!q)continue; tot++;
  for(const s of q.stappen||[]){ if(s.opties){ const os=s.opties.map(x=>strip(x.t??x)); const a=s.goed??0; if(new Set(os).size!==os.length||(typeof a==='number'&&!(a>=0&&a<os.length)))kb++; } }
  const k=l.id+'|'+strip(q.vraag||q.ask||q.tekst).replace(/[\d,·⁰¹²³⁴⁵⁶⁷⁸⁹]+/g,'#').slice(0,45); if(!seen.has(k))seen.set(k,strip(q.vraag||q.ask||q.tekst)+' ⇒ '+(q.stappen||[]).map(s=>(s.opties?strip(s.opties[s.goed??0]?.t??s.opties[s.goed??0]):(s.goed??s.antwoord))+(s.eenheid?' '+s.eenheid:'')+(s.marge?' ±'+s.marge:'')).join('; ')); } }
const sm=[...seen]; const st=Math.max(1,Math.ceil(sm.length/+MAXV)); for(let i=0;i<sm.length;i+=st)console.log(`· ${sm[i][0].split('|')[0]}: ${sm[i][1]}`.slice(0,+W));
console.log(`== ${pad}: vragen ${tot}, soorten ${sm.length}, keuzefouten ${kb}, fouten ${err}`);
