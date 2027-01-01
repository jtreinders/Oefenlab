/* Vragenbank: Reactiemechanismen (scheikunde, vwo bovenbouw)
   Eigen vragen bij het lab Reactiemechanismen: radicaalreactie, ionaire
   additie, 1,4-additie, nucleofiele substitutie en snelheidsbepalende stap.
   Velden: zie banken/LEESMIJ.txt. Geen tekst uit een methode. */
(function(){
const L=['../scheikunde/reactiemechanismen/','Oefen dit bij Reactiemechanismen'];

TOETSLAB.add({
 foutsoorten:{
  pijl:{t:'Je tekent de elektronenpijl de verkeerde kant op',tip:'De pijl begint bij de elektronen (vrij paar of binding) en wijst naar waar ze heen gaan.'},
  stap1:{t:'Je vergeet dat stap 1 altijd met het halogeen begint',tip:'Een ander nucleofiel kan pas in stap 2 meedoen.'},
 },
 id:'reactiemechanismen-vwo', vak:'scheikunde', titel:'Reactiemechanismen (vwo)', jaren:[5,6], niveaus:['vwo'],
 omschrijving:'Radicaalreacties, ionaire additie, 1,4-additie, nucleofiele substitutie en de snelheidsbepalende stap.',
 leerdoelen:[
  {id:'radicaal',t:'Je kunt bij een radicaalreactie initiatie, propagatie en terminatie herkennen en aanvullen.',lab:L},
  {id:'pijlen',t:'Je kunt elektronenpijlen lezen en nucleofiel en elektrofiel aanwijzen.',lab:L},
  {id:'additie',t:'Je kunt het mechanisme van een ionaire additie beschrijven, ook bij een 1,4-additie.',lab:L},
  {id:'substitutie',t:'Je kunt een nucleofiele substitutie beschrijven en de snelheidsbepalende stap gebruiken.',lab:L},
 ],
 vragen:[
 {id:'rm01',rtti:'R',ld:'radicaal',type:'mc',q:'In welke fase hoort de stap CH₃· + Cl₂ → CH₃Cl + Cl·?',opts:['propagatie','initiatie','terminatie','geen van deze'],a:0,uitleg:'Er gaat een radicaal in en er komt een radicaal uit.'},
 {id:'rm02',rtti:'R',ld:'radicaal',type:'mc',q:'Wat is een radicaal?',opts:['een deeltje met een ongepaard elektron','een positief geladen ion','een molecuul met een dubbele binding','een deeltje met een vrij elektronenpaar'],a:0,uitleg:'Een radicaal ontstaat bij homolytische splitsing.'},
 {id:'rm03',rtti:'T2',ld:'radicaal',type:'mc',q:'Bij het chloreren van ethaan ontstaat ook een beetje butaan. Welke stap verklaart dat?',opts:['C₂H₅· + C₂H₅· → C₄H₁₀','C₂H₆ + C₂H₆ → C₄H₁₀ + H₂','C₂H₅Cl + C₂H₅· → C₄H₁₀ + Cl·','Cl· + C₂H₆ → C₂H₅Cl + H·'],a:0,uitleg:'Terminatie: twee ethylradicalen vormen samen butaan.'},
 {id:'rm04',rtti:'R',ld:'pijlen',type:'mc',q:'Waar begint een elektronenpijl in een reactiemechanisme?',opts:['bij een vrij elektronenpaar of een binding','bij het positieve atoom','bij het product','bij het atoom dat elektronen krijgt'],a:0,ftag:{1:'pijl',3:'pijl'},uitleg:'De pijl laat zien waar elektronen vandaan komen en waar ze heen gaan.'},
 {id:'rm05',rtti:'T1',ld:'pijlen',type:'mc',q:'Wat is in de reactie OH⁻ + CH₃Cl → CH₃OH + Cl⁻ het nucleofiel?',opts:['OH⁻','CH₃Cl','het C-atoom van CH₃Cl','Cl⁻'],a:0,uitleg:'OH⁻ heeft vrije elektronenparen en valt het δ+ C-atoom aan.'},
 {id:'rm06',rtti:'T1',ld:'pijlen',type:'mc',q:'Bij welke splitsing ontstaan ionen?',opts:['heterolytische splitsing','homolytische splitsing','bij allebei','bij geen van beide'],a:0,uitleg:'Bij heterolytische splitsing krijgt één atoom het hele elektronenpaar.'},
 {id:'rm07',rtti:'T1',ld:'additie',type:'mc',q:'Welk tussenproduct ontstaat bij de additie van HBr aan propeen, als het H-atoom aan het eindstandige C-atoom komt?',opts:['CH₃–⁺CH–CH₃','CH₃–CH₂–CH₂⁺','CH₃–CHBr–CH₃','CH₂Br–CH₂–CH₃'],a:0,uitleg:'De positieve lading komt op het middelste C-atoom.'},
 {id:'rm08',rtti:'T2',ld:'additie',type:'mc',q:'Etheen reageert met broom in een oplossing met veel natriumchloride. Welke stof ontstaat níet?',opts:['ClCH₂–CH₂Cl','BrCH₂–CH₂Br','BrCH₂–CH₂Cl','geen: ze ontstaan alle drie'],a:0,ftag:{3:'stap1'},uitleg:'Stap 1 begint altijd met Br₂; alleen in stap 2 kan Cl⁻ meedoen.'},
 {id:'rm09',rtti:'I',ld:'additie',type:'mc',q:'Waarom ontstaat bij de additie van Br₂ aan buta-1,3-dieen ook 1,4-dibroombut-2-een?',opts:['De positieve lading kan verschuiven van C2 naar C4','Br₂ valt C1 en C4 tegelijk aan','De dubbele bindingen verdwijnen allebei','Er ontstaat eerst een radicaal'],a:0,uitleg:'Het elektronenpaar van C3=C4 schuift op; Br⁻ kan dan C4 aanvallen.'},
 {id:'rm10',rtti:'T1',ld:'substitutie',type:'mc',q:'Wat is de snelheidsbepalende stap van een reactiemechanisme?',opts:['de langzaamste stap','de snelste stap','de eerste stap','de laatste stap'],a:0,uitleg:'De langzaamste stap bepaalt hoe snel de hele reactie gaat.'},
 {id:'rm11',rtti:'T2',ld:'substitutie',type:'mc',q:'(CH₃)₃CBr reageert met OH⁻ via een carbokation. De eerste stap is langzaam. Wat gebeurt er met de snelheid als [OH⁻] verdubbelt?',opts:['die blijft gelijk','die verdubbelt','die halveert','die wordt vier keer zo groot'],a:0,uitleg:'OH⁻ doet pas mee in de snelle tweede stap.'},
 {id:'rm12',rtti:'T2',ld:'substitutie',type:'mc',q:'Waarom is het C-atoom in CH₃Cl gevoelig voor een aanval door een nucleofiel?',opts:['Chloor trekt aan het bindende elektronenpaar, zodat C δ+ is','Het C-atoom heeft een vrij elektronenpaar','Het C-atoom is negatief geladen','Er zit een dubbele binding in het molecuul'],a:0,uitleg:'Cl is elektronegatiever dan C; het C-atoom is δ+ en dus een elektrofiel.'},
 {id:'bij1',rtti:"T1",ld:"radicaal",type:"mc",q:"Welke stap is een initiatie?",opts:["Cl₂ → 2 Cl·", "Cl· + CH₄ → HCl + CH₃·", "CH₃· + Cl· → CH₃Cl", "CH₃· + Cl₂ → CH₃Cl + Cl·"],a:0,uitleg:"Er zijn nog geen radicalen vóór de pijl. Uv-licht splitst het chloormolecuul."},
 {id:'bij2',rtti:"T2",ld:"radicaal",type:"mc",q:"Waarom kan één foton leiden tot duizenden moleculen CH₃Cl?",opts:["In elke propagatiestap ontstaat weer een nieuw radicaal.", "Een foton splitst duizenden moleculen Cl₂.", "CH₃Cl is een katalysator.", "Het foton wordt steeds weer uitgezonden."],a:0,uitleg:"De kettingreactie stopt pas als twee radicalen elkaar treffen."},
 {id:'bij3',rtti:"T1",ld:"pijlen",type:"mc",q:"Wat geeft een gebogen pijl met een hele punt aan?",opts:["de verplaatsing van een elektronenpaar", "de verplaatsing van één elektron", "de verplaatsing van een atoomkern", "de richting waarin het molecuul beweegt"],a:0,uitleg:"Een pijl met een halve punt (vishaak) gebruik je voor één elektron."},
 {id:'bij4',rtti:"T2",ld:"pijlen",type:"mc",q:"NH₃ reageert met H⁺. Waar begint de elektronenpijl en waar eindigt hij?",opts:["bij het vrije elektronenpaar van N, naar H⁺", "bij H⁺, naar N", "bij een N–H-binding, naar H⁺", "bij H⁺, naar een N–H-binding"],a:0,uitleg:"H⁺ heeft geen elektronen. De elektronen komen van het N-atoom."},
 {id:'bij5',rtti:"T1",ld:"additie",type:"mc",q:"Welk deeltje valt bij de additie van HBr als eerste aan op de dubbele binding?",opts:["H⁺ (het elektrofiel)", "Br⁻ (het nucleofiel)", "Br·", "H₂"],a:0,uitleg:"De dubbele binding is rijk aan elektronen. Daarna reageert Br⁻ met het carbokation."},
 {id:'bij6',rtti:"T2",ld:"additie",type:"mc",q:"Waarom ontstaat bij de additie van HBr aan propeen vooral 2-broompropaan?",opts:["Het secundaire carbokation is stabieler dan het primaire.", "Het broomatoom past niet aan het eind.", "Het primaire carbokation is stabieler.", "Propeen heeft maar één reactief C-atoom."],a:0,uitleg:"Het stabielste tussenproduct ontstaat het snelst."},
 {id:'bij7',rtti:"T1",ld:"substitutie",type:"mc",q:"Bij een SN2-reactie vindt alles in één stap plaats. Van welke concentraties hangt de snelheid af?",opts:["van het nucleofiel en van de halogeenverbinding", "alleen van het nucleofiel", "alleen van de halogeenverbinding", "van geen van beide"],a:0,uitleg:"Beide deeltjes botsen in de snelheidsbepalende stap."},
 {id:'bij8',rtti:"T2",ld:"substitutie",type:"mc",q:"CH₃Br reageert via SN2 en (CH₃)₃CBr via SN1. Waarom lukt SN2 slecht bij (CH₃)₃CBr?",opts:["De drie CH₃-groepen zitten het nucleofiel in de weg.", "Er zit geen polaire binding in.", "Br⁻ kan niet vertrekken.", "Het molecuul heeft te weinig elektronen."],a:0,uitleg:"Dit heet sterische hindering. Het tertiaire carbokation is bovendien stabiel genoeg voor SN1."}
 ]
});
})();
