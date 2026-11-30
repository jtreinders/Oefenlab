"""Bewijs dat nieuwe opmaak- en indelingsfouten daadwerkelijk worden afgekeurd."""
from pathlib import Path
import shutil
import subprocess
import sys
import tempfile

root = Path(__file__).resolve().parents[2]
with tempfile.TemporaryDirectory(prefix='oefenlab-audit-') as temp:
    repo = Path(temp)
    shutil.copytree(root/'site', repo/'site')
    (repo/'tools').mkdir()
    shutil.copyfile(root/'tools/controleer.py', repo/'tools/controleer.py')
    shutil.copyfile(root/'tools/logboek.py', repo/'tools/logboek.py')
    (repo/'overdracht').mkdir()
    shutil.copyfile(root/'overdracht/logboek.json', repo/'overdracht/logboek.json')
    def check(expected):
        result = subprocess.run([sys.executable, str(repo/'tools/controleer.py')], capture_output=True, text=True)
        assert result.returncode == 1 and expected in result.stdout, result.stdout+result.stderr
    # Voorheen erfde iedere nieuwe pagina in deze map de uitzondering.
    page = repo/'site/scheikunde/formulelab-extra.html'
    page.write_text('<!DOCTYPE html><html lang="nl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"></head><body><script src="../terug.js" defer></script></body></html>')
    check('formulelab-extra.html: mist gedeelde opmaak')
    page.unlink()
    kopie = repo/'site/animatie-kopie.html'
    shutil.copyfile(repo/'site/natuurkunde/straling/animatie.html', kopie)
    check('animatie-kopie.html: kopie van een Straling-bestand buiten de beveiligde map')
    kopie.unlink()
    oud = repo/'site/natuurkunde/straling/oud.js'
    oud.touch()
    check('oud.js: onverwacht bestand in de beveiligde Straling-map')
    oud.unlink()
    catalog = repo/'site/onderdelen.js'
    origineel = catalog.read_text()
    catalog.write_text(origineel.replace('natuurkunde/straling/index.html', 'natuurkunde/straling/animatie.html'))
    check('verwijs naar het toegangsscherm van Straling')
    catalog.write_text(origineel)
    catalog.write_text(catalog.read_text()+"\nwindow.ONDERDELEN.push({vak:'natuurkunde',onderwerp:'audit-onbekend',titel:'Auditcontrole'});\n")
    check('Auditcontrole: onderwerp "audit-onbekend"')
print('PASS auditregels voor stijl, catalogus en Straling wijzen regressies af')
