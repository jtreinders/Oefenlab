export const scenarios = {
  voetbal: [
    {name:'Uit de druk opbouwen', start:{bal:[.24,.50],A3:[.24,.50],A4:[.21,.68],A7:[.39,.33],A8:[.41,.63],B10:[.32,.49],B9:[.38,.54]},
      task:'A3 krijgt druk van B10. Bouw een driehoek met A4 en A7. Teken een korte steunpass en vergelijk die met een langere pass door de as.',
      options:[['Via A4 buitenom','Een korte steunpass kan druk omzeilen. Meet of A4 ruimte heeft om daarna vooruit te spelen.'],['Direct naar A7','De pass wint terrein als de lijn open is. Laat B9 naar binnen schuiven en bekijk hoe de ruimte verandert.']],
      routes:{A7:[[.33,.26],[.43,.30]],A4:[[.19,.74]],bal:[[.21,.68],[.43,.30]]}},
    {name:'Balverlies op het middenveld', start:{bal:[.52,.47],B7:[.52,.47],A7:[.56,.52],A8:[.55,.40],A9:[.66,.35],B10:[.43,.25]},
      task:'B7 pakt de bal. Onderzoek directe druk door A7 én terugzakken met A8. Welke passlijn geef je de tegenstander in elke variant?',
      options:[['Direct druk zetten','Dichtbij de bal kun je tijd winnen. Teken ook wie de pass naar B10 afdekt.'],['Eerst terugzakken','Je kunt ruimte achter je verdediging verkleinen. B7 krijgt mogelijk tijd om een langere pass te kiezen.']],
      routes:{A7:[[.53,.50]],A8:[[.49,.34],[.43,.34]],B10:[[.41,.23],[.35,.20]]}}
  ],
  basketbal: [
    {name:'Spacing en screen', start:{bal:[.56,.49],A1:[.56,.49],A2:[.78,.24],A3:[.78,.77],A4:[.88,.46],A5:[.62,.73],B1:[.63,.47],B2:[.72,.27],B4:[.85,.56]},
      task:'A1 heeft de bal. Zet A5 stil naast de verdediger voor een screen. Vergelijk een route naar de basket met een pass naar A2.',
      options:[['Om het screen naar de basket','Er kan een rijlijn ontstaan als B1 om A5 heen moet. Laat een tweede verdediger helpen en kijk welke schutter vrijkomt.'],['Pass naar de hoek','Een verdediger kan moeten kiezen tussen helpen en bij een schutter blijven. Meet hoe lang de gekozen pass is.']],
      routes:{A5:[[.65,.53],[.65,.53],[.82,.50]],A1:[[.59,.61],[.72,.61],[.88,.52]],bal:[[.59,.61],[.72,.61],[.88,.52]]}},
    {name:'Tegen een 2-3-zone', formation:'2-3 zone', start:{bal:[.54,.50],A1:[.54,.50],A2:[.69,.13],A3:[.69,.87],A4:[.78,.43],A5:[.9,.76]},
      task:'B verdedigt in zones. Maak twee aanvallen. Wissel de bal langs de buitenkant en probeer daarna een pass naar A4 tussen de linies.',
      options:[['Bal naar de andere kant','De zone moet mee schuiven. Bekijk of A5 achter die schuivende zone ruimte krijgt.'],['Tussen de linies aanspelen','Vanuit het midden kan A4 twee kanten op. De pass is kwetsbaar als de bovenste verdedigers dicht bij elkaar staan.']],
      routes:{bal:[[.69,.13],[.78,.43],[.69,.87]],A5:[[.88,.83],[.91,.73]]}}
  ],
  volleybal: [
    {name:'Opslag ontvangen en aanvallen', start:{bal:[.93,.65],B1:[.93,.65],A6:[.18,.48],A3:[.40,.49]},
      task:'Teken de opslag naar A6, de pass naar spelverdeler A3 en de set-up naar een aanvaller. Vergelijk aanvallen via positie 4 en positie 2.',
      options:[['Via positie 4','Volg de pass naar de spelverdeler en bekijk hoe ver de overkant moet opschuiven om langs het net te blokkeren.'],['Via positie 2','De spelverdeler moet de bal mogelijk naar achteren spelen. Kijk welke verdediger de vrije diagonale ruimte afdekt.']],
      routes:{bal:[[.18,.48],[.40,.49],[.43,.19],[.77,.68]],A4:[[.36,.22],[.43,.19]],B3:[[.56,.54],[.56,.76]]}},
    {name:'Roteren na gewonnen rally', start:{bal:[.89,.81]},
      task:'Team A ontving de opslag en wint de rally. Roteer team A. Zoek wie nu op positie 1 staat. Teken daarna waar twee spelers na de opslag heen gaan.',
      options:[['Eerst rotatie bekijken','Volg speler A2 naar positie 1. De nummers op de shirts blijven bij de spelers.'],['Daarna velddekking tekenen','Na de opslag verschuiven spelers voor hun rol. Vergelijk wie de korte bal en wie de diepe bal kan dekken.']],
      routes:{A1:[[.20,.42]],A6:[[.14,.28]],bal:[[.25,.25],[.60,.53]]}}
  ],
  hockey: [
    {name:'Verleggen uit de zijlijn', start:{bal:[.34,.14],A7:[.34,.14],A3:[.22,.31],A8:[.36,.72],B9:[.40,.14],B7:[.37,.30]},
      task:'A7 wordt naar de zijlijn geduwd. Teken een pass terug naar A3 en verleg naar de overkant. Vergelijk met een pass recht vooruit.',
      options:[['Via de vrije kant opbouwen','De ploeg kan breedte maken. Je hebt wel tijd nodig voor de tussenpass terug.'],['Langs dezelfde lijn door','Je kunt meteen terrein winnen. Onderzoek of A7 een medespeler kan vinden zonder dat de pass langs B9 moet.']],
      routes:{A8:[[.37,.83],[.49,.81]],bal:[[.22,.31],[.49,.81]]}},
    {name:'Omschakelen richting cirkel', start:{bal:[.57,.48],A8:[.57,.48],A9:[.65,.23],A11:[.66,.72],B4:[.68,.37],B5:[.75,.56]},
      task:'A8 onderschept de bal. Laat A9 breed lopen en A11 diep lopen. Onderzoek met welke route een speler aanspeelbaar wordt richting de cirkel.',
      options:[['A9 breed aanbieden','Breedte kan een verdediger laten kiezen. Bekijk hoeveel terrein A9 daarna nog moet afleggen.'],['A11 diep laten gaan','De diepe route wint terrein. Vergelijk de lijnruimte vóór en ná het vastgelegde loopmoment.']],
      routes:{A9:[[.69,.12]],A11:[[.75,.68],[.89,.53]],bal:[[.69,.12],[.89,.53]]}}
  ],
  handbal: [
    {name:'Kruisen tegen 6-0', start:{bal:[.66,.35],A2:[.66,.35],A3:[.65,.53],A4:[.67,.68],A6:[.80,.49]},
      task:'Laat A2 en A3 kruisen voor de verdediging. Onderzoek of er meer ruimte ontstaat voor een worp op afstand of voor een pass naar de cirkelspeler.',
      options:[['Worp na het kruisen','Een verdediger moet de lopers overnemen. Meet waar de afstand tot de dichtstbijzijnde tegenstander het grootst is.'],['Pass naar de cirkelspeler','Als een verdediger uitstapt, kan er een opening achter die speler vallen. Teken de pass vlak nadat die ruimte ontstaat.']],
      routes:{A2:[[.72,.43],[.70,.57]],A3:[[.68,.46],[.76,.36]],bal:[[.68,.46],[.76,.36],[.80,.49]]}},
    {name:'Breed spelen tegen 5-1', formation:'5-1 verdediging', start:{bal:[.59,.50],A3:[.59,.50],A2:[.64,.25],A5:[.78,.10],A6:[.77,.54]},
      task:'B laat één verdediger uitstappen. Maak een breed aanvalspatroon en een alternatief via de cirkelspeler. Bekijk wanneer het gat achter de voorste verdediger openvalt.',
      options:[['Breed via A2 naar A5','De aanval trekt de achterste lijn opzij. Let op de kleinere werphoek dicht bij de achterlijn.'],['Via A6 achter de voorste verdediger','Er kan ruimte middenin ontstaan als twee verdedigers naar de bal stappen. Vergelijk de lijn naar A6 vóór en na het uitstappen.']],
      routes:{A6:[[.77,.55],[.78,.43]],bal:[[.64,.25],[.78,.10]],A5:[[.78,.10],[.88,.09]]}}
  ]
};

