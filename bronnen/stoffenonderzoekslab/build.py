"""Bouw zonder externe pakketten. Publicatie heeft geen bouwstap nodig."""
from pathlib import Path
import re,json,shutil,sys
# Gearchiveerd (8-11-2026): dit lab is opgegaan in Stoffen (onderbouw). Bouwen zet de oude app
# terug over de doorverwijspagina in site/. Daarom stopt het script, tenzij --forceer is meegegeven.
if '--forceer' not in sys.argv:
    sys.exit('Gestopt: het Stoffenonderzoekslab is gearchiveerd. Bouwen overschrijft de doorverwijspagina '
             'site/natuurkunde/stoffenonderzoekslab/index.html. Zie BOUWEN.md. Toch bouwen? Gebruik --forceer.')
HERE=Path(__file__).resolve().parent
ROOT=HERE.parent.parent
TARGET=ROOT/'site/natuurkunde/stoffenonderzoekslab'
TARGET.mkdir(parents=True,exist_ok=True)
for name in ['index.html','style.css','engine.mjs','data.mjs','app.mjs','view2d.mjs','view3d.mjs','research.mjs','research-ui.mjs','practice.mjs']:
    shutil.copyfile(HERE/name,TARGET/name)
    # Bewaar bestaande URL's. De app gebruikt daarnaast .js: de Plesk-hosting
    # levert .mjs zonder JavaScript Content-Type, wat module-imports blokkeert.
    if name.endswith('.mjs'):
        (TARGET/name.replace('.mjs','.js')).write_text(
            (HERE/name).read_text(encoding='utf-8').replace('.mjs\'', '.js\''), encoding='utf-8')
source=(ROOT/'bronnen/stoffenlab/src/ghs.js').read_text(encoding='utf-8')
ghs=json.loads(re.search(r'const GHS=(\{.*?\});',source,re.S).group(1))
(TARGET/'ghs.mjs').write_text('export const GHS='+json.dumps({k:ghs[k] for k in ['ontvlambaar','giftig','schadelijk']},ensure_ascii=False)+';\n',encoding='utf-8')
shutil.copyfile(TARGET/'ghs.mjs',TARGET/'ghs.js')
shutil.copyfile(HERE/'start.js',TARGET/'start.js')
print('Gebouwd:',TARGET)
