import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path="/usr/bin/google-chrome")
        pg = await b.new_page(viewport={'width': 520, 'height': 680})
        errs=[]; pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto('http://localhost:8765/speelhal/sterrenzwerm/index.html?auto&spelers=2'); await pg.wait_for_timeout(800)
        wissels=0; vorige=0; t=0
        while t<1500:
            r = await pg.evaluate("""(()=>{SZ.stap(1); const G=SZ.G; if(!G) return null; return [SZ.modus,G.cur,G.spelers.map(s=>[s.score,s.levens,s.ronde,s.uit]), G.ronde.nr, G.ronde.uitdaging]})()""")
            t+=1
            if r is None or r[0]=='einde': print('einde op', t, r); break
            if r[1]!=vorige: wissels+=1; vorige=r[1]; print(t,'wissel ->', r)
            if t==3 or t%150==0: print(t, r)
        await pg.screenshot(path='e_1.png')
        await pg.evaluate("SZ.stap(3)"); await pg.keyboard.press('Enter'); await pg.wait_for_timeout(300)
        vis = await pg.evaluate("!document.getElementById('naam').hidden")
        print('naamscherm', vis)
        if vis:
            await pg.fill('#naamInvoer','jt'); await pg.click('#naamOk'); await pg.wait_for_timeout(200)
            if await pg.evaluate("!document.getElementById('naam').hidden"):
                await pg.fill('#naamInvoer','renske'); await pg.click('#naamOk'); await pg.wait_for_timeout(200)
        await pg.screenshot(path='e_2.png')
        print('top', await pg.evaluate("localStorage.getItem('sterrenzwerm-v1')"), 'wissels', wissels, errs)
        await b.close()
asyncio.run(main())
