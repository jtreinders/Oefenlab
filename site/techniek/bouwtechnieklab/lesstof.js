const bereik = (naam, min, max, stap, eenheid) => ({ naam, min, max, stap, eenheid });
const keuze = (naam, opties) => ({ naam, opties });
const last = max => bereik('Puntlast', 0, max, 1, 'kN');
const positie = bereik('Positie vanaf links', 0, 100, 1, '%');
const q = bereik('Verdeelde last', 0, 60, 1, 'kN/m');

export const modules = {
  beton: {
    titel: 'Beton en betonwapening',
    kort: 'Betonwapening',
    opdracht: 'Belast de balk tot hij scheurt. Vergelijk daarna dezelfde proef met en zonder staal onderin.',
    hulp: 'De balk is 6 m lang, 280 mm breed en 480 mm hoog. De last staat in het midden. Elke schuif toont een totale kracht of een doorsnede-oppervlak.',
    start: { P: 26, q: 0, staal: 1000 },
    velden: { P: last(400), q, staal: bereik('Betonstaal onderin', 0, 2200, 50, 'mm²') },
    grafieken: ['Spanning langs de balk', 'Doorbuiging langs de balk'],
    stapIds: ['beton-buigen', 'beton-scheur', 'beton-staal', 'beton-grens'],   // horen bij uitleghulp.js, in dezelfde volgorde als les
    les: [
      ['Buig de balk', 'Duw midden op de balk. De bovenkant wordt korter en de onderkant wordt langer. Boven ontstaat druk. Onder ontstaat trek.', { P: 12, staal: 0 }],
      ['Ga voorbij de scheurgrens', 'Beton kan veel minder trek aan dan druk. Zodra de trekspanning onderaan de treksterkte bereikt, kan een ongewapende balk bros breken.', { P: 22, staal: 0 }],
      ['Laat staal de trek dragen', 'Met betonstaal onderin kan de balk na scheurvorming nog dragen. De stalen staven overbruggen de scheur. Vergelijk dezelfde last van 22 kN.', { P: 22, staal: 1000 }],
      ['Bekijk de grens van het staal', 'Na de scheur is de doorsnede minder stijf. Verhoog je de belasting verder, dan kan het staal vloeien of het beton bovenin zijn drukgrens bereiken.', { P: 180, staal: 700 }],
    ],
    grens: 'Rechthoekige doorsnede en perfecte hechting. Voor scheurvorming rekenen we met de bruto betonsectie. Daarna gebruiken we een lineair getransformeerde doorsnede zonder trekbeton. De berekening stopt bij brosse breuk, staalvloei of de betondrukgrens. Scheurwijdte, schuifbreuk en verankering vallen buiten het model.',
  },
  voorspanning: {
    titel: 'Voorgespannen beton',
    kort: 'Voorspanning',
    opdracht: 'Zet een kabel onder spanning en zoek bij welke belasting de onderkant geen druk meer voelt.',
    hulp: 'Excentriciteit is de afstand tussen het midden van de doorsnede en de kabel. Verlies geeft aan welk deel van de aangebrachte voorspankracht verdwijnt.',
    start: { P: 45, q: 0, voorspanning: 380, verlies: 15, excentriciteit: 105 },
    velden: { P: last(200), q, voorspanning: bereik('Aangebrachte voorspanning', 0, 1100, 10, 'kN'),
      excentriciteit: bereik('Kabel onder het midden', 0, 180, 5, 'mm'), verlies: bereik('Voorspanverlies', 0, 55, 1, '%') },
    grafieken: ['Spanning langs de balk', 'Doorbuiging langs de balk'],
    stapIds: ['vsp-voordruk', 'vsp-omlaag', 'vsp-last', 'vsp-verlies'],   // horen bij uitleghulp.js, in dezelfde volgorde als les
    les: [
      ['Geef het beton voordruk', 'Een gespannen kabel drukt op zijn eindankers. Ligt hij in het midden, dan geeft hij zonder andere belasting overal evenveel druk.', { P: 0, excentriciteit: 0 }],
      ['Verplaats de kabel omlaag', 'Een kabel onder het midden drukt de onderzijde extra samen. Door deze ongelijke verdeling buigt het midden van de balk omhoog.', { P: 0, excentriciteit: 105 }],
      ['Voeg gebruikslast toe', 'De last buigt omlaag. De trek die daarbij onderaan zou ontstaan, heft eerst de bestaande druk op. Bij 0 MPa praat je over decompressie.', { P: 40, excentriciteit: 105 }],
      ['Onderzoek verlies en tegengestelde scheuren', 'Verlies verkleint de werkzame kabelkracht. Veel voorspanning op grote afstand uit het midden kan ook bovenaan trek geven, vooral dicht bij de uiteinden.', { P: 0, voorspanning: 850, verlies: 12, excentriciteit: 170 }],
    ],
    grens: 'Rechte kabel op constante hoogte, na overdracht op een lineair elastische bruto betonsectie. N/A en M/W worden opgeteld. Het verlies is één opgegeven percentage. Na de scheur- of drukgrens is het elastische spanningsbeeld alleen een indicatie. Geen verankering, kabelbreuk, tijdsafhankelijkheid of nascheurmodel.',
  },
  fundering: {
    titel: 'Funderingen',
    kort: 'Funderingen',
    opdracht: 'Wissel van fundering onder dezelfde last. Vergelijk zetting en volg hoe de kracht naar de bodem gaat.',
    hulp: 'Een strook draagt een muur per meter lengte. De plaat is vierkant. De paalgroep heeft een starre poer die de last gelijk over de palen verdeelt.',
    start: { P: 160, breedte: 2, bodem: 'klei', type: 'strook', palen: 3, diepte: 7 },
    velden: { P: bereik('Totale verticale last', 0, 1600, 10, 'kN'), bodem: keuze('Bovenlaag', { klei: 'Slappe klei', zand: 'Vast zand' }),
      type: keuze('Funderingstype', { strook: 'Strokenfundering (per meter)', plaat: 'Plaatfundering', paal: 'Paalfundering' }),
      breedte: bereik('Breedte van de voet of plaat', 0.6, 4, 0.1, 'm'),
      palen: bereik('Aantal palen', 1, 5, 1, 'palen'), diepte: bereik('Paallengte', 2, 8, 0.25, 'm') },
    grafieken: ['Kracht of druk met de diepte', 'Belasting en zetting'],
    stapIds: ['fund-strook', 'fund-plaat', 'fund-paal', 'fund-laag'],   // horen bij uitleghulp.js, in dezelfde volgorde als les
    les: [
      ['Spreid de last van een muur', 'Een strook heeft meer oppervlak dan de muur. Deel de last van één meter muur door het voetoppervlak. Hoe breder de voet, hoe lager de gronddruk.', { type: 'strook', P: 160, breedte: 2 }],
      ['Vergelijk een plaat', 'De plaat spreidt de last in twee richtingen. Daardoor groeit het contactoppervlak sneller als je de breedte groter maakt.', { type: 'plaat', P: 160, breedte: 2 }],
      ['Draagkracht van een paal', 'Een deel van de last gaat via wrijving langs de schacht naar de grond. De rest gaat via de punt naar de laag waarin de paal eindigt.', { type: 'paal', P: 330, diepte: 5 }],
      ['Bereik de diepere laag', 'In deze doorsnede begint op 6 m diepte een harde laag. De punt neemt daar meer kracht op. Vergelijk de zetting en de verhouding tussen mantel en punt.', { type: 'paal', P: 330, diepte: 7 }],
    ],
    grens: 'Verticale, centrische belasting. Ondiepe voet met gemiddelde contactdruk, eenvoudige spanningsspreiding en lineaire grondveer. Schacht en punt zijn parallelle veren met aparte grenzen. Laagovergang op 6 m is abrupt. Geen tijdsafhankelijkheid, paalgroepeffecten, excentriciteit of verschilzetting.',
  },
  balk: {
    titel: 'Balken en liggers',
    kort: 'Balken en liggers',
    opdracht: 'Verschuif de last of kies een uitkraging. Meet hoe de oplegkrachten, buiging en doorbuiging veranderen.',
    hulp: 'Bij twee steunen houdt links een scharnier de balk op zijn plek. Rechts kan een rol horizontaal bewegen. Een inklemming verhindert ook rotatie.',
    start: { P: 18, positie: 50, q: 2, L: 5, b: 140, h: 320, materiaal: 'hout', steun: 'twee' },
    velden: { P: last(120), positie, q, steun: keuze('Oplegging', { twee: 'Scharnier en rol', vast: 'Uitkraging (inklemming links)' }),
      L: bereik('Overspanning', 2, 10, 0.25, 'm'), b: bereik('Breedte doorsnede', 80, 320, 10, 'mm'),
      h: bereik('Hoogte doorsnede', 100, 650, 10, 'mm'), materiaal: keuze('Materiaal', { hout: 'Hout', staal: 'Staal' }) },
    grafieken: ['Moment en dwarskracht', 'Doorbuiging langs de balk'],
    stapIds: ['balk-reacties', 'balk-snede', 'balk-doorsnede', 'balk-uitkraging'],   // horen bij uitleghulp.js, in dezelfde volgorde als les
    les: [
      ['Verdeel de reacties', 'Een puntlast midden tussen twee steunen geeft gelijke reacties. Schuif de last naar links. De linker steun draagt dan meer.', { P: 20, q: 0, positie: 25 }],
      ['Lees een snede', 'Dwarskracht V springt ter hoogte van de puntlast. Het buigend moment M blijft daar doorlopend. De helling van de momentlijn is V.', { P: 20, q: 0, positie: 50 }],
      ['Verander de doorsnede', 'Bij dezelfde breedte geeft twee keer zo veel hoogte acht keer zo veel traagheidsmoment I. Onder dezelfde last wordt de doorbuiging acht keer zo klein.', { P: 20, q: 0, h: 640 }],
      ['Klem links in', 'Het uiteinde van een uitkraging kan draaien en zakken. Alleen de inklemming levert de oplegkracht én een moment. De trekzone zit nu boven.', { P: 7, q: 0, positie: 100, steun: 'vast' }],
    ],
    grens: 'Euler–Bernoulli-balk met kleine verplaatsingen, lineaire elasticiteit en gelijkblijvende rechthoek. De oriëntatie en verplaatsing van de steunen zijn ideaal. Alleen een buigspanningsgrens. Geen afschuiving, laterale instabiliteit of nascheurgedrag.',
  },
  vakwerk: {
    titel: 'Vakwerkconstructies',
    kort: 'Vakwerk',
    opdracht: 'Verwijder een schoor, zet hem terug en volg de trek- en drukkrachten terwijl de last beweegt.',
    hulp: 'Een schoor is een schuine staaf. Elke keuze verandert één van de vier middelste vakken. De kokermaat verandert de stijfheid én de knikgrens.',
    start: { P: 230, positie: 50, profiel: 190, v1: '\\', v2: '\\', v3: '/', v4: '/', staaf: 2 },
    velden: { P: last(900), positie, profiel: bereik('Stalen koker, buitenmaat', 80, 320, 5, 'mm') },
    grafieken: ['Staafkrachten per staaf', 'Doorbuiging van het dek'],
    stapIds: ['vak-driehoek', 'vak-schoor', 'vak-verplaatsen', 'vak-knik'],   // horen bij uitleghulp.js, in dezelfde volgorde als les
    les: [
      ['Verdeel een last over driehoeken', 'De staven zijn scharnierend verbonden. Daardoor trekt of drukt een staaf alleen in zijn eigen lengterichting. Een driehoek houdt zijn vorm.', { P: 230 }],
      ['Haal één schoor weg', 'Een rechthoek van scharnierende staven kan scheef schuiven. Het rekenmodel vindt dan geen unieke statische oplossing en toont een mogelijke mechanismevorm.', { v2: '-' }],
      ['Herstel het vak en verplaats de last', 'Met de schoor terug is het vak weer stabiel. Een andere positie verandert de staafkrachten. Sommige staven wisselen tussen trek en druk.', { positie: 26, staaf: 17 }],
      ['Maak de staven slanker', 'Een drukstaaf kan opzij buigen voordat het staal vloeit. Dat heet knikken. Gebruik een kleinere koker en volg de benutting van de zwaarst belaste staaf.', { P: 500, profiel: 100 }],
    ],
    grens: 'Hergebruikt Constructielab voor het vlakke elastische vakwerk. De verplaatsing wordt omgerekend met gelijke EA per staaf. Knik is Euler-knik om een hoofd-as met scharnieren en onvervormde geometrie. Geen lokale knik, speling, lasdetails of herverdeling na de grens.',
  },
  brug: {
    titel: 'Brugconstructies',
    kort: 'Bruggen',
    opdracht: 'Rijd dezelfde puntlast over vier brugtypen. Volg telkens de kracht van het dek tot in de landhoofden of ankers.',
    hulp: 'De bruggen zijn 24 m lang. Een verdeelde last van 14 kN/m stelt het eigen gewicht van het dek voor. De pijl stelt de verkeerslast voor.',
    start: { P: 210, positie: 50, hoogte: 5, type: 'boog', staaf: 2 },
    velden: { P: last(1000), positie, type: keuze('Brugtype', { ligger: 'Liggerbrug', boog: 'Boogbrug', vakwerk: 'Vakwerkbrug', hang: 'Hangbrug' }),
      hoogte: bereik('Booghoogte of kabeldoorhang', 2, 8, 0.25, 'm') },
    grafieken: ['Staafkrachten per staaf', 'Doorbuiging langs het dek'],
    stapIds: ['brug-ligger', 'brug-boog', 'brug-vakwerk', 'brug-hang'],   // horen bij uitleghulp.js, in dezelfde volgorde als les
    les: [
      ['Liggerbrug', 'Het dek draagt de last via buiging. Het materiaal onderin wordt langer en bovenin korter. Beide opleggingen geven een verticale reactie.', { type: 'ligger' }],
      ['Boogbrug', 'De boog leidt veel van de last als druk naar de landhoofden. De landhoofden moeten ook horizontale kracht opnemen. Verkeer buiten het midden geeft buiging in de boog.', { type: 'boog', positie: 30 }],
      ['Vakwerkbrug', 'Het rijdek geeft de last via knopen door aan de staven. De bovenrand draagt meestal druk. De onderrand draagt bij deze brug meestal trek.', { type: 'vakwerk' }],
      ['Hangbrug', 'Hangers trekken aan de hoofdkabel. De kabel trekt horizontaal aan de ankers en drukt via de toppen op de torens. Bij dezelfde last vraagt een vlakke kabel meer horizontale trekkracht.', { type: 'hang', hoogte: 3 }],
    ],
    grens: 'Vier losse leerconstructies. De ligger gebruikt elastische buiging met een opgegeven demonstratiegrens. De drievoudig gescharnierde boog gebruikt druk, buiging en de eenheidslastmethode. De hangbrug gebruikt verticale hangers en een inextensibele kabel met vaste lengte en vaste torentoppen. Geen torsie, wind, dynamica, dek-kabelinteractie of normatieve vergelijking van draagvermogen tussen brugtypen.',
  },
};
