import sys,json
sys.path.insert(0,'overdracht/controle-leeromgeving')
# Gebruik dezelfde servervoorziening zonder de inventaris uit te voeren.
src=open('overdracht/controle-leeromgeving/controle.py').read().split('results=[]')[0]
exec(compile(src,'overdracht/controle-leeromgeving/controle.py','exec'),globals())
from playwright.sync_api import sync_playwright
out={}
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 page=b.new_page(viewport={'width':390,'height':844}); errs=[];page.on('pageerror',lambda e:errs.append(str(e)))
 def start(lab,key):
  page.goto(BASE+'leren/index.html?lab='+lab);page.wait_for_selector('#z-ldlist input');page.locator('input[value="'+key+'"]').check()
 start('meetlab','stoffen-en-mengsels:procent');page.locator('[data-s="toets"]').click();out['lege_toets']=page.locator('#z-work').inner_text()
 start('stoffenlab','stoffen-en-mengsels:veilig');page.locator('[data-s="braindump"]').click();page.locator('#z-dump').fill('mijn test');page.locator('#z-klokknop').click();page.locator('#z-dumpklaar').click();page.locator('#z-dumpcheck [data-o="goed"]').click();page.locator('#z-dumpopslaan').click();out['braindump']=page.locator('#z-dumpfb').inner_text();page.locator('#z-naarkaart').click();page.locator('#z-draai').click();page.locator('#z-kaartknoppen [data-o="goed"]').click();out['kaartopslag']=page.evaluate('JSON.parse(localStorage.getItem("leren_stoffenlab"))');page.reload();out['herladen']=page.locator('#z-ldlist input:checked').count()
 page.locator('[data-s="toets"]').click();page.locator('#z-check').click();out['zekerheid_verplicht']=page.locator('#z-qfb').inner_text()
 # Alle vraagvormen invullen, fout antwoord mag: de route naar feedback en uitslag testen.
 for i in range(10):
  if not page.locator('#z-check').count():break
  page.locator('#z-zeker [data-z="gok"]').click()
  page.locator('#z-invoer input').evaluate_all('(xs)=>xs.forEach(x=>{if(x.type==="radio"||x.type==="checkbox") x.checked=true; else x.value="1"})')
  page.locator('#z-invoer select').evaluate_all('(xs)=>xs.forEach(x=>x.selectedIndex=1)')
  page.locator('#z-check').click();page.locator('#z-verder').click()
 out['toetsuitslag']=page.locator('#z-toets').inner_text()
 page.locator('#tab-planning').click();page.locator('#z-date').fill('2026-11-16');page.locator('#z-make').click();page.locator('[data-klaar="0"]').check()
 with page.expect_download() as d:page.locator('#z-ics').click()
 out['agenda']=open(d.value.path()).read();page.reload();out['planning_bewaard']=page.locator('[data-klaar="0"]').is_checked()
 page.locator('#tab-oefenen').click();page.locator('[data-s="inoefenen"]').click();page.locator('#z-work a[data-venster]').click();page.wait_for_timeout(800);out['dialoog_open']=page.locator('#z-venster').is_visible();page.locator('#z-vframe').content_frame.locator('body').press('Escape');out['escape_sluit']=not page.locator('#z-venster').is_visible()
 # Braindump blijft bij tabwissel; verdwijnt bij strategiewissel (expliciet niet bewaard).
 page.locator('[data-s="braindump"]').click();page.locator('#z-dump').fill('bewaar mij');page.locator('#tab-uitleg').click();page.locator('#tab-oefenen').click();out['dump_tabwissel']=page.locator('#z-dump').input_value()
 page.locator('#tab-oefenen').focus();page.keyboard.press('ArrowRight');out['toetsenbord_tab']=page.locator('#tab-planning').get_attribute('aria-selected')
 out['js']=errs
 blocked=b.new_context();blocked.add_init_script('Object.defineProperty(window,"localStorage",{get(){throw new Error("blocked")}})');q=blocked.new_page();q.goto(BASE+'leren/index.html?lab=druk');q.wait_for_selector('#z-ldlist input');q.locator('#z-all').click();q.locator('[data-s="braindump"]').click();out['opslag_geblokkeerd']=q.locator('#z-dump').is_visible();blocked.close();b.close()
server.shutdown();(ROOT/'overdracht/controle-leeromgeving/functieresultaten.json').write_text(json.dumps(out,ensure_ascii=False,indent=2)+'\n')
