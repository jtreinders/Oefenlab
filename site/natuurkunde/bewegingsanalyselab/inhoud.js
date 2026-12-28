/* Inhoud van Sportbewegingen: uitvoeringen per beweging, uitlegstappen en de vragenbank voor Oefenen.
   Scènes: a en b zijn uitvoeringen (sleutels uit presets); at is een fase (zie phaseTime in app.js);
   zoom = heel | voet | knie | heup | schouder; spieren/gewrichten/lijnen zetten lagen aan; voor = vooraanzicht.
   In vragen staan {goed} en {minder} voor de letter van de betere en de minder goede uitvoering. */

export const modules = [
  {
    id:'lopen', name:'Hardlopen',
    intro:'Vergelijk twee lopers die even snel lopen. Kijk waar de voet landt, hoe lang hij op de grond staat en welke spieren werken.',
    help:'Een pas is de afstand van de ene voet tot de volgende voet. Pasfrequentie = aantal passen per minuut. Snelheid = paslengte × passen per seconde.',
    task:'Zet A en B op dezelfde snelheid. Geef B een lagere pasfrequentie. Zoom in op de voet. Waar landt de voet van B? Vergelijk de remkracht in de meetwaarden en verklaar het verschil.',
    pair:['kort','lang'],
    presets:{
      kort:{label:'Kleine, snelle passen',verdict:'goed',reden:'De voet landt dicht onder je heup. Je remt minder en de knie vangt minder op.',config:{speed:3.3,cadence:180,strike:'hiel',lean:8}},
      gewoon:{label:'Gewone passen',verdict:'goed',reden:'Prima voor de meeste lopers. Een paar passen per minuut meer kan helpen als je voet ver voor je landt.',config:{speed:3.3,cadence:165,strike:'hiel',lean:8}},
      lang:{label:'Overstrekken: grote passen',verdict:'minder',reden:'De voet landt ver vóór je heup met een bijna gestrekte knie. Elke landing remt je af en belast je knie.',config:{speed:3.3,cadence:150,strike:'hiel',lean:4}},
      voorvoet:{label:'Landen op de voorvoet',verdict:'onzeker',reden:'Niet beter of slechter dan op de hiel. Minder belasting op de knie, meer op kuit en achillespees.',config:{speed:3.3,cadence:172,strike:'voorvoet',lean:8}},
      sprint:{label:'Sprinten',verdict:'goed',reden:'Bij een hoog tempo staat de voet heel kort op de grond. De steunfase wordt korter als je sneller loopt.',config:{speed:7,cadence:205,strike:'voorvoet',lean:14}}
    },
    knobs:{speed:['Snelheid',2,8,.1,'m/s'],cadence:['Pasfrequentie',140,220,2,'passen/min'],
      strike:['Voetlanding',[['hiel','Hiel eerst'],['midvoet','Hele voet tegelijk'],['voorvoet','Voorvoet eerst']]],lean:['Romp naar voren',0,20,1,'°']},
    techniek:[
      ['goed','Kleine, snelle passen bij hetzelfde tempo','De voet landt dichter onder je heup. Je remt minder, gaat minder op en neer en je knie hoeft minder op te vangen (Heiderscheit e.a. 2011).'],
      ['minder','Overstrekken: de voet ver vóór je lichaam','Je landt met een bijna gestrekte knie. Bij elke stap rem je af. Je knie krijgt de klap.'],
      ['onzeker','Hiel of voorvoet?','Er is geen beste voetlanding. Op de voorvoet belast je je knie minder, maar je kuit en achillespees meer. Overstappen maakt je eerst minder zuinig (Anderson e.a. 2020).']
    ],
    steps:[
      {id:'lo-fasen', title:'Lopen gaat in fasen',text:'Eén been doorloopt steeds dezelfde fasen. Eerst **landen en opvangen**, dan **afzetten**. Daarna zwaait het been door de lucht naar voren: de **zwaaifase**.',scene:{a:'gewoon',at:'opvang',lijnen:false}},
      {id:'lo-remmen', title:'Landen: de voorkant van je dij remt',text:'Bij het landen buigt je knie een beetje. De **vierhoofdige dijbeenspier** remt dat buigen af. De spier wordt langer terwijl hij spant. Dat zie je aan de strepen.',scene:{a:'gewoon',at:'opvang',zoom:'knie',spieren:true,gewrichten:true}},
      {id:'lo-afzetten', title:'Afzetten: kuit en bilspieren',text:'Daarna duw je je weg. De **kuitspier** trekt via de **achillespees** aan je hiel. Je **bilspieren** strekken je heup. Deze spieren worden korter: ze leveren kracht.',scene:{a:'gewoon',at:'afzet',zoom:'voet',spieren:true,gewrichten:true}},
      {id:'lo-zwaaien', title:'Zwaaien: heupbuigers en hamstrings',text:'De **heupbuigers** trekken je been naar voren. Vlak voor de landing remmen de **hamstrings** je onderbeen af. Daar raken hardlopers soms geblesseerd.',scene:{a:'gewoon',at:'voorbereiding',spieren:true}},
      {id:'lo-passen', title:'Even snel, maar andere passen',text:'Snelheid = paslengte × pasfrequentie. Bij **dezelfde snelheid** kun je kleine, snelle passen of grote, trage passen maken. Kijk waar de voet landt.',scene:{a:'kort',b:'lang',at:'contact',lijnen:true}},
      {id:'lo-overstrekken', title:'Overstrekken remt je af',text:'Bij grote passen landt de voet ver vóór je heup, met een bijna gestrekte knie. Dat heet **overstrekken**. De vloer duwt je dan naar achteren: je remt. In onderzoek met 45 lopers gaf 10 % meer passen bij hetzelfde tempo minder remmen en minder belasting op de knie.',scene:{a:'kort',b:'lang',at:'contact',lijnen:true,gewrichten:true}},
      {id:'lo-landing', title:'Hiel of voorvoet?',text:'Er is **geen beste voetlanding**. Op de voorvoet gaat er minder belasting naar je knie en meer naar je kuit en achillespees. Belangrijker: laat je voet niet ver vóór je lichaam landen.',scene:{a:'gewoon',b:'voorvoet',at:'contact',zoom:'voet',spieren:true,gewrichten:true}},
      {id:'lo-steunfase', title:'Sneller lopen: kortere steunfase',text:'Hoe sneller je loopt, hoe korter je voet op de grond staat. Bij joggen ongeveer een derde van de pascyclus, bij sprinten veel minder. Vergelijk de **contacttijd** in de meetwaarden.',scene:{a:'gewoon',b:'sprint',at:'afzet',lijnen:true}}
    ],
    vragen:[
      {type:'mc',vraag:'Welke fase zie je bij het voorste been?',scene:{a:'gewoon',at:'opvang'},opties:[
        {t:'Landen en opvangen',ok:true},
        {t:'Afzetten',fb:'Bij afzetten staat de voet achter je heup en duw je weg. Hier staat de voet nog vóór of onder je heup.'},
        {t:'Zwaaifase',fb:'In de zwaaifase raakt deze voet de grond niet. Kijk waar de voet is.'}],
        hint:'Staat de voet van het lichte been op de grond? Staat hij vóór of achter de heup?',uitleg:'De voet staat net op de grond, vóór de heup. Het lichaam vangt de landing op.'},
      {type:'mc',vraag:'Welke fase zie je bij het voorste been?',scene:{a:'gewoon',at:'afzet'},opties:[
        {t:'Afzetten',ok:true},
        {t:'Landen en opvangen',fb:'Bij landen staat de voet vóór je heup. Hier staat hij erachter en komt de hiel al los.'},
        {t:'Zwaaifase',fb:'De tenen raken de grond nog. In de zwaaifase is de voet helemaal los.'}],
        hint:'Kijk naar de hiel: is die al los van de grond?',uitleg:'De voet staat achter de heup en de hiel komt omhoog. Je duwt je af.'},
      {type:'mc',vraag:'Welke fase zie je bij het voorste been?',scene:{a:'gewoon',at:'zwaai'},opties:[
        {t:'Zwaaifase: het been gaat naar voren',ok:true},
        {t:'Afzetten',fb:'Bij afzetten raakt de voet de grond nog. Deze voet hangt in de lucht.'},
        {t:'Landen en opvangen',fb:'Bij landen staat de voet op de grond. Deze voet is los en de knie is sterk gebogen.'}],
        hint:'Raakt de voet de grond?',uitleg:'De voet is los en de knie is gebogen. Het been zwaait naar voren.'},
      {type:'mc',vraag:'Welke spier remt het buigen van de knie af bij het landen?',scene:{a:'gewoon',at:'opvang',zoom:'knie'},opties:[
        {t:'Vierhoofdige dijbeenspier (quadriceps)',ok:true},
        {t:'Hamstrings',fb:'De hamstrings zitten aan de achterkant. Die buigen de knie juist. Bij het landen moet de knie niet te ver buigen.'},
        {t:'Voorste scheenbeenspier',fb:'Die spier tilt je voet op. Hij werkt niet over de knie.'}],
        hint:'Welke spier zit aan de voorkant van je dij en kan je knie strekken?',uitleg:'De vierhoofdige dijbeenspier strekt de knie. Bij het landen remt hij het buigen af: hij wordt langer terwijl hij spant.'},
      {type:'mc',vraag:'Welke spier levert bij de afzet de meeste kracht in je enkel?',scene:{a:'gewoon',at:'afzet',zoom:'voet'},opties:[
        {t:'Kuitspier met achillespees',ok:true},
        {t:'Voorste scheenbeenspier',fb:'Die spier trekt je voet omhoog. Bij de afzet duw je je voet juist naar beneden.'},
        {t:'Tweehoofdige armspier (biceps)',fb:'Dat is een armspier. Kijk naar het onderbeen.'}],
        hint:'Welke spier zit aan de achterkant van je onderbeen?',uitleg:'De kuitspier trekt via de achillespees aan je hiel. Zo duw je je af over je tenen.'},
      {type:'mc',vraag:'Welke spiergroep trekt het been in deze fase naar voren?',scene:{a:'gewoon',at:'zwaai'},opties:[
        {t:'Heupbuigers',ok:true},
        {t:'Bilspieren',fb:'De bilspieren strekken je heup: ze trekken het been naar achteren.'},
        {t:'Kuitspier',fb:'De kuitspier werkt rond de enkel, niet rond de heup.'}],
        hint:'Het been draait in de heup naar voren. Welke spier zit aan de voorkant van de heup?',uitleg:'De heupbuigers (onder andere de lendespier) trekken het bovenbeen naar voren.'},
      {type:'mc',vraag:'De hamstrings werken hier, vlak voor de landing. Wat doen ze?',scene:{a:'gewoon',at:'voorbereiding',spieren:true},opties:[
        {t:'Ze remmen het onderbeen af voor de landing',ok:true},
        {t:'Ze duwen je omhoog',fb:'Omhoog duwen gebeurt bij de afzet, met kuit en bilspieren.'},
        {t:'Ze tillen je voet op',fb:'Dat doet de voorste scheenbeenspier.'}],
        hint:'Het onderbeen zwaait snel naar voren. Wat moet er vlak voor de landing gebeuren?',uitleg:'Het onderbeen zwaait snel naar voren. De hamstrings remmen het af. Ze worden langer terwijl ze spannen.'},
      {type:'mc',vraag:'Beide lopers lopen even snel. Welke uitvoering is beter, en waarom?',scene:{a:'kort',b:'lang',at:'contact',lijnen:true,wissel:true},opties:[
        {t:'{goed}: de voet landt dichter onder de heup, dus je remt minder',ok:true},
        {t:'{minder}: grote passen zijn zuiniger bij dezelfde snelheid',fb:'Bij dezelfde snelheid gaat het om waar je voet landt. Bij {minder} landt hij ver vóór de heup. Dan rem je meer.'},
        {t:'{minder}: een gestrekte knie vangt de klap beter op',fb:'Een gestrekte knie veert juist weinig. De klap gaat harder door je knie.'},
        {t:'{goed}: die loper is sneller',fb:'Beide lopen even snel. Kijk naar de meetwaarden.'}],
        hint:'Kijk naar de blauwe maatlijn: hoe ver landt de voet vóór de heup?',uitleg:'Met kleinere, snellere passen landt de voet dichter onder je lichaam. Je remt minder (Heiderscheit e.a. 2011).'},
      {type:'mc',vraag:'Links landt de loper op de hiel, rechts op de voorvoet. Wat is waar?',scene:{a:'gewoon',b:'voorvoet',at:'contact',zoom:'voet'},opties:[
        {t:'Er is geen beste voetlanding; land vooral niet ver vóór je lichaam',ok:true},
        {t:'Altijd op de voorvoet landen: dat voorkomt blessures',fb:'Dat is niet aangetoond. Op de voorvoet belast je je knie minder, maar je kuit en achillespees meer.'},
        {t:'Altijd op de hiel landen: dat is zuiniger',fb:'Gewone hiellopers en voorvoetlopers zijn even zuinig. Dat blijkt uit een overzicht van 53 onderzoeken.'}],
        hint:'Denk aan wat er bekend is uit onderzoek. Is er een winnaar?',uitleg:'Er is geen beste voetlanding (Anderson e.a. 2020). Wel belangrijk: laat je voet niet ver vóór je lichaam landen.'},
      {type:'getal',vraag:'Je loopt 3,0 m/s met 180 passen per minuut. Hoe lang is één pas?',eenheid:'m',antwoord:1,marge:.02,scene:{a:'kort',at:'contact'},
        fouten:[{waarde:.0167,marge:.002,fb:'Je deelde door het aantal passen per minuut. Reken eerst om naar passen per seconde: 180 : 60 = 3.'},
          {waarde:540,marge:1,fb:'Je vermenigvuldigde. Paslengte = snelheid : passen per seconde.'},{waarde:60,marge:1,fb:'Deel de snelheid door het aantal passen per seconde (3).'}],
        hint:'180 passen per minuut = 3 passen per seconde. In één seconde leg je 3,0 m af.',uitleg:'3 passen per seconde en 3,0 m per seconde: 3,0 : 3 = 1,0 m per pas.'},
      {type:'mc',vraag:'Voorspel: je zet meer passen per minuut, maar je loopt even snel. Wat gebeurt er met de afstand tussen voet en heup bij de landing?',scene:{a:'gewoon',at:'contact',lijnen:true},na:{a:'gewoon',b:'kort',at:'contact',lijnen:true},opties:[
        {t:'Die wordt kleiner',ok:true},
        {t:'Die wordt groter',fb:'Meer passen bij dezelfde snelheid betekent kortere passen. De voet komt dan minder ver naar voren.'},
        {t:'Die blijft gelijk',fb:'De passen worden korter. Dan verandert ook de plek waar de voet landt.'}],
        hint:'Gelijke snelheid en meer passen: wordt elke pas langer of korter?',uitleg:'Elke pas wordt korter. De voet landt dichter onder je heup. Rechts zie je het verschil.'},
      {type:'wijs',vraag:'Wijs de knie aan van het been dat landt.',soort:'gewricht',kandidaten:['enkel','knie','heup','schouder','elleboog'],goed:'knie',scene:{a:'gewoon',at:'opvang'},
        hint:'De knie zit tussen bovenbeen en onderbeen.',uitleg:'De knie verbindt het bovenbeen met het onderbeen.'},
      {type:'wijs',vraag:'Wijs de spier aan die je voet afzet tegen de grond.',soort:'spier',kandidaten:['kuitspier','scheenbeenspier','quadriceps','hamstrings','bilspieren'],goed:'kuitspier',scene:{a:'gewoon',at:'afzet',zoom:'knie',spieren:true},
        hint:'Zoek de spier aan de achterkant van het onderbeen.',uitleg:'De kuitspier trekt via de achillespees aan de hiel.'},
      {type:'mc',vraag:'Bij welk tempo staat de voet het kortst op de grond?',scene:{a:'gewoon',b:'sprint',at:'afzet',lijnen:true},opties:[
        {t:'Bij sprinten: hoe sneller, hoe korter de steunfase',ok:true},
        {t:'Bij joggen: dan zet je minder kracht',fb:'Bij joggen heb je meer tijd. De voet blijft juist langer op de grond.'},
        {t:'Even lang: de voet moet altijd dezelfde kracht leveren',fb:'Bekijk de contacttijd in de meetwaarden. Die verschilt duidelijk.'}],
        hint:'Kijk naar de contacttijd in de meetwaarden.',uitleg:'Bij sprinten staat de voet veel korter op de grond dan bij joggen (Novacheck 1998).'},
      {type:'wijs',vraag:'Wijs het gewricht aan waar de heupbuigers het been laten draaien.',soort:'gewricht',kandidaten:['heup','knie','enkel','onderrug','schouder'],goed:'heup',scene:{a:'gewoon',at:'zwaai'},
        hint:'De heupbuigers zitten tussen romp en bovenbeen.',uitleg:'De heup is het draaipunt tussen romp en bovenbeen.'}
    ]
  },
  {
    id:'springen', name:'Springen en landen',
    intro:'Vergelijk twee landingen na dezelfde sprong. Kijk naar de kracht van de vloer, hoe diep je zakt en hoe je knieën staan.',
    help:'De kracht van de vloer heet ook grondreactiekracht. Hoe korter je afremt, hoe groter die kracht. Zet bij Aanzicht het vooraanzicht aan om de knieën van voren te zien.',
    task:'Geef A en B dezelfde spronghoogte. Geef B een korte remtijd. Vergelijk de grootste kracht bij het landen. Zet daarna het vooraanzicht aan en kies bij B "knieën naar binnen".',
    pair:['zacht','stijf'],
    presets:{
      zacht:{label:'Zacht landen',verdict:'goed',reden:'Heup, knie en enkel buigen samen. Je remt over een langere tijd af, dus de kracht is kleiner.',config:{height:.35,land:.26,mass:60,knie:'recht'}},
      stijf:{label:'Stijf landen',verdict:'minder',reden:'Je buigt weinig. Je remt in heel korte tijd af: de kracht op knie en enkel is groot.',config:{height:.35,land:.1,mass:60,knie:'recht'}},
      binnen:{label:'Knieën naar binnen',verdict:'minder',reden:'De knieën zakken naar elkaar toe. Dat geeft extra belasting op de knie en de voorste kruisband.',config:{height:.35,land:.26,mass:60,knie:'binnen'}}
    },
    knobs:{height:['Spronghoogte',.12,.62,.01,'m'],land:['Remtijd bij landen',.08,.32,.01,'s'],mass:['Massa',40,90,1,'kg'],
      knie:['Knieën bij landen',[['recht','Boven de voeten'],['binnen','Naar binnen']]]},
    techniek:[
      ['goed','Zacht landen, knieën boven de voeten','Buig heup, knie en enkel tegelijk. Je remt langer af, dus de kracht is kleiner. Houd je knieën boven je voeten.'],
      ['minder','Stijf landen','Weinig buigen betekent kort afremmen. De kracht van de vloer wordt groot en komt vooral op knie en enkel.'],
      ['minder','Knieën naar binnen','Als je knieën naar elkaar toe zakken, wordt de voorste kruisband extra belast (Hewett e.a. 2005).']
    ],
    steps:[
      {id:'sp-afzetten', title:'Afzetten tegen de vloer',text:'Bij de afzet duwt de vloer harder omhoog dan de zwaartekracht omlaag trekt. Je **bilspieren**, **vierhoofdige dijbeenspier** en **kuitspier** worden korter en leveren kracht.',scene:{a:'zacht',at:'afzet',lijnen:true,spieren:true}},
      {id:'sp-lucht', title:'In de lucht',text:'In de **zweeffase** werkt alleen de zwaartekracht. Je zwaartepunt (de groene stip) gaat omhoog, staat even stil en valt terug.',scene:{a:'zacht',at:'zweef',lijnen:true}},
      {id:'sp-landen', title:'Landen is afremmen',text:'Bij het landen moet je snelheid naar nul. Dezelfde spieren werken nu andersom: ze **remmen af** en worden langer terwijl ze spannen.',scene:{a:'zacht',at:'landen',spieren:true,gewrichten:true}},
      {id:'sp-zacht', title:'Zacht of stijf landen',text:'Bij een zachte landing buig je meer en duurt het afremmen langer. Dan is de kracht van de vloer kleiner. Kracht × tijd blijft gelijk: **langere tijd = kleinere kracht**.',scene:{a:'zacht',b:'stijf',at:'landen',lijnen:true,gewrichten:true}},
      {id:'sp-knie', title:'Knieën boven je voeten',text:'Bekijk de landing van voren. Bij een goede landing blijven je knieën **boven je voeten**. Zakken ze naar binnen, dan wordt de **voorste kruisband** in je knie extra belast.',scene:{a:'zacht',b:'binnen',at:'landen',voor:true,lijnen:true,gewrichten:true}},
      {id:'sp-verschillen', title:'Verschillen tussen mannen en vrouwen',text:'Meisjes en vrouwen krijgen in sporten als voetbal, basketbal en hockey **vaker een kruisbandblessure** dan jongens en mannen. Ze landen gemiddeld vaker met de knieën naar binnen. Een **andere beste techniek** voor vrouwen is niet aangetoond: de adviezen gelden voor iedereen. Lees meer onder de stappen.',scene:{a:'binnen',at:'landen',voor:true,gewrichten:true}}
    ],
    vragen:[
      {type:'mc',vraag:'Welke fase zie je?',scene:{a:'zacht',at:'afzet'},opties:[
        {t:'Afzetten',ok:true},{t:'Zweeffase',fb:'De voeten staan nog op de vloer. In de zweeffase ben je los.'},{t:'Landen',fb:'Bij het landen kom je van boven. Hier ga je juist omhoog.'}],
        hint:'Ga je omhoog of omlaag? Raken de voeten de vloer?',uitleg:'Je strekt je benen en duwt je af.'},
      {type:'mc',vraag:'Welke fase zie je?',scene:{a:'zacht',at:'zweef'},opties:[
        {t:'Zweeffase',ok:true},{t:'Afzetten',fb:'Bij afzetten raken je voeten de vloer.'},{t:'Landen',fb:'Bij landen raken je voeten de vloer.'}],
        hint:'Raken de voeten de vloer?',uitleg:'Je bent los van de vloer. Alleen de zwaartekracht werkt.'},
      {type:'mc',vraag:'Welke kracht werkt er in deze fase op de springer?',scene:{a:'zacht',at:'zweef',lijnen:true},opties:[
        {t:'Alleen de zwaartekracht',ok:true},{t:'Zwaartekracht en de kracht van de vloer',fb:'De vloer kan alleen duwen als je hem raakt.'},{t:'Geen enkele kracht',fb:'De zwaartekracht werkt altijd. Daarom kom je weer naar beneden.'}],
        hint:'Kan de vloer duwen als je hem niet raakt?',uitleg:'In de lucht werkt alleen de zwaartekracht.'},
      {type:'mc',vraag:'Welke landing is beter, en waarom?',scene:{a:'zacht',b:'stijf',at:'landen',lijnen:true,wissel:true},opties:[
        {t:'{goed}: je remt langer af, dus de kracht van de vloer is kleiner',ok:true},
        {t:'{minder}: hoe korter het landen duurt, hoe kleiner de kracht',fb:'Het is andersom. Dezelfde snelheid in minder tijd kwijtraken vraagt een grotere kracht.'},
        {t:'Geen verschil, de spronghoogte is gelijk',fb:'De spronghoogte is gelijk, maar de remtijd niet. Vergelijk de blauwe pijlen.'}],
        hint:'Vergelijk de blauwe pijl omhoog. Welke is langer?',uitleg:'Langer afremmen geeft een kleinere kracht. Je knieën en enkels worden minder belast.'},
      {type:'mc',vraag:'Welke spieren remmen je af bij het landen?',scene:{a:'zacht',at:'landen'},opties:[
        {t:'Bilspieren, vierhoofdige dijbeenspier en kuitspier',ok:true},
        {t:'Buikspieren en grote borstspier',fb:'Die zitten in je romp. Ze helpen je romp stil te houden, maar remmen je benen niet af.'},
        {t:'Biceps en triceps',fb:'Dat zijn armspieren.'}],
        hint:'Welke gewrichten buigen bij het landen? De spieren rond die gewrichten remmen af.',uitleg:'Heup, knie en enkel buigen. De bilspieren, de vierhoofdige dijbeenspier en de kuitspier remmen dat af.'},
      {type:'mc',vraag:'De vierhoofdige dijbeenspier werkt bij het landen. Wordt hij korter of langer?',scene:{a:'zacht',at:'landen',zoom:'knie'},opties:[
        {t:'Langer: hij remt het buigen van de knie af',ok:true},
        {t:'Korter: hij strekt de knie',fb:'Dat gebeurt bij de afzet. Bij het landen buigt de knie juist.'},
        {t:'Hij blijft even lang',fb:'De knie buigt. Dan wordt de spier aan de voorkant langer.'}],
        hint:'Buigt of strekt de knie bij het landen?',uitleg:'De knie buigt, dus de voorkant van de dij wordt langer. De spier spant en remt af.'},
      {type:'mc',vraag:'Je ziet twee landingen van voren. Welke is veiliger voor je knie?',scene:{a:'zacht',b:'binnen',at:'landen',voor:true,wissel:true},opties:[
        {t:'{goed}: de knieën blijven boven de voeten',ok:true},
        {t:'{minder}: met de knieën naar binnen vang je meer op',fb:'Knieën naar binnen geeft extra zijwaartse belasting op de knie en de voorste kruisband.'},
        {t:'Allebei even veilig',fb:'Kijk of de knie recht boven de voet staat. Dat is bij één van de twee niet zo.'}],
        hint:'Trek in gedachten een lijn van de heup naar de voet. Staat de knie op die lijn?',uitleg:'Knieën boven de voeten is de veiligste landing.'},
      {type:'mc',vraag:'Wat is aangetoond over landen bij meisjes en vrouwen?',scene:{a:'binnen',at:'landen',voor:true},opties:[
        {t:'Ze krijgen in sporten als voetbal en basketbal vaker een kruisbandblessure',ok:true},
        {t:'Ze hebben een andere beste landingstechniek nodig',fb:'Dat is niet aangetoond. De adviezen voor goed landen gelden voor iedereen.'},
        {t:'Ze landen altijd met de knieën naar binnen',fb:'Niet altijd. Gemiddeld vaker, maar tussen personen zijn de verschillen groot.'}],
        hint:'Lees de stap over mannen en vrouwen in de Uitleg nog eens.',uitleg:'Het risico op een kruisbandblessure is bij vrouwen in die sporten hoger (Montalvo e.a. 2019). Een andere beste techniek is niet aangetoond.'},
      {type:'mc',vraag:'Wat is aangetoond over spierkracht bij mannen en vrouwen?',scene:{a:'zacht',at:'afzet'},opties:[
        {t:'Mannen zijn gemiddeld sterker, vooral in hun bovenlichaam',ok:true},
        {t:'Mannen en vrouwen zijn gemiddeld even sterk',fb:'Gemiddeld is er wel verschil: vrouwen hadden in onderzoek ongeveer de helft van de kracht in het bovenlichaam en twee derde in de benen.'},
        {t:'Elke man is sterker dan elke vrouw',fb:'Het gaat om gemiddelden. Er zijn veel vrouwen die sterker zijn dan veel mannen.'}],
        hint:'Het gaat om gemiddelden.',uitleg:'Mannen zijn gemiddeld sterker, vooral door grotere spiervezels. Er is veel overlap tussen personen (Miller e.a. 1993).'},
      {type:'getal',vraag:'Je landt met 2,6 m/s en remt in 0,26 s af. Hoeveel cm zak je? Gebruik: zakken = snelheid × remtijd : 2.',eenheid:'cm',antwoord:33.8,marge:1.5,scene:{a:'zacht',at:'landen'},
        fouten:[{waarde:67.6,marge:2,fb:'Je vergat te delen door 2.'},{waarde:.338,marge:.02,fb:'Dat is in meter. Reken om naar centimeter: × 100.'},{waarde:.676,marge:.02,fb:'Deel door 2 en reken om naar centimeter.'}],
        hint:'2,6 × 0,26 = 0,676 m. Deel door 2 en reken om naar cm.',uitleg:'2,6 × 0,26 : 2 = 0,338 m = ongeveer 34 cm.'},
      {type:'mc',vraag:'De pijl omhoog is langer dan de pijl omlaag. Wat betekent dat?',scene:{a:'stijf',at:'landen',lijnen:true},opties:[
        {t:'De vloer remt je af: de totale kracht wijst omhoog',ok:true},
        {t:'Je gaat al weer omhoog',fb:'Je beweegt nog omlaag, maar je snelheid neemt af. Daarvoor is een kracht omhoog nodig.'},
        {t:'De zwaartekracht is even weg',fb:'De zwaartekracht werkt altijd: dat is de pijl omlaag.'}],
        hint:'Trek de pijl omlaag af van de pijl omhoog. Welke kant blijft over?',uitleg:'De totale kracht wijst omhoog. Daardoor neemt je snelheid naar beneden af.'},
      {type:'wijs',vraag:'Wijs de spier aan die het buigen van je knie afremt bij het landen.',soort:'spier',kandidaten:['quadriceps','hamstrings','kuitspier','buikspieren','rugspieren'],goed:'quadriceps',scene:{a:'zacht',at:'landen',spieren:true},
        hint:'Zoek de spier aan de voorkant van je bovenbeen.',uitleg:'De vierhoofdige dijbeenspier zit aan de voorkant van je dij.'},
      {type:'wijs',vraag:'Wijs de enkel aan.',soort:'gewricht',kandidaten:['enkel','knie','heup','pols','elleboog'],goed:'enkel',scene:{a:'zacht',at:'landen'},
        hint:'De enkel zit tussen onderbeen en voet.',uitleg:'De enkel verbindt het onderbeen met de voet.'},
      {type:'wijs',vraag:'Wijs de heup aan.',soort:'gewricht',kandidaten:['heup','knie','onderrug','schouder','enkel'],goed:'heup',scene:{a:'stijf',at:'afzet'},
        hint:'De heup zit tussen romp en bovenbeen.',uitleg:'De heup verbindt de romp met het bovenbeen.'}
    ]
  },
  {
    id:'werpen', name:'Werpen',
    intro:'Vergelijk een worp met het hele lichaam en een worp met alleen de arm. Kijk naar de volgorde: heup, romp, elleboog, hand.',
    help:'De kinetische keten is de volgorde waarin je lichaamsdelen versnellen: van groot naar klein. Het bovenaanzicht linksboven laat zien hoe heup (groen) en schouders (paars) draaien.',
    task:'Zet A op "Hele lichaam" en B op "Alleen de arm". Speel de worp af op ¼×. Welk lichaamsdeel is als eerste het snelst? Vergelijk daarna het bereik.',
    pair:['keten','arm'],
    presets:{
      keten:{label:'Hele lichaam: heup en romp draaien mee',verdict:'goed',reden:'Benen en romp leveren veel kracht. Elk lichaamsdeel versnelt als het vorige op topsnelheid is. De bal gaat harder.',config:{style:'keten',angle:38,speed:20,drag:.02}},
      arm:{label:'Alleen de arm',verdict:'minder',reden:'Heup en romp draaien niet mee. De bal gaat minder hard en je schouder moet het goedmaken.',config:{style:'arm',angle:38,speed:14,drag:.02}}
    },
    knobs:{style:['Uitvoering',[['keten','Hele lichaam'],['arm','Alleen de arm']]],angle:['Afwerphoek',10,70,1,'°'],speed:['Balsnelheid bij loslaten',6,24,.5,'m/s'],
      drag:['Luchtweerstand',[['0','Geen'],['0.02','Gewone bal'],['0.06','Lichte bal']]]},
    techniek:[
      ['goed','Gooien met het hele lichaam','Zet af met je benen, draai eerst je heup, dan je romp, en pas daarna schouder, elleboog en pols. Elk deel geeft zijn snelheid door aan het volgende (Seroyer e.a. 2010).'],
      ['minder','Alleen uit de arm gooien','Zonder heup- en rompdraai gaat de bal minder hard. Je schouder moet veel harder werken om dat goed te maken.']
    ],
    steps:[
      {id:'we-stap', title:'Een stap naar voren',text:'Een goede worp begint bij de benen. Je zet een **pas naar voren** met het been aan de andere kant dan je werparm. Je **bilspieren** en **vierhoofdige dijbeenspier** zetten af.',scene:{a:'keten',at:'pas',spieren:true}},
      {id:'we-elastiek', title:'Eerst de heup, dan de romp',text:'Je heup draait eerst naar het doel. Je schouders blijven nog even achter. Zo worden de **schuine buikspieren** en de **grote borstspier** uitgerekt, als een elastiek. Kijk naar het bovenaanzicht.',scene:{a:'keten',at:'opspannen',spieren:true,gewrichten:true}},
      {id:'we-keten', title:'Van groot naar klein',text:'Daarna draait de romp, dan strekt de **driehoofdige armspier** je elleboog en klapt je pols door. Elk deel versnelt als het vorige op topsnelheid is. Dit heet de **kinetische keten**.',scene:{a:'keten',at:'versnellen',zoom:'schouder',spieren:true,gewrichten:true}},
      {id:'we-remmen', title:'Afremmen na het loslaten',text:'Na het loslaten moet je arm stoppen. De **schouderspieren aan de achterkant** (rotatorenmanchet) en de biceps remmen af. Ze worden langer terwijl ze spannen.',scene:{a:'keten',at:'uitzwaaien',zoom:'schouder',spieren:true,gewrichten:true}},
      {id:'we-arm', title:'Alleen de arm',text:'Zonder heup- en rompdraai gaat de bal minder hard en minder ver. Je schouder moet het goedmaken. Als heup en romp 20 % minder energie leveren, moet je schouder ongeveer een derde sneller draaien voor dezelfde bal.',scene:{a:'keten',b:'arm',at:'versnellen',spieren:true,gewrichten:true}},
      {id:'we-hoek', title:'De afwerphoek',text:'Zonder luchtweerstand en vanaf de grond is 45° de beste hoek. Jij laat de bal hoger los dan hij landt en er is luchtweerstand. Daarom ligt de beste hoek meestal **lager dan 45°**.',scene:{a:'keten',at:'uitzwaaien'}}
    ],
    vragen:[
      {type:'mc',vraag:'Welke fase van de worp zie je?',scene:{a:'keten',at:'pas'},opties:[
        {t:'Een pas naar voren zetten',ok:true},{t:'Versnellen en loslaten',fb:'De arm is nog niet naar voren gekomen. De bal zit nog achter.'},{t:'Uitzwaaien',fb:'Uitzwaaien komt na het loslaten.'}],
        hint:'Waar is het voorste been? Staat het al op de grond?',uitleg:'Het voorste been stapt naar voren. De worp begint bij de benen.'},
      {type:'mc',vraag:'Welke fase van de worp zie je?',scene:{a:'keten',at:'opspannen'},opties:[
        {t:'Heup draait, arm gaat naar achteren',ok:true},{t:'Een pas naar voren zetten',fb:'Het voorste been staat al op de grond.'},{t:'Uitzwaaien',fb:'De bal is nog niet losgelaten.'}],
        hint:'Kijk naar het bovenaanzicht: wie draait er al, heup of schouders?',uitleg:'De heup draait al naar het doel. De arm staat ver naar achteren.'},
      {type:'mc',vraag:'Welke fase van de worp zie je?',scene:{a:'keten',at:'uitzwaaien'},opties:[
        {t:'Afremmen en uitzwaaien',ok:true},{t:'Versnellen en loslaten',fb:'De bal is al los. Kijk naar de kleine kaart rechtsboven.'},{t:'Heup draait, arm gaat naar achteren',fb:'De arm is al naar voren gekomen.'}],
        hint:'Zit de bal nog in de hand?',uitleg:'De bal is los. De arm wordt afgeremd en zwaait uit.'},
      {type:'mc',vraag:'Welke worp is beter, en waarom?',scene:{a:'keten',b:'arm',at:'versnellen',wissel:true},opties:[
        {t:'{goed}: heup en romp draaien mee, zo krijgt de bal meer snelheid',ok:true},
        {t:'{minder}: met alleen de arm gooi je verder omdat je beter richt',fb:'Richten is iets anders dan ver gooien. Vergelijk het bereik op de kleine kaart.'},
        {t:'Allebei even goed: alleen de arm gooit de bal',fb:'Benen en romp leveren juist veel van de kracht. Kijk naar het bovenaanzicht.'}],
        hint:'Kijk naar het bovenaanzicht en naar het bereik rechtsboven.',uitleg:'Met heup- en rompdraai gaat de bal harder en verder (Seroyer e.a. 2010).'},
      {type:'mc',vraag:'In welke volgorde zijn de lichaamsdelen het snelst bij een goede worp?',scene:{a:'keten',at:'versnellen',keten:true},opties:[
        {t:'Heup → romp → elleboog → hand',ok:true},
        {t:'Hand → elleboog → romp → heup',fb:'Het begint bij de grote, zware delen. De hand komt als laatste.'},
        {t:'Alles tegelijk',fb:'Kijk naar de grafiek: de pieken komen na elkaar.'}],
        hint:'Kijk in de grafiek welke piek het eerst komt.',uitleg:'Van groot naar klein: heup, romp, elleboog, hand.'},
      {type:'mc',vraag:'Welke spier strekt de elleboog bij het gooien?',scene:{a:'keten',at:'versnellen',zoom:'schouder'},opties:[
        {t:'Driehoofdige armspier (triceps)',ok:true},
        {t:'Tweehoofdige armspier (biceps)',fb:'De biceps buigt de elleboog. Bij het gooien strekt de elleboog.'},
        {t:'Deltaspier',fb:'De deltaspier tilt je arm op bij de schouder.'}],
        hint:'De spier zit aan de achterkant van je bovenarm.',uitleg:'De triceps zit aan de achterkant van je bovenarm en strekt de elleboog.'},
      {type:'mc',vraag:'Welke spieren laten je romp naar voren draaien?',scene:{a:'keten',at:'versnellen'},opties:[
        {t:'Schuine buikspieren',ok:true},{t:'Rugspieren',fb:'De rugspieren houden je rug recht. Draaien doe je vooral met je schuine buikspieren.'},{t:'Kuitspier',fb:'Die zit in je onderbeen.'}],
        hint:'Ze zitten aan de zijkant van je buik.',uitleg:'De schuine buikspieren draaien je romp.'},
      {type:'mc',vraag:'Na het loslaten remmen de schouderspieren aan de achterkant de arm af. Hoe werken ze?',scene:{a:'keten',at:'uitzwaaien',zoom:'schouder'},opties:[
        {t:'Ze spannen en worden daarbij langer',ok:true},{t:'Ze worden korter',fb:'De arm zwaait naar voren. De spieren aan de achterkant worden dan uitgerekt.'},{t:'Ze ontspannen helemaal',fb:'Dan zou niets de arm afremmen.'}],
        hint:'De arm zwaait naar voren. Wat gebeurt er met spieren aan de achterkant?',uitleg:'Ze remmen af: ze spannen terwijl ze langer worden.'},
      {type:'mc',vraag:'Je gooit zonder heup- en rompdraai, maar je wilt toch hard gooien. Wat betekent dat voor je schouder?',scene:{a:'arm',at:'versnellen',gewrichten:true},opties:[
        {t:'De schouder moet harder draaien en wordt zwaarder belast',ok:true},
        {t:'De schouder wordt minder belast, want je romp doet niets',fb:'De arm moet alle snelheid zelf maken. Dat vraagt meer van je schouder.'},
        {t:'Er verandert niets aan je schouder',fb:'Minder hulp van heup en romp betekent meer werk voor de schouder.'}],
        hint:'Wie levert de snelheid als heup en romp niet meedoen?',uitleg:'20 % minder energie uit heup en romp vraagt ongeveer 34 % meer draaisnelheid in de schouder (Kibler, in Seroyer e.a. 2010).'},
      {type:'wijs',vraag:'Wijs het gewricht aan dat bij het naar achteren brengen van de arm het zwaarst wordt belast.',soort:'gewricht',kandidaten:['schouder','elleboog','heup','knie','pols'],goed:'schouder',scene:{a:'keten',at:'opspannen'},
        hint:'Het gewricht waar de arm aan de romp vastzit.',uitleg:'De schouder draait ver naar achteren en wordt zwaar belast.'},
      {type:'wijs',vraag:'Wijs de elleboog van de werparm aan.',soort:'gewricht',kandidaten:['elleboog','schouder','pols','heup','knie'],goed:'elleboog',scene:{a:'keten',at:'opspannen'},
        hint:'Tussen bovenarm en onderarm.',uitleg:'De elleboog verbindt bovenarm en onderarm.'},
      {type:'wijs',vraag:'Wijs de grote borstspier aan.',soort:'spier',kandidaten:['borstspier','buikspieren','deltaspier','triceps','rugspieren'],goed:'borstspier',scene:{a:'keten',at:'versnellen',spieren:true},
        hint:'Bovenaan de voorkant van de romp.',uitleg:'De grote borstspier trekt de arm naar voren.'},
      {type:'mc',vraag:'Voorspel: A gooit met het hele lichaam, B alleen met de arm. Hoe is de balsnelheid bij het loslaten van B, vergeleken met A?',scene:{a:'keten',b:'arm',at:'uitzwaaien'},opties:[
        {t:'Lager',ok:true},
        {t:'Hoger',fb:'Bij B geven heup en romp geen snelheid door. De arm moet alles alleen doen. Vergelijk de balsnelheid in de meetwaarden.'},
        {t:'Gelijk',fb:'De arm alleen maakt de snelheid van benen en romp niet helemaal goed. Vergelijk de balsnelheid in de meetwaarden.'}],
        hint:'Welke lichaamsdelen geven bij B géén snelheid door aan de bal?',uitleg:'Bij B doen heup en romp niet mee. De bal gaat bij het loslaten minder hard en komt minder ver.'},
      {type:'mc',vraag:'Waarom ligt de beste afwerphoek hier onder 45°?',scene:{a:'keten',at:'uitzwaaien'},opties:[
        {t:'Je laat de bal hoger los dan hij landt, en er is luchtweerstand',ok:true},
        {t:'Omdat de bal zwaar is',fb:'Het gewicht verandert de baan zonder luchtweerstand niet. Het gaat om de hoogte van loslaten en de lucht.'},
        {t:'45° is altijd de beste hoek',fb:'Alleen zonder luchtweerstand, en als je loslaat op dezelfde hoogte als waar de bal landt.'}],
        hint:'Wanneer geldt 45° precies?',uitleg:'Loslaathoogte en luchtweerstand maken de beste hoek kleiner dan 45°.'}
    ]
  },
  {
    id:'kracht', name:'Krachtoefeningen',
    intro:'Vergelijk squat, deadlift en uitvalpas met een goede en een minder goede houding. Meet de momentarm: de afstand van gewricht tot last.',
    help:'Moment = kracht × momentarm. De momentarm is de loodrechte afstand van het gewricht tot de lijn waarlangs de last trekt. Bij een grotere arm moet je spier harder werken.',
    task:'Zet A en B op deadlift. Geef B de minder goede houding. Zet beide stil in de diepste stand. Vergelijk het moment op heup en onderrug.',
    pair:['deadDicht','deadVer'],
    presets:{
      squatGoed:{label:'Squat, romp rechtop',verdict:'goed',reden:'De stang blijft boven je voeten. Heup en onderrug krijgen een kleiner moment.',config:{lift:'squat',techniek:'goed',depth:80,mass:25}},
      squatVoor:{label:'Squat, ver voorover',verdict:'minder',reden:'De stang komt ver vóór je heup. Je onderrug moet veel harder werken.',config:{lift:'squat',techniek:'minder',depth:80,mass:25}},
      deadDicht:{label:'Deadlift, stang langs je benen',verdict:'goed',reden:'De stang blijft dicht bij je lichaam: kleine momentarm, kleiner moment op heup en onderrug.',config:{lift:'deadlift',techniek:'goed',depth:80,mass:30}},
      deadVer:{label:'Deadlift, stang ver voor je',verdict:'minder',reden:'De stang hangt ver vóór je voeten. De momentarm wordt groot en je onderrug zwaar belast.',config:{lift:'deadlift',techniek:'minder',depth:80,mass:30}},
      uitval:{label:'Uitvalpas',verdict:'goed',reden:'Romp rechtop, voorste knie boven de voet. Vooral de voorkant van de dij en de bilspieren werken.',config:{lift:'uitvalpas',techniek:'goed',depth:80,mass:10}}
    },
    knobs:{lift:['Oefening',[['squat','Squat'],['deadlift','Deadlift'],['uitvalpas','Uitvalpas']]],techniek:['Houding',[['goed','Goed: last dicht bij je lichaam'],['minder','Minder goed: last ver weg']]],
      depth:['Diepte',25,95,1,'%'],mass:['Massa van de last',0,50,1,'kg']},
    techniek:[
      ['goed','Last dicht bij je lichaam','Hoe dichter de last bij heup en rug, hoe kleiner de momentarm. Dan hoeven je spieren minder hard te werken.'],
      ['minder','Last ver van je lichaam','Dezelfde last geeft dan een groter moment. Vooral je onderrug moet het opvangen.']
    ],
    steps:[
      {id:'kr-last', title:'Een last trekt omlaag',text:'De last trekt recht naar beneden. Die lijn heet de **werklijn**: de gestippelde lijn.',scene:{a:'deadDicht',at:'keerpunt',lijnen:true}},
      {id:'kr-arm', title:'De momentarm',text:'De **momentarm** is de afstand van het gewricht tot de werklijn, loodrecht gemeten. De groene lijn hoort bij de heup.',scene:{a:'deadDicht',at:'keerpunt',lijnen:true,zoom:'heup'}},
      {id:'kr-moment', title:'Moment = kracht × arm',text:'Hoe groter de momentarm, hoe groter het **moment**. Je spieren moeten dat moment tegenhouden. Bij een deadlift doen vooral je **bilspieren**, **hamstrings** en **rugspieren** dat.',scene:{a:'deadDicht',at:'keerpunt',spieren:true,gewrichten:true}},
      {id:'kr-dicht', title:'Dicht bij of ver weg',text:'Hang de stang ver vóór je voeten en de arm wordt groter. Dan wordt je **onderrug** veel zwaarder belast. Houd de stang langs je benen.',scene:{a:'deadDicht',b:'deadVer',at:'keerpunt',lijnen:true,gewrichten:true}},
      {id:'kr-squat', title:'Squat: romp rechtop',text:'Bij een squat werken vooral de **vierhoofdige dijbeenspier** en de **bilspieren**. Je rugspieren houden je rug recht. Ga je ver voorover, dan komt de stang verder van je heup.',scene:{a:'squatGoed',b:'squatVoor',at:'keerpunt',spieren:true,lijnen:true}}
    ],
    vragen:[
      {type:'mc',vraag:'Welke deadlift is beter, en waarom?',scene:{a:'deadDicht',b:'deadVer',at:'keerpunt',lijnen:true,wissel:true},opties:[
        {t:'{goed}: de stang is dichter bij je heup, dus de momentarm en het moment zijn kleiner',ok:true},
        {t:'{minder}: verder weg is lichter, omdat je armen meehelpen',fb:'De last weegt even veel. Door de grotere arm wordt het moment op je heup en rug juist groter.'},
        {t:'Geen verschil, de last weegt even veel',fb:'Het gewicht is gelijk, maar moment = kracht × arm. Vergelijk de groene lijnen.'}],
        hint:'Vergelijk de groene lijn van heup tot werklijn.',uitleg:'Een kleinere momentarm geeft een kleiner moment. Je onderrug wordt minder belast.'},
      {type:'mc',vraag:'Welke squat is beter, en waarom?',scene:{a:'squatGoed',b:'squatVoor',at:'keerpunt',lijnen:true,wissel:true},opties:[
        {t:'{goed}: de romp blijft rechtop, de stang blijft dichter boven je heup',ok:true},
        {t:'{minder}: voorover leunen maakt de last lichter',fb:'De last weegt even veel. De arm tot je heup wordt groter, dus het moment ook.'},
        {t:'Allebei even goed',fb:'Kijk naar de groene lijn: die is bij één van de twee duidelijk langer.'}],
        hint:'Welke groene lijn is korter?',uitleg:'Met de romp rechtop blijft de momentarm rond de heup kleiner.'},
      {type:'getal',vraag:'De last weegt 250 N. De momentarm tot je heup is 0,20 m. Hoe groot is het moment op je heup?',eenheid:'Nm',antwoord:50,marge:.5,scene:{a:'deadDicht',at:'keerpunt',lijnen:true},
        fouten:[{waarde:1250,marge:2,fb:'Je deelde door de arm. Moment = kracht × arm.'},{waarde:5000,marge:5,fb:'Reken de arm in meter, niet in centimeter.'}],
        hint:'Moment = kracht × momentarm.',uitleg:'250 × 0,20 = 50 Nm.'},
      {type:'getal',vraag:'Dezelfde last van 250 N hangt nu op 0,40 m van je heup. Hoe groot is het moment?',eenheid:'Nm',antwoord:100,marge:.5,scene:{a:'deadVer',at:'keerpunt',lijnen:true},
        fouten:[{waarde:625,marge:2,fb:'Je deelde. Moment = kracht × arm.'},{waarde:50,marge:.5,fb:'Dat was bij 0,20 m. Nu is de arm twee keer zo lang.'}],
        hint:'Twee keer zo lange arm…',uitleg:'250 × 0,40 = 100 Nm: twee keer zo groot.'},
      {type:'mc',vraag:'Welke spieren leveren de kracht als je omhoog komt uit een squat?',scene:{a:'squatGoed',at:'omhoog'},opties:[
        {t:'Vierhoofdige dijbeenspier en bilspieren',ok:true},{t:'Biceps en triceps',fb:'Die werken in je arm. De arm houdt de stang alleen vast.'},{t:'Grote borstspier',fb:'De borstspier beweegt je arm, niet je benen.'}],
        hint:'Welke gewrichten strekken als je omhoog komt?',uitleg:'Knie en heup strekken. Dat doen de vierhoofdige dijbeenspier en de bilspieren.'},
      {type:'mc',vraag:'Wat doen de bilspieren als je zakt in een squat?',scene:{a:'squatGoed',at:'zakken'},opties:[
        {t:'Ze remmen af: ze spannen en worden langer',ok:true},{t:'Ze worden korter en duwen je omlaag',fb:'De zwaartekracht trekt je omlaag. De spieren zorgen dat je niet valt.'},{t:'Ze doen niets',fb:'Zonder spierwerk zou je in één keer naar beneden zakken.'}],
        hint:'Wie trekt je omlaag? Wat moeten de spieren dan doen?',uitleg:'De heup buigt, de bilspieren worden langer en remmen het zakken af.'},
      {type:'mc',vraag:'Wat doen de rugspieren bij een deadlift?',scene:{a:'deadDicht',at:'keerpunt',spieren:true},opties:[
        {t:'Ze houden je rug recht en blijven ongeveer even lang',ok:true},
        {t:'Ze tillen de stang op door je rug te buigen',fb:'Een goede deadlift doe je met een rechte rug. Heup en knieën bewegen.'},
        {t:'Ze ontspannen',fb:'Dan zou je rug bol worden onder de last.'}],
        hint:'Beweegt de rug zelf, of houdt hij vast?',uitleg:'De rugspieren houden de rug recht: ze spannen zonder van lengte te veranderen.'},
      {type:'wijs',vraag:'Wijs het gewricht aan dat bij deze deadlift extra zwaar belast wordt.',soort:'gewricht',kandidaten:['onderrug','knie','enkel','schouder','elleboog'],goed:'onderrug',scene:{a:'deadVer',at:'keerpunt',lijnen:true},
        hint:'Kijk welk deel van het lichaam de ver naar voren hangende last moet tegenhouden.',uitleg:'De onderrug ligt ver van de werklijn: groot moment.'},
      {type:'wijs',vraag:'Wijs de hamstrings aan.',soort:'spier',kandidaten:['hamstrings','quadriceps','kuitspier','bilspieren','rugspieren'],goed:'hamstrings',scene:{a:'deadDicht',at:'keerpunt',spieren:true},
        hint:'Achterkant van het bovenbeen.',uitleg:'De hamstrings zitten aan de achterkant van je dij.'},
      {type:'mc',vraag:'Wat is een momentarm?',scene:{a:'deadDicht',at:'keerpunt',lijnen:true},opties:[
        {t:'De loodrechte afstand van het gewricht tot de werklijn',ok:true},{t:'De lengte van je arm',fb:'Het woord arm betekent hier afstand, niet je lichaamsdeel.'},{t:'De afstand van de last tot de vloer',fb:'Die afstand telt niet mee voor het moment.'}],
        hint:'Kijk naar de groene lijn.',uitleg:'De momentarm is de kortste afstand van het draaipunt tot de werklijn.'},
      {type:'mc',vraag:'Wat is de eenheid van moment?',scene:{a:'squatGoed',at:'keerpunt'},opties:[
        {t:'Nm (newtonmeter)',ok:true},{t:'N/m',fb:'Je vermenigvuldigt kracht met afstand, je deelt niet.'},{t:'kg',fb:'Dat is de eenheid van massa.'}],
        hint:'Kracht (N) × afstand (m).',uitleg:'Newton × meter = newtonmeter (Nm).'},
      {type:'mc',vraag:'Welke spier werkt het hardst in het voorste been bij een uitvalpas?',scene:{a:'uitval',at:'keerpunt'},opties:[
        {t:'Vierhoofdige dijbeenspier',ok:true},{t:'Kuitspier',fb:'De kuit helpt, maar de knie buigt en strekt vooral. Daar werkt de voorkant van de dij.'},{t:'Rechte buikspier',fb:'Die houdt je romp stil, maar beweegt je been niet.'}],
        hint:'Welk gewricht buigt het meest in het voorste been?',uitleg:'De knie buigt diep. De vierhoofdige dijbeenspier remt af en strekt weer.'},
      {type:'wijs',vraag:'Wijs de knie aan.',soort:'gewricht',kandidaten:['knie','heup','enkel','elleboog','onderrug'],goed:'knie',scene:{a:'squatGoed',at:'keerpunt'},
        hint:'Tussen bovenbeen en onderbeen.',uitleg:'De knie verbindt bovenbeen en onderbeen.'}
    ]
  },
  {
    id:'balans', name:'Balans',
    intro:'Vergelijk twee manieren van staan. Je blijft in balans zolang je zwaartepunt boven je steunvlak blijft.',
    help:'Het steunvlak is de ruimte onder en tussen je voeten. Het zwaartepunt is het punt waar je gewicht gemiddeld aangrijpt. In dit zijaanzicht zie je alleen voor en achter.',
    task:'Zet A op twee voeten en B op één voet. Laat beide even ver naar voren leunen. Bij wie komt het zwaartepunt eerst buiten het steunvlak?',
    pair:['breed','een'],
    presets:{
      breed:{label:'Twee voeten, ver uit elkaar',verdict:'goed',reden:'Groot steunvlak: je zwaartepunt blijft er makkelijk boven.',config:{support:'twee',width:60,shift:60,arms:23}},
      een:{label:'Op één voet',verdict:'minder',reden:'Klein steunvlak: een kleine beweging brengt je al uit balans.',config:{support:'een',width:54,shift:60,arms:23}},
      achter:{label:'Naar achteren leunen',verdict:'minder',reden:'Je zwaartepunt komt dicht bij de achterkant van je steunvlak. Je scheenbeenspier moet hard werken.',config:{support:'twee',width:40,shift:-70,arms:23}},
      smal:{label:'Twee voeten, dicht bij elkaar',verdict:'minder',reden:'Het steunvlak is kleiner dan met je voeten uit elkaar.',config:{support:'twee',width:16,shift:60,arms:23}}
    },
    knobs:{support:['Steun',[['twee','Twee voeten'],['een','Eén voet']]],width:['Afstand tussen de voeten',12,78,2,'cm'],
      shift:['Leunen (− achter, + voor)',-100,100,1,'%'],arms:['Armen opzij',0,80,1,'°']},
    techniek:[
      ['goed','Groot steunvlak, laag zwaartepunt','Voeten uit elkaar en door je knieën: je zwaartepunt blijft makkelijk boven je steunvlak.'],
      ['minder','Klein steunvlak','Op één voet of met je voeten tegen elkaar is je marge klein. Je enkel moet steeds bijsturen.']
    ],
    steps:[
      {id:'ba-steunvlak', title:'Het steunvlak',text:'Het **steunvlak** is de ruimte onder en tussen je voeten. In dit zijaanzicht zie je de voor- en achterkant ervan (groene balk).',scene:{a:'breed',at:'begin',lijnen:true}},
      {id:'ba-zwaartepunt', title:'Het zwaartepunt',text:'Je **zwaartepunt** is de groene stip. De stippellijn wijst recht naar beneden. Zolang die lijn binnen het steunvlak valt, blijf je staan.',scene:{a:'breed',at:'eind',lijnen:true}},
      {id:'ba-spieren', title:'Spieren sturen bij',text:'Leun je naar voren, dan houdt je **kuitspier** je tegen. Leun je naar achteren, dan werkt je **voorste scheenbeenspier**. **Buik- en rugspieren** houden je romp stil.',scene:{a:'breed',at:'eind',spieren:true,gewrichten:true}},
      {id:'ba-klein', title:'Groot of klein steunvlak',text:'Op één voet is je steunvlak veel kleiner. Bij dezelfde beweging valt je zwaartepunt er sneller buiten. Dan moet je een stap zetten.',scene:{a:'breed',b:'een',at:'eind',lijnen:true}}
    ],
    vragen:[
      {type:'mc',vraag:'Bij welke stand blijf je makkelijker in balans, en waarom?',scene:{a:'breed',b:'een',at:'eind',lijnen:true,wissel:true},opties:[
        {t:'{goed}: het steunvlak is groter, dus het zwaartepunt blijft er makkelijker boven',ok:true},
        {t:'{minder}: op één voet kun je beter bijsturen',fb:'Op één voet is het steunvlak klein. Je moet juist meer bijsturen.'},
        {t:'Geen verschil: het zwaartepunt is even hoog',fb:'De hoogte is gelijk, maar het steunvlak niet. Vergelijk de groene balken.'}],
        hint:'Vergelijk de groene balk onder de voeten.',uitleg:'Een groter steunvlak geeft meer marge.'},
      {type:'mc',vraag:'Wanneer val je om als je niets doet?',scene:{a:'een',at:'eind',lijnen:true},opties:[
        {t:'Als je zwaartepunt buiten je steunvlak komt',ok:true},{t:'Als je zwaartepunt hoger is dan je heup',fb:'Je zwaartepunt ligt meestal rond je heup. Het gaat om de plek boven de vloer.'},{t:'Als je je armen spreidt',fb:'Armen spreiden helpt juist vaak om in balans te blijven.'}],
        hint:'Kijk waar de stippellijn de vloer raakt.',uitleg:'Valt de lijn onder je zwaartepunt buiten het steunvlak, dan kantel je.'},
      {type:'mc',vraag:'Je leunt naar voren. Welke spier houdt je tegen?',scene:{a:'breed',at:'eind',zoom:'voet'},opties:[
        {t:'Kuitspier',ok:true},{t:'Voorste scheenbeenspier',fb:'Die werkt als je naar achteren leunt. Hij trekt je dan naar voren.'},{t:'Tweehoofdige armspier',fb:'Dat is een armspier.'}],
        hint:'Je valt naar voren. Welke spier trekt je onderbeen terug?',uitleg:'De kuitspier trekt aan je hiel en houdt je tegen.'},
      {type:'mc',vraag:'Je leunt naar achteren. Welke spier houdt je dan tegen?',scene:{a:'achter',at:'eind',zoom:'voet'},opties:[
        {t:'Voorste scheenbeenspier',ok:true},{t:'Kuitspier',fb:'Die houdt je tegen als je naar voren leunt.'},{t:'Rugspieren',fb:'Die houden je romp recht, maar sturen niet bij vanuit de enkel.'}],
        hint:'Welke spier zit aan de voorkant van je onderbeen?',uitleg:'De voorste scheenbeenspier trekt je onderbeen naar voren.'},
      {type:'mc',vraag:'Hoe kun je stabieler staan?',scene:{a:'smal',at:'eind',lijnen:true},opties:[
        {t:'Voeten verder uit elkaar en door je knieën',ok:true},{t:'Op je tenen gaan staan',fb:'Dan wordt je steunvlak kleiner en je zwaartepunt hoger.'},{t:'Je armen strak langs je lichaam',fb:'Met je armen kun je juist bijsturen.'}],
        hint:'Twee dingen helpen: een groter steunvlak en een lager zwaartepunt.',uitleg:'Groter steunvlak en lager zwaartepunt geven meer marge.'},
      {type:'wijs',vraag:'Wijs het gewricht aan waarmee je kleine bijsturingen maakt als je stilstaat.',soort:'gewricht',kandidaten:['enkel','knie','heup','schouder','pols'],goed:'enkel',scene:{a:'breed',at:'eind'},
        hint:'Kuitspier en scheenbeenspier werken over dit gewricht.',uitleg:'Bij stilstaan stuur je vooral bij met je enkels.'},
      {type:'wijs',vraag:'Wijs de rechte buikspier aan.',soort:'spier',kandidaten:['buikspieren','rugspieren','borstspier','quadriceps','bilspieren'],goed:'buikspieren',scene:{a:'breed',at:'eind',spieren:true},
        hint:'Voorkant van de romp, onder de borst.',uitleg:'De rechte buikspier zit aan de voorkant van je buik.'},
      {type:'mc',vraag:'Wat is het steunvlak?',scene:{a:'breed',at:'begin',lijnen:true},opties:[
        {t:'De ruimte onder en tussen je voeten',ok:true},{t:'Het punt waar je gewicht aangrijpt',fb:'Dat is het zwaartepunt.'},{t:'De vloer van de hele zaal',fb:'Alleen de ruimte tussen je steunpunten telt.'}],
        hint:'Kijk naar de groene balk.',uitleg:'Het steunvlak is de ruimte onder en tussen je steunpunten.'},
      {type:'mc',vraag:'Wat is de projectie van het zwaartepunt?',scene:{a:'breed',at:'eind',lijnen:true},opties:[
        {t:'De plek op de vloer recht onder je zwaartepunt',ok:true},{t:'Het hoogste punt van je lichaam',fb:'De projectie ligt op de vloer.'},{t:'Een punt tussen je schouders',fb:'Volg de stippellijn naar beneden.'}],
        hint:'Volg de stippellijn.',uitleg:'Trek een lijn recht omlaag vanaf het zwaartepunt: waar die de vloer raakt, is de projectie.'},
      {type:'mc',vraag:'Hoe helpt een stap als je je balans verliest?',scene:{a:'een',at:'eind',lijnen:true},opties:[
        {t:'Je maakt een nieuw steunvlak onder je zwaartepunt',ok:true},{t:'Je gewicht wordt kleiner',fb:'Je gewicht verandert niet.'},{t:'Je zwaartepunt verdwijnt',fb:'Je zwaartepunt is er altijd.'}],
        hint:'Wat verandert er als je je voet ergens anders neerzet?',uitleg:'Met een stap zet je je steunvlak weer onder je zwaartepunt.'},
      {type:'mc',vraag:'Wat doen je buik- en rugspieren als je stilstaat op één been?',scene:{a:'een',at:'eind',spieren:true},opties:[
        {t:'Ze houden je romp stil: ze spannen zonder te bewegen',ok:true},{t:'Ze laten je romp heen en weer zwaaien',fb:'Zwaaien maakt het juist moeilijker.'},{t:'Ze rusten',fb:'Dan zou je romp inzakken.'}],
        hint:'Beweegt de romp, of moet hij stil blijven?',uitleg:'Ze houden de romp stil, zodat je benen kunnen bijsturen.'},
      {type:'mc',vraag:'Wat gebeurt er met je stabiliteit als je door je knieën gaat?',scene:{a:'breed',at:'eind'},opties:[
        {t:'Die wordt groter, want je zwaartepunt komt lager',ok:true},{t:'Die wordt kleiner, want je steunvlak krimpt',fb:'Je voeten blijven staan. Het steunvlak blijft even groot.'},{t:'Er verandert niets',fb:'De hoogte van je zwaartepunt doet er wel toe.'}],
        hint:'Wat gebeurt er met de hoogte van je zwaartepunt?',uitleg:'Een lager zwaartepunt maakt je stabieler.'}
    ]
  },
  {
    id:'practicum', name:'Grafieken van bewegingen',
    intro:'Vergelijk afgelegde weg en snelheid van lopen, springen en werpen in een grafiek.',
    help:'Afstand is hier de afgelegde weg langs de baan. Bij de sprong telt de weg omhoog én omlaag. Tijd nul is het begin van elke meting.',
    task:'Kies Hardlopen en Springen. Zoek op beide grafieken het hoogste punt van de sprong. Leg uit waarom de snelheid even nul wordt terwijl de afstand steeds groter wordt.',
    steps:[
      {id:'pr-tijd', title:'Lees dezelfde tijd',text:'De verticale lijn wijst bij beide proeven hetzelfde moment aan.',grafiek:{grootheid:'afstand',t:0}},
      {id:'pr-helling', title:'Lees de helling',text:'Hoe steiler de afstandslijn, hoe groter de snelheid. Bij lopen is de lijn recht: de snelheid is constant.',grafiek:{grootheid:'afstand',t:.35}},
      {id:'pr-omkeer', title:'Bekijk de omkeer',text:'Op het hoogste punt van de sprong is de snelheid even nul. De afgelegde weg loopt toch verder op.',grafiek:{grootheid:'snelheid',t:.27}},
      {id:'pr-vergelijk', title:'Vergelijk bewegingen',text:'Een bal heeft bovenin zijn baan nog snelheid naar voren. Een sprong recht omhoog niet.',grafiek:{grootheid:'snelheid',t:.36}}
    ],
    vragen:[
      ['Wat geeft de helling van een afstand-tijdgrafiek?','Snelheid','Massa','Hoogte boven de vloer','De helling heeft de eenheid meter per seconde.','Afgelegde weg per seconde is snelheid.','afstand'],
      ['Wat gebeurt er met de afgelegde weg als je na de sprong weer daalt?','Die loopt verder op','Die daalt','Die gaat terug naar nul','Tel elk stukje beweging mee.','De hoogte daalt, maar de afgelegde weg groeit.','afstand'],
      ['Welke proef geeft een rechte, stijgende afstandslijn?','Lopen met een constante snelheid','Een sprong recht omhoog','Een worp met luchtweerstand','Een rechte lijn heeft overal dezelfde helling.','Bij een gelijke snelheid komt er elke seconde evenveel afstand bij.','afstand'],
      ['Hoe groot is de snelheid bovenin een sprong recht omhoog?','0 m/s','9,81 m/s','Even groot als bij de afzet','Op het hoogste punt draai je om.','De snelheid is daar even nul.','snelheid'],
      ['Waarom heeft een bal bovenin zijn baan nog snelheid?','Hij beweegt nog naar voren','De zwaartekracht is daar nul','Hij raakt daar de grond','Een schuine worp beweegt omhoog én naar voren.','Omhoog is de snelheid even nul, naar voren gaat de bal door.','snelheid'],
      ['Waarom stopt de spronglijn eerder dan de looplijn?','De meting gaat alleen over de tijd in de lucht','De afgelegde weg is dan op','De afstand wordt in minuten gemeten','Kijk naar begin en eind van de meting.','De zweeffase stopt bij de landing. De loopmeting duurt 3 seconden.','afstand'],
      ['Een steilere afstandslijn betekent…','een grotere snelheid','een kleinere snelheid','een grotere massa','Meer meter per seconde.','Steiler = meer afstand per seconde = sneller.','afstand'],
      ['Wat doet de snelheid van de springer vlak na de afzet?','Die neemt af','Die neemt toe','Die blijft gelijk','De zwaartekracht werkt tegen de beweging omhoog in.','De zwaartekracht remt je af terwijl je stijgt.','snelheid'],
      ['Waarom loopt de snelheidslijn van lopen horizontaal?','De snelheid verandert niet','De loper staat stil','De loper versnelt','Horizontaal betekent: geen verandering.','In dit model loopt de loper met een gelijke snelheid.','snelheid'],
      ['Welke grootheid zet je op de horizontale as?','Tijd','Snelheid','Afstand','Kijk onder de grafiek.','De tijd staat altijd op de horizontale as.','afstand']
    ],
    getallen:[
      {vraag:'Een loper legt in 2,0 s een afstand van 6,6 m af. Hoe groot is de snelheid?',eenheid:'m/s',antwoord:3.3,marge:.05,
        fouten:[{waarde:13.2,marge:.1,fb:'Je vermenigvuldigde. Snelheid = afstand : tijd.'},{waarde:.303,marge:.01,fb:'Je deelde tijd door afstand. Het moet afstand : tijd zijn.'}],hint:'Snelheid = afstand : tijd.',uitleg:'6,6 : 2,0 = 3,3 m/s.'},
      {vraag:'Een bal vliegt 1,5 s met gemiddeld 12 m/s. Hoe lang is de afgelegde weg?',eenheid:'m',antwoord:18,marge:.2,
        fouten:[{waarde:8,marge:.1,fb:'Je deelde. Afstand = snelheid × tijd.'}],hint:'Afstand = snelheid × tijd.',uitleg:'12 × 1,5 = 18 m.'}
    ]
  }
];

