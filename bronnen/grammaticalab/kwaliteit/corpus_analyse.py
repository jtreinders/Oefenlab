"""Reproduceerbare kwaliteitsanalyse van het volledige Grammaticalab-corpus (corpus/data/, 152.829 zinnen).

Gebruik (vanuit de root van de repository):
    python3 bronnen/grammaticalab/kwaliteit/corpus_analyse.py

Schrijft:
  kwaliteit/corpus-analyse.json       aantallen en voorbeelden (wordt gecommit; deterministisch, geen datum)
  kwaliteit/uitvoer/signalen.tsv.gz   per zin de gevonden signalen (genegeerd door git, steeds opnieuw te maken)

Alleen standaardbibliotheek. Leest alle gegevens, wijzigt niets in corpus/data/.

Per zin wordt de zwaarste ernst bepaald:
  hard        vrijwel zeker fout of niet bruikbaar (zinseinde ontbreekt, dubbele zin, ontleding onmogelijk, licentieprobleem)
  vermoed     waarschijnlijk fout of ongeschikt, maar niet zeker
  handmatig   een mens moet kijken (twijfelgeval, naam, samengestelde zin)
  geen_signaal  geen enkel signaal (een bronnotitie 'aandachtspunt' telt als info en niet mee) gevonden. Dat betekent NIET dat de zin goed is.
"""
import collections, csv, gzip, json, pathlib, re, sys

HIER = pathlib.Path(__file__).resolve().parent
GL = HIER.parent
DATA = GL / 'corpus' / 'data'
SITE = GL.parent.parent / 'site' / 'nederlands' / 'grammaticalab'
UIT = HIER / 'uitvoer'
ERNST = ['hard', 'vermoed', 'handmatig']
ONDERWERPEN = ['pv', 'wg', 'og', 'lv', 'mv', 'zn', 'lw', 'bn', 'vn']
NIVEAUS = ['1F', '2F', '3F']
LICENTIES_PER_SET = {'open-aanbevolen': {'CC BY-SA 4.0'}, 'open-overig': {'CC BY-SA 4.0'},
                     'tatoeba-aanbevolen': {'CC BY 2.0 FR', 'CC0 1.0'}, 'tatoeba-overig': {'CC BY 2.0 FR', 'CC0 1.0'}}

# Onafhankelijke lijst (niet die van bouw/kandidaten.py): inhoud die voor een les ongeschikt kan zijn.
INHOUD_EXTRA = re.compile(
    r"\b(slachtoffer\w*|aanslag\w*|terroris\w*|verkracht\w*|kut|klote\w*|kanker\w*|shit|fuck\w*|hoer\w*|neger\w*|lijk|lijken|"
    r"moordenaar\w*|doodgeschoten|opgehangen|ophangen|executie\w*|marihuana|cocaïne|heroïne|joint|gokken|casino|"
    r"borst\w*|penis|vagina|condoom\w*|prostitu\w*|porno\w*|naakt\w*|dronk|drinken|drank|dronkaard|zuipen|zuipt|"
    r"gewond\w*|ongeluk\w*|ramp|rampen|overleden|overlijden|crematie|uitvaart|scheiding|ontslag|ontslagen|"
    r"vluchteling\w*|asiel\w*|migrant\w*|vreemdeling\w*|immigr\w*|discriminatie|rascist\w*|"
    r"pistool|revolver|kogel\w*|granaat|granaten|raket\w*|bombardement\w*|invasie|bezetting)\b", re.I)
