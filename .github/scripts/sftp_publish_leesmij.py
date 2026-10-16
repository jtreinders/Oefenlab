#!/usr/bin/env python3
"""Publiceer uitsluitend site/LEESMIJ.txt via SFTP, met lokale back-up."""
import hashlib
import os
import posixpath
import stat
from pathlib import Path
import paramiko

SOURCE = Path("site/LEESMIJ.txt")
BACKUP = Path("deploy-backup/LEESMIJ.txt")
HOST = os.environ["SSH_HOST"]
USER = os.environ["SSH_USER"]
DEST = os.environ["DEPLOY_PATH"].rstrip("/")
TARGET = posixpath.join(DEST, "LEESMIJ.txt")

def sha256(data):
    return hashlib.sha256(data).hexdigest()

def main():
    if os.environ.get("DEPLOY_CONFIRM") != "PUBLICEREN":
        raise SystemExit("Publicatie niet bevestigd.")
    if DEST != "/httpdocs":
        raise SystemExit("Onverwachte doelmap; publicatie geblokkeerd.")
    payload = SOURCE.read_bytes()
    client = paramiko.SSHClient()
    client.load_host_keys(str(Path.home() / ".ssh/known_hosts"))
    client.set_missing_host_key_policy(paramiko.RejectPolicy())
    client.connect(
        hostname=HOST, username=USER,
        pkey=paramiko.Ed25519Key.from_private_key_file(
            str(Path.home() / ".ssh/id_ed25519")
        ),
        look_for_keys=False, allow_agent=False, timeout=20,
    )
    try:
        sftp = client.open_sftp()
        try:
            attrs = sftp.lstat(TARGET)
            if not stat.S_ISREG(attrs.st_mode):
                raise SystemExit("Doel is geen gewoon bestand.")
            with sftp.open(TARGET, "rb") as f:
                original = f.read()
            BACKUP.parent.mkdir(parents=True, exist_ok=True)
            BACKUP.write_bytes(original)
            print(f"Back-up opgeslagen: {BACKUP}")
            if sha256(original) == sha256(payload):
                print("Identieke inhoud: geen upload nodig.")
                return
            # Upload uitsluitend na het veiligstellen van het bestaande bestand.
            try:
                with sftp.open(TARGET, "wb") as f:
                    f.write(payload)
                with sftp.open(TARGET, "rb") as f:
                    verified = f.read()
                if sha256(verified) != sha256(payload):
                    raise IOError("SHA256-controle na upload mislukt.")
            except Exception:
                print("Upload mislukt: probeer oorspronkelijke inhoud te herstellen.")
                with sftp.open(TARGET, "wb") as f:
                    f.write(original)
                raise
            print("LEESMIJ.txt gepubliceerd en met SHA256 geverifieerd.")
            print("Geen andere websitebestanden gewijzigd of verwijderd.")
        finally:
            sftp.close()
    finally:
        client.close()

if __name__ == "__main__":
    main()
