const {chromium}=require('playwright');
const fs=require('node:fs/promises'), p=require('node:path');
const src=p.resolve(process.argv[2]||'repo/site'), output=p.resolve(process.argv[3]||'frames');
const names=['outlabrun','deeltjesstorm','elementenbreker','korfkoorts','cirkelduik','paraboolpunt','doorgeslikt','brug-onder-vuur','kwantumsprong','zoutentetris','bloedbaan-pac','lichtpong','grafiekpiloot','de-grote-race','reactie-rush','breukenbouwer','schakelpuzzel','scheidingsfabriek','vervoegingsinvasie'];
const jobs=process.argv.slice(4).length?process.argv.slice(4):names;
const font=['font/woff2','font/woff'];
const type={'.html':'text/html; charset=utf-8','.js':'application/javascript','.mjs':'application/javascript','.json':'application/json','.webp':'image/webp','.png':'image/png','.jpg':'image/jpeg','.svg':'image/svg+xml','.css':'text/css','.woff2':font[0],'.woff':font[1]};
const setup={
  outlabrun:{wait:8100},
  elementenbreker:{key:'Space',wait:920},
  korfkoorts:{wait:2100}, cirkelduik:{wait:2450}, paraboolpunt:{wait:2100},
  doorgeslikt:{wait:1800}, 'brug-onder-vuur':{wait:6000},
  kwantumsprong:{wait:1450}, 'bloedbaan-pac':{wait:540},
  lichtpong:{wait:1580}, grafiekpiloot:{wait:590},
  'de-grote-race':{wait:5700}, 'reactie-rush':{wait:2400},
  breukenbouwer:{wait:730}, zoutentetris:{wait:650}, schakelpuzzel:{wait:440},
  scheidingsfabriek:{wait:4800}, vervoegingsinvasie:{wait:1860}, deeltjesstorm:{wait:4200},
};
async function route(r){
 const pathname=decodeURIComponent(new URL(r.request().url()).pathname);
 if(pathname.split('/').includes('..'))return r.fulfill({status:403});
 const file=p.resolve(src,'.'+(pathname.endsWith('/')?pathname+'index.html':pathname));
 try{return await r.fulfill({contentType:type[p.extname(file)]||'application/octet-stream',body:await fs.readFile(file)});}
 catch{return r.fulfill({status:404});}
}
async function capture(browser,n){
 const page=await browser.newPage({viewport:{width:1280,height:850},reducedMotion:'reduce'}), errors=[], failed=[];
 const path=n==='deeltjesstorm'?'/deeltjesstorm/':'/speelhal/'+n+'/';
 page.on('pageerror',e=>errors.push(String(e)));
 page.on('response',r=>{if(r.status()>=400)failed.push(new URL(r.url()).pathname)});
 await page.addInitScript(()=>{let seed=1709;Math.random=()=>{seed=(Math.imul(seed,1664525)+1013904223)|0;return (seed>>>0)/4294967296};});
 await page.route('http://game.test/**',route);
 try{
  await page.goto('http://game.test'+path,{timeout:10000});
  const data=await page.evaluate(()=>({title:document.title, buttons:[...document.querySelectorAll('button')].filter(e=>e.getClientRects().length).slice(0,30).map(e=>[e.id,e.textContent.trim().slice(0,60)])}));
  const modern=page.locator('[data-mooi-look="modern"]').first();
  if(await modern.count()){await modern.evaluate(b=>b.click());}
  if(n==='deeltjesstorm'){
   if(!await page.evaluate(()=>Boolean(window.__ds?.start)))throw Error('Missing start helper');
   await page.evaluate(()=>{__ds.retro=false;__ds.start(2);}); 
  }else{
   const first=page.locator('#start').first();
   if(await first.count()&&await first.isVisible())await first.evaluate(b=>b.click());
   else {
    const button=page.getByRole('button',{name:/^(SPEEL|START|RACEN|EROPAF|BEGIN|TIJDRIT)(\s|$)/i}).first();
    if(await button.isVisible())await button.evaluate(b=>b.click());
    else throw Error('Start not found '+JSON.stringify(data));
   }
  }
  if(n==='grafiekpiloot'){
    await page.keyboard.press('Enter');
    const prediction=page.locator('#voorspelJa');
    if(await prediction.isVisible())await prediction.evaluate(b=>b.click());
  }
  if(n==='zoutentetris'||n==='breukenbouwer'){
   await page.keyboard.press('Space'); await page.waitForTimeout(100);
   await page.keyboard.press('ArrowLeft'); await page.keyboard.press('Space');
   if(n==='zoutentetris'){
    for (let i=0;i<4;i++){ await page.waitForTimeout(200); for(let j=0;j<i+1;j++)await page.keyboard.press(i<2?'ArrowLeft':'ArrowRight');await page.keyboard.press('Space'); }
   }
  }
  if(setup[n]?.key) await page.keyboard.press(setup[n].key);
  if(n==='outlabrun') await page.keyboard.down('ArrowUp');
  if(n==='de-grote-race'){
    await page.waitForTimeout(6900);
    for(let i=0;i<5;i++){await page.keyboard.press('ArrowUp');await page.waitForTimeout(180);}
  }
  if(n==='brug-onder-vuur'){
    const b=await page.locator('#c').boundingBox();
    if(b) for(const [x,y,a,z] of [[400,320,480,320],[480,320,560,320]]){
      const xy=(u,v)=>[b.x+u*b.width/960,b.y+v*b.height/540];
      await page.mouse.move(...xy(x,y)); await page.mouse.down(); await page.mouse.move(...xy(a,z),{steps:5});await page.mouse.up();
    }
    const traffic=page.locator('#knopStart');
    if(await traffic.isVisible())await traffic.evaluate(b=>b.click());
  }
  if(n==='paraboolpunt'||n==='cirkelduik'||n==='korfkoorts'){
    await page.waitForTimeout(2750); await page.keyboard.down('x'); await page.waitForTimeout(540); await page.keyboard.up('x');
  }
  await page.waitForTimeout(n==='de-grote-race'?350:n==='paraboolpunt'?170:n==='cirkelduik'?190:n==='korfkoorts'?210:setup[n]?.wait??650);
  const c=page.locator('canvas#c, canvas#cv, canvas#spelbord, canvas#veld, canvas#baan').first();
  let canvas=await c.count()?c:page.locator('canvas:visible').first();
  const post=await page.evaluate(()=>({body:document.body.className, visible:[...document.querySelectorAll('button')].filter(e=>e.getClientRects().length).slice(0,12).map(e=>[e.id,e.textContent.trim().slice(0,45)])}));
  const dim=await canvas.evaluate(c=>[c.width,c.height]);
  if(Math.min(...dim)<60)throw Error('Canvas dimensions '+dim.join('x'));
  const png=await canvas.evaluate(c=>c.toDataURL('image/png'));
  await fs.writeFile(p.join(output,n+'.png'),Buffer.from(png.split(',')[1],'base64'));
  console.log(n,JSON.stringify({dim,post,errors,failed:[...new Set(failed)]}));
 }catch(e){console.error(n,String(e),JSON.stringify({errors,failed}));process.exitCode=1;}
 finally{await page.close();}
}
(async()=>{
 await fs.mkdir(output,{recursive:true});
 const b=await chromium.launch({executablePath:process.env.CHROMIUM||'/tmp/hal-chrome/chrome-headless-shell-linux64/chrome-headless-shell',args:['--no-sandbox']});
 try{
 for(let i=0;i<jobs.length;i+=4) await Promise.all(jobs.slice(i,i+4).map(n=>capture(b,n)));
 }finally{await b.close()}
})();
