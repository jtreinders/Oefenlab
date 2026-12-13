export const modules = [
  {
    id:'energiesystemen', name:'Energiesystemen',
    intro:'Vergelijk ATP-CP, anaerobe glycolyse en aerobe energievoorziening tijdens één inspanning.',
    help:'ATP levert direct energie voor spierarbeid. De drie systemen vullen ATP aan. De grafiek toont relatieve bijdragen die samen 100% zijn.',
    task:'Voorspel welk systeem in de eerste en in de laatste seconde de grootste bijdrage levert. Lees af wanneer aeroob en anaerobe glycolyse elkaar kruisen. Verander de intensiteit en vergelijk.',
    steps:[
      ['Drie systemen werken tegelijk','De spieren gebruiken ATP. Creatinefosfaat (CP) helpt snel om ATP aan te vullen. Ook de andere twee systemen dragen vanaf de eerste seconde bij.',0],
      ['Anaerobe glycolyse groeit','Bij anaerobe glycolyse komt snel energie beschikbaar uit glucose of glycogeen. De koolhydraatafbraak vraagt voor deze stap geen zuurstof.',13],
      ['Aeroob neemt toe','De aerobe energievoorziening gebruikt zuurstof. Naarmate de inspanning duurt, wordt de aerobe bijdrage in dit lesmodel groter.',38],
      ['Lees een aandeel','Een grotere bijdrage in procenten zegt op zichzelf niets over hoeveel joule of watt de spier levert. Kijk ook naar wat de verticale as meet.',100]],
    questions:[
      ['Welk molecuul levert direct energie in spiercellen?', 'ATP', 'Zuurstof', 'Water', 'De drie systemen vullen dit molecuul aan.', 'ATP wordt onder meer gebruikt bij het samentrekken van spieren.'],
      ['Welk systeem gebruikt creatinefosfaat direct?', 'ATP-CP', 'Anaerobe glycolyse', 'Aerobe energievoorziening', 'CP staat voor creatinefosfaat.', 'Creatinefosfaat helpt kort en snel om ATP aan te vullen.'],
      ['Wat gebeurt met de drie systemen in het model?', 'Ze werken tegelijk met wisselende bijdragen', 'Ze wachten elk tot het vorige systeem uitvalt', 'Ze dragen altijd exact evenveel bij', 'Denk aan overlap tijdens dezelfde seconde.', 'De verhoudingen veranderen door de tijd.'],
      ['Wat gebruikt aerobe energievoorziening?', 'Zuurstof', 'Alleen creatinefosfaat', 'Uitsluitend opgeslagen ATP', 'Aeroob betekent met zuurstof.', 'Het systeem kan met zuurstof veel ATP aanvullen.'],
      ['Wat wordt bij glycolyse afgebroken?', 'Glucose of glycogeen dat glucose levert', 'Botweefsel', 'Creatinefosfaat', 'Glyco verwijst naar suiker.', 'Koolhydraten leveren de grondstof voor glycolyse.'],
      ['Wat vertelt een grafiekwaarde van 60% aeroob?', '60% van de gemodelleerde ATP-aanvulling komt uit het aerobe systeem', 'De sporter levert 60 watt', 'De sporter verbruikt 60 joule', 'Lees de eenheid op de verticale as.', 'Een aandeel in procenten heeft geen vaste omzetting naar watt.']]
  },
  {
    id:'hartslag', name:'Hartslag en inspanning',
    intro:'Volg de hartslag van Noor, Milan of Sam tijdens een inspanning en in herstel.',
    help:'Hartslagreserve is het verschil tussen de rusthartslag en de maximale hartslag van het fictieve profiel. Het model stuurt naar een doel als percentage van die reserve.',
    task:'Vergelijk twee fictieve sporters bij dezelfde ingestelde intensiteit. Lees hun hartslag en aandeel van de reserve 30 seconden na afloop af. Leg uit waarom dezelfde bpm geen gelijke relatieve intensiteit betekent.',
    steps:[
      ['Begin bij rust','Het gekozen profiel levert rusthartslag en maximum. Het verschil tussen beide waarden noemen we de hartslagreserve.',0],
      ['Hartslag loopt op','Tijdens het werk nadert de hartslag een doelwaarde. Het profiel bepaalt hoe snel die stijging verloopt.',30],
      ['Stop de inspanning','Bij het eind van het werk begint de herstelperiode. De hartslag daalt geleidelijk richting de rustwaarde.',75],
      ['Vergelijk relatief','Bij twee fictieve profielen kan dezelfde bpm een ander deel van de hartslagreserve beslaan.',105]],
    questions:[
      ['Hoe bereken je de hartslagreserve?', 'Maximum min rusthartslag', 'Maximum plus rusthartslag', 'Rusthartslag gedeeld door maximum', 'Het gaat om een verschil tussen twee bpm-waarden.', 'De reserve is de ruimte tussen rust en maximum.'],
      ['Wat betekent bpm?', 'Slagen per minuut', 'Slagen per meter', 'Bloeddruk per minuut', 'Denk aan het aantal hartslagen in één minuut.', 'Bpm staat voor beats per minute.'],
      ['Waarom bereikt het model het doel pas geleidelijk?', 'De reactie heeft een tijdconstante', 'De grafiek wordt willekeurig getekend', 'Er is geen rusthartslag ingesteld', 'Kijk hoe snel de lijn zijn doel nadert.', 'De hartslag verandert in het model geleidelijk tijdens inspanning.'],
      ['Wat gebeurt direct na het werk in dit model?', 'De hartslag begint te dalen', 'De hartslag springt naar nul', 'Het maximum stijgt meteen', 'Volg de lijn net na de overgang.', 'De herstelcurve nadert de rusthartslag geleidelijk.'],
      ['Rust is 60 en maximum is 200 bpm. Hoeveel is 50% van de reserve boven rust?', '130 bpm', '100 bpm', '70 bpm', 'Tel de helft van 140 op bij 60.', '60 + 0,50 × (200 − 60) = 130 bpm.'],
      ['Twee profielen tonen allebei 140 bpm. Wat kan verschillen?', 'Hun aandeel van de hartslagreserve', 'De betekenis van de tijdas', 'Het aantal gemeten slagen per minuut', 'Vergelijk hun rustwaarde en maximum.', 'Dezelfde bpm kan bij ieder profiel een ander relatief deel voorstellen.']]
  },
  {
    id:'belasting', name:'Trainingsbelasting',
    intro:'Maak een fictieve trainingsweek en bekijk sessiebelasting, weekbelasting en resterende belasting.',
    help:'Sessiebelasting is in dit lesmodel minuten × intensiteit als breuk. De restbelasting neemt tussen sessies geleidelijk af.',
    task:'Houd het weektotaal gelijk en zet sessies eerst bij elkaar, daarna verspreid. Lees bij beide weken de hoogste restbelasting af. Verklaar het verschil.',
    steps:[
      ['Reken één sessie uit','Een sessie van 40 minuten op 60% levert in dit model 24 belastingseenheden op.',0],
      ['Tel een week op','Drie even zware sessies leveren drie keer zoveel belastingseenheden op. In de grafiek springt het weektotaal per sessie omhoog.',2],
      ['Volg het herstel','Na elke sessie neemt de restbelasting geleidelijk af. Bij een volgende sessie kan er nog belasting over zijn.',4],
      ['Vergelijk de planning','Een gelijke som kan een ander verloop geven. De piek verandert als de sessies dichter bij elkaar komen.',7]],
    questions:[
      ['Wat is de sessiebelasting van 40 minuten op 60%?', '24 eenheden', '100 eenheden', '2.400 eenheden', 'Gebruik 0,60 als breuk.', '40 × 0,60 = 24 belastingseenheden.'],
      ['Wat betekent frequentie in deze week?', 'Aantal sessies', 'Intensiteit per minuut', 'Duur van één herstelperiode', 'Tel hoe vaak er een sessie start.', 'Frequentie telt de sessies in zeven dagen.'],
      ['Wat neemt af tussen sessies?', 'Restbelasting', 'Het al opgetelde weektotaal', 'De duur van een afgelopen sessie', 'Volg het modelspoor zonder nieuwe sessie.', 'De restterm daalt door het vereenvoudigde herstel.'],
      ['Wat verandert bij dezelfde sessies dichter bij elkaar?', 'De restbelasting kan hoger oplopen', 'De duur van alle sessies wordt automatisch korter', 'Het weektotaal verdubbelt altijd', 'Kijk hoeveel restbelasting over is vóór de nieuwe sessie.', 'Een nieuw blok telt op bij wat nog over is.'],
      ['Welke combinatie geeft dezelfde sessiebelasting als 40 min op 50%?', '25 min op 80%', '50 min op 80%', '20 min op 50%', 'Reken met minuten × intensiteit als breuk.', 'Beide producten komen uit op 20 eenheden.'],
      ['Hoe krijg je het weektotaal bij vier gelijke sessies?', 'Vermenigvuldig de sessiebelasting met vier', 'Deel de sessiebelasting door vier', 'Tel bij de intensiteit vier procentpunten op', 'Tel de vier gelijke bijdragen op.', 'Het weektotaal is de som van alle sessiebelastingen.']]
  },
  {
    id:'interval', name:'Intervaltraining',
    intro:'Stel werk- en herstelblokken samen en vergelijk gevraagd vermogen, geleverd vermogen en vermoeidheid.',
    help:'Vermogen in watt is arbeid per seconde. In het voorbeeld daalt het werkvermogen als de gemodelleerde vermoeidheid oploopt.',
    task:'Maak twee reeksen met dezelfde werktijd. Halveer de hersteltijd in de tweede reeks. Vergelijk het geleverde vermogen in het laatste werkblok en noteer in welke fase je meet.',
    steps:[
      ['Begin een werkblok','De fictieve sporter heeft een beperkt vermogen in dit rekenvoorbeeld. In een werkblok stijgt de vermoeidheidsindex.',0],
      ['Herstel tussen blokken','In herstel zakt de index. Actief herstel levert een klein vermogen en heeft hier andere herstelparameters.',36],
      ['Herhaal dezelfde vraag','De gevraagde intensiteit blijft gelijk. Het geleverde vermogen kan in het volgende blok lager beginnen.',75],
      ['Vergelijk het laatste werkblok','Kijk naar het verschil tussen gevraagd en geleverd vermogen en gebruik de vermoeidheidsgrafiek om dit te verklaren.',251]],
    questions:[
      ['Wat meet een waarde in watt?', 'Vermogen', 'Totale arbeid', 'Aantal slagen per minuut', 'Watt is joule per seconde.', 'Vermogen is arbeid per tijdseenheid.'],
      ['Wat kan gebeuren bij korter herstel tussen blokken?', 'Meer vermoeidheid bij de start van het volgende blok', 'Vermoeidheid verdwijnt altijd volledig', 'Het gewerkte vermogen wordt automatisch hoger', 'Kijk hoe lang de aflopende curve kan dalen.', 'De resterende vermoeidheid kan stapelen.'],
      ['Wat is de totale werktijd bij 5 × 30 s?', '150 s', '35 s', '300 s', 'Tel alleen de werkperioden.', 'Vijf maal 30 seconden is 150 seconden.'],
      ['Wat stelt de index vermoeidheid voor?', 'Een dimensieloze waarde in dit model', 'Een bloedwaarde', 'Een gemeten aantal watt', 'Kijk naar de eenheid procent.', 'De index vat in het lesmodel één interne toestand samen.'],
      ['Waarom verschillen gevraagd en geleverd werkvermogen?', 'De vermoeidheidsindex verlaagt hier het geleverde vermogen', 'De tijdas loopt achteruit', 'De sporter wisselt na ieder interval', 'Bekijk het verschil bij hoge en lage vermoeidheid.', 'Het model verlaagt de levering als vermoeidheid stijgt.'],
      ['Hoe onderzoek je het effect van rustduur?', 'Verander alleen de rustduur', 'Verander ook profiel en intensiteit', 'Vergelijk een werkblok met een willekeurig herstelpunt', 'Houd andere variabelen gelijk.', 'Dan kun je het verschil aan de veranderde rustduur toeschrijven.']]
  },
  {
    id:'adaptatie', name:'Trainingsadaptatie',
    intro:'Vergelijk vereenvoudigde herstelcurves voor kracht, snelheid en uithoudingsvermogen. Let op: de tijdas is fictief. Het zijn geen echte dagen. Je kunt hier niet aflezen na hoeveel dagen jij het sterkst bent.',
    help:'Het diagram gebruikt een basisindex van 100. Het model telt een langzame aanpassingsbijdrage op en trekt een sneller afnemende vermoeidheidsbijdrage af.',
    task:'Begin met één prikkel en zoek de eerste kruising van index 100. Voeg daarna twee prikkels toe met korte of lange tussenpozen. Leg uit welke aannames het verschil veroorzaken.',
    steps:[
      ['Geef een prikkel','Vlak na de prikkel groeit in dit voorbeeld de vermoeidheidsbijdrage sterker dan de aanpassingsbijdrage.',0],
      ['Volg twee bijdragen','De vermoeidheidsbijdrage daalt sneller dan de aanpassingsbijdrage. Daardoor kan de netto-index herstellen.',1],
      ['Bekijk supercompensatie','Supercompensatie is in dit model de periode waarin de netto-index boven 100 ligt na herstel. De dagen op de tijdas zijn fictief. Bij echte sporters kan dat moment veel eerder of later komen.',3],
      ['Vergelijk het doel','Kracht, snelheid en duur gebruiken elk andere lesparameters. De uitkomst hangt af van die gekozen aannames.',10]],
    questions:[
      ['Hoe ontstaat de netto-index in dit model?', '100 + aanpassing − vermoeidheid', '100 + aanpassing + vermoeidheid', 'Vermoeidheid gedeeld door aanpassing', 'Vermoeidheid verlaagt de uitkomst.', 'De twee bijdragen hebben tegengestelde tekens.'],
      ['Wat betekent supercompensatie hier?', 'De index komt tijdelijk boven 100', 'De index blijft altijd onder 100', 'Vermoeidheid bereikt zijn hoogste waarde', 'Vergelijk de netto-index met de basislijn.', 'Het lesmodel laat een tijdelijke overschrijding van de basisindex zien.'],
      ['Welke bijdrage daalt sneller in dit model?', 'Vermoeidheid', 'Aanpassing', 'De basisindex', 'Bekijk welke curve als eerste weer dicht bij nul komt.', 'Dat verschil in verval maakt de tijdelijke stijging mogelijk.'],
      ['Wat gebeurt als twee prikkels dicht op elkaar volgen?', 'Bijdragen van beide prikkels kunnen overlappen', 'De eerste prikkel wordt uit de grafiek gewist', 'De basisindex springt altijd naar 200', 'Kijk naar de oude curve op de dag van de tweede prikkel.', 'Het model telt de overgebleven en nieuwe bijdragen op.'],
      ['Waarom verschillen de lijnen bij kracht en snelheid?', 'De gekozen modelparameters verschillen', 'De tijdas gebruikt andere dagen', 'Watt en hartslag worden verwisseld', 'Open de modelaannames.', 'Ieder lesprofiel heeft eigen coëfficiënten en vervaltijden.'],
      ['Wat kun je uit deze grafiek afleiden?', 'Wat de gekozen aannames doen met een fictieve herstelcurve', 'De beste persoonlijke trainingsdag voor een leerling', 'Een medische diagnose', 'Alle invoer en uitkomsten horen bij een lesmodel.', 'De curve is bedoeld om oorzaken binnen het model te onderzoeken.']]
  }
];
