"""Stap 3: bouw de zinnenbank voor de website uit de kandidaten en het oordeel van de nakijker.

    python3 bronnen/grammaticalab/bouw/bouw_bank.py          # schrijft site/nederlands/grammaticalab/zinnen-*.js
    python3 bronnen/grammaticalab/bouw/bouw_bank.py --check  # controleert of de bestanden actueel zijn

- "nagekeken" (n:1): Claude heeft de ontleding per onderwerp gelezen (review/oordeel.txt). Alleen deze zinnen in Oefenen.
- eigennamen (zoals Tom of Utrecht) zijn zelfstandige naamwoorden van het subtype eigennaam (besluit JT, issue #457):
  code 'e' voor eigennaam, 'z' voor soortnaam; beide tellen als zn. Hoofdletter alleen is geen bewijs.
  Is niet zeker of een woord met hoofdletter een naam is, dan valt de zin af voor zn, lw en bn (niet automatisch accepteren).
  Op 1F krijgt slechts een klein deel van de zinnen met een eigennaam de zn-vraag (vooral soortnamen).
- de rest: door de strenge regels in kandidaten.py gekomen, niet gelezen. Alleen in Vrij proberen, met melding.
JT keurde alle zinnen op logica goed (kolom beoordeling in de csv's); de ontleding is apart gecontroleerd.
"""
import gzip, json, sys, collections
from pathlib import Path

HIER = Path(__file__).resolve().parent
SITE = HIER.parents[2] / 'site' / 'nederlands' / 'grammaticalab'
TOPICS = ('pv', 'wg', 'og', 'lv', 'mv', 'zn', 'lw', 'bn', 'vn', 'ww', 'vz')
POS = {'zn': 'z', 'lw': 'l', 'bn': 'b', 'vn': 'v', 'ww': 'w', 'bw': 'd', 'vz': 'p', 'vw': 'c', 'tw': 't', 'tsw': 'i', 'lt': '.', 'bn?': 'd'}
VNSOORT = {'persoonlijk': 'p', 'bezittelijk': 'b', 'wederkerend': 'r', 'wederkerig': 'g', 'aanwijzend': 'a',
           'betrekkelijk': 't', 'vragend': 'v', 'onbepaald': 'o'}
MAX_ONGEZIEN = 4500   # per niveau, voor Vrij proberen
MIN_PER_ONDERWERP = 700
NAMEN = {}   # naam -> True; gevuld in bouw(). Eigennamen krijgen code 'e' (subtype van zn).
EIGENNAAM_1F = 7   # op 1F krijgt 1 op 7 zinnen met een eigennaam de zn-vraag


LAGER = set()   # alle woordvormen die ergens met kleine letter voorkomen
NOEM = {'het', 'de', 'dat', 'dit', 'in', 'met', 'van', 'bij', 'zonder', 'na'}   # ervoor mag een zelfstandig gebruikte infinitief staan
AMBIG_BEZ = {'haar', 'hun', 'zijn', 'ons', 'je', 'jullie'}


def vul_namen(K):
    hoofd, klein = collections.Counter(), collections.Counter()
    LAGER.clear()
    for r in K:
        for j, t in enumerate(r['tokens']):
            if not t[0][:1].isupper():
                LAGER.add(t[0])
            if t[1] != 'zn':
                continue
            if t[0][:1].isupper():
                if j > 0:
                    hoofd[t[0]] += 1
            else:
                klein[t[0]] += 1
    NAMEN.clear()
    NAMEN.update({w: True for w, n in hoofd.items() if n >= 2 and n >= klein[w.lower()]})


GROEP = ('anen', 'aren', 'ers', 'ezen', 'iërs', 'enen')   # Amerikanen, Belgen-achtige groepsnamen: twijfel


