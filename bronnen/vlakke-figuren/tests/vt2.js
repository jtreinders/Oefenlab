const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({executablePath:'/opt/pw-browsers/chromium'});
const U='file:///home/claude/site/wiskunde/vlakke-figuren/';const pg=await b.newPage({viewport:{width:390,height:850}});
pg.on('pageerror',e=>console.log('PAGEERR',e.message));
await pg.goto(U+'index.html');await pg.evaluate(()=>localStorage.setItem('vlakke-figuren-niveau','t'));
await pg.goto(U+'driehoeken-tekenen.html#hzh');await pg.waitForTimeout(300);
const txt=await pg.innerText('.som');const m=/AB = ([\d,]+) cm, ∠A = (\d+)° en ∠B = (\d+)/.exec(txt);console.log(txt.replace(/\s+/g,' '));
const L=parseFloat(m[1].replace(',','.')),a=+m[2],bb=+m[3];
// lijnstuk via +1mm knoppen: start 1,0
const n=Math.round((L-1)*10);for(let i=0;i<n;i++)await pg.click('.tb-bar [data-d="1"]');
await pg.click('.tb-bar .btn.primary');await pg.waitForTimeout(200);
console.log('stap1',await pg.$$eval('.steps li.ok',x=>x.length));
await pg.click('.tb-bar [data-z="A"]');
// eerst fout: lijn op a (onder)
for(let i=0;i<a;i++)await pg.click('.tb-bar [data-l="1"]');
await pg.click('.tb-bar [data-a="teken"]');console.log('fb1',(await pg.innerText('#fb')).slice(0,200));
for(let i=0;i<2*a;i++)await pg.click('.tb-bar [data-l="-1"]');
await pg.click('.tb-bar [data-a="teken"]');await pg.waitForTimeout(200);
console.log('stap2',await pg.$$eval('.steps li.ok',x=>x.length));
await pg.click('.tb-bar [data-z="B"]');for(let i=0;i<bb;i++)await pg.click('.tb-bar [data-l="1"]');
await pg.screenshot({path:'shots/ph_koers.png',fullPage:true});
await pg.click('.tb-bar [data-a="teken"]');await pg.waitForTimeout(200);
console.log('stap3',await pg.$$eval('.steps li.ok',x=>x.length));
// snijpunt via auto
await pg.evaluate(()=>window.__solve());await pg.waitForTimeout(200);
await pg.screenshot({path:'shots/ph_snij.png',fullPage:true});
console.log('stap4',await pg.$$eval('.steps li.ok',x=>x.length));
await b.close()})();
