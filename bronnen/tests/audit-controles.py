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
    def check(expected):
        result = subprocess.run([sys.executable, str(repo/'tools/controleer.py')], capture_output=True, text=True)
        assert result.returncode == 1 and expected in result.stdout, result.stdout+result.stderr
    # Voorheen erfde iedere nieuwe pagina in deze map de uitzondering.
    page = repo/'site/scheikunde/formulelab-extra.html'
    page.write_text('<!DOCTYPE html><html lang="nl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"></head><body><script src="../terug.js" defer></script></body></html>')
    check('formulelab-extra.html: mist gedeelde opmaak')
    page.unlink()
    catalog = repo/'site/onderdelen.js'
    catalog.write_text(catalog.read_text()+"\nwindow.ONDERDELEN.push({vak:'natuurkunde',onderwerp:'audit-onbekend',titel:'Auditcontrole'});\n")
    check('Auditcontrole: onderwerp "audit-onbekend"')
print('PASS nieuwe stijluitzondering en onbekend onderwerp worden afgekeurd')
