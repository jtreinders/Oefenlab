"""Onafhankelijke controle van de live oefenbank (zinnen-1F/2F/3F.js), per onderwerp en niveau.

Gebruik (vanuit de root van de repository):
    python3 bronnen/grammaticalab/kwaliteit/bank_controle.py [--site pad/naar/site/nederlands/grammaticalab] [--json uit.json]

De controles zijn geschreven los van de generator (bouw_bank.py): ze kijken alleen naar de uitkomst (tokens, woordsoorten,
onderwerpen) en toetsen die aan regels uit de Nederlandse grammatica. Een generator wordt dus niet met zijn eigen
verwachte antwoorden vergeleken. Telling is per zin; 'nagekeken' zijn de zinnen die in Oefenen komen (n=1), de rest
komt alleen in Vrij proberen.
"""
import argparse, collections, json, pathlib, re, sys

HIER = pathlib.Path(__file__).resolve().parent
STANDAARD = HIER.parent.parent.parent / 'site' / 'nederlands' / 'grammaticalab'
NIVEAUS = ('1F', '2F', '3F')
ONDERWERPEN = ('pv', 'wg', 'og', 'lv', 'mv', 'zn', 'lw', 'bn', 'vn')
NOEM = {'het', 'de', 'dat', 'dit', 'in', 'met', 'van', 'bij', 'zonder', 'na'}
AMBIG_BEZ = {'haar', 'hun', 'zijn', 'ons', 'je', 'jullie'}
TAALNAMEN = set('engels frans duits nederlands spaans italiaans japans chinees portugees russisch grieks latijn arabisch turks pools zweeds deens noors fins'.split())
FEESTEN = {'kerstmis', 'pasen', 'valentijnsdag', 'sinterklaas'}
VOORNW = {'ik', 'jij', 'hij', 'wij', 'we', 'hem', 'mij', 'me', 'hen'}


def laad(site):
    uit = {}
    for n in NIVEAUS:
        t = (site / f'zinnen-{n}.js').read_text(encoding='utf-8')
        uit[n] = json.loads(t[t.index('export default ') + 15:].rstrip().rstrip(';'))
    return uit


def controles(r, lager):
    """Geeft codes met ernst: (code, 'hard'|'vermoed'|'twijfel'). Een 'hard' fout geeft een fout antwoord."""
    t, p, k = r['t'].split('|'), r['p'], r['k'].split()
    w = set(r.get('w', []))
    uit = []
    antw = lambda *o: any(x in k for x in o)
    if w:
        for i, c in enumerate(p):
            if c == 'w' and i not in w and (i == 0 or t[i - 1].lower() not in NOEM):
                uit.append(('werkwoord_buiten_gezegde', 'hard'))
                break
    for i in range(1, len(t)):
        if t[i].lower() == 'meer' and p[i] == 't' and p[i - 1] == 'l' and antw('zn', 'lw', 'bn'):
            uit.append(('het_meer_als_telwoord', 'hard'))
    if p[0] == 'z' and t[0][:1].isupper() and t[0].lower() not in lager and antw('zn', 'lw', 'bn'):
        uit.append(('naam_aan_zinsbegin_als_soortnaam', 'vermoed'))   # kleine-letterlijst komt alleen uit de bank: valse alarmen mogelijk
    for i, c in enumerate(p):
        if t[i].lower() in AMBIG_BEZ and f'{i}b' in r.get('y', '') and c == 'v':
            j = i + 1
            while j < len(p) and p[j] in 'bt':
                j += 1
            if j >= len(p) or p[j] not in 'ze':
                uit.append(('bezittelijk_zonder_zn', 'vermoed'))
                break
    if antw('lw'):
        for i, c in enumerate(p):
            if c == 'l':
                j = i + 1
                while j < len(p) and p[j] in 'bt':
                    j += 1
                if j >= len(p) or p[j] not in 'ze':
                    uit.append(('lw_zonder_zn_erachter', 'twijfel'))
                    break
    for i, c in enumerate(p):
        if t[i].lower() in ('de', 'het', 'een') and c not in 'lv':
            uit.append(('lidwoord_niet_lw', 'vermoed'))   # 'een van', 'er een': telwoord/onbepaald vnw is juist
            break
    for i, c in enumerate(p):
        if t[i].lower() in VOORNW and c != 'v':
            uit.append(('persoonlijk_vnw_niet_vn', 'hard'))
            break
    for i, c in enumerate(p):
        if t[i].lower() in TAALNAMEN and c == 'e':
            uit.append(('taalnaam_als_eigennaam', 'twijfel'))
            break
    if any(x.lower() in FEESTEN and p[i] == 'e' for i, x in enumerate(t)):
        uit.append(('feestdag_als_eigennaam', 'twijfel'))
    if antw('zn') and 'e' in p and any(i > 0 and c == 'z' and t[i][:1].isupper() for i, c in enumerate(p)):
        uit.append(('hoofdletter_soortnaam_midden', 'hard'))
    if antw('pv') and 'v' in r and r['v'] == 0 and t[-1] != '?':
        uit.append(('opdracht_pv_vooraan', 'info'))
    if antw('og') and r.get('o') and set(r['o']) & w:
        uit.append(('onderwerp_overlapt_gezegde', 'hard'))
    if antw('mv') and r.get('m') and (set(r['m']) & set(r.get('o', [])) or set(r['m']) & w or set(r['m']) & set(r.get('l', []))):
        uit.append(('mv_overlapt_ander_zinsdeel', 'hard'))
    if antw('lv') and set(r.get('l', [])) & (set(r.get('o', [])) | w):
        uit.append(('lv_overlapt_ander_zinsdeel', 'hard'))
    if antw('wg') and not any(c == 'w' for c in p):
        uit.append(('geen_werkwoord', 'hard'))
    if antw('lw', 'bn') and not antw('zn') and 'e' in p and n_naam_1f(r):
        uit.append(('naam_in_lw_bn_route_zonder_zn', 'info'))
    return uit


