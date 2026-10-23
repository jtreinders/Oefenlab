# Homepage B — technische implementatielijst voor fase 2

Peildatum: 23 oktober 2026. Bron: actuele main `689fd74c8fdbc2519ff2326ec8a9a7698aabad33`, inclusief PR #103. Alleen voorbereiding; geen wijziging van de productiehomepage. Afspraken staan in [ONTWERPSTANDAARD.md](ONTWERPSTANDAARD.md).

## Aangetroffen situatie

`site/index.html` leest SITE, VAKKEN en ONDERDELEN uit `onderdelen.js`: 37 registraties, 8 catalogusgroepen, onderwerpindeling met iconen, bestaande 2:1-beelden, labels, vraagmarkering, varianten en footerbronvermeldingen. Het gebruikt systeemfonts (Avenir/Segoe e.a.), geen gedeelde fontstylesheet, en heeft geen zoek- of niveau/typefilter. Vaklinks zijn `#wiskunde` e.d.; onbekende fragmenten tonen alles.

`site/ontwerp/homepage-b.html` leest dezelfde actuele catalogus. `mountHome()` deelt alleen Wiskunde-onderwerp Rekenen virtueel opnieuw in: Rekenhuis en rekenmachinehelpdesk verschijnen bij de extra proefgroep Rekenen. Er zijn daardoor 9 zichtbare navigatiegroepen. Zoeken, letterlijke filters, reset, resultatenmelding, varianten, oude en nieuwe vakfragmenten, ongeldige fragmenten, focus en geschiedenisherstel zijn aanwezig. Geen ontbrekende functionaliteit claimen die PR #102 al heeft opgelost.

B mist nog de SITE-titel/ondertitel/footer en de bronvermeldingen van de bestaande homepage; de zichtbare hoofdkop is alleen “Wat wil je oefenen?”. Onderwerpsecties en hun iconen zijn vervangen door één kaartraster per vak. Beslis bij implementatie hoe onderwerporiëntatie behouden blijft. De proef heeft vergelijkingslinks, proefteksten en vanuit de submap `../`-paden die niet rechtstreeks naar de root gekopieerd kunnen worden.

## Uit te voeren, in volgorde

| Stap | Bestanden / werk | Acceptatie |
|---|---|---|
| 1. Basis opnieuw controleren | Actuele main, open/recente PR’s en dit plan vergelijken vóór codewerk | Geen wijzigingen van andere sessies overschrijven; nieuwe fase-2-branch |
| 2. Catalogus Rekenen | In `site/onderdelen.js` een echte VAKKEN-registratie toevoegen met onderwerp(en); alleen de twee huidige Wiskunde/rekenen-registraties inhoudelijk herindelen | Eén registratie per onderdeel; `bestand`, `plaatje` en varianten ongewijzigd; scheikundig rekenen blijft Scheikunde |
| 3. Compatibiliteit | Proefadapter `vakVan` vervangen door echte catalogusindeling; `site/terug.js`, vakdoorverwijzingen en bestaande `#wiskunde`-links onderzoeken | Oude vakfragmenten blijven geldig; `#rekenen` en `#vak-rekenen` werken; apps blijven op `wiskunde/...`; teruglinks blijven bruikbaar zonder massale labwijziging |
| 4. Niveaumodel | `niveau` als zichtbaar origineel label bewaren; aanvullend voorgesteld `doelgroepen` met expliciete combinaties van onderwijssoort, leerweg en leerjaar; `Voorkennis` als aparte eigenschap | Alle 37 onderdelen inhoudelijk beoordelen; 13 ontbrekende labels niet raden; “onbekend” blijft onderscheidbaar van “alle niveaus” |
| 5. Filters | Zoeken/vak/type behouden; niveaufilter op goedgekeurde gestructureerde gegevens laten werken | `3/4 vmbo` vindbaar bij leerjaar 3 én 4; combinaties zoals `2 vmbo / 2 havo-vwo` behouden hun koppeling; geen substringheuristiek |
| 6. Productieopbouw voorbereiden | Gerichte wijziging van `site/index.html` en eventueel eigen homepage-CSS/JS; fonts via lokale stylesheet; relatieve rootpaden corrigeren | SITE-naam en footer behouden; alle 40 unieke hoofd-/variantbestemmingen, vraaglabels, beelden en accountsloze werking behouden; proeflinks/-teksten verwijderen |
| 7. Vormgeving afstemmen | Bricolage op grote koppen, Atkinson op tekst/bediening; lichte ruitjes, bestaande vakkleuren | Geen globale `.grid`/`button`-proefregels onbegrensd in gedeelde app-CSS overnemen; eigen homepage-scope; vaste ruimte voor beelden en foutfallback |
| 8. Test en acceptatie | Bestaande `site/ontwerp/tests/homepage-b.cjs` aanpassen aan nieuwe locatie en echte Rekenen-registratie; repository- en browsertests | Vergelijk met actuele catalogus, geen vaste aantallen; alle beelden en links; terug/vooruit, reset, focus en zoekcombinaties |
| 9. Mobiele en toegankelijkheidsacceptatie | iPhone/Safari, Android, andere engine, schermlezer en toetsenbord met docent/leerling | 320/375/390/414/430px plus tablet/desktop; geen overloop; 44px-doelen; portrait/landscape, zoom, dropdowns en focus bij vakwissel |
| 10. Oplevering | Werkregister actualiseren, afzonderlijke concept-PR, expliciete toestemming voor merge/publicatie | Geen automatische release; na toegestane publicatie livebeelden, fonts, routes en filters opnieuw controleren |

## Beelden, fonts en mobiel

Alle 37 geregistreerde afbeeldingspaden en alle hoofd-/variantpaden bestaan in deze volledige checkout, inclusief `site/img/waterlab.jpg`. Aanwezigheid alleen bewijst geen browserdecodering of live HTTP-status. De eerdere Waterlab-fout in PR #102 kwam uit een gedeeltelijke testsnapshot; dit is geen reden om het bestaande beeld te vervangen.

B laadt `lettertypen.css` rechtstreeks én via `oefenlab.css`; B-CSS gebruikt Bricolage 600/800 voor koppen en Atkinson voor tekst en vakbediening. De lokale fontbestanden bestaan. De productiehomepage gebruikt deze fontfamilies nog niet. De gedeelde stylesheet biedt Atkinson maar dwingt geen Bricolage-koppen of werkvormkleuren af.

Mobiele vakkeuze heeft twee kolommen onder 480px; filtervelden kunnen krimpen en kaartlinks/variantlinks hebben focusstijlen. PR #102 rapporteerde negen breedtes zonder overloop in Edge; dit is historisch bewijs, geen echte iPhone-test. Nieuwe testresultaten en beperkingen staan in het werkregister.

## Vrijgavevoorwaarden

De bovenstaande stappen zijn een uitvoerbare voorbereiding, geen toestemming om nu de homepage te vervangen. Niveau-indeling vereist inhoudelijke beoordeling. Beschermde labs blijven buiten scope. SEO-vervolg staat in [SEO-PLAN.md](SEO-PLAN.md); geen onderwerpstartpagina’s toevoegen in deze fase.
