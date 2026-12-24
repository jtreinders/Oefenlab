// variant: stappen {soort:'keuze'|'getal', vraag, opties, goed(tekst of getal), eenheid, tol}
const [,, pad, maxq='8', N='250', maxg='14'] = process.argv;
const M = await import(pad.startsWith('/')?pad:process.cwd()+'/'+pad);
const L = M.ALLE_LEVELS||M.LEVELS; const strip=s=>String(s??'').replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim();
const seenQ=new Map(), getal=new Map(); let dup=0,bad=0,tot=0,err=0;
for(const l of L){ const id=l.id??l;
  for(let i=0;i<+N;i++){ let q; try{q=M.maakVraag(id);}catch(e){ if(!err++)console.log('FOUT',id,String(e).slice(0,90)); break;} tot++;
    for(const s of q.stappen||[]){ const vr=strip(q.prompt||q.ask)+' | '+strip(s.vraag||s.titel);
      if(s.opties){ const o=s.opties.map(strip); if(new Set(o).size!==o.length){dup++; if(dup<3)console.log('DUBBEL',vr.slice(0,100),o)}
        const g=typeof s.goed==='number'&&!o.includes(String(s.goed))?o[s.goed]:strip(s.goed); if(!o.includes(g)){bad++; if(bad<3)console.log('GOED NIET IN OPTIES',vr.slice(0,120),s.goed)}
        if(!seenQ.has(vr))seenQ.set(vr,g);}
      else { const k=id+'|'+strip(s.vraag||s.titel).replace(/[\d.,]+/g,'#'); if(!getal.has(k))getal.set(k,vr.slice(0,250)+' => '+(s.goed??s.antwoord??s.juist??s.a)+" "+(s.eenheid||s.unit||"")+" tol "+(s.tol??s.marge??s.rel??"")); }
    } } }
console.log(`niveaus ${L.length}, vragen ${tot}, keuzevragen ${seenQ.size}, dubbel ${dup}, goed-niet-in-opties ${bad}, getalstappen ${getal.size}`);
const qs=[...seenQ]; const st=Math.max(1,Math.floor(qs.length/+maxq)); for(let i=0;i<qs.length;i+=st) console.log('K:',qs[i][0].slice(0,190),'→',String(qs[i][1]).slice(0,80));
let g=0; const gs=[...getal]; const sg=Math.max(1,Math.floor(gs.length/+maxg)); for(let i=0;i<gs.length;i+=sg) console.log('G:',gs[i][1].slice(0,300));
