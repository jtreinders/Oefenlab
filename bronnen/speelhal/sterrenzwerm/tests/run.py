import asyncio, sys
from playwright.async_api import async_playwright
URL = sys.argv[1]; OUT = sys.argv[2]; shots = sys.argv[3].split(',')
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path="/usr/bin/google-chrome", args=['--autoplay-policy=no-user-gesture-required'])
        pg = await b.new_page(viewport={'width': 520, 'height': 680})
        errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)))
        pg.on('console', lambda m: errs.append('console:'+m.text) if m.type=='error' else None)
        await pg.goto(URL); await pg.wait_for_timeout(800)
        t=0
        for s in shots:
            sec=float(s)
            await pg.evaluate(f"SZ.stap({sec-t})"); t=sec
            info = await pg.evaluate("""(()=>{const G=SZ.G; if(!G) return SZ.modus; const p=G.spelers[G.cur];
              return {modus:SZ.modus, ronde:G.ronde&&G.ronde.nr, fase:G.ronde&&G.ronde.fase, vij:G.vijanden.length, spawn:G.ronde&&G.ronde.spawn.length,
               score:G.spelers.map(s=>s.score), levens:G.spelers.map(s=>s.levens), cur:G.cur, sp:G.speler&&G.speler.staat, dub:G.speler&&G.speler.dubbel,
               gev:G.gevangenen.length, staten:[...new Set(G.vijanden.map(e=>e.staat))]}})()""")
            print(s, info)
            await pg.screenshot(path=f'{OUT}_{s}.png')
        print('ERR', errs[:10])
        await b.close()
asyncio.run(main())
