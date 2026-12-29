#!/usr/bin/env python3
"""Zet onder elk lab een ingeklapt blok "Over dit onderdeel" met gewone tekst.

Waarom: veel labs bouwen hun inhoud met JavaScript. Zoekmachines zien dan
bijna lege, op elkaar lijkende pagina's. Dit blok geeft ze echte tekst:
de omschrijving van de tegel, vak en niveau, de leerdoelen en verwante
onderdelen. Het blok is ingeklapt en klein, zodat het ontwerp niet verandert.

Bronnen (niets met de hand bijhouden):
  site/onderdelen.js          omschrijving, vak, niveau, verwante tegels
  site/leren/labs.js          welke leerdoelen bij welk lab horen
  site/toetslab/banken/*.js   de tekst van die leerdoelen
  bronnen/beeldbeschrijvingen.json
                              per pagina een korte beschrijving van de beelden
                              ("Wat je ziet"); dezelfde zinnen gebruikt het lab
                              als naam voor schermlezers (LABSTIJL §10)

Gebruik:
  python3 tools/over_onderdeel.py           blokken bijwerken in site/
  python3 tools/over_onderdeel.py --check   alleen melden wat afwijkt (foutcode 1)

Bouwscripts in bronnen/ roepen voeg_toe(rel, html) aan, zodat gebouwde
pagina's hetzelfde blok krijgen.
"""
import functools
import html as htmlmod
import json
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SITE = ROOT / 'site'
BEGIN = '<!-- over-dit-onderdeel: gemaakt door tools/over_onderdeel.py -->'
EINDE = '<!-- /over-dit-onderdeel -->'
BLOK_RE = re.compile(r'\n' + re.escape(BEGIN) + r'.*?' + re.escape(EINDE) + r'\n', re.S)

# Pagina's zonder blok: schermvullend (het blok zou onbereikbaar onder de app
# vallen), Engelstalig, of bewust buiten zoekmachines.
OVERSLAAN = {
    'aardrijkskunde/boerenlab-groningen.html',      # schermvullend
    'aardrijkskunde/boerenlab-sahel.html',          # schermvullend
    'natuurkunde/schakelingenlab/schakelingenlab.html',  # schermvullend
    'natuurkunde/schakelingenlab/practicum.html',   # schermvullend
    'natuurkunde/reflections.html',                 # schermvullend; blok verkleint het beeld
    'natuurkunde/reflections-kleur.html',           # idem
    'engels/engelse-literatuur.html',               # schermvullend
}
OVERSLAAN_MAPPEN = ('natuurkunde/straling/', 'ontwerp/')
VAKNAAM = {'wiskunde': 'Wiskunde', 'natuurkunde': 'Natuurkunde', 'scheikunde': 'Scheikunde',
           'biologie': 'Biologie', 'aardrijkskunde': 'Aardrijkskunde', 'engels': 'Engels',
           'nederlands': 'Nederlands', 'frans': 'Frans', 'duits': 'Duits',
           'maatschappijleer': 'Maatschappijleer', 'rekenen': 'Rekenen', 'techniek': 'Techniek',
           'geschiedenis': 'Geschiedenis', 'lichamelijke-opvoeding': 'Lichamelijke opvoeding',
           'hoger-onderwijs': 'Hoger onderwijs', 'koken': 'Koken'}

LADER = r"""
const fs=require('fs'),vm=require('vm'),path=require('path');
const site=process.argv[1];
const c={window:{}};
vm.runInNewContext(fs.readFileSync(path.join(site,'onderdelen.js'),'utf8'),c);
const l={window:{}};
vm.runInNewContext(fs.readFileSync(path.join(site,'leren/labs.js'),'utf8'),l);
const banken={};
const t={TOETSLAB:{add:b=>{banken[b.id]=Object.fromEntries((b.leerdoelen||[]).map(x=>[x.id,x.t]))}}};
t.window=t; t.self=t;
const map=path.join(site,'toetslab/banken');
for(const f of fs.readdirSync(map).filter(f=>f.endsWith('.vragen.js')).sort()){
  try{vm.runInNewContext(fs.readFileSync(path.join(map,f),'utf8'),t)}catch(e){}
}
console.log(JSON.stringify({onderdelen:c.window.ONDERDELEN,vakken:c.window.VAKKEN||null,
  labs:(l.window.LEREN_LABS||[]).map(x=>({bestand:x.bestand,banken:x.banken||[]})),banken}));
"""


