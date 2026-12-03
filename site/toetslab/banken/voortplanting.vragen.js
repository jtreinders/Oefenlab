/* Vragenbank: Voortplanting (biologie, onderbouw)
   Eigen vragen bij het lab Voortplanting (biologie/voortplanting/): puberteit, geslachtsorganen, bevruchting,
   de menstruatiecyclus, zwangerschap, de bevalling, voorbehoedsmiddelen en soa's.
   Feitelijk en op het niveau van de onderbouw, zoals in het lab. Velden: zie banken/LEESMIJ.txt. */
(function(){
const lab=o=>['../biologie/voortplanting/voortplantingslab.html?onderwerp='+o+'#uitleg','Lees dit in het lab Voortplanting'];

TOETSLAB.add({
 id:'voortplanting', vak:'biologie', titel:'Voortplanting', jaren:[1,2], niveaus:['vmbo-bk','vmbo-gt','havo','vwo'],
 omschrijving:'Puberteit, geslachtsorganen, bevruchting, de menstruatiecyclus, zwangerschap en bevalling, voorbehoedsmiddelen en soa’s.',
 foutsoorten:{
  cyclus:{t:'Je rekent de eisprong vanaf het begin van de cyclus',tip:'De eisprong is ongeveer 14 dagen vóór de volgende menstruatie. Bij 28 dagen is dat rond dag 14, bij 30 dagen rond dag 16.'},
  soa:{t:'Je denkt dat een voorbehoedsmiddel ook tegen soa’s beschermt',tip:'Alleen een condoom beschermt ook tegen soa’s. De pil en het spiraaltje niet.'},
 },
 leerdoelen:[
  {id:'puberteit',t:'Je kunt uitleggen hoe je lichaam verandert in de puberteit en welke hormonen daarbij horen.',lab:lab('puberteit')},
  {id:'organen',t:'Je kunt de geslachtsorganen van man en vrouw en hun functie noemen.',lab:lab('organen')},
  {id:'bevruchting',t:'Je kunt eicellen en zaadcellen vergelijken en uitleggen wat bevruchting en innesteling zijn.',lab:lab('bevruchting')},
  {id:'cyclus',t:'Je kunt uitleggen wat er gebeurt in de menstruatiecyclus.',lab:lab('cyclus')},
  {id:'zwangerschap',t:'Je kunt uitleggen hoe een embryo uitgroeit tot een foetus en wat de placenta doet.',lab:lab('zwangerschap')},
  {id:'geboorte',t:'Je kunt de drie fasen van de bevalling beschrijven.',lab:lab('geboorte')},
  {id:'voorbehoed',t:'Je kunt voorbehoedsmiddelen noemen en uitleggen hoe ze werken.',lab:lab('voorbehoed')},
  {id:'soa',t:'Je kunt uitleggen wat een soa is, hoe je die krijgt en hoe je die voorkomt.',lab:lab('soa')},
 ],
 vragen:[
 /* ---------- puberteit ---------- */
 {id:'vp01',rtti:'R',ld:'puberteit',type:'koppel',q:'Koppel het kenmerk aan de soort geslachtskenmerk.',paren:[['een penis of een vulva','primair: al bij de geboorte'],['baardgroei of borstgroei','secundair: ontstaat in de puberteit']],p:2,uitleg:'Primaire kenmerken zie je bij de geboorte. Secundaire ontstaan door hormonen in de puberteit.'},
 {id:'vp02',rtti:'R',ld:'puberteit',type:'koppel',q:'Koppel het hormoon aan de plek waar het vooral gemaakt wordt.',paren:[['testosteron','teelballen'],['oestrogeen','eierstokken']],p:2,uitleg:'De hypofyse zet in de puberteit de teelballen en eierstokken aan.'},
 {id:'vp03',rtti:'T1',ld:'puberteit',type:'jo',q:'Juist of onjuist? Het gaat over de puberteit.',rij:[['Hormonen gaan via het bloed naar hun doelorgaan.',true],['Bij meisjes begint de groeispurt meestal later dan bij jongens.',false],['Een meisje is vruchtbaar vanaf haar eerste eisprong.',true]],p:2,uitleg:'Meisjes beginnen meestal eerder aan de puberteit. De eerste eisprong is vóór de eerste menstruatie.'},

 /* ---------- organen ---------- */
 {id:'vp04',rtti:'R',ld:'organen',type:'koppel',q:'Koppel het orgaan aan zijn functie.',paren:[['teelbal','maakt zaadcellen'],['eierstok','bevat de eicellen'],['eileider','vervoert de eicel naar de baarmoeder'],['baarmoeder','hier groeit een baby']],p:3,uitleg:'Bij de man maken de teelballen zaadcellen. Bij de vrouw rijpen de eicellen in de eierstokken.'},
 {id:'vp05',rtti:'T1',ld:'organen',type:'mc',q:'Waar worden de zaadcellen bewaard tot een zaadlozing?',opts:['in de bijbal','in de prostaat','in de blaas','in de zaadblaasjes'],a:0,uitleg:'In de bijbal rijpen de zaadcellen en worden ze bewaard.'},
 {id:'vp06',rtti:'T1',ld:'organen',type:'mc',q:'Waarom ligt de balzak buiten het lichaam?',opts:['Zaadcellen ontwikkelen zich het best bij een temperatuur iets lager dan 37 °C.','Zodat er meer ruimte is voor de blaas.','Zodat de zaadcellen sneller zwemmen.','Dat heeft geen reden.'],a:0,uitleg:'In de balzak is het een paar graden koeler dan in de buik.'},

 /* ---------- bevruchting ---------- */
 {id:'vp07',rtti:'R',ld:'bevruchting',type:'jo',q:'Juist of onjuist? Het gaat over eicellen en zaadcellen.',rij:[['Een zaadcel kan zelf zwemmen met een staart.',true],['Een zaadcel is veel groter dan een eicel.',false],['Bij een bevruchting versmelt één zaadcel met de eicel.',true]],p:2,uitleg:'De eicel is de grootste cel van het lichaam. Maar één zaadcel komt binnen.'},
 {id:'vp08',rtti:'T1',ld:'bevruchting',type:'mc',q:'Waar vindt een bevruchting meestal plaats?',opts:['in de eileider','in de baarmoeder','in de eierstok','in de vagina'],a:0,uitleg:'De eicel wordt in de eileider bevrucht. Daarna gaat het embryo naar de baarmoeder.'},
 {id:'vp09',rtti:'T1',ld:'bevruchting',type:'mc',q:'Wat is innesteling?',opts:['Het embryo zet zich vast in het baarmoederslijmvlies.','Een zaadcel dringt de eicel binnen.','De eicel komt vrij uit de eierstok.','Het slijmvlies wordt afgestoten.'],a:0,uitleg:'Na de innesteling begint de zwangerschap echt.'},

 /* ---------- cyclus ---------- */
 {id:'vp10',rtti:'R',ld:'cyclus',type:'mc',q:'Met welke dag begint een menstruatiecyclus?',opts:['de eerste dag van de menstruatie','de dag van de eisprong','de laatste dag van de menstruatie','dag 14'],a:0,uitleg:'Dag 1 is de eerste dag van de bloeding.'},
 {id:'vp11',rtti:'T1',ld:'cyclus',type:'getal',q:'Een vrouw heeft een cyclus van 30 dagen. Rond welke dag is haar eisprong?',a:16,tol:0,eenheid:'dag',ftag:'cyclus',uitleg:'De eisprong is ongeveer 14 dagen vóór de volgende menstruatie: 30 − 14 = dag 16.'},
 {id:'vp12',rtti:'T1',ld:'cyclus',type:'mc',q:'Wat gebeurt er als een eicel niet bevrucht wordt?',opts:['Het baarmoederslijmvlies wordt afgestoten: de menstruatie.','De eicel blijft maanden in de eileider.','Het slijmvlies wordt steeds dikker.','Er komt direct een nieuwe eisprong.'],a:0,uitleg:'Het gele lichaam stopt met progesteron maken. Het slijmvlies laat los.'},
 {id:'vp13',rtti:'T2',ld:'cyclus',type:'mc',q:'Welk hormoon houdt het baarmoederslijmvlies dik na de eisprong?',opts:['progesteron','testosteron','groeihormoon','adrenaline'],a:0,uitleg:'Het gele lichaam maakt progesteron. Daalt het progesteron, dan begint de menstruatie.'},

 /* ---------- zwangerschap ---------- */
 {id:'vp14',rtti:'R',ld:'zwangerschap',type:'mc',q:'Hoe lang duurt een zwangerschap ongeveer?',opts:['40 weken','20 weken','12 weken','60 weken'],a:0,uitleg:'Ongeveer 40 weken, gerekend vanaf de eerste dag van de laatste menstruatie.'},
 {id:'vp15',rtti:'T1',ld:'zwangerschap',type:'mc',q:'Wat gebeurt er in de placenta?',opts:['Voedingsstoffen en zuurstof gaan van moeder naar kind, afvalstoffen terug.','Het bloed van moeder en kind mengt.','Het kind ademt lucht in.','Het vruchtwater wordt gemaakt.'],a:0,uitleg:'Het bloed van moeder en kind stroomt dicht langs elkaar, maar mengt niet.'},
 {id:'vp16',rtti:'T1',ld:'zwangerschap',type:'koppel',q:'Koppel het woord aan de beschrijving.',paren:[['embryo','het begin: de organen worden aangelegd'],['foetus','alle organen zijn aangelegd en groeien verder'],['vruchtwater','beschermt het kind tegen stoten']],p:3,uitleg:'Ongeveer acht weken na de bevruchting heet het embryo een foetus.'},
 {id:'vp17',rtti:'T2',ld:'zwangerschap',type:'mc',q:'Waarom is roken tijdens de zwangerschap schadelijk voor het kind?',opts:['Schadelijke stoffen gaan via de placenta naar het kind.','Het kind ademt de rook in via de navelstreng.','Rook maakt het vruchtwater zuur.','Het is alleen schadelijk voor de moeder.'],a:0,uitleg:'Ook alcohol en veel medicijnen komen via de placenta bij het kind.'},

 /* ---------- geboorte ---------- */
 {id:'vp18',rtti:'R',ld:'geboorte',type:'mc',q:'Wat is de goede volgorde van de bevalling?',opts:['ontsluiting – uitdrijving – nageboorte','uitdrijving – ontsluiting – nageboorte','nageboorte – ontsluiting – uitdrijving','ontsluiting – nageboorte – uitdrijving'],a:0,uitleg:'Eerst gaat de baarmoedermond open, dan wordt het kind geboren, daarna komt de placenta.'},
 {id:'vp19',rtti:'T1',ld:'geboorte',type:'mc',q:'Wat is de nageboorte?',opts:['De placenta en de vliezen die na het kind naar buiten komen.','De eerste dag na de geboorte.','Een tweede kind.','De eerste voeding.'],a:0,uitleg:'Na de geboorte van het kind trekt de baarmoeder nog samen en komt de placenta los.'},
 {id:'vp20',rtti:'T1',ld:'geboorte',type:'mc',q:'Wat zijn weeën?',opts:['Samentrekkingen van de spieren van de baarmoeder.','Ademhalingsoefeningen.','De eerste huilbui van de baby.','Bloedingen na de bevalling.'],a:0,uitleg:'Weeën openen eerst de baarmoedermond en duwen daarna het kind naar buiten.'},

 /* ---------- voorbehoed ---------- */
 {id:'vp21',rtti:'R',ld:'voorbehoed',type:'mc',q:'Welk voorbehoedsmiddel beschermt tegen zwangerschap én tegen soa’s?',opts:['het condoom','de pil','het spiraaltje','sterilisatie'],a:0,ftag:{1:'soa',2:'soa',3:'soa'},uitleg:'Alleen een condoom houdt het sperma en de ziekteverwekkers tegen.'},
 {id:'vp22',rtti:'T1',ld:'voorbehoed',type:'koppel',q:'Koppel het middel aan hoe het werkt.',paren:[['de pil','hormonen voorkomen de eisprong'],['het condoom','houdt het sperma tegen'],['het koperspiraaltje','koper maakt zaadcellen minder beweeglijk']],p:3,uitleg:'Elk middel werkt op een andere manier. Alleen het condoom beschermt ook tegen soa’s.'},
 {id:'vp23',rtti:'T2',ld:'voorbehoed',type:'mc',q:'Waarom is terugtrekken vóór de zaadlozing geen betrouwbare methode?',opts:['Er kunnen al eerder zaadcellen vrijkomen.','Zaadcellen leven maar een paar seconden.','De eicel beweegt naar de zaadcellen toe.','Het werkt wel altijd.'],a:0,uitleg:'Ook het vocht dat vóór de zaadlozing vrijkomt kan zaadcellen bevatten.'},

 /* ---------- soa ---------- */
 {id:'vp24',rtti:'R',ld:'soa',type:'mc',q:'Wat is een soa?',opts:['Een infectie die je vooral krijgt via seksueel contact.','Een erfelijke ziekte.','Een voorbehoedsmiddel.','Een ziekte die je krijgt van slecht eten.'],a:0,uitleg:'Soa betekent seksueel overdraagbare aandoening.'},
 {id:'vp25',rtti:'T1',ld:'soa',type:'jo',q:'Juist of onjuist? Het gaat over soa’s.',rij:[['Je kunt een soa hebben zonder dat je iets merkt.',true],['Chlamydia is te genezen met antibiotica.',true],['De pil beschermt tegen soa’s.',false]],p:2,ftag:'soa',uitleg:'Veel soa’s geven eerst geen klachten. Laat je testen als je twijfelt; alleen een condoom beschermt.'},
 {id:'vp26',rtti:'T2',ld:'soa',type:'mc',q:'Waardoor wordt hiv veroorzaakt?',opts:['een virus','een bacterie','een schimmel','een tekort aan vitamines'],a:0,uitleg:'Hiv is een virus. Antibiotica werken niet tegen virussen; er zijn wel remmers die de ziekte onder controle houden.'},
 ]
});
})();
