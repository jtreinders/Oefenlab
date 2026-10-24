"""Notatietest in de echte leerlinginterface (Chromium).

Doorloopt alle onderwerpen, niveaus, oefenroutes en keuzelijsten met gewone klikken.
Bij elke opgave: alle vier hints, elke stap met het antwoord uit hint 4 invullen,
foute eindantwoorden en goede eindantwoorden uit de laatste hint.
Alle zichtbare tekst wordt getoetst met de controleregels uit formules.js.
Uitzondering: de uitklapblokken over invoeren (die leren bewust sqrt(2) typen)
en wat de leerling zelf heeft ingevuld.

Los te draaien:  python3 bronnen/kwadratische-vergelijkingen/notatie-browser.py
Ook aangeroepen vanuit browser.py.
"""
import functools, http.server, os, threading
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]

ZICHTBARE_TEKST = r"""() => {
 const main = document.querySelector('main'), out = [];
 const skip = el => el.closest('option, [data-review], script, style') ||
   [...document.querySelectorAll('details')].some(d => d.contains(el) && /invoer/i.test(d.querySelector('summary')?.textContent || ''));
 const walker = document.createTreeWalker(main, NodeFilter.SHOW_TEXT);
 let lines = [], last = null;
 while (walker.nextNode()) {
  const node = walker.currentNode, el = node.parentElement, text = node.textContent.trim();
  if (!text || skip(el) || !el.checkVisibility()) continue;
  const block = el.closest('p, li, h1, h2, h3, h4, label, td, th, summary, figcaption, output, legend, div, span, strong, button') || el;
  if (block === last) lines[lines.length - 1] += text; else { lines.push(text); last = block; }
 }
 const kapot = l => /\b(onbepaald|NaN|undefined|null)\b/.test(l) ? ['onbepaalde waarde [' + l.slice(0, 60) + ']'] : [];
 return lines.map(l => [l, [...KwadratischeFormule.controleer(l).map(f => f.regel + ' [' + f.fragment + ']'), ...kapot(l)]]).filter(x => x[1].length);
}"""