ENGELS = {'the', 'and', 'are', 'you', 'that', 'this', 'with', 'have', 'what', 'it'}
VREEMD = re.compile(r"[^\u0000-\u024F\u2010-\u2027\u20AC]")   # buiten Latijns alfabet (Cyrillisch, Arabisch, CJK, ...)
KABYLISCH = re.compile(r"[ɛɣḍḥṛṣṭẓčǧ]")
GOED_DUBBEL = {'had', 'dat', 'wie', 'is', 'nu', 'die', 'wat', 'heel', 'zo', 'ja', 'nee', 'nou', 'hoe', 'ver', 'toe', 'steeds', 'vaak', 'weer', 'je', 'me', 'ze', 'we'}
NOEM = {'het', 'de', 'dat', 'dit', 'in', 'met', 'van', 'bij', 'zonder', 'na'}
TAALNAMEN = set('engels frans duits nederlands spaans italiaans japans chinees portugees russisch grieks latijn arabisch '
                'turks pools zweeds deens noors fins koreaans hebreeuws esperanto berbers kabylisch'.split())
VOORNW = {'ik', 'jij', 'hij', 'zij', 'wij', 'we', 'ze', 'hem', 'mij', 'me', 'hen'}
BEZ_AMBIG = {'haar', 'hun', 'zijn', 'ons', 'je', 'jullie'}
FEESTEN = {'kerstmis', 'pasen', 'valentijnsdag', 'sinterklaas', 'pinksteren', 'koningsdag', 'halloween'}


def norm(zin):
    return re.sub(r'[^\w ]', '', zin.casefold().replace('’', "'")).strip()


def lees(pad):
    op = gzip.open if str(pad).endswith('.gz') else open
    with op(pad, 'rt', encoding='utf-8') as f:
        for regel in f:
            yield json.loads(regel)


def zinnen_uit_bank():
    s = set()
    for n in NIVEAUS:
        tekst = (SITE / f'zinnen-{n}.js').read_text(encoding='utf-8')
        for r in json.loads(tekst[tekst.index('export default ') + 15:].rstrip().rstrip(';')):
            s.add(norm(r['t'].replace('|', ' ')))
    return s


def zinnen_uit_voorbeelden():
    s = set()
    for pad in sorted(SITE.glob('uitleg*.js')):
        for m in re.finditer(r"zin:\s*'((?:[^'\\]|\\.)+)'", pad.read_text(encoding='utf-8')):
            s.add(norm(m.group(1)))
    return s


def zinnen_uit_lesmethode():
    s = set()
    with open(GL / 'corpus' / '1-zinnen-uit-bron.csv', encoding='utf-8-sig', newline='') as f:
        for r in csv.DictReader(f, delimiter=';'):
            s.add(norm(r['zin']))
    return s


