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
NL_WW = {'gaan': r'\b(ga|gaat|gaan)\b', 'doen': r'\b(doe|doet|doen|maak|maakt|maken)\b', 'zijn': r'\b(ben|bent|is|zijn)\b', 'hebben': r'\b(heb|hebt|heeft|hebben)\b', 'was': r'\b(was|waren)\b', 'had': r'\b(had|hadden)\b'}

# Per lab: taal, [(onderwerpen, vorm, regel, werkwoord tussen haakjes of '')], extra eis aan de rest van de zin.
PART_DE = re.compile(r'\b(ge\w+(t|en)|\w+iert)\b')
def geen_hulpww_de(rest):
    laatste = rest.rstrip('.').split()[-1]
    return not PART_DE.search(rest) and not (laatste.islower() and re.search(r'(en|t)$', laatste) and laatste not in ('alt', 'kalt', 'nett', 'laut', 'gut', 'spät', 'leicht', 'bereit', 'weit', 'dort', 'nicht', 'jetzt', 'heute', 'oft', 'allein'[:0] or 'x'))
def de_tabel(sein, haben, nl1, nl2):
    P = [('Ich', 'ich'), ('Du', 'du'), ('Er|Es', 'er'), ('Wir', 'wir'), ('Ihr', 'ihr')]
    return [(o, v, r, inf, nl) for vormen, inf, nl in ((sein, 'sein', nl1), (haben, 'haben', nl2)) for (o, r), v in zip(P, vormen.split())]

# ---------- labs met veel werkwoorden: een functie zoekt de vorm en maakt de drie notaties ----------
def drie(goed, alle, nr):
    """Drie keuzeknoppen: de goede vorm en twee andere vormen van hetzelfde werkwoord, in vaste volgorde."""
    rest = [v for v in dict.fromkeys(alle) if v != goed]
    start = zlib.crc32(str(nr).encode()) % len(rest)
    kies = {goed, rest[start], rest[(start + 1) % len(rest)]}
    return ','.join(v for v in dict.fromkeys(alle) if v in kies)

FR_ER = 'parler jouer aimer habiter regarder écouter chanter danser travailler chercher trouver donner penser rester arriver marcher porter demander adorer détester étudier visiter préparer fermer montrer passer rentrer téléphoner dessiner cuisiner parler acheter'.split()[:-1]
FR_PERS = [("Je |J'", 'je'), ('Tu ', 'tu'), ('Il |Elle ', 'il'), ('Nous ', 'nous'), ('Vous ', 'vous'), ('Ils |Elles ', 'ils')]
def zoek_fr_er(zin, nr):
    m = re.match(r"(Je |J'|Tu |Il |Elle |Nous |Vous |Ils |Elles )(\S+) (.+)$", zin)
    if not m: return None
    ond, w, rest = m.groups()
    i = next(k for k, (o, _) in enumerate(FR_PERS) if ond in o.split('|'))
    for inf in FR_ER:
        vormen = [inf[:-2] + u for u in ('e', 'es', 'e', 'ons', 'ez', 'ent')]
        if vormen[i] != w: continue
        if (ond == "J'") != bool(re.match(r'[aeiouhéèê]', w)): return None
        if re.match(r"\w+(er|ir|re)\b", rest): return None                      # twee werkwoorden achter elkaar: te lastig
        regel = FR_PERS[i][1]
        return dict(regel=regel, inf=inf, rest=rest, vorm=w, klik=f"[J'{w}] {rest}" if ond == "J'" else f"{ond}[{w}] {rest}",
                    kies=f"{ond}___ {rest}|{w}|{regel}|{drie(w, vormen, nr)}", vul=f"{ond}___ ({inf}) {rest}|{w}|{regel}")
    return None