class Notatie:
    def __init__(self, page, context):
        self.page = page
        self.context = context
        self.bevindingen = {}
        self.scans = 0
        self.hintantwoorden = 0
        self.eindantwoorden = 0

    def scan(self, waar):
        self.scans += 1
        for line, regels in self.page.evaluate(ZICHTBARE_TEKST):
            self.bevindingen.setdefault((line[:160], tuple(regels)), waar)

    def actief(self):
        return self.page.locator('main section.card:not([hidden])')

    def stapformulier(self):
        forms = self.actief().locator('form:visible')
        return forms.first if forms.count() else None

    def doorloop_stappen(self, form, waar):
        for _ in range(10):
            for i in range(4):
                form.locator('[data-hint]').click()
                self.scan(waar + f' hint {i + 1}')
            help_text = form.locator('[data-help]').text_content()
            assert 'Antwoord: ' in help_text, (waar, help_text)
            values = help_text.split('Antwoord: ', 1)[1].split(' ; ')
            fields = form.locator('[data-fields]').locator('input,select,textarea')
            for i in range(fields.count()):
                field, value = fields.nth(i), (values[i] if i < len(values) else '')
                if field.evaluate('e => e.tagName') == 'SELECT':
                    if not value:
                        continue
                    labels = field.locator('option').evaluate_all('os => os.map(o => o.textContent)')
                    field.select_option(label=value) if value in labels else field.select_option(value)
                else:
                    field.fill(value)
            form.locator('button[type=submit]').click()
            self.scan(waar + ' na controleren')
            feedback = form.locator('[data-feedback]').text_content()
            assert feedback.startswith('✓'), f'{waar}: antwoord uit hint 4 niet geaccepteerd: {values} → {feedback}'
            self.hintantwoorden += 1
            advance = form.locator('[data-advance]')
            if advance.is_visible():
                advance.click()
                self.scan(waar + ' volgende stap')
            else:
                break
        form.locator('[data-next]').click()

    def eindantwoord(self, waar, discriminant):
        page = self.page
        self.scan(waar)
        if discriminant:
            page.fill('#discriminant-antwoord', '12345')
            page.select_option('#aantal-oplossingen', '2')
        else:
            page.fill('#antwoord1', '12345')
        page.click('#controleer')
        self.scan(waar + ' fout antwoord')
        page.click('#opnieuw')
        feedback = ''
        for i in range(8):
            page.click('#hint')
            self.scan(waar + f' hint {i + 1}')
            feedback = page.locator('#feedback').text_content()
            if discriminant or 'Oplossingen: ' in feedback:
                break
        if not discriminant:
            # Vul de oplossingen in zoals ze in de laatste hint staan.
            shown = feedback.split('Oplossingen: ', 1)[1].rstrip('.').strip()
            page.fill('#antwoord1', ''); page.fill('#antwoord2', '')
            if shown == 'geen reële oplossingen':
                page.check('#geen-oplossingen')
            else:
                for field, value in zip(['#antwoord1', '#antwoord2'], shown.split(' en ')):
                    page.fill(field, value)
            page.click('#controleer')
            result = page.locator('#feedback').text_content()
            assert result.startswith('✓'), f'{waar}: oplossingen uit de hint niet geaccepteerd: {shown} → {result}'
            self.eindantwoorden += 1
            self.scan(waar + ' goed antwoord')
        page.click('#volgende')

    def oefen(self, topic, level, waar, opgaven):
        page = self.page
        for n in range(opgaven):
            if page.locator('#eindantwoord-route').is_visible() and page.locator('#opgave').is_visible():
                self.eindantwoord(f'{waar} opgave {n + 1}', topic == 'discriminant')
                continue
            form = self.stapformulier()
            if form:
                self.doorloop_stappen(form, f'{waar} opgave {n + 1}')
                continue
            # Oude routes: methode alleen kiezen, grafiek alleen snijpunten.
            if page.locator('#methode-legacy').is_visible():
                page.select_option('#methode-keuze', 'abc-formule'); page.click('#methode-controleer'); self.scan(waar)
                page.click('#methode-volgende')
            elif page.locator('#grafiek-legacy').is_visible():
                host = page.locator('#grafiek-opgave')
                host.locator('select').select_option('2'); host.locator('button', has_text='Controleer').click(); self.scan(waar)
                host.locator('button', has_text='Hint').click(); self.scan(waar + ' hint')
                host.locator('button', has_text='Volgende').click()
            self.scan(waar)

    def alles(self, opgaven=2):
        page = self.page
        topics = page.eval_on_selector_all('[data-topic]', 'e => e.map(x => x.dataset.topic)')
        for topic in topics:
            page.click(f'[data-topic={topic}]')
            page.click('[data-mode=uitleg]'); self.scan(f'{topic} uitleg')
            page.click('[data-mode=vrij]'); self.scan(f'{topic} vrij proberen')
            for level in ['basis', 'gevorderd', 'uitdaging']:
                page.click('[data-mode=oefenen]')
                if page.locator('#niveau').is_visible():
                    page.select_option('#niveau', level)
                routes = self.actief().locator('nav button:visible')
                namen = [routes.nth(i).text_content() for i in range(routes.count())] or [None]
                for route in namen:
                    if route:
                        self.actief().locator('nav button:visible', has_text=route).first.click()
                    keuzes = [s for s in ['#onderwerp', '#antwoordvorm', '#context-type', '#grafiek-type'] if page.locator(s).is_visible()]
                    if not keuzes:
                        self.oefen(topic, level, f'{topic}/{level}/{route}', opgaven)
                    for keuze in keuzes:
                        for value in page.locator(keuze + ' option').evaluate_all('os => os.map(o => o.value)'):
                            if topic != 'voorkennis' and keuze == '#onderwerp':
                                continue  # alleen bij Voorkennis is de variant een eigen keuze voor de leerling
                            page.select_option(keuze, value)
                            self.oefen(topic, level, f'{topic}/{level}/{route}/{value}', opgaven)
        # Paraboolverkenner: voorspellen, onthullen en de lijn verschuiven.
        page.click('[data-topic=grafiek]'); page.click('[data-mode=vrij]')
        for k in ['1/2', '-0,5', '-3']:
            page.fill('#k', k); page.locator('#k').press('Enter')
            page.select_option('#verkenner-voorspelling', '1'); page.locator('#vrij button', has_text='Onthul').first.click()
            self.scan(f'verkenner k = {k}')
        for formule in ['y = -x^2 + 4', 'y = x^2', 'y = 0,5x^2 - 3x + 1', 'y = (x-3)^2']:
            page.fill('#functie', formule); page.locator('#vrij button', has_text='Teken formule').click()
            page.select_option('#verkenner-voorspelling', '2')
            page.locator('#vrij button', has_text='Onthul').first.click()
            self.scan(f'verkenner {formule}')
            page.locator('#k-schuif').focus(); page.keyboard.press('ArrowLeft'); page.keyboard.press('ArrowLeft')
            self.scan(f'verkenner {formule} lijn verschoven')


def controleer_notatie(browser, base, width=1280, seed=211, opgaven=2):
    page = browser.new_page(viewport={'width': width, 'height': 900})
    page.add_init_script(f'let seed={seed};Math.random=()=>((seed=(1664525*seed+1013904223)>>>0)/2**32)')
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.goto(base + 'wiskunde/kwadratische-vergelijkingen/index.html')
    run = Notatie(page, width)
    run.alles(opgaven)
    page.close()
    assert not errors, errors
    if run.bevindingen:
        lines = [f'  {waar}: "{tekst}" → {", ".join(regels)}' for (tekst, regels), waar in list(run.bevindingen.items())[:40]]
        raise AssertionError(f'{len(run.bevindingen)} onwenselijke notatie(s) in de interface op {width}px:\n' + '\n'.join(lines))
    return {'breedte': width, 'scans': run.scans, 'hintantwoorden': run.hintantwoorden, 'eindantwoorden': run.eindantwoorden}


if __name__ == '__main__':
    from playwright.sync_api import sync_playwright
    class Stil(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *args):
            pass
    handler = functools.partial(Stil, directory=str(ROOT / 'site'))
    server = http.server.ThreadingHTTPServer(('127.0.0.1', 0), handler)
    threading.Thread(target=server.serve_forever, daemon=True).start()
    base = f'http://127.0.0.1:{server.server_address[1]}/'
    with sync_playwright() as p:
        browser = p.chromium.launch(executable_path=os.environ.get('CHROMIUM_EXECUTABLE'))
        for width in [1280, 390]:
            print('PASS: notatie in de leerlinginterface', controleer_notatie(browser, base, width))
        browser.close()
    server.shutdown()
