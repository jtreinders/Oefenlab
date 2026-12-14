"""Stap 1: kies kandidaatzinnen uit het corpus en bepaal per onderwerp of de ontleding
betrouwbaar genoeg lijkt. Strenge regels: liever een zin te veel weg dan een fout antwoord.

Gebruik (vanuit de root van de repository):
    python3 bronnen/grammaticalab/bouw/kandidaten.py
Schrijft bronnen/grammaticalab/bouw/kandidaten.json.gz
"""
import csv, gzip, json, re
from pathlib import Path

HIER = Path(__file__).resolve().parent
CORPUS = HIER.parent / 'corpus'
TOPICS = ('pv', 'wg', 'og', 'lv', 'mv', 'zn', 'lw', 'bn', 'vn')
ZINSDEEL = {'pv', 'wg', 'og', 'lv', 'mv'}

KOPPEL = set('ben bent is zijn was waren wordt worden werd werden geworden blijf blijft blijven bleef bleven gebleven '
             'lijk lijkt lijken leek leken geleken schijn schijnt schijnen scheen schenen blijk blijkt blijken bleek bleken '
             'heet heten heette heetten wees wezen'.split())
GRAAD = set('heel erg zeer echt best vrij nogal ontzettend hartstikke behoorlijk te zo helemaal vreselijk verschrikkelijk '
            'super extra iets wat even redelijk ongelooflijk enorm bijzonder uiterst'.split())
RANG = set('eerste tweede derde vierde vijfde zesde zevende achtste negende tiende elfde twaalfde twintigste honderdste '
           'laatste middelste enige'.split())
TIJD = set('dag dagen week weken maand maanden jaar jaren keer keren uur uren minuut minuten seconde seconden avond avonden '
           'ochtend ochtenden middag middagen nacht nachten morgen weekend weekends zomer winter lente herfst tijdje moment eind '
           'begin maandag dinsdag woensdag donderdag vrijdag zaterdag zondag januari februari maart april mei juni juli augustus '
           'september oktober november december kant manier stap meter kilometer kilo'.split())
DEELTJES = set('toe af aan in uit op door mee over na om neer weg terug voor bij langs'.split())
TAALNAMEN = set('engels frans duits nederlands spaans italiaans japans chinees portugees russisch grieks latijn arabisch '
                'turks pools zweeds deens noors fins koreaans hebreeuws esperanto berbers kabylisch'.split())
# Onderwerpen die voor leerlingen ongemakkelijk of politiek beladen zijn, en de vaste
# Tatoeba-personages uit Kabylische lesreeksen (vaak sombere verhaallijnen).
WEG = re.compile(r"\b(sami|layla|yanni|skura|mennad|baya|rima|ziri|nuja|israël|israel|palestin\w*|gaza|koran|bijbel|god|allah|"
                 r"jezus|islam\w*|moslim\w*|christen\w*|jood|joden|joods\w*|kerk|moskee|bidden|trump|obama|hitler|nazi\w*|oorlog\w*|"
                 r"leger|soldaat|soldaten|wapen\w*|geweer|bom\w*|dood|doden|stierf|sterven|gestorven|begraf\w*|zelfmoord|"
                 r"moord\w*|vermoord\w*|politie|gevangen\w*|dief|gestolen|steelt|stal|kapot|haat|haten|ruzie|vechten|slaan|sloeg|"
                 r"bier|wijn|whisky|wodka|dronken|alcohol|sigaret\w*|roken|rookt|drugs|kanker|ziek\w*|ziekenhuis|pijn|bloed|"
                 r"seks\w*|sexy|naakt|kus\w*|zoenen|verliefd|vriendin|vriendje|liefde|neer|trekker|schiet\w*|geschoten|steken|stak|mes|messen|gif|giftig|eng|bang|angst\w*|huil\w*|zielig|arm|armoede|honger|gestoord|verover\w*|pensioen|mouw|eruit\w*|trouwen|getrouwd|scheiden|zwanger|"
                 r"algerij\w*|kabyl\w*|regering|president|minister|partij|politiek\w*|verkiezing\w*|dictator|kapitalisme|communis\w*|"
                 r"vernedering|racis\w*|slaaf|slaven|homo\w*|dik|dikke|lelijk\w*|stom\w*|dom|idioot|gek)\b", re.I)
