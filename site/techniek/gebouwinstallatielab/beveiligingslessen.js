export const lessons = {
  overstroom: {
    title: 'Overbelasting of kortsluiting?',
    stapIds: ['bev-normaal', 'bev-overbelasting', 'bev-foutstroom', 'bev-zekering'],
    steps: [
      ['Normale belasting', 'Bij 10 A blijft de 16 A-automaat dicht. De bimetaalstrook warmt iets op. Warmteafgifte voorkomt dat zij de uitschakelgrens bereikt.', { amps: 10 }],
      ['Langdurige overbelasting', 'Bij 24 A buigt het bimetaal door opwarming. Het ontgrendelt de veer en het contact opent.', { amps: 24 }],
      ['Hoge foutstroom', 'Bij 120 A trekt de magneetspoel de plunjer aan. Het contact opent al vóór het bimetaal de grens bereikt.', { amps: 120 }],
      ['Eenmalige onderbreking', 'Kies de smeltzekering. De smalle brug wordt zo warm dat zij smelt. In de vergrote doorsnede zie je de onderbreking en de zandvulling.', { kind: 'zekering', amps: 120 }]
    ],
    questions: [
      ['vmbo', 'Welk onderdeel smelt bij een smeltzekering?', 'De smalle smeltbrug', 'De keramische mantel', 'De aansluitkap', 'De brug is smal en warmt sterk op.'],
      ['vmbo', 'Welk deel stopt de stroom in de automaat?', 'Het geopende contact', 'De gesloten veer', 'De kunststof behuizing', 'De stroomkring heeft na het openen een onderbreking.'],
      ['mbo', 'Welk mechanisme schakelt deze automaat uit bij langdurig 24 A?', 'Het bimetaal', 'De magneetspoel', 'De detectiewikkeling voor aardlek', '24 A ligt onder de magneetdrempel van 80 A.'],
      ['mbo', 'Maak de foutstroom 120 A. Waardoor spreekt de automaat binnen 0,1 s aan?', 'De plunjer beweegt in het veld van de spoel', 'Het bimetaal bereikt zijn grens eerder', 'Het contact smelt', 'De magnetische vertraging is hier 0,045 s.'],
      ['hbo', 'Hoeveel maal groter is I²R bij 32 A dan bij 16 A als R gelijk blijft?', 'Viermaal', 'Tweemaal', 'Zestienmaal', 'De stroom verdubbelt en het vermogen is kwadratisch in stroom.'],
      ['hbo', 'Waardoor trekt de thermische belasting bij constante stroom naar een grenswaarde?', 'Door warmteafgifte aan de omgeving', 'Door een voortdurend dalende stroom', 'Door toenemende voedingsspanning', 'Het eenvoudigste thermische model heeft toevoer en afgifte van warmte.']
    ]
  },
  aardlek: {
    title: 'Welke stroom komt terug?',
    stapIds: ['aard-gelijk', 'aard-verschil', 'aard-uitschakelen', 'aard-drempel'],
    steps: [
      ['Gelijke stromen', 'De fase en de nul voeren elk 4 A. Door hun tegengestelde richting is de somstroom nul.', { insulation: false }],
      ['Verschil door lekstroom', 'Een deel van de stroom loopt via PE terug. PE gaat buiten de kern om. Door de kern loopt in de fase meer stroom dan in de nul.', { insulation: true, resistance: 4600 }],
      ['Uitschakelen', 'De detectiewikkeling reageert op de veranderende resulterende flux. De ontgrendeling opent fase en nul samen.', { insulation: true, resistance: 4600 }],
      ['Onder de drempel', 'Bij een hogere foutweerstand daalt de lekstroom. In dit voorbeeld schakelt het apparaat bij 30 mA of meer.', { insulation: true, resistance: 15000 }]
    ],
    questions: [
      ['vmbo', 'Welke twee geleiders lopen door de somstroomkern?', 'Fase en nul', 'Fase en PE', 'Nul en PE', 'PE passeert de kern buitenom.'],
      ['vmbo', 'Wat gebeurt er met fase en nul na afschakeling in deze doorsnede?', 'Beide contacten openen', 'Alleen fase opent', 'De nul gaat naar PE', 'Het mechaniek koppelt de twee contacten.'],
      ['mbo', 'In de fase meet je 4,05 A en in de nul 4,00 A. Hoe groot is de verschilstroom?', '50 mA', '5 mA', '4,05 A', '0,05 A is 50 mA.'],
      ['mbo', 'Een belasting neemt 21 A op. Alle stroom keert terug via nul. Welke beveiliging kan door die 21 A aanspreken?', 'De installatieautomaat', 'De aardlekschakelaar', 'Beide door dezelfde drempel', 'Overstroom en verschilstroom zijn verschillende grootheden.'],
      ['hbo', 'Wat verandert als PE ook door de somstroomkern terug zou lopen?', 'De foutstroom in PE zou de onbalans in de kern kunnen compenseren', 'De gemeten onbalans zou verdubbelen', 'De totale stroom in de fase zou halveren', 'Door alle retourstromen te omvatten wordt de algebraïsche som weer nul.'],
      ['hbo', 'Hoe verklaar je inductie in de detectiewikkeling?', 'De resulterende magnetische flux verandert in de tijd', 'Een constant veld geeft een constante inductiespanning', 'De fase raakt de detectiewikkeling elektrisch', 'Volgens Faraday ontstaat spanning door verandering van flux.']
    ]
  },
  isolatie: {
    title: 'Volg de route via de kast',
    stapIds: ['isf-intact', 'isf-kast', 'isf-pe', 'isf-goed'],
    steps: [
      ['Isolatie intact', 'De fasegeleider blijft gescheiden van de metalen kast. De beschermingsleiding voert hier geen stroom.', { insulation: false }],
      ['Fase raakt de kast', 'Bij deze isolatiefout ontstaat via de kast en PE een tweede retourpad naar de bron. Aan de vertakking splitst de stroom.', { insulation: true, earth: true, resistance: 4600 }],
      ['PE onderbroken', 'Het model laat de kast op fasespanning komen. De aardlek ziet geen verschil zolang een gesloten foutstroompad ontbreekt.', { insulation: true, earth: false }],
      ['Goed geleidende fout', 'Kies alleen een automaat en een lage foutweerstand. De stroom door de foutlus is dan groot genoeg voor de magnetische uitschakeling.', { insulation: true, earth: true, residual: false, resistance: 0.5 }]
    ],
    questions: [
      ['vmbo', 'Welk onderdeel kan bij de getoonde schade spanning voeren?', 'De metalen kast', 'Alleen de isolerende mantel', 'Alleen de schakelknop', 'De schade verbindt het fasepunt met de kast.'],
      ['vmbo', 'Via welke geleider loopt de foutstroom in het geaarde voorbeeld terug?', 'De beschermingsleiding', 'De nul van het toestel', 'Een tweede fase', 'De fouttak gaat via kast en PE terug naar de bron.'],
      ['mbo', 'Wat kun je meten in het model met onderbroken PE?', 'Bijna 230 V op de kast en 0 A foutstroom', '0 V op de kast en hoge foutstroom', '0 V op de kast en 30 mA foutstroom', 'De fase raakt de kast, maar de getekende foutlus is open.'],
      ['mbo', 'Waarom kan de aardlek bij ongeveer 50 mA wel uitschakelen terwijl de automaat dicht blijft?', 'De lekstroom is groot voor de verschilmeting en klein voor de automaat', 'De automaat werkt alleen als geen PE aanwezig is', 'Beide meten dezelfde stroom en grens', 'De fase voert hier circa 4,05 A.'],
      ['hbo', 'Bereken de foutstroom bij 0,5 Ω foutweerstand en 2 Ω PE-pad.', '92 A', '115 A', '460 A', 'De lusweerstand is 2,5 Ω, dus I = 230 / 2,5.'],
      ['hbo', 'Waarom is de kastspanning in datzelfde voorbeeld 184 V vóór afschakeling?', '92 A loopt door de gemodelleerde 2 Ω van het retourpad', 'De nulstroom is nul', 'De bronspanning wordt automatisch verlaagd', 'U = I × R over de retourweerstand.']
    ]
  },
  selectiviteit: {
    title: 'Welke beveiliging opent eerst?',
    stapIds: ['sel-groep', 'sel-snel', 'sel-verdeler'],
    steps: [
      ['Fout achter de groep', 'De fouttak voert 120 A. De hoofdautomaat voert daarnaast 4 A voor de gezonde groep. Vergelijk de twee punten in de grafiek.', { amps: 120, fault: 'groep' }],
      ['Snellere hoofdautomaat', 'Kies de snelle hoofdautomaat. Bij dezelfde foutstroom kan nu de hoofdautomaat eerder openen. De fout onderbreekt dan de voeding van de hele verdeler.', { amps: 120, fault: 'groep', upstream: 'snel' }],
      ['Fout op de verdeler', 'De fout zit vóór de groepsautomaat. De groepsautomaat ligt buiten deze stroomlus. Alleen de hoofdautomaat kan aanspreken.', { amps: 120, fault: 'verdeler' }]
    ],
    questions: [
      ['vmbo', 'Welke beveiliging hoort direct bij de eindgroep?', 'De groepsautomaat', 'De hoofdautomaat', 'De beschermingsleiding', 'De groepsautomaat ligt in het pad naar die groep.'],
      ['vmbo', 'Wat gebeurt met andere groepen als de hoofdautomaat opent?', 'Ze verliezen ook hun voeding', 'Hun spanning stijgt', 'Alleen de foutieve groep merkt iets', 'De voeding van de verdeler is nu onderbroken.'],
      ['mbo', 'Waar lees je de eerste uitschakeling af in de tijd-stroomgrafiek?', 'Bij de kortste tijd op de lijn bij die stroom', 'Bij de grootste nominale stroom', 'Altijd bij de hoogste curve', 'De laagste tijd van de betrokken apparaten wint.'],
      ['mbo', 'De fout zit op de verdeler. Waarom doet de groepsautomaat niets?', 'De foutstroom loopt buiten deze groepsautomaat om', 'De nominale stroom is te laag', 'De nul is elektrisch gesloten', 'Volg het pad van de verplaatsbare fout.'],
      ['hbo', 'Bij 120 A in de foutgroep vraagt de groepsautomaat 45 ms. De snelle hoofdautomaat voert 124 A en vraagt 25 ms. Wat is het resultaat?', 'De hoofdautomaat opent eerst', 'De groepsautomaat opent eerst', 'Beide openen exact tegelijk', '25 ms is korter dan 45 ms.'],
      ['hbo', 'Wat heb je voor selectiviteit in een echte installatie nodig naast dit principe?', 'Karakteristieken en coördinatiegegevens van de concrete apparaten', 'Alleen een verhouding van nominale stromen', 'Alleen de kleur van beide apparaten', 'Dit onderwijsmodel bevat geen toleranties en geen productgebonden kortsluitgegevens.']
    ]
  }
}
