/* Vragenbank: Medische beeldvorming (natuurkunde, havo en vwo bovenbouw)
   Eigen vragen bij het lab Medische beeldvorming (natuurkunde/medische-beeldvorming/).
   Velden: zie banken/LEESMIJ.txt. */
(function(){
const L=['../natuurkunde/medische-beeldvorming/index.html?tab=uitleg','Oefen dit bij Medische beeldvorming'], V=['vwo'];
TOETSLAB.add({
 id:'medische-beeldvorming', vak:'natuurkunde', titel:'Medische beeldvorming', jaren:[4,5,6], niveaus:['havo','vwo'],
 omschrijving:'Röntgenfoto, CT-scan, echografie, MRI, botscan en PET-scan. Met halveringsdikte, activiteit en dosis.',
 leerdoelen:[
  {id:'techniek',t:'Je kunt bij een medische vraag een passende techniek kiezen.',lab:L},
  {id:'rontgen',t:'Je kunt uitleggen hoe een röntgenfoto en een CT-scan ontstaan.',lab:L},
  {id:'halvering',t:'Je kunt rekenen met halveringsdikte.',lab:L},
  {id:'echo',t:'Je kunt uitleggen hoe echografie werkt en de diepte berekenen.',lab:L},
  {id:'mri',t:'Je kunt uitleggen hoe een MRI-scan werkt.',lab:L},
  {id:'tracer',t:'Je kunt een botscan en een PET-scan uitleggen en rekenen met activiteit.',lab:L},
  {id:'dosis',t:'Je kunt doses berekenen en vergelijken.',lab:L},
 ],
 vragen:[
 {id:'mb01',rtti:'R',ld:'techniek',type:'mc',q:'Welke twee technieken gebruiken geen ioniserende straling?',opts:['echografie en MRI','CT-scan en MRI','echografie en botscan','röntgenfoto en PET-scan'],a:0,uitleg:'Echografie gebruikt geluid. MRI gebruikt een magneet en radiogolven.'},
 {id:'mb02',rtti:'T1',ld:'techniek',type:'mc',q:'Een arts wil weten of een vinger gebroken is. Welke techniek ligt het meest voor de hand?',opts:['röntgenfoto','PET-scan','botscan','MRI-scan'],a:0,uitleg:'Bot is goed te zien op een röntgenfoto. Die is snel klaar en geeft een kleine dosis.'},
 {id:'mb03',rtti:'T2',ld:'techniek',type:'mc',q:'Een patiënt heeft een pacemaker met ijzeren onderdelen. Welke techniek is daarom misschien niet veilig?',opts:['MRI-scan','echografie','röntgenfoto','CT-scan'],a:0,uitleg:'De sterke magneet trekt aan ijzer en kan een apparaat storen. De arts controleert dit altijd vooraf.'},
 {id:'mb04',rtti:'R',ld:'rontgen',type:'mc',q:'Waar is een röntgenfoto wit?',opts:['waar weinig straling op de detector komt','waar veel straling op de detector komt','waar het lichaam het dunst is','waar lucht zit'],a:0,uitleg:'Achter bot komt weinig straling aan. Daar blijft de foto wit.'},
 {id:'mb05',rtti:'T1',ld:'rontgen',type:'mc',q:'Waarom zijn longen donker op een röntgenfoto?',opts:['Er zit vooral lucht in. Die houdt weinig straling tegen.','Longen zenden zelf geen licht uit.','Longen kaatsen de straling terug.','Longen bewegen te snel voor de foto.'],a:0,uitleg:'Er komt veel straling door de longen. Op die plek wordt de foto donker.'},
 {id:'mb06',rtti:'T2',ld:'rontgen',type:'mc',q:'Een kleine knobbel zit precies achter het borstbeen. Op een gewone foto van voren zie je hem niet, op een CT-scan wel. Waarom?',opts:['De CT-scan meet ook van opzij. Zo wordt een doorsnede berekend.','De CT-scan gebruikt geluid dat om het bot heen gaat.','De CT-scan haalt het borstbeen eerst weg.','De CT-scan gebruikt minder straling.'],a:0,uitleg:'Uit opnamen vanuit veel richtingen volgt wat waar zit. Bot en knobbel liggen dan niet meer over elkaar heen.'},
 {id:'mb07',rtti:'R',ld:'halvering',type:'mc',q:'Wat is de halveringsdikte?',opts:['de dikte die de helft van de straling doorlaat','de helft van de dikte van het voorwerp','de dikte die alle straling tegenhoudt','de tijd waarin de straling halveert'],a:0,uitleg:'Na elke halveringsdikte is de helft over van wat er nog was.'},
 {id:'mb08',rtti:'T1',ld:'halvering',type:'getal',q:'De halveringsdikte van een stof is 1,5 cm. De straling gaat door 6,0 cm. Hoeveel procent komt erdoorheen?',a:6.25,tol:0.1,eenheid:'%',fouten:[[25,'Halveer 4 keer: 100, 50, 25, 12,5, 6,25.','stap vergeten'],[93.75,'Dat is het deel dat wordt tegengehouden.','omgekeerd']],uitleg:'n = 6,0/1,5 = 4. (½)⁴ = 0,0625 = 6,25 %.'},
 {id:'mb09',rtti:'T2',ld:'halvering',type:'getal',q:'Een loodschort van 0,25 mm laat 5,0 % van de röntgenstraling door. Bereken de halveringsdikte van lood voor deze straling in mm.',a:0.0578,tol:0.0015,eenheid:'mm',niv:V,uitleg:'n = log(0,050)/log(½) = 4,32. d½ = 0,25/4,32 = 0,058 mm.'},
 {id:'mb10',rtti:'T1',ld:'halvering',type:'getal',q:'De halveringsdikte van spier is 3,9 cm bij 100 keV. Hoeveel procent komt er door 10 cm spier?',a:16.9,tol:0.4,eenheid:'%',uitleg:'n = 10/3,9 = 2,56. (½)^2,56 = 0,169 = 17 %.'},
 {id:'mb11',rtti:'R',ld:'echo',type:'mc',q:'Wat voor golven gebruikt een echoapparaat?',opts:['ultrageluid','röntgenstraling','radiogolven','infrarood'],a:0,uitleg:'Ultrageluid is geluid met een frequentie die te hoog is om te horen.'},
 {id:'mb12',rtti:'T1',ld:'echo',type:'getal',q:'Een echo komt na 52 µs terug. De geluidssnelheid is 1540 m/s. Hoe diep ligt de grens in cm?',a:4,tol:0.08,eenheid:'cm',fouten:[[8,'Dat is heen en terug. Deel nog door 2.','stap vergeten']],uitleg:'s = 1540 · 52·10⁻⁶ = 0,080 m. Heen en terug is 8,0 cm, dus de diepte is 4,0 cm.'},
 {id:'mb13',rtti:'T2',ld:'echo',type:'mc',q:'Achter een long kun je met een echo bijna niets zien. Waarom?',opts:['Op de grens met lucht kaatst bijna al het geluid terug.','Lucht maakt het geluid radioactief.','De long absorbeert röntgenstraling.','Het geluid gaat in lucht veel sneller dan in weefsel.'],a:0,uitleg:'Weefsel en lucht verschillen heel veel. Daardoor komt er bijna geen geluid voorbij die grens.'},
 {id:'mb14',rtti:'R',ld:'mri',type:'mc',q:'Welke kernen zorgen voor het beeld bij een gewone MRI-scan?',opts:['waterstofkernen','koolstofkernen','calciumkernen','technetiumkernen'],a:0,uitleg:'Water en vet bevatten veel waterstof.'},
 {id:'mb15',rtti:'T1',ld:'mri',type:'mc',q:'Zet in de goede volgorde: wat gebeurt er bij een MRI-meting?',opts:['kernen richten zich, radiopuls kantelt ze, kernen zenden een signaal uit','radiopuls kantelt de kernen, kernen vervallen, camera telt de straling','kernen zenden een signaal uit, magneet gaat aan, radiopuls volgt','magneet gaat aan, straling gaat door het lichaam, detector maakt een foto'],a:0,uitleg:'De magneet staat altijd aan. Na de puls draaien de kernen terug en zenden ze zelf radiogolven uit.'},
 {id:'mb16',rtti:'T2',ld:'mri',type:'mc',q:'Bot is op veel MRI-beelden donker. Wat is een goede verklaring?',opts:['In hard bot zit weinig water, dus weinig signaal.','Bot houdt de radiogolven volledig tegen.','Bot is te zwaar voor de magneet.','Bot zendt gammastraling uit.'],a:0,uitleg:'Het signaal komt van waterstofkernen in water en vet. In hard bot zitten die nauwelijks.'},
 {id:'mb17',rtti:'T1',ld:'mri',niv:V,type:'getal',q:'Waterstofkernen reageren op 42,58 MHz per tesla. Bereken de frequentie bij een veld van 7,0 T in MHz.',a:298,tol:3,eenheid:'MHz',uitleg:'f = 42,58 · 7,0 = 298 MHz.'},
 {id:'mb18',rtti:'R',ld:'tracer',type:'mc',q:'Wat gebeurt er bij annihilatie in een PET-scan?',opts:['Een positron en een elektron verdwijnen. Er ontstaan twee gammafotonen.','Een atoomkern splitst in twee gelijke delen.','Een elektron verandert in een proton.','Twee fotonen worden samen één elektron.'],a:0,uitleg:'De twee fotonen gaan in tegengestelde richting weg.'},
 {id:'mb19',rtti:'T1',ld:'tracer',type:'getal',q:'Een patiënt krijgt 600 MBq technetium-99m. De halveringstijd is 6,0 uur. Bereken de activiteit na 18 uur in MBq.',a:75,tol:1,eenheid:'MBq',fouten:[[200,'Je hebt door 3 gedeeld. Halveer 3 keer.','formule']],uitleg:'n = 18/6,0 = 3. 600 · (½)³ = 75 MBq.'},
 {id:'mb20',rtti:'T2',ld:'tracer',type:'mc',q:'Waarom is een stof die alleen alfastraling uitzendt niet geschikt voor een scan?',opts:['De straling komt het lichaam niet uit en geeft veel schade.','Alfastraling gaat te snel door het lichaam.','Alfastraling is niet ioniserend.','Alfastraling is alleen in het donker te zien.'],a:0,uitleg:'Alfastraling stopt al na een fractie van een millimeter weefsel. De camera meet dan niets.'},
 {id:'mb21',rtti:'R',ld:'dosis',type:'mc',q:'In welke eenheid geef je de equivalente dosis?',opts:['sievert (Sv)','becquerel (Bq)','tesla (T)','joule (J)'],a:0,uitleg:'De dosis D is in gray. Na de weegfactor krijg je sievert.'},
 {id:'mb22',rtti:'T1',ld:'dosis',type:'getal',q:'Een hand met een massa van 0,40 kg absorbeert 0,020 mJ röntgenstraling. Bereken de dosis in mGy.',a:0.05,tol:0.001,eenheid:'mGy',uitleg:'D = E/m = 0,020/0,40 = 0,050 mGy.'},
 {id:'mb23',rtti:'T2',ld:'dosis',type:'getal',q:'Een CT-scan van het hoofd geeft 2 mSv. Een foto van de longen geeft 0,04 mSv. Hoeveel longfoto’s geven samen dezelfde dosis als de scan?',a:50,tol:0.5,eenheid:'foto’s',uitleg:'2/0,04 = 50.'},
 ]
});
})();
