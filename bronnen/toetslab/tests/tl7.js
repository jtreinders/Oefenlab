const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({executablePath:'/opt/pw-browsers/chromium'});const p=await b.newPage({viewport:{width:390,height:900}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file:///home/claude/toetslab/out/toetslab.html');
for(const id of ['o38','o21','o36','o10']){ await p.evaluate(id=>{const B=TOETSLAB.banken.find(b=>b.id==='voeding-en-vertering');startToets(B,{niv:'havo',mode:'oefen',n:0,soort:'alle',lds:B.leerdoelen.map(l=>l.id)});CUR.i=CUR.qs.findIndex(q=>q.id===id);renderQ();},id);
 await p.waitForTimeout(300); await p.screenshot({path:`v_${id}.png`,fullPage:true}); }
console.log(await p.evaluate(()=>{const i=document.querySelector('svg image');return i&&i.getBBox().width}),errs);await b.close();})();
