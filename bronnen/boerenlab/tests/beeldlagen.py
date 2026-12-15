"""Snelle regressie: bron/output en lokaal aanwezige, geldige gamebeelden."""
from pathlib import Path
import hashlib

BRON = Path(__file__).resolve().parents[1]
SITE = BRON.parents[1] / 'site'

for game, suffix, beeldmap in (
        ('sahel', '', 'boerenlab-sahel-beeld'),
        ('groningen', '_gr', 'boerenlab-beeld/groningen')):
    shell = (BRON / f'shell{suffix}.html').read_text(encoding='utf-8')
    engine = (BRON / f'engine{suffix}.js').read_text(encoding='utf-8')
    ui = (BRON / f'ui{suffix}.js').read_text(encoding='utf-8')
    suffix_marker = suffix.upper()
    output = shell.replace(f'/*__ENGINE{suffix_marker}__*/', engine).replace(f'/*__UI{suffix_marker}__*/', ui)
    pad = SITE / 'aardrijkskunde' / f'boerenlab-{game}.html'
    assert output == pad.read_text(encoding='utf-8'), f'Bron en output verschillen: {game}'
    assert 'fonts.googleapis.com' not in output and 'fonts.gstatic.com' not in output
    assert '../gedeeld/lettertypen.css' in output
    assert 'boerenlab-' in output and '-v1' in output
    bestanden = list((pad.parent / beeldmap).glob('*.webp'))
    assert bestanden, f'Geen beelden: {game}'
    for bestand in bestanden:
        data = bestand.read_bytes()
        assert data[:4] == b'RIFF' and data[8:12] == b'WEBP', bestand
        assert int.from_bytes(data[4:8], 'little') + 8 == len(data), bestand
    print(f'{game}: bron/output identiek; {len(bestanden)} geldige lokale WebP-beelden; HTML SHA256 {hashlib.sha256(output.encode()).hexdigest()[:12]}')