# Klaarkomen in seksuele betekenis (besluit JT 14-12-2026). Ook de gescheiden vorm (ik kom klaar, klaar te komen).
# Ruim: ook een onschuldige zin als "Wanneer zal je huis klaarkomen?" valt weg.
KLAARKOMEN = re.compile(r"\bklaar(ge)?(kom|kwam)\w*|\bklaar te komen\b|\b(kom|komt|komen|kwam|kwamen)\b(?:(?!\b(?:is|ben|bent|zijn|was|waren|wordt|werd)\b).)*\bklaar[.!?]$", re.I)


def lees_goedgekeurd():
    """Zinnen die JT op logica heeft goedgekeurd (kolom beoordeling = goed in de csv's 2-5)."""
    csv.field_size_limit(10**8)
    bron = {r['zin'] for r in csv.DictReader(open(CORPUS / '1-zinnen-uit-bron.csv', encoding='utf-8-sig'), delimiter=';')}
    goed = {}
    for p in sorted(CORPUS.glob('[2-5]-*.csv')):
        for r in csv.DictReader(open(p, encoding='utf-8-sig'), delimiter=';'):
            if r['beoordeling'].strip() == 'goed' and r['zin'] not in bron:
                goed[r['id']] = r['zin']
    return goed


def records():
    yield from json.load(open(CORPUS / 'zinnen.json', encoding='utf-8'))['records']
    yield from json.load(gzip.open(CORPUS / 'zinnen-tatoeba.json.gz', 'rt', encoding='utf-8'))['records']


def woorden(r, ids):
    return [t for t in r['tokens'] if t['i'] in ids]


def niveau(r, a):
    """Eigen niveau-indeling, gelijk voor alle zinnen.
    1F: kort (≤ 7 woorden), gewone volgorde, één werkwoord, geen vraag.
    3F: lang (≥ 10 woorden) of drie of meer werkwoorden in het gezegde.
    2F: de rest (inversie, vraagzin, hulpwerkwoord, scheidbaar werkwoord, middellang)."""
    n = sum(1 for t in r['tokens'] if t['woordsoort'] != 'lt')
    wg = a.get('werkwoordelijk_gezegde') or []
    k = r['kenmerken']
    if n >= 10 or len(wg) >= 3:
        return '3F'
    if n <= 7 and len(wg) == 1 and not k['inversie'] and not k['vraagzin'] and r['zin'].endswith('.'):
        return '1F'
    return '2F'


