import csv
import tempfile
import unittest
from pathlib import Path
from selecteer import decisions


class DecisionsTest(unittest.TestCase):
    def test_csv_governs_approval_topics_duplicates_and_copyright(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            fields = ['id', 'zin', 'beoordeling', 'geschikt_voor']
            def write(name, rows):
                with (root / name).open('w', encoding='utf-8-sig', newline='') as f:
                    w = csv.writer(f, delimiter=';')
                    w.writerow(fields)
                    w.writerows(rows)
            write('1-zinnen-uit-bron.csv', [('bron', 'Verboden tekst.', 'goed', 'pv')])
            write('2-zinnen-open-aanbevolen.csv', [
                ('ok', 'Een zin; met puntkomma.', 'goed', 'pv, zn'),
                ('blank', 'Niet beoordeeld.', '', 'pv'),
                ('bad', 'Afgewezen.', 'afwijzen', 'pv'),
                ('bron', 'Andere tekst.', 'goed', 'pv'),
                ('copy', 'Verboden tekst.', 'goed', 'pv'),
                ('conflict', 'Dubbel.', 'goed', 'pv'),
            ])
            write('5-meewerkend-voorwerp-alle-bronnen.csv', [
                ('ok', 'Een zin; met puntkomma.', 'goed', 'zn'),
                ('conflict', 'Dubbel.', 'aanpassen', 'pv'),
            ])
            self.assertEqual(decisions(root), {'ok': ('Een zin; met puntkomma.', {'zn'})})


if __name__ == '__main__':
    unittest.main()
