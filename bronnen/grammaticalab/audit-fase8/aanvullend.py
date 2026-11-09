import json,pathlib
from playwright.sync_api import sync_playwright
O=pathlib.Path(__file__).resolve().parent;out={}
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox']);p=b.new_page(viewport={'width':1280,'height':900});p.goto('http://127.0.0.1:8000/nederlands/grammaticalab/');p.wait_for_selector('#panel-vrij select');p.locator('#tab-oefen').click();p.locator('#panel-oefen [data-setting=topic]').select_option('bn');p.locator('#panel-oefen [data-setting=level]').select_option('1F');out['repeatedStart']=[]
 for i in range(3):
  p.locator('#panel-oefen [data-action=start]').click();x=p.evaluate("JSON.parse(localStorage.getItem('grammaticalab-sessie-v1'))");out['repeatedStart'].append({'attempt':i+1,'history':len(x['history']),'notice':x['oefen']['notice'],'activeSentenceIds':[s['id'] for s in x['oefen']['round']['sentences']]})
 p.screenshot(path=str(O/'screenshots'/'bank-uitputting-bn-1f.png'),full_page=True)
 out['settingsFocus']=p.evaluate('document.activeElement.tagName');p.locator('#tab-uitleg').click();p.locator('#theory-topic').select_option('og');p.locator('#theory-level').select_option('2F');p.locator('[data-lesson-example="0"] summary').click();p.locator('[data-lesson-example="0"]').scroll_into_view_if_needed();p.screenshot(path=str(O/'screenshots'/'og-2f-gelijke-markering.png'))
 out['explanationColors']=p.locator('[data-lesson-example="0"] mark').evaluate_all('(es)=>es.map(e=>({text:e.textContent,color:getComputedStyle(e).color,background:getComputedStyle(e).backgroundColor}))');b.close()
(O/'aanvullend.json').write_text(json.dumps(out,ensure_ascii=False,indent=2)+'\n');print(json.dumps(out,ensure_ascii=False,indent=2))
