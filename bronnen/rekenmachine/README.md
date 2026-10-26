# Rekenmachine — originele bouwbestanden

De definitieve HTML staat in ../../site/wiskunde/rekenmachine.html. Alle bronnen zijn ongewijzigd overgenomen. Python 3 volstaat voor de bouw.

Voer vanuit deze map uit:

```sh
mkdir -p site/wiskunde
python3 build.py
```

Uitvoer: site/wiskunde/rekenmachine.html **binnen deze bronnenmap**, niet automatisch de repository-site. Het script leest upload/Rekenmachine-bord(2).html, plus_patch.py en help.js. De reconstructie met deze bestanden is byte-identiek gecontroleerd aan de laatste oplevering.

help-data.js en help-runtime.js zijn ook bewaard als ontwikkelbronnen, maar NIET simpel samenvoegen ter vervanging van help.js: die samenvoeging reproduceert de geleverde versie niet. De huidige build.py + help.js is de gecontroleerde bouwroute.

De Python-patch kan een SyntaxWarning over een escape geven; dit is tijdens overdracht niet gewijzigd. De bouw slaagde in de gebruikte omgeving.

verify-plus.cjs en final-check.cjs zijn oorspronkelijke browsercontroles; plus-test-results.json en verification-latest.json zijn bewaarde rapporten. De scripts verwachten Playwright, een oude lokale Chromium-installatie, een pad onder /tmp/rekenhelp-test en een HTTP-server op localhost:8000 met /site/. Ze zijn niet direct draagbaar naar iedere computer. Ze zijn als controlehistorie behouden, niet als kant-en-klare CI. Voor opnieuw uitvoeren in een volgend project moeten de omgevingspaden bewust worden aangepast. Geen browser of node_modules meegeleverd. Zie de overdracht voor de historische testdekking.
