import csv
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

from jsonschema import Draft202012Validator, FormatChecker, ValidationError
from referencing import Registry, Resource

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / 'tools'))
from facet_data import PORTAL, deduplicate, export_catalog, normalize, public_path, read_json
from item_xml import inspect_item
from question_shape import classify_controls

FIXTURE = {
    'variantId': 'synthetische-bronsleutel',
    'examenvariantnaam': 'VO voorbeeld 2025 tijdvak 2 - examenvariant 3',
    'vakomschrijving': ' Rekenen ',
    'vakcode': '01',
    'leerweg': '[VMBO-BB]',
    'opleidingniveau': 'VO-VMBO',
    'profiel': 'VO',
    'examenstatus': 'VRIJGEGEVEN_PLANNING',
}


class OnderzoekTest(unittest.TestCase):
    def row(self, fixture=FIXTURE):
        return normalize([fixture], PORTAL + '?tijdelijk=geheim', '2026-12-03')[0]

    def test_zichtbare_vraaginteracties(self):
        self.assertEqual(classify_controls([
            ("input", "radio", ""), ("div", "", "radio"), ("input", "hidden", ""),
            ("textarea", "textarea", ""), ("select", "select-one", ""),
        ]), ["dropdown", "keuze-een", "lange-tekst"])

    def test_xml_waarneming_zonder_inhoud(self):
        payload = {"itemXml": """
            <assessmentItem xmlns="http://www.imsglobal.org/xsd/imsqti_v2p1" identifier="synthetisch">
              <responseDeclaration cardinality="single" baseType="identifier">
                <correctResponse><value>GEHEIM</value></correctResponse>
              </responseDeclaration>
              <itemBody><p>Vraagtekst</p><choiceInteraction/><img src="bron.png"/></itemBody>
            </assessmentItem>"""}
        detail = inspect_item(payload)
        self.assertEqual(detail["namespace"], "http://www.imsglobal.org/xsd/imsqti_v2p1")
        self.assertEqual(detail["interacties"], {"choiceInteraction": 1})
        self.assertEqual(detail["media_elementen"], {"img": 1})
        self.assertEqual(detail["structurele_elementen"]["correctResponse"], 1)
        self.assertNotIn("GEHEIM", str(detail))
        self.assertNotIn("Vraagtekst", str(detail))
        self.assertNotIn("bron.png", str(detail))
        self.assertIsNone(inspect_item({"itemXml": "<!DOCTYPE x><x/>"}))
        self.assertIsNone(inspect_item({"itemXml": "<incompleet>"}))

    def test_parser(self):
        row = self.row()
        self.assertEqual((row['examenjaar'], row['tijdvak'], row['variant']), (2025, 2, 3))
        self.assertEqual((row['vak'], row['niveau']), ('rekenen', 'VMBO-BB'))
        self.assertIsNone(row['max_score'])
        self.assertIsNone(row['start_url'])
        self.assertEqual(row['openbare_url'], PORTAL)
        self.assertNotIn(FIXTURE['variantId'], str(row))
        self.assertIsNone(self.row({**FIXTURE, 'leerweg': None})['niveau'])
        self.assertIsNone(self.row({**FIXTURE, 'examenvariantnaam': '2019 en 2025'})['examenjaar'])

    def test_fouten_en_deduplicatie(self):
        with self.assertRaises(ValueError):
            normalize({'fout': True}, PORTAL, '2026-12-03')
        with self.assertRaises(ValueError):
            self.row({**FIXTURE, 'variantId': ''})
        with self.assertRaises(ValueError):
            public_path('https://voorbeeld.nl/facet-openbaar-portaal/')
        row = self.row()
        self.assertEqual(deduplicate([[row], [row]]), [row])
        with self.assertRaises(ValueError):
            deduplicate([[row], [{**row, 'titel': 'conflict'}]])

    def test_export(self):
        with tempfile.TemporaryDirectory() as path:
            destination = Path(path)
            row = self.row()
            export_catalog(destination, [row])
            self.assertEqual(read_json(destination / 'examens.json'), [row])
            with (destination / 'examens.csv').open() as stream:
                self.assertEqual(next(csv.DictReader(stream))['max_score'], '')
            self.assertIn('1 unieke catalogusvermeldingen',
                          (destination / 'examens.md').read_text())
            failed = subprocess.run(
                [str(ROOT / 'tools/analyseer-examen'), str(destination / 'ontbreekt.json'), 'x'],
                capture_output=True, text=True,
            )
            self.assertEqual(failed.returncode, 2)
            self.assertIn('Kan het proefbestand niet lezen', failed.stderr)

    def test_schema_en_synthetische_voorbeelden(self):
        schemas = {key: read_json(ROOT / f'schema/{key}.schema.json')
                   for key in ('examen', 'vraag', 'afname')}
        for schema in schemas.values():
            Draft202012Validator.check_schema(schema)
        registry = Registry().with_resources(
            (schema['$id'], Resource.from_contents(schema))
            for schema in schemas.values() if '$id' in schema
        )
        validators = {key: Draft202012Validator(
            schema, registry=registry, format_checker=FormatChecker()
        ) for key, schema in schemas.items()}
        exam = read_json(ROOT / 'voorbeelden/synthetisch-examen.json')
        validators['examen'].validate(exam)
        for q in read_json(ROOT / 'voorbeelden/synthetische-vraagtypen.json'):
            validators['vraag'].validate(q)
        attempt = read_json(ROOT / 'voorbeelden/synthetische-afname.json')
        validators['afname'].validate(attempt)
        with self.assertRaises(ValidationError):
            validators['afname'].validate({**attempt, 'synthetisch': False})
        with self.assertRaises(ValidationError):
            validators['vraag'].validate({**exam['vragen'][1], 'beoordeling': {'status': 'automatisch'}})


if __name__ == '__main__':
    unittest.main()
