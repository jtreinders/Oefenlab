"""Bouw zonder externe pakketten. Publicatie heeft geen bouwstap nodig."""
from pathlib import Path
import re,json,shutil
HERE=Path(__file__).resolve().parent
ROOT=HERE.parent.parent
TARGET=ROOT/'site/natuurkunde/stoffenonderzoekslab'
TARGET.mkdir(parents=True,exist_ok=True)
for name in ['index.html','style.css','engine.mjs','data.mjs','app.mjs','view2d.mjs','view3d.mjs']:
    shutil.copyfile(HERE/name,TARGET/name)
source=(ROOT/'bronnen/stoffenlab/src/ghs.js').read_text(encoding='utf-8')
ghs=json.loads(re.search(r'const GHS=(\{.*?\});',source,re.S).group(1))
(TARGET/'ghs.mjs').write_text('export const GHS='+json.dumps({k:ghs[k] for k in ['ontvlambaar','giftig','schadelijk']},ensure_ascii=False)+';\n',encoding='utf-8')
print('Gebouwd:',TARGET)
