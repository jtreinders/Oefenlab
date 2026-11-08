"""Meaningful rejection tests: hashes are recomputed where appropriate."""
import unittest,tempfile,shutil,json,subprocess,hashlib
from pathlib import Path
from PIL import Image
P=Path(__file__).resolve().parent
class ValidatorTest(unittest.TestCase):
 def test_valid_baseline(self):
  r=subprocess.run(['python',str(P/'validate_assets.py')],capture_output=True);self.assertEqual(r.returncode,0,r.stderr.decode())
 def run_case(self,mutate):
  with tempfile.TemporaryDirectory() as tmp:
   p=Path(tmp)/'renders';shutil.copytree(P/'renders',p);m=json.loads((p/'manifest.json').read_text());mutate(p,m);(p/'manifest.json').write_text(json.dumps(m));r=subprocess.run(['python',str(P/'validate_assets.py'),'--input',str(p)],capture_output=True)
   self.assertNotEqual(r.returncode,0,r.stdout)
 def test_wrong_anchor(self):self.run_case(lambda p,m:m.update(anchor=[160,181]))
 def test_camera_drift(self):self.run_case(lambda p,m:m['scene']['views'][1]['camera'].update(orthoScale=4.1))
 def test_hash_tamper(self):self.run_case(lambda p,m:(p/m['assets'][0]['file']).write_bytes(b'broken png'))
 def test_clipped_contour_even_with_new_hashes(self):
  def mutate(p,m):
   e=m['assets'][0];f=p/e['file'];im=Image.open(f).convert('RGBA');im.putpixel((0,0),(0,0,0,255));im.save(f);e.update(bytes=f.stat().st_size,sha256=hashlib.sha256(f.read_bytes()).hexdigest(),rgbaSha256=hashlib.sha256(im.tobytes()).hexdigest())
  self.run_case(mutate)
 def test_duplicated_view_even_with_new_hashes(self):
  def mutate(p,m):
   a=next(e for e in m['assets'] if e['file']=='chair-0-640.webp');b=next(e for e in m['assets'] if e['file']=='chair-1-640.webp');shutil.copyfile(p/a['file'],p/b['file'])
   for k in ('sha256','rgbaSha256','bytes','bboxAlpha30'):b[k]=a[k]
  self.run_case(mutate)
if __name__=='__main__':unittest.main()
