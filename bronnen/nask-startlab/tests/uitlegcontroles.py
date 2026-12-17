"""Voortgang van Starten met NaSk: een goede ronde blijft bewaard, en de route leest de andere labs."""
import argparse, shutil
from playwright.sync_api import sync_playwright, expect
p = argparse.ArgumentParser(); p.add_argument('--url', default='http://127.0.0.1:8765'); p.add_argument('--browser', default=shutil.which('chromium')); a = p.parse_args()
with sync_playwright() as pw:
    b = pw.chromium.launch(executable_path=a.browser); q = b.new_page(viewport={'width': 390, 'height': 850}); fout = []
    q.on('pageerror', lambda e: fout.append(str(e))); q.goto(a.url + '/natuurkunde/nask-startlab/index.html?onderdeel=vak&tab=oefen')
    bank = q.evaluate("""async()=>{const K=await import('./kern.js');const m={};for(let i=0;i<80;i++)for(const v of K.vragenVoor('vak'))for(const s of v.stappen)m[v.groot+'|'+s.titel+'|'+v.beeld.id]=s.opties.find(o=>o.v===s.goed).t;
      for(const f of K.FOTOS)for(const [v,t] of f.vragen)m['vraag|'+f.titel+'|'+K.vaknaam(v).toLowerCase()]=t;return m}""")
    for n in range(6):
        while not q.locator('#verder').count():
            groot = q.inner_text('.prompt .big'); stap = q.locator('.step:not(.done)'); titel = stap.locator('h3').evaluate('e=>e.lastChild.textContent'); foto = q.get_attribute('#stage figure', 'data-foto')
            stap.get_by_role('button', name=bank[f'{groot}|{titel}|{foto}'], exact=True).click()
        q.click('#verder')
    expect(q.locator('#left')).to_contain_text('Onderdeel beheerst'); q.reload(); q.click('[data-tab=vrij]'); q.click('[data-tab=oefen]')
    q.evaluate("localStorage.setItem('meetinstrumenten-voortgang',JSON.stringify({schaal:{mastered:true}}))"); q.goto(a.url + '/natuurkunde/nask-startlab/index.html')
    expect(q.locator('#route')).to_contain_text('1 onderdeel beheerst'); q.click('[data-tab=oefen]'); expect(q.locator('.path li.mastered')).to_have_count(1)
    q.locator('[data-start]').first.focus(); assert not fout, fout; b.close()
print('PASS goede ronde, bewaarde voortgang na herladen en route met voortgang van andere labs')
