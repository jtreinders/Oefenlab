/* Aromatische substitutie — hulpteksten bij de uitlegstappen (uitrol #2275, regels in LABSTIJL.md §7a).
   Sleutel = de vaste stap-ID uit WALK in index.html. `snap` = Ik snap het nog niet, `meer` = Leg me meer uit.
   De knoppen komen uit gedeeld/uitleghulp.js.
   Voorbeelden buiten de uitleg gebruiken groepen die niet in de lijst van het lab staan (NH₂, CF₃, SO₃H, tert-butyl):
   zo verklapt de hulp geen antwoord uit Oefenen. Mechanismen en resonantievormen: het beeld van het lab zelf toont ze. */
export const HULP = {
  'ar-substitutie': {
    snap: `<p>Vergelijk benzeen met een gewoon alkeen.</p>
<ul><li><b>Cyclohexeen + Br₂:</b> de bruine kleur van broom verdwijnt meteen. Br₂ addeert aan C=C.</li>
<li><b>Benzeen + Br₂:</b> er gebeurt niets. De oplossing blijft bruin.</li></ul>
<p>Het verschil is de stabiliteit van de ring. Een additie zou één van de drie dubbele bindingen wegnemen. Dan kunnen de π-elektronen niet meer de hele ring rond, en is de extra stabiliteit weg. Dat kost te veel.</p>
<p>Bij een substitutie gaat er een H af en komt er Br voor terug. De ring houdt zijn zes π-elektronen. Daarom kiest benzeen die route, ook al is er een katalysator voor nodig.</p>`,
    meer: `<p>Hoe groot is die extra stabiliteit? Dat kun je meten met de warmte die vrijkomt bij hydrogeneren.</p>
<p class="uh-som">cyclohexeen + H₂: 118 kJ per mol<br>drie losse dubbele bindingen zouden geven: 3 × 118 = 354 kJ per mol<br>benzeen + 3 H₂ geeft in het echt: 206 kJ per mol<br>verschil: 354 − 206 = 148 kJ per mol</p>
<p>Benzeen is dus ongeveer 150 kJ per mol stabieler dan een ring met drie losse C=C-bindingen.</p>
<p>Je ziet het ook aan de vorm. Alle zes C–C-bindingen zijn even lang: 139 pm. Dat ligt tussen een enkele (154 pm) en een dubbele binding (134 pm) in. Een vlakke ring is aromatisch als er 4n + 2 π-elektronen in rondgaan: 2, 6, 10 … (regel van Hückel).</p>`,
    voorkennis: [{ naar: '../additie/index.html', tekst: 'Additie aan alkenen', waarom: 'Daar zie je wat een gewone C=C-binding met Br₂ doet.' }]
  },
  'ar-sigma': {
    snap: `<p>Tel de elektronen na, dan zie je vanzelf waar de plus zit.</p>
<ol><li>De ring had zes π-elektronen, verdeeld over zes C-atomen.</li>
<li>Twee daarvan maken de nieuwe binding met E. Dat C-atoom heeft nu vier enkele bindingen en doet niet meer mee met de π-elektronen.</li>
<li>Er blijven <b>vier</b> π-elektronen over voor <b>vijf</b> C-atomen. Eén te weinig: dat is de plus.</li></ol>
<p>Die plus kan op drie plekken staan. Tel vanaf het C-atoom met E (dat is plek 1): de plus staat op plek <b>2, 4 of 6</b>. Dat zijn de twee ortho-plekken en de para-plek. Op plek 3 en 5 (meta) komt hij nooit.</p>
<p>Dit rijtje 2, 4, 6 heb je bij elke volgende stap nodig.</p>`,
    meer: `<p>De drie tekeningen zijn geen drie deeltjes die in elkaar overgaan. Er is één deeltje, en de lading is over drie C-atomen uitgesmeerd. Geen van de tekeningen klopt alleen; samen beschrijven ze het echte ion.</p>
<p>Dat verdelen helpt: een lading die over drie atomen is verspreid, is stabieler dan een lading op één atoom. Toch ligt de energie van het σ-complex veel hoger dan die van benzeen, want de aromatische stabiliteit is weg.</p>
<p>Daarom is er een <b>sterk</b> elektrofiel nodig. Br₂ alleen is niet sterk genoeg om de ring zo ver te krijgen. Br₂ met FeBr₃ wel.</p>`
  },
  'ar-terug': {
    snap: `<p>Bij een alkeen zou er nu een Br⁻ op de plus komen. Waarom gebeurt dat hier niet?</p>
<ul><li><b>Br⁻ erop:</b> je krijgt een ring met twee dubbele bindingen. Niet aromatisch. De extra stabiliteit ben je voorgoed kwijt.</li>
<li><b>H⁺ eraf:</b> de twee elektronen van de C–H-binding blijven in de ring. Samen met de vier die er nog waren zijn dat weer zes π-elektronen. De ring is weer aromatisch.</li></ul>
<p>De tweede route levert veel meer energie op en gaat dus vanzelf.</p>
<p>Kijk ook naar de katalysator. FeBr₄⁻ neemt de H⁺ op en valt uiteen in HBr en FeBr₃. FeBr₃ is aan het eind weer terug.</p>
<p class="uh-som">benzeen + Br₂ → broombenzeen + HBr</p>`,
    meer: `<p>Hoe weet je welke stap de langzame is? Met een isotoop.</p>
<p>Een C–D-binding (met deuterium, zwaar waterstof) breekt duidelijk moeilijker dan een C–H-binding. Zou het afsplitsen van H⁺ de langzame stap zijn, dan zou benzeen met zes D-atomen veel langzamer reageren dan gewoon benzeen.</p>
<p>Bij nitreren reageren ze <b>even snel</b>. Het breken van de C–H-binding zit dus niet in de langzame stap. De langzame stap is de eerste: het maken van het σ-complex.</p>
<p>Dat is belangrijk voor de rest van dit lab. Alles wat het σ-complex stabieler maakt, maakt de hele reactie sneller.</p>`
  },
  'ar-nitreren': {
    snap: `<p>Het patroon is steeds hetzelfde: eerst wordt het elektrofiel gemaakt, daarna volgen de twee stappen die je al kent.</p>
<p>Zo ontstaat het nitroniumion:</p>
<ol><li>Zwavelzuur is het sterkste zuur van de twee. Het geeft een H⁺ aan de OH-groep van salpeterzuur.</li>
<li>Die groep is nu –OH₂⁺. Dat is water dat er makkelijk af gaat.</li>
<li>Wat overblijft is O=N⁺=O: het nitroniumion.</li></ol>
<p>Het N-atoom draagt de plus en heeft twee O-atomen die aan de elektronen trekken. Dat maakt NO₂⁺ een heel sterk elektrofiel.</p>
<p>Zwavelzuur is hier dus niet het reagens dat op de ring komt. Het maakt alleen het elektrofiel, en het komt aan het eind weer terug.</p>`,
    meer: `<p><b>Waarom nitreren?</b> Een nitrogroep kun je reduceren tot een aminogroep (NH₂). Zo maak je aniline uit benzeen. Aniline is een grondstof voor kleurstoffen en medicijnen.</p>
<p><b>Waarom is sulfoneren omkeerbaar?</b> Elke stap van het mechanisme kan terug. In sterk zuur ligt het evenwicht bij het sulfonzuur. In heet, verdund zuur gaat de groep er weer af.</p>
<p>Chemici gebruiken dat als <b>tijdelijke blokkade</b>: zet een SO₃H-groep op een plek die vrij moet blijven, doe de gewenste reactie op een andere plek, en haal de SO₃H-groep er daarna weer af.</p>
<p>Zouten van sulfonzuren zitten in veel wasmiddelen.</p>`
  },
  'ar-friedel-crafts': {
    snap: `<p>De drie nadelen van alkylering, elk met de reden:</p>
<ul><li><b>Het stopt niet.</b> Een alkylgroep maakt de ring reactiever. Het product reageert dus sneller dan het benzeen waarmee je begon, en krijgt een tweede groep. Oplossing: een grote overmaat benzeen.</li>
<li><b>Het carbokation legt om.</b> Benzeen met 1-chloorbutaan geeft voor ongeveer twee derde een product waarin de ring aan het <i>tweede</i> C-atoom van de keten zit, niet aan het eerste. Het primaire kation schuift om naar een secundair.</li>
<li><b>Een arme ring doet niet mee.</b> Een sterk zuigende groep maakt de ring te arm aan elektronen om een carbokation aan te vallen.</li></ul>
<p>Bij acylering is het elektrofiel een acyliumion, R–C≡O⁺. Dat legt niet om. En de C=O-groep die op de ring komt, maakt de ring minder reactief: de reactie stopt na één keer.</p>`,
    meer: `<p><b>Een rechte keten maken.</b> Wil je propylbenzeen, dan lukt dat niet goed met 1-chloorpropaan: het kation legt om. De omweg:</p>
<ol><li>Acyleer benzeen met propanoylchloride. Je krijgt een keton met de ring aan de C=O.</li>
<li>Reduceer de C=O naast de ring tot CH₂, bijvoorbeeld met H₂ en palladium.</li></ol>
<p>Zo zit de keten er recht aan, zonder omlegging en zonder dubbele alkylering.</p>
<p><b>Nog een beperking.</b> Een ring met een NH₂-groep reageert ook niet. Het vrije elektronenpaar van N bindt aan AlCl₃. De katalysator is dan bezet en het N-atoom wordt positief, waardoor de ring juist arm wordt.</p>`,
    voorkennis: [{ naar: '../additie/index.html', tekst: 'Additie aan alkenen', waarom: 'Daar staat waarom een carbokation omlegt naar een stabielere vorm.' }]
  },
  'ar-activerend': {
    snap: `<p>Gebruik het rijtje 2, 4, 6: de plus staat op plek 2, 4 of 6, geteld vanaf het C-atoom waar E op komt.</p>
<ul><li><b>E komt ortho of para</b> ten opzichte van OH. Dan is één van die drie plekken precies het C-atoom met OH. Het O-atoom ernaast heeft een vrij elektronenpaar en maakt daarmee een extra binding met dat C-atoom. Dat is een <b>vierde</b> resonantievorm.</li>
<li><b>E komt meta.</b> Dan valt geen van de drie plekken op het C-atoom met OH. Het O-atoom kan niet helpen. Er zijn maar <b>drie</b> resonantievormen.</li></ul>
<p>Vier vormen betekent dat de lading over meer atomen is verdeeld. Dat σ-complex is stabieler en ontstaat sneller. Daarom krijg je ortho en para.</p>
<p>Controleer het in het beeld: tel de resonantievormen bij ortho, meta en para.</p>`,
    meer: `<p>Hoe sterk is het effect? Fenol nitreert ongeveer duizend keer zo snel als benzeen. Met broom heeft fenol niet eens een katalysator nodig, en het stopt pas als beide ortho-plekken en de para-plek bezet zijn.</p>
<p>Eigenlijk werken er twee dingen tegen elkaar in:</p>
<ul><li>O is elektronegatief en trekt via de σ-binding elektronen <b>uit</b> de ring.</li>
<li>O geeft via zijn vrije elektronenpaar elektronen <b>aan</b> de ring (resonantie).</li></ul>
<p>Bij O en N wint het tweede ruim. Een NH₂-groep werkt op dezelfde manier en activeert nog sterker, omdat N minder hard aan zijn elektronen trekt dan O.</p>`,
    voorkennis: [{ stap: 'ar-sigma', tekst: 'Het σ-complex', waarom: 'Daar staat waarom de plus alleen op plek 2, 4 en 6 kan staan.' }]
  },
  'ar-alkyl': {
    snap: `<p>Het is dezelfde redenering als bij OH, met een ander hulpmiddel.</p>
<ul><li><b>E komt ortho of para.</b> In één resonantievorm staat de plus op het C-atoom met CH₃. Dat C-atoom heeft drie C-atomen als buur: het is een tertiair carbokation. Die vorm is extra stabiel.</li>
<li><b>E komt meta.</b> De plus staat alleen op C-atomen met een H. Dat zijn secundaire carbokationen. Geen extra hulp.</li></ul>
<p>Dan de getallen. Er zijn <b>twee</b> ortho-plekken en maar <b>één</b> para-plek.</p>
<p class="uh-som">ortho: 63% : 2 = ongeveer 32% per plek<br>para: 34% op één plek</p>
<p>Per plek zijn ortho en para dus ongeveer even aantrekkelijk. Meta, met 3% over twee plekken, doet bijna niet mee.</p>`,
    meer: `<p><b>Hoe sterk?</b> Een alkylgroep activeert maar zwak. Tolueen nitreert ongeveer 25 keer zo snel als benzeen. Bij fenol is dat ongeveer duizend keer.</p>
<p><b>Ruimte telt ook.</b> De ortho-plekken zitten vlak naast de groep. Is de groep groot, dan past het elektrofiel daar slecht. Bij een ring met een tert-butylgroep, C(CH₃)₃, komt bij nitreren nog maar ongeveer 16% op ortho en ongeveer 75% op para.</p>
<p>De elektronen bepalen dus <i>dat</i> het ortho of para wordt. De grootte van de groep en van het elektrofiel bepaalt de verdeling daartussen. Wil je vooral het para-product, kies dan een grote groep of een groot elektrofiel.</p>`,
    voorkennis: [{ naar: '../additie/index.html', tekst: 'Additie aan alkenen', waarom: 'Bij de stap Carbokation en Markovnikov staat waarom tertiair stabieler is dan secundair.' }]
  },
  'ar-meta': {
    snap: `<p>Gebruik weer het rijtje 2, 4, 6, geteld vanaf het C-atoom waar E op komt.</p>
<ul><li><b>E komt ortho of para.</b> Eén van de drie plekken is het ring-C-atoom waar de groep aan vastzit. Het atoom van de groep dat daar direct aan zit, is zelf al positief: de N in NO₂ draagt een plus, de C in C=O en in C≡N een δ+. Twee plussen pal naast elkaar: dat is heel ongunstig.</li>
<li><b>E komt meta.</b> Geen van de drie plekken is het C-atoom met de groep. Die slechte resonantievorm bestaat niet.</li></ul>
<p>Meta wordt dus niet geholpen. Ortho en para worden <b>gehinderd</b>. Meta is de minst slechte keuze.</p>
<p>De groep trekt bovendien elektronen uit de hele ring. Elk σ-complex wordt daardoor minder stabiel, ook dat van meta. Vandaar: langzamer dan benzeen.</p>`,
    meer: `<p><b>Hoeveel langzamer?</b> Nitrobenzeen nitreert meer dan tien miljoen keer zo langzaam als benzeen. In de praktijk heb je hogere temperaturen en sterker zuur nodig.</p>
<p><b>De volgorde in een synthese.</b> Omdat de groep die er al zit de plek bepaalt, maakt het uit wat je eerst doet. Neem een ring die een jood-atoom (I) en een SO₃H-groep moet krijgen. SO₃H stuurt naar meta, I naar ortho en para.</p>
<ul><li>Eerst sulfoneren, dan joderen: I komt meta ten opzichte van SO₃H.</li>
<li>Eerst joderen, dan sulfoneren: SO₃H komt ortho en para ten opzichte van I.</li></ul>
<p>Dezelfde twee reacties, een ander product. Bij het plannen van een synthese begin je daarom bij het eindproduct en denk je terug.</p>`,
    voorkennis: [{ stap: 'ar-activerend', tekst: 'Activerende groepen: ortho en para', waarom: 'Daar zie je dezelfde telling, maar dan met een groep die de plus juist opvangt.' }]
  },
  'ar-halogenen': {
    snap: `<p>Het lijkt tegenstrijdig, maar het zijn twee verschillende vragen met elk een eigen antwoord.</p>
<ul><li><b>Hoe snel?</b> Dat hangt af van hoeveel elektronen de ring als geheel heeft. Het halogeen trekt elektronen weg: langzamer dan benzeen.</li>
<li><b>Waar?</b> Dat hangt af van welk σ-complex het stabielst is. Het vrije elektronenpaar van het halogeen helpt alleen bij ortho en para.</li></ul>
<p>Het halogeen maakt dus álle plekken slechter dan bij benzeen. Maar ortho en para maakt het een stuk minder slecht dan meta, dankzij de extra resonantievorm.</p>
<p>De snelheid vergelijk je met benzeen. De plek vergelijk je binnen dezelfde ring.</p>`,
    meer: `<p>Waarom wint bij O en N het geven, en bij een halogeen het trekken?</p>
<ul><li><b>Chloor en broom</b> hebben hun vrije elektronenparen in een 3p- of 4p-orbitaal. Die is veel groter dan de 2p-orbitaal van koolstof. De overlap is slecht, dus het geven werkt maar zwak.</li>
<li><b>Fluor</b> heeft een 2p-orbitaal die goed past, maar is het meest elektronegatieve element. Geven en trekken houden elkaar daar bijna in evenwicht: een ring met fluor nitreert maar een paar keer langzamer dan benzeen.</li></ul>
<p>Chloorbenzeen nitreert ongeveer dertig keer zo langzaam als benzeen. Dat is een klein effect naast nitrobenzeen, maar genoeg om de groep deactiverend te noemen.</p>`,
    voorkennis: [{ stap: 'ar-activerend', tekst: 'Activerende groepen: ortho en para', waarom: 'Het vrije elektronenpaar helpt hier op dezelfde manier als bij OH.' }]
  },
  'ar-overzicht': {
    snap: `<p>Kijk alleen naar het <b>atoom dat direct aan de ring zit</b> en stel twee vragen.</p>
<ol><li><b>Heeft dat atoom een vrij elektronenpaar?</b> Dan stuurt de groep naar ortho en para. Is het een halogeen, dan is de ring langzamer; anders sneller.</li>
<li><b>Geen vrij elektronenpaar?</b> Kijk dan of het atoom positief of δ+ is, doordat er elektronegatieve atomen aan trekken. Zo ja: meta en langzamer. Is het een gewone alkylgroep: ortho, para en sneller.</li></ol>
<p>Probeer het op drie groepen die niet in het lab zitten:</p>
<ul><li><b>NH₂:</b> N heeft een vrij elektronenpaar. Ortho/para, sneller.</li>
<li><b>CF₃:</b> het C-atoom heeft geen vrij paar en drie F-atomen trekken eraan. Meta, langzamer.</li>
<li><b>N(CH₃)₃⁺:</b> dit N-atoom heeft vier bindingen, geen vrij paar meer, en een plus. Meta, langzamer.</li></ul>`,
    meer: `<p>Wat als er al <b>twee</b> groepen op de ring zitten?</p>
<ul><li><b>Ze wijzen dezelfde plek aan.</b> Dan is er geen probleem. Een ring met CH₃ en, daar para tegenover, NO₂: CH₃ stuurt naar de plek naast zichzelf, en dat is meta ten opzichte van NO₂.</li>
<li><b>Ze wijzen verschillende plekken aan.</b> Dan wint de sterkste activerende groep. Bij een ring met OH en, daar para tegenover, CH₃ komt broom naast de OH-groep.</li>
<li><b>Tussen twee groepen in</b> komt bijna nooit iets, als die groepen meta ten opzichte van elkaar staan. Daar is te weinig ruimte.</li></ul>
<p>De volgorde van sterkte: groepen met een vrij paar op N of O, dan alkylgroepen, dan halogenen, en als laatste de meta-sturende groepen.</p>`
  },
  vervolg: [
    { naar: '../additie/index.html', tekst: 'Additie aan alkenen', waarom: 'Dezelfde elektrofielen, maar daar blijft het product niet aromatisch en komt er wél iets bij.' },
    { naar: '../spectroscopie/index.html', tekst: 'Spectroscopie', waarom: 'Met NMR en IR controleer je welk product je hebt gemaakt: ortho, meta of para.' },
    { naar: '../reactiemechanismen/index.html', tekst: 'Substitutie en eliminatie', waarom: 'Substitutie aan een verzadigd C-atoom loopt heel anders: S<sub>N</sub>1 en S<sub>N</sub>2.' }
  ]
};
