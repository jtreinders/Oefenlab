"""Supplementary real-browser probes: long bank sentence, average learner, contrast."""
import json,pathlib
from playwright.sync_api import sync_playwright
O=pathlib.Path(__file__).resolve().parent;U='http://127.0.0.1:8000/nederlands/grammaticalab/';K='grammaticalab-sessie-v1';out={}
def s(p):return p.evaluate('(k)=>JSON.parse(localStorage.getItem(k))',K)
def c(p,x):p.locator(x).click()
def ex(r):
 z=r['sentences'][r['index']];t=r['route'][r['question']['step']];return {'woorden':z['answers']['og']['onderwerp']} if t=='subject' else z['answers'][t]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox']);p=b.new_page(viewport={'width':390,'height':844});p.goto(U);p.wait_for_selector('#panel-vrij select');c(p,'#tab-oefen');p.locator('#panel-oefen [data-setting=topic]').select_option('mv');p.locator('#panel-oefen [data-setting=level]').select_option('2F');c(p,'#panel-oefen [data-action=start]');trace=[]
 while True:
  r=s(p)['oefen']['round']
  if r['index']==10:break
  if r['index']==3 and r['question']['step']==0:c(p,'#panel-oefen [data-action=hint]')
  for key,ids in ex(r).items():
   for id in ids:c(p,f'#panel-oefen [data-key="{key}"][data-token="{id}"]')
  if r['index']==6 and r['question']['step']==0:
   first=p.locator('#panel-oefen .token[aria-pressed=true]').first
   if first.count():first.click()
  c(p,'#panel-oefen [data-action=check]');trace.append({'index':r['index'],'step':r['question']['step'],'support':r['support'],'feedback':p.locator('#panel-oefen .fb').inner_text()});c(p,'#panel-oefen [data-action=next]')
 out['averageProfile']={'trace':trace,'results':s(p)['oefen']['round']['results'],'progress':s(p)['progress']}
 # Longest genuinely admitted 3F sentence in the existing production export, local session fixture only.
 c(p,'#tab-vrij');p.locator('#panel-vrij [data-setting=topic]').select_option('og');p.locator('#panel-vrij [data-setting=level]').select_option('3F');c(p,'#panel-vrij [data-action=start]')
 longest=p.evaluate("async()=>{const {default:b}=await import('./production.mjs');const {admitted}=await import('./quality.mjs');return b.sentences.filter(s=>s.level==='3F'&&admitted(s,'ai','og')).sort((a,b)=>b.text.length-a.text.length)[0]}")
 x=s(p);x['vrij']['round']['sentences'][0]=longest;p.evaluate('([k,x])=>localStorage.setItem(k,JSON.stringify(x))',[K,x]);p.reload();out['longSentence']={'id':longest['id'],'text':longest['text'],'fixture':'existing admitted production sentence, first session slot only','sizes':[]}
 for w in [390,768,1280]:
  p.set_viewport_size({'width':w,'height':844});out['longSentence']['sizes'].append(p.evaluate('()=>({width:innerWidth,scrollWidth:document.documentElement.scrollWidth})'))
  if w==390:
   p.locator('#panel-vrij .selection').first.scroll_into_view_if_needed();p.screenshot(path=str(O/'screenshots'/'lange-zin-390.png'))
 # Computed color values; contrast ratios calculated by WCAG relative luminance below.
 c(p,'#tab-uitleg');p.locator('#theory-topic').select_option('bn');p.locator('#theory-level').select_option('3F')
 for d in p.locator('[data-lesson-example]').all():d.locator('summary').click()
 p.locator('#panel-uitleg .lesson-reason').first.scroll_into_view_if_needed();p.screenshot(path=str(O/'screenshots'/'bn-3f-uitzonderingen-1280.png'))
 out['styles']=p.evaluate('''()=>['body','h1','.logo small','#panel-uitleg p','#panel-uitleg mark','[role=tab][aria-selected=true]','#panel-uitleg .btn','#panel-uitleg .tag'].map(s=>{const e=document.querySelector(s),v=getComputedStyle(e);return {selector:s,color:v.color,background:v.backgroundColor,backgroundImage:v.backgroundImage,fontSize:v.fontSize,lineHeight:v.lineHeight,width:e.getBoundingClientRect().width}})''')
 out['bodyBackground']=p.evaluate('getComputedStyle(document.body).backgroundColor');out['screenReader']={'tested':False,'reason':'No NVDA/VoiceOver session or human screen-reader user available; ARIA and axe only.'};b.close()
(O/'extra.json').write_text(json.dumps(out,ensure_ascii=False,indent=2)+'\n');print('Extra probes complete')
