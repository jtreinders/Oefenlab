import csv, json, re, sys, hashlib, glob, os
sys.path.insert(0, os.path.dirname(__file__))
from ontleed import analyseer, woordsoort

ONDERWERPEN = ["wg", "zn", "lw", "bn", "vn", "og", "pv", "lv", "mv"]
NAMEN = {"wg": "werkwoordelijk gezegde", "zn": "zelfstandig naamwoord", "lw": "lidwoord",
         "bn": "bijvoeglijk naamwoord", "vn": "voornaamwoord", "og": "onderwerp en gezegde",
         "pv": "persoonsvorm", "lv": "lijdend voorwerp", "mv": "meewerkend voorwerp"}

# Woorden die een zin ongeschikt of gevoelig maken voor leerlingen (stam, kleine letters).
GEVOELIG = r"""dood dode doden gedood sterft stierf sterven overled overlijd moord vermoord oorlog aanslag terror
bom bommen explos neergeschot beschot doodgeschot schietpart vuurgevecht wapen geweer pistool gewond verwond slachtoffer
verkracht misbruik seks seksu porno prostitu naakt drugs cocaïne heroïne xtc hasj wiet zelfmoord suïcide
gevangen gevangenis arrest gearresteerd crimine misdadig misdrijf dief diefstal overval geweld mishandel bloed
lijk lijken? begrafenis kanker aids hiv nazi hitler executie doodstraf genocide holocaust martel ontvoer gijzel
abortus euthanasie racis discrimin dronken alcohol rook sigaret""".split()
GEVOELIG_RE = re.compile(r"\b(" + "|".join(w.rstrip("?") for w in GEVOELIG) + r")", re.I)
POLITIEK_RE = re.compile(r"\b(minister|premier|kabinet|partij|verkiezing|kamerle|parlement|president|regering|"
                         r"oppositie|coalitie|vvd|pvda|cda|d66|pvv|sp|groenlinks|islam|moslim|christ|jood|joden|kerk|"
                         r"paus|religi|god)\w*", re.I)


def lees_conllu(pad):
    zin, meta = [], {}
    for regel in open(pad, encoding="utf-8"):
        regel = regel.rstrip("\n")
        if not regel:
            if zin:
                yield meta, zin
            zin, meta = [], {}
            continue
        if regel.startswith("#"):
            if "=" in regel:
                k, v = regel[1:].split("=", 1)
                meta[k.strip()] = v.strip()
            continue
        c = regel.split("\t")
        if "-" in c[0] or "." in c[0]:
            continue
        feats = dict(x.split("=", 1) for x in c[5].split("|")) if c[5] != "_" else {}
        zin.append(dict(id=int(c[0]), form=c[1], lemma=c[2], upos=c[3], feats=feats,
                        head=int(c[6]), deprel=c[7]))
    if zin:
        yield meta, zin


def spacy_tokens(doc):
    out = []
    for t in doc:
        feats = t.morph.to_dict()
        out.append(dict(id=t.i + 1, form=t.text, lemma=t.lemma_, upos=t.pos_, feats=feats,
                        head=0 if t.head.i == t.i else t.head.i + 1,
                        deprel="root" if t.dep_ == "ROOT" else t.dep_))
    return out


from wordfreq import zipf_frequency


def eenvoud(rec):
    """Gemiddelde en laagste woordfrequentie (Zipf, wordfreq) van de inhoudswoorden; eigennamen tellen niet."""
    w = [t["tekst"].lower() for t in rec["tokens"] if t["woordsoort"] not in ("lt",) and t.get("subtype") != "eigennaam"]
    z = [zipf_frequency(x, "nl") for x in w] or [0]
    return round(sum(z) / len(z), 2), round(min(z), 2)


def woorden(toks):
    return [t for t in toks if t["upos"] != "PUNCT"]


def niveau(k, n):
    if k["persoonsvormen"] <= 1 and not k["bijzin"] and not k["nevenschikking"]:
        if n <= 7 and not k.get("inversie") and not k["passief"]:
            return "1F"
        if n <= 12:
            return "2F"
    return "3F"


