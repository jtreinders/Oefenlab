# Buffers – controle zuurconstanten (25 oktober 2026)

Status: **externe kruiscontrole gedaan; BINAS van de gebruiker nog niet gecontroleerd**.

De applicatie in de lokale v1.2 ZIP gebruikt de onderstaande afgeronde voorlopige pKz-waarden. De getallen vallen grotendeels binnen normale verschillen tussen tabellen door afronding, temperatuur, activiteit/ionsterkte en gebruikte definitie. Gebruik ze **niet** als exacte waarden uit BINAS totdat de door de docent gebruikte editie is geraadpleegd.

| Zuur / geconjugeerde base | Huidige pKz | Onafhankelijke referentie (circa 25 °C) | Opmerking |
| --- | ---: | ---: | --- |
| Methaanzuur / methanoaat | 3,75 | 3,74–3,75 | Binnen afronding |
| Ethaanzuur / ethanoaat | 4,77 | 4,76 | Controleer afronding en BINAS-editie |
| Melkzuur / lactaat | 3,86 | 3,86 | Komt overeen |
| Benzoëzuur / benzoaat | 4,20 | 4,204 | Komt overeen |
| Ammonium / ammoniak | 9,25 | 9,24–9,25 | Binnen afronding |
| H2PO4− / HPO4²− | 7,21 | ca. 7,20–7,21 | Tweede dissociatiestap |
| HPO4²− / PO4³− | 12,32 | ca. 12,32–12,35 | Derde dissociatiestap; bij hoge pH activiteitscorrecties relevant |
| HCO3− / CO3²− | 10,33 | 10,33 | Tweede dissociatiestap |

**Let op (hoogste prioriteit voor didactiek):** bij koolzuur wordt vaak de *schijnbare eerste dissociatieconstante* van het gecombineerde CO2(aq)/H2CO3-systeem gebruikt, met pKz1 ≈ 6,35. De werkelijke eerste dissociatie van moleculair H2CO3 heeft een andere waarde. Het model in v1.2 gebruikt pKz1=6,35 en noemt de eerste soort H2CO3; dat is chemisch misleidend als niet wordt uitgelegd dat de soort een effectieve, samengenomen CO2(aq)+H2CO3-vorm is. **Vóór publicatie expliciet corrigeren:** maak een gecombineerde soort zichtbaar, benoem schijnbare pKz1, maak duidelijk dat gasuitwisseling ontbreekt. De huidige v1.2-structuurweergave mag niet impliceren dat die totale soort uitsluitend uit echte H2CO3-moleculen bestaat.

Externe bronnen ter kruiscontrole:
- IUPAC Dissociation Constants (curated dataset): https://github.com/IUPAC/Dissociation-Constants
- CRC Handbook, tabel dissociatieconstanten: https://upjv.q4md-forcefieldtools.org/Tutorial/PyRED/pH/organic_acids.pdf
- Chemkit, common Ka/Kb: https://chemkit.org/cheatsheets/common-ka-kb/
- Lumen Learning, geselecteerde Kz: https://courses.lumenlearning.com/suny-introductory-chemistry/back-matter/appendix-selected-acid-dissociation-constants-at-25c/

**Nog te doen:** waarden in de specifieke BINAS-editie controleren, vaststellen of oefenleerpad boekwaarden gebruikt en bij afwijking de methodetabel leidend maken. Controleer zowel pKz als de bijbehorende Kz-waarden op juistheid en afronding. Geen publicatie zolang dit open staat.
