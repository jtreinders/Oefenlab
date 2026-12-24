/* Hulpmiddel bij het nakijken van vragenbanken (#2088). Geen test: de uitvoer is een lijst om na te lopen.
   Gebruik: node bronnen/toetslab/nakijken/tolerantie.cjs bronnen/toetslab/src/banken/*.vragen.js
   Vergelijkt bij getalvragen de getallen in de uitleg met het antwoord a en de marge tol.
   GEEN  = geen enkel getal in de uitleg valt binnen de marge (vaak: de marge is te krap voor de afronding
           die de uitleg zelf gebruikt, of a en uitleg spreken elkaar tegen);
   EIND  = het laatste getal in de uitleg wijkt af (meestal een toelichting, soms een fout);
   STRAK = het op drie cijfers afgeronde antwoord valt buiten de marge.
   Getallen in wetenschappelijke notatie bij "geef het getal vóór × 10ⁿ" geven vals alarm. */
const fs=require('fs'),vm=require('vm');
const sup={'⁰':'0','¹':'1','²':'2','³':'3','⁴':'4','⁵':'5','⁶':'6','⁷':'7','⁸':'8','⁹':'9','⁻':'-','⁺':''};
function nums(t){
  t=t.replace(/<[^>]+>/g,'').replace(/−/g,'-');
  const out=[];
  const re=/(-?\d[\d  ]*(?:[.,]\d+)?)(?:\s*[×·x]\s*10([⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺]+))?/g; let m;
  while((m=re.exec(t))){
    let x=parseFloat(m[1].replace(/[  ]/g,'').replace(',','.'));
    if(m[2]) x*=Math.pow(10,parseInt([...m[2]].map(c=>sup[c]).join('')));
    out.push({x,sci:!!m[2],raw:m[0]});
  }
  return out;
}
for(const f of process.argv.slice(2)){
  const banken=[];const ctx={TOETSLAB:{add:b=>banken.push(b)},console};ctx.window=ctx;
  try{vm.runInNewContext(fs.readFileSync(f,'utf8'),ctx);}catch(e){continue;}
  for(const b of banken) for(const v of b.vragen||[]){
    if(v.type!=='getal'&&v.type!=='bereken') continue;
    if(typeof v.a!=='number') continue;
    const tol=v.tol!=null?v.tol:Math.abs(v.a)*(v.rel||.02)+1e-9;
    const u=v.uitleg||''; if(!u) continue;
    const ns=nums(u); if(!ns.length) continue;
    const last=ns[ns.length-1];
    const any=ns.some(n=>Math.abs(n.x-v.a)<=tol+1e-12);
    const lastok=Math.abs(last.x-v.a)<=tol+1e-12;
    // strakke tolerantie: afgerond op 2 of 3 cijfers valt buiten tol
    const r3=Number(v.a.toPrecision(3)), strak=tol<Math.abs(v.a)*0.004 && Math.abs(r3-v.a)>tol;
    if(!any) console.log(`GEEN  ${b.id} ${v.id} a=${v.a} tol=${tol.toPrecision(3)} | uitleg-eind: ${last.raw} | ${u.slice(-90)}`);
    else if(!lastok) console.log(`EIND  ${b.id} ${v.id} a=${v.a} tol=${tol.toPrecision(3)} | uitleg-eind: ${last.raw} | ${u.slice(-90)}`);
    else if(strak) console.log(`STRAK ${b.id} ${v.id} a=${v.a} tol=${tol}`);
  }
}