def maak_record(toks, tekst, bron, herkomst, licentie, annotatie, extra=None):
    k, onz = analyseer(toks)
    ws = []
    for t in toks:
        w, sub = woordsoort(t)
        ws.append({"i": t["id"], "tekst": t["form"], "woordsoort": w, **({"subtype": sub} if sub else {})})
    n = len(woorden(toks))
    soorten = {w["woordsoort"] for w in ws}
    # Geschiktheid per onderwerp van het lab: alleen als de omzetting hier zeker genoeg is.
    gz = set()
    if "zn" in soorten: gz.add("zn")
    if "lw" in soorten: gz.add("lw")
    if "bn" in soorten and "bn?" not in soorten: gz.add("bn")
    if "vn" in soorten and all(w.get("subtype") for w in ws if w["woordsoort"] == "vn"): gz.add("vn")
    kern_ok = k.get("persoonsvorm") and k.get("onderwerp") and not any(
        s.startswith(("geen of meer", "persoonsvorm", "hoofdzin zonder")) for s in onz)
    if k.get("persoonsvorm") and not any(s.startswith("persoonsvorm") for s in onz):
        gz.add("pv")
    wg_ok = kern_ok and k.get("gezegde") == "werkwoordelijk" and not any(
        ("hulpwerkwoord of beknopte" in s) or ("uitdrukking" in s) or ("koppelwerkwoord" in s) for s in onz)
    if wg_ok:
        gz.add("wg"); gz.add("og")
        if not any(("lijdend" in s or "meer dan één" in s) for s in onz):
            gz.add("lv")
            if not any("aan/voor" in s for s in onz):
                gz.add("mv")
    if k["bijzin"] or k["nevenschikking"]:
        onz.append("samengestelde zin: analyse geldt voor de hoofdzin")
    rec = {
        "id": "", "bron": bron, "herkomst": herkomst, "licentie": licentie, "zin": tekst,
        "aantal_woorden": n, "niveau_indicatie": niveau(k, n),
        "kenmerken": {x: k[x] for x in ("persoonsvormen", "bijzin", "nevenschikking", "passief", "vraagzin",
                                        "gezegde", "voorzetselvoorwerp") if x in k} | (
            {"inversie": k["inversie"]} if "inversie" in k else {}),
        "tokens": ws,
        "analyse_hoofdzin": {
            "onderwerp": k.get("onderwerp"), "persoonsvorm": k.get("persoonsvorm"),
            "werkwoordelijk_gezegde": k.get("werkwoordelijk_gezegde"),
            "werkwoordelijk_deel": k.get("werkwoordelijk_deel"),
            "naamwoordelijk_deel": k.get("naamwoordelijk_deel"),
            "lijdend_voorwerp": k.get("lijdend_voorwerp"), "meewerkend_voorwerp": k.get("meewerkend_voorwerp"),
        },
        "annotatie": annotatie,
        "geschikt_voor": [o for o in ONDERWERPEN if o in gz],
        "aandachtspunten": sorted(set(onz)),
        "beoordeling": None,
    }
    if extra:
        rec.update(extra)
    rec["woordfrequentie_gem"], rec["woordfrequentie_min"] = eenvoud(rec)
    if any(t["woordsoort"] == "tw" and t.get("subtype") for t in rec["tokens"]):
        rec["aandachtspunten"].append("onbepaald hoofdtelwoord (veel/meer/weinig) in de zin")
    rec["id"] = "zc-" + hashlib.sha1(tekst.encode()).hexdigest()[:10]
    return rec


def toon(rec, sleutel):
    ids = rec["analyse_hoofdzin"].get(sleutel)
    if ids is None:
        return "?"
    if not ids:
        return "—"
    by = {t["i"]: t["tekst"] for t in rec["tokens"]}
    return " ".join(by[i] for i in ids)


# ---------- 1. UD-treebanks
TREEBANKS = {
    "UD_Dutch-Alpino": ("Alpino Treebank (krantentekst), Universal Dependencies v2", "CC BY-SA 4.0"),
    "UD_Dutch-LassySmall": ("Lassy Small (Wikipedia), Universal Dependencies v2", "CC BY-SA 4.0"),
}
OK_TEKEN = re.compile(r"^[A-ZÀ-Ý][A-Za-zÀ-ÿ ,'’\-]*[.?!]$")