def naam_soort(toks, j):
    """'naam' = duidelijk een naam (Tom, Utrecht); 'twijfel' = hoofdletter, maar misschien geen naam; None = geen naam."""
    w = toks[j][0]
    if toks[j][1] != 'zn' or not w[:1].isupper():
        return None
    if j == 0 and w not in NAMEN:
        # zinsbegin: alleen een soortnaam als het woord ook met kleine letter voorkomt, anders twijfel
        return None if w.lower() in LAGER else 'twijfel'
    voor = toks[j - 1][1] if j > 0 else ''
    if w not in NAMEN or w in ('Generaal', 'Grieken', 'Brels') or voor in ('lw', 'bn', 'vn', 'zn') or w.endswith(GROEP) or '-' in w:
        return 'twijfel'
    return 'naam'


def oordeel():
    weg, minus = set(), collections.defaultdict(set)
    for regel in open(HIER / 'review' / 'oordeel.txt', encoding='utf-8'):
        d = regel.split()
        if not d or d[0].startswith('#'):
            continue
        if d[1] == 'x':
            weg.add(d[0]); continue
        for p in d[1:]:
            if not p.startswith('-'):
                break
            minus[d[0]].add(p[1:])
    return weg, minus


# Woordsoorten werkwoord (ww) en voorzetsel (vz), toegevoegd in december 2026.
# De oudere nakijkrondes keken deze woordsoorten niet na. Daarom: een nagekeken zin krijgt ww of vz alleen
# als de zin in review/ww-vz.txt is goedgekeurd voor die woordsoort. Ongeziene zinnen (Vrij proberen) krijgen
# ww of vz als ze door de strenge regels hieronder komen.
BIJWOORD_VZ = set('er daar hier waar'.split())


def ww_ok(r):
    toks = r['tokens']
    if not any(t[1] == 'ww' for t in toks):
        return False
    if any(t[1] == 'vz' and (j + 1) in (r['wg'] or []) for j, t in enumerate(toks)):
        return False   # scheidbaar werkwoord (belt … op): is 'op' deel van het werkwoord? Twijfel: weg
    for j, t in enumerate(toks):
        if t[1] != 'ww':
            continue
        voor = toks[j - 1] if j > 0 else ('', '')
        na = toks[j + 1] if j + 1 < len(toks) else ('', '')
        if voor[0].lower() in NOEM or voor[1] in ('lw', 'bn'):
            return False   # zelfstandig gebruikt (het zwemmen) of als bijvoeglijk naamwoord (de gebroken vaas)
        if na[1] == 'zn' and voor[1] in ('vn', 'tw'):
            return False   # waarschijnlijk bijvoeglijk gebruikt deelwoord
        if t[0].lower() in ('zijn', 'haar') and na[1] in ('zn', 'bn'):
            return False   # bezittelijk voornaamwoord of werkwoord? Twijfel: weg
    return True


def vz_ok(r):
    toks = r['tokens']
    if not any(t[1] == 'vz' for t in toks):
        return False
    for j, t in enumerate(toks):
        if t[0].lower() == 'te' or t[0].lower() in BIJWOORD_VZ:
            return False   # te + werkwoord, en er/daar/hier/waar … voorzetsel (voornaamwoordelijk bijwoord)
        if t[1] != 'vz':
            continue
        na = toks[j + 1] if j + 1 < len(toks) else ('', 'lt')
        if (j + 1) in (r['wg'] or []) or na[1] in ('lt', 'ww', 'vz', 'vw', 'bw'):
            return False   # deel van een scheidbaar werkwoord (belt op), achteraan (de trap op) of zonder woordgroep erna
    return True


def ww_vz_review():
    ok = {'ww': set(), 'vz': set()}
    pad = HIER / 'review' / 'ww-vz.txt'
    if pad.exists():
        for regel in open(pad, encoding='utf-8'):
            d = regel.split()
            if len(d) >= 3 and not d[0].startswith('#') and d[2] == 'ok':
                ok[d[1]].add(d[0])
    return ok


WWVZ = {'ww': set(), 'vz': set()}