DE_ZWAK = 'spielen wohnen lernen machen kochen kaufen trinken singen kommen gehen hören fragen suchen brauchen leben lachen sagen zeigen schreiben schwimmen bleiben stehen liegen kennen denken glauben holen bringen bezahlen besuchen verstehen studieren arbeiten warten finden'.split()
DE_PERS = [('Ich', 'ich', 'e'), ('Du', 'du', 'st'), ('Er', 'er', 't'), ('Es', 'er', 't'), ('Wir', 'wir', 'en'), ('Ihr', 'ihr', 't')]
DE_VOORV = {'auf', 'an', 'aus', 'ein', 'mit', 'zu', 'ab', 'vor', 'zurück', 'weg', 'los', 'her', 'hin', 'um', 'fest', 'nach', 'weiter', 'teil', 'statt', 'vorbei', 'zusammen'}
def zoek_de_praesens(zin, nr):
    m = re.match(r"(Ich|Du|Er|Es|Wir|Ihr) (\S+) (.+)$", zin)
    if not m: return None
    ond, w, rest = m.groups()
    laatste = rest.rstrip('.').split()[-1]
    if laatste in DE_VOORV or (laatste.islower() and re.search(r'en$', laatste)): return None        # scheidbaar werkwoord of tweede werkwoord
    _, pers, uit = next(p for p in DE_PERS if p[0] == ond)
    for inf in DE_ZWAK:
        st = inf[:-2]; e = bool(re.search(r'[td]$', st))
        vorm = lambda u: st + ('e' if e and u in ('st', 't') else '') + u
        if vorm(uit) != w: continue
        regel = pers + ('_e' if e and uit in ('st', 't') else '')
        alle = [vorm(u) for u in ('e', 'st', 't', 'en')]
        return dict(regel=regel, inf=inf, rest=rest, vorm=w, klik=f"{ond} [{w}] {rest}", kies=f"{ond} ___ {rest}|{w}|{regel}|{drie(w, alle, nr)}", vul=f"{ond} ___ ({inf}) {rest}|{w}|{regel}")
    return None

DE_MODAAL = {'können': 'kann kannst kann können könnt', 'müssen': 'muss musst muss müssen müsst', 'wollen': 'will willst will wollen wollt', 'dürfen': 'darf darfst darf dürfen dürft', 'sollen': 'soll sollst soll sollen sollt'}
def zoek_de_modaal(zin, nr):
    m = re.match(r"(Ich|Du|Er|Es|Wir|Ihr) (\S+) (.+)$", zin)
    if not m: return None
    ond, w, rest = m.groups()
    i = ['Ich', 'Du', 'Er', 'Wir', 'Ihr'].index('Er' if ond == 'Es' else ond); regel = ['ich', 'du', 'er', 'wir', 'ihr'][i]
    for inf, rij in DE_MODAAL.items():
        vormen = rij.split()
        if vormen[i] != w: continue
        if re.search(r'\b(haben|sein|werden|worden)\.$', rest): return None                # voltooide of lijdende vorm: te lastig
        return dict(regel=regel, inf=inf, rest=rest, vorm=w, klik=f"{ond} [{w}] {rest}", kies=f"{ond} ___ ({inf}) {rest}|{w}|{regel}|{drie(w, vormen, nr)}", vul=f"{ond} ___ ({inf}) {rest}|{w}|{regel}")
    return None

EN_WW = {'play': 's', 'like': 's', 'live': 's', 'work': 's', 'walk': 's', 'want': 's', 'need': 's', 'know': 's', 'speak': 's', 'eat': 's', 'drink': 's', 'write': 's', 'love': 's', 'help': 's', 'visit': 's', 'cook': 's', 'sleep': 's', 'run': 's', 'swim': 's', 'sing': 's', 'buy': 's', 'come': 's', 'make': 's', 'take': 's', 'get': 's', 'see': 's', 'think': 's', 'learn': 's', 'listen': 's', 'look': 's', 'open': 's', 'clean': 's', 'travel': 's', 'collect': 's',
         'go': 'es', 'watch': 'es', 'teach': 'es', 'wash': 'es', 'do': 'es', 'miss': 'es', 'finish': 'es', 'study': 'ies', 'try': 'ies', 'carry': 'ies', 'cry': 'ies', 'fly': 'ies', 'have': 'has'}