def signalen(r, lager, freq, weg):
    """Lijst (ernst, code) voor een zin. Elke code is een controleerbare regel."""
    sig = []
    zin = r['zin']
    tok = r['tokens']
    teksten = [t['tekst'] for t in tok]
    woorden = [t for t in tok if t['woordsoort'] != 'lt']
    a = r['analyse_hoofdzin']
    gv = set(r['geschikt_voor'])
    # --- vorm en volledigheid
    if not zin or zin != zin.strip():
        sig.append(('hard', 'vorm:leeg_of_spaties'))
    if len(woorden) < 2:
        sig.append(('hard', 'vorm:minder_dan_2_woorden'))
    if zin[-1:] not in ('.', '!', '?'):
        sig.append(('hard', 'vorm:geen_zinseinde'))
    if zin[:1].islower():
        sig.append(('hard', 'vorm:begint_met_kleine_letter'))
    if '...' in zin or '…' in zin:
        sig.append(('vermoed', 'vorm:beletselteken'))
    if zin.count('"') % 2 or zin.count('(') != zin.count(')'):
        sig.append(('vermoed', 'vorm:haakjes_of_aanhalingstekens_onevenwichtig'))
    if re.search(r'\d', zin):
        sig.append(('handmatig', 'vorm:cijfers'))
    if re.search(r'https?:|www\.|@|#', zin):
        sig.append(('hard', 'vorm:url_of_mention'))
    if re.search(r'[.!?]\s+\S', zin):
        sig.append(('vermoed', 'vorm:meer_dan_een_zin'))
    if re.sub(r'\s+', '', ''.join(teksten)) != re.sub(r'\s+', '', zin):
        sig.append(('hard', 'vorm:tokens_komen_niet_overeen_met_zin'))
    # --- taal
    if VREEMD.search(zin):
        sig.append(('hard', 'taal:vreemd_schrift'))
    if KABYLISCH.search(zin):
        sig.append(('hard', 'taal:kabylische_letters'))
    kleine = [w.lower() for w in teksten]
    if sum(w in ENGELS for w in kleine) >= 2 and not any(w in ('de', 'het', 'een', 'en', 'van') for w in kleine):
        sig.append(('vermoed', 'taal:waarschijnlijk_engels'))
    for x, y in zip(kleine, kleine[1:]):
        if x == y and x.isalpha():
            sig.append(('vermoed' if x in GOED_DUBBEL else 'hard', 'taal:dubbel_woord'))
            break
    if any(t.isalpha() and freq.get(t.lower(), 0) <= 1 and not t[:1].isupper() for t in teksten):
        sig.append(('vermoed', 'taal:woord_komt_maar_een_keer_voor_in_corpus'))
    # --- inhoud
    if weg.search(zin):
        sig.append(('vermoed', 'inhoud:woordenlijst_bouw_kandidaten'))
    if INHOUD_EXTRA.search(zin):
        sig.append(('vermoed', 'inhoud:onafhankelijke_lijst'))
    if any(w in FEESTEN for w in kleine):
        sig.append(('handmatig', 'inhoud:feestdag_religie'))
    if 'thema politiek, religie of nieuws' in r.get('aandachtspunten', []):
        sig.append(('vermoed', 'inhoud:thema_politiek_religie_nieuws'))
    # --- annotatie, onafhankelijk van de generator
    n = len(tok)
    ww = {i + 1 for i, t in enumerate(tok) if t['woordsoort'] == 'ww'}
    pv, wg, og = a['persoonsvorm'] or [], a['werkwoordelijk_gezegde'] or [], a['onderwerp'] or []
    lv, mv = a['lijdend_voorwerp'] or [], a['meewerkend_voorwerp'] or []
    alle = set(pv) | set(wg) | set(og) | set(lv) | set(mv) | set(a['werkwoordelijk_deel'] or []) | set(a['naamwoordelijk_deel'] or [])
    if any(i < 1 or i > n for i in alle):
        sig.append(('hard', 'ontleding:index_buiten_zin'))
    if 'pv' in gv and (not pv or any(i not in ww for i in pv)):
        sig.append(('hard', 'ontleding:pv_is_geen_werkwoord'))
    if wg and pv and not set(pv) <= set(wg):
        sig.append(('hard', 'ontleding:pv_niet_in_wg'))
    if 'og' in gv and not og:
        sig.append(('hard', 'ontleding:geen_onderwerp'))
    if set(og) & set(wg):
        sig.append(('hard', 'ontleding:onderwerp_overlapt_gezegde'))
    if set(lv) & (set(og) | set(wg)) or set(mv) & (set(lv) | set(og) | set(wg)):
        sig.append(('hard', 'ontleding:voorwerp_overlapt_ander_zinsdeel'))
    for i, t in enumerate(tok):
        w = t['tekst'].lower()
        if w in ('de', 'het', 'een') and t['woordsoort'] != 'lw':
            if not (w == 'het' and t['woordsoort'] == 'vn') and not (w == 'een' and i + 1 < n and teksten[i + 1].lower() == 'van'):
                sig.append(('vermoed', 'ontleding:lidwoord_niet_als_lw'))   # 'het' als vnw en 'een van' zijn juist
        if w in VOORNW and t['woordsoort'] != 'vn':
            sig.append(('vermoed', 'ontleding:persoonlijk_vnw_niet_als_vn'))
        if w in ('niet', 'nooit', 'altijd') and t['woordsoort'] not in ('bw', 'bn?'):
            sig.append(('vermoed', 'ontleding:bijwoord_anders_gelabeld'))
        if w == 'meer' and t['woordsoort'] == 'tw' and i > 0 and tok[i - 1]['woordsoort'] == 'lw':
            sig.append(('vermoed', 'ontleding:het_meer_als_telwoord'))
        if w in TAALNAMEN:
            sig.append(('handmatig', 'eigennaam:taalnaam'))
        if t['woordsoort'] == 'ww' and wg and (i + 1) not in wg and r['kenmerken'].get('persoonsvormen', 1) == 1 \
                and (i == 0 or tok[i - 1]['tekst'].lower() not in NOEM | {'te'}):
            sig.append(('vermoed', 'ontleding:werkwoord_buiten_gezegde'))
        if t['woordsoort'] == 'vn' and w in BEZ_AMBIG and t.get('subtype') == 'bezittelijk':
            j = i + 1
            while j < n and tok[j]['woordsoort'] in ('bn', 'tw'):
                j += 1
            if j >= n or tok[j]['woordsoort'] != 'zn':
                sig.append(('vermoed', 'ontleding:bezittelijk_zonder_zn'))
    if tok and tok[0]['woordsoort'] == 'zn' and tok[0]['tekst'][:1].isupper() and tok[0]['tekst'].lower() not in lager:
        sig.append(('handmatig', 'eigennaam:onbekend_woord_aan_zinsbegin'))
    for i, t in enumerate(tok):
        if i > 0 and t['woordsoort'] == 'zn' and t['tekst'][:1].isupper() and tok[i - 1]['woordsoort'] in ('lw', 'bn'):
            sig.append(('handmatig', 'eigennaam:hoofdletter_na_lidwoord_of_bijvoeglijk'))
            break
    if r['kenmerken'].get('persoonsvormen', 1) > 1 and gv & {'wg', 'og', 'lv', 'mv'}:
        sig.append(('handmatig', 'ontleding:samengestelde_zin_alleen_hoofdzin'))
    if r.get('aandachtspunten'):
        sig.append(('info', 'ontleding:aandachtspunt_in_bron'))   # bronnotitie; telt niet mee voor de ernst
    return sig


