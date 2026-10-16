import os
here=os.path.dirname(os.path.abspath(__file__))
rd=lambda f: open(os.path.join(here,f),encoding='utf-8').read()
shell, data, engine, ui = rd('shell.html'), rd('data.js'), rd('engine.js'), rd('ui.js')
shell += '<style>'+rd('extra.css')+'</style>'
scripts = '<script>\n'+rd('art.js')+'\n</script>\n<script>\n'+data+'\n'+rd('meadow-data.js')+'\n</script>\n<script>\n'+engine+'\n'+rd('meadow-engine.js')+'\n</script>\n<script>\n'+ui+'\n</script>\n<script>\n'+rd('meadow-view.js')+'\n'+rd('app.js')+'\n</script>\n'
os.makedirs(os.path.join(here,'dist','biologie'),exist_ok=True)
# site
site = ('<!DOCTYPE html>\n<html lang="nl">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n'
  '<title>Ecosysteemlab</title>\n<meta name="description" content="Onderzoek voedselwebben, biomassa en kringlopen in het bos, de Noordzee en weide en sloot.">\n<link rel="stylesheet" href="../gedeeld/oefenlab.css">\n</head>\n<body data-vak="biologie" data-hab="bos">\n'
  + shell + scripts + '<script src="../terug.js" defer></script>\n</body>\n</html>\n')
open(os.path.join(here,'dist','biologie','ecosysteemlab.html'),'w',encoding='utf-8').write(site)
print('ok', len(site))
