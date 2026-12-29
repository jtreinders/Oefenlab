const SPEL=process.env.SPEL||'http://localhost:8000/voorrang-in-de-stad/';
// node rijd.cjs <groningen|utrecht|amsterdam> <ronde vanaf 0> <zaad> <fiets,ebike,fatbike,auto,sloep> : de piloot rijdt een route in het echte spel
const {chromium}=require('playwright');(async()=>{const st=process.argv[2];
const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage({viewport:{width:390,height:700}});const err=[],mis=[],ext=[];
p.on('pageerror',e=>err.push(String(e)));p.on('console',m=>m.type()=='error'&&err.push(m.text().slice(0,150)));p.on('response',r=>r.status()>=400&&mis.push(r.url()));
p.on('request',r=>{if(!(r.url().startsWith(new URL(SPEL).origin)||/^(blob|data):/.test(r.url())))ext.push(r.url())});
await p.addInitScript('window.__stil=true;window.__auto=true');await p.goto(SPEL);
await p.waitForFunction('window.__test&&__test.w&&__test.beeld',null,{timeout:45000});
for(const so of process.argv[5].split(',')){
console.log(st,so,JSON.stringify(await p.evaluate(`(async()=>{const T=__test,B=T.beeld,w=ms=>new Promise(r=>setTimeout(r,ms));B.__t??=B.teken.bind(B);B.teken=()=>{};T.S.fase='menu';if(T.S.stad!=='${st}')await T.naarStad('${st}');for(let i=0;i<900&&T.S.fase==='laden';i++){T.stap(.01);await w(15)}await T.naarSoort('${so}');T.S.ronde=+(${process.argv[3]||0});T.S.los=false;T.S.stuur=true;T.S.zaad=+(${process.argv[4]||11});T.kies();T.start();for(let i=0;i<900&&T.S.fase==='wacht';i++){T.stap(.01);await w(15)}const f=[];let i=0;for(;i<220000;i++){if(T.S.fase==='fout'){f.push(document.getElementById('ut').textContent);document.getElementById('verder').click()}if(T.S.fase!=='rit')break;T.stap(1/60);if(i%60==0)await w(1)}const m=Math.round(T.S.route.m);return [T.S.fase,m+' m',document.getElementById('ut').textContent,f]})()`)))}
console.log(st,'fouten',[...new Set(err)],'ontbreekt',mis,'extern',ext);await b.close()})().catch(e=>{console.log(process.argv[2],String(e).slice(0,300));process.exit(1)})
