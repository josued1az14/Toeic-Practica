"""
Genera los MP3 del Listening con voces naturales de Kokoro (kokoro-onnx).

Uso (lo ejecuta GitHub Actions antes de compilar):
    pip install kokoro-onnx soundfile
    npx tsx scripts/audio-manifest.ts > audio-jobs.json
    python3 scripts/generate-audio.py audio-jobs.json

- El modelo se descarga una vez a .audio-cache/kokoro (queda en la caché de Actions).
- Cada frase se guarda en .audio-cache/clips/<clave>.mp3; si ya existe, no se vuelve a generar.
- Copia los MP3 a public/audio/ y escribe public/audio/manifest.json con las claves disponibles.
"""
import json
import os
import re
import shutil
import subprocess
import sys
import tempfile
import time
import urllib.request
from concurrent.futures import ProcessPoolExecutor, as_completed

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CACHE = os.path.join(ROOT, ".audio-cache")
MODEL_DIR = os.path.join(CACHE, "kokoro")
CLIPS = os.path.join(CACHE, "clips")
OUT = os.path.join(ROOT, "public", "audio")
RELEASE = "https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.1"
MODEL = os.path.join(MODEL_DIR, "kokoro-v1.0.onnx")
VOICES = os.path.join(MODEL_DIR, "voices-v1.0.bin")


def download_model() -> None:
    os.makedirs(MODEL_DIR, exist_ok=True)
    for path in (MODEL, VOICES):
        if not os.path.exists(path):
            print(f"descargando {os.path.basename(path)}…", flush=True)
            urllib.request.urlretrieve(f"{RELEASE}/{os.path.basename(path)}", path + ".part")
            os.replace(path + ".part", path)


def sentences(text: str) -> list[str]:
    """Kokoro trabaja mejor con frases cortas; las unimos después con una pausa breve."""
    parts = re.split(r"(?<=[.!?])\s+(?=[A-Z\"'(])", text.strip())
    return [p for p in parts if p.strip()]


def synth_chunk(jobs: list[dict], worker: int, deadline: float) -> int:
    import numpy as np
    import soundfile as sf
    from kokoro_onnx import Kokoro

    kokoro = Kokoro(MODEL, VOICES)
    done = 0
    with tempfile.TemporaryDirectory() as tmp:
        wav = os.path.join(tmp, f"line{worker}.wav")
        for i, job in enumerate(jobs):
            if time.time() > deadline:
                print(f"  proceso {worker}: se acabó el tiempo de esta publicación ({i}/{len(jobs)})", flush=True)
                break
            voice = job["voice"]
            lang = "en-gb" if voice.startswith("b") else "en-us"
            try:
                pieces, rate = [], 24000
                for s in sentences(job["text"]):
                    samples, rate = kokoro.create(s, voice=voice, speed=1.0, lang=lang)
                    pieces.append(samples)
                    pieces.append(np.zeros(int(rate * 0.18), dtype=samples.dtype))
                sf.write(wav, np.concatenate(pieces[:-1]), rate)
                dest = os.path.join(CLIPS, f"{job['key']}.mp3")
                subprocess.run(
                    ["ffmpeg", "-loglevel", "error", "-y", "-i", wav, "-ac", "1", "-ar", "24000", "-b:a", "48k", dest + ".tmp.mp3"],
                    check=True,
                )
                os.replace(dest + ".tmp.mp3", dest)
                done += 1
            except Exception as e:  # noqa: BLE001
                print(f"  ! {voice}: falló «{job['text'][:40]}…»: {e}", flush=True)
            if (i + 1) % 100 == 0:
                print(f"  proceso {worker}: {i + 1}/{len(jobs)}", flush=True)
    return done


def main() -> None:
    jobs = json.load(open(sys.argv[1] if len(sys.argv) > 1 else "audio-jobs.json"))
    os.makedirs(CLIPS, exist_ok=True)

    # Borra de la caché los MP3 que ya no se usan (por ejemplo, de voces anteriores).
    keep = {f"{j['key']}.mp3" for j in jobs}
    for name in os.listdir(CLIPS):
        if name not in keep:
            os.remove(os.path.join(CLIPS, name))

    pending = [j for j in jobs if not os.path.exists(os.path.join(CLIPS, f"{j['key']}.mp3"))]
    print(f"{len(jobs)} frases; {len(jobs) - len(pending)} ya estaban en caché; faltan {len(pending)}", flush=True)

    # Primero lo más importante (exámenes), y un límite de tiempo para que la publicación nunca se quede sin audio:
    # lo que falte se genera en la siguiente publicación, porque la caché guarda el avance.
    pending.sort(key=lambda j: (j.get("p", 0), j["voice"], j["key"]))
    budget = float(os.environ.get("AUDIO_BUDGET_MINUTES", "55")) * 60
    deadline = time.time() + budget
    if pending:
        download_model()
        workers = max(1, min(4, os.cpu_count() or 2))
        chunks = [pending[w::workers] for w in range(workers)]
        with ProcessPoolExecutor(max_workers=workers) as pool:
            futures = [pool.submit(synth_chunk, c, w, deadline) for w, c in enumerate(chunks) if c]
            for f in as_completed(futures):
                f.result()

    os.makedirs(OUT, exist_ok=True)
    available = []
    for j in jobs:
        src = os.path.join(CLIPS, f"{j['key']}.mp3")
        if os.path.exists(src):
            shutil.copyfile(src, os.path.join(OUT, f"{j['key']}.mp3"))
            available.append(j["key"])
    json.dump(sorted(available), open(os.path.join(OUT, "manifest.json"), "w"))
    size = sum(os.path.getsize(os.path.join(OUT, f"{k}.mp3")) for k in available) / 1e6
    print(f"listo: {len(available)}/{len(jobs)} MP3 en public/audio ({size:.1f} MB)", flush=True)
    exam_keys = {j["key"] for j in jobs if j.get("p", 0) == 0}
    missing_exam = len(exam_keys - set(available))
    if missing_exam:
        print(f"aviso: faltan {missing_exam} audios de examen; se completarán en la próxima publicación", flush=True)
    if len(available) < len(jobs):
        print(f"aviso: faltan {len(jobs) - len(available)} audios (ejercicios o vocabulario); se completarán en la próxima publicación", flush=True)


if __name__ == "__main__":
    main()