const data = {
  voetbal: {
    name:'Voetbal', steps:[
      ['Bekijk de formatie','4-3-3 telt vier verdedigers, drie middenvelders en drie aanvallers. De keeper komt daar nog bij.'],
      ['Maak een driehoek','Eén speler blijft breed. Een tweede speler komt schuin los. Zo ontstaan twee verschillende lijnen vanaf de bal.'],
      ['Lees de druk','Een verdediger die uitstapt, verkleint de tijd aan de bal. De ruimte achter die verdediger kan groeien.'],
      ['Schakel om','Na balverlies veranderen de rollen. Vergelijk meteen druk geven met terugzakken en de as sluiten.']],
    questions:[
      ['Hoeveel middenvelders staan in een 4-3-3?', 'Drie', 'Vier', 'Twee', 'Lees de middelste groep in de formatie.', 'De drie getallen tellen veldspelers per linie.'],
      ['Wat levert een driehoek op aan de bal?', 'Twee schuine passrichtingen', 'Een extra speler op het veld', 'Een kortere doellijn', 'Kijk vanuit de speler met de bal.', 'Spelers op verschillende hoeken openen verschillende lijnen.'],
      ['Wat verandert bij balverlies?', 'Aanvallen gaat over in verdedigen', 'De keeper wisselt van ploeg', 'De veldafmetingen veranderen', 'Wie heeft vanaf dat moment de bal?', 'Het team zonder bal moet nieuwe ruimtes afdekken.'],
      ['Waarom biedt een speler zich schuin aan?', 'Om uit de bestaande dekkingslijn te komen', 'Om op dezelfde lijn te blijven', 'Om de bal buiten te laten gaan', 'Trek een denkbeeldige lijn van bal naar verdediger.', 'Een andere hoek kan de pass vrijmaken.'],
      ['Wat betekent de as sluiten?', 'Doorgang door het midden beperken', 'De zijlijn verplaatsen', 'De bal op de middenstip leggen', 'De as is de strook door het midden.', 'Wie de as afdekt, stuurt de aanval vaak naar buiten.'],
      ['Waar kan ruimte ontstaan bij uitstappen?', 'Achter de uitstappende verdediger', 'Altijd in de voeten van die verdediger', 'Alleen buiten de lijnen', 'Welke ruimte verlaat de verdediger?', 'Een tweede verdediger kan die ruimte overnemen.']]
  },
  basketbal: {
    name:'Basketbal', steps:[
      ['Maak spacing','Spacing is ruimte tussen aanvallers. Geef de speler met de bal zowel een vrije rijlijn als een passoptie.'],
      ['Zet een screen','Een aanvaller kiest een stilstaande positie die een verdediger om moet lopen. De balbezitter kan langs het screen bewegen.'],
      ['Lees de hulpverdediging','Als een tweede verdediger helpt, kan een andere aanvaller vrijkomen. Teken een pass naar die speler.'],
      ['Laat een zone bewegen','Verplaats de bal snel van kant. Een zoneverdediging moet haar ruimtes opnieuw afdekken.']],
    questions:[
      ['Wat betekent spacing?', 'Ruimte tussen aanvallers', 'Meer punten voor een verre pass', 'Dicht bij dezelfde verdediger staan', 'Vergelijk een lege en volle rijlijn.', 'Goede onderlinge afstand kan rij- en passlijnen openen.'],
      ['Wat doet de speler die een screen zet?', 'Neemt een stilstaande positie in', 'Duwt de verdediger opzij', 'Pakt altijd zelf de bal', 'Denk aan ruimte zonder duwen.', 'Het screen verandert de route van de verdediger.'],
      ['Wat kan hulpverdediging vrijlaten?', 'De aanvaller bij wie de helper wegstapt', 'Altijd de eigen basket', 'Alleen de middenlijn', 'Volg de helper achteruit naar de vorige plek.', 'Een pass naar die vrijkomende aanvaller kan de hulp benutten.'],
      ['Waarop richt een zoneverdediging zich eerst?', 'Afgesproken ruimtes', 'Eenzelfde speler over het hele veld', 'Alleen de bal buiten het veld', 'Zone betekent gebied.', 'De verdedigers schuiven mee als de bal beweegt.'],
      ['Wat vergelijk je bij twee passlijnen?', 'Afstand tot de verdedigers langs de lijn', 'Kleur van de shirts', 'Aantal lijnen op het veld', 'Kijk ook tussen passer en ontvanger.', 'Een verdediger kan de bal onderweg onderscheppen.'],
      ['Wat kan een snelle kantwissel uitlokken?', 'De zone moet zijwaarts opschuiven', 'Het veld wordt breder', 'Alle verdedigers zitten automatisch vast', 'Volg waar de bal heen gaat.', 'Het opschuiven kan tijdelijk andere ruimtes openen.']]
  },
  volleybal: {
    name:'Volleybal', steps:[
      ['Lees de posities','Aan het net staan posities 4, 3 en 2. Achterin staan 5, 6 en 1, gezien vanaf je eigen achterlijn.'],
      ['Bouw een aanval','De eerste pass gaat vaak naar de spelverdeler. De tweede aanraking kan de bal klaarleggen voor een aanvaller.'],
      ['Lees blok en veldverdediging','Spelers aan het net kunnen blokkeren. De verdedigers achter het blok zoeken ruimte waar de bal langs of over het blok kan komen.'],
      ['Volg de rotatie','Wint de ontvangende ploeg het recht op opslag, dan schuift zij één positie door. De speler op positie 2 gaat naar 1 en serveert.']],
    questions:[
      ['Waar staat positie 1?', 'Rechtsachter', 'Linksvoor', 'Middenvoor', 'Kijk vanaf de eigen achterlijn.', 'Rechtsachter is de opslagpositie.'],
      ['Wie maakt doorgaans de tweede aanraking?', 'De spelverdeler', 'De scheidsrechter', 'Altijd de achterste verdediger', 'Wie legt de bal klaar voor de aanval?', 'De spelverdeler kiest een aanvaller en richting voor de set-up.'],
      ['Wanneer roteert de ontvangende ploeg?', 'Als ze het recht op opslag wint', 'Voor iedere aanraking', 'Alleen als de bal uitgaat op eigen opslag', 'Kijk of de opslag van kant wisselt.', 'De ontvangende ploeg schuift dan één positie door.'],
      ['Waarheen roteert de speler op positie 2?', 'Naar positie 1', 'Naar positie 3', 'Naar positie 5', 'Volg rechtsvoor naar rechtsachter.', 'De speler schuift naar de opslagpositie.'],
      ['Wat doet de verdediging achter een blok?', 'Ruimte dekken waar de bal langs kan', 'Allemaal direct tegen het net staan', 'Altijd dezelfde vierkante meter dekken', 'Welke ruimte beschermt het blok al?', 'Achterspelers vullen ruimte buiten de blokkering aan.'],
      ['Wat blijft bij dezelfde speler na rotatie?', 'Het shirtnummer', 'De rotatiepositie', 'De plek op de middellijn', 'Maak onderscheid tussen speler en plek.', 'Het nummer in het veld blijft bij de speler, de positie verandert.']]
  },
  hockey: {
    name:'Hockey', steps:[
      ['Bezet de breedte','Spelers aan weerskanten maken een kantwissel mogelijk. Spelers op verschillende dieptes geven ook opties vooruit en terug.'],
      ['Kom uit de dekking','Vanuit de bal gezien kan een verdediger een passlijn afdekken. Een schuine looproute kan de ontvangende speler zichtbaar maken.'],
      ['Verleg via een steunspeler','Een pass terug kan de hoek voor een pass naar de andere kant vergroten.'],
      ['Benut de omschakeling','Na een onderschepping is de tegenpartij onderweg naar haar verdedigende positie. Vergelijk breed opbouwen met snel richting cirkel spelen.']],
    questions:[
      ['Wat geeft een ploeg breedte?', 'Spelers aan beide kanten van het veld', 'Alle spelers in de cirkel', 'Iedereen op de bal af', 'Kijk dwars over het veld.', 'Een vrije kant biedt ruimte om het spel te verleggen.'],
      ['Wat kan een pass terug opleveren?', 'Een andere passhoek naar de vrije kant', 'Automatisch een strafcorner', 'Een kleiner veld', 'De bal vertrekt na die pass vanuit een nieuwe plek.', 'De steungever kan een lijn zien die eerst afgedekt was.'],
      ['Wat is vrijlopen?', 'Bewegen naar een plek waar je aanspeelbaar bent', 'Alleen recht naar het doel rennen', 'Van het veld weglopen', 'Kijk of een pass je kan bereiken.', 'Een schuine route kan je uit de dekking brengen.'],
      ['Wat begint na een onderschepping?', 'Omschakelen naar aanvallen', 'Dezelfde verdedigende taak', 'Een opslag zoals bij volleybal', 'Wie bezit nu de bal?', 'Medespelers kunnen meteen steun, breedte en diepte aanbieden.'],
      ['Waarmee onderzoek je een pass onder druk?', 'De dichtstbijzijnde verdediger én de passlijn', 'Alleen de afstand tot het doel', 'Alleen de zijlijn', 'Bekijk het begin en de weg van de bal.', 'Druk kan de passkeuze beperken en de lijn kan afgedekt zijn.'],
      ['Wat doet een speler die diepte biedt?', 'Maakt een aanspeelpunt verder vooruit', 'Blijft altijd naast de bal', 'Verplaatst de achterlijn', 'Kijk in de richting van het aanvalsdoel.', 'Diepte kan terrein winnen als de route en passlijn open zijn.']]
  },
  handbal: {
    name:'Handbal', steps:[
      ['Lees de verdediging','Bij 6-0 staan zes veldverdedigers dicht bij het doelgebied. Bij 5-1 staat één speler verder naar voren.'],
      ['Maak een kruisbeweging','Twee opbouwspelers kruisen van looprichting. De verdedigers moeten afspreken wie welke speler overneemt.'],
      ['Bekijk de ruimte aan de cirkel','De cirkelspeler kan aanspeelbaar worden als een verdediger uitstapt. Een hoekspeler kan juist profiteren als de verdediging naar binnen trekt.'],
      ['Vergelijk twee kansen','Teken een patroon door het midden en een patroon via de hoek. Kijk waar en wanneer er ruimte ontstaat.']],
    questions:[
      ['Wat betekent de 1 in 5-1 verdediging?', 'Eén veldverdediger staat verder naar voren', 'Eén aanvaller heeft de bal', 'Eén speler staat buiten het veld', 'Lees de groepen verdedigers.', 'De voorste speler kan opbouw en passlijnen verstoren.'],
      ['Wat gebeurt bij kruisen?', 'Twee aanvallers wisselen hun looprichting langs elkaar', 'De bal wordt over de zijlijn gegooid', 'Alle zes verdedigers lopen naar achteren', 'Volg de routes van twee spelers.', 'De routes vragen om afspraken voor het overnemen van de spelers.'],
      ['Wie zoekt ruimte dicht bij het doelgebied?', 'De cirkelspeler', 'Altijd de speler op de middenlijn', 'De scheidsrechter', 'Kijk naar de boog rond het doel.', 'Vanuit de cirkel kan een speler een opening achter de verdediging benutten.'],
      ['Waar staan zes veldverdedigers bij 6-0?', 'Dicht bij het doelgebied', 'Zes op de middenlijn', 'Allemaal buiten het speelveld', 'De nul telt de vooruitgeschoven verdedigers.', 'De verdedigers schermen gezamenlijk de ruimte rond hun doel af.'],
      ['Wat kan een brede aanval doen?', 'Verdedigers zijwaarts laten opschuiven', 'De werphoek altijd groter maken', 'De doelcirkel verplaatsen', 'Kijk waar de verdedigers heen moeten.', 'Bij meeschuiven kan elders een nieuwe opening ontstaan.'],
      ['Wanneer is een pass naar de cirkel kwetsbaar?', 'Als een verdediger dicht bij de passlijn staat', 'Zodra een aanvaller beweegt', 'Alleen als er publiek zit', 'Kijk langs de lijn van bal naar ontvanger.', 'De verdediger kan in de lijn stappen of de bal aantikken.']]
  }
};

export const modules = Object.entries(data).map(([id, value]) => ({
  id, ...value,
  intro:'Versleep een speler of de bal. Teken daarna een route of leg een opeenvolging van momenten vast.',
  help:'Kies een speler of de bal om met de pijlknoppen te verplaatsen. Gebruik Route tekenen en daarna de pijlknoppen om met het toetsenbord routepunten toe te voegen.'
}));