def en_derde(w): r = EN_WW[w]; return 'has' if r == 'has' else w[:-1] + 'ies' if r == 'ies' else w + r
def zoek_en_ps(zin, nr):
    m = re.match(r"(I|You|We|They|He|She|It) (\S+) (.+)$", zin)
    if not m: return None
    ond, w, rest = m.groups(); derde = ond in ('He', 'She', 'It')
    for inf in EN_WW:
        if w != (en_derde(inf) if derde else inf): continue
        if inf in ('have', 'do', 'get', 'need') and not re.match(r"(a|an|the|two|three|four|five|my|your|his|her|our|their|no|some|many|lots|blue|brown|long|short)\b", rest): return None      # hulpwerkwoord of vaste verbinding
        if re.search(r"\b(to|\w+ing|not|n't|yesterday|ago)\b", rest) and inf in ('want', 'like', 'love', 'try', 'go', 'come', 'help', 'learn', 'need'): return None
        regel = EN_WW[inf] if derde else 'geen'
        return dict(regel=regel, inf=inf, rest=rest, vorm=w, klik=f"{ond} [{w}] {rest}", kies=f"{ond} ___ {rest}|{w}|{regel}|{inf},{en_derde(inf)}", vul=f"{ond} ___ ({inf}) {rest}|{w}|{regel}")
    return None
EN_PS_OND = {'geen': r'\b(ik|je|jij|u|jullie|we|wij|ze|zij)\b', 's': r'\b(hij|zij|ze|het)\b', 'es': r'\b(hij|zij|ze|het)\b', 'ies': r'\b(hij|zij|ze|het)\b', 'has': r'\b(hij|zij|ze|het)\b'}

FR_TT = set('suis es est sommes êtes sont ai as a avons avez ont vais vas va allons allez vont fais fait faisons faites font veux veut voulons voulez peux peut pouvons pouvez sais sait savons savez comprends comprend vois voit prends prend viens vient dors dort lis lit bois boit mange manges mangeons mangez mangent'.split()) | {inf[:-2] + u for inf in FR_ER for u in ('e', 'es', 'ons', 'ez', 'ent')}
def zoek_fr_ontkenning(zin, nr):
    m = re.match(r"(Je|Tu|Il|Elle|Nous|Vous|Ils|Elles) (ne |n')(\S+) pas (.+)$", zin)
    if not m: return None
    ond, ne, w, rest = m.groups()
    if (ne == "n'") != bool(re.match(r'[aeiouhéèêy]', w)) or re.search(r"\b(ne|n'|pas|jamais|rien|plus|personne)\b", rest): return None
    if w in ('ai', 'as', 'a', 'avons', 'avez', 'ont') and not re.match(r"(de |d'|faim|soif|raison|peur|sommeil|froid|chaud|le temps|cours)", rest): return None      # anders vaak voltooide tijd
    if re.search(r"\b\w{3,}(er|ir|re)\b", rest) and w not in ('peux', 'peut', 'pouvons', 'pouvez', 'veux', 'veut', 'voulons', 'voulez'): return None
    if w not in FR_TT: return None                                               # alleen de tegenwoordige tijd van bekende werkwoorden
    regel = 'kl' if ne == "n'" else 'ne'
    return dict(regel=regel, inf=w, rest=rest, vorm=w, klik=(f"{ond} [n'{w}] [pas] {rest}" if regel == 'kl' else f"{ond} [ne] {w} [pas] {rest}"),
                kies=f"{ond} ___ {w} pas {rest}|{ne.strip()}|{regel}", vul=f"{ond} ___ {rest} ({w})|{ne}{w} pas|{regel}", extra_tokens=[w])
FR_ONTK_OND = {'ne': r'\b(niet|geen)\b', 'kl': r'\b(niet|geen)\b'}

FR_GEEN_WW = set('encore mère père frère soir hiver cher chère livre heure théâtre centre libre notre votre autre quatre propre fenêtre lettre chambre septembre octobre novembre décembre dernier premier première mer hier fier légère guitare gare sucre beurre histoire voiture nature culture peinture lecture'.split())

