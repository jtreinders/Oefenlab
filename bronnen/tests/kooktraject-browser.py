"""Controleer behoud van soorten/aantallen en eindige posities in het echte model."""
from playwright.sync_api import sync_playwright
import shutil
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=shutil.which('chromium'),args=['--use-angle=swiftshader','--enable-unsafe-swiftshader'])
 page=b.new_page();errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 page.goto('http://127.0.0.1:8765/scheikunde/stoffenlab.html')
 result=page.evaluate('''async() => {
  const ui=document.createElement('div');document.body.append(ui);
  const results=[];
  for(const stof of ['water','alcohol','stof C'])for(const pure of [true,false]){
   fSt={s:stof,pure};labFase(ui);
   for(let i=0;i<300&&!document.querySelector('#view canvas')?._olBox;i++)
    await new Promise(resolve=>requestAnimationFrame(resolve));
   const box=document.querySelector('#view canvas')._olBox;
   const counts=()=>box.parts.reduce((n,p)=>(n[p.sp]=(n[p.sp]||0)+1,n),{});
   const before=counts();
   if(Object.keys(before).length!==(pure?1:2))throw Error('Verkeerde deeltjessoorten');
   if(pure&&stof==='water'&&Object.keys(before)[0]!=='water')throw Error('Water bevat andere soort');
   for(const [phase,fraction] of [['vast',0],['smelt',.5],['vloeibaar',0],['kook',.5],['gas',0]]){
    box.setPhase(phase,fraction);box.step();
    if(JSON.stringify(counts())!==JSON.stringify(before))throw Error('Soort of aantal verandert bij faseovergang');
    if(box.parts.some(p=>!Number.isFinite(p.x)||!Number.isFinite(p.y)))throw Error('Ongeldige deeltjespositie');
   }
   results.push({stof,pure,counts:before});box.running=false;
  }
  return results;
 }''')
 assert len(result)==6
 assert not errors,errors
 print('PASS 6 samenstellingen × 5 fasen: correcte soorten, aantallen behouden, eindige posities; zuiver water alleen water')
 b.close()
