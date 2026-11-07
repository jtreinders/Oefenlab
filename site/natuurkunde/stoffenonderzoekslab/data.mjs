import {materials,fmt,boxVolume,buoyancy,convert} from './engine.mjs';
// Oorspronkelijke leerdoelcodes worden alleen in configuratie/opslag/documentatie gebruikt.
export const modules=[
 {name:'Stoffen herkennen',modes:[['properties','Stoffenonderzoek'],['safety','Veiligheidslab']],goals:['2.1.1','2.1.2','2.1.3','2.1.4']},
 {name:'Zuivere stoffen en mengsels',modes:[['mix','Mengen en bezinken'],['filter','Extraheren en filtreren'],['solvent','Alcohol als oplosmiddel · PLUS']],goals:['2.2.1','2.2.2','2.2.3','2.2.4']},
 {name:'Massa en volume',modes:[['scale','Weegschaal'],['cylinder','Maatcilinder'],['box','Volume van een balk'],['immersion','Onderdompelmethode'],['units','Omrekenen · PLUS']],goals:['2.3.1','2.3.2','2.3.3','2.3.4','2.3.5']},
 {name:'Dichtheid',modes:[['compare','Vergelijk eerlijk'],['density','Dichtheid berekenen'],['tank','Drijven, zweven en zinken'],['heat','Temperatuur · PLUS']],goals:['2.4.1','2.4.2','2.4.3','2.4.4','2.4.5']},
 {name:'Alles door elkaar',modes:[],goals:[]}
];
export const lessons={
 '2.1.1':{title:'Vier stofeigenschappen',mode:'properties',text:'Geur, kleur, smaak en brandbaarheid zijn stofeigenschappen. Smaak kun je beschrijven van bekende voeding. Proef nooit een onbekende stof. Massa en vorm horen bij het voorwerp.',question:'Welke eigenschap hoort bij de stof zelf?',options:['Kleur','Massa van het monster','Vorm van het flesje'],answer:'Kleur'},
 '2.1.2':{title:'Herkennen met meerdere waarnemingen',mode:'properties',text:'Witte kristallen kunnen suiker of zout zijn. Vergelijk meerdere eigenschappen. Soms zijn de veilige waarnemingen nog niet genoeg: dan kun je de stof niet zeker herkennen.',question:'Twee witte stoffen lossen op. Wat weet je zeker?',options:['De naam is nog niet zeker','Het is altijd zout','De stof is verdwenen'],answer:'De naam is nog niet zeker'},
 '2.1.3':{title:'Veilig onderzoeken',mode:'safety',text:'Gevaar hangt af van de stof, de hoeveelheid en hoe je ermee in contact komt. Lees het etiket. Meng nooit zomaar schoonmaakmiddelen. Meld een onbekende fles aan je docent.',question:'Wat doe je met een fles zonder etiket?',options:['Laat staan en waarschuw de docent','Even proeven','Aan de fles ruiken'],answer:'Laat staan en waarschuw de docent'},
 '2.1.4':{title:'Gevarensymbolen · PLUS',mode:'safety',text:'De vlam betekent ontvlambaar. De doodskop betekent acuut giftig. Het uitroepteken kan schadelijk of irriterend betekenen. De precieze risico’s en maatregelen lees je op het etiket.',question:'Welk symbool hoort bij acuut giftig?',options:['Doodskop','Vlam','Uitroepteken'],answer:'Doodskop'},
 '2.2.1':{title:'Eén stof of meer stoffen',mode:'mix',text:'Een zuivere stof bestaat uit één stof. Een mengsel bevat twee of meer stoffen. Water met suiker is een mengsel, ook als je de suiker niet meer ziet. Drinkwater is ook een mengsel.',question:'Zuiver water met suiker is…',options:['Een mengsel','Een zuivere stof','Alleen water'],answer:'Een mengsel'},
 '2.2.2':{title:'Helder of troebel',mode:'mix',text:'In een oplossing is de opgeloste stof fijn verdeeld: het mengsel is helder. Helder kan ook gekleurd zijn. De stof die oplost heet de opgeloste stof. De vloeistof waarin dat gebeurt heet het oplosmiddel. Een suspensie bevat vaste deeltjes in een vloeistof en is troebel. Bij stilstand kunnen die deeltjes bezinken.',question:'Water met krijtpoeder is…',options:['Een suspensie','Een oplossing','Een zuivere stof'],answer:'Een suspensie'},
 '2.2.3':{title:'Eerst oplossen, dan filteren',mode:'filter',text:'Extraheren is oplosbare stoffen uit een materiaal halen met een oplosmiddel. Bij thee is dat water. Daarna houdt een filter de blaadjes tegen: het residu. De doorgelaten vloeistof heet filtraat. Opgeloste stoffen gaan door een gewoon filter.',question:'Waar zit opgeloste suiker na filtreren?',options:['In het filtraat','In het residu','Nergens meer'],answer:'In het filtraat'},
 '2.2.4':{title:'Alcohol als oplosmiddel · PLUS',mode:'solvent',text:'Sommige geurstoffen en vetachtige stoffen lossen beter op in alcohol dan in water. Alcohol kan daarna verdampen. Dit is een veilige computersimulatie: werk niet zelf met brandbare oplosmiddelen.',question:'Waarom zit alcohol in veel parfums?',options:['Het is een oplosmiddel voor geurstoffen','Het maakt geurstoffen onoplosbaar','Het is niet brandbaar'],answer:'Het is een oplosmiddel voor geurstoffen'},
 '2.3.1':{title:'De massa van de inhoud',mode:'scale',text:'De weegschaal meet massa. Weeg eerst het lege bekerglas. Weeg daarna het bekerglas met vloeistof. Trek de lege massa af. Met tarra zet je de meter op nul met het lege glas erop.',question:'Glas: 65 g. Glas met water: 105 g. Massa water?',options:['40 g','105 g','170 g'],answer:'40 g'},
 '2.3.2':{title:'Volume aflezen op ooghoogte',mode:'cylinder',text:'Volume is de ruimte die iets inneemt. Lees de maatcilinder op ooghoogte bij de vloeistofspiegel af. Bij water neem je de onderkant van de holle spiegel. In onze tekening is de horizontale lijn die afleeshoogte. Tel eerst hoeveel mL één klein streepje is.',question:'Waarom lees je op ooghoogte af?',options:['Om een kijkfout te voorkomen','Om de massa te veranderen','Om meer water te krijgen'],answer:'Om een kijkfout te voorkomen'},
 '2.3.3':{title:'Kubieke centimeters',mode:'box',text:'Een kubus van 1 cm bij 1 cm bij 1 cm heeft een volume van 1 cm³. Een balk bevat lengte × breedte × hoogte van die kubusjes. Gebruik voor alle drie afmetingen centimeters.',question:'Een balk van 4 × 3 × 2 cm heeft volume…',options:['24 cm³','9 cm³','24 cm'],answer:'24 cm³'},
 '2.3.4':{title:'Een onregelmatig voorwerp meten',mode:'immersion',text:'Lees eerst de beginstand af. Dompel het voorwerp helemaal onder, zonder luchtbellen. Lees de eindstand af. Volume voorwerp = eindstand − beginstand. Een stijging van 20 mL betekent 20 cm³. In deze proef passen alle voorwerpen in de cilinder en zinken ze.',question:'Begin: 40 mL. Eind: 60 mL. Volume voorwerp?',options:['20 cm³','60 cm³','100 cm³'],answer:'20 cm³'},
 '2.3.5':{title:'Omrekenen · PLUS',mode:'units',text:'1 kg = 1000 g. 1 L = 1000 mL. 1 cm³ = 1 mL. 1 dm³ = 1 L. Van kg naar g vermenigvuldig je met 1000. Terug deel je door 1000.',question:'0,5 kg is…',options:['500 g','50 g','5000 g'],answer:'500 g'},
 '2.4.1':{title:'Massa per kubieke centimeter',mode:'compare',text:'Dichtheid vertelt hoeveel massa 1 cm³ van een stof heeft. Bij gelijk volume is een blokje met een grotere dichtheid zwaarder. Vergelijk dus blokjes met hetzelfde volume.',question:'Bij hetzelfde volume heeft koper meer massa dan aluminium. Koper heeft…',options:['Een grotere dichtheid','Een kleiner volume','Altijd dezelfde massa'],answer:'Een grotere dichtheid'},
 '2.4.2':{title:'Een stofeigenschap',mode:'compare',text:'Een groter blokje van dezelfde stof heeft meer massa én meer volume. De verhouding massa / volume blijft gelijk, zolang de temperatuur gelijk blijft. Dichtheid is daarom een stofeigenschap.',question:'Je verdubbelt het volume aluminium bij dezelfde temperatuur. De dichtheid…',options:['Blijft gelijk','Verdubbelt','Halveert'],answer:'Blijft gelijk'},
 '2.4.3':{title:'Dichtheid berekenen',mode:'density',text:'Dichtheid = massa / volume. Schrijf de gegevens op in g en cm³. Kies de formule, vul de getallen in en bereken het antwoord in g/cm³. Met 54 g en 20 cm³ krijg je 2,70 g/cm³.',question:'54 g / 20 cm³ geeft…',options:['2,7 g/cm³','1080 g/cm³','0,37 g/cm³'],answer:'2,7 g/cm³'},
 '2.4.4':{title:'Drijven, zweven of zinken',mode:'tank',text:'Kleiner dan de dichtheid van de vloeistof: drijven. Gelijk: zweven, volledig onder water zonder te stijgen of zakken. Groter: zinken. Bij drijven is het ondergedompelde deel gelijk aan dichtheid voorwerp / dichtheid vloeistof.',question:'Een blokje heeft dezelfde dichtheid als water. Het…',options:['Zweeft','Drijft altijd boven water','Zinkt'],answer:'Zweeft'},
 '2.4.5':{title:'Verwarmen en uitzetten · PLUS',mode:'heat',text:'Veel vaste stoffen zetten uit bij verwarmen. De massa blijft gelijk, het volume neemt toe. Daardoor neemt de dichtheid af. We gebruiken aluminium zonder faseovergang; dit geldt niet zomaar voor elke stof onder alle omstandigheden.',question:'De massa blijft gelijk en het volume groeit. De dichtheid…',options:['Neemt af','Neemt toe','Blijft altijd gelijk'],answer:'Neemt af'}
};
export const safety=[
 {scene:'Een onbekende fles heeft geen etiket.',risk:'Je weet niet welke stof en welk gevaar het is.',safe:'Laat de fles staan en waarschuw de docent.',bad:'Open de fles om te ruiken.'},
 {scene:'Een fles met het vlamsymbool staat naast een brander.',risk:'De stof of de damp kan ontbranden.',safe:'Waarschuw de docent en houd ontstekingsbronnen weg.',bad:'Zet de brander dichterbij.'},
 {scene:'Iemand wil twee schoonmaakmiddelen mengen.',risk:'Bij mengen kunnen gevaarlijke stoffen ontstaan.',safe:'Meng ze niet en lees de etiketten.',bad:'Meng ze om beter schoon te maken.'},
 {scene:'Iemand houdt een open fles direct onder de neus.',risk:'Damp kan schadelijk zijn bij inademen.',safe:'Stop en vraag de docent naar de veilige werkwijze.',bad:'Adem diep in om de stof te herkennen.'},
 {scene:'Een fles kan huid en ogen beschadigen.',risk:'Contact kan letsel veroorzaken.',safe:'Lees het etiket en gebruik de voorgeschreven bescherming.',bad:'Voel met je vinger of het prikt.'}
];
const pick=a=>a[Math.floor(Math.random()*a.length)],num=(a=2,b=10)=>a+Math.floor(Math.random()*(b-a+1));
function originalQuestion(goal){
 const L=lessons[goal],base={goal,mode:L.mode,hints:[L.text,`Bekijk de uitleg: ${L.title}. ${L.text}`],explanation:L.text};
 const choice=(prompt,options,answer)=>({...base,type:'choice',prompt,options,answer});
 const numeric=(prompt,answer,unit,extra={})=>({...base,type:'number',prompt,answer,unit,...extra});
 switch(goal){
 case '2.1.1':return choice('Welke rij bevat alleen stofeigenschappen?',['Geur, kleur, smaak en brandbaarheid','Massa, vorm, lengte en volume','Vorm, kleur, massa en prijs'],'Geur, kleur, smaak en brandbaarheid');
 case '2.1.2':{const x=pick([{d:'roodbruin, glanzend en niet oplosbaar in water',a:'koper'},{d:'grijs, glanzend en niet oplosbaar in water',a:'ijzer'},{d:'kleurloos, benzinegeur en mengt niet met water',a:'wasbenzine'},{d:'wit, kristallen en oplosbaar in water',a:'suiker of keukenzout; nog niet zeker'}]);return choice('Je monster is '+x.d+'. Welke conclusie past?',['koper','ijzer','wasbenzine','suiker of keukenzout; nog niet zeker'],x.a);}
 case '2.1.3':{const x=pick(safety);return choice(x.scene+' Wat is veilig?', [x.safe,x.bad,'Proef een klein beetje.'],x.safe);}
 case '2.1.4':{const x=pick([['ontvlambaar','Vlam'],['acuut giftig','Doodskop'],['schadelijk of irriterend','Uitroepteken']]);return {...choice('Wijs het symbool aan voor '+x[0]+'.',['Vlam','Doodskop','Uitroepteken'],x[1]),type:'symbol'};}
 case '2.2.1':{const x=pick([['gedestilleerd water','zuivere stof'],['suikerwater','mengsel'],['zuivere suiker','zuivere stof'],['drinkwater','mengsel'],['lucht','mengsel']]);return choice(x[0]+' is een…',['zuivere stof','mengsel'],x[1]);}
 case '2.2.2':{const x=pick(['suiker','zout','zand','krijt']);return choice('Je roert een kleine hoeveelheid '+x+' door water. Wat ontstaat?',['oplossing','suspensie'],['suiker','zout'].includes(x)?'oplossing':'suspensie');}
 case '2.2.3':if(Math.random()<.5)return {...base,type:'order',prompt:'Zet de stappen van thee zetten in de goede volgorde.',options:['Filteren','Water toevoegen','Laten trekken (extraheren)'],answer:['Water toevoegen','Laten trekken (extraheren)','Filteren']};else return {...base,type:'match',prompt:'Koppel de namen bij zand en water filtreren.',pairs:[['Zand in het filter','residu'],['Water na het filter','filtraat'],['Water bij thee trekken','oplosmiddel']]};
 case '2.2.4':return choice(L.question,L.options,L.answer);
 case '2.3.1':{const empty=num(50,90),water=num(20,100);return numeric(`Een leeg glas weegt ${empty} g. Met vloeistof weegt het ${empty+water} g. Wat is de massa van alleen de vloeistof?`,water,'g');}
 case '2.3.2':{const max=pick([100,200,500]),step=max===100?2:max===200?5:10,level=num(2,max/step-2)*step;return numeric('Lees de maatcilinder in de tekening af op ooghoogte. Een halve kleinste schaalstap afwijking is toegestaan.',level,'mL',{measurement:{max,level}});}
 case '2.3.3':{const l=num(),b=num(2,6),h=num(2,5);return numeric(`Een balk is ${l} cm lang, ${b} cm breed en ${h} cm hoog. Bereken het volume.`,boxVolume(l,b,h),'cm³');}
 case '2.3.4':{const begin=num(3,6)*10,v=pick([10,20,30]);return numeric(`Beginstand ${begin} mL, eindstand ${begin+v} mL. Bereken het volume van het volledig ondergedompelde voorwerp.`,v,'cm³');}
 case '2.3.5':{const [from,to]=pick([['kg','g'],['g','kg'],['L','mL'],['mL','L'],['cm³','mL'],['dm³','L']]),v=pick([.25,.5,1.5,2,25,250]);return numeric(`Reken om: ${fmt(v)} ${from} = … ${to}`,convert(v,from,to),to);}
 case '2.4.1':{const a=pick(Object.keys(materials)),b=pick(Object.keys(materials).filter(k=>k!==a));return choice(`Twee blokjes hebben beide 20 cm³ volume. Welk blokje heeft de meeste massa: ${a} (${fmt(materials[a].rho)} g/cm³) of ${b} (${fmt(materials[b].rho)} g/cm³)?`,[a,b],materials[a].rho>materials[b].rho?a:b);}
 case '2.4.2':return choice(L.question,L.options,L.answer);
 case '2.4.3':{const mat=pick(['aluminium','ijzer','glas','koper']),v=num(2,8)*10,m=materials[mat].rho*v;return numeric(`Een blokje heeft massa ${fmt(m)} g en volume ${v} cm³. Bereken de dichtheid. Rond af op twee decimalen.`,materials[mat].rho,'g/cm³',{type:'density',given:{m,v}});}
 case '2.4.4':{const rho=pick([.24,.78,.92,1,2.7,7.87]),liquid=pick([1,1.2]);return choice(`Voorwerp: ${fmt(rho)} g/cm³. Vloeistof: ${fmt(liquid)} g/cm³. Voorspel wat er gebeurt.`,['Zinkt','Zweeft','Drijft'],buoyancy(rho,liquid));}
 case '2.4.5':return choice(L.question,L.options,L.answer);
 }
}
// De variantcode benoemt de denkhandeling, niet de willekeurige getallen.
// Daardoor tellen twee versies van dezelfde som niet als twee verschillende vragen.
export const categories=['Herkennen','Toepassen','Verklaren en onderzoeken'];
const extra={
 '2.1.1':[
 ['Je wilt een onbekend materiaal vergelijken met een bekend materiaal. Wat vergelijk je?', 'Kleur en oplosbaarheid', 'Vorm en prijs', 'Massa en lengte'],
 ['Je maakt van een blokje een bolletje. Welke uitspraak klopt?', 'De vorm verandert; het materiaal kan hetzelfde blijven', 'Er ontstaat altijd een andere stof', 'De kleur moet veranderen']],
 '2.1.2':[
 ['Je ziet twee witte poeders. Wat is een veilige volgende stap onder begeleiding?', 'Vergelijk oplosbaarheid met een kleine hoeveelheid water', 'Proef beide poeders', 'Ruik direct boven de potten'],
 ['Twee monsters zijn wit en lossen allebei op. Een leerling noemt beide zout. Wat ontbreekt?', 'Een onderscheidende eigenschap; de gegevens zijn onvoldoende', 'Een grotere hoeveelheid van dezelfde waarneming', 'De vorm van het potje']],
 '2.1.3':[
 ['Er spat een onbekende vloeistof op tafel. Wat doe je?', 'Waarschuw de docent en voorkom contact', 'Veeg met je hand door de vloeistof', 'Meng er een schoonmaakmiddel bij'],
 ['Een leerling zegt: een heel klein beetje onbekende stof proeven is veilig. Wat klopt?', 'Ook een kleine hoeveelheid kan gevaarlijk zijn; proef nooit', 'Alle kleine hoeveelheden zijn veilig', 'Alleen de kleur bepaalt het gevaar']],
 '2.1.4':[
 ['Een fles heeft een vlamsymbool. Welke maatregel past?', 'Houd de fles weg van vuur en vonken', 'Gebruik de fles naast een brander', 'Het symbool betekent dat de stof niet kan branden'],
 ['Een etiket heeft een uitroepteken. Mag je alleen daarop een veilige werkwijze kiezen?', 'Nee, lees ook de risico’s en maatregelen op het etiket', 'Ja, alle stoffen met dit teken zijn ongevaarlijk', 'Ja, het betekent altijd precies hetzelfde risico']],
 '2.2.1':[
 ['Je lost zuivere suiker op in zuiver water. Hoe beschrijf je het resultaat?', 'Een mengsel met water en suiker', 'Eén nieuwe zuivere stof', 'Alleen water; de suiker is weg'],
 ['Drinkwater is helder. Bewijst dat dat het een zuivere stof is?', 'Nee, er kunnen stoffen opgelost zijn', 'Ja, alle mengsels zijn troebel', 'Ja, alleen gekleurde vloeistoffen zijn mengsels']],
 '2.2.2':[
 ['Een troebel mengsel bevat onoplosbare vaste deeltjes. Welke methode past?', 'Laat bezinken en filtreer de vaste deeltjes', 'Gebruik filtreren om opgeloste suiker te verwijderen', 'Roer tot de vaste deeltjes verdwijnen'],
 ['Een heldere blauwe vloeistof bezinkt niet. Wat kan dit zijn?', 'Een gekleurde oplossing', 'Altijd een suspensie omdat hij gekleurd is', 'Altijd een zuivere stof omdat hij helder is']],
 '2.2.3':[
 ['Je wilt geur- en kleurstoffen uit theeblaadjes halen. Wat doe je eerst?', 'Voeg water als oplosmiddel toe en laat trekken', 'Filter droge blaadjes zonder water', 'Verwijder eerst alle opgeloste stoffen met een filter'],
 ['Je filtreert water met opgelost zout. Waarom blijft het zout niet in het filter?', 'Opgeloste deeltjes gaan door een gewoon filter', 'Het zout verandert in water', 'Een filter houdt alleen water tegen']],
 '2.2.4':[
 ['Een geurstof lost slecht op in water maar goed in alcohol. Wat kies je in de simulatie?', 'Alcohol als oplosmiddel', 'Water omdat alles daarin oplost', 'Een filter als oplosmiddel'],
 ['Na verdampen van alcohol blijft minder vluchtige geurstof achter. Wat concludeer je?', 'Het oplosmiddel kan verdwijnen terwijl opgeloste stof achterblijft', 'Alcohol is veranderd in geurstof', 'Alle geurstof moet even snel verdampen als alcohol']],
 '2.3.1':[
 ['Je zet een leeg glas op de weegschaal en gebruikt tarra. Daarna voeg je water toe. Wat lees je af?', 'De massa van het toegevoegde water', 'De massa van glas en water samen', 'Het volume van het glas'],
 ['Een glas met inhoud weegt 105 g. Zonder lege massa kun je de massa van de inhoud niet weten. Waarom?', 'De weegschaal meet glas en inhoud samen', 'Water heeft geen massa', 'Je moet altijd 105 g verdubbelen']],
 '2.3.2':[
 ['Tussen 20 en 30 mL zitten vijf gelijke intervallen. Hoeveel is één interval?', '2 mL', '5 mL', '10 mL'],
 ['De watermeniscus is hol. Je kijkt van boven op de cilinder. Wat verbeter je?', 'Kijk op ooghoogte en lees de onderkant af', 'Lees de bovenste rand af van bovenaf', 'Verander de hoeveelheid water tot je goed kijkt']],
 '2.3.3':[
 ['Een balk is 20 mm lang, 3 cm breed en 2 cm hoog. Wat is het volume?', '12 cm³', '120 cm³', '25 cm³'],
 ['Alleen de lengte van een balk verdubbelt. Wat gebeurt met het volume?', 'Het volume verdubbelt', 'Het volume wordt achtmaal zo groot', 'Het volume blijft gelijk']],
 '2.3.4':[
 ['Welk voorwerp kun je zo met waterverplaatsing meten?', 'Een zinkende steen die niet oplost en helemaal past', 'Een suikerklontje dat oplost', 'Een blok dat half boven water blijft'],
 ['Bij dezelfde steen verhoog je de beginstand van 40 naar 50 mL. Wat verwacht je?', 'De eindstand stijgt 10 mL; het verschil blijft gelijk', 'Het gemeten steenvolume stijgt 10 cm³', 'De eindstand blijft altijd gelijk']],
 '2.3.5':[
 ['Een maatcilinder bevat 250 mL. Welk volume in cm³ hoort daarbij?', '250 cm³', '0,25 cm³', '250000 cm³'],
 ['Een leerling rekent 2 kg om naar 0,002 g. Welke redenering helpt?', 'Een gram is kleiner dan een kilogram, dus het getal moet groter worden', 'Bij omrekenen wordt altijd het getal kleiner', 'De massa van de stof verandert door de eenheid']],
 '2.4.1':[
 ['Stof A heeft 3 g per cm³ en stof B 2 g per cm³. Beide hebben 10 cm³. Welke massa past?', 'A: 30 g; B: 20 g', 'A: 3 g; B: 2 g', 'A: 20 g; B: 30 g'],
 ['Een groot houten blok weegt meer dan een klein koperen blok. Is hout daarom dichter?', 'Nee, vergelijk massa bij hetzelfde volume', 'Ja, het zwaarste voorwerp is altijd het dichtst', 'Ja, volume speelt geen rol']],
 '2.4.2':[
 ['Je deelt 20 cm³ aluminium van 54 g in twee gelijke stukken. Wat is de dichtheid per stuk?', '2,70 g/cm³', '1,35 g/cm³', '5,40 g/cm³'],
 ['Twee blokken van dezelfde stof bij dezelfde temperatuur hebben 27 g / 10 cm³ en 54 g / 20 cm³. Wat blijkt?', 'Massa en volume groeien evenredig; de dichtheid blijft gelijk', 'Het grote blok heeft tweemaal de dichtheid', 'Dichtheid hangt alleen af van de massa']],
 '2.4.3':[
 ['Een monster van 0,054 kg heeft volume 20 cm³. Welke berekening geeft dichtheid in g/cm³?', '54 / 20 = 2,70 g/cm³', '0,054 / 20 = 0,0027 g/cm³', '54 × 20 = 1080 g/cm³'],
 ['Een leerling berekent 20 cm³ / 54 g als dichtheid. Wat gaat fout?', 'Massa en volume zijn omgewisseld; deel gram door cm³', 'Je moet massa en volume optellen', 'Alleen de afronding is fout']],
 '2.4.4':[
 ['Een blokje van 1,00 g/cm³ zweeft in water van 1,00 g/cm³. Je kiest vloeistof van 1,20 g/cm³. Wat gebeurt?', 'Het blokje gaat drijven', 'Het blokje blijft altijd zweven', 'Het blokje zinkt'],
 ['Kurk blijft bij tweemaal zoveel volume drijven in hetzelfde water. Waarom?', 'Massa en volume groeien evenredig; de dichtheid blijft kleiner dan die van water', 'Meer massa betekent altijd zinken', 'De dichtheid van water verdubbelt']],
 '2.4.5':[
 ['Aluminium zet uit bij verwarmen zonder materiaalverlies. Welke grootheden vergelijk je voor dichtheid?', 'Dezelfde massa gedeeld door het grotere volume', 'Grotere massa gedeeld door hetzelfde volume', 'Dezelfde massa maal het grotere volume'],
 ['Bij afkoelen krimpt het modelblok weer zonder materiaalverlies. Wat gebeurt met de dichtheid?', 'Die neemt toe doordat het volume kleiner wordt', 'Die neemt af doordat massa verdwijnt', 'Die blijft altijd gelijk ongeacht de temperatuur']]
};
export function shuffled(values){const a=[...values];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
export function shuffledOrder(answer){const a=shuffled(answer);if(a.every((x,i)=>x===answer[i]))a.push(a.shift());return a;}
export function question(goal,variant=Math.floor(Math.random()*3)){
 let q;
 if(variant===0)q=originalQuestion(goal);
 else {const L=lessons[goal],[prompt,answer,...wrong]=extra[goal][variant-1];q={goal,mode:L.mode,type:'choice',prompt,options:[answer,...wrong],answer,hints:[L.text,L.text],explanation:L.text+' '+answer+'.'};}
 q.variant=goal+':'+variant;q.category=categories[variant];if(['2.3.1','2.3.2','2.3.3','2.3.4','2.3.5','2.4.3'].includes(goal)&&variant<2)q.category=categories[1-variant];
 if(q.type==='order')q.options=shuffledOrder(q.answer);
 else if(q.options)q.options=shuffled(q.options);
 q.hints[1]=q.type==='match'?q.pairs.map(x=>x.join(' → ')).join('; '):q.type==='order'?'Volgorde: '+q.answer.join(' → '):'Werk toe naar: '+(q.unit?fmt(q.answer)+' '+q.unit:q.answer)+'. '+q.explanation;
 return q;
}
export function round(moduleIndex){
 const gs=moduleIndex===4?Object.keys(lessons):modules[moduleIndex].goals,n=moduleIndex===4?10:6,used=new Map(),goals=shuffled(gs);
 return Array.from({length:n},(_,i)=>{const goal=goals[i%goals.length],seen=used.get(goal)||[];const variants=[0,1,2].filter(v=>!seen.includes(v));const variant=pick(variants);used.set(goal,[...seen,variant]);return question(goal,variant);});
}

export const situations={
 '2.1.1':'Je vergelijkt een metalen lepel met een plastic lepel.',
 '2.1.2':'Op de onderzoekstafel staan twee potjes met wit poeder.',
 '2.1.3':'Je vindt tijdens een practicum een onbekende fles.',
 '2.1.4':'Op een schoonmaakmiddel staan tekens voor gevaar.',
 '2.2.1':'In een glas water roer je een klein beetje suiker.',
 '2.2.2':'Na roeren ziet suikerwater er anders uit dan water met zand.',
 '2.2.3':'Bij thee zetten haal je stoffen uit blaadjes en houd je de blaadjes tegen.',
 '2.2.4':'In een virtuele parfumproef meng je een geurstof met alcohol.',
 '2.3.1':'Je wilt weten hoeveel water in een bekerglas weegt.',
 '2.3.2':'Je wilt 40 mL water afmeten voor een proef.',
 '2.3.3':'Je vergelijkt een rechthoekig blok met kubusjes van 1 cm³.',
 '2.3.4':'Een steen heeft geen rechte zijden om met een liniaal te meten.',
 '2.3.5':'Een verpakking vermeldt kilogrammen, je weegschaal toont grammen.',
 '2.4.1':'Twee even grote blokjes aluminium en koper voelen verschillend zwaar.',
 '2.4.2':'Je zaagt een blok aluminium in twee gelijke delen.',
 '2.4.3':'Je meet van een onbekend blokje de massa en het volume.',
 '2.4.4':'Een kurk drijft en een steen zinkt in hetzelfde water.',
 '2.4.5':'Een aluminium blokje wordt warmer zonder dat materiaal verdwijnt.'
};
