#!/usr/bin/env python3
"""Bouwt de pagina's van de kleine grammaticalabs (Engels, Frans, Duits) en de spellinglabs (Nederlands).

    python3 bronnen/taallab/bouw.py           # schrijft de html-bestanden
    python3 bronnen/taallab/bouw.py --check   # controleert of ze actueel zijn

Een lab = <vak>/<map>/<lab>.html (map: grammatica, bij Nederlands spelling) (hier gebouwd) + <lab>.js (uitleg en zinnen, met de hand geschreven).
De motor staat in site/gedeeld/taallab.js en taallab.css. Een nieuw lab: voeg het toe aan LABS, schrijf <lab>.js,
bouw, en zet een tegel in site/onderdelen.js.

Per taal bouwt dit ook <vak>/<map>/index.html: Grammatica: alles (Nederlands: Spelling: alles), met alle onderdelen en een keuzelijst.
Een nieuw lab komt daar vanzelf bij.
"""
import re
import sys
import sys as _sys_over; from pathlib import Path as _P_over  # blok 'Over dit onderdeel' (tools/over_onderdeel.py)
_sys_over.path[:0] = [str(p / 'tools') for p in [_P_over(__file__).resolve().parents[2], *[_P_over.cwd(), *_P_over.cwd().parents]] if (p / 'tools/over_onderdeel.py').is_file()][:1]
from over_onderdeel import voeg_toe as over_onderdeel
from pathlib import Path

SITE = Path(__file__).resolve().parents[2] / 'site'

INVULLEN = 'Hoofdletters en extra spaties tellen niet mee. Een spelfout telt wel als fout, ook een vergeten accent of umlaut; de feedback laat het goede antwoord zien.'

# Voorleesstem per taal (bronnen/taallab/bouw-audio.mjs).
STEMNAAM = {'en': 'Cori (Brits-Engels, CC-BY 4.0)', 'fr': 'Siwis (CC-BY 4.0)', 'de': 'Thorsten (CC0)', 'nl': 'Pim (CC0)'}


def voorlezen(t):
    return (f'\n    <p><b>Voorlezen.</b> Na het antwoord kan de leerling de goede zin beluisteren. Ook de voorbeelden in Uitleg hebben een luisterknop. '
            f'De stem is <a href="https://github.com/rhasspy/piper">Piper</a> · {STEMNAAM[t["taal"]]}: een computerstem, vooraf opgenomen. Er wordt niets verstuurd.</p>')


def _taal(taal, bijv, naam):
    return {'taal': taal, 'bijv': bijv, 'naam': naam, 'map': 'grammatica', 'sub': f'{bijv} grammatica', 'van': 'de grammatica',
            'alles': 'Grammatica: alles', 'alles_van': f'de {bijv.lower()} grammatica', 'andere': f'de {bijv} grammatica', 'invullen': INVULLEN}

TALEN = {
    'engels': _taal('en', 'Engelse', 'Engels'),
    'frans': _taal('fr', 'Franse', 'Frans'),
    'duits': _taal('de', 'Duitse', 'Duits'),
    # Nederlands: werkwoordspelling, spelling, grammatica (leerjaar 2), formuleren en stijl, in de map spelling/ (de woordsoorten en zinsdelen van leerjaar 1 staan in het Grammaticalab).
    'nederlands': {'taal': 'nl', 'bijv': 'Nederlandse', 'naam': 'Nederlands', 'map': 'spelling', 'sub': 'Spelling, grammatica en stijl', 'van': 'spelling, grammatica en stijl',
                   'alles': 'Spelling, grammatica en stijl: alles', 'alles_van': 'werkwoordspelling, spelling, grammatica, formuleren en stijl', 'andere': 'spelling, grammatica en stijl',
                   'invullen': 'Extra spaties tellen niet mee. Hoofdletters tellen niet mee, behalve bij het onderdeel Hoofdletters en leestekens. Een spelfout telt als fout; de feedback laat het goede antwoord en de regel zien.'},
}

# Onderdelen die geen spelling of grammatica zijn en alleen keuzevragen hebben (kwaliteitsronde r4, 14-12-2026):
# een eigen onderwerp in de kop en een docenttekst die beschrijft wat er echt in zit.
EIGEN = {
    ('nederlands', 'bronnen-en-reclame'): {
        'sub': 'Lezen en media',
        'opbouw': 'Voor leerjaar 1 en 2. De leerling wijst een aanwijzing in een bron aan en onderbouwt daarna een oordeel. '
                  'Oefenen heeft een ronde met zes verschillende bronnen. Laat op het bord zien hoe dezelfde datum voor twee '
                  'onderzoeksvragen iets anders kan betekenen. Laat leerlingen daarna een eigen bericht controleren.',
        'bronkaarten': True,
        'css': 'bronkaarten/bronnen-en-reclame-kaarten.css',
    },
    ('nederlands', 'zakelijke-email'): {
        'sub': 'Schrijven',
        'css': 'zakelijke-email.css',
        'opbouw': 'Eén onderdeel over schrijven, voor leerjaar 1. Uitleg geeft de onderdelen van een zakelijke e-mail en een stappenplan. '
                  'Oefenen heeft drie keuzerondes en een korte ronde waarin de leerling tekstblokken tot een mail ordent. '
                  'In Uitleg kan de leerling ook één informele zin zelf herschrijven en met een voorbeeld vergelijken. '
                  'Na een fout krijgt de leerling een hint en één nieuwe poging (niet bij een keuze uit twee). Vrij proberen geeft dezelfde soort vragen, zonder beoordeling.'},
    ('nederlands', 'schooltaalwoorden'): {
        'sub': 'Woordenschat en schooltaal',
        'opbouw': 'Eén onderdeel over schooltaal, voor leerjaar 1. Uitleg geeft de opdrachtwoorden en begrippen met voorbeelden. '
                  'Oefenen heeft drie stappen, alle drie met keuzevragen: wat betekent het woord, wat vraagt de toetsvraag, en welk woord past. In stap 2 kiest de leerling ook welk antwoord een oorzaak geeft. '
                  'Een ronde is tien zinnen; acht zonder fout is <i>gehaald</i>. '
                  'Na een fout krijgt de leerling een hint en één nieuwe poging (niet bij een keuze uit twee). Vrij proberen geeft dezelfde soort vragen, zonder beoordeling.'},
}

# Labs waar hoofdletters wél meetellen (exact: true in <lab>.js): eigen tekst bij Invullen.
INVULLEN_LAB = {('duits', 'hoofdletters-umlaut'): 'Hoofdletters, puntjes en ß tellen hier mee: dat is wat de leerling oefent. Extra spaties tellen niet mee. De feedback laat het goede antwoord zien.'}