def afhankelijk(topics):
    """Een onderwerp kan alleen als de stappen ervoor ook kloppen (lv vraagt eerst gezegde en onderwerp)."""
    t = set(topics)
    if 'pv' not in t: t -= {'wg', 'og', 'lv', 'mv'}
    if 'wg' not in t: t -= {'og', 'lv', 'mv'}
    if 'og' not in t: t -= {'lv', 'mv'}
    if 'lv' not in t: t -= {'mv'}
    return t


def compact(r, topics, nagekeken):
    topics = afhankelijk(topics) - {'ww', 'vz'}
    for t, ok in (('ww', ww_ok), ('vz', vz_ok)):
        # alleen zinnen die al in de bank stonden (voor een ander onderwerp) krijgen ww of vz erbij
        if topics and ok(r) and (not nagekeken or r['id'] in WWVZ[t]):
            topics = topics | {t}
    toks = r['tokens']
    soort = [naam_soort(toks, j) for j in range(len(toks))]
    rec = {'t': '|'.join(t[0] for t in toks), 'p': ''.join('e' if soort[j] == 'naam' else POS.get(t[1], 'd') for j, t in enumerate(toks))}
    if 'twijfel' in soort:
        topics = topics - {'zn', 'lw', 'bn'}   # onzeker of het een naam is: niet automatisch accepteren
    if 'z' not in rec['p']:
        topics = topics - {'lw', 'bn'}   # alleen eigennamen: lw/bn beginnen bij een soortnaam
        if 'e' not in rec['p']:
            topics = topics - {'zn'}
    for j, t in enumerate(toks):
        if t[1] == 'ww' and r['wg'] and j + 1 not in r['wg'] and (j == 0 or toks[j - 1][0].lower() not in NOEM):
            topics = topics - {'wg', 'og', 'lv', 'mv', 'zn', 'lw', 'bn'}   # werkwoord buiten het gezegde: antwoorden kloppen niet
            break
    for j in range(1, len(toks)):
        if toks[j][0].lower() == 'meer' and toks[j][1] == 'tw' and toks[j - 1][1] == 'lw':
            topics = topics - {'zn', 'lw', 'bn'}   # 'het meer' (water) is als telwoord gelabeld: zn/lw-antwoorden missen het zelfstandig naamwoord
    y = {}
    for i, t in enumerate(toks):
        if t[1] == 'vn' and t[2] in VNSOORT:
            c = VNSOORT[t[2]]
            if c == 'b' and t[0].lower() in AMBIG_BEZ:
                k = i + 1
                while k < len(toks) and POS.get(toks[k][1]) in ('b', 't'):
                    k += 1
                if k >= len(toks) or POS.get(toks[k][1]) not in ('z', 'e'):
                    continue   # geen zelfstandig naamwoord erachter: geen bezittelijk voornaamwoord
            y[i] = c
    if y:
        rec['y'] = ''.join(f'{i}{c}' for i, c in y.items())
    i0 = lambda ids: [i - 1 for i in ids]
    if {'og', 'lv', 'mv'} & topics:
        rec['o'] = i0(r['o'])
    if topics & {'pv', 'wg', 'og', 'lv', 'mv'}:
        rec['v'] = r['pv'][0] - 1
    if topics & {'wg', 'og', 'lv', 'mv'}:
        rec['w'] = i0(r['wg'])
    if topics & {'lv', 'mv'}:
        rec['l'] = i0(r['lv'])
    if 'mv' in topics:
        rec['m'] = i0(r['mv'])
    if not topics - {'ww', 'vz'}:
        topics = set()   # alleen ww of vz over: deze zin stond niet in de bank en komt er niet bij
    rec['k'] = ' '.join(t for t in TOPICS if t in topics)
    if nagekeken:
        rec['n'] = 1
    if r.get('tatoeba'):
        rec['b'] = f"t{r['tatoeba']['id']}~{r['tatoeba']['bijdrager']}"
    else:
        rec['b'] = 'a' if 'Alpino' in r['herkomst'] or 'alpino' in r['herkomst'] else 'l'
    return rec


