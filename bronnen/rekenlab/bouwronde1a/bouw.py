"""Deterministische kopie van canonieke bronnen naar de statische Rekenlab-app.
Geen bouwstap op de server. --check verifieert dat bron en distributie gelijk zijn.
"""
from pathlib import Path
import argparse
BASE=Path(__file__).resolve().parents[3]
SOURCE=BASE/'bronnen/rekenlab'
TARGET=BASE/'site/wiskunde/rekenlab/getallen'
FILES=['bouwronde1b/generators.mjs','getalbegrip/getalnamen.mjs','getalbegrip/rk-g-002-lezen-schrijven.mjs','getalbegrip/rk-g-005-getallenlijn.mjs','bouwronde1a/generators.mjs','getalbegrip/gemeenschappelijk.mjs','getalbegrip/rk-g-003-plaatswaarde.mjs','getalbegrip/rk-g-004-vergelijken-ordenen.mjs','getalbegrip/rk-g-006-afronden.mjs','optellen-aftrekken/gemeenschappelijk.mjs']
def build(check=False):
 for name in FILES:
  text=(SOURCE/name).read_text(encoding='utf-8-sig')
  if name.startswith('bouwronde1b/'):
   dest=TARGET/'reading.mjs';text=text.replace("'../getalbegrip/","'./getalbegrip/").replace("'../optellen-aftrekken/","'./optellen-aftrekken/")
  elif name.startswith('bouwronde1a/'):
   dest=TARGET/'generators.mjs';text=text.replace("'../getalbegrip/","'./getalbegrip/").replace("'../optellen-aftrekken/","'./optellen-aftrekken/")
  else:
   dest=TARGET/name;text=text.replace("'../../../site/wiskunde/rekenlab/","'../../")
  text='// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.\n'+text
  if check:
   if not dest.exists() or dest.read_text(encoding='utf-8')!=text:raise ValueError('Distributie wijkt af: '+str(dest))
  else:dest.parent.mkdir(parents=True,exist_ok=True);dest.write_text(text,encoding='utf-8',newline='\n')
if __name__=='__main__':
 parser=argparse.ArgumentParser();parser.add_argument('--check',action='store_true');build(parser.parse_args().check);print('10 bron-/distributiebestanden in orde')
