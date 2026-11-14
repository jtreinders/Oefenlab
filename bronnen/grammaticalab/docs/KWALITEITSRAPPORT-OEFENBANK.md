# Kwaliteitsrapport oefenbank Grammaticalab (kwaliteitsronde 1)

Stand: `main` op 561c7c1. Onderzocht: de live bank (`site/nederlands/grammaticalab/zinnen-{1F,2F,3F}.js`, 14.014 zinnen),
de generator (`bouw/bouw_bank.py`, `bouw/kandidaten.py`), de reviewbestanden (`bouw/review/`), de antwoordcontrole
(`site/.../app.js`, `uitleg.js`) en de bestaande tests. Er is **niets** uit het nieuwe corpus geactiveerd.

## Samenvatting

- Alle bestaande controles slagen (9 node-tests, `bouw_bank.py --check`, `bouw_deellabs.py --check`, `controleer_corpus.py`, `tools/controleer.py`).
- De bestaande tests vergelijken vooral de bank met zichzelf (interne consistentie). Daarom is een **onafhankelijke controle** gebouwd
  (`kwaliteit/bank_controle.py`): die toetst de uitkomst aan taalregels, los van de generator.
- In **Oefenen** (1.545 nagekeken zinnen) zijn **2 zinnen met een aantoonbaar fout antwoord** gevonden (zie `KRITIEKE-FOUTEN.md`), plus enkele twijfelgevallen (bezittelijk subtype, naam aan zinsbegin).
- In **Vrij proberen** (de rest, ± 12.500 niet-nagekeken zinnen) zijn **± 70 zinnen met een fout antwoord** gevonden en
  ± 600 zinnen met een twijfelgeval. Dat past bij de afspraak dat Vrij proberen niet-nagekeken zinnen toont ("nog niet nagekeken").