BEELDEN = ROOT / 'bronnen' / 'beeldbeschrijvingen.json'


@functools.lru_cache(maxsize=1)
def beelden():
    """{pagina: [zin, ...]} uit bronnen/beeldbeschrijvingen.json (sleutels met _ zijn uitleg)."""
    if not BEELDEN.is_file():
        return {}
    data = json.loads(BEELDEN.read_text(encoding='utf-8'))
    return {k: v for k, v in data.items() if not k.startswith('_')}


@functools.lru_cache(maxsize=1)
def gegevens():
    uit = subprocess.check_output(['node', '-e', LADER, str(SITE)], text=True)
    return json.loads(uit)


def pad_van(bestand):
    b = re.split(r'[?#]', bestand)[0]
    return b + 'index.html' if b.endswith('/') else b


def schoon(t):
    t = re.sub(r'<[^>]+>', '', t or '')
    return htmlmod.escape(htmlmod.unescape(t), quote=False).strip()


def relatief(van, naar):
    diepte = van.count('/')
    return '../' * diepte + naar


def onderwerpnaam(vak, onderwerp):
    v = gegevens().get('vakken')
    if isinstance(v, list):
        for x in v:
            if x.get('id') == vak:
                for o in x.get('onderwerpen', []) or []:
                    if isinstance(o, dict) and o.get('id') == onderwerp:
                        return o.get('naam') or o.get('titel')
    elif isinstance(v, dict) and isinstance(v.get(vak), dict):
        for o in v[vak].get('onderwerpen', []) or []:
            if isinstance(o, dict) and o.get('id') == onderwerp:
                return o.get('naam') or o.get('titel')
    return None


def tegels_per_pad():
    per = {}
    for o in gegevens()['onderdelen']:
        per.setdefault(pad_van(o['bestand']), []).append(o)
    return per


def leerdoelen(rel):
    g = gegevens()
    doelen = []
    for lab in g['labs']:
        doel = lab['bestand']
        doel = re.split(r'[?#]', doel)[0]
        doel = doel[3:] if doel.startswith('../') else doel
        if (doel + 'index.html' if doel.endswith('/') else doel) != rel:
            continue
        for b in lab['banken']:
            teksten = g['banken'].get(b.get('bank'), {})
            for ld in b.get('ld', []):
                t = schoon(teksten.get(ld, ''))
                if t and t not in doelen:
                    doelen.append(t)
    return doelen


