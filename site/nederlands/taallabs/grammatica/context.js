// Elk fragment noemt de bedoeling. Per regel één afgebakende taak met een verklaring.
const data = {
  nl: [
    [
      ['Lees het lesrooster. Klik de persoonsvorm aan.','De les [begint] om negen uur.','Verander de tijd: de les begon. Begint verandert en is de persoonsvorm.'],
      ['Lees het winkelbericht. Klik het onderwerp aan.','[De] [winkel] sluit om vijf uur.','Wie of wat sluit? De winkel.'],
      ['Je leest een aankondiging. Klik het lijdend voorwerp aan.','De mentor bespreekt [het] [rooster].','Wat bespreekt de mentor? Het rooster.'],
      ['Lees het bericht bij de deur. Klik het voorzetsel aan.','Wacht [bij] de hoofdingang.','Bij geeft de plaats aan en is een voorzetsel.'],
      ['Lees de uitnodiging. Klik het bezittelijk voornaamwoord aan.','Neem [jouw] boek mee.','Jouw zegt van wie het boek is.'],
      ['Lees het bericht over een lokaal. Klik het bijvoeglijk naamwoord aan.','De [nieuwe] tafels staan klaar.','Nieuwe zegt iets over het zelfstandig naamwoord tafels.']
    ],
    [
      ['Corrigeer de persoonsvorm in het bericht. Oorspronkelijk: Morgen opent wij later.','Morgen ___ wij later.|openen|opent,openen,open','Morgen staat vooraan. Wij is meervoud, dus openen.'],
      ['De afspraak is vorige week gemaakt en afgerond. Kies het voltooid deelwoord.','We hebben de afspraak ___.|gemaakt|maakte,gemaakt,maken','Hebben combineer je hier met het voltooid deelwoord gemaakt.'],
      ['Schrijf een mededeling over één klas.','De klas ___ dinsdag een toets.|heeft|heb,hebben,heeft','Het onderwerp de klas is enkelvoud en derde persoon. Daarom heeft.'],
      ['De regel gaat over een afgerond moment gisteren. Kies de verleden tijd van lopen.','Gisteren ___ de kinderen samen naar huis.|liepen|lopen,liepen,gelopen','Liepen is de verleden tijd meervoud. De kinderen is het meervoudige onderwerp.'],
      ['Corrigeer: Wordt jij morgen gebeld?','___ jij morgen gebeld?|Word|Word,Wordt,Worden','Staat jij achter de persoonsvorm, dan gebruik je de ik-vorm: word.'],
      ['Corrigeer: Het gebeurd elke maandag.','Het ___ elke maandag.|gebeurt|gebeurd,gebeurt,gebeuren','Gebeurt is hier de persoonsvorm in de tegenwoordige tijd.']
    ],
    [
      ['Begin de mededeling met Morgen.','Morgen bezorgen we het~pakket.','Morgen vult plaats één. De persoonsvorm bezorgen volgt op plaats twee.'],
      ['Vraag beleefd naar de sluitingstijd. Begin met Kunt u.','Kunt~u~zeggen hoe~laat de~winkel sluit?','In hoe laat de winkel sluit staat de persoonsvorm in de bijzin achteraan.'],
      ['Begin met de volledige bijzin.','Omdat~de~trein~uitvalt, kom ik later.','De bijzin vóór de komma is het eerste zinsdeel. Daarna volgt de persoonsvorm kom.'],
      ['Begin met Ik bel, zet omdat direct daarna en eindig met is.','Ik~bel omdat mijn~fiets kapot is.','In de bijzin staat is achteraan.'],
      ['Maak een beleefde ja-neevraag. Begin met Wilt u.','Wilt u deze~bon bewaren?','Wilt staat vooraan, gevolgd door het onderwerp u.'],
      ['Begin het verslag met Gisteren en eindig met het geleende voorwerp.','Gisteren leende Sara een~boek.','Na gisteren komt in de hoofdzin leende. Het onderwerp Sara volgt daarna.']
    ]
  ],
  en: [
    [
      ['Lees een klasbericht. Klik het onderwerp aan.','[The] [teacher] opens the door at nine.','Wie opent de deur? The teacher is het onderwerp.'],
      ['Lees het lesrooster. Klik de persoonsvorm aan.','The lesson [starts] at nine.','Starts hoort bij the lesson en is de persoonsvorm.'],
      ['Lees een restaurantbericht. Klik het lijdend voorwerp aan.','The chef prepares [the] [soup].','Wat bereidt de kok? The soup is het lijdend voorwerp.'],
      ['Lees de route. Klik het voorzetsel aan.','Wait [at] the station.','At leidt de plaatsaanduiding at the station in.'],
      ['Lees de herinnering. Klik het bezittelijk voornaamwoord aan.','Bring [your] ticket.','Your geeft aan wiens kaartje het is.'],
      ['Lees de advertentie. Klik het bijvoeglijk naamwoord aan.','We sell [fresh] bread.','Fresh vertelt iets over bread.']
    ],
    [
      ['Corrigeer: She don’t work on Mondays.','She ___ work on Mondays.|doesn’t|don’t,doesn’t,isn’t','Bij she gebruik je doesn’t met de basisvorm work.'],
      ['Vertel over een vorige baan. Kies de vorm die past bij last year.','Last year I ___ in a library.|worked|work,have worked,worked','Bij een afgesloten tijdstip als last year past de past simple.'],
      ['Beschrijf wat er nu gebeurt.','Please be quiet. The class ___ a test right now.|is taking|takes,is taking,took','Right now en het verzoek om stil te zijn wijzen hier op een handeling die bezig is.'],
      ['Corrigeer de uitnodiging: Can you to come?','Can you ___ at eight?|come|to come,come,coming','Na can volgt de basisvorm zonder to.'],
      ['Corrigeer het bericht: I have saw your email.','I have ___ your email.|seen|saw,seen,see','Have combineer je met het voltooid deelwoord seen.'],
      ['Schrijf een vraag om hulp met een probleem.','Could you give me ___ advice?|some|an,a few,some','Advice is in deze betekenis ontelbaar. Some advice kan wel.']
    ],
    [
      ['Vraag indirect naar de vertrektijd. Begin met Do you know.','Do~you~know when the~train leaves?','In een indirecte vraag komt de gewone volgorde: the train leaves.'],
      ['Zet de tijd achteraan in het roosterbericht.','The~lesson starts at~nine.','Een gewone mededeling begint hier met onderwerp en persoonsvorm.'],
      ['Begin met I called because en eindig met was late.','I~called because my~bus was~late.','Because leidt de bijzin in. Daar blijven onderwerp en werkwoord in die volgorde.'],
      ['Vraag beleefd naar de rekening. Begin met Could en eindig met please.','Could I have the~bill please?','Could komt voor het onderwerp bij deze beleefde ja-neevraag.'],
      ['Schrijf de mededeling. Begin met We en zet elke zaterdag achteraan.','We meet at~the~library every~Saturday.','Het plaatsdeel staat vóór het tijddeel in deze gewone volgorde.'],
      ['Maak een ontkenning bij een afgeronde reis.','I did~not miss the~train.','Na did not staat miss in de basisvorm.']
    ]
  ],
  de: [
    [
      ['Lees een schoolbericht. Klik het onderwerp aan.','[Der] [Unterricht] beginnt um neun Uhr.','Wat begint? Der Unterricht staat in de nominatief.'],
      ['Lees het rooster. Klik de persoonsvorm aan.','Der Kurs [beginnt] um zehn Uhr.','Beginnt is de vervoegde werkwoordsvorm.'],
      ['Lees de bestelling. Klik het lijdend voorwerp aan.','Ich nehme [den] [Salat].','Wat neem ik? Den Salat staat in de accusatief.'],
      ['Lees de route. Klik het voorzetsel aan.','Wir warten [vor] dem Bahnhof.','Vor leidt hier een plaatsaanduiding in.'],
      ['Lees de herinnering. Klik het bezittelijk voornaamwoord aan.','Bring [deine] Fahrkarte mit.','Deine geeft aan wiens kaartje het is.'],
      ['Lees de advertentie. Klik het bijvoeglijk naamwoord aan.','Wir verkaufen [frisches] Brot.','Frisches zegt iets over Brot.']
    ],
    [
      ['Je meldt een vastgestelde plek. Corrigeer: Ich warte vor den Bahnhof.','Ich warte vor ___ Bahnhof.|dem|dem,den,der','Bij vor en plaats (wo?) staat de datief. Der Bahnhof wordt dem Bahnhof.'],
      ['Je schrijft op wat je vorige week hebt gedaan. Kies het hulpwerkwoord in het Perfekt.','Letzte Woche ___ wir nach Köln gefahren.|sind|haben,sind,werden','Bij een beweging naar een bestemming vormt fahren het Perfekt hier met sein.'],
      ['Corrigeer: Morgen kommen er später.','Morgen ___ er später.|kommt|komme,kommen,kommt','Het onderwerp er vraagt de vorm kommt, ook achter de persoonsvorm.'],
      ['Corrigeer: Sie hat das Buch lesen.','Sie hat das Buch ___.|gelesen|lesen,gelesen,las','In het Perfekt staat het voltooid deelwoord gelesen.'],
      ['Je beschrijft een plaats in het verleden. Kies het Präteritum van sein.','Gestern ___ ich zu Hause.|war|bin,war,gewesen','War is de verleden tijd enkelvoud van sein.'],
      ['Corrigeer het aankoopbericht: Ich kaufe der Mantel.','Ich kaufe ___ Mantel.|den|der,dem,den','Der Mantel is mannelijk en is hier het lijdend voorwerp. Daarom den.']
    ],
    [
      ['Begin de melding met Heute en eindig met het tijdstip.','Heute beginnt der~Kurs um~neun.','In de hoofdzin volgt de persoonsvorm op Heute.'],
      ['Maak de vraag aan de balie. Begin met Wissen Sie.','Wissen~Sie, wann der~Zug abfährt?','In de bijzin staat het vervoegde scheidbare werkwoord achteraan en aaneen: abfährt.'],
      ['Geef een reden na Ich rufe an en sluit af met de persoonsvorm.','Ich~rufe~an, weil der~Bus ausfällt.','Na weil volgt de bijzin met de persoonsvorm ausfällt aan het eind.'],
      ['Begin met Morgen en plaats an achteraan.','Morgen rufe ich dich an.','In een hoofdzin scheid je anrufen: rufe op plaats twee, an achteraan.'],
      ['Begin de ja-neevraag met Kann ich en eindig met het hele werkwoord.','Kann~ich die~Jacke umtauschen?','Kann staat vooraan. De infinitief umtauschen staat achteraan.'],
      ['Begin met Wir en eindig met vertrokken.','Wir sind um~zehn abgefahren.','In het Perfekt staat het hulpwerkwoord sind op plaats twee en abgefahren achteraan.']
    ]
  ],
  fr: [
    [
      ['Lees het rooster. Klik het onderwerp aan.','[Le] [cours] commence à neuf heures.','Wie of wat begint? Le cours is het onderwerp.'],
      ['Lees het lesbericht. Klik de persoonsvorm aan.','Le cours [commence] à dix heures.','Commence is de vervoegde vorm bij le cours.'],
      ['Lees de bestelling. Klik het lijdend voorwerp aan.','Je commande [la] [soupe].','Wat bestel ik? La soupe.'],
      ['Lees de route. Klik het voorzetsel aan.','On attend [devant] la gare.','Devant drukt een plaats uit en leidt devant la gare in.'],
      ['Lees de herinnering. Klik het bezittelijk voornaamwoord aan.','Prenez [votre] billet.','Votre geeft aan wiens kaartje het is.'],
      ['Lees de advertentie. Klik het bijvoeglijk naamwoord aan.','Nous vendons du pain [frais].','Frais zegt iets over pain.']
    ],
    [
      ['Corrigeer: Nous a terminé à midi.','Nous ___ terminé à midi.|avons|avons,a,ont','Nous vraagt de vorm avons. Terminé hoort bij het passé composé.'],
      ['Neem afscheid. Kies het voltooid deelwoord dat past bij het vrouwelijke onderwerp.','Elle est ___ à dix heures.|partie|partie,parti,partir','Met être past het voltooid deelwoord zich hier aan elle aan: partie.'],
      ['Vertel wat je vanavond gaat doen. Kies de futur proche van jouer.','Ce soir, je ___ dehors avec mes amis.|vais jouer|vais jouer,ai joué,joue','Futur proche: een vorm van aller + het hele werkwoord. Ce soir vraagt om de toekomst: je vais jouer.'],
      ['Corrigeer: Vous voulez prenez le train?','Vous voulez ___ le train?|prendre|prends,prendre,prenez','Na voulez staat hier de infinitief prendre.'],
      ['Corrigeer: Je ne ai pas mon billet.','Je ___ pas mon billet.|n’ai|n’ai,ne ai,ai ne','Ne wordt n’ vóór een klinker. Pas staat na het vervoegde werkwoord ai.'],
      ['Je bestelt beleefd. Corrigeer: Je voudrais un soupe.','Je voudrais ___ soupe.|une|un,une,des','Soupe is vrouwelijk en staat in het enkelvoud: une soupe.']
    ],
    [
      ['Begin het roosterbericht met Demain en eindig met het tijdstip.','Demain le~cours commence à~neuf~heures.','Na Demain blijft de volgorde onderwerp + persoonsvorm staan.'],
      ['Vraag beleefd naar een plaats. Begin met Vous savez.','Vous~savez où le~musée se~trouve?','In de indirecte vraag komt le musée vóór se trouve.'],
      ['Begin met Je téléphone en verbind de reden met parce que.','Je~téléphone parce~que mon~train est~en~retard.','Parce que leidt de reden in. Mon train staat vóór de persoonsvorm est.'],
      ['Maak een ontkenning. Begin met Je.','Je ne comprends pas la~question.','In standaard schrijftaal staan ne en pas rond comprends.'],
      ['Begin het reisverslag met Nous en eindig met de bestemming.','Nous avons pris le~train~pour~Lyon.','Het hulpwerkwoord avons staat vóór het deelwoord pris.'],
      ['Begin de vraag met Est-ce que en eindig met de dag.','Est-ce~que je peux venir jeudi?','Na est-ce que volgt onderwerp + persoonsvorm. Venir staat na peux.']
    ]
  ]
};

