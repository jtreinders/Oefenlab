"""Gerichte foutinjecties voor de documentatiedata; geen productie- of leerlingdata."""
from pathlib import Path
import json
import shutil
import tempfile
import unittest

from controleer_ontwerp import HERE, check


class OntwerpControleTests(unittest.TestCase):
    def reject(self, filename, mutate, expected, hashes=False):
        with tempfile.TemporaryDirectory() as directory:
            folder = Path(directory)
            for source in HERE.iterdir():
                if source.is_file():
                    shutil.copyfile(source, folder / source.name)
            path = folder / filename
            data = json.loads(path.read_text(encoding="utf-8-sig"))
            mutate(data)
            path.write_text(json.dumps(data), encoding="utf-8")
            with self.assertRaisesRegex(ValueError, expected):
                check(folder, check_hashes=hashes)

    def test_duplicate_identity(self):
        self.reject("vaardigheden.json", lambda d: d["skills"].append(d["skills"][0].copy()), "Dubbele ID")

    def test_unknown_prerequisite(self):
        self.reject("vaardigheden.json", lambda d: d["skills"][0]["prerequisites"].append(dict(skillId="rk.g.999", kind="necessary", condition="test", status="provisional")), "Ongeldige voorvaardigheid")

    def test_necessary_cycle(self):
        self.reject("vaardigheden.json", lambda d: d["skills"][0]["prerequisites"].append(dict(skillId="rk.g.002", kind="necessary", condition="test", status="provisional")), "Cyclus")

    def test_unknown_source(self):
        self.reject("vaardigheden.json", lambda d: d["skills"][0]["sourceLinks"][0].update(anchorId="ONTBREEKT"), "ontbrekende bron")

    def test_unknown_edge_kind(self):
        self.reject("vaardigheden.json", lambda d: d["skills"][1]["prerequisites"][0].update(kind="vanzelf"), "Ongetypeerde edge")

    def test_accidental_activation(self):
        self.reject("vaardigheden.json", lambda d: d["skills"][0].update(runtimeStatus="active"), "Onbedoelde activatie")

    def test_accidental_evidence_transfer(self):
        self.reject("bestaande-koppelingen.json", lambda d: d["bindings"][0].update(evidenceTransferPolicy="copy"), "Onbedoelde migratie")

    def test_invalid_year(self):
        self.reject("plaatsingsprofielen.json", lambda d: d["profiles"]["basis"]["introduce"].append("po9"), "Onjuiste jaarcodes")

    def test_wrong_total(self):
        self.reject("manifest.json", lambda d: d["newCounts"].update(skills=1), "Onjuiste vaardigheidstelling")

    def test_dangling_family_target(self):
        self.reject("generatorfamilies.json", lambda d: d["families"][0]["skillIds"].append("rk.g.999"), "Onbekende familiedoelvaardigheid")

    def test_csv_is_stale(self):
        self.reject("vaardigheden.json", lambda d: d["skills"][0].update(description="Ander inhoudelijk doel"), "CSV-inhoud wijkt af")

    def test_manifest_is_stale(self):
        self.reject("bronnen.json", lambda d: d["sources"][0].update(note="Andere bronafspraak"), "Inhoud veranderd zonder bijgewerkt manifest", hashes=True)


if __name__ == "__main__":
    unittest.main()
