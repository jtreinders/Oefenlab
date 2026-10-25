# Elektrochemielab — fase 3, overdracht

Status: **implementatie op een eigen branch, nog niet vrijgegeven**.

## Bestanden
- `bronnen/elektrochemielab/redoxkern.mjs` — pure ESM, geen browserafhankelijkheden.
- `bronnen/elektrochemielab/redoxkern.test.mjs` — Node ingebouwde test-runner.

## Inhoud
De eerste kern is bewust beperkt tot de Daniellcel en standaardomstandigheden. Twee gecontroleerde redoxkoppels: Zn²⁺/Zn (E° = −0,76 V) en Cu²⁺/Cu (E° = +0,34 V). Het celmodel retourneert Zn = negatieve anode, Cu = positieve kathode, halfreacties, totaalreactie, elektronenstroom, conventionele stroomrichting, zoutbrug (KCl) en kwalitatieve veranderingen. E°cel = 1,10 V.

De reactietermen bevatten expliciete aantallen en soortnamen. De validator controleert atoombehoud en ladingsbehoud vóór inhoudelijke koppeling aan de gekozen halfreactie. De modeluitvoer beschrijft chemie; de toekomstige animatie mag uitsluitend deze gegevens tekenen.

## Testinstructie
Voer vanuit de repository uit:

```sh
node --test bronnen/elektrochemielab/redoxkern.test.mjs
```

**Uitvoeringsstatus:** de testbestanden zijn toegevoegd maar de tests zijn bij deze commit **niet** daadwerkelijk lokaal of in CI uitgevoerd. De ontwikkelomgeving had geen werkende toegang om de private GitHub-repository als lokale checkout te gebruiken. Beschouw alle testcases dus als `nog te draaien`, niet als geslaagd.

## Nog uit te werken
- Modelregels over aangesloten draad en zoutbrug zijn een kwalitatieve vereenvoudiging van een stationaire cel. Modelleer in de animatie geen numerieke stroomsterkte of spanning als functie van tijd.
- Oefenfeedback kan nuance toevoegen bij coëfficiënten: correcte gehele veelvouden zijn chemisch gebalanceerd, maar de eerste versie van `checkHalfReaction` eist de **kleinste gehele coëfficiënten**. Vermeld dit in de instructie, of ontwikkel een normalisatie voordat dit voor leerlingen wordt ingezet.
- Extra redoxkoppels uitsluitend na controle van potentialen, reagentia, halfelementen en standaardomstandigheden.
- Ontladen en **opladen** niet dezelfde vaste plus/min-logica geven: bij elektrolyse blijft oxidatie aan de anode en reductie aan de kathode, maar de polariteit wisselt.
- Echte voltmeter-/SVG-interactie, leerlijn, adaptiviteit, toegankelijkheid en iOS Safari-tests horen bij fase 4.

## Acceptatie
Een code-review en daadwerkelijke uitvoering van de unit-tests zijn verplicht vóór het gereedzetten en mergen van deze PR. **Geen bestanden in `site/` of bestaande labs zijn gewijzigd.**