# ---------- derde reeks: verleden tijd, toekomst, nicht/kein ----------
EN_OND = {'I': r'\bik\b', 'You': r'\b(je|jij|u|jullie)\b', 'He': r'\bhij\b', 'She': r'\b(zij|ze)\b', 'It': r'\bhet\b', 'We': r'\b(we|wij)\b', 'They': r'\b(ze|zij)\b'}
EN_ED = {'ed': 'play watch help walk talk work clean cook want visit need look open start finish ask answer wait listen stay call learn', 'd': 'like live close move dance arrive use decide smile phone', 'ied': 'study try cry carry', 'dubbel': 'stop plan'}
def en_ed(w, r): return w + 'ed' if r == 'ed' else w + 'd' if r == 'd' else w[:-1] + 'ied' if r == 'ied' else w + w[-1] + 'ed'
def en_ed_fout(w, r): return (w[:-1] + 'ied' if w.endswith('y') else w + w[-1] + 'ed') if r == 'ed' else w + 'ed' if r in ('d', 'dubbel') else w + 'ed'
def zoek_en_past(zin, nr):
    m = re.match(r"(I|You|He|She|It|We|They) (\S+) (.+)$", zin)
    if not m: return None
    ond, w, rest = m.groups()
    for r, rij in EN_ED.items():
        for inf in rij.split():
            if en_ed(inf, r) != w: continue
            if re.match(r"(to|that)\b", rest): return None
            keuzes = [w, en_ed_fout(inf, r)]
            if zlib.crc32(str(nr).encode()) % 2: keuzes.reverse()
            return dict(regel=r, inf=inf, rest=rest, nl_re=EN_OND[ond], klik=f"{ond} [{w}] {rest}", kies=f"{ond} ___ {rest}|{w}|{r}|{','.join(keuzes)}", vul=f"{ond} ___ ({inf}) {rest}|{w}|{r}")
    return None

EN_ONR = {'went': 'go', 'saw': 'see', 'bought': 'buy', 'ate': 'eat', 'came': 'come', 'made': 'make', 'had': 'have', 'took': 'take', 'gave': 'give', 'wrote': 'write', 'found': 'find', 'told': 'tell', 'met': 'meet', 'ran': 'run', 'sat': 'sit', 'slept': 'sleep', 'spoke': 'speak', 'swam': 'swim', 'drank': 'drink', 'knew': 'know', 'heard': 'hear', 'did': 'do', 'got': 'get', 'sang': 'sing', 'won': 'win', 'forgot': 'forget'}
def zoek_en_onr(zin, nr):
    m = re.match(r"(I|You|He|She|It|We|They) (\S+) (.+)$", zin)
    if not m or m.group(2) not in EN_ONR: return None
    ond, w, rest = m.groups(); inf = EN_ONR[w]
    if inf in ('have', 'do', 'get') and not re.match(r"(a|an|the|two|three|my|your|his|her|our|their|some|many|lots|no|breakfast|lunch|dinner|fun)\b", rest): return None
    if re.match(r"(to|that|how|what|why|where)\b", rest): return None
    fout = inf + ('d' if inf.endswith('e') else 'ed'); keuzes = [fout, w] if zlib.crc32(str(nr).encode()) % 2 else [w, fout]
    return dict(regel='onr', inf=inf, rest=rest, nl_re=EN_OND[ond], klik=f"{ond} [{w}] {rest}", kies=f"{ond} ___ {rest}|{w}|onr|{','.join(keuzes)}", vul=f"{ond} ___ ({inf}) {rest}|{w}|onr")

def zoek_en_toekomst(zin, nr):
    m = re.match(r"(I|You|He|She|It|We|They) will (\w+) (.+)$", zin)
    if m:
        ond, ww, rest = m.groups()
        if ww in ('be', 'have', 'not', 'never', 'always', 'soon', 'probably', 'also', 'still', 'just', 'only'): return None
        return dict(regel='will', inf=ww, rest=rest, nl_re=EN_OND[ond], extra_tokens=[ww], klik=f"{ond} [will] {ww} {rest}", kies=None, vul=f"{ond} ___ (will, {ww}) {rest}|will {ww}|will")
    m = re.match(r"(I am|He is|She is|It is|You are|We are|They are) going to (\w+) (.+)$", zin)
    if not m: return None
    ob, ww, rest = m.groups(); ond, be = ob.split()
    if ww in ('be', 'have', 'the', 'a', 'my', 'school', 'bed'): return None
    return dict(regel=be, inf=ww, rest=rest, nl_re=EN_OND[ond], extra_tokens=[ww], klik=f"{ond} [{be}] [going] [to] {ww} {rest}", kies=f"{ond} ___ going to {ww} {rest}|{be}|{be}", vul=f"{ond} ___ (going to, {ww}) {rest}|{be} going to {ww}|{be}")

