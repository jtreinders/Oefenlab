import os
# Start in Vrij proberen staat nu direct in app.js (active='vrij'); de klik-na-laden (LANDEN) wordt niet meer ingevoegd.
LANDEN = '<script>/* Begin op Vrij proberen (afspraak JT, 31-10-2026), tenzij de link zelf een tabblad of onderdeel kiest. Niet bij geautomatiseerde tests (navigator.webdriver): die gaan uit van de oude beginstand. */(function(){var zelf=false,n=0;function stop(){zelf=true}addEventListener("pointerdown",stop,true);addEventListener("keydown",stop,true);function k(){if(zelf||navigator.webdriver)return;try{var u=new URLSearchParams(location.search);if(u.has("tab")||u.has("onderdeel")||u.has("modus")||location.hash.length>1)return;var b=[].slice.call(document.querySelectorAll("[role=tab],nav button,.tabs button")).filter(function(x){return x.textContent.trim()==="Vrij proberen"})[0];if(b&&b.getAttribute("aria-selected")!=="true"&&b.getAttribute("aria-pressed")!=="true")b.click();if(++n<15)setTimeout(k,150)}catch(e){}}if(document.readyState==="complete")k();else addEventListener("load",k)})();</script>'
here=os.path.dirname(os.path.abspath(__file__))
rd=lambda f: open(os.path.join(here,f),encoding='utf-8').read()
shell, data, engine, ui = rd('shell.html'), rd('data.js'), rd('engine.js'), rd('ui.js')
shell += '<style>'+rd('extra.css')+'</style>'
scripts = ''.join(f'<script src="{f}"></script>\n' for f in ('../gedeeld/uitleghulp.js','hulpbeeld.js','ecosysteemlab-hulp/hulpbeelden.js','ecosysteemlab-hulp/uitleghulp.js')) + '<script>\n'+rd('art.js')+'\n</script>\n<script>\n'+data+'\n'+rd('meadow-data.js')+'\n</script>\n<script>\n'+engine+'\n'+rd('meadow-engine.js')+'\n</script>\n<script>\n'+ui+'\n</script>\n<script>\n'+rd('meadow-view.js')+'\n'+rd('app.js')+'\n</script>\n'
os.makedirs(os.path.join(here,'dist','biologie'),exist_ok=True)
# site
site = ('<!DOCTYPE html>\n<html lang="nl">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n<link rel="canonical" href="https://jtreinders.nl/biologie/ecosysteemlab.html">\n'
  '<title>Ecosystemen – voedselwebben en kringlopen | Oefenlab</title>\n<meta name="description" content="Onderzoek voedselwebben, biomassa en kringlopen in het bos, de Noordzee en weide en sloot.">\n<link rel="stylesheet" href="../gedeeld/oefenlab.css">\n<script src="../gedeeld/onderwijsvisie.js" defer></script>\n</head>\n<body data-vak="biologie" data-hab="bos">\n'
  + shell + scripts + '\n<script src="../gedeeld/meer-oefenen.js" data-na="#practice" defer></script>\n<script src="../terug.js" defer></script>\n</body>\n</html>\n')
open(os.path.join(here,'dist','biologie','ecosysteemlab.html'),'w',encoding='utf-8').write(site)
print('ok', len(site))
