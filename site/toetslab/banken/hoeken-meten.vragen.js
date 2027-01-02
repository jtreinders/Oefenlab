/* Vragenbank: Hoeken meten (wiskunde, onderbouw)
   Eigen vragen bij de Geodriehoek (wiskunde/geodriehoek.html) en de Koershoekmeter (wiskunde/koershoekmeter.html):
   soorten hoeken, de juiste getallenboog, neerleggen en tekenen, hoeken groter dan 180°, koershoeken en windrichtingen.
   Het meten zelf oefen je in de labs; deze vragen gaan over de aanpak. Velden: zie banken/LEESMIJ.txt. */
(function(){
const GEO=['../wiskunde/geodriehoek.html?tab=uitleg','Oefen dit met de Geodriehoek'];
const KOERS=['../wiskunde/koershoekmeter.html?tab=uitleg','Oefen dit met de Koershoekmeter'];

TOETSLAB.add({
 id:'hoeken-meten', soorten:true, vak:'wiskunde', titel:'Hoeken meten', jaren:[1,2], niveaus:['vmbo-bk','vmbo-gt','havo','vwo'],
 omschrijving:'Hoeken meten en tekenen met de geodriehoek en de koershoekmeter: soorten hoeken, getallenboog, koershoeken en windrichtingen.',
 foutsoorten:{
  boog:{t:'Je leest de verkeerde getallenboog af',tip:'Gebruik de rij die bij 0 begint op het been waar je de geodriehoek langs legt. Controleer: is de hoek scherp of stomp?'},
  noord:{t:'Je begint niet bij het noorden',tip:'Een koershoek meet je altijd vanaf het noorden, met de klok mee.'},
 },
 leerdoelen:[
  {id:'hoeksoort',t:'Je kunt een scherpe, rechte, stompe en gestrekte hoek herkennen.',lab:GEO},
  {id:'getallenboog',t:'Je kunt kiezen welke getallenboog je afleest, en controleren of je antwoord klopt.',lab:GEO},
  {id:'neerleggen',t:'Je kunt de geodriehoek goed neerleggen om een hoek te meten.',lab:GEO},
  {id:'tekenen',t:'Je kunt met de geodriehoek een hoek van een gegeven grootte tekenen.',lab:GEO},
  {id:'groot',t:'Je kunt een hoek groter dan 180° meten met de koershoekmeter.',lab:KOERS},
  {id:'koershoek',t:'Je kunt uitleggen wat een koershoek is: vanaf het noorden, met de klok mee, van 0° tot 360°.',lab:KOERS},
  {id:'windrichting',t:'Je kunt windrichtingen omzetten in koershoeken en andersom.',lab:KOERS},
  {id:'koersmeten',t:'Je kunt met de koershoekmeter een koershoek op een kaart meten en een koers uitzetten.',lab:KOERS},
 ],
 vragen:[
 /* ---------- hoeksoort ---------- */
 {id:'hm01',rtti:'R',ld:'hoeksoort',type:'koppel',q:'Koppel de hoek aan de soort.',paren:[['35°','scherp'],['90°','recht'],['125°','stomp'],['180°','gestrekt']],p:3,uitleg:'Scherp: kleiner dan 90°. Recht: 90°. Stomp: tussen 90° en 180°. Gestrekt: 180°.'},
 {id:'hm02',rtti:'R',ld:'hoeksoort',type:'mc',q:'Hoe groot is een stompe hoek?',opts:['Tussen 90° en 180°.','Kleiner dan 90°.','Precies 90°.','Precies 180°.'],a:0,uitleg:'Een stompe hoek is groter dan een rechte hoek en kleiner dan een gestrekte hoek.'},
 {id:'hm03',rtti:'T1',ld:'hoeksoort',type:'mc',q:'De wijzers van een klok staan op 3 uur. Wat voor hoek maken ze?',opts:['een rechte hoek','een scherpe hoek','een stompe hoek','een gestrekte hoek'],a:0,uitleg:'Om 3 uur staan de wijzers precies een kwart rond uit elkaar: 90°.'},
 {id:'hm04',rtti:'T1',ld:'hoeksoort',type:'mc',q:'Welke hoek is scherp?',opts:['72°','90°','108°','180°'],a:0,uitleg:'Scherp is kleiner dan 90°.'},

 /* ---------- getallenboog ---------- */
 {id:'hm05',rtti:'R',ld:'getallenboog',type:'mc',q:'Op de geodriehoek staan twee rijen getallen. Welke rij lees je af?',opts:['De rij die bij 0 begint op het been waar de geodriehoek langs ligt.','Altijd de bovenste rij.','Altijd de onderste rij.','De rij met het grootste getal.'],a:0,ftag:{1:'boog',2:'boog',3:'boog'},uitleg:'Kijk waar het been van de hoek bij 0 ligt. Volg dan die rij.'},
 {id:'hm06',rtti:'T2',ld:'getallenboog',type:'mc',q:'Je meet een stompe hoek. Je ziet op de gradenboog 50 en 130. Wat is de hoek?',opts:['130°','50°','180°','80°'],a:0,ftag:{1:'boog'},uitleg:'Een stompe hoek is groter dan 90°. Dan past alleen 130°.'},
 {id:'hm07',rtti:'T2',ld:'getallenboog',type:'mc',q:'Je meet een scherpe hoek. Je ziet 35 en 145. Wat is de hoek?',opts:['35°','145°','110°','180°'],a:0,ftag:{1:'boog'},uitleg:'Een scherpe hoek is kleiner dan 90°. Dan past alleen 35°.'},
 {id:'hm08',rtti:'R',ld:'getallenboog',type:'getal',q:'De twee getallen die bij hetzelfde streepje op de gradenboog staan, zijn samen altijd hoeveel graden?',a:180,tol:0,eenheid:'°',uitleg:'Bijvoorbeeld 50 en 130, of 35 en 145: samen 180°.'},

 /* ---------- neerleggen ---------- */
 {id:'hm09',rtti:'R',ld:'neerleggen',type:'mc',q:'Waar leg je de nul van de geodriehoek als je een hoek meet?',opts:['Op het hoekpunt.','Aan het eind van een been.','Midden tussen de benen.','Maakt niet uit.'],a:0,uitleg:'De nul (het midden van de lange zijde) ligt precies op het hoekpunt.'},
 {id:'hm10',rtti:'R',ld:'neerleggen',type:'mc',q:'Hoe leg je de lange zijde van de geodriehoek?',opts:['Langs één been van de hoek.','Loodrecht op beide benen.','Langs geen van de benen.','Over het hoekpunt heen, schuin.'],a:0,uitleg:'De lange zijde ligt langs één been. Dan lees je af waar het andere been de gradenboog snijdt.'},
 {id:'hm11',rtti:'T1',ld:'neerleggen',type:'mc',q:'Het tweede been is te kort en komt niet tot aan de gradenboog. Wat doe je?',opts:['Je verlengt het been met een rechte lijn.','Je schat de hoek.','Je meet een andere hoek.','Je draait de geodriehoek om.'],a:0,uitleg:'Trek het been langer door. Dan kun je wel aflezen.'},
 {id:'hm12',rtti:'T2',ld:'neerleggen',type:'jo',q:'Juist of onjuist?',rij:[['Bij het meten ligt de nul op het hoekpunt.',true],['Het maakt niet uit of de lange zijde langs een been ligt.',false],['Je kunt de geodriehoek ook een halve slag draaien en de andere kant gebruiken.',true]],p:3,uitleg:'Nul op het hoekpunt en de lange zijde langs een been: dan meet je goed.'},

 /* ---------- tekenen ---------- */
 {id:'hm13',rtti:'R',ld:'tekenen',type:'mc',q:'Je wilt een hoek van 65° tekenen. Wat doe je eerst?',opts:['Je tekent één been en zet het hoekpunt erop.','Je tekent meteen het tweede been.','Je zet een stip bij 65 zonder been.','Je meet een andere hoek.'],a:0,uitleg:'Eerst een been met een hoekpunt. Dan leg je de nul op het hoekpunt.'},
 {id:'hm14',rtti:'T1',ld:'tekenen',type:'mc',q:'Je legt de nul op het hoekpunt en de lange zijde langs het been. Wat doe je dan om 65° te tekenen?',opts:['Een stip zetten bij 65 op de goede rij, en het hoekpunt met die stip verbinden.','Een stip zetten bij 115.','Een lijn trekken langs de lange zijde.','De geodriehoek een kwart draaien.'],a:0,ftag:{1:'boog'},uitleg:'Zet een stip bij 65 op de rij die bij 0 begint op jouw been. Trek dan een lijn van het hoekpunt door de stip.'},
 {id:'hm15',rtti:'T2',ld:'tekenen',type:'mc',q:'Je wilde 40° tekenen, maar je hoek is duidelijk stomp. Wat ging er mis?',opts:['Je hebt de verkeerde getallenboog gebruikt.','Je hebt de nul goed gelegd.','40° is altijd stomp.','Het been is te lang.'],a:0,ftag:{1:'boog'},uitleg:'40° is scherp. Is je hoek stomp, dan heb je 140° getekend: de andere rij.'},
 {id:'hm16',rtti:'T1',ld:'tekenen',type:'getal',q:'Je hebt een hoek van 70° getekend. Hoe groot is de hoek die erbij hoort tot een gestrekte hoek?',a:110,tol:0,eenheid:'°',uitleg:'Een gestrekte hoek is 180°. 180 − 70 = 110°.'},

 /* ---------- groot ---------- */
 {id:'hm17',rtti:'R',ld:'groot',type:'mc',q:'Hoe heet een hoek tussen 180° en 360°?',opts:['een inspringende hoek','een stompe hoek','een rechte hoek','een gestrekte hoek'],a:0,uitleg:'Een hoek groter dan 180° heet een inspringende hoek.'},
 {id:'hm18',rtti:'T1',ld:'groot',type:'getal',q:'De hoek binnen twee benen is 70°. Hoe groot is de hoek aan de andere kant (de rest van de cirkel)?',a:290,tol:0,eenheid:'°',uitleg:'Een hele cirkel is 360°. 360 − 70 = 290°.'},
 {id:'hm19',rtti:'T2',ld:'groot',type:'mc',q:'Waarom is de koershoekmeter handig voor een hoek van 250°?',opts:['Die heeft een schaal van 0° tot 360°.','Die meet alleen scherpe hoeken.','Op een geodriehoek past 250° ook.','Die heeft geen schaal.'],a:0,uitleg:'Een geodriehoek gaat tot 180°. De koershoekmeter is een hele cirkel.'},
 {id:'hm20',rtti:'T2',ld:'groot',type:'mc',q:'Je meet een hoek van 230° met een geodriehoek. Hoe kan dat?',opts:['Meet de hoek aan de andere kant en reken 360° min die hoek.','Dat kan niet.','Lees gewoon 230 af.','Tel 90° bij de stompe hoek op.'],a:0,uitleg:'De andere kant is 130°. 360 − 130 = 230°.'},

 /* ---------- koershoek ---------- */
 {id:'hm21',rtti:'R',ld:'koershoek',type:'mc',q:'Vanaf welke richting meet je een koershoek?',opts:['vanaf het noorden','vanaf het oosten','vanaf het zuiden','vanaf de horizon'],a:0,ftag:{1:'noord',2:'noord'},uitleg:'Een koershoek begint altijd bij het noorden (0°).'},
 {id:'hm22',rtti:'R',ld:'koershoek',type:'mc',q:'Welke kant draai je op bij een koershoek?',opts:['met de klok mee','tegen de klok in','dat mag je kiezen','altijd de kortste kant'],a:0,uitleg:'Koershoeken tel je met de klok mee: van noord via oost, zuid en west.'},
 {id:'hm23',rtti:'T1',ld:'koershoek',type:'jo',q:'Juist of onjuist?',rij:[['Een koershoek kan 300° zijn.',true],['Een koershoek is nooit groter dan 180°.',false],['Een koershoek van 0° wijst naar het noorden.',true]],p:3,uitleg:'Koershoeken gaan van 0° tot 360°.'},
 {id:'hm24',rtti:'T2',ld:'koershoek',type:'getal',q:'Een schip vaart met koershoek 45°. Het draait 90° met de klok mee. Wat is de nieuwe koershoek?',a:135,tol:0,eenheid:'°',uitleg:'45 + 90 = 135°.'},

 /* ---------- windrichting ---------- */
 {id:'hm25',rtti:'R',ld:'windrichting',type:'koppel',q:'Koppel de windrichting aan de koershoek.',paren:[['noord','0°'],['oost','90°'],['zuid','180°'],['west','270°']],p:3,uitleg:'Noord 0°, oost 90°, zuid 180°, west 270°.'},
 {id:'hm26',rtti:'T1',ld:'windrichting',type:'getal',q:'Welke koershoek hoort bij zuidwest?',a:225,tol:0,eenheid:'°',ftag:'noord',uitleg:'Zuidwest ligt precies tussen zuid (180°) en west (270°): 225°.'},
 {id:'hm27',rtti:'T1',ld:'windrichting',type:'mc',q:'Welke windrichting hoort bij koershoek 45°?',opts:['noordoost','zuidoost','noordwest','zuidwest'],a:0,ftag:{2:'noord'},uitleg:'45° ligt tussen noord (0°) en oost (90°): noordoost.'},
 {id:'hm28',rtti:'T2',ld:'windrichting',type:'getal',q:'Welke koershoek hoort bij noordwest?',a:315,tol:0,eenheid:'°',ftag:'noord',uitleg:'Noordwest ligt tussen west (270°) en noord (360°): 315°.'},

 /* ---------- koersmeten ---------- */
 {id:'hm29',rtti:'R',ld:'koersmeten',type:'mc',q:'Hoe zet je de koershoekmeter in de beginstand?',opts:['Je draait de rode lijn op de noordpijl.','Je draait de rode lijn naar het oosten.','Je legt het midden op de bestemming.','Je draait de kaart om.'],a:0,uitleg:'In de beginstand ligt de rode lijn op de noordpijl.'},
 {id:'hm30',rtti:'R',ld:'koersmeten',type:'mc',q:'Waar leg je het midden van de koershoekmeter als je een koershoek op een kaart meet?',opts:['op het vertrekpunt','op de bestemming','in het midden van de kaart','op de noordpijl van de kaart'],a:0,uitleg:'Het midden komt op het vertrekpunt. Vanaf daar meet je.'},
 {id:'hm31',rtti:'T1',ld:'koersmeten',type:'mc',q:'Het midden ligt op het vertrekpunt en de noordpijl wijst naar boven. Wat doe je dan?',opts:['Je draait de rode lijn met de klok mee tot hij door de bestemming gaat, en leest de hoek af.','Je draait de hele kaart.','Je leest meteen 0° af.','Je draait de rode lijn tegen de klok in.'],a:0,ftag:{3:'noord'},uitleg:'Draai de rode lijn met de klok mee naar de bestemming. Lees bij de rode lijn de koershoek af.'},
 {id:'hm32',rtti:'T2',ld:'koersmeten',type:'mc',q:'Op een kaart ligt de bestemming recht onder het vertrekpunt. Welke koershoek meet je?',opts:['180°','0°','90°','270°'],a:0,ftag:{1:'noord'},uitleg:'Op een kaart is boven het noorden. Recht naar beneden is zuid: 180°.'},
 {id:'bij1',rtti:"T1",ld:"hoeksoort",type:"mc",q:"Een hoek is 179°. Wat voor hoek is dat?",opts:["een stompe hoek", "een gestrekte hoek", "een rechte hoek", "een scherpe hoek"],a:0,uitleg:"Pas bij precies 180° is de hoek gestrekt."},
 {id:'bij2',rtti:"T1",ld:"getallenboog",type:"mc",q:"Je hoek is duidelijk kleiner dan een rechte hoek. Bij het been staan 118 en 62. Welk getal noteer je?",opts:["62°", "118°", "56°", "180°"],a:0,uitleg:"De hoek is scherp, dus kleiner dan 90°."},
 {id:'bij3',rtti:"T2",ld:"neerleggen",type:"mc",q:"Je meet twee keer dezelfde hoek en vindt 48° en 55°. Bij de tweede keer lag de nul net naast het hoekpunt. Wat doe je?",opts:["Je legt de nul precies op het hoekpunt en meet opnieuw.", "Je neemt het gemiddelde.", "Je kiest de grootste.", "Je tekent een nieuwe hoek."],a:0,uitleg:"Ligt de nul verkeerd, dan klopt de meting niet."},
 {id:'bij4',rtti:"T2",ld:"tekenen",type:"mc",q:"Je hebt een hoek van 120° getekend. Hoe controleer je snel of hij ongeveer klopt?",opts:["De hoek moet groter zijn dan een rechte hoek.", "De benen moeten even lang zijn.", "De hoek moet kleiner zijn dan een rechte hoek.", "De benen moeten elkaar twee keer snijden."],a:0,uitleg:"120° ligt tussen 90° en 180°, dus de hoek is stomp."},
 {id:'bij5',rtti:"T2",ld:"groot",type:"getal",q:"Twee lijnstukken maken een hoek. De kleinste kant meet je met de geodriehoek: 155°. Hoe groot is de inspringende hoek?",reken:true,a:205,tol:2.05,eenheid:"°",uitleg:"Samen zijn ze een hele cirkel: 360 − 155 = 205°."},
 {id:'bij6',rtti:"T2",ld:"koershoek",type:"getal",q:"Een vliegtuig heeft koershoek 20° en draait 50° tegen de klok in. Wat is de nieuwe koershoek?",reken:true,a:330,tol:3.3,eenheid:"°",uitleg:"20 − 50 = −30. Een koershoek ligt tussen 0° en 360°, dus 360 − 30 = 330°."},
 {id:'bij7',rtti:"T2",ld:"windrichting",type:"mc",q:"Je vaart naar het zuidoosten en keert precies om. Welke koershoek heb je dan?",opts:["315°", "135°", "225°", "45°"],a:0,uitleg:"Zuidoost is 135°. Omkeren is 180° erbij: 315°, noordwest."},
 {id:'bij8',rtti:"T2",ld:"koersmeten",type:"mc",q:"De koershoek van A naar B is 70°. Welke koershoek meet je van B naar A?",opts:["250°", "70°", "110°", "290°"],a:0,uitleg:"De terugweg is precies de andere kant op: 70 + 180 = 250°."},
 {id:'bij9',rtti:"I",ld:"hoeksoort",type:"mc",q:"Je kijkt door een vergrootglas naar een hoek van 30°. Alles lijkt drie keer zo groot. Hoe groot is de hoek door het glas?",opts:["30°", "90°", "10°", "33°"],a:0,uitleg:"De benen lijken langer, maar de richting van de benen verandert niet. De hoek blijft 30°."},
 {id:'bij10',rtti:"I",ld:"getallenboog",type:"mc",q:"Bij welke hoek maakt het niet uit welke van de twee getallenbogen je afleest?",opts:["bij 90°", "bij 45°", "bij 180°", "bij geen enkele hoek"],a:0,uitleg:"De twee getallen zijn samen 180°. Ze zijn alleen gelijk als ze allebei 90° zijn."},
 {id:'bij11',rtti:"I",ld:"neerleggen",type:"mc",q:"Van een driehoek meet je de drie hoeken: 50°, 60° en 110°. Wat weet je?",opts:["Je hebt minstens één hoek fout gemeten.", "De driehoek heeft een stompe hoek.", "De driehoek is heel groot.", "Alle drie de hoeken zijn goed gemeten."],a:0,uitleg:"De hoeken van een driehoek zijn samen 180°. Hier is het 220°. Waarschijnlijk las je bij 110° de verkeerde rij af: het moet 70° zijn."},
 {id:'bij12',rtti:"I",ld:"tekenen",type:"mc",q:"Je geodriehoek is gebroken. Je kunt alleen nog hoeken tot 90° aflezen. Hoe teken je toch een hoek van 130°?",opts:["Maak een been langer en teken aan de andere kant 50°.", "Teken 130 − 90 = 40° en stop dan.", "Teken een hoek van 65° met twee keer zo lange benen.", "Dat kan niet meer."],a:0,uitleg:"Op een rechte lijn zijn de twee hoeken samen 180°. 180 − 130 = 50, dus aan de andere kant van het been teken je 50°."},
 {id:'bij13',rtti:"I",ld:"koershoek",type:"mc",q:"Een schip vaart eerst met koers 350° en draait daarna naar koers 10°. Hoeveel graden draait het minstens?",opts:["20°", "340°", "360°", "10°"],a:0,uitleg:"Van 350° naar 360° is 10°, en daarna nog 10°. De kortste draai is dus 20°, langs het noorden."},
 {id:'bij14',rtti:"I",ld:"groot",type:"mc",q:"Je snijdt een hoek van 80° uit een ronde taart. Hoe groot is de hoek van de taart die overblijft, en waarom kun je die niet in één keer met een geodriehoek meten?",opts:["280°, want een geodriehoek gaat maar tot 180°", "100°, want een geodriehoek gaat maar tot 90°", "280°, want een geodriehoek meet alleen scherpe hoeken", "100°, want de taart is rond"],a:0,uitleg:"De hele cirkel is 360°, dus er blijft 360 − 80 = 280° over. Dat is meer dan een gestrekte hoek."}
 ]
});
})();
