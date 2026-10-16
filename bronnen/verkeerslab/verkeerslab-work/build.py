from pathlib import Path
p=Path(__file__).parent
html=(p/'shell.html').read_text().replace('/* APP_STYLE */',(p/'style.css').read_text()).replace('// APP_SCRIPT',(p/'app.js').read_text())
(p.parent/'verkeerslab-deliverables/natuurkunde/verkeerslab.html').write_text(html)
