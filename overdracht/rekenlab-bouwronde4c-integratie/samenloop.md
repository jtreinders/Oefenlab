# Samenloopreview PR #246

De integratie is gestart en voortgezet op de bestaande branch `codex/issue-230-procentintegratie`. De initiële PR-head is `672059333ecd4e6b13cea0f681b83d552fd07f9c`; de basis is actuele main `b13870e8aaf70ce49d56935455955116973d41ac`.

De PR wijzigt Rekenlab-productcode, de bijbehorende bronbouw, tests en overdracht. Geen wijzigingen aan homepage, onderdelenregister, gedeelde bestanden, Rekenhuis-productcode, workflows, hosting of secrets. De bestaande bouwstappen genereren gewone statische bestanden; er komt geen serverbouw bij.

Bij de inventarisatie staan #237, #238, #240, #241, #244, #247 en #248 open naast deze PR. #238 is een concept voor navigatie/opslagmeldingen in Rekenlab en Rekenhuis; read-only bekeken op `8385594ec77fc56c66dfb86a08f4d049cf402ba8`. De integratie heeft die UI-wijzigingen niet nodig. Beide PR's raken `browser-mobile.cjs`: bij een latere samenvoeging moeten de extra vertrekcontroles én de nieuwe 4C-matrix behouden blijven. Er is geen branch van een andere PR gewijzigd.

#240 en #244 betreffen andere labs; #241 is een sitebreed plan; #247 is een concept voor schooltype en kwaliteitsstatus. Hun inhoud is geen noodzakelijke voorganger voor deze vijf generatoren. Voor een merge moet deze inventarisatie opnieuw op actuele main worden uitgevoerd.

De bestaande nachtpublicatie is de enige toegestane publicatieroute na een eventuele merge volgens AGENTS.md. Dit werk voert geen handmatige publicatie, hostingherstel of versnelling van publicatie uit. Een lokale testuitkomst zegt niets over de live host.

Hercontrole op 27 oktober: main en PR-head zijn ongewijzigd. Nieuw concept #248 bouwt zelfstandige 4D-bronmakers; die vallen buiten deze integratie en worden hier niet geactiveerd. Geen noodzakelijke voorganger. #237 betreft Weerlab.

Laatste inventarisatie op 27 oktober: #249/#251/#254 zijn zelfstandige ontwerpen voor winkel/huis/album, #250 is een didactische inventarisatie en #252/#253 zijn audits. Hun bestandslijsten bevatten uitsluitend overdrachtsdocumentatie, schetsen en auditbestanden. Geen runtimevoorganger of conflict met deze integratie. Main staat nog steeds op b13870e; #246 had vóór deze oplevering nog de oorspronkelijke head 6720593. De andere branches zijn niet gewijzigd.

Vrijgavecontrole: de lokale integratie is gepusht als 6e26868, maar de vereiste CI op die commit is door GitHub vóór de teststart geblokkeerd wegens accountbetalingen/bestedingslimiet. De PR is teruggezet naar concept; er is niet gemergd. Zie het eindverslag.
