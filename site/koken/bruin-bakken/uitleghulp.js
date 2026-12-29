/* Hulpteksten bij Uitleg van Bruin bakken (gedeeld/uitleghulp.js, regels: LABSTIJL.md §7a). */
import './hulpbeelden.js';
const beeld = n => `<div data-uh-anim="${n}"></div>`;
export const HULP = {
  vervolg: [
    {naar: '../../scheikunde/reactiesnelheid/index.html', tekst: 'Reactiesnelheid', waarom: 'Daar zie je waarom een reactie sneller gaat als het warmer is.'},
    {naar: '../ei/index.html', tekst: 'Het ei', waarom: 'Daar verandert eiwit door warmte, zonder dat er suiker meedoet.'}
  ],
  twee: {geen: 'De stap noemt alleen de twee soorten reacties. De volgende stappen leggen ze uit.'},
  maillard: {snap: `<p>Zie het als een dansfeest met twee groepen. De ene groep is suiker, de andere aminozuur. Elke danser pakt iemand uit de andere groep. Is er maar één groep op het feest, dan komt er geen paar. Dan is er dus geen maillardreactie.</p>${beeld('bb-dans')}`,
    voorkennis: [{naar: '../../scheikunde/reactielab.html', tekst: 'Reactievergelijkingen', waarom: 'Daar zie je wat er met stoffen gebeurt in een reactie.'}],
    meer: '<p>Niet elke suiker doet mee. Het moet een <strong>reducerende suiker</strong> zijn, zoals glucose, fructose, maltose of lactose. Tafelsuiker (sacharose) is dat niet. Die moet eerst splitsen in glucose en fructose. De bruine eindstoffen heten <strong>melanoïdinen</strong>. Ze zitten ook in koffie en bier.</p>'},
  geur: {snap: `<p>Open een fles parfum in een kamer. Na een tijdje ruik je het overal. Kleine deeltjes vliegen door de lucht naar je neus. Grote, zware deeltjes blijven in de fles. Zo is het ook met de stoffen uit de pan.</p>${beeld('bb-geur')}`,
    meer: '<p>In geroosterd eten zijn honderden geurstoffen gevonden. Een bekend voorbeeld is 2-acetyl-1-pyrroline. Die ruikt naar verse broodkorst en popcorn. Je neus merkt hem al bij een heel klein beetje op. Aminozuren met zwavel geven juist de geur van gebraden vlees.</p>'},
  water: {snap: `<p>Leg een natte en een droge handdoek in de zon. De droge wordt snel heet. De natte blijft koel, tot hij droog is. Verdampen kost warmte. Op vlees gebeurt hetzelfde: eerst droog, dan pas heet.</p>${beeld('bb-handdoek')}`,
    voorkennis: [{naar: '../../scheikunde/stoffenlab.html?onderdeel=zm', tekst: 'Stoffen', waarom: 'Daar zie je wat er met watermoleculen gebeurt bij verdampen.'}],
    meer: '<p>Eén gram water verdampen kost ongeveer 2,3 kJ. Daarmee kun je vijf gram water van 0 naar 100 °C verwarmen. In een snelkookpan is de druk hoger. Water kookt daar bij ongeveer 120 °C. Dan komt de maillardreactie wel langzaam op gang, ook al is alles nat.</p>'},
  deppen: {snap: `<p>Elke druppel op het vlees moet weg voordat het bruin wordt. Een vel keukenpapier haalt in een paar tellen weg wat de pan anders minutenlang moet verdampen. Zo spaar je tijd, en wordt het vlees van binnen niet te gaar.</p>${beeld('bb-deppen')}`,
    meer: '<p>Zout trekt eerst vocht uit het vlees. Zout je vlak voor het bakken, dan is het oppervlak soms juist nat. Zout je een uur eerder, dan trekt het vocht weer terug naar binnen. Olie in de pan vult de kleine kuiltjes tussen vlees en pan. Zo komt de warmte beter over.</p>'},
  dicht: {snap: `<p>Een korst is geen plastic zak. Het lijkt meer op een mandje: het houdt de vorm vast, maar water loopt er gewoon doorheen. Weeg een stuk vlees voor en na het bakken. Ook met een mooie korst is het lichter geworden.</p>${beeld('bb-mandje')}`,
    meer: '<p>Hoeveel vocht je verliest, hangt vooral af van de temperatuur <strong>binnen</strong> in het vlees. Vanaf ongeveer 60 °C trekken de eiwitten in de spieren sterk samen. Ze persen vocht naar buiten. Een vleesthermometer helpt dus meer dan een heel hete pan.</p>'},
  karamel: {snap: `<p>Kijk naar een suikerklontje in een hete pan. Eerst is het wit en hard. Dan smelt het tot een heldere stroop. Daarna kleurt het goud, bruin en zwart. Er komt niets bij. De suiker zelf verandert in andere stoffen.</p>${beeld('bb-klontje')}`,
    meer: '<p>Bij karamelliseren raken suikers eerst water kwijt. Daarna plakken de resten aan elkaar tot grote bruine moleculen. Er ontstaan ook kleine geurstoffen, zoals diacetyl, dat naar boter ruikt. Ga je door tot alles zwart is, dan blijft er vooral <strong>koolstof</strong> over.</p>'},
  basisch: {snap: `<p>Een aminozuur heeft een plek waarmee het de suiker vastpakt. In een zure omgeving zit daar een H⁺ op, als een dikke want om een hand. Een base trekt die want uit. Dan kan de hand de suiker grijpen.</p>${beeld('bb-want')}`,
    voorkennis: [{naar: '../../scheikunde/zuren-basen/index.html', tekst: 'Zuren en basen', waarom: 'Daar zie je wat zuur en basisch betekenen en wat H⁺ doet.'}],
    meer: '<p>De plek is de aminogroep. In zuur is dat –NH₃⁺. Die reageert niet met suiker. In een basische omgeving is het –NH₂, en die wel. Thuis kun je zuiveringszout gebruiken. Dat is een zwakkere base dan loog. Loog is bijtend. Daar werken bakkers mee met handschoenen en een bril.</p>'},
  tebruin: {snap: `<p>Denk aan een verkeerslicht. Goudgeel is het moment om te stoppen. Bak je door naar bruin, dan komt er meer acrylamide bij. Je kunt het er daarna niet meer uit halen. Stop dus op tijd.</p>${beeld('bb-licht')}`,
    meer: '<p>Acrylamide ontstaat uit één bepaald aminozuur, <strong>asparagine</strong>, en suiker. Boven ongeveer 120 °C gaat het snel. In een koude aardappel uit de koelkast verandert zetmeel in suiker. Bewaar aardappels die je gaat bakken daarom op een koele, donkere plek buiten de koelkast.</p>'}
};
