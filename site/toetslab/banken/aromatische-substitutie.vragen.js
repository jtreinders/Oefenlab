/* Vragenbank: Aromatische substitutie (hoger onderwijs, eerste jaar)
   Eigen vragen bij het lab Aromatische substitutie (hoger-onderwijs/aromatische-substitutie/): het elektrofiel,
   activerende en deactiverende groepen, ortho/para of meta, de reactiesnelheid en Friedel-Crafts.
   Velden: zie banken/LEESMIJ.txt. Geen tekst uit een methode. */
(function(){
const LAB=['../hoger-onderwijs/aromatische-substitutie/#uitleg','Oefen dit in het lab Aromatische substitutie'];

TOETSLAB.add({
 id:'aromatische-substitutie', vak:'hoger-onderwijs', titel:'Aromatische substitutie', jaren:[6], niveaus:['vwo'],
 omschrijving:'Elektrofiele aromatische substitutie: het elektrofiel, het σ-complex, ortho/para- en meta-sturende groepen, sneller of langzamer dan benzeen, en Friedel-Crafts.',
 foutsoorten:{
  halogeen:{t:'Je vergeet de uitzondering van de halogenen',tip:'Halogenen sturen naar ortho en para, maar deactiveren de ring: de reactie gaat langzamer dan bij benzeen.'},
  additie:{t:'Je denkt aan additie in plaats van substitutie',tip:'Bij een aromatische ring blijft de ring aromatisch: er wordt een H vervangen. Additie zou de stabiele ring kapotmaken.'},
 },
 leerdoelen:[
  {id:'elektrofiel',t:'Je kunt bij bromeren, nitreren, sulfoneren en Friedel-Crafts het elektrofiel geven en uitleggen hoe het ontstaat.',lab:LAB},
  {id:'klasse',t:'Je kunt een substituent indelen: activerend of deactiverend, ortho/para- of meta-sturend.',lab:LAB},
  {id:'plaats',t:'Je kunt voorspellen op welke plaats een nieuwe groep aan een gesubstitueerde ring komt.',lab:LAB},
  {id:'snelheid',t:'Je kunt voorspellen of een gesubstitueerde ring sneller of langzamer reageert dan benzeen.',lab:LAB},
  {id:'fc',t:'Je kunt uitleggen wanneer een Friedel-Crafts-reactie wel en niet lukt.',lab:LAB},
 ],
 vragen:[
 /* ---------- elektrofiel ---------- */
 {id:'as01',rtti:'R',ld:'elektrofiel',type:'mc',q:'Welk deeltje valt de benzeenring aan bij nitreren met HNO₃ en H₂SO₄?',opts:['NO₂⁺','NO₃⁻','HNO₃','H⁺'],a:0,uitleg:'Zwavelzuur protoneert salpeterzuur; dat splitst water af. Het nitroniumion NO₂⁺ is het elektrofiel.'},
 {id:'as02',rtti:'R',ld:'elektrofiel',type:'mc',q:'Waarom is bij het bromeren van benzeen FeBr₃ nodig?',opts:['FeBr₃ polariseert Br₂, zodat er een sterk elektrofiel Br-atoom ontstaat.','FeBr₃ levert de Br-atomen.','FeBr₃ maakt de ring rijker aan elektronen.','FeBr₃ vangt de waterstof op.'],a:0,uitleg:'Benzeen is te stabiel om met gewoon Br₂ te reageren. De Lewiszuur-katalysator maakt een veel sterker elektrofiel.'},
 {id:'as03',rtti:'T1',ld:'elektrofiel',type:'mc',ftag:{1:'additie'},q:'Wat gebeurt er nadat het elektrofiel aan de ring is gebonden (het σ-complex)?',opts:['Een H⁺ wordt afgestaan en de ring wordt weer aromatisch.','Br⁻ bindt ook aan de ring: er ontstaat een additieproduct.','De ring breekt open.','Het elektrofiel laat weer los.'],a:0,uitleg:'Het σ-complex verliest een proton. Daardoor ontstaat de stabiele aromatische ring weer: netto is een H vervangen (substitutie).'},
 {id:'as04',rtti:'T1',ld:'elektrofiel',type:'mc',q:'Welk elektrofiel hoort bij sulfoneren met rokend zwavelzuur?',opts:['SO₃ (of HSO₃⁺)','SO₄²⁻','H₂S','HSO₄⁻'],a:0,uitleg:'In rokend zwavelzuur zit SO₃. Dat (of geprotoneerd HSO₃⁺) valt de ring aan.'},
 /* ---------- klasse ---------- */
 {id:'as05',rtti:'R',ld:'klasse',type:'mc',q:'Wat voor groep is –OH aan een benzeenring?',opts:['activerend en ortho/para-sturend','deactiverend en meta-sturend','deactiverend en ortho/para-sturend','activerend en meta-sturend'],a:0,uitleg:'O heeft een vrij elektronenpaar dat de ring rijker maakt (mesomeer effect). Activerend en ortho/para-sturend.'},
 {id:'as06',rtti:'R',ld:'klasse',type:'mc',q:'Wat voor groep is –NO₂ aan een benzeenring?',opts:['deactiverend en meta-sturend','activerend en ortho/para-sturend','deactiverend en ortho/para-sturend','activerend en meta-sturend'],a:0,uitleg:'Het N-atoom is positief gepolariseerd en trekt elektronen uit de ring. Deactiverend en meta-sturend.'},
 {id:'as07',rtti:'T1',ld:'klasse',type:'mc',ftag:{0:'halogeen',2:'halogeen'},q:'Wat voor groep is –Cl aan een benzeenring?',opts:['activerend en ortho/para-sturend','deactiverend en meta-sturend','deactiverend en ortho/para-sturend','activerend en meta-sturend'],a:2,uitleg:'Halogenen zijn de uitzondering: ze trekken elektronen weg (deactiverend), maar hun vrije elektronenpaar stuurt naar ortho en para.'},
 {id:'as08',rtti:'T1',ld:'klasse',type:'jo',p:2,q:'Juist of onjuist?',rij:[['Een methylgroep is activerend en ortho/para-sturend.',true],['Een groep met C=O direct aan de ring is meta-sturend.',true],['Alle ortho/para-sturende groepen zijn activerend.',false],['–NH₂ is deactiverend.',false]],uitleg:'Alkylgroepen en groepen met een vrij elektronenpaar activeren en sturen naar ortho/para (behalve de halogenen: die deactiveren). C=O, C≡N en NO₂ aan de ring zijn meta-sturend.'},
 /* ---------- plaats ---------- */
 {id:'as09',rtti:'T1',ld:'plaats',type:'mc',q:'Nitrobenzeen reageert met Br₂ en FeBr₃. Waar komt het Br-atoom?',opts:['meta','ortho en para','alleen ortho','op de plaats van NO₂'],a:0,uitleg:'–NO₂ is meta-sturend.'},
 {id:'as10',rtti:'T1',ld:'plaats',type:'mc',q:'Methylbenzeen (tolueen) wordt genitreerd. Welke producten ontstaan vooral?',opts:['2-nitrotolueen en 4-nitrotolueen (ortho en para)','3-nitrotolueen (meta)','alleen 4-nitrotolueen','nitrobenzeen'],a:0,uitleg:'De methylgroep is ortho/para-sturend.'},
 {id:'as11',rtti:'T2',ld:'plaats',type:'mc',q:'Waarom sturen activerende groepen naar ortho en para?',opts:['Bij aanval op ortho en para kan de positieve lading in het σ-complex naast de substituent komen, die hem stabiliseert.','Op die plaatsen zitten meer H-atomen.','Meta is te ver weg.','Ortho en para liggen dichter bij het elektrofiel.'],a:0,uitleg:'Teken de grensstructuren van het σ-complex. Alleen bij ortho- en para-aanval staat de lading op het C-atoom met de substituent: een vrij elektronenpaar of alkylgroep stabiliseert die.'},
 /* ---------- snelheid ---------- */
 {id:'as12',rtti:'R',ld:'snelheid',type:'mc',q:'Welke stof reageert sneller dan benzeen bij nitreren?',opts:['fenol','nitrobenzeen','benzaldehyde','benzonitril'],a:0,uitleg:'–OH is activerend: de ring is rijker aan elektronen en reageert sneller.'},
 {id:'as13',rtti:'T1',ld:'snelheid',type:'mc',ftag:{0:'halogeen'},q:'Chloorbenzeen wordt gebromeerd. Hoe snel gaat dat, vergeleken met benzeen?',opts:['sneller','langzamer','even snel','het reageert niet'],a:1,uitleg:'Chloor deactiveert de ring, ook al stuurt het naar ortho en para.'},
 {id:'as17',rtti:'T2',ld:'snelheid',type:'mc',q:'Zet in volgorde van snel naar langzaam bij bromeren: benzeen, fenol, nitrobenzeen.',opts:['fenol > benzeen > nitrobenzeen','nitrobenzeen > benzeen > fenol','benzeen > fenol > nitrobenzeen','fenol > nitrobenzeen > benzeen'],a:0,uitleg:'–OH activeert (sneller dan benzeen), –NO₂ deactiveert sterk (langzamer).'},
 /* ---------- Friedel-Crafts ---------- */
 {id:'as14',rtti:'R',ld:'fc',type:'mc',q:'Wat gebeurt er bij een Friedel-Crafts-alkylering van benzeen met chloormethaan en AlCl₃?',opts:['Er komt een methylgroep aan de ring.','Er komt een Cl-atoom aan de ring.','De ring wordt gehydrogeneerd.','Er ontstaat een keton.'],a:0,uitleg:'AlCl₃ maakt van CH₃Cl een sterk elektrofiel (CH₃⁺ of een gepolariseerd complex). Dat vervangt een H aan de ring.'},
 {id:'as15',rtti:'T1',ld:'fc',type:'mc',q:'Waarom lukt een Friedel-Crafts-reactie niet met nitrobenzeen?',opts:['De ring is te sterk gedeactiveerd.','Nitrobenzeen lost niet op.','De nitrogroep reageert met chloormethaan.','Nitrobenzeen heeft geen H-atomen.'],a:0,uitleg:'Friedel-Crafts heeft een zwak elektrofiel. Een sterk gedeactiveerde ring (zoals met –NO₂) reageert dan niet meer.'},
 {id:'as16',rtti:'T2',ld:'fc',type:'mc',q:'Wat is een voordeel van Friedel-Crafts-acylering boven alkylering?',opts:['Het product is gedeactiveerd, dus er komt maar één groep aan; en het acyliumion herschikt niet.','Acylering heeft geen katalysator nodig.','Acylering geeft altijd een meta-product.','Acylering werkt ook bij nitrobenzeen.'],a:0,uitleg:'Bij alkylering activeert de nieuwe alkylgroep de ring (meerdere substituties) en kan het carbokation herschikken. De acylgroep deactiveert en het acyliumion herschikt niet.'},
 {id:'bij1',rtti:"T1",ld:"elektrofiel",type:"mc",q:"Wat is het elektrofiel bij een Friedel-Crafts-acylering met ethanoylchloride en AlCl₃?",opts:["het acyliumion CH₃C≡O⁺", "Cl⁻", "AlCl₄⁻", "CH₃⁺"],a:0,uitleg:"AlCl₃ haalt Cl⁻ van het zuurchloride af."},
 {id:'bij2',rtti:"T1",ld:"klasse",type:"mc",q:"Wat voor groep is –CH₃ aan een benzeenring?",opts:["activerend en ortho/para-sturend", "deactiverend en meta-sturend", "deactiverend en ortho/para-sturend", "activerend en meta-sturend"],a:0,uitleg:"Een alkylgroep geeft elektronendichtheid aan de ring."},
 {id:'bij3',rtti:"T1",ld:"plaats",type:"mc",q:"Methoxybenzeen (C₆H₅OCH₃) wordt gebromeerd. Waar komt het Br-atoom vooral?",opts:["op de ortho- en paraplaats", "op de metaplaats", "aan de CH₃-groep", "op elke plaats evenveel"],a:0,uitleg:"–OCH₃ geeft een vrij elektronenpaar aan de ring. Dat stabiliseert het tussenproduct bij ortho en para."},
 {id:'bij4',rtti:"T2",ld:"plaats",type:"mc",q:"Je wilt van benzeen 1-broom-3-nitrobenzeen maken. Wat doe je eerst?",opts:["nitreren, daarna bromeren", "bromeren, daarna nitreren", "dat maakt niet uit", "met H₂ reageren"],a:0,uitleg:"–NO₂ stuurt naar meta. Begin je met Br, dan krijg je vooral ortho en para."},
 {id:'bij5',rtti:"T1",ld:"snelheid",type:"mc",q:"Welke stof reageert het langzaamst bij bromeren?",opts:["nitrobenzeen", "methylbenzeen", "benzeen", "methoxybenzeen"],a:0,uitleg:"–NO₂ trekt sterk elektronen uit de ring. Het elektrofiel valt dan minder makkelijk aan."},
 {id:'bij6',rtti:"T2",ld:"snelheid",type:"mc",q:"Waarom stopt het nitreren van benzeen bij lage temperatuur meestal na één nitrogroep?",opts:["De ring met –NO₂ reageert veel langzamer dan benzeen.", "Er is geen plaats meer aan de ring.", "NO₂⁺ raakt altijd op.", "De ring is geen ring meer."],a:0,uitleg:"De eerste nitrogroep deactiveert de ring. Voor een tweede zijn zwaardere omstandigheden nodig."},
 {id:'bij7',rtti:"T1",ld:"fc",type:"mc",q:"Bij een Friedel-Crafts-alkylering van benzeen met 1-chloorpropaan en AlCl₃ ontstaat vooral isopropylbenzeen. Waardoor?",opts:["Het carbokation herschikt naar een secundair kation.", "Chloor komt aan de ring.", "AlCl₃ verkort de keten.", "De ring draait om."],a:0,uitleg:"Een hydride schuift op. Het secundaire kation is stabieler dan het primaire."},
 {id:'bij8',rtti:"T2",ld:"fc",type:"mc",q:"Waarom krijg je bij een Friedel-Crafts-alkylering vaak meer dan één alkylgroep aan de ring?",opts:["Het product is reactiever dan benzeen.", "AlCl₃ bindt twee keer.", "Alkylgroepen zijn deactiverend.", "Er ontstaat waterstofgas."],a:0,uitleg:"Een alkylgroep activeert de ring. Bij acylering gebeurt dit niet: de acylgroep deactiveert."}
 ]
});
})();