# vak, bestandsnaam, groep, korte titel (kop en navigatie), ondertitel, beschrijving
LABS = [
    ('engels', 'to-be', 'Werkwoorden', 'to be', 'am, is, are', 'Oefen de vormen van to be: kies en typ am, is of are in Engelse zinnen. Met uitleg en drie stappen.'),
    ('engels', 'present-simple-s', 'Werkwoorden', 'Present simple', 'he, she, it + s', 'Oefen de present simple: wanneer krijgt het werkwoord een -s? Met uitleg en drie stappen.'),
    ('engels', 'a-an', 'Woordsoorten', 'a of an', 'het onbepaalde lidwoord', 'Oefen a en an in Engelse zinnen: kijk naar de klank van het volgende woord. Met uitleg en drie stappen.'),
    ('frans', 'lidwoorden', 'Woordsoorten', 'Lidwoorden', 'le, la, les, un, une, des', 'Oefen de Franse lidwoorden le, la, l’, les, un, une en des. Met uitleg en drie stappen.'),
    ('frans', 'etre', 'Werkwoorden', 'être', 'je suis, tu es, il est', 'Oefen het Franse werkwoord être: suis, es, est, sommes, êtes en sont. Met uitleg en drie stappen.'),
    ('frans', 'avoir', 'Werkwoorden', 'avoir', 'j’ai, tu as, il a', 'Oefen het Franse werkwoord avoir: ai, as, a, avons, avez en ont. Met uitleg en drie stappen.'),
    ('frans', 'werkwoorden-er', 'Werkwoorden', 'Werkwoorden op -er', 'parler, jouer, aimer', 'Oefen de Franse werkwoorden op -er in de tegenwoordige tijd: stam en uitgang. Met uitleg en drie stappen.'),
    ('frans', 'aller-faire', 'Werkwoorden', 'aller en faire', 'je vais, je fais', 'Oefen de Franse werkwoorden aller en faire in de tegenwoordige tijd. Met uitleg en drie stappen.'),
    ('frans', 'ontkenning', 'Zinsbouw', 'Ontkenning', 'ne … pas', 'Oefen de Franse ontkenning met ne en pas: waar staan ze en wanneer wordt het n’? Met uitleg en drie stappen.'),
    ('duits', 'lidwoorden', 'Woordsoorten', 'Lidwoorden', 'der, die, das, ein, eine', 'Oefen de Duitse lidwoorden der, die, das, ein en eine. Met uitleg en drie stappen.'),
    ('duits', 'sein-haben', 'Werkwoorden', 'sein en haben', 'ich bin, ich habe', 'Oefen de Duitse werkwoorden sein en haben in de tegenwoordige tijd. Met uitleg en drie stappen.'),
    ('duits', 'praesens', 'Werkwoorden', 'Präsens', 'regelmatige werkwoorden', 'Oefen het Duitse Präsens van regelmatige werkwoorden: stam en uitgang. Met uitleg en drie stappen.'),
    ('duits', 'sterke-werkwoorden', 'Werkwoorden', 'Sterke werkwoorden', 'fahren → er fährt', 'Oefen Duitse sterke werkwoorden met klinkerwissel: fährt, gibt, liest. Met uitleg en drie stappen.'),
    ('duits', 'modale-werkwoorden', 'Werkwoorden', 'Modale werkwoorden', 'können, müssen, wollen', 'Oefen de Duitse modale werkwoorden können, müssen, wollen, dürfen en sollen. Met uitleg en drie stappen.'),
    ('duits', 'scheidbare-werkwoorden', 'Zinsbouw', 'Scheidbare werkwoorden', 'aufstehen → ich stehe auf', 'Oefen Duitse scheidbare werkwoorden: het voorvoegsel gaat naar het einde van de zin. Met uitleg en drie stappen.'),
    ('engels', 'have-got', 'Werkwoorden', 'have got', 'have got, has got', 'Oefen have got en has got in Engelse zinnen, ook in vragen en ontkenningen. Met uitleg en drie stappen.'),
    ('engels', 'present-simple-vragen', 'Werkwoorden', 'Vragen en ontkenningen', 'do, does, don’t, doesn’t', 'Oefen vragen en ontkenningen in de present simple met do, does, don’t en doesn’t. Met uitleg en drie stappen.'),
    ('engels', 'present-continuous', 'Werkwoorden', 'Present continuous', 'am/is/are + -ing', 'Oefen de present continuous: am, is of are met een werkwoord op -ing. Met uitleg en drie stappen.'),
    ('engels', 'simple-of-continuous', 'Werkwoorden', 'Simple of continuous?', 'altijd of nu', 'Oefen het verschil tussen present simple en present continuous: gewoonte of nu bezig. Met uitleg en drie stappen.'),
    ('engels', 'past-simple-regelmatig', 'Werkwoorden', 'Past simple: regelmatig', 'werkwoord + -ed', 'Oefen de past simple van regelmatige werkwoorden: -ed, -d en -ied. Met uitleg en drie stappen.'),
    ('engels', 'past-simple-onregelmatig', 'Werkwoorden', 'Past simple: onregelmatig', 'went, saw, had', 'Oefen de past simple van veel gebruikte onregelmatige werkwoorden. Met uitleg en drie stappen.'),
    ('engels', 'present-perfect', 'Werkwoorden', 'Present perfect', 'have/has + voltooid deelwoord', 'Oefen de present perfect: have of has met het voltooid deelwoord. Met uitleg en drie stappen.'),
    ('engels', 'toekomst', 'Werkwoorden', 'Toekomst', 'will en going to', 'Oefen de toekomende tijd in het Engels met will en going to. Met uitleg en drie stappen.'),
    ('engels', 'can-must-should', 'Werkwoorden', 'can, must, should', 'kunnen, moeten, advies', 'Oefen de Engelse hulpwerkwoorden can, must en should. Met uitleg en drie stappen.'),
    ('engels', 'meervoud', 'Woordsoorten', 'Meervoud', '-s, -es, -ies en onregelmatig', 'Oefen het Engelse meervoud: -s, -es, -ies en onregelmatige vormen. Met uitleg en drie stappen.'),
    ('engels', 'some-any', 'Woordsoorten', 'some en any', 'wat, een paar, geen', 'Oefen some en any in Engelse zinnen, vragen en ontkenningen. Met uitleg en drie stappen.'),
    ('engels', 'much-many', 'Woordsoorten', 'much en many', 'veel: telbaar of niet', 'Oefen much en many: kun je het woord tellen of niet? Met uitleg en drie stappen.'),
    ('engels', 'voornaamwoorden', 'Woordsoorten', 'Voornaamwoorden', 'I, me, my', 'Oefen de Engelse voornaamwoorden: I, me en my, he, him en his. Met uitleg en drie stappen.'),
    ('engels', 'trappen', 'Woordsoorten', 'Trappen van vergelijking', 'big, bigger, biggest', 'Oefen de Engelse trappen van vergelijking: -er en -est, more en most. Met uitleg en drie stappen.'),
    ('engels', 'woordvolgorde', 'Zinsbouw', 'Woordvolgorde', 'wie, doet, wat', 'Oefen de Engelse woordvolgorde: zet de woorden van een zin in de goede volgorde. Met uitleg en drie stappen.'),
    ('frans', 'futur-proche', 'Werkwoorden', 'Futur proche', 'aller + werkwoord', 'Oefen de Franse futur proche: een vorm van aller met het hele werkwoord. Met uitleg en drie stappen.'),
    ('frans', 'passe-compose-avoir', 'Werkwoorden', 'Passé composé met avoir', 'j’ai mangé', 'Oefen de Franse passé composé met avoir en het voltooid deelwoord. Met uitleg en drie stappen.'),
    ('frans', 'passe-compose-etre', 'Werkwoorden', 'Passé composé met être', 'je suis allé', 'Oefen de Franse passé composé met être: welke werkwoorden en welke uitgang? Met uitleg en drie stappen.'),
    ('frans', 'imparfait', 'Werkwoorden', 'Imparfait', 'je jouais, il était', 'Oefen de Franse imparfait: stam van de nous-vorm en de uitgangen -ais, -ait, -ions, -iez en -aient. Met uitleg en drie stappen.'),
    ('frans', 'passe-compose-imparfait', 'Werkwoorden', 'Passé composé of imparfait', 'gebeurtenis of achtergrond', 'Kies tussen passé composé en imparfait: gebeurtenis, beschrijving of gewoonte? Met uitleg, keuzehulp en drie stappen.'),
    ('frans', 'wederkerend', 'Werkwoorden', 'Wederkerende werkwoorden', 'se laver, s’appeler', 'Oefen Franse wederkerende werkwoorden: me, te, se, nous en vous. Met uitleg en drie stappen.'),
    ('frans', 'werkwoorden-ir-re', 'Werkwoorden', 'Werkwoorden op -ir en -re', 'finir, vendre', 'Oefen de Franse werkwoorden op -ir en -re in de tegenwoordige tijd: finir, choisir, vendre, attendre. Met uitleg en drie stappen.'),
    ('frans', 'onregelmatig-1', 'Werkwoorden', 'Onregelmatig 1', 'pouvoir, vouloir, devoir, savoir …', 'Oefen de onregelmatige Franse werkwoorden pouvoir, vouloir, devoir, savoir, prendre en venir. Met uitleg en drie stappen.'),
    ('frans', 'onregelmatig-2', 'Werkwoorden', 'Onregelmatig 2', 'mettre, dire, ouvrir, croire …', 'Oefen de onregelmatige Franse werkwoorden mettre, dire, ouvrir, offrir, connaître, croire, vivre en servir. Met uitleg en drie stappen.'),
    ('frans', 'imperatif', 'Werkwoorden', 'Impératif', 'écoute, écoutons, écoutez', 'Oefen de Franse gebiedende wijs: écoute, écoutons, écoutez, lève-toi. Met uitleg en drie stappen.'),
    ('frans', 'futur-simple', 'Werkwoorden', 'Futur simple', 'je parlerai, il sera', 'Oefen de Franse futur simple: regelmatig en met een eigen stam, zoals serai, aurai en irai. Met uitleg en drie stappen.'),
    ('frans', 'conditionnel', 'Werkwoorden', 'Conditionnel', 'je voudrais, si j’étais', 'Oefen de Franse conditionnel: beleefd vragen, een wens, een raad en zinnen met si. Met uitleg en drie stappen.'),
    ('frans', 'wederkerend-verleden', 'Werkwoorden', 'Wederkerend: verleden tijd', 'elle s’est levée', 'Oefen Franse wederkerende werkwoorden in de passé composé, met een ontkenning en met een heel werkwoord. Met uitleg en drie stappen.'),
    ('frans', 'bijvoeglijk-naamwoord', 'Woordsoorten', 'Bijvoeglijk naamwoord', 'petit, petite, petits', 'Oefen het Franse bijvoeglijk naamwoord: mannelijk, vrouwelijk en meervoud. Met uitleg en drie stappen.'),
    ('frans', 'bezittelijk', 'Woordsoorten', 'Bezittelijk voornaamwoord', 'mon, ma, mes', 'Oefen de Franse bezittelijke voornaamwoorden mon, ma, mes, ton, son en meer. Met uitleg en drie stappen.'),
    ('frans', 'meervoud', 'Woordsoorten', 'Meervoud', '-s, -x en -aux', 'Oefen het Franse meervoud: -s, -x en -aux. Met uitleg en drie stappen.'),
    ('frans', 'delend-lidwoord', 'Woordsoorten', 'Delend lidwoord', 'du, de la, de l’, des', 'Oefen het Franse delend lidwoord du, de la, de l’ en des. Met uitleg en drie stappen.'),
    ('frans', 'a-de-lidwoord', 'Woordsoorten', 'au, aux, du, des', 'à en de met een lidwoord', 'Oefen à en de met een lidwoord in het Frans: au, aux, du en des. Met uitleg en drie stappen.'),
    ('frans', 'vergelijken', 'Woordsoorten', 'Vergelijken', 'plus, moins, aussi … que', 'Oefen vergelijken in het Frans: plus, moins, aussi, autant de, meilleur, mieux en de overtreffende trap. Met uitleg en drie stappen.'),
    ('frans', 'bijwoord', 'Woordsoorten', 'Bijwoord', 'lent, lentement', 'Oefen het Franse bijwoord: lentement, vraiment, patiemment, bien en mal. Bijwoord of bijvoeglijk naamwoord? Met uitleg en drie stappen.'),
    ('frans', 'voorwerp', 'Woordsoorten', 'Le, la, les, lui, leur', 'je le vois, je lui parle', 'Oefen de Franse voornaamwoorden le, la, l’, les, lui en leur als lijdend en meewerkend voorwerp. Met uitleg en drie stappen.'),
    ('frans', 'y', 'Woordsoorten', 'Het woordje y', 'j’y vais', 'Oefen het Franse woordje y: wat vervangt het en waar staat het in de zin? Met uitleg en drie stappen.'),
    ('frans', 'voorzetsels-landen', 'Woordsoorten', 'Voorzetsels bij landen', 'à Paris, en France, au Maroc', 'Oefen de Franse voorzetsels bij steden en landen: à, en, au en aux. Met uitleg en drie stappen.'),
    ('frans', 'vragen', 'Zinsbouw', 'Vragen stellen', 'est-ce que', 'Oefen vragen stellen in het Frans met est-ce que en vraagwoorden. Met uitleg en drie stappen.'),
    ('frans', 'qui-que', 'Zinsbouw', 'Qui of que', 'le film que je regarde', 'Oefen de Franse betrekkelijke voornaamwoorden qui, que en qu’: plak twee zinnen aan elkaar. Met uitleg en drie stappen.'),
    ('frans', 'wat-vertalen', 'Zinsbouw', 'Wat vertalen', 'qu’est-ce que, quoi, quel', 'Oefen de vertalingen van wat in het Frans: qu’est-ce qui, qu’est-ce que, que, quoi en quel. Met uitleg en drie stappen.'),
    ('frans', 'woordvolgorde', 'Zinsbouw', 'Woordvolgorde', 'onderwerp, werkwoord, rest', 'Oefen de Franse woordvolgorde: werkwoorden bij elkaar, ontkenning, bijwoord en voornaamwoord op de goede plek. Met drie stappen.'),
    ('duits', 'perfekt', 'Werkwoorden', 'Perfekt', 'haben/sein + voltooid deelwoord', 'Oefen het Duitse Perfekt: haben of sein met het voltooid deelwoord. Met uitleg en drie stappen.'),
    ('duits', 'praeteritum-sein-haben', 'Werkwoorden', 'Präteritum', 'war en hatte', 'Oefen het Duitse Präteritum van sein en haben: war en hatte. Met uitleg en drie stappen.'),
    ('duits', 'nominativ-akkusativ', 'Woordsoorten', 'Nominativ en Akkusativ', 'der → den', 'Oefen de Duitse eerste en vierde naamval: onderwerp en lijdend voorwerp. Met uitleg en drie stappen.'),
    ('duits', 'dativ', 'Woordsoorten', 'Dativ', 'dem, der, den', 'Oefen de Duitse derde naamval: dem, der en den. Met uitleg en drie stappen.'),
    ('duits', 'voorzetsels-vaste-naamval', 'Woordsoorten', 'Voorzetsels met vaste naamval', 'mit, für, bei, ohne', 'Oefen Duitse voorzetsels met een vaste naamval: Akkusativ of Dativ. Met uitleg en drie stappen.'),
    ('duits', 'keuzevoorzetsels', 'Woordsoorten', 'Keuzevoorzetsels', 'wo of wohin?', 'Oefen de Duitse keuzevoorzetsels: Dativ bij wo, Akkusativ bij wohin. Met uitleg en drie stappen.'),
    ('duits', 'bezittelijk', 'Woordsoorten', 'Bezittelijk voornaamwoord', 'mein, dein, sein', 'Oefen de Duitse bezittelijke voornaamwoorden mein, dein, sein, ihr en meer. Met uitleg en drie stappen.'),
    ('duits', 'persoonlijke-voornaamwoorden', 'Woordsoorten', 'Persoonlijke voornaamwoorden', 'ich, mich, mir', 'Oefen de Duitse persoonlijke voornaamwoorden in drie naamvallen. Met uitleg en drie stappen.'),
    ('duits', 'meervoud', 'Woordsoorten', 'Meervoud', '-e, -er, -n, -s', 'Oefen het Duitse meervoud: -e, -er, -n, -s of geen uitgang. Met uitleg en drie stappen.'),
    ('duits', 'woordvolgorde', 'Zinsbouw', 'Woordvolgorde', 'werkwoord op plaats twee', 'Oefen de Duitse woordvolgorde: werkwoord op plaats twee en achteraan in de bijzin. Met uitleg en drie stappen.'),
    ('duits', 'nicht-kein', 'Zinsbouw', 'nicht of kein', 'niet of geen', 'Oefen de Duitse ontkenning: nicht of kein. Met uitleg en drie stappen.'),
    ('duits', 'werden', 'Werkwoorden', 'Werden', 'wird, wurde, geworden', 'Oefen het Duitse werkwoord werden: wird, wurde en geworden. Met uitleg en drie stappen.'),
    ('duits', 'geslacht-regels', 'Woordsoorten', 'Der, die of das: de regels', '-ung, -chen, dagen en weer', 'Leer aan de uitgang of de betekenis zien of een Duits woord der, die of das krijgt. Met uitleg en drie stappen.'),
    ('duits', 'vraagwoorden', 'Zinsbouw', 'Vraagwoorden', 'wer, was, wo, wohin, wann', 'Oefen de Duitse vraagwoorden: wer, was, wann, warum, wie, wo, wohin en woher. Met uitleg en drie stappen.'),
    ('duits', 'hoofdletters-umlaut', 'Spelling en getallen', 'Hoofdletters, umlaut en ß', 'der Käse, die Straße', 'Oefen de Duitse spelling: wanneer een hoofdletter, wanneer ß of ss, en wat de puntjes doen. Met uitleg en drie stappen.'),
    ('duits', 'getallen-en-data', 'Spelling en getallen', 'Getallen en data', 'vierunddreißig, am dritten Mai', 'Oefen Duitse getallen van 0 tot en met een miljoen, rangtelwoorden en de datum. Met uitleg en drie stappen.'),
    ('duits', 'kloktijden', 'Spelling en getallen', 'Hoe laat is het?', 'halb vier, Viertel nach acht', 'Oefen klokkijken in het Duits: draai zelf aan de klok en oefen halb, Viertel nach en fünf vor halb. Met uitleg en drie stappen.'),
    ('duits', 'praeteritum-regelmatig', 'Werkwoorden', 'Verleden tijd: regelmatig', 'wohnte, arbeitete, dachte', 'Oefen het Duitse Präteritum van regelmatige werkwoorden: wohnte, arbeitete en dachte. Met uitleg en drie stappen.'),
    ('duits', 'praeteritum-modaal', 'Werkwoorden', 'Verleden tijd: modaal', 'konnte, musste, wusste', 'Oefen de verleden tijd van Duitse modale werkwoorden en wissen: konnte, musste, durfte, wusste. Met uitleg en drie stappen.'),
    ('duits', 'sterke-werkwoorden-vormen', 'Werkwoorden', 'Sterke werkwoorden: drie vormen', 'fahren, fuhr, gefahren', 'Oefen de drie vormen van Duitse sterke werkwoorden, per patroon: fahren, fuhr, gefahren. Met uitleg en drie stappen.'),
    ('duits', 'wuerde-haette', 'Werkwoorden', 'Würde, könnte, hätte', 'beleefd vragen en wensen', 'Oefen würde, könnte, hätte en wäre: beleefd vragen, wensen en het verschil met wurde. Met uitleg en drie stappen.'),
    ('duits', 'naamval-kiezen', 'Woordsoorten', 'Welke naamval hoort hier?', 'zinsdelen stap voor stap', 'Zoek stap voor stap uit welke Duitse naamval je nodig hebt: Nominativ, Akkusativ of Dativ. Met uitleg en drie stappen.'),
    ('duits', 'dieser-jeder-welcher', 'Woordsoorten', 'Dieser, jeder, welcher', 'dieser, diesen, diesem', 'Oefen dieser, jeder en welcher in elke Duitse naamval. Met uitleg en drie stappen.'),
    ('duits', 'mein-kein-naamvallen', 'Woordsoorten', 'Mein en kein in elke naamval', 'meinen, meinem, meiner', 'Oefen mein, dein, sein, unser en kein in de Duitse Nominativ, Akkusativ en Dativ. Met uitleg en drie stappen.'),
    ('duits', 'genitiv', 'Woordsoorten', 'Genitiv', 'des Vaters, der Mutter', 'Oefen de Duitse tweede naamval: des Vaters, der Mutter en Annas Hund. Met uitleg en drie stappen.'),
    ('duits', 'bijvoeglijk-na-der', 'Woordsoorten', 'Bijvoeglijk naamwoord na der', 'der kleine Hund', 'Oefen de uitgang van het Duitse bijvoeglijk naamwoord na der, die en das: -e of -en. Met uitleg en drie stappen.'),
    ('duits', 'bijvoeglijk-na-ein', 'Woordsoorten', 'Bijvoeglijk naamwoord na ein', 'ein kleiner Hund', 'Oefen de uitgang van het Duitse bijvoeglijk naamwoord na ein, mein en kein: -er, -es, -e of -en. Met uitleg en drie stappen.'),
    ('duits', 'vergelijken', 'Woordsoorten', 'Vergelijken', 'größer als, so groß wie', 'Oefen vergelijken in het Duits: größer als, so groß wie en am größten. Met uitleg en drie stappen.'),
    ('duits', 'welk-voorzetsel', 'Woordsoorten', 'Welk voorzetsel: naar', 'nach, zu, in, an, auf', 'Oefen de vijf Duitse woorden voor naar: nach, zu, in, an en auf. Met uitleg en drie stappen.'),
    # Nederlands: werkwoordspelling en spelling (map nederlands/spelling).
    ('nederlands', 'pv-tegenwoordige-tijd', 'Werkwoordspelling', 'Persoonsvorm: tegenwoordige tijd', 'ik-vorm, + t of hele werkwoord', 'Oefen de spelling van de persoonsvorm in de tegenwoordige tijd: ik vind, hij vindt, vind jij? Met uitleg, het schema werkwoordspelling en drie stappen.'),
    ('nederlands', 'sterk-zwak', 'Werkwoordspelling', 'Sterk of zwak?', 'lopen → liep, spelen → speelde', 'Oefen het verschil tussen sterke en zwakke werkwoorden: verandert de klank in de verleden tijd? Met uitleg en drie stappen.'),
    ('nederlands', 'verleden-tijd-zwak', 'Werkwoordspelling', 'Verleden tijd: zwakke werkwoorden', '’t ex-fokschaap', 'Oefen de verleden tijd van zwakke werkwoorden: -de of -te? Gebruik ’t ex-fokschaap. Met uitleg en drie stappen.'),
    ('nederlands', 'verleden-tijd-sterk', 'Werkwoordspelling', 'Verleden tijd: sterke werkwoorden', 'zo kort mogelijk', 'Oefen de verleden tijd van sterke werkwoorden: keek, keken, schrok, schrokken. Met uitleg en drie stappen.'),
    ('nederlands', 'onregelmatige-werkwoorden', 'Werkwoordspelling', 'Onregelmatige werkwoorden', 'zijn, hebben, mogen, kopen, zeggen …', 'Oefen de vormen van zijn, hebben, willen, kunnen, zullen en mogen, en de verleden tijd van zeggen, kopen, brengen en zoeken. Met uitleg en drie stappen.'),
    ('nederlands', 'voltooid-deelwoord', 'Werkwoordspelling', 'Voltooid deelwoord', 'gebeld of gefietst?', 'Oefen de spelling van het voltooid deelwoord: -d, -t of -en, met de verlengproef en ’t ex-fokschaap. Met uitleg en drie stappen.'),
    ('nederlands', 'pv-samengestelde-zin', 'Werkwoordspelling', 'Persoonsvorm in een samengestelde zin', '… dat jij het vindt', 'Oefen de persoonsvorm in de bijzin van een samengestelde zin: … omdat ik ziek ben, … dat jij het vindt. Leerjaar 2. Met uitleg en drie stappen.'),
    ('nederlands', 'gebiedende-wijs', 'Werkwoordspelling', 'Gebiedende wijs', 'Kom! Word niet boos! Komt u binnen.', 'Oefen de gebiedende wijs: de ik-vorm, ook bij word en houd, en ik-vorm + t met u. Leerjaar 2. Met uitleg en drie stappen.'),
    ('nederlands', 'engelse-werkwoorden', 'Werkwoordspelling', 'Engelse werkwoorden', 'updatet, downloadde, geliket', 'Oefen de spelling van Engelse werkwoorden in het Nederlands: updaten, liken, downloaden, gamen. Leerjaar 2. Met uitleg en drie stappen.'),
    ('nederlands', 'werkwoordstijden', 'Werkwoordspelling', 'Werkwoordstijden', 'ott, ovt, vtt, vvt en meer', 'Oefen de acht werkwoordstijden: bepaal met drie vragen of een zin ott, ovt, vtt, vvt, ottt, ovtt, vttt of vvtt is. Leerjaar 2. Met uitleg en drie stappen.'),
    ('nederlands', 'homofone-werkwoordsvormen', 'Werkwoordspelling', 'Homofone werkwoordsvormen', 'gebeurt of gebeurd?', 'Oefen werkwoordsvormen die hetzelfde klinken: gebeurt of gebeurd, verhuist of verhuisd, wachtte of wachtten. Leerjaar 2. Met uitleg en drie stappen.'),
    ('nederlands', 'd-of-t', 'Spelling', 'Laatste letter: d of t', 'de verlengproef', 'Oefen woorden die eindigen op een t-klank: schrijf je een d of een t? Gebruik de verlengproef. Met uitleg en drie stappen.'),
    ('nederlands', 'meervouden', 'Spelling', 'Meervouden', 'brieven, ganzen, jassen, muren', 'Oefen de spelling van meervouden: -en of -s, f wordt v, s wordt z, dubbele medeklinker of klinker weg. Met uitleg en drie stappen.'),
    ('nederlands', 'verkleinwoorden', 'Spelling', 'Verkleinwoorden', '-je, -tje, -pje, -etje', 'Oefen de spelling van verkleinwoorden: stoeltje, raampje, zonnetje, kettinkje, fotootje. Met uitleg en drie stappen.'),
    ('nederlands', 'bijvoeglijk-naamwoord', 'Spelling', 'Bijvoeglijk naamwoord spellen', 'lief → lieve, grijs → grijze', 'Oefen de spelling van het bijvoeglijk naamwoord: korte en lange vorm, en stoffelijke bijvoeglijke naamwoorden. Met uitleg en drie stappen.'),
    ('nederlands', 'hoofdletters-leestekens', 'Spelling', 'Hoofdletters en leestekens', 'namen, ’s Morgens, . ? !', 'Oefen hoofdletters bij het begin van de zin, namen en tussenvoegsels, en de leestekens punt, vraagteken en uitroepteken. Met uitleg en drie stappen.'),
    ('nederlands', 'leestekens', 'Spelling', 'Komma, dubbele punt en aanhalingstekens', 'Als het regent, …', 'Oefen de komma, de dubbele punt en de aanhalingstekens: bij twee persoonsvormen, een opsomming en directe rede. Leerjaar 2.'),
    ('nederlands', 'leenwoorden', 'Spelling', 'Leenwoorden', 'back-up, babysitter, café', 'Oefen de spelling van leenwoorden: Engelse samenstellingen aan elkaar, met koppelteken of los, en Franse accenten. Leerjaar 2.'),
    ('nederlands', 'koppelteken', 'Spelling', 'Koppelteken en weglatingsstreepje', 'zee-egel, in- en uitgang', 'Oefen het koppelteken (zee-egel, A4-formaat, Noord-Italië, ex-voorzitter) en het weglatingsstreepje (in- en uitgang). Leerjaar 2. Met uitleg en drie stappen.'),
    ('nederlands', 'tussenletters', 'Spelling', 'Tussenletters in samenstellingen', 'kapperszaak, lampenkap, zonnebloem', 'Oefen de tussenletters in samenstellingen: tussen-s, -en- en -e-. Kapperszaak of kapperzaak? Pannenkoek of pannekoek? Leerjaar 2. Met uitleg en drie stappen.'),
    ('nederlands', 'aan-elkaar-of-los', 'Spelling', 'Aan elkaar of los?', 'één klemtoon of twee', 'Oefen wanneer je woorden aan elkaar of los schrijft: samenstellingen, hiervoor, zevenhonderd, kennismaken. Leerjaar 2. Met uitleg en drie stappen.'),
    ('nederlands', 'soorten-werkwoorden', 'Woordsoorten', 'Soorten werkwoorden', 'zelfstandig, hulp- of koppelwerkwoord', 'Oefen de soorten werkwoorden: zelfstandig werkwoord, hulpwerkwoord en koppelwerkwoord. Leerjaar 2. Met uitleg en drie stappen.'),
    ('nederlands', 'aanwijzend-vragend', 'Woordsoorten', 'Aanwijzend en vragend voornaamwoord', 'deze, die, dit, dat · wie, wat, welke', 'Oefen het aanwijzend voornaamwoord (deze, die, zulke) en het vragend voornaamwoord (wie, wat, welke). Leerjaar 2.'),
    ('nederlands', 'betrekkelijk-voornaamwoord', 'Woordsoorten', 'Betrekkelijk voornaamwoord', 'die, dat, wie, wat, waar…', 'Oefen het betrekkelijk voornaamwoord: herken die, dat en waarmee, en zoek het woord waar het naar verwijst. Leerjaar 2.'),
    ('nederlands', 'naamwoordelijk-gezegde', 'Zinsbouw', 'Naamwoordelijk gezegde', 'koppelwerkwoord + naamwoordelijk deel', 'Oefen het naamwoordelijk gezegde: werkwoordelijk of naamwoordelijk, het naamwoordelijk deel en het hele gezegde. Leerjaar 2. Met uitleg en drie stappen.'),
    ('nederlands', 'bijvoeglijke-bepaling', 'Zinsbouw', 'Bijvoeglijke bepaling', 'de oude dirigent, de trein naar Utrecht', 'Oefen de bijvoeglijke bepaling: herken haar, zoek de kern en zie wat geen bijvoeglijke bepaling is. Leerjaar 2. Met uitleg en drie stappen.'),
    ('nederlands', 'samengestelde-zin', 'Zinsbouw', 'Samengestelde zin', 'hoofdzin, bijzin en voegwoord', 'Oefen de samengestelde zin: de bijzin, nevenschikkende en onderschikkende voegwoorden en de persoonsvorm in de bijzin. Leerjaar 2. Met uitleg en drie stappen.'),
    ('nederlands', 'bijvoeglijke-bijzin', 'Zinsbouw', 'Bijvoeglijke bijzin', 'de hond die blaft', 'Oefen de bijvoeglijke bijzin: zoek hem, zoek de kern en zie het verschil met een bijvoeglijke bepaling. Leerjaar 2. Met uitleg en drie stappen.'),
    ('nederlands', 'zinsdeelzinnen', 'Zinsbouw', 'Zinsdeelzinnen', 'ow-zin, lv-zin, mv-zin, bwb-zin', 'Oefen zinsdeelzinnen: zoek de bijzin, vervang hem door een woordgroep en bepaal welk zinsdeel het is. Leerjaar 2, vooral havo. Met uitleg en drie stappen.'),
    ('nederlands', 'schooltaalwoorden', 'Woorden en stijl', 'Schooltaalwoorden', 'analyseren, verklaren, vergelijken', 'Oefen schooltaalwoorden uit alle vakken: opdrachtwoorden zoals verklaar en vergelijk, en begrippen zoals oorzaak. Leerjaar 1.'),
    ('nederlands', 'woordvorming', 'Woorden en stijl', 'Woordvorming', 'samenstelling en afleiding', 'Oefen woordvorming: morfemen, samenstellingen en afleidingen met voor- en achtervoegsels. Leerjaar 2. Met uitleg en drie stappen.'),
    ('nederlands', 'nieuwe-taal', 'Woorden en stijl', 'Nieuwe taal', 'dialect, jongerentaal, neologismen', 'Oefen taalvarianten zoals dialect, vaktaal en straattaal, en nieuwe woorden: samenstelling, afleiding of ontlening. Leerjaar 2.'),
    ('nederlands', 'beeldspraak', 'Woorden en stijl', 'Beeldspraak', 'vergelijking, metafoor, personificatie', 'Oefen beeldspraak: herken een vergelijking, metafoor of personificatie, zoek het beeld en zeg wat er bedoeld wordt. Leerjaar 2. Met uitleg en drie stappen.'),
    ('nederlands', 'stijlfiguren', 'Woorden en stijl', 'Stijlfiguren', 'opsomming, climax, tegenstelling', 'Oefen stijlfiguren: opsomming, opsomming in drieën, drieslag, climax, overdrijving en tegenstelling. Leerjaar 2. Met uitleg en drie stappen.'),
    ('nederlands', 'stijlfouten', 'Woorden en stijl', 'Stijlfouten', 'pleonasme, tautologie, contaminatie', 'Oefen stijlfouten: pleonasme, tautologie en contaminatie herkennen, en het verschil met een stijlfiguur. Leerjaar 2. Met uitleg en drie stappen.'),
    ('nederlands', 'bronnen-en-reclame', 'Lezen en media', 'Bronnen en reclame', 'betrouwbare bron, reclametruc, feit of claim', 'Oefen mediawijsheid: is een bron betrouwbaar, welke reclametruc zie je en is het een feit of een reclameclaim? Leerjaar 1 en 2. Met uitleg en drie stappen.'),
    ('nederlands', 'de-het', 'Formuleren', 'De- en het-woorden', 'mannelijk, vrouwelijk of onzijdig', 'Oefen de- en het-woorden: woordgeslacht, meervoud, verkleinwoorden en woorden op -ing en -heid. Met uitleg en drie stappen.'),
    ('nederlands', 'verwijswoorden', 'Formuleren', 'Verwijswoorden', 'die, dat, deze, dit', 'Oefen de verwijswoorden die, dat, deze en dit: waar wijst het woord naar terug? Met uitleg en drie stappen.'),
    ('nederlands', 'trappen-van-vergelijking', 'Formuleren', 'Trappen van vergelijking', 'groter dan, even groot als', 'Oefen de trappen van vergelijking en het gebruik van als en dan. Met uitleg en drie stappen.'),
    ('nederlands', 'volledige-zinnen', 'Formuleren', 'Volledige zinnen', 'onderwerp en persoonsvorm', 'Oefen het schrijven van volledige zinnen met een onderwerp en een persoonsvorm. Met uitleg en drie stappen.'),
    ('nederlands', 'zinsopbouw', 'Formuleren', 'Zinsopbouw en zinslengte', 'OPA, APO, POA, PA', 'Oefen variatie in zinnen: de zinsvolgorde OPA, APO, POA of PA, enkelvoudige en samengestelde zinnen. Leerjaar 2.'),
    ('nederlands', 'beter-formuleren', 'Formuleren', 'Beter formuleren', 'synoniemen, voorbeelden, wat bij elkaar hoort', 'Oefen beter formuleren: synoniemen, voorbeelden aankondigen en woorden die bij elkaar horen bij elkaar zetten. Leerjaar 2. Met uitleg en drie stappen.'),
    ('nederlands', 'zakelijke-email', 'Formuleren', 'Zakelijke e-mail', 'aanhef, groet, u of jij', 'Oefen de zakelijke e-mail: aanhef en afsluiting, u of jij, de onderdelen in de goede volgorde en formeel of informeel. Met uitleg en drie stappen.'),
]
# Labs voor de bovenbouw. Ze hebben een eigen docenttekst en staan niet in Grammatica: alles: dat lab is voor de onderbouw,
# en 'Alle onderdelen door elkaar' zou anders bovenbouwstof mengen.
BOVENBOUW = {('frans', lab) for lab in (
    'imparfait passe-compose-imparfait werkwoorden-ir-re onregelmatig-1 onregelmatig-2 imperatif futur-simple conditionnel wederkerend-verleden '
    'vergelijken bijwoord voorwerp y voorzetsels-landen qui-que wat-vertalen woordvolgorde').split()} | {('duits', lab) for lab in (
    'praeteritum-regelmatig praeteritum-modaal sterke-werkwoorden-vormen wuerde-haette naamval-kiezen dieser-jeder-welcher '
    'mein-kein-naamvallen genitiv bijvoeglijk-na-der bijvoeglijk-na-ein vergelijken welk-voorzetsel').split()}
