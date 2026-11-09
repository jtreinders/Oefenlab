"""Zet een UD-dependentieboom (CoNLL-U of spaCy) om naar schoolgrammatica.

Geeft per zin: woordsoort per token en de zinsdelen van de hoofdzin
(onderwerp, persoonsvorm, werkwoordelijk gezegde, lijdend en meewerkend voorwerp).
Alles wat de omzetting niet zeker weet, komt in 'onzeker'.
"""

HULP_ROOT = {  # werkwoorden die in de schoolgrammatica als hulpwerkwoord in het WG tellen
    "gaan", "willen", "laten", "lijken", "blijken", "schijnen", "zitten", "staan",
    "liggen", "lopen", "hoeven", "durven", "komen", "blijven", "kunnen", "moeten",
    "mogen", "zullen", "hebben", "zijn", "worden",
}
GRAAD = {"heel", "erg", "zeer", "te", "best", "nogal", "vrij", "behoorlijk", "enorm", "ontzettend",
         "echt", "zo", "even", "veel", "bijzonder", "een beetje", "beetje", "redelijk", "tamelijk", "uiterst", "hartstikke", "super", "minder", "meer", "het meest", "het minst"}
KOPPEL = {"zijn", "worden", "blijven", "lijken", "blijken", "schijnen", "heten"}
ALTIJD_KOPPEL = {"heten"}

PRONTYPE = {
    "Prs": "persoonlijk", "Dem": "aanwijzend", "Rel": "betrekkelijk", "Int": "vragend",
    "Ind": "onbepaald", "Tot": "onbepaald", "Neg": "onbepaald", "Rcp": "wederkerig",
}


ONBEPAALD_TW = {"veel", "weinig", "meer", "minder", "meest", "minst", "genoeg", "enkel", "verscheiden",
                "zoveel", "teveel", "evenveel", "talloos", "tal van"}


VN_LEX = {
    "persoonlijk": "ik jij je hij zij ze wij we jullie u mij me jou hem hen hun".split(),
    "bezittelijk": "mijn jouw zijn ons onze uw".split(),
    "wederkerend": "zich zichzelf mezelf mijzelf jezelf jouzelf onszelf".split(),
    "wederkerig": "elkaar elkander mekaar".split(),
    "aanwijzend": "deze dit zo'n zulk zulke dezelfde hetzelfde degene degenen datgene diegene".split(),
    "onbepaald": "iemand niemand iets niets alles iedereen elk elke ieder iedere sommige alle allemaal men velen enkele".split(),
}
VN_NAAR = {w: k for k, ws in VN_LEX.items() for w in ws}


def woordsoort(t):
    u, f, lem = t["upos"], t["feats"], t["lemma"].lower()
    vorm = t["form"].lower()
    if u in ("PRON", "DET") and not f.get("PronType"):
        # spaCy geeft vaak geen PronType: dan op woordvorm
        if vorm in ("de", "het", "een") and u == "DET":
            return "lw", ("onbepaald" if vorm == "een" else "bepaald")
        if vorm == "haar":
            return "vn", ("bezittelijk" if u == "DET" else "persoonlijk")
        if vorm == "het":
            return "vn", "persoonlijk"
        if vorm in ("die", "dat", "wie", "wat", "welke", "welk"):
            rel = t.get("_relatief")
            if vorm in ("die", "dat"):
                return "vn", "betrekkelijk" if rel else "aanwijzend"
            return "vn", "betrekkelijk" if rel else "vragend"
        if vorm in VN_NAAR:
            return "vn", VN_NAAR[vorm]
    if u == "VERB" and t["deprel"] == "amod":
        return "bn", "deelwoord als bijvoeglijk naamwoord"
    if u in ("DET", "PRON", "ADJ", "NUM", "ADV") and (lem in ONBEPAALD_TW or vorm in ("vele", "velen")):
        return "tw", "onbepaald hoofdtelwoord"
    if lem == "men" and u == "PRON":
        return "vn", "onbepaald"
    if lem == "wat" and t["deprel"] == "advmod":
        return "bw", None
    if u in ("NOUN", "PROPN"):
        return "zn", ("eigennaam" if u == "PROPN" else None)
    if u == "DET":
        if lem in ("de", "het", "een") and f.get("PronType") in ("Art", None):
            return "lw", ("bepaald" if lem != "een" else "onbepaald")
        if f.get("Poss") == "Yes":
            return "vn", "bezittelijk"
        return "vn", PRONTYPE.get(f.get("PronType"), "onbepaald")
    if u == "PRON":
        if f.get("Poss") == "Yes":
            return "vn", "bezittelijk"
        if f.get("Reflex") == "Yes":
            return "vn", "wederkerend"
        return "vn", PRONTYPE.get(f.get("PronType"), None)
    if u == "ADJ":
        if t["deprel"] in ("advmod",):
            return "bn?", "bijwoordelijk gebruikt"
        return "bn", None
    return {
        "VERB": "ww", "AUX": "ww", "ADV": "bw", "ADP": "vz", "CCONJ": "vw",
        "SCONJ": "vw", "NUM": "tw", "INTJ": "tsw", "PUNCT": "lt", "SYM": "x", "X": "x",
    }.get(u, "x"), None