FR_ALLER = dict(zip(['Je', 'Tu', 'Il', 'Elle', 'Nous', 'Vous', 'Ils', 'Elles'], [('vais', 'je'), ('vas', 'tu'), ('va', 'il'), ('va', 'il'), ('allons', 'nous'), ('allez', 'vous'), ('vont', 'ils'), ('vont', 'ils')]))
def zoek_fr_futur(zin, nr):
    m = re.match(r"(Je|Tu|Il|Elle|Nous|Vous|Ils|Elles) (\S+) (\w{2,}(?:er|ir|re)) (.+)$", zin)
    if not m or FR_ALLER[m.group(1)][0] != m.group(2) or m.group(3) in FR_GEEN_WW: return None
    ond, a, inf, rest = m.groups(); regel = FR_ALLER[ond][1]
    return dict(regel=regel, inf=inf, rest=rest, extra_tokens=[inf], klik=f"{ond} [{a}] [{inf}] {rest}", kies=f"{ond} ___ {inf} {rest}|{a}|{regel}", vul=f"{ond} ___ ({inf}) {rest}|{a} {inf}|{regel}")

FR_AVOIR = {"J'": ('ai', 'je'), 'Tu ': ('as', 'tu'), 'Il ': ('a', 'il'), 'Elle ': ('a', 'il'), 'Nous ': ('avons', 'nous'), 'Vous ': ('avez', 'vous'), 'Ils ': ('ont', 'ils'), 'Elles ': ('ont', 'ils')}
FR_PC = {**{inf[:-2] + 'é': (inf, 'er') for inf in FR_ER + 'manger acheter gagner oublier commencer payer rencontrer laver'.split()}, 'fini': ('finir', 'ir'), 'choisi': ('choisir', 'ir'), 'dormi': ('dormir', 'ir'), 'réussi': ('réussir', 'ir'),
         'fait': ('faire', 'onr'), 'pris': ('prendre', 'onr'), 'vu': ('voir', 'onr'), 'eu': ('avoir', 'onr'), 'été': ('être', 'onr'), 'bu': ('boire', 'onr'), 'lu': ('lire', 'onr'), 'mis': ('mettre', 'onr'), 'dit': ('dire', 'onr'), 'écrit': ('écrire', 'onr')}
def zoek_fr_pc_avoir(zin, nr):
    m = re.match(r"(J'|Tu |Il |Elle |Nous |Vous |Ils |Elles )(\S+) (\S+) (.+)$", zin)
    if not m or FR_AVOIR[m.group(1)][0] != m.group(2) or m.group(3) not in FR_PC: return None
    ond, a, dw, rest = m.groups(); pers = FR_AVOIR[ond][1]; inf, soort = FR_PC[dw]
    if re.match(r"\w+(é|ée|és|ées)\b", rest): return None                       # lijdende vorm of twee deelwoorden
    klik = f"[J'ai] [{dw}] {rest}" if ond == "J'" else f"{ond}[{a}] [{dw}] {rest}"
    return dict(regel=pers, klik_regel=soort, inf=inf, rest=rest, klik=klik, kies=f"{ond}___ {dw} {rest}|{a}|{pers}", vul=f"{ond}{a} ___ ({inf}) {rest}|{dw}|{soort}")

FR_ETRE_DW = {'aller': 'allé', 'venir': 'venu', 'arriver': 'arrivé', 'partir': 'parti', 'entrer': 'entré', 'sortir': 'sorti', 'monter': 'monté', 'descendre': 'descendu', 'rester': 'resté', 'tomber': 'tombé', 'rentrer': 'rentré', 'retourner': 'retourné'}
def zoek_fr_pc_etre(zin, nr):
    m = re.match(r"(Il est|Elle est|Ils sont|Elles sont) (\S+) (.+)$", zin)
    if not m: return None
    ob, dw, rest = m.groups(); regel = {'Il est': 'm', 'Elle est': 'v', 'Ils sont': 'mmv', 'Elles sont': 'vmv'}[ob]; uit = {'m': '', 'v': 'e', 'mmv': 's', 'vmv': 'es'}[regel]
    for inf, b in FR_ETRE_DW.items():
        if b + uit != dw: continue
        ond, e = ob.split()
        return dict(regel=regel, inf=inf, rest=rest, nl_re=r'\b(hij|het)\b' if regel == 'm' else r'\b(zij|ze)\b', klik=f"{ond} [{e}] [{dw}] {rest}", kies=f"{ob} ___ ({inf}) {rest}|{dw}|{regel}|{b},{b}e,{b}s,{b}es", vul=f"{ob} ___ ({inf}) {rest}|{dw}|{regel}")
    return None

