const {chromium,webkit}=require('playwright');
const {pathToFileURL}=require('url');
const assert=require('node:assert/strict');
const path=require('path');
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{
 const options={executablePath:process.env.CHROME_BIN||'/tmp/ant2-browser/chrome-headless-shell-linux64/chrome-headless-shell',args:['--no-sandbox']};
 const b=await chromium.launch(options);
 try{
 for(const [w,h,touch] of [[1280,920,false],[390,844,true]]){
  const p=await b.newPage({viewport:{width:w,height:h},isMobile:touch,hasTouch:touch});
  const err=[];p.on('pageerror',e=>err.push(e.message));p.on('requestfailed',q=>err.push(q.url()+': '+q.failure()?.errorText));
  const file='site/biologie/simmier/index.html';
  await p.goto(pathToFileURL(path.resolve(file)).href);
  await p.locator('input[value=expeditie]').check();
  await p.getByRole('button',{name:'Makkelijk',exact:true}).click();
  await p.waitForFunction(()=>ML.S.gebied===0&&ML.S.t>1);
  assert.equal(await p.locator('#route').isVisible(),true);
  const x=await p.evaluate(()=>ML.geel().x); 
  if(touch){
    const button=p.getByRole('button',{name:'Rechts',exact:true});await button.scrollIntoViewIfNeeded();
    const r=await button.boundingBox(),s=await p.context().newCDPSession(p);
    await s.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:r.x+r.width/2,y:r.y+r.height/2}]});
    await sleep(420);await s.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
  }else{await p.keyboard.down('ArrowRight');await sleep(420);await p.keyboard.up('ArrowRight');}
  assert.ok(await p.evaluate(()=>ML.geel().x)>x,'player actually moves');
  const held=await p.evaluate(()=>ML.S.t);await p.getByRole('button',{name:'Pauze (P)',exact:true}).click();await sleep(180);assert.ok((await p.evaluate(()=>ML.S.t))-held<5);
  await p.getByRole('button',{name:'Verder (P)',exact:true}).click();
  await p.evaluate(()=>{const g=ML.geel();const k=ML.S.kol[0];g.x=k.ingang.x;g.y=k.ingang.y;});
  await p.getByRole('button',{name:/Nest in \/ uit/}).click();await p.waitForFunction(()=>ML.geel().loc==='n'&&MLUI.view==='zwart');
  const old=await p.evaluate(()=>ML.S.kol[0].nest.cellen);
  await p.evaluate(()=>{ML.invoer.dy=1;for(let i=0;i<20;i++)ML.stapSpel();ML.invoer.dy=0;ML.invoer.dx=1;for(let i=0;i<170;i++)ML.stapSpel();ML.invoer.dx=0;ML.invoer.dy=0;});
  assert.ok((await p.evaluate(()=>ML.S.kol[0].nest.cellen))>old);
  if(!touch)await p.screenshot({path:'/tmp/mierenlab-nest-test.png'});
  await p.evaluate(()=>{const n=ML.S.kol[0].nest,g=ML.geel();g.x=n.ix+.5;g.y=.5;});
  await p.getByRole('button',{name:/Nest in \/ uit/}).click();await p.waitForFunction(()=>ML.geel().loc==='o'&&MLUI.view==='tuin');
  // Prepare deterministic food next to the nest; picking up and delivery are real UI actions.
  for(let k=0;k<2;k++){
   await p.evaluate(()=>{const a=ML.geel(); const p=ML.S.kol[0].ingang;a.x=p.x+1;a.y=p.y;ML.S.opp.voer[(a.y|0)*ML.SW+(a.x|0)]+=3;});
   await p.getByRole('button',{name:/Pak \/ leg neer/}).click();assert.equal(await p.evaluate(()=>ML.geel().draagt),1);
   await p.getByRole('button',{name:/Pak \/ leg neer/}).click();assert.equal(await p.evaluate(()=>ML.geel().draagt),0);
  }
  assert.ok(await p.evaluate(()=>ML.S.kol[0].stat.voerIn>=2));
  if(!touch){await p.locator('#veld').scrollIntoViewIfNeeded();await p.screenshot({path:'/tmp/mierenlab-tuin-test.png'});}
  for(let id=1;id<=3;id++){
   if(id!==1)await p.evaluate(()=>{ML.S.kol[0].stat.voerIn=2;});
   await p.getByRole('button',{name:'Loop naar volgende doorgang',exact:true}).click();
   await p.evaluate(()=>{for(let i=0;i<420;i++)ML.stapSpel();});
   const doorknop=p.locator('#bDoorgang');
   await doorknop.waitFor({state:'visible',timeout:3300});
   await doorknop.click();await p.waitForFunction(i=>ML.S.gebied===i,id);
   assert.equal(await p.evaluate(()=>ML.S.opp.kuilen.length),0,'no antlion pits indoors');
   assert.equal(await p.evaluate(()=>ML.geel().loc),'o');
  }
  if(!touch){await p.locator('#veld').scrollIntoViewIfNeeded();await p.screenshot({path:'/tmp/mierenlab-keuken-test.png'});}
  await p.getByRole('button',{name:'Opslaan',exact:true}).click();await p.reload();
  await p.getByRole('button',{name:'Opgeslagen spel laden',exact:true}).click();await p.waitForFunction(()=>ML.S.gebied===3);
  await p.getByRole('button',{name:'Loop naar vorige doorgang',exact:true}).click();
  await p.evaluate(()=>{for(let i=0;i<140;i++)ML.stapSpel();});
  await p.locator('#bDoorgang').click();await p.waitForFunction(()=>ML.S.gebied===2);
  assert.ok(await p.evaluate(()=>ML.S.kol[0].stat.voerIn>=2),'return restored area progress');
  await p.getByRole('button',{name:'Loop naar volgende doorgang',exact:true}).click();
  await p.evaluate(()=>{for(let i=0;i<420;i++)ML.stapSpel();});
  await p.locator('#bDoorgang').click();await p.waitForFunction(()=>ML.S.gebied===3);
  await p.evaluate(()=>{const g=ML.geel(),r=ML.S.kol[1];r.koningin.hp=.5;g.loc='n';g.nest=1;g.x=r.nest.kx+.5;g.y=r.nest.ky+.5;ML.stapSpel();});
  await p.getByRole('dialog').getByRole('heading',{name:'Gewonnen!'}).waitFor();
  await p.getByRole('button',{name:'Nieuw spel',exact:true}).click();await p.locator('input[value=kort]').check();
  await p.getByRole('button',{name:'Makkelijk',exact:true}).click();await p.waitForFunction(()=>ML.S.gebied===null);assert.equal(await p.locator('#route').isVisible(),false);
  assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth),w);
  assert.deepEqual(err,[]);
  console.log(w+' px: bewegen, graven, echt voedsel afleveren, drie doorgangen, terugreis, opslaan/herladen, winst, kort spel');await p.close();
 }
 }finally{await b.close();}
})().catch(err=>{console.error(err);process.exit(1)});
