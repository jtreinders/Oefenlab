#!/usr/bin/env python3
"""Alleen-lezen vergelijking van site/ met de SFTP-server."""
import hashlib
import os
import posixpath
import stat
from pathlib import Path

import paramiko

LOCAL = Path("site")
HOST = os.environ["SSH_HOST"]
USER = os.environ["SSH_USER"]
DEST = os.environ["DEPLOY_PATH"].rstrip("/")
KEY = Path.home() / ".ssh" / "id_ed25519"
KNOWN_HOSTS = Path.home() / ".ssh" / "known_hosts"


def digest(stream):
    result = hashlib.sha256()
    while chunk := stream.read(1024 * 1024):
        result.update(chunk)
    return result.digest()


def main():
    if not LOCAL.is_dir() or not DEST.startswith("/") or DEST == "/":
        raise SystemExit("Ongeldige lokale map of doelmap.")
    client = paramiko.SSHClient()
    client.load_host_keys(str(KNOWN_HOSTS))
    client.set_missing_host_key_policy(paramiko.RejectPolicy())
    client.connect(
        hostname=HOST, username=USER,
        pkey=paramiko.Ed25519Key.from_private_key_file(str(KEY)),
        look_for_keys=False, allow_agent=False, timeout=20,
    )
    missing, changed, same = [], [], 0
    try:
        sftp = client.open_sftp()
        try:
            if not stat.S_ISDIR(sftp.stat(DEST).st_mode):
                raise SystemExit("Publicatiemap is geen map.")
            for local in sorted(LOCAL.rglob("*")):
                if local.is_symlink():
                    raise SystemExit(f"Symbolische link niet toegestaan: {local}")
                if not local.is_file():
                    continue
                relative = local.relative_to(LOCAL).as_posix()
                remote = posixpath.join(DEST, relative)
                try:
                    attributes = sftp.lstat(remote)
                except FileNotFoundError:
                    missing.append(relative)
                    continue
                if not stat.S_ISREG(attributes.st_mode):
                    raise SystemExit(f"Geen gewoon bestand op server: {relative}")
                if local.stat().st_size != attributes.st_size:
                    changed.append(relative)
                    continue
                with local.open("rb") as local_file, sftp.open(remote, "rb") as remote_file:
                    if digest(local_file) == digest(remote_file):
                        same += 1
                    else:
                        changed.append(relative)
        finally:
            sftp.close()
    finally:
        client.close()
    for path in missing:
        print(f"NIEUW       {path}")
    for path in changed:
        print(f"GEWIJZIGD   {path}")
    print(f"Identiek: {same}; nieuw: {len(missing)}; gewijzigd: {len(changed)}")
    print("DRY-RUN: er is niets geüpload, gewijzigd of verwijderd.")


if __name__ == "__main__":
    main()