DE_STERK = {'gegessen': 'essen', 'gesehen': 'sehen', 'gegangen': 'gehen', 'gekommen': 'kommen', 'gefahren': 'fahren', 'getrunken': 'trinken', 'geschrieben': 'schreiben', 'gelesen': 'lesen', 'gefunden': 'finden', 'geblieben': 'bleiben', 'genommen': 'nehmen', 'geschlafen': 'schlafen', 'geholfen': 'helfen', 'gesprochen': 'sprechen', 'gelaufen': 'laufen', 'geflogen': 'fliegen'}
DE_DW = {**{dw: (inf, 'sterk') for dw, inf in DE_STERK.items()}, **{'ge' + inf[:-2] + ('et' if re.search(r'[td]$', inf[:-2]) else 't'): (inf, 'zwak') for inf in 'spielen wohnen lernen machen kochen kaufen hören fragen suchen brauchen leben lachen sagen zeigen glauben holen arbeiten warten'.split()}}
DE_SEIN = {'gehen', 'kommen', 'fahren', 'bleiben', 'laufen', 'fliegen'}
DE_HULP = {'Ich': ('habe', 'bin'), 'Du': ('hast', 'bist'), 'Er': ('hat', 'ist'), 'Es': ('hat', 'ist'), 'Wir': ('haben', 'sind'), 'Ihr': ('habt', 'seid')}
def zoek_de_perfekt(zin, nr):
    m = re.match(r"(Ich|Du|Er|Es|Wir|Ihr) (\S+) (?:(.+) )?(ge\w+)\.$", zin)
    if not m or m.group(4) not in DE_DW: return None
    ond, h, midden, dw = m.groups(); inf, soort = DE_DW[dw]; hulp = 'sein' if inf in DE_SEIN else 'haben'
    if h != DE_HULP[ond][hulp == 'sein'] or not midden: return None
    pers = {'Ich': 'ich', 'Du': 'du', 'Er': 'er', 'Es': 'er', 'Wir': 'wir', 'Ihr': 'ihr'}[ond]
    return dict(regel=hulp, inf=inf, rest=midden + '.', extra_tokens=[dw], nl_re=NL_OND[pers], klik=f"{ond} [{h}] {midden} [{dw}].", kies=f"{ond} ___ {midden} {dw}.|{h}|{hulp}|{','.join(DE_HULP[ond])}", vul=f"{ond} {h} {midden} ___ ({inf}).|{dw}|{soort}", vul_regel=soort)

def zoek_de_nicht_kein(zin, nr):
    m = re.match(r"(Ich|Du|Er|Es|Wir|Ihr) (.+)$", zin)
    if not m: return None
    w = zin[:-1].split(); idx = [i for i, t in enumerate(w) if t in ('nicht', 'kein', 'keine', 'keinen')]
    if len(idx) != 1 or re.search(r'\b(nichts|nie|niemand\w*|keiner|keinem|keines|keins|mehr|sondern|nur)\b', zin): return None
    i = idx[0]; a = w[i]; regel = 'nicht' if a == 'nicht' else 'kein'
    met = lambda t: ' '.join(w[:i] + [t] + w[i + 1:]) + '.'
    pers = {'Ich': 'ich', 'Du': 'du', 'Er': 'er', 'Es': 'er', 'Wir': 'wir', 'Ihr': 'ihr'}[w[0]]
    return dict(regel=regel, inf=a, rest=' '.join(w[1:]) + '.', nl_re=NL_OND[pers] + (r'.*\bniet\b|\bniet\b.*' + NL_OND[pers] if regel == 'nicht' else r'.*\bgeen\b|\bgeen\b.*' + NL_OND[pers]),
                klik=met(f'[{a}]'), kies=f"{met('___')}|{a}|{regel}|nicht,{a if regel == 'kein' else 'kein'}", vul=f"{met('___')}|nicht|nicht" if regel == 'nicht' else None)

