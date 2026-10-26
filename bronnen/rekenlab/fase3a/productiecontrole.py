"""Read-only vergelijking van uitvoerbare bestanden met de publieke hosting."""
import concurrent.futures
import argparse
import hashlib
import json
import pathlib
import sys
import subprocess
import urllib.request
from datetime import datetime, timezone

root = pathlib.Path(__file__).resolve().parents[3]
parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('--output', type=pathlib.Path,
                    default=root / 'overdracht/rekenlab-fase3a-40/productiecontrole.json')
args = parser.parse_args()
site = root / 'site'
base = 'https://jtreinders.nl/'
files = sorted(p for app in ['rekenlab', 'rekenhuis']
               for p in (site / 'wiskunde' / app).rglob('*')
               if p.suffix in ['.html', '.css', '.js'])


def compare(path):
    relative = path.relative_to(site).as_posix()
    local = hashlib.sha256(path.read_bytes()).hexdigest()
    row = {'path': relative, 'localSha256': local}
    try:
        request = urllib.request.Request(base + relative, headers={'Cache-Control': 'no-cache'})
        with urllib.request.urlopen(request, timeout=30) as response:
            remote = hashlib.sha256(response.read()).hexdigest()
            row.update(status=response.status, contentType=response.headers.get('Content-Type'),
                       lastModified=response.headers.get('Last-Modified'), remoteSha256=remote,
                       equal=local == remote)
    except Exception as error:
        row.update(equal=False, error=str(error))
    return row


with concurrent.futures.ThreadPoolExecutor(max_workers=6) as pool:
    rows = list(pool.map(compare, files))
result = {'checkedAt': datetime.now(timezone.utc).isoformat(), 'base': base,
          'checkoutRevision': subprocess.check_output(['git', 'rev-parse', 'HEAD'], cwd=root, text=True).strip(),
          'scope': 'HTML/CSS/JS in beide appmappen, inclusief browserdistributies; geen assets, gedeelde bestanden of onuitgevoerde mjs-bronnen',
          'files': rows, 'equal': all(row['equal'] for row in rows)}
target = args.output
target.parent.mkdir(parents=True, exist_ok=True)
target.write_text(json.dumps(result, indent=2) + '\n')
print(f"{sum(r['equal'] for r in rows)}/{len(rows)} gelijk; {target}")
sys.exit(0 if result['equal'] else 1)
