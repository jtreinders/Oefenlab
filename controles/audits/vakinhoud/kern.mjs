// node kern.mjs <kern.js> [maxvragen] ; draait maakVraag per niveau, controleert keuzes, toont steekproef
const [,, pad, maxq='25', N='250'] = process.argv;
const M = await import(pad.startsWith('/')?pad:process.cwd()+'/'+pad);
const L = M.ALLE_LEVELS||M.LEVELS; const strip=s=>String(s??'').replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim();
const seenQ=new Map(), getal=new Map(); let dup=0, bad=0, err=0, tot=0;
for(const l of L){ const id=l.id??l; let prev;
  for(let i=0;i<+N;i++){ let q; try{ q=M.maakVraag(id,prev);}catch(e){ if(!err++)console.log('FOUT niveau',id,String(e).slice(0,100)); break;} tot++;
    prev=M.vraagSleutel?M.vraagSleutel(q):undefined;
    for(const s of q.stappen||[]){
      if(s.type==='keuze'||s.opties){ const o=(s.opties||[]).map(strip); if(new Set(o).size!==o.length){dup++; if(dup<4)console.log('DUBBELE OPTIE:',strip(q.ask).slice(0,90),JSON.stringify(o).slice(0,160));}
        if(!(Number.isInteger(s.goed)&&s.goed>=0&&s.goed<o.length)){bad++; if(bad<4)console.log('GOED-INDEX?',strip(q.ask).slice(0,90),s.goed);}
        const k=strip(q.ask)+' | '+strip(s.titel); if(!seenQ.has(k))seenQ.set(k,o[s.goed]); }
      else { const k=id+'|'+strip(s.titel); if(!getal.has(k))getal.set(k,strip(q.ask).slice(0,200)+' => '+s.goed+' '+(s.eenheid||'')+' tol '+s.tol+'/'+s.abs); }
    } } }
console.log(`niveaus ${L.length}, vragen ${tot}, verschillende keuzevragen ${seenQ.size}, dubbele opties ${dup}, foute index ${bad}`);
const qs=[...seenQ]; const stap=Math.max(1,Math.floor(qs.length/+maxq));
for(let i=0;i<qs.length;i+=stap) console.log('K:',qs[i][0].slice(0,170),'→',String(qs[i][1]).slice(0,90));
let g=0; for(const [k,v] of getal){ if(g++<12) console.log('G:',k.slice(0,60),'::',v.slice(0,260)); }
if(getal.size>12)console.log('… nog',getal.size-12,'getalstappen');
