#!/usr/bin/env python3
"""Herstelt dubbele en half uitgesneden plaatjes bij meerkeuzevragen van de examentrainer (#993).

Gebruik, na webp.py (zie README):
    python3 bronnen/examentrainer/plaatjes.py site/examentrainer/data           herstellen
    python3 bronnen/examentrainer/plaatjes.py site/examentrainer/data --check   alleen melden; foutcode 1 als er iets te doen is

De examen-pdf's zitten niet in de Toetsenbank, dus opnieuw uitsnijden kan niet. Bij het uitsnijden is een rij
plaatjes met A, B, C (en D) soms rechts (of boven) afgesneden; het afgesneden plaatje staat dan nog eens los
in de vraag, zonder letter. Soms staat een plaatje ook dubbel. Dit script, per meerkeuzevraag:
1. zoekt met plaatjes_match.py welk los plaatje precies in een ander plaatje van dezelfde vraag past;
   - helemaal erin ('binnen'): het losse plaatje is dubbel en gaat uit de vraag;
   - het steekt rechts of boven uit ('verder'): de strook wordt aangevuld met het losse plaatje
     (zelfde pixels, zelfde plek), daarna gaat het losse plaatje uit de vraag;
   steeds eerst het paar dat het best past, daarna opnieuw zoeken;
2. zet bij de vragen in LETTERS (plaatjes zonder letter) de plaatjes in een tabel van 2 x 2 met de letters eronder;
3. verwijdert plaatjes die nergens meer gebruikt worden, en werkt bytes, sha256 en versie in index.json bij.
Uitwerkbijlagen (…u.webp) worden nooit aangeraakt. Vragen die zowel in KB als in GL/TL staan, blijven in
beide banken staan (besluit JT); de plaatjes zijn gedeeld, de tekst wordt in beide banken gelijk hersteld.
Opnieuw draaien is veilig: er is dan niets meer te doen.
"""
import datetime, hashlib, json, os, re, sys
from PIL import Image
import numpy as np

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import plaatjes_match as M  # noqa: E402

KWALITEIT = 85   # gelijk aan webp.py
IMG = re.compile(r'\{img:([^}]+)\}')

# Plaatjes zonder letter: de antwoorden in een tabel van 2 x 2 (past ook op een telefoon), met onder elk plaatje
# de naam en de letter.
# 'volgorde' = de plaatjes in de volgorde A, B, C, D (met de hand vergeleken met de namen onder de plaatjes).
# 'oud' = de regels die vervangen worden (exacte tekst); staat 'oud' er niet meer, dan is het al hersteld.
LETTERS = {
    'NA1-KB-2013-1-29': {   # vier pictogrammen zonder A–D; opgeslagen in de volgorde D, B, C, A
        'oud': '{img:NA1-KB-2013-1_v29b.webp}\n{img:NA1-KB-2013-1_v29c.webp}\n{img:NA1-KB-2013-1_v29d.webp}\n'
               '{img:NA1-KB-2013-1_v29e.webp}\noxiderend | schadelijk | zeer giftig | corrosief\n**A** | **B** | **C** | **D**',
        'nieuw': '{img:NA1-KB-2013-1_v29e.webp} | {img:NA1-KB-2013-1_v29c.webp}\noxiderend | schadelijk\n**A** | **B**\n{img:NA1-KB-2013-1_v29d.webp} | {img:NA1-KB-2013-1_v29b.webp}\nzeer giftig | corrosief\n**C** | **D**',
    },
    'NA1-KB-2011-1-17': {   # vier foto's zonder A–D; opgeslagen in de volgorde A, D, B, C
        'oud': '{img:NA1-KB-2011-1_v17.webp}\n{img:NA1-KB-2011-1_v17b.webp}\n{img:NA1-KB-2011-1_v17c.webp}\n'
               '{img:NA1-KB-2011-1_v17d.webp}\ntransistor | weerstand | diode | potentiometer\n**A** | **B** | **C** | **D**',
        'nieuw': '{img:NA1-KB-2011-1_v17.webp} | {img:NA1-KB-2011-1_v17c.webp}\ntransistor | weerstand\n**A** | **B**\n{img:NA1-KB-2011-1_v17d.webp} | {img:NA1-KB-2011-1_v17b.webp}\ndiode | potentiometer\n**C** | **D**',
    },
    'NA1-KB-2004-1-42': {   # letters als losse rij boven vier losse tekeningen; volgorde zoals opgeslagen
        'oud': '**A** | **B** | **C** | **D**\n{img:NA1-KB-2004-1_v43.webp}\n{img:NA1-KB-2004-1_v43b.webp}\n'
               '{img:NA1-KB-2004-1_v43c.webp}\n{img:NA1-KB-2004-1_v43d.webp}',
        'nieuw': '{img:NA1-KB-2004-1_v43.webp} | {img:NA1-KB-2004-1_v43b.webp}\n**A** | **B**\n{img:NA1-KB-2004-1_v43c.webp} | {img:NA1-KB-2004-1_v43d.webp}\n**C** | **D**',
    },
}


