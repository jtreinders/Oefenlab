/* Presentatie Relativiteit (natuurkunde, vwo). Leerdoelen en vragen komen uit de vragenbank, de bewegende beelden uit het lab.
   Hier staat alleen de korte tekst voor op het bord. Uitleg over de opbouw: LEESMIJ.txt, onder "Uit het lab en de vragenbank". */
(function () {
var b = function (stap, alt, hulp) { return { lab: '../natuurkunde/relativiteit/index.html', stap: stap, alt: alt, hulp: hulp }; };
PRESENTATIELAB.add({
  id: 'relativiteit', vak: 'natuurkunde', titel: 'Relativiteit', jaren: [6], bank: 'relativiteit', toets: 'relativiteit',
  lab: ['../natuurkunde/relativiteit/index.html?tab=oefen', 'Oefen bij Relativiteit'],
  omschrijving: 'Het relativiteitsbeginsel, de lichtsnelheid, tijdrek en lengtekrimp, het ruimtetijddiagram en energie bij hoge snelheid. Met de bewegende beelden uit het lab.',
  niveaus: [['vwo', 'vwo', 'vwo']],
  leerdoelen: [{ id: 'klassiek' }, { id: 'licht' }, { id: 'gamma' }, { id: 'tijdrek' }, { id: 'ruimtetijd' }, { id: 'energie' }],
  dias: [
    { ld: 'klassiek', titel: 'Snelheid ten opzichte van wat?', stap: true, punten: ['In een vliegtuig valt je drinken recht omlaag.', 'Van een <b>constante</b> snelheid merk je niets.', 'Er bestaat geen absolute snelheid.'],
      beeld: b('kl-geen-absolute-snelheid', 'In een vliegtuig valt het drinken recht naar beneden in het glas.', 'rl-vliegtuig') },
    { ld: 'klassiek', titel: 'Het relativiteitsbeginsel', stap: true, punten: ['In de trein: de bal valt <b>recht</b>.', 'Vanaf het perron: de bal beschrijft een <b>boog</b>.', 'Allebei waar: de natuurwetten zijn voor beiden gelijk.'],
      beeld: b('kl-relativiteitsbeginsel', 'Een bal valt in een rijdende trein. Binnen zie je een rechte lijn, vanaf het perron een boog.', 'rl-boog') },
    { ld: 'klassiek', titel: 'De galileitransformatie', stap: true, punten: ['Van de ene waarnemer naar de andere:', '<b>x′ = x − u · t</b> en <b>t′ = t</b>', 'Snelheden mag je dus optellen en aftrekken.', 'De tijd is voor iedereen gelijk.'],
      beeld: b('kl-galileitransformatie', 'Een agent ziet twee auto’s rijden. De plaats van de ene auto wordt gemeten vanaf de agent en vanaf de andere auto.') },
    { ld: 'klassiek', bankvraag: 'bij12' },

    { ld: 'licht', titel: 'Licht doet niet mee', stap: true, punten: ['Een schip vliegt met 0,5·c en zendt een flits naar voren.', 'Op aarde meet je niet 1,5·c, maar <b>c</b>.', 'Iedereen meet <b>dezelfde</b> lichtsnelheid.'],
      beeld: b('c-licht', 'Een ruimteschip vliegt met de helft van de lichtsnelheid en zendt een flits uit.', 'rl-schip') },
    { ld: 'licht', titel: 'Michelson en Morley', stap: true, punten: ['Zij zochten de <b>ether</b>, de stof waar licht door zou gaan.', 'Draai de opstelling en het patroon schuift op, dachten ze.', 'Er schoof <b>niets</b>.'],
      beeld: b('c-michelson-morley', 'Een lichtstraal wordt gesplitst, gaat naar twee spiegels en komt weer samen.') },
    { ld: 'licht', titel: 'Twee postulaten', stap: true, punten: ['1. De natuurwetten zijn voor iedereen met een constante snelheid gelijk.', '2. De lichtsnelheid is voor iedereen gelijk.', 'Al het andere volgt hieruit.'],
      beeld: b('c-twee-postulaten', 'Twee uitgangspunten: de natuurwetten en de lichtsnelheid zijn voor iedereen gelijk.', 'rl-postulaten') },
    { ld: 'licht', bankvraag: 'bij4' },

    { ld: 'gamma', titel: 'De lichtklok', stap: true, punten: ['Een tik: licht heen en weer tussen twee spiegels.', 'Beweegt de klok? Dan gaat het licht <b>schuin</b>.', 'Langere weg, zelfde snelheid: de tik duurt <b>langer</b>.'],
      beeld: b('tr-lichtklok', 'Een lichtklok die stilstaat en een die beweegt. In de bewegende klok legt het licht een schuine, langere weg af.') },
    { ld: 'gamma', titel: 'De gammafactor', stap: true, punten: ['Met Pythagoras vind je:', '<b>γ = 1 / √(1 − v²/c²)</b>', 'γ is altijd <b>1 of meer</b>.', 'Pas dicht bij c wordt γ groot.'],
      beeld: b('tr-gammafactor', 'In de bewegende lichtklok vormen de afstanden een rechthoekige driehoek.', 'lichtklok-driehoek') },
    { ld: 'gamma', titel: 'Hoe groot is γ?', stap: true, tabel: { kop: ['Snelheid', 'γ'], rijen: [['auto (30 m/s)', '1,000 000 000 000 005'], ['0,60·c', '1,25'], ['0,80·c', '1,67'], ['0,99·c', '7,1']] } },
    { ld: 'gamma', bankvraag: 'bij6' },

    { ld: 'tijdrek', titel: 'Alle klokken lopen mee', stap: true, punten: ['<b>Δt′ = γ · Δt</b>', 'Δt is de <b>eigentijd</b>: de klok beweegt met je mee.', 'Het geldt voor elke klok, ook voor je hartslag.'],
      beeld: b('tr-alle-klokken', 'In een trein staan een lichtklok en een gewoon horloge. Ze lopen even snel.', 'rl-klokken') },
    { ld: 'tijdrek', titel: 'Lengtekrimp', stap: true, punten: ['Wat beweegt, is <b>korter</b>: <b>L′ = L / γ</b>.', 'Alleen in de <b>bewegingsrichting</b>.', 'L is de lengte in rust.'],
      beeld: b('tr-lengtekrimp', 'Voor ons is de atmosfeer 10 kilometer dik. Voor het bewegende muon is hij veel dunner.', 'rl-krimp') },
    { ld: 'tijdrek', titel: 'Het bewijs: muonen', stap: true, punten: ['Muonen ontstaan hoog in de lucht en leven heel kort.', 'Toch halen er veel de grond.', 'Voor ons: ze leven γ keer zo <b>lang</b>.', 'Voor het muon: de lucht is γ keer zo <b>dun</b>.'],
      beeld: b('tr-muonen', 'Muonen ontstaan op 10 kilometer hoogte. Door tijdrek halen ze de grond.', 'rl-muonen') },
    { ld: 'tijdrek', titel: 'Zo reken je', stap: true, tekst: 'Een ruimteschip vliegt met 0,60·c naar een planeet op 6,0 lichtjaar. Hoe lang duurt de reis?', som: [['aarde: t = 6,0 / 0,60 = 10 jaar', '', 'Afstand gedeeld door snelheid.'], ['γ = 1 / √(1 − 0,60²) = 1,25', '', ''], ['schip: t = 10 / 1,25 = 8,0 jaar', '', 'De klok in het schip meet de eigentijd.']] },
    { ld: 'tijdrek', bankvraag: 'bij14' },

    { ld: 'ruimtetijd', titel: 'Plaats en tijd in één diagram', stap: true, punten: ['Plaats in <b>lichtseconden</b>, tijd in <b>seconden</b>.', 'Stilstaan is een lijn recht omhoog.', 'Licht gaat onder <b>45°</b>.'],
      beeld: b('rt-diagram', 'Een ruimtetijddiagram met de tijd omhoog. Stilstaan is een verticale lijn, licht een lijn onder 45 graden.', 'rl-diagram') },
    { ld: 'ruimtetijd', titel: 'Beide assen kantelen', stap: true, punten: ['De t′-as is de baan van B zelf.', 'Ook de <b>x′-as</b> kantelt, over dezelfde hoek.', 'Zo blijft de lichtlijn voor beiden in het midden.', 'Lees af <b>evenwijdig</b> aan de assen.'],
      beeld: b('rt-assen-einstein', 'Een ruimtetijddiagram met twee assenstelsels. De assen van B kantelen naar de lichtlijn toe.') },
    { ld: 'ruimtetijd', titel: 'Tegelijk is relatief', stap: true, punten: ['Midden in een wagon gaat een lamp aan.', 'In de trein: voor en achter <b>tegelijk</b> licht.', 'Vanaf het perron: eerst de <b>achterkant</b>.'],
      beeld: b('rt-gelijktijdigheid', 'Een lamp midden in een wagon gaat aan, gezien vanuit de trein en gezien vanaf het perron.', 'gelijktijdig-wagon') },
    { ld: 'ruimtetijd', titel: 'De lorentztransformatie', stap: true, punten: ['Met x in lichtseconden en <b>β = v/c</b>:', '<b>x′ = γ · (x − β · t)</b>', '<b>t′ = γ · (t − β · x)</b>', 'Bij lage snelheid staat hier weer galilei.'],
      beeld: b('rt-lorentz', 'Een ruimtetijddiagram met een gebeurtenis en de coördinaten volgens twee waarnemers.') },
    { ld: 'ruimtetijd', bankvraag: 'bij10' },

    { ld: 'energie', titel: 'Steeds moeilijker sneller', stap: true, punten: ['Een constante kracht duwt steeds door.', 'De snelheid neemt steeds <b>minder</b> toe.', 'De waargenomen massa groeit: <b>m′ = γ · m</b>.'],
      beeld: b('mm-massa-groeit', 'Een grafiek van de snelheid bij een constante kracht. De lijn buigt af en blijft onder de lichtsnelheid.') },
    { ld: 'energie', titel: 'Energie bij hoge snelheid', stap: true, punten: ['Rustenergie: <b>m · c²</b>', 'Totale energie: <b>E = γ · m · c²</b>', 'Kinetische energie: <b>(γ − 1) · m · c²</b>'],
      beeld: b('mm-energie', 'De totale energie is de rustenergie plus de kinetische energie.', 'rl-energie') },
    { ld: 'energie', titel: 'Alleen licht haalt c', stap: true, punten: ['Massa versnellen tot c kost <b>oneindig</b> veel energie.', 'Elke negen erbij (0,99·c, 0,999·c) maakt γ ruim 3 × zo groot.', 'Fotonen hebben geen rustmassa: die gaan <b>wel</b> met c.'],
      beeld: b('mm-fotonen', 'Elke negen erbij maakt gamma ruim drie keer zo groot. De lichtsnelheid haal je niet.', 'rl-negens') },
    { ld: 'energie', titel: 'Is magnetisme relatief?', stap: true, punten: ['Wij zien een stroom en een lorentzkracht.', 'Mee met het elektron is v = 0: geen lorentzkracht.', 'Maar dan lijkt de draad <b>positief</b>, door lengtekrimp.'],
      beeld: b('mm-vanuit-elektron', 'Meebewegend met het elektron staan de positieve ionen in de draad dichter op elkaar.', 'rl-meebewegen') },
    { ld: 'energie', bankvraag: 'bij15' },
  ]
});
})();
