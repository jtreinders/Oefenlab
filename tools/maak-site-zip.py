#!/usr/bin/env python3
"""Maak een Plesk-pakket met versie en controleerbare bestandslijst; publiceert niets."""
import argparse
import hashlib
import json
from pathlib import Path
import subprocess
import zipfile

ROOT = Path(__file__).resolve().parent.parent
parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('--uit', type=Path, default=ROOT/'oefenlab-site.zip')
args = parser.parse_args()
site = ROOT/'site'
files = sorted(p for p in site.rglob('*') if p.is_file())
commit = subprocess.check_output(['git', 'rev-parse', 'HEAD'], cwd=ROOT, text=True).strip()
dirty = bool(subprocess.check_output(['git', 'status', '--porcelain', '--untracked-files=normal'], cwd=ROOT, text=True))
manifest = {
    'commit': commit,
    'werkmap_gewijzigd': dirty,
    'instructie': 'Pak de inhoud rechtstreeks uit in httpdocs. Controleer daarna versie.json op de website. Wis geen bestaande hostingbestanden.',
    'sha256': {p.relative_to(site).as_posix(): hashlib.sha256(p.read_bytes()).hexdigest()
               for p in files if p.relative_to(site).as_posix() != 'versie.json'},
}
args.uit.parent.mkdir(parents=True, exist_ok=True)
with zipfile.ZipFile(args.uit, 'w', zipfile.ZIP_DEFLATED) as archive:
    for p in files:
        if p.relative_to(site).as_posix() != 'versie.json':
            archive.write(p, p.relative_to(site).as_posix())
    # writestr met een bestandsnaam geeft anders 0600 in de ZIP op Unix.
    info = zipfile.ZipInfo('versie.json')
    info.create_system = 3
    info.external_attr = (0o100644 << 16)
    info.compress_type = zipfile.ZIP_DEFLATED
    archive.writestr(info, json.dumps(manifest, ensure_ascii=False, indent=2)+'\n')
with zipfile.ZipFile(args.uit) as archive:
    assert archive.testzip() is None
    assert 'index.html' in archive.namelist()
    assert (archive.getinfo('versie.json').external_attr >> 16) & 0o777 == 0o644, 'versie.json moet rechten 0644 hebben'
    for name, digest in manifest['sha256'].items():
        assert hashlib.sha256(archive.read(name)).hexdigest() == digest, name
print(f'{args.uit}: {len(manifest["sha256"])} sitebestanden + versie.json; commit {commit[:7]}; werkmap gewijzigd: {dirty}')
