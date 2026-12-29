# Gezamenlijke bronintegratie scenery en vrij vliegen (29 december 2026)

**Concept, geen kaartpublicatie.** Deze integratie combineert vijf beoordeelde bronnen in één gewone publicatieronde. 63 bronbestanden vormen exact de unie van de vijf wijzigingen; alleen `app.js` overlapt en is gecontroleerd samengevoegd. De twee nieuwe bewijsbestanden documenteren juist deze combinatie. Basis: `34831f9bba445a2210e0832344861ba24a2a72a1`.

| PR | Exact bronhoofd | Scope |
|---|---|---|
| #2814 | `a278caa900a6c330386052126ac79d403bfbb333` | Immutable scenery-loader, optioneel dakrenderer, gehele fallback en stads-pin |
| #2821 | `52046a425481e12a8c392337cf38b366d7d1c944` | Vliegkijkhoek, mobiel, oude HTML/module/cachecompatibiliteit |
| #2819 | `1f547dd17f983234560f1d481fd627065f69bb49` | Guard, artefactbouw, hash-locked dependencies, gecontroleerde publicatieroute |
| #2823 | `e43d7df2ecd93fc3574d454d5ec2877479945ce5` | Herhaalbare V3-bronbouw uit openbare data |
| #2796 | `16ef1f2d5a3040765c5b5a2503c73e049c1d4fa2` | Omgevingsstandaard 1.3, ook eigen Oefenlab/Speelhal-reclamevoorstellen |

## Afzonderlijke controles op de werkelijke combinatie

- 62 Node-modeltests; 16 bronbouw-guards; 41 writer-tests inclusief lokale Paramiko-socketpair; drie workflow/CLI-tests, 19 workflowconfiguratietests en actionlint op beide workflows groen. De drie daadwerkelijke profielverzoeken zijn geweigerd zolang de profielen niet zijn vrijgegeven.
- Zeven nieuwe native Chromium-ritten met de gecombineerde app op 390/1280 px en zeven hergebruikte exact vastgelegde basisritten: zeven paren, 9.701,686 m totaal, identieke traject- en wegdeelhashes, alle 65 gepaarde camerabeelden en zichtbare wijzigingen, geen JS- of ontbrekende-bestandenfouten. Groningen zowel met eerdere netbasis als afzonderlijk met beoogde #2799-netbasis. Utrecht en Amsterdam met hun echte kandidaatpakjes.
- Elf nieuwe native scenario's: twee viewport/stadswisseltests, pin blijft gelijk bij gewijzigde marker tijdens rit, volledig terugvallen bij marker-/asset-/basishashfout, oude app/beeld/gebouwrenderer, Blob-atlas lifecycle.
- Onafhankelijke vliegregressie: gecombineerde desktop en mobiel op veilige offline HTTPS, werkelijke actieve V3 (5 en 90 graden, vier dak-atlasgroepen), oude vluchtmodule met nieuwe app. Daarnaast zes niet-homogene combinaties van de afzonderlijke vluchtbron en drie standaloneschermen. Geen hardware-FPS-claim.
- Derde onafhankelijke bronbouw uit repo-bron en vastgepinde openbare bronrasters levert exact `59bf37260b5f8d5a6b72e83a5c809a304fd3c80f881cba02e8cc24355c19efe4` (1.214.158 bytes) en dakatlas `a07bb5716dc3bdf251d75e3560ca13616b0a4beb024f2be7627775cb140e8ba9` (38.544 bytes). Geen kaartbinaries in Git.

## Uitrolvolgorde: niet automatisch activeren

1. Eerst de afzonderlijke #2799 Groningen-wegcorrectie afronden onder haar eerdere runtime-fingerprint en exact live verifiëren.
2. Dan pas gewone integratie-CI en na toestemming gewone SFTP voor de bronruntime. Exact live runtime op beide domeinen verifiëren.
3. Ieder sceneryprofiel blijft afzonderlijk geblokkeerd totdat zijn exacte goedgekeurde kandidaat, basis/net/wegdek en nieuwe runtime zijn bevestigd. Daarna afzonderlijke reviewed brongebouwde artefactroute en pas na expliciete goedkeuring atomaire marker. Bij ontbrekende of onjuiste marker blijft de bestaande kaart volledig intact.

De v1-pilot #2793 is afgekeurd en niet meegenomen. Historische #2797/#2800 zijn niet dubbel geïmporteerd: benodigde renderer zit in #2814, volledige bronbouw in #2823. #2801/#2806 zijn uitsluitend offline als echte Amsterdam/Utrecht-kandidaat getest, niet als bron/publicatie vrijgegeven. Geen nieuwe reclame-objecten, kaartuitbreidingen, bus-, NDW- of vaarfuncties. Alle drie `vrijgave:null`, geen `verzoek.json` en geen `actief.json` in deze bronintegratie. Geen live claim.

Machineleesbaar bewijs staat naast dit document in `integratie-scenery-flyover-proof.json`.
