import os
here=os.path.dirname(os.path.abspath(__file__))
rd=lambda f: open(os.path.join(here,f),encoding='utf-8').read()
shell, data, engine, ui = rd('shell.html'), rd('data.js'), rd('engine.js'), rd('ui.js')
scripts = '<script>\n'+data+'\n</script>\n<script>\n'+engine+'\n</script>\n<script>\n'+ui+'\n</script>\n'
os.makedirs(os.path.join(here,'dist','biologie'),exist_ok=True)
# artifact
art = ('<title>Ecosysteemlab</title>\n<meta name="claude:viewport-fit-sides" content="cover">\n'
  '<link rel="preconnect" href="https://fonts.googleapis.com">\n'
  '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:wght@400;700&family=Kalam:wght@400;700&family=Share+Tech+Mono&display=swap">\n'
  + shell.replace('<div class="wrap">','<div class="wrap" data-vak="biologie">',1) + scripts)
art = art.replace('<style>','<style>body{min-height:100%}',1)
open(os.path.join(here,'dist','ecosysteemlab-artifact.html'),'w',encoding='utf-8').write(art)
# site
site = ('<!DOCTYPE html>\n<html lang="nl">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n'
  '<title>Ecosysteemlab</title>\n<link rel="stylesheet" href="../gedeeld/oefenlab.css">\n</head>\n<body data-vak="biologie" data-hab="bos">\n'
  + shell + scripts + '<script src="../terug.js" defer></script>\n</body>\n</html>\n')
open(os.path.join(here,'dist','biologie','ecosysteemlab.html'),'w',encoding='utf-8').write(site)
print('ok', len(art), len(site))
