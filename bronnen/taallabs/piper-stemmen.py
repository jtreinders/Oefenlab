#!/usr/bin/env python3
"""Maakt Nederlandse voorbeeldaudio met een Piper-stem (open source, offline).

Gebruik (via bouw-audio.mjs): piper-stemmen.py <model.onnx> <lijst.json>
lijst.json = [[tekst, uitvoer.mp3], ...]. Elke tekst wordt een los mp3-bestand (mono, 32 kbit/s).
Vereist: pip install piper-tts, en FFmpeg.
Stemmodellen (.onnx en .onnx.json) van https://huggingface.co/rhasspy/piper-voices (nl/nl_NL/pim, nl/nl_NL/ronnie,
nl/nl_BE/nathalie, kwaliteit medium; datasets CC0). Zet de map in OEFENLAB_PIPER_STEMMEN en draai:
  OEFENLAB_PIPER_STEMMEN=<map> node bronnen/taallabs/bouw-audio.mjs --alleen-stemmen
"""
import json, os, subprocess, sys, tempfile, wave
from piper import PiperVoice

model, lijst = sys.argv[1], json.load(open(sys.argv[2], encoding='utf-8'))
stem = PiperVoice.load(model)
with tempfile.TemporaryDirectory() as tmp:
    wav = os.path.join(tmp, 'spraak.wav')
    for tekst, uit in lijst:
        # Een los woord zonder leesteken spreekt Piper te gehaast uit; een punt geeft een natuurlijk einde.
        if tekst[-1:] not in '.?!':
            tekst += '.'
        with wave.open(wav, 'wb') as w:
            stem.synthesize_wav(tekst, w)
        subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', wav, '-ac', '1', '-b:a', '32k', uit], check=True)
print(f'{len(lijst)} bestanden met {os.path.basename(model)}')
