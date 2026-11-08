# Actuele rekendekking en ontwikkelbacklog

Momentopname na de afzonderlijke bronmerges #348/#349/#350, main `cc46981`.
60 actieve runtimevaardigheden, generator 2.8.0. De 162 ontwerpvaardigheden zijn
54 Getallen, 26 Verhoudingen, 42 Meten/meetkunde en 40 Verbanden. Dit blijft een
voorstel; geen gevalideerde volledige curriculumdekking of officiële jaarindeling.

`dekking.json` bevat per ontwerp-ID het leerdoel, werkende runtimebinding,
gedeeltelijke overlap, bronprototype, bron-/testvindplaatsen, ontbrekende vormen,
taakgebonden voorkennis, docentgrens, voorlopige bronankers en afhankelijkheden.
`backlog.json` is de gesorteerde ontwikkelbacklog met expliciete selectie.
`node bronnen/rekenlab/inventarisatie/maak.mjs --check` controleert actualiteit.
De generator leest de actuele runtime-registry en de ongewijzigde ontwerpcatalogus;
inhoudelijke overlap/grenzen zijn expliciete handmatig beoordeelde regels.

29 ontwerpdoelen sluiten binnen het bestaande broncontract aan, elf actieve
ontwerpdoelen hebben expliciete dekkingsgaten. Daarnaast zijn er 32 gedeeltelijke
relaties met oude a/b/c-runtimevaardigheden, zeven bronprototypes/overlaproutes en
83 zonder zelfstandige maker. Deze aantallen mogen niet tot 162 minus 60 worden
vereenvoudigd: de oude twintig runtime-IDs zijn geen twintig centrale aliases.
Geen bestaande beheersing, eerste gebeurtenis of beloning wordt overgedragen.
Ook een volledig computational broncontract bewijst geen strategie, memorisatie,
proces of volledige onderwijspraktijkvalidatie.

Prioriteit weegt noodzakelijke voorkennisverbindingen, Getallen/verhoudingen,
huidige dekking, hergebruik en extra presentatie-/beoordelingsrisico. De scores
zijn transparante ontwikkelkeuzes, geen onderwijsnorm. De acht geselecteerde
IDs zijn .g.012/.014/.022/.023/.026/.033/.034/.035: product-/deelprocedures buiten
tafels, noemervoorwaarden en ontbrekende breukbewerkingen. Herkennen boven één
wordt niet als zelfstandig omzetten gerekend. Breuk maal geheel is herhaald
nemen van een breukwaarde; deel-van-hoeveelheid en breukfactor krijgen geen
primaire credit. Getalbegrip, strategie-/modelkeuze en open meten blijven hoog
op de inhoudelijke lijst, maar vragen andere representatie of docentbewijs en
passen daardoor niet verantwoord in deze ronde met bestaande eindantwoordtypen.
De volgende bouwronde blijft inactief totdat een onafhankelijke inhoudelijke
review en afzonderlijke integratie alle noodzakelijke poorten doorlopen.

De onafhankelijke review vond twee notatiegaten: g.043 accepteert de
oorspronkelijke breuk bij kommagetalproductie, v.010 accepteert een breuk in
het kommagetalveld. Beide zijn als gedeeltelijk aangemerkt; productiecode is
niet gewijzigd. Ook g.039 vermeldt de niet-waarneembare procedure. Voor g.018
en g.050 is concreet herbruikbaar bronmateriaal opgenomen zonder primaire
dekking te claimen. De selectie is door de tweede agent inhoudelijk beoordeeld.

Na bronbouw 4J is de matrix in dezelfde bron-PR bijgewerkt: acht geselecteerde
IDs staan nu als bronkandidaat vermeld. De telling wordt 29 binnen broncontract,
11 gedeeltelijk actief, 29 legacyrelaties, 15 prototypes/overlaproutes en 78
ontbrekend. De oorspronkelijke inventarisatie-PR #416 blijft de momentopname
vóór deze bouw. Geen van de acht nieuwe kandidaten is daardoor actief.
