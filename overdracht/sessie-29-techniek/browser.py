from playwright.sync_api import sync_playwright
import shutil
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=shutil.which("chromium"),args=["--no-sandbox"])
    for width in [390,1280]:
        p=browser.new_page(viewport={"width":width,"height":850})
        p.set_default_timeout(3500)
        errors=[]
        p.on("pageerror",lambda e: errors.append(str(e)))
        p.on("response",lambda r: errors.append(r.url) if r.status>=400 else None)
        p.goto("http://localhost:8000/techniek/bouwtechnieklab/")
        for name in "afdracht as gat staaf kolom dijk montage".split():
            print(width,name,errors,flush=True)
            p.click('#tab-vrij')
            p.select_option('#module',name)
            p.locator('#constructie').screenshot(path=f'/tmp/{name}{width}.png')
            assert p.evaluate('document.documentElement.scrollWidth<=innerWidth')
            p.click('[data-actie=belast]')
            p.locator('#constructie').scroll_into_view_if_needed()
            p.wait_for_timeout(175)
            a=p.inner_html('#constructie')
            p.wait_for_timeout(250)
            assert a!=p.inner_html('#constructie'), name
            p.click('#pauze')
            a=p.inner_html("#constructie")
            p.wait_for_timeout(120)
            assert a==p.inner_html("#constructie")
            p.click("#pauze")
            p.wait_for_timeout(200)
            assert a!=p.inner_html("#constructie")
            p.click('#tab-uitleg')
            for i in range(6):
                p.click(f'button[data-stap="{i}"] >> nth=0')
                assert 'NaN' not in p.inner_html('#constructie')
                p.locator('.uh-knop').first.click()
                assert p.locator('[data-uh-anim] svg').count()
            p.click('#tab-oefen')
            p.click('[data-actie=start]')
            for i in range(6):
                p.check('[name=antwoord][value="0"]')
                p.click('#oefen-form [type=submit]')
                if not p.is_visible('[data-actie=volgende]'):
                    p.check('[name=antwoord][value="1"]')
                    p.click('#oefen-form [type=submit]')
                assert p.is_visible('[data-actie=volgende]')
                p.click('[data-actie=volgende]')
        assert not errors,errors
        p.close()