def zwaarste(sig):
    for e in ERNST:
        if any(s[0] == e for s in sig):
            return e
    return 'geen_signaal'


def analyseer():
    """Geeft (resultaat, per_zin) terug; per_zin = lijst (record, signalen, ernst)."""
    alle = list(lees(DATA / 'treebanks.jsonl')) + list(lees(DATA / 'tatoeba.jsonl.gz'))
    sys.path.insert(0, str(GL / 'bouw'))
    from kandidaten import WEG
    freq = collections.Counter(t['tekst'].lower() for r in alle for t in r['tokens'] if t['tekst'].isalpha())
    lager = {t['tekst'] for r in alle for t in r['tokens'] if t['tekst'][:1].islower()}
    bank, voorbeelden, lesmethode = zinnen_uit_bank(), zinnen_uit_voorbeelden(), zinnen_uit_lesmethode()

    eerste, dubbel_van = {}, {}
    for r in alle:
        k = norm(r['zin'])
        if k in eerste:
            dubbel_van[r['id']] = eerste[k]
        else:
            eerste[k] = r['id']

    tel = collections.Counter()
    per_code = collections.Counter()
    voorbeeld = collections.defaultdict(list)
    cel = collections.defaultdict(collections.Counter)
    herkomst = collections.Counter()
    bron_ernst = collections.defaultdict(collections.Counter)
    uit = []
    for r in alle:
        sig = signalen(r, lager, freq, WEG)
        k = norm(r['zin'])
        if r['id'] in dubbel_van:
            sig.append(('hard', 'dubbel:zin_staat_al_eerder_in_corpus'))
        if k in lesmethode:
            sig.append(('hard', 'licentie:zin_staat_in_lesmethode_csv'))
        if k in bank:
            tel['in_live_bank'] += 1
        if k in voorbeelden:
            tel['in_uitleg_voorbeelden'] += 1
        lic = r['licentie']
        tatoeba = r['bron'] == 'Tatoeba'
        if lic not in LICENTIES_PER_SET.get(r['set'], ()):
            sig.append(('hard', 'licentie:licentie_past_niet_bij_set'))
        if tatoeba and not re.search(r'tatoeba\.org/sentences/show/\d+ · \S', r['herkomst']):
            sig.append(('hard', 'licentie:tatoeba_zonder_id_of_bijdrager'))
        if not tatoeba and 'lpino' not in r['herkomst'] and 'assy' not in r['herkomst'] and 'assy' not in r['bron']:
            sig.append(('handmatig', 'licentie:treebank_herkomst_onduidelijk'))
        if r['beoordeling'] is not None:
            tel['heeft_beoordeling_veld'] += 1
        e = zwaarste(sig)
        tel[('ernst', e)] += 1
        bron_ernst[r['set']][e] += 1
        herkomst[(r['set'], r['bron'][:60], lic)] += 1
        codes = sorted({c for _, c in sig})
        for c in codes:
            per_code[c] += 1
            if len(voorbeeld[c]) < 4:
                voorbeeld[c].append({'id': r['id'], 'zin': r['zin']})
        for o in r['geschikt_voor']:
            cel[(o, r['niveau_indicatie'], r['set'])][e] += 1
        uit.append((r, codes, e))

    leeg = lambda c: {'totaal': sum(c.values()), **{e: c.get(e, 0) for e in ERNST + ['geen_signaal']}}
    per_onderwerp_niveau = {}
    for o in ONDERWERPEN:
        for n in NIVEAUS:
            c = collections.Counter()
            for s in LICENTIES_PER_SET:
                c.update(cel.get((o, n, s), {}))
            per_onderwerp_niveau[f'{o}|{n}'] = leeg(c)
    resultaat = {
        'totaal_zinnen': len(alle),
        'sets': dict(sorted(collections.Counter(r['set'] for r in alle).items())),
        'niveau_indicatie': dict(sorted(collections.Counter(r['niveau_indicatie'] for r in alle).items())),
        'ernst': {e: tel[('ernst', e)] for e in ERNST + ['geen_signaal']},
        'ernst_per_set': {s: dict(sorted(c.items())) for s, c in sorted(bron_ernst.items())},
        'herkomst_licentie': [{'set': s, 'bron': b, 'licentie': l, 'aantal': n} for (s, b, l), n in sorted(herkomst.items())],
        'duplicaten_in_corpus': len(dubbel_van),
        'overlap_live_bank_exact': tel['in_live_bank'],
        'overlap_uitleg_voorbeelden_exact': tel['in_uitleg_voorbeelden'],
        'lesmethode_zinnen_in_csv': len(lesmethode),
        'zinnen_met_ingevulde_beoordeling': tel['heeft_beoordeling_veld'],
        'signalen_per_code': dict(sorted(per_code.items())),
        'voorbeelden_per_code': {c: v for c, v in sorted(voorbeeld.items())},
        'geschikt_voor_per_onderwerp_niveau': per_onderwerp_niveau,
        'geschikt_voor_per_onderwerp_niveau_set': {f'{o}|{n}|{s}': leeg(c) for (o, n, s), c in sorted(cel.items())},
    }
    return resultaat, uit


def main():
    UIT.mkdir(exist_ok=True)
    resultaat, uit = analyseer()
    with gzip.open(UIT / 'signalen.tsv.gz', 'wt', encoding='utf-8') as f:
        f.write('id\tset\tniveau\tgeschikt_voor\tzwaarste\tsignalen\n')
        for r, codes, e in uit:
            f.write(f"{r['id']}\t{r['set']}\t{r['niveau_indicatie']}\t{','.join(r['geschikt_voor'])}\t{e}\t{';'.join(codes)}\n")
    (HIER / 'corpus-analyse.json').write_text(json.dumps(resultaat, ensure_ascii=False, indent=1, sort_keys=True) + '\n', encoding='utf-8')
    print(json.dumps({k: resultaat[k] for k in ('totaal_zinnen', 'ernst', 'duplicaten_in_corpus', 'overlap_live_bank_exact')}, ensure_ascii=False))


if __name__ == '__main__':
    main()
