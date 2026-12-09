// Grammaticalab — uitleg per niveau (1F, 2F, 3F): twee eigen voorbeelden met ontleding en een controlevraag per onderwerp.
// Eigen tekst, geen boekcitaten. [[...]] markeert het woord of de woordgroep waar het om gaat.
// Afkomstig uit de brongeïnformeerde uitleg van PR #420; handmatig onderhouden bron (niet gegenereerd).
// De niveaus 1F, 2F en 3F beschrijven de opbouw van de uitleg; het zijn geen leerjaren.
export const NIVEAU_BESCHRIJVING = { '1F': 'Herkennen met een korte zin', '2F': 'Toepassen bij een andere volgorde of vorm', '3F': 'Beredeneren met deelzinnen en uitzonderingen' };
export const UITLEG_NIVEAUS = {
 "zn": {
  "fouten": "Het lidwoord en het bijvoeglijk naamwoord horen bij de woordgroep, maar zijn zelf geen zelfstandig naamwoord.",
  "let_op": "Niet elk zelfstandig naamwoord heeft een meervoud of lidwoord: denk aan melk en Amsterdam. Een werkwoord kan zelfstandig gebruikt worden: het zwemmen.",
  "niveaus": {
   "1F": {
    "voorbeelden": [
     "De [[hond]] zoekt een [[bal]].",
     "Een [[schip]] verlaat de [[haven]]."
    ],
    "reden": "Hond, bal, schip en haven zijn soortnamen: ze noemen een dier, ding of plaats. Lidwoorden horen niet bij de selectie.",
    "vraag": "Welk woord is een zelfstandig naamwoord in: Het water stroomt?",
    "opties": [
     "water",
     "Het",
     "stroomt"
    ],
    "goed": 0,
    "feedback": [
     "Water noemt een stof. Het is het lidwoord en stroomt het werkwoord.",
     "Water noemt een stof. Het is het lidwoord en stroomt het werkwoord.",
     "Water noemt een stof. Het is het lidwoord en stroomt het werkwoord."
    ]
   },
   "2F": {
    "voorbeelden": [
     "[[Lotte]] voelt [[opluchting]].",
     "Het [[zwemmen]] kost [[energie]]."
    ],
    "reden": "Lotte is een eigennaam (zelfstandig naamwoord), opluchting een soortnaam. Ook woorden voor gevoelens of begrippen zijn zelfstandige naamwoorden. Zwemmen is hier zelfstandig gebruikt.",
    "vraag": "Welke selectie past bij zelfstandige naamwoorden in: Lotte voelt opluchting.",
    "opties": [
     "Er zijn geen passende woorden.",
     "Lotte · opluchting",
     "Lotte voelt opluchting"
    ],
    "goed": 1,
    "feedback": [
     "Er zijn hier wel passende woorden. Lotte is een eigennaam (zelfstandig naamwoord), opluchting een soortnaam. Ook woorden voor gevoelens of begrippen zijn zelfstandige naamwoorden. Zwemmen is hier zelfstandig gebruikt.",
     "Lotte is een eigennaam (zelfstandig naamwoord), opluchting een soortnaam. Ook woorden voor gevoelens of begrippen zijn zelfstandige naamwoorden. Zwemmen is hier zelfstandig gebruikt.",
     "Je koos de hele zin. Neem alleen de gevraagde woorden of woordgroepen mee. Lotte is een eigennaam (zelfstandig naamwoord), opluchting een soortnaam. Ook woorden voor gevoelens of begrippen zijn zelfstandige naamwoorden. Zwemmen is hier zelfstandig gebruikt."
    ]
   },
   "3F": {
    "voorbeelden": [
     "Omdat de [[brug]] dicht is, kiest de [[chauffeur]] een andere [[route]].",
     "Het [[lezen]] van de [[brief]] gaf [[Noor]] [[hoop]]."
    ],
    "reden": "Benoem de woorden in de hele zin. Een infinitief kan zelfstandig gebruikt worden. Noor is een eigennaam, de andere gemarkeerde woorden zijn soortnamen; in het tweede voorbeeld is hoop ook een zelfstandig naamwoord. Hoofdletters zeggen niet alles: Nederlandse is een bijvoeglijk naamwoord.",
    "vraag": "Waarom is lezen in het tweede voorbeeld een zelfstandig naamwoord?",
    "opties": [
     "Elke infinitief is altijd een zelfstandig naamwoord.",
     "Na het staat altijd een bijvoeglijk naamwoord.",
     "Het woord noemt hier de activiteit en wordt zelfstandig gebruikt."
    ],
    "goed": 2,
    "feedback": [
     "Deze algemene regel klopt hier niet. Het woord noemt hier de activiteit en wordt zelfstandig gebruikt.",
     "Deze aanpak leidt tot een verkeerde ontleding. Het woord noemt hier de activiteit en wordt zelfstandig gebruikt.",
     "Het woord noemt hier de activiteit en wordt zelfstandig gebruikt. Benoem de woorden in de hele zin. Een infinitief kan zelfstandig gebruikt worden. Noor is een eigennaam, de andere gemarkeerde woorden zijn soortnamen; in het tweede voorbeeld is hoop ook een zelfstandig naamwoord. Hoofdletters zeggen niet alles: Nederlandse is een bijvoeglijk naamwoord."
    ]
   }
  }
 },
 "lw": {
  "fouten": "Mijn is een bezittelijk voornaamwoord, geen lidwoord. Selecteer niet de hele naamwoordgroep.",
  "let_op": "Het is niet altijd een lidwoord: in “Het regent” is het een voornaamwoord. Eén kan een telwoord zijn. De functie in de zin bepaalt de woordsoort.",
  "niveaus": {
   "1F": {
    "voorbeelden": [
     "[[De]] boot ligt bij [[een]] steiger.",
     "[[Het]] kind tekent [[een]] huis."
    ],
    "reden": "De, het en een horen hier bij zelfstandige naamwoorden.",
    "vraag": "Welk woord is een lidwoord in: Zij vindt een munt?",
    "opties": [
     "munt",
     "een",
     "Zij"
    ],
    "goed": 1,
    "feedback": [
     "Een hoort hier bij het zelfstandig naamwoord munt.",
     "Een hoort hier bij het zelfstandig naamwoord munt.",
     "Een hoort hier bij het zelfstandig naamwoord munt."
    ]
   },
   "2F": {
    "voorbeelden": [
     "[[De]] smalle straat leidt naar [[het]] plein.",
     "Mijn broer koopt [[een]] kaart."
    ],
    "reden": "Een kenmerk kan tussen lidwoord en zelfstandig naamwoord staan. Mijn is een bezittelijk voornaamwoord.",
    "vraag": "Welke selectie past bij lidwoorden in: De smalle straat leidt naar het plein.",
    "opties": [
     "De smalle straat leidt naar het plein",
     "Er zijn geen passende woorden.",
     "De · het"
    ],
    "goed": 2,
    "feedback": [
     "Je koos de hele zin. Neem alleen de gevraagde woorden of woordgroepen mee. Een kenmerk kan tussen lidwoord en zelfstandig naamwoord staan. Mijn is een bezittelijk voornaamwoord.",
     "Er zijn hier wel passende woorden. Een kenmerk kan tussen lidwoord en zelfstandig naamwoord staan. Mijn is een bezittelijk voornaamwoord.",
     "Een kenmerk kan tussen lidwoord en zelfstandig naamwoord staan. Mijn is een bezittelijk voornaamwoord."
    ]
   },
   "3F": {
    "voorbeelden": [
     "Het waait langs [[de]] kust.",
     "Zij heeft één kaart en [[een]] pen."
    ],
    "reden": "Het in Het waait is een voornaamwoord; één geeft hier een aantal aan. Alleen de gemarkeerde woorden zijn lidwoorden.",
    "vraag": "Waarom is Het aan het begin van Het waait niet gemarkeerd?",
    "opties": [
     "Het hoort hier niet als lidwoord bij een zelfstandig naamwoord.",
     "Een lidwoord mag nooit aan het begin van een zin staan.",
     "Het kan nooit een lidwoord zijn."
    ],
    "goed": 0,
    "feedback": [
     "Het hoort hier niet als lidwoord bij een zelfstandig naamwoord. Het in Het waait is een voornaamwoord; één geeft hier een aantal aan. Alleen de gemarkeerde woorden zijn lidwoorden.",
     "Deze algemene regel klopt hier niet. Het hoort hier niet als lidwoord bij een zelfstandig naamwoord.",
     "Deze aanpak leidt tot een verkeerde ontleding. Het hoort hier niet als lidwoord bij een zelfstandig naamwoord."
    ]
   }
  }
 },
 "bn": {
  "fouten": "Een zelfstandig naamwoord noemt het ding; een bijvoeglijk naamwoord beschrijft het. In “zij loopt snel” zegt snel iets over lopen en is het een bijwoord.",
  "let_op": "Een bijvoeglijk naamwoord staat niet altijd vóór een zelfstandig naamwoord: de fiets is nieuw. Stoffelijke bijvoeglijke naamwoorden, zoals houten, verbuigen anders. In dit lab staan bijvoeglijke naamwoorden vóór het zelfstandig naamwoord.",
  "niveaus": {
   "1F": {
    "voorbeelden": [
     "De [[lege]] doos staat klaar.",
     "Een [[smalle]] gang leidt naar de tuin."
    ],
    "reden": "De gemarkeerde woorden noemen kenmerken van de doos en de gang.",
    "vraag": "Welk woord is een bijvoeglijk naamwoord in: De rijpe peer valt?",
    "opties": [
     "peer",
     "valt",
     "rijpe"
    ],
    "goed": 2,
    "feedback": [
     "Rijpe noemt een kenmerk van de peer.",
     "Rijpe noemt een kenmerk van de peer.",
     "Rijpe noemt een kenmerk van de peer."
    ]
   },
   "2F": {
    "voorbeelden": [
     "De [[warme]] soep staat op de [[houten]] tafel.",
     "De [[ronde]] klok hangt naast het [[open]] raam."
    ],
    "reden": "Een bijvoeglijk naamwoord noemt een kenmerk van een zelfstandig naamwoord. Houten is een stoffelijk bijvoeglijk naamwoord.",
    "vraag": "Welke selectie past bij bijvoeglijke naamwoorden in: De warme soep staat op de houten tafel.",
    "opties": [
     "warme · houten",
     "De warme soep staat op de houten tafel",
     "Er zijn geen passende woorden."
    ],
    "goed": 0,
    "feedback": [
     "Een bijvoeglijk naamwoord noemt een kenmerk van een zelfstandig naamwoord. Houten is een stoffelijk bijvoeglijk naamwoord.",
     "Je koos de hele zin. Neem alleen de gevraagde woorden of woordgroepen mee. Een bijvoeglijk naamwoord noemt een kenmerk van een zelfstandig naamwoord. Houten is een stoffelijk bijvoeglijk naamwoord.",
     "Er zijn hier wel passende woorden. Een bijvoeglijk naamwoord noemt een kenmerk van een zelfstandig naamwoord. Houten is een stoffelijk bijvoeglijk naamwoord."
    ]
   },
   "3F": {
    "voorbeelden": [
     "De [[nieuwe]] brug is [[stevig]].",
     "De [[snelle]] fietser rijdt snel."
    ],
    "reden": "Ook stevig na een koppelwerkwoord is een bijvoeglijk naamwoord. Snel bij rijdt zegt iets over de handeling en is een bijwoord. In de oefenzinnen staat het bijvoeglijk naamwoord altijd vóór een zelfstandig naamwoord.",
    "vraag": "Waarom is stevig wel en het laatste snel niet gemarkeerd?",
    "opties": [
     "Een bijvoeglijk naamwoord staat altijd vlak vóór een zelfstandig naamwoord.",
     "Stevig noemt een kenmerk van de brug; snel bij rijdt zegt iets over de handeling.",
     "Alle woorden na een werkwoord zijn bijvoeglijke naamwoorden."
    ],
    "goed": 1,
    "feedback": [
     "Deze aanpak leidt tot een verkeerde ontleding. Stevig noemt een kenmerk van de brug; snel bij rijdt zegt iets over de handeling.",
     "Stevig noemt een kenmerk van de brug; snel bij rijdt zegt iets over de handeling. Ook stevig na een koppelwerkwoord is een bijvoeglijk naamwoord. Snel bij rijdt zegt iets over de handeling en is een bijwoord. In de oefenzinnen staat het bijvoeglijk naamwoord altijd vóór een zelfstandig naamwoord.",
     "Deze algemene regel klopt hier niet. Stevig noemt een kenmerk van de brug; snel bij rijdt zegt iets over de handeling."
    ]
   }
  }
 },
 "ww": {
  "fouten": "Te en het woord na een lidwoord (het zwemmen) horen niet bij de werkwoorden. Vergeet de werkwoorden achteraan in de zin niet.",
  "let_op": "Hulpwerkwoorden als hebben, zijn, worden, zullen, kunnen, willen en moeten zijn ook werkwoorden. Zijn en haar kunnen ook voornaamwoorden zijn: zijn fiets.",
  "niveaus": {
   "1F": {
    "voorbeelden": [
     "Mijn zus [[fietst]] naar school.",
     "De hond [[blaft]] naar de postbode."
    ],
    "reden": "Fietst en blaft zeggen wat iemand doet. Je kunt ze vervoegen: fietste, blafte.",
    "vraag": "Welk woord is een werkwoord in: De kinderen spelen buiten?",
    "opties": [
     "kinderen",
     "spelen",
     "buiten"
    ],
    "goed": 1,
    "feedback": [
     "Kinderen is een zelfstandig naamwoord: de kinderen. Spelen is het werkwoord: zij speelden.",
     "Spelen kun je vervoegen: ik speel, zij speelden. Het is een werkwoord.",
     "Buiten zegt waar het gebeurt. Spelen is het werkwoord: zij speelden."
    ]
   },
   "2F": {
    "voorbeelden": [
     "Wij [[hebben]] de hele middag [[gezwommen]].",
     "[[Wil]] jij morgen [[komen]]?"
    ],
    "reden": "Een zin kan meer werkwoorden hebben: een persoonsvorm en daarnaast een hele werkwoord of voltooid deelwoord achteraan.",
    "vraag": "Welke selectie past bij de werkwoorden in: Ik ga morgen tennissen.",
    "opties": [
     "ga · tennissen",
     "ga",
     "Ik ga morgen tennissen"
    ],
    "goed": 0,
    "feedback": [
     "Ga is de persoonsvorm en tennissen staat achteraan. Je kunt beide vervoegen.",
     "Je mist het werkwoord achteraan: tennissen.",
     "Je koos de hele zin. Ik en morgen zijn geen werkwoorden."
    ]
   },
   "3F": {
    "voorbeelden": [
     "Het zwemmen in zee [[is]] gezond.",
     "Zij [[zou]] haar fiets [[moeten]] [[laten]] [[maken]]."
    ],
    "reden": "Na het of dat is een werkwoord zelfstandig gebruikt: het zwemmen is een zelfstandig naamwoord. Haar is hier een bezittelijk voornaamwoord. Een zin kan vier werkwoorden hebben.",
    "vraag": "Wat is zwemmen in: Het zwemmen in zee is gezond?",
    "opties": [
     "een voorzetsel",
     "een werkwoord",
     "een zelfstandig naamwoord"
    ],
    "goed": 2,
    "feedback": [
     "Een voorzetsel staat vóór een woordgroep. Zwemmen staat na het: het is hier een zelfstandig naamwoord.",
     "Zwemmen is meestal een werkwoord, maar na het is het zelfstandig gebruikt. Hier is het een zelfstandig naamwoord.",
     "Na het is zwemmen zelfstandig gebruikt. Het is hier een zelfstandig naamwoord."
    ]
   }
  }
 },
 "vz": {
  "fouten": "Het woord dat bij het werkwoord hoort (belt … op) is geen voorzetsel. Klik alleen het voorzetsel aan, niet de woordgroep erachter.",
  "let_op": "Niet elk voorzetsel gaat over plaats: van, met, over, tijdens, zonder en sinds zijn ook voorzetsels. Te voor een werkwoord oefen je hier niet.",
  "niveaus": {
   "1F": {
    "voorbeelden": [
     "De kat slaapt [[op]] de bank.",
     "Wij fietsen [[naar]] het strand."
    ],
    "reden": "Op en naar staan vóór een woordgroep (de bank, het strand) en zeggen iets over plaats of richting.",
    "vraag": "Welk woord is een voorzetsel in: Het boek ligt in de kast?",
    "opties": [
     "in",
     "ligt",
     "kast"
    ],
    "goed": 0,
    "feedback": [
     "In staat vóór de woordgroep de kast en zegt waar het boek ligt.",
     "Ligt is een werkwoord. In is het voorzetsel: in de kast.",
     "Kast is een zelfstandig naamwoord. In is het voorzetsel: in de kast."
    ]
   },
   "2F": {
    "voorbeelden": [
     "[[Na]] de les gaat Noor [[met]] haar vriendin [[naar]] huis.",
     "Ik praat [[over]] de film [[van]] gisteren."
    ],
    "reden": "Een voorzetsel kan ook over tijd (na) of over met wie of waarover gaan (met, over, van). Er kunnen meer voorzetsels in één zin staan.",
    "vraag": "Welke selectie past bij de voorzetsels in: Tijdens de pauze eet ik met Sem.",
    "opties": [
     "de pauze · Sem",
     "Tijdens · met",
     "Tijdens de pauze eet ik met Sem"
    ],
    "goed": 1,
    "feedback": [
     "Je koos de woordgroepen achter de voorzetsels. Klik alleen het voorzetsel zelf aan: tijdens en met.",
     "Tijdens zegt iets over tijd en met over met wie. Het zijn allebei voorzetsels.",
     "Je koos de hele zin. Alleen tijdens en met zijn voorzetsels."
    ]
   },
   "3F": {
    "voorbeelden": [
     "Hij belt zijn oma op [[voor]] haar verjaardag.",
     "Ze keek [[door]] het raam en liep daarna de trap op."
    ],
    "reden": "Op in opbellen hoort bij het werkwoord. Op achteraan in de trap op staat niet vóór een woordgroep. Alleen voor en door staan hier vóór een woordgroep.",
    "vraag": "Is op een voorzetsel in: Hij belt zijn oma op?",
    "opties": [
     "Ja, want op is altijd een voorzetsel.",
     "Ja, want het staat achteraan.",
     "Nee, want op hoort bij het werkwoord opbellen."
    ],
    "goed": 2,
    "feedback": [
     "Op kan een voorzetsel zijn (op de tafel), maar hier hoort het bij het werkwoord opbellen.",
     "Achteraan staan is juist een teken dat het geen voorzetsel is. Hier hoort op bij opbellen.",
     "Op hoort hier bij het werkwoord opbellen: belt … op. Er staat geen woordgroep achter."
    ]
   }
  }
 },
 "vn": {
  "fouten": "Zijn is in “zijn boek” bezittelijk voornaamwoord, maar in “wij zijn thuis” een werkwoord. Het zelfstandig naamwoord na mijn hoort niet bij het antwoord.",
  "let_op": "Er zijn ook aanwijzende (dit), vragende (wie), betrekkelijke (die), wederkerende (zich), wederkerige (elkaar) en onbepaalde (iemand) voornaamwoorden. Bij elk antwoord in de oefening zie je welke soort het is.",
  "niveaus": {
   "1F": {
    "voorbeelden": [
     "[[Ik]] geef [[jou]] de sleutel.",
     "[[Mijn]] fiets staat naast [[jouw]] tas."
    ],
    "reden": "Ik en jou zijn persoonlijke voornaamwoorden; mijn en jouw geven bezit aan.",
    "vraag": "Wat is haar in: Haar jas hangt daar?",
    "opties": [
     "bezittelijk voornaamwoord",
     "lidwoord",
     "zelfstandig naamwoord"
    ],
    "goed": 0,
    "feedback": [
     "Haar geeft aan van wie de jas is.",
     "Haar geeft aan van wie de jas is.",
     "Haar geeft aan van wie de jas is."
    ]
   },
   "2F": {
    "voorbeelden": [
     "[[Zijn]] broer wacht; [[hij]] heeft haast.",
     "[[Wij]] laten [[onze]] kaarten zien."
    ],
    "reden": "Bepaal de woordsoort uit de context. Zijn vóór broer is bezittelijk; een vorm van het werkwoord zijn heeft een andere functie.",
    "vraag": "Welke selectie past bij voornaamwoorden in: Zijn broer wacht; hij heeft haast.",
    "opties": [
     "Er zijn geen passende woorden.",
     "Zijn · hij",
     "Zijn broer wacht; hij heeft haast"
    ],
    "goed": 1,
    "feedback": [
     "Er zijn hier wel passende woorden. Bepaal de woordsoort uit de context. Zijn vóór broer is bezittelijk; een vorm van het werkwoord zijn heeft een andere functie.",
     "Bepaal de woordsoort uit de context. Zijn vóór broer is bezittelijk; een vorm van het werkwoord zijn heeft een andere functie.",
     "Je koos de hele zin. Neem alleen de gevraagde woorden of woordgroepen mee. Bepaal de woordsoort uit de context. Zijn vóór broer is bezittelijk; een vorm van het werkwoord zijn heeft een andere functie."
    ]
   },
   "3F": {
    "voorbeelden": [
     "De brief ligt klaar; [[die]] gaat morgen op de post.",
     "Het pakket is ingepakt; [[dat]] mag mee."
    ],
    "reden": "Die verwijst naar de brief en dat naar het pakket. Hier staan ze zelfstandig als aanwijzend voornaamwoord; zij leiden geen betrekkelijke bijzin in.",
    "vraag": "Waarom is die in het eerste voorbeeld aanwijzend?",
    "opties": [
     "Die is altijd betrekkelijk, ongeacht de zin.",
     "Die is een lidwoord omdat brief een de-woord is.",
     "Die staat hier zelfstandig en verwijst terug naar de brief."
    ],
    "goed": 2,
    "feedback": [
     "Deze algemene regel klopt hier niet. Die staat hier zelfstandig en verwijst terug naar de brief.",
     "Deze aanpak leidt tot een verkeerde ontleding. Die staat hier zelfstandig en verwijst terug naar de brief.",
     "Die staat hier zelfstandig en verwijst terug naar de brief. Die verwijst naar de brief en dat naar het pakket. Hier staan ze zelfstandig als aanwijzend voornaamwoord; zij leiden geen betrekkelijke bijzin in."
    ]
   }
  }
 },
 "pv": {
  "fouten": "Niet ieder werkwoord is een persoonsvorm. In “heeft gelezen” is gelezen een voltooid deelwoord. Neem slechts de persoonsvorm van de gevraagde deelzin.",
  "let_op": "De vraagproef is vooral bruikbaar bij een gewone hoofdzin. Bij bijzinnen staat de persoonsvorm vaak achteraan. De tijdproef kan bij onregelmatige werkwoorden een andere stam opleveren.",
  "niveaus": {
   "1F": {
    "voorbeelden": [
     "De hond [[blaft]] bij het hek.",
     "De klok [[loopt]] achter."
    ],
    "reden": "Verander de tijd: blaft wordt blafte, loopt wordt liep.",
    "vraag": "Wat is de persoonsvorm in: Zij heeft lang gewacht?",
    "opties": [
     "Zij",
     "heeft",
     "gewacht"
    ],
    "goed": 1,
    "feedback": [
     "Verander de tijd: zij had lang gewacht. Heeft verandert.",
     "Verander de tijd: zij had lang gewacht. Heeft verandert.",
     "Verander de tijd: zij had lang gewacht. Heeft verandert."
    ]
   },
   "2F": {
    "voorbeelden": [
     "Gisteren [[heeft]] de bakker brood gebakken.",
     "Morgen [[willen]] wij vertrekken."
    ],
    "reden": "De persoonsvorm verandert bij de tijdproef; het deelwoord of de infinitief blijft staan.",
    "vraag": "Welke selectie past bij de persoonsvorm in: Gisteren heeft de bakker brood gebakken.",
    "opties": [
     "Gisteren heeft de bakker brood gebakken",
     "Er zijn geen passende woorden.",
     "heeft"
    ],
    "goed": 2,
    "feedback": [
     "Je koos de hele zin. Neem alleen de gevraagde woorden of woordgroepen mee. De persoonsvorm verandert bij de tijdproef; het deelwoord of de infinitief blijft staan.",
     "Er zijn hier wel passende woorden. De persoonsvorm verandert bij de tijdproef; het deelwoord of de infinitief blijft staan.",
     "De persoonsvorm verandert bij de tijdproef; het deelwoord of de infinitief blijft staan."
    ]
   },
   "3F": {
    "voorbeelden": [
     "Terwijl de regen viel, [[zocht]] de wandelaar een schuilplaats.",
     "Nadat de zaal was gesloten, [[gingen]] de bezoekers naar huis."
    ],
    "reden": "Zoek eerst de deelzinnen. Alleen de persoonsvorm van de hoofdzin is gemarkeerd; de bijzin heeft een eigen persoonsvorm.",
    "vraag": "Waarom is alleen zocht in het eerste voorbeeld gemarkeerd?",
    "opties": [
     "De hoofdzin en de bijzin hebben elk een eigen persoonsvorm.",
     "Een zin kan maar één persoonsvorm hebben.",
     "Alle werkwoorden zijn samen één persoonsvorm."
    ],
    "goed": 0,
    "feedback": [
     "De hoofdzin en de bijzin hebben elk een eigen persoonsvorm. Zoek eerst de deelzinnen. Alleen de persoonsvorm van de hoofdzin is gemarkeerd; de bijzin heeft een eigen persoonsvorm.",
     "Deze algemene regel klopt hier niet. De hoofdzin en de bijzin hebben elk een eigen persoonsvorm.",
     "Deze aanpak leidt tot een verkeerde ontleding. De hoofdzin en de bijzin hebben elk een eigen persoonsvorm."
    ]
   }
  }
 },
 "wg": {
  "fouten": "Alleen de persoonsvorm kiezen is bij meerdere werkwoorden niet genoeg. Neem het lijdend voorwerp niet mee.",
  "let_op": "Bij een naamwoordelijk gezegde benoemt een naamwoordelijk deel een eigenschap of toestand: zij is docent. Dat is een andere soort gezegde. Scheidbare werkwoorden en vaste werkwoordelijke uitdrukkingen vragen extra aandacht en komen hier nog niet voor.",
  "niveaus": {
   "1F": {
    "voorbeelden": [
     "De verpleegkundige [[helpt]] de patiënt.",
     "De bus [[stopt]] bij het plein."
    ],
    "reden": "In deze enkelvoudige zinnen is de persoonsvorm ook het hele werkwoordelijk gezegde.",
    "vraag": "Welke woorden vormen het werkwoordelijk gezegde in: De hond heeft geblaft?",
    "opties": [
     "heeft",
     "hond heeft",
     "heeft geblaft"
    ],
    "goed": 2,
    "feedback": [
     "Neem alle werkwoorden in deze deelzin: heeft en geblaft.",
     "Neem alle werkwoorden in deze deelzin: heeft en geblaft.",
     "Neem alle werkwoorden in deze deelzin: heeft en geblaft."
    ]
   },
   "2F": {
    "voorbeelden": [
     "De mus [[heeft]] een nest [[gebouwd]].",
     "Wij [[zullen]] de route [[verkennen]]."
    ],
    "reden": "Hulpwerkwoord en hoofdwerkwoord horen samen bij het werkwoordelijk gezegde, ook als ze uit elkaar staan.",
    "vraag": "Welke selectie past bij het werkwoordelijk gezegde in: De mus heeft een nest gebouwd.",
    "opties": [
     "heeft · gebouwd",
     "De mus heeft een nest gebouwd",
     "Er zijn geen passende woorden."
    ],
    "goed": 0,
    "feedback": [
     "Hulpwerkwoord en hoofdwerkwoord horen samen bij het werkwoordelijk gezegde, ook als ze uit elkaar staan.",
     "Je koos de hele zin. Neem alleen de gevraagde woorden of woordgroepen mee. Hulpwerkwoord en hoofdwerkwoord horen samen bij het werkwoordelijk gezegde, ook als ze uit elkaar staan.",
     "Er zijn hier wel passende woorden. Hulpwerkwoord en hoofdwerkwoord horen samen bij het werkwoordelijk gezegde, ook als ze uit elkaar staan."
    ]
   },
   "3F": {
    "voorbeelden": [
     "Omdat het koud was, [[heeft]] de buurman het raam [[gesloten]].",
     "De reiziger [[wil]] zijn koffer [[pakken]] voordat de taxi komt."
    ],
    "reden": "Neem alleen de werkwoorden uit de hoofdzin mee. Het gezegde van de bijzin hoort bij een andere deelzin.",
    "vraag": "Waarom hoort was uit de bijzin niet bij het gemarkeerde gezegde?",
    "opties": [
     "Alleen het laatste werkwoord hoort bij het gezegde.",
     "Een gezegde hoort bij één deelzin; de hoofdzin wordt apart ontleed.",
     "Was is nooit een werkwoord."
    ],
    "goed": 1,
    "feedback": [
     "Deze aanpak leidt tot een verkeerde ontleding. Een gezegde hoort bij één deelzin; de hoofdzin wordt apart ontleed.",
     "Een gezegde hoort bij één deelzin; de hoofdzin wordt apart ontleed. Neem alleen de werkwoorden uit de hoofdzin mee. Het gezegde van de bijzin hoort bij een andere deelzin.",
     "Deze algemene regel klopt hier niet. Een gezegde hoort bij één deelzin; de hoofdzin wordt apart ontleed."
    ]
   }
  }
 },
 "og": {
  "fouten": "Het onderwerp staat niet altijd vooraan. In “De leerling krijgt een boek” is de ontvanger het onderwerp. Gebruik betekenis dus niet als enige proef.",
  "let_op": "Een zin kan een naamwoordelijk gezegde hebben; die zinnen oefent dit lab nog niet. Een gebiedende wijs heeft vaak geen uitgedrukt onderwerp. Ontleed iedere deelzin apart.",
  "niveaus": {
   "1F": {
    "voorbeelden": [
     "[[De bakker]] [[kneedt]] het deeg.",
     "[[Een vogel]] [[zingt]] in de tuin."
    ],
    "reden": "De eerste markering is het onderwerp, de tweede het gezegde. Verander het onderwerp van enkelvoud naar meervoud om de overeenkomst te horen.",
    "vraag": "Wat is het onderwerp in: Morgen komen de gasten?",
    "opties": [
     "de gasten",
     "Morgen",
     "komen"
    ],
    "goed": 0,
    "feedback": [
     "De gasten past bij komen. In het enkelvoud: de gast komt.",
     "De gasten past bij komen. In het enkelvoud: de gast komt.",
     "De gasten past bij komen. In het enkelvoud: de gast komt."
    ]
   },
   "2F": {
    "voorbeelden": [
     "Vandaag [[hebben]] [[de vrijwilligers]] het plein [[geveegd]].",
     "Morgen [[zal]] [[mijn zus]] naar huis [[reizen]]."
    ],
    "reden": "Het onderwerp hoeft niet vooraan te staan. Het gezegde kan uit losse delen bestaan.",
    "vraag": "Welke selectie past bij onderwerp en gezegde in: Vandaag hebben de vrijwilligers het plein geveegd.",
    "opties": [
     "Er zijn geen passende woorden.",
     "hebben · de vrijwilligers · geveegd",
     "Vandaag hebben de vrijwilligers het plein geveegd"
    ],
    "goed": 1,
    "feedback": [
     "Er zijn hier wel passende woorden. Het onderwerp hoeft niet vooraan te staan. Het gezegde kan uit losse delen bestaan.",
     "Het onderwerp hoeft niet vooraan te staan. Het gezegde kan uit losse delen bestaan.",
     "Je koos de hele zin. Neem alleen de gevraagde woorden of woordgroepen mee. Het onderwerp hoeft niet vooraan te staan. Het gezegde kan uit losse delen bestaan."
    ]
   },
   "3F": {
    "voorbeelden": [
     "Terwijl de bezoekers wachten, [[heeft]] [[de gids]] de kaart [[gepakt]].",
     "Nadat de storm was gaan liggen, [[verliet]] [[de veerboot]] de haven."
    ],
    "reden": "Ontleed elke deelzin apart. Hier zijn alleen onderwerp en gezegde van de hoofdzin gemarkeerd.",
    "vraag": "Waarom horen de bezoekers niet bij het gemarkeerde onderwerp?",
    "opties": [
     "Een onderwerp mag nooit uit meer woorden bestaan.",
     "Het onderwerp is altijd het eerste zinsdeel van de hele zin.",
     "De bezoekers is onderwerp van de bijzin; de gids hoort bij de hoofdzin."
    ],
    "goed": 2,
    "feedback": [
     "Deze algemene regel klopt hier niet. De bezoekers is onderwerp van de bijzin; de gids hoort bij de hoofdzin.",
     "Deze aanpak leidt tot een verkeerde ontleding. De bezoekers is onderwerp van de bijzin; de gids hoort bij de hoofdzin.",
     "De bezoekers is onderwerp van de bijzin; de gids hoort bij de hoofdzin. Ontleed elke deelzin apart. Hier zijn alleen onderwerp en gezegde van de hoofdzin gemarkeerd."
    ]
   }
  }
 },
 "lv": {
  "fouten": "Verwar het lijdend voorwerp niet met het onderwerp. In “De brief verrast de leerling” is De brief het onderwerp. Een losse wie/wat-vraag zonder ontleding kan misleiden.",
  "let_op": "Een tijdsduur zoals “een uur” is niet automatisch een lijdend voorwerp. Bij een naamwoordelijk gezegde is er geen lijdend voorwerp. Een lijdend voorwerp begint normaal niet met een voorzetsel.",
  "niveaus": {
   "1F": {
    "voorbeelden": [
     "De hond pakt [[de bal]].",
     "De schilder opent [[het raam]]."
    ],
    "reden": "Zoek eerst onderwerp en gezegde. De gemarkeerde groep noemt wat wordt gepakt of geopend.",
    "vraag": "Wat is het lijdend voorwerp in: De kok snijdt de ui?",
    "opties": [
     "snijdt",
     "de ui",
     "De kok"
    ],
    "goed": 1,
    "feedback": [
     "De kok is het onderwerp. Wat snijdt de kok? De ui.",
     "De kok is het onderwerp. Wat snijdt de kok? De ui.",
     "De kok is het onderwerp. Wat snijdt de kok? De ui."
    ]
   },
   "2F": {
    "voorbeelden": [
     "Gisteren heeft de kok [[een maaltijd]] bereid.",
     "De toerist wil [[het museum]] bezoeken."
    ],
    "reden": "Selecteer de hele aanvulling bij het werkwoord, inclusief het lidwoord. De vooropstaande tijd is geen lijdend voorwerp.",
    "vraag": "Welke selectie past bij het lijdend voorwerp in: Gisteren heeft de kok een maaltijd bereid.",
    "opties": [
     "Gisteren heeft de kok een maaltijd bereid",
     "Er zijn geen passende woorden.",
     "een maaltijd"
    ],
    "goed": 2,
    "feedback": [
     "Je koos de hele zin. Neem alleen de gevraagde woorden of woordgroepen mee. Selecteer de hele aanvulling bij het werkwoord, inclusief het lidwoord. De vooropstaande tijd is geen lijdend voorwerp.",
     "Er zijn hier wel passende woorden. Selecteer de hele aanvulling bij het werkwoord, inclusief het lidwoord. De vooropstaande tijd is geen lijdend voorwerp.",
     "Selecteer de hele aanvulling bij het werkwoord, inclusief het lidwoord. De vooropstaande tijd is geen lijdend voorwerp."
    ]
   },
   "3F": {
    "voorbeelden": [
     "Nadat de fotograaf de camera pakte, maakte zij [[een portret]].",
     "Hoewel de wind toenam, sloot de conciërge [[de deur]]."
    ],
    "reden": "De voorwerpen van de bijzinnen horen niet bij het antwoord voor de hoofdzin. De volledige groep in de hoofdzin wel.",
    "vraag": "Waarom is de camera in het eerste voorbeeld niet gemarkeerd?",
    "opties": [
     "De camera hoort als voorwerp bij de bijzin; de vraag gaat over de hoofdzin.",
     "Een camera kan nooit lijdend voorwerp zijn.",
     "Alle groepen met een lidwoord zijn samen één lijdend voorwerp."
    ],
    "goed": 0,
    "feedback": [
     "De camera hoort als voorwerp bij de bijzin; de vraag gaat over de hoofdzin. De voorwerpen van de bijzinnen horen niet bij het antwoord voor de hoofdzin. De volledige groep in de hoofdzin wel.",
     "Deze algemene regel klopt hier niet. De camera hoort als voorwerp bij de bijzin; de vraag gaat over de hoofdzin.",
     "Deze aanpak leidt tot een verkeerde ontleding. De camera hoort als voorwerp bij de bijzin; de vraag gaat over de hoofdzin."
    ]
   }
  }
 },
 "mv": {
  "fouten": "In “De leerling krijgt een boek” is De leerling onderwerp, geen meewerkend voorwerp. Een plaatsbepaling met aan is geen meewerkend voorwerp.",
  "let_op": "Een aan- of voor-groep is niet vanzelf een meewerkend voorwerp. Vooral voor-constructies verschillen per betekenis en schoolmethode. Dit lab gebruikt duidelijke ontvangers zonder voorzetsel bij geven, tonen, sturen, lenen, schenken en brengen. Een plaatsgroep met in is een bepaling, geen ontvanger.",
  "niveaus": {
   "1F": {
    "voorbeelden": [
     "De postbode geeft [[de buurman]] een pakket.",
     "De kok toont [[de gasten]] het menu."
    ],
    "reden": "De gemarkeerde persoon of groep ontvangt iets of krijgt iets te zien.",
    "vraag": "Wat is het meewerkend voorwerp in: Noor geeft haar broer een pen?",
    "opties": [
     "een pen",
     "Noor",
     "haar broer"
    ],
    "goed": 2,
    "feedback": [
     "Haar broer is de ontvanger van de pen. Noor is het onderwerp.",
     "Haar broer is de ontvanger van de pen. Noor is het onderwerp.",
     "Haar broer is de ontvanger van de pen. Noor is het onderwerp."
    ]
   },
   "2F": {
    "voorbeelden": [
     "Gisteren heeft de tante [[haar neef]] een kaart gestuurd.",
     "De muzikant wil [[zijn vriend]] een instrument lenen."
    ],
    "reden": "Het voorwerp dat wordt verstuurd of uitgeleend is het lijdend voorwerp. De ontvanger is het meewerkend voorwerp.",
    "vraag": "Welke selectie past bij het meewerkend voorwerp in: Gisteren heeft de tante haar neef een kaart gestuurd.",
    "opties": [
     "haar neef",
     "Gisteren heeft de tante haar neef een kaart gestuurd",
     "Er zijn geen passende woorden."
    ],
    "goed": 0,
    "feedback": [
     "Het voorwerp dat wordt verstuurd of uitgeleend is het lijdend voorwerp. De ontvanger is het meewerkend voorwerp.",
     "Je koos de hele zin. Neem alleen de gevraagde woorden of woordgroepen mee. Het voorwerp dat wordt verstuurd of uitgeleend is het lijdend voorwerp. De ontvanger is het meewerkend voorwerp.",
     "Er zijn hier wel passende woorden. Het voorwerp dat wordt verstuurd of uitgeleend is het lijdend voorwerp. De ontvanger is het meewerkend voorwerp."
    ]
   },
   "3F": {
    "voorbeelden": [
     "Terwijl de klas wacht, geeft de mentor [[de leerling]] een brief.",
     "Nadat de pakjes waren gesorteerd, bracht de postbode [[de bewoner]] een doos."
    ],
    "reden": "De ontvanger staat in de gevraagde hoofdzin. Een persoon in een andere deelzin is niet automatisch meewerkend voorwerp.",
    "vraag": "Waarom is de leerling in het eerste voorbeeld gemarkeerd?",
    "opties": [
     "Een ontvanger is altijd het onderwerp.",
     "De leerling ontvangt de brief in de hoofdzin.",
     "Elke persoon na een werkwoord is meewerkend voorwerp."
    ],
    "goed": 1,
    "feedback": [
     "Deze aanpak leidt tot een verkeerde ontleding. De leerling ontvangt de brief in de hoofdzin.",
     "De leerling ontvangt de brief in de hoofdzin. De ontvanger staat in de gevraagde hoofdzin. Een persoon in een andere deelzin is niet automatisch meewerkend voorwerp.",
     "Deze algemene regel klopt hier niet. De leerling ontvangt de brief in de hoofdzin."
    ]
   }
  }
 },
 "tw": {
  "fouten": "Een is meestal een lidwoord, geen telwoord. Veel in Hij leest veel is een bijwoord: er staat geen zelfstandig naamwoord achter.",
  "let_op": "Laatste en volgende zijn bijvoeglijke naamwoorden, geen rangtelwoorden. Een telwoord zegt hoeveel of de hoeveelste.",
  "niveaus": {
   "1F": {
    "voorbeelden": [
     "Ik heb [[twee]] katten.",
     "Sem eet [[drie]] appels."
    ],
    "reden": "Twee en drie noemen een aantal: het zijn bepaalde hoofdtelwoorden.",
    "vraag": "Welk woord is een telwoord in: Mijn zus heeft vijf boeken?",
    "opties": [
     "vijf",
     "boeken",
     "zus"
    ],
    "goed": 0,
    "feedback": [
     "Vijf zegt hoeveel boeken het zijn: een hoofdtelwoord.",
     "Boeken is een zelfstandig naamwoord. Vijf zegt hoeveel: dat is het telwoord.",
     "Zus is een zelfstandig naamwoord. Vijf zegt hoeveel: dat is het telwoord."
    ]
   },
   "2F": {
    "voorbeelden": [
     "[[Veel]] leerlingen kwamen naar de [[eerste]] les.",
     "De [[meeste]] kinderen hebben [[één]] broer."
    ],
    "reden": "Veel en de meeste zijn onbepaalde hoofdtelwoorden: je weet niet precies hoeveel. Eerste is een rangtelwoord: een plaats in een rij. Één is een getal.",
    "vraag": "Welke selectie past bij de telwoorden in: Enkele vrienden kwamen op de tweede dag?",
    "opties": [
     "Enkele · tweede",
     "vrienden · dag",
     "kwamen · op"
    ],
    "goed": 0,
    "feedback": [
     "Je koos de zelfstandige naamwoorden. Enkele en tweede zeggen hoeveel en de hoeveelste.",
     "Enkele (onbepaald hoofdtelwoord) en tweede (rangtelwoord) zijn de telwoorden.",
     "Kwamen is een werkwoord en op een voorzetsel. De telwoorden zijn enkele en tweede."
    ]
   },
   "3F": {
    "voorbeelden": [
     "Hij leest [[veel]] boeken, maar zijn zus leest veel.",
     "Ik heb nog [[drie]] van deze over."
    ],
    "reden": "In het eerste deel staat veel voor een zelfstandig naamwoord: telwoord. In het tweede deel staat er niets achter: dan is veel een bijwoord. Een telwoord kan ook zelfstandig gebruikt worden: nog drie.",
    "vraag": "In welke zin is veel een telwoord?",
    "opties": [
     "Er waren veel mensen.",
     "Hij slaapt veel.",
     "Dank je wel, dat helpt veel."
    ],
    "goed": 0,
    "feedback": [
     "Veel staat vóór mensen en zegt hoeveel: telwoord.",
     "Hier zegt veel hoe vaak hij slaapt. Er staat geen zelfstandig naamwoord achter: bijwoord.",
     "Hier zegt veel hoe erg het helpt: bijwoord."
    ]
   }
  }
 },
 "vg": {
  "fouten": "Maar in Kom maar binnen verbindt niets: dan is het een bijwoord. Het voegwoord is één woord; klik niet de delen die het verbindt.",
  "let_op": "Dan bij een vergelijking is ook een voegwoord: groter dan ik. Onderschikkende voegwoorden (omdat, als, dat) beginnen een bijzin; die staan niet in deze oefenzinnen.",
  "niveaus": {
   "1F": {
    "voorbeelden": [
     "Tom [[en]] Sara spelen buiten.",
     "Wil je thee [[of]] koffie?"
    ],
    "reden": "En en of koppelen twee gelijke delen aan elkaar: Tom en Sara, thee en koffie.",
    "vraag": "Welk woord is een voegwoord in: Ik eet brood en kaas?",
    "opties": [
     "en",
     "brood",
     "eet"
    ],
    "goed": 0,
    "feedback": [
     "En verbindt brood en kaas: het is een voegwoord.",
     "Brood is een zelfstandig naamwoord. En verbindt brood en kaas.",
     "Eet is een werkwoord. En is het voegwoord."
    ]
   },
   "2F": {
    "voorbeelden": [
     "Het huis is klein [[maar]] gezellig.",
     "[[Maar]] ik wil niet."
    ],
    "reden": "Maar zet twee delen tegenover elkaar. Het kan ook vooraan in de zin staan: dan verbindt het de zin met de zin ervoor.",
    "vraag": "Welke selectie past bij de voegwoorden in: Noor of Daan wint, maar niet allebei?",
    "opties": [
     "of · maar",
     "Noor · Daan",
     "wint · allebei"
    ],
    "goed": 0,
    "feedback": [
     "Of verbindt Noor en Daan; maar zet iets tegenover elkaar. Allebei voegwoorden.",
     "Noor en Daan zijn eigennamen. De voegwoorden zijn of en maar.",
     "Wint is een werkwoord. De voegwoorden zijn of en maar."
    ]
   },
   "3F": {
    "voorbeelden": [
     "Mijn broer is groter [[dan]] ik.",
     "[[Noch]] Sem [[noch]] Lisa komt vandaag."
    ],
    "reden": "Dan bij een vergelijking is een voegwoord. Noch … noch is een voegwoord in twee delen: het betekent niet het een en ook niet het ander.",
    "vraag": "In welke zin is maar een voegwoord?",
    "opties": [
     "Hij is klein maar sterk.",
     "Kom maar binnen.",
     "Ik heb maar één euro."
    ],
    "goed": 0,
    "feedback": [
     "Maar verbindt klein en sterk en zet ze tegenover elkaar: voegwoord.",
     "Hier verbindt maar niets: het is een bijwoord.",
     "Hier betekent maar alleen: het is een bijwoord."
    ]
   }
  }
 }
};

// Zet "[[woord]]" om in een gemarkeerde (veilige) HTML-tekst.
export function markeerHtml(tekst, esc) {
  return tekst.split(/(\[\[.*?\]\])/g).map(x => x.startsWith('[[') ? `<mark>${esc(x.slice(2, -2))}</mark>` : esc(x)).join('');
}
export const zonderMarkering = tekst => tekst.replace(/\[\[|\]\]/g, '');
// Controle van een gekozen antwoord op de controlevraag.
export function controleVraag(onderwerp, niveau, keuze) {
  const n = UITLEG_NIVEAUS[onderwerp].niveaus[niveau];
  if (!Number.isInteger(keuze) || keuze < 0 || keuze >= n.opties.length) return null;
  return { goed: keuze === n.goed, feedback: n.feedback[keuze] };
}
