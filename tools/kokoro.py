# Sintetiza una lista de textos con Kokoro: python kokoro.py <lista.json> <carpeta>
# La lista es [{key, text, voice}] con voice 'f' o 'm'; cada audio queda en <carpeta>/<key>.mp3.
# El modelo se busca en $KOKORO_DIR (por defecto ~/.cache/kokoro): kokoro-v1.0.onnx y voices-v1.0.bin.
import json, os, subprocess, sys, tempfile
import soundfile as sf
from kokoro_onnx import Kokoro

VOICES = {'f': 'af_sarah', 'm': 'am_liam'}   # elegidas por el dueño el 2026-12-04
SPEED = 0.95

model_dir = os.environ.get('KOKORO_DIR', os.path.expanduser('~/.cache/kokoro'))
k = Kokoro(f'{model_dir}/kokoro-v1.0.onnx', f'{model_dir}/voices-v1.0.bin')
items, out = json.load(open(sys.argv[1])), sys.argv[2]
for n, it in enumerate(items, 1):
    try:
        samples, rate = k.create(it['text'], voice=VOICES[it['voice']], speed=SPEED, lang='en-us')
    except Exception as e:
        print(f'✗ {it["text"]}: {e}', file=sys.stderr)
        continue
    with tempfile.NamedTemporaryFile(suffix='.wav') as wav:
        sf.write(wav.name, samples, rate)
        tmp = f'{out}/{it["key"]}.tmp.mp3'
        subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', wav.name, '-ac', '1', '-ar', '24000',
                        '-codec:a', 'libmp3lame', '-b:a', '40k', tmp], check=True)
        os.replace(tmp, f'{out}/{it["key"]}.mp3')   # un corte a medias no deja un mp3 roto
    if n % 100 == 0:
        print(f'  {n}…', flush=True)
