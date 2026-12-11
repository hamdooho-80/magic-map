"""Makes the AI voice clips in voice/ and the text-to-clip list in voice/ai.js.

Uses the open-source Kokoro voice model (kokoro-onnx). The model files
(about 350 MB) are downloaded into tools/voice/models/ on the first run and
are not kept in git.

Needs: Python 3.10+, Node.js, ffmpeg.
    pip install -r tools/voice/requirements.txt
    python tools/voice/build.py

Run it again after adding words or lines to the app.
Words and questions use the "heart" voice, praise uses the "bella" voice.
Each line is made at a clean speed (0.92) and then slowed with ffmpeg
atempo (0.69), which keeps the voice clear at a slow pace.
"""
import json
import re
import subprocess
import sys
import tempfile
import urllib.request
from pathlib import Path

import numpy as np
import soundfile as sf
from kokoro_onnx import Kokoro

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent.parent
OUT = ROOT / "voice"
MODELS = HERE / "models"
REL = "https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/"
MODEL_FILES = ["kokoro-v1.0.onnx", "voices-v1.0.bin"]

VOICES = [("heart", "af_heart", "h"), ("bella", "af_bella", "b")]
SPEED = 0.92   # model speed: clean audio
TEMPO = 0.69   # then slow down without changing pitch
BITRATE = "96k"


def get_models():
    MODELS.mkdir(exist_ok=True)
    for name in MODEL_FILES:
        f = MODELS / name
        if not f.exists():
            print("downloading", name)
            urllib.request.urlretrieve(REL + name, f)
    return Kokoro(str(MODELS / MODEL_FILES[0]), str(MODELS / MODEL_FILES[1]))


def main():
    lines = json.loads(subprocess.run(["node", str(HERE / "collect.js")],
                                      capture_output=True, text=True, check=True).stdout)
    k = get_models()
    OUT.mkdir(exist_ok=True)
    for old in OUT.glob("*.mp3"):
        old.unlink()
    clip_map = {}
    with tempfile.TemporaryDirectory() as tmp:
        wav = Path(tmp) / "line.wav"
        for key, voice, prefix in VOICES:
            for i, text in enumerate(lines[key], 1):
                audio, sr = k.create(text, voice=voice, speed=SPEED, lang="en-us")
                audio = np.concatenate([np.zeros(int(sr * 0.05), dtype=audio.dtype), audio])
                sf.write(wav, audio, sr)
                name = f"{prefix}{i:03d}"
                subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", str(wav),
                                "-af", f"atempo={TEMPO}", "-ac", "1", "-b:a", BITRATE,
                                str(OUT / f"{name}.mp3")], check=True)
                clip_map[text] = name
                print(name, text)
    write_ai_js(clip_map)
    update_sw(sorted(p.name for p in OUT.glob("*.mp3")))
    print(f"done: {len(clip_map)} clips. Bump CACHE in sw.js before publishing.")


def write_ai_js(clip_map):
    src = (OUT / "ai.js").read_text(encoding="utf-8")
    new = re.sub(r"const M=\{.*?\};", lambda _: "const M=" + json.dumps(clip_map, ensure_ascii=False) + ";",
                 src, count=1, flags=re.S)
    (OUT / "ai.js").write_text(new, encoding="utf-8")


def update_sw(files):
    sw = ROOT / "sw.js"
    src = sw.read_text(encoding="utf-8")
    listed = ", ".join(f"'./voice/{f}'" for f in files)
    new = re.sub(r"'\./voice/ai\.js',[^\]]*\]", lambda _: "'./voice/ai.js',\n  " + listed + "]", src, count=1)
    if new == src and listed not in src:
        sys.exit("could not update the clip list in sw.js")
    sw.write_text(new, encoding="utf-8")


if __name__ == "__main__":
    main()
