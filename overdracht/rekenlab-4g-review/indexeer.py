"""Build navigable indexes; observations below are the independent review notes."""
from pathlib import Path
import argparse, json

p=argparse.ArgumentParser();p.add_argument('--source',required=True,type=Path);a=p.parse_args()
here=Path(__file__).resolve().parent
data=json.loads((here/'resultaten/beelden.json').read_text())
lines=['# Beeldindex — echte visuele review','',
 '82 captures uit een nieuwe lokale Chromium-run, plus elf contactbladen voor overzicht. De contactbladen tellen niet mee als vraagbewijs. Beide vaardigheden × vijf tiers × twee vormen × twee breedtes = 40 beginvragen. Aanvullend 42 beelden met foutfeedback, hint 1/3 en de planfasen. Alle beginvragen gebruiken lengte en seed 17; massa/inhoud zijn inhoudelijk onderzocht, niet op alle breedtes gefotografeerd.','',
 'Alle elf contactbladen zijn daadwerkelijk bekeken. Daarnaast zijn volledige beelden op normale resolutie bekeken van .001 T4 beste, .010 T2 afrondfeedback, .010 T4 combineren desktop en .010 T5 verschil mobiel. Geen leerlingproef, fysieke telefoon of productie-interface.','',
 'Leesbaarheid: 17 px, lokale siteletter, voldoende regelafstand; decimale komma en vaste eenheid zichtbaar. Geen horizontale overloop, afsnijding of verborgen antwoordkeuze. Op mobiel is .001 T3/T4 een moeilijk scanbare alinea; T4 beste en T5 vragen een korte verticale scroll. Desktop past ruim. Het verschil < versus ≤ is visueel zichtbaar maar vereist voorkennis. Hints 3 tonen het antwoord; foutfeedback bij T2 toont de tegenstrijdige afrondinstructie. De planfase vermeldt expliciet de docentgrens.','',
 'De tijdelijke interface toont de publieke broncontracten zonder teksten te herschrijven of meetbeelden erbij te verzinnen. Knop-/veldopmaak is een reviewpresentatie. De metingen gelden dus voor deze presentatie, niet voor een nog te bouwen productiescherm.','',
 '## Contactbladen','']
for i in range(1,12):lines.append(f'- [Contactblad {i:02}](screenshots/contactblad-{i:02}.png)')
lines+=['','## Alle captures','', '| Beeld | Breedte | Fase | Visuele bevinding |','|---|---:|---|---|']
for i,x in enumerate(data['captures']):
 q=x['parameters'];m=x['metrics'];state=x['state'];name=Path(x['file']).name
 note='Leesbaar; eenheid en keuzes/invoer zichtbaar.'
 if q['skillId']=='rk.m.001' and q['tier']>=3:note='Lange alinea; instrumentgegevens niet snel scanbaar.'
 if q['skillId']=='rk.m.010' and q['tier']==1:note='Tekst leesbaar; er staat geen zichtbare meetschaal.'
 if q['skillId']=='rk.m.010' and q['tier']==2 and q['variant']=='afronden':note='Leesbaar, maar “Rond niet af” botst met hoofdvraag.'
 if q['skillId']=='rk.m.010' and q['tier']==4 and q['variant']=='combineren':note='Grenssymbolen zichtbaar; halfopen/gesloten subtiel.'
 if state=='hint3':note+=' Hint noemt het antwoord expliciet.'
 if state.startswith('plan') or state=='controlegeval':note+=' Docent-/controlefase herkenbaar.'
 if m['height']>900:note+=f' Volledige pagina {m["height"]} px; verticaal scrollen.'
 lines.append(f'| [{name}]({x["file"]}) | {x["viewport"]["width"]} | {state} | {note} Contactblad {i//8+1:02}. |')
lines+=['','SHA-256, viewport, promptlengte, knophoogten en overloopmetingen staan in [beelden.json](resultaten/beelden.json). Chromium '+data['version']+'. Geen browser-/HTTP-fouten of externe requests.','']
(here/'beeldindex.md').write_text('\n'.join(lines))

