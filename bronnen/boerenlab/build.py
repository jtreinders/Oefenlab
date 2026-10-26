import sys
sh=open('shell.html').read()
eng=open('engine.js').read(); ui=open('ui.js').read()
assert '</script' not in eng and '</script' not in ui
out=sh.replace('/*__ENGINE__*/',eng).replace('/*__UI__*/',ui)
open('boerenlab-sahel.html','w').write(out)
print(len(out))

sh=open('shell_gr.html').read()
eng=open('engine_gr.js').read(); ui=open('ui_gr.js').read()
assert '</script' not in eng and '</script' not in ui
out=sh.replace('/*__ENGINE_GR__*/',eng).replace('/*__UI_GR__*/',ui)
open('boerenlab-groningen.html','w').write(out)
print(len(out))
