from pathlib import Path
import json,re
root=Path(__file__).resolve().parents[3]
source=root/'bronnen/waterlab'
site=root/'site/natuurkunde/waterlab'
for f in source.iterdir():
 if f.suffix in ['.html','.mjs','.css']:
  target=site/(f.stem+'.js' if f.suffix=='.mjs' else f.name)
  assert target.read_text()==f.read_text().replace('.mjs','.js'),f
text='\n'.join(p.read_text() for p in site.iterdir())
for forbidden in ['NOVA','Malmberg','boekpagina','hoofdstuknummer']:
 assert forbidden.lower() not in text.lower(),forbidden
catalog=json.loads((root/'site/img/catalogus/afbeeldingen.json').read_text())
used=['thermometer-lijntekening','thermometer-vergelijking']
for id in used:
 image=next(x for x in catalog if x['id']==id)
 assert image['status']=='goedgekeurd'
 assert (root/'site'/image['pad']).is_file()
 assert image['pad'] in text
assert 'aggregatietoestanden-water.webp' not in text
assert len(re.findall('data-tab=',(source/'index.html').read_text()))==3
print('Bron/site gelijk; methode-onafhankelijk; twee goedgekeurde herkenningsbeelden; drie werkvormen.')
