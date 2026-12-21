import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome')
        pg=await b.new_page(viewport={'width':1366,'height':800}); errs=[]
        pg.on('pageerror',lambda e:errs.append(str(e))); pg.on('console',lambda m: m.type=='error' and errs.append(m.text))
        await pg.goto('file://'+__import__('os').path.abspath(__import__('sys').argv[1] if len(__import__('sys').argv)>1 else 'site/biologie/simmier/index.html')+''); await pg.wait_for_timeout(500)
        await pg.screenshot(path='s0.png')
        await pg.locator('input[value=kort]').check()
        await pg.click('[data-niveau="1"]'); await pg.wait_for_timeout(300)
        # snel vooruit 4 minuten
        await pg.evaluate("()=>{for(let i=0;i<4800;i++)ML.stapSpel()}")
        await pg.click('#bGeur'); await pg.wait_for_timeout(400)
        await pg.screenshot(path='s1.png')
        await pg.click('[data-view="zwart"]'); await pg.wait_for_timeout(300)
        await pg.screenshot(path='s2.png')
        await pg.keyboard.press('KeyR'); await pg.keyboard.down('ArrowRight'); await pg.wait_for_timeout(1500); await pg.keyboard.up('ArrowRight')
        await pg.click('#bVolg'); await pg.wait_for_timeout(300); await pg.screenshot(path='s3.png')
        print('errs',errs)
        await b.close()
asyncio.run(main())