LABS = {
    'engels/to-be': dict(vormen=[('I', 'am', 'i', '', 'zijn'), ('He|She|It', 'is', 'ev', '', 'zijn'), ('You|We|They', 'are', 'mv', '', 'zijn')],
                         eis=lambda rest: not re.search(r'\b(\w+ing|going|been|am|is|are|was|were)\b', rest)),
    'frans/etre': dict(vormen=[('Je', 'suis', 'je', '', 'zijn'), ('Tu', 'es', 'tu', '', 'zijn'), ('Il|Elle', 'est', 'il', '', 'zijn'), ('Nous', 'sommes', 'nous', '', 'zijn'), ('Vous', 'êtes', 'vous', '', 'zijn'), ('Ils|Elles', 'sont', 'ils', '', 'zijn')],
                       eis=lambda rest: not re.match(r"(en train|\w+é(e|s|es)?\b|all\w+|ven\w+|part\w+|sort\w+|n[ée]e?s?\b|mort\w*|rest\w+|tomb\w+|arriv\w+|entr\w+|mont\w+|descend\w+|devenu\w*|retourn\w+|rentr\w+)", rest)),
    'frans/avoir': dict(vormen=[("J'", 'ai', 'je', '', 'hebben'), ('Tu', 'as', 'tu', '', 'hebben'), ('Il|Elle', 'a', 'il', '', 'hebben'), ('Nous', 'avons', 'nous', '', 'hebben'), ('Vous', 'avez', 'vous', '', 'hebben'), ('Ils|Elles', 'ont', 'ils', '', 'hebben')],
                        eis=lambda rest: bool(re.match(r"(un|une|des|le|la|les|l'|mon|ma|mes|ton|ta|tes|son|sa|ses|notre|nos|votre|vos|leur|leurs|deux|trois|quatre|cinq|six|dix|faim|soif|raison|tort|froid|chaud|sommeil|beaucoup de|beaucoup d'|besoin|envie|assez de|assez d'|du|de la|quelques|plusieurs|cours|rendez-vous)(\b|(?<='))", rest))),
    'frans/aller-faire': dict(vormen=[(o, v, r, inf, nl) for vv, inf, nl in (('vais vas va allons allez vont', 'aller', 'gaan'), ('fais fais fait faisons faites font', 'faire', 'doen')) for (o, r), v in zip([('Je', 'je'), ('Tu', 'tu'), ('Il|Elle', 'il'), ('Nous', 'nous'), ('Vous', 'vous'), ('Ils|Elles', 'ils')], vv.split())],
                              eis=lambda rest: not any(re.fullmatch(r"\w{2,}(er|ir|re)", w) and w not in FR_GEEN_WW for w in re.findall(r"[^\W\d_]+", rest.lower())), opties={'aller': 'vais,vas,va,allons,allez,vont', 'faire': 'fais,fait,faisons,faites,font'}),
    'frans/werkwoorden-er': dict(zoek=zoek_fr_er, regels=['je', 'tu', 'il', 'nous', 'vous', 'ils']),
    'frans/ontkenning': dict(zoek=zoek_fr_ontkenning, regels=['ne', 'kl'], nl_ond=FR_ONTK_OND),
    'engels/present-simple-s': dict(zoek=zoek_en_ps, regels=['geen', 's', 'es', 'ies', 'has'], nl_ond=EN_PS_OND),
    'duits/praesens': dict(zoek=zoek_de_praesens, regels=['ich', 'du', 'er', 'wir', 'ihr', 'du_e', 'er_e', 'ihr_e']),
    'duits/modale-werkwoorden': dict(zoek=zoek_de_modaal, regels=['ich', 'du', 'er', 'wir', 'ihr']),
    'engels/past-simple-regelmatig': dict(zoek=zoek_en_past, regels=['ed', 'd', 'ied', 'dubbel']),
    'engels/past-simple-onregelmatig': dict(zoek=zoek_en_onr, regels=['onr']),
    'engels/toekomst': dict(zoek=zoek_en_toekomst, regels=['will', 'am', 'is', 'are']),
    'frans/futur-proche': dict(zoek=zoek_fr_futur, regels=['je', 'tu', 'il', 'nous', 'vous', 'ils']),
    'frans/passe-compose-avoir': dict(zoek=zoek_fr_pc_avoir, regels=['je', 'tu', 'il', 'nous', 'vous', 'ils']),
    'frans/passe-compose-etre': dict(zoek=zoek_fr_pc_etre, regels=['m', 'v', 'mmv', 'vmv']),
    'duits/perfekt': dict(zoek=zoek_de_perfekt, regels=['haben', 'sein']),
    'duits/nicht-kein': dict(zoek=zoek_de_nicht_kein, regels=['kein', 'nicht']),
    'duits/sein-haben': dict(vormen=de_tabel('bin bist ist sind seid', 'habe hast hat haben habt', 'zijn', 'hebben'), eis=geen_hulpww_de, opties={'sein': 'bin,bist,ist,sind,seid', 'haben': 'habe,hast,hat,haben,habt'}),
    'duits/praeteritum-sein-haben': dict(vormen=de_tabel('war warst war waren wart', 'hatte hattest hatte hatten hattet', 'was', 'had'), eis=geen_hulpww_de, opties={'sein': 'war,warst,waren,wart', 'haben': 'hatte,hattest,hatten,hattet'}),
}

