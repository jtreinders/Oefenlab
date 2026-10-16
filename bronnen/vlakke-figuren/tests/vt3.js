const {chromium}=require('playwright');const fs=require('fs');
const axe=fs.readFileSync(require.resolve('axe-core/axe.min.js'),'utf8');
(async()=>{const b=await chromium.launch({executablePath:'/opt/pw-browsers/chromium'});
const U='file:///home/claude/site/wiskunde/vlakke-figuren/';const pg=await b.newPage({viewport:{width:1100,height:900}});
const pages=['index.html','namen.html','hoeken-driehoek.html','driehoeken-tekenen.html','parallellogram-ruit.html','vlieger-trapezium.html','hoeken-vierhoek.html','door-elkaar.html'];
for(const f of pages){await pg.goto(U+f);await pg.waitForTimeout(200);
 for(const v of (f==='index.html'?['-']:['oefen','vrij','uitleg'])){ if(v!=='-'){await pg.click('#views button[data-v="'+v+'"]');await pg.waitForTimeout(300);}
  await pg.addScriptTag({content:axe});const r=await pg.evaluate(async()=>{const r=await axe.run(document,{resultTypes:['violations']});return r.violations.map(v=>v.id+' ('+v.nodes.length+') '+v.nodes[0].target.join(' ')+' '+(v.nodes[0].failureSummary||'').slice(0,160))});
  console.log(f,v,r.length?r.join('\n   '):'ok')}}
await b.close()})();
