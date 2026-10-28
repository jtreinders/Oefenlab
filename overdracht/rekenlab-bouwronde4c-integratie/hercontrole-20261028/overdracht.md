# 4C — actuele integratie na PR #261

Gecontroleerde main 8426a84 bevat de gemergde leerlingbediening (#261).
Die merge is bevestigd als 8426a8465e8e655bcb3bce5592ea04e3a34625ad;
productiebronnen/tests zijn gelijk aan haar groene PR-head 8a771c9.
De twee verplichte workflows daarop slagen: 40645803704 en 40645803741.
Main draait nog 42 vaardigheden/2.5.0. De bestaande publicatieroute is niet
handmatig gestart; livepublicatie is daarmee niet bewezen.

De 4C-branch is normaal met main samengevoegd. Het enige tekstconflict zat
in browser-mobile.cjs: antwoordtoestanden uit #261, gedeelde navigatie en
beide 4B/4C-matrices blijven allemaal aangesloten. Geen test afgezwakt.
De al geteste reken-/sessiekern op a25104b is bytegelijk op a437470.
De veranderingen ten opzichte van main blijven uitsluitend binnen Rekenlab
plus bijbehorende bronnen, tests en overdracht. Geen wijziging aan Rekenhuis-
productcode, andere labs, economie, workflows, hosting, secrets of facturering.

## Werkelijk afgerond

- 271/271 runtime-/model-/historietests; 134/134 zelfstandige 4C-makertests.
- Bevroren 2.5.0-baseline onafhankelijk opnieuw opgebouwd uit b13870e:
  257.500 volledige vragen en 42 saves exact gelijk. Oude fixtures niet vernieuwd.
- Historische versies 1.0.0 t/m 2.5.0, hervatten van oude sessies, G1/G2/G3,
  eerste zelfstandige antwoorden, hints, verbeteringen, contract 1.0,
  beheersingsbonnen en ontdubbeling zijn in de modelmatrix gecontroleerd.
- Browserbasis 407 + 60, antwoordvormen 80, 4A 320, kommagetallen 704,
  4B 160 en 4C 400 browsergevallen geslaagd. Alle bedoelde Chromium- en
  WebKit-matrices zijn volledig uitgevoerd; geen resterend browserdeel als
  onvolledig geteld. De mobiele keten bewaart ook de hele gedeelde navigatie.
- 4C bevat 16 echte reeksen, hints, verbeteringen, herladen, export/import,
  daadwerkelijke muntontvangst, opslagherstel en dubbele ontvangst zonder
  tweede betaling. Geen console-/netwerkfouten in de logs.
- Twintig nieuwe beelden tonen de combinatie met #261 op vijf breedtes.
  De screenshot-hulp deed eerst een onjuiste aanname over een keuzevariant;
  de hulp is aangepast en opnieuw uitgevoerd. Geen product- of testfout verhuld.
- Repository- en alle drie relevante statische bouwcontroles slagen.

De losse Rekenhuis- en volledige repositorybrowserproeven worden hieronder
pas als afgerond opgenomen wanneer de procesuitgangen bevestigd zijn.

## Versie en grenzen

De bestaande integratie gebruikt 2.6.0 met 47 doelen; registry.json bevat de
werkelijke lijst. rk.v.008 blijft inactief. De bestaande cohorten, historie,
voortgang, eerste-feitenledger en beloningsformules blijven behouden.
Geen 4D- of 4E-doel is in deze integratie geactiveerd.

De eerdere billingmelding is geen actuele vrijgavebeslissing. Deze branch
moet na lokale afronding de bestaande CI op de definitieve head werkelijk
laten uitvoeren. Geen concept- of falende PR mergen en geen billinglimiet
omzeilen. De bestaande workflows starten op actuele main geen aparte
Rekenhuis-CI voor een uitsluitend Rekenlab-diff; de relevante Rekenhuis-tests
worden daarom hier echt lokaal uitgevoerd. Geen workflow aangepast om checks
te vermijden. Tiers en beheersingsregels blijven voorlopige ontwerpkeuzes;
geen docent-/leerlingproef of formele niveaunormering geclaimd.

## Definitieve lokale vrijgavecontrole

Alle zes afzonderlijke Rekenhuis-browsersuites zijn volledig geslaagd:
basis fase 1–4D met oude saves, 5A-ontvangst (Chromium/WebKit), 5B echte
leerlingroutes, 5C hulp/docentexport, permanente bonus en 5G-album/import/tabs.
De vijf nieuwe primaire IDs en beheersingsbonnen worden daarnaast in de
271/271 integratietests gecontroleerd. Geen beloningsformule aangepast.

De volledige repositorybrowsercontrole opent 98 pagina's op 1280 en 390 px:
geen fouten, uitsluitend de twee bestaande Schakelingenlab-scrollwaarschuwingen.
Het ongewijzigde script gebruikt de lokale systeem-Chromium als launch-instelling;
geen controle/assertie verwijderd en geen aanpassing in tools/.
Alle statische bouwcontroles en de lichte controle zijn groen.
De dertien historische screenshots die bestaande tests overschreven zijn
teruggezet naar hun oorspronkelijke Git-versie. De twintig nieuwe gedateerde
beelden blijven in deze map. Vier extra ongetrackte restveldbeelden blijven
lokaal staan en worden niet aan deze PR toegevoegd. Een brede opruimopdracht
werd door automatische goedkeuringscontrole geweigerd wegens het verwijderen
van ongetrackte PNG's; die verwijdering is niet uitgevoerd of omzeild.

Live is apart read-only gecontroleerd: live.json meldt 2.5.0 en bevat nog niet
de nieuwe primaire Volgende of het opgaveaccent uit #261. Geen publicatieclaim
op basis van een merge. Geen handmatige publicatie of workflowstart.

**Lokaal technisch GO voor 47 vaardigheden/2.6.0, NO-GO voor .008.**
De eerdere betalingsblokkade wordt niet omzeild. CI moet op de definitieve head
werkelijk slagen. Voor die uitslag is er geen definitief merge-GO.
De conceptstatus wordt alleen opgeheven om de bestaande verplichte controles
te laten draaien nadat alle lokale werkzaamheden en controles af zijn.
