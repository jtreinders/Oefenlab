"""Focused read-only fault, navigation and accessibility probes. Run after local server."""
import json,pathlib,sys
from playwright.sync_api import sync_playwright
OUT=pathlib.Path(__file__).resolve().parent
URL='http://127.0.0.1:8000/nederlands/grammaticalab/'
KEY='grammaticalab-sessie-v1'; report={}
def st(p):return p.evaluate('(k)=>JSON.parse(localStorage.getItem(k))',KEY)
def c(p,s):p.locator(s).click()
def shot(p,n):p.screenshot(path=str(OUT/'screenshots'/n))
def pos(p,s):return p.locator(s).evaluate('(e)=>({top:e.getBoundingClientRect().top,bottom:e.getBoundingClientRect().bottom,height:e.getBoundingClientRect().height})')
def start(p,t='mv',l='3F'):
 c(p,'#tab-oefen');p.locator('#panel-oefen [data-setting=topic]').select_option(t);p.locator('#panel-oefen [data-setting=level]').select_option(l);c(p,'#panel-oefen [data-action=start]')
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox']);ctx=b.new_context(viewport={'width':390,'height':844});p=ctx.new_page();errs=[];p.on('pageerror',lambda e:errs.append(str(e)))
 p.goto(URL);p.wait_for_selector('#panel-vrij select');start(p)
 report['mobileStart']={'buttons':pos(p,'#panel-oefen [data-action=check]'),'sentence':pos(p,'#panel-oefen .sentence'),'viewport':844};shot(p,'mobiel-start-viewport.png')
 c(p,'#panel-oefen .token >> nth=0');before=st(p)['oefen']['round']
 p.locator('#panel-oefen [data-setting=topic]').select_option('bn');p.locator('#panel-oefen [data-setting=level]').select_option('1F')
 report['settingsWhileActive']={'roundPreserved':before==st(p)['oefen']['round'],'settings':st(p)['oefen']['settings'],'roundTopic':st(p)['oefen']['round']['topic'],'roundLevel':st(p)['oefen']['round']['level']}
 c(p,'#panel-oefen [data-action=hint]');h=st(p)['oefen']['round']['question']['feedback'];c(p,'#panel-oefen .token >> nth=1');report['hintThenAdjust']=h==st(p)['oefen']['round']['question']['feedback']
 c(p,'#panel-oefen [data-action=check]');report['mobileAfterCheck']={'feedback':pos(p,'#panel-oefen .fb'),'next':pos(p,'#panel-oefen [data-action=next]'),'viewport':844,'text':p.locator('#panel-oefen .fb').inner_text(),'focus':p.evaluate('document.activeElement.outerHTML')};shot(p,'mobiel-feedback-buiten-beeld.png')
 q=st(p)['oefen']['round']['question'];p.evaluate("document.querySelector('#panel-oefen [data-action=check]').click();document.querySelector('#panel-oefen [data-action=check]').click()")
 report['duplicateCheck']=st(p)['oefen']['round']['question']==q
 p.evaluate("document.querySelector('#panel-oefen [data-action=next]').click();document.querySelector('#panel-oefen [data-action=next]')?.click()")
 report['duplicateNext']={'step':st(p)['oefen']['round']['question']['step'],'focus':p.evaluate('document.activeElement.outerHTML')};shot(p,'mobiel-na-volgende-stap.png')
 r=st(p)['oefen']['round'];c(p,'#panel-oefen [data-action=stop]');p.reload();c(p,'#panel-oefen [data-action=resume]');report['stopReloadResume']=st(p)['oefen']['round']==r
 # Explicitly test complete tab keyboard behavior and token keyboard activation.
 p.locator('#tab-oefen').focus();p.keyboard.press('ArrowRight');report['tabArrow']=p.locator('#tab-vrij').get_attribute('aria-selected')=='true';p.keyboard.press('End');report['tabEnd']=p.locator('#tab-uitleg').get_attribute('aria-selected')=='true';p.keyboard.press('Home');report['tabHome']=p.locator('#tab-oefen').get_attribute('aria-selected')=='true'
 token=p.locator('#panel-oefen .token').first;token.focus();initial=token.get_attribute('aria-pressed');p.keyboard.press('Space');changed=token.get_attribute('aria-pressed');p.keyboard.press('Enter');report['tokenKeyboard']={'spaceToggles':initial!=changed,'enterTogglesBack':token.get_attribute('aria-pressed')==initial,'outline':token.evaluate('(e)=>({width:getComputedStyle(e).outlineWidth,style:getComputedStyle(e).outlineStyle,color:getComputedStyle(e).outlineColor})')};shot(p,'toetsenbordfocus-390.png')
 # Check theory->practice navigation, identical fixed example, walkthrough focus.
 c(p,'#tab-uitleg');p.locator('#theory-topic').select_option('vn');p.locator('#theory-level').select_option('3F');report['theoryToPractice']={'theory':st(p)['uitleg'],'practiceSettings':st(p)['oefen']['settings'],'freeSettings':st(p)['vrij']['settings'],'directPracticeLinks':p.locator('#panel-uitleg a').count()}
 report['walkBefore']=p.locator('#panel-uitleg .example-line').inner_text();c(p,'#panel-uitleg [data-walk="1"]');report['walkAfter']={'example':p.locator('#panel-uitleg .example-line').inner_text(),'focus':p.evaluate('document.activeElement.tagName'),'step':p.locator('#panel-uitleg .walk').inner_text()}
 # Actual axe browser scan on representative explanation/practice at all sizes.
 axe=pathlib.Path('/tmp/grammaticalab-fase8/node_modules/axe-core/axe.min.js');report['axe']=[]
 if axe.exists():
  for width in [390,768,1280]:
   p.set_viewport_size({'width':width,'height':900})
   for tab in ['uitleg','oefen']:
    c(p,'#tab-'+tab);p.add_script_tag(path=str(axe));res=p.evaluate("async()=>{const r=await axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21aa','wcag22aa']}});return {violations:r.violations,incomplete:r.incomplete.map(x=>({id:x.id,nodes:x.nodes.map(n=>n.target)})),passes:r.passes.map(x=>x.id)}}")
    report['axe'].append({'width':width,'tab':tab,**res})
 c(p,'#tab-oefen');p.locator('#panel-oefen [data-quality]').select_option('teacher');report['teacherEmpty']={'notice':p.locator('#panel-oefen').inner_text(),'roundIndex':st(p)['oefen']['round']['index']};shot(p,'docentkeuze-geen-dekking.png')
 report['errors']=errs;ctx.close()
 # Actual blocked localStorage in browser. No fabricated persisted state.
 ctx=b.new_context(viewport={'width':390,'height':844});ctx.add_init_script("Object.defineProperty(window,'localStorage',{get(){throw new DOMException('Blocked for audit','SecurityError')}})");p=ctx.new_page();blockedErrors=[];p.on('pageerror',lambda e:blockedErrors.append(str(e)));p.goto(URL);p.wait_for_selector('#panel-vrij select');start(p,'pv','1F');c(p,'#panel-oefen .token >> nth=0');c(p,'#panel-oefen [data-action=hint]');text=p.locator('#panel-oefen .fb').inner_text();c(p,'#tab-vrij');c(p,'#tab-oefen');report['blockedStorage']={'tabPreserved':p.locator('#panel-oefen .fb').inner_text()==text,'noticeBeforeReload':p.locator('#panel-oefen').inner_text(),'errors':blockedErrors};shot(p,'opslag-geblokkeerd.png');p.reload();report['blockedStorage']['afterReloadActiveRound']=p.locator('[data-action=check]').count();report['blockedStorage']['afterReloadTab']=p.locator('[role=tab][aria-selected=true]').inner_text();ctx.close()
 # Malformed but parseable v1 session.
 ctx=b.new_context();p=ctx.new_page();p.goto(URL);p.wait_for_selector('#panel-vrij select');x=st(p);x['uitleg']['topic']='unknown';x['tab']='uitleg';p.evaluate('([k,x])=>localStorage.setItem(k,JSON.stringify(x))',[KEY,x]);bad=[];p.on('pageerror',lambda e:bad.append(str(e)));p.reload();p.wait_for_timeout(700);report['invalidSession']={'errors':bad,'panelText':p.locator('#panels').inner_text()};ctx.close()
 report['webkitProbe']={}
 try:
  wk=pw.webkit.launch();report['webkitProbe']['launched']=True;wk.close()
 except Exception as e:report['webkitProbe']={'launched':False,'reason':str(e)[:1800]}
 b.close()
(OUT/'scenarios.json').write_text(json.dumps(report,ensure_ascii=False,indent=2)+'\n')
print(json.dumps({k:v for k,v in report.items() if k not in ['axe','teacherEmpty','blockedStorage','theoryToPractice']},ensure_ascii=False,indent=2))
