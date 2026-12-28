/* Vragenbank: Voortplanting (biologie, onderbouw)
   Eigen vragen bij het lab Voortplanting (biologie/voortplanting/): puberteit, geslachtsorganen, bevruchting,
   de menstruatiecyclus, zwangerschap, de bevalling, voorbehoedsmiddelen en soa's.
   Feitelijk en op het niveau van de onderbouw, zoals in het lab. Met afbeeldingen uit het lab (genummerd), o.a.
   het zijaanzicht van de geslachtsorganen om de organen te benoemen. Velden: zie banken/LEESMIJ.txt. */
(function(){
const lab=o=>['../biologie/voortplanting/voortplantingslab.html?onderwerp='+o+'#uitleg','Lees dit in het lab Voortplanting'];

/* ---------- afbeeldingen (december 2026) ----------
   Tekeningen uit het lab, met genummerde punten erover. De nummers en uitsneden zijn van Oefenlab.
   Paden gezien vanuit toetslab/toetslab.html. Licenties: zie de bronregel onder elk beeld en het lab. */
const VP='../biologie/voortplanting/';
const BRON={
 ana:'Tekening: Tsaitgaist, bewerkt door Sciencia58 (Wikimedia Commons), CC BY-SA 4.0. Uitsnede en nummers: Oefenlab.',
 placenta:'Tekening: OpenStax College, “The Placenta”, CC BY 3.0, via General Human Anatomy (LibreTexts). Nummers: Oefenlab.',
 bevrucht:'Tekening: Blausen.com staff (2014), “Blausen 0404 – Fertilization”, CC BY 3.0. Nummers: Oefenlab.',
 bevalling:'Tekening: OpenStax, “Stages of Childbirth”, CC BY 4.0. Uitsnede en nummers: Oefenlab.',
 cyclus:'Schema: Chris 73 e.a. (Wikimedia Commons, Cycle_menstruel_fr.svg), CC BY-SA 3.0. Vertaald naar het Nederlands: Oefenlab.'
};
/* o: beeld, iw/ih (pixels), vb [x,y,b,h], nrs [[nummer,x,y,(puntX,puntY)]], alt, bron, max (breedte in px), g (schaal nummers) */
function fig(o){
 const g=o.g||1, kleur='#15803d';
 let s=`<svg viewBox="${o.vb.join(' ')}" role="img" aria-label="${o.alt}" style="width:100%;height:auto;display:block" xmlns="http://www.w3.org/2000/svg"><image href="${VP+o.beeld}" x="0" y="0" width="${o.iw}" height="${o.ih}"/>`;
 (o.nrs||[]).forEach(([n,x,y,px,py])=>{ if(px!=null) s+=`<path d="M${x} ${y}L${px} ${py}" stroke="${kleur}" stroke-width="${4*g}"/><circle cx="${px}" cy="${py}" r="${8*g}" fill="${kleur}" stroke="#fff" stroke-width="${2*g}"/>`; });
 (o.nrs||[]).forEach(([n,x,y])=>{ s+=`<circle cx="${x}" cy="${y}" r="${30*g}" fill="#fff" stroke="${kleur}" stroke-width="${4*g}"/><text x="${x}" y="${y}" dy=".35em" text-anchor="middle" style="font-family:var(--ol-font,sans-serif);font-weight:700;font-size:${36*g}px" fill="#16233b">${n}</text>`; });
 return 'svg:'+`<figure style="margin:0 auto;width:100%;max-width:${o.max||480}px">${s}</svg><figcaption style="font-size:13px;line-height:1.35;color:var(--ol-soft);margin-top:4px">${o.bron}</figcaption></figure>`;
}
/* Zijaanzicht (doorsnede). Nummers links van boven naar beneden, dan rechts. */
const MAN=fig({beeld:'vp-anatomie-man.jpg',iw:900,ih:934,vb:[-110,250,1120,660],bron:BRON.ana,max:520,
 alt:'Mannelijke geslachtsorganen van opzij gezien, als doorsnede. De voorkant van het lichaam is links. Tien organen hebben een nummer.',
 nrs:[[1,-50,300,305,430],[2,-50,510,230,515],[3,-50,600,330,568],[4,-50,770,150,748],[5,-50,850,250,800],[6,950,300,470,375],[7,950,390,597,412],[8,950,480,480,485],[9,950,660,325,668],[10,950,790,300,745]]});
const MAN_NR={1:'zaadleider',2:'zwellichaam',3:'plasbuis',4:'eikel',5:'balzak',6:'urineblaas',7:'zaadblaasje',8:'prostaat',9:'bijbal',10:'teelbal'};
const VROUW=fig({beeld:'vp-anatomie-vrouw.jpg',iw:900,ih:934,vb:[-110,110,1120,640],bron:BRON.ana,max:520,
 alt:'Vrouwelijke geslachtsorganen van opzij gezien, als doorsnede. De voorkant van het lichaam is links. Negen delen hebben een nummer.',
 nrs:[[1,-50,200,345,212],[2,-50,380,380,455],[3,-50,580,256,602],[4,-50,680,330,648],[5,950,160,415,232],[6,950,260,452,322],[7,950,340,520,345],[8,950,420,540,425],[9,950,500,470,535]]});
const VROUW_NR={1:'eileider',2:'urineblaas',3:'clitoris',4:'schaamlippen',5:'eierstok',6:'baarmoederslijmvlies',7:'baarmoeder',8:'baarmoederhals',9:'vagina'};
const PLACENTA=fig({beeld:'vp-placenta.webp',iw:1735,ih:900,vb:[0,120,820,700],bron:BRON.placenta,max:440,
 alt:'Een jong embryo in de baarmoeder. Vijf delen hebben een nummer: de placenta, het vruchtwater, de baarmoederwand, de navelstreng en het vruchtvlies.',
 nrs:[[1,762,181],[2,725,326],[3,772,534],[4,720,686],[5,767,772]]});
const BEVRUCHT=fig({beeld:'vp-bevrucht.webp',iw:1165,ih:900,vb:[80,40,1000,700],bron:BRON.bevrucht,max:520,
 alt:'Eierstok, eileider en baarmoeder. Rechtsboven is ingezoomd op één eicel met zaadcellen eromheen. Zes plekken hebben een nummer.',
 nrs:[[1,135,228],[2,145,373],[3,402,490],[4,533,572],[5,1015,108],[6,1018,240]]});
const BEV={beeld:'vp-bevalling.webp',iw:1150,ih:1800,bron:BRON.bevalling};
const FASE1=fig({...BEV,vb:[0,0,1150,600],max:480,g:1.3,nrs:[[1,498,342],[2,498,462],[3,498,540]],
 alt:'Twee tekeningen van een kind in de baarmoeder vlak voor de geboorte. Links is de baarmoedermond dicht, rechts staat hij wijd open. Drie delen hebben een nummer.'});
const FASE2=fig({...BEV,vb:[0,640,1150,800],max:440,
 alt:'Vier tekeningen na elkaar: het hoofd van het kind komt naar buiten, het kind draait, de schouders komen en dan de rest van het lichaam.'});
const FASE3=fig({...BEV,vb:[40,1420,560,380],max:360,
 alt:'Het kind is geboren. Een pijl laat zien dat de placenta loslaat van de baarmoederwand en via de vagina naar buiten komt.'});
const CYCLUS='svg:'+`<figure style="margin:0 auto;width:100%;max-width:440px"><img src="${VP}vp-cyclus-schema.webp" alt="Schema van een menstruatiecyclus van 28 dagen. Van boven naar beneden: wat er in de eierstok gebeurt, de lichaamstemperatuur, de hormonen en de dikte van het baarmoederslijmvlies. Onderaan staan de dagen 1 tot en met 28." style="width:100%;height:auto;display:block"><figcaption style="font-size:13px;line-height:1.35;color:var(--ol-soft);margin-top:4px">${BRON.cyclus}</figcaption></figure>`;
/* nummer-vragen */
const nrOpts=(nr,al)=>{ const o=[nr,...al].map(n=>'nummer '+n); return o; };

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

 /* ---------- benoemen in het zijaanzicht (organen) ---------- */
 {id:'vpa01',rtti:'R',ld:'organen',type:'koppel',familie:'vp-man-koppel',fig:MAN,q:'Je ziet de mannelijke geslachtsorganen van opzij. Koppel elk nummer aan de goede naam.',paren:[['nummer 1','zaadleider'],['nummer 7','zaadblaasje'],['nummer 8','prostaat'],['nummer 9','bijbal'],['nummer 10','teelbal']],p:3,uitleg:'1 zaadleider, 7 zaadblaasje, 8 prostaat, 9 bijbal, 10 teelbal. De teelbal is de grote bal; de bijbal ligt er bovenop.'},
 {id:'vpa02',rtti:'R',ld:'organen',type:'koppel',familie:'vp-man-koppel',fig:MAN,q:'Je ziet de mannelijke geslachtsorganen van opzij. Koppel elk nummer aan de goede naam.',paren:[['nummer 2','zwellichaam'],['nummer 3','plasbuis'],['nummer 4','eikel'],['nummer 5','balzak'],['nummer 6','urineblaas']],extra:['prostaat'],p:3,uitleg:'2 zwellichaam, 3 plasbuis, 4 eikel, 5 balzak, 6 urineblaas. De urineblaas hoort niet bij de voortplantingsorganen.'},
 {id:'vpa03',rtti:'R',ld:'organen',type:'woord',familie:'vp-man-naam',fig:MAN,q:'Hoe heet het orgaan met nummer 10?',a:['teelbal','teelballen','zaadbal','testikel'],uitleg:'Nummer 10 is de teelbal. Hier worden zaadcellen gemaakt.'},
 {id:'vpa04',rtti:'R',ld:'organen',type:'woord',familie:'vp-man-naam',fig:MAN,q:'Hoe heet het orgaan met nummer 9?',a:['bijbal','bijballen'],uitleg:'Nummer 9 is de bijbal. Hier worden de zaadcellen bewaard.'},
 {id:'vpa05',rtti:'R',ld:'organen',type:'woord',familie:'vp-man-naam',fig:MAN,q:'Hoe heet het orgaan met nummer 8?',a:['prostaat'],uitleg:'Nummer 8 is de prostaat, een klier onder de blaas.'},
 {id:'vpa06',rtti:'R',ld:'organen',type:'woord',familie:'vp-man-naam',fig:MAN,q:'Hoe heet het orgaan met nummer 7?',a:['zaadblaasje','zaadblaasjes','zaadblaas'],uitleg:'Nummer 7 is het zaadblaasje, achter de blaas.'},
 {id:'vpa07',rtti:'R',ld:'organen',type:'woord',familie:'vp-man-naam',fig:MAN,q:'Hoe heet de buis met nummer 1?',a:['zaadleider','zaadleiders'],uitleg:'Nummer 1 is de zaadleider. Die loopt van de bijbal naar de plasbuis.'},
 {id:'vpa08',rtti:'R',ld:'organen',type:'woord',familie:'vp-man-naam',fig:MAN,q:'Hoe heet de buis met nummer 3?',a:['plasbuis','urinebuis'],uitleg:'Nummer 3 is de plasbuis. Daardoor gaan urine en sperma naar buiten.'},
 {id:'vpa09',rtti:'T1',ld:'organen',type:'mc',familie:'vp-man-functie',fig:MAN,q:'In welk orgaan worden de zaadcellen gemaakt?',opts:nrOpts(10,[9,8,7]),a:0,ftag:'verwisseling',uitleg:'In de teelbal (10) worden zaadcellen gemaakt. In de bijbal (9) worden ze bewaard.'},
 {id:'vpa10',rtti:'T1',ld:'organen',type:'mc',familie:'vp-man-functie',fig:MAN,q:'Welk orgaan maakt een vocht met suikers, zodat de zaadcellen energie hebben om te zwemmen?',opts:nrOpts(7,[8,9,6]),a:0,ftag:'verwisseling',uitleg:'Het zaadblaasje (7) maakt vocht met suikers. De prostaat (8) maakt vocht dat de zaadcellen in leven houdt.'},
 {id:'vpa11',rtti:'T1',ld:'organen',type:'mc',familie:'vp-man-functie',fig:MAN,q:'Door welk deel gaan zowel urine als sperma naar buiten (maar nooit tegelijk)?',opts:nrOpts(3,[1,2,6]),a:0,ftag:'verwisseling',uitleg:'Door de plasbuis (3). De zaadleider (1) vervoert alleen zaadcellen.'},
 {id:'vpa12',rtti:'T1',ld:'organen',type:'mc',familie:'vp-man-functie',fig:MAN,q:'Welk deel loopt vol bloed bij een erectie?',opts:nrOpts(2,[3,4,8]),a:0,uitleg:'Het zwellichaam (2) is sponsachtig. Bij opwinding loopt het vol bloed; de penis wordt groter en stijf.'},
 {id:'vpa13',rtti:'T1',ld:'organen',type:'volgorde',fig:MAN,q:'Zet de nummers in de volgorde waarin de zaadcellen erdoor gaan bij een zaadlozing. Begin waar ze gemaakt worden.',items:['10 teelbal','9 bijbal','1 zaadleider','3 plasbuis'],uitleg:'Teelbal (10) → bijbal (9) → zaadleider (1) → plasbuis (3) → naar buiten. Onderweg komen er vochten bij uit het zaadblaasje en de prostaat.'},

 {id:'vpa21',rtti:'R',ld:'organen',type:'koppel',familie:'vp-vrouw-koppel',fig:VROUW,q:'Je ziet de vrouwelijke geslachtsorganen van opzij. Koppel elk nummer aan de goede naam.',paren:[['nummer 1','eileider'],['nummer 5','eierstok'],['nummer 7','baarmoeder'],['nummer 8','baarmoederhals'],['nummer 9','vagina']],p:3,uitleg:'1 eileider, 5 eierstok, 7 baarmoeder, 8 baarmoederhals, 9 vagina.'},
 {id:'vpa22',rtti:'R',ld:'organen',type:'koppel',familie:'vp-vrouw-koppel',fig:VROUW,q:'Je ziet de vrouwelijke geslachtsorganen van opzij. Koppel elk nummer aan de goede naam.',paren:[['nummer 2','urineblaas'],['nummer 3','clitoris'],['nummer 4','schaamlippen'],['nummer 6','baarmoederslijmvlies']],extra:['eierstok'],p:3,uitleg:'2 urineblaas, 3 clitoris, 4 schaamlippen, 6 baarmoederslijmvlies. De urineblaas hoort niet bij de voortplantingsorganen.'},
 {id:'vpa23',rtti:'R',ld:'organen',type:'woord',familie:'vp-vrouw-naam',fig:VROUW,q:'Hoe heet het orgaan met nummer 5?',a:['eierstok','eierstokken','ovarium'],uitleg:'Nummer 5 is de eierstok. Hier rijpen de eicellen.'},
 {id:'vpa24',rtti:'R',ld:'organen',type:'woord',familie:'vp-vrouw-naam',fig:VROUW,q:'Hoe heet de buis met nummer 1?',a:['eileider','eileiders'],uitleg:'Nummer 1 is de eileider. Die vangt de eicel op en brengt hem naar de baarmoeder.'},
 {id:'vpa25',rtti:'R',ld:'organen',type:'woord',familie:'vp-vrouw-naam',fig:VROUW,q:'Hoe heet het orgaan met nummer 7?',a:['baarmoeder'],uitleg:'Nummer 7 is de baarmoeder, een gespierd orgaan.'},
 {id:'vpa26',rtti:'R',ld:'organen',type:'woord',familie:'vp-vrouw-naam',fig:VROUW,q:'Hoe heet het deel met nummer 8?',a:['baarmoederhals'],uitleg:'Nummer 8 is de baarmoederhals: het smalle onderste deel van de baarmoeder.'},
 {id:'vpa27',rtti:'R',ld:'organen',type:'woord',familie:'vp-vrouw-naam',fig:VROUW,q:'Hoe heet het deel met nummer 9?',a:['vagina','schede'],uitleg:'Nummer 9 is de vagina. Die loopt van de baarmoedermond naar buiten.'},
 {id:'vpa28',rtti:'R',ld:'organen',type:'woord',familie:'vp-vrouw-naam',fig:VROUW,q:'Hoe heet de binnenste laag met nummer 6?',a:['baarmoederslijmvlies','slijmvlies'],uitleg:'Nummer 6 is het baarmoederslijmvlies. Hierin nestelt een embryo zich.'},
 {id:'vpa29',rtti:'T1',ld:'organen',type:'mc',familie:'vp-vrouw-functie',fig:VROUW,q:'Waar vindt de bevruchting meestal plaats?',opts:nrOpts(1,[5,7,9]),a:0,ftag:'verwisseling',uitleg:'In de eileider (1). Daarna gaat het embryo naar de baarmoeder.'},
 {id:'vpa30',rtti:'T1',ld:'organen',type:'mc',familie:'vp-vrouw-functie',fig:VROUW,q:'Waar rijpen de eicellen?',opts:nrOpts(5,[1,7,2]),a:0,ftag:'verwisseling',uitleg:'In de eierstok (5). Bij de eisprong komt een rijpe eicel vrij.'},
 {id:'vpa31',rtti:'T1',ld:'organen',type:'mc',familie:'vp-vrouw-functie',fig:VROUW,q:'In welk deel nestelt een embryo zich?',opts:nrOpts(6,[1,8,9]),a:0,ftag:'verwisseling',uitleg:'In het baarmoederslijmvlies (6), de binnenste laag van de baarmoeder.'},
 {id:'vpa32',rtti:'T1',ld:'organen',type:'mc',familie:'vp-vrouw-functie',fig:VROUW,q:'Waar komt het sperma terecht bij geslachtsgemeenschap?',opts:nrOpts(9,[8,2,1]),a:0,uitleg:'In de vagina (9). Van daar zwemmen de zaadcellen door de baarmoeder naar de eileiders.'},
 {id:'vpa33',rtti:'T2',ld:'organen',type:'mc',fig:VROUW,q:'De blaas (2) en de baarmoeder (7) liggen vlak bij elkaar. Waarom moeten zwangere vrouwen vaak plassen?',opts:['De groeiende baarmoeder drukt op de blaas.','De baarmoeder maakt urine.','De placenta zit aan de blaas vast.','Het vruchtwater stroomt naar de blaas.'],a:0,uitleg:'De baarmoeder ligt achter en boven de blaas. Als de baarmoeder groeit, drukt hij op de blaas.'},

 /* ---------- bevruchting in beeld ---------- */
 {id:'vpa41',rtti:'R',ld:'bevruchting',type:'koppel',fig:BEVRUCHT,q:'Koppel elk nummer aan de goede naam.',paren:[['nummer 2','eierstok'],['nummer 3','eileider'],['nummer 4','baarmoeder'],['nummer 5','zaadcel'],['nummer 6','eicel']],p:3,uitleg:'2 eierstok, 3 eileider, 4 baarmoeder. Rechtsboven: 5 een zaadcel, 6 de eicel. De eicel is veel groter dan een zaadcel.'},
 {id:'vpa42',rtti:'T1',ld:'bevruchting',type:'mc',fig:BEVRUCHT,q:'Wat gebeurt er bij nummer 1?',opts:['de eisprong: een rijpe eicel komt uit de eierstok','de bevruchting','de innesteling','de menstruatie'],a:0,uitleg:'Bij 1 komt een rijpe eicel uit de eierstok: de eisprong. De trechter van de eileider vangt hem op.'},
 {id:'vpa43',rtti:'T1',ld:'bevruchting',type:'mc',fig:BEVRUCHT,q:'Bij welk nummer vindt de bevruchting meestal plaats?',opts:nrOpts(3,[2,4,1]),a:0,uitleg:'In de eileider (3). Het vergrote stukje rechtsboven laat die plek zien.'},

 /* ---------- cyclus in beeld ---------- */
 {id:'vpa51',rtti:'T1',ld:'cyclus',type:'getal',fig:CYCLUS,q:'Bekijk het schema van een cyclus van 28 dagen. Op welke dag is de eisprong?',a:14,tol:0.5,eenheid:'dag',uitleg:'De grijze balk staat bij dag 14: de eisprong.'},
 {id:'vpa52',rtti:'T1',ld:'cyclus',type:'mc',fig:CYCLUS,q:'Kijk naar het baarmoederslijmvlies onderaan in het schema. Wat gebeurt er van dag 5 tot dag 27?',opts:['Het slijmvlies wordt steeds dikker.','Het slijmvlies wordt steeds dunner.','Het slijmvlies blijft even dik.','Het slijmvlies verdwijnt.'],a:0,uitleg:'Na de menstruatie groeit het slijmvlies weer aan. Zo is het klaar voor een embryo.'},
 {id:'vpa53',rtti:'T2',ld:'cyclus',type:'mc',fig:CYCLUS,q:'In het schema stijgt de lichaamstemperatuur. Wanneer gebeurt dat?',opts:['vlak na de eisprong','tijdens de menstruatie','op dag 1','vlak voor de volgende menstruatie'],a:0,uitleg:'Na de eisprong stijgt de temperatuur een paar tienden van een graad. Die blijft hoog tot vlak voor de menstruatie.'},
 {id:'vpa54',rtti:'T2',ld:'cyclus',niv:['havo','vwo'],type:'mc',fig:CYCLUS,q:'Welk hormoon van de hypofyse heeft een hoge piek vlak voor de eisprong?',opts:['LH','progesteron','oestrogeen','testosteron'],a:0,uitleg:'De LH-piek zorgt voor de eisprong. Oestrogeen en progesteron komen uit de eierstok.'},

 /* ---------- zwangerschap in beeld ---------- */
 {id:'vpa61',rtti:'R',ld:'zwangerschap',type:'koppel',fig:PLACENTA,q:'Je ziet een jong embryo in de baarmoeder. Koppel elk nummer aan de goede naam.',paren:[['nummer 1','placenta'],['nummer 2','vruchtwater'],['nummer 3','baarmoederwand'],['nummer 4','navelstreng'],['nummer 5','vruchtvlies']],p:3,uitleg:'1 placenta, 2 vruchtwater, 3 baarmoederwand, 4 navelstreng, 5 vruchtvlies.'},
 {id:'vpa62',rtti:'T1',ld:'zwangerschap',type:'mc',fig:PLACENTA,q:'Welk deel verbindt het embryo met de placenta?',opts:nrOpts(4,[5,2,3]),a:0,uitleg:'De navelstreng (4). Daardoor stroomt het bloed van het kind naar de placenta en terug.'},
 {id:'vpa63',rtti:'T1',ld:'zwangerschap',type:'mc',fig:PLACENTA,q:'Welk deel beschermt het kind tegen stoten?',opts:nrOpts(2,[1,4,3]),a:0,uitleg:'Het vruchtwater (2). Het kind drijft erin, zoals in een waterkussen.'},

 /* ---------- bevalling in beeld ---------- */
 {id:'vpa71',rtti:'T1',ld:'geboorte',type:'mc',familie:'vp-fase',fig:FASE1,q:'Welke fase van de bevalling zie je?',opts:['ontsluiting','uitdrijving','nageboorte','innesteling'],a:0,uitleg:'De baarmoedermond gaat open tot ongeveer 10 cm: de ontsluiting.'},
 {id:'vpa72',rtti:'T1',ld:'geboorte',type:'mc',familie:'vp-fase',fig:FASE2,q:'Welke fase van de bevalling zie je?',opts:['uitdrijving','ontsluiting','nageboorte','innesteling'],a:0,uitleg:'Het kind wordt naar buiten geduwd: eerst het hoofd, dan de schouders. Dat is de uitdrijving.'},
 {id:'vpa73',rtti:'T1',ld:'geboorte',type:'mc',familie:'vp-fase',fig:FASE3,q:'Welke fase van de bevalling zie je?',opts:['nageboorte','uitdrijving','ontsluiting','innesteling'],a:0,uitleg:'Na het kind laat de placenta los en komt naar buiten: de nageboorte.'},
 {id:'vpa74',rtti:'T1',ld:'geboorte',type:'mc',fig:FASE1,q:'Welk nummer is de baarmoedermond?',opts:nrOpts(2,[1,3]),a:0,uitleg:'De baarmoedermond (2) zit onderaan de baarmoeder. Bij de ontsluiting gaat hij wijd open. 1 is vruchtwater, 3 de vagina.'},
 ]
});
})();