def n_naam_1f(r):
    return 'e' in r['p']


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--site', default=str(STANDAARD))
    ap.add_argument('--json')
    a = ap.parse_args()
    bank = laad(pathlib.Path(a.site))
    alle = [(n, r) for n in NIVEAUS for r in bank[n]]
    lager = {x for _, r in alle for x in r['t'].split('|') if x[:1].islower()}
    lager |= {x.lower() for x in lager}
    res = {'cellen': {}, 'codes': {}, 'dubbele_zinnen': 0}
    per_code = collections.defaultdict(lambda: collections.Counter())
    voorbeelden = collections.defaultdict(list)
    teksten = collections.Counter(r['t'] for _, r in alle)
    res['dubbele_zinnen'] = sum(c for c in teksten.values() if c > 1)
    for n, r in alle:
        k = r['k'].split()
        gev = controles(r, lager)
        for o in k:
            c = res['cellen'].setdefault(f'{o}|{n}', {'totaal': 0, 'nagekeken': 0, 'ongezien': 0, 'hard': 0, 'hard_nagekeken': 0, 'twijfel': 0})
            c['totaal'] += 1
            c['nagekeken' if r.get('n') else 'ongezien'] += 1
            if any(e == 'hard' for _, e in gev):
                c['hard'] += 1
                c['hard_nagekeken'] += 1 if r.get('n') else 0
            if any(e in ('vermoed', 'twijfel') for _, e in gev):
                c['twijfel'] += 1
        for code, e in set(gev):
            per_code[code][(n, 'nagekeken' if r.get('n') else 'ongezien')] += 1
            if len(voorbeelden[code]) < 4 or (r.get('n') and sum(1 for v in voorbeelden[code] if v['nagekeken']) < 2):
                voorbeelden[code].append({'zin': r['t'].replace('|', ' '), 'niveau': n, 'nagekeken': bool(r.get('n')), 'ernst': e})
    res['codes'] = {c: {f'{n}|{s}': v for (n, s), v in sorted(cnt.items())} for c, cnt in sorted(per_code.items())}
    res['voorbeelden'] = {c: v[:6] for c, v in sorted(voorbeelden.items())}
    res['totaal'] = {n: len(bank[n]) for n in NIVEAUS}
    res['nagekeken'] = {n: sum(1 for r in bank[n] if r.get('n')) for n in NIVEAUS}
    if a.json:
        pathlib.Path(a.json).write_text(json.dumps(res, ensure_ascii=False, indent=1, sort_keys=True) + '\n', encoding='utf-8')
    print('totaal', res['totaal'], 'nagekeken', res['nagekeken'], 'dubbele zinnen', res['dubbele_zinnen'])
    for c, v in res['codes'].items():
        nk = sum(x for key, x in v.items() if key.endswith('nagekeken'))
        og = sum(x for key, x in v.items() if key.endswith('ongezien'))
        print(f'{c:38} nagekeken {nk:4}  ongezien {og:5}')
    hard_nagekeken = sum(c['hard_nagekeken'] for c in res['cellen'].values())
    return 1 if hard_nagekeken else 0


if __name__ == '__main__':
    sys.exit(main())
