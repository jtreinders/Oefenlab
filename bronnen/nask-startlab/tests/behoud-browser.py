"""Sessiesnapshot, gedeeltelijke invoer, score-idempotentie en echte routering."""
import argparse, shutil
from pathlib import Path
from playwright.sync_api import sync_playwright
p=argparse.ArgumentParser();p.add_argument('--url',default='http://127.0.0.1:8770');p.add_argument('--browser',default=shutil.which('chromium'));a=p.parse_args()
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=a.browser,args=['--no-sandbox'])
 for width in [1280,390]:
  for blocked in [False,True]:
   page=b.new_page(viewport={'width':width,'height':900});errors=[]
   page.on('pageerror',lambda e:errors.append(str(e)))
   if blocked:page.add_init_script("Storage.prototype.setItem=()=>{throw Error('blocked')};Storage.prototype.getItem=()=>{throw Error('blocked')}")
   page.goto(a.url+'/natuurkunde/nask-startlab/index.html')
   assert page.locator('#tab-uitleg').get_attribute('aria-selected')=='true'
   page.locator('#tab-oefen').click()
   for m in 'ABCDE':
    page.locator(f'[data-module="{m}"]').click();page.locator('#start-round').click()
    qid=page.locator('#content').get_attribute('data-question')
    if page.locator('#numeric').count():page.locator('#numeric').fill('1,')
    elif page.locator('[data-match]').count():page.locator('[data-match]').first.select_option(index=1)
    elif page.locator('[data-down="0"]').count():page.locator('[data-down="0"]').click()
    else:page.locator('[data-answer]').first.click()
    values=lambda:page.locator('#answer').evaluate("e=>({html:e.innerHTML,values:[...e.querySelectorAll('input,select')].map(x=>x.value)})")
    before=values()
    page.locator('#hint').click();feedback=page.locator('#question-feedback').inner_text()
    page.locator('#tab-uitleg').click();page.locator('#tab-vrij').click();page.locator('#tab-oefen').focus();page.keyboard.press('Enter')
    assert page.locator('#content').get_attribute('data-question')==qid
    assert page.locator('#question-feedback').inner_text()==feedback
    assert values()==before
    page.locator('#tab-oefen').click();page.locator(f'[data-module="{m}"]').click()
    assert page.locator('#content').get_attribute('data-question')==qid
   if not blocked:
    out=Path('/tmp/nask-behoud');out.mkdir(exist_ok=True)
    page.screenshot(path=str(out/f'{width}.png'),full_page=True)
   # Test every question type with a concrete bank question and partial answers.
   result=page.evaluate('''async()=>{
    const {exercise}=await import('./js/oefenen.js');
    const {QUESTIONS}=await import('./js/questions.js');
    const host=document.querySelector('#content');let tested=[];
    for(const type of ['choice','identify','number','match','order']) {
      const q=QUESTIONS.find(q=>q.type===type);
      let ui=exercise(host,q.module,()=>{}, {questions:[q],index:0,results:[],completed:null,order:type==='order'?[...q.answer].reverse():[],matches:[],numeric:'',feedback:'',imageHidden:true});
      if(type==='number')host.querySelector('input').value='1,';
      else if(type==='match')host.querySelector('select').value=q.options[0];
      else if(type==='order')host.querySelector('[data-down="0"]').click();
      else host.querySelector('[data-answer]').click();
      host.querySelector('#hint').click();
      const before=ui.snapshot();ui.destroy();host.innerHTML='';
      ui=exercise(host,q.module,()=>{},before);
      const after=ui.snapshot();
      if(JSON.stringify(before)!==JSON.stringify(after))throw Error('snapshot '+type);
      ui.destroy();tested.push(type);
    }
    // Finish B/C/E rounds, revisit result, and ensure no duplicated writes.
    for(const module of ['B','C','E']) {
      const q=QUESTIONS.find(q=>q.module===(module==='E'?'B':module)&&q.type==='choice');
      let ui=exercise(host,module,()=>{}, {questions:[q],index:0,results:[],completed:null,selected:null,order:[],matches:[],numeric:'',feedback:'',imageHidden:true});
      host.querySelector(`[data-answer="${q.answer}"]`).click();host.querySelector('#hint').click();host.querySelector('#check').click();
      const done=ui.snapshot();ui.destroy();ui=exercise(host,module,()=>{},done);
      host.querySelector('#check').click();
      if(ui.snapshot().results.length!==1||ui.snapshot().results[0].independent)throw Error('double result/help');
      host.querySelector('#next').click();const finished=ui.snapshot();
      let storage;try{storage=JSON.stringify(localStorage)}catch{}
      ui.destroy();ui=exercise(host,module,()=>{},finished);
      try{if(storage!==JSON.stringify(localStorage))throw Error('double persistence')}catch(e){if(e.message==='double persistence')throw e}
      if(!host.textContent.includes('Ronde afgerond'))throw Error('report');
      host.querySelector('#new-round').click();if(ui.snapshot().completed)throw Error('new round');ui.destroy();
    }
    return tested;
   }''')
   assert not errors,errors
   assert page.evaluate('document.documentElement.scrollWidth <= innerWidth+1')
   print('PASS',width,'blocked',blocked,result)
   page.close()
 b.close()
