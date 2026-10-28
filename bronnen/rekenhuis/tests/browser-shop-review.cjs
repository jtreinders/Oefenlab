// Aanvullende visuele/semantische controle; geen nieuwe spelregels.
const {chromium,webkit}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'../../..'),base=process.env.REKENHUIS_BASE||'http://127.0.0.1:8000';
const out=process.env.SHOP_OUTPUT||path.join(root,'overdracht/reken-bouw-6a-5c/implementatie/beelden');
(async()=>{
 const engine=process.env.SHOP_WEBKIT?webkit:chromium,b=await engine.launch(engine===chromium?{executablePath:'/usr/bin/chromium'}:{});
 const {newGame,exportGame}=await import(path.join(root,'site/wiskunde/rekenhuis/storage.mjs'));
 try{
  fs.mkdirSync(out,{recursive:true});
  for(const width of [390,1280]){
   const c=await b.newContext({viewport:{width,height:950},hasTouch:width<760}),p=await c.newPage(),errors=[];p.on('pageerror',e=>errors.push(e.message));
   await p.goto(base+'/wiskunde/rekenhuis/index.html#winkel');await p.waitForFunction(()=>document.querySelector('#shop .product')&&document.querySelector('main').getAttribute('aria-busy')!=='true');
   await p.screenshot({path:path.join(out,engine.name()+'-'+width+'-overzicht.png')});
   await p.evaluate(width=>{const target=document.querySelector(width<760?'#shop-panel':'.main-header');window.scrollTo(0,target.getBoundingClientRect().top+scrollY-(width<760?160:10));},width);
   await p.screenshot({path:path.join(out,engine.name()+'-'+width+'-assortiment.png')});
   await p.locator('[data-product=plant]').scrollIntoViewIfNeeded();await p.getByRole('button',{name:'Plant bekijken',exact:true}).click();
   await p.locator('#item-preview').scrollIntoViewIfNeeded();await p.screenshot({path:path.join(out,engine.name()+'-'+width+'-detail.png')});
   fs.writeFileSync(path.join(out,engine.name()+'-'+width+'-product-toegankelijk.txt'),await p.locator('[data-product=plant]').ariaSnapshot());
   await p.getByRole('button',{name:'Details sluiten',exact:true}).click();
   const before=await p.evaluate(()=>localStorage.getItem('rekenhuis_v1'));await p.locator('.spel-nav [data-bestemming=album]').click();await p.locator('#album-overview h2').waitFor();assert.match(p.url(),/album.html$/);assert.equal(await p.evaluate(()=>localStorage.getItem('rekenhuis_v1')),before);
   await c.close();assert.deepEqual(errors,[]);
  }
  // Een ontbrekend productbeeld laat naam, prijs en koopbediening intact.
  {const c=await b.newContext({viewport:{width:390,height:950}});await c.route('**/assets/**/*.svg',r=>r.abort());const p=await c.newPage();await p.goto(base+'/wiskunde/rekenhuis/index.html#winkel');await p.locator('[data-product=plant]').waitFor();assert.equal(await p.locator('[data-product=plant] .shop-price').innerText(),'4 munten');await p.getByRole('button',{name:'Koop Plant',exact:true}).click();await p.locator('#feedback').filter({hasText:/Plant gekocht/}).waitFor();assert.equal(await p.locator('#coins').innerText(),'21');await c.close();}
  // Bij exact saldo wordt Koop uitgeschakeld; focus blijft op hetzelfde product.
  {const fixture=newGame();fixture.coins=4;fixture.spentCoins=21;const c=await b.newContext();await c.addInitScript(raw=>{if(!localStorage.getItem('rekenhuis_v1'))localStorage.setItem('rekenhuis_v1',raw);},exportGame(fixture));const p=await c.newPage();await p.goto(base+'/wiskunde/rekenhuis/index.html#winkel');const buy=p.getByRole('button',{name:'Koop Plant',exact:true});await buy.focus();await p.keyboard.press('Enter');await p.locator('#feedback').filter({hasText:/Plant gekocht/}).waitFor();assert(await buy.isDisabled());assert.equal(await p.getByRole('button',{name:'Plant bekijken',exact:true}).evaluate(e=>e===document.activeElement),true);await c.close();}
  function lum(hex){const rgb=hex.match(/\w\w/g).map(v=>parseInt(v,16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4);return rgb[0]*.2126+rgb[1]*.7152+rgb[2]*.0722;}
  const contrasts=[];for(const [text,bg,min]of [['ffffff','80501d',4.5],['583715','fffefa',4.5],['583715','f2e5cf',4.5],['215330','edf3e7',4.5],['654d31','f1e9db',4.5],['80501d','f2e5cf',3]]){const a=lum(text),z=lum(bg),ratio=(Math.max(a,z)+.05)/(Math.min(a,z)+.05);assert(ratio>=min);contrasts.push({text,bg,ratio:Math.round(ratio*100)/100,min});}
  fs.writeFileSync(path.join(out,'contrast.json'),JSON.stringify(contrasts,null,2)+'\n');
  console.log(engine.name(),'desktop/mobiel overzicht+details, toegankelijke productnamen, album/saldo zonder route-mutatie, beeldfout, focus bij exact saldo en contrast OK');
 }finally{await b.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