GROEPEN = ['Werkwoorden', 'Werkwoordspelling', 'Spelling', 'Spelling en getallen', 'Formuleren', 'Woordsoorten', 'Zinsbouw', 'Woorden en stijl', 'Lezen en media']


# Leerdoelen (id's in de vragenbanken, zie leren/labs.js) van de kleine labs bij Nederlands, voor de kaart Meer oefenen.
# Bij Engels, Frans en Duits is het id gelijk aan de naam van het lab.
LEERDOEL = {
    'pv-tegenwoordige-tijd': 'pv-tt', 'verleden-tijd-zwak': 'vt-zwak', 'verleden-tijd-sterk': 'vt-sterk', 'onregelmatige-werkwoorden': 'onregelmatig',
    'voltooid-deelwoord': 'vd', 'pv-samengestelde-zin': 'pv-bijzin', 'gebiedende-wijs': 'gw', 'engelse-werkwoorden': 'engels', 'werkwoordstijden': 'tijden',
    'homofone-werkwoordsvormen': 'homofoon', 'd-of-t': 'd-t', 'meervouden': 'meervoud', 'verkleinwoorden': 'verkleinwoord', 'bijvoeglijk-naamwoord': 'bn',
    'hoofdletters-leestekens': 'hoofdletters', 'aan-elkaar-of-los': 'aaneen', 'soorten-werkwoorden': 'soortww', 'aanwijzend-vragend': 'aanwvr',
    'betrekkelijk-voornaamwoord': 'betr', 'naamwoordelijk-gezegde': 'ng', 'bijvoeglijke-bepaling': 'bijvbep', 'samengestelde-zin': 'bijzin',
    'bijvoeglijke-bijzin': 'bijvbijzin', 'zinsdeelzinnen': 'zdzin', 'schooltaalwoorden': 'schooltaal', 'nieuwe-taal': 'taalvarianten',
    'verwijswoorden': 'verwijs', 'trappen-van-vergelijking': 'vergelijking', 'volledige-zinnen': 'volledig', 'beter-formuleren': 'formuleren',
    'zakelijke-email': 'email',
}


