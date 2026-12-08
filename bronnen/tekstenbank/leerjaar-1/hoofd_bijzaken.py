#!/usr/bin/env python3
"""Validatie van oefendata voor Hoofd- en bijzaken en tekstverbanden."""
from collections import Counter
import json
import re
import unicodedata

VERBANDEN = {
    'chronologisch', 'opsommend', 'tegenstellend', 'vergelijkend', 'toelichtend',
    'oorzakelijk', 'redengevend', 'doel-middel', 'concluderend', 'samenvattend',
}


def normaliseer_antwoord(antwoord):
    """Hoofdletters en onbedoelde spaties veranderen het antwoord niet."""
    return ' '.join(unicodedata.normalize('NFC', antwoord).casefold().split())


def laad_hoofdzaken(pad, *, eis, markeringen):
    data = json.loads(pad.read_text(encoding='utf-8'))
    teksten = data['teksten']
    verbanden = data['verbanden']
    invullen = data['signaalwoorden_invullen']
    eis(data['schema_versie'] == 1 and set(data['verbandtypen']) == VERBANDEN
        and len(data['verbandtypen']) == len(VERBANDEN), 'Onbekende versie of afwijkende verbandtypen')
    eis(len(teksten) == 16, 'Verwacht zestien teksten over hoofd- en bijzaken')
    eis(Counter(r['verband'] for r in verbanden) == dict.fromkeys(VERBANDEN, 6),
        'Verwacht zes herkenfragmenten per tekstverband')
    eis(Counter(r['verband'] for r in invullen) == dict.fromkeys(VERBANDEN, 2),
        'Verwacht twee invulfragmenten per tekstverband')
    alle = teksten + verbanden + invullen
    eis(len({r['id'] for r in alle}) == len(alle), 'Dubbele hoofdzaak/verband-ID')
    eis(len({r['tekst'] for r in alle}) == len(alle), 'Dubbele hoofdzaak/verbandtekst')
    for r in alle:
        eis(r['leerjaar'] == 1 and r['docentreview_nodig'] is True
            and r['herkomst'] == 'gegenereerd'
            and r['referentieniveau_inschatting'] in ('1F', '2F') and r['feedback'].strip(),
            f"Inhoudelijke metadata onvolledig: {r['id']}")
    for r in teksten:
        hoofdzaak = r['markeringen']['hoofdzaak']
        bijzaken = r['markeringen']['bijzaken']
        eis(r['titel'].strip() and r['onderwerp'].strip() and 2 <= len(bijzaken) <= 3
            and len(r['tekst'].split('\n\n')) >= 2, f"Ongeldige tekststructuur: {r['id']}")
        markeringen(r['tekst'], [hoofdzaak, *bijzaken], r['id'])
    contrasten = {}
    for r in verbanden:
        tekst, woord = r['tekst'], r['signaalwoord']
        markeringen(tekst, [woord], r['id'])
        eis(re.search(r'(?<!\w)' + re.escape(woord) + r'(?!\w)', tekst),
            f"Signaal staat niet op woordgrenzen: {r['id']}")
        if r.get('contrastpaar'):
            contrasten.setdefault(r['contrastpaar'], []).append(r['verband'])
        eis(bool(r.get('contrastpaar')) == (r['verband'] in ('oorzakelijk', 'redengevend')),
            f"Verkeerd contrastpaar: {r['id']}")
    eis(len(contrasten) == 6 and all(sorted(paar) == ['oorzakelijk', 'redengevend']
                                    for paar in contrasten.values()), 'Onvolledig oorzaak/reden-paar')
    eis(any(r['signaalwoord'].casefold() == 'daardoor' and r['verband'] == 'oorzakelijk'
            for r in verbanden) and any(r['signaalwoord'].casefold() == 'want' and r['verband'] == 'redengevend'
                                         for r in verbanden), 'Daardoor/want-contrast ontbreekt')
    for r in invullen:
        fragment, antwoorden = r['tekst'], r['antwoorden']
        geldig = [normaliseer_antwoord(a) for a in antwoorden]
        eis(fragment.count('___') == 1 and '____' not in fragment and geldig
            and len(set(geldig)) == len(geldig) and all(geldig)
            and all(a == a.strip() and '___' not in a for a in antwoorden)
            and geldig[0] == normaliseer_antwoord(r['modelantwoord']),
            f"Open invulitem ongeldig: {r['id']}")
    return data
