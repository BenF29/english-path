# Sintetiza una lista de textos con Kokoro: python kokoro.py <lista.json> <carpeta>
# La lista es [{key, text, voice}] con voice 'f' o 'm'; cada audio queda en <carpeta>/<key>.mp3.
# El modelo se busca en $KOKORO_DIR (por defecto ~/.cache/kokoro): kokoro-v1.0.onnx y voices-v1.0.bin.
# Requiere kokoro-onnx, soundfile, misaki[en] y el modelo en_core_web_sm de spaCy.
import json, os, re, subprocess, sys, tempfile
import numpy as np
import soundfile as sf
from kokoro_onnx import Kokoro
from misaki import en, espeak

VOICES = {'f': 'af_heart', 'm': 'am_fenrir'}   # elegidas por el dueño el 2026-12-04, comparándolas al oído
SPEED = 0.95

model_dir = os.environ.get('KOKORO_DIR', os.path.expanduser('~/.cache/kokoro'))
k = Kokoro(f'{model_dir}/kokoro-v1.0.onnx', f'{model_dir}/voices-v1.0.bin')
# misaki es el conversor con que se entrenaron las voces; con el de espeak (el de kokoro-onnx) el acento sale raro
g2p = en.G2P(trf=False, british=False, fallback=espeak.EspeakFallback(british=False))


def times(text):
    """7:30 → 7 30, 7:00 → 7 o'clock, 7:05 → 7 oh 5: misaki no lee los dos puntos."""
    return re.sub(r'\b(\d{1,2}):(\d\d)\b',
                  lambda m: m[1] + (" o'clock" if m[2] == '00' else ' oh ' + m[2][1] if m[2][0] == '0' else ' ' + m[2]), text)


BREATHY = set('szʃʒfθðʧʤptkbdgT')   # finales que suenan con soplo o explosión: ahí no se recorta nada


def trim_hiss(s, rate, phonemes):
    """Corta el siseo que el modelo a veces agrega al final ("woman" → "womans") y suaviza el corte."""
    if phonemes.rstrip('.!?,… ')[-1:] in BREATHY:
        return s
    a = np.abs(s)
    end = np.where(a > 0.02 * a.max())[0][-1] + 1
    hop, cut = int(0.01 * rate), end
    while cut - hop > end - int(0.25 * rate):   # como mucho 250 ms
        spec = np.abs(np.fft.rfft(s[cut - hop:cut])) ** 2
        freqs = np.fft.rfftfreq(hop, 1 / rate)
        if spec[freqs > 4000].sum() / max(spec.sum(), 1e-12) < 0.5:
            break
        cut -= hop
    s = s[:cut].copy()
    n = min(int(0.02 * rate), len(s))
    s[-n:] *= np.linspace(1, 0, n)
    return s


items, out = json.load(open(sys.argv[1])), sys.argv[2]
for n, it in enumerate(items, 1):
    try:
        ps = g2p(times(it['text']))[0]
        if '❓' in ps:
            print(f'? sin pronunciación conocida: {it["text"]} → {ps}', file=sys.stderr)
        samples, rate = k.create(ps, voice=VOICES[it['voice']], speed=SPEED, is_phonemes=True)
        samples = trim_hiss(samples, rate, ps)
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
