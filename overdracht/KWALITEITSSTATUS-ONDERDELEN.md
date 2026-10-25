# Kwaliteitsstatus van Oefenlab-onderdelen

## Betekenis

- **Geen label:** bestaand onderdeel zonder expliciete kwaliteitsstatus. Dit betekent niet automatisch dat het formeel is goedgekeurd.
- **Bèta:** bruikbaar, maar inhoud, didactiek, ontwerp of techniek worden nog verbeterd.
- **Proefversie:** experimenteel; nog niet volledig gevalideerd voor zelfstandig leerlinggebruik.

De status is een afzonderlijk veld `kwaliteitsstatus` in `site/onderdelen.js` met waarde `beta` of `proefversie`. Het bestaande veld `soort` (spel, simulatie, leerpad) blijft ongewijzigd. Een ontbrekende status krijgt geen zichtbaar label, ter bescherming van de huidige site. Voor nieuw toegevoegde onderdelen geldt vanaf nu als redactionele afspraak: standaard `beta`, tenzij expliciet anders beoordeeld. Dit is nog geen automatische validatie in CI.

## Toekenningen 25 oktober 2026

- Proefversie: Waterlab, Boerenlab Sahel, Boerenlab Groningen, Ecosysteemlab en Rekenhuis.
- Bèta: alle vijf bestaande onderdelen met vak-id `wiskunde`: Vergelijkingen oplossen, Geodriehoek, Koershoekmeter, Vlakke figuren en Kwadratische vergelijkingen.
- De gebruiker noemt 'Rekenlab'. Dat is momenteel geen afzonderlijke catalogustegel; **Rekenhuis** is voorlopig als proefversie gemarkeerd omdat de beschrijving al aangeeft dat het de eerste proefversie is. De Rekenmachinehelpdesk is niet gewijzigd. Als met 'Rekenlab' een andere app wordt bedoeld, moet de status daarvan afzonderlijk worden vastgelegd.

## Vrijgavecriteria

1. Inhoudelijke juistheid: opgaven, oplossingen, feedback, berekeningen en grensgevallen gecontroleerd.
2. Didactiek: niveau, instructie, opbouw en foutfeedback passend voor leerlingen.
3. Functioneel: navigatie, reset, voortgang, toetsenbord en foutafhandeling werken.
4. Visueel: samenhangende vormgeving, mobiel en 200% zoom bruikbaar.
5. Toegankelijkheid: labels, focus, contrast, semantiek en waar relevant schermlezercontrole.
6. Regressie: relevante geautomatiseerde tests groen; echte apparaten waar nodig handmatig gecontroleerd.
7. Expliciete goedkeuring door beheerder voordat het label wordt verwijderd.

## Vervolgadvies

Voeg later een CI-cataloguscontrole toe die alleen toegestane statuswaarden accepteert en bij nieuwe catalogusonderdelen een status vereist. Maak daarnaast een periodieke kwaliteitsreview van bestaande ongelabelde onderdelen; geen automatische massale heretikettering zonder beoordeling.
