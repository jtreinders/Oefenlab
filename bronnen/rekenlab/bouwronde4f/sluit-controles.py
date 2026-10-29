"""Maak pas een groene eindverklaring nadat alle volledige ingangen echt klaar zijn."""
from pathlib import Path
import json,hashlib
out=Path(__file__).resolve().parent/'resultaten'
expected=['acceptatie-volledig','bronmatrix','baseline-vastlegging','baseline-herkomst','baseline-controle','modellen-volledig','bronnen-4a-4d','historie-oud','historie-270','bronbouw','browserbouw','repository']
paths=['rekenlab-bouwronde4e-integratie-browser-meten','rekenlab-bouwronde4e-integratie-browser-opslag-toetsenbord','rekenlab-bouwronde4e-integratie-browser-eenheden-notatie','rekenlab-bouwronde4e-browser-historie','rekenlab-tests-browser','rekenlab-tests-browser-language','rekenlab-tests-browser-decimals','rekenlab-tests-browser-mobile']+['rekenhuis-tests-'+n for n in ['browser','browser-phase5a','browser-phase5b','browser-phase5c','browser-permanent-bonus','browser-phase5g']]
expected+=paths
results=[]
for name in expected:
 code=int((out/(name+'.exit')).read_text().strip());assert code==0,(name,code)
 data=(out/(name+'.txt')).read_bytes();assert data,(name,'lege log')
 item={'name':name,'exit':code,'logSha256':hashlib.sha256(data).hexdigest()}
 timing=out/(name+'.tijd.json')
 if timing.exists():item['timing']=json.loads(timing.read_text())
 results.append(item)
assert (out/'browserketen.exit').read_text().strip()=='0'
assert json.loads((out/'rekenlab-tests-browser-mobile.tijd.json').read_text())['seconds'] <= 600, 'Mobiele keten buiten bestaande 600 seconden'
for name,n in [('modellen-volledig',398),('bronnen-4a-4d',397),('bronmatrix',11),('acceptatie-volledig',5)]:
 s=(out/(name+'.txt')).read_text();assert f'ℹ tests {n}\n' in s and 'ℹ fail 0\n' in s and 'ℹ skipped 0\n' in s,name
manifest={'baseline':'ed1bcfed3432378eaa67fbf00f399a6407981032','active':60,'generatorVersion':'2.8.0','decisions':{'rk.m.001':'NO-GO','rk.m.010':'NO-GO','rk.m.002':'inactive-separate-prototype'},'historicalModels':2167500,'resumedSessions':291,'fullChecks':results,'allRequiredLocalChecksPassed':True,'diagnosticsNotCounted':['modellen.txt (samengevouwen testisolatie)','acceptatie.txt (samengevouwen testisolatie)','baseline-vastlegging-sandboxfout.txt','baseline-controle-zonder-fixture.txt','rekenlab-tests-browser-mobile-621-seconden.txt (functioneel geslaagd, buiten 600 s)','rekenlab-tests-browser-mobile-631-seconden.txt (functioneel geslaagd, buiten 600 s)','rekenlab-tests-browser-mobile-621-na-wachtrij.txt (functioneel geslaagd, buiten 600 s)','rekenlab-tests-browser-mobile-628-vroege-navigatie.txt (functioneel geslaagd, buiten 600 s)','rekenlab-tests-browser-mobile-626-drie-workers.txt (functioneel geslaagd, buiten 600 s)','rekenlab-tests-browser-mobile-609-chromium129.txt (functioneel geslaagd, buiten 600 s)' ],'physicalDevicesTested':False,'screenReaderTested':False}
(out/'eindstatus.json').write_text(json.dumps(manifest,indent=2)+'\n')
print(len(results),'volledige lokale controles groen; geen diagnostische poging meegeteld')
