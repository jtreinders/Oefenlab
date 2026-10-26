const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({executablePath:'/opt/pw-browsers/chromium'}).catch(()=>chromium.launch());
const errs=[];const U='file:///home/claude/balansmethode.html';
const pg=await b.newPage({viewport:{width:1000,height:900}});pg.on('pageerror',e=>errs.push(e.message));
await pg.goto(U+'#view=uitleg&demo=2');await pg.waitForTimeout(300);
await pg.click('#dNext');await pg.waitForTimeout(600);await pg.screenshot({path:'d_focus.png'});
await pg.waitForTimeout(900);await pg.screenshot({path:'d_pair1.png'});await pg.waitForTimeout(700);await pg.screenshot({path:'d_pair2.png'});
await pg.goto(U+'#view=uitleg&demo=1');await pg.reload();await pg.waitForTimeout(300);await pg.click('#dNext');await pg.waitForTimeout(1500);await pg.screenshot({path:'d_fly.png'});
await pg.click('#dOvl');await pg.waitForTimeout(30000);console.log(await pg.innerText('#dCount'),await pg.getAttribute('#dOvl','aria-label'),(await pg.innerText('#lines')).replace(/\n/g,' '));
// oefen still works
await pg.goto(U+'#m=balans&som=4x%2B3%3D11');await pg.reload();
for(let i=0;i<3;i++){await pg.click('.rm[data-side="L"][data-kind="k"][data-d="-1"]');await pg.click('.rm[data-side="R"][data-kind="k"][data-d="-1"]')}
await pg.click('#divs button[data-n="4"]');await pg.waitForTimeout(300);await pg.screenshot({path:'d_div.png'});console.log((await pg.innerText('#end')).slice(0,20));
console.log(errs);await b.close()})();