def is_bijlage(naam):
    return bool(re.search(r'u\.[a-z]+$', naam))


class Plaatjes:
    """Laadt plaatjes één keer; houdt bij welke strook is aangevuld."""
    def __init__(self, map_):
        self.map = map_
        self.cache = {}
        self.masker = {}       # na aanvullen: waar het plaatje echt beeld heeft (de rest is wit opvulsel)
        self.gewijzigd = set()

    def pad(self, ex, naam):
        return os.path.join(self.map, 'afbeeldingen', ex, naam)

    def beeld(self, ex, naam):
        k = (ex, naam)
        if k not in self.cache:
            im = Image.open(self.pad(ex, naam))
            im.load()
            self.cache[k] = im
        return self.cache[k]

    def grijs(self, ex, naam):
        return M.grijs(self.beeld(ex, naam))

    def vul_aan(self, ex, strook, frag, dx, dy):
        """Plak frag op (dx, dy) tegen de strook; het canvas groeit waar nodig (wit)."""
        s, f = self.beeld(ex, strook), self.beeld(ex, frag)
        modus = 'RGBA' if 'A' in s.mode or 'A' in f.mode else 'RGB'
        s, f = s.convert(modus), f.convert(modus)
        oy = max(0, -dy)
        w = max(s.width, dx + f.width)
        h = max(oy + s.height, oy + dy + f.height)
        wit = (255, 255, 255, 255) if modus == 'RGBA' else (255, 255, 255)
        nieuw = Image.new(modus, (w, h), wit)
        nieuw.paste(f, (dx, oy + dy))
        # de strook zelf (met de letters) blijft leidend, maar alleen waar hij echt beeld heeft
        ms = self.masker.get((ex, strook))
        nieuw.paste(s, (0, oy), None if ms is None else Image.fromarray((ms * 255).astype(np.uint8)))
        m = np.zeros((h, w), bool)
        m[oy + dy:oy + dy + f.height, dx:dx + f.width] = self.masker.get((ex, frag), True)
        m[oy:oy + s.height, :s.width] |= True if ms is None else ms
        self.cache[(ex, strook)] = nieuw
        self.masker[(ex, strook)] = m
        self.gewijzigd.add((ex, strook))

    def bewaar(self):
        for ex, naam in sorted(self.gewijzigd):
            self.cache[(ex, naam)].save(self.pad(ex, naam), 'WEBP', quality=KWALITEIT, method=6)


def herstel_vraag(q, P, meld):
    """Geeft de nieuwe tekst van q (of dezelfde als er niets te doen is)."""
    tekst = q['tekst']
    # Op blz. 4 van uitwerkbijlage 700045-2-737u staat het rooster bij vraag 31.
    # Vraag 32 gebruikt die grafiek. De antwoordregel zelf heeft een eigen uitsnede.
    if q['id'] == 'NA1-KB-2007-2-32':
        rooster = 'NA1-KB-2007-2_v31u.webp'
        regel = '*Uitwerkbijlage:*\n{img:NA1-KB-2007-2_v32u.webp}'
        if rooster not in IMG.findall(tekst) and regel in tekst and os.path.isfile(P.pad(q['ex'], rooster)):
            meld(f"{q['id']}: rooster uit vraag 31 toegevoegd")
            return tekst.replace(regel, 'Gebruik de grafiek die je bij vraag 31 hebt getekend. Maak je deze vraag los? '
                                 'Teken dan eerst de grafiek voor boog D in dit rooster met de waarden uit de bron.\n'
                                 '{img:' + rooster + '}\n' + regel, 1)
    if q.get('vorm') != 'meerkeuze':
        return tekst
    if q['id'] in LETTERS and LETTERS[q['id']]['oud'] in tekst:
        tekst = tekst.replace(LETTERS[q['id']]['oud'], LETTERS[q['id']]['nieuw'])
        meld(f"{q['id']}: plaatjes in een tabel met de letters A–D")
    while True:
        namen = [n for n in dict.fromkeys(IMG.findall(tekst)) if not is_bijlage(n)]
        if len(namen) < 2:
            break
        grijs = {n: P.grijs(q['ex'], n) for n in namen}
        beste = None
        for s in namen:
            for f in namen:
                if s == f:
                    continue
                p = M.past(grijs[s], grijs[f], P.masker.get((q['ex'], s)))
                if p and (beste is None or p[0] < beste[0]):
                    beste = (p[0], s, f, p[1], p[2], p[3])
        if not beste:
            break
        score, s, f, dx, dy, soort = beste
        if soort == 'verder':
            P.vul_aan(q['ex'], s, f, dx, dy)
            meld(f"{q['id']}: {s} aangevuld met {f} (dx {dx}, dy {dy}, score {score:.6f})")
        else:
            meld(f"{q['id']}: {f} staat al in {s} (dubbel, score {score:.6f})")
        tekst = verwijder(tekst, f)
    return tekst