const indeling = [
  ['ontleed','klik','Herkennen','Zinsdelen en woordsoorten','Zoek eerst de persoonsvorm. Lees dan welk woord of zinsdeel je moet aanwijzen.'],
  ['redigeer','kies','Toepassen','Tijden en fouten verbeteren','Lees de bedoeling en kijk naar onderwerp, tijd en werkwoordsvorm.'],
  ['bouw','orden','Zelfstandig','Woordvolgorde in context','Gebruik alle blokjes. Let op de opgegeven eerste of laatste woorden en de plaats van de persoonsvorm.']
];
export function maakContext(taal) {
  const regels = {};
  const menu = data[taal];
  const stappen = indeling.map(([id,vorm,naam,kort,hint], i) => ({
    id, vorm, naam, kort, hint, vraag: kort,
    zinnen: menu[i].map(([vraag,bron,regel], j) => {
      const regelId = `${id}-${j}`;
      regels[regelId] = regel;
      const [zin,antwoord = '',opties = ''] = bron.split('|');
      return `${zin}|${antwoord}|${regelId}|${opties}|${vraag}`;
    })
  }));
  return {
    titel: 'Grammatica in context', regels, stappen,
    uitleg: {
      wat: 'Gebruik grammatica om een zin in een rooster, vraag of bericht goed te begrijpen en te formuleren.',
      voorbeelden: indeling.map(([id,vorm], i) => {
        const [vraag,bron,tekst] = menu[i][0];
        let [zin,antwoord] = bron.split('|');
        if (vorm === 'kies') zin = zin.replace('___',`[${antwoord}]`);
        return { zin: zin.replace(/~/g,' '), tekst: `${vraag} ${tekst}` };
      }),
      stappen: indeling.map(([, , , kort, hint]) => `<b>${kort}.</b> ${hint}`),
      letop: ['De opdracht geeft soms een begin, einde of bedoeling mee. Daardoor kan een zin die elders grammaticaal is hier een ander antwoord zijn.']
    }
  };
}
