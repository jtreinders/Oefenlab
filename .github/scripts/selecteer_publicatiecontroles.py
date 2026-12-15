#!/usr/bin/env python3
"""Selecteer bestaande controleworkflows op een volledige git-diff."""
import sys

GROEPEN = ('basisbrowser', 'basisregressies', 'rekenlab', 'rekenhuis', 'nask', 'leerinhoud')


def selecteer(paden=None):
    # Handmatig herstel of ontbrekende diff: alle snelle controles, browserkeuze
    # blijft afzonderlijk bij de aanroepende workflow.
    if paden is None:
        return dict.fromkeys(GROEPEN, True)
    uit = dict.fromkeys(GROEPEN, False)
    for pad in paden:
        gedeeld = pad.startswith(('site/gedeeld/', '.github/actions/browser/', 'tools/browserselectie')) or pad in (
            'site/terug.js', 'tools/controleer.py', '.github/workflows/publiceer-automatisch.yml',
            '.github/scripts/selecteer_publicatiecontroles.py')
        if gedeeld:
            return dict.fromkeys(GROEPEN, True)
        # Elke echte sitewijziging krijgt de kleine homepagecontrole plus de
        # geselecteerde pagina's, ook bij apps met aanvullende eigen browsersuites.
        if (pad.startswith('site/') or pad.startswith(('bronnen/tests/', 'tools/browsertest')) or
                pad == '.github/workflows/controle-en-zip.yml'):
            uit['basisbrowser'] = True
        # De bestaande zware regressies zijn niet nieuw nodig bij uitsluitend
        # apps die al hun eigen browserregressies hebben; de kleine homepage- en
        # paginarooktest hierboven blijft wel draaien.
        app_met_eigen_browser = pad.startswith((
            'site/wiskunde/rekenlab/', 'site/wiskunde/rekenhuis/',
            'site/natuurkunde/nask-startlab/')) or pad == 'site/scheikunde/stoffenlab.html'
        if ((pad.startswith('site/') and not app_met_eigen_browser) or
                pad.startswith(('bronnen/tests/', 'tools/browsertest')) or
                pad == '.github/workflows/controle-en-zip.yml'):
            uit['basisregressies'] = True
        if pad.startswith(('bronnen/rekenlab/', 'site/wiskunde/rekenlab/')) or pad == '.github/workflows/rekenlab.yml':
            uit['rekenlab'] = uit['rekenhuis'] = True  # Echte koppeling tussen beide apps.
        if pad.startswith(('bronnen/rekenhuis/', 'site/wiskunde/rekenhuis/')) or pad == '.github/workflows/rekenhuis.yml':
            uit['rekenhuis'] = True
        if pad.startswith(('bronnen/nask-startlab/', 'site/natuurkunde/nask-startlab/')) or pad == '.github/workflows/nask-startlab.yml':
            uit['nask'] = uit['leerinhoud'] = True
        if pad.startswith(('controles/afbeeldingen/', 'site/img/')) or pad in (
            'site/scheikunde/stoffenlab.html', 'bronnen/tests/kooktraject-browser.py',
            '.github/workflows/kwaliteitscontrole.yml'):
            uit['leerinhoud'] = True
    return uit


if __name__ == '__main__':
    paden = None if '--alles' in sys.argv else sys.stdin.read().splitlines()
    for naam, nodig in selecteer(paden).items():
        print(f'{naam}={str(nodig).lower()}')
