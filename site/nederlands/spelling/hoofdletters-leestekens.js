// Lab "Hoofdletters en leestekens". Eigen zinnen (geschreven voor Oefenlab, 2026). Zie taallab.js voor de notatie.
import HULP from './hulp/hoofdletters-leestekens.js';

export default {
  hulp: HULP,
  titel: 'Hoofdletters en leestekens',
  regels: {
    begin: 'Elke zin begint met een <b>hoofdletter</b>.',
    naam: 'Het eerste woord van de zin en <b>namen</b> (van personen, plaatsen, straten, merken en evenementen) krijgen een hoofdletter.',
    afgeleid: 'Woorden die van een <b>naam</b> komen, krijgen ook een hoofdletter: Engelse drop, Zuid-Hollandse steden. En natuurlijk het eerste woord van de zin.',
    s: 'Begint de zin met <b>’s</b>? Dan krijgt het <b>volgende woord</b> de hoofdletter: ’s Morgens.',
    tussen: 'Een <b>tussenvoegsel</b> (van, de, van der) krijgt een hoofdletter als er geen voornaam of voorletter voor staat: mevrouw Van der Vlis, maar Martine van der Vlis.',
    klein: 'Dagen, maanden, seizoenen en windstreken schrijf je met een <b>kleine letter</b>: vrijdag, juli, herfst, zuidwest.',
    punt: 'Na een gewone zin zet je een <b>punt</b>.',
    vraag: 'Na een vraag zet je een <b>vraagteken</b>.',
    uitroep: 'Met een <b>uitroepteken</b> geef je een zin extra nadruk.',
    nadruk: 'Met een <b>uitroepteken</b> geef je de zin extra nadruk. Een <b>punt</b> mag hier ook: allebei is goed.'
  },
  uitleg: {
    wat: 'Met <b>hoofdletters</b> en <b>leestekens</b> maak je een tekst beter leesbaar. Elke zin begint met een hoofdletter en eindigt met een <b>punt</b>, <b>vraagteken</b> of <b>uitroepteken</b>.',
    tabel: [['hoofdletter', 'begin van de zin', 'Wat gaan we doen?'], ['hoofdletter', 'namen', 'Bjorn, Tilburg, Hoofdstraat'], ['hoofdletter', 'van een naam afgeleid', 'Engelse drop'], ['’s', 'volgende woord', '’s Avonds lees ik.'], ['kleine letter', 'dagen, maanden, seizoenen, windstreken', 'vrijdag, juli, herfst, noord'], ['. ? !', 'gewone zin, vraag, nadruk', 'Ik kom. Kom je? Wat leuk!']],
    stappen: ['Begin elke zin met een hoofdletter. Begint de zin met ’s? Dan krijgt het volgende woord de hoofdletter.', 'Geef namen en woorden die van een naam komen een hoofdletter.', 'Schrijf dagen, maanden, seizoenen en windstreken met een kleine letter.', 'Sluit af met een punt, vraagteken of uitroepteken. Gebruik er maar één.'],
    letop: ['Tussenvoegsels: <i>mevrouw Van der Vlis</i>, maar <i>Martine van der Vlis</i> en <i>M. van der Vlis</i>.', 'In een nette tekst zet je geen twee leestekens na elkaar, zoals <i>?!</i> of <i>!!</i>.', 'Talen krijgen een hoofdletter: <i>Frans, Engels</i>.'],
    voorbeelden: [
      { id: 'vb-bjorn', zin: '[Bjorn] woont in [Tilburg].', tekst: '<b>Bjorn</b> begint de zin en is een naam. <b>Tilburg</b> is de naam van een plaats.' },
      { id: 'vb-morgens', zin: '’s [Morgens] eet ik yoghurt.', tekst: 'De zin begint met ’s. Daarom krijgt <b>Morgens</b> de hoofdletter.' },
      { id: 'vb-engelse', zin: 'Ik koop [Engelse] drop.', tekst: '<b>Engelse</b> komt van de naam Engeland. Daarom een hoofdletter.' },
      { id: 'vb-juli', zin: 'Wij gaan in [juli] op vakantie.', tekst: 'Maanden schrijf je met een <b>kleine letter</b>: juli.' },
      { id: 'vb-van', zin: 'Ik heb les van mevrouw [Van] der Vlis.', tekst: 'Er staat geen voornaam voor. Het eerste tussenvoegsel krijgt dan een hoofdletter: <b>Van</b> der Vlis.' }
    ]
  },
  stappen: [
    { id: 'klik', vorm: 'klik', naam: 'Herkennen', kort: 'Welke woorden krijgen een hoofdletter?', vraag: 'In deze zin staat geen enkele hoofdletter. Klik alle woorden aan die een hoofdletter moeten krijgen.', hint: 'Denk aan het begin van de zin, namen en woorden die van een naam komen.',
      zinnen: ['[gisteren] fietste [sanne] naar [deventer].||naam', '[mijn] broer woont in [rotterdam].||naam', '[wij] gaan zaterdag naar [lowlands].||naam', '[ik] eet graag [franse] kaas.||afgeleid', '’s [avonds] kijk ik een serie.||s', '[op] woensdag heb ik geen school.||begin', '[ahmed] leert [spaans] op school.||afgeleid', '[in] de zomer zwemmen we in de zee.||begin', '[de] winkel ligt in de [kerkstraat].||naam', '’s [middags] eten we een boterham.||s', '[mevrouw] [van] [dijk] is onze mentor.||tussen', '[mijn] verjaardag is in maart.||begin', '[ik] heb een brief van [lisa] de [jong] gekregen.||tussen', '[we] rijden naar het noorden van [friesland].||naam', '[zij] houdt van [italiaans] eten.||afgeleid', '[jesse] en [noor] wonen in [assen].||naam', '[in] december is het vaak koud.||begin', '[de] [noordzee] is erg wild vandaag.||naam', '’s [nachts] slaap ik met het raam open.||s', '[ik] ga met de trein naar [maastricht].||naam', '[meneer] [de] [boer] geeft ons wiskunde.||tussen', '[mijn] tante komt uit [zuid-afrika].||naam', '[het] [nederlands] elftal speelt vanavond.||afgeleid', '[op] vrijdag ga ik naar oma.||begin'] },
    { id: 'kies', vorm: 'kies', naam: 'Kiezen', kort: 'Kies het goede leesteken of de goede schrijfwijze.', vraag: 'Wat is goed?', hint: 'Is het een gewone zin, een vraag of een zin met nadruk? Is het een naam, of een dag, maand of seizoen?',
      zinnen: ['Ga je morgen mee naar het strand___|?|vraag|.,!,?', 'Ik woon in een klein dorp___|.|punt|?,!,.', 'Wat een mooie tekening___|!|uitroep|.,!,?', 'Hoe laat begint de film___|?|vraag|.,!,?', 'Mijn broer speelt op een voetbalclub___|.|punt|?,!,.', 'Pas op, de grond is glad___|!|nadruk|?,!', 'Waar heb je je fiets neergezet___|?|vraag|.,?,!', 'Wij eten vanavond pannenkoeken___|.|punt|.,?,!', 'Mijn verjaardag is in ___.|mei|klein|Mei,mei', 'Ik ga naar de markt op ___.|zaterdag|klein|Zaterdag,zaterdag', 'Wij wonen in ___.|Groningen|naam|Groningen,groningen', 'Mijn vriendin heet ___.|Yara|naam|yara,Yara', 'In de ___ vallen de bladeren.|herfst|klein|Herfst,herfst', 'Ik koop ___ kaas.|Hollandse|afgeleid|hollandse,Hollandse', '___ lees ik een boek.|’s Avonds|s|’S avonds,’s avonds,’s Avonds', 'Wij hebben les van meneer ___.|Van Dam|tussen|Van Dam,van Dam', 'Mijn mentor heet Femke ___.|van Dam|tussen|van Dam,Van Dam', 'De wind komt uit het ___.|westen|klein|westen,Westen', 'Op school leer ik ___.|Duits|afgeleid|duits,Duits', 'Wat ben je laat___|!|nadruk|!,?', 'Mag ik even jouw pen lenen___|?|vraag|.,!,?', 'Ik woon in de ___.|Dorpsstraat|naam|Dorpsstraat,dorpsstraat', 'Mijn oma komt in ___.|augustus|klein|augustus,Augustus', 'We gaan op vakantie naar ___.|Frankrijk|naam|Frankrijk,frankrijk'] },
    { id: 'vul', vorm: 'vul', exact: true, naam: 'Invullen', kort: 'Typ het woord met de goede hoofdletter.', vraag: 'Typ het woord of de woorden tussen haakjes. Let op de hoofdletters: hier tellen ze wel mee.', hint: 'Begin van de zin? Een naam? Of een dag, maand, seizoen of windstreek?',
      zinnen: ['Mijn oom woont in ___. (zwolle)|Zwolle|naam', '___ gaat elke dag naar de sportschool. (daan)|Daan|naam', 'Wij gaan in ___ naar de camping. (juni)|juni|klein', '___ drink ik thee. (’s morgens)|’s Morgens|s', 'Ik heb een vriendin uit ___. (belgië)|België|naam', 'Op ___ heb ik gym. (dinsdag)|dinsdag|klein', 'Hij spreekt goed ___. (engels)|Engels|afgeleid', 'Wij hebben Nederlands van mevrouw ___. (de wit)|De Wit|tussen', 'Mijn buurman heet Sem ___. (van der berg)|van der Berg|tussen', 'In de ___ gaan we schaatsen. (winter)|winter|klein', 'Ik koop ___ wafels. (belgische)|Belgische|afgeleid', '___ is de hoofdstad van Nederland. (amsterdam)|Amsterdam|naam', 'Ik woon in de ___. (kastanjelaan)|Kastanjelaan|naam', '___ slaap ik heel diep. (’s nachts)|’s Nachts|s', 'De zon komt op in het ___. (oosten)|oosten|klein', 'Wij gaan naar ___. (de efteling)|de Efteling|naam', 'Mijn verjaardag is op ___. (12 april)|12 april|klein', 'Zij heeft een ___ moeder. (marokkaanse)|Marokkaanse|afgeleid', 'Ik heb gebeld met meneer ___. (van leeuwen)|Van Leeuwen|tussen', '___ is mijn favoriete dag. (zondag)|Zondag|begin', '___ fietsen we naar huis. (’s middags)|’s Middags|s', 'Wij varen over de ___. (waddenzee)|Waddenzee|naam', 'Ik zit op school in ___. (eindhoven)|Eindhoven|naam', 'Tom ___ is mijn neef. (de graaf)|de Graaf|tussen'] }
  ]
};
