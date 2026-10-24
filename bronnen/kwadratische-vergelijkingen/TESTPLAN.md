# Testplan — Kwadratische vergelijkingenlab

## Wiskundige controles
1. `(x − 2)(x + 3) = 0`: accepteer 2 en −3 in beide volgordes; wijs andere antwoorden af.
2. Een gegenereerde opgave moet twee **verschillende** gehele nulpunten tussen −6 en 6 hebben.
3. Controleer tekens bij negatieve nulpunten, bijvoorbeeld `(x + 4)` geeft −4.
4. `a=1,b=-1,c=-6`: D=25, nulpunten −2 en 3.
5. `a=1,b=2,c=1`: D=0, één nulpunt −1.
6. `a=1,b=0,c=1`: D=−4, geen reële nulpunten.
7. `a=0,b=2,c=1`: rechte lijn, geen parabool.
8. Lege en ongeldige invoer moeten een melding tonen, zonder fout in de browserconsole.

## Leerlinginteractie
- Uitleg → Oefenen → Vrij proberen en terug, zonder bestaande invoer te verliezen.
- Eerste poging correct zonder hints: zelfstandig goed +1.
- Eerste poging fout en daarna correct: **niet** zelfstandig goed.
- Hints gebruikt vóór controle: **niet** zelfstandig goed.
- Herhaald controleren van dezelfde opgave: totaal aantal beoordeelde opgaven niet opnieuw verhogen.
- Na Volgende: invoer, hints en feedback gereset; totaalscore behouden.
- Na derde hint verschijnt het volledige antwoord.

## Toegankelijkheid en responsiviteit
- 390px breedte (iPhone/Safari), tablet, laptop en digibord.
- Toetsenbordbediening, zichtbare focus, invoerlabels, statusmeldingen, voldoende contrast.
- Geen horizontale overloop en geen methode- of hoofdstukverwijzingen in de leerlinginterface.

## Uitvoering
Deze checklist is een **testplan**, geen bewijs van geslaagde tests. Browser- en repositorytests zijn nog niet uitgevoerd. De PR blijft concept totdat tests aantoonbaar slagen.
