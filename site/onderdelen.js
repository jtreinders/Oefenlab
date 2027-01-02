/* =====================================================================
   DIT IS HET ENIGE BESTAND DAT JE AANPAST ALS JE IETS TOEVOEGT.

   Nieuw onderdeel:
   1. Zet het html-bestand in de map van het vak (bijvoorbeeld wiskunde/).
   2. Kopieer onderaan bij ONDERDELEN een blok van { tot } en pas het aan.

   Let op de komma na elke } en de aanhalingstekens om elke tekst.
   Uitleg over alle mogelijkheden staat in LEESMIJ.txt.
   ===================================================================== */

window.SITE = {
  titel: "Oefenlab",
  ondertitel: "Oefenen en ontdekken voor vmbo, havo, vwo, mbo en hoger onderwijs. Alles werkt direct in je browser.",
  voettekst: "Reflections is oorspronkelijk gemaakt door www.input-entertainment.de en bewerkt door Jan Tiemen Reinders. Boer in de Sahel is geïnspireerd op 3rd World Farmer (3rd World Farmer Team)."
};

/* ---------------------------------------------------------------------
   VAKKEN en hun ONDERWERPEN, in de volgorde van de startpagina.

   - id        vak-id voor navigatie; applicatiepaden hoeven niet in die map te staan
   - kleur     de kleur van het vak
   - icoon     het plaatje bij de kaarten van dat onderwerp. Kies uit:
               balans, hoek, rekenmachine, bliksem, pijl, lichtstraal,
               straling, kolf, reactie, procent, deeltjes, druppel,
               plant, blad, wereldbol, grafiek, boek, ster

   Een vak of onderwerp zonder onderdelen wordt niet getoond.

   - groep     (mag weg) kop waaronder dit onderwerp staat als je een vak kiest. Onderwerpen met dezelfde
               groep staan samen onder één kop; zonder groep is de naam van het onderwerp de kop.
               Heeft een vak maar één groep, dan staat er geen kop (besluit JT 21-12-2026).
   - tussenpagina  (mag weg) de onderdelen van dit onderwerp staan niet los op de startpagina,
                   maar op deze pagina. Zoeken vindt ze wel. Draai na een wijziging
                   python3 bronnen/tussenpaginas/bouw.py (besluit JT 17-12-2026).
   --------------------------------------------------------------------- */
window.VAKKEN = [
  { id: "wiskunde", naam: "Wiskunde", kleur: "#1d4fd8", onderwerpen: [
    { id: "vergelijkingen", naam: "Vergelijkingen", icoon: "balans", groep: "Getallen en vergelijkingen" },
    { id: "hoeken",         naam: "Hoeken meten",   icoon: "hoek", groep: "Meetkunde" },
    { id: "figuren",        naam: "Vlakke figuren", icoon: "hoek", groep: "Meetkunde" },
    { id: "oppervlakte",    naam: "Oppervlakte",    icoon: "hoek", groep: "Meetkunde" },
    { id: "procenten",      naam: "Procenten en statistiek", icoon: "procent", groep: "Procenten en statistiek" },
    { id: "functies",       naam: "Functies en grafieken", icoon: "grafiek", groep: "Functies en grafieken" },
    { id: "driehoeken", naam: "Rekenen in driehoeken", icoon: "hoek", groep: "Meetkunde" },
    { id: "ruimte",         naam: "Ruimtemeetkunde", icoon: "hoek", groep: "Meetkunde" },
    { id: "eenheden",       naam: "Getallen en eenheden", icoon: "rekenmachine", groep: "Getallen en vergelijkingen" },
    { id: "complex",        naam: "Complexe getallen", icoon: "grafiek", groep: "Complexe getallen" },
    { id: "verdieping",     naam: "Verdieping",     icoon: "grafiek", groep: "Verdieping" }
  ]},
  { id: "rekenen", naam: "Rekenen", kleur: "#0e7490", onderwerpen: [
    { id: "rekenen", naam: "Start", icoon: "rekenmachine" },
    { id: "getallen", naam: "Getallen", icoon: "rekenmachine" },
    { id: "verhoudingen", naam: "Verhoudingen", icoon: "procent" },
    { id: "meten", naam: "Meten en meetkunde", icoon: "hoek" },
    { id: "verbanden", naam: "Verbanden", icoon: "grafiek" },
    { id: "klassiek", naam: "Klassiek rekenen", icoon: "rekenmachine" }
  ]},
  { id: "natuurkunde", naam: "Natuurkunde", kleur: "#155e75", onderwerpen: [
    { id: "basis", naam: "NaSk basis", icoon: "kolf", groep: "NaSk basis" },
    { id: "elektriciteit", naam: "Elektriciteit", icoon: "bliksem", groep: "Elektriciteit" },
    { id: "beweging",      naam: "Beweging",      icoon: "pijl", groep: "Beweging en krachten" },
    { id: "krachten",      naam: "Krachten",      icoon: "pijl", groep: "Beweging en krachten" },
    { id: "licht",         naam: "Licht",         icoon: "lichtstraal", groep: "Licht, geluid en golven" },
    { id: "geluid",        naam: "Geluid en golven", icoon: "grafiek", groep: "Licht, geluid en golven" },
    { id: "straling",      naam: "Straling",      icoon: "straling", groep: "Straling, atomen en quantum" },
    { id: "materie",       naam: "Gassen en materialen", icoon: "deeltjes", groep: "Warmte, gassen en materialen" },
    { id: "quantum",       naam: "Quantum en atomen", icoon: "deeltjes", groep: "Straling, atomen en quantum" },
    { id: "gravitatie",    naam: "Gravitatie en banen", icoon: "ster", groep: "Heelal en gravitatie" },
    { id: "modellen",      naam: "Natuurwetten en modellen", icoon: "grafiek", groep: "Heelal en gravitatie" },
    { id: "heelal",        naam: "Heelal",        icoon: "ster", groep: "Heelal en gravitatie" }
  ]},
  { id: "scheikunde", naam: "Scheikunde", kleur: "#0f766e", onderwerpen: [
    { id: "stoffen",     naam: "Stoffen en mengsels", icoon: "deeltjes", groep: "Stoffen en mengsels" },
    { id: "formules",    naam: "Formules en namen",   icoon: "kolf", groep: "Formules en reacties" },
    { id: "reacties",    naam: "Reacties",            icoon: "reactie", groep: "Formules en reacties" },
    { id: "rekenen",     naam: "Rekenen",             icoon: "procent", groep: "Chemisch rekenen" },
    { id: "zouten",      naam: "Zouten",              icoon: "kolf", groep: "Zouten, zuren en basen" },
    { id: "metalen",     naam: "Metalen",             icoon: "kolf", groep: "Metalen en elektrochemie" },
    { id: "zuren-basen", naam: "Zuren en basen",      icoon: "druppel", groep: "Zouten, zuren en basen" },
    { id: "koolstof",    naam: "Koolstofchemie",      icoon: "kolf", groep: "Koolstof- en biochemie" },
    { id: "elektrochemie", naam: "Elektrochemie", icoon: "bliksem", groep: "Metalen en elektrochemie" },
    { id: "biochemie", naam: "Biochemie", icoon: "blad", groep: "Koolstof- en biochemie" }
  ]},
  { id: "biologie", naam: "Biologie", kleur: "#166534", onderwerpen: [
    { id: "cellen",         naam: "Cellen",         icoon: "blad", groep: "Cellen" },
    { id: "spijsvertering", naam: "Spijsvertering", icoon: "blad", groep: "De mens" },
    { id: "bloedsomloop",   naam: "Hart en bloedsomloop", icoon: "druppel", groep: "De mens" },
    { id: "ademhaling",     naam: "Ademhaling en verbranding", icoon: "blad", groep: "De mens" },
    { id: "voortplanting",  naam: "Voortplanting", icoon: "blad", groep: "De mens" },
    { id: "regeling",       naam: "Zenuwen, hormonen en nieren", icoon: "bliksem", groep: "De mens" },
    { id: "afweer",         naam: "Afweer", icoon: "blad", groep: "De mens" },
    { id: "dna",            naam: "DNA en erfelijkheid", icoon: "blad", groep: "Cellen" },
    { id: "beweging",       naam: "Spieren en beweging", icoon: "blad", groep: "De mens" },
    { id: "planten",        naam: "Planten",        icoon: "plant", groep: "Planten" },
    { id: "ordening-evolutie", naam: "Ordening en evolutie", icoon: "blad", groep: "Ordening en evolutie" },
    { id: "ecologie",       naam: "Ecologie",       icoon: "plant", groep: "Ecologie" }
  ]},
  { id: "aardrijkskunde", naam: "Aardrijkskunde", kleur: "#7a5a12", onderwerpen: [
    { id: "topografie", naam: "Topografie", icoon: "wereldbol", groep: "Topografie" },
    { id: "landbouw", naam: "Landbouw", icoon: "plant", groep: "Mens en samenleving" },
    { id: "weer",     naam: "Weer en klimaat", icoon: "druppel", groep: "Aarde en klimaat" },
    { id: "bevolking", naam: "Bevolking", icoon: "grafiek", groep: "Mens en samenleving" },
    { id: "duurzaamheid", naam: "Duurzaamheid", icoon: "blad", groep: "Mens en samenleving" },
    { id: "landschappen", naam: "Landschappen", icoon: "plant", groep: "Aarde en klimaat" },
    { id: "platentektoniek", naam: "Platentektoniek", icoon: "wereldbol", groep: "Aarde en klimaat" },
    { id: "waterbeheer", naam: "Waterbeheer", icoon: "druppel", groep: "Aarde en klimaat" }
  ]},
  { id: "geschiedenis", naam: "Geschiedenis", kleur: "#8a4826", onderwerpen: [
    { id: "geschiedenis", naam: "Tijd, samenleving en handel", icoon: "boek" }
  ]},
  { id: "lichamelijke-opvoeding", naam: "Lichamelijke opvoeding", kleur: "#0f6b54", onderwerpen: [
    { id: "lichamelijke-opvoeding", naam: "Bewegen, tactiek en trainen", icoon: "pijl" }
  ]},
  { id: "techniek", naam: "Techniek", kleur: "#475569", onderwerpen: [
    { id: "basis", naam: "Basis techniek", icoon: "hoek", groep: "Basis techniek" },
    { id: "motoren", naam: "Motoren en aandrijving", icoon: "bliksem", groep: "Motoren, voertuigen en aandrijving" },
    { id: "mobiliteit", naam: "Voertuigen en mobiliteit", icoon: "pijl", groep: "Motoren, voertuigen en aandrijving" },
    { id: "bouwtechniek", naam: "Bouwen en hijsen", icoon: "hoek", groep: "Bouwen en verbinden" },
    { id: "installaties", naam: "Energie en installaties", icoon: "druppel", groep: "Energie en installaties" },
    { id: "automatisering", naam: "Automatiseren en regelen", icoon: "rekenmachine", groep: "Automatiseren en regelen" },
    { id: "verbinden", naam: "Lassen en verbinden", icoon: "ster", groep: "Bouwen en verbinden" },
    { id: "productietechniek", naam: "Productietechniek", icoon: "rekenmachine", groep: "Productie en procesindustrie" },
    { id: "procesindustrie", naam: "Procesindustrie", icoon: "kolf", groep: "Productie en procesindustrie" }
  ]},
  { id: "hoger-onderwijs", naam: "Hoger onderwijs", kleur: "#16233b", onderwerpen: [
    { id: "organische-chemie", naam: "Organische chemie", icoon: "kolf", groep: "Hoger onderwijs" },
    { id: "atoombouw", naam: "Atoombouw", icoon: "deeltjes", groep: "Hoger onderwijs" },
    { id: "digitale-techniek", naam: "Digitale techniek", icoon: "rekenmachine", groep: "Hoger onderwijs" },
    { id: "mechanica", naam: "Mechanica", icoon: "balans", groep: "Hoger onderwijs" },
    { id: "thermodynamica", naam: "Thermodynamica", icoon: "druppel", groep: "Hoger onderwijs" },
    { id: "elektromagnetisme", naam: "Elektromagnetisme", icoon: "bliksem", groep: "Hoger onderwijs" }
  ]},
  { id: "toetslab", naam: "Oefentoetsen", kleur: "#16233b", onderwerpen: [
    { id: "toetsen", naam: "Alle vakken", icoon: "ster" }
  ]},
  { id: "presentatielab", naam: "Presentaties", kleur: "#16233b", onderwerpen: [
    { id: "presentaties", naam: "Alle vakken", icoon: "boek" }
  ]},
  { id: "proefjes", naam: "Proefjes", kleur: "#16233b", onderwerpen: [
    { id: "proefjes", naam: "Alle vakken", icoon: "kolf" }
  ]},
  { id: "examentrainer", naam: "Examentrainer", kleur: "#16233b", onderwerpen: [
    { id: "examens", naam: "Centrale examens", icoon: "ster" }
  ]},
  { id: "maatschappijleer", naam: "Maatschappijleer", kleur: "#86198f", onderwerpen: [
    { id: "politiek", naam: "Politiek en democratie", icoon: "balans", groep: "Maatschappijleer" },
    { id: "media", naam: "Media", icoon: "wereldbol", groep: "Maatschappijleer" }
  ]},
  { id: "nederlands", naam: "Nederlands", kleur: "#9f1239", onderwerpen: [
    { id: "lezen", naam: "Lezen", icoon: "boek" },
    { id: "grammatica", naam: "Grammatica", icoon: "boek" },
    { id: "schrijven", naam: "Spelling en stijl", icoon: "boek" },
    { id: "woordsoorten", naam: "Woordsoorten", icoon: "boek", tussenpagina: "nederlands/overzicht/woordsoorten.html", groep: "Grammatica" },
    { id: "zinsdelen", naam: "Zinsdelen", icoon: "boek", tussenpagina: "nederlands/overzicht/zinsbouw.html", groep: "Grammatica" },
    { id: "werkwoordspelling", naam: "Werkwoordspelling", icoon: "boek", tussenpagina: "nederlands/overzicht/werkwoorden.html", groep: "Spelling en stijl" },
    { id: "spelling", naam: "Spelling", icoon: "boek", tussenpagina: "nederlands/overzicht/spelling.html", groep: "Spelling en stijl" },
    { id: "formuleren", naam: "Formuleren", icoon: "boek", tussenpagina: "nederlands/overzicht/formuleren-en-stijl.html", groep: "Spelling en stijl" },
    { id: "stijl", naam: "Woorden en stijl", icoon: "boek", tussenpagina: "nederlands/overzicht/formuleren-en-stijl.html", groep: "Spelling en stijl" },
    { id: "spreken", naam: "Spreken en luisteren", icoon: "boek" },
    { id: "nt2", naam: "Nederlands als tweede taal", icoon: "boek" }
  ]},
  { id: "engels", naam: "Engels", kleur: "#be185d", onderwerpen: [
    { id: "grammatica", naam: "Grammatica", icoon: "boek" },
    { id: "werkwoorden", naam: "Werkwoorden", icoon: "boek", tussenpagina: "engels/overzicht/grammatica.html", groep: "Grammatica" },
    { id: "woordsoorten", naam: "Woordsoorten", icoon: "boek", tussenpagina: "engels/overzicht/grammatica.html", groep: "Grammatica" },
    { id: "zinsbouw", naam: "Zinsbouw", icoon: "boek", tussenpagina: "engels/overzicht/grammatica.html", groep: "Grammatica" },
    { id: "literatuur", naam: "Literatuur", icoon: "boek" },
    { id: "spreken", naam: "Spreken en luisteren", icoon: "boek" }
  ]},
  { id: "frans", naam: "Frans", kleur: "#3730a3", onderwerpen: [
    { id: "grammatica", naam: "Grammatica", icoon: "boek" },
    { id: "werkwoorden", naam: "Werkwoorden", icoon: "boek", tussenpagina: "frans/overzicht/grammatica.html", groep: "Grammatica" },
    { id: "woordsoorten", naam: "Woordsoorten", icoon: "boek", tussenpagina: "frans/overzicht/grammatica.html", groep: "Grammatica" },
    { id: "zinsbouw", naam: "Zinsbouw", icoon: "boek", tussenpagina: "frans/overzicht/grammatica.html", groep: "Grammatica" },
    { id: "spreken", naam: "Spreken en luisteren", icoon: "boek" },
    { id: "literatuur", naam: "Literatuur", icoon: "boek" }
  ]},
  { id: "duits", naam: "Duits", kleur: "#4d7c0f", onderwerpen: [
    { id: "grammatica", naam: "Grammatica", icoon: "boek" },
    { id: "werkwoorden", naam: "Werkwoorden", icoon: "boek", tussenpagina: "duits/overzicht/grammatica.html", groep: "Grammatica" },
    { id: "woordsoorten", naam: "Woordsoorten", icoon: "boek", tussenpagina: "duits/overzicht/grammatica.html", groep: "Grammatica" },
    { id: "zinsbouw", naam: "Zinsbouw", icoon: "boek", tussenpagina: "duits/overzicht/grammatica.html", groep: "Grammatica" },
    { id: "spelling", naam: "Spelling en getallen", icoon: "boek", tussenpagina: "duits/overzicht/grammatica.html", groep: "Grammatica" },
    { id: "spreken", naam: "Spreken en luisteren", icoon: "boek" }
  ]},
  { id: "koken", naam: "Koken", kleur: "#74305a", onderwerpen: [
    { id: "keuken", naam: "Scheikunde in de keuken", icoon: "kolf" }
  ]},
  { id: "overig", naam: "Overig", kleur: "#475569", onderwerpen: [
    { id: "vaarbewijs", naam: "Vaarbewijs", icoon: "ster" }
  ]}
];

/* ---------------------------------------------------------------------
   ONDERDELEN

   vak, onderwerp   de id's uit de lijst hierboven
   titel, tekst     wat de leerling op de kaart leest; tekst is maximaal 100 tekens
                    (alle kaarten zijn even groot, besluit JT 10-12-2026)
   zoektekst        (mag weg) langere omschrijving: niet op de kaart, wel voor
                    zoeken en voor het blok "Over dit onderdeel" in de app
   schooltype       vmbo, havo, vwo, havo/vwo, vmbo/havo, vmbo/vwo, beide (toont "Alle niveaus"),
                    mbo, hoger (alleen hoger onderwijs), volwassen (volwassenonderwijs) of geen
   mbo: true             (mag weg) is ook geschikt voor mbo
   hogeronderwijs: true  (mag weg) heeft ook een niveau voor hbo/wo
   bouw             onderbouw, bovenbouw, beide of geen; alleen onderbouw of
                    bovenbouw komt als label op de kaart
   kwaliteitsstatus ontwikkeling (toont "In ontwikkeling") of weglaten.
                    Proefversie en Bèta bestaan niet meer (besluit JT 10-12-2026).
   mobiel: false    (mag weg) toont "Niet geschikt voor mobiel"
   soort            klein label op de kaart, bijvoorbeeld:
                    Leerpad, Oefenen, Simulatie, Spel, Animatie, Hulpmiddel
                    ("Lab" komt niet als label op de kaart)
   plaatje          (mag weg) uitsnede uit de app, in de map img/, liggend 2:1
                    (480 x 240 pixels). Zonder plaatje komt het pictogram.
   bestand          het bestand dat opent als je op de kaart klikt
   varianten        (mag weg) meerdere versies op één kaart, zoals talen.
                    De eerste variant opent ook als je op de titel klikt.
   slot: true       (mag weg) toont een slotje: er is een vraag nodig
   --------------------------------------------------------------------- */
window.ONDERDELEN = [
  {
    vak: "overig", onderwerp: "vaarbewijs", titel: "Vaarbewijs", soort: "Lab",
    schooltype: "volwassen", bouw: "geen", kwaliteitsstatus: "ontwikkeling",
    tekst: "Oefen vaarregels, veiligheid, diepte, bruggen en koers voor het Klein Vaarbewijs.",
    zoektekst: "Klein Vaarbewijs I en II, vaarregels, BPR, veiligheid aan boord, sluizen, navigatie, koers en stroom. Eerste oefenversie voor volwassenonderwijs.",
    plaatje: "img/vaarbewijs.jpg", bestand: "overig/vaarbewijs/"
  },
  /* ================= Koken ================= */
  {
    vak: "koken", onderwerp: "keuken", titel: "Het ei", soort: "Lab",
    schooltype: "geen", bouw: "geen", kwaliteitsstatus: "ontwikkeling",
    tekst: "Verwarm, kook en klop een ei. Zie waarom het hard wordt en waar schuim vandaan komt.",
    zoektekst: "Koken en scheikunde: eiwit, proteïne, dooier, stollen, denatureren, denaturatie, netwerk, kooktijd, zachtgekookt en hardgekookt ei, groene rand, ijzersulfide, eiwit kloppen, schuim, meringue, ovalbumine, ceviche.",
    plaatje: "img/koken-ei.jpg", bestand: "koken/ei/index.html"
  },
  {
    vak: "koken", onderwerp: "keuken", titel: "Bruin bakken", soort: "Lab",
    schooltype: "geen", bouw: "geen", kwaliteitsstatus: "ontwikkeling",
    tekst: "Bak vlees, brood en friet. Ontdek waarom een korst bruin wordt en waarom water dat tegenhoudt.",
    zoektekst: "Koken en scheikunde: maillard, maillardreactie, karamel, karamelliseren, suiker, aminozuren, korst, brood, vlees aanbraden, dichtschroeien, friet, acrylamide, pretzel, loog, geurstoffen, melanoïdinen.",
    plaatje: "img/koken-bruin-bakken.jpg", bestand: "koken/bruin-bakken/index.html"
  },
  {
    vak: "koken", onderwerp: "keuken", titel: "Rijzen", soort: "Lab",
    schooltype: "geen", bouw: "geen", kwaliteitsstatus: "ontwikkeling",
    tekst: "Laat deeg rijzen met gist of bakpoeder. Ontdek waar de gaatjes in brood vandaan komen.",
    zoektekst: "Koken en scheikunde: gist, gisten, vergisting, bakpoeder, zuiveringszout, natriumwaterstofcarbonaat, koolstofdioxide, CO2, deeg, kneden, gluten, brood bakken, oven, ovenrijs, zuurdesem, cake, soes, bladerdeeg.",
    plaatje: "img/koken-rijzen.jpg", bestand: "koken/rijzen/index.html"
  },
  {
    vak: "koken", onderwerp: "keuken", titel: "Mayonaise, room en schuim", soort: "Lab",
    schooltype: "geen", bouw: "geen", kwaliteitsstatus: "ontwikkeling",
    tekst: "Meng olie en water en klop room. Ontdek waarom mayonaise stevig is en waarom een saus schift.",
    zoektekst: "Koken en scheikunde: emulsie, emulgator, lecithine, eigeel, olie en water, mayonaise, schiften, slagroom, room kloppen, boter, karnemelk, margarine, vetbolletjes, schuim, E322, E471, mosterd, dressing.",
    plaatje: "img/koken-emulsies.jpg", bestand: "koken/emulsies/index.html"
  },
  /* ================= Ontwikkelmarathon ================= */
  {
    vak: "aardrijkskunde", onderwerp: "platentektoniek",
    titel: "Platentektoniek en aardbevingen", soort: "Lab",
    schooltype: "havo/vwo", bouw: "beide",
    tekst: "Kies een plek op de kaart. Onderzoek plaatgrenzen, aardbevingen en tsunami’s.",
    zoektekst: "Onderzoek plaattektoniek, divergentie, convergentie, transformbreuken, subductie, gebergtevorming, vulkanisme, P- en S-golven en tsunami’s.",
    plaatje: "img/platentektonieklab.jpg",
    bestand: "aardrijkskunde/platentektonieklab/index.html"
  },
  {
    vak: "aardrijkskunde", onderwerp: "platentektoniek",
    titel: "Vulkanen",
    schooltype: "havo/vwo", bouw: "bovenbouw", kwaliteitsstatus: "ontwikkeling",
    soort: "Lab",
    tekst: "Meng magma, bouw een vulkaan, laat hem instorten en reken met een hotspot.", zoektekst: "Onderzoek wat magma dun of taai maakt en waarom een uitbarsting rustig of explosief is. Bouw een schildvulkaan en een stratovulkaan, laat een caldera instorten, schuif een plaat over een hotspot en beoordeel het gevaar van gloedwolken en lahars.",
    plaatje: "img/vulkanen.jpg",
    bestand: "aardrijkskunde/vulkanen/index.html"
  },
  {
    vak: "aardrijkskunde", onderwerp: "bevolking",
    titel: "Wereldsteden in de VS",
    schooltype: "havo/vwo", bouw: "bovenbouw", kwaliteitsstatus: "ontwikkeling",
    soort: "Lab",
    tekst: "Rijd van centrum naar suburb, bouw een edge city en onderzoek wie waar woont.", zoektekst: "New York, Los Angeles, Washington, global city, megastad, hub en spoke, CBD, transitiezone, suburb, edge city, urban sprawl, gated community, redlining, segregatie, kettingmigratie, gentrificatie, back office, cluster, lobby, BosWash, megalopolis, Sun Belt.",
    plaatje: "img/wereldsteden-vs.jpg",
    bestand: "aardrijkskunde/wereldsteden-vs/index.html"
  },
  {
    vak: "aardrijkskunde", onderwerp: "bevolking",
    titel: "Randstad, wijk en buurt",
    schooltype: "havo/vwo", bouw: "bovenbouw", kwaliteitsstatus: "ontwikkeling",
    soort: "Lab",
    tekst: "Verdeel een polder, reis door 75 jaar Randstad en vergelijk wijken met echte cijfers.", zoektekst: "Randstad, Noordvleugel en Zuidvleugel, Groene Hart, mainport, krimp, vergrijzing, drempelwaarde en reikwijdte, ruimtelijke ordening, Omgevingswet, Nota Ruimte, groeikernen, Vinex, compacte stad, leefbaarheid, sociale veiligheid, wijkprofiel, herstructurering, gentrificatie en segregatie.",
    plaatje: "img/randstad-en-wijk.jpg",
    bestand: "aardrijkskunde/randstad-en-wijk/index.html"
  },
  {
    vak: "aardrijkskunde", onderwerp: "bevolking",
    titel: "Zuid-Amerika",
    schooltype: "havo/vwo", bouw: "bovenbouw", kwaliteitsstatus: "ontwikkeling",
    soort: "Lab",
    tekst: "Zet El Niño aan, boor naar koper, regeer een grondstoffenland en bescherm een dorp.", zoektekst: "Andes, Amazone, El Niño, hoogtezones, vlakke subductie, koper, lithium, aardolie, grondstoffenvloek, Gini en Lorenzcurve, favela, ontbossing, Mercosur, cliëntelisme, natuurrampen en hazard management.",
    plaatje: "img/zuid-amerika.jpg",
    bestand: "aardrijkskunde/zuid-amerika/index.html"
  },
  {
    vak: "aardrijkskunde", onderwerp: "landschappen",
    titel: "Landschapszones en landdegradatie",
    schooltype: "havo/vwo", bouw: "bovenbouw", kwaliteitsstatus: "ontwikkeling",
    soort: "Lab",
    tekst: "Maak een landschap met warmte en regen en ontdek hoe zout, vee en dooi het land aantasten.", zoektekst: "Landschapszones, geofactoren, humus, podzol, zwarte aarde, nuttige neerslag, bodemerosie, terrassen, verzilting, irrigatie, verwoestijning, overbeweiding, Sahel, Grote Groene Muur, permafrost en monocultuur.",
    plaatje: "img/landschapszones.jpg",
    bestand: "aardrijkskunde/landschapszones/index.html"
  },
  {
    vak: "aardrijkskunde", onderwerp: "bevolking",
    titel: "Globalisering",
    schooltype: "havo/vwo", bouw: "bovenbouw", kwaliteitsstatus: "ontwikkeling",
    soort: "Lab",
    tekst: "Laat de wereld krimpen, stuur een container om Afrika en verplaats een fabriek.", zoektekst: "Tijd-ruimtecompressie, relatieve ligging, container, interactietheorie, ruilvoet, productieketen, multinationals, hegemoniale staten, kolonialisme, global shift, culturele globalisering, backwash en spread.",
    plaatje: "img/globalisering.jpg",
    bestand: "aardrijkskunde/globalisering/index.html"
  },
  {
    vak: "aardrijkskunde", onderwerp: "platentektoniek",
    titel: "Continenten op drift",
    schooltype: "havo/vwo", bouw: "bovenbouw", kwaliteitsstatus: "ontwikkeling",
    soort: "Lab",
    tekst: "Schuif de aarde terug naar Pangea, zoek het bewijs en volg Nederland vanaf de evenaar.", zoektekst: "Draai de aarde en ga 320 miljoen jaar terug naar Pangea. Zoek bewijs in fossielen, landijs en gebergten, volg een plek door de tijd, ontdek ridge push en slab pull, maak plooien, horsten en slenken en neem de lift naar de aardkern.",
    plaatje: "img/continenten-op-drift.jpg",
    bestand: "aardrijkskunde/continenten-op-drift/index.html"
  },
  {
    vak: "aardrijkskunde", onderwerp: "platentektoniek",
    titel: "Gesteentekringloop",
    schooltype: "havo/vwo", bouw: "bovenbouw", kwaliteitsstatus: "ontwikkeling",
    soort: "Lab",
    tekst: "Laat magma stollen, herken gesteente op foto’s en stuur een steen door de kringloop.", zoektekst: "Herken stollingsgesteente, sedimentgesteente en metamorf gesteente op foto’s. Laat magma snel of langzaam stollen, begraaf klei tot leisteen, schist en gneis, zoek waar een gesteente ontstond en laat een gebergte opveren.",
    plaatje: "img/gesteentekringloop.jpg",
    bestand: "aardrijkskunde/gesteentekringloop/index.html"
  },
  {
    vak: "aardrijkskunde", onderwerp: "waterbeheer",
    titel: "Sluizen, dijken en polders", soort: "Lab",
    schooltype: "beide", bouw: "beide",
    tekst: "Bedien een sluis. Onderzoek dijkkwel, polderpeil en afvalwaterzuivering.",
    zoektekst: "Schut een schip. Onderzoek waterdruk, grondwater, kwel, piping, polders, gemalen, peilbeheer en de stappen in een rioolwaterzuivering.",
    plaatje: "img/waterbouwlab.jpg",
    bestand: "aardrijkskunde/waterbouwlab/index.html"
  },
  {
    vak: "aardrijkskunde", onderwerp: "waterbeheer",
    titel: "Hoogwater",
    schooltype: "beide", bouw: "onderbouw", kwaliteitsstatus: "ontwikkeling",
    soort: "Lab",
    tekst: "Laat het regenen op bos, akkers of stad. Bescherm de stad, maar denk ook aan het dorp.",
    zoektekst: "Laat een bui vallen op bos, akkers of stad en voorspel de piekafvoer. Kies vasthouden, bergen, ruimte voor de rivier of een hogere dijk en kijk wat er stroomafwaarts gebeurt. Met luchtfoto’s van Reevediep, Spiegelwaal en Zandmotor, de overstroming van de Geul in 2021, uiterwaarden, wadi en zandsuppletie.",
    plaatje: "img/hoogwater.jpg",
    bestand: "aardrijkskunde/hoogwater/index.html"
  },
  {
    vak: "geschiedenis", onderwerp: "geschiedenis",
    titel: "De tien tijdvakken", soort: "Lab",
    schooltype: "beide", bouw: "onderbouw", kwaliteitsstatus: "ontwikkeling",
    tekst: "Bouw de tijdbalk, graaf in de bodem en zoek wat er nog niet bestond.",
    zoektekst: "Tijdvakken, tijdbalk, tijdlijn, eeuw, jaartal, voor Christus, jaartelling, chronologie, prehistorie, oudheid, middeleeuwen, vroegmoderne tijd, moderne tijd, jagers en boeren, Grieken en Romeinen, monniken en ridders, steden en staten, ontdekkers en hervormers, regenten en vorsten, pruiken en revoluties, burgers en stoommachines, wereldoorlogen, televisie en computer, kenmerkende aspecten, anachronisme, archeologie, bron, hunebed, limes, Karel de Grote, Beeldenstorm, VOC, WIC, slavernij, verlichting. Vmbo, havo en vwo.",
    plaatje: "img/tijdvakken.jpg",
    bestand: "geschiedenis/tijdvakken/index.html"
  },
  {
    vak: "geschiedenis", onderwerp: "geschiedenis",
    titel: "Jagers, boeren en oudheid", soort: "Lab",
    schooltype: "beide", bouw: "onderbouw", kwaliteitsstatus: "ontwikkeling",
    tekst: "Leid een groep jagers, verdeel de oogst, volg de Nijl en laat Rome groeien.",
    zoektekst: "Prehistorie, oudheid, jagers en verzamelaars, landbouw, eerste boeren, hunebed, zaaigoed, Egypte, Nijl, slib, irrigatie, farao, piramide, mummie, hiërogliefen, Tweestromenland, Mesopotamië, schrift, spijkerschrift, Grieken, stadstaat, Athene, Sparta, democratie, volksvergadering, filosofen, Alexander de Grote, Romeinen, Rome, Karthago, republiek, consul, senaat, keizer Augustus, Caesar, limes, Bataven, romanisering, val van Rome, jodendom, christendom, islam, monotheïsme, diaspora, Constantijn, Mohammed. Vmbo, havo en vwo.",
    plaatje: "img/jagers-boeren-oudheid.jpg",
    bestand: "geschiedenis/jagers-boeren-oudheid/index.html"
  },
  {
    vak: "geschiedenis", onderwerp: "geschiedenis",
    titel: "Middeleeuwen", soort: "Lab",
    schooltype: "beide", bouw: "onderbouw", kwaliteitsstatus: "ontwikkeling",
    tekst: "Bouw een stad, bestuur het land van een heer en volg de Hanze op de kaart.",
    zoektekst: "Middeleeuwen, monniken en ridders, steden en staten, domein, hofstelsel, horige, horigheid, herendienst, tiende, leenstelsel, feodalisme, leenheer, leenman, vazal, ridder, kasteel, klooster, monnik, standen, geestelijkheid, adel, derde stand, Willibrord, Karel de Grote, Vikingen, islam, Mohammed, Bagdad, drieslagstelsel, stadsrechten, gilde, markt, Hanze, kruistochten, Jeruzalem, pest, investituurstrijd, Canossa, centralisatie, Magna Carta, bron. Vmbo, havo en vwo.",
    plaatje: "img/middeleeuwen.jpg",
    bestand: "geschiedenis/middeleeuwen/index.html"
  },
  {
    vak: "geschiedenis", onderwerp: "geschiedenis",
    titel: "Ontdekkers, Opstand en Republiek", soort: "Lab",
    schooltype: "beide", bouw: "onderbouw", kwaliteitsstatus: "ontwikkeling",
    tekst: "Vaar mee met Columbus, bestuur een stad in 1572 en red Leiden met water.",
    zoektekst: "Ontdekkingsreizen, Columbus, Vasco da Gama, Magellaan, Willem Barentsz, Nova Zembla, Cornelis de Houtman, Azteken, Reformatie, Luther, aflaat, Calvijn, protestant, katholiek, drukpers, hagenpreek, Beeldenstorm, Filips II, Alva, Willem van Oranje, Geuzen, Den Briel, Leidens ontzet, Unie van Utrecht, Plakkaat van Verlatinghe, Tachtigjarige Oorlog, Vrede van Münster, Republiek, Staten-Generaal, stadhouder, regenten, Gouden Eeuw, zeventiende eeuw, VOC, Batavia, Banda, schuilkerk, renaissance, humanisme, Erasmus, absolutisme, Lodewijk XIV. Vmbo, havo en vwo.",
    plaatje: "img/opstand-en-republiek.jpg",
    bestand: "geschiedenis/opstand-en-republiek/index.html"
  },
  {
    vak: "geschiedenis", onderwerp: "geschiedenis",
    titel: "Slavernij en kolonisatie", soort: "Lab",
    schooltype: "beide", bouw: "onderbouw", kwaliteitsstatus: "ontwikkeling",
    tekst: "Schuif door de tijd op de kaart en onderzoek plantages, verzet en afschaffing.",
    zoektekst: "Slavernij, tot slaaf gemaakt, slavenhandel, trans-Atlantische slavenhandel, driehoekshandel, kolonie, kolonisatie, kolonialisme, VOC, WIC, plantage, Suriname, Curaçao, Caribische eilanden, Banda, Batavia, Indonesië, Nederlands-Indië, Elmina, Ghana, marrons, Tula, Boni, Anton de Kom, Haïti, verzet, opstand, afschaffing, 1863, staatstoezicht, contractarbeid, cultuurstelsel, Keti Koti, excuses, onafhankelijkheid, racisme, bronnen. Vmbo, havo en vwo.",
    plaatje: "img/slavernij-en-kolonisatie.jpg",
    bestand: "geschiedenis/slavernij-en-kolonisatie/index.html"
  },
  {
    vak: "geschiedenis", onderwerp: "geschiedenis",
    titel: "Grenzen door de tijd", soort: "Lab",
    schooltype: "beide", bouw: "beide",
    tekst: "Vergelijk historische kaarten en ontdek hoe grenzen en handelsroutes veranderden.",
    zoektekst: "Reis door zes historische peiljaren. Vergelijk grenzen, bestuur en gebeurtenissen in Europa en de Lage Landen en volg wereldwijde handelsverbindingen.",
    plaatje: "img/tijdreislab.jpg",
    bestand: "geschiedenis/tijdreislab/index.html"
  },
  {
    vak: "geschiedenis", onderwerp: "geschiedenis",
    titel: "Verlichting en Franse Revolutie", soort: "Lab",
    schooltype: "beide", bouw: "onderbouw", kwaliteitsstatus: "ontwikkeling",
    tekst: "Stem mee in 1789, verdeel de macht en ontdek voor wie vrijheid echt gold.",
    zoektekst: "Verlichting, Franse Revolutie, 1789, Bastille, drie standen, adel, geestelijkheid, derde stand, Staten-Generaal, absolute koning, Lodewijk XIV, Lodewijk XVI, Montesquieu, Voltaire, Rousseau, Diderot, scheiding van de machten, trias politica, rechten van de mens, grondwet, republiek, Schrikbewind, Robespierre, guillotine, Napoleon, Waterloo, Moskou, Bataafse Republiek, patriotten, Franse tijd, slavernij, Haïti, Toussaint Louverture, pruiken en revoluties, oorzaak, aanleiding, gevolg.",
    plaatje: "img/verlichting-en-revolutie.jpg",
    bestand: "geschiedenis/verlichting-en-revolutie/index.html"
  },
  {
    vak: "geschiedenis", onderwerp: "geschiedenis",
    titel: "Industriële revolutie", soort: "Lab",
    schooltype: "beide", bouw: "beide",
    tekst: "Laat een textielstad groeien. Onderzoek banen, woningen, lonen en kinderarbeid.",
    zoektekst: "Vergelijk mechanisatie, stedelijke groei, woningbouw, transport en arbeidswetgeving in een fictieve industriestad tussen 1780 en 1900.",
    plaatje: "img/industriele-revolutie.jpg",
    bestand: "geschiedenis/industriele-revolutie/index.html"
  },
  {
    vak: "geschiedenis", onderwerp: "geschiedenis",
    titel: "Handelsroutes", soort: "Lab",
    schooltype: "beide", bouw: "beide",
    tekst: "Volg handelsroutes over land en zee en onderzoek koloniale macht en slavernij.",
    zoektekst: "Vergelijk vervoer op de Hanze, Zijderoutes, het VOC-netwerk, Atlantische routes en de Suezroute. Onderzoek goederenstromen, dwang en economische gevolgen.",
    plaatje: "img/handelslab.jpg",
    bestand: "geschiedenis/handelslab/index.html"
  },
  {
    vak: "geschiedenis", onderwerp: "geschiedenis",
    titel: "Stemrecht en grondwet", soort: "Lab",
    schooltype: "vmbo", bouw: "bovenbouw", kwaliteitsstatus: "ontwikkeling",
    tekst: "Wie mocht er stemmen in 1850, 1918 en nu? Ontdek hoe de macht en je rechten zijn verdeeld.",
    zoektekst: "Grondwet van 1848 en Thorbecke, censuskiesrecht, algemeen kiesrecht 1917 en 1919, Aletta Jacobs, pacificatie, evenredige vertegenwoordiging, klassieke en sociale grondrechten, scheiding der machten, trias politica en rechtsstaat.",
    plaatje: "img/stemrecht-en-grondwet.jpg",
    bestand: "geschiedenis/stemrecht-en-grondwet/index.html"
  },
  {
    vak: "geschiedenis", onderwerp: "geschiedenis",
    titel: "Eerste Wereldoorlog", soort: "Lab",
    schooltype: "vmbo", bouw: "bovenbouw", kwaliteitsstatus: "ontwikkeling",
    tekst: "Volg op de kaart hoe de oorlog begon. Bekijk een loopgraaf en wat Nederland ervan merkte.",
    zoektekst: "WO I, 1914-1918: militarisme, nationalisme, imperialisme, bondgenootschappen, moord in Sarajevo, Frans Ferdinand, Von Schlieffenplan, loopgraven, gifgas, tank, propaganda, censuur, totale oorlog, Centralen en Geallieerden, neutraal Nederland, mobilisatie, dodendraad, Belgische vluchtelingen, distributie en bonkaart.",
    plaatje: "img/eerste-wereldoorlog.jpg",
    bestand: "geschiedenis/eerste-wereldoorlog/index.html"
  },
  {
    vak: "geschiedenis", onderwerp: "geschiedenis",
    titel: "Interbellum en nazi-Duitsland", soort: "Lab",
    schooltype: "vmbo", bouw: "bovenbouw", kwaliteitsstatus: "ontwikkeling",
    tekst: "Hoe werd Duitsland een dictatuur? Volg de crisis, de verkiezingen en de val van de democratie.",
    zoektekst: "1918-1939: Verdrag van Versailles, herstelbetalingen, Volkenbond, Republiek van Weimar, inflatie, beurskrach 1929, crisis, Hitler, NSDAP, dictatuur, propaganda, censuur, antisemitisme, rassenwetten, Kristallnacht, Mussolini en fascisme, Lenin, Stalin en de Sovjet-Unie, Colijn, stempelen, werkverschaffing, Mussert en de NSB.",
    plaatje: "img/interbellum.jpg",
    bestand: "geschiedenis/interbellum/index.html"
  },
  {
    vak: "geschiedenis", onderwerp: "geschiedenis",
    titel: "Tweede Wereldoorlog en Holocaust", soort: "Lab",
    schooltype: "vmbo", bouw: "bovenbouw", kwaliteitsstatus: "ontwikkeling",
    tekst: "Volg de oorlog op de kaart. Leer over bezetting, de Holocaust, verzet en bevrijding.",
    zoektekst: "Verloop en keerpunten van de Tweede Wereldoorlog, Blitzkrieg, Stalingrad, D-Day, de bezetting van Nederland, NSB, censuur, persoonsbewijs, Jodenvervolging, Februaristaking, Westerbork, Holocaust, Shoah, onderduiken, Anne Frank, collaboratie en verzet, Hongerwinter, Indonesië onder Japan, romusha, bevrijding en herdenken. Met bronvragen.",
    plaatje: "img/tweede-wereldoorlog.jpg",
    bestand: "geschiedenis/tweede-wereldoorlog/index.html"
  },
  {
    vak: "geschiedenis", onderwerp: "geschiedenis",
    titel: "Koude Oorlog", soort: "Lab",
    schooltype: "vmbo", bouw: "bovenbouw", kwaliteitsstatus: "ontwikkeling",
    tekst: "Bekijk hoe Europa verdeeld raakte: Berlijn, de Muur, de Cubacrisis en de val van de Muur.",
    zoektekst: "Zie op de kaart van 1945 tot 1991 hoe de NAVO en het Warschaupact ontstonden. Organiseer de luchtbrug naar West-Berlijn, vergelijk de raketten op Cuba en in Turkije en stem in de Veiligheidsraad van de VN. Met IJzeren Gordijn, Marshallplan, BRD, DDR, Hongaarse opstand, Praagse Lente, Gorbatsjov, glasnost en perestrojka.",
    plaatje: "img/koude-oorlog.jpg",
    bestand: "geschiedenis/koude-oorlog/index.html"
  },
  {
    vak: "biologie", onderwerp: "cellen",
    titel: "Osmose", soort: "Lab",
    schooltype: "beide", bouw: "beide", kwaliteitsstatus: "ontwikkeling",
    tekst: "Zet een cel in zoet, gelijk en zout water. Zie turgor en plasmolyse en oefen met het model.",
    zoektekst: "Zet een plantencel en een dierlijke cel in zoet water, water dat even zout is als de cel, en zout water. Voorspel wat er gebeurt en zie de celinhoud loslaten van de celwand (plasmolyse). Vmbo-b/k en vmbo-gt met drie baden, en een eigen pagina voor havo/vwo met mOsm/L en waterpotentiaal.",
    plaatje: "img/osmoselab.jpg",
    bestand: "biologie/osmose/osmoselab.html"
  },
  {
    vak: "biologie", onderwerp: "cellen",
    titel: "Fotosynthese", soort: "Lab",
    schooltype: "beide", bouw: "beide",
    tekst: "Hoe maakt een plant voedsel? Doe de belletjesproef met waterpest en bekijk huidmondjes.",
    zoektekst: "Fotosynthese in woorden: koolstofdioxide + water → glucose + zuurstof, met licht en bladgroen. Huidmondjes, de belletjesproef met waterpest en het verschil met verbranding (dissimilatie). Verdieping voor havo/vwo: bruto en netto fotosynthese, beperkende factoren en responscurves.",
    plaatje: "img/fotosyntheselab.jpg",
    bestand: "biologie/fotosynthese/fotosyntheselab.html"
  },
  {
    vak: "techniek", onderwerp: "installaties",
    titel: "Installaties in huis", soort: "Lab",
    schooltype: "vmbo", bouw: "geen", mbo: true, hogeronderwijs: true,
    tekst: "Cv-ketel, warm water, ventilatie, riool en isolatie. Meet, voorspel en zoek storingen.",
    zoektekst: "Volg water, lucht en warmte door een woning. Verwarming en warm water: cv-ketel, HR-ketel, warmtewisselaar, warmtenet, zonneboiler en airco. Ventilatie, riool en isolatie: balansventilatie met warmteterugwinning (WTW), riolering, sifon, waterslot, gebouwisolatie, U-waarde, koudebrug en condensatie. Meet temperaturen en vermogens, oefen op het model en zoek storingen. Ook warmte terugwinnen met pinch en exergie, rook door een open deur en regenwater met infiltratie en buffer. Voor vmbo, mbo en hbo.",
    plaatje: "img/installatietechnieklab.jpg",
    bestand: "techniek/installatietechnieklab/"
  },
  {
    vak: "techniek", onderwerp: "mobiliteit",
    titel: "Auto: remmen, sturen en veren", soort: "Lab",
    schooltype: "vmbo", bouw: "beide", mbo: true,
    tekst: "Kijk in remmen, stuurhuis en wielophanging. Vergelijk remmen met en zonder ABS.",
    zoektekst: "gewichtsverplaatsing en grip. Onderzoek schijfrem, trommelrem, ABS, ESP, stuurbekrachtiging, vering, schokdempers en wielophanging. Geschikt voor vmbo en mbo.",
    plaatje: "img/autotechnieklab.jpg",
    bestand: "techniek/autotechnieklab/"
  },
  {
    vak: "natuurkunde", onderwerp: "elektriciteit",
    titel: "Stroomnet en transformator", soort: "Lab",
    schooltype: "beide", bouw: "bovenbouw", mbo: true, hogeronderwijs: true,
    tekst: "Volg elektriciteit van centrale tot wijk. Met verdieping: driefasenstroom, laadpalen en een vol net.",
    zoektekst: "Verdieping bij elektriciteit. Transformator en transport zijn examenstof; de rest is verdieping. Onderzoek transformatoren, transportverlies, driefasenspanning in ster en driehoek, laadvermogen, netbalancering en netcongestie.",
    plaatje: "img/elektriciteitsnetlab.jpg",
    bestand: "natuurkunde/elektriciteitsnetlab/"
  },
  {
    vak: "techniek", onderwerp: "installaties",
    titel: "Zonnepanelen, wind en waterstof", soort: "Lab",
    schooltype: "vmbo", bouw: "geen", mbo: true, hogeronderwijs: true,
    tekst: "Meet zon, wind en waterstof en breng productie, opslag en verbruik in balans.",
    zoektekst: "Onderzoek zonnepanelen, PV-schakelingen, MPPT, windturbines, PEM-elektrolyse, energieopslag en de energiebalans van een etmaal. Voor vmbo, mbo en hbo.",
    plaatje: "img/duurzame-energielab.jpg",
    bestand: "techniek/duurzame-energielab/"
  },
  {
    vak: "techniek", onderwerp: "automatisering",
    titel: "Gelijkrichten, PWM en omvormers", soort: "Lab",
    schooltype: "beide", bouw: "geen", mbo: true, hogeronderwijs: true,
    tekst: "Schakel met diodes, PWM en converters. Volg stroompaden en meet met een oscilloscoop.",
    zoektekst: "Gelijkrichting en rimpelspanning, transistor en MOSFET, PWM-motorregeling, H-brug, buck en boost, driefasige frequentieregelaar. Voor vmbo, mbo en hbo.",
    plaatje: "img/vermogenselektronicalab.jpg",
    bestand: "techniek/vermogenselektronicalab/"
  },
  {
    vak: "techniek", onderwerp: "bouwtechniek",
    titel: "Beton, balken en bruggen", soort: "Lab",
    schooltype: "vmbo", bouw: "beide", mbo: true, hogeronderwijs: true,
    tekst: "Belast beton, funderingen en bruggen. Meet trek, druk, scheuren en doorbuiging.",
    zoektekst: "Onderzoek betonwapening, voorspanning, strook-, plaat- en paalfunderingen, balken, vakwerken, liggerbruggen, boogbruggen en hangbruggen. Voor vmbo, mbo en hbo.",
    plaatje: "img/bouwtechnieklab.jpg",
    bestand: "techniek/bouwtechnieklab/"
  },
  {
    vak: "techniek", onderwerp: "bouwtechniek",
    titel: "Kranen, takels en liften", soort: "Lab",
    schooltype: "vmbo", bouw: "beide", mbo: true, hogeronderwijs: true,
    tekst: "Verplaats lasten met een kraan, takel, lier of lift. Meet kracht, stabiliteit en energie.",
    zoektekst: "Onderzoek torenkraan, telescoopkraan, stempels, zwaartepunt, lastmoment, katrollen, lieren, bouwlift en personenlift. Voor vmbo, mbo en verdieping op hbo-niveau.",
    plaatje: "img/hijstechnieklab.jpg",
    bestand: "techniek/hijstechnieklab/"
  },
  {
    vak: "techniek", onderwerp: "mobiliteit",
    titel: "Elektrische auto", soort: "Lab",
    schooltype: "vmbo", bouw: "beide", mbo: true, hogeronderwijs: true,
    tekst: "Volg energie van accu tot wiel en onderzoek remenergie, actieradius en hybride aandrijving.",
    zoektekst: "Onderzoek elektrische aandrijving, serie-parallel accupakketten, batterijmanagement, regeneratief remmen, actieradius en hybride topologieën. Voor vmbo, mbo en verdieping op hbo-niveau.",
    plaatje: "img/elektrische-voertuigenlab.jpg",
    bestand: "techniek/elektrische-voertuigenlab/"
  },
  {
    vak: "techniek", onderwerp: "mobiliteit",
    titel: "Fiets", soort: "Lab",
    schooltype: "vmbo", bouw: "beide", mbo: true, hogeronderwijs: true,
    tekst: "Schakel, rem en fiets over een heuvel. Bekijk acht proeven van binnen.",
    zoektekst: "trapfrequentie en verzet. Onderzoek derailleur, ketting, naafversnelling, vrijloop, fietsremmen, e-bike, fietsdynamica en rijweerstand. Voor vmbo, mbo en hbo.",
    plaatje: "img/fietstechnieklab.jpg",
    bestand: "techniek/fietstechnieklab/"
  },
  {
    vak: "techniek", onderwerp: "mobiliteit",
    titel: "Trein en spoor", soort: "Lab",
    schooltype: "vmbo", bouw: "beide", mbo: true, hogeronderwijs: true,
    tekst: "Kijk in een treinrem, laat een wissel bewegen en volg de stroom naar een tractiemotor.",
    zoektekst: "remweg en adhesie. Onderzoek elektrische en diesel-elektrische treintractie, spoorvoeding, pneumatische treinremmen, wiel-railcontact, draaistellen, wissels, blokbeveiliging, ATB en ERTMS. Voor vmbo, mbo en hbo.",
    plaatje: "img/spoorwegtechnieklab.jpg",
    bestand: "techniek/spoorwegtechnieklab/"
  },
  {
    vak: "techniek", onderwerp: "mobiliteit",
    titel: "Schepen: drijven en varen", soort: "Lab",
    schooltype: "beide", bouw: "bovenbouw", mbo: true, hogeronderwijs: true,
    tekst: "Belaad en stuur een schip. Onderzoek ballast, scheepsschroeven en rompvormen.",
    zoektekst: "roer in doorsnede. Onderzoek drijfvermogen, stabiliteit, ballast, scheepsschroeven, cavitatie, roeren, scheepsaandrijving, rompweerstand en een civiele onderzeeër. Voor vmbo, havo/vwo, mbo en hbo.",
    plaatje: "img/scheepvaarttechnieklab.jpg",
    bestand: "techniek/scheepvaarttechnieklab/"
  },
  {
    vak: "techniek", onderwerp: "mobiliteit",
    titel: "Vliegtuig en helikopter", soort: "Lab",
    schooltype: "beide", bouw: "bovenbouw", mbo: true, hogeronderwijs: true,
    tekst: "Onderzoek hoe vleugels lift maken en hoe vliegtuigen en helikopters bewegen.",
    zoektekst: "krachten per vluchtfase. Onderzoek lift, stuurvlakken, flaps, slats, spoilers, straalmotoren, propellers, helikopters, landingsgestel, antiskid en cabinedruk. Voor vmbo, havo/vwo, mbo en hbo.",
    plaatje: "img/luchtvaarttechnieklab.jpg",
    bestand: "techniek/luchtvaarttechnieklab/"
  },
  {
    vak: "techniek", onderwerp: "procesindustrie",
    titel: "Procestechniek", soort: "Lab",
    schooltype: "vmbo", bouw: "geen", mbo: true, hogeronderwijs: true,
    tekst: "Bedien reactoren, scheiders en een fabriek. Meet processtromen en onderzoek storingen.",
    zoektekst: "Dertien interactieve procesproeven voor vmbo, mbo en hbo. Destillatie, raffinage, mengreactor, buisreactor, batchreactor, centrifuge, filtratie, kristallisatie, indampen, drogen, gaswassing, extractie, geïntegreerde procesinstallatie en appelsaplijn. Met massa- en energiebalansen, opbrengst, zuiverheid en rendement. Ook een drukvat met drukregeling, veiligheidsklep en HAZOP.",
    plaatje: "img/procesindustrielab.jpg",
    bestand: "techniek/procesindustrielab/"
  },
  {
    vak: "lichamelijke-opvoeding", onderwerp: "lichamelijke-opvoeding",
    titel: "Sportbewegingen", soort: "Lab",
    schooltype: "beide", bouw: "beide",
    tekst: "Vergelijk goede en minder goede techniek en zie welke spieren en gewrichten werken.",
    zoektekst: "Sporttechniek vergelijken bij hardlopen, werpen, springen en landen, squat, deadlift, uitvalpas en balans. Pasfrequentie, voetlanding, kinetische keten, spieren, gewrichten, kruisband, mannen en vrouwen, afstand-tijdgrafiek en snelheid-tijdgrafiek.",
    plaatje: "img/bewegingsanalyselab.jpg",
    bestand: "natuurkunde/bewegingsanalyselab/index.html"
  },
  {
    vak: "lichamelijke-opvoeding", onderwerp: "lichamelijke-opvoeding",
    titel: "Voetbal", soort: "Lab",
    schooltype: "beide", bouw: "beide",
    tekst: "Leer voetbal vanaf het begin: het veld, de spelregels, buitenspel en samenspelen.",
    zoektekst: "LO, voetbal, spelregels, KNVB 2026/27, scheidsrechter, fluit jij, veld, zijlijn, doellijn, strafschopgebied, doelgebied, keeper, aftrap, doelpunt, bal uit, ingooi, doelschop, hoekschop, overtreding, directe en indirecte vrije trap, strafschop, hands, terugspeelbal, acht seconden, voordeel, gele kaart, rode kaart, buitenspel, buitenspelpositie, voorlaatste tegenstander, aanspeelbaar, passlijn, breed en diep, driehoek, omschakelen, verdedigen.",
    plaatje: "img/voetbal.jpg",
    bestand: "lo/voetbal/index.html"
  },
  {
    vak: "lichamelijke-opvoeding", onderwerp: "lichamelijke-opvoeding",
    titel: "Volleybal", soort: "Lab",
    schooltype: "beide", bouw: "beide",
    tekst: "Leer volleybal vanaf het begin: punten tellen, opslag en rotatie, de regels aan het net.",
    zoektekst: "LO, volleybal, spelregels, Nevobo, FIVB 2025-2028, scheidsrechter, fluit jij, veld, net, antenne, aanvalslijn, posities, rally point, set, opslag, doordraaien, rotatie, opstellingsfout, drie keer spelen, dubbel raken, vangen, in of uit, middenlijn, blok, achterspeler, smash, pass, set-up, spelverdeler.",
    plaatje: "img/volleybal.jpg",
    bestand: "lo/volleybal/index.html"
  },
  {
    vak: "lichamelijke-opvoeding", onderwerp: "lichamelijke-opvoeding",
    titel: "Basketbal", soort: "Lab",
    schooltype: "beide", bouw: "beide",
    tekst: "Leer basketbal vanaf het begin: punten, dribbelen en lopen, de tijdregels en fouten.",
    zoektekst: "LO, basketbal, spelregels, FIBA 2026, NBB, scheidsrechter, fluit jij, bucket, driepuntslijn, vrije worp, sprongbal, dribbelen, lopen, passen, pivot, standbeen, dubbel dribbelen, uit, de lijn is uit, inbrengen, 3 seconden, 8 seconden, 24 seconden, terugspelen, persoonlijke fout, teamfouten, verstorende fout, flagrante fout, spacing, pass en snijd, mandekking, helpen.",
    plaatje: "img/basketbal.jpg",
    bestand: "lo/basketbal/index.html"
  },
  {
    vak: "lichamelijke-opvoeding", onderwerp: "lichamelijke-opvoeding",
    titel: "Handbal", soort: "Lab",
    schooltype: "beide", bouw: "beide",
    tekst: "Leer handbal vanaf het begin: drie passen, het doelgebied, vrije worpen en straffen.",
    zoektekst: "LO, handbal, spelregels, NHV 2025, IHF, scheidsrechter, fluit jij, doelgebied, cirkel, 6 meter, vrijeworplijn, 9 meter, 7-meterworp, beginworp, inworp, uitworp, inworp in de hoek, drie passen, drie seconden, dubbel dribbelen, voet, keeper, vrije worp, 3 meter, passief spel, gele kaart, 2 minuten, rode kaart, hoekspeler, opbouwer, cirkelspeler.",
    plaatje: "img/handbal.jpg",
    bestand: "lo/handbal/index.html"
  },
  {
    vak: "lichamelijke-opvoeding", onderwerp: "lichamelijke-opvoeding",
    titel: "Hockey", soort: "Lab",
    schooltype: "beide", bouw: "beide",
    tekst: "Leer hockey vanaf het begin: wanneer een doelpunt telt, stick en bal, corners en strafbal.",
    zoektekst: "LO, hockey, spelregels, FIH 2026, KNHB, scheidsrechter, fluit jij, cirkel, slagcirkel, 23-meterlijn, strafbalstip, geen buitenspel, uitslaan, platte kant, bolle kant, backhand, voetfout, afhouden, obstructie, hakken, gevaarlijk spel, inslaan, vrije slag, self-pass, 5 meter, lange corner, strafcorner, korte corner, strafbal, groene kaart, gele kaart, rode kaart.",
    plaatje: "img/hockey.jpg",
    bestand: "lo/hockey/index.html"
  },
  {
    vak: "lichamelijke-opvoeding", onderwerp: "lichamelijke-opvoeding",
    titel: "Korfbal", soort: "Lab",
    schooltype: "beide", bouw: "beide",
    tekst: "Leer korfbal vanaf het begin: twee vakken, verdedigd schieten, vrije worp en strafworp.",
    zoektekst: "LO, korfbal, spelregels, IKF 2024, KNKV, scheidsrechter, fluit jij, vakken, aanvalsvak, verdedigingsvak, vakwissel, dames en heren, paal, korf, 3,5 meter, strafworppunt, vrije-worpgebied, uitworp, lijn is uit, lopen met de bal, draaivoet, alleen spelen, uit handen slaan, verdedigd schieten, armlengte, schotklok 25 seconden, spelhervatting, vrije worp, strafworp, gele kaart, schutter, aangever, rebounder, doorloopbal, afstandsschot, voorverdedigen.",
    plaatje: "img/korfbal.jpg",
    bestand: "lo/korfbal/index.html"
  },
  {
    vak: "lichamelijke-opvoeding", onderwerp: "lichamelijke-opvoeding",
    titel: "Tactiek bij teamsporten", soort: "Lab",
    schooltype: "beide", bouw: "beide",
    tekst: "Waarom 4-4-2, 4-3-3 of 3-5-2? Zie waar overtal ontstaat en oefen tactiek op het speelbord.",
    zoektekst: "LO, teamsport, tactiek, opstelling, formatie, 4-4-2, 4-3-3, 3-5-2, overtal, ondertal, teamfuncties aanvallen verdedigen omschakelen, rondo, positiespel, voetbal, basketbal 5-out pass en snijd backdoor, mandekking, 2-3 zone, helpverdediging, volleybal 5-1 6-2 4-2, rotatie, opstellingsfout, verdedigingszones, hockey K-1-3-3-3 K-3-4-3, druk zetten naar de forehand, point, uitverdedigen, game line, handbal 6-0 5-1 3-2-1, vrijlopen, screens.",
    plaatje: "img/tactieklab.jpg",
    bestand: "natuurkunde/tactieklab/index.html"
  },
  {
    vak: "lichamelijke-opvoeding", onderwerp: "lichamelijke-opvoeding",
    titel: "Trainen en conditie", soort: "Lab",
    schooltype: "beide", bouw: "beide", mbo: true,
    tekst: "Leer hoe trainen werkt en maak je eigen trainingsschema met feedback per principe.",
    zoektekst: "LO, BSM, biologie, trainingsschema, schemabouwer, trainingsprincipes, overload, progressie, specificiteit, herstel, supercompensatie, FITT, RPE, hartslagzones, Karvonen, hartslagreserve, beweegrichtlijn, ATP-CP, anaerobe glycolyse en aerobe energie.",
    plaatje: "img/trainingslab.jpg",
    bestand: "biologie/trainingslab/index.html"
  },

  {
    vak: "natuurkunde", onderwerp: "materie",
    titel: "Het warme huis",
    schooltype: "beide", bouw: "beide", kwaliteitsstatus: "ontwikkeling",
    soort: "Spel",
    tekst: "Zoek met een warmtecamera waar een oud huis lekt en maak het warm met zo min mogelijk geld.", zoektekst: "Isoleer een oud huis met een vast budget: dak, spouwmuur, HR++ glas, vloer en kieren. Sleep het materiaal naar de goede plek, laat het vriezen en kijk hoeveel gas je bespaart. Over warmtetransport, warmteverlies, isolatie, geleiding, U-waarde, terugverdientijd, energiebesparing en duurzaamheid.",
    plaatje: "img/warm-huis.jpg",
    bestand: "natuurkunde/warm-huis/index.html"
  },
  {
    vak: "natuurkunde", onderwerp: "materie",
    titel: "Warmte", schooltype: "beide", bouw: "beide",
    soort: "Lab",
    tekst: "Verwarm stoffen en zie de deeltjes sneller gaan. Geleiding, stroming, straling en Q = m · c · ΔT.", zoektekst: "Verwarm stoffen en zie de deeltjes sneller bewegen. Oefen temperatuur en warmte, geleiding, stroming, straling en isoleren, soortelijke warmte, Q = m · c · ΔT, Q op = Q af, smelten en koken, uitzetten en krimpen, bimetaal, kelvin en het absolute nulpunt. Voor havo/vwo ook smeltwarmte, warmtestroom door een muur, de stookwaarde van aardgas, de warmtepomp met COP en debiet door een buis.",
    plaatje: "img/warmtelab.jpg",
    bestand: "natuurkunde/warmtelab/index.html"
  },
  {
    vak: "natuurkunde", onderwerp: "quantum",
    titel: "Quantummechanica", schooltype: "vwo", bouw: "bovenbouw",
    soort: "Lab",
    tekst: "Bouw een interferentiepatroon op uit losse detecties. Onderzoek ook tunneling en orbitalen.", zoektekst: "Bouw een interferentiepatroon op uit losse detecties. Onderzoek ook het foto-elektrisch effect (foton, uittree-energie, remspanning), de golflengte van De Broglie en elektronendiffractie, onbepaaldheid (Heisenberg), golfpakketten, tunneling, de potentiaalput, orbitalen en quantumgetallen.",
    bestand: "natuurkunde/quantummechanicalab.html",
    plaatje: "img/quantummechanicalab.jpg"
  },
  {
    vak: "natuurkunde", onderwerp: "quantum",
    titel: "Energiebanden en halfgeleiders",
    schooltype: "vwo", bouw: "bovenbouw", kwaliteitsstatus: "ontwikkeling",
    soort: "Lab",
    tekst: "Geleiders, halfgeleiders en isolatoren met het bandenmodel: dotering, diode, zonnecel en led.", zoektekst: "Energiebanden en band-gap: hoe banden ontstaan uit atomen, geleiders, halfgeleiders en isolatoren, NTC en LDR, dotering of doping, n-type en p-type, gaten, fosfor en boor, pn-overgang, pn-junctie, grenslaag, diode, doorlaatrichting en sperrichting, zonnecel en gestapelde zonnecel, zonnebrandcrème, leds, fotonen en elektronen tellen, en het practicum de constante van Planck bepalen met leds.",
    plaatje: "img/energiebanden.jpg",
    bestand: "natuurkunde/energiebanden/index.html"
  },

  {
    vak: "natuurkunde", onderwerp: "quantum",
    titel: "Spectrum van waterstof", schooltype: "vwo", hogeronderwijs: true, bouw: "bovenbouw",
    soort: "Lab",
    tekst: "Laat het elektron in een waterstofatoom springen en zie welke spectraallijn ontstaat.", zoektekst: "Laat het elektron in een waterstofatoom springen en zie welke spectraallijn ontstaat. Reken met energieniveaus, fotonenergie, golflengte en frequentie. Met een niveau voor hbo/wo.",
    bestand: "natuurkunde/spectrumlab/",
    plaatje: "img/spectrumlab.jpg"
  },

  {
    vak: "natuurkunde", onderwerp: "geluid",
    titel: "Geluid", schooltype: "beide", bouw: "beide",
    soort: "Lab",
    tekst: "Onderzoek trillingen, toonhoogte, echo en decibel met een toongenerator en oscilloscoop.", zoektekst: "Trillingen, je oor, toonhoogte, echo en decibel: onderzoek geluid met een toongenerator en oscilloscoop, en oefen stap voor stap.",
    plaatje: "img/geluidlab.jpg",
    bestand: "natuurkunde/geluidlab.html"
  },
  {
    vak: "natuurkunde", onderwerp: "geluid",
    titel: "Trillingen", schooltype: "havo/vwo", bouw: "bovenbouw", kwaliteitsstatus: "ontwikkeling",
    soort: "Lab",
    tekst: "Laat een massa aan een veer trillen. Volg het diagram, reken met T en zoek de resonantie.", zoektekst: "Trillingen: amplitude, trillingstijd, frequentie, evenwichtsstand, uitwijking, (u,t)-diagram, massa-veersysteem, veerconstante, slinger, harmonische trilling, fase, gereduceerde fase, faseverschil, demping, eigenfrequentie, resonantie en trillingsenergie.",
    plaatje: "img/trillingen.jpg",
    bestand: "natuurkunde/trillingen/index.html"
  },
  {
    vak: "natuurkunde", onderwerp: "geluid",
    titel: "Golven", schooltype: "havo/vwo", bouw: "bovenbouw", kwaliteitsstatus: "ontwikkeling",
    soort: "Lab",
    tekst: "Laat golven lopen, botsen en samenwerken. Reken met v = f · λ, staande golven en Doppler.", zoektekst: "Lopende golven, transversaal en longitudinaal, golflengte, golfsnelheid, v = f · λ, faseverschil, staande golf, snaar, open en gesloten buis, knopen en buiken, boventonen, interferentie, twee spleten, tralie en het dopplereffect. Havo en vwo bovenbouw.",
    plaatje: "img/golven.jpg",
    bestand: "natuurkunde/golven/index.html"
  },

  {
    vak: "nederlands", onderwerp: "lezen",
    titel: "Tekstenbank", soort: "Hulpmiddel", schooltype: "beide", bouw: "beide",
    tekst: "Vind echte teksten, van reclameaffiches tot verhalen en recepten. Zoek op tekstdoel.", zoektekst: "Vind echte teksten, van reclameaffiches tot verhalen en recepten. Zoek op tekstdoel en vergelijk oude kinderboekfragmenten met een versie in modern Nederlands.",
    plaatje: "img/tekstenbank.jpg",
    bestand: "nederlands/tekstenbank/index.html"
  },

  {
    vak: "nederlands", onderwerp: "nt2",
    titel: "Nederlands leren (NT2)", soort: "Lab", schooltype: "beide", bouw: "beide", kwaliteitsstatus: "ontwikkeling",
    tekst: "Leer Nederlands van pre-A1 tot B1: letters, klanken, woorden en zinnen, met steun in je eigen taal.", zoektekst: "Nederlands als tweede taal voor nieuwkomers, van pre-A1 tot B1 in dertien lessen: het alfabet, klinkers, woorden, lidwoorden, werkwoorden, zinsbouw, schooltaal en luisteren. Met voorbeeldaudio en uitleg in het Arabisch, Syrisch Arabisch, Oekraïens, Russisch, Engels en Spaans.",
    plaatje: "img/nt2.jpg",
    bestand: "nederlands/taallabs/nt2/index.html"
  },
  {
    vak: "nederlands", onderwerp: "nt2",
    titel: "Gesprekken voeren", soort: "Lab", schooltype: "beide", bouw: "beide", kwaliteitsstatus: "ontwikkeling",
    tekst: "Oefen korte Nederlandse gesprekken, zoals in een winkel, op school of bij de dokter.", zoektekst: "Gesprekken voeren voor nieuwkomers (NT2): dertig situaties van A1 tot B1, zoals kennismaken, winkelen, het openbaar vervoer en de dokter. Kies een reactie of schrijf je eigen antwoord en luister naar je zin. Ook acht lange gesprekken (A2–B1) met keuzes die het gesprek een andere kant op sturen.",
    plaatje: "img/gesprek.jpg",
    bestand: "nederlands/taallabs/gesprek/index.html?taal=nl"
  },
  {
    vak: "nederlands", onderwerp: "spreken",
    titel: "Gesprekken voeren", soort: "Lab", schooltype: "beide", bouw: "beide", kwaliteitsstatus: "ontwikkeling",
    tekst: "Reageer in korte gesprekken, zoals in een winkel of bij de dokter. Ook voor Engels, Duits en Frans.", zoektekst: "Oefen gesprekken voeren in dertig situaties van A1 tot B1, zoals in een restaurant, bij een loket of bij de dokter. Kies een reactie of schrijf je eigen antwoord. In het Nederlands, Engels, Duits en Frans. Ook acht lange gesprekken (A2–B1) met keuzes die het gesprek een andere kant op sturen.",
    plaatje: "img/gesprek.jpg",
    bestand: "nederlands/taallabs/gesprek/index.html"
  },
  {
    vak: "nederlands", onderwerp: "spreken",
    titel: "Uitspraak", soort: "Lab", schooltype: "beide", bouw: "beide", kwaliteitsstatus: "ontwikkeling",
    tekst: "Hoor en zie hoe je klanken, klemtoon en zinsritme maakt. Neem jezelf op en luister terug.", zoektekst: "Oefen uitspraak met minimale paren, klemtoon, intonatie en zinsritme in het Nederlands, Engels, Duits en Frans. Een doorsnede van de mond laat zien hoe je een klank maakt. Neem jezelf op; de opname blijft op je eigen apparaat.",
    plaatje: "img/uitspraak.jpg",
    bestand: "nederlands/taallabs/uitspraak/index.html"
  },
  {
    vak: "nederlands", onderwerp: "spreken",
    titel: "Klankmaker", soort: "Simulatie", schooltype: "beide", bouw: "beide", kwaliteitsstatus: "ontwikkeling",
    tekst: "Verschuif je tong en rond je lippen. Hoor meteen welke klinker je maakt.", zoektekst: "Maak zelf klinkers met een model van de mond: tong voor of achter, hoog of laag, lippen rond of gespreid. Je hoort de klank meteen en ziet hem in het klinkerschema. Met voorbeeldwoorden in het Nederlands, Engels, Frans en Duits.",
    plaatje: "img/klankmaker.jpg",
    bestand: "nederlands/taallabs/klankmaker/index.html"
  },
  {
    vak: "engels", onderwerp: "spreken",
    titel: "Gesprekken voeren", soort: "Lab", schooltype: "beide", bouw: "beide", kwaliteitsstatus: "ontwikkeling",
    tekst: "Reageer in korte Engelse gesprekken, zoals in een winkel of bij de dokter.", zoektekst: "Oefen gesprekken voeren in het Engels in dertig situaties van A1 tot B1, zoals in een restaurant, bij een loket of bij de dokter. Kies een reactie of schrijf je eigen antwoord. Met voorbeeldaudio. Ook acht lange gesprekken (A2–B1) met keuzes die het gesprek een andere kant op sturen.",
    plaatje: "img/gesprek-en.jpg",
    bestand: "nederlands/taallabs/gesprek/index.html?taal=en"
  },
  {
    vak: "engels", onderwerp: "spreken",
    titel: "Uitspraak", soort: "Lab", schooltype: "beide", bouw: "beide", kwaliteitsstatus: "ontwikkeling",
    tekst: "Hoor en zie hoe je Engelse klanken, klemtoon en zinsritme maakt. Neem jezelf op.", zoektekst: "Oefen de uitspraak van het Engels: minimale paren, klemtoon, intonatie en zinsritme. Een doorsnede van de mond laat zien hoe je een klank maakt. Neem jezelf op; de opname blijft op je eigen apparaat.",
    plaatje: "img/uitspraak.jpg",
    bestand: "nederlands/taallabs/uitspraak/index.html?taal=en"
  },
  {
    vak: "engels", onderwerp: "spreken",
    titel: "Klankmaker", soort: "Simulatie", schooltype: "beide", bouw: "beide", kwaliteitsstatus: "ontwikkeling",
    tekst: "Maak Engelse klinkers met tong en lippen, en hoor meteen welke klank je maakt.", zoektekst: "Maak zelf klinkers met een model van de mond: tong voor of achter, hoog of laag, lippen rond of gespreid. Met Engelse voorbeeldwoorden en het klinkerschema.",
    plaatje: "img/klankmaker.jpg",
    bestand: "nederlands/taallabs/klankmaker/index.html?taal=en"
  },
  {
    vak: "frans", onderwerp: "spreken",
    titel: "Gesprekken voeren", soort: "Lab", schooltype: "beide", bouw: "beide", kwaliteitsstatus: "ontwikkeling",
    tekst: "Reageer in korte Franse gesprekken, zoals in een winkel of bij de dokter.", zoektekst: "Oefen gesprekken voeren in het Frans in dertig situaties van A1 tot B1, zoals in een restaurant, bij een loket of bij de dokter. Kies een reactie of schrijf je eigen antwoord. Met voorbeeldaudio. Ook acht lange gesprekken (A2–B1) met keuzes die het gesprek een andere kant op sturen.",
    plaatje: "img/gesprek-fr.jpg",
    bestand: "nederlands/taallabs/gesprek/index.html?taal=fr"
  },
  {
    vak: "frans", onderwerp: "spreken",
    titel: "Uitspraak", soort: "Lab", schooltype: "beide", bouw: "beide", kwaliteitsstatus: "ontwikkeling",
    tekst: "Hoor en zie hoe je Franse klanken, klemtoon en zinsritme maakt. Neem jezelf op.", zoektekst: "Oefen de uitspraak van het Frans: minimale paren, klemtoon, intonatie en zinsritme. Een doorsnede van de mond laat zien hoe je een klank maakt. Neem jezelf op; de opname blijft op je eigen apparaat.",
    plaatje: "img/uitspraak.jpg",
    bestand: "nederlands/taallabs/uitspraak/index.html?taal=fr"
  },
  {
    vak: "frans", onderwerp: "spreken",
    titel: "Klankmaker", soort: "Simulatie", schooltype: "beide", bouw: "beide", kwaliteitsstatus: "ontwikkeling",
    tekst: "Maak Franse klinkers met tong en lippen, en hoor meteen welke klank je maakt.", zoektekst: "Maak zelf klinkers met een model van de mond: tong voor of achter, hoog of laag, lippen rond of gespreid. Met Franse voorbeeldwoorden en het klinkerschema.",
    plaatje: "img/klankmaker.jpg",
    bestand: "nederlands/taallabs/klankmaker/index.html?taal=fr"
  },
  {
    vak: "frans", onderwerp: "literatuur",
    titel: "Franse literatuur: tijdlijn en stromingen", soort: "Lab", schooltype: "havo/vwo", bouw: "bovenbouw", kwaliteitsstatus: "ontwikkeling",
    tekst: "Reis van ridders tot nu. Zie welke schrijvers en stromingen bij welke tijd horen.", zoektekst: "Ontdek de Franse literatuurgeschiedenis op een tijdlijn: dertien perioden en stromingen, van de middeleeuwen, renaissance, classicisme en verlichting tot romantiek, realisme, symbolisme, surrealisme, existentialisme en nu. Met schrijvers, werken, uitspraak en oefenvragen.",
    plaatje: "img/frans-literatuur.jpg",
    bestand: "frans/literatuur/index.html"
  },
  {
    vak: "frans", onderwerp: "literatuur",
    titel: "Literaire begrippen", soort: "Lab", schooltype: "havo/vwo", bouw: "bovenbouw", kwaliteitsstatus: "ontwikkeling",
    tekst: "Rijm, klank, beeld en verteller: ontdek ze in echte Franse teksten.", zoektekst: "Literaire begrippen bij Frans: versregel, strofe, sonnet, alexandrijn, rijmschema, enjambement, alliteratie, assonantie, vergelijking, metafoor, personificatie, anafoor, perspectief, alwetende verteller, ironie, monoloog, tragedie en komedie. Met teksten van Hugo, Verlaine, Baudelaire, Racine, La Fontaine en Du Bellay.",
    plaatje: "img/frans-literaire-begrippen.jpg",
    bestand: "frans/literaire-begrippen/index.html"
  },
  {
    vak: "frans", onderwerp: "literatuur",
    titel: "Franse teksten door de eeuwen", soort: "Lab", schooltype: "vwo", bouw: "bovenbouw", kwaliteitsstatus: "ontwikkeling",
    tekst: "Lees twaalf korte teksten, van ridderlied tot Proust, met woordhulp en vertaling.", zoektekst: "Franse teksten door de eeuwen: La Chanson de Roland, Louise Labé, La Fontaine, Molière, Perrault, Montesquieu, Voltaire, Olympe de Gouges, Victor Hugo, Zola, Apollinaire en Proust. Oude teksten lezen met woordhulp, vertaling, voorleesstem en vragen.",
    plaatje: "img/frans-teksten-door-de-eeuwen.jpg",
    bestand: "frans/teksten-door-de-eeuwen/index.html"
  },
  {
    vak: "duits", onderwerp: "spreken",
    titel: "Gesprekken voeren", soort: "Lab", schooltype: "beide", bouw: "beide", kwaliteitsstatus: "ontwikkeling",
    tekst: "Reageer in korte Duitse gesprekken, zoals in een winkel of bij de dokter.", zoektekst: "Oefen gesprekken voeren in het Duits in dertig situaties van A1 tot B1, zoals in een restaurant, bij een loket of bij de dokter. Kies een reactie of schrijf je eigen antwoord. Met voorbeeldaudio. Ook acht lange gesprekken (A2–B1) met keuzes die het gesprek een andere kant op sturen.",
    plaatje: "img/gesprek-de.jpg",
    bestand: "nederlands/taallabs/gesprek/index.html?taal=de"
  },
  {
    vak: "duits", onderwerp: "spreken",
    titel: "Uitspraak", soort: "Lab", schooltype: "beide", bouw: "beide", kwaliteitsstatus: "ontwikkeling",
    tekst: "Hoor en zie hoe je Duitse klanken, klemtoon en zinsritme maakt. Neem jezelf op.", zoektekst: "Oefen de uitspraak van het Duits: minimale paren, klemtoon, intonatie en zinsritme. Een doorsnede van de mond laat zien hoe je een klank maakt. Neem jezelf op; de opname blijft op je eigen apparaat.",
    plaatje: "img/uitspraak.jpg",
    bestand: "nederlands/taallabs/uitspraak/index.html?taal=de"
  },
  {
    vak: "duits", onderwerp: "spreken",
    titel: "Klankmaker", soort: "Simulatie", schooltype: "beide", bouw: "beide", kwaliteitsstatus: "ontwikkeling",
    tekst: "Maak Duitse klinkers met tong en lippen, en hoor meteen welke klank je maakt.", zoektekst: "Maak zelf klinkers met een model van de mond: tong voor of achter, hoog of laag, lippen rond of gespreid. Met Duitse voorbeeldwoorden en het klinkerschema.",
    plaatje: "img/klankmaker.jpg",
    bestand: "nederlands/taallabs/klankmaker/index.html?taal=de"
  },

  {
    vak: "nederlands", onderwerp: "lezen",
    titel: "Teksten lezen", soort: "Lab", schooltype: "beide", bouw: "onderbouw",
    tekst: "Oefen het stappenplan lezen: onderwerp, deelonderwerpen, kernzin en hoofdgedachte.", zoektekst: "Oefen het stappenplan lezen: onderwerp, deelonderwerpen, kernzin en hoofdgedachte. Ook woorden raden en tekstdoelen herkennen.",
    plaatje: "img/lezen.jpg",
    bestand: "nederlands/lezen/index.html"
  },

  {
    vak: "nederlands", onderwerp: "lezen",
    titel: "Taal herkennen", soort: "Lab", schooltype: "beide", bouw: "onderbouw", kwaliteitsstatus: "ontwikkeling",
    tekst: "Letterlijk of figuurlijk? Feit of mening? Oefen het herkennen met korte teksten.", zoektekst: "Is het letterlijk of figuurlijk? Formeel of informeel? Een feit, een mening of een argument? Oefen het met korte teksten.",
    plaatje: "img/taal-herkennen.jpg",
    bestand: "nederlands/taal-herkennen/index.html"
  },

  {
    vak: "nederlands", onderwerp: "lezen",
    titel: "Argumenteren", soort: "Lab", schooltype: "beide", kwaliteitsstatus: "ontwikkeling",
    tekst: "Bouw een standpunt met argumenten. Haal er een weg en kijk of het blijft staan.",
    zoektekst: "Argumentatie: standpunt, argument, voorbeeld, tegenargument en weerlegging, betoog. Feit en mening, geloofwaardigheid en framing. Ook argumentatiestructuur, argumentatieschema's en drogredenen zoals persoonlijke aanval, cirkelredenering en vals dilemma.",
    plaatje: "img/argumenteren.jpg",
    bestand: "nederlands/argumenteren/index.html"
  },

  {
    vak: "nederlands", onderwerp: "lezen",
    titel: "Tekstverbanden", soort: "Lab", schooltype: "beide", bouw: "onderbouw",
    tekst: "Daardoor of want, maar of dus? Herken tekstverbanden aan signaalwoorden.", zoektekst: "Daardoor of want, maar of dus? Herken tekstverbanden aan signaalwoorden en zoek de hoofd- en bijzaken in een tekst.",
    plaatje: "img/tekstverbanden.jpg",
    bestand: "nederlands/tekstverbanden/index.html"
  },

  {
    vak: "nederlands", onderwerp: "lezen",
    titel: "Verhalen lezen", soort: "Lab", schooltype: "beide", bouw: "onderbouw",
    tekst: "Fictie of non-fictie, welk genre, wie vertelt? Oefen met korte verhaalfragmenten.", zoektekst: "Fictie of non-fictie, genre, ik-verteller of hij/zij-verteller, hoofdpersoon en bijfiguur, setting, sfeer, flashback, flashforward, cliffhanger, vooruitwijzing, verhaallijnen en dystopie. Oefen met korte verhaalfragmenten.",
    plaatje: "img/verhalen-lezen.jpg",
    bestand: "nederlands/verhalen-lezen/index.html"
  },
  {
    vak: "nederlands", onderwerp: "lezen",
    titel: "Rijm en vorm in gedichten", soort: "Lab", schooltype: "beide", bouw: "onderbouw",
    tekst: "Welke regels rijmen? Gepaard, gekruist of omarmend? Oefen met echte oude gedichten.", zoektekst: "Eindrijm, rijmschema met letters (aabb, abab, abba), gepaard rijm, gekruist rijm, omarmend rijm, beginrijm (alliteratie), versregel, strofe, kwatrijn, terzet en sonnet. Zet zelf rijmletters bij echte oude gedichten.",
    plaatje: "img/rijm-en-vorm.jpg",
    bestand: "nederlands/rijm-en-vorm/index.html"
  },
  {
    vak: "nederlands", onderwerp: "lezen",
    titel: "Schematisch samenvatten", soort: "Lab", schooltype: "beide", bouw: "onderbouw",
    tekst: "Vat een tekst samen in een schema: onderwerp, deelonderwerpen en steekwoorden.", zoektekst: "Schematische samenvatting maken bij een informatieve tekst: onderwerp bovenaan, per alinea het deelonderwerp, de volgorde van de tekst en steekwoorden in plaats van hele zinnen. Ook als woordweb.",
    plaatje: "img/schematisch-samenvatten.jpg",
    bestand: "nederlands/schematisch-samenvatten/index.html"
  },

  {
    vak: "nederlands", onderwerp: "lezen",
    titel: "Bronnen en reclame", soort: "Lab", schooltype: "beide", bouw: "onderbouw", kwaliteitsstatus: "ontwikkeling",
    tekst: "Betrouwbare bron? Welke reclametruc? Feit of reclameclaim? Leerjaar 1 en 2.", zoektekst: "Mediawijsheid: beoordeel of een bron betrouwbaar is (schrijver, deskundig, actueel, belang, controleren), herken reclametrucs als schaarste, een bekend gezicht of een witte jas, en onderscheid feit, reclameclaim, gesponsorde content en advertorial. Leerjaar 1 en 2.",
    plaatje: "img/nederlands-bronnen-en-reclame.jpg",
    bestand: "nederlands/spelling/bronnen-en-reclame.html"
  },

  {
    vak: "nederlands", onderwerp: "grammatica",
    titel: "Grammatica: alles", soort: "Lab", schooltype: "beide", bouw: "onderbouw",
    tekst: "Woordsoorten en zinsdelen in echte zinnen: klik de woorden aan en oefen op drie niveaus.", zoektekst: "Woordsoorten en zinsdelen in echte zinnen: klik de woorden aan, bekijk de uitleg en oefen stap voor stap op drie niveaus.",
    plaatje: "img/grammaticalab.jpg",
    bestand: "nederlands/grammaticalab/index.html"
  },

  {
    vak: "nederlands", onderwerp: "grammatica",
    titel: "Grammatica: werkwoorden", soort: "Overzicht", schooltype: "beide", bouw: "onderbouw",
    tekst: "Persoonsvorm, verleden tijd, voltooid deelwoord en meer. Kies één onderwerp.", zoektekst: "Alle onderwerpen over werkwoorden en werkwoordspelling op een rij. Elk onderwerp heeft een eigen lab.",
    plaatje: "img/nederlands-overzicht-werkwoorden.jpg",
    bestand: "nederlands/overzicht/werkwoorden.html"
  },

  {
    vak: "nederlands", onderwerp: "grammatica",
    titel: "Grammatica: woordsoorten", soort: "Overzicht", schooltype: "beide", bouw: "onderbouw",
    tekst: "Zelfstandig naamwoord, lidwoord, voorzetsel en meer. Kies één woordsoort.", zoektekst: "Alle woordsoorten op een rij. Elke woordsoort heeft een eigen lab.",
    plaatje: "img/nederlands-overzicht-woordsoorten.jpg",
    bestand: "nederlands/overzicht/woordsoorten.html"
  },

  {
    vak: "nederlands", onderwerp: "grammatica",
    titel: "Grammatica: zinsbouw", soort: "Overzicht", schooltype: "beide", bouw: "onderbouw",
    tekst: "Onderwerp, gezegde, voorwerpen en samengestelde zinnen. Kies één onderwerp.", zoektekst: "Alle zinsdelen en soorten zinnen op een rij. Elk onderwerp heeft een eigen lab.",
    plaatje: "img/nederlands-overzicht-zinsbouw.jpg",
    bestand: "nederlands/overzicht/zinsbouw.html"
  },

  {
    vak: "nederlands", onderwerp: "woordsoorten",
    titel: "Zelfstandig naamwoord", soort: "Lab", schooltype: "beide", bouw: "onderbouw",
    tekst: "Klik de zelfstandige naamwoorden aan in echte zinnen. Met uitleg, hints en drie niveaus.",
    plaatje: "img/grammatica-zelfstandig-naamwoord.jpg",
    bestand: "nederlands/grammaticalab/zelfstandig-naamwoord.html"
  },

  {
    vak: "nederlands", onderwerp: "woordsoorten",
    titel: "Lidwoord", soort: "Lab", schooltype: "beide", bouw: "onderbouw",
    tekst: "Zoek de, het en een in echte zinnen. Met uitleg, hints en drie niveaus.",
    plaatje: "img/grammatica-lidwoord.jpg",
    bestand: "nederlands/grammaticalab/lidwoord.html"
  },

  {
    vak: "nederlands", onderwerp: "woordsoorten",
    titel: "Bijvoeglijk naamwoord", soort: "Lab", schooltype: "beide", bouw: "onderbouw",
    tekst: "Welk woord zegt hoe iets is? Klik de bijvoeglijke naamwoorden aan in echte zinnen.",
    plaatje: "img/grammatica-bijvoeglijk-naamwoord.jpg",
    bestand: "nederlands/grammaticalab/bijvoeglijk-naamwoord.html"
  },

  {
    vak: "nederlands", onderwerp: "woordsoorten",
    titel: "Voornaamwoord", soort: "Lab", schooltype: "beide", bouw: "onderbouw",
    tekst: "Klik de voornaamwoorden aan in echte zinnen en zie welke soort het is.",
    plaatje: "img/grammatica-voornaamwoord.jpg",
    bestand: "nederlands/grammaticalab/voornaamwoord.html"
  },

  {
    vak: "nederlands", onderwerp: "woordsoorten",
    titel: "Werkwoord", soort: "Lab", schooltype: "beide", bouw: "onderbouw",
    tekst: "Klik alle werkwoorden aan in echte zinnen, ook de werkwoorden achteraan.",
    plaatje: "img/grammatica-werkwoord.jpg",
    bestand: "nederlands/grammaticalab/werkwoord.html"
  },

  {
    vak: "nederlands", onderwerp: "woordsoorten",
    titel: "Voorzetsel", soort: "Lab", schooltype: "beide", bouw: "onderbouw",
    tekst: "In, op, naar, met: klik de voorzetsels aan in echte zinnen.",
    plaatje: "img/grammatica-voorzetsel.jpg",
    bestand: "nederlands/grammaticalab/voorzetsel.html"
  },

  {
    vak: "nederlands", onderwerp: "woordsoorten",
    titel: "Telwoord", soort: "Lab", schooltype: "beide", bouw: "onderbouw",
    tekst: "Twee, veel, eerste: klik de telwoorden aan in echte zinnen en zie welke soort het is. Leerjaar 2.",
    plaatje: "img/grammatica-telwoord.jpg",
    bestand: "nederlands/grammaticalab/telwoord.html"
  },

  {
    vak: "nederlands", onderwerp: "woordsoorten",
    titel: "Voegwoord", soort: "Lab", schooltype: "beide", bouw: "onderbouw",
    tekst: "En, of, maar, dan: klik de voegwoorden aan in echte zinnen. Leerjaar 2.",
    plaatje: "img/grammatica-voegwoord.jpg",
    bestand: "nederlands/grammaticalab/voegwoord.html"
  },

  {
    vak: "nederlands", onderwerp: "woordsoorten",
    titel: "Soorten werkwoorden", soort: "Lab", schooltype: "beide", bouw: "onderbouw",
    tekst: "Ik ben moe, ik ben gevallen, ik ben thuis: zelfstandig, hulp- of koppelwerkwoord? Leerjaar 2.",
    plaatje: "img/nederlands-soorten-werkwoorden.jpg",
    bestand: "nederlands/spelling/soorten-werkwoorden.html"
  },

  {
    vak: "nederlands", onderwerp: "woordsoorten",
    titel: "Aanwijzend en vragend voornaamwoord", soort: "Lab", schooltype: "beide", bouw: "onderbouw",
    tekst: "Deze, die, zulke · wie, wat, welke: wijs aan of stel een vraag. Leerjaar 2.",
    plaatje: "img/nederlands-aanwijzend-vragend.jpg",
    bestand: "nederlands/spelling/aanwijzend-vragend.html"
  },

  {
    vak: "nederlands", onderwerp: "woordsoorten",
    titel: "Betrekkelijk voornaamwoord", soort: "Lab", schooltype: "beide", bouw: "onderbouw",
    tekst: "De fiets die ik kreeg, het boek dat ik lees: herken het betrekkelijk voornaamwoord. Leerjaar 2.",
    plaatje: "img/nederlands-betrekkelijk-voornaamwoord.jpg",
    bestand: "nederlands/spelling/betrekkelijk-voornaamwoord.html"
  },

  {
    vak: "nederlands", onderwerp: "zinsdelen",
    titel: "Persoonsvorm", soort: "Lab", schooltype: "beide", bouw: "onderbouw",
    tekst: "Zoek de persoonsvorm in echte zinnen met de tijdproef. Met uitleg, hints en drie niveaus.",
    plaatje: "img/grammatica-persoonsvorm.jpg",
    bestand: "nederlands/grammaticalab/persoonsvorm.html"
  },

  {
    vak: "nederlands", onderwerp: "zinsdelen",
    titel: "Werkwoordelijk gezegde", soort: "Lab", schooltype: "beide", bouw: "onderbouw",
    tekst: "Klik alle werkwoorden van het gezegde aan. Je oefent stap voor stap, met steeds minder hulp.",
    plaatje: "img/grammatica-werkwoordelijk-gezegde.jpg",
    bestand: "nederlands/grammaticalab/werkwoordelijk-gezegde.html"
  },

  {
    vak: "nederlands", onderwerp: "zinsdelen",
    titel: "Onderwerp", soort: "Lab", schooltype: "beide", bouw: "onderbouw",
    tekst: "Wie of wat doet het? Zoek het onderwerp in echte zinnen, stap voor stap.",
    plaatje: "img/grammatica-onderwerp.jpg",
    bestand: "nederlands/grammaticalab/onderwerp.html"
  },

  {
    vak: "nederlands", onderwerp: "zinsdelen",
    titel: "Lijdend voorwerp", soort: "Lab", schooltype: "beide", bouw: "onderbouw",
    tekst: "Zoek het lijdend voorwerp in echte zinnen. Je oefent stap voor stap, met steeds minder hulp.",
    plaatje: "img/grammatica-lijdend-voorwerp.jpg",
    bestand: "nederlands/grammaticalab/lijdend-voorwerp.html"
  },

  {
    vak: "nederlands", onderwerp: "zinsdelen",
    titel: "Meewerkend voorwerp", soort: "Lab", schooltype: "beide", bouw: "onderbouw",
    tekst: "Wie krijgt iets? Zoek het meewerkend voorwerp in echte zinnen, stap voor stap.",
    plaatje: "img/grammatica-meewerkend-voorwerp.jpg",
    bestand: "nederlands/grammaticalab/meewerkend-voorwerp.html"
  },

  {
    vak: "nederlands", onderwerp: "zinsdelen",
    titel: "Naamwoordelijk gezegde", soort: "Lab", schooltype: "beide", bouw: "onderbouw",
    tekst: "De soep is heet, zij wordt dokter: oefen met koppelwerkwoord en naamwoordelijk deel.", zoektekst: "De soep is heet, zij wordt dokter: koppelwerkwoord plus naamwoordelijk deel. Leerjaar 2, vooral havo.",
    plaatje: "img/nederlands-naamwoordelijk-gezegde.jpg",
    bestand: "nederlands/spelling/naamwoordelijk-gezegde.html"
  },

  {
    vak: "nederlands", onderwerp: "zinsdelen",
    titel: "Bijvoeglijke bepaling", soort: "Lab", schooltype: "beide", bouw: "onderbouw", kwaliteitsstatus: "ontwikkeling",
    tekst: "De oude dirigent, de trein naar Utrecht: zoek de bijvoeglijke bepaling en de kern. Leerjaar 2.",
    plaatje: "img/nederlands-bijvoeglijke-bepaling.jpg",
    bestand: "nederlands/spelling/bijvoeglijke-bepaling.html"
  },

  {
    vak: "nederlands", onderwerp: "zinsdelen",
    titel: "Samengestelde zin", soort: "Lab", schooltype: "beide", bouw: "onderbouw",
    tekst: "Ik blijf thuis omdat het regent: zoek de bijzin en oefen want of omdat. Leerjaar 2.",
    plaatje: "img/nederlands-samengestelde-zin.jpg",
    bestand: "nederlands/spelling/samengestelde-zin.html"
  },

  {
    vak: "nederlands", onderwerp: "zinsdelen",
    titel: "Bijvoeglijke bijzin", soort: "Lab", schooltype: "beide", bouw: "onderbouw",
    tekst: "De hond die blaft: zoek de bijvoeglijke bijzin en het woord waar hij bij hoort. Leerjaar 2.",
    plaatje: "img/nederlands-bijvoeglijke-bijzin.jpg",
    bestand: "nederlands/spelling/bijvoeglijke-bijzin.html"
  },

  {
    vak: "nederlands", onderwerp: "zinsdelen",
    titel: "Zinsdeelzinnen", soort: "Lab", schooltype: "beide", bouw: "onderbouw",
    tekst: "Wie het eerst komt, mag kiezen: is de bijzin een ow-zin, lv-zin, mv-zin of bwb-zin?", zoektekst: "Wie het eerst komt, mag kiezen: is de bijzin een ow-zin, lv-zin, mv-zin of bwb-zin? Leerjaar 2, vooral havo.",
    plaatje: "img/nederlands-zinsdeelzinnen.jpg",
    bestand: "nederlands/spelling/zinsdeelzinnen.html"
  },

  {
    vak: "nederlands", onderwerp: "werkwoordspelling",
    titel: "Persoonsvorm: tegenwoordige tijd", soort: "Lab", schooltype: "beide", bouw: "onderbouw",
    tekst: "Ik vind, hij vindt, vind jij? Oefen de persoonsvorm in de tegenwoordige tijd.", zoektekst: "Ik vind, hij vindt, vind jij? Oefen de persoonsvorm in de tegenwoordige tijd met het schema werkwoordspelling.",
    plaatje: "img/nederlands-pv-tegenwoordige-tijd.jpg",
    bestand: "nederlands/spelling/pv-tegenwoordige-tijd.html"
  },

  {
    vak: "nederlands", onderwerp: "werkwoordspelling",
    titel: "Sterk of zwak?", soort: "Lab", schooltype: "beide", bouw: "onderbouw",
    tekst: "Verandert de klank in de verleden tijd? Herken sterke en zwakke werkwoorden.",
    plaatje: "img/nederlands-sterk-zwak.jpg",
    bestand: "nederlands/spelling/sterk-zwak.html"
  },

  {
    vak: "nederlands", onderwerp: "werkwoordspelling",
    titel: "Verleden tijd: zwakke werkwoorden", soort: "Lab", schooltype: "beide", bouw: "onderbouw",
    tekst: "-de of -te? Oefen de verleden tijd van zwakke werkwoorden met ’t ex-fokschaap.",
    plaatje: "img/nederlands-verleden-tijd-zwak.jpg",
    bestand: "nederlands/spelling/verleden-tijd-zwak.html"
  },

  {
    vak: "nederlands", onderwerp: "werkwoordspelling",
    titel: "Verleden tijd: sterke werkwoorden", soort: "Lab", schooltype: "beide", bouw: "onderbouw",
    tekst: "Keek, keken, schrok, schrokken: schrijf de verleden tijd van sterke werkwoorden zo kort mogelijk.",
    plaatje: "img/nederlands-verleden-tijd-sterk.jpg",
    bestand: "nederlands/spelling/verleden-tijd-sterk.html"
  },

  {
    vak: "nederlands", onderwerp: "werkwoordspelling",
    titel: "Onregelmatige werkwoorden", soort: "Lab", schooltype: "beide", bouw: "onderbouw",
    tekst: "Zijn, hebben, mogen, kopen, zeggen en meer: leer de vormen die niet volgens de gewone regels gaan.", zoektekst: "Oefen zijn, hebben, willen, kunnen, zullen en mogen, en de verleden tijd van zeggen, kopen, brengen en zoeken: zei, kocht, bracht, zocht.",
    plaatje: "img/nederlands-onregelmatige-werkwoorden.jpg",
    bestand: "nederlands/spelling/onregelmatige-werkwoorden.html"
  },

  {
    vak: "nederlands", onderwerp: "werkwoordspelling",
    titel: "Voltooid deelwoord", soort: "Lab", schooltype: "beide", bouw: "onderbouw",
    tekst: "Gebeld of gefietst? Oefen het voltooid deelwoord met de verlengproef en ’t ex-fokschaap.",
    plaatje: "img/nederlands-voltooid-deelwoord.jpg",
    bestand: "nederlands/spelling/voltooid-deelwoord.html"
  },

  {
    vak: "nederlands", onderwerp: "werkwoordspelling",
    titel: "Persoonsvorm in een samengestelde zin", soort: "Lab", schooltype: "beide", bouw: "onderbouw",
    tekst: "… omdat ik ziek ben, … dat jij het vindt. Oefen de persoonsvorm in de bijzin. Leerjaar 2.",
    plaatje: "img/nederlands-pv-samengestelde-zin.jpg",
    bestand: "nederlands/spelling/pv-samengestelde-zin.html"
  },

  {
    vak: "nederlands", onderwerp: "werkwoordspelling",
    titel: "Gebiedende wijs", soort: "Lab", schooltype: "beide", bouw: "onderbouw",
    tekst: "Kom! Word niet boos! Komt u binnen. Oefen de gebiedende wijs. Leerjaar 2.",
    plaatje: "img/nederlands-gebiedende-wijs.jpg",
    bestand: "nederlands/spelling/gebiedende-wijs.html"
  },

  {
    vak: "nederlands", onderwerp: "werkwoordspelling",
    titel: "Engelse werkwoorden", soort: "Lab", schooltype: "beide", bouw: "onderbouw",
    tekst: "Updatet, downloadde, geliket: oefen de spelling van Engelse werkwoorden. Leerjaar 2.",
    plaatje: "img/nederlands-engelse-werkwoorden.jpg",
    bestand: "nederlands/spelling/engelse-werkwoorden.html"
  },

  {
    vak: "nederlands", onderwerp: "werkwoordspelling",
    titel: "Werkwoordstijden", soort: "Lab", schooltype: "beide", bouw: "onderbouw",
    tekst: "Ott, ovt, vtt of vvtt? Bepaal de werkwoordstijd met drie vragen. Leerjaar 2.",
    plaatje: "img/nederlands-werkwoordstijden.jpg",
    bestand: "nederlands/spelling/werkwoordstijden.html"
  },

  {
    vak: "nederlands", onderwerp: "werkwoordspelling",
    titel: "Homofone werkwoordsvormen", soort: "Lab", schooltype: "beide", bouw: "onderbouw",
    tekst: "Gebeurt of gebeurd, wachtte of wachtten? Oefen vormen die hetzelfde klinken. Leerjaar 2.",
    plaatje: "img/nederlands-homofone-werkwoordsvormen.jpg",
    bestand: "nederlands/spelling/homofone-werkwoordsvormen.html"
  },

  {
    vak: "nederlands", onderwerp: "schrijven",
    titel: "Spelling, grammatica en stijl: alles", soort: "Lab", schooltype: "beide", bouw: "onderbouw",
    tekst: "Spelling, werkwoordspelling en formuleren in één lab. Kies een onderdeel en oefen.", zoektekst: "Alle onderdelen van spelling, werkwoordspelling en formuleren in één lab: kies een onderdeel, bekijk de uitleg en oefen in drie stappen.",
    plaatje: "img/nederlands-spelling.jpg",
    bestand: "nederlands/spelling/index.html"
  },

  {
    vak: "nederlands", onderwerp: "schrijven",
    titel: "Spelling per onderwerp", soort: "Overzicht", schooltype: "beide", bouw: "onderbouw",
    tekst: "D of t, meervouden, hoofdletters, leestekens en meer. Kies één onderwerp.", zoektekst: "Alle onderwerpen over spelling op een rij. Elk onderwerp heeft een eigen lab.",
    plaatje: "img/nederlands-overzicht-spelling.jpg",
    bestand: "nederlands/overzicht/spelling.html"
  },

  {
    vak: "nederlands", onderwerp: "schrijven",
    titel: "Formuleren en stijl", soort: "Overzicht", schooltype: "beide", bouw: "onderbouw",
    tekst: "Verwijswoorden, zinsopbouw, beeldspraak, stijlfiguren en meer. Kies één onderwerp.", zoektekst: "Alle onderwerpen over formuleren, woorden en stijl op een rij. Elk onderwerp heeft een eigen lab.",
    plaatje: "img/nederlands-overzicht-formuleren-en-stijl.jpg",
    bestand: "nederlands/overzicht/formuleren-en-stijl.html"
  },

  {
    vak: "nederlands", onderwerp: "spelling",
    titel: "Laatste letter: d of t", soort: "Lab", schooltype: "beide", bouw: "onderbouw",
    tekst: "Paard of olifant? Gebruik de verlengproef om te horen of je een d of een t schrijft.",
    plaatje: "img/nederlands-d-of-t.jpg",
    bestand: "nederlands/spelling/d-of-t.html"
  },

  {
    vak: "nederlands", onderwerp: "spelling",
    titel: "Meervouden", soort: "Lab", schooltype: "beide", bouw: "onderbouw",
    tekst: "Brieven, ganzen, jassen, muren: oefen de spelling van het meervoud.",
    plaatje: "img/nederlands-meervouden.jpg",
    bestand: "nederlands/spelling/meervouden.html"
  },

  {
    vak: "nederlands", onderwerp: "spelling",
    titel: "Verkleinwoorden", soort: "Lab", schooltype: "beide", bouw: "onderbouw",
    tekst: "Stoeltje, raampje, zonnetje of kettinkje? Oefen de spelling van verkleinwoorden.",
    plaatje: "img/nederlands-verkleinwoorden.jpg",
    bestand: "nederlands/spelling/verkleinwoorden.html"
  },

  {
    vak: "nederlands", onderwerp: "spelling",
    titel: "Bijvoeglijk naamwoord spellen", soort: "Lab", schooltype: "beide", bouw: "onderbouw",
    tekst: "Lieve, grijze, frisse, zure: oefen de lange vorm van het bijvoeglijk naamwoord.",
    plaatje: "img/nederlands-bijvoeglijk-naamwoord.jpg",
    bestand: "nederlands/spelling/bijvoeglijk-naamwoord.html"
  },

  {
    vak: "nederlands", onderwerp: "spelling",
    titel: "Hoofdletters en leestekens", soort: "Lab", schooltype: "beide", bouw: "onderbouw",
    tekst: "Namen, ’s Morgens en mevrouw Van der Vlis: oefen hoofdletters, punt, vraagteken en uitroepteken.",
    plaatje: "img/nederlands-hoofdletters-leestekens.jpg",
    bestand: "nederlands/spelling/hoofdletters-leestekens.html"
  },

  {
    vak: "nederlands", onderwerp: "spelling",
    titel: "Komma, dubbele punt en aanhalingstekens", soort: "Lab", schooltype: "beide", bouw: "onderbouw",
    tekst: "Waar komt de komma? Wanneer een dubbele punt of aanhalingstekens? Leerjaar 2.",
    plaatje: "img/nederlands-leestekens.jpg",
    bestand: "nederlands/spelling/leestekens.html"
  },

  {
    vak: "nederlands", onderwerp: "spelling",
    titel: "Leenwoorden", soort: "Lab", schooltype: "beide", bouw: "onderbouw",
    tekst: "Back-up, babysitter, café of hotel: oefen de spelling van leenwoorden. Leerjaar 2.",
    plaatje: "img/nederlands-leenwoorden.jpg",
    bestand: "nederlands/spelling/leenwoorden.html"
  },

  {
    vak: "nederlands", onderwerp: "spelling",
    titel: "Koppelteken en weglatingsstreepje", soort: "Lab", schooltype: "beide", bouw: "onderbouw",
    tekst: "Zee-egel, Noord-Italië, in- en uitgang: wanneer zet je een streepje? Leerjaar 2.",
    plaatje: "img/nederlands-koppelteken.jpg",
    bestand: "nederlands/spelling/koppelteken.html"
  },

  {
    vak: "nederlands", onderwerp: "spelling",
    titel: "Tussenletters in samenstellingen", soort: "Lab", schooltype: "beide", bouw: "onderbouw",
    tekst: "Kapperszaak, lampenkap, zonnebloem: oefen de tussen-s, -en- en -e-. Leerjaar 2.",
    plaatje: "img/nederlands-tussenletters.jpg",
    bestand: "nederlands/spelling/tussenletters.html"
  },

  {
    vak: "nederlands", onderwerp: "spelling",
    titel: "Aan elkaar of los?", soort: "Lab", schooltype: "beide", bouw: "onderbouw",
    tekst: "Eén klemtoon of twee? Oefen wanneer je woorden aan elkaar schrijft. Leerjaar 2.",
    plaatje: "img/nederlands-aan-elkaar-of-los.jpg",
    bestand: "nederlands/spelling/aan-elkaar-of-los.html"
  },

  {
    vak: "nederlands", onderwerp: "formuleren",
    titel: "De- en het-woorden", soort: "Lab", schooltype: "beide", bouw: "onderbouw",
    tekst: "De fiets of het fiets? Oefen de- en het-woorden, ook in het meervoud en bij verkleinwoorden.",
    plaatje: "img/nederlands-de-het.jpg",
    bestand: "nederlands/spelling/de-het.html"
  },

  {
    vak: "nederlands", onderwerp: "formuleren",
    titel: "Verwijswoorden", soort: "Lab", schooltype: "beide", bouw: "onderbouw",
    tekst: "Die of dat, deze of dit? Kijk waar het woord naar terugwijst.",
    plaatje: "img/nederlands-verwijswoorden.jpg",
    bestand: "nederlands/spelling/verwijswoorden.html"
  },

  {
    vak: "nederlands", onderwerp: "formuleren",
    titel: "Trappen van vergelijking", soort: "Lab", schooltype: "beide", bouw: "onderbouw",
    tekst: "Groter dan, even groot als: oefen de trappen van vergelijking met als en dan.",
    plaatje: "img/nederlands-trappen-van-vergelijking.jpg",
    bestand: "nederlands/spelling/trappen-van-vergelijking.html"
  },

  {
    vak: "nederlands", onderwerp: "formuleren",
    titel: "Volledige zinnen", soort: "Lab", schooltype: "beide", bouw: "onderbouw",
    tekst: "Van kort antwoord naar volledige zin: met een onderwerp en een persoonsvorm.",
    plaatje: "img/nederlands-volledige-zinnen.jpg",
    bestand: "nederlands/spelling/volledige-zinnen.html"
  },

  {
    vak: "nederlands", onderwerp: "formuleren",
    titel: "Zinsopbouw en zinslengte", soort: "Lab", schooltype: "beide", bouw: "onderbouw",
    tekst: "OPA, APO, POA of PA? Enkelvoudig of samengesteld? Varieer in je zinnen. Leerjaar 2.",
    plaatje: "img/nederlands-zinsopbouw.jpg",
    bestand: "nederlands/spelling/zinsopbouw.html"
  },

  {
    vak: "nederlands", onderwerp: "formuleren",
    titel: "Beter formuleren", soort: "Lab", schooltype: "beide", bouw: "onderbouw", kwaliteitsstatus: "ontwikkeling",
    tekst: "Synoniemen, voorbeelden en woorden die bij elkaar horen: schrijf prettig leesbare zinnen.", zoektekst: "Synoniemen, voorbeelden en woorden die bij elkaar horen: schrijf prettig leesbare zinnen. Leerjaar 2.",
    plaatje: "img/nederlands-beter-formuleren.jpg",
    bestand: "nederlands/spelling/beter-formuleren.html"
  },

  {
    vak: "nederlands", onderwerp: "formuleren",
    titel: "Zakelijke e-mail", soort: "Lab", schooltype: "beide", bouw: "onderbouw",
    tekst: "Geachte of hoi? u of jij? Schrijf een nette e-mail aan een bedrijf of docent.", zoektekst: "Geachte of hoi? u of jij? Oefen de zakelijke e-mail: aanhef, groet, onderwerpregel, opbouw en formeel schrijven. Leerjaar 1.",
    plaatje: "img/nederlands-zakelijke-email.jpg",
    bestand: "nederlands/spelling/zakelijke-email.html"
  },

  {
    vak: "nederlands", onderwerp: "stijl",
    titel: "Schooltaalwoorden", soort: "Lab", schooltype: "beide", bouw: "onderbouw", kwaliteitsstatus: "ontwikkeling",
    tekst: "Verklaar, vergelijk of noem? Leer wat een toetsvraag van je vraagt en wat oorzaak en gevolg zijn.", zoektekst: "Schooltaalwoorden voor alle vakken: opdrachtwoorden (noem, beschrijf, verklaar, vergelijk, leg uit, vat samen, onderbouw, bereken) en begrippen (oorzaak, gevolg, kenmerk, hypothese, conclusie, criterium). Leerjaar 1.",
    plaatje: "img/nederlands-schooltaalwoorden.jpg",
    bestand: "nederlands/spelling/schooltaalwoorden.html"
  },

  {
    vak: "nederlands", onderwerp: "stijl",
    titel: "Woordvorming", soort: "Lab", schooltype: "beide", bouw: "onderbouw",
    tekst: "Zonnebril of schoonheid: samenstelling of afleiding? Oefen met voor- en achtervoegsels.", zoektekst: "Zonnebril of schoonheid: samenstelling of afleiding? Oefen morfemen, voor- en achtervoegsels. Leerjaar 2.",
    plaatje: "img/nederlands-woordvorming.jpg",
    bestand: "nederlands/spelling/woordvorming.html"
  },

  {
    vak: "nederlands", onderwerp: "stijl",
    titel: "Nieuwe taal", soort: "Lab", schooltype: "beide", bouw: "onderbouw",
    tekst: "Houdoe, doekoe en cringe: herken dialect, jongerentaal, straattaal en nieuwe woorden.", zoektekst: "Houdoe, doekoe, cringe en groepsapp: herken dialect, jongerentaal, straattaal en nieuwe woorden. Leerjaar 2.",
    plaatje: "img/nederlands-nieuwe-taal.jpg",
    bestand: "nederlands/spelling/nieuwe-taal.html"
  },

  {
    vak: "nederlands", onderwerp: "stijl",
    titel: "Beeldspraak", soort: "Lab", schooltype: "beide", bouw: "onderbouw", kwaliteitsstatus: "ontwikkeling",
    tekst: "Sterk als een beer, de zon lacht: herken vergelijking, metafoor en personificatie. Leerjaar 2.",
    plaatje: "img/nederlands-beeldspraak.jpg",
    bestand: "nederlands/spelling/beeldspraak.html"
  },

  {
    vak: "nederlands", onderwerp: "stijl",
    titel: "Stijlfiguren", soort: "Lab", schooltype: "beide", bouw: "onderbouw", kwaliteitsstatus: "ontwikkeling",
    tekst: "Opsomming, drieslag, climax, overdrijving en tegenstelling herkennen. Leerjaar 2.",
    plaatje: "img/nederlands-stijlfiguren.jpg",
    bestand: "nederlands/spelling/stijlfiguren.html"
  },

  {
    vak: "nederlands", onderwerp: "stijl",
    titel: "Stijlfouten", soort: "Lab", schooltype: "beide", bouw: "onderbouw",
    tekst: "Een ronde bal, blij en verheugd, kost duur: pleonasme, tautologie of contaminatie? Leerjaar 2.",
    plaatje: "img/nederlands-stijlfouten.jpg",
    bestand: "nederlands/spelling/stijlfouten.html"
  },

  {
    vak: "nederlands", onderwerp: "stijl",
    titel: "Stijlfiguren in gedichten", soort: "Lab", schooltype: "beide", bouw: "onderbouw",
    tekst: "Zoek beeldspraak en stijlfiguren in echte oude gedichten, met het origineel ernaast.", zoektekst: "De zonne lacht, hemel en hel: zoek beeldspraak en stijlfiguren in echte oude gedichten. In moderne spelling, met het origineel ernaast.",
    plaatje: "img/stijlfiguren-in-gedichten.jpg",
    bestand: "nederlands/stijlfiguren-in-gedichten/index.html"
  },

  {
    vak: "rekenen", onderwerp: "rekenen",
    titel: "Alle onderwerpen", soort: "Lab", schooltype: "beide", bouw: "beide",
    tekst: "Alle rekenvaardigheden op één plek, met hint en uitleg. Verdien munten voor je Rekenhuis.", zoektekst: "Alle rekenvaardigheden op één plek: getallen, verhoudingen, meten en verbanden, met hint en uitleg. Tien opgaven af? Dan verdien je munten voor je Rekenhuis.",
    plaatje: "img/rekenen.jpg", bestand: "wiskunde/rekenlab/index.html"
  },

  {
    vak: "rekenen", onderwerp: "getallen",
    titel: "Hele getallen", soort: "Lab", schooltype: "beide", bouw: "beide",
    tekst: "Lees en schrijf grote getallen, vergelijk ze en rond af. Verdien munten voor je Rekenhuis.", zoektekst: "Lees en schrijf grote getallen, vergelijk ze en rond af. De uitleg laat elke stap zien met een bewegende tekening. Tien opgaven af? Dan verdien je munten voor je Rekenhuis.",
    plaatje: "img/rekenen-hele-getallen.jpg", bestand: "rekenen/hele-getallen.html"
  },

  {
    vak: "rekenen", onderwerp: "getallen",
    titel: "Optellen en aftrekken", soort: "Lab", schooltype: "beide", bouw: "beide",
    tekst: "Reken handig via 10 en tel op of trek af onder elkaar. Verdien munten voor je Rekenhuis.", zoektekst: "Reken handig via 10 en tel op of trek af onder elkaar. De uitleg laat elke stap zien met een bewegende tekening. Tien opgaven af? Dan verdien je munten voor je Rekenhuis.",
    plaatje: "img/rekenen-optellen-aftrekken.jpg", bestand: "rekenen/optellen-aftrekken.html"
  },

  {
    vak: "rekenen", onderwerp: "getallen",
    titel: "Tafels en vermenigvuldigen", soort: "Lab", schooltype: "beide", bouw: "beide",
    tekst: "Oefen de tafels, rijen en groepjes en grotere keersommen. Verdien munten voor je Rekenhuis.", zoektekst: "Oefen de tafels, rijen en groepjes en grotere keersommen. De uitleg laat elke stap zien met een bewegende tekening. Tien opgaven af? Dan verdien je munten voor je Rekenhuis.",
    plaatje: "img/rekenen-tafels.jpg", bestand: "rekenen/tafels.html"
  },

  {
    vak: "rekenen", onderwerp: "getallen",
    titel: "Delen en rest", soort: "Lab", schooltype: "beide", bouw: "beide",
    tekst: "Verdeel eerlijk, deel buiten de tafels en reken met een rest. Verdien munten voor je Rekenhuis.", zoektekst: "Verdeel eerlijk, deel buiten de tafels en reken met een rest. De uitleg laat elke stap zien met een bewegende tekening. Tien opgaven af? Dan verdien je munten voor je Rekenhuis.",
    plaatje: "img/rekenen-delen.jpg", bestand: "rekenen/delen.html"
  },

  {
    vak: "rekenen", onderwerp: "getallen",
    titel: "Rekenregels en volgorde", soort: "Lab", schooltype: "beide", bouw: "beide",
    tekst: "Reken in de goede volgorde en reken handig met rekenregels. Verdien munten voor je Rekenhuis.", zoektekst: "Reken in de goede volgorde en reken handig met rekenregels. De uitleg laat elke stap zien met een bewegende tekening. Tien opgaven af? Dan verdien je munten voor je Rekenhuis.",
    plaatje: "img/rekenen-rekenregels.jpg", bestand: "rekenen/rekenregels.html"
  },

  {
    vak: "rekenen", onderwerp: "getallen",
    titel: "Delers en veelvouden", soort: "Lab", schooltype: "beide", bouw: "beide",
    tekst: "Onderzoek of een getal deelbaar is en zoek de ggd en het kgv. Verdien munten voor je Rekenhuis.", zoektekst: "Onderzoek of een getal deelbaar is en zoek de ggd en het kgv. De uitleg laat elke stap zien met een bewegende tekening. Tien opgaven af? Dan verdien je munten voor je Rekenhuis.",
    plaatje: "img/rekenen-delers-veelvouden.jpg", bestand: "rekenen/delers-veelvouden.html"
  },

  {
    vak: "rekenen", onderwerp: "getallen",
    titel: "Breuken", soort: "Lab", schooltype: "beide", bouw: "beide",
    tekst: "Herken, vergelijk en vereenvoudig breuken. Verdien munten voor je Rekenhuis.", zoektekst: "Herken, vergelijk en vereenvoudig breuken. De uitleg laat elke stap zien met een bewegende tekening. Tien opgaven af? Dan verdien je munten voor je Rekenhuis.",
    plaatje: "img/rekenen-breuken.jpg", bestand: "rekenen/breuken.html"
  },

  {
    vak: "rekenen", onderwerp: "getallen",
    titel: "Rekenen met breuken", soort: "Lab", schooltype: "beide", bouw: "beide",
    tekst: "Tel breuken op en trek ze af, vermenigvuldig en deel ze. Verdien munten voor je Rekenhuis.", zoektekst: "Tel breuken op en trek ze af, vermenigvuldig en deel ze. De uitleg laat elke stap zien met een bewegende tekening. Tien opgaven af? Dan verdien je munten voor je Rekenhuis.",
    plaatje: "img/rekenen-rekenen-met-breuken.jpg", bestand: "rekenen/rekenen-met-breuken.html"
  },

  {
    vak: "rekenen", onderwerp: "getallen",
    titel: "Kommagetallen", soort: "Lab", schooltype: "beide", bouw: "beide",
    tekst: "Lees, vergelijk en rond kommagetallen af en zet breuken om. Verdien munten voor je Rekenhuis.", zoektekst: "Lees, vergelijk en rond kommagetallen af en zet breuken om. De uitleg laat elke stap zien met een bewegende tekening. Tien opgaven af? Dan verdien je munten voor je Rekenhuis.",
    plaatje: "img/rekenen-kommagetallen.jpg", bestand: "rekenen/kommagetallen.html"
  },

  {
    vak: "rekenen", onderwerp: "getallen",
    titel: "Rekenen met kommagetallen", soort: "Lab", schooltype: "beide", bouw: "beide",
    tekst: "Tel op, trek af, vermenigvuldig en deel met kommagetallen. Verdien munten voor je Rekenhuis.", zoektekst: "Tel op, trek af, vermenigvuldig en deel met kommagetallen. De uitleg laat elke stap zien met een bewegende tekening. Tien opgaven af? Dan verdien je munten voor je Rekenhuis.",
    plaatje: "img/rekenen-rekenen-met-kommagetallen.jpg", bestand: "rekenen/rekenen-met-kommagetallen.html"
  },

  {
    vak: "rekenen", onderwerp: "getallen",
    titel: "Negatieve getallen", soort: "Lab", schooltype: "beide", bouw: "beide",
    tekst: "Vergelijk en reken met getallen onder nul en met temperaturen. Verdien munten voor je Rekenhuis.", zoektekst: "Vergelijk en reken met getallen onder nul en met temperaturen. De uitleg laat elke stap zien met een bewegende tekening. Tien opgaven af? Dan verdien je munten voor je Rekenhuis.",
    plaatje: "img/rekenen-negatieve-getallen.jpg", bestand: "rekenen/negatieve-getallen.html"
  },

  {
    vak: "rekenen", onderwerp: "getallen",
    titel: "Machten, wortels en grote getallen", soort: "Lab", schooltype: "beide", bouw: "beide",
    tekst: "Reken met machten en wortels en schrijf grote en kleine getallen. Verdien munten voor je Rekenhuis.", zoektekst: "Reken met machten en wortels en schrijf grote en kleine getallen. De uitleg laat elke stap zien met een bewegende tekening. Tien opgaven af? Dan verdien je munten voor je Rekenhuis.",
    plaatje: "img/rekenen-machten-wortels.jpg", bestand: "rekenen/machten-wortels.html"
  },
  {
    vak: "rekenen", onderwerp: "getallen",
    titel: "Machten van 10", soort: "Lab", schooltype: "beide", bouw: "beide",
    tekst: "Zoom van atoom tot heelal en oefen met machten van 10 en de wetenschappelijke notatie.", zoektekst: "Zoom van de plancklengte via atomen, cellen, mensen en planeten tot het waarneembare heelal en oefen met machten van 10. Zoek 336 maten met hun bron op, vergelijk twee maten en gebruik de wetenschappelijke notatie. Machten van tien, tienmachten, schaal, maten van atoom tot heelal.",
    plaatje: "img/machten-van-10.jpg", bestand: "natuurkunde/schaallab/index.html"
  },

  {
    vak: "rekenen", onderwerp: "getallen",
    titel: "Schatten en rekenmachine", soort: "Lab", schooltype: "beide", bouw: "beide",
    tekst: "Schat een uitkomst, kies een handige aanpak en gebruik de rekenmachine goed.", zoektekst: "Schat een uitkomst, kies een handige aanpak en gebruik de rekenmachine goed. De uitleg laat elke stap zien met een bewegende tekening. Tien opgaven af? Dan verdien je munten voor je Rekenhuis.",
    plaatje: "img/rekenen-schatten-rekenmachine.jpg", bestand: "rekenen/schatten-rekenmachine.html"
  },

  {
    vak: "rekenen", onderwerp: "verhoudingen",
    titel: "Verhoudingen", soort: "Lab", schooltype: "beide", bouw: "beide",
    tekst: "Vergelijk hoeveelheden met verhoudingen en vul verhoudingstabellen in.", zoektekst: "Vergelijk hoeveelheden met verhoudingen en vul verhoudingstabellen in. De uitleg laat elke stap zien met een bewegende tekening. Tien opgaven af? Dan verdien je munten voor je Rekenhuis.",
    plaatje: "img/rekenen-verhoudingen.jpg", bestand: "rekenen/verhoudingen.html"
  },

  {
    vak: "rekenen", onderwerp: "verhoudingen",
    titel: "Breuk van een hoeveelheid", soort: "Lab", schooltype: "beide", bouw: "beide",
    tekst: "Bereken een breuk van een hoeveelheid en reken terug naar het geheel.", zoektekst: "Bereken een breuk van een hoeveelheid en reken terug naar het geheel. De uitleg laat elke stap zien met een bewegende tekening. Tien opgaven af? Dan verdien je munten voor je Rekenhuis.",
    plaatje: "img/rekenen-breuk-van-hoeveelheid.jpg", bestand: "rekenen/breuk-van-hoeveelheid.html"
  },

  {
    vak: "rekenen", onderwerp: "verhoudingen",
    titel: "Procenten", soort: "Lab", schooltype: "beide", bouw: "beide",
    tekst: "Reken met percentage, deel en geheel. Verdien munten voor je Rekenhuis.", zoektekst: "Reken met percentage, deel en geheel. De uitleg laat elke stap zien met een bewegende tekening. Tien opgaven af? Dan verdien je munten voor je Rekenhuis.",
    plaatje: "img/rekenen-procenten.jpg", bestand: "rekenen/procenten.html"
  },

  {
    vak: "rekenen", onderwerp: "verhoudingen",
    titel: "Procentuele verandering", soort: "Lab", schooltype: "beide", bouw: "beide",
    tekst: "Reken met stijgen, dalen, groeifactoren en procentpunten. Verdien munten voor je Rekenhuis.", zoektekst: "Reken met stijgen, dalen, groeifactoren en procentpunten. De uitleg laat elke stap zien met een bewegende tekening. Tien opgaven af? Dan verdien je munten voor je Rekenhuis.",
    plaatje: "img/rekenen-procentuele-verandering.jpg", bestand: "rekenen/procentuele-verandering.html"
  },

  {
    vak: "rekenen", onderwerp: "verhoudingen",
    titel: "Snelheid en prijs per maat", soort: "Lab", schooltype: "beide", bouw: "beide",
    tekst: "Reken met snelheid, prijs per kilo, aanbiedingen en wisselkoersen. Verdien munten voor je Rekenhuis.", zoektekst: "Reken met snelheid, prijs per kilo, aanbiedingen en wisselkoersen. De uitleg laat elke stap zien met een bewegende tekening. Tien opgaven af? Dan verdien je munten voor je Rekenhuis.",
    plaatje: "img/rekenen-snelheid-prijs.jpg", bestand: "rekenen/snelheid-prijs.html"
  },

  {
    vak: "rekenen", onderwerp: "verhoudingen",
    titel: "Geld en budget", soort: "Lab", schooltype: "beide", bouw: "beide",
    tekst: "Bereken wisselgeld en houd een budget bij. Verdien munten voor je Rekenhuis.", zoektekst: "Bereken wisselgeld en houd een budget bij. De uitleg laat elke stap zien met een bewegende tekening. Tien opgaven af? Dan verdien je munten voor je Rekenhuis.",
    plaatje: "img/rekenen-geld-budget.jpg", bestand: "rekenen/geld-budget.html"
  },

  {
    vak: "rekenen", onderwerp: "verhoudingen",
    titel: "Schaal en gelijkvormigheid", soort: "Lab", schooltype: "beide", bouw: "beide",
    tekst: "Reken met schaal, gelijkvormige figuren en vergroten. Verdien munten voor je Rekenhuis.", zoektekst: "Reken met schaal, gelijkvormige figuren en vergroten. De uitleg laat elke stap zien met een bewegende tekening. Tien opgaven af? Dan verdien je munten voor je Rekenhuis.",
    plaatje: "img/rekenen-schaal.jpg", bestand: "rekenen/schaal.html"
  },

  {
    vak: "rekenen", onderwerp: "meten",
    titel: "Meten en eenheden", soort: "Lab", schooltype: "beide", bouw: "beide",
    tekst: "Kies de juiste grootheid en eenheid, schat en lees meetschalen af. Verdien munten voor je Rekenhuis.", zoektekst: "Kies de juiste grootheid en eenheid, schat en lees meetschalen af. De uitleg laat elke stap zien met een bewegende tekening. Tien opgaven af? Dan verdien je munten voor je Rekenhuis.",
    plaatje: "img/rekenen-meten.jpg", bestand: "rekenen/meten.html"
  },

  {
    vak: "rekenen", onderwerp: "meten",
    titel: "Maten omrekenen", soort: "Lab", schooltype: "beide", bouw: "beide",
    tekst: "Reken lengte, gewicht, inhoud en oppervlakte om. Verdien munten voor je Rekenhuis.", zoektekst: "Reken lengte, gewicht, inhoud en oppervlakte om. De uitleg laat elke stap zien met een bewegende tekening. Tien opgaven af? Dan verdien je munten voor je Rekenhuis.",
    plaatje: "img/rekenen-maten-omrekenen.jpg", bestand: "rekenen/maten-omrekenen.html"
  },

  {
    vak: "rekenen", onderwerp: "meten",
    titel: "Tijd en kalender", soort: "Lab", schooltype: "beide", bouw: "beide",
    tekst: "Reken met de klok, tijdsduur en de kalender. Verdien munten voor je Rekenhuis.", zoektekst: "Reken met de klok, tijdsduur en de kalender. De uitleg laat elke stap zien met een bewegende tekening. Tien opgaven af? Dan verdien je munten voor je Rekenhuis.",
    plaatje: "img/rekenen-tijd.jpg", bestand: "rekenen/tijd.html"
  },

  {
    vak: "rekenen", onderwerp: "meten",
    titel: "Omtrek en oppervlakte", soort: "Lab", schooltype: "beide", bouw: "beide",
    tekst: "Bereken omtrek en oppervlakte van rechthoeken, driehoeken en samengestelde figuren.", zoektekst: "Bereken omtrek en oppervlakte van rechthoeken, driehoeken en samengestelde figuren. De uitleg laat elke stap zien met een bewegende tekening. Tien opgaven af? Dan verdien je munten voor je Rekenhuis.",
    plaatje: "img/rekenen-omtrek-oppervlakte.jpg", bestand: "rekenen/omtrek-oppervlakte.html"
  },

  {
    vak: "rekenen", onderwerp: "meten",
    titel: "Cirkel", soort: "Lab", schooltype: "beide", bouw: "beide",
    tekst: "Werk met straal, diameter, omtrek en oppervlakte van een cirkel. Verdien munten voor je Rekenhuis.", zoektekst: "Werk met straal, diameter, omtrek en oppervlakte van een cirkel. De uitleg laat elke stap zien met een bewegende tekening. Tien opgaven af? Dan verdien je munten voor je Rekenhuis.",
    plaatje: "img/rekenen-cirkel.jpg", bestand: "rekenen/cirkel.html"
  },

  {
    vak: "rekenen", onderwerp: "meten",
    titel: "Inhoud en oppervlak van lichamen", soort: "Lab", schooltype: "beide", bouw: "beide",
    tekst: "Bereken inhoud en buitenoppervlak van balken, prisma's, cilinders en kegels.", zoektekst: "Bereken inhoud en buitenoppervlak van balken, prisma's, cilinders en kegels. De uitleg laat elke stap zien met een bewegende tekening. Tien opgaven af? Dan verdien je munten voor je Rekenhuis.",
    plaatje: "img/rekenen-inhoud.jpg", bestand: "rekenen/inhoud.html"
  },

  {
    vak: "rekenen", onderwerp: "meten",
    titel: "Ruimtefiguren en aanzichten", soort: "Lab", schooltype: "beide", bouw: "beide",
    tekst: "Herken ruimtefiguren, teken aanzichten en controleer uitslagen. Verdien munten voor je Rekenhuis.", zoektekst: "Herken ruimtefiguren, teken aanzichten en controleer uitslagen. De uitleg laat elke stap zien met een bewegende tekening. Tien opgaven af? Dan verdien je munten voor je Rekenhuis.",
    plaatje: "img/rekenen-ruimtefiguren.jpg", bestand: "rekenen/ruimtefiguren.html"
  },

  {
    vak: "rekenen", onderwerp: "meten",
    titel: "Lijnen, hoeken en figuren", soort: "Lab", schooltype: "beide", bouw: "beide",
    tekst: "Benoem figuren, meet hoeken en reken met hoeken. Verdien munten voor je Rekenhuis.", zoektekst: "Benoem figuren, meet hoeken en reken met hoeken. De uitleg laat elke stap zien met een bewegende tekening. Tien opgaven af? Dan verdien je munten voor je Rekenhuis.",
    plaatje: "img/rekenen-hoeken-figuren.jpg", bestand: "rekenen/hoeken-figuren.html"
  },

  {
    vak: "rekenen", onderwerp: "meten",
    titel: "Plaats, routes en symmetrie", soort: "Lab", schooltype: "beide", bouw: "beide",
    tekst: "Beschrijf routes en spiegel en verschuif figuren in een rooster. Verdien munten voor je Rekenhuis.", zoektekst: "Beschrijf routes en spiegel en verschuif figuren in een rooster. De uitleg laat elke stap zien met een bewegende tekening. Tien opgaven af? Dan verdien je munten voor je Rekenhuis.",
    plaatje: "img/rekenen-plaats-symmetrie.jpg", bestand: "rekenen/plaats-symmetrie.html"
  },

  {
    vak: "rekenen", onderwerp: "meten",
    titel: "Pythagoras en goniometrie", soort: "Lab", schooltype: "beide", bouw: "beide",
    tekst: "Gebruik de stelling van Pythagoras en sinus, cosinus en tangens. Verdien munten voor je Rekenhuis.", zoektekst: "Gebruik de stelling van Pythagoras en sinus, cosinus en tangens. De uitleg laat elke stap zien met een bewegende tekening. Tien opgaven af? Dan verdien je munten voor je Rekenhuis.",
    plaatje: "img/rekenen-pythagoras.jpg", bestand: "rekenen/pythagoras.html"
  },

  {
    vak: "rekenen", onderwerp: "verbanden",
    titel: "Tabellen", soort: "Lab", schooltype: "beide", bouw: "beide",
    tekst: "Lees tabellen af, vergelijk gegevens en vul tabellen aan. Verdien munten voor je Rekenhuis.", zoektekst: "Lees tabellen af, vergelijk gegevens en vul tabellen aan. De uitleg laat elke stap zien met een bewegende tekening. Tien opgaven af? Dan verdien je munten voor je Rekenhuis.",
    plaatje: "img/rekenen-tabellen.jpg", bestand: "rekenen/tabellen.html"
  },

  {
    vak: "rekenen", onderwerp: "verbanden",
    titel: "Assenstelsel en grafieken", soort: "Lab", schooltype: "beide", bouw: "beide",
    tekst: "Zet punten in een assenstelsel en lees grafieken af. Verdien munten voor je Rekenhuis.", zoektekst: "Zet punten in een assenstelsel en lees grafieken af. De uitleg laat elke stap zien met een bewegende tekening. Tien opgaven af? Dan verdien je munten voor je Rekenhuis.",
    plaatje: "img/rekenen-grafieken.jpg", bestand: "rekenen/grafieken.html"
  },

  {
    vak: "rekenen", onderwerp: "verbanden",
    titel: "Formules en lineaire verbanden", soort: "Lab", schooltype: "beide", bouw: "beide",
    tekst: "Werk met formules, tabellen en grafieken van lineaire verbanden. Verdien munten voor je Rekenhuis.", zoektekst: "Werk met formules, tabellen en grafieken van lineaire verbanden. De uitleg laat elke stap zien met een bewegende tekening. Tien opgaven af? Dan verdien je munten voor je Rekenhuis.",
    plaatje: "img/rekenen-formules.jpg", bestand: "rekenen/formules.html"
  },

  {
    vak: "rekenen", onderwerp: "verbanden",
    titel: "Groei, machten en omgekeerd evenredig", soort: "Lab", schooltype: "beide", bouw: "beide",
    tekst: "Herken groei met een factor, kwadratische en omgekeerd evenredige verbanden.", zoektekst: "Herken groei met een factor, kwadratische en omgekeerd evenredige verbanden. De uitleg laat elke stap zien met een bewegende tekening. Tien opgaven af? Dan verdien je munten voor je Rekenhuis.",
    plaatje: "img/rekenen-groei.jpg", bestand: "rekenen/groei.html"
  },

  {
    vak: "rekenen", onderwerp: "verbanden",
    titel: "Vergelijkingen en modellen", soort: "Lab", schooltype: "beide", bouw: "beide",
    tekst: "Los vergelijkingen op, stel ze op en controleer modellen. Verdien munten voor je Rekenhuis.", zoektekst: "Los vergelijkingen op, stel ze op en controleer modellen. De uitleg laat elke stap zien met een bewegende tekening. Tien opgaven af? Dan verdien je munten voor je Rekenhuis.",
    plaatje: "img/rekenen-vergelijkingen.jpg", bestand: "rekenen/vergelijkingen.html"
  },

  {
    vak: "rekenen", onderwerp: "verbanden",
    titel: "Patronen, algoritmen en netwerken", soort: "Lab", schooltype: "beide", bouw: "beide",
    tekst: "Zet patronen voort, volg stappenplannen en zoek de kortste route. Verdien munten voor je Rekenhuis.", zoektekst: "Zet patronen voort, volg stappenplannen en zoek de kortste route. De uitleg laat elke stap zien met een bewegende tekening. Tien opgaven af? Dan verdien je munten voor je Rekenhuis.",
    plaatje: "img/rekenen-patronen.jpg", bestand: "rekenen/patronen.html"
  },

  {
    vak: "rekenen", onderwerp: "verbanden",
    titel: "Diagrammen", soort: "Lab", schooltype: "beide", bouw: "beide",
    tekst: "Lees diagrammen af, kies een passend diagram en herken misleiding. Verdien munten voor je Rekenhuis.", zoektekst: "Lees diagrammen af, kies een passend diagram en herken misleiding. De uitleg laat elke stap zien met een bewegende tekening. Tien opgaven af? Dan verdien je munten voor je Rekenhuis.",
    plaatje: "img/rekenen-diagrammen.jpg", bestand: "rekenen/diagrammen.html"
  },

  {
    vak: "rekenen", onderwerp: "verbanden",
    titel: "Gemiddelde, mediaan en spreiding", soort: "Lab", schooltype: "beide", bouw: "beide",
    tekst: "Bereken gemiddelde, mediaan en spreidingsbreedte. Verdien munten voor je Rekenhuis.", zoektekst: "Bereken gemiddelde, mediaan en spreidingsbreedte. De uitleg laat elke stap zien met een bewegende tekening. Tien opgaven af? Dan verdien je munten voor je Rekenhuis.",
    plaatje: "img/rekenen-gemiddelde.jpg", bestand: "rekenen/gemiddelde.html"
  },

  {
    vak: "rekenen", onderwerp: "verbanden",
    titel: "Kans", soort: "Lab", schooltype: "beide", bouw: "beide",
    tekst: "Bereken kansen en verwachte uitkomsten. Verdien munten voor je Rekenhuis.", zoektekst: "Bereken kansen en verwachte uitkomsten. De uitleg laat elke stap zien met een bewegende tekening. Tien opgaven af? Dan verdien je munten voor je Rekenhuis.",
    plaatje: "img/rekenen-kans.jpg", bestand: "rekenen/kans.html"
  },

  {
    vak: "rekenen", onderwerp: "klassiek",
    titel: "Staartdelen", soort: "Lab", schooltype: "beide", bouw: "beide",
    tekst: "De staartdeling stap voor stap op ruitjespapier, met de hapmethode van nu ernaast.", zoektekst: "Delen zoals veel ouders het leerden: de staartdeling, stap voor stap op ruitjespapier. Met de hapmethode van nu ernaast. Elke afgemaakte som telt mee voor munten in je Rekenhuis.",
    plaatje: "img/rekenen-staartdelen.jpg", bestand: "rekenen/staartdelen.html"
  },

  {
    vak: "rekenen", onderwerp: "klassiek",
    titel: "Priemgetallen en ontbinden", soort: "Lab", schooltype: "beide", bouw: "beide",
    tekst: "Zeef van Eratosthenes, factorboom, ggd en kgv en het algoritme van Euclides.", zoektekst: "Deelbaarheidskenmerken, de zeef van Eratosthenes, factorboom en ladder, ggd en kgv via priemfactoren en het algoritme van Euclides. Met de rijtjesmethode van nu ernaast.",
    plaatje: "img/rekenen-priemgetallen.jpg", bestand: "rekenen/priemgetallen.html"
  },

  {
    vak: "rekenen", onderwerp: "klassiek",
    titel: "Cijferen", soort: "Lab", schooltype: "beide", bouw: "beide",
    tekst: "Tel op, trek af en vermenigvuldig op ruitjespapier. Onderzoek onthouden en lenen.", zoektekst: "Tel op, trek af en vermenigvuldig op ruitjespapier. Onderzoek onthouden, lenen over nullen en de plaats van elk deelproduct.",
    plaatje: "img/rekenen-klassiek-cijferen.jpg", bestand: "rekenen/klassiek-cijferen.html"
  },

  {
    vak: "rekenen", onderwerp: "klassiek",
    titel: "Negenproef en elfproef", soort: "Lab", schooltype: "beide", bouw: "beide",
    tekst: "Test een berekening met de negenproef en de elfproef. Welke fouten vinden ze niet?", zoektekst: "Test een eigen berekening met de negenproef en de elfproef. Zoek uit welke fouten de proeven vinden en wanneer ze allebei een fout missen.",
    plaatje: "img/rekenen-getalproeven.jpg", bestand: "rekenen/getalproeven.html"
  },

  {
    vak: "rekenen", onderwerp: "klassiek",
    titel: "Klassiek rekenen met breuken", soort: "Lab", schooltype: "beide", bouw: "beide",
    tekst: "Maak breuken gelijknamig, reken met het omgekeerde en probeer de regel van drieën.", zoektekst: "Maak breuken gelijknamig, reken met het omgekeerde en onderzoek kruisproducten. Probeer ook de regel van drieën bij een vaste stukprijs.",
    plaatje: "img/rekenen-klassieke-breuken.jpg", bestand: "rekenen/klassieke-breuken.html"
  },

  {
    vak: "rekenen", onderwerp: "klassiek",
    titel: "Worteltrekken op papier", soort: "Lab", schooltype: "beide", bouw: "beide",
    tekst: "Trek een wortel op ruitjespapier, cijfer voor cijfer, en controleer door te kwadrateren.", zoektekst: "Trek een wortel op ruitjespapier. Haal cijferparen bij, bepaal de wortel cijfer voor cijfer en controleer door terug te kwadrateren.",
    plaatje: "img/rekenen-worteltrekken.jpg", bestand: "rekenen/worteltrekken.html"
  },

  {
    vak: "rekenen", onderwerp: "rekenen",
    titel: "Bouw je rekenhuis", soort: "Spel", tekst: "Koop meubels met de munten die je bij het rekenen verdient en richt je eigen huis in.",
    schooltype: "beide", bouw: "beide",
    plaatje: "img/rekenhuis.jpg", bestand: "wiskunde/rekenhuis/index.html"
  },

  /* ================= Wiskunde ================= */
  {
    vak: "wiskunde", onderwerp: "vergelijkingen",
    titel: "Vergelijkingen oplossen",
    schooltype: "beide", bouw: "onderbouw",
    soort: "Leerpad",
    tekst: "Tien onderdelen, van grafieken tot de balansmethode.", zoektekst: "Tien onderdelen met uitleg, vrij proberen en oefenen. Kies vmbo kader/TL, TL of havo en oefen met grafieken, inklemmen, de balansmethode en formules.",
    plaatje: "img/vergelijkingen.jpg",
    bestand: "wiskunde/vergelijkingen/index.html",
    varianten: [
      { naam: "Leerpad",                  bestand: "wiskunde/vergelijkingen/index.html" },
      { naam: "Balansmethode", bestand: "wiskunde/vergelijkingen/balansmethode.html" }
    ]
  },
  {
    vak: "wiskunde", onderwerp: "hoeken",
    titel: "Geodriehoek",
    schooltype: "beide", bouw: "onderbouw",
    soort: "Lab",
    tekst: "Meet hoeken met de geodriehoek. Kies eerst of de hoek scherp of stomp is.",
    plaatje: "img/geodriehoek.jpg",
    bestand: "wiskunde/geodriehoek.html"
  },
  {
    vak: "wiskunde", onderwerp: "hoeken",
    titel: "Koershoekmeter",
    schooltype: "beide", bouw: "onderbouw",
    soort: "Lab",
    tekst: "Meet hoeken en koershoeken op een zeekaart en zet zelf een koers uit.",
    plaatje: "img/koershoekmeter.jpg",
    bestand: "wiskunde/koershoekmeter.html"
  },
  {
    vak: "wiskunde", onderwerp: "figuren",
    titel: "Vlakke figuren",
    schooltype: "vmbo", bouw: "onderbouw",
    soort: "Leerpad",
    tekst: "Namen van figuren, hoeken in driehoeken en vierhoeken, en driehoeken tekenen.", zoektekst: "Zes onderdelen en een herhaling: namen van figuren, hoeken in driehoeken en vierhoeken, driehoeken tekenen, parallellogram, ruit, vlieger en trapezium. Ook overstaande hoeken, gestrekte hoek, F-hoeken en Z-hoeken bij evenwijdige lijnen.",
    plaatje: "img/vlakke-figuren.jpg",
    bestand: "wiskunde/vlakke-figuren/index.html"
  },
  {
    vak: "wiskunde", onderwerp: "figuren",
    titel: "Meetkundig construeren",
    schooltype: "havo/vwo", bouw: "onderbouw",
    soort: "Lab",
    tekst: "Construeer met passer en geodriehoek: middelloodlijn, bissectrice en cirkels.", zoektekst: "Construeer zelf met passer, liniaal en geodriehoek: afstand van een punt tot een lijn, middelloodlijn, bissectrice, omgeschreven en ingeschreven cirkel, zwaartelijn en hoogtelijn.",
    plaatje: "img/construeren.jpg",
    bestand: "wiskunde/construeren/"
  },
  {
    vak: "wiskunde", onderwerp: "figuren",
    titel: "Symmetrie en verplaatsen",
    schooltype: "beide", bouw: "onderbouw", kwaliteitsstatus: "ontwikkeling",
    soort: "Lab",
    tekst: "Spiegel, verschuif en draai figuren. Zoek symmetrieassen en ontdek welke tegels de vloer vullen.", zoektekst: "Spiegel, verschuif en draai figuren op een rooster. Zoek symmetrieassen en de kleinste draaihoek. Spiegelas, schuine spiegelas, lijnsymmetrie, draaisymmetrie, puntsymmetrie, schuifsymmetrie, spiegelen in een punt, rotatie, translatie, transformaties, congruent, patronen, vlakvulling, tegels, beeld en origineel.",
    plaatje: "img/symmetrie-en-verplaatsen.jpg",
    bestand: "wiskunde/symmetrie-en-verplaatsen.html"
  },
  {
    vak: "wiskunde", onderwerp: "figuren",
    titel: "Cirkels en bewijzen",
    schooltype: "vwo", bouw: "bovenbouw", kwaliteitsstatus: "ontwikkeling",
    soort: "Lab",
    tekst: "Ontdek de vaste hoeken in een cirkel en bouw zelf een bewijs op.", zoektekst: "Reken met de middelpuntshoek, de omtrekshoek, de stelling van Thales, de koordenvierhoek en raaklijnen. Beslis of driehoeken congruent zijn met ZZZ, ZHZ, HZH, ZHH of ZZR en zet de stappen van een bewijs in de goede volgorde. Extra: Ceva, Menelaos en de negenpuntscirkel.",
    plaatje: "img/cirkels-bewijzen.jpg",
    bestand: "wiskunde/cirkels-bewijzen.html"
  },
  {
    vak: "wiskunde", onderwerp: "oppervlakte",
    titel: "Oppervlakte",
    schooltype: "beide", bouw: "onderbouw",
    soort: "Lab",
    tekst: "Bereken de oppervlakte van vlakke figuren en reken aan prisma, piramide, kegel en bol.", zoektekst: "Bereken de oppervlakte van vlakke figuren, van rechthoek en driehoek tot trapezium, ruit, vlieger en cirkel. Bereken ook de cirkelboog en cirkelsector. Reken aan prisma, piramide, cilinder, kegel en bol.",
    plaatje: "img/oppervlaktelab.jpg",
    bestand: "wiskunde/oppervlaktelab.html"
  },
  {
    vak: "wiskunde", onderwerp: "vergelijkingen",
    titel: "Kwadratische vergelijkingen",
    schooltype: "havo/vwo", bouw: "onderbouw",
    soort: "Lab",
    tekst: "Los kwadratische vergelijkingen op met ontbinden, kwadraat afsplitsen en de abc-formule.", zoektekst: "Los kwadratische vergelijkingen op met ontbinden, kwadraat afsplitsen en de abc-formule. Kies zelf de handigste methode en bekijk de nulpunten in de grafiek.",
    plaatje: "img/kwadratische-vergelijkingen.jpg",
    bestand: "wiskunde/kwadratische-vergelijkingen/index.html"
  },
  {
    vak: "wiskunde", onderwerp: "functies",
    titel: "Parabolen",
    schooltype: "beide", bouw: "beide",
    soort: "Lab",
    tekst: "Bereken functiewaarden en de top, lees nulpunten af en schets de grafiek van een parabool.", zoektekst: "Werk met kwadratische functies: bereken functiewaarden en de top, lees nulpunten af en schets de grafiek. Stel zelf formules van parabolen op.",
    plaatje: "img/parabolenlab.jpg",
    bestand: "wiskunde/parabolenlab.html"
  },
  {
    vak: "wiskunde", onderwerp: "functies",
    titel: "Periodieke functies en machten",
    schooltype: "beide", bouw: "beide",
    soort: "Lab",
    tekst: "Lees periode, evenwichtsstand en amplitude af en werk met machtsfuncties.", zoektekst: "Lees periode, evenwichtsstand en amplitude af, herken machtsfuncties met hun top of symmetriepunt en los vergelijkingen als x⁴ = 81 op. Ook het wortelverband en de wortelvergelijking.",
    plaatje: "img/verbandenlab.jpg",
    bestand: "wiskunde/verbandenlab.html"
  },
  {
    vak: "wiskunde", onderwerp: "complex",
    titel: "Imaginaire getallen",
    schooltype: "beide", hogeronderwijs: true, bouw: "geen", kwaliteitsstatus: "ontwikkeling",
    soort: "Lab",
    tekst: "Ontdek waarom i × i = −1: vermenigvuldigen is rekken en draaien, en i is een kwartslag.", zoektekst: "Ontdek waarom i × i = −1. Vermenigvuldigen is rekken en draaien: keer −1 is een halve slag, keer i een kwartslag. Machten van i, punten a + bi in het complexe vlak, keer i en keer 1 + i.",
    plaatje: "img/imaginaire-getallen.jpg",
    bestand: "wiskunde/imaginaire-getallen.html"
  },
  {
    vak: "wiskunde", onderwerp: "complex",
    titel: "Rekenen met complexe getallen",
    schooltype: "vwo", hogeronderwijs: true, bouw: "bovenbouw", kwaliteitsstatus: "ontwikkeling",
    soort: "Lab",
    tekst: "Optellen, vermenigvuldigen en delen met a + bi. Bereken de modulus en het argument.", zoektekst: "Tel complexe getallen op, vermenigvuldig en deel ze. Bereken de geconjugeerde, de modulus en het argument. Zie in het complexe vlak dat vermenigvuldigen de moduli vermenigvuldigt en de argumenten optelt.",
    plaatje: "img/complexe-getallen.jpg",
    bestand: "wiskunde/complexe-getallen.html"
  },
  {
    vak: "wiskunde", onderwerp: "complex",
    titel: "Poolvorm en Euler",
    schooltype: "hoger", bouw: "geen", kwaliteitsstatus: "ontwikkeling",
    soort: "Lab",
    tekst: "Schrijf z als r · e^(iφ). Machten met De Moivre en de n wortels van zⁿ = w.", zoektekst: "Schrijf complexe getallen in poolvorm r · e^(iφ). De formule van Euler en e^(iπ) = −1, vermenigvuldigen en delen in poolvorm, machten met De Moivre en n-de-machtswortels als regelmatige veelhoek.",
    plaatje: "img/poolvorm-euler.jpg",
    bestand: "wiskunde/poolvorm-euler.html"
  },
  {
    vak: "wiskunde", onderwerp: "complex",
    titel: "Vergelijkingen met complexe oplossingen",
    schooltype: "vwo", hogeronderwijs: true, bouw: "bovenbouw", kwaliteitsstatus: "ontwikkeling",
    soort: "Lab",
    tekst: "Los z² + bz + c = 0 op als D negatief is, en zie de oplossingen boven en onder de top.", zoektekst: "Los kwadratische vergelijkingen op met een negatieve discriminant: z² = −k, de abc-formule en kwadraat afsplitsen met complexe uitkomsten. Geconjugeerde paren, een vergelijking opstellen en de koppeling met de top van de parabool.",
    plaatje: "img/complexe-vergelijkingen.jpg",
    bestand: "wiskunde/complexe-vergelijkingen.html"
  },
  {
    vak: "wiskunde", onderwerp: "driehoeken",
    titel: "Gelijkvormigheid",
    schooltype: "beide", bouw: "beide",
    soort: "Lab",
    tekst: "Reken met de vergrotingsfactor en bereken zijden in zandloper- en snavelfiguren.", zoektekst: "Reken met de vergrotingsfactor en de verhoudingstabel, herken F- en Z-hoeken en bereken zijden in zandloper- en snavelfiguren.",
    plaatje: "img/gelijkvormigheidslab.jpg",
    bestand: "wiskunde/gelijkvormigheidslab.html"
  },
  {
    vak: "wiskunde", onderwerp: "functies",
    titel: "Lijnen en stelsels",
    schooltype: "beide", bouw: "beide",
    soort: "Lab",
    tekst: "Stel de formule van een lijn op, bereken snijpunten en los stelsels van vergelijkingen op.", zoektekst: "Werk met lineaire functies: stel de formule van een lijn op, bereken snijpunten, zet px + qy = r om en los stelsels van twee vergelijkingen op.",
    plaatje: "img/lijnenlab.jpg",
    bestand: "wiskunde/lijnenlab.html"
  },
  {
    vak: "wiskunde", onderwerp: "functies",
    titel: "Groei",
    schooltype: "beide", bouw: "beide",
    soort: "Lab",
    tekst: "Werk met groeifactoren en procenten en herken lineaire en exponentiële groei.", zoektekst: "Werk met groeifactoren en procenten, stel formules voor exponentiële groei op en herken lineaire en exponentiële groei in een tabel.",
    plaatje: "img/groeilab.jpg",
    bestand: "wiskunde/groeilab.html"
  },
  {
    vak: "wiskunde", onderwerp: "functies",
    titel: "Differentiëren",
    schooltype: "havo/vwo", bouw: "bovenbouw", hogeronderwijs: true, kwaliteitsstatus: "ontwikkeling",
    soort: "Lab",
    tekst: "Maak van een snijlijn een raaklijn. Oefen de rekenregels en vind toppen met de afgeleide.", zoektekst: "Bepaal de helling van een grafiek met de afgeleide. Differentiëren, afgeleide, differentiequotiënt, differentiaalquotiënt, limiet, gemiddelde helling, snijlijn, raaklijn, hellinggrafiek, machtsregel, somregel, productregel, quotiëntregel, kettingregel, sin, cos, e-macht, ln, toppen, maximum, minimum, buigpunt, tweede afgeleide, optimaliseren, extremen, Newton-Raphson, parameterkromme, impliciet differentiëren, logaritmisch differentiëren, wiskunde B, analyse, calculus.",
    plaatje: "img/differentieren.jpg",
    bestand: "wiskunde/differentieren.html"
  },
  {
    vak: "wiskunde", onderwerp: "functies",
    titel: "Functies en transformaties",
    schooltype: "havo/vwo", bouw: "bovenbouw", kwaliteitsstatus: "ontwikkeling",
    soort: "Lab",
    tekst: "Verschuif, rek en spiegel grafieken. Vind domein, bereik en asymptoten.", zoektekst: "Verschuif, rek en spiegel grafieken met a, b, c en d. Bepaal domein en bereik, vind asymptoten en reken met samengestelde functies. Voor vwo ook absolute waarde, inverse functie, scheve asymptoot, perforatie, staartdeling, polynomen delen, reststelling en factorstelling. Transformaties, translatie, vermenigvuldigen ten opzichte van de x-as en de y-as, gebroken functie, wortelfunctie, modulus, intervalnotatie, veelterm.",
    plaatje: "img/functies-en-transformaties.jpg",
    bestand: "wiskunde/functies-en-transformaties.html"
  },
  {
    vak: "wiskunde", onderwerp: "functies",
    titel: "Goniometrische functies",
    schooltype: "havo/vwo", bouw: "bovenbouw", kwaliteitsstatus: "ontwikkeling",
    soort: "Lab",
    tekst: "Reken met radialen, sleep over de eenheidscirkel en lees en maak sinusgrafieken.", zoektekst: "goniometrische functies radialen graden booglengte eenheidscirkel sinus cosinus tangens exacte waarden evenwichtsstand amplitude periode beginpunt sinusgrafiek sinusoïde formule opstellen goniometrische vergelijkingen somformules verdubbelingsformules trillingen optellen fasehoek havo vwo wiskunde B",
    plaatje: "img/goniometrische-functies.jpg",
    bestand: "wiskunde/goniometrische-functies.html"
  },
  {
    vak: "wiskunde", onderwerp: "functies",
    titel: "Logaritmen en het getal e",
    schooltype: "havo/vwo", bouw: "bovenbouw", kwaliteitsstatus: "ontwikkeling",
    soort: "Lab",
    tekst: "Zoek de exponent met een logaritme. Los vergelijkingen op en ontdek de log-schaal en het getal e.", zoektekst: "Leer wat een logaritme is en los exponentiële vergelijkingen op. Logaritme, log, grondtal, exponent, rekenregels voor logaritmen, logaritmische vergelijking, exponentiële vergelijking, inverse functie, spiegelbeeld in y = x, asymptoot, verdubbelingstijd, halveringstijd, logaritmische schaal, pH, decibel, getal e, natuurlijke logaritme, ln, enkellogaritmisch en dubbellogaritmisch papier, machtsverband.",
    plaatje: "img/logaritmen.jpg",
    bestand: "wiskunde/logaritmen.html"
  },
  {
    vak: "wiskunde", onderwerp: "functies",
    titel: "Integreren",
    schooltype: "vwo", bouw: "bovenbouw", hogeronderwijs: true, kwaliteitsstatus: "ontwikkeling",
    soort: "Lab",
    tekst: "Zoek een primitieve en bereken oppervlakten, inhouden en gemiddelden met een integraal.", zoektekst: "Primitiveren en integreren: bepaalde integraal, oppervlakte onder en tussen grafieken, omwentelingslichaam, gemiddelde waarde, effectieve waarde, trapeziumregel, Simpson, zwaartepunt, partieel integreren, breuksplitsen en traagheidsmoment.",
    plaatje: "img/integreren.jpg",
    bestand: "wiskunde/integreren.html"
  },
  {
    vak: "wiskunde", onderwerp: "functies",
    titel: "Rijen en sommen",
    schooltype: "havo/vwo", bouw: "bovenbouw", kwaliteitsstatus: "ontwikkeling",
    soort: "Lab",
    tekst: "Reken met rekenkundige en meetkundige rijen en tel een hele rij in één keer op.", zoektekst: "Rijen en sommen: rekenkundige rij, meetkundige rij, recursieformule, directe formule, term, somformule, reeks. Voor vwo ook het somteken sigma, somregels, oneindige meetkundige reeks, evenwicht en webgrafiek.",
    plaatje: "img/rijen.jpg",
    bestand: "wiskunde/rijen.html"
  },
  {
    vak: "wiskunde", onderwerp: "vergelijkingen",
    titel: "Ongelijkheden",
    schooltype: "beide", bouw: "beide",
    soort: "Lab",
    tekst: "Los lineaire en kwadratische ongelijkheden op en gebruik de intervalnotatie.", zoektekst: "Los lineaire en kwadratische ongelijkheden op, gebruik de intervalnotatie en lees oplossingen af bij grafieken.",
    plaatje: "img/ongelijkhedenlab.jpg",
    bestand: "wiskunde/ongelijkhedenlab.html"
  },
  {
    vak: "wiskunde", onderwerp: "vergelijkingen",
    titel: "Herleiden",
    schooltype: "beide", bouw: "beide",
    soort: "Lab",
    tekst: "Werk haakjes weg, gebruik merkwaardige producten en vereenvoudig breuken en wortels.", zoektekst: "Werk haakjes weg, gebruik de merkwaardige producten, vereenvoudig breuken met letters en wortels en los gebroken vergelijkingen en wortelvergelijkingen op.",
    plaatje: "img/herleidlab.jpg",
    bestand: "wiskunde/herleidlab.html"
  },
  {
    vak: "wiskunde", onderwerp: "vergelijkingen",
    titel: "Rekenen met letters",
    schooltype: "havo/vwo", bouw: "onderbouw",
    soort: "Lab",
    tekst: "Neem termen samen, werk haakjes weg en reken met machten en breuken met letters.", zoektekst: "Neem gelijksoortige termen samen, vermenigvuldig termen, werk haakjes weg en reken met machten, breuken met letters en de wetenschappelijke notatie. Ook machten delen, exponent 0, negatieve exponenten en een letter vrijmaken in een formule.",
    plaatje: "img/letterslab.jpg",
    bestand: "wiskunde/letterslab.html"
  },
  {
    vak: "wiskunde", onderwerp: "driehoeken",
    titel: "Sinus, cosinus, tangens",
    schooltype: "beide", bouw: "beide",
    soort: "Lab",
    tekst: "Benoem de zijden bij een hoek en bereken zijden en hoeken met tangens, sinus en cosinus.", zoektekst: "Benoem de zijden bij een hoek, reken met hellingen en bereken zijden en hoeken met tangens, sinus en cosinus.",
    plaatje: "img/goniometrielab.jpg",
    bestand: "wiskunde/goniometrielab.html"
  },
  {
    vak: "wiskunde", onderwerp: "ruimte",
    titel: "Ruimtefiguren",
    schooltype: "beide", bouw: "beide",
    soort: "Lab",
    tekst: "Herken ruimtefiguren, controleer uitslagen en kies het juiste aanzicht.", zoektekst: "Teken een balk, kubus en piramide op roosterpapier. Herken uitslagen van kubus, balk, prisma, piramide, cilinder en kegel, en kies het juiste aanzicht. Bereken doorsneden op ware grootte, diagonaalvlakken en inhoud. Werk met perspectief, coördinaten in de ruimte, hoogtelijnen en het profiel van een landschap.",
    plaatje: "img/ruimtelab.jpg",
    bestand: "wiskunde/ruimtelab.html"
  },
  {
    vak: "wiskunde", onderwerp: "eenheden",
    titel: "Afronden en omrekenen",
    schooltype: "beide", bouw: "beide",
    soort: "Lab",
    tekst: "Rond af, gebruik de wetenschappelijke notatie en reken eenheden om met de trap.", zoektekst: "Rond af, werk met grote getallen en de wetenschappelijke notatie, en reken eenheden om met de trap. Ook tijd, snelheid en vuistregels. Reken met digitale opslag: kB, MB, GB, TB, MiB, bit, byte, Mbit/s en downloadsnelheid.",
    plaatje: "img/eenhedenlab.jpg",
    bestand: "wiskunde/eenhedenlab.html"
  },
  {
    vak: "wiskunde", onderwerp: "driehoeken",
    titel: "Stelling van Pythagoras",
    schooltype: "beide", bouw: "onderbouw",
    soort: "Lab",
    tekst: "Bereken zijden met de stelling van Pythagoras, ook in het assenstelsel en in de ruimte.", zoektekst: "Herken de schuine zijde en bereken zijden met de stelling van Pythagoras. Controleer of een driehoek rechthoekig is en reken in het assenstelsel en in de ruimte.",
    plaatje: "img/pythagoraslab.jpg",
    bestand: "wiskunde/pythagoraslab.html"
  },
  {
    vak: "wiskunde", onderwerp: "driehoeken",
    titel: "Sinusregel en cosinusregel",
    schooltype: "havo/vwo", bouw: "bovenbouw", kwaliteitsstatus: "ontwikkeling",
    soort: "Lab",
    tekst: "Bereken zijden, hoeken en oppervlakte in elke driehoek. Ook met hoogtes en koersen.", zoektekst: "Reken in driehoeken zonder rechte hoek met de sinusregel en de cosinusregel. Beslis of er nul, één of twee driehoeken passen, bereken de oppervlakte met de sinus en los opgaven op over de hoogte van een toren, de breedte van een rivier en de koers van een boot.",
    plaatje: "img/sinusregel-cosinusregel.jpg",
    bestand: "wiskunde/sinusregel-cosinusregel.html"
  },
  {
    vak: "wiskunde", onderwerp: "driehoeken",
    titel: "Vectoren en coördinaten",
    schooltype: "vwo", bouw: "bovenbouw", kwaliteitsstatus: "ontwikkeling",
    soort: "Lab",
    tekst: "Tel pijlen op, ontbind ze en reken met lijnen, cirkels en hoeken.", zoektekst: "Reken met vectoren en kentallen: optellen, aftrekken, lengte, richting en ontbinden. Gebruik het inproduct voor een hoek, stel een vergelijking op van een lijn, cirkel of raaklijn, bereken een afstand en reken om naar poolcoördinaten.",
    plaatje: "img/vectoren.jpg",
    bestand: "wiskunde/vectoren.html"
  },
  {
    vak: "wiskunde", onderwerp: "procenten",
    titel: "Procenten",
    schooltype: "havo/vwo", bouw: "onderbouw",
    soort: "Lab",
    tekst: "Reken met procentuele veranderingen en vermenigvuldigingsfactoren, en reken terug.", zoektekst: "Reken met procentuele veranderingen en vermenigvuldigingsfactoren. Reken terug naar de oude waarde, schat waarden in een tabel en doorzie misleidende diagrammen.",
    plaatje: "img/procentenlab.jpg",
    bestand: "wiskunde/procentenlab/index.html"
  },
  {
    vak: "wiskunde", onderwerp: "procenten",
    titel: "Statistiek",
    schooltype: "beide", bouw: "onderbouw",
    soort: "Lab",
    tekst: "Lees diagrammen af en teken ze zelf. Bereken het gemiddelde, de mediaan en de modus.", zoektekst: "Lees diagrammen af en teken ze zelf: staafdiagram, histogram, lijndiagram en cirkeldiagram. Bereken het gemiddelde, de mediaan en de modus. Maak zelf een steelbladdiagram.",
    plaatje: "img/statistieklab.jpg",
    bestand: "wiskunde/statistieklab.html"
  },
  {
    vak: "wiskunde", onderwerp: "procenten",
    titel: "Kans", schooltype: "beide", bouw: "beide",
    soort: "Lab",
    tekst: "Gooi munten en dobbelstenen en vergelijk de gemeten frequentie met de theoretische kans.", zoektekst: "Experimenteer met kop of munt, dobbelstenen en een Galtonbord. Vergelijk gemeten frequenties met theoretische kansen. Oefen ook tellen met rooster, boomdiagram en telregels. Voor vmbo-TL klas 2–4 en havo/vwo onderbouw.",
    plaatje: "img/kanslab.jpg",
    bestand: "wiskunde/kanslab/index.html"
  },
  {
    vak: "wiskunde", onderwerp: "procenten",
    titel: "Tellen en kansregels",
    schooltype: "havo/vwo", bouw: "bovenbouw", hogeronderwijs: true, kwaliteitsstatus: "ontwikkeling",
    soort: "Lab",
    tekst: "Tel met combinaties en Pascal, en reken met Venndiagrammen en voorwaardelijke kansen.", zoektekst: "Permutaties, combinaties, faculteit, nCr, driehoek van Pascal, binomium van Newton, routes in een rooster, Venndiagram, somregel, voorwaardelijke kans, onafhankelijk, regel van Bayes en voortbrengende functies.",
    plaatje: "img/tellen-en-kansregels.jpg",
    bestand: "wiskunde/tellen-en-kansregels.html"
  },
  {
    vak: "wiskunde", onderwerp: "procenten",
    titel: "Kansverdelingen",
    schooltype: "havo/vwo", bouw: "bovenbouw", kwaliteitsstatus: "ontwikkeling",
    soort: "Lab",
    tekst: "Reken met verwachtingswaarde, standaardafwijking, en de binomiale en normale verdeling.", zoektekst: "Kansverdeling, toevalsvariabele, verwachtingswaarde, variantie, sigma, binompdf, binomcdf, klokvorm, vuistregels, normalcdf, invNorm, z-waarde, wortel-n-wet, continuïteitscorrectie, Poisson, geometrische en exponentiële verdeling.",
    plaatje: "img/kansverdelingen.jpg",
    bestand: "wiskunde/kansverdelingen.html"
  },
  {
    vak: "wiskunde", onderwerp: "procenten",
    titel: "Steekproef en toetsen",
    schooltype: "havo/vwo", bouw: "bovenbouw", kwaliteitsstatus: "ontwikkeling",
    soort: "Lab",
    tekst: "Zeg iets over een grote groep met een steekproef. Toets een vermoeden en onderzoek een verband.", zoektekst: "Statistiek, betrouwbaarheidsinterval, aselect, phi, effectgrootte, spreidingsdiagram, correlatie, regressielijn, residu, nulhypothese, overschrijdingskans, p-waarde, significantie, t-toets, chi-kwadraat, onderscheidend vermogen, kleinste kwadraten.",
    plaatje: "img/steekproef-en-toetsen.jpg",
    bestand: "wiskunde/steekproef-en-toetsen.html"
  },
  {
    vak: "rekenen", onderwerp: "rekenen",
    titel: "Rekenmachine fx-82NL+",
    schooltype: "geen", bouw: "geen",
    soort: "Hulpmiddel",
    tekst: "Vind uitleg over je Casio fx-82NL+ en oefen met dertig veelgebruikte handelingen.", zoektekst: "Vind uitleg over je Casio fx-82NL+. Bekijk de knopstappen en oefen met dertig veelgebruikte handelingen.",
    plaatje: "img/rekenmachine.jpg",
    bestand: "wiskunde/rekenmachine.html"
  },
  {
    vak: "wiskunde", onderwerp: "verdieping",
    titel: "Matrices en determinanten",
    schooltype: "vwo", bouw: "bovenbouw", hogeronderwijs: true, kwaliteitsstatus: "ontwikkeling",
    soort: "Lab",
    tekst: "Reken met blokken getallen, vervorm het vlak en los stelsels op.", zoektekst: "Matrices optellen en vermenigvuldigen, de determinant, de inverse, een stelsel met twee of drie onbekenden oplossen, de regel van Cramer en vegen. Zie wat een matrix met het vlak doet: draaien, spiegelen en vergroten.",
    plaatje: "img/matrices.jpg",
    bestand: "wiskunde/matrices.html"
  },
  {
    vak: "wiskunde", onderwerp: "verdieping",
    titel: "Kegelsneden",
    schooltype: "vwo", bouw: "bovenbouw", hogeronderwijs: true, kwaliteitsstatus: "ontwikkeling",
    soort: "Lab",
    tekst: "Snij een kegel door en reken met de parabool, ellips en hyperbool.", zoektekst: "Herken kegelsneden aan de vergelijking. Bereken brandpunt, richtlijn, halve assen, asymptoten en excentriciteit. Werk met verschoven krommen, een parametervoorstelling, een raaklijn en snijpunten met een lijn.",
    plaatje: "img/kegelsneden.jpg",
    bestand: "wiskunde/kegelsneden.html"
  },
  {
    vak: "wiskunde", onderwerp: "verdieping",
    titel: "Rente en beleggen",
    schooltype: "havo/vwo", bouw: "bovenbouw", kwaliteitsstatus: "ontwikkeling",
    soort: "Lab",
    tekst: "Reken met rente op rente, afschrijving, vaste inleg en een eenvoudig model voor opties.", zoektekst: "Financiële wiskunde, winst en verlies, enkelvoudige rente, samengestelde rente, groeifactor, effectieve rente, contante waarde, meetkundige reeks, sparen, lenen, rendement, calloptie, putoptie, binomiaal model.",
    plaatje: "img/rente-en-beleggen.jpg",
    bestand: "wiskunde/rente-en-beleggen.html"
  },
  {
    vak: "wiskunde", onderwerp: "verdieping",
    titel: "Limieten en reeksen",
    schooltype: "vwo", bouw: "bovenbouw", hogeronderwijs: true, kwaliteitsstatus: "ontwikkeling",
    soort: "Lab",
    tekst: "Kijk waar een functie of een oneindige som naartoe gaat en reken dat uit.", zoektekst: "Limieten en reeksen: limiet, continuïteit, 0/0 herleiden, limiet naar oneindig, asymptoten, standaardlimieten. Voor hbo en wo ook de regel van l'Hôpital, convergentie, harmonische reeks, verhoudingstest, machtreeks, convergentiestraal, Maclaurin en Taylor.",
    plaatje: "img/limieten.jpg",
    bestand: "wiskunde/limieten.html"
  },
  {
    vak: "wiskunde", onderwerp: "verdieping",
    titel: "Differentiaalvergelijkingen",
    schooltype: "vwo", bouw: "bovenbouw", hogeronderwijs: true, kwaliteitsstatus: "ontwikkeling",
    soort: "Lab",
    tekst: "Volg de streepjes van een richtingsveld en vind de functie die erbij hoort.", zoektekst: "Differentiaalvergelijkingen: richtingsveld, lijnelementenveld, beginwaarde, evenwicht, exponentiële groei, afkoelen, methode van Euler. Voor hbo en wo ook scheiden van variabelen, logistische groei, lineaire vergelijking, integrerende factor, mengvat en tweede orde.",
    plaatje: "img/differentiaalvergelijkingen.jpg",
    bestand: "wiskunde/differentiaalvergelijkingen.html"
  },
  {
    vak: "wiskunde", onderwerp: "verdieping",
    titel: "Getaltheorie",
    schooltype: "vwo", bouw: "bovenbouw", hogeronderwijs: true, kwaliteitsstatus: "ontwikkeling",
    soort: "Lab",
    tekst: "Reken met resten op een klok. Van binair en ggd tot de Chinese reststelling en Euler.", zoektekst: "getaltheorie modulo modulorekenen klokrekenen rest congruentie binair hexadecimaal talstelsel grondtal Euclides ggd kgv diophantische vergelijking inverse Chinese reststelling Fermat Euler phi RSA ISBN IBAN cryptografie",
    plaatje: "img/getaltheorie.jpg",
    bestand: "wiskunde/getaltheorie.html"
  },
  {
    vak: "wiskunde", onderwerp: "verdieping",
    titel: "Grafen en netwerken",
    schooltype: "vwo", bouw: "bovenbouw", hogeronderwijs: true, kwaliteitsstatus: "ontwikkeling",
    soort: "Lab",
    tekst: "Loop over bruggen, zoek de kortste route en teken je eigen netwerk van punten en lijnen.", zoektekst: "grafen grafentheorie netwerk knoop tak graad Euler Eulerwandeling Eulerkring Koningsbergen bruggen Hamilton handelsreiziger kortste route Dijkstra boom minimale opspannende boom Kruskal Prim vlakke graaf K5 K3,3 kleuren vierkleurenstelling rooster buurmatrix",
    plaatje: "img/grafen-netwerken.jpg",
    bestand: "wiskunde/grafen-netwerken.html"
  },
  {
    vak: "wiskunde", onderwerp: "verdieping",
    titel: "Groepen en permutaties",
    schooltype: "vwo", bouw: "bovenbouw", hogeronderwijs: true, kwaliteitsstatus: "ontwikkeling",
    soort: "Lab",
    tekst: "Draai en spiegel een figuur, volg kringen en ontdek de groepen die erachter zitten.", zoektekst: "groepentheorie groep groepen permutatie permutaties symmetrie symmetrieën draaiing spiegeling diëdergroep D3 D4 samenstellen inverse faculteit kringnotatie cykelnotatie cykel orde kgv even oneven verwisseling transpositie teken groepsaxioma's gesloten associatief neutraal element groepstabel Cayley abels commutatief ondergroep voortbrenger cyclische groep Zn viergroep van Klein S3 A4 nevenklasse stelling van Lagrange",
    plaatje: "img/groepen-permutaties.jpg",
    bestand: "wiskunde/groepen-permutaties.html"
  },
  {
    vak: "wiskunde", onderwerp: "verdieping",
    titel: "Logica, verzamelingen en bewijzen",
    schooltype: "vwo", bouw: "bovenbouw", hogeronderwijs: true, kwaliteitsstatus: "ontwikkeling",
    soort: "Lab",
    tekst: "Werk met waarheidstabellen en Venndiagrammen, en bouw zelf bewijzen, regel voor regel.", zoektekst: "logica waarheidstabel propositie bewering niet en of als-dan dan en slechts dan als implicatie omkering contrapositie ontkenning De Morgan kwantor voor alle er bestaat verzameling doorsnede vereniging verschil complement Venndiagram machtsverzameling deelverzameling direct bewijs tegenvoorbeeld even oneven deelbaarheid ongerijmde tegenspraak wortel 2 irrationaal priemgetallen Euclides duiventilprincipe volledige inductie basisstap inductiestap somformule oneindig aftelbaar overaftelbaar Hilberts hotel Cantor diagonaalbewijs",
    plaatje: "img/logica-bewijzen.jpg",
    bestand: "wiskunde/logica-bewijzen.html"
  },
  {
    vak: "wiskunde", onderwerp: "verdieping",
    titel: "Optimaliseren met voorwaarden",
    schooltype: "vwo", bouw: "bovenbouw", hogeronderwijs: true, kwaliteitsstatus: "ontwikkeling",
    soort: "Lab",
    tekst: "Zoek het beste plan binnen de grenzen, met een gebied, een schuivende lijn en de discriminant.", zoektekst: "optimaliseren met voorwaarden, lineair programmeren, toegestaan gebied, hoekpunten, doelfunctie, isolijn, niveaulijn, maximum, minimum, ongelijkheden, rekenkundig en meetkundig gemiddelde, Cauchy-Schwarz, driehoeksongelijkheid, discriminant, parameter, bereik, derdegraadsvergelijking, x³ + px + q, Lagrange",
    plaatje: "img/optimaliseren-voorwaarden.jpg",
    bestand: "wiskunde/optimaliseren-voorwaarden.html"
  },

  /* ================= Natuurkunde ================= */
  {
    vak: "natuurkunde", onderwerp: "basis",
    titel: "Water",
    schooltype: "vmbo", bouw: "onderbouw",
    soort: "Lab",
    tekst: "IJs, water en waterdamp: fasen, faseovergangen, smeltpunt en kookpunt.", zoektekst: "IJs, water en waterdamp: fasen, neerslag, de thermometer, zelf een schaal maken, faseovergangen, koken en smelt- en kookpunt. Met een bekerglas op de brander en een temperatuur-tijddiagram.",
    plaatje: "img/waterlab.jpg",
    bestand: "natuurkunde/waterlab/index.html"
  },
  {
    vak: "natuurkunde", onderwerp: "basis",
    titel: "Leerlijnen",
    schooltype: "beide", bouw: "bovenbouw",
    soort: "Hulpmiddel", kwaliteitsstatus: "ontwikkeling",
    tekst: "Zie per onderwerp met welk lab je begint en wat daarna komt. Vink af wat je hebt gedaan.", zoektekst: "Leerlijn, leerroute, volgorde en planning voor NaSk 1 op vmbo basis, kader en gl/tl en voor natuurkunde op havo en vwo, met wat bij het centraal examen en het schoolexamen hoort.",
    plaatje: "img/leerlijnen.jpg",
    bestand: "natuurkunde/leerlijnen/index.html"
  },
  {
    vak: "natuurkunde", onderwerp: "basis",
    titel: "Starten met NaSk",
    schooltype: "vmbo", bouw: "onderbouw",
    soort: "Lab",
    tekst: "Wat is NaSk? Ontdek de vakken, kies materialen en zie wanneer er een nieuwe stof ontstaat.", zoektekst: "Begin hier met NaSk. Ontdek wat natuurkunde, scheikunde en biologie onderzoeken, leer het verschil tussen voorwerp, stof en materiaal en zie het verschil tussen een natuurkundige en een scheikundige verandering: smelten, verdampen, oplossen, verbranden en roesten. Met de route naar veilig werken, meten, onderzoeken en een oefentoets.",
    plaatje: "img/nask-startlab.jpg",
    bestand: "natuurkunde/nask-startlab/index.html"
  },
  {
    vak: "natuurkunde", onderwerp: "basis",
    titel: "Veilig werken en practicummateriaal",
    schooltype: "beide", bouw: "onderbouw",
    soort: "Lab",
    tekst: "Zoek de gevaren in het lokaal, leer de namen van glaswerk en stel de gasbrander in.", zoektekst: "Zoek de gevaren in het practicumlokaal, leer de veiligheidsmiddelen en de namen van glaswerk: maatcilinder, bekerglas, erlenmeyer, kookkolf, reageerbuis, statief en driepoot. Bouw opstellingen en stel de gasbrander in: gele pauzevlam, blauwe vlam en ruisende vlam.",
    plaatje: "img/veilig-werken.jpg",
    bestand: "natuurkunde/veilig-werken/index.html"
  },
  {
    vak: "natuurkunde", onderwerp: "basis",
    titel: "Meetinstrumenten aflezen",
    schooltype: "beide", bouw: "onderbouw",
    soort: "Lab",
    tekst: "Kies het juiste instrument, reken uit wat één streepje is en lees precies af.", zoektekst: "Kies het juiste meetinstrument, leer grootheid, meetwaarde en eenheid, reken uit hoeveel één streepje is en lees liniaal, maatcilinder, thermometer, stopwatch en weegschaal precies af. Met ooghoogte, holle waterspiegel, nulpunt, analoog en digitaal.",
    plaatje: "img/meetinstrumenten.jpg",
    bestand: "natuurkunde/meetinstrumenten/index.html"
  },
  {
    vak: "natuurkunde", onderwerp: "basis",
    titel: "Onderzoeken", schooltype: "beide", bouw: "onderbouw",
    soort: "Lab",
    tekst: "Doe zelf onderzoek: van vraag tot conclusie. Of ontwerp een beker, test hem en maak hem beter.", zoektekst: "Doe zelf onderzoek: waarnemen, een onderzoeksvraag maken, voorspellen, eerlijk meten, tabel, gemiddelde, uitschieter, grafiek en conclusie. Met een stuiterbal, slinger, suiker oplossen, heliumballon met rijstkorrels en ballonproeven: ballon in een fles, spiekbriefje, twee ballonnen, doorprikken en statische elektriciteit. Met verslaghulp. Ook ontwerpen: eisen, randvoorwaarden, prototype, testen en verbeteren van een theebeker.",
    plaatje: "img/onderzoeken.jpg",
    bestand: "natuurkunde/onderzoeken/index.html"
  },
  {
    vak: "natuurkunde", onderwerp: "basis",
    titel: "Dichtheid", schooltype: "beide", bouw: "onderbouw",
    soort: "Lab",
    tekst: "Groot of zwaar? Vergelijk blokken, reken uit wat één kubusje weegt en bouw een laagjestoren.", zoektekst: "Ontdek wat dichtheid is, vanaf groep 7 en 8 tot klas 1. Vergelijk blokken op een weegschaal, kijk naar de deeltjes, reken uit hoeveel gram één kubusje weegt, laat blokken drijven of zinken en bouw een laagjestoren van honing, siroop, water en olie. In klas 1 reken je met ρ = m : V.",
    plaatje: "img/dichtheid.jpg",
    bestand: "natuurkunde/dichtheid/index.html"
  },
  {
    vak: "natuurkunde", onderwerp: "basis",
    titel: "Rekenen met formules",
    schooltype: "beide", bouw: "bovenbouw",
    soort: "Lab",
    tekst: "Oefen de vijf stappen: gegeven, gevraagd, formule, berekening en antwoord.", zoektekst: "Oefen de vijf stappen: gegeven, gevraagd, formule, berekening en antwoord. Van snelheid en kracht tot schakelingen, warmte, lenzen en golven, met de Binas van jouw niveau.",
    plaatje: "img/rekenen-met-formules.jpg",
    bestand: "natuurkunde/rekenen-met-formules/"
  },
  {
    vak: "natuurkunde", onderwerp: "basis",
    titel: "Oefenen in Binas",
    schooltype: "beide", bouw: "bovenbouw",
    soort: "Lab",
    tekst: "Zoek snel de goede tabel in je eigen Binas. Oefen met eenheden, constanten en formules.", zoektekst: "Zoek snel de goede tabel in je eigen Binas. Oefen met grootheden en eenheden, voorvoegsels, constanten, stofgegevens en formules.",
    plaatje: "img/oefenen-in-binas.jpg",
    bestand: "natuurkunde/oefenen-in-binas/"
  },
  {
    vak: "natuurkunde", onderwerp: "elektriciteit",
    titel: "Schakelingen bouwen",
    schooltype: "beide", bouw: "beide", mobiel: false,
    soort: "Simulatie",
    tekst: "Bouw een schakeling met batterijen, lampjes, weerstanden en meters. Zie de stroom lopen.", zoektekst: "Bouw je eigen schakeling met batterijen, lampjes, weerstanden, sensoren en meters. Je ziet de elektronen stromen.",
    plaatje: "img/schakelingenlab.jpg",
    bestand: "natuurkunde/schakelingenlab/schakelingenlab.html"
  },
  {
    vak: "natuurkunde", onderwerp: "elektriciteit",
    titel: "Elektronica en netwerken",
    schooltype: "beide", bouw: "bovenbouw", kwaliteitsstatus: "ontwikkeling",
    soort: "Lab",
    tekst: "Kijk in een diode, led en transistor en meet aan condensator, spoel, filter en opamp.", zoektekst: "Elektronica: halfgeleiders van binnen, pn-overgang, diode, led, NPN-transistor (BJT), MOSFET, basis, emitter, collector, gate, source, drain, grenslaag, condensator laden en ontladen (RC), spoel en zelfinductie (RL), RLC en resonantie, wetten van Kirchhoff, opamp, comparator, filters, EMC en driefasen met onbalans.",
    plaatje: "img/elektronica-en-netwerken.jpg",
    bestand: "natuurkunde/schakelingenlab/elektronica.html"
  },
  {
    vak: "natuurkunde", onderwerp: "elektriciteit",
    titel: "Sensoren en automaten", schooltype: "beide", bouw: "beide", kwaliteitsstatus: "ontwikkeling",
    soort: "Lab",
    tekst: "Ontwerp een automaat met sensor, verwerker en actuator. Test hem een dag lang en verbeter hem.", zoektekst: "Sensoren en automaten: sensor, verwerker, actuator, meetsysteem, stuursysteem, regelsysteem, terugkoppeling, LDR, NTC, magneetcontact, reedcontact, bewegingssensor, vochtsensor, transistor als schakelaar, schemerschakeling, inbraakalarm, thermostaat, spanningsdeler, ijken, ijklijn, meetbereik, gevoeligheid, hysterese, AD-omzetter, bits, ontwerpen en testen aan eisen. Vmbo en havo/vwo.",
    plaatje: "img/sensoren-en-automaten.jpg",
    bestand: "natuurkunde/sensoren-en-automaten/index.html"
  },
  {
    vak: "natuurkunde", onderwerp: "elektriciteit",
    titel: "Practicum elektriciteit",
    schooltype: "vmbo", bouw: "beide", mobiel: false,
    soort: "Oefenen",
    tekst: "Opdrachten bij Schakelingen bouwen: bouw na, ontwerp zelf en meet spanning en stroom.", zoektekst: "Opdrachten bij Schakelingen bouwen: bouw na volgens een schema, ontwerp zelf een schakeling en meet spanning en stroom.",
    plaatje: "img/practicum.jpg",
    bestand: "natuurkunde/schakelingenlab/practicum.html"
  },
  {
    vak: "natuurkunde", onderwerp: "elektriciteit",
    titel: "Magnetisme",
    schooltype: "vmbo", bouw: "bovenbouw",
    soort: "Lab",
    tekst: "Bekijk veldlijnen, bouw een elektromagneet en ontdek hoe een dynamo werkt.", zoektekst: "Bekijk veldlijnen en kompassen, bouw een elektromagneet en ontdek hoe een relais, luidspreker, dynamo en transformator werken.",
    plaatje: "img/magnetismelab.jpg",
    bestand: "natuurkunde/magnetismelab/"
  },
  {
    vak: "natuurkunde", onderwerp: "elektriciteit",
    titel: "Elektrische velden", schooltype: "havo/vwo", bouw: "beide", kwaliteitsstatus: "ontwikkeling",
    soort: "Lab",
    tekst: "Wrijf een ballon op, bekijk veldlijnen en versnel een elektron tussen twee platen.", zoektekst: "Statische elektriciteit, lading, wrijven, aantrekken en afstoten, influentie, aarden, vonk, wet van Coulomb, veldlijnen, elektrische veldsterkte, homogeen veld, condensatorplaten, elektronvolt, versnelspanning en röntgenbuis. Klas 3 havo en vwo, en een eigen pagina voor vwo bovenbouw.",
    plaatje: "img/elektrische-velden.jpg",
    bestand: "natuurkunde/elektrische-velden/index.html"
  },
  {
    vak: "natuurkunde", onderwerp: "elektriciteit",
    titel: "Magnetische velden", schooltype: "havo/vwo", bouw: "bovenbouw", kwaliteitsstatus: "ontwikkeling",
    soort: "Lab",
    tekst: "Laat een draad opspringen, buig deeltjes af en wek spanning op met een magneet.", zoektekst: "Magnetisch veld van een draad en een spoel, rechterhandregel, veldlijnen, tesla, lorentzkracht, F = B · I · ℓ, F = B · q · v, cirkelbaan, magnetische flux, weber, inductie, inductiespanning, wet van Lenz, wisselspanning en dynamo. Havo en vwo bovenbouw.",
    plaatje: "img/magnetische-velden.jpg",
    bestand: "natuurkunde/magnetische-velden/index.html"
  },
  {
    vak: "natuurkunde", onderwerp: "elektriciteit",
    titel: "Elektromotoren",
    schooltype: "geen", bouw: "geen",
    soort: "Lab",
    tekst: "Verdieping, geen examenstof NaSk1. Hoe draait een elektromotor? Zie de krachten op de spoel.", zoektekst: "Hoe draait een elektromotor? Zie de krachten op de spoel, de commutator en de koolborstels. Oefen met de draairichting, vermogen en rendement en zoek storingen in een gelijkstroommotor.",
    plaatje: "img/elektromotorlab.jpg",
    bestand: "techniek/elektromotorlab/?route=nask"
  },
  {
    vak: "natuurkunde", onderwerp: "elektriciteit",
    titel: "Energie en vermogen", schooltype: "beide", bouw: "beide",
    soort: "Lab",
    tekst: "Zet apparaten aan en zie de kWh-meter lopen. Reken met vermogen, energie, kosten en rendement.", zoektekst: "Zet apparaten in huis aan en zie de kWh-meter lopen. Reken met vermogen in W en kW, energie in kWh en joule, energiekosten, P = U × I, groepen en zekeringen en rendement met energiestroomdiagrammen. Voor havo/vwo ook windvermogen en spanning als energie per lading.",
    plaatje: "img/energielab.jpg",
    bestand: "natuurkunde/energielab/index.html"
  },
  {
    vak: "natuurkunde", onderwerp: "elektriciteit",
    titel: "Energiebronnen en opslag", schooltype: "beide", bouw: "beide", kwaliteitsstatus: "ontwikkeling",
    soort: "Lab",
    tekst: "Volg de energie van bron naar stopcontact, laat een accu leeglopen en vergelijk CO₂ per kWh.", zoektekst: "Energiebronnen en opslag: kolencentrale, gascentrale, kerncentrale, waterkracht, windturbine, zonnepaneel, brandstofcel, generator, turbine, fossiel, hernieuwbaar, duurzaam, CO₂, verbrandingswarmte, capaciteit, ampère-uur, Ah, mAh, wattuur, Wh, accu, batterij, thuisaccu, waterstof, elektrolyse, energiedichtheid, stuwmeer. Vmbo, havo en vwo.",
    plaatje: "img/energiebronnen.jpg",
    bestand: "natuurkunde/energiebronnen/index.html"
  },
  {
    vak: "natuurkunde", onderwerp: "elektriciteit",
    titel: "Elektriciteit in huis", schooltype: "vmbo", bouw: "beide", kwaliteitsstatus: "ontwikkeling",
    soort: "Lab",
    tekst: "Laat de stroom uitvallen in een huis. Ontdek wat de automaat en de aardlekschakelaar doen.", zoektekst: "Zet apparaten aan in een huis met drie groepen en zie wanneer de groepsautomaat, zekering of aardlekschakelaar uitschakelt. Over overbelasting, kortsluiting, lekstroom, aarddraad, randaarde, fasedraad, nuldraad, dubbele isolatie en de meterkast.",
    plaatje: "img/elektriciteit-in-huis.jpg",
    bestand: "natuurkunde/elektriciteit-in-huis/index.html"
  },
  {
    vak: "natuurkunde", onderwerp: "elektriciteit",
    titel: "Schakelingen berekenen", schooltype: "beide", bouw: "bovenbouw", kwaliteitsstatus: "ontwikkeling",
    soort: "Lab",
    tekst: "Reken stap voor stap aan serie, parallel en gemengd. Ook met draden en batterijen.", zoektekst: "Reken aan serieschakelingen, parallelschakelingen en gemengde schakelingen: vervangingsweerstand, spanning, stroomsterkte en vermogen. Met de wet van Ohm, soortelijke weerstand en draadweerstand, capaciteit en lading van een batterij en voor havo/vwo de condensator.",
    plaatje: "img/schakelingen-berekenen.jpg",
    bestand: "natuurkunde/schakelingen-berekenen/index.html"
  },
  {
    vak: "natuurkunde", onderwerp: "beweging",
    titel: "Bewegingsdiagrammen",
    schooltype: "beide", bouw: "bovenbouw",
    soort: "Lab",
    tekst: "Maak een stroboscoopfoto en teken het (s,t)-, (v,t)- en (a,t)-diagram.", zoektekst: "Maak een stroboscoopfoto van een scooter, sprinter, fietser of vallende bal. Teken het (s,t)-, (v,t)- en (a,t)-diagram en reken met snelheid, versnelling en vertraging. Voor havo en vwo ook met raaklijn, oppervlakte en luchtweerstand.",
    plaatje: "img/bewegingslab.jpg",
    bestand: "natuurkunde/bewegingslab/"
  },
  {
    vak: "natuurkunde", onderwerp: "beweging",
    titel: "Raaklijn en oppervlakte", schooltype: "havo/vwo", bouw: "bovenbouw", kwaliteitsstatus: "ontwikkeling",
    soort: "Lab",
    tekst: "Bepaal de snelheid met een raaklijn en de afstand met de oppervlakte onder een (v,t)-diagram.", zoektekst: "Rekenen met (s,t)- en (v,t)-diagrammen voor havo en vwo: snijlijn, raaklijn, steilheid, gemiddelde snelheid, snelheid op een moment, oppervlakte onder de grafiek, hokjes tellen, versnelling, s = ½ · a · t², vrije val, remweg en meten in een filmpje.",
    plaatje: "img/raaklijn-en-oppervlakte.jpg",
    bestand: "natuurkunde/raaklijn-en-oppervlakte/index.html"
  },
  {
    vak: "natuurkunde", onderwerp: "beweging",
    titel: "Videometen", schooltype: "beide", bouw: "bovenbouw", kwaliteitsstatus: "ontwikkeling",
    soort: "Hulpmiddel",
    tekst: "Klik een beweging aan in je eigen filmpje en maak er een tabel en diagrammen van.", zoektekst: "Videometing van een beweging: schaal instellen, punten aanklikken, (x,t)-, (y,t)- en (v,t)-diagram, steilheid bepalen en kopiëren naar een rekenblad. Het filmpje blijft op je eigen apparaat.",
    plaatje: "img/videometen.jpg",
    bestand: "natuurkunde/videometen/index.html"
  },
  {
    vak: "natuurkunde", onderwerp: "beweging",
    titel: "Remweg en veiligheid",
    schooltype: "vmbo/vwo", bouw: "beide",
    soort: "Lab",
    tekst: "Bereken reactieafstand, remweg en stopafstand. Wat doen gordel en airbag bij een botsing?", zoektekst: "Bereken reactieafstand, remweg en stopafstand. Test de tweesecondenregel, de APK-remtest en wat kreukelzone, gordel en airbag doen bij een botsing.",
    plaatje: "img/verkeerslab.jpg",
    bestand: "natuurkunde/verkeerslab.html"
  },
  {
    vak: "natuurkunde", onderwerp: "beweging",
    titel: "Kracht, beweging en energie",
    schooltype: "beide", bouw: "bovenbouw",
    soort: "Lab",
    tekst: "Zie hoe de nettokracht een beweging verandert. Reken met kracht, arbeid en energie.", zoektekst: "Zie hoe de nettokracht een beweging verandert. Reken met F = m · a en W = F · s, en volg zwaarte-energie en bewegingsenergie bij een vallende bal en een skateboarder. Voor havo ook vrije val, actie en reactie en gewicht in een lift.",
    plaatje: "img/kracht-en-beweging.jpg",
    bestand: "natuurkunde/kracht-en-beweging/"
  },
  {
    vak: "natuurkunde", onderwerp: "beweging",
    titel: "Arbeid en energie", schooltype: "havo/vwo", bouw: "bovenbouw", kwaliteitsstatus: "ontwikkeling",
    soort: "Lab",
    tekst: "Trek een slee schuin voort, schiet een karretje weg met een veer en volg de energie.", zoektekst: "Arbeid onder een hoek, W = F · s · cos α, positieve en negatieve arbeid, bewegingsenergie, zwaarte-energie, behoud van energie, warmte door wrijving, veerconstante, veerenergie, vermogen, P = W / t, P = F · v, topsnelheid, horizontale worp en kogelbaan. Havo en vwo bovenbouw.",
    plaatje: "img/arbeid-en-energie.jpg",
    bestand: "natuurkunde/arbeid-en-energie/index.html"
  },
  {
    vak: "natuurkunde", onderwerp: "krachten",
    titel: "Krachten tekenen",
    schooltype: "vmbo/vwo", bouw: "beide",
    soort: "Lab",
    tekst: "Teken een kracht als pijl: kies het aangrijpingspunt, de richting en de juiste lengte.", zoektekst: "Teken een kracht als pijl: kies het aangrijpingspunt, de richting en de juiste lengte. Ook met de geodriehoek.",
    plaatje: "img/krachten-tekenen.jpg",
    bestand: "natuurkunde/krachten/krachten-tekenen.html"
  },
  {
    vak: "natuurkunde", onderwerp: "krachten",
    titel: "Veren en krachtmeters",
    schooltype: "vmbo/vwo",
    soort: "Lab",
    niveau: "3/4 vmbo, 3 vwo",
    tekst: "Hang gewichtjes aan een veer, lees krachtmeters af en maak een grafiek.", zoektekst: "Hang gewichtjes aan een veer, lees krachtmeters af en maak een grafiek. Extra: elastisch of plastisch, en zwaartekracht op de maan. Vwo 3: rekenen met de veerconstante.",
    plaatje: "img/veren-krachtmeters.jpg",
    bestand: "natuurkunde/krachten/veren-krachtmeters.html"
  },
  {
    vak: "natuurkunde", onderwerp: "krachten",
    titel: "Krachten samenstellen",
    schooltype: "beide", bouw: "bovenbouw",
    soort: "Lab",
    tekst: "Vervang krachten door één resulterende kracht of ontbind een kracht.", zoektekst: "Vervang meerdere krachten door één resulterende kracht, of ontbind een kracht. Met kop-staart, parallellogram en examenopgaven. Voor havo ook gewicht, normaalkracht en krachten op een helling.",
    plaatje: "img/krachten-samenstellen.jpg",
    bestand: "natuurkunde/krachten/krachten-samenstellen.html"
  },
  {
    vak: "natuurkunde", onderwerp: "krachten",
    titel: "Bruggen en constructies",
    schooltype: "vmbo", bouw: "bovenbouw",
    soort: "Lab",
    tekst: "Bouw een brug of balk. Zie welke delen op trek en op druk worden belast.", zoektekst: "Bouw een vakwerkbrug, een tuibrug of een balk. Zie welke delen op trek en op druk worden belast, ontdek waarom driehoeken stevig zijn en kies het juiste materiaal.",
    plaatje: "img/constructielab.jpg",
    bestand: "natuurkunde/constructielab/"
  },
  {
    vak: "natuurkunde", onderwerp: "krachten",
    titel: "Hefbomen en katrollen",
    schooltype: "vmbo/havo", bouw: "bovenbouw",
    soort: "Lab",
    tekst: "Verplaats een grote last met een kleine kracht. Oefen met momenten, hefbomen en katrollen.", zoektekst: "Onderzoek hoe je met een kleine kracht een grote last verplaatst. Oefen met momenten, zwaartepunten, hefbomen en katrollen. Voor havo ook met hefbomen in je lichaam: arm, voet, nek en kaak.",
    plaatje: "img/hefbomen-katrollen.jpg",
    bestand: "natuurkunde/hefbomen-katrollen.html"
  },
  {
    vak: "natuurkunde", onderwerp: "krachten",
    titel: "Druk",
    schooltype: "vmbo", bouw: "bovenbouw",
    soort: "Lab",
    tekst: "Onderzoek hoe kracht en oppervlakte de druk veranderen en reken druk uit.", zoektekst: "Onderzoek hoe kracht en contactoppervlakte de druk veranderen. Oefen met druk berekenen en eenheden omrekenen.",
    plaatje: "img/druk.jpg",
    bestand: "natuurkunde/druk.html"
  },
  {
    vak: "natuurkunde", onderwerp: "krachten",
    titel: "Drijven en zinken", schooltype: "beide", bouw: "beide",
    soort: "Lab",
    tekst: "Laat blokken los in water en kijk of ze drijven of zinken. Reken met dichtheid en waterdruk.", zoektekst: "Laat blokken los in water, zeewater of spiritus en kijk of ze drijven, zweven of zinken. Bedien een duikboot met een ballasttank. Reken met dichtheid, vloeistofdruk op diepte en de kracht van water op een duikbril. Voor havo/vwo ook de opwaartse kracht (wet van Archimedes) met een krachtmeter.",
    plaatje: "img/drijvenlab.jpg",
    bestand: "natuurkunde/drijvenlab/index.html"
  },
  {
    vak: "natuurkunde", onderwerp: "licht",
    titel: "Reflections",
    soort: "Spel",
    tekst: "Puzzelspel met laserlicht: laat de straal alle lampjes raken.", zoektekst: "Puzzelspel met laserlicht. Zet spiegels, splitsers en brekers zo neer dat de straal alle lampjes raakt.",
    plaatje: "img/reflections.jpg",
    bestand: "natuurkunde/reflections.html",
    varianten: [
      { naam: "Nederlands", bestand: "natuurkunde/reflections.html" },
      { naam: "English",    bestand: "natuurkunde/reflections-en.html" }
    ]
  },
  {
    vak: "natuurkunde", onderwerp: "licht",
    titel: "Reflections Kleur",
    soort: "Spel",
    tekst: "Meng en filter licht met kleurfilters en prisma's.", zoektekst: "Wit licht bestaat uit rood, groen en blauw. Meng en filter het met kleurfilters en prisma's.",
    plaatje: "img/reflections-kleur.jpg",
    bestand: "natuurkunde/reflections-kleur.html",
    varianten: [
      { naam: "Nederlands", bestand: "natuurkunde/reflections-kleur.html" },
      { naam: "English",    bestand: "natuurkunde/reflections-kleur-en.html" }
    ]
  },
  {
    vak: "natuurkunde", onderwerp: "licht",
    titel: "Lenzen", schooltype: "beide", bouw: "beide",
    soort: "Lab",
    tekst: "Maak een scherp beeld met een lens. Teken de stralen en reken met vergroting en lenzenformule.", zoektekst: "Maak een scherp beeld op een optische bank met een bolle of holle lens. Teken de constructiestralen, reken met de vergroting (ook foto, poster en gebouw), de lenzenformule en de sterkte. Met het oog, bijziend en verziend, de bril, de loep, het fototoestel, de beamer en een practicum om f te bepalen. Voor havo en vwo ook twee lenzen: de microscoop en de telescoop.",
    plaatje: "img/lenzenlab.jpg",
    bestand: "natuurkunde/lenzenlab/index.html"
  },
  {
    vak: "natuurkunde", onderwerp: "licht",
    titel: "Licht en schaduw", schooltype: "vmbo", bouw: "beide", kwaliteitsstatus: "ontwikkeling",
    soort: "Lab",
    tekst: "Verschuif een lamp, een voorwerp en een spiegel. Voorspel waar de schaduw en het spiegelbeeld komen.", zoektekst: "Lichtbronnen, lichtstralen en schaduw: puntbron, kernschaduw, halfschaduw en de grootte van een schaduw berekenen. Met de spiegelwet, hoek van inval en hoek van terugkaatsing, de normaal, het spiegelbeeld en het gezichtsveld van een spiegel.",
    plaatje: "img/licht-en-schaduw.jpg",
    bestand: "natuurkunde/licht-en-schaduw/index.html"
  },
  {
    vak: "natuurkunde", onderwerp: "licht",
    titel: "Breking", schooltype: "beide", bouw: "beide", kwaliteitsstatus: "ontwikkeling",
    soort: "Lab",
    tekst: "Laat een lichtstraal breken in water, glas en diamant. Ontdek de glasvezel en het prisma.", zoektekst: "Breking van licht: normaal, hoek van inval, hoek van breking, naar de normaal toe en van de normaal af, brekingsindex, wet van Snellius, grenshoek, totale terugkaatsing, glasvezel, schijnbare plaats onder water, prisma, kleurschifting en spectrum. Vmbo en klas 3 havo en vwo.",
    plaatje: "img/breking.jpg",
    bestand: "natuurkunde/breking/index.html"
  },
  {
    vak: "natuurkunde", onderwerp: "licht",
    titel: "Kleur en spectrum", schooltype: "beide", bouw: "beide", kwaliteitsstatus: "ontwikkeling",
    soort: "Lab",
    tekst: "Meng gekleurd licht, kijk door filters en ontdek straling die je niet ziet.", zoektekst: "Kleur en spectrum: licht mengen met rood, groen en blauw, kleur van voorwerpen, kleurfilter, inkt cyaan magenta geel, beeldscherm en pixel, spectrum van zon, gloeilamp en led, elektromagnetisch spectrum, infrarood, ultraviolet, röntgenstraling, gammastraling, microgolven, radiogolven, golflengte en frequentie. Vmbo en klas 3 havo en vwo.",
    plaatje: "img/kleur-en-spectrum.jpg",
    bestand: "natuurkunde/kleur-en-spectrum/index.html"
  },
  {
    vak: "natuurkunde", onderwerp: "straling",
    titel: "Straling",
    soort: "Animatie",
    niveau: "4 vmbo",
    tekst: "Zestien korte animaties over radioactieve straling. Je hebt een code van je docent nodig.", zoektekst: "Hoe zit het met radioactieve straling? Zestien korte animaties. Je hebt een toegangscode van je docent nodig.",
    plaatje: "img/straling.jpg",
    bestand: "natuurkunde/straling/index.html",
    slot: true
  },
  {
    vak: "natuurkunde", onderwerp: "straling",
    titel: "Radioactief verval",
    schooltype: "beide", bouw: "bovenbouw", kwaliteitsstatus: "ontwikkeling",
    soort: "Lab",
    tekst: "Laat kernen vervallen, stel vervalvergelijkingen op en reken met halveringstijd en dosis.", zoektekst: "Alfa-, bèta- en gammastraling, vervalvergelijkingen en vervalreeksen, halveringstijd en activiteit, halveringsdikte, geabsorbeerde en equivalente dosis en (vwo) energie bij verval met E = mc². Met vmbo-niveau (NaSk1), bestraling en besmetting, beschermen, toepassingen in het ziekenhuis, koolstofdatering, een GM-teller en een simulatie van 400 kernen.",
    plaatje: "img/radioactief-verval.jpg",
    bestand: "natuurkunde/radioactief-verval/index.html"
  },
  {
    vak: "natuurkunde", onderwerp: "straling",
    titel: "Medische beeldvorming", schooltype: "havo/vwo", bouw: "bovenbouw", kwaliteitsstatus: "ontwikkeling",
    soort: "Lab",
    tekst: "Kijk in het lichaam met röntgen, CT, echo, MRI, scintigrafie en PET. Welke techniek past?", zoektekst: "Medische beeldvorming: röntgenfoto, halveringsdikte, absorptie, contrastmiddel, CT-scan, echografie, ultrasoon geluid, terugkaatsing, akoestische impedantie, gel, MRI-scan, magnetisch veld, resonantie, larmorfrequentie, nucleaire geneeskunde, scintigrafie, botscan, tracer, technetium-99m, PET-scan, fluor-18, positron, annihilatie, activiteit, effectieve dosis, sievert, ioniserende straling en stralingsbescherming. Havo en vwo bovenbouw.",
    plaatje: "img/medische-beeldvorming.jpg",
    bestand: "natuurkunde/medische-beeldvorming/index.html"
  },
  {
    vak: "natuurkunde", onderwerp: "straling",
    titel: "Kernsplijting en kernfusie",
    schooltype: "beide", bouw: "bovenbouw", kwaliteitsstatus: "ontwikkeling",
    soort: "Lab",
    tekst: "Start een kettingreactie, regel hem met regelstaven en ontdek waarom splijting en fusie energie geven.", zoektekst: "Kernsplijting van uraan-235, kettingreactie met regelstaven, kerncentrale Borssele, kernafval, fusie in de zon en in ITER, bindingsenergie per kerndeeltje en (vwo) energie uit massa met E = Δm·c². Vmbo, havo en vwo.",
    plaatje: "img/kernsplijting-kernfusie.jpg",
    bestand: "natuurkunde/kernsplijting-kernfusie/index.html"
  },
  {
    vak: "natuurkunde", onderwerp: "straling",
    titel: "Kern- en deeltjesprocessen",
    schooltype: "vwo", bouw: "bovenbouw", kwaliteitsstatus: "ontwikkeling",
    soort: "Lab",
    tekst: "Deeltjessporen, versnellers, massadefect, behoudswetten en quarks.", zoektekst: "Deeltjes in een bellenvat en de lorentzkracht, detectoren, kosmische straling, lineaire en circulaire versnellers, kernkracht, massadefect en E = mc², bindingsenergie per nucleon, behoudswetten (lading, baryongetal, leptongetal), antideeltjes, omkeerbaarheid en kruisingssymmetrie, quarks, het standaardmodel en feynmandiagrammen. Vwo.",
    plaatje: "img/kern-deeltjesprocessen.jpg",
    bestand: "natuurkunde/kern-deeltjesprocessen/index.html"
  },

  {
    vak: "natuurkunde", onderwerp: "materie",
    titel: "Gassen en druk",
    schooltype: "beide", bouw: "bovenbouw",
    soort: "Lab",
    tekst: "Gas en druk in het deeltjesmodel. Voor havo/vwo ook de gaswetten en de algemene gaswet.",
    plaatje: "img/gaslab.jpg",
    bestand: "natuurkunde/gaslab.html"
  },
  {
    vak: "natuurkunde", onderwerp: "materie",
    titel: "Luchtdruk", schooltype: "beide", bouw: "onderbouw", kwaliteitsstatus: "ontwikkeling",
    soort: "Lab",
    tekst: "Hang een gewicht aan een zuignap, lees een barometer af en ontdek hoe luchtdruk het weer maakt.", zoektekst: "Luchtdruk: barometer, kwikbarometer, doosbarometer, hectopascal, pascal, bar, N/cm², vacuüm, overdruk, onderdruk, zuignap, rietje, halve bollen van Maagdenburg, luchtdruk op hoogte, kookpunt op een berg, hogedrukgebied, lagedrukgebied, isobaren, wind, weerkaart, p = ρ·g·h. Vmbo en klas 3 havo en vwo.",
    plaatje: "img/luchtdruk.jpg",
    bestand: "natuurkunde/luchtdruk/index.html"
  },
  {
    vak: "natuurkunde", onderwerp: "materie",
    titel: "Wolken en onweer", schooltype: "vmbo", bouw: "bovenbouw", kwaliteitsstatus: "ontwikkeling",
    soort: "Lab",
    tekst: "Lees het dauwpunt af, laat een onweersbui groeien en ontdek waarom het met wind kouder voelt.", zoektekst: "Wolken en onweer: het weer, dauwpunt, luchtvochtigheid, waterdamp, condenseren, dauw, mist, rijp, stapelwolk, buienwolk, aambeeld, onweersbui, lading, bliksem, donder, afstand tot onweer, veilig bij onweer, kooi van Faraday, gevoelstemperatuur, windchill, hittekracht, benauwd, zweten, KNMI. Vmbo klas 3 en 4.",
    plaatje: "img/wolken-en-onweer.jpg",
    bestand: "natuurkunde/wolken-en-onweer/index.html"
  },
  {
    vak: "natuurkunde", onderwerp: "materie",
    titel: "Materiaaleigenschappen",
    schooltype: "beide", bouw: "beide",
    soort: "Lab",
    tekst: "Cohesie, adhesie en capillaire werking. Voor havo/vwo ook rek, spanning en elasticiteitsmodulus.",
    plaatje: "img/materialenlab.jpg",
    bestand: "natuurkunde/materialenlab.html"
  },
  {
    vak: "natuurkunde", onderwerp: "heelal",
    titel: "Schaal van het universum",
    schooltype: "beide", bouw: "beide",
    soort: "Lab",
    tekst: "Zoom steeds tien keer verder uit: van jezelf tot het hele waarneembare heelal.", zoektekst: "Zoom steeds tien keer verder uit: van jezelf via de aarde, de zon en de Melkweg naar Laniakea en het hele waarneembare heelal. Met schaalmodellen, reistijden en lichttijd.",
    plaatje: "img/schaal-universum.jpg",
    bestand: "natuurkunde/schaal-universum/index.html"
  },
  {
    vak: "natuurkunde", onderwerp: "heelal",
    titel: "Van atoom tot heelal",
    schooltype: "beide", bouw: "beide",
    soort: "Simulatie", kwaliteitsstatus: "ontwikkeling",
    tekst: "Zoom vloeiend van quark tot heelal, langs mijten, dino’s, torens, planeten en nevels.", zoektekst: "Zoom schermvullend en vloeiend van de plancklengte tot het waarneembare heelal. Vergelijk ruim driehonderd voorwerpen op ware schaal: moleculen, virussen, huisstofmijt, dieren, dinosauriërs, Martinitoren, Euromast, piramides, werelddelen, planeten, sterren, Voyager, nevels en sterrenstelsels. Scale of the Universe.",
    plaatje: "img/van-atoom-tot-heelal.jpg",
    bestand: "natuurkunde/van-atoom-tot-heelal/index.html"
  },
  {
    vak: "natuurkunde", onderwerp: "heelal",
    titel: "Zon, maan en sterren",
    schooltype: "beide", bouw: "onderbouw",
    soort: "Lab",
    tekst: "Zon, aarde en maan in 3D, met verduisteringen, sterrenbeelden en de Melkweg.", zoektekst: "Zon, aarde en maan in 3D met verduisteringen, de sterrenhemel en het zonnestelsel, sterrenbeelden in 3D en de Melkweg. Reken ook met de AE.",
    plaatje: "img/heelallab.jpg",
    bestand: "natuurkunde/heelallab/index.html"
  },
  {
    vak: "natuurkunde", onderwerp: "heelal",
    titel: "Sterrenlicht", schooltype: "havo/vwo", bouw: "bovenbouw", kwaliteitsstatus: "ontwikkeling",
    soort: "Lab",
    tekst: "Ontdek uit licht hoe heet een ster is, hoe groot hij is en uit welke stoffen hij bestaat.", zoektekst: "Sterrenlicht en astrofysica: planckkromme, zwart lichaam, wet van Wien, oppervlaktetemperatuur, kleur van sterren, spectraallijnen, absorptiespectrum en emissiespectrum, fraunhoferlijnen, Hertzsprung-Russelldiagram, HR-diagram, hoofdreeks, rode reus, witte dwerg, wet van Stefan-Boltzmann, uitgestraald vermogen, intensiteit en kwadratenwet, dopplereffect, roodverschuiving en radiale snelheid. Havo en vwo bovenbouw.",
    plaatje: "img/sterrenlicht.jpg",
    bestand: "natuurkunde/sterrenlicht/index.html"
  },
  {
    vak: "natuurkunde", onderwerp: "gravitatie",
    titel: "Gravitatie",
    schooltype: "havo/vwo", bouw: "bovenbouw",
    soort: "Lab",
    tekst: "Gravitatiekracht, cirkelbewegingen, satellieten en ellipsbanen, met een baansimulator.", zoektekst: "Gravitatiekracht, cirkelbewegingen, omlooptijd en geostationaire baan voor havo en vwo. Op vwo ook gravitatie-energie, ontsnappingssnelheid, Kepler en ellipsbanen. Met een baansimulator, examencontexten en het rekenmodel in Coach of Excel.",
    plaatje: "img/gravitatielab.jpg",
    bestand: "natuurkunde/gravitatielab/index.html"
  },
  {
    vak: "natuurkunde", onderwerp: "modellen",
    titel: "Natuurwetten en modellen",
    schooltype: "vwo", bouw: "bovenbouw", kwaliteitsstatus: "ontwikkeling",
    soort: "Lab",
    tekst: "Schaalwetten, grafieken rechtmaken, behoudswetten en computermodellen in Coach of Excel.", zoektekst: "Evenredigheden en schaalwetten, vergelijkingen en eenheden, grafieken rechtmaken met een coördinatentransformatie, raaklijn en afgeleide, behoudswetten, computermodellen in Coach of Excel, de modelleercyclus en atoommodellen. Vwo, met examencontexten.",
    plaatje: "img/natuurwetten-modellen.jpg",
    bestand: "natuurkunde/natuurwetten-modellen/index.html"
  },
  {
    vak: "natuurkunde", onderwerp: "beweging",
    titel: "Impuls en botsingen",
    schooltype: "havo/vwo", bouw: "bovenbouw", kwaliteitsstatus: "ontwikkeling",
    soort: "Lab",
    tekst: "Impuls, impulsbehoud, de stoot F·Δt = Δp en elastische botsingen, met een botsingsbaan.", zoektekst: "Impuls p = m·v, impulsbehoud bij botsen en afduwen, samen verder of terugkaatsen, de stoot en het (F,t)-diagram, airbag en kreukelzone, elastische en niet-elastische botsingen, de ballistische slinger, de wieg van Newton en schuine botsingen.",
    plaatje: "img/impuls-botsingen.jpg",
    bestand: "natuurkunde/impuls-botsingen/index.html"
  },  {
    vak: "natuurkunde", onderwerp: "beweging",
    titel: "Relativiteit",
    schooltype: "vwo", bouw: "bovenbouw", kwaliteitsstatus: "ontwikkeling",
    soort: "Lab",
    tekst: "Tijdrek, lengtekrimp en ruimtetijd: wat er gebeurt bij snelheden dicht bij c.", zoektekst: "Speciale relativiteitstheorie: relativiteitsbeginsel en galileitransformatie, de lichtsnelheid, Michelson en Morley, postulaten van Einstein, lichtklok, gammafactor, tijdrek, lengtekrimp, muonen door de atmosfeer, ruimtetijddiagrammen, gelijktijdigheid, lorentztransformatie, magnetisme als relativistisch effect, relativistische massa en energie. Vwo.",
    plaatje: "img/relativiteit.jpg",
    bestand: "natuurkunde/relativiteit/index.html"
  },


  /* ================= Scheikunde ================= */
  {
    vak: "scheikunde", onderwerp: "stoffen",
    titel: "Leerlijnen scheikunde",
    schooltype: "beide", bouw: "bovenbouw",
    soort: "Hulpmiddel", kwaliteitsstatus: "ontwikkeling",
    tekst: "Zie per onderwerp met welk lab je begint en wat daarna komt. Vink af wat je hebt gedaan.", zoektekst: "Leerlijn, leerroute, volgorde en planning voor NaSk 2 op vmbo gl/tl en voor scheikunde op havo en vwo, met wat bij het centraal examen en het schoolexamen hoort.",
    plaatje: "img/leerlijnen-scheikunde.jpg",
    bestand: "scheikunde/leerlijnen/index.html"
  },
  {
    vak: "scheikunde", onderwerp: "stoffen",
    titel: "Stoffen (onderbouw)",
    schooltype: "vmbo", bouw: "onderbouw",
    soort: "Lab",
    tekst: "Stoffen herkennen, veilig werken, mengsels scheiden en dichtheid, voor de onderbouw.", zoektekst: "Stoffen herkennen, veilig werken, mengsels, oplossen en filtreren, massa en volume meten, eerlijk vergelijken en dichtheid. Het onderdeel Stoffen op niveau onderbouw.",
    plaatje: "img/stoffenlab-onderbouw.jpg",
    bestand: "scheikunde/stoffenlab.html?niveau=onder"
  },
  {
    vak: "scheikunde", onderwerp: "stoffen",
    titel: "Dichtheid", schooltype: "beide", bouw: "onderbouw",
    soort: "Lab",
    tekst: "Groot of zwaar? Vergelijk blokken, reken uit wat één kubusje weegt en bouw een laagjestoren.", zoektekst: "Ontdek wat dichtheid is, vanaf groep 7 en 8 tot klas 1. Vergelijk blokken op een weegschaal, kijk naar de deeltjes, reken uit hoeveel gram één kubusje weegt, laat blokken drijven of zinken en bouw een laagjestoren van honing, siroop, water en olie. In klas 1 reken je met ρ = m : V.",
    plaatje: "img/dichtheid.jpg",
    bestand: "natuurkunde/dichtheid/index.html"
  },
  {
    vak: "scheikunde", onderwerp: "stoffen",
    titel: "Stoffen",
    schooltype: "beide", bouw: "beide",
    soort: "Lab",
    tekst: "Stofeigenschappen, veilig werken, dichtheid, fasen, mengsels en chemische reacties.", zoektekst: "Stofeigenschappen, veilig werken, dichtheid, fasen, mengsels en chemische reacties. Met een leerpad voor vmbo en havo/vwo.",
    plaatje: "img/stoffenlab.jpg",
    bestand: "scheikunde/stoffenlab.html?onderdeel=zm"
  },
  {
    vak: "scheikunde", onderwerp: "stoffen",
    titel: "Scheidingsmethoden",
    schooltype: "beide", bouw: "beide",
    soort: "Lab",
    tekst: "Filtreren, indampen, destilleren en meer. Met de opstelling en de deeltjes.", zoektekst: "Filtreren, bezinken, centrifugeren, extraheren, adsorberen, indampen en destilleren. Met de opstelling én ingezoomd op de deeltjes.",
    plaatje: "img/scheidingslab.jpg",
    bestand: "scheikunde/scheidingslab.html"
  },
  {
    vak: "scheikunde", onderwerp: "stoffen",
    titel: "Analysetechnieken",
    schooltype: "havo/vwo", bouw: "bovenbouw",
    soort: "Lab",
    tekst: "Welke stof is het, en hoeveel? Spectra, ijklijn, titratie en chromatografie.", zoektekst: "Welke stof is het, en hoeveel zit erin? Lees massaspectra (vwo) en IR-spectra (verdieping), gebruik een ijklijn, bereken een gehalte uit een titratie en scheid mengsels met chromatografie: Rf-waarde, retentietijd en piekoppervlak.",
    plaatje: "img/analyse.jpg",
    bestand: "scheikunde/analyse/"
  },
  {
    vak: "scheikunde", onderwerp: "stoffen",
    titel: "Materialen",
    schooltype: "havo/vwo", bouw: "bovenbouw",
    soort: "Lab",
    tekst: "Waarom breekt keramiek en buigt metaal? Verklaar eigenschappen uit de opbouw.", zoektekst: "Waarom breekt keramiek en buigt een metaal? Verklaar eigenschappen uit de opbouw, lees een materiaalkaart en ontwerp een composiet dat stijf én licht is.",
    plaatje: "img/materialen.jpg",
    bestand: "scheikunde/materialen/"
  },
  {
    vak: "scheikunde", onderwerp: "stoffen",
    titel: "Atomen en ionen",
    schooltype: "beide", bouw: "bovenbouw",
    soort: "Lab",
    tekst: "Het periodiek systeem, de bouw van een atoom en hoe ionen ontstaan.", zoektekst: "Het periodiek systeem, de bouw van een atoom en hoe ionen ontstaan. Is een stof een metaal, een moleculaire stof of een zout?",
    plaatje: "img/deeltjeslab.jpg",
    bestand: "scheikunde/deeltjeslab.html"
  },
  {
    vak: "scheikunde", onderwerp: "stoffen",
    titel: "Periodiek systeem: ontstaan en grenzen",
    schooltype: "havo/vwo", bouw: "bovenbouw", kwaliteitsstatus: "ontwikkeling",
    soort: "Lab",
    tekst: "Waarom staat elk element waar het staat? Van Mendelejevs lege vakjes tot element 119.", zoektekst: "Hoe Mendelejev het periodiek systeem bouwde en lege vakjes voorspelde, wat het atoomnummer is, perioden, groepen en blokken, waarom kernen na lood radioactief zijn, hoe nieuwe elementen worden gemaakt, het eiland van stabiliteit en waarom goud geel is. Bekijk elk element van stof tot atoomkern en laat instabiele kernen vervallen.",
    plaatje: "img/periodiek-systeem.jpg",
    bestand: "scheikunde/periodiek-systeem/index.html"
  },
  {
    vak: "scheikunde", onderwerp: "stoffen",
    titel: "Bindingen en roosters",
    schooltype: "havo/vwo", hogeronderwijs: true, bouw: "bovenbouw",
    soort: "Lab",
    tekst: "Draai metaal- en ionroosters, ijs en diamant in 3D. Zie welke binding verbreekt.", zoektekst: "Draai metaalroosters, ionroosters, ijs en diamant in 3D. Verschuif een laag, laat een stof smelten en zie welke binding verbreekt. Met lewisstructuren tekenen, waterstofbruggen, polaire bindingen, ruimtelijke bouw en een niveau voor hbo/wo.",
    plaatje: "img/bindingen.jpg",
    bestand: "scheikunde/bindingen/"
  },
  {
    vak: "scheikunde", onderwerp: "formules",
    titel: "Formules en namen",
    schooltype: "beide", bouw: "bovenbouw",
    soort: "Lab",
    tekst: "Oefen de formules en namen van zouten en moleculaire stoffen.", zoektekst: "Oefen de formules en namen van zouten en moleculaire stoffen, van enkelvoudige tot samengestelde ionen. Voor havo en vwo ook hydraten, structuurformules en covalentie.",
    plaatje: "img/formulelab.jpg",
    bestand: "scheikunde/formulelab.html"
  },
  {
    vak: "scheikunde", onderwerp: "reacties",
    titel: "Reactievergelijkingen",
    schooltype: "beide", bouw: "bovenbouw",
    soort: "Lab",
    tekst: "Maak reactievergelijkingen kloppend. Tel de atomen en bouw de reactie met moleculen.", zoektekst: "Maak reactievergelijkingen kloppend. Tel de atomen en bouw de reactie met moleculen, met steeds minder hulp. Voor havo en vwo ook ionen, ladingsbalans en volledige verbranding.",
    plaatje: "img/reactielab.jpg",
    bestand: "scheikunde/reactielab.html"
  },
  {
    vak: "scheikunde", onderwerp: "reacties",
    titel: "Reactiesnelheid",
    schooltype: "beide", hogeronderwijs: true, bouw: "bovenbouw",
    soort: "Lab",
    tekst: "Ontdek wat een reactie sneller maakt: verdelingsgraad, concentratie, temperatuur.", zoektekst: "Ontdek hoe soort stof, verdelingsgraad, concentratie, temperatuur en een katalysator een reactie sneller maken. Met metingen in een grafiek en voedsel bewaren. Ook voor havo/vwo en hbo/wo: botsende deeltjes en activeringsenergie.",
    plaatje: "img/reactiesnelheidslab.jpg",
    bestand: "scheikunde/reactiesnelheid/"
  },
  {
    vak: "scheikunde", onderwerp: "reacties",
    titel: "Chemisch evenwicht",
    schooltype: "havo/vwo", hogeronderwijs: true, bouw: "bovenbouw",
    soort: "Lab",
    tekst: "Zie hoe heen- en terugreactie een evenwicht maken. Oefen met K en de reactietabel.", zoektekst: "Zie hoe heen- en terugreactie samen een evenwicht maken. Oefen met de evenwichtsvoorwaarde, K uitrekenen, de reactietabel en verschuiven. Met een niveau voor hbo/wo. Onderzoek het oplosbaarheidsproduct en selectieve neerslag.",
    plaatje: "img/evenwicht.jpg",
    bestand: "scheikunde/evenwicht/"
  },
  {
    vak: "scheikunde", onderwerp: "reacties",
    titel: "Energie bij reacties",
    schooltype: "havo/vwo", hogeronderwijs: true, bouw: "bovenbouw",
    soort: "Lab",
    tekst: "Exotherm of endotherm? Lees energiediagrammen en bereken de reactiewarmte.", zoektekst: "Exotherm of endotherm? Lees energiediagrammen en reken de reactiewarmte uit met vormingswarmten. Met specifieke CO₂-emissie, calorimeter, rendement en een niveau voor hbo/wo. Oefen ook met Gibbsenergie en bindingsenergie.",
    plaatje: "img/energie.jpg",
    bestand: "scheikunde/energie/"
  },
  {
    vak: "scheikunde", onderwerp: "reacties",
    titel: "Verbranden en blussen",
    schooltype: "beide", bouw: "bovenbouw",
    soort: "Lab",
    tekst: "Oefen met de branddriehoek, blussen en volledige en onvolledige verbranding.", zoektekst: "Oefen met de branddriehoek, blussen en brandklassen, en volledige en onvolledige verbranding met de gasbrander. Met de CO-melder in de caravan en verbrandingsvergelijkingen. Voor havo en vwo ook zwavel in brandstof, rekenen met mol en lucht, smog, zure depositie en de katalysator.",
    plaatje: "img/verbrandingslab.jpg",
    bestand: "scheikunde/verbranding/"
  },
  {
    vak: "scheikunde", onderwerp: "reacties",
    titel: "Ontleden en aantonen",
    schooltype: "vmbo", bouw: "bovenbouw",
    soort: "Lab",
    tekst: "Ontleed stoffen met warmte, licht of stroom en toon de producten aan.", zoektekst: "Ontleed stoffen met warmte, licht of stroom en vergelijk ontleden met verbranden. Toon zuurstof, waterstof, koolstofdioxide en water aan en voorspel verbrandingsproducten.",
    plaatje: "img/ontledenlab.jpg",
    bestand: "scheikunde/ontleden/"
  },
  {
    vak: "scheikunde", onderwerp: "reacties",
    titel: "Broeikaseffect",
    schooltype: "beide", bouw: "bovenbouw",
    soort: "Lab",
    tekst: "Zie hoe broeikasgassen warmte vasthouden en wat er gebeurt als er meer CO₂ komt.", zoektekst: "Zie hoe broeikasgassen warmte vasthouden en wat er gebeurt als er meer CO₂, methaan en lachgas in de lucht komen. Met gevolgen, maatregelen en CO₂-uitstoot berekenen. Voor havo en vwo ook CO₂ per joule, de koolstofkringloop en biobrandstof.",
    plaatje: "img/broeikaslab.jpg",
    bestand: "scheikunde/broeikaseffect/"
  },
  {
    vak: "scheikunde", onderwerp: "rekenen",
    titel: "Meten en eenheden",
    schooltype: "beide", bouw: "bovenbouw",
    soort: "Lab",
    tekst: "Grootheden en eenheden, voorvoegsels, wetenschappelijke notatie en significante cijfers.", zoektekst: "Grootheden en eenheden, omrekenen met voorvoegsels, machten van tien en wetenschappelijke notatie, significante cijfers, volume bepalen en rekenen met percentages en een verhoudingstabel.",
    plaatje: "img/meetlab.jpg",
    bestand: "scheikunde/meetlab.html"
  },
  {
    vak: "scheikunde", onderwerp: "rekenen",
    titel: "Massa en massapercentage",
    schooltype: "vmbo", bouw: "bovenbouw",
    soort: "Lab",
    tekst: "Reken met massa's: van één deeltje tot massapercentage, massaverhouding en overmaat.", zoektekst: "Reken met massa's: de massa van een deeltje, het massapercentage, de massa's voor en na een reactie, massaverhouding, verhoudingstabel en overmaat.",
    plaatje: "img/massalab.jpg",
    bestand: "scheikunde/massalab.html"
  },
  {
    vak: "scheikunde", onderwerp: "rekenen",
    titel: "Industriële chemie",
    schooltype: "havo/vwo", bouw: "bovenbouw",
    soort: "Lab",
    tekst: "Lees een blokschema en reken aan rendement, atoomeconomie en E-factor.", zoektekst: "Lees een blokschema met recycling en reken aan massastromen, rendement, atoomeconomie en E-factor. Welk proces is het groenst?",
    plaatje: "img/industriele-chemie.jpg",
    bestand: "scheikunde/industriele-chemie/"
  },
  {
    vak: "scheikunde", onderwerp: "rekenen",
    titel: "Chemisch rekenen",
    schooltype: "beide", bouw: "bovenbouw",
    soort: "Lab",
    tekst: "Chemisch rekenen stap voor stap: met de verhoudingstabel of met de mol.", zoektekst: "Chemisch rekenen stap voor stap: vmbo met de verhoudingstabel, havo/vwo met de mol, het rekenschema, molariteit, significante cijfers en overmaat. Oefen in de vwo-verdieping met zuiverheid, rendement en verdunnen.",
    plaatje: "img/chemisch-rekenlab.jpg",
    bestand: "scheikunde/chemisch-rekenlab/"
  },
  {
    vak: "scheikunde", onderwerp: "zouten",
    titel: "Zouten",
    schooltype: "beide", bouw: "bovenbouw",
    soort: "Lab",
    tekst: "Lees de oplosbaarheidstabel, los zouten op en filtreer de neerslag.", zoektekst: "Lees de oplosbaarheidstabel, los zouten op en damp ze in, voeg zoutoplossingen samen en filtreer de neerslag. Op havo/vwo: hydraten, ionconcentraties en rekenen aan neerslagen.",
    plaatje: "img/zoutenlab.jpg",
    bestand: "scheikunde/zouten/"
  },
  {
    vak: "scheikunde", onderwerp: "metalen",
    titel: "Metalen",
    schooltype: "beide", bouw: "bovenbouw",
    soort: "Lab",
    tekst: "Edel of onedel? Laat metalen corroderen, bescherm ze en volg ijzer van erts tot metaal.", zoektekst: "Edel of onedel? Laat metalen corroderen en bescherm ze, reken met karaat en volg ijzer en aluminium van erts tot metaal. Met staal en recycling. Voor havo en vwo ook halfreacties, de redoxtabel en een opofferingsmetaal.",
    plaatje: "img/metalenlab.jpg",
    bestand: "scheikunde/metalen/"
  },
  {
    vak: "scheikunde", onderwerp: "stoffen",
    titel: "Zeep en schoonmaken",
    schooltype: "vmbo", bouw: "bovenbouw",
    soort: "Lab",
    tekst: "Water als oplosmiddel, zeep en vet, ontsmetten en hard water.", zoektekst: "Water als oplosmiddel en spoelmiddel, soorten water indampen, zeep en vet, ontsmetten, hard water en kalkzeep, en crème, shampoo en tandpasta. Maak zelf tandpasta en haargel en zie wat de moleculen doen.",
    plaatje: "img/schoonmaaklab.jpg",
    bestand: "scheikunde/schoonmaak/"
  },
  {
    vak: "scheikunde", onderwerp: "stoffen",
    titel: "Stoffen om je heen",
    schooltype: "vmbo", bouw: "bovenbouw", kwaliteitsstatus: "ontwikkeling",
    soort: "Lab",
    tekst: "Lees etiketten, verf haar, maak cement hard en zoek uit wat er met je afval gebeurt.", zoektekst: "Stoffen om je heen: etiket, ingrediënten, allergenen, E-nummers, kleurstof, conserveermiddel, haar verven, permanenten, permanent, cement, beton, carbid, ethyn, acetyleen, carbidlamp, afval scheiden, gft, pmd, restafval, klein chemisch afval, composteren, vergisten, biogas, verbranden, storten, recyclen, grondstoffen die opraken.",
    plaatje: "img/stoffen-om-je-heen.jpg",
    bestand: "scheikunde/stoffen-om-je-heen/index.html"
  },
  {
    vak: "scheikunde", onderwerp: "zuren-basen",
    titel: "Zuren en basen",
    schooltype: "beide", bouw: "bovenbouw",
    soort: "Lab",
    tekst: "Onderzoek zure en basische oplossingen met indicatoren en de pH-meter.", zoektekst: "Onderzoek zure en basische oplossingen met indicatoren, de pH-meter, een lampje en magnesium. Op havo/vwo: pH en pOH, Kz en Kb, en zuur-basereacties met de tabel.",
    plaatje: "img/zuren-basenlab.jpg",
    bestand: "scheikunde/zuren-basen/"
  },
  {
    vak: "scheikunde", onderwerp: "koolstof",
    titel: "Aardolie en kunststoffen",
    schooltype: "beide", bouw: "bovenbouw",
    soort: "Lab",
    tekst: "Scheid aardolie in de destillatiekolom, kraak lange ketens en maak polymeren.", zoektekst: "Bouw alkanen en alkenen, scheid aardolie in de destillatiekolom, kraak lange ketens en maak polymeren. Met kunststoffen, kelvin en de gevolgen voor het milieu. Voor havo en vwo ook kookpunten en vanderwaalsbinding, vertakte moleculen, kraken en plastic recyclen.",
    plaatje: "img/koolstoflab.jpg",
    bestand: "scheikunde/koolstof/"
  },
  {
    vak: "scheikunde", onderwerp: "koolstof",
    titel: "Organische naamgeving",
    schooltype: "havo/vwo", bouw: "bovenbouw",
    soort: "Lab",
    tekst: "Bouw een molecuul en zie de systematische naam ontstaan: hoofdketen en nummering.", zoektekst: "Bouw zelf een molecuul en zie de systematische naam ontstaan: hoofdketen, nummering en voorvoegsels. Oefen met alkanen, alkenen, alkanolen, zuren, esters en isomeren; vwo ook cis-trans en spiegelbeeld. Oefen ook met E/Z en chiraliteit.",
    plaatje: "img/naamgeving.jpg",
    bestand: "scheikunde/naamgeving/"
  },
  {
    vak: "scheikunde", onderwerp: "koolstof",
    titel: "Organische reacties",
    schooltype: "havo/vwo", bouw: "bovenbouw",
    soort: "Lab",
    tekst: "Substitutie, additie, eliminatie en kraken: kies een stof en zie welke producten ontstaan.", zoektekst: "Substitutie, additie, eliminatie, kraken en verbranding: kies een stof en zie welke producten ontstaan. Vwo: oxidatie van alkanolen. Volg de bindingsanimatie bij hydrolyse.",
    plaatje: "img/organische-reacties.jpg",
    bestand: "scheikunde/organische-reacties/"
  },
  {
    vak: "scheikunde", onderwerp: "koolstof",
    titel: "Reactiemechanismen",
    schooltype: "vwo", bouw: "bovenbouw",
    soort: "Lab",
    tekst: "Volg elektronenpijlen stap voor stap: radicaalreacties, additie en substitutie.", zoektekst: "Voor vwo: volg elektronenpijlen stap voor stap. Radicaalreacties, ionaire additie, 1,4-additie en nucleofiele substitutie, met animatie.",
    plaatje: "img/reactiemechanismen-vwo.jpg",
    bestand: "scheikunde/reactiemechanismen/"
  },
  {
    vak: "scheikunde", onderwerp: "koolstof",
    titel: "Polymeren",
    schooltype: "havo/vwo", bouw: "bovenbouw",
    soort: "Lab",
    tekst: "Maak esters, bouw additie- en condensatiepolymeren en koppel aminozuren tot een eiwit.", zoektekst: "Maak esters en splits ze weer met water. Bouw additie- en condensatiepolymeren, ontdek waarom een thermoharder niet smelt en koppel aminozuren tot een eiwit. Onderzoek elastomeren en recycling.",
    plaatje: "img/polymeren.jpg",
    bestand: "scheikunde/polymeren/"
  },
  {
    vak: "scheikunde", onderwerp: "koolstof",
    titel: "Chemie van het leven",
    schooltype: "havo/vwo", bouw: "bovenbouw",
    soort: "Lab",
    tekst: "Bouw een vet, koppel suikers tot zetmeel, vouw een eiwit en maak een streng DNA.", zoektekst: "Bouw een vet uit drie vetzuren, koppel suikers tot zetmeel, bekijk hoe een eiwit vouwt en maak de tweede streng van een stukje DNA.",
    plaatje: "img/biochemie.jpg",
    bestand: "scheikunde/biochemie/"
  },
  {
    vak: "techniek", onderwerp: "motoren",
    titel: "Verbrandingsmotoren",
    schooltype: "vmbo", mbo: true, bouw: "geen",
    soort: "Lab",
    tekst: "Kijk in een tweetakt-, viertakt- en dieselmotor en volg de slagen en de kleppen.", zoektekst: "wankelmotor. Kijk in een tweetakt-, viertakt- en dieselmotor. Volg de slagen, de kleppen en de nokkenas, en reken aan slagvolume en compressieverhouding. Volg ook vier cilinders, ontstekingsvolgorde, sportieve kleptiming en gasdrukkoppel.",
    plaatje: "img/motorenlab.jpg",
    bestand: "techniek/motorenlab/"
  },
  {
    vak: "techniek", onderwerp: "motoren",
    titel: "Elektromotoren",
    schooltype: "vmbo", mbo: true, bouw: "geen",
    soort: "Lab",
    tekst: "Kijk in een gelijkstroommotor, een borstelloze motor en een draaistroommotor.", zoektekst: "Kijk in een gelijkstroommotor, een borstelloze motor en een draaistroommotor. Oefen met de rechterhandregel, de commutator, vermogen en rendement, en zoek storingen.",
    plaatje: "img/elektromotorlab.jpg",
    bestand: "techniek/elektromotorlab/"
  },
  {
    vak: "techniek", onderwerp: "motoren",
    titel: "Stoom en warmte",
    schooltype: "beide", mbo: true, bouw: "geen",
    soort: "Lab",
    tekst: "Kijk in een stoommachine, een Stirlingmotor en een centrale. Hoe wordt warmte arbeid?", zoektekst: "compoundmachine. Kijk in een stoommachine, een Stirlingmotor en een centrale met stoomturbine. Ontdek hoe warmte arbeid wordt en reken met de energiebalans, het rendement en Carnot.",
    plaatje: "img/stoomlab.jpg",
    bestand: "techniek/stoomlab/"
  },
  {
    vak: "techniek", onderwerp: "motoren",
    titel: "Hydrauliek",
    schooltype: "vmbo", mbo: true, bouw: "geen",
    soort: "Lab",
    tekst: "Pomp een hydraulische krik op en reken met druk, kracht, debiet en snelheid.", zoektekst: "Pomp een hydraulische krik op en bedien een hefplatform met pomp, overdrukventiel, stuurventiel en cilinder. Reken met druk, kracht, debiet en snelheid.",
    plaatje: "img/hydraulieklab.jpg",
    bestand: "techniek/hydraulieklab/"
  },
  {
    vak: "techniek", onderwerp: "motoren",
    titel: "Overbrengingen",
    schooltype: "beide", mbo: true, bouw: "geen",
    soort: "Lab",
    tekst: "Laat tandwielen, een versnellingsbak en een differentieel draaien.", zoektekst: "automaat, CVT en planeetwielstel. Laat tandwielen, een versnellingsbak en een differentieel draaien. Reken met de overbrengingsverhouding, het toerental, het koppel en de snelheid van een auto.",
    plaatje: "img/transmissielab.jpg",
    bestand: "techniek/transmissielab/"
  },
  {
    vak: "techniek", onderwerp: "motoren",
    titel: "Lagers, koppelingen en mechanismen",
    schooltype: "beide", mbo: true, hogeronderwijs: true, bouw: "geen", kwaliteitsstatus: "ontwikkeling",
    soort: "Lab",
    tekst: "Laat lagers, koppelingen, stangen en een lineaire as bewegen.",
    zoektekst: "Onderzoek lagers en smering, droge plaatkoppeling, vliegwiel, vierstangen, cardankoppeling, stappenmotor en servomotor. Meet trillingen, uitlijning, vermoeiing en onderhoudstrends.",
    plaatje: "img/mechanismenlab.jpg",
    bestand: "techniek/mechanismenlab/"
  },
  {
    vak: "techniek", onderwerp: "installaties",
    titel: "Warmtepomp en koelkast",
    schooltype: "vmbo", mbo: true, bouw: "geen",
    soort: "Lab",
    tekst: "Volg het koudemiddel door een warmtepomp, een koelkast en een airco.", zoektekst: "scrollcompressor en expansieventiel. Volg het koudemiddel door een warmtepomp, een koelkast en een airco. Ontdek hoe warmte van koud naar warm gaat en reken met de energiebalans en de COP.",
    plaatje: "img/warmtepomplab.jpg",
    bestand: "techniek/warmtepomplab/"
  },
  {
    vak: "techniek", onderwerp: "installaties",
    titel: "Pompen",
    schooltype: "beide", mbo: true, hogeronderwijs: true, bouw: "bovenbouw",
    soort: "Lab",
    tekst: "Vergelijk centrifugaal-, tandwiel-, zuiger- en membraanpompen.", zoektekst: "Vergelijk centrifugaal-, tandwiel-, zuiger- en membraanpompen. Onderzoek cavitatie, debiet, opvoerhoogte en het werkpunt van pompen in serie of parallel. Voor vmbo, havo/vwo, mbo en hbo.",
    plaatje: "img/pompenlab.jpg",
    bestand: "techniek/pompenlab/"
  },
  {
    vak: "techniek", onderwerp: "automatisering",
    titel: "Perslucht en pneumatiek",
    schooltype: "beide", mbo: true, hogeronderwijs: true, bouw: "bovenbouw",
    soort: "Lab",
    tekst: "Onderzoek compressoren, cilinders en ventielen. Bouw persluchtschakelingen.", zoektekst: "Onderzoek compressoren, cilinders, ventielen en vacuüm. Bouw persluchtschakelingen en lokaliseer storingen met druk- en debietmetingen. Voor vmbo, havo/vwo, mbo en hbo.",
    plaatje: "img/pneumatieklab.jpg",
    bestand: "techniek/pneumatieklab/"
  },
  {
    vak: "techniek", onderwerp: "installaties",
    titel: "Turbines en centrales",
    schooltype: "beide", mbo: true, hogeronderwijs: true, bouw: "bovenbouw",
    soort: "Lab",
    tekst: "Volg stoom, gas en water door een turbine en onderzoek de energiebalans van centrales.", zoektekst: "Volg stoom, gas en water door een turbine. Vergelijk turbojet, turbofan en turboprop en onderzoek de energiebalans en kringloop van centrales. Voor vmbo, havo/vwo, mbo en hbo. Onderzoek warmteterugwinning en warmte-krachtkoppeling (WKK).",
    plaatje: "img/turbinelab.jpg",
    bestand: "techniek/turbinelab/"
  },
  {
    vak: "techniek", onderwerp: "productietechniek",
    titel: "Draaien, frezen en CNC",
    schooltype: "beide", mbo: true, hogeronderwijs: true, bouw: "geen",
    soort: "Lab",
    tekst: "Bedien een draaibank, freesmachine en virtuele CNC.", zoektekst: "Bewerk materiaal door te draaien, frezen, boren, tappen en slijpen. Onderzoek spanen en reken met snijsnelheid, voeding en tijd. Voor vmbo, mbo, havo/vwo en hbo.",
    plaatje: "img/verspaningslab.jpg",
    bestand: "techniek/verspaningslab/"
  },
  {
    vak: "techniek", onderwerp: "productietechniek",
    titel: "Gieten, vormen en 3D-printen",
    schooltype: "beide", mbo: true, hogeronderwijs: true, bouw: "geen",
    soort: "Lab",
    tekst: "Volg spuitgieten, extrusie, metaalvormen en 3D-printen.", zoektekst: "Onderzoek spuitgieten, extrusie, gieten, smeden, walsen, plaatbewerking, FDM, SLA en SLS. Kies een productiemethode op basis van eisen. Voor vmbo, mbo, havo/vwo en hbo. Vergelijk lasersnijden, waterstraalsnijden, lasergraveren, bouten, klinken, lijmen en zachtsolderen.",
    plaatje: "img/fabricagelab.jpg",
    bestand: "techniek/fabricagelab/"
  },
  {
    vak: "techniek", onderwerp: "productietechniek",
    titel: "Productielijn en kwaliteit",
    schooltype: "beide", mbo: true, hogeronderwijs: true, bouw: "geen",
    soort: "Lab",
    tekst: "Bouw een productielijn, los knelpunten op en bereken OEE.", zoektekst: "Sorteer, vervoer, monteer en verpak producten. Onderzoek transportbanden, pick-and-place, wachtrijen, OEE en statistische kwaliteitscontrole. Voor vmbo, mbo, havo/vwo en hbo. Onderzoek machine vision en test de reset en start van een beveiligde PLC-sorteercel.",
    plaatje: "img/productielab.jpg",
    bestand: "techniek/productielab/"
  },
  {
    vak: "techniek", onderwerp: "automatisering",
    titel: "Robotica",
    schooltype: "beide", mbo: true, hogeronderwijs: true, bouw: "geen",
    soort: "Lab",
    tekst: "Bedien een robotarm. Vergelijk robottypen en programmeer virtuele trajecten.", zoektekst: "sensorfusie, embedded systems en inverse kinematica. Robottechniek, robottypen, voorwaartse en inverse kinematica, grijpers, trajectplanning en botsingsdetectie. Voor vmbo, mbo, havo/vwo en hbo.",
    plaatje: "img/roboticalab.jpg",
    bestand: "techniek/roboticalab/"
  },
  {
    vak: "techniek", onderwerp: "automatisering",
    titel: "Regeltechniek",
    schooltype: "beide", mbo: true, hogeronderwijs: true, bouw: "geen",
    soort: "Lab",
    tekst: "Regel temperatuur, vloeistofniveau en motortoerental. Vergelijk P, PI en PID.", zoektekst: "Onderzoek open en gesloten regelkringen, aan-uitregeling, staprespons, Bodeplot, sampletijd, meetruis en regelaarontwerp. Voor vmbo, mbo, havo/vwo en hbo.",
    plaatje: "img/regeltechnieklab.jpg",
    bestand: "techniek/regeltechnieklab/"
  },
  {
    vak: "techniek", onderwerp: "automatisering",
    titel: "Storingzoeken",
    schooltype: "beide", mbo: true, hogeronderwijs: true, bouw: "geen",
    soort: "Lab",
    tekst: "Meet aan defecte installaties, sluit oorzaken uit en controleer virtueel herstel.", zoektekst: "Storingen in schakelingen, elektromotoren, pneumatiek, hydrauliek, sensoren, PLC en warmtepompen. Analyseer trillingen en thermografie. Voor vmbo, mbo, havo/vwo en hbo.",
    plaatje: "img/storingsdiagnoselab.jpg",
    bestand: "techniek/storingsdiagnoselab/"
  },
  {
    vak: "techniek", onderwerp: "automatisering",
    titel: "Sensoren en meettechniek",
    schooltype: "vmbo", mbo: true, hogeronderwijs: true, bouw: "geen",
    soort: "Lab",
    tekst: "Meet druk, temperatuur, debiet en niveau met sensoren. Vergelijk instrumenten en zoek meetfouten.", zoektekst: "Virtuele meetwerkplaats met dertien meetmodules: druk, temperatuur (Pt100, thermokoppel), debiet (Coriolis), niveau, kracht en massa, positie, encoders, trillingen, oscilloscoop, 4-20 mA-meetsignalen, meetonzekerheid en kalibratie, P&ID en meetkringen, analyse en optische afstand. Simuleer offset, drift, ruis en hysterese. Industriële meettechniek voor vmbo, mbo en hbo.",
    plaatje: "img/industriele-meettechniek.jpg",
    bestand: "techniek/industriele-meettechniek/"
  },
  {
    vak: "techniek", onderwerp: "automatisering",
    titel: "Besturen met een PLC",
    schooltype: "vmbo", mbo: true, bouw: "geen",
    soort: "Lab",
    tekst: "Bedien een transportband, een tank en een pers met een PLC en zoek storingen.", zoektekst: "PLC-sequenties en embedded systems. Bedien een transportband, een tank met pomp en een pers met een PLC. Lees het contactplan, leer zelfhouding en timers, en zoek storingen met de LED's.",
    plaatje: "img/plclab.jpg",
    bestand: "techniek/plclab/"
  },
  {
    vak: "techniek", onderwerp: "automatisering",
    titel: "Logische schakelingen",
    schooltype: "havo/vwo", bouw: "bovenbouw",
    soort: "Lab",
    tekst: "EN, OF, NOR en NAND op het systeembord. Daarna waarheidstabellen en Booleaanse algebra.", zoektekst: "EN, OF, NOR en NAND op het systeembord, met sensoren, comparator, geheugencel en teller. Daarna Booleaanse algebra: waarheidstabellen, De Morgan en de opteller.",
    plaatje: "img/logische-schakelingen.jpg",
    bestand: "techniek/logische-schakelingen/"
  },
  {
    vak: "techniek", onderwerp: "verbinden",
    titel: "Lassen",
    schooltype: "vmbo", mbo: true, bouw: "geen",
    soort: "Lab",
    tekst: "Bekijk MIG/MAG-, TIG-, elektrode- en puntlassen. Leer veilig lassen.", zoektekst: "lasnaadfouten en inspectie. Bekijk MIG/MAG-lassen, TIG-lassen, elektrodelassen en puntlassen. Herken de methodes, reken met de warmte-inbreng en leer veilig lassen en lasfouten herkennen.",
    plaatje: "img/laslab.jpg",
    bestand: "techniek/laslab/"
  },
  {
    vak: "techniek", onderwerp: "basis",
    titel: "Gereedschap en machines", soort: "Lab",
    schooltype: "beide", bouw: "onderbouw", kwaliteitsstatus: "ontwikkeling",
    tekst: "Herken en kies gereedschap, zet de werkvolgorde goed en werk veilig aan de machines.",
    zoektekst: "Gereedschap herkennen en kiezen: duimstok, rolmaat, schuifmaat, winkelhaak, kraspen, centerpons, lijmklem, bankschroef, fijnzaag, ijzerzaag, figuurzaag, vijl, rasp, schroevendraaier, klauwhamer, combinatietang en accuboormachine. Werkvolgorde van een klus. Machines in het technieklokaal: kolomboormachine, lintzaag, figuurzaagmachine, schuurmachine, bankslijpmachine, draaibank en soldeerstation. Veilig werken in de werkplaats met gebodsborden en noodstop.",
    plaatje: "img/gereedschap.jpg",
    bestand: "techniek/gereedschap/index.html"
  },
  {
    vak: "techniek", onderwerp: "basis",
    titel: "Technisch tekenen", soort: "Lab",
    schooltype: "beide", bouw: "onderbouw", kwaliteitsstatus: "ontwikkeling",
    tekst: "Teken aanzichten van blokjesmodellen en werk met maatlijnen, schaal en doorsneden.",
    zoektekst: "Vooraanzicht, zijaanzicht, bovenaanzicht, isometrisch tekenen, ruimtelijk inzicht, maatlijn, schaal, doorsnede.",
    plaatje: "img/technisch-tekenen.jpg",
    bestand: "techniek/technisch-tekenen/index.html"
  },
  {
    vak: "techniek", onderwerp: "basis",
    titel: "Papieren brug", soort: "Lab",
    schooltype: "beide", bouw: "onderbouw", kwaliteitsstatus: "ontwikkeling",
    tekst: "Ontwerp een brug van één vel papier, test hem en maak hem beter.",
    zoektekst: "Ontwerpcyclus, programma van eisen, profiel, druk en trek, prototype, testen, practicum, docentkaart, rubriek.",
    plaatje: "img/papieren-brug.jpg",
    bestand: "techniek/papieren-brug/index.html"
  },
  {
    vak: "techniek", onderwerp: "basis",
    titel: "Materialen kiezen en verbinden", soort: "Lab",
    schooltype: "beide", bouw: "onderbouw", kwaliteitsstatus: "ontwikkeling",
    tekst: "Test materialen, kies er een bij een product en verbind ze op de goede manier.",
    zoektekst: "Hout, metaal, kunststof, glas, composiet, eigenschappen, schroeven, spijkeren, lijmen, klinken, solderen, lassen.",
    plaatje: "img/materialen-verbinden.jpg",
    bestand: "techniek/materialen-verbinden/index.html"
  },
  {
    vak: "techniek", onderwerp: "basis",
    titel: "Eerste stroomkringen", soort: "Lab",
    schooltype: "beide", bouw: "onderbouw", kwaliteitsstatus: "ontwikkeling",
    tekst: "Kijk in een zaklamp en een fietslamp, meet de spanning en zoek de storing.",
    zoektekst: "Zaklamp, fietslamp, batterij, schakelaar, gesloten stroomkring, geleider, isolator, voltmeter, ampèremeter, storing zoeken.",
    plaatje: "img/instap-elektriciteit.jpg",
    bestand: "techniek/instap-elektriciteit/index.html"
  },
  {
    vak: "techniek", onderwerp: "basis",
    titel: "Veilig werken en practicummateriaal",
    schooltype: "beide", bouw: "onderbouw",
    soort: "Lab",
    tekst: "Zoek de gevaren in het lokaal, leer de namen van glaswerk en stel de gasbrander in.", zoektekst: "Zoek de gevaren in het practicumlokaal, leer de veiligheidsmiddelen en de namen van glaswerk: maatcilinder, bekerglas, erlenmeyer, kookkolf, reageerbuis, statief en driepoot. Bouw opstellingen en stel de gasbrander in: gele pauzevlam, blauwe vlam en ruisende vlam.",
    plaatje: "img/veilig-werken.jpg",
    bestand: "natuurkunde/veilig-werken/index.html"
  },
  {
    vak: "techniek", onderwerp: "basis",
    titel: "Schakelingen bouwen",
    schooltype: "beide", bouw: "beide", mobiel: false,
    soort: "Simulatie",
    tekst: "Bouw een schakeling met batterijen, lampjes, weerstanden en meters. Zie de stroom lopen.", zoektekst: "Bouw je eigen schakeling met batterijen, lampjes, weerstanden, sensoren en meters. Je ziet de elektronen stromen.",
    plaatje: "img/schakelingenlab.jpg",
    bestand: "natuurkunde/schakelingenlab/schakelingenlab.html"
  },
  {
    vak: "techniek", onderwerp: "basis",
    titel: "Practicum elektriciteit",
    schooltype: "vmbo", bouw: "beide", mobiel: false,
    soort: "Oefenen",
    tekst: "Opdrachten bij Schakelingen bouwen: bouw na, ontwerp zelf en meet spanning en stroom.", zoektekst: "Opdrachten bij Schakelingen bouwen: bouw na volgens een schema, ontwerp zelf een schakeling en meet spanning en stroom.",
    plaatje: "img/practicum.jpg",
    bestand: "natuurkunde/schakelingenlab/practicum.html"
  },
  {
    vak: "techniek", onderwerp: "basis",
    titel: "Materiaaleigenschappen",
    schooltype: "beide", bouw: "beide",
    soort: "Lab",
    tekst: "Cohesie, adhesie en capillaire werking. Voor havo/vwo ook rek, spanning en elasticiteitsmodulus.",
    plaatje: "img/materialenlab.jpg",
    bestand: "natuurkunde/materialenlab.html"
  },
  {
    vak: "techniek", onderwerp: "bouwtechniek",
    titel: "Bruggen en constructies",
    schooltype: "vmbo", bouw: "bovenbouw",
    soort: "Lab",
    tekst: "Bouw een brug of balk. Zie welke delen op trek en op druk worden belast.", zoektekst: "Bouw een vakwerkbrug, een tuibrug of een balk. Zie welke delen op trek en op druk worden belast, ontdek waarom driehoeken stevig zijn en kies het juiste materiaal.",
    plaatje: "img/constructielab.jpg",
    bestand: "natuurkunde/constructielab/"
  },
  {
    vak: "techniek", onderwerp: "bouwtechniek",
    titel: "Hefbomen en katrollen",
    schooltype: "vmbo/havo", bouw: "bovenbouw",
    soort: "Lab",
    tekst: "Verplaats een grote last met een kleine kracht. Oefen met momenten, hefbomen en katrollen.", zoektekst: "Onderzoek hoe je met een kleine kracht een grote last verplaatst. Oefen met momenten, zwaartepunten, hefbomen en katrollen. Voor havo ook met hefbomen in je lichaam: arm, voet, nek en kaak.",
    plaatje: "img/hefbomen-katrollen.jpg",
    bestand: "natuurkunde/hefbomen-katrollen.html"
  },
  {
    vak: "hoger-onderwijs", onderwerp: "organische-chemie",
    titel: "Stereochemie",
    schooltype: "hoger", bouw: "geen",
    soort: "Lab",
    tekst: "Draai moleculen in 3D en ontdek of een stereocentrum R of S is.", zoektekst: "Draai moleculen in 3D, geef de groepen een prioriteit en ontdek of een stereocentrum R of S is. Met spiegelbeelden en wig-streeptekeningen. Voor het eerste jaar hbo/wo.",
    plaatje: "img/stereolab.jpg",
    bestand: "hoger-onderwijs/stereolab/"
  },
  {
    vak: "hoger-onderwijs", onderwerp: "organische-chemie",
    titel: "Conformaties",
    schooltype: "hoger", bouw: "geen",
    soort: "Lab",
    tekst: "Draai om een C–C-binding en zie de Newman-projectie. Klap de stoel van cyclohexaan om.", zoektekst: "Draai om een C–C-binding en zie de Newman-projectie en de energie meelopen. Klap de stoel van cyclohexaan om: axiaal, equatoriaal en 1,3-diaxiale spanning. Voor het eerste jaar hbo/wo.",
    plaatje: "img/conformaties.jpg",
    bestand: "hoger-onderwijs/conformaties/"
  },
  {
    vak: "hoger-onderwijs", onderwerp: "organische-chemie",
    titel: "Substitutie en eliminatie (SN1, SN2, E1, E2)",
    schooltype: "hoger", bouw: "geen",
    soort: "Lab",
    tekst: "SN1, SN2, E1 of E2? Voorspel wat er gebeurt en bekijk het mechanisme stap voor stap.", zoektekst: "SN1, SN2, E1 of E2? Kies een alkylhalogenide en een reagens, voorspel wat er gebeurt en bekijk het mechanisme stap voor stap. Voor het eerste jaar hbo/wo.",
    plaatje: "img/reactiemechanismen.jpg",
    bestand: "hoger-onderwijs/reactiemechanismen/"
  },
  {
    vak: "hoger-onderwijs", onderwerp: "organische-chemie",
    titel: "Spectroscopie",
    schooltype: "hoger", bouw: "geen",
    soort: "Lab",
    tekst: "¹H-NMR en IR: voorspel de signalen uit de structuur, en welk molecuul past bij een spectrum?", zoektekst: "¹H-NMR en IR: voorspel uit de structuur de signalen, integratie, splitsing en IR-banden. Daarna andersom: welk molecuul past bij het spectrum? Voor het eerste jaar hbo/wo.",
    plaatje: "img/spectroscopie.jpg",
    bestand: "hoger-onderwijs/spectroscopie/"
  },
  {
    vak: "hoger-onderwijs", onderwerp: "organische-chemie",
    titel: "Additie aan alkenen",
    schooltype: "hoger", bouw: "geen",
    soort: "Lab",
    tekst: "Voorspel het product van een additie aan een alkeen en bekijk het mechanisme als animatie.", zoektekst: "HBr, water, Br₂, H₂ of BH₃ aan een alkeen: voorspel het product, Markovnikov of niet, syn of anti. Bekijk het mechanisme als animatie, stap voor stap. Voor het eerste jaar hbo/wo.",
    plaatje: "img/additie.jpg",
    bestand: "hoger-onderwijs/additie/"
  },
  {
    vak: "hoger-onderwijs", onderwerp: "organische-chemie",
    titel: "Aromatische substitutie",
    schooltype: "hoger", bouw: "geen",
    soort: "Lab",
    tekst: "Bromeren, nitreren en Friedel-Crafts aan benzeen. Waarom ortho/para of meta?", zoektekst: "Bromeren, nitreren en Friedel-Crafts aan benzeen. Bekijk het σ-complex als animatie en ontdek waarom een groep naar ortho/para of naar meta stuurt. Voor het eerste jaar hbo/wo.",
    plaatje: "img/aromatische-substitutie.jpg",
    bestand: "hoger-onderwijs/aromatische-substitutie/"
  },
  {
    vak: "hoger-onderwijs", onderwerp: "mechanica",
    titel: "Bewegingsvergelijkingen",
    schooltype: "hoger", bouw: "geen",
    soort: "Lab", kwaliteitsstatus: "ontwikkeling",
    tekst: "Stel de wet van Newton op voor looping, bocht, raket en luchtweerstand en los hem op.",
    zoektekst: "Tweede wet van Newton als differentiaalvergelijking, plaatsvector, tangentiële en normale versnelling, vrijlichaamsschema, statische en kinetische wrijving, katrol, eindsnelheid, tijdconstante, looping, verhoogde bocht, raketvergelijking van Tsiolkovski, coriolis en schijnkrachten. Mechanica en natuurkunde voor hbo en wo.",
    plaatje: "img/bewegingsvergelijkingen.jpg",
    bestand: "hoger-onderwijs/bewegingsvergelijkingen/index.html"
  },
  {
    vak: "hoger-onderwijs", onderwerp: "mechanica",
    titel: "Potentiële energie en stabiliteit",
    schooltype: "hoger", bouw: "geen",
    soort: "Lab", kwaliteitsstatus: "ontwikkeling",
    tekst: "Lees uit een energiediagram waar een deeltje kan komen, hoe snel en of het stabiel is.",
    zoektekst: "Arbeid als integraal, lijnintegraal, conservatieve kracht, potentiaal, gradiënt, keerpunt, stabiel en labiel evenwicht, kleine trillingen, effectieve potentiaal, centrale kracht, massamiddelpunt. Mechanica en natuurkunde voor hbo en wo.",
    plaatje: "img/potentiele-energie.jpg",
    bestand: "hoger-onderwijs/potentiele-energie/index.html"
  },
  {
    vak: "hoger-onderwijs", onderwerp: "mechanica",
    titel: "Draaien van starre lichamen",
    schooltype: "hoger", bouw: "geen",
    soort: "Lab", kwaliteitsstatus: "ontwikkeling",
    tekst: "Laat vormen rollen, trek gewichten naar binnen en ontdek waarom een gyroscoop niet omvalt.",
    zoektekst: "Starre lichamen, rotatie, traagheidsmoment, stelling van Steiner, moment, koppel, hoekversnelling, katrol met massa, rollen zonder slippen, rotatie-energie, impulsmoment, gyroscoop, precessie. Mechanica en natuurkunde voor hbo en wo.",
    plaatje: "img/rotatie.jpg",
    bestand: "hoger-onderwijs/rotatie/index.html"
  },
  {
    vak: "hoger-onderwijs", onderwerp: "mechanica",
    titel: "Statica",
    schooltype: "hoger", bouw: "geen",
    soort: "Lab", kwaliteitsstatus: "ontwikkeling",
    tekst: "Bereken steunkrachten, V-lijn en M-lijn, vakwerken, een ladder en een touw om een paal.",
    zoektekst: "Evenwicht, moment, koppel, steunpunt, reactiekrachten, verdeelde belasting, dwarskracht, buigend moment, ligger, inklemming, vakwerk, knooppuntmethode, snedemethode, Ritter, droge wrijving, capstan, Euler-Eytelwein. Werktuigbouwkunde, bouwkunde en civiele techniek. Mechanica en natuurkunde voor hbo en wo.",
    plaatje: "img/statica.jpg",
    bestand: "hoger-onderwijs/statica/index.html"
  },
  {
    vak: "hoger-onderwijs", onderwerp: "mechanica",
    titel: "Sterkteleer",
    schooltype: "hoger", bouw: "geen",
    soort: "Lab", kwaliteitsstatus: "ontwikkeling",
    tekst: "Houdt het of breekt het? Reken aan trek, buiging, torsie, knik en de cirkel van Mohr.",
    zoektekst: "Mechanica van materialen, spanning, rek, elasticiteitsmodulus, Hooke, vloeigrens, thermische spanning, buigspanning, oppervlaktetraagheidsmoment, I-profiel, doorbuiging, afschuiving, bout, torsie, wringing, knik, Euler, hoofdspanning. Werktuigbouwkunde, bouwkunde en civiele techniek. Mechanica en natuurkunde voor hbo en wo.",
    plaatje: "img/sterkteleer.jpg",
    bestand: "hoger-onderwijs/sterkteleer/index.html"
  },
  {
    vak: "hoger-onderwijs", onderwerp: "mechanica",
    titel: "Demping, koppeling en Lagrange",
    schooltype: "hoger", bouw: "geen",
    soort: "Lab", kwaliteitsstatus: "ontwikkeling",
    tekst: "Van uitdempen en resonantie tot L = T − U, met een dubbele slinger die chaotisch wordt.",
    zoektekst: "Gedempte trilling, kritische demping, decrement, resonantie, gekoppelde trillingen, eigenmodes, zweving, lagrangiaan, Euler-Lagrange, kleinste actie, analytische mechanica, Noether, behoudswet, dubbele slinger, chaos. Mechanica en natuurkunde voor hbo en wo.",
    plaatje: "img/trillingen-en-lagrange.jpg",
    bestand: "hoger-onderwijs/trillingen-en-lagrange/index.html"
  },
  {
    vak: "hoger-onderwijs", onderwerp: "atoombouw",
    titel: "Orbitalen en elektronenconfiguratie",
    schooltype: "hoger", bouw: "geen",
    soort: "Lab",
    tekst: "Bouw atomen op, elektron voor elektron, en draai de orbitalen in 3D.", zoektekst: "Bouw atomen en ionen op, elektron voor elektron, en draai de orbitalen in 3D. Oefen met kwantumgetallen, de vulvolgorde, de regel van Hund en de edelgasnotatie. Voor het eerste jaar hbo/wo.",
    plaatje: "img/orbitallab.jpg",
    bestand: "hoger-onderwijs/orbitallab/"
  },
  {
    vak: "hoger-onderwijs", onderwerp: "digitale-techniek",
    titel: "Digitale techniek",
    schooltype: "hoger", bouw: "geen",
    soort: "Lab",
    tekst: "Talstelsels, Karnaugh-diagrammen, flipflops, tellers en toestandsdiagrammen.", zoektekst: "Talstelsels, Karnaugh-diagrammen, flipflops, tellers en toestandsdiagrammen. Vereenvoudig zelf en zie de groepen. Voor het eerste jaar hbo/wo.",
    plaatje: "img/digitale-techniek.jpg",
    bestand: "techniek/logische-schakelingen/index.html?niveau=3"
  },
  {
    vak: "hoger-onderwijs", onderwerp: "thermodynamica",
    titel: "Kinetische gastheorie",
    schooltype: "hoger", bouw: "geen",
    soort: "Lab", kwaliteitsstatus: "ontwikkeling",
    tekst: "Van botsende moleculen naar druk, temperatuur en snelheid, met Maxwell-Boltzmann.", zoektekst: "Druk uit botsingen, rms-snelheid, snelheidsverdeling van Maxwell-Boltzmann, equipartitie, vrijheidsgraden, warmtecapaciteit Cv en Cp, gamma en gemiddelde vrije weglengte. Thermodynamica voor het eerste jaar hbo/wo.",
    plaatje: "img/kinetische-gastheorie.jpg",
    bestand: "hoger-onderwijs/kinetische-gastheorie/index.html"
  },
  {
    vak: "hoger-onderwijs", onderwerp: "thermodynamica",
    titel: "Kringprocessen",
    schooltype: "hoger", bouw: "geen",
    soort: "Lab", kwaliteitsstatus: "ontwikkeling",
    tekst: "Volg warmte en arbeid in het (p,V)-diagram en reken aan Carnot, Otto en Diesel.", zoektekst: "Eerste hoofdwet, arbeid als oppervlakte, isobaar, isochoor, isotherm, adiabaat, kringproces, rendement, Carnot, Stirling, Otto, Diesel, warmtepomp, koelkast en COP. Thermodynamica voor het eerste jaar hbo/wo.",
    plaatje: "img/kringprocessen.jpg",
    bestand: "hoger-onderwijs/kringprocessen/index.html"
  },
  {
    vak: "hoger-onderwijs", onderwerp: "thermodynamica",
    titel: "Entropie",
    schooltype: "hoger", bouw: "geen",
    soort: "Lab", kwaliteitsstatus: "ontwikkeling",
    tekst: "Tel mogelijkheden en reken met de tweede hoofdwet: waarom gaat het nooit vanzelf terug?", zoektekst: "Tweede hoofdwet, entropie, microtoestanden, Boltzmann, Clausius, omkeerbaar en onomkeerbaar, mengen, smelten, uitzetten, Carnot, TS-diagram, verloren arbeid en exergie. Thermodynamica voor het eerste jaar hbo/wo.",
    plaatje: "img/entropie.jpg",
    bestand: "hoger-onderwijs/entropie/index.html"
  },
  {
    vak: "hoger-onderwijs", onderwerp: "thermodynamica",
    titel: "Fasediagrammen",
    schooltype: "hoger", bouw: "geen",
    soort: "Lab", kwaliteitsstatus: "ontwikkeling",
    tekst: "Sleep door het diagram van water en CO₂, van tripelpunt tot kritiek punt en destillatie.", zoektekst: "Fasediagram, tripelpunt, kritiek punt, superkritisch, dampdruk, Clausius-Clapeyron, Gibbsenergie, Van der Waals, faseregel, Raoult, hefboomregel en destillatie. Thermodynamica voor het eerste jaar hbo/wo.",
    plaatje: "img/fasediagrammen.jpg",
    bestand: "hoger-onderwijs/fasediagrammen/index.html"
  },
  {
    vak: "hoger-onderwijs", onderwerp: "elektromagnetisme",
    titel: "Wet van Gauss",
    schooltype: "hoger", bouw: "geen",
    soort: "Lab", kwaliteitsstatus: "ontwikkeling",
    tekst: "Tel velden op, sleep een gesloten vlak om ladingen en bereken het veld van bol, draad en plaat.", zoektekst: "Elektrisch veld, superpositie, flux, wet van Gauss, geladen bol, lijnlading, vlaklading, geleider, kooi van Faraday. Elektromagnetisme voor het eerste jaar hbo/wo.",
    plaatje: "img/wet-van-gauss.jpg",
    bestand: "hoger-onderwijs/wet-van-gauss/index.html"
  },
  {
    vak: "hoger-onderwijs", onderwerp: "elektromagnetisme",
    titel: "Potentiaal en condensatoren",
    schooltype: "hoger", bouw: "geen",
    soort: "Lab", kwaliteitsstatus: "ontwikkeling",
    tekst: "Van hoogtelijnen van spanning naar platen, diëlektricum, serie en parallel, en energie.", zoektekst: "Elektrische potentiaal, arbeid, equipotentiaallijnen, gradiënt, capaciteit, plaatcondensator, diëlektricum, serie, parallel, energie, coaxkabel. Elektromagnetisme voor het eerste jaar hbo/wo.",
    plaatje: "img/potentiaal-en-condensator.jpg",
    bestand: "hoger-onderwijs/potentiaal-en-condensator/index.html"
  },
  {
    vak: "hoger-onderwijs", onderwerp: "elektromagnetisme",
    titel: "Magnetisch veld van stromen",
    schooltype: "hoger", bouw: "geen",
    soort: "Lab", kwaliteitsstatus: "ontwikkeling",
    tekst: "Verschuif stroomdraden, loop een kring met Ampère en bouw een spoel. Hoe sterk is het veld?", zoektekst: "Biot-Savart, wet van Ampère, rechte draad, winding, solenoïde, toroïde, coaxkabel, kracht tussen draden, magnetisch moment, draaimoment. Elektromagnetisme voor het eerste jaar hbo/wo.",
    plaatje: "img/magnetisch-veld-van-stromen.jpg",
    bestand: "hoger-onderwijs/magnetisch-veld-van-stromen/index.html"
  },
  {
    vak: "hoger-onderwijs", onderwerp: "elektromagnetisme",
    titel: "Inductie en zelfinductie",
    schooltype: "hoger", bouw: "geen",
    soort: "Lab", kwaliteitsstatus: "ontwikkeling",
    tekst: "Laat de flux veranderen en volg spanning, stroom, kracht en energie, tot en met de LC-kring.", zoektekst: "Wet van Faraday, wet van Lenz, inductiespanning, staaf op rails, generator, zelfinductie, RL-kring, tijdconstante, transformator, LC-kring, energiedichtheid. Elektromagnetisme voor het eerste jaar hbo/wo.",
    plaatje: "img/inductie-en-zelfinductie.jpg",
    bestand: "hoger-onderwijs/inductie-en-zelfinductie/index.html"
  },
  {
    vak: "hoger-onderwijs", onderwerp: "elektromagnetisme",
    titel: "Wisselstroom met complexe getallen",
    schooltype: "hoger", bouw: "geen",
    soort: "Lab", kwaliteitsstatus: "ontwikkeling",
    tekst: "Draai aan fasoren en impedanties: van spoel en condensator tot resonantie, filter en vermogen.", zoektekst: "Fasor, complexe getallen, impedantie, reactantie, RLC-kring, resonantie, kwaliteitsfactor, RC-filter, kantelfrequentie, decibel, blindvermogen, cos phi. Elektromagnetisme voor het eerste jaar hbo/wo.",
    plaatje: "img/wisselstroom-complex.jpg",
    bestand: "hoger-onderwijs/wisselstroom-complex/index.html"
  },
  {
    vak: "hoger-onderwijs", onderwerp: "elektromagnetisme",
    titel: "Maxwell en elektromagnetische golven",
    schooltype: "hoger", bouw: "geen",
    soort: "Lab", kwaliteitsstatus: "ontwikkeling",
    tekst: "Van een opladende condensator naar licht: vier wetten, golven, stralingsdruk en polarisatie.", zoektekst: "Wetten van Maxwell, verplaatsingsstroom, vlakke golf, dipoolstraling, Poynting, intensiteit, stralingsdruk, zonnezeil, brekingsindex, wet van Malus, polarisatie. Elektromagnetisme voor het eerste jaar hbo/wo.",
    plaatje: "img/maxwell-en-golven.jpg",
    bestand: "hoger-onderwijs/maxwell-en-golven/index.html"
  },
  {
    vak: "scheikunde", onderwerp: "zuren-basen",
    titel: "Titreren",
    schooltype: "beide", bouw: "bovenbouw",
    soort: "Lab",
    tekst: "Zoek op welke kleur een indicator heeft bij elke pH en voer zelf een titratie uit.", zoektekst: "Zoek op welke kleur een indicator heeft bij elke pH en voer zelf een titratie uit. Voor havo en vwo ook rekenen met mol, molariteit, molverhouding en massapercentage. Onderzoek in de verdieping ook de equivalentiepunten bij fosforzuur en de titratie van een zwakke base.",
    plaatje: "img/titreerlab.jpg",
    bestand: "scheikunde/titreerlab.html"
  },

  {
    vak: "scheikunde", onderwerp: "zuren-basen",
    titel: "Buffers",
    schooltype: "havo/vwo", bouw: "bovenbouw",
    soort: "Lab",
    tekst: "Onderzoek hoe buffers werken. Verander concentraties en oefen met pH-berekeningen.", zoektekst: "Onderzoek hoe buffers werken. Verander concentraties, bekijk deeltjes en grafieken en oefen met pH-berekeningen op 6-vwo-niveau. Onderzoek in het titratielab ook fosforzuur en de titratie van een zwakke base.",
    plaatje: "img/buffers.jpg",
    bestand: "scheikunde/buffers/"
  },

  {
    vak: "scheikunde", onderwerp: "zuren-basen",
    titel: "Amfolyten",
    schooltype: "havo/vwo", bouw: "bovenbouw", kwaliteitsstatus: "ontwikkeling",
    soort: "Lab",
    tekst: "Oefen hoe een amfolyt als zuur en als base reageert, met pH-berekeningen.", zoektekst: "Oefen hoe een amfolyt als zuur en als base reageert. Onderzoek protonoverdracht, fosfaatverdelingen en pH-berekeningen. Bekijk aminozuren, het iso-elektrisch punt (pI) en het zwitterion.",
    plaatje: "img/amfolyten.jpg",
    bestand: "scheikunde/amfolyten/"
  },

  {
    vak: "scheikunde", onderwerp: "elektrochemie",
    titel: "Elektrochemie",
    schooltype: "havo/vwo", bouw: "bovenbouw",
    soort: "Lab", tekst: "Bouw cellen, accu's en brandstofcellen en kijk hoe elektronen en ionen bewegen.", zoektekst: "Bouw cellen, accu's en brandstofcellen en kijk hoe elektronen en ionen bewegen. Oefen met halfreacties, bronspanning, energiedichtheid en examenopgaven.",
    plaatje: "img/elektrochemielab.jpg",
    bestand: "scheikunde/elektrochemielab/"
  },
  {
    vak: "scheikunde", onderwerp: "elektrochemie",
    titel: "Redoxreacties",
    schooltype: "havo/vwo", bouw: "bovenbouw", kwaliteitsstatus: "ontwikkeling",
    soort: "Lab",
    tekst: "Zie elektronen van reductor naar oxidator gaan en stel redoxreacties op.", zoektekst: "Zie de elektronen van de reductor naar de oxidator gaan. Zoek met de redoxtabel de sterkste oxidator en reductor en stel totaalreacties op, ook in zuur milieu.",
    plaatje: "img/redox.jpg",
    bestand: "scheikunde/redox/"
  },

  {
    vak: "scheikunde", onderwerp: "biochemie",
    titel: "Enzymen",
    schooltype: "havo/vwo", bouw: "bovenbouw",
    soort: "Lab",
    tekst: "Kijk hoe enzymen substraat omzetten. Verander temperatuur en pH en voeg een remmer toe.", zoektekst: "Kijk hoe enzymen substraat omzetten. Verander temperatuur en pH, voeg een remmer toe en oefen met energiediagrammen, grafieken en examenopgaven. Vergelijk competitieve en niet-competitieve remming. Zet een enzym aan of uit via de allosterische plek en volg een keten met eindproductremming (terugkoppeling). Cofactor, co-enzym, metaalion, penicilline, antibioticum, celwand.",
    plaatje: "img/enzymlab.jpg",
    bestand: "scheikunde/enzymen/"
  },

  /* ================= Aardrijkskunde ================= */
  {
    vak: "aardrijkskunde", onderwerp: "topografie",
    titel: "Topografie",
    schooltype: "beide", bouw: "beide",
    soort: "Oefenen",
    tekst: "Wijs aan, benoem en koppel plekken in Nederland, Europa en de wereld.",
    zoektekst: "Oefen topografie met een blinde kaart: provincies en hoofdsteden, grote steden, wateren, rivieren en Waddeneilanden van Nederland; landen, hoofdsteden, zeeën, rivieren en gebergten van Europa; werelddelen, oceanen, grote landen en rivieren van de wereld. Aanwijzen, benoemen, koppelen en een toets. De docent maakt een eigen lijst als link.",
    plaatje: "img/topografie.jpg",
    bestand: "aardrijkskunde/topografie/index.html"
  },
  {
    vak: "aardrijkskunde", onderwerp: "topografie",
    titel: "Kaarten lezen",
    schooltype: "beide", bouw: "onderbouw", kwaliteitsstatus: "ontwikkeling",
    soort: "Lab",
    tekst: "Lees hoogtelijnen op echte kaarten, maak een doorsnede en reken met schaal.",
    zoektekst: "Lees hoogtelijnen op echte kaarten van de Posbank, Gulpen en Schoorl. Sleep een lijn en bekijk de doorsnede, herken steile en flauwe hellingen, reken met schaal en ontdek wat er verandert bij in- en uitzoomen. Met een leerpad van zes onderdelen.",
    plaatje: "img/kaarten-lezen.jpg",
    bestand: "aardrijkskunde/kaarten-lezen/index.html"
  },
  {
    vak: "aardrijkskunde", onderwerp: "landbouw",
    titel: "Boer in de Sahel",
    schooltype: "geen", bouw: "geen",
    soort: "Spel",
    tekst: "Leid 25 jaar een boerenfamilie in Burkina Faso en overleef droogte en slechte jaren.", zoektekst: "Leid 25 jaar een boerenfamilie in Burkina Faso. Kies je gewassen en dieren en overleef droogte en slechte jaren.",
    plaatje: "img/boerenlab.jpg",
    bestand: "aardrijkskunde/boerenlab-sahel.html"
  },
  {
    vak: "aardrijkskunde", onderwerp: "landbouw",
    titel: "Boer in Groningen",
    schooltype: "geen", bouw: "geen",
    soort: "Spel",
    tekst: "Leid 25 jaar een gemengd bedrijf op de Groninger klei. Vergelijk daarna met de Sahel.", zoektekst: "Leid 25 jaar een gemengd bedrijf op de Groninger klei, met akkerbouw en melkvee. Vergelijk daarna met de Sahel.",
    plaatje: "img/boerenlab-groningen.jpg",
    bestand: "aardrijkskunde/boerenlab-groningen.html"
  },
  {
    vak: "aardrijkskunde", onderwerp: "weer",
    titel: "Weer en klimaat",
    schooltype: "beide", bouw: "onderbouw",
    soort: "Lab",
    tekst: "Volg de lucht over een berg. Onderzoek regen, föhn, de waterkringloop en klimaten op de wereld.", zoektekst: "Volg de lucht van zee over een berg. Ontdek waar de regen valt, wat loef en lij zijn en hoe föhn ontstaat. Onderzoek de waterkringloop, vergelijk vijf regio’s op een platte kaart of een bol, met klimaatdiagrammen en Köppen-klimaten, en zoom in op watermoleculen. Oefen in een leerpad.",
    plaatje: "img/weerlab.jpg",
    bestand: "aardrijkskunde/weerlab/index.html"
  },
  {
    vak: "aardrijkskunde", onderwerp: "weer",
    titel: "Zeestromen",
    schooltype: "beide", bouw: "onderbouw", kwaliteitsstatus: "ontwikkeling",
    soort: "Lab",
    tekst: "Bekijk hoe warm de zee echt is en ontdek wat zeestromen met het klimaat doen.", zoektekst: "Volg de Golfstroom en andere warme en koude zeestromen op echte temperatuurkaarten van NASA. Vergelijk kustplaatsen op dezelfde breedte, zoals Trondheim en Iqaluit, en onderzoek waarom koud, zout water zinkt.",
    plaatje: "img/zeestromen.jpg",
    bestand: "aardrijkskunde/zeestromen/index.html"
  },
  {
    vak: "aardrijkskunde", onderwerp: "bevolking",
    titel: "Bevolking",
    schooltype: "beide", bouw: "beide",
    soort: "Lab",
    tekst: "Verander geboorte, sterfte en migratie en volg de bevolkingspiramide.", zoektekst: "Verander geboorte, sterfte en migratie. Volg leeftijdsgroepen in de bevolkingspiramide. Vergelijk fictieve scenario’s of bekijk gemeten CBS-bevolking op acht peildata tot en met 1 januari 2026.",
    plaatje: "img/bevolkingslab.jpg",
    bestand: "aardrijkskunde/bevolkingslab/index.html"
  },
  {
    vak: "aardrijkskunde", onderwerp: "bevolking",
    titel: "Wereld in cijfers",
    schooltype: "beide", bouw: "beide",
    soort: "Hulpmiddel",
    tekst: "Bekijk cijfers over Nederland, de EU en de wereld. Zet twee landen naast elkaar.", zoektekst: "Bekijk cijfers over Nederland, de EU-27 en de wereld. Vergelijk twee landen: inwoners, bevolkingsdichtheid, verstedelijking, geboorte en sterfte, bbp, neerslag, zoet water en CO₂. Vergelijk grafieken, controleer bronnen en onderzoek hoe tellers werken.",
    plaatje: "img/wereldcijferslab.jpg",
    bestand: "aardrijkskunde/wereldcijferslab/index.html"
  },
  {
    vak: "aardrijkskunde", onderwerp: "landschappen",
    titel: "Van berg tot zandkorrel",
    schooltype: "beide", bouw: "onderbouw", kwaliteitsstatus: "ontwikkeling",
    soort: "Lab",
    tekst: "Volg een steen van de bergtop naar zee. Onderzoek verwering, erosie en afzetting.",
    zoektekst: "Volg een steen van de bergtop naar zee. Onderzoek mechanische en chemische verwering, massabeweging, erosie, sediment en afzetting, V-dal en U-dal, gletsjer, fjord, delta en kust, jong en oud gebergte, grotten in kalksteen en sedimentgesteente. Met echte foto’s en een leerpad.",
    plaatje: "img/van-berg-tot-zandkorrel.jpg",
    bestand: "aardrijkskunde/van-berg-tot-zandkorrel/index.html"
  },
  {
    vak: "aardrijkskunde", onderwerp: "landschappen",
    titel: "Hoe Nederland ontstond",
    schooltype: "beide", bouw: "onderbouw", kwaliteitsstatus: "ontwikkeling",
    soort: "Lab",
    tekst: "Schuif door 11.000 jaar Nederland. Zie hoe ijs, zee, veen en mensen het land maakten.",
    zoektekst: "Schuif door 11.000 jaar Nederland met dertien landschapskaarten. Vergelijk luchtfoto en hoogtekaart van een stuwwal, terp, droogmakerij, veenpolder, duinen, stuifzand, rivierengebied en Zuid-Limburg. Hoog-Nederland en Laag-Nederland, ijstijd, löss, dekzand, zwerfsteen, kwelder, polder en bodemdaling.",
    plaatje: "img/hoe-nederland-ontstond.jpg",
    bestand: "aardrijkskunde/hoe-nederland-ontstond/index.html"
  },
  {
    vak: "aardrijkskunde", onderwerp: "duurzaamheid",
    titel: "Voetafdruk en verborgen water",
    schooltype: "beide", bouw: "onderbouw", kwaliteitsstatus: "ontwikkeling",
    soort: "Lab",
    tekst: "Doe de voetafdruktest en zie hoe groot een land zou moeten zijn.", zoektekst: "Zie op de kaart hoe groot een land zou moeten zijn en doe de voetafdruktest in aardbollen. Vergelijk de ecologische voetafdruk en biocapaciteit van veertig landen. Schat hoeveel verborgen water er nodig is voor een T-shirt of hamburger, stel een maaltijd samen en bekijk Earth Overshoot Day door de jaren. Ontdek welke landen goed leven binnen één aarde: duurzame ontwikkeling, HDI en de doelen van de VN (SDG).",
    plaatje: "img/voetafdruk.jpg",
    bestand: "aardrijkskunde/voetafdruk/index.html"
  },
  {
    vak: "aardrijkskunde", onderwerp: "duurzaamheid",
    titel: "Energietransitie",
    schooltype: "beide", bouw: "onderbouw", kwaliteitsstatus: "ontwikkeling",
    soort: "Lab",
    tekst: "Houd het licht aan, ook als het donker en windstil is. En volg koolstof in de kringloop.", zoektekst: "Zorg elk uur voor genoeg stroom voor een huis, een stad of Nederland, met echt weer. Volg de koolstofkringloop met en zonder fossiele brandstof. Voor vwo: de wereldmarkt van gas en LNG, de stroomprijs, gasvoorraden en geopolitiek van 2019 tot 2026. Volg olie, gas, kolen, zon en wind in Nederland sinds 1960 met cijfers van het CBS. Vergelijk voordelen en nadelen van zes energiebronnen, ook kernenergie en biomassa, en maak een plan voor de stroom van Nederland. Volg koolstof bij biobrandstof uit koolzaad, suikerbiet, frituurvet en algen (eerste, tweede en derde generatie, biodiesel, bio-ethanol).",
    plaatje: "img/energietransitie.jpg",
    bestand: "aardrijkskunde/energietransitie/index.html"
  },
  {
    vak: "aardrijkskunde", onderwerp: "duurzaamheid",
    titel: "Klimaattop",
    schooltype: "beide", bouw: "beide", kwaliteitsstatus: "ontwikkeling",
    soort: "Spel",
    tekst: "Zes landen, één tafel. Krijg jij ze op één lijn? En wie krijgt het laatste schip met gas?", zoektekst: "Onderhandelspel voor alleen of met de klas in groepen. Leid een klimaattop met de Europese Unie, de Verenigde Staten, China, India, olielanden en eilandstaten: verlaag de uitstoot, verdeel hulpgeld en laat iedereen voor het akkoord stemmen. Of bied in Het laatste schip op LNG en zie waar het licht uitgaat als er te weinig gas is. Over klimaatverandering, CO2 per persoon, consensus, energie en ongelijkheid.",
    plaatje: "img/klimaattop.jpg",
    bestand: "aardrijkskunde/klimaattop/index.html"
  },
  {
    vak: "aardrijkskunde", onderwerp: "duurzaamheid",
    titel: "Van grondstof tot product",
    schooltype: "beide", bouw: "onderbouw", kwaliteitsstatus: "ontwikkeling",
    soort: "Lab",
    tekst: "Volg een telefoon van mijn tot afval en ontdek wat hergebruik oplevert.", zoektekst: "Volg de productieketen van een telefoon op de wereldkaart. Ontdek welke landen koper, kobalt en lithium leveren, waar elektronisch afval blijft en wat een circulaire economie oplevert.",
    plaatje: "img/grondstof-tot-product.jpg",
    bestand: "aardrijkskunde/grondstof-tot-product/index.html"
  },
  {
    vak: "aardrijkskunde", onderwerp: "duurzaamheid",
    titel: "Waterbalans en watertekort",
    schooltype: "beide", bouw: "onderbouw", kwaliteitsstatus: "ontwikkeling",
    soort: "Lab",
    tekst: "Pomp grondwater op, vergelijk irrigatie en bouw een stuwdam. Hoe lang is er genoeg water?", zoektekst: "Pomp grondwater op en zie het zakken. Stel een waterbalans op, vergelijk geulen, sproeiers en druppelirrigatie en bouw een stuwdam. Ontdek het Aralmeer, verzilting en het verschil tussen fysiek en economisch watertekort.",
    plaatje: "img/waterbalans.jpg",
    bestand: "aardrijkskunde/waterbalans/index.html"
  },
  {
    vak: "aardrijkskunde", onderwerp: "bevolking",
    titel: "De stad",
    schooltype: "beide", bouw: "onderbouw", kwaliteitsstatus: "ontwikkeling",
    soort: "Lab",
    tekst: "Zie een echte stad groeien van 1900 tot nu en herken wijken op luchtfoto’s.", zoektekst: "Schuif door de tijd en zie Groningen groeien, gebouw voor gebouw. Herken op luchtfoto’s een oude binnenstad, wijken van rond 1900, flats, woonerven en nieuwbouw. Vergelijk verstedelijking in elf landen, met primate city en zelfbouwwijken, en knap een wijk op zonder gentrificatie.",
    plaatje: "img/de-stad.jpg",
    bestand: "aardrijkskunde/de-stad/index.html"
  },
  {
    vak: "aardrijkskunde", onderwerp: "duurzaamheid",
    titel: "Waar zet je het neer?",
    schooltype: "beide", bouw: "beide", kwaliteitsstatus: "ontwikkeling",
    soort: "Spel",
    tekst: "Zet windmolens, zonneparken en een kerncentrale op de kaart. Wie wordt er boos?", zoektekst: "Bouw op een kaart van Nederland in zeshoeken: windpark op zee, windmolens op land, zonnepark, zon op daken en kerncentrale. Houd bewoner, visser, boer, boswachter, fabriek en student tevreden en test je plan bij storm, zon en een donkere windstille dag. Over ruimtegebruik, energietransitie, belangen, inrichting en ruimtelijke ordening.",
    plaatje: "img/waar-zet-je-het.jpg",
    bestand: "aardrijkskunde/waar-zet-je-het/index.html"
  },
  {
    vak: "aardrijkskunde", onderwerp: "duurzaamheid",
    titel: "De dag van een appje",
    schooltype: "beide", bouw: "beide", kwaliteitsstatus: "ontwikkeling",
    soort: "Spel",
    tekst: "Reis mee van je telefoon naar het datacentrum. Hoeveel stroom kost een vraag aan AI?", zoektekst: "Volg een appje, een vraag aan AI, een AI-plaatje, een filmpje of een AI-video van je telefoon via wifi, zendmast en kabel naar het datacentrum en de elektriciteitscentrale. Schat hoeveel er passen in de stroom van een waterkoker, telefoon of wasmachine en bereken hoeveel windmolens heel Nederland nodig heeft. Over energie, internet, datacentra, AI en duurzaamheid.",
    plaatje: "img/dag-van-een-appje.jpg",
    bestand: "aardrijkskunde/dag-van-een-appje/index.html"
  },
  {
    vak: "aardrijkskunde", onderwerp: "landschappen",
    titel: "Rivier, kust, gletsjer en bodem",
    schooltype: "beide", bouw: "beide", kwaliteitsstatus: "ontwikkeling",
    soort: "Lab",
    tekst: "Laat een rivier buigen, een gletsjer krimpen en zand langs de kust schuiven.",
    zoektekst: "Aardrijkskunde onderzoeken. Onderzoek de rivier met bovenloop, meanders, uiterwaarden en delta, de kust met strandhoofd, duinen en zandsuppletie, gletsjers met morene en U-dal, en bodem en landbouw op zand, leem en klei. Over erosie, sedimentatie, verwering en ijstijden.",
    plaatje: "img/aardrijkskunde-verdieping.jpg",
    bestand: "aardrijkskunde/verdieping/index.html"
  },
  {
    vak: "aardrijkskunde", onderwerp: "weer",
    titel: "Weer en klimaatverandering",
    schooltype: "beide", bouw: "beide", kwaliteitsstatus: "ontwikkeling",
    soort: "Lab",
    tekst: "Stuur een front over het land en verander de hoeveelheid CO₂.",
    zoektekst: "Koufront, warmtefront, hogedrukgebied, wolken, wind en luchtdruk. Klimaatverandering met CO₂, broeikaseffect, energie van de zon, zeespiegel en landijs.",
    plaatje: "img/verdieping-weer.jpg",
    bestand: "aardrijkskunde/verdieping/index.html?thema=weer"
  },
  {
    vak: "aardrijkskunde", onderwerp: "bevolking",
    titel: "Bevolking en verhuizen",
    schooltype: "beide", bouw: "beide", kwaliteitsstatus: "ontwikkeling",
    soort: "Lab",
    tekst: "Waarom groeit een land eerst snel en later niet meer? En wie trekt naar de stad?",
    zoektekst: "Demografische transitie met geboortecijfer, sterftecijfer, leeftijdspiramide en vergrijzing. Migratie en verstedelijking met pushfactor, pullfactor, stadsrand, suburbanisatie en pendelen.",
    plaatje: "img/verdieping-bevolking.jpg",
    bestand: "aardrijkskunde/verdieping/index.html?thema=bevolking"
  },
  {
    vak: "aardrijkskunde", onderwerp: "duurzaamheid",
    titel: "Grondstoffen en wereldhandel",
    schooltype: "beide", bouw: "beide", kwaliteitsstatus: "ontwikkeling",
    soort: "Lab",
    tekst: "Volg kobalt, koper of lithium van de mijn naar je telefoon.",
    zoektekst: "Winning, raffinage en gebruik van kobalt, lithium en koper. Onderzoek een tekort, afhankelijkheid van één land, recycling, omvaren om Afrika en het Suezkanaal.",
    plaatje: "img/verdieping-handel.jpg",
    bestand: "aardrijkskunde/verdieping/index.html?thema=handel"
  },
  /* ================= Biologie ================= */
  {
    vak: "biologie", onderwerp: "cellen",
    titel: "Cellen",
    schooltype: "beide", bouw: "onderbouw",
    soort: "Lab",
    tekst: "Zoom in van organisme tot cel en stel zelf een microscoop scherp.", zoektekst: "Zoom in van organisme tot cel en ontdek de delen van een cel. Stel zelf een microscoop scherp en bekijk bacteriën, schimmels en virussen.",
    plaatje: "img/cellenlab.jpg",
    bestand: "biologie/cellen/cellenlab.html"
  },
  {
    vak: "biologie", onderwerp: "spijsvertering",
    titel: "Spijsvertering",
    schooltype: "beide", bouw: "onderbouw",
    soort: "Lab",
    tekst: "Volg je eten door het spijsverteringskanaal, in 2D of in een 3D-lichaam.", zoektekst: "Volg je eten door het spijsverteringskanaal. Bekijk de organen in 2D of in een 3D-lichaam en oefen wat elk orgaan doet.",
    plaatje: "img/spijsvertering.jpg",
    bestand: "biologie/spijsvertering/spijsverteringslab.html"
  },
  {
    vak: "biologie", onderwerp: "bloedsomloop",
    titel: "Hart en bloedsomloop",
    schooltype: "beide", bouw: "onderbouw",
    soort: "Lab",
    tekst: "Volg je bloed door hart en bloedvaten. Ontdek waar bloed uit bestaat en hoe afweer werkt.", zoektekst: "Volg je bloed door hart en bloedvaten, in een schema of in een 3D-lichaam. Ontdek waar bloed uit bestaat, hoe je afweer werkt en test jezelf.",
    plaatje: "img/bloedsomlooplab.jpg",
    bestand: "biologie/bloedsomloop/bloedsomlooplab.html"
  },
  {
    vak: "biologie", onderwerp: "voortplanting",
    titel: "Voortplanting",
    schooltype: "beide", bouw: "onderbouw",
    soort: "Lab",
    tekst: "Volg de menstruatiecyclus en de bevruchting en zie hoe een baby groeit.", zoektekst: "Bekijk de geslachtsorganen, volg de menstruatiecyclus en de bevruchting, en zie hoe een baby groeit. Ontdek hoe voorbehoedsmiddelen werken en test jezelf.",
    plaatje: "img/voortplantingslab.jpg",
    bestand: "biologie/voortplanting/voortplantingslab.html"
  },
  {
    vak: "biologie", onderwerp: "ademhaling",
    titel: "Ademhaling",
    schooltype: "beide", bouw: "beide",
    soort: "Lab",
    tekst: "Volg de lucht van je neus tot in je longblaasjes. Ontdek gaswisseling en verbranding.", zoektekst: "Volg de lucht van je neus tot in je longblaasjes, in een tekening of een 3D-lichaam. Ontdek gaswisseling en verbranding, wat roken met je longen doet en hoe dieren ademen. Met temperatuurregeling en vwo-verdieping over ventilatie, diffusie, partiële druk en hemoglobine.",
    plaatje: "img/ademhalingslab.jpg",
    bestand: "biologie/ademhaling/ademhalingslab.html"
  },
  {
    vak: "biologie", onderwerp: "ademhaling",
    titel: "Gaswisseling en hemoglobine (vwo)", soort: "Lab",
    schooltype: "vwo", bouw: "bovenbouw", kwaliteitsstatus: "ontwikkeling",
    tekst: "Van ademteug tot spiercel: kijk in een longblaasje en zie hoe hemoglobine O₂ loslaat.",
    zoektekst: "Ademhaling, longen, longblaasje, ventilatie, middenrif, tussenribspieren, longvlies, borstvlies, klaplong, respirogram, spirometer, ademvolume, vitale capaciteit, restvolume, dode ruimte, snorkel, wet van Fick, diffusie, partiële druk, astma, COPD, bronchitis, longemfyseem, kieuwen, tegenstroom, hemoglobine, myoglobine, verzadigingskromme, Bohr-effect, koolzuuranhydrase, HCO₃⁻, chemoreceptor, ademcentrum, hyperventileren.",
    plaatje: "img/ademhaling-vwo.jpg",
    bestand: "biologie/ademhaling/ademhaling-vwo.html"
  },
  {
    vak: "biologie", onderwerp: "ademhaling",
    titel: "Temperatuurregeling", soort: "Lab",
    schooltype: "beide", bouw: "bovenbouw",
    tekst: "Ontdek hoe je lichaam warm blijft bij kou en afkoelt bij warmte en sporten.",
    zoektekst: "Volg de regelkring van de hypothalamus. Onderzoek rillen, zweten, doorbloeding van de huid, vet en kleding, de warmtebalans en negatieve terugkoppeling.",
    plaatje: "img/temperatuurregeling.jpg",
    bestand: "biologie/ademhaling/temperatuurregeling.html"
  },
  {
    vak: "biologie", onderwerp: "regeling",
    titel: "Zenuwcellen en impulsen", soort: "Lab", schooltype: "havo/vwo", bouw: "bovenbouw", kwaliteitsstatus: "ontwikkeling",
    tekst: "Prikkel een axon en zie de ionpoorten werken. Wanneer ontstaat er een impuls?", zoektekst: "Neuron, dendriet, axon, myeline, insnoering van Ranvier, rustpotentiaal, actiepotentiaal, depolarisatie, repolarisatie, hyperpolarisatie, prikkeldrempel, alles-of-niets, refractaire periode, sprongsgewijze geleiding, synaps, neurotransmitter, acetylcholine, dopamine, EPSP, IPSP, summatie, MS, botox en curare, cel van Schwann, myelineschede, impulsfrequentie, neurotransmitter.",
    plaatje: "img/zenuwcellen.jpg",
    bestand: "biologie/zenuwcellen/index.html"
  },
  {
    vak: "biologie", onderwerp: "regeling",
    titel: "Hormonen en regelkringen", soort: "Lab", schooltype: "beide", bouw: "bovenbouw", kwaliteitsstatus: "ontwikkeling",
    tekst: "Zoek de hormoonklieren en stuur je bloedsuiker bij. Wat gebeurt er als er iets misgaat?", zoektekst: "Hormoon, hormoonklier, doelwitorgaan, receptor, homeostase, negatieve en positieve terugkoppeling, norm, effector, hypothalamus, hypofyse, TRH, TSH, schildklier, struma, cortisol, adrenaline, insuline, glucagon, diabetes type 1 en 2, hypo, calcium, PTH, calcitonine, osteoporose, epo, ADH, oxytocine, leptine, steroïdhormoon, second messenger, G-eiwit, cAMP, cyclus, FSH, LH, oestradiol, oestrogeen, progesteron, LH-piek, eisprong, geel lichaam, combinatiepil, inhibiting hormoon, groeifactor, gastrine, secretine, neuropeptide Y, osteocyt, botcel, zwangerschapsdiabetes, insulineresistentie, placenta, glucosetolerantietest, OGTT, nuchter, suikerziekte, bloedsuiker, bijnieren, eilandjes van Langerhans, eierstokken, teelballen, testosteron, groeihormoon, exocrien, endocrien, hormoonconcentratie.",
    plaatje: "img/hormonen.jpg",
    bestand: "biologie/hormonen/index.html"
  },
  {
    vak: "biologie", onderwerp: "regeling",
    titel: "Nieren", soort: "Lab", schooltype: "vwo", bouw: "bovenbouw", kwaliteitsstatus: "ontwikkeling",
    tekst: "Volg voorurine door de nier. Waarom plas je soms veel en soms weinig?", zoektekst: "Nier, nefron, niereenheid, glomerulus, kapsel van Bowman, ultrafiltratie, voorurine, terugresorptie, symport, antiport, secundair actief transport, lis van Henle, tegenstroom, ADH, aldosteron, renine, angiotensine, urine, ureum, dialyse, plaspil, nierstenen, osmotische waarde, eend op het ijs.",
    plaatje: "img/nieren.jpg",
    bestand: "biologie/nieren/index.html"
  },
  {
    vak: "biologie", onderwerp: "afweer",
    titel: "Afweer", soort: "Lab", schooltype: "vwo", bouw: "bovenbouw", kwaliteitsstatus: "ontwikkeling",
    tekst: "Laat een indringer binnen. Welke cellen beschermen je, en wat gebeurt er als er één ontbreekt?", zoektekst: "Afweersysteem, immuunsysteem, macrofaag, fagocytose, complement, NK-cel, MHC-I, MHC-II, antigeen, dendritische cel, T-helpercel, cytotoxische T-cel, B-cel, plasmacel, antistof, geheugencel, vaccinatie, antiserum, immuniteit, hiv, aids, antibiotica, resistentie, plasmide, bacteriofaag, allergie, IgE, histamine, hooikoorts, thymus, auto-immuunziekte, diabetes type 1, MS, reuma, kanker, immunotherapie, T-celtherapie, CAR-T, checkpointremmer, opperhuid, kiemlaag, hoornlaag, keratine, melanine, pigment, melanocyt, uv-straling, cholera, choleratoxine, coronavirus, retrovirus, reverse transcriptase, integrase, malaria, Plasmodium, malariamug, voetschimmel, schimmelinfectie, ziekte van Pfeiffer, Epstein-Barr-virus, IgM, IgG, antistoffentest, ELISA, titer.",
    plaatje: "img/afweer.jpg",
    bestand: "biologie/afweer/index.html"
  },
  {
    vak: "biologie", onderwerp: "bloedsomloop",
    titel: "Hart en bloeddruk", soort: "Lab", schooltype: "vwo", bouw: "bovenbouw", kwaliteitsstatus: "ontwikkeling",
    tekst: "Speel een hartslag langzaam af en meet de bloeddruk. Wat vertelt een ecg over je hart?", zoektekst: "Hart, hartcyclus, systole, diastole, boezem, kamer, hartkleppen, halvemaanvormige kleppen, aortaklep, harttonen, bloeddruk, bovendruk, onderdruk, manchet, kPa, mmHg, sinusknoop, AV-knoop, bundel van His, purkinjevezels, ecg, hartfilmpje, P-top, QRS, fibrilleren, aed, pacemaker, hartinfarct, kransslagader, hartminuutvolume, slagvolume, inspanning, foramen ovale, ductus Botalli, foetus, placenta, giraffe.",
    plaatje: "img/hart-en-bloeddruk.jpg",
    bestand: "biologie/hart-en-bloeddruk/index.html"
  },
  {
    vak: "biologie", onderwerp: "ecologie",
    titel: "Kringlopen en omslagpunten", soort: "Lab", schooltype: "vwo", bouw: "bovenbouw", kwaliteitsstatus: "ontwikkeling",
    tekst: "Volg koolstof en stikstof van dichtbij. Wanneer slaat een helder meer om naar troebel?", zoektekst: "Koolstofkringloop, stikstofkringloop, CO2, methaan, lachgas, broeikaseffect, GWP, sink, source, fossiele brandstof, kalk, zeeverzuring, stikstofbinding, wortelknolletjes, Rhizobium, nitrogenase, ammonificatie, nitrificatie, denitrificatie, nitraat, nitriet, ammonium, kunstmest, uitspoeling, depositie, verzuring, vermesting, heide, plaggen, eutrofiëring, algenbloei, hypoxie, dode zone, microplastics, persistent, omslagpunt, hysterese, veerkracht, terugkoppeling, koraalverbleking, permafrost, toendra, Amazone, successie, climax, kringlooplandbouw, biologische landbouw, overbevissing, visquotum, zeereservaat, gradiëntecosysteem, hormoonverstorend, bisfenol A, pcb, biologische bestrijding.",
    plaatje: "img/kringlopen.jpg",
    bestand: "biologie/kringlopen/index.html"
  },
  {
    vak: "biologie", onderwerp: "spijsvertering",
    titel: "Vertering, opname en lever", soort: "Lab", schooltype: "vwo", bouw: "bovenbouw", kwaliteitsstatus: "ontwikkeling",
    tekst: "Zie enzymen knippen, vet emulgeren en darmcellen voedingsstoffen opnemen.", zoektekst: "Vertering, voedingsstoffen, ADI, E-nummer, peristaltiek, slikreflex, maagsap, pepsine, amylase, trypsine, lipase, nuclease, gal, galzouten, emulgeren, micel, alvleesklier, twaalfvingerige darm, darmvlokken, microvilli, tight junction, symport, chylomicron, lymfevat, leverlobje, poortader, sinusoïde, glycogeen, transaminering, ureum, LDL, HDL, cholesterol, lactose-intolerantie, coeliakie, gastrine, secretine, ijzer, ferritine, heem, biliverdine, bilirubine, geelzucht, macrofaag.",
    plaatje: "img/vertering.jpg",
    bestand: "biologie/vertering/index.html"
  },
  {
    vak: "biologie", onderwerp: "afweer",
    titel: "Bloedgroepen en transplantatie", soort: "Lab", schooltype: "vwo", bouw: "bovenbouw", kwaliteitsstatus: "ontwikkeling",
    tekst: "Test een bloedgroep, geef een transfusie en ontdek waarom een orgaan wordt afgestoten.", zoektekst: "Bloedgroep, AB0, A, B, AB, 0, resus, resusfactor, antigeen, antistof, anti-D, agglutinatie, klonteren, hemolyse, transfusie, bloeddonor, Sanquin, kruisproef, codominant, multipele allelen, resuskindje, resusziekte, placenta, HLA, MHC, transplantatie, afstoting, stamcellen, beenmerg, donor, orgaandonatie.",
    plaatje: "img/bloedgroepen.jpg",
    bestand: "biologie/bloedgroepen/index.html"
  },
  {
    vak: "biologie", onderwerp: "bloedsomloop",
    titel: "Haarvaten, lymfe en stolling", soort: "Lab", schooltype: "vwo", bouw: "bovenbouw", kwaliteitsstatus: "ontwikkeling",
    tekst: "Laat een wond stollen, volg vocht door een haarvatwand en ontdek hoe lymfe terugkomt.", zoektekst: "Haarvat, slagader, ader, bloedvat, dekweefsel, endotheel, basale membraan, stroomsnelheid, bloedstolling, bloedplaatje, trombine, protrombine, fibrine, fibrinogeen, cascade, hemofilie, vitamine K, plasmine, weefselvloeistof, filtratiedruk, colloïd-osmotische druk, plasma-eiwit, lymfe, lymfevat, lymfeknoop, borstbuis, oedeem, elefantiasis, atherosclerose, plaque, trombose, infarct, stent, aneurysma, voorkeurskanaal, tromboplastine, weefselfactor, plaatjesfactor, stollingsfactor.",
    plaatje: "img/haarvaten.jpg",
    bestand: "biologie/haarvaten/index.html"
  },
  {
    vak: "biologie", onderwerp: "regeling",
    titel: "Zenuwstelsel en reflexen", soort: "Lab", schooltype: "beide", bouw: "bovenbouw", kwaliteitsstatus: "ontwikkeling",
    tekst: "Tik op een knie en knip een zenuw door. Wat valt uit, en wat doen je hersenen?", zoektekst: "Zenuwstelsel, hersenen, ruggenmerg, centraal, perifeer, grijze stof, witte stof, hersenschors, motorische schors, sensorische schors, Broca, Wernicke, thalamus, hypothalamus, hersenbalk, kleine hersenen, hersenstam, verlengde merg, bloed-hersenbarrière, astrocyt, reflex, reflexboog, kniepeesreflex, terugtrekreflex, schakelcel, spierspoeltje, peeslichaampje, animaal, autonoom, parasympatisch, orthosympatisch, zwervende zenuw, grensstreng, pupilreflex, drukreceptor, beroerte, dwarslaesie, Parkinson, reactietijd, beloningscentrum, dopamine, motivatie, impuls, gevoelszenuwcel, bewegingszenuwcel, grote hersenen, hersencentra, zenuw, hernia.",
    plaatje: "img/zenuwstelsel.jpg",
    bestand: "biologie/zenuwstelsel/index.html"
  },
  {
    vak: "biologie", onderwerp: "regeling",
    titel: "Zintuigen", soort: "Lab", schooltype: "beide", bouw: "bovenbouw", kwaliteitsstatus: "ontwikkeling",
    tekst: "Volg licht, geluid en aanraking tot in de zintuigcel. Wat doet je huid bij kou of zon?", zoektekst: "Zintuigen, zintuigcel, receptor, adequate prikkel, drempelwaarde, adaptatie, gewenning, oog, hoornvlies, iris, pupil, lens, accommoderen, netvlies, gele vlek, blinde vlek, staafje, kegeltje, rodopsine, kleurenblind, receptief veld, ganglioncel, optisch chiasma, gezichtsveld, stereoscopisch, diepte, oor, trommelvlies, hamer, aambeeld, stijgbeugel, slakkenhuis, haarcel, orgaan van Corti, basilair membraan, gehoorschade, decibel, evenwicht, halfcirkelvormige kanalen, macula, wagenziek, geur, smaak, tast, horizontale cel, amacriene cel, bipolaire cel, ganglioncel, contrast, laterale remming, huid, opperhuid, lederhuid, hoornlaag, kiemlaag, pigment, zweetklier, talgklier, haarspiertje, kippenvel, traanklier, wenkbrauw, pupilreflex, prikkel, bril, zonnebrand.",
    plaatje: "img/zintuigen.jpg",
    bestand: "biologie/zintuigen/index.html"
  },
  {
    vak: "biologie", onderwerp: "dna",
    titel: "Erfelijkheid", soort: "Lab", schooltype: "vmbo/havo", bouw: "beide", kwaliteitsstatus: "ontwikkeling",
    tekst: "Kruis labradors, fok een nest en onderzoek een stamboom. Wat erf je van wie?", zoektekst: "Erfelijkheid, erven, gen, genen, allel, chromosoom, chromosomen, DNA, celkern, genotype, fenotype, dominant, recessief, intermediair, homozygoot, heterozygoot, drager, kruising, kruisingsschema, vierkantenschema, monohybride, stamboom, albinisme, albino, taaislijmziekte, Huntington, hielprik, NIPT, erfelijkheidsadvies, prenataal onderzoek, mitose, meiose, reductiedeling, geslachtscel, eicel, zaadcel, bevruchting, geslachtschromosomen, X-chromosoom, Y-chromosoom, jongen of meisje, X-chromosomaal, kleurenblind, letale factor, multipele allelen, bloedgroep, recombinatie, gekoppelde genen, mutatie, labrador, erwt, Mendel. Vmbo en havo.",
    plaatje: "img/erfelijkheid.jpg",
    bestand: "biologie/erfelijkheid/index.html"
  },
  {
    vak: "biologie", onderwerp: "dna",
    titel: "DNA kopiëren en lezen", soort: "Lab", schooltype: "vwo", bouw: "bovenbouw", kwaliteitsstatus: "ontwikkeling",
    tekst: "Rits DNA open, kopieer het en lees het. Wat gaat er mis als één enzym ontbreekt?", zoektekst: "DNA, nucleotide, deoxyribose, base, adenine, thymine, cytosine, guanine, waterstofbrug, dubbele helix, histon, nucleosoom, chromatine, chromosoom, replicatie, helicase, primase, primer, DNA-polymerase, ligase, Okazaki-fragment, leidende streng, volgende streng, semi-conservatief, mtDNA, mitochondriaal DNA, PCR, Taq-polymerase, gelelektroforese, STR, DNA-profiel, vingerafdruk, verwantschap, forensisch, sequencen, ddNTP, NGS, next generation sequencing, adapter, cluster, eDNA, SNP.",
    plaatje: "img/dna-kopieren.jpg",
    bestand: "biologie/dna-kopieren/index.html"
  },
  {
    vak: "biologie", onderwerp: "dna",
    titel: "Van DNA naar eiwit", soort: "Lab", schooltype: "vwo", bouw: "bovenbouw", kwaliteitsstatus: "ontwikkeling",
    tekst: "Schrijf een gen over en volg het ribosoom. Wat doet één andere base met het eiwit?", zoektekst: "transcriptie, translatie, RNA, mRNA, pre-mRNA, tRNA, rRNA, RNA-polymerase, promotor, TATA-box, matrijsstreng, coderende streng, uracil, cap, poly-A-staart, splicing, alternatieve splicing, exon, intron, ribosoom, codon, anticodon, genetische code, startcodon, stopcodon, aminozuur, peptidebinding, eiwitsynthese, mutatie, puntmutatie, substitutie, deletie, insertie, leesraam, chromosoommutatie, inversie, duplicatie, translocatie, genoommutatie, polyploïdie, mutageen, proto-oncogen, tumorsuppressorgen, kanker, DNA-herstel, sikkelcelziekte, dystrofine, ziekte van Duchenne, Becker, exon-skipping, RNA-pleister.",
    plaatje: "img/dna-naar-eiwit.jpg",
    bestand: "biologie/dna-naar-eiwit/index.html"
  },
  {
    vak: "biologie", onderwerp: "dna",
    titel: "Genen aan en uit", soort: "Lab", schooltype: "vwo", bouw: "bovenbouw", kwaliteitsstatus: "ontwikkeling",
    tekst: "Zet een operon aan, rol DNA los en blokkeer mRNA. Waarom is een huidcel geen zenuwcel?", zoektekst: "genexpressie, genregulatie, operon, lac-operon, trp-operon, lactose, tryptofaan, operator, promotor, repressor, regulatorgen, structuurgen, transcriptiefactor, enhancer, silencer, activator, TATA-box, epigenetica, epigenoom, acetylering, methylering, histon, chromatine, heterochromatine, euchromatine, lichaampje van Barr, X-inactivatie, lapjeskat, demethylering, reset, bevruchting, genomische inprenting, imprinting, allel, differentiatie, stamcel, RNA-interferentie, miRNA, siRNA, dicer, RISC, cDNA, reverse transcriptase, microarray, knock-out.",
    plaatje: "img/genen-aan-uit.jpg",
    bestand: "biologie/genen-aan-uit/index.html"
  },
  {
    vak: "biologie", onderwerp: "dna",
    titel: "DNA veranderen en veredelen", soort: "Lab", schooltype: "vwo", bouw: "bovenbouw", kwaliteitsstatus: "ontwikkeling",
    tekst: "Knip en plak DNA, richt Cas9 op een gen en vergelijk kruisen met klonen.", zoektekst: "genetische modificatie, gmo, biotechnologie, restrictie-enzym, EcoRI, BamHI, HindIII, palindroom, plakuiteinde, sticky ends, ligase, plasmide, recombinant DNA, vector, transformatie, markergen, DNA-marker, antibioticumresistentie, kloneren, kloon, insuline, Agrobacterium, transgeen, cisgeen, weefselkweek, callus, bacteriofaag, faag, lytische cyclus, lysogene cyclus, CRISPR, Cas9, gids-RNA, PAM, spacer, repeat, knock-out, gentherapie, veredelen, kruisen, terugkruisen, stekken, enten, oculeren, geslachtelijke voortplanting, ongeslachtelijke voortplanting, genetische variatie, schimmel, spore, grauwe schimmel, polyploïdie.",
    plaatje: "img/dna-veranderen.jpg",
    bestand: "biologie/dna-veranderen/index.html"
  },
  {
    vak: "biologie", onderwerp: "ademhaling",
    titel: "Dissimilatie", soort: "Lab", schooltype: "vwo", bouw: "bovenbouw", kwaliteitsstatus: "ontwikkeling",
    tekst: "Volg glucose tot het ATP is. Wat loopt er vast als je de zuurstof weghaalt?", zoektekst: "ATP, ADP, creatinefosfaat, fosfaataccu, glycolyse, pyrodruivenzuur, NADH, NAD, FADH2, FAD, decarboxylering, acetyl-CoA, co-enzym A, citroenzuurcyclus, krebscyclus, oxaalazijnzuur, mitochondrium, matrix, ademhalingsketen, elektronentransportketen, oxidatieve fosforylering, ATP-synthase, ATP-synthetase, protonengradiënt, melkzuur, melkzuurgisting, lactaat, alcoholische gisting, ethanol, gist, aeroob, anaeroob, verbranding, vetzuur, beta-oxidatie, glycerol, aminozuur, ureum, respiratoir quotiënt, RQ, respirometer.",
    plaatje: "img/dissimilatie.jpg",
    bestand: "biologie/dissimilatie/index.html"
  },
  {
    vak: "biologie", onderwerp: "dna",
    titel: "Eiwitten in de cel", soort: "Lab", schooltype: "vwo", bouw: "bovenbouw", kwaliteitsstatus: "ontwikkeling",
    tekst: "Vouw een keten, stuur een eiwit door de cel en ruim het op. Wat gaat er mis bij warmte?", zoektekst: "eiwit, eiwitstructuur, primaire structuur, secundaire structuur, tertiaire structuur, quaternaire structuur, alfahelix, bètaplaat, zwavelbrug, waterstofbrug, ionbinding, vanderwaalskracht, vouwen, denatureren, denaturatie, chaperonne, prion, alzheimer, adreslabel, signaalpeptide, SHM, ER, endoplasmatisch reticulum, golgisysteem, transportblaasje, exocytose, endocytose, motoreiwit, microtubulus, celskelet, receptor, ubiquitine, proteasoom, lysosoom, iso-elektrisch punt, 2D-gelelektroforese, massaspectrometer.",
    plaatje: "img/eiwitten-in-de-cel.jpg",
    bestand: "biologie/eiwitten-in-de-cel/index.html"
  },
  {
    vak: "biologie", onderwerp: "beweging",
    titel: "Spieren", soort: "Lab", schooltype: "vwo", bouw: "bovenbouw", kwaliteitsstatus: "ontwikkeling",
    tekst: "Zoom in van spier tot myosinekop. Wat gebeurt er als Ca²⁺ of ATP ontbreekt?", zoektekst: "spier, skeletspier, hartspier, glad spierweefsel, dwarsgestreept, spiervezel, myofibril, sarcomeer, actine, myosine, tropomyosine, troponine, Z-lijn, A-band, I-band, H-band, calcium, ATP, sarcoplasmatisch reticulum, T-buisje, sarcolemma, acetylcholine, neuromusculaire synaps, motorisch eindplaatje, motorische eenheid, summatie, tetanus, antagonist, biceps, triceps, buigspier, strekspier, slokdarm, peristaltiek, snelle spiervezels, langzame spiervezels, myoglobine, pees, achillespees, band, bindweefsel, collageen, elastine, kraakbeen, bot, botcel, vetweefsel, tussencelstof, spiertonus, gap junction, lijkstijfheid, Duchenne.",
    plaatje: "img/spieren.jpg",
    bestand: "biologie/spieren/index.html"
  },
  {
    vak: "biologie", onderwerp: "cellen",
    titel: "Fotosynthese van dichtbij", soort: "Lab", schooltype: "vwo", bouw: "bovenbouw", kwaliteitsstatus: "ontwikkeling",
    tekst: "Volg elektronen en koolstof door een chloroplast. Wat stopt er als je iets weghaalt?", zoektekst: "fotosynthese vwo, chloroplast, thylakoïde, granum, stroma, lumen, chlorofyl, caroteen, absorptiespectrum, antennecomplex, lichtreactie, fotosysteem I, fotosysteem II, P680, P700, watersplitsing, elektronentransport, plastochinon, cytochroom, plastocyanine, ferredoxine, NADPH, ATP-synthase, cyclische fosforylering, niet-cyclische fotofosforylering, donkerreactie, calvincyclus, rubisco, ribulosedifosfaat, glyceraldehyde-3-fosfaat, koolstofassimilatie, voortgezette assimilatie, beperkende factor, bruto primaire productie, netto primaire productie, compensatiepunt, huidmondje, sluitcel, fotorespiratie, C3-plant, C4-plant, CAM-plant, PEP-carboxylase, voortgezette assimilatie, nitraat, ammonium, macronutriënt, micronutriënt, mineralen, magnesium, ijzer, molybdeen, anthocyaan, caroteen, chromoplast, bloemkleur.",
    plaatje: "img/fotosynthese-vwo.jpg",
    bestand: "biologie/fotosynthese-vwo/index.html"
  },
  {
    vak: "biologie", onderwerp: "cellen",
    titel: "Transport in planten", soort: "Lab", schooltype: "vwo", bouw: "bovenbouw", kwaliteitsstatus: "ontwikkeling",
    tekst: "Volg water van wortel tot blad. Wat gebeurt er als je een ring bast weghaalt?", zoektekst: "plant, wortel, wortelhaar, water opnemen, voedingszouten, osmose, waterpotentiaal, apoplast, symplast, endodermis, bandje van Caspari, centrale cilinder, worteldruk, guttatie, houtvat, xyleem, bastvat, floëem, zeefvat, zeefplaat, begeleidende cel, cohesie, adhesie, verdamping, transpiratie, verdampingsstroom, huidmondje, stoma, sluitcel, turgor, kalium, blad, cuticula, epidermis, palissadeparenchym, sponsparenchym, nerf, vaatbundel, sacharose, source, sink, drukstroom, ringen, CAM-plant.",
    plaatje: "img/transport-in-planten.jpg",
    bestand: "biologie/transport-in-planten/index.html"
  },
  {
    vak: "biologie", onderwerp: "planten",
    titel: "Planten: bloei en groei", soort: "Lab",
    schooltype: "vmbo/havo", bouw: "beide", kwaliteitsstatus: "ontwikkeling",
    tekst: "Ontwerp een bloem, stuur zaden op reis en laat een plant naar het licht groeien.",
    zoektekst: "Delen van de plant en de bloem, meeldraad, stamper, stuifmeel, bestuiving door insecten en wind, zelfbestuiving, kruisbestuiving, bevruchting, zaad en vrucht, zaadverspreiding, ontkieming, levenscyclus, groei, fototropie, zwaartekracht, auxine, knol, bol, uitloper, stek, geslachtelijke en ongeslachtelijke voortplanting, overwinteren, meiose, genotype en fenotype.",
    plaatje: "img/planten.jpg",
    bestand: "biologie/planten/index.html"
  },
  {
    vak: "biologie", onderwerp: "ordening-evolutie",
    titel: "Leven en ordening", soort: "Lab", schooltype: "beide", bouw: "onderbouw", kwaliteitsstatus: "ontwikkeling",
    tekst: "Wat leeft er? Bouw een cel, zoek dieren op met een zoekkaart en verdeel ze in groepen.",
    zoektekst: "Levenskenmerken, organisme, levend, dood, levenloos, stofwisseling, prikkel, ordenen, ordening, rijk, rijken, bacteriën, schimmels, planten, dieren, celkern, celwand, bladgroenkorrels, gewerveld, ongewerveld, wervelkolom, zoogdieren, vogels, reptielen, amfibieën, vissen, geleedpotigen, insecten, spinachtigen, kreeftachtigen, weekdieren, ringwormen, stekelhuidigen, neteldieren, soort, geslacht, familie, wetenschappelijke naam, Latijnse naam, determineren, determineertabel, zoekkaart, verwant.",
    plaatje: "img/ordening.jpg",
    bestand: "biologie/ordening/index.html"
  },
  {
    vak: "biologie", onderwerp: "ordening-evolutie",
    titel: "Evolutie", soort: "Lab", schooltype: "vmbo/havo", bouw: "bovenbouw", kwaliteitsstatus: "ontwikkeling",
    tekst: "Speel de jager en zie een groep kevers veranderen. Dateer een laag en lees een stamboom.",
    zoektekst: "Evolutie, fossiel, gidsfossiel, aardlaag, uitsterven, dinosaurus, variatie, mutatie, puntmutatie, genoommutatie, recombinatie, natuurlijke selectie, kunstmatige selectie, fokken, Darwin, vinken, Galapagos, berkenspanner, antibioticum, resistentie, resistente bacteriën, fitness, selectiedruk, genenpool, allelfrequentie, soortvorming, isolatie, reproductieve isolatie, populatie, stamboom, verwantschap, gemeenschappelijke voorouder, mens en chimpansee, homoloog, analoog, rudimentair, DNA vergelijken. Vmbo en havo.",
    plaatje: "img/evolutie.jpg",
    bestand: "biologie/evolutie/index.html"
  },
  {
    vak: "biologie", onderwerp: "ecologie",
    titel: "Ecosystemen",
    schooltype: "beide", bouw: "bovenbouw",
    soort: "Lab",
    tekst: "Bestuur het bos, de Noordzee of een weide met sloot. Ontdek hoe het voedselweb samenhangt.", zoektekst: "Onderzoek het bos, de Noordzee en weide met sloot. Verander licht, water en menselijk beheer en ontdek hoe voedselweb en kringlopen samenhangen.",
    plaatje: "img/ecosysteemlab.jpg",
    bestand: "biologie/ecosysteemlab.html"
  },

  {
    vak: "biologie", onderwerp: "ecologie",
    titel: "Simmier", soort: "Spel",
    schooltype: "beide", bouw: "beide", kwaliteitsstatus: "ontwikkeling",
    tekst: "Leid een mierenkolonie: verzamel voedsel, graaf gangen en sticht nieuwe kolonies.",
    zoektekst: "Mieren, ecologie, sociale insecten, werksters, soldaten, koningin, voedsel, voortplanting, paringsvlucht, tuin en nest.",
    plaatje: "img/simmier.jpg",
    bestand: "biologie/simmier/index.html"
  },

  /* ================= Oefentoetsen (alle vakken) ================= */
  {
    vak: "toetslab", onderwerp: "toetsen",
    titel: "Oefentoetsen",
    schooltype: "geen", bouw: "geen",
    soort: "Oefentoets",
    tekst: "Maak een oefentoets per onderwerp en zie per leerdoel wat je nog moet oefenen.", zoektekst: "Maak een oefentoets per onderwerp. Kies je vak, leerjaar en niveau. Na het nakijken zie je per leerdoel wat je nog moet oefenen.",
    plaatje: "img/toetslab.jpg",
    bestand: "toetslab/toetslab.html"
  },

  {
    vak: "toetslab", onderwerp: "toetsen",
    titel: "Slim leren (leerstrategieën)", schooltype: "beide", bouw: "beide",
    soort: "Lab",
    tekst: "Probeer negen leerstrategieën en ontdek het verschil tussen herkennen en zelf ophalen.", zoektekst: "Actief ophalen, gespreid leren, afwisselend oefenen, zelfuitleg, conceptmaps, uitgewerkte voorbeelden, leren van fouten, woorden en beeld (dual coding) en concrete voorbeelden. Met per strategie hoe sterk het bewijs is.",
    plaatje: "img/leerstrategieen.jpg",
    bestand: "leren/strategie/index.html"
  },
  {
    vak: "toetslab", onderwerp: "toetsen",
    titel: "Studieplanner", schooltype: "beide", bouw: "beide",
    soort: "Hulpmiddel",
    tekst: "Verdeel je leertaken over de dagen vóór je toetsen en vink af wat af is.", zoektekst: "Plan leerdoelen en gespreide herhaling met een weekbudget. Vink je sessies af en download je planning.",
    plaatje: "img/studieplanner.jpg",
    bestand: "leren/planner/index.html"
  },
  {
    vak: "toetslab", onderwerp: "toetsen",
    titel: "Toets samenstellen (voor docenten)", schooltype: "beide", bouw: "beide",
    soort: "Hulpmiddel",
    tekst: "Voor docenten: stel een toets samen uit de vragenbanken, met matrijs en correctiemodel.", zoektekst: "Voor docenten: toetsmatrijs. Selecteer en bewerk vragen. Controleer RTTI, moeilijkheid en punten en exporteer toets plus correctiemodel.",
    plaatje: "img/toetsmatrijs.jpg",
    bestand: "toetslab/matrijs/index.html"
  },

  /* ================= Presentaties (alle vakken) ================= */
  {
    vak: "presentatielab", onderwerp: "presentaties",
    titel: "Presentaties",
    schooltype: "geen", bouw: "geen",
    soort: "Presentatie",
    tekst: "Alle leerdoelen van een onderwerp dia voor dia, voor het digibord of thuis.", zoektekst: "Alle leerdoelen van een onderwerp dia voor dia, voor het digibord of om thuis te herhalen. Op sommige dia's werkt een lab echt mee.",
    plaatje: "img/presentatielab.jpg",
    bestand: "presentatielab/index.html"
  },

  /* ================= Examentrainer (centrale examens) ================= */
  {
    vak: "examentrainer", onderwerp: "examens",
    titel: "Examentrainer",
    schooltype: "vmbo", bouw: "bovenbouw",
    soort: "Oefentoets",
    tekst: "Oefen met echte examenvragen of maak een heel examen. Kijk zelf na.", zoektekst: "Oefen met echte examenvragen per onderwerp of maak een heel examen. Je kijkt zelf na met het correctievoorschrift.",
    plaatje: "img/examentrainer.jpg",
    bestand: "examentrainer/index.html"
  },
  {
    vak: "examentrainer", onderwerp: "examens",
    titel: "Examentrainer in Facet-stijl",
    schooltype: "vmbo", bouw: "bovenbouw", kwaliteitsstatus: "ontwikkeling",
    soort: "Oefentoets",
    tekst: "Maak een heel examen op de computer, met dezelfde knoppen als in Facet.", zoektekst: "Oefen voor de online examens. Maak een heel examen op de computer, met dezelfde knoppen als in Facet: rekenmachine, formulekaart, meetlat en tekenen.",
    plaatje: "img/examentrainer-digitaal.jpg",
    bestand: "examentrainer/digitaal.html"
  },

  /* ================= Proefjes (alle vakken) ================= */
  {
    vak: "proefjes", onderwerp: "proefjes",
    titel: "Proefjes",
    schooltype: "geen", bouw: "geen",
    soort: "Hulpmiddel",
    tekst: "Proefjes om echt te doen. Voorspel wat er gebeurt en ontdek waarom het werkt.", zoektekst: "Proefjes om echt te doen, thuis of in de klas. Voorspel eerst wat er gebeurt en ontdek daarna waarom het werkt.",
    plaatje: "img/proefjeslab.jpg",
    bestand: "proefjes/index.html"
  },
  /* ================= Engels (tijdelijk) ================= */
  {
    vak: "engels", onderwerp: "literatuur",
    titel: "Engelse literatuur",
    schooltype: "havo/vwo", bouw: "bovenbouw",
    soort: "Oefenen",
    tekst: "Van de Angelsaksen tot het postmodernisme, met begrippen, open vragen en een quiz.", zoektekst: "Voor vwo 6: van de Angelsaksen tot het postmodernisme. Met een overzicht, begrippen, open vragen en een quiz.",
    plaatje: "img/engelse-literatuur.jpg",
    bestand: "engels/engelse-literatuur.html"
  },

  {
    vak: "engels", onderwerp: "grammatica",
    titel: "Grammatica: alles", soort: "Lab", schooltype: "beide", bouw: "onderbouw",
    tekst: "Alle onderdelen van de Engelse grammatica in één lab. Kies een onderdeel en oefen.", zoektekst: "Alle onderdelen van de Engelse grammatica in één lab: kies een onderdeel, bekijk de uitleg en oefen in drie stappen.",
    plaatje: "img/engels-grammatica.jpg",
    bestand: "engels/grammatica/index.html"
  },

  {
    vak: "engels", onderwerp: "grammatica",
    titel: "Grammatica per onderwerp", soort: "Overzicht", schooltype: "beide", bouw: "onderbouw",
    tekst: "Kies één onderwerp: werkwoorden, woordsoorten of zinsbouw.", zoektekst: "Alle onderwerpen van de Engelse grammatica op een rij: werkwoorden, woordsoorten en zinsbouw. Elk onderwerp heeft een eigen lab.",
    plaatje: "img/engels-overzicht-grammatica.jpg",
    bestand: "engels/overzicht/grammatica.html"
  },

  {
    vak: "engels", onderwerp: "werkwoorden",
    titel: "to be: am, is, are", soort: "Lab", schooltype: "beide", bouw: "onderbouw",
    tekst: "Am, is of are? Klik aan, kies en typ de goede vorm in Engelse zinnen.",
    plaatje: "img/engels-to-be.jpg",
    bestand: "engels/grammatica/to-be.html"
  },

  {
    vak: "engels", onderwerp: "werkwoorden",
    titel: "Present simple: he, she, it + s", soort: "Lab", schooltype: "beide", bouw: "onderbouw",
    tekst: "Wanneer krijgt het werkwoord een -s, -es of -ies? Oefen in drie stappen.",
    plaatje: "img/engels-present-simple-s.jpg",
    bestand: "engels/grammatica/present-simple-s.html"
  },

  {
    vak: "engels", onderwerp: "woordsoorten",
    titel: "a of an", soort: "Lab", schooltype: "beide", bouw: "onderbouw",
    tekst: "Is het a of an? Let op de klank van het volgende woord.",
    plaatje: "img/engels-a-an.jpg",
    bestand: "engels/grammatica/a-an.html"
  },

  {
    vak: "engels", onderwerp: "werkwoorden",
    titel: "have got / has got", soort: "Lab", schooltype: "beide", bouw: "onderbouw",
    tekst: "Have got of has got? Oefen ook de vraag en de ontkenning.",
    plaatje: "img/engels-have-got.jpg",
    bestand: "engels/grammatica/have-got.html"
  },

  {
    vak: "engels", onderwerp: "werkwoorden",
    titel: "Present simple: do en does", soort: "Lab", schooltype: "beide", bouw: "onderbouw",
    tekst: "Do of does? Don’t of doesn’t? Maak vragen en ontkenningen.",
    plaatje: "img/engels-present-simple-vragen.jpg",
    bestand: "engels/grammatica/present-simple-vragen.html"
  },

  {
    vak: "engels", onderwerp: "werkwoorden",
    titel: "Present continuous", soort: "Lab", schooltype: "beide", bouw: "onderbouw",
    tekst: "Wat gebeurt er nu? Oefen am, is, are met een werkwoord op -ing.",
    plaatje: "img/engels-present-continuous.jpg",
    bestand: "engels/grammatica/present-continuous.html"
  },

  {
    vak: "engels", onderwerp: "werkwoorden",
    titel: "Present simple of continuous?", soort: "Lab", schooltype: "beide", bouw: "onderbouw",
    tekst: "Is het een gewoonte of gebeurt het nu? Kies de goede tijd.",
    plaatje: "img/engels-simple-of-continuous.jpg",
    bestand: "engels/grammatica/simple-of-continuous.html"
  },

  {
    vak: "engels", onderwerp: "werkwoorden",
    titel: "Past simple: regelmatig (-ed)", soort: "Lab", schooltype: "beide", bouw: "onderbouw",
    tekst: "Verleden tijd met -ed. Let op de spelling: played, lived, tried.",
    plaatje: "img/engels-past-simple-regelmatig.jpg",
    bestand: "engels/grammatica/past-simple-regelmatig.html"
  },

  {
    vak: "engels", onderwerp: "werkwoorden",
    titel: "Past simple: onregelmatig", soort: "Lab", schooltype: "beide", bouw: "onderbouw",
    tekst: "Went, saw, had: oefen de onregelmatige verleden tijd.",
    plaatje: "img/engels-past-simple-onregelmatig.jpg",
    bestand: "engels/grammatica/past-simple-onregelmatig.html"
  },

  {
    vak: "engels", onderwerp: "werkwoorden",
    titel: "Present perfect", soort: "Lab", schooltype: "beide", bouw: "onderbouw",
    tekst: "Have of has met het voltooid deelwoord: I have seen, she has gone.",
    plaatje: "img/engels-present-perfect.jpg",
    bestand: "engels/grammatica/present-perfect.html"
  },

  {
    vak: "engels", onderwerp: "werkwoorden",
    titel: "Toekomst: will en going to", soort: "Lab", schooltype: "beide", bouw: "onderbouw",
    tekst: "Voorspelling of plan? Kies will of going to.",
    plaatje: "img/engels-toekomst.jpg",
    bestand: "engels/grammatica/toekomst.html"
  },

  {
    vak: "engels", onderwerp: "werkwoorden",
    titel: "can, must, should", soort: "Lab", schooltype: "beide", bouw: "onderbouw",
    tekst: "Kunnen, moeten of een advies? Kies het goede hulpwerkwoord.",
    plaatje: "img/engels-can-must-should.jpg",
    bestand: "engels/grammatica/can-must-should.html"
  },

  {
    vak: "engels", onderwerp: "woordsoorten",
    titel: "Meervoud", soort: "Lab", schooltype: "beide", bouw: "onderbouw",
    tekst: "Boxes, babies, children: oefen het Engelse meervoud.",
    plaatje: "img/engels-meervoud.jpg",
    bestand: "engels/grammatica/meervoud.html"
  },

  {
    vak: "engels", onderwerp: "woordsoorten",
    titel: "some en any", soort: "Lab", schooltype: "beide", bouw: "onderbouw",
    tekst: "Some of any? Kijk of het een gewone zin, een vraag of een ontkenning is.",
    plaatje: "img/engels-some-any.jpg",
    bestand: "engels/grammatica/some-any.html"
  },

  {
    vak: "engels", onderwerp: "woordsoorten",
    titel: "much en many", soort: "Lab", schooltype: "beide", bouw: "onderbouw",
    tekst: "Veel: much of many? Kijk of je het woord kunt tellen.",
    plaatje: "img/engels-much-many.jpg",
    bestand: "engels/grammatica/much-many.html"
  },

  {
    vak: "engels", onderwerp: "woordsoorten",
    titel: "Voornaamwoorden: I, me, my", soort: "Lab", schooltype: "beide", bouw: "onderbouw",
    tekst: "I, me of my? He, him of his? Kies het goede voornaamwoord.",
    plaatje: "img/engels-voornaamwoorden.jpg",
    bestand: "engels/grammatica/voornaamwoorden.html"
  },

  {
    vak: "engels", onderwerp: "woordsoorten",
    titel: "Trappen van vergelijking", soort: "Lab", schooltype: "beide", bouw: "onderbouw",
    tekst: "Bigger of more big? Oefen de vergrotende en overtreffende trap.",
    plaatje: "img/engels-trappen.jpg",
    bestand: "engels/grammatica/trappen.html"
  },

  {
    vak: "engels", onderwerp: "zinsbouw",
    titel: "Woordvolgorde", soort: "Lab", schooltype: "beide", bouw: "onderbouw",
    tekst: "Zet de woorden in de goede volgorde: wie, doet, wat, waar, wanneer.",
    plaatje: "img/engels-woordvolgorde.jpg",
    bestand: "engels/grammatica/woordvolgorde.html"
  },

  {
    vak: "frans", onderwerp: "grammatica",
    titel: "Grammatica: alles", soort: "Lab", schooltype: "beide", bouw: "onderbouw",
    tekst: "Alle onderdelen van de Franse grammatica in één lab. Kies een onderdeel en oefen.", zoektekst: "Alle onderdelen van de Franse grammatica in één lab: kies een onderdeel, bekijk de uitleg en oefen in drie stappen.",
    plaatje: "img/frans-grammatica.jpg",
    bestand: "frans/grammatica/index.html"
  },

  {
    vak: "frans", onderwerp: "grammatica",
    titel: "Grammatica bovenbouw: alles", soort: "Lab", schooltype: "havo/vwo", bouw: "bovenbouw", kwaliteitsstatus: "ontwikkeling",
    tekst: "Zeventien onderdelen van de Franse grammatica voor de bovenbouw in één lab.", zoektekst: "Franse grammatica voor havo en vwo bovenbouw in één lab: imparfait, futur simple, conditionnel, onregelmatige werkwoorden, voornaamwoorden, vergelijken en zinsbouw.",
    plaatje: "img/frans-bovenbouw.jpg",
    bestand: "frans/grammatica/bovenbouw.html"
  },

  {
    vak: "frans", onderwerp: "grammatica",
    titel: "Grammatica per onderwerp", soort: "Overzicht", schooltype: "beide", bouw: "onderbouw",
    tekst: "Kies één onderwerp: werkwoorden, woordsoorten of zinsbouw.", zoektekst: "Alle onderwerpen van de Franse grammatica op een rij: werkwoorden, woordsoorten en zinsbouw. Elk onderwerp heeft een eigen lab.",
    plaatje: "img/frans-overzicht-grammatica.jpg",
    bestand: "frans/overzicht/grammatica.html"
  },

  {
    vak: "frans", onderwerp: "woordsoorten",
    titel: "Lidwoorden: le, la, les, un, une, des", soort: "Lab", schooltype: "beide", bouw: "onderbouw",
    tekst: "Le, la, l’ of les? Un, une of des? Oefen de Franse lidwoorden in drie stappen.",
    plaatje: "img/frans-lidwoorden.jpg",
    bestand: "frans/grammatica/lidwoorden.html"
  },

  {
    vak: "frans", onderwerp: "werkwoorden",
    titel: "être", soort: "Lab", schooltype: "beide", bouw: "onderbouw",
    tekst: "Je suis, tu es, il est … Klik aan, kies en typ de goede vorm van être.",
    plaatje: "img/frans-etre.jpg",
    bestand: "frans/grammatica/etre.html"
  },

  {
    vak: "frans", onderwerp: "werkwoorden",
    titel: "avoir", soort: "Lab", schooltype: "beide", bouw: "onderbouw",
    tekst: "J’ai, tu as, il a … Klik aan, kies en typ de goede vorm van avoir.",
    plaatje: "img/frans-avoir.jpg",
    bestand: "frans/grammatica/avoir.html"
  },

  {
    vak: "frans", onderwerp: "werkwoorden",
    titel: "Werkwoorden op -er", soort: "Lab", schooltype: "beide", bouw: "onderbouw",
    tekst: "Parler, jouer, aimer: welke uitgang hoort bij het onderwerp? Oefen in drie stappen.",
    plaatje: "img/frans-werkwoorden-er.jpg",
    bestand: "frans/grammatica/werkwoorden-er.html"
  },

  {
    vak: "frans", onderwerp: "werkwoorden",
    titel: "aller en faire", soort: "Lab", schooltype: "beide", bouw: "onderbouw",
    tekst: "Je vais, nous faisons … Oefen de vormen van aller en faire.",
    plaatje: "img/frans-aller-faire.jpg",
    bestand: "frans/grammatica/aller-faire.html"
  },

  {
    vak: "frans", onderwerp: "zinsbouw",
    titel: "Ontkenning: ne … pas", soort: "Lab", schooltype: "beide", bouw: "onderbouw",
    tekst: "Ne … pas: waar staan de twee woorden, en wanneer wordt het n’?",
    plaatje: "img/frans-ontkenning.jpg",
    bestand: "frans/grammatica/ontkenning.html"
  },

  {
    vak: "frans", onderwerp: "werkwoorden",
    titel: "Futur proche", soort: "Lab", schooltype: "beide", bouw: "onderbouw",
    tekst: "Je vais manger: zeg wat je gaat doen met aller en een werkwoord.",
    plaatje: "img/frans-futur-proche.jpg",
    bestand: "frans/grammatica/futur-proche.html"
  },

  {
    vak: "frans", onderwerp: "werkwoorden",
    titel: "Passé composé met avoir", soort: "Lab", schooltype: "beide", bouw: "onderbouw",
    tekst: "J’ai mangé, tu as fini: oefen de verleden tijd met avoir.",
    plaatje: "img/frans-passe-compose-avoir.jpg",
    bestand: "frans/grammatica/passe-compose-avoir.html"
  },

  {
    vak: "frans", onderwerp: "werkwoorden",
    titel: "Passé composé met être", soort: "Lab", schooltype: "beide", bouw: "onderbouw",
    tekst: "Je suis allé, elle est arrivée: oefen de verleden tijd met être.",
    plaatje: "img/frans-passe-compose-etre.jpg",
    bestand: "frans/grammatica/passe-compose-etre.html"
  },

  {
    vak: "frans", onderwerp: "werkwoorden",
    titel: "Imparfait", soort: "Lab", schooltype: "havo/vwo", bouw: "bovenbouw", kwaliteitsstatus: "ontwikkeling",
    tekst: "Avant, je jouais au foot: zeg hoe het vroeger was. Oefen de stam en de uitgangen.",
    plaatje: "img/frans-imparfait.jpg",
    bestand: "frans/grammatica/imparfait.html"
  },
  {
    vak: "frans", onderwerp: "werkwoorden",
    titel: "Passé composé of imparfait", soort: "Lab", schooltype: "havo/vwo", bouw: "bovenbouw", kwaliteitsstatus: "ontwikkeling",
    tekst: "Wat gebeurde er, of hoe was het? Kies de goede verleden tijd in een Franse zin.",
    plaatje: "img/frans-passe-compose-imparfait.jpg",
    bestand: "frans/grammatica/passe-compose-imparfait.html"
  },
  {
    vak: "frans", onderwerp: "werkwoorden",
    titel: "Wederkerende werkwoorden", soort: "Lab", schooltype: "beide", bouw: "onderbouw",
    tekst: "Je me lave, tu t’appelles: kies me, te, se, nous of vous.",
    plaatje: "img/frans-wederkerend.jpg",
    bestand: "frans/grammatica/wederkerend.html"
  },
  {
    vak: "frans", onderwerp: "werkwoorden",
    titel: "Werkwoorden op -ir en -re", soort: "Lab", schooltype: "havo/vwo", bouw: "bovenbouw", kwaliteitsstatus: "ontwikkeling",
    tekst: "Je finis, nous vendons: oefen de twee kleinere groepen regelmatige werkwoorden.",
    plaatje: "img/frans-werkwoorden-ir-re.jpg",
    bestand: "frans/grammatica/werkwoorden-ir-re.html"
  },
  {
    vak: "frans", onderwerp: "werkwoorden",
    titel: "Onregelmatig 1", soort: "Lab", schooltype: "havo/vwo", bouw: "bovenbouw", kwaliteitsstatus: "ontwikkeling",
    tekst: "Pouvoir, vouloir, devoir, savoir, prendre en venir: zes werkwoorden die je steeds nodig hebt.",
    plaatje: "img/frans-onregelmatig-1.jpg",
    bestand: "frans/grammatica/onregelmatig-1.html"
  },
  {
    vak: "frans", onderwerp: "werkwoorden",
    titel: "Onregelmatig 2", soort: "Lab", schooltype: "havo/vwo", bouw: "bovenbouw", kwaliteitsstatus: "ontwikkeling",
    tekst: "Mettre, dire, ouvrir, connaître, croire en meer: acht onregelmatige werkwoorden.",
    plaatje: "img/frans-onregelmatig-2.jpg",
    bestand: "frans/grammatica/onregelmatig-2.html"
  },
  {
    vak: "frans", onderwerp: "werkwoorden",
    titel: "Impératif", soort: "Lab", schooltype: "havo/vwo", bouw: "bovenbouw", kwaliteitsstatus: "ontwikkeling",
    tekst: "Écoute! Lève-toi! Geef een opdracht, een raad of een voorstel in het Frans.",
    plaatje: "img/frans-imperatif.jpg",
    bestand: "frans/grammatica/imperatif.html"
  },
  {
    vak: "frans", onderwerp: "werkwoorden",
    titel: "Futur simple", soort: "Lab", schooltype: "havo/vwo", bouw: "bovenbouw", kwaliteitsstatus: "ontwikkeling",
    tekst: "Demain, je travaillerai: zeg wat er zal gebeuren.",
    plaatje: "img/frans-futur-simple.jpg",
    bestand: "frans/grammatica/futur-simple.html"
  },
  {
    vak: "frans", onderwerp: "werkwoorden",
    titel: "Conditionnel", soort: "Lab", schooltype: "havo/vwo", bouw: "bovenbouw", kwaliteitsstatus: "ontwikkeling",
    tekst: "Je voudrais, si j’étais riche: zeg wat je zou willen of doen.",
    plaatje: "img/frans-conditionnel.jpg",
    bestand: "frans/grammatica/conditionnel.html"
  },
  {
    vak: "frans", onderwerp: "werkwoorden",
    titel: "Wederkerend: verleden tijd", soort: "Lab", schooltype: "havo/vwo", bouw: "bovenbouw", kwaliteitsstatus: "ontwikkeling",
    tekst: "Elle s’est levée, je vais me coucher: wederkerend in de verleden tijd en meer.",
    plaatje: "img/frans-wederkerend-verleden.jpg",
    bestand: "frans/grammatica/wederkerend-verleden.html"
  },

  {
    vak: "frans", onderwerp: "woordsoorten",
    titel: "Bijvoeglijk naamwoord", soort: "Lab", schooltype: "beide", bouw: "onderbouw",
    tekst: "Petit, petite of petits? Pas het bijvoeglijk naamwoord aan.",
    plaatje: "img/frans-bijvoeglijk-naamwoord.jpg",
    bestand: "frans/grammatica/bijvoeglijk-naamwoord.html"
  },

  {
    vak: "frans", onderwerp: "woordsoorten",
    titel: "Bezittelijk: mon, ma, mes", soort: "Lab", schooltype: "beide", bouw: "onderbouw",
    tekst: "Mon, ma of mes? Kijk naar het woord dat erachter staat.",
    plaatje: "img/frans-bezittelijk.jpg",
    bestand: "frans/grammatica/bezittelijk.html"
  },

  {
    vak: "frans", onderwerp: "woordsoorten",
    titel: "Meervoud", soort: "Lab", schooltype: "beide", bouw: "onderbouw",
    tekst: "Les livres, les gâteaux, les animaux: oefen het Franse meervoud.",
    plaatje: "img/frans-meervoud.jpg",
    bestand: "frans/grammatica/meervoud.html"
  },

  {
    vak: "frans", onderwerp: "woordsoorten",
    titel: "Delend lidwoord", soort: "Lab", schooltype: "beide", bouw: "onderbouw",
    tekst: "Du pain, de la salade: oefen het lidwoord voor een hoeveelheid.",
    plaatje: "img/frans-delend-lidwoord.jpg",
    bestand: "frans/grammatica/delend-lidwoord.html"
  },

  {
    vak: "frans", onderwerp: "woordsoorten",
    titel: "au, aux, du, des", soort: "Lab", schooltype: "beide", bouw: "onderbouw",
    tekst: "À + le wordt au, de + le wordt du. Oefen het samentrekken.",
    plaatje: "img/frans-a-de-lidwoord.jpg",
    bestand: "frans/grammatica/a-de-lidwoord.html"
  },
  {
    vak: "frans", onderwerp: "woordsoorten",
    titel: "Vergelijken", soort: "Lab", schooltype: "havo/vwo", bouw: "bovenbouw", kwaliteitsstatus: "ontwikkeling",
    tekst: "Plus grand que, autant de, meilleur of mieux? Vergelijk mensen en dingen.",
    plaatje: "img/frans-vergelijken.jpg",
    bestand: "frans/grammatica/vergelijken.html"
  },
  {
    vak: "frans", onderwerp: "woordsoorten",
    titel: "Bijwoord", soort: "Lab", schooltype: "havo/vwo", bouw: "bovenbouw", kwaliteitsstatus: "ontwikkeling",
    tekst: "Lent of lentement? Bon of bien? Zeg hoe iets gebeurt.",
    plaatje: "img/frans-bijwoord.jpg",
    bestand: "frans/grammatica/bijwoord.html"
  },
  {
    vak: "frans", onderwerp: "woordsoorten",
    titel: "Le, la, les, lui, leur", soort: "Lab", schooltype: "havo/vwo", bouw: "bovenbouw", kwaliteitsstatus: "ontwikkeling",
    tekst: "Je le vois, je lui parle: vervang een persoon of ding door een kort woord.",
    plaatje: "img/frans-voorwerp.jpg",
    bestand: "frans/grammatica/voorwerp.html"
  },
  {
    vak: "frans", onderwerp: "woordsoorten",
    titel: "Het woordje y", soort: "Lab", schooltype: "havo/vwo", bouw: "bovenbouw", kwaliteitsstatus: "ontwikkeling",
    tekst: "Tu vas à Paris? Oui, j’y vais. Wat vervangt y, en waar staat het?",
    plaatje: "img/frans-y.jpg",
    bestand: "frans/grammatica/y.html"
  },
  {
    vak: "frans", onderwerp: "woordsoorten",
    titel: "Voorzetsels bij landen", soort: "Lab", schooltype: "havo/vwo", bouw: "bovenbouw", kwaliteitsstatus: "ontwikkeling",
    tekst: "À Paris, en France, au Maroc of aux Pays-Bas? Kies het goede voorzetsel.",
    plaatje: "img/frans-voorzetsels-landen.jpg",
    bestand: "frans/grammatica/voorzetsels-landen.html"
  },

  {
    vak: "frans", onderwerp: "zinsbouw",
    titel: "Vragen stellen: est-ce que", soort: "Lab", schooltype: "beide", bouw: "onderbouw",
    tekst: "Maak een vraag met est-ce que en een vraagwoord.",
    plaatje: "img/frans-vragen.jpg",
    bestand: "frans/grammatica/vragen.html"
  },
  {
    vak: "frans", onderwerp: "zinsbouw",
    titel: "Qui of que", soort: "Lab", schooltype: "havo/vwo", bouw: "bovenbouw", kwaliteitsstatus: "ontwikkeling",
    tekst: "Le garçon qui joue, le film que je vois: plak twee zinnen aan elkaar.",
    plaatje: "img/frans-qui-que.jpg",
    bestand: "frans/grammatica/qui-que.html"
  },
  {
    vak: "frans", onderwerp: "zinsbouw",
    titel: "Wat vertalen", soort: "Lab", schooltype: "havo/vwo", bouw: "bovenbouw", kwaliteitsstatus: "ontwikkeling",
    tekst: "Qu’est-ce que, qu’est-ce qui, que, quoi of quel? Vijf keer wat in het Frans.",
    plaatje: "img/frans-wat-vertalen.jpg",
    bestand: "frans/grammatica/wat-vertalen.html"
  },
  {
    vak: "frans", onderwerp: "zinsbouw",
    titel: "Woordvolgorde", soort: "Lab", schooltype: "havo/vwo", bouw: "bovenbouw", kwaliteitsstatus: "ontwikkeling",
    tekst: "Zet de woorden van een Franse zin in de goede volgorde.",
    plaatje: "img/frans-woordvolgorde.jpg",
    bestand: "frans/grammatica/woordvolgorde.html"
  },

  {
    vak: "duits", onderwerp: "grammatica",
    titel: "Grammatica: alles", soort: "Lab", schooltype: "beide", bouw: "onderbouw",
    tekst: "Alle onderdelen van de Duitse grammatica in één lab. Kies een onderdeel en oefen.", zoektekst: "Alle onderdelen van de Duitse grammatica in één lab: kies een onderdeel, bekijk de uitleg en oefen in drie stappen.",
    plaatje: "img/duits-grammatica.jpg",
    bestand: "duits/grammatica/index.html"
  },

  {
    vak: "duits", onderwerp: "grammatica",
    titel: "Grammatica bovenbouw: alles", soort: "Lab", schooltype: "havo/vwo", bouw: "bovenbouw", kwaliteitsstatus: "ontwikkeling",
    tekst: "Twaalf onderdelen van de Duitse grammatica voor de bovenbouw in één lab.", zoektekst: "Duitse grammatica voor havo en vwo bovenbouw in één lab: verleden tijd, sterke werkwoorden, naamvallen, Genitiv, bijvoeglijk naamwoord, vergelijken en voorzetsels.",
    plaatje: "img/duits-bovenbouw.jpg",
    bestand: "duits/grammatica/bovenbouw.html"
  },

  {
    vak: "duits", onderwerp: "grammatica",
    titel: "Grammatica per onderwerp", soort: "Overzicht", schooltype: "beide", bouw: "onderbouw",
    tekst: "Kies één onderwerp: werkwoorden, woordsoorten, zinsbouw, spelling of getallen.", zoektekst: "Alle onderwerpen van de Duitse grammatica op een rij: werkwoorden, woordsoorten, zinsbouw, spelling, getallen en kloktijden. Elk onderwerp heeft een eigen lab.",
    plaatje: "img/duits-overzicht-grammatica.jpg",
    bestand: "duits/overzicht/grammatica.html"
  },

  {
    vak: "duits", onderwerp: "woordsoorten",
    titel: "Lidwoorden: der, die, das, ein, eine", soort: "Lab", schooltype: "beide", bouw: "onderbouw",
    tekst: "Der, die of das? Ein of eine? Oefen de Duitse lidwoorden in drie stappen.",
    plaatje: "img/duits-lidwoorden.jpg",
    bestand: "duits/grammatica/lidwoorden.html"
  },

  {
    vak: "duits", onderwerp: "werkwoorden",
    titel: "sein en haben", soort: "Lab", schooltype: "beide", bouw: "onderbouw",
    tekst: "Ich bin, du hast, ihr seid … Oefen de vormen van sein en haben.",
    plaatje: "img/duits-sein-haben.jpg",
    bestand: "duits/grammatica/sein-haben.html"
  },

  {
    vak: "duits", onderwerp: "werkwoorden",
    titel: "Präsens: regelmatige werkwoorden", soort: "Lab", schooltype: "beide", bouw: "onderbouw",
    tekst: "Ich spiele, du spielst, er spielt: welke uitgang hoort bij het onderwerp?",
    plaatje: "img/duits-praesens.jpg",
    bestand: "duits/grammatica/praesens.html"
  },

  {
    vak: "duits", onderwerp: "werkwoorden",
    titel: "Sterke werkwoorden", soort: "Lab", schooltype: "beide", bouw: "onderbouw",
    tekst: "Fahren wordt er fährt, geben wordt du gibst. Oefen de klinkerwissel.",
    plaatje: "img/duits-sterke-werkwoorden.jpg",
    bestand: "duits/grammatica/sterke-werkwoorden.html"
  },

  {
    vak: "duits", onderwerp: "werkwoorden",
    titel: "Modale werkwoorden", soort: "Lab", schooltype: "beide", bouw: "onderbouw",
    tekst: "Können, müssen, wollen, dürfen en sollen: kies en typ de goede vorm.",
    plaatje: "img/duits-modale-werkwoorden.jpg",
    bestand: "duits/grammatica/modale-werkwoorden.html"
  },

  {
    vak: "duits", onderwerp: "zinsbouw",
    titel: "Scheidbare werkwoorden", soort: "Lab", schooltype: "beide", bouw: "onderbouw",
    tekst: "Aufstehen: ich stehe … auf. Zet de twee delen op de goede plek.",
    plaatje: "img/duits-scheidbare-werkwoorden.jpg",
    bestand: "duits/grammatica/scheidbare-werkwoorden.html"
  },

  {
    vak: "duits", onderwerp: "werkwoorden",
    titel: "Perfekt", soort: "Lab", schooltype: "beide", bouw: "onderbouw",
    tekst: "Ich habe gespielt, ich bin gegangen: oefen de voltooide tijd.",
    plaatje: "img/duits-perfekt.jpg",
    bestand: "duits/grammatica/perfekt.html"
  },

  {
    vak: "duits", onderwerp: "werkwoorden",
    titel: "Präteritum: war en hatte", soort: "Lab", schooltype: "beide", bouw: "onderbouw",
    tekst: "Ich war, du hattest: oefen de verleden tijd van sein en haben.",
    plaatje: "img/duits-praeteritum-sein-haben.jpg",
    bestand: "duits/grammatica/praeteritum-sein-haben.html"
  },

  {
    vak: "duits", onderwerp: "woordsoorten",
    titel: "Nominativ en Akkusativ", soort: "Lab", schooltype: "beide", bouw: "onderbouw",
    tekst: "Der of den? Zoek het onderwerp en het lijdend voorwerp.",
    plaatje: "img/duits-nominativ-akkusativ.jpg",
    bestand: "duits/grammatica/nominativ-akkusativ.html"
  },

  {
    vak: "duits", onderwerp: "woordsoorten",
    titel: "Dativ: dem, der, den", soort: "Lab", schooltype: "beide", bouw: "onderbouw",
    tekst: "Aan wie of voor wie? Oefen de derde naamval.",
    plaatje: "img/duits-dativ.jpg",
    bestand: "duits/grammatica/dativ.html"
  },

  {
    vak: "duits", onderwerp: "woordsoorten",
    titel: "Voorzetsels met een vaste naamval", soort: "Lab", schooltype: "beide", bouw: "onderbouw",
    tekst: "Für, ohne, mit, bei: welke naamval hoort erbij?",
    plaatje: "img/duits-voorzetsels-vaste-naamval.jpg",
    bestand: "duits/grammatica/voorzetsels-vaste-naamval.html"
  },

  {
    vak: "duits", onderwerp: "woordsoorten",
    titel: "Keuzevoorzetsels: wo of wohin?", soort: "Lab", schooltype: "beide", bouw: "onderbouw",
    tekst: "In dem of in den? Vraag: waar of waarheen?",
    plaatje: "img/duits-keuzevoorzetsels.jpg",
    bestand: "duits/grammatica/keuzevoorzetsels.html"
  },

  {
    vak: "duits", onderwerp: "woordsoorten",
    titel: "Bezittelijk: mein, dein, sein", soort: "Lab", schooltype: "beide", bouw: "onderbouw",
    tekst: "Mein of meine? Sein of ihr? Kies het goede woord.",
    plaatje: "img/duits-bezittelijk.jpg",
    bestand: "duits/grammatica/bezittelijk.html"
  },

  {
    vak: "duits", onderwerp: "woordsoorten",
    titel: "Persoonlijke voornaamwoorden", soort: "Lab", schooltype: "beide", bouw: "onderbouw",
    tekst: "Ich, mich of mir? Kies de goede naamval.",
    plaatje: "img/duits-persoonlijke-voornaamwoorden.jpg",
    bestand: "duits/grammatica/persoonlijke-voornaamwoorden.html"
  },

  {
    vak: "duits", onderwerp: "woordsoorten",
    titel: "Meervoud", soort: "Lab", schooltype: "beide", bouw: "onderbouw",
    tekst: "Hunde, Kinder, Lampen, Autos: oefen het Duitse meervoud.",
    plaatje: "img/duits-meervoud.jpg",
    bestand: "duits/grammatica/meervoud.html"
  },

  {
    vak: "duits", onderwerp: "zinsbouw",
    titel: "Woordvolgorde", soort: "Lab", schooltype: "beide", bouw: "onderbouw",
    tekst: "Heute gehe ich: zet het werkwoord op de goede plaats.",
    plaatje: "img/duits-woordvolgorde.jpg",
    bestand: "duits/grammatica/woordvolgorde.html"
  },

  {
    vak: "duits", onderwerp: "zinsbouw",
    titel: "nicht of kein", soort: "Lab", schooltype: "beide", bouw: "onderbouw",
    tekst: "Niet of geen? Kies nicht, kein of keine.",
    plaatje: "img/duits-nicht-kein.jpg",
    bestand: "duits/grammatica/nicht-kein.html"
  },

  {
    vak: "duits", onderwerp: "werkwoorden",
    titel: "Werden (worden)", soort: "Lab", schooltype: "beide", bouw: "onderbouw", kwaliteitsstatus: "ontwikkeling",
    tekst: "Es wird dunkel, gestern wurde Tim zwölf. Oefen wird, wurde en geworden.",
    plaatje: "img/duits-werden.jpg",
    bestand: "duits/grammatica/werden.html"
  },

  {
    vak: "duits", onderwerp: "woordsoorten",
    titel: "Der, die of das: de regels", soort: "Lab", schooltype: "beide", bouw: "onderbouw", kwaliteitsstatus: "ontwikkeling",
    tekst: "Zie aan het eind van een woord of het der, die of das is: -ung, -chen, dagen en weer.", zoektekst: "Het geslacht van Duitse woorden herkennen aan de uitgang (-ung, -heit, -keit, -chen, -lein, -um) of de betekenis: dagen, maanden, seizoenen, weer en beroepen. Ook samengestelde woorden.",
    plaatje: "img/duits-geslacht-regels.jpg",
    bestand: "duits/grammatica/geslacht-regels.html"
  },

  {
    vak: "duits", onderwerp: "zinsbouw",
    titel: "Vraagwoorden: wer, was, wo, wann", soort: "Lab", schooltype: "beide", bouw: "onderbouw", kwaliteitsstatus: "ontwikkeling",
    tekst: "Wer is wie, en wie is hoe. Oefen de Duitse vraagwoorden, ook wohin en woher.", zoektekst: "Vragen stellen in het Duits met wer, was, wann, warum, wie, wo, wohin, woher en welcher.",
    plaatje: "img/duits-vraagwoorden.jpg",
    bestand: "duits/grammatica/vraagwoorden.html"
  },

  {
    vak: "duits", onderwerp: "spelling",
    titel: "Hoofdletters, umlaut en ß", soort: "Lab", schooltype: "beide", bouw: "onderbouw", kwaliteitsstatus: "ontwikkeling",
    tekst: "Wanneer een hoofdletter? Wanneer ß of ss? En wat doen de puntjes op ä, ö en ü?", zoektekst: "Duitse spelling: hoofdletters bij zelfstandige naamwoorden en bij Sie, de umlaut ä, ö en ü, ß of ss, en woorden opzoeken in het woordenboek.",
    plaatje: "img/duits-hoofdletters-umlaut.jpg",
    bestand: "duits/grammatica/hoofdletters-umlaut.html"
  },

  {
    vak: "duits", onderwerp: "spelling",
    titel: "Getallen en data", soort: "Lab", schooltype: "beide", bouw: "onderbouw", kwaliteitsstatus: "ontwikkeling",
    tekst: "Van null tot hunderttausend, en van der erste Mai tot am dritten Juni.", zoektekst: "Duitse getallen, tellen, telwoorden, rangtelwoorden en de datum: vierunddreißig, zweihundert, der dritte, am zwanzigsten.",
    plaatje: "img/duits-getallen-en-data.jpg",
    bestand: "duits/grammatica/getallen-en-data.html"
  },

  {
    vak: "duits", onderwerp: "spelling",
    titel: "Hoe laat is het?", soort: "Lab", schooltype: "beide", bouw: "onderbouw", kwaliteitsstatus: "ontwikkeling",
    tekst: "Draai zelf aan de klok en leer halb vier, Viertel nach acht en fünf vor halb.", zoektekst: "Klokkijken in het Duits: hele en halve uren, kwartieren, Viertel vor en nach, fünf vor halb, um acht Uhr. Met een klok die je zelf draait.",
    plaatje: "img/duits-kloktijden.jpg",
    bestand: "duits/grammatica/kloktijden.html"
  },

  {
    vak: "duits", onderwerp: "werkwoorden",
    titel: "Verleden tijd: regelmatig", soort: "Lab", schooltype: "havo/vwo", bouw: "bovenbouw", kwaliteitsstatus: "ontwikkeling",
    tekst: "Maak de verleden tijd: wohnte, arbeitete, dachte. Met uitleg en drie stappen.", zoektekst: "präteritum imperfekt imperfectum zwakke werkwoorden",
    plaatje: "img/duits-praeteritum-regelmatig.jpg",
    bestand: "duits/grammatica/praeteritum-regelmatig.html"
  },

  {
    vak: "duits", onderwerp: "werkwoorden",
    titel: "Verleden tijd: konnte, musste", soort: "Lab", schooltype: "havo/vwo", bouw: "bovenbouw", kwaliteitsstatus: "ontwikkeling",
    tekst: "Zeg wat je kon, moest, mocht en wist: konnte, musste, durfte, wusste.", zoektekst: "präteritum modale werkwoorden wollte sollte mochte wissen",
    plaatje: "img/duits-praeteritum-modaal.jpg",
    bestand: "duits/grammatica/praeteritum-modaal.html"
  },

  {
    vak: "duits", onderwerp: "werkwoorden",
    titel: "Sterke werkwoorden: drie vormen", soort: "Lab", schooltype: "havo/vwo", bouw: "bovenbouw", kwaliteitsstatus: "ontwikkeling",
    tekst: "Leer de rijtjes per patroon: fahren, fuhr, gefahren. Met uitleg en drie stappen.", zoektekst: "präteritum perfekt onregelmatige werkwoorden stamvormen",
    plaatje: "img/duits-sterke-werkwoorden-vormen.jpg",
    bestand: "duits/grammatica/sterke-werkwoorden-vormen.html"
  },

  {
    vak: "duits", onderwerp: "werkwoorden",
    titel: "Würde, könnte, hätte", soort: "Lab", schooltype: "havo/vwo", bouw: "bovenbouw", kwaliteitsstatus: "ontwikkeling",
    tekst: "Vraag iets beleefd en vertel wat je zou willen. Zie ook het verschil met wurde.", zoektekst: "konjunktiv ii wäre möchte wens beleefd",
    plaatje: "img/duits-wuerde-haette.jpg",
    bestand: "duits/grammatica/wuerde-haette.html"
  },

  {
    vak: "duits", onderwerp: "woordsoorten",
    titel: "Welke naamval hoort hier?", soort: "Lab", schooltype: "havo/vwo", bouw: "bovenbouw", kwaliteitsstatus: "ontwikkeling",
    tekst: "Zoek stap voor stap uit of je Nominativ, Akkusativ of Dativ nodig hebt.", zoektekst: "zinsdelen onderwerp lijdend meewerkend voorwerp naamwoordelijk deel",
    plaatje: "img/duits-naamval-kiezen.jpg",
    bestand: "duits/grammatica/naamval-kiezen.html"
  },

  {
    vak: "duits", onderwerp: "woordsoorten",
    titel: "Dieser, jeder, welcher", soort: "Lab", schooltype: "havo/vwo", bouw: "bovenbouw", kwaliteitsstatus: "ontwikkeling",
    tekst: "Zeg deze, elke en welke in de goede naamval: dieser, diesen, diesem.", zoektekst: "aanwijzend voornaamwoord uitgang",
    plaatje: "img/duits-dieser-jeder-welcher.jpg",
    bestand: "duits/grammatica/dieser-jeder-welcher.html"
  },

  {
    vak: "duits", onderwerp: "woordsoorten",
    titel: "Mein en kein in elke naamval", soort: "Lab", schooltype: "havo/vwo", bouw: "bovenbouw", kwaliteitsstatus: "ontwikkeling",
    tekst: "Geef mein, dein, unser en kein de goede uitgang: meinen, meinem, meiner.", zoektekst: "bezittelijk voornaamwoord ein uitgang",
    plaatje: "img/duits-mein-kein-naamvallen.jpg",
    bestand: "duits/grammatica/mein-kein-naamvallen.html"
  },

  {
    vak: "duits", onderwerp: "woordsoorten",
    titel: "Genitiv", soort: "Lab", schooltype: "havo/vwo", bouw: "bovenbouw", kwaliteitsstatus: "ontwikkeling",
    tekst: "Zeg van wie iets is: das Auto des Vaters, die Tasche der Mutter, Annas Hund.", zoektekst: "tweede naamval bezit",
    plaatje: "img/duits-genitiv.jpg",
    bestand: "duits/grammatica/genitiv.html"
  },

  {
    vak: "duits", onderwerp: "woordsoorten",
    titel: "Bijvoeglijk naamwoord na der", soort: "Lab", schooltype: "havo/vwo", bouw: "bovenbouw", kwaliteitsstatus: "ontwikkeling",
    tekst: "Kies -e of -en: der kleine Hund, den kleinen Hund. Met uitleg en drie stappen.", zoektekst: "adjektiv verbuiging uitgang",
    plaatje: "img/duits-bijvoeglijk-na-der.jpg",
    bestand: "duits/grammatica/bijvoeglijk-na-der.html"
  },

  {
    vak: "duits", onderwerp: "woordsoorten",
    titel: "Bijvoeglijk naamwoord na ein", soort: "Lab", schooltype: "havo/vwo", bouw: "bovenbouw", kwaliteitsstatus: "ontwikkeling",
    tekst: "Kies -er, -es, -e of -en: ein kleiner Hund, ein kleines Kind.", zoektekst: "adjektiv verbuiging mein kein uitgang",
    plaatje: "img/duits-bijvoeglijk-na-ein.jpg",
    bestand: "duits/grammatica/bijvoeglijk-na-ein.html"
  },

  {
    vak: "duits", onderwerp: "woordsoorten",
    titel: "Vergelijken: als of wie", soort: "Lab", schooltype: "havo/vwo", bouw: "bovenbouw", kwaliteitsstatus: "ontwikkeling",
    tekst: "Vergelijk mensen en dingen: größer als, so groß wie, am größten.", zoektekst: "trappen van vergelijking komparativ superlativ",
    plaatje: "img/duits-vergelijken.jpg",
    bestand: "duits/grammatica/vergelijken.html"
  },

  {
    vak: "duits", onderwerp: "woordsoorten",
    titel: "Naar: nach, zu, in, an, auf", soort: "Lab", schooltype: "havo/vwo", bouw: "bovenbouw", kwaliteitsstatus: "ontwikkeling",
    tekst: "Kies het goede woord voor naar: nach Berlin, zum Arzt, ins Kino, ans Meer.", zoektekst: "voorzetsels nach Hause zu Hause",
    plaatje: "img/duits-welk-voorzetsel.jpg",
    bestand: "duits/grammatica/welk-voorzetsel.html"
  },

  {
    vak: "maatschappijleer", onderwerp: "politiek",
    titel: "Zetels verdelen", soort: "Lab", schooltype: "beide", bouw: "beide",
    tekst: "Hoe worden stemmen zetels? Reken met de kiesdeler, volle zetels en restzetels.", zoektekst: "Hoe worden stemmen zetels? Reken met de kiesdeler, volle zetels en restzetels, en maak een coalitie met een meerderheid.",
    plaatje: "img/zetels-verdelen.jpg",
    bestand: "maatschappijleer/zetels-verdelen/"
  },

  {
    vak: "maatschappijleer", onderwerp: "politiek",
    titel: "Verkiezingen en coalitie", soort: "Spel", schooltype: "beide", bouw: "beide",
    tekst: "Leid een partij, voer campagne, win zetels en vorm een coalitie met een meerderheid.", zoektekst: "Speel zelf de verkiezingen! Leid een partij, voer campagne, win zetels en vorm een coalitie met een meerderheid.",
    plaatje: "img/verkiezingen.jpg",
    bestand: "maatschappijleer/verkiezingen/"
  },

  {
    vak: "maatschappijleer", onderwerp: "politiek",
    titel: "Hoe komt een wet tot stand", soort: "Lab", schooltype: "beide", bouw: "beide",
    tekst: "Volg een wetsvoorstel van idee tot Staatsblad en ontdek wat de Eerste Kamer mag.", zoektekst: "Volg een wetsvoorstel van idee tot Staatsblad. Dien amendementen in en ontdek wat de Eerste Kamer mag.",
    plaatje: "img/wetgeving.jpg",
    bestand: "maatschappijleer/wetgeving/"
  },

  {
    vak: "maatschappijleer", onderwerp: "politiek",
    titel: "Bestuurslagen", soort: "Lab", schooltype: "beide", bouw: "beide",
    tekst: "Gemeente, waterschap, provincie, Rijk en EU: wie bestuurt en wie gaat waarover?", zoektekst: "Gemeente, waterschap, provincie, Rijk en Europese Unie: wie is gekozen, wie bestuurt en wie gaat waarover?",
    plaatje: "img/bestuurslagen.jpg",
    bestand: "maatschappijleer/bestuurslagen/"
  },

  {
    vak: "maatschappijleer", onderwerp: "politiek",
    titel: "Rijksbegroting", soort: "Lab", schooltype: "beide", bouw: "beide",
    tekst: "Jij bent minister van Financiën. Verdeel het geld en blijf binnen de Europese regels.", zoektekst: "Jij bent minister van Financiën. Verdeel het geld, kies welke belastingen omhoog gaan en blijf binnen de Europese regels.",
    plaatje: "img/rijksbegroting.jpg",
    bestand: "maatschappijleer/rijksbegroting/"
  },

  {
    vak: "maatschappijleer", onderwerp: "politiek",
    titel: "Gemeente", soort: "Lab", schooltype: "beide", bouw: "beide",
    tekst: "Jij bent wethouder van Financiën. Maak de begroting sluitend en krijg een meerderheid.", zoektekst: "Jij bent wethouder van Financiën. Maak de begroting van de gemeente sluitend en krijg een meerderheid in de gemeenteraad.",
    plaatje: "img/gemeente.jpg",
    bestand: "maatschappijleer/gemeente/"
  },

  {
    vak: "maatschappijleer", onderwerp: "media",
    titel: "Nieuws en nepnieuws", soort: "Simulatie", schooltype: "beide", bouw: "beide",
    tekst: "Zie hoe een bericht viraal gaat. Controleer bronnen en bekijk de regels van een platform.", zoektekst: "Zie hoe een bericht viraal gaat. Controleer bronnen en ontdek wat de regels van een platform veranderen.",
    plaatje: "img/nieuws.jpg",
    bestand: "maatschappijleer/nieuws/"
  }


  /* ================= Biologie =================
     Voorbeeld. Haal de schuine strepen en sterretjes weg en zet
     een komma achter de } van het onderdeel hierboven.

  {
    vak: "biologie", onderwerp: "spijsvertering",
    titel: "Naam van het onderdeel",
    soort: "Oefenen",
    tekst: "Eén of twee zinnen voor de leerling.",
    bestand: "biologie/bestandsnaam.html"
  }
  */
];
