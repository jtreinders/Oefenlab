#!/usr/bin/env python3
"""Kiest zinnen uit Tatoeba voor de taallabs en schrijft <lab>.tatoeba.js naast het lab.

    python3 -I bronnen/taallab/tatoeba/kies.py <map met Tatoeba-bestanden> [--kandidaten]

De map bevat (namen mogen een voorvoegsel hebben):
  Zinparen_in_Nederlands-Engels/Frans/Duits_*.tsv   nl-nummer, nl-zin, nummer, zin
  eng/fra/deu_sentences_detailed*.bz2               nummer, taal, zin, maker, ...
De grote bestanden staan niet in de repository. Bron: tatoeba.org, licentie CC BY 2.0 FR.

Werkwijze: het script zoekt korte, eenvoudige zinnen waarin de vorm van het lab direct achter een
persoonlijk voornaamwoord staat, en kiest er per stap en per regel evenveel. Zinnen die na lezen niet
geschikt bleken, staan in afgekeurd.txt (een nummer per regel, met de reden erachter).
Met --kandidaten schrijft het niets weg, maar toont het de keuze om na te lezen.
"""
import bz2, glob, json, re, sys, zlib
from collections import Counter, defaultdict
from pathlib import Path

HIER = Path(__file__).resolve().parent
SITE = HIER.parents[2] / 'site'
PER_STAP = 12
STAPPEN = ['klik', 'kies', 'vul']
TALEN = {'engels': ('Engels', 'eng'), 'frans': ('Frans', 'fra'), 'duits': ('Duits', 'deu')}

# Onderwerpen waar we in een oefenlab voor de onderbouw van wegblijven (doeltaal en Nederlands).
GEVOELIG = re.compile(r'\b(dood|doden|sterf|stierf|moord|zelfmoord|dronken|drugs?|seks\w*|naakt|god|hel|duivel|oorlog|wapen|geweer|pistool|ziek\w*|kanker|zwanger|gescheiden|scheiden|arm|rijk|dik|lelijk|dom|stom|gek|idioot|haat|bang|verliefd|kus\w*|bier|wijn|alcohol|rok\w*|sigaret\w*|gevangenis|politie|dief|schuld\w*|ontslagen|werkloos|eenzaam|depress\w*|huil\w*|bloed|pijn|leugenaar|lieg\w*|verslaafd|getrouwd|vrijgezel|homo|lesbisch|jood\w*|moslim|christen|atheïst|religie|kerk|bid\w*|schat|lieverd|maagd|vermoord\w*|verdrietig|wanhopig|ellendig|blut|failliet|vijand\w*|slaaf|slaven|bedrieg\w*|verraad\w*|monster|lafaard|mislukk\w*|kaal|kanon|slachtoffer|verdachte|spion|dakloos|wees|liefde|hou|houd|houdt|houden|geliefd\w*|ge|gij|geld|jaloers|schuldig|onschuldig|gevaar\w*|vrouw|man|meisje van|baas|slecht\w*|zwak|lui|vies|vuil|saai|leugen\w*|geheim\w*|probleem|problemen)\b', re.I)
GEVOELIG_DOEL = re.compile(r"\b(love|kill\w*|dead|die|death|drunk|sex\w*|naked|hell|devil|war|gun|sick|ill|cancer|pregnant|poor|rich|fat|ugly|stupid|crazy|idiot|hate|aime|amour|amoureu\w+|mort\w*|tuer|ivre|guerre|malade|enceinte|pauvre|riche|gros|laid|fou|folle|liebe|tot|krank|schwanger|reich|hässlich|dumm|verrückt|hasse|verliebt|betrunken|krieg)\b", re.I)
# De Nederlandse vertaling moet het werkwoord letterlijk hebben; anders helpt ze niet.
# Ook het onderwerp moet in de vertaling terugkomen.
NL_OND = {'ich': r'\bik\b', 'je': r'\bik\b', 'i': r'\bik\b', 'du': r'\b(je|jij)\b', 'tu': r'\b(je|jij)\b', 'er': r'\b(hij|het)\b', 'il': r'\b(hij|zij|ze|het)\b', 'ev': r'\b(hij|zij|ze|het)\b', 'wir': r'\b(we|wij)\b', 'nous': r'\b(we|wij)\b', 'ihr': r'\bjullie\b', 'vous': r'\b(u|jullie)\b', 'ils': r'\b(ze|zij)\b', 'mv': r'\b(je|jij|u|jullie|we|wij|ze|zij)\b'}
NL_WW = {'zijn': r'\b(ben|bent|is|zijn)\b', 'hebben': r'\b(heb|hebt|heeft|hebben)\b', 'was': r'\b(was|waren)\b', 'had': r'\b(had|hadden)\b'}

