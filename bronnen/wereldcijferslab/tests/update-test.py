import importlib.util
import json
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

spec = importlib.util.spec_from_file_location('bijwerken', Path(__file__).parents[1] / 'bijwerken.py')
update = importlib.util.module_from_spec(spec)
spec.loader.exec_module(update)


class ImportTests(unittest.TestCase):
    def test_validate_rejects_malformed_source(self):
        for rows in [
            {'NLD': [[2020, 12], [2020, 14]]},
            {'NLD': [[2020, float('nan')]]},
            {'NLD': [[2020, 20, 21]]},
            {'NLD': [[2020, -1]]},
            {'GBR': [[2020, 20]]},
        ]:
            with self.subTest(rows=rows):
                with self.assertRaises(ValueError):
                    update.validate_rows(update.CATALOG['sources']['age65'], rows)

    def test_new_points_and_revisions(self):
        old = {'NLD': [[2020, 20], [2021, 21]]}
        update.check_changes('population', old, {'NLD': [[2020, 20], [2021, 21], [2022, 22]]})
        for rows in [[[2020, 20]], [[2020, 20], [2021, 90]], [[2020, 20], [2021, 21], [2022, 55]]]:
            with self.subTest(rows=rows):
                with self.assertRaises(ValueError):
                    update.check_changes('population', old, {'NLD': rows})

    def test_failed_import_preserves_snapshot(self):
        with tempfile.TemporaryDirectory() as directory:
            target = Path(directory) / 'snapshot.json'
            target.write_text('{"schema": 1}\n')
            with (patch.object(update, 'TARGET', target), patch('sys.argv', ['bijwerken.py']),
                  patch.object(update, 'build_snapshot', side_effect=ValueError('Bron ontbreekt'))):
                with self.assertRaises(ValueError):
                    update.main()
            self.assertEqual(target.read_text(), '{"schema": 1}\n')

    def test_failed_write_preserves_snapshot_and_cleans_temp_file(self):
        with tempfile.TemporaryDirectory() as directory:
            target = Path(directory) / 'snapshot.json'
            target.write_text('{}')
            with patch.object(update.os, 'replace', side_effect=OSError('Schijf niet beschikbaar')):
                with self.assertRaises(OSError):
                    update.write_snapshot(target, {'valid': True})
            self.assertEqual(target.read_text(), '{}')
            self.assertEqual(list(Path(directory).iterdir()), [target])
            update.write_snapshot(target, {'valid': True})
            self.assertEqual(json.loads(target.read_text()), {'valid': True})

    def test_current_snapshot_matches_validator(self):
        snapshot = json.loads(update.TARGET.read_text())
        for key, series in snapshot['series'].items():
            source = update.CATALOG['sources'][key]
            if 'observations' in series:
                self.assertEqual(update.validate_rows(source, series['observations']), series['observations'])


if __name__ == '__main__':
    unittest.main()
