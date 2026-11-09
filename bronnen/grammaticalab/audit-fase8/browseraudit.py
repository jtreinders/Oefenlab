"""Read-only browser audit. Run local HTTP server on port 8000, then python3 this file.
Requires Python Playwright and /usr/bin/chromium; writes evidence beside this file.
Uses stored answer models as UI oracle, NOT as independent grammatical validation.
"""
import json, pathlib, datetime
from playwright.sync_api import sync_playwright
OUT=pathlib.Path(__file__).resolve().parent
URL='http://127.0.0.1:8000/nederlands/grammaticalab/'
KEY='grammaticalab-sessie-v1'
TOPICS=['wg','zn','lw','bn','vn','og','pv','lv','mv']
results={'timestamp':datetime.datetime.now(datetime.timezone.utc).isoformat(),'engine':'Chromium','cells':[], 'errors':[], 'network':[], 'layouts':[]}
def state(p): return p.evaluate('(k)=>JSON.parse(localStorage.getItem(k))',KEY)
def click(p,sel): p.locator(sel).click(timeout=5000)
def snap(p,name): p.screenshot(path=str(OUT/'screenshots'/name),full_page=True)
def begin(p,t,l,mode='oefen'):
    click(p,f'#tab-{mode}')
    p.locator(f'#panel-{mode} [data-setting=topic]').select_option(t)
    p.locator(f'#panel-{mode} [data-setting=level]').select_option(l)
    click(p,f'#panel-{mode} [data-action=start]')
def expected(r):
    s=r['sentences'][r['index']]; target=r['route'][r['question']['step']]
    return {'woorden':s['answers']['og']['onderwerp']} if target=='subject' else s['answers'][target]
def select(p,r,mode='oefen',variant='correct'):
    ex=expected(r)
    if variant=='empty': return
    for key,ids in ex.items():
        use=list(ids)
        if variant=='partial' and use: use=use[:-1]
        if variant=='wrong': use=[x['id'] for x in r['sentences'][r['index']]['tokens'] if x['pos']!='punct' and x['id'] not in ids][:2]
        for id in use: click(p,f'#panel-{mode} [data-key="{key}"][data-token="{id}"]')
def geometry(p):
    return p.evaluate('''()=>({width:innerWidth,scrollWidth:document.documentElement.scrollWidth,smallTargets:[...document.querySelectorAll('button,select,summary')].filter(e=>e.getClientRects().length&&e.getBoundingClientRect().height<44).map(e=>({text:e.innerText||e.getAttribute('aria-label'),height:e.getBoundingClientRect().height})),paragraphs:[...document.querySelectorAll('#panels p')].filter(e=>e.getClientRects().length).slice(0,6).map(e=>({text:e.innerText,font:getComputedStyle(e).fontSize,line:getComputedStyle(e).lineHeight,width:e.getBoundingClientRect().width})),focus:document.activeElement.outerHTML.slice(0,350)})''')
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
    results['version']=browser.version
    for t in TOPICS:
      for l in ['1F','2F','3F']:
        ctx=browser.new_context(viewport={'width':1280,'height':900})
        p=ctx.new_page()
        p.on('pageerror',lambda e:results['errors'].append(str(e)))
        p.on('response',lambda r:results['network'].append({'status':r.status,'url':r.url}) if r.status>=400 or not r.url.startswith('http://127.0.0.1:8000/') else None)
        p.goto(URL);p.wait_for_selector('#panel-vrij select')
        cell={'topic':t,'level':l,'theory':{},'rounds':{}}
        click(p,'#tab-uitleg');p.locator('#theory-topic').select_option(t);p.locator('#theory-level').select_option(l)
        for d in p.locator('[data-lesson-example]').all(): d.locator('summary').click()
        cell['theory']['marks']=p.locator('#panel-uitleg mark').all_text_contents()
        cell['theory']['feedback']=[]
        for i in [1,2,0]:
            click(p,f'[data-control="{i}"]');cell['theory']['feedback'].append(p.locator('#panel-uitleg .fb').inner_text())
        before=state(p)['uitleg'];p.reload();cell['theory']['reloadPreserved']=state(p)['uitleg']==before
        # Full ten-question clean route; subsequent erroneous route in fresh storage.
        for profile in ['clean','errors']:
          if profile=='errors': p.evaluate('localStorage.clear()');p.goto(URL);p.wait_for_selector('#panel-vrij select')
          begin(p,t,l); trace=[]
          while True:
            r=state(p)['oefen']['round']
            if r['index']>=len(r['sentences']): break
            q=r['question']; variant='correct' if profile=='clean' else ['empty','wrong','partial'][r['index']%3]
            if profile=='errors':
              click(p,'#panel-oefen [data-action=hint]');h1=p.locator('#panel-oefen .fb').inner_text()
              click(p,'#panel-oefen [data-action=hint]');h2=p.locator('#panel-oefen .fb').inner_text()
            select(p,r,variant=variant)
            # Check partial selection survives tab navigation and reload for first step.
            preserved=None
            if r['index']==0 and q['step']==0:
              saved=state(p)['oefen']['round'];click(p,'#tab-uitleg');click(p,'#tab-oefen');p.reload()
              preserved=state(p)['oefen']['round']==saved
            click(p,'#panel-oefen [data-action=check]')
            trace.append({'index':r['index'],'step':q['step'],'route':r['route'],'support':r['support'],'sentenceId':r['sentences'][r['index']]['id'],'text':r['sentences'][r['index']]['text'],'input':variant,'feedback':p.locator('#panel-oefen .fb').inner_text(),'locked':p.locator('#panel-oefen .token:not([disabled])').count()==0,'preserved':preserved,'sameHint':None if profile=='clean' else h1==h2})
            if profile=='clean' and not state(p)['oefen']['round']['question']['stepResults'][-1]: raise AssertionError((t,l,'correct rejected'))
            if t=='mv' and l=='3F' and len(trace)==1 and profile=='errors': snap(p,'mv-3f-fout-1280.png')
            click(p,'#panel-oefen [data-action=next]')
          cell['rounds'][profile]={'trace':trace,'results':state(p)['oefen']['round']['results'],'progress':state(p)['progress'],'summary':p.locator('#panel-oefen .card').last.inner_text()}
        # Free practice starts separately and reaches its first checked answer.
        begin(p,t,l,'vrij');r=state(p)['vrij']['round'];select(p,r,'vrij');click(p,'#panel-vrij [data-action=check]')
        cell['freeFirstCorrect']=state(p)['vrij']['round']['question']['stepResults'][-1]
        for width in [390,768,1280]:
          p.set_viewport_size({'width':width,'height':900});results['layouts'].append({'topic':t,'level':l,'mode':'vrij','geometry':geometry(p)})
          if t=='og' and l=='3F': snap(p,f'og-3f-vrij-{width}.png')
          click(p,'#tab-uitleg');p.locator('#theory-topic').select_option(t);p.locator('#theory-level').select_option(l)
          results['layouts'].append({'topic':t,'level':l,'mode':'uitleg','geometry':geometry(p)})
          if t=='og' and l=='2F':
            for d in p.locator('[data-lesson-example]').all():
              if not d.get_attribute('open'):d.locator('summary').click()
            snap(p,f'og-2f-uitleg-{width}.png')
          click(p,'#tab-vrij')
        results['cells'].append(cell)
        (OUT/'browserresultaten.json').write_text(json.dumps(results,ensure_ascii=False,indent=2)+'\n')
        print(t,l,'done',flush=True);ctx.close()
    browser.close()