def beoordeel(r):
    """Geeft (niveau, set van onderwerpen waarvoor de ontleding betrouwbaar lijkt, redenen) terug."""
    z, a, k, toks = r['zin'], r['analyse_hoofdzin'], r['kenmerken'], r['tokens']
    reden = []
    lower = [t['tekst'].lower() for t in toks]
    pos = [t['woordsoort'] for t in toks]
    ok = set(r['geschikt_voor']) & set(TOPICS)
    if WEG.search(z) or KLAARKOMEN.search(z):
        return None, set(), ['inhoud']
    if any(c in z for c in ',;:"()') or "'" in z:
        return None, set(), ['leesteken']
    if not z[0].isupper() or z[-1] not in '.?!':
        return None, set(), ['vorm']
    if k['bijzin'] or k['nevenschikking'] or k['persoonsvormen'] != 1:
        return None, set(), ['samengesteld']
    # Het corpus mist soms een bijzin of tweede hoofdzin ("Ik geloof niets van wat de mensen vertellen").
    # Staat er na een voegwoord of betrekkelijk woord nog een werkwoord buiten het gezegde: niet gebruiken.
    VERBIND = {'dat', 'wat', 'waarom', 'omdat', 'toen', 'terwijl', 'zodat', 'voordat', 'nadat', 'als', 'wanneer', 'hoe',
               'waar', 'wie', 'die', 'en', 'maar', 'of', 'want', 'dan', 'tot', 'zodra', 'hoewel', 'welke'}
    wg_set = set(a.get('werkwoordelijk_gezegde') or [])
    pv0 = (a.get('persoonsvorm') or [0])[0]
    for i, t in enumerate(toks):
        if lower[i] in VERBIND and t['i'] > pv0 and any(u['woordsoort'] == 'ww' and u['i'] not in wg_set for u in toks[i + 1:]):
            return None, set(), ['bijzin of tweede zin']
    if 'bn?' in pos:
        ok.discard('bn')
    # Zinsdelen
    pv = a.get('persoonsvorm') or []
    wg = a.get('werkwoordelijk_gezegde') or []
    ond = a.get('onderwerp') or []
    lv, mv = a.get('lijdend_voorwerp'), a.get('meewerkend_voorwerp')
    if len(pv) != 1 or not wg or pv[0] not in wg:
        ok -= ZINSDEEL; reden.append('pv/wg onvolledig')
    if k['gezegde'] != 'werkwoordelijk' or k['passief']:
        ok -= ZINSDEEL - {'pv'}; reden.append('geen werkwoordelijk gezegde')
    wgw = woorden(r, wg)
    if any(t['tekst'].lower() in KOPPEL for t in wgw) and not any(t['tekst'].lower().startswith('ge') and t['woordsoort'] == 'ww' and t['i'] != pv[0] for t in wgw):
        ok -= ZINSDEEL - {'pv'}; reden.append('koppelwerkwoord')
    if 'te' in lower or 'om' in lower:
        ok -= ZINSDEEL - {'pv'}; reden.append('te-constructie')
    if any(t['woordsoort'] not in ('ww', 'bw', 'vz', 'vn') for t in wgw):
        ok -= ZINSDEEL - {'pv'}; reden.append('vreemd woord in gezegde')
    if lower[0] == 'er' or (len(lower) > 2 and 'er' in lower[1:4]):
        ok -= {'og', 'lv', 'mv'}; reden.append('er-zin')
    if not ond:
        ok -= {'og', 'lv', 'mv'}
    else:
        ow = woorden(r, ond)
        if any(t['woordsoort'] == 'vz' for t in ow) or any(t['woordsoort'] == 'ww' for t in ow):
            ok -= {'og', 'lv', 'mv'}; reden.append('onderwerp met voorzetsel of werkwoord')
        # Het onderwerp staat vooraan of direct na de persoonsvorm.
        if pv and ow[0]['i'] not in (1, pv[0] + 1):
            ok -= {'og', 'lv', 'mv'}; reden.append('onderwerp op vreemde plek')
    if k.get('voorzetselvoorwerp'):
        ok -= {'og', 'lv', 'mv'}; reden.append('voorzetselvoorwerp')
    # Een kale naamwoordgroep die nergens bij hoort, wijst op een gemist lijdend voorwerp.
    if lv is not None and not lv:
        bezet = set(ond) | set(wg) | set(mv or [])
        for i, t in enumerate(toks):
            los_vn = t['woordsoort'] == 'vn' and t.get('subtype') in ('persoonlijk', 'onbepaald', 'aanwijzend') and lower[i] not in ('er', 'zich', 'me', 'mij', 'je', 'ons', 'jullie', 'u')
            if (t['woordsoort'] != 'zn' and not los_vn) or t['i'] in bezet or lower[i] in TIJD:
                continue
            if los_vn and i + 1 < len(toks) and pos[i + 1] in ('zn', 'bn'):
                continue
            j = i - 1
            while j >= 0 and pos[j] in ('lw', 'bn', 'vn', 'tw', 'bw', 'bn?') and toks[j]['i'] not in bezet:
                j -= 1
            if j < 0 or pos[j] not in ('vz',):
                ok -= {'lv', 'mv'}; reden.append('mogelijk gemist lv'); break
    # Omzetting (naar ... toe, van ... af) of een vaste combinatie: geen gewoon scheidbaar werkwoord.
    for t in wgw:
        if t['woordsoort'] in ('bw', 'vz') and t['tekst'].lower() in DEELTJES:
            tussen = [lower[i] for i in range(pv[0], t['i'] - 1)] if pv else []
            if {'naar', 'van', 'achter', 'tegen', 'op', 'bij', 'met'} & set(tussen):
                ok -= ZINSDEEL - {'pv'}; reden.append('omzetting'); break
    if {'nodig', 'eindjes', 'loop', 'akkoord', 'failliet', 'kennis', 'rekening', 'aandacht', 'gebruik', 'contact', 'les', 'beslag', 'indruk', 'genoegen', 'kans', 'moeite', 'gelijk', 'ongelijk', 'honger', 'dorst', 'zorgen', 'vrede', 'medelijden', 'spijt', 'gelegenheid', 'afscheid', 'deel', 'baat', 'pas'} & set(lower) or 'zin' in lower or 'last' in lower or 'hekel' in lower or 'plaats' in lower or 'deel' in lower:
        ok -= ZINSDEEL - {'pv'}; reden.append('mogelijke vaste uitdrukking')
    BEWEGING = set('ga gaat gaan ging gingen kom komt komen kwam kwamen loop loopt lopen liep liepen ren rent rennen rende renden '
                   'rijd rijdt rijden reed reden stap stapt stappen stapte stapten vlieg vliegt vliegen vloog vlogen val valt vallen viel '
                   'vielen zwem zwemt zwemmen zwom zwommen trek trekt trekken trok trokken gegaan gekomen gelopen gereden gevallen'.split())
    if any(t['tekst'].lower() in BEWEGING for t in wgw) and any(t['woordsoort'] in ('bw', 'vz') for t in wgw):
        ok -= {'wg', 'og', 'lv', 'mv'}; reden.append('omzetting bij bewegingswerkwoord')
    TIJDHOOFD = [t for t in woorden(r, lv or []) if t['woordsoort'] == 'zn']
    if TIJDHOOFD and TIJDHOOFD[-1]['tekst'].lower() in TIJD:
        ok -= {'lv', 'mv'}; reden.append('tijdsbepaling als lv')
    if pv and lower[pv[0] - 1] in ('vind', 'vindt', 'vinden', 'vond', 'vonden', 'noem', 'noemt', 'noemen', 'noemde', 'noemden'):
        ok -= {'lv', 'mv'}; reden.append('bepaling van gesteldheid')
    PARTIKEL_BN = set('schoon klaar open dicht vast los kapot leeg vol kwijt stuk weg terug samen'.split())
    if any(lower[i] in PARTIKEL_BN and toks[i]['i'] not in wg for i in range(len(toks))):
        ok -= {'wg', 'og'}; reden.append('mogelijk deel van gezegde buiten wg')
    if 'er' in lower and any(t['tekst'].lower() == 'uit' for t in wgw):
        ok -= ZINSDEEL - {'pv'}; reden.append('eruitzien')
    caps = [t for t in toks[1:] if t['woordsoort'] == 'zn' and t['tekst'][:1].isupper()]
    if any(toks[i]['tekst'][:1].isupper() and toks[i + 1]['tekst'][:1].isupper() and toks[i + 2]['tekst'][:1].isupper() for i in range(1, len(toks) - 2)):
        return None, set(), ['lange naam']
    if lv is None:
        ok -= {'lv', 'mv'}
    elif lv:
        lw_ = woorden(r, lv)
        if any(t['woordsoort'] in ('vz', 'ww') for t in lw_):
            ok -= {'lv', 'mv'}; reden.append('lv met voorzetsel')
        if sorted(lv) != list(range(min(lv), max(lv) + 1)):
            ok -= {'lv', 'mv'}; reden.append('lv niet aaneengesloten')
    if mv is None:
        ok.discard('mv')
    elif not mv and ({'aan', 'voor'} & set(lower)):
        ok.discard('mv'); reden.append('mogelijk mv met aan/voor')
    elif mv and not lv:
        ok.discard('mv')
    # Woordsoorten
    for i, t in enumerate(toks):
        w, p = lower[i], pos[i]
        nxt = pos[i + 1] if i + 1 < len(toks) else 'lt'
        if p == 'zn' and w in TAALNAMEN and nxt == 'zn':
            ok.discard('zn'); ok.discard('bn'); reden.append('taalnaam als bn')
        if p == 'lw' and w not in ('de', 'het', 'een'):
            ok.discard('lw'); reden.append('vreemd lidwoord')
        if p == 'lw' and nxt not in ('zn', 'bn', 'tw', 'bw'):
            ok.discard('lw'); ok.discard('zn'); reden.append('lidwoord zonder zn')
        if p == 'lw' and nxt == 'ww':
            ok.discard('zn')
        if p == 'bn':
            # Alleen bijvoeglijke naamwoorden vóór een zelfstandig naamwoord: die zijn eenduidig.
            j = i + 1
            while j < len(toks) and pos[j] == 'bn':
                j += 1
            if j >= len(toks) or pos[j] != 'zn' or w in ('hetzelfde', 'dezelfde', 'zelfde', 'zelf', 'eigen', 'ander', 'andere', 'enkele', 'volgende', 'vorige'):
                ok.discard('bn'); reden.append('bn niet vóór zn of twijfelwoord')
        if p == 'bn' and w in RANG:
            ok.discard('bn'); reden.append('rangtelwoord als bn')
        if p == 'bn' and w in GRAAD and nxt in ('bn', 'bw', 'bn?', 'tw'):
            ok.discard('bn'); reden.append('graadwoord als bn')
        if p == 'vn' and w in ('geen', 'er', 'veel', 'weinig', 'meer', 'allemaal', 'beide', 'zelf', 'wat', 'dat'):
            ok.discard('vn'); reden.append('twijfel-vn')
        if p == 'ww' and i > 0 and lower[i - 1] in ('het', 'de', 'dat', 'dit', 'in', 'met', 'van', 'bij', 'zonder', 'na'):
            ok.discard('zn'); reden.append('zelfstandig gebruikt ww')
    if not any(p == 'lw' for p in pos):
        ok.discard('lw')
    if not any(p == 'bn' for p in pos):
        ok.discard('bn')
    if not any(p == 'vn' for p in pos):
        ok.discard('vn')
    if not any(p == 'zn' for p in pos):
        ok.discard('zn')
    return niveau(r, a), ok, reden


