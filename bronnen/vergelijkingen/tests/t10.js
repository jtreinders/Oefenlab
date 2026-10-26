const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({executablePath:'/opt/pw-browsers/chromium'}).catch(()=>chromium.launch());
const errs=[];const U='file:///home/claude/vergelijkingen/';
const pg=await b.newPage({viewport:{width:1000,height:1000}});pg.on('pageerror',e=>errs.push(e.message));
await pg.goto(U+'5-overbrengen.html#uitleg');await pg.waitForTimeout(300);
const box=await pg.$('#moveAnim');await box.scrollIntoViewIfNeeded();
await pg.click('#moveAnim .sc-next');await pg.waitForTimeout(700);await box.screenshot({path:'m1.png'});
await pg.waitForTimeout(900);await box.screenshot({path:'m2.png'});await pg.waitForTimeout(1500);await box.screenshot({path:'m3.png'});
// overlay player
await pg.click('#player .ovl');await pg.waitForTimeout(500);console.log('ovl',await pg.getAttribute('#player .ovl','aria-label'));
await pg.click('#player .ovl');console.log('ovl2',await pg.getAttribute('#player .ovl','aria-label'));
await pg.goto(U+'6-haakjes.html#uitleg');await pg.reload();await pg.waitForTimeout(500);
console.log('hk',await pg.getAttribute('#hkA .ovl','aria-label'));await pg.waitForTimeout(3500);console.log('hk end',await pg.getAttribute('#hkA .ovl','aria-label'));
await pg.click('#hkA .ovl');await pg.waitForTimeout(600);await pg.click('#hkA .ovl');console.log('hk paused',await pg.getAttribute('#hkA .ovl','aria-label'));await pg.click('#hkA .ovl');await pg.waitForTimeout(3000);console.log('hk resumed end',await pg.getAttribute('#hkA .ovl','aria-label'),(await pg.innerText('#hkA .hk-note')).replace(/\n/g,' '));
const dk=await b.newPage({viewport:{width:1000,height:900},colorScheme:'dark'});await dk.goto(U+'2-balans.html#uitleg');await dk.waitForTimeout(1200);await dk.screenshot({path:'dark.png'});
console.log(errs);await b.close()})();