def toetsdoelen(vak, lab):
    groot = f"{vak}-{'bovenbouw' if (vak, lab) in BOVENBOUW else TALEN[vak]['map']}"
    return groot, LEERDOEL.get(lab, lab) if vak == 'nederlands' else lab


def heeft_tatoeba(vak, lab):
    # Staat er <lab>.tatoeba.js naast het lab (zie bronnen/taallab/tatoeba/)? Dan laadt de motor die zinnen erbij.
    return (SITE / vak / TALEN[vak]['map'] / f'{lab}.tatoeba.js').exists()


def per_groep(vak):
    """De labs van één taal, per groep, in de volgorde van GROEPEN en daarbinnen van LABS."""
    return [(groep, [x for x in LABS if x[0] == vak and x[2] == groep]) for groep in GROEPEN]


# Oefenvormen van de motor (site/gedeeld/taallab.js), zoals ze in de docenttekst staan.
VORMTEKST = {'klik': 'aanklikken', 'kies': 'kiezen', 'vul': 'zelf invullen', 'orden': 'woorden in volgorde zetten'}
TAL = {1: 'één', 2: 'twee', 3: 'drie', 4: 'vier', 5: 'vijf'}


def vormen(vak, lab):
    """De oefenvorm per stap, in volgorde, uit <lab>.js (de stappen staan daar met vorm: '...')."""
    return re.findall(r"\bvorm:\s*'(\w+)'", (SITE / vak / TALEN[vak]['map'] / f'{lab}.js').read_text(encoding='utf-8'))


