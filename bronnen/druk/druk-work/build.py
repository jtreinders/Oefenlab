from pathlib import Path
p=Path(__file__).parent
s=(p/'shell.html').read_text().replace('/* STYLE */',(p/'style.css').read_text()).replace('// SCRIPT',(p/'app.js').read_text())
(p.parent/'druk-deliverables/natuurkunde/druk.html').write_text(s)
