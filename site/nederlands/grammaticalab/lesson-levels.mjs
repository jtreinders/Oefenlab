// Eigen didactische uitwerking van de aangeleverde inhoudskaart; geen boekcitaten.
import {theory} from './theory.mjs';
import {extensionTheory} from './theory-modules.mjs';
export const lessonLevels = {
  "pv": {
    "1F": {
      "examples": [
        "De hond [[blaft]] bij het hek.",
        "De klok [[loopt]] achter."
      ],
      "reason": "Verander de tijd: blaft wordt blafte, loopt wordt liep."
    },
    "2F": {
      "examples": [
        "Gisteren [[heeft]] de bakker brood gebakken.",
        "Morgen [[willen]] wij vertrekken."
      ],
      "reason": "De persoonsvorm verandert bij de tijdproef; het deelwoord of de infinitief blijft staan."
    },
    "3F": {
      "examples": [
        "Terwijl de regen viel, [[zocht]] de wandelaar een schuilplaats.",
        "Nadat de zaal was gesloten, [[gingen]] de bezoekers naar huis."
      ],
      "reason": "Zoek eerst de deelzinnen. Alleen de persoonsvorm van de hoofdzin is gemarkeerd; de bijzin heeft een eigen persoonsvorm."
    }
  },
  "wg": {
    "1F": {
      "examples": [
        "De verpleegkundige [[helpt]] de patiënt.",
        "De bus [[stopt]] bij het plein."
      ],
      "reason": "In deze enkelvoudige zinnen is de persoonsvorm ook het hele werkwoordelijk gezegde."
    },
    "2F": {
      "examples": [
        "De mus [[heeft]] een nest [[gebouwd]].",
        "Wij [[zullen]] de route [[verkennen]]."
      ],
      "reason": "Hulpwerkwoord en hoofdwerkwoord horen samen bij het werkwoordelijk gezegde, ook als ze uit elkaar staan."
    },
    "3F": {
      "examples": [
        "Omdat het koud was, [[heeft]] de buurman het raam [[gesloten]].",
        "De reiziger [[wil]] zijn koffer [[pakken]] voordat de taxi komt."
      ],
      "reason": "Neem alleen de werkwoorden uit de hoofdzin mee. Het gezegde van de bijzin hoort bij een andere deelzin."
    }
  },
  "og": {
    "1F": {
      "examples": [
        "[[De bakker]] [[kneedt]] het deeg.",
        "[[Een vogel]] [[zingt]] in de tuin."
      ],
      "reason": "De eerste markering is het onderwerp, de tweede het gezegde. Verander het onderwerp van enkelvoud naar meervoud om de overeenkomst te horen."
    },
    "2F": {
      "examples": [
        "Vandaag [[hebben]] [[de vrijwilligers]] het plein [[geveegd]].",
        "Morgen [[zal]] [[mijn zus]] naar huis [[reizen]]."
      ],
      "reason": "Het onderwerp hoeft niet vooraan te staan. Het gezegde kan uit losse delen bestaan."
    },
    "3F": {
      "examples": [
        "Terwijl de bezoekers wachten, [[heeft]] [[de gids]] de kaart [[gepakt]].",
        "Nadat de storm was gaan liggen, [[verliet]] [[de veerboot]] de haven."
      ],
      "reason": "Ontleed elke deelzin apart. Hier zijn alleen onderwerp en gezegde van de hoofdzin gemarkeerd."
    }
  },
  "lv": {
    "1F": {
      "examples": [
        "De hond pakt [[de bal]].",
        "De schilder opent [[het raam]]."
      ],
      "reason": "Zoek eerst onderwerp en gezegde. De gemarkeerde groep noemt wat wordt gepakt of geopend."
    },
    "2F": {
      "examples": [
        "Gisteren heeft de kok [[een maaltijd]] bereid.",
        "De toerist wil [[het museum]] bezoeken."
      ],
      "reason": "Selecteer de hele aanvulling bij het werkwoord, inclusief het lidwoord. De vooropstaande tijd is geen lijdend voorwerp."
    },
    "3F": {
      "examples": [
        "Nadat de fotograaf de camera pakte, maakte zij [[een portret]].",
        "Hoewel de wind toenam, sloot de conciërge [[de deur]]."
      ],
      "reason": "De voorwerpen van de bijzinnen horen niet bij het antwoord voor de hoofdzin. De volledige groep in de hoofdzin wel."
    }
  },
  "mv": {
    "1F": {
      "examples": [
        "De postbode geeft [[de buurman]] een pakket.",
        "De kok toont [[de gasten]] het menu."
      ],
      "reason": "De gemarkeerde persoon of groep ontvangt iets of krijgt iets te zien."
    },
    "2F": {
      "examples": [
        "Gisteren heeft de tante [[haar neef]] een kaart gestuurd.",
        "De muzikant wil [[zijn vriend]] een instrument lenen."
      ],
      "reason": "Het voorwerp dat wordt verstuurd of uitgeleend is het lijdend voorwerp. De ontvanger is het meewerkend voorwerp."
    },
    "3F": {
      "examples": [
        "Terwijl de klas wacht, geeft de mentor [[de leerling]] een brief.",
        "Nadat de pakjes waren gesorteerd, bracht de postbode [[de bewoner]] een doos."
      ],
      "reason": "De ontvanger staat in de gevraagde hoofdzin. Een persoon in een andere deelzin is niet automatisch meewerkend voorwerp."
    }
  },
  "zn": {
    "1F": {
      "examples": [
        "De [[hond]] zoekt een [[bal]].",
        "Een [[schip]] verlaat de [[haven]]."
      ],
      "reason": "Deze woorden noemen een dier, ding of plaats. Lidwoorden horen niet bij de selectie."
    },
    "2F": {
      "examples": [
        "[[Lotte]] voelt [[opluchting]].",
        "Het [[zwemmen]] kost [[energie]]."
      ],
      "reason": "Ook eigennamen en woorden voor gevoelens of begrippen zijn zelfstandige naamwoorden. Zwemmen is hier zelfstandig gebruikt."
    },
    "3F": {
      "examples": [
        "Omdat de [[brug]] dicht is, kiest de [[chauffeur]] een andere [[route]].",
        "Het [[lezen]] van de [[brief]] gaf [[Noor]] [[hoop]]."
      ],
      "reason": "Benoem de woorden in de hele zin. Een infinitief kan zelfstandig gebruikt worden. In het tweede voorbeeld is hoop ook een zelfstandig naamwoord."
    }
  },
  "lw": {
    "1F": {
      "examples": [
        "[[De]] boot ligt bij [[een]] steiger.",
        "[[Het]] kind tekent [[een]] huis."
      ],
      "reason": "De, het en een horen hier bij zelfstandige naamwoorden."
    },
    "2F": {
      "examples": [
        "[[De]] smalle straat leidt naar [[het]] plein.",
        "Mijn broer koopt [[een]] kaart."
      ],
      "reason": "Een kenmerk kan tussen lidwoord en zelfstandig naamwoord staan. Mijn is een bezittelijk voornaamwoord."
    },
    "3F": {
      "examples": [
        "Het waait langs [[de]] kust.",
        "Zij heeft één kaart en [[een]] pen."
      ],
      "reason": "Het in Het waait is een voornaamwoord; één geeft hier een aantal aan. Alleen de gemarkeerde woorden zijn lidwoorden."
    }
  },
  "bn": {
    "1F": {
      "examples": [
        "De [[lege]] doos staat klaar.",
        "Een [[smalle]] gang leidt naar de tuin."
      ],
      "reason": "De gemarkeerde woorden noemen kenmerken van de doos en de gang."
    },
    "2F": {
      "examples": [
        "De [[warme]] soep staat op de [[houten]] tafel.",
        "De [[ronde]] klok hangt naast het [[open]] raam."
      ],
      "reason": "Een bijvoeglijk naamwoord noemt een kenmerk van een zelfstandig naamwoord. Houten is een stoffelijk bijvoeglijk naamwoord."
    },
    "3F": {
      "examples": [
        "De [[nieuwe]] brug is [[stevig]].",
        "De [[snelle]] fietser rijdt snel."
      ],
      "reason": "Ook stevig na een koppelwerkwoord is een bijvoeglijk naamwoord. Snel bij rijdt zegt iets over de handeling en is een bijwoord. De oefenbank gebruikt momenteel vooral kenmerken vóór het zelfstandig naamwoord."
    }
  },
  "vn": {
    "1F": {
      "examples": [
        "[[Ik]] geef [[jou]] de sleutel.",
        "[[Mijn]] fiets staat naast [[jouw]] tas."
      ],
      "reason": "Ik en jou zijn persoonlijke voornaamwoorden; mijn en jouw geven bezit aan."
    },
    "2F": {
      "examples": [
        "[[Zijn]] broer wacht; [[hij]] heeft haast.",
        "[[Wij]] laten [[onze]] kaarten zien."
      ],
      "reason": "Bepaal de woordsoort uit de context. Zijn vóór broer is bezittelijk; een vorm van het werkwoord zijn heeft een andere functie."
    },
    "3F": {
      "examples": [
        "De brief ligt klaar; [[die]] gaat morgen op de post.",
        "Het pakket is ingepakt; [[dat]] mag mee."
      ],
      "reason": "Die verwijst naar de brief en dat naar het pakket. Hier staan ze zelfstandig als aanwijzend voornaamwoord; zij leiden geen betrekkelijke bijzin in."
    }
  }
};
export const levelDescriptions = {'1F':'Herkennen met een korte zin','2F':'Toepassen bij een andere volgorde of vorm','3F':'Beredeneren met deelzinnen en uitzonderingen'};
const labels={pv:'de persoonsvorm',wg:'het werkwoordelijk gezegde',og:'onderwerp en gezegde',lv:'het lijdend voorwerp',mv:'het meewerkend voorwerp',zn:'zelfstandige naamwoorden',lw:'lidwoorden',bn:'bijvoeglijke naamwoorden',vn:'voornaamwoorden'};
const reasoning={
 pv:['Waarom is alleen zocht in het eerste voorbeeld gemarkeerd?','De hoofdzin en de bijzin hebben elk een eigen persoonsvorm.','Een zin kan maar één persoonsvorm hebben.','Alle werkwoorden zijn samen één persoonsvorm.'],
 wg:['Waarom hoort was uit de bijzin niet bij het gemarkeerde gezegde?','Een gezegde hoort bij één deelzin; de hoofdzin wordt apart ontleed.','Was is nooit een werkwoord.','Alleen het laatste werkwoord hoort bij het gezegde.'],
 og:['Waarom horen de bezoekers niet bij het gemarkeerde onderwerp?','De bezoekers is onderwerp van de bijzin; de gids hoort bij de hoofdzin.','Een onderwerp mag nooit uit meer woorden bestaan.','Het onderwerp is altijd het eerste zinsdeel van de hele zin.'],
 lv:['Waarom is de camera in het eerste voorbeeld niet gemarkeerd?','De camera hoort als voorwerp bij de bijzin; de vraag gaat over de hoofdzin.','Een camera kan nooit lijdend voorwerp zijn.','Alle groepen met een lidwoord zijn samen één lijdend voorwerp.'],
 mv:['Waarom is de leerling in het eerste voorbeeld gemarkeerd?','De leerling ontvangt de brief in de hoofdzin.','Elke persoon na een werkwoord is meewerkend voorwerp.','Een ontvanger is altijd het onderwerp.'],
 zn:['Waarom is lezen in het tweede voorbeeld een zelfstandig naamwoord?','Het woord noemt hier de activiteit en wordt zelfstandig gebruikt.','Elke infinitief is altijd een zelfstandig naamwoord.','Na het staat altijd een bijvoeglijk naamwoord.'],
 lw:['Waarom is Het aan het begin van Het waait niet gemarkeerd?','Het hoort hier niet als lidwoord bij een zelfstandig naamwoord.','Een lidwoord mag nooit aan het begin van een zin staan.','Het kan nooit een lidwoord zijn.'],
 bn:['Waarom is stevig wel en het laatste snel niet gemarkeerd?','Stevig noemt een kenmerk van de brug; snel bij rijdt zegt iets over de handeling.','Alle woorden na een werkwoord zijn bijvoeglijke naamwoorden.','Een bijvoeglijk naamwoord staat altijd vlak vóór een zelfstandig naamwoord.'],
 vn:['Waarom is die in het eerste voorbeeld aanwijzend?','Die staat hier zelfstandig en verwijst terug naar de brief.','Die is altijd betrekkelijk, ongeacht de zin.','Die is een lidwoord omdat brief een de-woord is.'],
};
export function lessonFor(topic,level='1F') {
 const base=theory[topic]||extensionTheory[topic];
 if(!base)throw Error('Onbekende uitleg');
 if(!Object.hasOwn(levelDescriptions,level))throw Error('Onbekend uitlegniveau');
 const tier=lessonLevels[topic]?.[level];if(!tier)return base;
 const marked=tier.examples[0], pieces=[...marked.matchAll(/\[\[(.*?)\]\]/g)].map(m=>m[1]);
 const plain=marked.replace(/\[\[|\]\]/g,''), good=pieces.join(' · ');
 // 1F behoudt de bestaande controlevraag; hogere niveaus vragen toepassing/beredenering.
 let control=level==='1F'?base.control:{
  question:`Welke selectie past bij ${labels[topic]} in: ${plain}`,
  options:[good,plain.replace(/[.!?]$/,''),'Er zijn geen passende woorden.'],correct:0,
  feedback:tier.reason,
  feedbackByChoice:[tier.reason,`Je koos de hele zin. Neem alleen de gevraagde woorden of woordgroepen mee. ${tier.reason}`,`Er zijn hier wel passende woorden. ${tier.reason}`],
 };
 if(level==='3F'){
  const [question,...options]=reasoning[topic];
  control={question,options,correct:0,feedback:tier.reason,feedbackByChoice:[options[0]+' '+tier.reason,'Deze algemene regel klopt hier niet. '+options[0],'Deze aanpak leidt tot een verkeerde ontleding. '+options[0]]};
 }
 return {...base,markedExamples:tier.examples,exampleReason:tier.reason,control,level,levelDescription:levelDescriptions[level]};
}