def ud_kandidaten():
    gezien, uit, afgewezen = set(), [], {"lengte": 0, "tekens": 0, "namen": 0, "gevoelig": 0, "dubbel": 0,
                                       "analyse": 0}
    for tb, (naam, lic) in TREEBANKS.items():
        for pad in sorted(glob.glob(f"/home/claude/ext/{tb}/*.conllu")):
            for meta, toks in lees_conllu(pad):
                tekst = meta.get("text", "")
                n = len(woorden(toks))
                if not 4 <= n <= 16:
                    afgewezen["lengte"] += 1; continue
                if not OK_TEKEN.match(tekst) or "  " in tekst or tekst.count(",") > 2:
                    afgewezen["tekens"] += 1; continue
                if any(t["upos"] in ("X", "SYM") for t in toks) or any(
                        t["form"].isupper() and len(t["form"]) > 1 for t in toks):
                    afgewezen["tekens"] += 1; continue
                if sum(t["upos"] == "PROPN" for t in toks) > 2 or any(
                        t["upos"] == "PROPN" and t["deprel"] == "flat" for t in toks):
                    afgewezen["namen"] += 1; continue
                if GEVOELIG_RE.search(tekst):
                    afgewezen["gevoelig"] += 1; continue
                sl = tekst.lower()
                if sl in gezien:
                    afgewezen["dubbel"] += 1; continue
                gezien.add(sl)
                try:
                    rec = make = maak_record(toks, tekst, naam, f"{os.path.basename(pad)} · {meta.get('sent_id')}",
                                             lic, "UD-treebank (handmatig gecontroleerd), automatisch omgezet naar schoolgrammatica")
                except Exception as e:
                    afgewezen["analyse"] += 1; continue
                if rec["analyse_hoofdzin"]["onderwerp"] is None or rec["analyse_hoofdzin"]["persoonsvorm"] is None:
                    afgewezen["analyse"] += 1; continue
                if POLITIEK_RE.search(tekst):
                    rec["aandachtspunten"].append("thema politiek, religie of nieuws")
                uit.append(rec)
    return uit, afgewezen


# ---------- 2. Aangeleverde bron (spaCy voor woordsoorten, handmatige zinsdelen)
def zoek(tokens, tekst):
    """Zoek de woorden van 'tekst' in de tokens: eerst aaneengesloten, anders in volgorde (gezegde)."""
    if tekst == "-":
        return []
    vorm = [t["tekst"] if t["tekst"] in (".",) else t["tekst"].rstrip(".") for t in tokens]
    w = tekst.replace(",", " ,").replace("'70", "' 70").split()
    for s in range(len(vorm) - len(w) + 1):
        if vorm[s:s + len(w)] == w:
            return [tokens[s + j]["i"] for j in range(len(w)) if tokens[s + j]["woordsoort"] != "lt"]
    uit, p = [], 0
    for x in w:
        while p < len(vorm) and vorm[p] != x:
            p += 1
        if p == len(vorm):
            raise ValueError(f"'{x}' niet gevonden in {vorm}")
        uit.append(tokens[p]["i"]); p += 1
    return [i for i in uit if next(t for t in tokens if t["i"] == i)["woordsoort"] != "lt"]


# Handmatige correcties op de woordsoorten van spaCy (woord, foute soort) -> (soort, subtype)
WS_CORR = {
    ("arm", "bn"): ("zn", None), ("datingprofiel", "bn"): ("zn", None), ("druk", "bn"): ("zn", None),
    ("jongeren", "bn"): ("zn", None), ("vergiste", "bn"): ("ww", None), ("vol", "bn"): ("ww", "scheidbaar deel"),
    ("zoek", "bn"): ("zn", None), ("zout", "bn"): ("zn", None), ("gitaar", "bw"): ("zn", None),
    ("eten", "tw"): ("zn", None), ("'", "tw"): ("lt", None), ("er", "vn"): ("bw", None), ("steeds", "vn"): ("bw", None),
    ("noodgedwongen", "zn"): ("bw", None), ("opgegroeid", "zn"): ("ww", None), ("teleurgesteld", "zn"): ("ww", None),
    ("hoera", "zn"): ("tsw", None), ("bevat", "zn"): ("ww", None), ("grammaticaal", "zn"): ("bn", None),
    ("ongrammaticaal", "zn"): ("bn", None), ("spontaner", "zn"): ("bn", None), ("schoot", "zn"): ("ww", None),
    ("taaladviseurs", "ww"): ("zn", None), ("teleur", "bw"): ("ww", "scheidbaar deel"),
    ("zo'n", "bw"): ("vn", "aanwijzend"), ("vele", "bw"): ("tw", "onbepaald hoofdtelwoord"),
    ("meer", "bw"): ("tw", "onbepaald hoofdtelwoord"), ("verkouden", "ww"): ("bn", None),
    ("voortdurend", "ww"): ("bn?", "bijwoordelijk gebruikt"), ("youtube", "x"): ("zn", "eigennaam"),
    ("tegenstrijdigs", "zn"): ("zn", None),
}


def corrigeer_woordsoorten(rec):
    for t in rec["tokens"]:
        k = (t["tekst"].lower(), t["woordsoort"])
        if k in WS_CORR:
            t["woordsoort"], sub = WS_CORR[k]
            t.pop("subtype", None)
            if sub:
                t["subtype"] = sub