# Per lab: taal, [(onderwerpen, vorm, regel, werkwoord tussen haakjes of '')], extra eis aan de rest van de zin.
PART_DE = re.compile(r'\b(ge\w+(t|en)|\w+iert)\b')
def geen_hulpww_de(rest):
    laatste = rest.rstrip('.').split()[-1]
    return not PART_DE.search(rest) and not (laatste.islower() and re.search(r'(en|t)$', laatste) and laatste not in ('alt', 'kalt', 'nett', 'laut', 'gut', 'spät', 'leicht', 'bereit', 'weit', 'dort', 'nicht', 'jetzt', 'heute', 'oft', 'allein'[:0] or 'x'))
def de_tabel(sein, haben, nl1, nl2):
    P = [('Ich', 'ich'), ('Du', 'du'), ('Er|Es', 'er'), ('Wir', 'wir'), ('Ihr', 'ihr')]
    return [(o, v, r, inf, nl) for vormen, inf, nl in ((sein, 'sein', nl1), (haben, 'haben', nl2)) for (o, r), v in zip(P, vormen.split())]
LABS = {
    'engels/to-be': dict(vormen=[('I', 'am', 'i', '', 'zijn'), ('He|She|It', 'is', 'ev', '', 'zijn'), ('You|We|They', 'are', 'mv', '', 'zijn')],
                         eis=lambda rest: not re.search(r'\b(\w+ing|going|been|am|is|are|was|were)\b', rest)),
    'frans/etre': dict(vormen=[('Je', 'suis', 'je', '', 'zijn'), ('Tu', 'es', 'tu', '', 'zijn'), ('Il|Elle', 'est', 'il', '', 'zijn'), ('Nous', 'sommes', 'nous', '', 'zijn'), ('Vous', 'êtes', 'vous', '', 'zijn'), ('Ils|Elles', 'sont', 'ils', '', 'zijn')],
                       eis=lambda rest: not re.match(r"(en train|\w+é(e|s|es)?\b|all\w+|ven\w+|part\w+|sort\w+|n[ée]e?s?\b|mort\w*|rest\w+|tomb\w+|arriv\w+|entr\w+|mont\w+|descend\w+|devenu\w*|retourn\w+|rentr\w+)", rest)),
    'frans/avoir': dict(vormen=[("J'", 'ai', 'je', '', 'hebben'), ('Tu', 'as', 'tu', '', 'hebben'), ('Il|Elle', 'a', 'il', '', 'hebben'), ('Nous', 'avons', 'nous', '', 'hebben'), ('Vous', 'avez', 'vous', '', 'hebben'), ('Ils|Elles', 'ont', 'ils', '', 'hebben')],
                        eis=lambda rest: bool(re.match(r"(un|une|des|le|la|les|l'|mon|ma|mes|ton|ta|tes|son|sa|ses|notre|nos|votre|vos|leur|leurs|deux|trois|quatre|cinq|six|dix|faim|soif|raison|tort|froid|chaud|sommeil|beaucoup de|beaucoup d'|besoin|envie|assez de|assez d'|du|de la|quelques|plusieurs|cours|rendez-vous)(\b|(?<='))", rest))),
    'duits/sein-haben': dict(vormen=de_tabel('bin bist ist sind seid', 'habe hast hat haben habt', 'zijn', 'hebben'), eis=geen_hulpww_de, opties={'sein': 'bin,bist,ist,sind,seid', 'haben': 'habe,hast,hat,haben,habt'}),
    'duits/praeteritum-sein-haben': dict(vormen=de_tabel('war warst war waren wart', 'hatte hattest hatte hatten hattet', 'was', 'had'), eis=geen_hulpww_de, opties={'sein': 'war,warst,waren,wart', 'haben': 'hatte,hattest,hatten,hattet'}),
}

