"""Reduceer publiek geladen item-XML tot structurele metingen."""
import hashlib
import re
from collections import Counter
from xml.etree import ElementTree

QTI_NAMESPACE = re.compile(
    r'https?://www\.imsglobal\.org/xsd/(?:imsqti(?:_v[\w.]+|_asi_v[\w.]+)|imsqti_asiv[\w.]+)'
)
FACET_NAMES = {
    'assessmentItem', 'assessment-item', 'itemBody', 'item-body', 'responseDeclaration',
    'response-declaration', 'responseProcessing', 'response-processing', 'correctResponse',
    'correct-response', 'mapping', 'mapEntry', 'outcomeDeclaration', 'rubricBlock',
    'modalFeedback', 'stylesheet', 'qti-assessment-item', 'qti-item-body',
    'qti-response-declaration', 'qti-response-processing', 'qti-correct-response',
}
INTERACTIONS = {
    'choiceInteraction', 'extendedTextInteraction', 'textEntryInteraction',
    'inlineChoiceInteraction', 'orderInteraction', 'matchInteraction',
    'associateInteraction', 'gapMatchInteraction', 'hotspotInteraction',
    'graphicGapMatchInteraction', 'graphicOrderInteraction', 'graphicAssociateInteraction',
    'selectPointInteraction', 'uploadInteraction', 'drawingInteraction',
    'customInteraction', 'mediaInteraction', 'sliderInteraction',
    'positionObjectInteraction', 'hottextInteraction', 'endAttemptInteraction',
    'portableCustomInteraction', 'qti-choice-interaction', 'qti-extended-text-interaction',
    'qti-text-entry-interaction', 'qti-inline-choice-interaction',
}
QTI3_INTERACTIONS = {
    'qti-' + re.sub(r'([A-Z])', lambda match: '-' + match[1].lower(), value)
    for value in INTERACTIONS if not value.startswith('qti-')
}
INTERACTIONS |= QTI3_INTERACTIONS
FACET_NAMES |= {'qti-mapping', 'qti-map-entry', 'qti-outcome-declaration',
                'qti-rubric-block', 'qti-modal-feedback', 'qti-stylesheet'}
MEDIA = {'img', 'audio', 'video', 'source', 'object', 'track'}
OTHER = {'table', 'math', 'figure', 'div', 'p'}
DOMAINS = {'www.imsglobal.org', 'purl.imsglobal.org', 'www.w3.org', 'www.1edtech.org'}


def local(tag):
    return tag.rpartition('}')[2]


def root(xml):
    if (not isinstance(xml, str) or not xml.strip() or len(xml) > 2_000_000
            or re.search(r'<!\s*(?:DOCTYPE|ENTITY)', xml, re.I)):
        return None
    try:
        return ElementTree.fromstring(xml)
    except ElementTree.ParseError:
        return None


def namespace(tag):
    value = tag[1:].partition('}')[0] if tag.startswith('{') else ''
    if QTI_NAMESPACE.fullmatch(value):
        return value
    if value.startswith(('https://', 'http://')):
        host, _, _ = value.partition('://')[2].partition('/')
        if host in DOMAINS and re.fullmatch(r'https?://[A-Za-z0-9._:/-]+', value):
            return value
    return 'anders' if value else None


def inspect_item(payload):
    item = root(payload.get('itemXml')) if isinstance(payload, dict) else None
    if item is None:
        return None
    nodes = list(item.iter())
    named = Counter(local(node.tag) for node in nodes)
    ident = item.get('identifier') or payload['itemXml']
    contexts = set()
    for node in nodes:
        if local(node.tag) in ('object', 'include', 'iframe', 'context'):
            if any(node.get(key) for key in ('data', 'href', 'src', 'ref')):
                contexts.add(local(node.tag))
    body = next((node for node in nodes if local(node.tag) in
                 {'itemBody', 'item-body', 'qti-item-body'}), None)
    root_name = local(item.tag)
    if root_name not in FACET_NAMES:
        root_name = 'anders'
    auxiliaries = {}
    for key in ('itemDepXml', 'itemResultXml'):
        if not isinstance(payload.get(key), str) or not payload[key].strip():
            continue
        aux = root(payload[key])
        auxiliaries[key] = {
            'xml_parseerbaar': aux is not None,
            'namespace': namespace(aux.tag) if aux is not None else None,
        }
    return {
        'item_id': hashlib.sha256(ident.encode()).hexdigest(),
        'element': root_name,
        'namespace': namespace(item.tag),
        'velden': sorted(payload.keys() & {'itemXml', 'itemDepXml', 'itemResultXml', 'hulpmiddelen'}),
        'hulp_xml': auxiliaries,
        'itembody': body is not None,
        'tekst_in_itembody': bool(body is not None and any(t.strip() for t in body.itertext())),
        'interacties': {key: named[key] for key in sorted(INTERACTIONS) if named[key]},
        'onbekende_interacties': sum(count for key, count in named.items()
                                    if key.casefold().endswith('interaction') and key not in INTERACTIONS),
        'keuze_cardinaliteiten': sorted({node.get('cardinality') for node in nodes if
                                       node.get('cardinality') in ('single', 'multiple', 'ordered', 'record')}),
        'basistypen': sorted({(node.get('baseType') or node.get('base-type')) for node in nodes if
                             (node.get('baseType') or node.get('base-type')) in
                             ('boolean', 'directedPair', 'duration', 'file', 'float', 'identifier',
                              'integer', 'pair', 'point', 'string', 'uri')}),
        'structurele_elementen': {key: named[key] for key in sorted(FACET_NAMES | OTHER) if named[key]},
        'media_elementen': {key: named[key] for key in sorted(MEDIA) if named[key]},
        'mogelijke_bron_elementen': sorted(contexts),
    }
