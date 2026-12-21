const{chromium}=require('playwright');const{pathToFileURL}=require('url');const path=require('path');const assert=require('node:assert/strict');
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME_BIN||'/tmp/ant2-browser/chrome-headless-shell-linux64/chrome-headless-shell',args:['--no-sandbox']});
 try{
 for(const [w,h,touch] of [[1280,920,false],[390,844,true]]){
  const p=await b.newPage({viewport:{width:w,height:h},isMobile:touch,hasTouch:touch});
  const err=[];p.on('pageerror',e=>err.push(e.message));p.on('requestfailed',q=>err.push(q.url()+': '+q.failure()?.errorText));
  const file='site/biologie/simmier/index.html';
  await p.goto(pathToFileURL(path.resolve(file)).href);
  await p.locator('input[value=volledig]').check();
  await p.getByRole('button',{name:'Makkelijk',exact:true}).click();
  p.setDefaultTimeout(7500);
  const map=p.locator('#wereldKaart');await map.waitFor();
  await map.getByRole('button',{name:'Plat raster',exact:true}).click();
  assert.equal(await map.locator('[data-vak]').count(),192);
  assert.equal(await p.evaluate(()=>MLUI.wereld.actief),191);
  const target=map.locator('[data-vak="190"]');await target.click();assert.equal(await map.getByRole('button',{name:'Speel dit vak'}).isDisabled(),true);
  await map.locator('[data-vak="191"]').click();await map.getByRole('button',{name:'Start kweek (40%)'}).click();
  await p.evaluate(()=>{const k=ML.S.kol[0];k.voer=70;k.broed=Array.from({length:6},()=>({fase:2,t:161}));ML.stapSpel();});
  await map.getByRole('button',{name:'Start paringsvlucht'}).click();
  await p.evaluate(()=>{for(let i=0;i<10;i++)MLUI.wereldStap();});
  assert.ok(await p.evaluate(()=>MLUI.wereld.vakken[191].koninginnen)>0);
  await target.click();await map.getByRole('button',{name:'Stuur koningin'}).click();
  assert.equal(await map.getByRole('button',{name:'Speel dit vak'}).isDisabled(),true);
  await p.evaluate(()=>{for(let i=0;i<8;i++)MLUI.wereldStap();});
  const before=await p.evaluate(()=>MLUI.wereld.vakken[191].zwart);
  if(!touch)await target.dblclick();else await map.getByRole('button',{name:'Speel dit vak'}).click();
  await p.waitForFunction(()=>MLUI.wereld.actief===190);
  await p.evaluate(()=>{for(let i=0;i<20;i++)MLUI.wereldStap();});
  assert.ok(await p.evaluate(()=>MLUI.wereld.vakken[191].zwart)>before);
  await p.getByRole('button',{name:'Wereldkaart',exact:true}).click();
  if(!touch)await p.screenshot({path:'/tmp/mieren-wereld-live-preview.png'});
  await map.getByRole('button',{name:'Sluit kaart'}).click();
  await p.getByRole('button',{name:'Opslaan',exact:true}).click();
  await p.waitForFunction(()=>{const s=localStorage.getItem('mierenlab-volledig-v1');return s&&s.startsWith('gz:');});
  await p.waitForTimeout(140);await p.reload();
  await p.getByRole('button',{name:'Volledig spel laden'}).click();await p.waitForFunction(()=>MLUI.wereld?.actief===190);
  await p.getByRole('button',{name:'Menu',exact:true}).click();await p.locator('input[value=god]').check();
  await p.getByRole('button',{name:'Makkelijk',exact:true}).click();await p.waitForFunction(()=>ML.S.sandbox&&!MLUI.wereld);
  const paneel=p.locator('#werkbank');await paneel.waitFor();
  await paneel.getByRole('button',{name:'Voedsel',exact:true}).click();
  const cv=p.locator('#veld');await cv.scrollIntoViewIfNeeded();
  const bounds=await cv.boundingBox();await cv.click({position:{x:bounds.width*.58,y:bounds.height*.50}});
  await p.waitForFunction(()=>ML.S.werkbankEffect?.soort==='voer');
  await paneel.getByRole('button',{name:'Insecticide (spel)',exact:true}).click();await cv.click({position:{x:bounds.width*.72,y:bounds.height*.58}});
  await p.waitForFunction(()=>ML.S.werkbankEffect?.soort==='insecticide');
  await paneel.getByRole('button',{name:'Zware regen',exact:true}).click();
  await p.evaluate(()=>{for(let i=0;i<55;i++)ML.stapSpel();});
  assert.ok(await p.evaluate(()=>ML.S.kol.some(k=>k.nest.waterDiepte>0)));
  await p.getByRole('button',{name:'Zwart nest',exact:true}).click();
  if(!touch)await p.screenshot({path:'/tmp/mieren-water-live-preview.png'});
  await p.getByRole('button',{name:'Boven',exact:true}).click();
  await p.evaluate(()=>{const g=ML.geel(); const ing=ML.S.kol[0].ingang;g.x=ing.x+1.5;g.y=ing.y;g.loc='o';g.nest=0;g.autoNestWacht=false;ML.invoer.doel={loc:'o',x:ing.x,y:ing.y};for(let i=0;i<18;i++)ML.stapSpel();});
  await p.waitForFunction(()=>ML.geel().loc==='n'&&MLUI.view==='zwart');
  await p.evaluate(()=>{const a=ML.geel(),ing=ML.S.kol[1].ingang;ML.S.mieren=[a];a.vecht=0;a.loc='o';a.nest=0;a.x=ing.x-1.6;a.y=ing.y;a.autoNestWacht=false;ML.invoer.doel={loc:'o',x:ing.x,y:ing.y};for(let i=0;i<15;i++)ML.stapSpel();});
  await p.waitForFunction(()=>ML.geel().loc==='n'&&MLUI.view==='rood');
  await p.evaluate(()=>{const a=ML.geel();a.loc='o';a.nest=0;a.x=21.5;a.y=30.5;a.hp=3;ML.S.opp.rots[30*ML.SW+21]=0;ML.S.opp.voer[30*ML.SW+21]=8;ML.eetDrempel(50);ML.stapSpel();});
  assert.ok(await p.evaluate(()=>ML.geel().hp)>3);
  await p.waitForFunction(()=>document.querySelector('#eetDrempel').value==='50');
  await p.evaluate(()=>{const a=ML.geel();a.hp=a.max;a.loc='o';a.x=21.5;a.y=31.5;ML.invoer.doel=null;ML.S.duel=null;ML.S.regen=0;ML.S.volgendeGebeurtenis=1e7;const q={...a,id:9999,c:1,kaste:'w',hp:6,max:10,x:a.x+.48,vecht:0};ML.S.mieren=[a,q];for(let i=0;i<6;i++)ML.stapSpel();});
  await p.locator('#duel').waitFor();
  assert.equal(await p.evaluate(()=>ML.S.duel.klap),'geel');
  assert.equal(await p.evaluate(()=>ML.S.duel.gHp),14);
  if(!touch)await p.screenshot({path:'/tmp/mieren-duel-live-preview.png'});
  for(let i=0;i<50;i++)await p.evaluate(()=>ML.stapSpel());
  assert.equal(await p.evaluate(()=>ML.geel().hp>0),true);
  // Switch to a visibly different living black soldier through the canvas, then verify no carried click target.
  await p.getByRole('button',{name:'Boven',exact:true}).click();
  await p.evaluate(()=>{const a=ML.geel();a.x=24.5;a.y=28.5;a.loc='o';ML.invoer.doel=null;const b={...a,id:8800,c:0,kaste:'s',loc:'o',x:a.x+3,y:a.y+.2,vecht:0,hp:28,max:28};
    ML.S.mieren=ML.S.mieren.filter(m=>m.id===a.id);ML.S.mieren.push(b);});
  await p.getByRole('button',{name:'Volg geel',exact:true}).click();
  await cv.scrollIntoViewIfNeeded();await p.waitForTimeout(70);
  const axy=await cv.boundingBox();
  const pt=await p.evaluate(()=>{const {cx,cy,zoom,schermW,schermH}=MLUI.camera;const a=ML.S.mieren.find(a=>a.id===8800);return {x:schermW/2+(a.x*3072/ML.SW-cx)*zoom,y:schermH/2+(a.y*1536/ML.SH-cy)*zoom};});
  if(touch){await p.touchscreen.tap(axy.x+pt.x,axy.y+pt.y);await p.touchscreen.tap(axy.x+pt.x,axy.y+pt.y);}
  else await cv.dblclick({position:pt});
  await p.waitForFunction(()=>ML.geel()?.id===8800&&ML.invoer.doel===null);
  const speed=[];
  for(const name of ['0,1×','0,5×','1×']){
    await p.getByRole('button',{name,exact:true}).click();
    const st=await p.evaluate(()=>ML.S.t);await p.waitForTimeout(780);speed.push((await p.evaluate(()=>ML.S.t))-st);
  }
  assert.ok(speed[0]<speed[1]&&speed[1]<speed[2],speed.join(','));
  const mini=p.getByRole('button',{name:'Eenvoudig kaartje',exact:true});await mini.click();assert.equal(await mini.getAttribute('aria-pressed'),'true');
  await p.waitForFunction(()=>{const a=document.querySelector('#mini');const d=a.getContext('2d').getImageData(0,0,a.width,a.height).data;
    for(let i=0;i<d.length;i+=4)if(d[i]>70&&d[i+1]>155&&d[i+2]>170&&d[i+2]>d[i+1]+10)return true;return false;});
  await mini.click();assert.equal(await mini.getAttribute('aria-pressed'),'false');
  assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth),w);
  assert.deepEqual(err,[]);
  console.log(w+' px: wereld, broed, vlucht, achtergrond, opslaan, godmodus, regen, beide auto-nesten, eten, duel, mierwissel, snelheden en eenvoudige minikaart');
  await p.close();
 }
 }finally{await b.close();}
})().catch(err=>{console.error(err);process.exit(1)});