def bouw():
    K = json.load(gzip.open(HIER / 'kandidaten.json.gz', 'rt', encoding='utf-8'))
    per_id = {r['id']: r for r in K}
    WWVZ.update(ww_vz_review())
    vul_namen(K)
    idx = json.load(open(HIER / 'review' / 'index.json', encoding='utf-8'))
    weg, minus = oordeel()
    gezien = set(idx.values())
    nagekeken = {}
    for sleutel, ident in idx.items():
        if sleutel in weg or ident not in per_id:
            continue
        t = afhankelijk(set(per_id[ident]['onderwerpen']) - minus[sleutel])
        if t:
            nagekeken[ident] = t
    uit = {}
    for niveau in ('1F', '2F', '3F'):
        recs = [compact(per_id[i], t, True) for i, t in nagekeken.items() if per_id[i]['niveau'] == niveau]
        if niveau == '3F':
            # Op 3F zijn weinig zinnen met een meewerkend voorwerp. Lange 2F-zinnen met mv tellen hier ook mee.
            for i, t in nagekeken.items():
                r = per_id[i]
                if r['niveau'] == '2F' and 'mv' in afhankelijk(t) and r['mv'] and sum(x[1] != 'lt' for x in r['tokens']) >= 8:
                    recs.append(compact(r, afhankelijk(t) & {'pv', 'wg', 'og', 'lv', 'mv'}, True))
        # Ongeziene zinnen voor Vrij proberen: eenvoudige woorden eerst, geen dubbele tekst.
        pool = sorted((r for r in K if r['niveau'] == niveau and r['id'] not in gezien),
                      key=lambda r: (-(r['freq'] or 0), r['id']))
        gekozen, tel = [], collections.Counter()
        for r in pool:
            if len(gekozen) >= MAX_ONGEZIEN:
                break
            nodig = [t for t in r['onderwerpen'] if tel[t] < MIN_PER_ONDERWERP]
            if not nodig and len(gekozen) > MAX_ONGEZIEN * 0.8:
                continue
            gekozen.append(r)
            for t in r['onderwerpen']:
                tel[t] += 1
        recs += [compact(r, set(r['onderwerpen']), False) for r in gekozen if afhankelijk(r['onderwerpen'])]
        recs.sort(key=lambda x: x['t'])
        if niveau == '1F':
            # 1F: vooral soortnamen; de eigennaam is een korte introductie. Deterministisch: elke zevende zin met een naam.
            met_naam = [r for r in recs if 'e' in r['p'] and 'zn' in r['k'].split()]
            for j, r in enumerate(met_naam):
                if j % EIGENNAAM_1F:
                    r['k'] = ' '.join(t for t in r['k'].split() if t != 'zn')
        recs = [r for r in recs if r['k']]
        uit[niveau] = recs
    return uit


def schrijf(uit, check=False):
    fout = False
    for niveau, recs in uit.items():
        tekst = ('// Gegenereerd door bronnen/grammaticalab/bouw/bouw_bank.py. Niet met de hand aanpassen.\n'
                 '// Zinnen: Tatoeba (CC BY 2.0 FR) en UD Alpino/Lassy Small (CC BY-SA 4.0). Deze lijst valt onder CC BY-SA 4.0.\n'
                 f'export default {json.dumps(recs, ensure_ascii=False, separators=(",", ":"))};\n')
        p = SITE / f'zinnen-{niveau}.js'
        if check:
            if not p.exists() or p.read_text(encoding='utf-8') != tekst:
                print('Verouderd:', p); fout = True
        else:
            p.write_text(tekst, encoding='utf-8')
        tel = collections.Counter()
        for r in recs:
            for t in r['k'].split():
                tel[(t, 'n' in r)] += 1
        print(niveau, len(recs), 'zinnen, nagekeken:', sum('n' in r for r in recs), '|',
              ' '.join(f"{t}:{tel[(t, True)]}+{tel[(t, False)]}" for t in TOPICS), f'| {len(tekst) // 1024} kB')
    return not fout


if __name__ == '__main__':
    ok = schrijf(bouw(), check='--check' in sys.argv)
    sys.exit(0 if ok else 1)