notes={
 ('rk.m.001',1,'grootheid'):'GO: doelclassificatie; geen instrumentbewijs.',
 ('rk.m.001',1,'koppelen'):'GO voor eenheidkoppeling; grootheid staat al in alle opties.',
 ('rk.m.001',2,'praktisch'):'GO onder expliciete getalband; andere eenheid niet fysisch fout.',
 ('rk.m.001',2,'gelijkwaardig'):'GO: kaarten afzonderlijk vergelijken; dubbele juistheid als combinatie.',
 ('rk.m.001',3,'bereik'):'GO: doelband inclusief ondergrens en stap; lange specificatiealinea.',
 ('rk.m.001',3,'resolutie'):'GO: doelband inclusief bovengrens en stap; geen nauwkeurigheidsclaim.',
 ('rk.m.001',4,'vergelijk'):'NO-GO R01: enige tweeletterpaar steeds juist; gegevens overbodig.',
 ('rk.m.001',4,'beste'):'NO-GO R01: reden met “voldoen en” steeds juist zonder tijden.',
 ('rk.m.001',5,'stapelen'):'GO alleen als docentopdracht; controlegeval geen planbewijs. Bij inhoud fysieke context verduidelijken.',
 ('rk.m.001',5,'verschil'):'GO alleen als docentopdracht; volledige voor-/naband en foutmodel onderbouwen.',
 ('rk.m.010',1,'stap'):'NO-GO R06 voor aflezen; tekstuele intervalreconstructie rekent correct.',
 ('rk.m.010',1,'waarde'):'NO-GO R06 voor aflezen; geen zichtbare schaal/aanwijzer.',
 ('rk.m.010',2,'afronden'):'NO-GO R05: “Rond niet af” bij echte afrondvraag. Rekenregel correct.',
 ('rk.m.010',2,'rapportage'):'Afzonderlijk bruikbaar; volledige tier NO-GO door andere vorm. Geen significante-cijferbewijs.',
 ('rk.m.010',3,'interval'):'Afzonderlijk GO: totale gesloten foutband; exacte eindpunten invoeren.',
 ('rk.m.010',3,'mogelijk'):'NO-GO R02: Ja/Nee-minderheid voorspelt juist antwoord.',
 ('rk.m.010',4,'combineren'):'NO-GO R03: breedste halfopen optie verraadt juist antwoord; wiskunde correct.',
 ('rk.m.010',4,'budget'):'Afzonderlijk GO: inverse 2×resterende foutmarge; hele tier NO-GO.',
 ('rk.m.010',5,'verschil'):'NO-GO R04: grensinterval wordt voorgegeven; alleen teken en conclusie nodig.',
 ('rk.m.010',5,'instrument'):'NO-GO R04: tweede verschillende resolutie verraadt keuze; budgetwiskunde klopt.',
}
examples=json.loads((a.source/'bronnen/rekenlab/bouwronde4g/voorbeelden.json').read_text())
assert len(examples)==120
lines=['# Reviewnotities bij alle 120 docentvoorbeelden','',
 'Bron: PR #291, bb4d337dff022eb181699b3cd4a308ee56e1ed3b. De volledige prompts, opties, antwoorden, uitleg en hints zijn gelezen in de bronvoorbeelden en vergeleken met de makers, leerdoelen en het orakel. Deze tabel legt per voorbeeld de beoordelingsgrens vast; dezelfde taakvorm kan terecht dezelfde kritiek hebben in drie grootheden. Dit zijn geen 120 unieke fouttypen en geen docentacceptatie.','',
 'Alle 120 voorbeelden zijn opnieuw gegenereerd via `voorbeelden.mjs --check`; de bronmatrix is apart herhaald. De eigen tegenvoorbeelden importeren dat orakel niet. Antwoord bij T5 .001 hieronder betreft uitsluitend het controlegeval. Het eigen meetplan blijft apart te beoordelen.','',
 '| Bronnummer | Vaardigheid/tier | Vorm/grootheid | Seed | Bronantwoord | Onafhankelijk oordeel |',
 '|---:|---|---|---:|---|---|']
for i,x in enumerate(examples,1):
 key=(x['skillId'],x['tier'],x['variant'])
 assert key in notes
 lines.append(f'| {i} | {x["skillId"]} T{x["tier"]} | {x["variant"]}/{x["structure"]} | {x["seed"]} | {x["correct"]} | {notes[key]} |')
lines+=['','## Spreiding en grenzen','',
 'De 120 voorbeelden hebben 120 verschillende eerste-faseprompts en 114 canonieke inhoudssleutels. Voorbeelden met dezelfde seed zijn over grootheden vaak dezelfde rekenstructuur met een andere eenheid. Ze bewijzen dus geen drie verschillende denkhandelingen. De twee gekozen seeds voor equivalente kaarten geven in de bronvoorbeelden steeds A en B; de bredere bronmatrix genereert wel Alleen A en Alleen B. Bij T5 verschil .010 tonen de twee voorbeelden per grootheid overlap en raakpunt, maar geen strikt positieve ondergrens; de eigen aanvallen 010-16/17/18 dekken alle drie gevallen met werkelijk gegenereerde seeds. Het voorbeeldpakket alleen zou voor die grensdekking onvoldoende zijn.','',
 'Hints 3 geven in alle taakfamilies het antwoord. Hints 2 bij .001 T3/T4 laten weinig zelfstandige beslissing over; wijs daarop in de leerlijn en sluit geholpen antwoorden uit. Correcte, maar niet aangeboden eenheden of open-planalternatieven zijn afzonderlijk beoordeeld in de tegenvoorbeelden en het rapport.','']
(here/'docentvoorbeelden-review.md').write_text('\n'.join(lines))
print('Beeldindex: 82 captures; voorbeeldnotities: 120 rijen.')
