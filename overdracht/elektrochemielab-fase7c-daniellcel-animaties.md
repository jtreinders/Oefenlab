# Fase 7c — Daniellcel: halfreactiekeuze en ionenanimatie

## In PR #201, op de actuele integratiebranch
`bronnen/elektrochemielab/daniellcel-prototype.html` is bijgewerkt.

- Twee keuzemenu's voor linker- en rechterhalfreactie, elk met oxidatie- en reductiemogelijkheid voor respectievelijk Zn en Cu.
- De celanimatie is alleen vrijgegeven als beide reacties corresponderen met de **stroomleverende** Daniellcel (Zn oxideert, Cu²⁺ reduceert) én de draad en zoutbrug zijn aangesloten.
- Gericht commentaar bij niet-ingevulde of fout gekozen halfreacties. Er wordt geen vals werkende cel getoond.
- Electronendeeltjes bewegen langs het uitwendige SVG-traject van Zn naar Cu.
- Chloridedeeltjes bewegen langs een eigen SVG-pad van het midden van de zoutbrug naar de zinkhalfcel; kaliumdeeltjes langs een apart pad naar de koperhalfcel.
- Alle drie paden gebruiken één gepauzeerde/hervatbare `requestAnimationFrame`-lus. De reeds aanwezige play/pauze- en reduced-motion-instellingen blijven van kracht.
- De module is bewust op `bronnen/` gebleven; er is geen wijziging in gepubliceerde websitebestanden.

## Referentiegebruik
`site/gedeeld/animatie-bediening.js` en `site/gedeeld/uitleg-animatie.js` zijn geraadpleegd. Hun principes (pauzeren en het respecteren van verminderde beweging) zijn meegenomen. Hun bestaande globale animatie-engine is **niet** afhankelijk gemaakt van dit standalone prototype; dit voorkomt conflicten met het gedeelde domein. Beide referentiebestanden zijn ongemoeid gelaten.

## Teststatus
Na de laatste GitHub-commit zijn de twee select-elementen, alle drie paden, de change-callbacks, de animatieaanroepen en de parseerbaarheid van het inline JavaScript rechtstreeks gecontroleerd. Er is nog **geen feitelijke browser- of mobiele visuele test** gedaan en geen volledige regressietest. Als vervolgstap controleren: juiste ionenbeweging in Chromium én iOS Safari, leesbaarheid van de dropdowns, afspeel/pauze, reset, verkeerde reactiekeuzes en verminderde-beweginginstelling.

## Chemische begrenzing
De dropdowns kiezen de **richting** van de twee gegeven redoxkoppels; ze laten nog niet willekeurige andere metalen/ionen kiezen. De ionendeeltjes vormen een schematisch transportmodel, geen reële deeltjessnelheid of gegarandeerde instroom van afzonderlijke ionen in alle omstandigheden. De gegeven KCl-verdeling geldt voor de stroomleverende Zn/Cu-cel.
