# Kanslab — ontwikkelopdracht en acceptatiecriteria

Status: startdocument voor implementatie, 20 november 2026. Dit is geen voltooid lab.

## Doel en doelgroep
Vmbo-TL 2–4, havo/vwo onderbouw; uitbreidbaar naar bovenbouw. Leerlingen ontdekken het verschil tussen theoretische kans en experimentele relatieve frequentie, invloed van steekproefomvang, verdeling van sommen van dobbelstenen en de binomiale verdeling bij een Galtonbord.

## Eerste MVP (eerst bouwen en testen)
1. **Kop of munt:** kans op kop instelbaar 0–100%, aantal worpen 10, 100, 1000, 10000; animatie voor kleine aantallen, geaggregeerde snelle simulatie voor grote aantallen. Toon aantallen kop/munt, relatieve frequentie per worp als lijn en theoretische kans als horizontale referentie. Knop 'Opnieuw', knop 'Zelfde proef herhalen'.
2. **Dobbelstenen:** 1–3 eerlijke zeskantige dobbelstenen, 10–10000 worpen. Histogram van sommen met theoretische kansen naast experimentele frequenties. Vermijd onjuiste aanname dat alle sommen even waarschijnlijk zijn.
3. **Galtonbord:** 5–12 rijen, 10–1000 balletjes, links/rechts-kans 10–90%. Toon echte route van afzonderlijke balletjes bij lage snelheid en histogram per eindvak; vergelijk met binomiale theoretische verdeling. Bij grote aantallen aggregatie voor prestaties.

## Werkvormen
- **Vrij proberen** standaard. Verander parameters zonder reset van andere experimenten; begin met directe feedback en grafieken.
- **Oefenen:** onderzoeksvragen met voorspellen → uitvoeren → interpreteren; inhoudelijk gecontroleerde antwoordfeedback; onderscheid kans, frequentie en relatieve frequentie.
- **Uitleg:** bondige vmbo-TL-uitleg met formule relatieve frequentie = aantal gunstige uitkomsten / totaal aantal waarnemingen. Verdieping met theoretische kans en combinaties voor havo/vwo.
- 'Zo leer je dit' uitsluitend voor leerstrategie, niet als tweede inhoudelijke uitleg.

## Techniek en kwaliteit
- Statische HTML/CSS/JS, geen server, login of opslag. Gebruik bestaande stijlen uit `site/gedeeld/oefenlab.css` en `site/gedeeld/lab.css` en lees `LABSTIJL.md`, `overdracht/ONTWERPSTANDAARD.md`, `AGENTS.md` volledig.
- Voorgestelde locatie: `site/wiskunde/kanslab/index.html`. Voeg na implementatie precies één kaart toe aan `site/onderdelen.js` onder Wiskunde, indien nodig met passend onderwerp.
- Reproduceerbare tests met gezaaide pseudo-toevalsgenerator; de UI gebruikt standaard niet-voorspelbare proefreeksen (geen claim cryptografische randomisatie).
- Wiskundige tests: kansgrenzen 0 en 1; somkansen dobbelstenen normaliseren tot 1; Galtonbordkansen som 1, p=0 en p=1; nuldelingspreventie; steekproeven correct geteld.
- Toegankelijk: toetsenbord, semantische labels, contrast, grafiekdata ook als tekst/tabel, `prefers-reduced-motion`, mobiel bruikbaar.
- Geen publicatie naar live site zonder expliciet besluit eigenaar.

## Definitie gereed
Alle drie simulaties functioneren zonder consolefouten; theoretische waarden zijn exact, statistische experimenten tonen geen deterministische convergentieclaim, 10.000 worpen lopen vlot op mobiel, alle werkvormen functioneren, relevante automatische tests en browsercontrole groen, documentatie en overdracht bijgewerkt. Voer visuele controle uit voor merge.

## Vervolg
Na Kanslab: Bevolkingslab (cohortmodel, transparante aannames), daarna Geluidlab (trillingsbron, longitudinale deeltjesweergave, oscillogram, optioneel audio). Elk op eigen branch en met eigen tests.
