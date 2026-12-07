"""
Genera los MP3 del Listening con voces neuronales de Piper.

Uso (lo ejecuta GitHub Actions antes de compilar):
    pip install piper-tts
    npx tsx scripts/audio-manifest.ts > audio-jobs.json
    python3 scripts/generate-audio.py audio-jobs.json

- Las voces se descargan de huggingface.co/rhasspy/piper-voices a .audio-cache/voices.
- Cada frase se guarda en .audio-cache/clips/<clave>.mp3; si ya existe, no se vuelve a generar.
- Copia los MP3 a public/audio/ y escribe public/audio/manifest.json con las claves disponibles.
"""
import json
import os
import shutil
import subprocess
import sys
import tempfile
import urllib.request
import wave
from concurrent.futures import ProcessPoolExecutor, as_completed

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CACHE = os.path.join(ROOT, ".audio-cache")
VOICES = os.path.join(CACHE, "voices")
CLIPS = os.path.join(CACHE, "clips")
OUT = os.path.join(ROOT, "public", "audio")
HF = "https://huggingface.co/rhasspy/piper-voices/resolve/main"
FALLBACK = "en_US-lessac-medium"


def voice_path(voice: str) -> str | None:
    """Descarga la voz (modelo .onnx + .onnx.json) si hace falta. Devuelve la ruta del modelo o None."""
    locale, rest = voice.split("-", 1)
    name, quality = rest.rsplit("-", 1)
    model = os.path.join(VOICES, f"{voice}.onnx")
    if os.path.exists(model) and os.path.exists(model + ".json"):
        return model
    os.makedirs(VOICES, exist_ok=True)
    base = f"{HF}/{locale.split('_')[0]}/{locale}/{name}/{quality}/{voice}"
    try:
        for ext in (".onnx", ".onnx.json"):
            urllib.request.urlretrieve(base + ext, os.path.join(VOICES, voice + ext))
        return model
    except Exception as e:  # noqa: BLE001
        print(f"  ! no se pudo descargar {voice}: {e}", flush=True)
        return None


def synth_voice(voice: str, model: str, jobs: list[dict]) -> list[str]:
    """Genera todas las frases de una voz (la voz se carga una sola vez)."""
    import warnings

    warnings.filterwarnings("ignore", category=DeprecationWarning)
    from piper import PiperVoice  # importado aquí para que cada proceso cargue su propia copia

    pv = PiperVoice.load(model)
    done = []
    with tempfile.TemporaryDirectory() as tmp:
        for i, job in enumerate(jobs):
            dest = os.path.join(CLIPS, f"{job['key']}.mp3")
            wav = os.path.join(tmp, "line.wav")
            try:
                with wave.open(wav, "wb") as wf:
                    if hasattr(pv, "synthesize_wav"):  # piper-tts >= 1.3
                        pv.synthesize_wav(job["text"], wf)
                    else:  # piper-tts 1.2
                        pv.synthesize(job["text"], wf)
                subprocess.run(
                    ["ffmpeg", "-loglevel", "error", "-y", "-i", wav, "-ac", "1", "-ar", "22050", "-b:a", "40k", dest],
                    check=True,
                )
                done.append(job["key"])
            except Exception as e:  # noqa: BLE001
                print(f"  ! {voice}: falló «{job['text'][:40]}…»: {e}", flush=True)
            if (i + 1) % 100 == 0:
                print(f"  {voice}: {i + 1}/{len(jobs)}", flush=True)
    return done


def main() -> None:
    jobs = json.load(open(sys.argv[1] if len(sys.argv) > 1 else "audio-jobs.json"))
    os.makedirs(CLIPS, exist_ok=True)
    pending = [j for j in jobs if not os.path.exists(os.path.join(CLIPS, f"{j['key']}.mp3"))]
    print(f"{len(jobs)} frases; {len(jobs) - len(pending)} ya estaban en caché; faltan {len(pending)}", flush=True)

    by_voice: dict[str, list[dict]] = {}
    for j in pending:
        by_voice.setdefault(j["voice"], []).append(j)

    # Si una voz no se puede descargar, sus frases se generan con la narradora (la clave no cambia).
    models: dict[str, str] = {}
    fallback_model = voice_path(FALLBACK)
    for voice in list(by_voice):
        model = voice_path(voice) or fallback_model
        if not model:
            print(f"  ! sin modelo para {voice}; se omite", flush=True)
            by_voice.pop(voice)
            continue
        models[voice] = model

    workers = max(1, min(len(by_voice), os.cpu_count() or 2))
    with ProcessPoolExecutor(max_workers=workers) as pool:
        futures = [pool.submit(synth_voice, v, models[v], js) for v, js in by_voice.items()]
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


if __name__ == "__main__":
    main()
