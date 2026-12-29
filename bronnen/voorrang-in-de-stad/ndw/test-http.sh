#!/bin/sh
# Local read-only endpoint HTTP test, no external traffic or FPM refresh.
set -eu
phpbin="${PHP_BINARY:-php}"
tmp="$(mktemp -d)"
pid=""
trap 'if [ -n "$pid" ]; then kill "$pid" 2>/dev/null || true; fi; rm -rf "$tmp"' EXIT INT TERM
mkdir -p "$tmp/httpdocs" "$tmp/private/ndw"
chmod 700 "$tmp/private/ndw"
cp ndw_lib.php drukte.php "$tmp/httpdocs/"
cp mapping.json "$tmp/private/ndw/mapping.json"
touch "$tmp/httpdocs/ndw-ondemand.enabled"
export OEFENLAB_NDW_CACHE_DIR="$tmp/private/ndw"
"$phpbin" "$tmp/httpdocs/drukte.php" >/dev/null # no valid DOCUMENT_ROOT -> null
"$phpbin" -r 'require "ndw_lib.php"; $n=time();$r=ndw_unavailable($n);$r["publicatieTijd"]=ndw_iso($n-60);$r["vervaltOp"]=ndw_iso($n+60);$r["gebieden"]=["Groningen"=>["wegen"=>["hoofdweg"=>["drukte"=>"normaal"]]]];ndw_atomic($argv[1],$r);' "$tmp/private/ndw/drukte-cache.json"
# Choose an unused local port via Python; PHP built-in server is CLI, so cannot
# run FPM post-response refresh and should never download any NDW data.
port=$(python -c 'import socket;s=socket.socket();s.bind(("127.0.0.1",0));print(s.getsockname()[1]);s.close()')
"$phpbin" -S "127.0.0.1:$port" -t "$tmp/httpdocs" >"$tmp/server-log" 2>&1 &
pid=$!
url="http://127.0.0.1:$port/drukte.php"
for i in 1 2 3 4 5; do
  if curl -fsS --noproxy '*' "$url?url=http://invalid.local/" -o "$tmp/response.json"; then break; fi
  sleep 1
done
python - "$tmp/response.json" <<'PY'
import json,sys
d=json.load(open(sys.argv[1]));assert d['gebieden']['Groningen']['wegen']['hoofdweg']['drukte']=='normaal'
PY
curl --noproxy '*' -fsSI "$url" | grep -iq 'content-type: application/json'
[ "$(curl --noproxy '*' -s -o /dev/null -w '%{http_code}' -X POST "$url")" = 405 ]
rm "$tmp/private/ndw/drukte-cache.json"
curl --noproxy '*' -fsS "$url" -o "$tmp/fallback.json"
python - "$tmp/fallback.json" <<'PY'
import json,sys
d=json.load(open(sys.argv[1]));assert d['status']=='geen-actuele-data' and d['gebieden']=={}
PY
[ ! -e "$tmp/private/ndw/refresh.lock" ]
echo "5 HTTP-tests groen (GET, HEAD, POST-afwijzing, fallback, geen on-demand in CLI)"
