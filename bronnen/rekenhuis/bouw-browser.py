#!/usr/bin/env python3
"""Spiegel de canonieke modules als .js voor statische hosts zonder .mjs-MIME.

Geen bundler of serverbouwstap: relatieve imports en de worker blijven modules.
"""
from pathlib import Path
import argparse

ROOT = Path(__file__).resolve().parents[2] / 'site/wiskunde/rekenhuis'
TARGET = ROOT / 'browser'

def build(check=False):
    expected = set()
    for source in sorted(ROOT.rglob('*.mjs')):
        if TARGET in source.parents:
            continue
        dest = TARGET / source.relative_to(ROOT).with_suffix('.js')
        expected.add(dest)
        content = '// Gegenereerd door bronnen/rekenhuis/bouw-browser.py; wijzig de .mjs-bron.\n' + source.read_text(encoding='utf-8').replace('.mjs', '.js')
        if check:
            if not dest.exists() or dest.read_text(encoding='utf-8') != content:
                raise ValueError('Browserdistributie wijkt af: ' + str(dest))
        else:
            dest.parent.mkdir(parents=True, exist_ok=True)
            dest.write_text(content, encoding='utf-8', newline='\n')
    extra = set(TARGET.rglob('*.js')) - expected
    if extra:
        raise ValueError('Onverwachte browserbestanden: ' + str(extra))
    print(f'{len(expected)} browsermodules in orde')

if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('--check', action='store_true')
    build(parser.parse_args().check)