- Een apart fixvoorstel (PR #480) verhelpt de gevonden fouten in generator en uitleg; na die PR vindt de onafhankelijke controle 0 harde fouten.
  Dit rapport meet de stand **vóór** die fixes; de stand erna staat in `kwaliteit/bank-controle-na-fixes.json`.

## Werkwijze

1. Alle negen onderwerpen (pv, wg, og, lv, mv, zn, lw, bn, vn) × 1F/2F/3F doorgelopen met `bank_controle.py`
   (rapport per cel in `kwaliteit/bank-controle-voor-fixes.json`).
2. Controles die niet op de generator steunen: werkwoord buiten het gezegde; lidwoorden en persoonlijke voornaamwoorden als gesloten woordklassen;
   'het meer'; bezittelijk voornaamwoord zonder zelfstandig naamwoord; hoofdletters en eigennamen; overlap tussen onderwerp, gezegde en voorwerpen;
   dubbele zinnen; taalnamen en feestdagen.
3. Feedbackteksten voor de héle bank gegenereerd (via `uitleg.js`): geen `undefined`, `NaN` of `[object` gevonden.
4. Hint- en herstelgedrag in `app.js` nagelezen (twee pogingen, hint na de eerste fout, antwoord na de tweede; Vrij proberen is één stap, Oefenen volgt een route).

## Aantallen en bevindingen per onderwerp (vóór fixes)

"Hard" = aantoonbaar fout antwoord of fout label (aantal zinnen, tussen haakjes: in Oefenen). "Twijfel" = vermoeden of twijfelgeval.
Zinnen tellen mee in elk onderwerp waarvoor ze zijn vrijgegeven; een zin kan dus in meerdere rijen staan.

| Onderwerp | Zinnen | Nagekeken (Oefenen) | Hard | Twijfel | Hard na fixes (#480) |
|---|---|---|---|---|---|
| pv | 13.791 | 1.544 | 69 (2) | 396 | 0 |
| wg | 10.175 | 1.392 | 67 (2) | 270 | 0 |
| og | 9.661 | 1.367 | 52 (2) | 232 | 0 |
| lv | 7.079 | 1.173 | 15 (2) | 134 | 0 |
| mv | 4.791 | 918 | 15 (2) | 63 | 0 |
| zn | 7.206 | 1.209 | 34 (2) | 333 | 0 |
| lw | 4.355 | 1.004 | 24 (1) | 210 | 0 |
| bn | 1.942 | 567 | 7 (0) | 64 | 0 |
| vn | 9.971 | 1.285 | 47 (1) | 214 | 0 |

Per niveau: 1F 4.959 / 2F 5.058 / 3F 3.997 zinnen; nagekeken 478 / 569 / 498. De volledige 27 cellen staan in het JSON-bestand.

### Per onderwerp: gevonden fouten en risico's

- **pv** — Fout: werkwoord dat buiten het gezegde valt, krijgt toch een pv-antwoord (bijv. "Ik wil met haar praten", "Ik lees boeken" waar *boeken* als werkwoord is gelabeld). Risico: opdrachten ("Kom hier.") kregen de controletekst "Dit is een vraag" (18 nagekeken zinnen, 147 totaal).
- **wg** — Zelfde bron: een werkwoord buiten het gezegde (37 zinnen met zekerheid, 114 met een werkwoord buiten het gezegde waarvan ± 77 terecht, namelijk zelfstandig gebruikte infinitieven na *het/de/van/na*). Risico: gezegde met koppelwerkwoord en naamwoordelijk deel is door de bron soms afgebakend met een script (1.137 zinnen in het nieuwe corpus).
- **og** — Antwoorden hangen af van wg; dezelfde 37+ zinnen zijn fout. Risico: persoonsvorm voorop (vraag, opdracht) en onderwerp met bijzin.
- **lv** — Alleen fout als wg fout is; zelf geen aparte fout gevonden. Risico: lv of voorzetselvoorwerp bij werkwoorden zoals *wachten op*, *praten met* (twijfel).
- **mv** — Idem. Risico: weinig 1F-zinnen (228) en weinig 3F-zinnen; `mv` blijft per cel boven het testminimum.
- **zn** — Fouten: naam aan zinsbegin die niet in de namenlijst staat, wordt als soortnaam beoordeeld (Alice, Betty, Belgrado, Heerenveen; 118 zinnen, waarvan 7 in Oefenen — de controle meldt er voor Oefenen 9, waarvan enkele vals alarm zijn); 'het meer' als telwoord gelabeld (zn-antwoord mist het zelfstandig naamwoord); *boeken* als werkwoord. Risico: taalnamen (*Frans, Engels*), feestdagen (*Kerstmis* 74×, *Pasen*) en onderdelen van meerwoordnamen zijn als eigennaam gelabeld; "Nederlands" staat in een test juist als bijvoeglijk naamwoord. Dit is een **beslispunt voor JT**.
- **lw** — Risico: lidwoord gevolgd door een woord dat geen zelfstandig naamwoord is (*voor het eerst*, *het oversteken*; 3 nagekeken zinnen, 104 totaal). Meestal een nominale infinitief of vaste uitdrukking; hoort bij "twijfel/handmatig".
- **bn** — Weinig harde fouten. Risico: bijvoeglijk gebruikte telwoorden en deelwoorden (*voorziene*, *geladen*).
- **vn** — Fout: subtype *bezittelijk* wordt gegeven aan *haar/hun/zijn/ons* waar geen zelfstandig naamwoord volgt (*met haar praten*, *op haar wachten*, *We geven hun niets*): 38 zinnen, waarvan 3 in Oefenen. Risico: *je/jullie/ze* als persoonlijk of bezittelijk; "ze" vs "zij".

### Bevindingen over de hele bank

- **Duplicaten:** 62 zinnen komen dubbel voor (124 zinnen; dezelfde tekst op 1F én 2F, bijv. "Dat gaat niet."). Geen zin staat zowel nagekeken als niet-nagekeken.
- **Eerdere inconsistentie:** op 1F krijgt 1 op 7 zinnen met een eigennaam de zn-vraag (`EIGENNAAM_1F=7`), maar de lw/bn-route in Oefenen vraagt de zn-stap wél bij namen (26 nagekeken zinnen, 288 niet-nagekeken). Geen fout, wel een ontwerpkeuze die JT moet bevestigen.
- **Feedback in hoofdletters:** `klein()` laat bij og-antwoorden de hoofdletter staan als de zin begint met een zelfstandig naamwoord (144 zinnen, 12 nagekeken; "Antwoord: Honden"). Cosmetisch; voor een nette oplossing is onderscheid tussen soortnaam en twijfelnaam nodig. Alleen gedocumenteerd.

## Hints, feedback en herstel na fouten

- Twee pogingen; na de eerste fout hint, na de tweede wordt het antwoord getoond met `waarom()`. Dit geldt in Oefenen en Vrij proberen.
- In Oefenen hangt het aantal hints af van het hulpniveau (0–2); in Vrij proberen is er één stap per zin.
- Gevonden: de pv-controletekst benoemt een opdracht als vraag (opgelost in #480). Geen herstelproblemen gevonden: een fout antwoord blokkeert niet, de volgende zin start schoon.
- Beperking: feedback is zo goed als de gegevens. Een fout antwoord in de bank (zie boven) wordt ook consequent als fout uitgelegd.

## Verschillen tussen Oefenen en Vrij proberen

| | Oefenen | Vrij proberen |
|---|---|---|
| Zinnen | alleen nagekeken (1.545) | nagekeken + niet-nagekeken ("ongezien"-schakelaar) |
| Route | per onderwerp meerdere stappen (bijv. lw: zn → lw) | één stap |
| Fouten in data | 2 aantoonbare fouten | ± 70 aantoonbare fouten, ± 600 twijfelgevallen |
| Hulp | hulpniveaus 0–2, "Eerst voordoen" gebruikt nagekeken zinnen | één hint |

## Beperkingen van dit onderzoek

- Alle controles zijn regels op woordsoort en index, geen volledige taalkundige beoordeling. "Geen fout gevonden" is dus geen "goed".
- De 1.545 nagekeken zinnen zijn door Claude (AI) nagekeken; JT heeft de ontleding niet bekeken. Er is geen docentgoedkeuring op de ontleding.
- Steekproefsgewijze beoordeling door een mens is nog niet uitgevoerd; zie `BEOORDELINGSVOORSTEL.md`.

## Herhalen

```
python3 bronnen/grammaticalab/kwaliteit/bank_controle.py --json /tmp/bank.json
node --test bronnen/grammaticalab/tests/
```

Verwijzingen: [README](../README.md), [kwaliteitsaudit](KWALITEITSAUDIT-INTEGRATIE.md), [kritieke fouten](KRITIEKE-FOUTEN.md).