def opbouw_tekst(t, vv, bouw='onderbouw'):
    """Docenttekst over de opbouw, afgeleid uit de werkelijke oefenvormen (issue #1634)."""
    if vv == ['klik', 'kies', 'vul']:
        stappen = 'Oefenen heeft drie stappen: herkennen (aanklikken), kiezen en zelf invullen.'
        vrij = 'Vrij proberen mengt de drie vormen, zonder beoordeling.'
    else:
        n = TAL.get(len(vv), str(len(vv)))
        if len(set(vv)) == 1:
            stappen = f"Oefenen heeft {n} stappen, alle {n} met {'keuzevragen' if vv[0] == 'kies' else VORMTEKST[vv[0]]}."
        else:
            delen = []  # opeenvolgende stappen met dezelfde vorm samen: "stap 2 en 3 kiezen"
            for i, v in enumerate(vv, 1):
                if delen and delen[-1][1] == v:
                    delen[-1][0].append(i)
                else:
                    delen.append(([i], v))
            namen = [f"stap {' en '.join(map(str, nrs))} {VORMTEKST[v]}" for nrs, v in delen]
            stappen = f"Oefenen heeft {n} stappen: {', '.join(namen)}."
        if 'vul' not in vv:
            stappen += ' De leerling typt hier zelf geen antwoord.'
        vrij = 'Vrij proberen mengt de stappen, zonder beoordeling.'
    return (f"Eén onderdeel van {t['van']}, voor de {bouw}. Uitleg geeft de regel met voorbeelden. {stappen} "
            f"Een ronde is tien zinnen; acht zonder fout is <i>gehaald</i>. Na een fout krijgt de leerling een hint en één nieuwe poging "
            f"(niet bij een keuze uit twee). {vrij}")