def vind(map_, patroon):
    f = sorted(glob.glob(str(Path(map_) / patroon)))
    if not f: sys.exit(f'Niet gevonden in {map_}: {patroon}')
    return f[0]

def kaal(z): return re.sub(r'[\[\]]', '', z.split('|')[0]).replace('___', '').replace('  ', ' ').strip().lower()

def main():
    map_ = sys.argv[1]; kandidaten = '--kandidaten' in sys.argv
    afgekeurd = {int(r.split()[0]) for r in (HIER / 'afgekeurd.txt').read_text(encoding='utf-8').splitlines() if r.strip() and not r.startswith('#')}
    per_taal = defaultdict(dict)
    for lab, cfg in LABS.items(): per_taal[lab.split('/')[0]][lab] = cfg
    for vak, labs in per_taal.items():
        naam, code = TALEN[vak]
        paren = {}                                   # nummer -> (zin, nl-nummer, nl-zin)
        with open(vind(map_, f'*Nederlands-{naam}*.tsv'), encoding='utf-8-sig') as f:
            for regel in f:
                d = regel.rstrip('\n').split('\t')
                if len(d) != 4 or not d[0].isdigit() or not d[2].isdigit(): continue
                nr = int(d[2])
                if nr not in paren or len(d[1]) < len(paren[nr][2]): paren[nr] = (d[3].strip().replace('’', "'"), int(d[0]), d[1].strip())
        freq = Counter(w for z, _, _ in paren.values() for w in re.findall(r"[^\W\d_]+", z.lower()))
        rang = {w: i for i, (w, _) in enumerate(freq.most_common())}
        gekozen = {}
        for lab, cfg in labs.items():
            eigen = {kaal(z) for z in re.findall(r"'((?:[^'\\]|\\.)*)'", (SITE / f'{lab.replace("/", "/grammatica/")}.js').read_text(encoding='utf-8'))}
            alle_vormen = {v for _, v, *_ in cfg['vormen']}
            per_regel = defaultdict(list)
            for nr, (zin, nlnr, nl) in paren.items():
                if nr in afgekeurd or '|' in zin or not zin.endswith('.') or re.search(r'[,;:"“”«»()\d!?…–-]', zin[:-1]) or zin.count('.') > 1: continue
                woorden = zin.split()
                if not 3 <= len(woorden) <= 7 or len(nl.split()) > 9 or not nl[-1] in '.': continue
                if GEVOELIG.search(nl) or GEVOELIG_DOEL.search(zin) or re.search(r'\b(Tom|Mary|Maria|Marie|Jesus|Gott|Dieu|God)\b', zin): continue
                for onderw, vorm, regel, inf, nlww in cfg['vormen']:
                    m = re.match(rf"({onderw})( ?){re.escape(vorm)} (.+)$", zin)
                    if not m or (m.group(2) == '') != onderw.endswith("'"): continue
                    rest = m.group(3)
                    if not cfg['eis'](rest) or any(re.search(rf"\b{re.escape(v)}\b", rest) for v in alle_vormen): break
                    tokens = re.findall(r"[^\W\d_]+", rest.lower())
                    if any(rang.get(w, 99999) > 2000 for w in tokens) or not any(len(w) >= 4 for w in tokens) or not re.search(NL_WW[nlww], nl.lower()) or not re.search(NL_OND[regel], nl.lower()): break
                    plak = '' if onderw.endswith("'") else ' '
                    haak = f' ({inf})' if inf else ''
                    klik = f"[{m.group(1)}{vorm}] {rest}" if not plak else f"{m.group(1)} " + ' '.join(f'[{v}]' for v in vorm.split()) + f" {rest}"
                    gat = f"{m.group(1)}{plak}___{haak} {rest}|{vorm}|{regel}"
                    if kaal(klik) in eigen: break
                    score = zlib.crc32(str(nr).encode())                # vaste, willekeurige volgorde: afwisseling in plaats van steeds de kortste zinnen
                    per_regel[regel].append((score, nr, {'klik': f'{klik}||{regel}', 'gat': gat, 'nl': nl, 'nlnr': nlnr, 'slot': tokens[-1] if tokens else '', 'inf': inf}))
                    break
            regels = list(dict.fromkeys(v[2] for v in cfg['vormen']))
            per = PER_STAP // len(regels) or 1
            uit = {s: [] for s in STAPPEN}; slot_gebruikt = set()
            for regel in regels:
                rij = sorted(per_regel[regel], key=lambda t: t[:2]); k = 0; tel = Counter()
                for score, nr, it in rij:
                    if k >= per * len(STAPPEN): break
                    if it['slot'] in slot_gebruikt or (it['inf'] and tel[it['inf']] >= (per * len(STAPPEN) + 1) // 2): continue
                    slot_gebruikt.add(it['slot']); tel[it['inf']] += 1
                    stap = STAPPEN[k % len(STAPPEN)]; k += 1
                    keuzes = '|' + cfg['opties'][it['inf']] if stap == 'kies' and 'opties' in cfg else ''      # zelfde knoppen als de eigen zinnen van het lab
                    uit[stap].append([it['klik'] if stap == 'klik' else it['gat'] + keuzes, it['nl'], nr, '', it['nlnr']])
                if k < per * len(STAPPEN): print(f'LET OP {lab}: regel {regel} heeft maar {k} zinnen')
            gekozen[lab] = uit
        nodig = {t[2] for uit in gekozen.values() for rij in uit.values() for t in rij}
        makers = {}
        with bz2.open(vind(map_, f'*{code}_sentences_detailed*bz2'), 'rt', encoding='utf-8') as f:
            for regel in f:
                d = regel.split('\t', 4)
                if d[0].isdigit() and int(d[0]) in nodig: makers[int(d[0])] = d[3] if d[3] != r'\N' else ''
        for lab, uit in gekozen.items():
            for rij in uit.values():
                for t in rij: t[3] = makers.get(t[2], '')
            if kandidaten:
                for stap, rij in uit.items():
                    for t in rij: print(f'{lab}\t{stap}\t{t[2]}\t{t[0]}\t{t[1]}')
                continue
            kop = ('// Zinnen uit Tatoeba (tatoeba.org), licentie CC BY 2.0 FR. Gekozen door bronnen/taallab/tatoeba/kies.py.\n'
                   '// Niet met de hand aanpassen. Per zin: [zin in labnotatie, Nederlandse vertaling, nummer van de zin, maker, nummer van de vertaling].\n')
            body = ',\n'.join(f'  {stap}: [\n' + ',\n'.join('    ' + json.dumps(t, ensure_ascii=False) for t in rij) + '\n  ]' for stap, rij in uit.items())
            (SITE / f'{lab.replace("/", "/grammatica/")}.tatoeba.js').write_text(f'{kop}export default {{\n{body}\n}};\n', encoding='utf-8')
            print(lab, {s: len(r) for s, r in uit.items()})

if __name__ == '__main__': main()
