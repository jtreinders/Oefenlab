"""Chromium, zelfde lokale server als routes.py."""
import os
from playwright.sync_api import sync_playwright, expect

with sync_playwright() as pw:
    b = pw.chromium.launch(executable_path=os.getenv('CHROMIUM','/usr/bin/chromium'))
    for breedte in (390,1280):
        p = b.new_page(viewport=dict(width=breedte,height=860))
        p.set_default_timeout(12000)
        for niveau in ('hbo','vmbo-kgt','vmbo-gt','vmbo-bk','havo','mbo-23','mbo-4'):
            p.goto('http://127.0.0.1:3000/')
            p.click('a.tool-card[href="toetslab/toetslab.html"]')
            p.locator(f'#fniv [data-v="{niveau}"]').press('Enter')
            if niveau=='vmbo-kgt':
                expect(p.locator('[data-open="vermogenselektronica"]')).to_have_count(0)
                expect(p.locator('[data-open="gereedschap"]')).to_have_count(1)
                assert p.evaluate("JSON.parse(localStorage['toetslab-pref-autotechniek']).niv==='hbo'")
            p.click('[data-open="autotechniek"]')
            code = 'vmbo-bk' if niveau=='vmbo-kgt' else niveau
            expect(p.locator('#tniv [aria-pressed=true]')).to_have_attribute('data-v',code)
            p.click('#go')
            assert p.evaluate('n=>CUR.qs.length>0 && CUR.qs.every(q=>q.niv.includes(n))',code)
            print(breedte,niveau,code,flush=True)
        p.close()
    b.close()