def main():
    goed = lees_goedgekeurd()
    uit = []
    tel = {}
    for r in records():
        if r['set'] not in ('open-aanbevolen', 'tatoeba-aanbevolen') and not (r['set'] in ('open-overig', 'tatoeba-overig') and r['id'] in goed):
            continue
        if r['id'] not in goed or goed[r['id']] != r['zin'] or 'e-ANS' in r['bron']:
            continue
        rebuilt = ''.join((' ' if i and t['woordsoort'] != 'lt' else '') + t['tekst'] for i, t in enumerate(r['tokens']))
        if rebuilt != r['zin']:
            continue
        lv, ok, reden = beoordeel(r)
        if not ok:
            continue
        # Lege voorwerpen pas vanaf 2F.
        if lv == '1F':
            for t, rol in (('lv', 'lijdend_voorwerp'), ('mv', 'meewerkend_voorwerp')):
                if not r['analyse_hoofdzin'].get(rol):
                    ok.discard(t)
        a = r['analyse_hoofdzin']
        uit.append({'id': r['id'], 'zin': r['zin'], 'set': r['set'], 'niveau': lv, 'onderwerpen': [t for t in TOPICS if t in ok],
                    'tokens': [[t['tekst'], t['woordsoort'], t.get('subtype', '')] for t in r['tokens']],
                    'o': a.get('onderwerp') or [], 'pv': a.get('persoonsvorm') or [], 'wg': a.get('werkwoordelijk_gezegde') or [],
                    'lv': a.get('lijdend_voorwerp') or [], 'mv': a.get('meewerkend_voorwerp') or [],
                    'bron': r['bron'], 'herkomst': r['herkomst'], 'licentie': r['licentie'],
                    'tatoeba': r.get('tatoeba'), 'freq': r.get('woordfrequentie_min')})
        for t in ok:
            tel[(lv, t)] = tel.get((lv, t), 0) + 1
    with gzip.open(HIER / 'kandidaten.json.gz', 'wt', encoding='utf-8') as f:
        json.dump(uit, f, ensure_ascii=False, separators=(',', ':'))
    print(len(uit), 'kandidaatzinnen')
    for lv in ('1F', '2F', '3F'):
        print(lv, ' '.join(f"{t}:{tel.get((lv, t), 0)}" for t in TOPICS))


if __name__ == '__main__':
    main()
