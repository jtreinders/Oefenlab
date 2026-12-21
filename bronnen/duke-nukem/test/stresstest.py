import os, sys  # Gebruik: python3 test/stresstest.py [pad-naar-html]  (playwright + Chrome nodig; CHROME=pad naar browser)
import asyncio
from playwright.async_api import async_playwright
PAD=os.path.abspath(sys.argv[1] if len(sys.argv)>1 else os.path.join(os.path.dirname(__file__),'..','..','..','site','speelhal','duke-nukem','index.html'))
JS='''(lvl)=>{
 const D=DN1,G=D.G; G.infoQueue.length=0; G.hintsOn=false; G.hero.resetAll(); G.inGame=true;
 D.startLevel(lvl); const errs=[]; let ticks=0, deaths=0; const keys=['left','right','up','jump','fire','down'];
 G.hero.firepower=4; G.hero.inv.add('boot'); G.hero.inv.add('clamp');
 for(let i=0;i<4000;i++){
   G.infoQueue.length=0; G.after=null;
   if(i%7==0){for(const k of keys)D.input[k]=false; const k=keys[Math.floor(Math.random()*keys.length)]; D.input[k]=true;
     if(k=='jump')G.hero.jump(G); if(k=='fire')D.fireShot(); if(k=='up')D.interactStart(); }
   if(i%7==3) D.interactEnd();
   try{ D.tick(); if(i%10==0) D.render(); }catch(e){errs.push(e.message+' @'+(e.stack||'').split('\\n')[1]); if(errs.length>3)break;}
   if(G.deathTimer===0||G.hero.dead&&G.deathTimer<0){deaths++; D.restartLevel(); G.hero.firepower=4;}
   if(G.levelIndex!==lvl){D.startLevel(lvl);}
   ticks++;
 }
 return {lvl,ticks,deaths,actors:G.level.actors.length,errs};
}'''
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path=os.environ.get('CHROME','/usr/bin/google-chrome'))
        pg=await b.new_page()
        errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto('file://'+PAD); await pg.wait_for_timeout(500)
        for l in range(19):
            print(await pg.evaluate(JS,l))
        print('pageerrors',errs[:5])
        await b.close()
asyncio.run(main())
