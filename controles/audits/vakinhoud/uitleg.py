import sys,re,asyncio
from playwright.async_api import async_playwright
url=sys.argv[1]; W=int(sys.argv[2]) if len(sys.argv)>2 else 230; MAX=int(sys.argv[3]) if len(sys.argv)>3 else 45
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
        pg=await b.new_page(viewport={'width':1280,'height':900}); errs=[]
        pg.on('pageerror',lambda e:errs.append(str(e)[:100]))
        await pg.goto('http://localhost:8765/'+url,wait_until='load'); await pg.wait_for_timeout(900)
        tab=pg.locator('button:visible, [role=tab]:visible').filter(has_text=re.compile(r'^\s*Uitleg\s*$'))
        if await tab.count()==0: print('GEEN UITLEG-KNOP'); await b.close(); return
        await tab.first.click(); await pg.wait_for_timeout(600)
        seen=[]
        async def snap():
            t=await pg.evaluate('''()=>{const els=[...document.querySelectorAll('h1,h2,h3,h4,p,li,.stap,.walk,[class*=uitleg] *')].filter(e=>e.offsetParent&&e.children.length<4&&e.innerText&&e.innerText.trim().length>25&&!e.closest('details:not([open])')&&!e.closest('footer'));return [...new Set(els.map(e=>e.innerText.replace(/\\s+/g,' ').trim()))]}''')
            new=[x for x in t if x not in seen and not any(x in y for y in seen) and len(re.findall(r'[A-Za-zéëï]{4,}',x))>=6 and not x.startswith('⏸') and not any(y in x for y in seen if len(y)>40)]
            seen.extend(new); return new
        n=0
        for x in await snap(): n+=1; print(f'[{n}] {x[:W]}')
        for i in range(MAX):
            nx=pg.locator('button:visible').filter(has_text=re.compile(r'Volgende|Verder|→'))
            if await nx.count()==0: break
            try:
                if await nx.last.is_disabled(): break
                await nx.last.click(timeout=1500)
            except Exception as e: break
            await pg.wait_for_timeout(350)
            new=await snap()
            if not new and i>3: 
                # twee keer niets nieuws: stop
                new2=await snap()
                if not new2: break
            for x in new: n+=1; print(f'[{n}] {x[:W]}')
        if errs: print('SCRIPTFOUTEN:',errs[:3])
        await b.close()
asyncio.run(main())
