const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({executablePath:'/opt/pw-browsers/chromium'}).catch(()=>chromium.launch());
const U='file:///home/claude/vergelijkingen/';const pg=await b.newPage();
for(const [L,f,p] of [['k','2-balans.html','verhaal'],['t','3-minnen.html','verhaal'],['t','4-beide-kanten.html','verhaal'],['k','inklemmen.html','klem'],['k','lijnen.html','tabel'],['h','lijnen.html','opstellen'],['h','lijnen.html','even'],['t','4-beide-kanten.html','mix'],['h','6-haakjes.html','min']]){
 await pg.goto(U+'index.html');await pg.evaluate(l=>localStorage.setItem('vergelijkingen-niveau',l),L);
 await pg.goto(U+f+'#'+p);await pg.reload();await pg.waitForTimeout(200);
 for(let i=0;i<3;i++){console.log(L,p,'|',(await pg.innerText('.som')).replace(/\s+/g,' ').slice(0,260));
  while(!(await pg.$('#nextTask'))){await pg.evaluate(()=>window.__solve());await pg.waitForTimeout(900)}
  console.log('   =>',(await pg.innerText('.end')).replace(/\s+/g,' ').slice(0,120));await pg.click('#nextTask')}
}
await b.close()})();
