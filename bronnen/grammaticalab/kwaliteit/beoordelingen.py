"""Woordenlijst en regels voor het beoordelingssysteem (zie docs/BEOORDELINGSVOORSTEL.md).

Een zin heeft een append-only lijst `beoordelingen`. Elke regel is één uitspraak over één aspect, met wie of wat
die uitspraak deed. Er is nooit een totaalstatus die een AI-oordeel als docentoordeel laat lijken.
"""
ONDERWERPEN = ('pv', 'wg', 'og', 'lv', 'mv', 'zn', 'lw', 'bn', 'vn')
ACTOR_SOORTEN = ('script', 'ai', 'docent')
# aspect -> toegestane waarden. 'twijfel' stuurt de zin naar een tweede AI-ronde of naar de docent.
ASPECTEN = {
    'inhoud': ('geschikt', 'ongeschikt', 'twijfel'),
    'ontleding': ('klopt', 'fout', 'twijfel'),
    'niveau': ('1F', '2F', '3F', 'te_moeilijk', 'twijfel'),
    'herkomst_licentie': ('in_orde', 'probleem', 'twijfel'),
    'vrijgave': ('docent_goedgekeurd', 'afgewezen', 'uitgesteld'),
}
for _o in ONDERWERPEN:   # geschiktheid per oefenonderwerp: eigen aspect per onderwerp
    ASPECTEN[f'onderwerp:{_o}'] = ('geschikt', 'ongeschikt', 'twijfel')
ONTLEDING_ELEMENTEN = ('pv', 'wg', 'og', 'lv', 'mv', 'woordsoorten', 'eigennamen')
DOCENT_ONLY = {('vrijgave', 'docent_goedgekeurd')}


def fouten_in_regel(b):
    """Lijst foutmeldingen voor één beoordelingsregel (leeg = geldig)."""
    a = b.get('aspect')
    if a not in ASPECTEN:
        return [f'onbekend aspect {a!r}']
    f = []
    if b.get('waarde') not in ASPECTEN[a]:
        f.append(f'waarde {b.get("waarde")!r} niet toegestaan voor {a}')
    actor = b.get('actor') or {}
    if actor.get('soort') not in ACTOR_SOORTEN:
        f.append('actor.soort ontbreekt of is ongeldig')
    if not actor.get('naam'):
        f.append('actor.naam ontbreekt')
    if actor.get('soort') == 'ai' and not actor.get('model'):
        f.append('AI-actor heeft geen model')
    if not b.get('datum'):
        f.append('datum ontbreekt')
    if (a, b.get('waarde')) in DOCENT_ONLY and actor.get('soort') != 'docent':
        f.append('alleen een docent kan een zin goedkeuren voor de oefenbank')
    tekst = ' '.join(str(b.get(k, '')) for k in ('waarde', 'opmerking')).lower().replace('_', '').replace(' ', '')
    if actor.get('soort') != 'docent' and 'docentgoedgekeurd' in tekst and (a, b.get('waarde')) not in DOCENT_ONLY:
        f.append('AI/script-oordeel mag niet als docentgoedgekeurd worden gelabeld')
    if a == 'ontleding' and b.get('element') is not None and b['element'] not in ONTLEDING_ELEMENTEN:
        f.append(f'onbekend ontleding-element {b["element"]!r}')
    return f


def afgeleide_status(beoordelingen):
    """Samenvatting per (aspect, element), afgeleid uit de log.

    bron: 'docent' (laatste docentregel wint) | 'ai_voorgesteld' (minstens twee onafhankelijke AI-actoren eens)
        | 'ai_een_oordeel' | 'ai_oneens' | 'twijfel' | 'script'.
    Alleen een docentregel geeft bron 'docent'.
    """
    groepen = {}
    for b in beoordelingen:
        groepen.setdefault((b['aspect'], b.get('element')), []).append(b)
    uit = {}
    for sleutel, regels in sorted(groepen.items(), key=lambda x: (x[0][0], x[0][1] or '')):
        docent = [r for r in regels if r['actor']['soort'] == 'docent']
        if docent:
            uit[sleutel] = ('docent', docent[-1]['waarde'])
            continue
        ai = {(r['actor']['naam'], r['actor'].get('model')): r['waarde'] for r in regels if r['actor']['soort'] == 'ai'}
        waarden = set(ai.values())
        if not ai:
            uit[sleutel] = ('script', regels[-1]['waarde'])
        elif len(waarden) > 1:
            uit[sleutel] = ('ai_oneens', None)
        elif 'twijfel' in waarden:
            uit[sleutel] = ('twijfel', None)
        elif len(ai) >= 2:
            uit[sleutel] = ('ai_voorgesteld', next(iter(waarden)))
        else:
            uit[sleutel] = ('ai_een_oordeel', next(iter(waarden)))
    return uit


def docent_moet_kijken(beoordelingen):
    """True bij twijfel of onenigheid, of bij een zin waarvan een AI-uitspraak 'ongeschikt'/'fout' luidt."""
    for bron, waarde in afgeleide_status(beoordelingen).values():
        if bron in ('ai_oneens', 'twijfel'):
            return True
        if bron in ('ai_voorgesteld', 'ai_een_oordeel') and waarde in ('ongeschikt', 'fout', 'probleem'):
            return True
    return False