def lees_handmatig():
    uit = {}
    for r in open("/home/claude/werk/handmatig.txt", encoding="utf-8"):
        if r.startswith("#") or not r.strip():
            continue
        d = [x.strip() for x in r.strip().rstrip("|").strip().split(" | ")]
        d += [""] * (8 - len(d))
        uit[d[0]] = d[1:]
    return uit


def pas_handmatig_toe(rec, h):
    ow, pv, wg, nd, lv, mv, vlag = h
    t = rec["tokens"]
    ng = "NG" in vlag.split()
    a = rec["analyse_hoofdzin"]
    a["onderwerp"] = zoek(t, ow) if ow != "-" else None
    a["persoonsvorm"] = zoek(t, pv)
    a["werkwoordelijk_gezegde"] = None if ng else zoek(t, wg)
    a["werkwoordelijk_deel"] = zoek(t, wg) if ng else None
    a["naamwoordelijk_deel"] = zoek(t, nd) if ng else None
    a["lijdend_voorwerp"] = zoek(t, lv)
    a["meewerkend_voorwerp"] = zoek(t, mv)
    rec["kenmerken"]["gezegde"] = "naamwoordelijk" if ng else "werkwoordelijk"
    rec["annotatie"] = "zinsdelen: handmatig ontleed (Claude, nog niet door docent gecontroleerd); woordsoorten: automatisch (spaCy) — controleren"
    oud = [x for x in rec["aandachtspunten"] if x in rec.get("_opmerking", "")]
    pnt = list(oud)
    if "BZ" in vlag.split():
        pnt.append("samengestelde zin: analyse geldt voor de hoofdzin")
    if ng:
        pnt.append("naamwoordelijk gezegde")
    if "X" in vlag.split():
        pnt.append("twijfelgeval in de schoolgrammatica: niet gebruiken voor zinsdelen")
    soorten = {x["woordsoort"] for x in t}
    gz = [o for o in ("zn", "lw", "bn", "vn") if o in soorten]
    if "bn?" in soorten and "bn" in gz:
        gz.remove("bn")
    if "X" not in vlag.split():
        gz.append("pv")
        if a["onderwerp"] and not ng:
            gz += ["wg", "og"]
            if "BZ" not in vlag.split():
                gz += ["lv", "mv"]
    rec["geschikt_voor"] = [o for o in ONDERWERPEN if o in gz]
    rec["aandachtspunten"] = pnt + ["woordsoorten automatisch bepaald"]

def bron_kandidaten():
    import spacy
    nlp = spacy.load("nl_core_news_md")
    hand = lees_handmatig()
    uit = []
    for r in csv.DictReader(open("/home/claude/werk/bronzinnen.tsv", encoding="utf-8"), delimiter="\t"):
        z = r["zin"]
        doc = nlp(z[:-1].rstrip() + " " + z[-1] if z[-1] in ".?!" else z)
        toks = spacy_tokens(doc)
        for t in toks:  # betrekkelijk vnw: begint een bijvoeglijke bijzin
            h = next((x for x in toks if x["id"] == t["head"]), None)
            if t["form"].lower() in ("die", "dat", "wie", "wat", "welke") and t["upos"] == "PRON" and h and \
                    h["deprel"] in ("acl:relcl", "acl") and t["id"] == min(
                        i for i in [x["id"] for x in toks] if i >= t["id"] - 0):
                t["_relatief"] = True
        rec = maak_record(toks, r["zin"], f"Aangeleverd lesmateriaal: Grammatica {r['bron']}",
                          f"pdf-pagina {r['pagina']}", "auteursrecht uitgever — toestemming nodig vóór publicatie",
                          "automatisch voorstel (spaCy nl_core_news_md) — controleren",
                          {"context_in_bron": r["context"]})
        r["opmerking"] = r.get("opmerking") or ""
        if r["opmerking"]:
            rec["aandachtspunten"].insert(0, r["opmerking"])
        corrigeer_woordsoorten(rec)
        rec["_opmerking"] = r["opmerking"]
        try:
            pas_handmatig_toe(rec, hand.pop(r["zin"]))
        except ValueError as e:
            print("FOUT", r["zin"], e); continue
        del rec["_opmerking"]
        if "BEWUST FOUTE" in r["opmerking"]:
            rec["geschikt_voor"] = []
        uit.append(rec)
    assert not hand, f"niet gebruikt: {list(hand)[:3]}"
    return uit


if __name__ == "__main__":
    bron = bron_kandidaten()
    ud, afg = ud_kandidaten()
    json.dump({"bron": bron, "ud": ud, "afgewezen": afg}, open("/home/claude/werk/tussen.json", "w"),
              ensure_ascii=False)
    print(len(bron), len(ud), afg)
