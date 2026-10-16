const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({executablePath:'/opt/pw-browsers/chromium'});const p=await b.newPage({viewport:{width:390,height:900}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file:///home/claude/toetslab/out/toetslab.html');await p.waitForTimeout(300);
const r=await p.evaluate(()=>{const B=TOETSLAB.banken.find(b=>b.id==='stoffen-en-deeltjes'),g=id=>B.vragen.find(q=>q.id===id),s=(id,v)=>SCORE.woord(g(id),v).pt;
 return {co:[s('mo4','CO'),s('mo4','Co'),s('mo4','co')],sn:[s('zo5','Sn(NO3)2'),s('zo5','Sn(NO₃)₂'),s('zo5','Sn(NO3)3'),s('zo5','sn(no3)2')],fe:[s('io10','ijzer(II)-ion'),s('io10','IJzer (II) ion'),s('io10','ijzer(III)-ion')],so3:[s('mo3','zwaveltrioxide'),s('mo3','zwaveldioxide')],i2:[s('ps10','I2(s)'),s('ps10','I₂(s)'),s('ps10','I2(l)')]};});
console.log(JSON.stringify(r));
let k=0; for(const id of ['ps5','at4','at10','sz6','sz7']){ await p.evaluate(id=>{const B=TOETSLAB.banken.find(b=>b.id==='stoffen-en-deeltjes');startToets(B,{niv:'vmbo-gt',mode:'toets',n:10,soort:'alle',lds:B.leerdoelen.map(l=>l.id)});const i=CUR.qs.findIndex(q=>q.id===id); if(i<0){CUR.qs[0]=prepare(B.vragen.find(q=>q.id===id));CUR.i=0;} else CUR.i=i; renderQ&&renderQ();},id).catch(e=>console.log('ERR',e.message));
 await p.waitForTimeout(300); await p.screenshot({path:`tq_${k++}.png`,fullPage:true}); }
console.log(errs);await b.close();})();
