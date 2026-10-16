const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({executablePath:'/opt/pw-browsers/chromium'});
for(const w of [1100,390]){const p=await b.newPage({viewport:{width:w,height:900}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file:///home/claude/toetslab/out/toetslab.html');
const r=await p.evaluate(()=>{const out={};for(const B of TOETSLAB.banken)for(const niv of B.niveaus){const c=[];for(let i=0;i<20;i++){startToets(B,{niv,mode:'toets',n:10,soort:i%2?'open':'gesloten',lds:B.leerdoelen.map(l=>l.id)});c.push(CUR.qs.filter(q=>q.type==='bereken').length)}out[B.id+' '+niv]=Math.min(...c)}
 const B=TOETSLAB.banken.find(b=>b.id==='stoffen-en-mengsels'),q=B.vragen.find(q=>q.id==='r1');
 out.deels=[score(q,{f:['ρ','=','m',':','V'],in:{m:'54',V:'20'},a:'0,37',e:'g/cm³'}).pt, score(q,{f:['ρ','=','V',':','m'],in:{m:'54',V:'20'},a:'2,7',e:'g'}).pt, score(q,{f:[],in:{},a:'2,7',e:'g/cm³'}).pt];return out});
console.log(w,JSON.stringify(r));
// tegelmodus UI op r5b
await p.evaluate(()=>{const B=TOETSLAB.banken.find(b=>b.id==='stoffen-en-mengsels');startToets(B,{niv:'vmbo-gt',mode:'oefen',n:0,soort:'gesloten',lds:['rho']});CUR.i=CUR.qs.findIndex(q=>q.id==='r5b');renderQ();});
for(const t of ['ρ','=','m',':','V']) await p.locator('.tegels').first().locator('.tegel',{hasText:new RegExp('^'+t+'$')}).first().click();
await p.screenshot({path:`bk_${w}.png`,fullPage:true});
const ov=await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth);console.log('overflow',ov,'errs',errs);await p.close();}
await b.close();})();
