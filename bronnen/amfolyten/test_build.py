from pathlib import Path
import subprocess
root=Path(__file__).resolve().parents[2]
subprocess.run(["python3",str(root/"bronnen/amfolyten/controleer.py")],cwd=root,check=True)
