// Zelfstandig geschreven lesmateriaal; de gevraagde brondocumenten ontbreken.
export const lessonAdditions = {
  "wg": {
    "markedExamples": [
      "De bus [[heeft]] bij de halte [[gewacht]].",
      "Wij [[willen]] morgen [[zwemmen]]."
    ],
    "control": {
      "question": "Welke woorden vormen het werkwoordelijk gezegde in: De hond heeft geblaft?",
      "options": [
        "heeft geblaft",
        "heeft",
        "hond heeft"
      ],
      "correct": 0,
      "feedback": "Neem alle werkwoorden in deze deelzin: heeft en geblaft."
    }
  },
  "zn": {
    "markedExamples": [
      "[[Noor]] zoekt haar [[sleutel]].",
      "De [[wind]] blaast door de [[straat]]."
    ],
    "control": {
      "question": "Welk woord is een zelfstandig naamwoord in: Het water stroomt?",
      "options": [
        "water",
        "Het",
        "stroomt"
      ],
      "correct": 0,
      "feedback": "Water noemt een stof. Het is het lidwoord en stroomt het werkwoord."
    }
  },
  "lw": {
    "markedExamples": [
      "[[Een]] vogel zit op [[de]] tak.",
      "[[Het]] raam staat open."
    ],
    "control": {
      "question": "Welk woord is een lidwoord in: Zij vindt een munt?",
      "options": [
        "een",
        "Zij",
        "munt"
      ],
      "correct": 0,
      "feedback": "Een hoort hier bij het zelfstandig naamwoord munt."
    }
  },
  "bn": {
    "markedExamples": [
      "De [[smalle]] brug verbindt de oevers.",
      "Het [[natte]] papier scheurt."
    ],
    "control": {
      "question": "Welk woord is een bijvoeglijk naamwoord in: De rijpe peer valt?",
      "options": [
        "rijpe",
        "peer",
        "valt"
      ],
      "correct": 0,
      "feedback": "Rijpe noemt een kenmerk van de peer."
    }
  },
  "vn": {
    "markedExamples": [
      "[[Wij]] wachten op [[jou]].",
      "[[Haar]] tas staat hier."
    ],
    "control": {
      "question": "Wat is haar in: Haar jas hangt daar?",
      "options": [
        "bezittelijk voornaamwoord",
        "lidwoord",
        "zelfstandig naamwoord"
      ],
      "correct": 0,
      "feedback": "Haar geeft aan van wie de jas is."
    }
  },
  "og": {
    "markedExamples": [
      "[[De trein]] [[vertrekt]] om acht uur.",
      "Vandaag [[heeft]] [[mijn buurman]] brood [[gebakken]]."
    ],
    "control": {
      "question": "Wat is het onderwerp in: Morgen komen de gasten?",
      "options": [
        "de gasten",
        "Morgen",
        "komen"
      ],
      "correct": 0,
      "feedback": "De gasten past bij komen. In het enkelvoud: de gast komt."
    }
  },
  "pv": {
    "markedExamples": [
      "De wind [[waait]] door de bomen.",
      "Morgen [[zal]] de ploeg vertrekken."
    ],
    "control": {
      "question": "Wat is de persoonsvorm in: Zij heeft lang gewacht?",
      "options": [
        "heeft",
        "gewacht",
        "Zij"
      ],
      "correct": 0,
      "feedback": "Verander de tijd: zij had lang gewacht. Heeft verandert."
    }
  },
  "lv": {
    "markedExamples": [
      "De reiziger pakt [[zijn koffer]].",
      "Wij bewonderen [[de tekening]]."
    ],
    "control": {
      "question": "Wat is het lijdend voorwerp in: De kok snijdt de ui?",
      "options": [
        "de ui",
        "De kok",
        "snijdt"
      ],
      "correct": 0,
      "feedback": "De kok is het onderwerp. Wat snijdt de kok? De ui."
    }
  },
  "mv": {
    "markedExamples": [
      "De trainer geeft [[de spelers]] advies.",
      "Ik stuur [[mijn tante]] een bericht."
    ],
    "control": {
      "question": "Wat is het meewerkend voorwerp in: Noor geeft haar broer een pen?",
      "options": [
        "haar broer",
        "een pen",
        "Noor"
      ],
      "correct": 0,
      "feedback": "Haar broer is de ontvanger van de pen. Noor is het onderwerp."
    }
  }
};
export const extensionTheory = {
  "hoofd-bijzin": {
    "name": "Hoofdzin en bijzin",
    "definition": "Een hoofdzin kan zelfstandig een mededeling vormen. Een bijzin hoort bij een andere zin of woordgroep.",
    "strategy": [
      "Zoek per deelzin de persoonsvorm. In een mededelende hoofdzin staat die meestal op de tweede zinsdeelplaats; in een bijzin vaak achteraan."
    ],
    "markedExamples": [
      "[[De bus vertrekt]] zodra iedereen zit.",
      "De bus vertrekt [[zodra iedereen zit]]."
    ],
    "mistakes": "Tweede plaats betekent tweede zinsdeel, niet tweede woord.",
    "exceptions": "Een vraag heeft een andere volgorde. Een beknopte bijzin heeft geen persoonsvorm.",
    "control": {
      "question": "Welke deelzin is de bijzin in: Ik wacht totdat de deur opent?",
      "options": [
        "totdat de deur opent",
        "Ik wacht",
        "wacht totdat"
      ],
      "correct": 0,
      "feedback": "Totdat leidt hier de bijzin in; opent is de persoonsvorm."
    }
  },
  "nevenschikking": {
    "name": "Nevenschikking",
    "definition": "Bij nevenschikking worden gelijkwaardige delen verbonden.",
    "strategy": [
      "Zoek het verbindingswoord en bepaal welke gelijkwaardige delen het verbindt."
    ],
    "markedExamples": [
      "Het regent [[en]] de straat glanst.",
      "Wil je thee [[of]] wil je water?"
    ],
    "mistakes": "En verbindt niet altijd twee deelzinnen: brood en kaas zijn twee naamwoordgroepen.",
    "exceptions": "Ook maar en want kunnen nevengeschikte hoofdzinnen verbinden.",
    "control": {
      "question": "Welk woord verbindt twee hoofdzinnen in: Ik kook en jij dekt de tafel?",
      "options": [
        "en",
        "jij",
        "tafel"
      ],
      "correct": 0,
      "feedback": "En verbindt hier twee hoofdzinnen met elk een onderwerp en persoonsvorm."
    }
  },
  "onderschikking": {
    "name": "Onderschikking",
    "definition": "Bij onderschikking is een deelzin afhankelijk van een andere zin of woordgroep.",
    "strategy": [
      "Zoek de bijzin en bepaal de functie daarvan bij de hoofdzin."
    ],
    "markedExamples": [
      "Ik neem een jas mee [[omdat het koud is]].",
      "[[Als de bel gaat]], begint de les."
    ],
    "mistakes": "Want leidt een nevengeschikte hoofdzin in; omdat leidt een bijzin in.",
    "exceptions": "Een bijzin kan ook vooraan staan. Daarna volgt vaak inversie in de hoofdzin.",
    "control": {
      "question": "Welk woord leidt een bijzin in?",
      "options": [
        "omdat",
        "want",
        "maar"
      ],
      "correct": 0,
      "feedback": "Omdat leidt een redengevende bijzin in. Want verbindt hoofdzinnen."
    }
  },
  "betrekkelijk": {
    "name": "Betrekkelijke bijzin",
    "definition": "Een betrekkelijke bijzin geeft informatie over een eerder genoemd woord: het antecedent.",
    "strategy": [
      "Zoek het betrekkelijk voornaamwoord en het woord waarnaar het verwijst."
    ],
    "markedExamples": [
      "De tas [[die op de stoel ligt]] is van mij.",
      "Het pad [[dat naar het bos leidt]] is smal."
    ],
    "mistakes": "Gebruik bij een enkelvoudig het-woord doorgaans dat, bij een de-woord die.",
    "exceptions": "Die en dat kunnen ook aanwijzend zijn. De bijzin kan een beperkende of aanvullende betekenis hebben.",
    "control": {
      "question": "Waarnaar verwijst dat in: Het raam dat openstaat piept?",
      "options": [
        "Het raam",
        "piept",
        "openstaat"
      ],
      "correct": 0,
      "feedback": "Het raam is het antecedent: de bijzin vertelt welk raam bedoeld wordt."
    }
  },
  "beknopt": {
    "name": "Beknopte bijzin",
    "definition": "Een beknopte bijzin heeft geen persoonsvorm en geen uitgedrukt onderwerp.",
    "strategy": [
      "Zoek bijvoorbeeld om te met een infinitief. Bepaal wie de handeling uitvoert."
    ],
    "markedExamples": [
      "Noor oefent [[om de melodie te leren]].",
      "[[Na de deur gesloten te hebben]] loopt Ivo weg."
    ],
    "mistakes": "Zorg dat de verzwegen uitvoerder logisch past. Na gefietst te hebben stond de boom scheef geeft een verkeerde koppeling.",
    "exceptions": "Niet elke te-infinitiefgroep wordt in elke schoolmethode hetzelfde ontleed. Hier oefenen we duidelijke bijwoordelijke om-te-groepen.",
    "control": {
      "question": "Wie leert in: Noor oefent om het lied te leren?",
      "options": [
        "Noor",
        "het lied",
        "geen uitvoerder"
      ],
      "correct": 0,
      "feedback": "Het verzwegen onderwerp van leren is hier Noor, het onderwerp van de hoofdzin."
    }
  },
  "actief-passief": {
    "name": "Actief en passief",
    "definition": "In een actieve zin voert het onderwerp de handeling uit. In een passieve zin ondergaat het onderwerp de handeling.",
    "strategy": [
      "Zoek worden of zijn met een voltooid deelwoord. Controleer of er werkelijk een handeling in de lijdende vorm staat."
    ],
    "markedExamples": [
      "De bakker [[bakt]] het brood.",
      "Het brood [[wordt]] door de bakker [[gebakken]]."
    ],
    "mistakes": "Het onderwerp van de passieve zin is geen lijdend voorwerp.",
    "exceptions": "Niet elke combinatie met zijn is passief: zij is tevreden heeft een naamwoordelijk gezegde.",
    "control": {
      "question": "Wat is het onderwerp in: De fiets wordt door Noor hersteld?",
      "options": [
        "De fiets",
        "Noor",
        "hersteld"
      ],
      "correct": 0,
      "feedback": "De fiets past bij wordt en ondergaat de handeling. Door Noor noemt de handelende persoon."
    }
  },
  "naamwoordelijk": {
    "name": "Naamwoordelijk gezegde",
    "definition": "Een naamwoordelijk gezegde verbindt het onderwerp met een eigenschap, toestand of identiteit.",
    "strategy": [
      "Zoek het koppelwerkwoord en het naamwoordelijk deel samen."
    ],
    "markedExamples": [
      "De lucht [[is grijs]].",
      "Mijn oom [[wordt timmerman]]."
    ],
    "mistakes": "Neem het naamwoordelijk deel mee. Een vorm van zijn is niet automatisch een koppelwerkwoord.",
    "exceptions": "In de les is begonnen is is een hulpwerkwoord; in de les is nuttig een koppelwerkwoord.",
    "control": {
      "question": "Wat is het hele gezegde in: De soep is warm?",
      "options": [
        "is warm",
        "is",
        "warm"
      ],
      "correct": 0,
      "feedback": "Is koppelt het onderwerp aan warm. Beide delen vormen samen het naamwoordelijk gezegde."
    }
  },
  "voorzetsel-bepaling": {
    "name": "Voorzetselvoorwerp en bepalingen",
    "definition": "Een voorzetselvoorwerp sluit met een vast voorzetsel aan bij het werkwoord. Een bepaling geeft bijvoorbeeld tijd of plaats aan.",
    "strategy": [
      "Onderzoek de betekenis en de vaste verbinding: wachten op hulp tegenover wachten op het plein."
    ],
    "markedExamples": [
      "De reiziger wacht [[op nieuws]].",
      "De reiziger wacht [[op het perron]]."
    ],
    "mistakes": "Een voorzetsel alleen bewijst geen voorzetselvoorwerp. Het perron is hier een plaats.",
    "exceptions": "Sommige grensgevallen verschillen per schoolmethode. Een bijvoeglijke bepaling hoort bij een zelfstandig naamwoord: het huis met de luiken.",
    "control": {
      "question": "Welke groep is het voorzetselvoorwerp in: Ik reken op hulp in de klas?",
      "options": [
        "op hulp",
        "in de klas",
        "Ik"
      ],
      "correct": 0,
      "feedback": "Rekenen op vormt de vaste verbinding. In de klas geeft de plaats aan."
    }
  }
};
export function checkControl(lesson,choice) {
 if(!Number.isInteger(choice)||choice<0||choice>=lesson.control.options.length) throw Error("Kies een antwoord");
 return {correct:choice===lesson.control.correct, feedback:lesson.control.feedbackByChoice?.[choice] || lesson.control.feedback};
}
