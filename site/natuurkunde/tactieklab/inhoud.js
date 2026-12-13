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
  voetbal: {name:'Voetbal'},
  basketbal: {name:'Basketbal'},
  volleybal: {name:'Volleybal'},
  hockey: {name:'Hockey'},
  handbal: {name:'Handbal'}
};

// De uitleg staat in kaarten.js en de oefenvragen in vragen.js.
export const modules = Object.entries(data).map(([id, value]) => ({
  id, ...value,
  intro:'Versleep een speler of de bal. Teken daarna een route of leg een opeenvolging van momenten vast.',
  help:'Kies een speler of de bal om met de pijlknoppen te verplaatsen. Gebruik Route tekenen en daarna de pijlknoppen om met het toetsenbord routepunten toe te voegen.'
}));