/* Bouw de oude, korte vragen van het practicum om naar het gewone vraagformaat. */
for (const module of modules) {
  if (module.id !== 'practicum') continue;
  module.vragen = [
    ...module.vragen.map(([vraag, goed, fout1, fout2, hint, uitleg, grootheid]) => ({type:'mc', vraag, grafiek:{grootheid, t:.3},
      opties:[{t:goed, ok:true}, {t:fout1, fb:hint}, {t:fout2, fb:hint}], hint, uitleg})),
    ...module.getallen.map(item => ({type:'getal', grafiek:{grootheid:'afstand', t:.5}, ...item}))
  ];
  delete module.getallen;
}

export const verdictText = {goed:'Werkt goed', minder:'Werkt minder goed', onzeker:'Geen winnaar'};
export const verdictMark = {goed:'✓', minder:'✗', onzeker:'?'};

export const sexDifferences = `<h3>Mannen en vrouwen</h3>
  <p><strong>Aangetoond:</strong> mannen zijn gemiddeld sterker. In één onderzoek hadden vrouwen ongeveer de helft van de kracht van mannen in het bovenlichaam en ongeveer twee derde in de benen. Er is wel veel overlap: veel vrouwen zijn sterker dan veel mannen (Miller e.a. 1993).</p>
  <p><strong>Aangetoond:</strong> bij het landen buigen meisjes en vrouwen gemiddeld vaker hun knieën naar binnen. Bij vrouwen die later een kruisbandblessure kregen, was die beweging groter (Hewett e.a. 2005). In sporten als voetbal, basketbal en hockey krijgen vrouwen vaker een kruisbandblessure dan mannen (Montalvo e.a. 2019).</p>
  <p><strong>Niet aangetoond:</strong> dat vrouwen een andere "beste techniek" nodig hebben. De adviezen in dit lab gelden voor iedereen. Voor meisjes en vrouwen is goed leren landen wel extra belangrijk.</p>`;