def vind(map_, patroon):
    f = sorted(glob.glob(str(Path(map_) / patroon)))
    if not f: sys.exit(f'Niet gevonden in {map_}: {patroon}')
    return f[0]

def kaal(z):
    """De zin zonder het woord waar het om gaat: zo herkennen we een zin die het lab zelf al heeft, in welke notatie ook."""
    return ' '.join(re.sub(r"\[[^\]]*\]|\S*___\S*|\([^)]*\)", ' ', z.split('|')[0]).lower().split())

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
            alle_vormen = {v for _, v, *_ in cfg.get('vormen', [])}
            per_regel = defaultdict(list)
            for nr, (zin, nlnr, nl) in paren.items():
                if nr in afgekeurd or '|' in zin or not zin.endswith('.') or re.search(r'[,;:"“”«»()\d!?…–-]', zin[:-1]) or zin.count('.') > 1: continue
                woorden = zin.split()
                if not 3 <= len(woorden) <= 7 or len(nl.split()) > 9 or not nl[-1] in '.': continue
                if GEVOELIG.search(nl) or GEVOELIG_DOEL.search(zin) or re.search(r'\b(Tom|Mary|Maria|Marie|Jesus|Gott|Dieu|God)\b', zin): continue
                if 'zoek' in cfg:
                    hit = cfg['zoek'](zin, nr)
                    if not hit: continue
                    regel, rest = hit['regel'], hit['rest']
                    tokens = re.findall(r"[^\W\d_]+", rest.lower()) + hit.get('extra_tokens', [])
                    if any(rang.get(w, 99999) > 2000 for w in tokens) or not any(len(w) >= 4 for w in tokens): continue
                    nl_re = hit.get('nl_re') or cfg.get('nl_ond', NL_OND)[regel.split('_')[0] if 'nl_ond' not in cfg else regel]
                    if not re.search(nl_re, nl.lower()) or any(hit[st] and kaal(hit[st]) in eigen for st in STAPPEN): continue
                    per_regel[regel].append((zlib.crc32(str(nr).encode()), nr, {'klik': f"{hit['klik']}||{hit.get('klik_regel', regel)}", 'kies': hit['kies'], 'vul': hit['vul'], 'nl': nl, 'nlnr': nlnr, 'slot': tokens[-1], 'inf': hit['inf']}))
                    continue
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
                    keuzes = '|' + cfg['opties'][inf] if 'opties' in cfg else ''      # zelfde knoppen als de eigen zinnen van het lab
                    per_regel[regel].append((score, nr, {'klik': f'{klik}||{regel}', 'kies': gat + keuzes, 'vul': gat, 'nl': nl, 'nlnr': nlnr, 'slot': tokens[-1] if tokens else '', 'inf': inf}))
                    break
            regels = cfg.get('regels') or list(dict.fromkeys(v[2] for v in cfg['vormen']))
            per = max(1, round(PER_STAP / len(regels)))
            uit = {s: [] for s in STAPPEN}; slot_gebruikt = set()
            for regel in regels:
                rij = sorted(per_regel[regel], key=lambda t: t[:2]); k = 0; tel = Counter()
                for score, nr, it in rij:
                    if k >= per * len(STAPPEN): break
                    if it['slot'] in slot_gebruikt or (it['inf'] and tel[it['inf']] >= (per * len(STAPPEN) + 1) // 2): continue
                    slot_gebruikt.add(it['slot']); tel[it['inf']] += 1
                    stap = next(st for st in STAPPEN[k % 3:] + STAPPEN[:k % 3] if it[st]); k += 1          # niet elke zin past in elke stap
                    uit[stap].append([it[stap], it['nl'], nr, '', it['nlnr']])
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
