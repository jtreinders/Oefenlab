from pathlib import Path
import shutil
src=Path(__file__).resolve().parent
dst=src.parents[1]/'site/natuurkunde/waterlab'
dst.mkdir(exist_ok=True,parents=True)
for p in src.iterdir():
 if p.suffix in ['.html','.css','.mjs']:
  (dst/(p.stem+'.js' if p.suffix=='.mjs' else p.name)).write_text(p.read_text().replace('.mjs','.js'))
print('Waterlab gebouwd:',dst)
