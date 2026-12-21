import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path="/usr/bin/google-chrome")
        pg = await b.new_page(viewport={'width': 520, 'height': 680})
        errs=[]; pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto('http://localhost:8765/speelhal/sterrenzwerm/index.html?ronde=2'); await pg.wait_for_timeout(500)
        await pg.evaluate("SZ.start(1); SZ.G.speler.onkw=999")
        got=False
        for i in range(1500):
            st = await pg.evaluate("""(()=>{const G=SZ.G; G.vkogels=[]; const s=G.vijanden.find(e=>e.staat==='straal');
               if(s){G.speler.x=s.x; G.speler.onkw=0;} else if(G.speler.staat==='leeft') G.speler.onkw=999;
               SZ.stap(0.1); return [G.speler.staat, G.gevangenen.length, s?Math.round(s.straalT*10)/10:null]})()""")
            if st[1]>0: print('gevangen na', i/10,'s', st); got=True; break
        await pg.screenshot(path='c_0.png')
        await pg.evaluate("SZ.stap(2)"); await pg.screenshot(path='c_1.png')
        print('na vangst', await pg.evaluate("(()=>{const G=SZ.G;return [G.speler.staat,G.spelers[0].levens,G.spelers[0].gevangenSlot,G.gevangenen.map(g=>g.staat),G.bericht&&G.bericht.tekst]})()"))
        shot=False
        for i in range(3000):
            st = await pg.evaluate("""(()=>{const G=SZ.G; G.vkogels=[]; if(G.speler.staat==='leeft') G.speler.onkw=999;
              const b=G.vijanden.find(e=>e.gevangen); if(!b) return '-';
              if(b.staat==='duik' && b.y>200 && G.speler.staat==='leeft' && !G.kogels.length){ b.hp=1; G.kogels.push({x:b.x,y:b.y,vx:0,vy:0}); SZ.stap(0.009); return 'schiet'; }
              SZ.stap(0.05); return b.staat})()""")
            if st=='schiet': shot=True; break
            if st=='-': break
        print('geschoten', shot, i)
        await pg.screenshot(path='c_2.png')
        await pg.evaluate("SZ.stap(1.2)"); await pg.screenshot(path='c_3.png')
        await pg.evaluate("SZ.stap(2.0)"); await pg.screenshot(path='c_4.png')
        print('na bevrijding', await pg.evaluate("(()=>{const G=SZ.G;return [G.speler.staat,G.speler.dubbel,G.gevangenen.map(g=>g.staat),G.spelers[0].gevangenSlot]})()"), errs)
        await b.close()
asyncio.run(main())
