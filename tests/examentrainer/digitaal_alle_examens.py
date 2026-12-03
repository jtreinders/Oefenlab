#!/usr/bin/env python3
"""Volledige controle (langzaam, ca. 8 minuten per vak): opent elk heel examen van een vak in digitaal.html
en elke vraag daarin. Meldt JavaScript-fouten, afbeeldingen die niet laden, ontbrekende tekenvlakken en
opmaakresten (** of {img:) in de tekst. Ter informatie: meerkeuze met alleen letters en keuzelijsten die
zelf nagekeken worden.

Gebruik: python3 tests/examentrainer/digitaal_alle_examens.py [vak]      (standaard nask1-kb)
Foutcode 1 bij fouten.
"""
import asyncio, functools, http.server, os, socketserver, threading, sys, collections
from playwright.async_api import async_playwright
SITE=os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..','site')); VAK=sys.argv[1] if len(sys.argv)>1 else 'nask1-kb'
class Stil(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
socketserver.TCPServer.allow_reuse_address=True
h=socketserver.TCPServer(('127.0.0.1',0),functools.partial(Stil,directory=SITE));threading.Thread(target=h.serve_forever,daemon=True).start()
B=f'http://127.0.0.1:{h.server_address[1]}/examentrainer/digitaal.html?vak={VAK}'
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':1280,'height':900})
    fout=[]; pg.on('pageerror',lambda e:fout.append(str(e))); pg.on('console',lambda m:m.type=='error' and fout.append(m.text))
    await pg.goto(B); await pg.wait_for_selector('#kies:not([hidden])')
    exs=await pg.eval_on_selector_all('#ex-lijst button','l=>l.map(b=>b.dataset.ex)')
    rap=collections.Counter(); lijst=collections.defaultdict(list)
    for ex in exs:
      await pg.goto(B+'&ex='+ex); await pg.wait_for_selector('#dg-info:not([hidden])')
      n=await pg.evaluate('DGTest.staat().vragen.length')
      for i in range(n):
        voor=len(fout)
        r=await pg.evaluate('''async i=>{const S=DGTest.staat();document.querySelector('#dg-numlijst [data-i="'+i+'"]').click();
          await new Promise(r=>setTimeout(r,30));
          const q=S.vragen[i],s=DGTest.soort(q),root=document.getElementById('dg-vraaginhoud');
          const imgs=[...document.querySelectorAll('#dg-vraagscherm img')];
          await Promise.all(imgs.map(im=>im.complete?0:new Promise(r=>{im.onload=im.onerror=r})));
          await new Promise(r=>setTimeout(r,60));
          return {id:q.id,type:s.type,goed:s.goed===undefined?'-':s.goed,letters:!!s.alleenLetters,
            kapot:[...document.querySelectorAll('#dg-vraagscherm img')].filter(im=>!im.naturalWidth).map(im=>im.getAttribute('src')),
            vlakken:root.querySelectorAll('.dg-teken').length, bijl:(s.bijlagen||[]).length,
            rest:/\\u0001|\\u0002|\\{img:|\\*\\*/.test(root.textContent)}}''', i)
        rap[r['type']]+=1
        if r['letters']: lijst['meerkeuze alleen letters'].append(r['id'])
        if r['type']=='kl' and r['goed'] is None: lijst['keuzelijst zelf nakijken'].append(r['id'])
        if r['kapot']: lijst['afbeelding laadt niet'].append((r['id'],r['kapot']))
        if r['type'] in('teken','invul') and r['vlakken']!=max(1,r['bijl']): lijst['tekenvlak ontbreekt'].append((r['id'],r['vlakken'],r['bijl']))
        if r['rest']: lijst['opmaakresten in de tekst'].append(r['id'])
        if len(fout)>voor: lijst['JavaScript-fout'].append((r['id'],fout[voor:]))
    print(VAK, len(exs),'examens', sum(rap.values()),'vragen', dict(rap))
    for k,v in lijst.items(): print(f'{k}: {len(v)}'); [print('   ',x) for x in v[:60]]
    await b.close()
    ernstig=[k for k in lijst if k not in ('meerkeuze alleen letters','keuzelijst zelf nakijken')]
    print('GESLAAGD' if not ernstig else 'FOUT: '+', '.join(ernstig))
    sys.exit(1 if ernstig else 0)
asyncio.run(main())
