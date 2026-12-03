"""Conservatieve indeling op basis van zichtbare HTML- en ARIA-semantiek."""

NATIVE = {
    ('input', 'radio'): 'keuze-een',
    ('input', 'checkbox'): 'keuze-meer-of-ja-nee',
    ('input', 'number'): 'getal',
    ('input', 'text'): 'korte-tekst',
    ('textarea', 'textarea'): 'lange-tekst',
    ('select', 'select-one'): 'dropdown',
    ('select', 'select-multiple'): 'selectie-meer',
}
ROLES = {
    'radio': 'keuze-een',
    'checkbox': 'keuze-meer-of-ja-nee',
    'combobox': 'invoer-of-dropdown',
    'spinbutton': 'getal',
    'textbox': 'tekst',
}


def classify_controls(controls):
    """Een controltype suggereert interactie. Samengestelde typen vereisen inspectie."""
    labels = set()
    for tag, input_type, role in controls:
        kind = NATIVE.get((tag, input_type)) or ROLES.get(role)
        if kind:
            labels.add(kind)
    return sorted(labels)
