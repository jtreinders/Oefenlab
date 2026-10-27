"""Aanvullende regressie: alle vier zelfstandige examenvormen en de nieuwe tegel."""
import os,json
from pathlib import Path
from playwright.sync_api import sync_playwright
BASE=os.environ.get('BASE_URL','http://127.0.0.1:8766')
checks=[]
with sync_playwright() as p:
    options={'args':['--no-sandbox']}
    if os.environ.get('PLAYWRIGHT_CHROMIUM_EXECUTABLE'):options['executable_path']=os.environ['PLAYWRIGHT_CHROMIUM_EXECUTABLE']
    b=p.chromium.launch(**options)
    for seed,kind in [(0.1,'zuur'),(.3,'base'),(.6,'bereiden'),(.9,'omgekeerd')]:
        c=b.new_context(viewport={'width':390,'height':844})
        c.add_init_script(f"Math.random=()=>{seed};localStorage.setItem('buffers_voortgang',JSON.stringify({{examLevel:2}}))")
        pg=c.new_page();pg.goto(BASE+'/scheikunde/buffers/');pg.locator('[data-tab=oefenen]').click();pg.locator('#oefenlijst [data-start="examenblok"] button').click()
        data=pg.evaluate("async x=>{const m=await import('./examenopgaven.js');const q=m.maakExamenopgave(()=>x);return {kind:q.kind,steps:m.examenStappen(q,2)}}",seed)
        assert data['kind']==kind
        assert pg.locator('#exam-stappen input').count()==len(data['steps'])
        for i,s in enumerate(data['steps']):pg.locator(f'#exam-in-{i}').fill(str(s['answer']))
        if kind=='bereiden':
            pg.locator('#exam-in-1').fill('0');pg.locator('#exam-check').click()
            assert pg.locator('#exam-next').is_disabled()
            pg.locator('#exam-in-1').fill(str(data['steps'][1]['answer']))
        pg.locator('#exam-check').click()
        assert 'Correct:' in pg.locator('#exam-feedback').inner_text()
        assert pg.locator('#exam-next').is_enabled()
        checks.append('Zelfstandig '+kind+': juiste eindantwoorden vereist')
        c.close()
    pg=b.new_page(viewport={'width':390,'height':844});pg.goto(BASE+'/index.html#scheikunde')
    link=pg.locator('a[href="scheikunde/buffers/"]')
    assert link.count()==1
    assert 'Buffers' in link.inner_text()
    card=link.locator('xpath=ancestor::article')
    assert '6 vwo' in card.inner_text()
    assert 'Proefversie' in card.inner_text()
    link.click();pg.wait_for_url('**/scheikunde/buffers/')
    assert pg.locator('h1').inner_text()=='Buffers'
    checks.append('Startpaginategel: vak, niveau, Proefversie, juiste URL en werkende navigatie')
    b.close()
out=Path(__file__).resolve().parent/'controle/browser-regressie-resultaat.json'
out.write_text(json.dumps({'passed':True,'checks':checks},ensure_ascii=False,indent=2)+'\n')
print('\n'.join(checks))
