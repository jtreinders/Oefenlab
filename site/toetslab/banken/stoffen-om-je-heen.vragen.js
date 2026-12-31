/* Vragenbank: Stoffen om je heen (scheikunde, vmbo bovenbouw)
   Eigen vragen bij het lab Stoffen om je heen (scheikunde/stoffen-om-je-heen/).
   Velden: zie banken/LEESMIJ.txt. */
(function(){
const L=['../scheikunde/stoffen-om-je-heen/index.html?tab=uitleg','Oefen dit bij Stoffen om je heen'];
TOETSLAB.add({
 id:'stoffen-om-je-heen', vak:'scheikunde', titel:'Stoffen om je heen', jaren:[3,4], niveaus:['vmbo-kgt','vmbo-gt'],
 omschrijving:'Etiketten en E-nummers, reacties in het dagelijks leven (haarverf, permanent, cement en carbid), afval scheiden en verwerken, en grondstoffen die opraken.',
 leerdoelen:[
  {id:'etiket',t:'Je kunt de informatie op een etiket lezen.',lab:L},
  {id:'enummer',t:'Je kunt uitleggen wat een E-nummer is en bij welke groep het hoort.',lab:L},
  {id:'haar',t:'Je kunt uitleggen wat er gebeurt bij haar verven en permanenten.',lab:L},
  {id:'cement',t:'Je kunt uitleggen waarom cement met water hard wordt.',lab:L},
  {id:'carbid',t:'Je kunt beschrijven wat er ontstaat als carbid met water reageert.',lab:L},
  {id:'scheiden',t:'Je kunt afval scheiden en rekenen met het deel dat gescheiden is.',lab:L},
  {id:'verwerken',t:'Je kunt manieren om afval te verwerken met elkaar vergelijken.',lab:L},
  {id:'voorraad',t:'Je kunt uitleggen waarom grondstoffen opraken en wat recyclen oplevert.',lab:L},
 ],
 vragen:[
 {id:'so01',rtti:'R',ld:'etiket',type:'mc',q:'Welk ingrediënt staat vooraan op een etiket?',opts:['Het ingrediënt waarvan er het meest in zit','Het ingrediënt dat het duurst is','Het ingrediënt waarvan er het minst in zit','Het ingrediënt met de kortste naam'],a:0,uitleg:'De lijst loopt van veel naar weinig.'},
 {id:'so02',rtti:'T1',ld:'etiket',type:'volgorde',q:'In een koek zit 40 g bloem, 25 g suiker, 15 g boter en 1 g zout. In welke volgorde staan ze op het etiket?',items:['bloem','suiker','boter','zout'],uitleg:'Het ingrediënt met de grootste massa staat vooraan.'},
 {id:'so03',rtti:'T2',ld:'etiket',type:'jo',q:'Op een etiket staat: water, suiker, appelsap, MELKeiwit, voedingszuur (E330). Juist of onjuist?',rij:[['Er zit meer suiker dan appelsap in.',true],['Iemand met een melkallergie kan dit veilig drinken.',false],['Er zit het minst voedingszuur in.',true]],p:2,uitleg:'De lijst loopt van veel naar weinig. Een allergeen valt op, hier door hoofdletters.'},
 {id:'so04',rtti:'R',ld:'enummer',type:'mc',q:'Wat betekent het als een stof een E-nummer heeft?',opts:['De stof is onderzocht en in Europa toegelaten.','De stof is altijd in een fabriek gemaakt.','De stof is slecht voor je.','De stof komt uit een Europees land.'],a:0,uitleg:'Ook stoffen uit de natuur, zoals vitamine C (E300), hebben een E-nummer.'},
 {id:'so05',rtti:'R',ld:'enummer',type:'koppel',q:'Koppel elke groep E-nummers aan de functie.',paren:[['E100 tot E199','kleur geven'],['E200 tot E299','langer houdbaar maken'],['E400 tot E499','dik maken']],p:2,uitleg:'E100: kleurstoffen. E200: conserveermiddelen. E400: onder andere verdikkingsmiddelen.'},
 {id:'so06',rtti:'T1',ld:'enummer',type:'mc',q:'Op een pak vleeswaren staat E250. Waarvoor zit die stof erin?',opts:['Om bacteriën te remmen','Om het vlees zoet te maken','Om het vlees dikker te maken','Om lucht in het vlees te krijgen'],a:0,uitleg:'E250 ligt tussen E200 en E299. Het is een conserveermiddel.'},
 {id:'so07',rtti:'R',ld:'haar',type:'mc',q:'Wat doet de eerste vloeistof bij een permanent?',opts:['Hij verbreekt de bruggen tussen de ketens in het haar.','Hij geeft het haar een andere kleur.','Hij maakt het haar droog.','Hij maakt nieuwe bruggen tussen de ketens.'],a:0,uitleg:'Als de bruggen los zijn, kan het haar een andere vorm krijgen.'},
 {id:'so08',rtti:'T1',ld:'haar',type:'volgorde',q:'Zet de stappen van blijvende haarverf in de goede volgorde.',items:['Kleine stoffen gaan het haar in.','De stoffen reageren met waterstofperoxide.','Er ontstaan grote deeltjes met kleur.','De kleur blijft na het spoelen zitten.'],uitleg:'De grote deeltjes ontstaan pas in het haar. Ze passen er niet meer uit.'},
 {id:'so09',rtti:'T2',ld:'haar',type:'mc',q:'Iemand met een permanent krijgt na drie maanden steile haren bij de hoofdhuid. Hoe komt dat?',opts:['Nieuw haar heeft nog de gewone bruggen.','De bruggen lossen op in shampoo.','De ketens in het haar zijn verdwenen.','De vloeistof werkt alleen bij kort haar.'],a:0,uitleg:'Het haar dat later is gegroeid, is niet behandeld.'},
 {id:'so10',rtti:'R',ld:'cement',type:'mc',q:'Waardoor wordt cement hard?',opts:['Door een reactie met water','Doordat het water verdampt','Doordat het zand smelt','Doordat het cement afkoelt'],a:0,uitleg:'Er ontstaan nieuwe kristallen die in elkaar haken.'},
 {id:'so11',rtti:'T1',ld:'cement',type:'jo',q:'Juist of onjuist?',rij:[['Beton kan onder water hard worden.',true],['Bij het hard worden van cement komt warmte vrij.',true],['Hard beton wordt weer zacht als je het nat maakt.',false]],p:2,uitleg:'Er zijn nieuwe stoffen ontstaan. Die lossen niet op in water.'},
 {id:'so12',rtti:'T2',ld:'cement',type:'mc',q:'Een bouwer legt op een hete dag nat doek over vers beton. Waarom?',opts:['Zo blijft er genoeg water voor de reactie.','Zo wordt het beton lichter.','Zo stopt de reactie meteen.','Zo lost het teveel aan cement op.'],a:0,uitleg:'Als het water verdampt, stopt de reactie. Het beton blijft dan zwakker.'},
 {id:'so13',rtti:'R',ld:'carbid',type:'mc',q:'Welk gas ontstaat er als carbid met water reageert?',opts:['ethyn','zuurstof','stikstof','koolstofdioxide'],a:0,uitleg:'Ethyn heet ook acetyleen. Het is zeer brandbaar.'},
 {id:'so14',rtti:'T1',ld:'carbid',type:'getal',q:'De reactie is CaC₂ + 2 H₂O → C₂H₂ + Ca(OH)₂. Hoeveel deeltjes water zijn nodig voor 6 deeltjes CaC₂?',a:12,tol:0.001,uitleg:'Bij elk deeltje CaC₂ horen 2 deeltjes H₂O. Dat zijn er 6 × 2 = 12.'},
 {id:'so15',rtti:'T2',ld:'carbid',type:'mc',q:'Een blik carbid staat open in een vochtige schuur. Waarom is dat gevaarlijk?',opts:['Er ontstaat een brandbaar gas door het vocht uit de lucht.','Het carbid gaat vanzelf gloeien door de zuurstof.','Het carbid verdampt en maakt de lucht koud.','Het blik wordt magnetisch.'],a:0,uitleg:'Waterdamp is ook water. Het ethyn dat ontstaat, kan met lucht ontploffen.'},
 {id:'so16',rtti:'R',ld:'scheiden',type:'koppel',q:'Koppel het afval aan de goede bak.',paren:[['bananenschil','gft'],['lege batterij','klein chemisch afval'],['leeg melkpak','pmd'],['gebroken kopje','restafval']],p:2,uitleg:'Pmd is plastic verpakkingen, metaal en drankkartons. Aardewerk hoort niet bij het glas.'},
 {id:'so17',rtti:'T1',ld:'scheiden',type:'getal',q:'Een gezin heeft 500 kg afval per jaar. Het scheidt 60 % daarvan. Hoeveel kg restafval blijft er over?',a:200,tol:0.5,eenheid:'kg',fouten:[[300,'Dit is het deel dat wel gescheiden is.']],p:2,uitleg:'60 % van 500 kg is 300 kg. Over blijft 500 − 300 = 200 kg.'},
 {id:'so18',rtti:'T2',ld:'scheiden',type:'mc',q:'Waarom mag een vette pizzadoos niet bij het papier?',opts:['Van papier met vet kun je geen goed nieuw papier maken.','Karton is geen papier.','Vet is klein chemisch afval.','Vet maakt het papier te zwaar.'],a:0,uitleg:'Papier moet schoon en droog zijn om er nieuw papier van te maken.'},
 {id:'so19',rtti:'R',ld:'verwerken',type:'mc',q:'Welk brandbaar gas ontstaat er in een stortplaats en bij vergisten?',opts:['methaan','zuurstof','helium','stikstof'],a:0,uitleg:'Bacteriën maken methaan als er geen zuurstof is.'},
 {id:'so20',rtti:'T1',ld:'verwerken',type:'jo',q:'Juist of onjuist?',rij:[['Voor composteren is zuurstof nodig.',true],['Voor vergisten is zuurstof nodig.',false],['Bij afval verbranden ontstaat CO₂.',true],['In Nederland wordt het meeste restafval gestort.',false]],p:2,uitleg:'Het meeste restafval gaat naar een afvalenergiecentrale.'},
 {id:'so21',rtti:'T2',ld:'verwerken',type:'mc',q:'Een gemeente wil van gft zowel brandstof als compost maken. Wat past het best?',opts:['eerst vergisten en de rest composteren','verbranden en de as uitstrooien','storten onder een laag grond','alleen composteren'],a:0,uitleg:'Vergisten levert biogas. Van wat overblijft, kun je compost maken.'},
 {id:'so22',rtti:'R',ld:'voorraad',type:'mc',q:'Waarom kan een metaal zoals koper opraken?',opts:['De voorraad in de grond groeit niet aan.','Koper verdampt uit de grond.','Koper verandert vanzelf in goud.','Koper kun je niet opnieuw smelten.'],a:0,uitleg:'Wat je uit de grond haalt, komt er niet bij. Recyclen helpt om minder nieuw nodig te hebben.'},
 {id:'so23',rtti:'T1',ld:'voorraad',type:'getal',q:'Er zit nog 8000 ton van een metaal in de grond. Elk jaar komt er 200 ton uit de grond. Hoeveel jaar is er nog?',a:40,tol:0.01,eenheid:'jaar',uitleg:'8000 : 200 = 40 jaar.'},
 {id:'so24',rtti:'T2',ld:'voorraad',type:'getal',q:'Een voorraad is genoeg voor 60 jaar. Daarna komt de helft van wat nodig is uit recycling. Voor hoeveel jaar is de voorraad nu genoeg?',a:120,tol:0.01,eenheid:'jaar',fouten:[[30,'Je haalt juist minder uit de grond. De voorraad gaat dus langer mee.'],[90,'Je hebt nog maar de helft nieuw nodig. De voorraad gaat dan twee keer zo lang mee.']],p:2,uitleg:'Er is nog maar de helft nieuw nodig. De voorraad gaat twee keer zo lang mee: 2 × 60 = 120 jaar.'}
 ]
});
})();
