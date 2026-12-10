"""Deterministische kopie van canonieke bronnen naar de statische Rekenlab-app.
Geen bouwstap op de server. --check verifieert dat bron en distributie gelijk zijn.
"""
from pathlib import Path
import argparse
BASE=Path(__file__).resolve().parents[3]
SOURCE=BASE/'bronnen/rekenlab'
TARGET=BASE/'site/wiskunde/rekenlab/getallen'
FILES=['bouwronde1b/generators.mjs','getalbegrip/getalnamen.mjs','getalbegrip/rk-g-002-lezen-schrijven.mjs','getalbegrip/rk-g-005-getallenlijn.mjs','bouwronde1a/generators.mjs','getalbegrip/gemeenschappelijk.mjs','getalbegrip/rk-g-003-plaatswaarde.mjs','getalbegrip/rk-g-004-vergelijken-ordenen.mjs','getalbegrip/rk-g-006-afronden.mjs','optellen-aftrekken/gemeenschappelijk.mjs']
FILES += [str(p.relative_to(SOURCE)) for folder in ('bouwronde2a','bouwronde2b') for p in sorted((SOURCE/folder).glob('*.mjs')) if p.name not in ('index.mjs','voorbeelden.mjs')]
FILES += ['bouwronde2a/index.mjs']
FILES += ['bouwronde4a/'+name for name in ('runtime.mjs','rk-v-001.mjs','rk-v-002.mjs','rk-v-003.mjs','rk-v-004.mjs')]
FILES += ['bouwronde4b/'+name for name in ('runtime.mjs','gemeenschappelijk.mjs','rk-v-005.mjs','rk-v-007.mjs','rk-v-008.mjs')]
FILES += ['bouwronde4c/'+name for name in ('runtime.mjs','gemeenschappelijk.mjs','procenttaken.mjs','rk-v-009.mjs','rk-v-010.mjs','rk-v-011.mjs','rk-v-012.mjs','rk-v-013.mjs')]
FILES += ['bouwronde4d/'+name for name in ('runtime.mjs','gemeenschappelijk.mjs','rk-v-014.mjs','rk-v-015.mjs','rk-v-016.mjs','rk-v-017.mjs','rk-v-018.mjs')]
FILES += ['bouwronde4e/'+name for name in ('runtime.mjs','gemeenschappelijk.mjs','rk-m-003.mjs','rk-m-004.mjs','rk-m-005.mjs','rk-m-006.mjs','rk-m-007.mjs','rk-m-021.mjs','rk-v-024.mjs','rk-v-025.mjs')]
FILES += ['bouwronde4h/'+name for name in ('meetprecisie.mjs','schaal.mjs','schaalgegevens.mjs')]
FILES += ['meetprecisie-integratie/runtime.mjs']
FILES += ['bouwronde4j/'+name for name in ('index.mjs','contract.mjs')]
FILES += ['integratie4l/runtime.mjs']
FILES += ['bouwronde4m/index.mjs','integratie4m/runtime.mjs']
FILES += ['integratie4n/runtime.mjs','bouwronde4n/rk-g-024.mjs','bouwronde4n/rk-g-054.mjs']
FILES += ['integratie4o/runtime.mjs','integratie4o/rk-g-025.mjs']
FILES += ['bouwronde4p/'+name for name in ('geometrie.mjs','figuur.mjs','opgave.mjs','rk-m-011.mjs','rk-m-012.mjs','rk-m-025.mjs','rk-m-026.mjs')]
FILES += ['integratie4p/runtime.mjs','integratie4p/geometry-ui.mjs']
FILES += ['bouwronde4q/'+name for name in (
 'gegevens.mjs','index.mjs','invoer.mjs','onderdelen.css','onderdelen.mjs',
 'rk-b-003.mjs','rk-b-020.mjs','rk-b-021.mjs','rk-b-026.mjs'
)]
FILES += ['bouwronde4s-a/'+name for name in (
 'beeld.mjs','opgave.mjs','index.mjs','rk-m-020.mjs','rk-m-022.mjs','rk-m-013.mjs','rk-m-014.mjs'
)]
FILES += ['bouwronde4s-b/'+name for name in (
 'beeld.mjs','lichamen.mjs','index.mjs','weergave.mjs','rk-m-017.mjs','rk-v-019.mjs',
 'rk-m-030.mjs','rk-b-030.mjs'
)]
FILES += ['integratie4s/'+name for name in ('runtime.mjs','ui.mjs','onderdelen.css')]
FILES += ['bouwronde4t-a/'+name for name in (
 'beeld.mjs','index.mjs','rk-g-001.mjs','rk-g-018.mjs','rk-g-050.mjs','rk-v-006.mjs'
)]
FILES += ['bouwronde4t-b/'+name for name in (
 'beeld.mjs','index.mjs','rk-m-018.mjs','rk-m-031.mjs','rk-b-005.mjs','rk-b-031.mjs'
)]
FILES += ['integratie4t/'+name for name in ('runtime.mjs','ui.mjs','onderdelen.css')]
FILES += ['bouwronde4u-a/'+name for name in ('index.mjs','rk-g-019.mjs','rk-g-020.mjs','rk-v-022.mjs','rk-b-001.mjs')]
FILES += ['bouwronde4u-b/'+name for name in ('beeld.mjs','index.mjs','rk-m-032.mjs','rk-b-032.mjs','rk-b-039.mjs')]
FILES += ['integratie4u/'+name for name in ('runtime.mjs','ui.mjs','onderdelen.css')]
FILES += ['bouwronde4v-a/'+name for name in ('beeld.mjs','index.mjs','rk-g-010.mjs','rk-v-023.mjs','rk-m-023.mjs','rk-b-028.mjs')]
FILES += ['bouwronde4v-b/'+name for name in ('beeld.mjs','index.mjs','rk-g-014.mjs','rk-v-020.mjs','rk-m-033.mjs','rk-b-006.mjs')]
FILES += ['integratie4v/'+name for name in ('runtime.mjs','ui.mjs','onderdelen.css')]
FILES += ['bouwronde4x-a/'+name for name in ('index.mjs','rk-g-047.mjs','rk-g-048.mjs','rk-g-049.mjs','rk-v-021.mjs','rk-v-026.mjs')]
FILES += ['bouwronde4x-b/'+name for name in ('index.mjs','rk-g-051.mjs','rk-g-052.mjs','rk-g-053.mjs')]
FILES += ['bouwronde4y-a/'+name for name in ('index.mjs','rk-g-017.mjs','rk-b-002.mjs','rk-b-008.mjs','rk-b-009.mjs')]
FILES += ['bouwronde4y-b/'+name for name in ('index.mjs','grafiek.mjs','rk-b-011.mjs','rk-b-012.mjs','rk-b-013.mjs')]
FILES += ['integratie4x/runtime.mjs']
FILES += [f'bouwronde4z-{pakket}/{naam}.mjs' for pakket in ('a','b') for naam in ('index','uitleg')]
FILES += ['integratie4z/'+naam for naam in ('runtime.mjs','beeld.mjs')]
FILES += [f'bouwronde5a-{pakket}/{naam}.mjs' for pakket in ('a','b') for naam in ('index','uitleg')]
FILES += ['integratie5a/'+naam for naam in ('runtime.mjs','ruimtebeeld.mjs')]
FILES += [f'bouwronde5b-{pakket}/{naam}.mjs' for pakket in ('a','b') for naam in ('index','uitleg')]
FILES += ['integratie5b/'+naam for naam in ('runtime.mjs','grafiekmodel.mjs','cirkeldiagram.mjs')]
FILES += [f'bouwronde5c-{pakket}/{naam}.mjs' for pakket in ('a','b') for naam in ('index','uitleg')]
FILES += ['integratie5c/'+naam for naam in ('runtime.mjs','modelbeeld.mjs')]
FILES += ['bouwronde5d-a/index.mjs','bouwronde5d-a/uitleg.mjs','integratie5d/runtime.mjs']
FILES += ['open-antwoorden/'+naam for naam in ('assessment.mjs','archive.mjs','storage.mjs','ui.mjs','open-antwoorden.css','leerling.html')]
FILES += ['bouwronde4i/'+naam for naam in ('review-record.mjs','rubric.mjs')]
FILES += ['schatten-prototype/'+naam for naam in ('contract.mjs','tasks.mjs')]
def build(check=False):
 for name in FILES:
  text=(SOURCE/name).read_text(encoding='utf-8-sig')
  if name.startswith(('open-antwoorden/','schatten-prototype/')) or name in ('bouwronde4i/review-record.mjs','bouwronde4i/rubric.mjs'):
   dest=TARGET.parent/'open-antwoorden'/Path(name).name
   if dest.name=='leerling.html':dest=dest.with_name('index.html')
   for folder in ('bouwronde4i','schatten-prototype'):
    text=text.replace(f"'../{folder}/","'./")
  elif name.startswith(('bouwronde5d-a/','integratie5d/')):
   dest=TARGET.parent/'opgaven5d'/Path(name).name
   text=text.replace('../bouwronde5d-a/','./').replace('../bouwronde4s-a/','../opgaven4s/a/')
  elif name.startswith(('bouwronde5c-a/','bouwronde5c-b/','integratie5c/')):
   folder=Path(name).parent.name
   dest=TARGET.parent/'opgaven5c'
   if folder.startswith('bouwronde'):dest/=folder[-1]
   dest/=Path(name).name
   for pakket in ('a','b'):
    text=text.replace(f"'../bouwronde5c-{pakket}/",f"'./{pakket}/")
   if folder.startswith('bouwronde'):
    text=text.replace("'../bouwronde4s-a/","'../../opgaven4s/a/")
    text=text.replace("'../bouwronde4q/","'../../gegevens4q/")
  elif name.startswith(('bouwronde5b-a/','bouwronde5b-b/','integratie5b/')):
   folder=Path(name).parent.name
   dest=TARGET.parent/'opgaven5b'
   if folder.startswith('bouwronde'):dest/=folder[-1]
   dest/=Path(name).name
   for pakket in ('a','b'):
    text=text.replace(f"'../bouwronde5b-{pakket}/",f"'./{pakket}/")
   if folder.startswith('bouwronde'):
    text=text.replace("'../bouwronde4s-a/","'../../opgaven4s/a/")
    text=text.replace("'../bouwronde4q/","'../../gegevens4q/")
  elif name.startswith(('bouwronde5a-a/','bouwronde5a-b/','integratie5a/')):
   folder=Path(name).parent.name
   dest=TARGET.parent/'opgaven5a'
   if folder.startswith('bouwronde'):dest/=folder[-1]
   dest/=Path(name).name
   for pakket in ('a','b'):
    text=text.replace(f"'../bouwronde5a-{pakket}/",f"'./{pakket}/")
   if folder.startswith('bouwronde'):
    text=text.replace("'../bouwronde4s-a/","'../../opgaven4s/a/")
  elif name.startswith(('bouwronde4z-a/','bouwronde4z-b/','integratie4z/')):
   folder=Path(name).parent.name
   dest=TARGET.parent/'opgaven4z'
   if folder.startswith('bouwronde'):dest/=folder[-1]
   dest/=Path(name).name
   for pakket in ('a','b'):
    text=text.replace(f"'../bouwronde4z-{pakket}/",f"'./{pakket}/")
   if folder.startswith('bouwronde'):
    text=text.replace("'../bouwronde4s-a/","'../../opgaven4s/a/")
    text=text.replace("'../bouwronde4q/","'../../gegevens4q/")
  elif name.startswith(('bouwronde4t-a/','bouwronde4t-b/','integratie4t/','bouwronde4u-a/','bouwronde4u-b/','integratie4u/','bouwronde4v-a/','bouwronde4v-b/','integratie4v/','bouwronde4x-a/','bouwronde4x-b/','integratie4x/','bouwronde4y-a/','bouwronde4y-b/')):
   folder=Path(name).parent.name
   ronde=folder.removeprefix('bouwronde').removeprefix('integratie').split('-')[0]
   integratie=folder.startswith('integratie')
   dest=TARGET.parent/f'opgaven{ronde}'
   if not integratie:dest/=folder[-1]
   dest/=Path(name).name
   if integratie:
    text=text.replace(f"'../bouwronde{ronde}-a/","'./a/").replace(f"'../bouwronde{ronde}-b/","'./b/")
    text=text.replace("'../bouwronde4s-a/","'../opgaven4s/a/")
    if ronde=='4x':text=text.replace("'../bouwronde4y-a/","'../opgaven4y/a/").replace("'../bouwronde4y-b/","'../opgaven4y/b/")
   else:
    text=text.replace("'../../../site/wiskunde/rekenlab/","'../../").replace("'../bouwronde4s-a/","'../../opgaven4s/a/").replace("'../bouwronde4s-b/","'../../opgaven4s/b/").replace("'../bouwronde4q/","'../../gegevens4q/")
    text=text.replace("'../bouwronde4m/","'../../rekenen4m/").replace("'../bouwronde4j/","'../../rekenen4j/")
  elif name.startswith(('bouwronde4s-a/','bouwronde4s-b/','integratie4s/')):
   folder=Path(name).parent.name
   dest=TARGET.parent/'opgaven4s'
   if folder!='integratie4s':dest/=folder[-1]
   dest/=Path(name).name
   if folder=='integratie4s':
    text=text.replace("'../bouwronde4s-a/","'./a/").replace("'../bouwronde4s-b/","'./b/")
   else:
    text=text.replace("'../../../site/wiskunde/rekenlab/","'../../").replace("'../bouwronde4s-a/","'../a/").replace("'../bouwronde4q/","'../../gegevens4q/")
  elif name.startswith('bouwronde4q/'):
   dest=TARGET.parent/'gegevens4q'/Path(name).name
   text=text.replace("'../../../site/wiskunde/rekenlab/","'../")
  elif name.startswith(('bouwronde4p/','integratie4p/')):
   dest=TARGET.parent/'meetkunde4p'/Path(name).name
   text=text.replace("'../../../site/wiskunde/rekenlab/","'../").replace("'../bouwronde4p/","'./")
  elif name.startswith('integratie4o/'):
   dest=TARGET.parent/'breuken4o'/Path(name).name
   text=text.replace("'../../../site/wiskunde/rekenlab/","'../").replace("'../bouwronde4b/","'../verhoudingen4b/").replace("'../bouwronde2a/","'../kommagetallen/bouwronde2a/")
  elif name.startswith(('bouwronde4n/','integratie4n/')):
   dest=TARGET.parent/'breuken4n'/Path(name).name
   text=text.replace("'../bouwronde4n/","'./")
  elif name.startswith(('bouwronde4m/','integratie4m/')):
   dest=TARGET.parent/'rekenen4m'/Path(name).name
   text=text.replace("'../bouwronde4m/index.mjs'","'./index.mjs'")
  elif name.startswith(('bouwronde4j/','integratie4l/')):
   dest=TARGET.parent/'rekenen4j'/Path(name).name
   text=text.replace("'../../../site/wiskunde/rekenlab/","'../").replace("'../bouwronde4b/","'../verhoudingen4b/").replace("'../bouwronde4j/index.mjs'","'./index.mjs'")
  elif name.startswith(('bouwronde4h/','meetprecisie-integratie/')):
   dest=TARGET.parent/'meetprecisie'/Path(name).name
   text=text.replace("'../bouwronde4g/gemeenschappelijk.mjs'","'../meten4e/gemeenschappelijk.mjs'").replace("'../bouwronde4h/meetprecisie.mjs'","'./meetprecisie.mjs'").replace("'../../../site/wiskunde/rekenlab/","'../")
  elif name.startswith('bouwronde4e/'):
   dest=TARGET.parent/'meten4e'/Path(name).name
   text=text.replace("'../../../site/wiskunde/rekenlab/","'../").replace("'../bouwronde2a/","'../kommagetallen/bouwronde2a/")
  elif name.startswith('bouwronde4d/'):
   dest=TARGET.parent/'procentverandering4d'/Path(name).name
   text=text.replace("'../bouwronde4b/","'../verhoudingen4b/")
  elif name.startswith('bouwronde4c/'):
   dest=TARGET.parent/'procenten4c'/Path(name).name
   text=text.replace("'../bouwronde4b/","'../verhoudingen4b/")
  elif name.startswith('bouwronde4b/'):
   dest=TARGET.parent/'verhoudingen4b'/Path(name).name
   text=text.replace("'../../../site/wiskunde/rekenlab/","'../").replace("'../bouwronde2a/","'../kommagetallen/bouwronde2a/")
  elif name.startswith('bouwronde4a/'):
   dest=TARGET.parent/'verhoudingen'/Path(name).name
   text=text.replace("'../../../site/wiskunde/rekenlab/","'../").replace("'../bouwronde2a/","'../kommagetallen/bouwronde2a/")
  elif name.startswith(('bouwronde2a/','bouwronde2b/')):
   dest=TARGET.parent/'kommagetallen'/name
   text=text.replace("'../../../site/wiskunde/rekenlab/","'../../").replace("'../optellen-aftrekken/","'../../getallen/optellen-aftrekken/")
  elif name.startswith('bouwronde1b/'):
   dest=TARGET/'reading.mjs';text=text.replace("'../getalbegrip/","'./getalbegrip/").replace("'../optellen-aftrekken/","'./optellen-aftrekken/")
  elif name.startswith('bouwronde1a/'):
   dest=TARGET/'generators.mjs';text=text.replace("'../getalbegrip/","'./getalbegrip/").replace("'../optellen-aftrekken/","'./optellen-aftrekken/")
  else:
   dest=TARGET/name;text=text.replace("'../../../site/wiskunde/rekenlab/","'../../")
  notice='Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.'
  if dest.suffix=='.html':text=text.replace('<html lang=',f'<!-- {notice} -->\n<html lang=',1)
  else:text=(f'/* {notice} */\n' if dest.suffix=='.css' else f'// {notice}\n')+text
  if check:
   if not dest.exists() or dest.read_text(encoding='utf-8')!=text:raise ValueError('Distributie wijkt af: '+str(dest))
  else:dest.parent.mkdir(parents=True,exist_ok=True);dest.write_text(text,encoding='utf-8',newline='\n')
if __name__=='__main__':
 parser=argparse.ArgumentParser();parser.add_argument('--check',action='store_true');build(parser.parse_args().check);print(f'{len(FILES)} bron-/distributiebestanden in orde')
