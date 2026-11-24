# Rekenlab-overdracht 4S–4V

## Stand op GitHub

`main` op `94957acd9a45beab6bda38368af790a7d9dfb41c` bevat generator **2.16.0** en **86 actieve vaardigheden**. `node bronnen/rekenlab/inventarisatie/maak.mjs --check` bevestigt 162 ontwerpdoelen met 43 volledig gedekt, 23 gedeeltelijk actief, 25 met runtimeoverlap, 5 bronprototypes en 66 ontbrekend. Er resteren 119 doelen zonder volledige dekking. De bronmerges hieronder geven nog geen productiebeheersing.

| PR | Status | Geteste PR-head | Mergecommit | Gerichte bronproeven |
| --- | --- | --- | --- | --- |
| [#701](https://github.com/jtreinders/Oefenlab/pull/701) | Bron-GO, gemerged | `f0946a6655408e6a000016b0c97a1c01be031e91` | `696e843585592a245634038089af12225a18a45c` | 42 modeltests, vier browserproeven |
| [#702](https://github.com/jtreinders/Oefenlab/pull/702) | Bron-GO, gemerged | `1cf51afb86b6b79ef7adac19349be635f8534e93` | `340596d27bec5d1eb2249b241e5f9d89f9bcdee7` | 42 modeltests, vier browserproeven |
| [#704](https://github.com/jtreinders/Oefenlab/pull/704) | Bron-GO, gemerged | `f98163bb9d6d14d39fa36c088e46989270433014` | `5d425563cbfe5d34d73b35a613b6b487e26939b8` | 40 modeltests, vier browserproeven |
| [#705](https://github.com/jtreinders/Oefenlab/pull/705) | Bron-GO voor drie kandidaten, gemerged | `48d3272dbbf73addd6210faa709308382ddae959` | `a0223ae2a83d072cf9582b42015bf768f77d0153` | 31 modeltests, vier browserproeven |
| [#708](https://github.com/jtreinders/Oefenlab/pull/708) | Bron-GO, gemerged | `be409f4b7483fd62cf79e017ce2ee50dc8222640` | `188dba94e3b83d579da7686466656442d362920e` | 40 modeltests, vier browserproeven |
| [#709](https://github.com/jtreinders/Oefenlab/pull/709) | Bron-GO, gemerged | `fb3f817782771c63a09f3e6fcf3e42d712bab6d8` | `94957acd9a45beab6bda38368af790a7d9dfb41c` | 40 modeltests, vier browserproeven |

Per pakket zijn de PR-controles voor de site en Rekenlab op de genoemde head geslaagd. De gerichte lokale bronbrowserproeven zijn uitgevoerd met Chromium en WebKit op 390 en 1280 px, inclusief axe, touch en toetsenbord. De bronbestanden zijn byte-identiek gebleven bij het bijwerken naar de actuele `main`. De standaard PR-workflow slaat de zware productieproeven over.

## Productieroute

- [4S #700](https://github.com/jtreinders/Oefenlab/pull/700) heeft acht beoordeelde bronnen en kandidaatversie 2.17.0 met 94 actieve vaardigheden en 51 volledig gedekte doelen. De onafhankelijke fixture bewaart 61.760 modellen en 86 sessies uit 2.16.0. Op `90ff3d5f58520e1cd9f71e1ab626538229dbcfaf` waren 802 volledige modeltests en de eerste browserstap groen. De mobiele stap was na tien minuten nog bezig met de aansluitende 4J-proef. De laatste browserstap werd overgeslagen. Commit `e8d1265a32cc062dfb1a7d5fcd5519db7822c73d` start die 4J-proef zodra de mobiele basissuite klaar is. De bestaande procentmatrices lopen dan nog op hun eigen origins. De tests, assertions en workflowlimieten zijn behouden. Op `a71ddd42e292b11dc3588f551394c66a51477077` slaagden 1.037 modeltests, de eerste browsersuite en de mobiele suite inclusief de 80 4J-gevallen. In de laatste suite viel een testtik op ‘Controleer’ buiten de viewport in WebKit. Commit `7f0052223c2264342d9b27edf8d6fe883860eff8` scrolt de knop in beeld en voert daarna dezelfde tik uit. De gerichte proef met WebKit uit Playwright 1.47.0 slaagde op 390 en 1280 px. De [volledige herproef](https://github.com/jtreinders/Oefenlab/actions/runs/45383301525) draait op die commit.
- [4T #706](https://github.com/jtreinders/Oefenlab/pull/706) staat als concept op `4bff3e7837e23f7bdf59f2bb09568384678d518f`. De kandidaat telt 102 actieve vaardigheden en 59 volledig gedekte doelen. Een lokale samenvoegproef met de bijgewerkte bronnen levert reproduceerbare distributiebestanden en 19 groene integratiemodeltests op. Alle acht vaardigheden zijn in de gewone leerlinginterface gestart en zelfstandig beantwoord in beide browsers op 390 en 1280 px. Breng eerst de gemergde 4S en bronwijzigingen over, verifieer het bevroren cohort van 2.17.0, bouw de gegenereerde bestanden opnieuw en herhaal de gerichte productieproef en de volledige workflow.
- 4U heeft zeven bron-GO's. `codex/rekenlab-4u-integratie` op `442597ed035d247384c1e0b53e5ea44b1037b34b` bevat een voorbereidende bronadapter. Gebruik die na 4T als uitgangspunt voor een aparte integratie vanaf actuele `main`.
- 4V heeft acht bron-GO's. `rk.g.010` en `rk.g.014` zijn al geregistreerde vaardigheids-ID's en krijgen aanvullend bewijs. De overige zes doelen zijn nieuw voor de registratie. Start de productie-integratie na 4U, met behoud van de historische varianten van de twee bestaande ID's.

## Openstaande issues

- [#653](https://github.com/jtreinders/Oefenlab/issues/653) wacht op volledige productieacceptatie van #700. [#699](https://github.com/jtreinders/Oefenlab/issues/699) betreft de leerlingproef voor 4S.
- [#698](https://github.com/jtreinders/Oefenlab/issues/698), [#703](https://github.com/jtreinders/Oefenlab/issues/703) en [#707](https://github.com/jtreinders/Oefenlab/issues/707) wachten op de respectieve productie-integraties.
- [#584](https://github.com/jtreinders/Oefenlab/issues/584) blijft open voor `rk.m.001`. Het T5-meetplan vereist beoordeling van aanpak, aannamen, foutgrenzen en conclusie per antwoordversie. De automatisch controleerbare deelberekening bewijst alleen die berekening. De andere zeven 4U-kandidaten hebben een afzonderlijke route naar productie.
- [#585](https://github.com/jtreinders/Oefenlab/issues/585) vraagt ook bewijs voor de eenheden van beide assen. Beoordeel die eis apart bij de 4T-vrijgave. [#583](https://github.com/jtreinders/Oefenlab/issues/583) wacht op productieacceptatie van zelfstandige deelstappen.