def verwijder(tekst, naam):
    """Haal {img:naam} uit de tekst, met de regel als die verder leeg is."""
    regels = []
    for r in tekst.split('\n'):
        if '{img:' + naam + '}' in r:
            r2 = r.replace('{img:' + naam + '}', '')
            if not r2.strip(' |'):
                continue
            r = r2
        regels.append(r)
    return '\n'.join(regels)


def main(map_, check):
    idx_pad = os.path.join(map_, 'index.json')
    idx = json.load(open(idx_pad, encoding='utf-8'))
    P = Plaatjes(map_)
    meldingen = []
    banken = {}
    weg = set()
    for vak in idx['vakken']:
        pad = os.path.join(map_, vak['bestand'])
        bank = json.load(open(pad, encoding='utf-8'))
        banken[vak['bestand']] = bank
        for q in bank['vragen']:
            voor = set(IMG.findall(q['tekst']))
            q['tekst'] = herstel_vraag(q, P, lambda m: meldingen.append(f"{vak['id']}: {m}"))
            weg |= {(q['ex'], n) for n in voor - set(IMG.findall(q['tekst']))}
    for m in meldingen:
        print(m)
    if check:
        print(f'{len(meldingen)} herstelpunten' if meldingen else 'geen dubbele of afgesneden plaatjes bij meerkeuzevragen')
        return 1 if meldingen else 0
    if not meldingen:
        print('niets te doen')
        return 0
    P.bewaar()
    # nog ergens in gebruik (vraag, correctievoorschrift of context in welke bank dan ook)?
    gebruikt = set()
    for bank in banken.values():
        for q in bank['vragen']:
            for t in (q['tekst'], q['cv']):
                gebruikt |= {(q['ex'], n) for n in IMG.findall(t)}
        for k, c in bank['contexten'].items():
            gebruikt |= {(k.split('|')[0], n) for n in IMG.findall(c['tekst'])}
    verwijderd = 0
    for ex, naam in sorted(weg - gebruikt):
        p = P.pad(ex, naam)
        if os.path.exists(p):
            os.remove(p)
            verwijderd += 1
    for vak in idx['vakken']:
        raw = json.dumps(banken[vak['bestand']], ensure_ascii=False, separators=(',', ':')).encode('utf-8')
        pad = os.path.join(map_, vak['bestand'])
        if raw != open(pad, 'rb').read():
            open(pad, 'wb').write(raw)
        vak['bytes'] = len(raw)
        vak['sha256'] = hashlib.sha256(raw).hexdigest()
    # nieuwe versie: de trainer haalt de vakbestanden op met ?v=<versie>, zo laadt de browser de herstelde tekst
    idx['versie'] = datetime.datetime.now().strftime('%Y-%m-%dT%H:%M')
    open(idx_pad, 'w', encoding='utf-8').write(json.dumps(idx, ensure_ascii=False, separators=(',', ':')))
    regel = (f'\nPlaatjes bij meerkeuzevragen hersteld met bronnen/examentrainer/plaatjes.py (#993): '
             f'{len(meldingen)} herstelpunten, {len(P.gewijzigd)} plaatjes aangevuld, {verwijderd} losse plaatjes verwijderd\n')
    with open(os.path.join(map_, 'wijzigingen.txt'), 'a', encoding='utf-8') as w:
        w.write(regel)
    print(regel.strip())
    return 0


if __name__ == '__main__':
    args = [a for a in sys.argv[1:] if not a.startswith('--')]
    if len(args) != 1:
        sys.exit(__doc__)
    sys.exit(main(args[0], '--check' in sys.argv))
