from pathlib import Path
import argparse
p = Path(__file__).resolve().parent
parser = argparse.ArgumentParser(description='Bouw uitsluitend Hefbomen en katrollen.')
parser.add_argument('--check', action='store_true')
args = parser.parse_args()
html = (p/'shell.html').read_text().replace('/* STYLE */', (p/'style.css').read_text()).replace('/* MODEL */', (p/'model.js').read_text()).replace('// SCRIPT', (p/'app.js').read_text()).replace('/* LICHAAM */', (p/'lichaam.js').read_text())
out = p.parents[2]/'site/natuurkunde/hefbomen-katrollen.html'
if args.check:
    assert out.read_text() == html, 'Leerlingpagina wijkt af van de bouwbronnen'
else:
    out.write_text(html)
