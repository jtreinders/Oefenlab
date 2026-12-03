"""Observaties uit normale afnamehandelingen zonder opslag van exameninhoud."""
import re

from item_xml import inspect_item
from question_shape import classify_controls
from collections import Counter
from urllib.parse import urlsplit

from playwright.async_api import Error as BrowserError

from facet_data import API, ORIGIN

NEXT = re.compile(r'^volgende$', re.I)
FIXED = {
    'setup', 'logevent', 'examenvarianten', 'exams/metadata', 'tools', 'tools/volume',
    'tts/is-legacy', 'tts/voices/list', 'assessment/hasTextToSpeech',
}
PREFIXES = {'assessment', 'testparts', 'items', 'questions', 'sections', 'resources',
            'exams', 'tts', 'media', 'tools', 'assets', 'exam', 'content', 'control'}


def route_class(path):
    if not path.startswith(API):
        return None
    tail = path[len(API):]
    if tail in FIXED:
        return tail
    root = tail.split('/')[0]
    return root + '/…' if root in PREFIXES else '(overig)'


class Observation:
    def __init__(self, row):
        self.row = row
        self.responses = []
        self.entry = None
        self.error = None
        self.phase = 'catalogus'
        self.screens = []
        self.questions = {}
        self.storage = None
        self.item_limit = False

    async def summary(self):
        requests = Counter()
        evidence = {}
        assets = Counter()
        metadata = {}
        item_details = {}
        meta_path = f'{API}exams/metadata'
        for response in self.responses:
            parts = urlsplit(response.url)
            if f'{parts.scheme}://{parts.netloc}' != ORIGIN:
                continue
            kind = route_class(parts.path)
            mime = response.headers.get('content-type', '').partition(';')[0]
            mime = mime if re.fullmatch(r'[\w.+-]+/[\w.+-]+', mime) else ''
            asset_type = mime.partition('/')[0]
            if response.ok and asset_type in {'image', 'audio', 'video'}:
                assets[mime] += 1
            if kind:
                requests[(kind, response.request.method, response.status, mime)] += 1
            if kind == 'items/…' and response.ok and mime == 'application/json':
                try:
                    detail = inspect_item(await response.json())
                except (ValueError, BrowserError):
                    detail = None
                if detail:
                    item_details.setdefault(detail['item_id'], detail)
            if not response.ok or (parts.path != meta_path and kind != 'testparts/…'):
                continue
            try:
                payload = await response.json()
            except (ValueError, BrowserError):
                continue
            if not isinstance(payload, dict):
                continue
            if parts.path == meta_path:
                evidence['examens_metadata'] = sorted(payload.keys() & {
                    'actualTestPartIds', 'aidingTools', 'audioVideo', 'displayOptions',
                    'duration', 'examHulpmiddelMetadata', 'examVariantId', 'examYear',
                    'maxScore', 'numberOfQuestions', 'packageName', 'schoolTypes',
                    'hasAdaptiveTestParts', 'reportFeatures', 'requirements',
                })
                for native, neutral, expected in (
                    ('numberOfQuestions', 'aantal_vragen', (int,)),
                    ('maxScore', 'max_score', (int, float)),
                    ('examYear', 'examenjaar_metadata', (int,)),
                    ('audioVideo', 'multimedia', (bool,)),
                    ('duration', 'duur_metadata', (int,)),
                ):
                    if type(payload.get(native)) in expected:
                        metadata[neutral] = payload[native]
                if isinstance(payload.get('actualTestPartIds'), list):
                    metadata['aantal_onderdelen'] = len(payload['actualTestPartIds'])
                if isinstance(payload.get('aidingTools'), list):
                    metadata['aantal_aiding_tools'] = len(payload['aidingTools'])
            elif payload:
                part = next(iter(payload.values()))
                if isinstance(part, dict):
                    evidence['testonderdeel'] = sorted(part.keys() & {
                        'id', 'isLinear', 'numberOfItems', 'submissionMode', 'title',
                    })
        return {
            'bron_id': self.row['bron_id'],
            'titel': self.row['titel'],
            'vak': self.row['vak'],
            'fase': self.phase,
            'fout': self.error,
            'startpad': self.entry,
            'metadata': metadata,
            'schermen': self.screens,
            'opslag_aantal_sleutels': self.storage,
            'gegevensstructuur': evidence,
            'mediaresponses_speler_en_portaal': dict(sorted(assets.items())),
            'verzoeken': [{'route': kind, 'methode': method, 'status': status,
                           'mime': mime, 'aantal': count}
                          for (kind, method, status, mime), count in sorted(requests.items())],
            'vragen': list(self.questions.values()),
            'item_xml': list(item_details.values()),
            'stop_bij_itemlimiet': self.item_limit,
            'antwoordmodel': (
                'structuur_bij_enkele_items' if any(
                    item['structurele_elementen'].keys() & {'correctResponse', 'qti-correct-response'}
                    for item in item_details.values()
                ) else None
            ),
            'beoordelingsregels': (
                'structuur_bij_enkele_items' if any(
                    item['structurele_elementen'].keys() & {'responseProcessing', 'qti-response-processing'}
                    for item in item_details.values()
                ) else None
            ),
        }


