# Hart V3 — goedgekeurde beeldkwaliteit als uitgangspunt

## Besluit
De door de gebruiker goedgekeurde gedetailleerde hartillustratie is de visuele referentie. De V1- en V2-SVG-laagproeven zijn **niet** goedgekeurd als vervanging. Verdere schematische SVG-hertekeningen mogen niet als definitief beeld worden gepresenteerd.

## Huidige oplevering
In de conversatie is een lokaal ZIP-prototype samengesteld met:
- `hart-referentie.png`: de laatst gegenereerde, gedetailleerde PNG (1159 × 1358);
- `index.html`: toont de intacte afbeelding en vier selecteerbare, voorlopig geschatte anatomische gebieden;
- `LEESMIJ.md`: beperkingen en vervolgstappen.

Het ZIP-bestand staat **niet in deze repository**. De PNG kan niet betrouwbaar als UTF-8-tekstbestand via de beschikbare GitHub-bestandsactie worden toegevoegd. Er is daarom bewust geen verwijzing naar een niet-bestaand GitHub-asset in de sitecode gemaakt.

## Bouwvolgorde
1. Voeg de goedgekeurde PNG als binaire asset toe aan `bronnen/bloedsomlooplab/assets/` (via geschikte binaire upload).
2. Maak exacte, visueel gevalideerde segmentatiemaskers voor rechterboezem, linkerboezem, rechterkamer en linkerkamer.
3. Maak een schone achtergrond onder ieder bewegend onderdeel, zodat bij vervorming geen gaten zichtbaar worden.
4. Modelleer kleppen, peesdraden en papillairspieren als eigen lagen. Kleppen zijn kleiner zoals de gebruiker aangaf; de aortaboog heeft geen ongewenst open snijvlak.
5. Synchroniseer beweging met `hart-cyclus.js`; valideer op anatomische plausibiliteit, inclusief myocardverdikking.
6. Test op mobiel, digibord en verminderde beweging.
7. Integreer pas na expliciete visuele goedkeuring in `site/`.

## Beperkingen
De HTML-segmentatie is een klikbare selectieproef, **geen** anatomisch juiste animatie of nauwkeurige uitsnede. De oorspronkelijke labels zitten nog in de PNG. De afbeelding is nog niet anatomisch onafhankelijk gevalideerd.

## Interactieve lokale hartslagproef (14 november 2026)
Er is een lokaal ZIP-prototype `hart-v3-hartslag-prototype.zip` gemaakt met `hartslag-prototype.html` naast de goedgekeurde PNG. Het bevat een fasegestuurde 800 ms-cyclus, markering van boezems en kamers, indicatie van klepstanden, pauze/afspelen, tijdschuif, snelheidskeuze en selectie van vier hartholten. **Geen** myocardvervorming, fysieke klepbeweging of bloedstroom. Dit ZIP-bestand is nog niet aan GitHub toegevoegd en is niet gepubliceerd. De site blijft ongewijzigd.
