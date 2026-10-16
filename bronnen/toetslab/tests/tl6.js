const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({executablePath:'/opt/pw-browsers/chromium'});const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file:///home/claude/toetslab/out/toetslab.html');
const r=await p.evaluate(()=>{ localStorage.clear(); const B=TOETSLAB.banken.find(b=>b.id==='stoffen-en-mengsels'); const res=[];
 for(let n=0;n<2;n++){ startToets(B,{niv:'havo',mode:'toets',n:15,soort:'alle',lds:B.leerdoelen.map(l=>l.id)});
  CUR.qs.forEach((q,k)=>{ CUR.ans[k]=q.type==='bereken'?{f:q.formule[0].slice(),in:Object.fromEntries(Object.entries(q.vars).map(([a,x])=>[a,String(x)])),a:String(q.a),e:'kg'}:null; if(q.type==='open') CUR.res[k]={pt:q.p||1}; }); finish();
  res.push([...document.querySelectorAll('.adv p:first-child')].map(x=>x.textContent)); } return res; });
console.log(JSON.stringify(r,null,1),errs);await b.close();})();