def pagina(vak, lab, kop, onder, beschrijving):
    t = TALEN[vak]
    eigen = EIGEN.get((vak, lab))
    if eigen:
        t = {**t, 'sub': eigen['sub']}
    vv = vormen(vak, lab)
    opbouw = eigen['opbouw'] if eigen else opbouw_tekst(t, vv, 'bovenbouw (havo/vwo)' if (vak, lab) in BOVENBOUW else 'onderbouw')
    invullen = '' if eigen or 'vul' not in vv else f"\n    <p><b>Invullen.</b> {INVULLEN_LAB.get((vak, lab), t['invullen'])}</p>"
    bronkaarten = bool(eigen and eigen.get('bronkaarten'))
    eigen_css = f'<link rel="stylesheet" href="{eigen['css']}">\n' if eigen and 'css' in eigen else ''
    beeld = 'Bronkaart' if bronkaarten else 'De zin'
    beeldklasse = '' if bronkaarten else ' zinvak'
    motor = 'bronkaarten/bronnen-en-reclame-kaarten.js' if bronkaarten else '../../gedeeld/taallab.js'
    docentzinnen = ('<p><b>Voorbeelden.</b> Alle bronnen, personen, organisaties, producten en data op de kaarten zijn '
                    'voor deze oefening verzonnen. De kaarten vormen geen bewijs over echte producten of gebeurtenissen.</p>'
                    if bronkaarten else
                    f'<p><b>Zinnen.</b> De zinnen zijn voor Oefenlab geschreven met een AI-assistent (Claude) en nog niet door een docent {t["naam"]} '
                    f'nagekeken. Aantal zinnen: <span id="docent-aantal"></span>. Ziet u een fout? Geef die door aan de maker van de site.</p>{invullen}{voorlezen(t)}')
    docentknoppen = ('' if bronkaarten else
                     '<div class="actions"><button type="button" class="btn sec" id="wis-voortgang">Wis mijn voortgang</button></div>'
                     '\n    <p class="small" id="docent-status" role="status"></p>')
    # kaart Meer oefenen onder Oefenen (LABSTIJL.md §5a): alleen bij labs met een bank in leren/labs.js
    # een klein lab krijgt alleen zijn eigen leerdoelen uit het grote lab (data-ld)
    groot, ld = (None, None) if bronkaarten else toetsdoelen(vak, lab)
    meer = f'<script src="../../gedeeld/meer-oefenen.js" data-na=".layout"{f" data-lab=\"{groot}\" data-ld=\"{ld}\"" if groot else ""} defer></script>\n'
    leren = ('<a class="leren-link" href="../../leren/index.html?lab=bronnen-en-reclame">Zo leer je dit</a>'
             if bronkaarten else '')
    privacy = ('Er wordt niets verstuurd of opgeslagen.' if bronkaarten else
               'De voortgang staat alleen in deze browser (localStorage). Er wordt niets verstuurd.')
    extra = ' data-extra="tatoeba"' if heeft_tatoeba(vak, lab) else ''
    delen = []
    for groep in GROEPEN:
        items = ''.join(f'<li><a href="{l}.html"{" aria-current=\"page\"" if l == lab else ""}>{k}</a></li>'
                        for v, l, g, k, _, _ in LABS if v == vak and g == groep)
        if items:
            delen.append(f'<div><h3>{groep}</h3><ul>{items}</ul></div>')
    return f'''<!DOCTYPE html>
<!-- Gebouwd door bronnen/taallab/bouw.py. Niet met de hand aanpassen. -->
<html lang="nl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{kop} – {t['naam']} | Oefenlab</title>
<link rel="canonical" href="https://jtreinders.nl/{vak}/{t['map']}/{lab}.html">
<meta name="description" content="{beschrijving}">
<link rel="stylesheet" href="../../gedeeld/oefenlab.css">
<link rel="stylesheet" href="../../gedeeld/lab.css">
<link rel="stylesheet" href="../../gedeeld/taallab.css">
{eigen_css}<link rel="icon" href="data:,">
<script src="../../gedeeld/onderwijsvisie.js" defer></script>
</head>
<body data-vak="{vak}" data-lab="{lab}" data-taal="{t['taal']}"{extra}>
<div class="wrap">
  <header class="top">
    <div style="min-width:0"><h1 class="logo">{kop} <small>{t['sub']} · {onder}</small></h1><oefenlab-visie></oefenlab-visie></div>
    <span class="score" id="score" aria-live="polite"></span>
    <nav class="tabs" role="tablist" aria-label="Werkvorm">
      <button type="button" role="tab" id="tab-vrij" data-tab="vrij" aria-selected="true">Vrij proberen</button>
      <button type="button" role="tab" id="tab-uitleg" data-tab="uitleg" aria-selected="false">Uitleg</button>
      <button type="button" role="tab" id="tab-oefen" data-tab="oefen" aria-selected="false">Oefenen</button>
    </nav>
{"    " + leren + chr(10) if leren else ""}  </header>

  <div class="layout">
    <main class="left" id="left"><section class="card"><p>Het lab laadt…</p></section></main>
    <aside class="viewer-card" aria-label="{beeld}">
      <div class="stage{beeldklasse}" id="stage">{'' if bronkaarten else '<div class="stage-msg"><span><b>?</b>Hier verschijnt de zin.</span></div>'}</div>
      <div class="caption" id="caption"></div>
    </aside>
  </div>
  <p class="sr-only" id="melding" role="status" aria-live="polite"></p>

  <nav class="card andere" aria-label="Andere onderdelen van {t['andere']}">
    <h2>Ander onderdeel oefenen</h2>
    <div class="anderegrid">{''.join(delen)}</div>
    <p><a href="{'bovenbouw' if (vak, lab) in BOVENBOUW else 'index'}.html">Alle onderdelen in één lab: {'Grammatica bovenbouw: alles' if (vak, lab) in BOVENBOUW else t['alles']} →</a></p>
  </nav>

  <details class="card docent uitklap">
    <summary>Voor de docent: aanpak, zinnen en grenzen</summary>
    <p><b>Opbouw.</b> {opbouw}</p>
    {docentzinnen}
    <p><b>Privacy.</b> {privacy}</p>
{"    " + docentknoppen + chr(10) if docentknoppen else ""}  </details>
</div>
{meer}<script src="../../terug.js" defer></script>
<script type="module" src="{motor}"></script>
</body>
</html>
'''


