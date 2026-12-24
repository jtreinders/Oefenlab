/* Hulpmiddel bij het vakinhoudelijk nakijken van vragenbanken (#2088). Geen test.
   Gebruik: node bronnen/toetslab/tests/nakijken-dump.cjs bronnen/toetslab/src/banken/<bank>.vragen.js ...
   Toont elke vraag compact: vraag, opties (goede met *), antwoord, tolerantie, fouten en uitleg.
   Banken met een generator (krachten, vergelijkingen, vlakke figuren, stoffenlab, scheidingslab) laden
   hier niet; die hebben eigen modeltests. */
const fs=require('fs'),vm=require('vm');
for(const f of process.argv.slice(2)){
  const banken=[];
  const ctx={TOETSLAB:{add:b=>banken.push(b),banken:{}},window:{},console};ctx.window=ctx;ctx.globalThis=ctx;
  try{vm.runInNewContext(fs.readFileSync(f,'utf8'),ctx,{filename:f});}catch(e){console.log('!! LAADFOUT',f,e.message);continue;}
  for(const b of banken){
    console.log(`\n===== ${b.id} | ${b.vak} | ${b.titel} | jaren ${b.jaren} | ${b.niveaus} | vragen: ${(b.vragen||[]).length}${b.genereer?' +generator':''}`);
    for(const blok of b.blokken||b.info||[]) console.log('  [blok]',JSON.stringify(blok).slice(0,300));
    for(const v of b.vragen||[]){
      const {id,rtti,ld,type,q,uitleg,opts,a,rij,...rest}=v;
      let s=`${id} [${type}${v.niv?' '+v.niv:''}] ${q}`;
      if(opts) s+='\n    '+opts.map((o,i)=>(Array.isArray(a)?a.includes(i):i===a)?`*(${o})`:`(${o})`).join(' ');
      else if(rij) s+='\n    '+rij.map(r=>JSON.stringify(r)).join(' ');
      if(!opts&&a!==undefined) s+='\n    a='+JSON.stringify(a);
      const ex=Object.entries(rest).filter(([k])=>!['familie','p','ftag','jaar','jaren','niveaus','moeilijk'].includes(k)).map(([k,x])=>k+'='+JSON.stringify(x)).join(' ');
      if(ex) s+='\n    '+ex.slice(0,600);
      if(uitleg) s+='\n    U: '+uitleg;
      console.log(s);
    }
  }
}
