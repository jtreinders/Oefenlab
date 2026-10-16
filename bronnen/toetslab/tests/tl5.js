const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({executablePath:'/opt/pw-browsers/chromium'});
const p=await b.newPage({viewport:{width:390,height:900}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file:///home/claude/toetslab/out/toetslab.html');
const f=await p.evaluate(()=>{const B=TOETSLAB.banken.find(b=>b.id==='stoffen-en-mengsels'),g=id=>B.vragen.find(q=>q.id===id);
 const t=(id,f)=>formuleGoed(g(id),f);
 return {omgedraaid:t('r1',['m',':','V','=','ρ']),fout:t('r1',['ρ','=','V',':','m']),wissel:t('r8',['m','=','V','×','ρ']),wisselOm:t('r8',['V','×','ρ','=','m']),
  pct1:t('md36',['m(deel)','=','m(totaal)','×','massa%',':','100']),pct2:t('md36',['massa%',':','100','×','m(totaal)','=','m(deel)']),pctfout:t('md36',['m(deel)','=','m(totaal)',':','massa%','×','100']),
  min:t('r5a',['V','=','beginstand','−','eindstand']),minOm:t('r5a',['eindstand','−','beginstand','=','V']),leeg:t('r1',['ρ','=',undefined,':','V'])}});
console.log(JSON.stringify(f));
// scenario's
const sc=await p.evaluate(()=>{ const B=TOETSLAB.banken.find(b=>b.id==='stoffen-en-mengsels'); const out={};
 const run=(name,wrong)=>{ localStorage.clear(); startToets(B,{niv:'havo',mode:'toets',n:0,soort:'alle',lds:B.leerdoelen.map(l=>l.id)});
  CUR.qs.forEach((q,k)=>{ let v; switch(q.type){ case 'mc': v=q.a; break; case 'mm': v=q.a.slice(); break; case 'jo': v=Object.fromEntries(q.rij.map((r,i)=>[i,r[1]?'juist':'onjuist'])); break; case 'getal': v=String(q.a); break; case 'woord': v=q.a[0]; break; case 'koppel': v=Object.fromEntries(q.paren.map((p,i)=>[i,p[1]])); break; case 'volgorde': v=q.items.map((_,i)=>i); break; case 'open': v='x'; break; case 'bereken': v={f:q.formule[0].slice(),in:Object.fromEntries(Object.entries(q.vars).map(([a,x])=>[a,String(x)])),a:String(q.a),e:q.eenheid}; }
   v=wrong(q,v)??v; CUR.ans[k]=v; if(q.type==='open') CUR.res[k]={pt:wrong(q,'OPEN')==='HALF'?1:q.p||1,self:true}; });
  finish(); out[name]=[...document.querySelectorAll('.adv b')].map(x=>x.textContent); };
 run('eenheid',(q,v)=>q.type==='bereken'?Object.assign({},v,{e:'kg'}):null);
 run('R fout',(q,v)=>rttiOf(q)==='R'&&q.type==='mc'?(q.a+1)%q.opts.length:null);
 run('formule',(q,v)=>q.type==='bereken'?Object.assign({},v,{f:v.f.slice().reverse()}):null);
 run('deeltjes',(q,v)=>q.ftag==='deeltjesmodel'?(q.a+1)%q.opts.length:null);
 run('verw',(q,v)=>q.type==='mc'&&q.ftag==='verwisseling'?(q.a+1)%q.opts.length:null);
 run('alles goed',()=>null);
 return out;});
console.log(JSON.stringify(sc,null,1));
// UI: 10 vragen, alles fout eenheid, resultaat + oefenknop
await p.evaluate(()=>{ localStorage.clear(); const B=TOETSLAB.banken.find(b=>b.id==='stoffen-en-mengsels'); startToets(B,{niv:'vmbo-gt',mode:'oefen',n:10,soort:'alle',lds:B.leerdoelen.map(l=>l.id)});
 CUR.qs.forEach((q,k)=>{ CUR.ans[k]=q.type==='bereken'?{f:q.formule[0].slice(),in:Object.fromEntries(Object.entries(q.vars).map(([a,x])=>[a,String(x)])),a:String(q.a),e:'kg'}:(q.type==='mc'?(q.a+1)%q.opts.length:null); CUR.res[k]=q.type==='open'?{pt:0}:score(q,CUR.ans[k]); }); finish(); });
await p.click('summary:has-text("Per soort vraag")').catch(()=>{});
await p.screenshot({path:'an_390.png',fullPage:true});
const btn=await p.$('[data-oefen]'); console.log('knop',!!btn); if(btn){ await btn.click(); console.log(await p.evaluate(()=>({n:CUR.qs.length,ids:CUR.qs.map(q=>q.id+':'+q.type).join(' '),titel:document.querySelector('.crumbs span').textContent}))); }
console.log('hist',await p.evaluate(()=>JSON.stringify(loadJ('toetslab-hist-stoffen-en-mengsels',[]))));
console.log('errs',errs); await b.close();})();