ALLES_TEKST = {
    'engels': 'Oefen alle onderdelen van de Engelse grammatica in één lab: to be, present simple, past simple, voornaamwoorden en meer. Met uitleg en drie stappen.',
    'frans': 'Oefen alle onderdelen van de Franse grammatica in één lab: être, avoir, werkwoorden op -er, lidwoorden en meer. Met uitleg en drie stappen.',
    'duits': 'Oefen alle onderdelen van de Duitse grammatica in één lab: sein en haben, Präsens, naamvallen, woordvolgorde en meer. Met uitleg en drie stappen.',
    'nederlands': 'Oefen werkwoordspelling, spelling en formuleren in één lab: persoonsvorm, d of t, meervouden, de of het en meer. Met uitleg.',
}


BOVENBOUW_TEKST = {
    'frans': 'Oefen de Franse grammatica voor havo en vwo bovenbouw in één lab: tijden, voornaamwoorden, vergelijken en zinsbouw. Met uitleg en drie stappen.',
    'duits': 'Oefen de Duitse grammatica voor havo en vwo bovenbouw in één lab: verleden tijd, naamvallen, bijvoeglijk naamwoord en vergelijken. Met uitleg.',
}


def alles_vormen(vak, boven=False):
    """Docenttekst voor Grammatica/Spelling: alles: welke oefenvormen er in de onderdelen van deze taal voorkomen."""
    gebruikt = {v for x in LABS if x[0] == vak and (x[:2] in BOVENBOUW) == boven for v in vormen(vak, x[1])}
    namen = [VORMTEKST[v] for v in VORMTEKST if v in gebruikt]
    return (f"Oefenen heeft per onderdeel drie stappen. De oefenvormen zijn {', '.join(namen[:-1])} en {namen[-1]}; "
            "niet elk onderdeel heeft alle vormen (zie Voor de docent in het kleine lab).")