def blok(rel):
    """Het blok voor deze pagina, of None als de pagina er geen krijgt."""
    if rel in OVERSLAAN or rel.startswith(OVERSLAAN_MAPPEN):
        return None
    pad = SITE / rel
    if pad.is_file():
        kop = pad.read_text(encoding='utf-8', errors='replace')
        kop = kop[:kop.find('</head>')] if '</head>' in kop else kop[:6000]
        if re.search(r'noindex', kop, re.I) or re.search(r'<html[^>]*lang="en"', kop):
            return None   # buiten zoekmachines of Engelstalig
    tegels = tegels_per_pad().get(rel)
    if not tegels:
        return None
    # Liefst de tegel zonder niveau- of onderdeelkeuze in de link.
    hoofd = next((t for t in tegels if not re.search(r'[?#]', t['bestand'])), tegels[0])
    vak = hoofd.get('vak', '')
    # De tegeltekst is kort (maximaal 100 tekens); de volledige omschrijving staat in zoektekst.
    regels = [f'<p>{schoon(hoofd.get("zoektekst") or hoofd.get("tekst"))}</p>']
    kenmerken = [VAKNAAM.get(vak, vak.capitalize())]
    naam = onderwerpnaam(vak, hoofd.get('onderwerp'))
    if naam:
        kenmerken.append(schoon(naam))
    if hoofd.get('schooltype') and hoofd['schooltype'] not in ('hoger', 'geen'):   # 'hoger' staat al in de vaknaam
        kenmerken.append(schoon(hoofd['schooltype']))
    regels.append('<p>' + ' · '.join(k for k in kenmerken if k) + '</p>')
    doelen = leerdoelen(rel)
    if doelen:
        regels.append('<p>Wat je hier leert:</p>\n<ul>' + ''.join(f'<li>{d}</li>' for d in doelen) + '</ul>')
    zien = [schoon(z) for z in beelden().get(rel, []) if schoon(z)]
    if zien:
        regels.append('<p>Wat je ziet:</p>\n<ul>' + ''.join(f'<li>{z}</li>' for z in zien) + '</ul>')
    verwant = []
    for o in gegevens()['onderdelen']:
        p = pad_van(o['bestand'])
        if (o.get('vak') == vak and o.get('onderwerp') == hoofd.get('onderwerp') and p != rel
                and p not in [x[0] for x in verwant] and (SITE / p).is_file()):
            verwant.append((p, schoon(o.get('titel'))))
    if verwant:
        regels.append('<p>Verwante onderdelen:</p>\n<ul>' + ''.join(
            f'<li><a href="{relatief(rel, p)}">{t}</a></li>' for p, t in verwant[:6]) + '</ul>')
    stijl = ('max-width:68ch;margin:32px auto 16px;padding:0 16px;font-size:15px;'
             'line-height:1.5;color:#4a5568')
    return (f'{BEGIN}\n<details class="over-onderdeel" style="{stijl}">\n'
            f'<summary style="cursor:pointer;padding:12px 0">Over dit onderdeel</summary>\n'
            + '\n'.join(regels) + f'\n</details>\n{EINDE}')


def voeg_toe(rel, tekst):
    """Geef de html terug met het actuele blok (of zonder blok als het er niet hoort).

    Invoegen en weghalen zijn elkaars exacte omgekeerde: zonder blok is de
    pagina bytegelijk aan het origineel.
    """
    zonder = BLOK_RE.sub('', tekst)
    b = blok(rel)
    if not b or '</body>' not in zonder:
        return zonder
    i = zonder.rfind('</body>')
    # Vóór de afsluitende scripts, zodat het blok bij de inhoud staat.
    m = list(re.finditer(r'(?:<script\b[^>]*>(?:(?!</script>).)*</script>\s*)+$', zonder[:i], re.S))
    plek = m[-1].start() if m else i
    return zonder[:plek] + '\n' + b + '\n' + zonder[plek:]


def main():
    controle = '--check' in sys.argv
    afwijkend = []
    paden = tegels_per_pad()
    fout = [rel for rel in beelden() if rel not in paden or blok(rel) is None]
    for rel in fout:
        print(f'FOUT bronnen/beeldbeschrijvingen.json: {rel} krijgt geen blok "Over dit onderdeel" (geen tegelpagina of overgeslagen)')
    for rel in sorted(tegels_per_pad()):
        pad = SITE / rel
        if not pad.is_file():
            continue
        tekst = pad.read_text(encoding='utf-8')
        nieuw = voeg_toe(rel, tekst)
        if nieuw != tekst:
            afwijkend.append(rel)
            if not controle:
                pad.write_text(nieuw, encoding='utf-8')
    if controle:
        for rel in afwijkend:
            print(f'FOUT {rel}: blok "Over dit onderdeel" niet actueel')
        return 1 if afwijkend or fout else 0
    print(f'{len(afwijkend)} pagina\'s bijgewerkt.')
    return 1 if fout else 0


if __name__ == '__main__':
    sys.exit(main())
