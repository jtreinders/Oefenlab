# Elektrochemielab — fase 5, batterijen, accu's en brandstofcellen

## Scope en status
Didactische modelkern, **niet publicatieklaar**. De fase bevat nog geen complete uitleg- en oefeninterface. De inhoud sluit aan op het eerdere ontwerp voor hoofdstuk 18, vooral §18.2 en §18.3.

## Bestanden
- `bronnen/elektrochemielab/energiebronnen.mjs` — indeling primaire cel, secundaire cel en brandstofcel; elektroden bij ontladen versus opladen; expliciete reacties van een waterstofbrandstofcel met protongeleidende membraan.
- `bronnen/elektrochemielab/energiebronnen.test.mjs` — testgevallen en foutcontroles.

## Didactische aandachtspunten
1. **Anode = oxidatie** en **kathode = reductie**, zowel bij ontladen als bij opladen. De polariteit is bij een stroomleverende galvanische cel tegengesteld aan die van een elektrolytische cel.
2. De PEM-reacties zijn uitsluitend geschikt voor het beschreven *zure/protongeleidende* type brandstofcel. Meng ze niet met OH⁻-halfreacties van een alkalische brandstofcel.
3. De brandstofcel is niet een gewone accu: de reagentia worden continu aangevoerd.
4. Niet iedere chemisch omkeerbare reactie levert vanzelf een veilig oplaadbare batterij op.
5. Er worden geen laadcurves, specifieke rendementscijfers of vervangingsgetallen voor bestaande accu's gefingeerd.

## Validatie
Vijf directe JavaScript-asserties geslaagd. De volledige Node-testfile is toegevoegd, **nog niet als Node-suite uitgevoerd**. GitHub-CI moet draaien en een docent moet alle halfreacties en begrippen inhoudelijk controleren voordat deze leermodule publiek beschikbaar wordt.

## Afhankelijkheid
De interactieve Daniellcel in PR #195 blijft een apart, onafgemaakt prototype. Deze PR gaat uitsluitend over de nieuwe chemische/didactische modelkern van de volgende module en wijzigt geen `site/`-bestand.