def kinderen(toks, i, rels=None):
    return [t for t in toks if t["head"] == i and (rels is None or t["deprel"] in rels)]


def subboom(toks, i):
    uit, stapel = {i}, [i]
    while stapel:
        h = stapel.pop()
        for t in toks:
            if t["head"] == h and t["id"] not in uit:
                uit.add(t["id"]); stapel.append(t["id"])
    return sorted(uit)


def zonder_punct(toks, ids):
    by = {t["id"]: t for t in toks}
    return [i for i in ids if by[i]["upos"] != "PUNCT"]


def analyseer(toks):
    """toks: lijst dicts id, form, lemma, upos, feats(dict), head, deprel (root=0)."""
    by = {t["id"]: t for t in toks}
    onzeker, kenm = [], {}
    root = next(t for t in toks if t["head"] == 0)
    fin = [t for t in toks if t["feats"].get("VerbForm") == "Fin"]
    kenm["persoonsvormen"] = len(fin)
    sub_rels = {"advcl", "ccomp", "acl:relcl", "csubj", "acl", "csubj:pass"}
    kenm["bijzin"] = any(t["deprel"] in sub_rels and (
        any(by[c]["feats"].get("VerbForm") == "Fin" for c in subboom(toks, t["id"]))
        or kinderen(toks, t["id"], {"mark"})) for t in toks)
    kenm["nevenschikking"] = any(t["deprel"] == "conj" and t["upos"] in ("VERB", "AUX")
                                 or (t["deprel"] == "conj" and kinderen(toks, t["id"], {"nsubj", "cop", "aux"}))
                                 for t in toks) or any(t["deprel"] == "parataxis" for t in toks)
    kenm["passief"] = any(t["deprel"] in ("aux:pass", "nsubj:pass") for t in toks)
    kenm["vraagzin"] = toks[-1]["form"] == "?"

    # --- gezegde van de hoofdzin
    cop = kinderen(toks, root["id"], {"cop"})
    kern = root
    wg = []
    if cop:
        kenm["gezegde"] = "naamwoordelijk"
        wd = [c["id"] for c in cop] + [c["id"] for c in kinderen(toks, root["id"], {"aux", "aux:pass"})]
        kenm["werkwoordelijk_deel"] = sorted(wd)
        weg = set(wd)
        for c in kinderen(toks, root["id"]):
            houd = c["deprel"] in ("amod", "det", "nmod", "case", "compound:prt", "fixed", "flat", "nummod",
                                   "nmod:poss", "appos", "acl") or (
                c["deprel"] == "advmod" and c["lemma"].lower() in GRAAD)
            if not houd:
                weg.update(subboom(toks, c["id"]))
        nd = [i for i in subboom(toks, root["id"]) if i not in weg and by[i]["upos"] != "PUNCT"]
        kenm["naamwoordelijk_deel"] = sorted(set(nd) | {root["id"]})
        onzeker.append("naamwoordelijk deel automatisch afgebakend")
    elif root["upos"] not in ("VERB", "AUX"):
        kenm["gezegde"] = "onbekend"
        onzeker.append("hoofdzin zonder werkwoord als kern")
    else:
        kenm["gezegde"] = "werkwoordelijk"
        keten = [root]
        while True:
            k = keten[-1]
            x = [c for c in kinderen(toks, k["id"], {"xcomp"}) if c["upos"] in ("VERB", "AUX")]
            te_nodig = k["lemma"].lower() in ("zitten", "liggen", "staan", "lopen", "hoeven", "durven")
            if x and te_nodig and not any(m["lemma"].lower() == "te" for m in kinderen(toks, x[0]["id"], {"mark"})):
                onzeker.append(f"'{k['form']}' + infinitief zonder te")
                break
            if x and k["lemma"].lower() in HULP_ROOT:
                keten.append(x[0])
                continue
            if x:
                onzeker.append(f"'{k['form']}' + infinitief: hulpwerkwoord of beknopte bijzin?")
            break
        kern = keten[-1]
        posities = sorted(t["id"] for t in toks)
        for k in keten:
            for c in kinderen(toks, k["id"], {"compound:prt"}):
                if c["upos"] == "ADP":
                    nxt = next((by[p] for p in posities if p > c["id"]), None)
                    if nxt and nxt["upos"] not in ("PUNCT", "CCONJ", "SCONJ") and nxt["head"] not in [x["id"] for x in keten] + [0] \
                            and nxt["id"] not in [x["id"] for x in keten]:
                        onzeker.append(f"mogelijk werkwoordelijke uitdrukking ('{c['form']} {nxt['form']}')")
        for k in keten:
            wg.append(k["id"])
            for c in kinderen(toks, k["id"], {"aux", "aux:pass", "compound:prt", "expl:pv"}):
                wg.append(c["id"])
            if k is not root:
                for c in kinderen(toks, k["id"], {"mark"}):
                    if c["lemma"].lower() == "te":
                        wg.append(c["id"])
        if root["lemma"].lower() in KOPPEL and kinderen(toks, kern["id"], {"xcomp"}):
            if any(c["upos"] in ("ADJ", "NOUN") for c in kinderen(toks, kern["id"], {"xcomp"})):
                kenm["gezegde"] = "naamwoordelijk"
                onzeker.append("koppelwerkwoord met xcomp")
        for c in kinderen(toks, kern["id"], {"obl", "obl:arg", "xcomp", "advmod"}):
            if c["upos"] == "NOUN" and not kinderen(toks, c["id"], {"det", "nmod:poss", "amod", "nummod"}) and \
                    any(g["lemma"].lower() in ("in", "ten", "ter", "op", "aan", "tot", "uit", "onder", "buiten", "te", "om", "bij", "van")
                        for g in kinderen(toks, c["id"], {"case"})):
                onzeker.append(f"mogelijk werkwoordelijke uitdrukking ('{c['form']}')")
        if kern["lemma"].lower() in ALTIJD_KOPPEL:
            kenm["gezegde"] = "naamwoordelijk"
            onzeker.append("koppelwerkwoord heten")
        if any(c["deprel"] == "fixed" for c in kinderen(toks, kern["id"])):
            onzeker.append("vaste uitdrukking bij werkwoord")
        kenm["werkwoordelijk_gezegde"] = sorted(set(wg))
        if kenm["gezegde"] == "naamwoordelijk":
            kenm["werkwoordelijk_gezegde"] = None

    # --- persoonsvorm
    pvc = [t for t in [root] + kinderen(toks, root["id"], {"aux", "aux:pass", "cop"})
           if t["feats"].get("VerbForm") == "Fin"]
    if len(pvc) == 1:
        kenm["persoonsvorm"] = [pvc[0]["id"]]
    else:
        kenm["persoonsvorm"] = None
        onzeker.append("persoonsvorm hoofdzin niet eenduidig")

    # --- onderwerp
    subj_heads = []
    for k in {root["id"], kern["id"]}:
        subj_heads += kinderen(toks, k, {"nsubj", "nsubj:pass", "csubj", "csubj:pass"})
    if len(subj_heads) == 1:
        kenm["onderwerp"] = zonder_punct(toks, subboom(toks, subj_heads[0]["id"]))
        if subj_heads[0]["deprel"].startswith("csubj"):
            onzeker.append("onderwerpszin")
    else:
        kenm["onderwerp"] = None
        onzeker.append("geen of meer dan één onderwerp (gebiedende wijs, nevenschikking?)")

    # --- voorwerpen (bij kern van het gezegde, of root bij koppelwerkwoord)
    lv = kinderen(toks, kern["id"], {"obj"})
    mv = kinderen(toks, kern["id"], {"iobj"})
    kenm["lijdend_voorwerp"] = zonder_punct(toks, subboom(toks, lv[0]["id"])) if len(lv) == 1 else []
    kenm["meewerkend_voorwerp"] = zonder_punct(toks, subboom(toks, mv[0]["id"])) if len(mv) == 1 else []
    if len(lv) > 1 or len(mv) > 1:
        onzeker.append("meer dan één lijdend of meewerkend voorwerp")
    if lv and any(by[i]["feats"].get("VerbForm") == "Fin" for i in kenm["lijdend_voorwerp"]):
        onzeker.append("lijdend voorwerp bevat een bijzin")
    if any(c["deprel"] == "ccomp" for c in kinderen(toks, kern["id"])):
        onzeker.append("lijdendvoorwerpszin (ccomp)")
    for c in kinderen(toks, kern["id"], {"obl", "obl:arg"}):
        cs = [g["lemma"].lower() for g in kinderen(toks, c["id"], {"case"})]
        if "aan" in cs or "voor" in cs:
            onzeker.append("zinsdeel met aan/voor: mogelijk meewerkend voorwerp")
            break
    kenm["voorzetselvoorwerp"] = bool(kinderen(toks, kern["id"], {"obl:arg"}))
    if any(t["deprel"] in ("expl",) for t in kinderen(toks, kern["id"]) + kinderen(toks, root["id"])):
        kenm["er_of_het_als_plaatsvervanger"] = True

    # --- woordvolgorde
    if kenm.get("persoonsvorm") and kenm.get("onderwerp"):
        kenm["inversie"] = min(kenm["onderwerp"]) > kenm["persoonsvorm"][0]
    return kenm, onzeker
