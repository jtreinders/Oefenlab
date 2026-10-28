#!/bin/bash
set -eu
export NO_AT_BRIDGE=0
export ACCESSIBILITY_ENABLED=1
export SPEECHD_ADDRESS=unix_socket:/root/.cache/speech-dispatcher/speechd.sock
gsettings set org.gnome.desktop.interface toolkit-accessibility true
orca --replace --no-setup --enable=speech --disable=braille --debug --debug-file=/artifacts/orca-debug.log > /artifacts/orca-stderr.log 2>&1 &
orca_pid=$!
python3 -m http.server 8000 --bind 127.0.0.1 --directory /repo/site > /artifacts/orca-server.log 2>&1 &
server_pid=$!
trap 'kill -KILL "$orca_pid" "$server_pid" 2>/dev/null || true' EXIT
node /artifacts/orca-probe.cjs