def pagina_alles(vak, boven=False):
    """Grammatica: alles (Nederlands: Spelling: alles) voor één taal: dezelfde motor, met een keuzelijst van alle onderdelen.

    boven: de versie met alleen de labs uit BOVENBOUW (bovenbouw.html), zonder 'context' (die zinnen zijn onderbouw).
    data-opslag geeft 'alles door elkaar' daar een eigen voortgang, los van de onderbouw."""
    t = dict(TALEN[vak])
    if vak == 'duits' and not boven:
        t['invullen'] = t['invullen'].replace('Hoofdletters en extra spaties tellen niet mee.', 'Extra spaties tellen niet mee. Hoofdletters ook niet, behalve bij Hoofdletters, umlaut en ß.')
    naam, doel, lerenlab = 'index', 'onderbouw', f"{vak}-{t['map']}"
    beschrijving = ALLES_TEKST[vak]
    if boven:
        naam, doel, lerenlab = 'bovenbouw', 'bovenbouw (havo/vwo)', f'{vak}-bovenbouw'
        t['alles'] = 'Grammatica bovenbouw: alles'
        beschrijving = BOVENBOUW_TEKST[vak]
    groepen = [(g, over) for g, ls in per_groep(vak) if (over := [x for x in ls if (x[:2] in BOVENBOUW) == boven])]
    labs = [x for _, ls in groepen for x in ls]
    data_labs = ','.join(l + (':tatoeba' if heeft_tatoeba(vak, l) else '') for _, l, *_ in labs)
    opties = ''.join(f'<optgroup label="{g}">' + ''.join(f'<option value="{l}">{k}</option>' for _, l, _, k, _, _ in ls) + '</optgroup>'
                     for g, ls in groepen)
    extra = [('alles-door-elkaar', 'Alle onderdelen door elkaar')] + ([] if boven else [('context', 'Grammatica in context')])
    opties = ''.join(f'<option value="{w}">{n}</option>' for w, n in extra) + opties
    data_labs += ''.join(',' + w for w, _ in extra)
    opslag = ' data-opslag="bovenbouw"' if boven else ''
    return f'''<!DOCTYPE html>
<!-- Gebouwd door bronnen/taallab/bouw.py. Niet met de hand aanpassen. -->
<html lang="nl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{t['alles']} – {t['naam']} | Oefenlab</title>
<link rel="canonical" href="https://jtreinders.nl/{vak}/{t['map']}/{naam}.html">
<meta name="description" content="{beschrijving}">
<link rel="stylesheet" href="../../gedeeld/oefenlab.css">
<link rel="stylesheet" href="../../gedeeld/lab.css">
<link rel="stylesheet" href="../../gedeeld/taallab.css">
<link rel="icon" href="data:,">
<script src="../../gedeeld/onderwijsvisie.js" defer></script>
</head>
<body data-vak="{vak}" data-labs="{data_labs}" data-taal="{t['taal']}"{opslag}>
<div class="wrap">
  <header class="top">
    <div style="min-width:0"><h1 class="logo">{t['alles']} <small>{t['sub']} · alle onderdelen</small></h1><oefenlab-visie></oefenlab-visie></div>
    <span class="score" id="score" aria-live="polite"></span>
    <nav class="tabs" role="tablist" aria-label="Werkvorm">
      <button type="button" role="tab" id="tab-vrij" data-tab="vrij" aria-selected="true">Vrij proberen</button>
      <button type="button" role="tab" id="tab-uitleg" data-tab="uitleg" aria-selected="false">Uitleg</button>
      <button type="button" role="tab" id="tab-oefen" data-tab="oefen" aria-selected="false">Oefenen</button>
    </nav>
    <a class="leren-link" href="../../leren/index.html?lab={lerenlab}">Zo leer je dit</a>
  </header>

  <div class="pick kiezer"><div class="picklabel"><label for="onderdeel">Kies een onderdeel</label> <span>({len(labs)} onderdelen)</span></div>
    <div class="pickrow"><button type="button" class="btn sec" id="onderdeel-vorig" aria-label="Vorig onderdeel">←</button>
      <select id="onderdeel">{opties}</select>
      <button type="button" class="btn sec" id="onderdeel-volgend" aria-label="Volgend onderdeel">→</button></div></div>

  <div class="layout">
    <main class="left" id="left"><section class="card"><p>Het lab laadt…</p></section></main>
    <aside class="viewer-card" aria-label="De zin">
      <div class="stage zinvak" id="stage"><div class="stage-msg"><span><b>?</b>Hier verschijnt de zin.</span></div></div>
      <div class="caption" id="caption"></div>
    </aside>
  </div>
  <p class="sr-only" id="melding" role="status" aria-live="polite"></p>

  <details class="card docent uitklap">
    <summary>Voor de docent: aanpak, zinnen en grenzen</summary>
    <p><b>Opbouw.</b> Alle onderdelen van {t['alles_van']} voor de {doel} in één lab. Kies bovenaan een onderdeel. Elk onderdeel bestaat ook als klein lab met een eigen tegel; de voortgang is dezelfde. Uitleg geeft de regel met voorbeelden. {alles_vormen(vak, boven)} Een ronde is tien zinnen; acht zonder fout is <i>gehaald</i>. Na een fout krijgt de leerling een hint en één nieuwe poging (niet bij een keuze uit twee). Vrij proberen geeft feedback zonder score. Kies <i>Alle onderdelen door elkaar</i> om te mengen. In Oefenen krijgen onderdelen met fouten voorrang in de volgende mixronde. <i>Grammatica in context</i> gebruikt eigen korte boodschappen voor zinsontleding, woordsoorten, tijden, foutenanalyse en woordvolgorde.</p>
    <p><b>Delen.</b> Een link naar één onderdeel: voeg <code>?onderdeel=</code> met de naam van het kleine lab toe, bijvoorbeeld <code>{naam}.html?onderdeel={labs[0][1]}</code>.</p>
    <p><b>Zinnen.</b> De zinnen zijn voor Oefenlab geschreven met een AI-assistent (Claude) en nog niet door een docent {t['naam']} nagekeken. Aantal zinnen in dit onderdeel: <span id="docent-aantal"></span>. Ziet u een fout? Geef die door aan de maker van de site.</p>{voorlezen(t)}
    <p><b>Invullen.</b> {t['invullen']}</p>
    <p><b>Privacy.</b> De voortgang staat alleen in deze browser (localStorage). Er wordt niets verstuurd. <i>Wis mijn voortgang</i> wist hier de voortgang van alle onderdelen.</p>
    <div class="actions"><button type="button" class="btn sec" id="wis-voortgang">Wis mijn voortgang</button></div>
    <p class="small" id="docent-status" role="status"></p>
  </details>
</div>
<script src="../../gedeeld/meer-oefenen.js" data-na=".layout" defer></script>
<script src="../../terug.js" defer></script>
<script type="module" src="../../gedeeld/taallab.js"></script>
</body>
</html>
'''


def main():
    check = '--check' in sys.argv
    fout = 0
    pagina_lijst = [(SITE / vak / TALEN[vak]['map'] / f'{lab}.html', pagina(vak, lab, kop, onder, beschrijving), lab)
                    for vak, lab, _, kop, onder, beschrijving in LABS]
    pagina_lijst += [(SITE / vak / TALEN[vak]['map'] / 'index.html', pagina_alles(vak), None) for vak in TALEN]
    pagina_lijst += [(SITE / vak / TALEN[vak]['map'] / 'bovenbouw.html', pagina_alles(vak, True), None) for vak in BOVENBOUW_TEKST]
    pagina_lijst = [(pad, over_onderdeel(pad.relative_to(SITE).as_posix(), nieuw), lab) for pad, nieuw, lab in pagina_lijst]
    for pad, nieuw, lab in pagina_lijst:
        if lab and not (pad.parent / f'{lab}.js').exists():
            print(f'databestand ontbreekt: {pad.parent.relative_to(SITE)}/{lab}.js'); fout += 1
        if check:
            if not pad.exists() or pad.read_text(encoding='utf-8') != nieuw:
                print(f'niet actueel: {pad.relative_to(SITE)}'); fout += 1
        else:
            pad.write_text(nieuw, encoding='utf-8')
    print(f'{len(LABS)} taallabs en {len(TALEN)} keer Grammatica/Spelling: alles ' + ('actueel.' if check and not fout else 'gecontroleerd.' if check else 'gebouwd.'))
    sys.exit(1 if fout else 0)


if __name__ == '__main__':
    main()
