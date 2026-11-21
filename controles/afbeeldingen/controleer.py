#!/usr/bin/env python3
"""Controleer de centrale catalogus zonder extra pakketten: python3 controles/afbeeldingen/controleer.py."""
import hashlib
import json
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
SITE = ROOT / 'site'
catalogus = json.loads((SITE / 'img/catalogus/afbeeldingen.json').read_text())
fouten = []
ids, paden, bronnen = set(), set(), set()
manifest = {a['pad']: a for a in json.loads((ROOT / 'overdracht/afbeeldingen-goedgekeurd-deel1.json').read_text())}
deel2 = json.loads((ROOT / 'overdracht/afbeeldingen-goedgekeurd-deel2.json').read_text())
manifest.update({a['pad']: a for a in deel2['afbeeldingen']})
herstel = json.loads((ROOT / 'overdracht/afbeeldingen-batch3-herstel.json').read_text())
# De herstelbatch vervangt voor deze twee paden expliciet het historische deel-2-manifest.
manifest.update({a['pad']: a for a in herstel['afbeeldingen']})
voorbereiding = json.loads((ROOT / 'overdracht/afbeeldingen-vanaf-plant-manifest.json').read_text())
# Alleen integriteitsgegevens overnemen; voorbereidingsstatus is geen vrijgave.
manifest.update({'img/' + a['pad']: {**a, 'sha256': a['webp_sha256']}
                 for a in voorbereiding['bestanden']})
vereist = {'id', 'onderwerp', 'categorie', 'bestandsnaam', 'pad', 'type', 'beschrijving',
           'geschikte_labs', 'gebruikt_in', 'onderwijsniveau', 'status', 'opmerkingen',
           'breedte', 'hoogte', 'bronbestand', 'bron_sha256', 'goedkeuring',
           'licentie', 'licentiestatus', 'didactisch_gebruik'}
goedgekeurde_3d = {'waterstof-rutherford-3d', 'lithium-rutherford-3d', 'stikstof-rutherford-3d-v1'}
labs = {'nask-startlab': 'natuurkunde/nask-startlab/index.html', 'stoffenlab': 'scheikunde/stoffenlab.html',
        'deeltjeslab': 'scheikunde/deeltjeslab.html', 'formulelab': 'scheikunde/formulelab.html',
        'scheidingslab': 'scheikunde/scheidingslab.html'}
for a in catalogus:
    naam = a.get('id', '?')
    def fout(tekst): fouten.append(f'{naam}: {tekst}')
    if vereist - a.keys(): fout('ontbrekende velden: ' + ', '.join(sorted(vereist - a.keys()))); continue
    if naam in ids: fout('dubbele ID')
    ids.add(naam)
    pad = a['pad']
    if not re.fullmatch(r'img/[a-z0-9/.-]+\.webp', pad) or '..' in Path(pad).parts:
        fout('onveilig of niet-relatief WebP-pad'); continue
    if pad in paden: fout('dubbel bestandspad')
    paden.add(pad)
    p = SITE / pad
    if not p.is_file(): fout('bestand ontbreekt'); continue
    data = p.read_bytes()
    if not (data[:4] == b'RIFF' and data[8:12] == b'WEBP'): fout('geen echt WebP-bestand')
    if p.name != a['bestandsnaam']: fout('bestandsnaam komt niet overeen')
    if a['status'] not in {'goedgekeurd', 'controle_nodig', 'afgekeurd'}: fout('ongeldige status')
    if a['type'] not in {'foto', 'lijntekening', 'vergelijking', '2D', '3D-render'}: fout('ongeldig type')
    if a['status'] == 'goedgekeurd' and not a['goedkeuring']: fout('goedkeuring niet onderbouwd')
    if not isinstance(a['beschrijving'], str) or not a['beschrijving'].strip():
        fout('beschrijving ontbreekt')
    elif a['beschrijving'].startswith('Vergelijking van atoommodellen, bronlabel:'):
        fout('beschrijving noemt alleen een bronlabel')
    if not a['onderwijsniveau']: fout('niveau ontbreekt')
    if pad in manifest:
        m = manifest[pad]
        if hashlib.sha256(data).hexdigest() != m['sha256']: fout('SHA256 wijkt af van vastgelegd bestand')
        if (a['breedte'], a['hoogte']) != (m['breedte'], m['hoogte']): fout('afmetingen wijken af van manifest')
        if a['bron_sha256'] != m.get('bron_sha256', m['sha256']): fout('bronhash wijkt af van manifest')
    elif min(a['breedte'], a['hoogte']) <= 0 or max(a['breedte'], a['hoogte']) > 1280: fout('ongeldige afmetingen')
    if a['status'] != 'goedgekeurd' and a['gebruikt_in']: fout('ongecontroleerd/afgekeurd beeld is leerlinggericht gekoppeld')
    if a['categorie'] == 'atoommodellen' and a['type'] == '3D-render' and a['status'] == 'goedgekeurd' and naam not in goedgekeurde_3d:
        fout('3D-atoommodel buiten expliciete goedkeuring')
    for lab in a['geschikte_labs'] + a['gebruikt_in']:
        if lab not in labs or not (SITE / labs[lab]).is_file(): fout('onbekend of ontbrekend lab ' + lab)
    if a['bron_sha256'] in bronnen: fout('identieke bron niet ontdubbeld')
    bronnen.add(a['bron_sha256'])
inventaris = json.loads((Path(__file__).parent / 'inventaris.json').read_text())
if {a['bronbestand'] for a in catalogus} != {a['bestand'] for a in inventaris['bronnen']}:
    fouten.append('Niet iedere aangeleverde bron is verantwoord in de catalogus.')
if len(catalogus) != len(inventaris['bronnen']): fouten.append('Aantal catalogusregels verschilt van het bronoverzicht.')
bestanden = {str(p.relative_to(SITE)) for mapnaam in ['labmateriaal','stoffen','mengsels','atoommodellen','proefopstellingen','veiligheid','dagelijks-leven','meten','onderzoeken','materialen','scheidingsmethoden','verschijnselen','zintuigen','hefbomen','katrollen'] for p in (SITE/'img'/mapnaam).rglob('*.webp')}
if bestanden != paden: fouten.append('WebP-bestanden en cataloguspaden verschillen.')
for lab, pad in labs.items():
    if any(lab in a['gebruikt_in'] for a in catalogus):
        inhoud = (SITE / pad).read_text()
        if 'afbeeldingen/' not in inhoud: fouten.append(lab + ': centrale bibliotheek niet geladen')
if '--git' in sys.argv:
    gevolgd = set(subprocess.check_output(['git', 'ls-files', '-z'], cwd=ROOT, text=True).split('\0'))
    for pad in paden:
        if 'site/' + pad not in gevolgd: fouten.append('Niet in Git opgenomen: ' + pad)
    print('Ook gecontroleerd: alle catalogusbeelden zijn in Git opgenomen.')
sys.path.insert(0, str(Path(__file__).parent))
from media import controleer_media
aantal_media, mediafouten = controleer_media(SITE)
fouten += mediafouten
print(f'{aantal_media} mediaregels (video\'s en draaiers) gecontroleerd.')
print(f'{len(catalogus)} catalogusregels en {len(paden)} WebP-bestanden gecontroleerd.')
for f in fouten: print('FOUT', f)
if fouten: sys.exit(1)
print('Geen fouten. Inhoudelijke opmerkingen en bronverantwoording staan in de catalogus.')
