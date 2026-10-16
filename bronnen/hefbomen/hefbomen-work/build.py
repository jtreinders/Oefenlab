from pathlib import Path
p=Path(__file__).parent
html=(p/'shell.html').read_text().replace('/* STYLE */',(p/'style.css').read_text()).replace('// SCRIPT',(p/'app.js').read_text())
(p.parent/'hefbomen-deliverables/natuurkunde/hefbomen-katrollen.html').write_text(html)
