const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({executablePath:'/opt/pw-browsers/chromium'});
const W=+process.argv[2]||1100;
const U='file:///home/claude/site/wiskunde/vlakke-figuren/';const pg=await b.newPage({viewport:{width:W,height:900}});
pg.on('pageerror',e=>console.log('PAGEERR',e.message));
await pg.goto(U+'index.html');await pg.evaluate(()=>localStorage.setItem('vlakke-figuren-niveau','t'));
await pg.goto(U+'driehoeken-tekenen.html#hzh');await pg.waitForTimeout(300);
await pg.evaluate(()=>window.__solve());await pg.waitForTimeout(200);
// screen coords helper
const info=await pg.evaluate(()=>{const st=ST.t.steps[1];return 1});
async function S(p){return pg.evaluate(p=>{const svg=document.querySelector('.tbw svg');const r=svg.getBoundingClientRect();const vb=svg.viewBox.baseVal;return p},p)}
// read board geometry via the Bord object: re-derive from DOM: point A dot and B dot
await pg.$eval('.tbw',e=>e.scrollIntoView({block:'center'}));await pg.waitForTimeout(100);
const dots=await pg.$$eval('.tbw svg .fd.pt',ds=>{const svg=ds[0].ownerSVGElement,r=svg.getBoundingClientRect(),k=r.width/svg.viewBox.baseVal.width;return ds.map(d=>({x:r.left+d.cx.baseVal.value*k,y:r.top+d.cy.baseVal.value*k}))});
const A=dots[0],B=dots[1];
const hub=await pg.$eval('.tbw svg .k-hub',d=>{const svg=d.ownerSVGElement,r=svg.getBoundingClientRect(),k=r.width/svg.viewBox.baseVal.width;return {x:r.left+d.cx.baseVal.value*k,y:r.top+d.cy.baseVal.value*k}});
// drag meter centre onto A
await pg.mouse.move(hub.x+10,hub.y+10);await pg.mouse.down();await pg.mouse.move(A.x+14,A.y+13,{steps:8});await pg.mouse.up();
// noordpijl over AB: draai meter met de knoppen tot rho=0
const rho=await pg.evaluate(()=>0);
await pg.click('.tb-bar [data-a="lens"]');
await pg.screenshot({path:'shots/paper_'+W+'.png',fullPage:true});
await pg.click('.tb-bar [data-a="ok"]');console.log((await pg.innerText('#fb')).slice(0,200));
await pg.evaluate(()=>window.__solve());await pg.waitForTimeout(200);
console.log('ok steps',await pg.$$eval('.steps li.ok',x=>x.length));
await b.close()})();