async def inspect_exam(page, observation):
    frame = page.frame_locator('iframe.wrapped')
    body = frame.locator('body')
    next_button = frame.get_by_role('button', name=NEXT)
    await next_button.wait_for(timeout=25000)
    observation.phase = 'controle'
    stages = (
        ('Controle van de gegevens', 'controle'),
        ('Controle van het geluid', 'geluid'),
        ('Kiezen van de stem', 'stemkeuze'),
        ('Overzicht toets', 'start'),
        ('Start onderdeel', 'onderdeel'),
    )
    for _ in range(7):
        text = await body.inner_text()
        if 'Onverwachte fout opgetreden' in text:
            observation.error = 'speler_meldt_onverwachte_fout'
            break
        stage = next((name for marker, name in stages if marker in text), None)
        if not stage:
            break
        if stage in observation.screens:
            break
        observation.screens.append(stage)
        if stage == 'geluid':
            await frame.get_by_role('button', name='Geluid afspelen', exact=True).click()
            await frame.get_by_text('Geluid is goed', exact=True).click()
        observation.phase = stage
        await next_button.click()
        await page.wait_for_function(
            """old => {
              const frame = document.querySelector('iframe.wrapped');
              const body = frame?.contentDocument?.body;
              return body?.innerText && body.innerText !== old;
            }""", arg=text, timeout=22000,
        )
    observation.storage = await body.evaluate(
        "element => [element.ownerDocument.defaultView.localStorage.length, element.ownerDocument.defaultView.sessionStorage.length]"
    )
    if not observation.error and observation.phase == 'start':
        await inspect_player_items(page, frame, observation)
    await inspect_questions(frame, observation)


async def inspect_player_items(page, frame, observation):
    """Volg hoogstens vier items via de zichtbare navigatieknop."""
    next_item = frame.locator('button.button-next.navigation-button')
    previous_item = frame.locator('button.button-previous.navigation-button')
    try:
        await previous_item.wait_for(timeout=7000)
    except BrowserError:
        return
    observation.phase = 'vraagscherm'
    # De shell verschijnt vóór het item uit de asynchrone response gerenderd is.
    await page.wait_for_timeout(2500)
    for _ in range(3):
        if await next_item.count() != 1 or not await next_item.is_enabled():
            return
        try:
            await next_item.wait_for(timeout=2500)
        except BrowserError:
            return
        try:
            async with page.expect_response(
                lambda response: urlsplit(response.url).hostname == urlsplit(ORIGIN).hostname
                and route_class(urlsplit(response.url).path) == 'items/…' and response.ok,
                timeout=8000,
            ):
                await next_item.click()
        except BrowserError:
            return
        await page.wait_for_timeout(700)
    observation.item_limit = True


async def inspect_questions(frame, observation):
    """Meet herkenbare vraagregio's zonder tekst of mediapaden te bewaren."""
    if observation.error:
        return
    region = frame.get_by_role('region', name=re.compile(r'^vraag\s+\d+$', re.I))
    for _ in range(12):
        if await region.count() != 1 or not await region.is_visible():
            return
        label = await region.get_attribute('aria-label')
        number = re.fullmatch(r'vraag\s+(\d+)', label or '', re.I)
        if not number or number[1] in observation.questions:
            return
        values = await region.evaluate("""element => ({
          controls: [...element.querySelectorAll('input, textarea, select, [role]')]
            .filter(node => node.getClientRects().length > 0)
            .map(node => [node.tagName.toLowerCase(), node.type || '', node.getAttribute('role') || '']),
          text: Boolean(element.innerText.trim()),
          media: element.querySelectorAll('img[src], audio, video, source[src]').length,
          formulas: element.querySelectorAll('math').length,
          tables: element.querySelectorAll('table').length
        })""")
        observation.questions[number[1]] = {
            'volgnummer': int(number[1]),
            'zichtbare_tekst': values['text'],
            'interacties': classify_controls(values['controls']),
            'media_elementen': values['media'],
            'mathml_elementen': values['formulas'],
            'tabellen': values['tables'],
        }
        observation.phase = 'vraagwaarneming'
        next_item = frame.get_by_role('button', name='Volgende vraag', exact=True)
        if await next_item.count() != 1 or not await next_item.is_enabled():
            return
        await next_item.click()
        await frame.get_by_role('region', name=label, exact=True).wait_for(state='hidden')


def enrich_catalog(rows, samples):
    by_id = {result['bron_id']: result for result in samples}
    updated = []
    for row in rows:
        result = by_id.get(row['bron_id'])
        if result is None:
            updated.append(row)
            continue
        row = dict(row)
        row['technische_toegang'] = result['fase']
        for field in ('aantal_vragen', 'aantal_onderdelen', 'max_score', 'multimedia'):
            row[field] = result['metadata'].get(field)
        row['antwoordmodel'] = result['antwoordmodel']
        tools = {'geluid': 'geluidscontrole', 'stemkeuze': 'verklanking_stemkeuze'}
        observed = [tool for screen, tool in tools.items() if screen in result['schermen']]
        if observed:
            row['hulpmiddelen'] = observed
        if 'examenjaar_metadata' in result['metadata']:
            row['examenjaar'] = result['metadata']['examenjaar_metadata']
        types = {kind for layer in ('vragen', 'item_xml') for question in result.get(layer, [])
                 for kind in question['interacties']}
        if types:
            row['vraagtypen'] = sorted(types)
        updated.append(row)
    return updated
