const { chromium } = require('playwright');
(async()=>{ const b=await chromium.launch({executablePath:'/opt/pw-browsers/chromium'}); const p=await b.newPage({viewport:{width:1100,height:900}});
 const errs=[]; p.on('pageerror',e=>errs.push('PAGEERR '+e.message+' '+(e.stack||'').split('\n')[1])); p.on('console',m=>{ if(m.type()==='error'&&!m.text().includes('ERR_')) errs.push(m.text()); });
 await p.goto('file:///home/claude/toetslab/out/toetslab.html'); await p.waitForTimeout(400);
 // statische controle van alle vragen
 const chk=await p.evaluate(()=>{ const out=[]; for(const B of TOETSLAB.banken){ const ids=new Set(); const L=B.leerdoelen.map(l=>l.id);
   for(const q of B.vragen){ const t=B.id+'/'+q.id; if(ids.has(q.id)) out.push(t+' dubbel id'); ids.add(q.id); if(!L.includes(q.ld)) out.push(t+' onbekend ld');
     if(!RENDER[q.type]) out.push(t+' type?'); if(q.niv&&q.niv.some(n=>!B.niveaus.includes(n))) out.push(t+' niv buiten bank');
     if(q.type==='mc'&&!(q.a>=0&&q.a<q.opts.length)) out.push(t+' a buiten opts'); if(q.type==='mm'&&q.a.some(i=>i>=q.opts.length)) out.push(t+' mm a');
     if(q.fig&&!figHTML(q.fig)) out.push(t+' fig leeg'); if(q.type==='open'&&q.punten.reduce((s,x)=>s+x[1],0)!==(q.p||1)) out.push(t+' openpunten≠p');
   }
   for(const n of B.niveaus) for(const l of B.leerdoelen){ const c=B.vragen.filter(q=>q.ld===l.id&&(!q.niv||q.niv.includes(n))).length; if(c===0&&!(l.id==='scheiden'&&n!=='havo')&&!(l.id==='dieren'&&n==='vmbo-bk')) out.push(B.id+' '+n+' '+l.id+' geen vragen'); }
 } return out; });
 console.log('statisch',chk);
 // alles goed beantwoorden in oefenmodus, per bank en niveau
 for(const id of await p.evaluate(()=>TOETSLAB.banken.map(b=>b.id))){
  for(const niv of await p.evaluate(id=>TOETSLAB.banken.find(b=>b.id===id).niveaus,id)){
   const r=await p.evaluate(([id,niv])=>{ const B=TOETSLAB.banken.find(b=>b.id===id); startToets(B,{niv,mode:'oefen',n:0,lds:B.leerdoelen.map(l=>l.id)});
     const bad=[]; CUR.qs.forEach((q,k)=>{ CUR.i=k; renderQ(); let v;
       switch(q.type){ case 'mc': v=q.a; break; case 'mm': v=q.a.slice(); break; case 'jo': v=Object.fromEntries(q.rij.map((r,i)=>[i,r[1]?'juist':'onjuist'])); break;
         case 'getal': v=String(q.a).replace('.',','); break; case 'woord': v=q.a[0]; break; case 'koppel': v=Object.fromEntries(q.paren.map((p,i)=>[i,p[1]])); break; case 'volgorde': v=q.items.map((_,i)=>i); break; case 'open': v='x'; break; case 'bereken': v={f:q.formule[0].slice(),in:Object.fromEntries(Object.entries(q.vars).map(([k,x])=>[k,String(x).replace('.',',')])),a:String(q.a).replace('.',','),e:q.eenheid,tegels:false}; }
       CUR.ans[k]=v; if(q.type==='open'){ CUR.res[k]={pt:q.p||1}; return; } const s=score(q,v); CUR.res[k]=s; if(s.pt!==(q.p||1)) bad.push(q.id+' '+s.pt);
       renderQ(); });
     finish(); const T=totals(); return {n:CUR.qs.length,pt:T.pt,mx:T.mx,bad}; },[id,niv]);
   console.log(id,niv,JSON.stringify(r));
  } }
 // UI-doorloop: klikken
 await p.evaluate(()=>renderHome()); await p.click('[data-open="stoffen-en-mengsels"]'); await p.click('#tmode button[data-v="toets"]'); await p.click('#tn button[data-v="10"]'); await p.click('#go');
 for(let i=0;i<10;i++){ const opt=await p.$('.keuze'); if(opt) await opt.click(); const gin=await p.$('#gin'); if(gin) await gin.fill('3'); await p.click('#next'); await p.waitForTimeout(50); }
 await p.click('#next').catch(()=>{}); await p.waitForTimeout(300);
 console.log('resultaat zichtbaar:', !!(await p.$('#tot')));
 console.log('errs',errs); await b.close(); })();
