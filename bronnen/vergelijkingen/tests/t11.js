const {chromium}=require('playwright');const fs=require('fs');const axe=fs.readFileSync('node_modules/axe-core/axe.min.js','utf8');
(async()=>{const b=await chromium.launch({executablePath:'/opt/pw-browsers/chromium'}).catch(()=>chromium.launch());
const U='file:///home/claude/vergelijkingen/';const pg=await b.newPage({viewport:{width:1280,height:800},colorScheme:'dark'});
for(const f of ['index.html','grafieken.html#lezen','grafieken.html#uitleg','inklemmen.html#uitleg','lijnen.html#uitleg','lijnen.html#tabel']){
 await pg.goto(U+f);await pg.reload();await pg.waitForTimeout(700);await pg.addScriptTag({content:axe});
 const r=await pg.evaluate(async()=>{const r=await axe.run(document,{runOnly:['wcag2aa']});return r.violations.map(v=>v.id+' ('+v.nodes.length+'): '+v.nodes.slice(0,2).map(n=>n.target.join(' ')).join(' ; '))});
 console.log('dark',f,r.length?r:'0');}
const ph=await b.newPage({viewport:{width:390,height:800}});await ph.goto(U+'5-overbrengen.html#uitleg');await ph.waitForTimeout(500);await ph.click('#moveAnim .sc-next');await ph.waitForTimeout(1300);
const bx=await ph.$('#moveAnim');await bx.screenshot({path:'m_ph.png'});
await b.close()})();
