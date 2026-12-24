"""Inside Out soundtrack: narration + soft procedural sound effects + a quiet music bed, all made here with numpy.
No samples, no AI audio, no downloads.

  python3 tools/mix.py [project=.]          → data/mix.wav (48 kHz stereo)

Reads data/cues.json (node tools/capture.mjs cues), data/narration.wav if it exists (voice.py or words.py --audio),
and script.json "music": "kaggle" (recorded tracks, the default when the script has "moods"; "music_style" picks
bansuri / cinematic / piano / santoor / sitar, default cinematic) · "score" (synth version) · "bed" (procedural score) · "none" · "audio/your-track.mp3" (your own royalty-free
track, any format ffmpeg reads). The music ducks under the voice.

Sound rules (STYLE.md): every effect is soft and rounded, nothing above ~5 kHz, no ticks / hats / glitches / beeps.
Cue types: whoosh slide pop plop gulp boing bubbles sizzle sparkle thud slam tock zip alarm  (+ gain, dur)

Sample SFX library (assets/sfx/, CC0 / public domain / own synth, see assets/sfx/LICENSES.md):
  cue  {"t": 12.3, "type": "sfx", "file": "footsteps_leaves", "db": -22, "dur": 2.0, "pan": 0.2}   (from shots.js, via capture.mjs cues)
       file = name in assets/sfx (.ogg/.wav/.mp3/.flac). db = level RELATIVE TO THE VOICE (0 = as loud as the voice, default -24).
       dur trims the clip (or loops it if longer); "loop": true loops it for dur seconds. "off": skip the first seconds of the file.
  script.json "ambience": [{"file": "birds_forest_loop", "from_line": 3, "to_line": 4, "db": -29}, ...] loops a bed under those lines
       (or "from"/"to" in seconds), faded in/out over "fade" s (default 1.4), ducked a little under the voice. Beds sit at -28..-32 dB.
  The mood music may take script.json "music_xfade" (seconds, default 0.35) and "music_boom": false (no synth boom on epic arrival).
"""
import json, os, subprocess, sys
from pathlib import Path
import numpy as np
import re
from scipy import signal
from scipy.io import wavfile

P = Path(sys.argv[1] if len(sys.argv) > 1 else '.')
SR = 48000
rng = np.random.default_rng(11)
cj = json.loads((P / 'data/cues.json').read_text())
script = json.loads((P / 'script.json').read_text())
DUR = float(cj['duration'])
N = int(DUR * SR) + SR // 10


def lp(x, f, o=2): b, a = signal.butter(o, min(f, SR / 2 - 100) / (SR / 2), 'low'); return signal.lfilter(b, a, x)
def hp(x, f, o=2): b, a = signal.butter(o, f / (SR / 2), 'high'); return signal.lfilter(b, a, x)
def bp(x, f0, f1, o=2): b, a = signal.butter(o, [f0 / (SR / 2), f1 / (SR / 2)], 'band'); return signal.lfilter(b, a, x)
def db(x): return 10 ** (x / 20)
def tt(d): return np.arange(int(d * SR)) / SR
def env(n, a=0.005, r=None):
    """attack a seconds then exponential release over the rest"""
    e = np.ones(n); na = max(1, int(a * SR)); e[:na] = np.linspace(0, 1, na)
    rest = n - na; e[na:] = np.exp(-np.linspace(0, r or 5, rest)) if rest > 0 else 1; return e
def sweep(f0, f1, d, shape='exp'):
    t = tt(d); f = f0 * (f1 / f0) ** (t / d) if shape == 'exp' else f0 + (f1 - f0) * t / d
    return np.sin(2 * np.pi * np.cumsum(f) / SR)
def noise(d): return rng.standard_normal(int(d * SR))


# ---------- the effects ----------
def whoosh(d=0.38, **_):
    n = noise(d); lo, hi = lp(n, 500), lp(n, 2200)
    k = np.sin(np.pi * np.linspace(0, 1, len(n))); x = (lo * (1 - k) + hi * k) * k ** 1.5
    return x / (np.abs(x).max() + 1e-9) * 0.5
def slide(d=1.0, **_):
    n = lp(noise(d), 700); e = np.sin(np.pi * np.linspace(0, 1, len(n))) ** 2
    return n / (np.abs(n).max() + 1e-9) * e * 0.35 + sweep(260, 120, d) * e * 0.08
def pop(**_): x = sweep(560, 240, 0.11) * env(int(0.11 * SR), 0.002, 6); return lp(x, 3000) * 0.7
def plop(**_): x = sweep(700, 180, 0.14) * env(int(0.14 * SR), 0.002, 5); return lp(x, 2500) * 0.6
def gulp(**_):
    a = sweep(320, 140, 0.16) * env(int(0.16 * SR), 0.01, 4); b = sweep(240, 90, 0.2) * env(int(0.2 * SR), 0.01, 4)
    x = np.concatenate([a, np.zeros(int(0.04 * SR)), b]); return lp(x, 1800) * 0.8
def boing(**_):
    d = 0.42; t = tt(d); f = 200 * (1 + 0.6 * t / d) * (1 + 0.08 * np.sin(2 * np.pi * 18 * t))
    return lp(np.sin(2 * np.pi * np.cumsum(f) / SR) * env(len(t), 0.004, 4), 2000) * 0.55
def bubbles(d=2.0, **_):
    x = np.zeros(int(d * SR))
    for _ in range(int(d * 7)):
        st = rng.integers(0, max(1, len(x) - int(0.08 * SR))); f = rng.uniform(380, 900); b = sweep(f, f * 1.6, 0.06) * env(int(0.06 * SR), 0.003, 5)
        x[st:st + len(b)] += b * rng.uniform(0.2, 0.5)
    return lp(x, 2500) * 0.5
def sizzle(d=1.0, **_):
    n = bp(noise(d), 1800, 4500); crack = (rng.random(len(n)) < 0.002).astype(float); crack = lp(crack, 300) * 40
    e = np.minimum(1, np.linspace(0, 6, len(n))) * np.linspace(1, 0.2, len(n)); return n * (0.4 + crack) * e * 0.12
def sparkle(d=1.2, **_):
    notes = [784, 880, 1047, 1175, 1319, 1568]; x = np.zeros(int(d * SR) + SR // 2)
    for k, f in enumerate(notes):
        st = int(k * d / len(notes) * SR); n = int(0.4 * SR); t = tt(0.4)
        x[st:st + n] += (np.sin(2 * np.pi * f * t) + 0.3 * np.sin(4 * np.pi * f * t)) * env(n, 0.004, 6) * 0.22
    return lp(x, 4500)
def thud(**_):
    d = 0.35; t = tt(d); x = np.sin(2 * np.pi * (70 + 40 * np.exp(-t * 30)) * t) * env(len(t), 0.002, 7)
    return x * 0.9 + lp(noise(d), 220) * env(len(t), 0.001, 12) * 0.3
def slam(**_):
    d = 0.5; t = tt(d); x = np.sin(2 * np.pi * (60 + 60 * np.exp(-t * 25)) * t) * env(len(t), 0.002, 6)
    return np.tanh(1.6 * (x + lp(noise(d), 1200) * env(len(t), 0.001, 10) * 0.6)) * 0.9
def tock(**_): d = 0.09; t = tt(d); return (np.sin(2 * np.pi * 420 * t) + 0.3 * np.sin(2 * np.pi * 840 * t)) * env(len(t), 0.001, 9) * 0.35
def zip_(**_):
    d = 0.32; n = bp(noise(d), 400, 3000); k = np.linspace(0, 1, len(n))
    return (n / (np.abs(n).max() + 1e-9) * 0.35 + sweep(300, 1100, d) * 0.12) * np.sin(np.pi * k) ** 1.2
def alarm(d=2.0, **_):
    x = np.zeros(int(d * SR)); one = np.sin(2 * np.pi * 150 * tt(0.22)) * env(int(0.22 * SR), 0.02, 5)
    for st in np.arange(0, d - 0.25, 0.5): i = int(st * SR); x[i:i + len(one)] += one
    return lp(x, 900) * 0.55

def inhale(d=1.0, **_):
    n = bp(noise(d), 300, 2600); k = np.linspace(0, 1, len(n)); e = np.sin(np.pi * np.minimum(1, k * 1.15)) ** 1.5 * (0.6 + 0.4 * k)
    return n / (np.abs(n).max() + 1e-9) * e * 0.5
def heartbeat(**_):
    one = lambda d, f: np.sin(2 * np.pi * f * tt(d)) * env(int(d * SR), 0.004, 7)
    x = np.concatenate([one(0.16, 58), np.zeros(int(0.09 * SR)), one(0.2, 52) * 0.75]); return lp(x, 300) * 1.0

FX = dict(inhale=inhale, heartbeat=heartbeat, whoosh=whoosh, slide=slide, pop=pop, plop=plop, gulp=gulp, boing=boing, bubbles=bubbles, sizzle=sizzle,
          sparkle=sparkle, thud=thud, slam=slam, tock=tock, zip=zip_, alarm=alarm)
LEVEL = dict(inhale=-15, heartbeat=-8, whoosh=-17, slide=-19, pop=-14, plop=-15, gulp=-11, boing=-15, bubbles=-21, sizzle=-18, sparkle=-17,
             thud=-11, slam=-9, tock=-18, zip=-14, alarm=-17)


# ---------- the music bed: soft pad + plucked arpeggio, 100 BPM, I–vi–IV–V ----------
def music_bed():
    bpm = 100; beat = 60 / bpm; bar = beat * 4
    chords = [[261.6, 329.6, 392.0], [220.0, 261.6, 329.6], [174.6, 220.0, 261.6], [196.0, 246.9, 293.7]]
    x = np.zeros(N)
    nb = int(np.ceil(DUR / bar)) + 1
    for b in range(nb):
        ch = chords[b % 4]; st = int(b * bar * SR); n = int(bar * SR)
        if st >= N: break
        t = tt(bar); e = np.minimum(1, t / 0.4) * np.minimum(1, (bar - t) / 0.4)
        pad = sum(np.sin(2 * np.pi * f / 2 * t) + 0.25 * np.sin(2 * np.pi * f * t) for f in ch) * e * 0.10
        x[st:st + n] += pad[:max(0, min(n, N - st))]
        for k in range(8):                                                       # eighth-note pluck arpeggio
            f = ch[[0, 1, 2, 1, 2, 0, 1, 2][k]] * (2 if k % 4 == 2 else 1); ps = st + int(k * beat / 2 * SR); pn = int(0.5 * SR)
            if ps + pn >= N: continue
            pt = tt(0.5); pl = (np.sin(2 * np.pi * f * pt) + 0.35 * np.sin(4 * np.pi * f * pt)) * env(pn, 0.003, 7) * 0.12
            x[ps:ps + pn] += pl
    x = lp(x, 3200)
    fade = np.ones(N); fo = int(1.2 * SR); fade[-fo:] = np.linspace(1, 0, fo)
    return x / (np.abs(x).max() + 1e-9) * fade

def music_tension():
    """low drone + slow minor pulse, for mysterious / tense explainers (script.json "music": "tension")"""
    t = np.arange(N) / SR; x = np.zeros(N)
    for f, g in [(55, 0.5), (82.4, 0.3), (110, 0.2), (130.8, 0.12)]: x += np.sin(2 * np.pi * f * t + np.sin(t * 0.3) * 0.5) * g
    x *= 0.55 + 0.45 * np.sin(2 * np.pi * t / 8) ** 2
    beat = 60 / 84; ping = lambda f: (np.sin(2 * np.pi * f * tt(1.2)) + 0.3 * np.sin(4 * np.pi * f * tt(1.2))) * env(int(1.2 * SR), 0.01, 5)
    seq = [220.0, 261.6, 196.0, 174.6]
    for k in range(int(DUR / (beat * 2))):
        i = int(k * beat * 2 * SR); pg = ping(seq[(k // 2) % 4]) * 0.35
        if i + len(pg) < N: x[i:i + len(pg)] += pg
    x = lp(x, 2200); fade = np.ones(N); fo = int(1.5 * SR); fade[-fo:] = np.linspace(1, 0, fo); fi = int(0.8 * SR); fade[:fi] *= np.linspace(0, 1, fi)
    return x / (np.abs(x).max() + 1e-9) * fade


def music_raga():
    """Indian-flavoured score made here (no samples, no licence issues): tanpura drone, bansuri-like flute phrase
    in a pentatonic raga (Sa Re Ga Pa Dha), soft tabla-style pulse. script.json "music": "raga" """
    t = np.arange(N) / SR; x = np.zeros(N); sa = 146.83
    # tanpura: Pa Sa' Sa' Sa, each pluck a bright decaying tone with harmonics
    cyc = [sa * 1.5 / 2 * 2, sa * 2, sa * 2, sa]; step = 0.62
    for k in range(int(DUR / step) + 1):
        i = int(k * step * SR); f = cyc[k % 4]; d = 2.4; tt_ = tt(d)
        tone = sum(np.sin(2 * np.pi * f * h * tt_ + h) / h ** 1.1 for h in range(1, 9)) * np.exp(-tt_ * 1.3) * np.minimum(1, tt_ / 0.01)
        n = min(len(tone), N - i)
        if n > 0: x[i:i + n] += tone[:n] * 0.16
    # flute: slow phrase with vibrato and glides
    scale = [1, 9/8, 5/4, 3/2, 5/3, 2]
    phrase = [(3, 1.2), (4, 0.6), (5, 1.6), (4, 0.6), (3, 0.6), (2, 1.8), (1, 0.6), (2, 0.6), (3, 2.4), (0, 1.2), (1, 0.6), (2, 1.2), (4, 1.2), (3, 2.6)]
    cur = 1.2; f_prev = None
    while cur < DUR - 1:
        for deg, d in phrase:
            if cur >= DUR - 1: break
            f = sa * 2 * scale[deg]; n = int(d * SR); i = int(cur * SR); n = min(n, N - i); tt_ = np.arange(n) / SR
            ff = f * (1 + 0.006 * np.sin(2 * np.pi * 5.2 * tt_) * np.minimum(1, tt_ / 0.4))
            if f_prev: ff = ff * (1 + (f_prev / f - 1) * np.exp(-tt_ / 0.05))
            ph = 2 * np.pi * np.cumsum(ff) / SR
            e = np.minimum(1, tt_ / 0.08) * np.minimum(1, (d - tt_) / 0.12)
            x[i:i + n] += (np.sin(ph) + 0.18 * np.sin(2 * ph)) * e * 0.22 + noise(n / SR)[:n] * e * 0.01
            cur += d; f_prev = f
        cur += 1.0
    # tabla-style pulse: dha (low bend) and na (ring), 96 bpm
    beat = 60 / 96
    def dha():
        tt_ = tt(0.5); return np.sin(2 * np.pi * np.cumsum(70 + 60 * np.exp(-tt_ * 18)) / SR) * np.exp(-tt_ * 7)
    def na():
        tt_ = tt(0.25); return (np.sin(2 * np.pi * 620 * tt_) + 0.5 * np.sin(2 * np.pi * 1240 * tt_)) * np.exp(-tt_ * 22)
    pat = ['d', 'n', 'n', 'd', 'n', '-', 'd', 'n']
    for k in range(int(DUR / (beat / 2))):
        sym = pat[k % 8]; i = int(k * beat / 2 * SR)
        if sym == '-': continue
        y = dha() * 0.5 if sym == 'd' else na() * 0.22
        n = min(len(y), N - i)
        if n > 0: x[i:i + n] += y[:n]
    x = lp(x, 6000); fade = np.ones(N); fo = int(1.5 * SR); fade[-fo:] = np.linspace(1, 0, fo); fi = int(0.3 * SR); fade[:fi] *= np.linspace(0, 1, fi)
    return x / (np.abs(x).max() + 1e-9) * fade


MASTER_TRACKS = Path(__file__).resolve().parent.parent / 'episodes/ep02-ravan-boon/data'
def recorded_track(style, mood):
    """data/music_<style>_<mood>.mp3 from the episode, else the master copy. Looped to length, and brought to the same
    loudness as every other track, so no scene goes silent. A missing track stops the mix: never fall back to synth silently."""
    name = f'music_{style}_{mood}.mp3'
    f = next((d / name for d in (P / 'data', MASTER_TRACKS) if (d / name).exists()), None)
    if f is None: raise SystemExit(f'recorded music not found: {name} (in {P / "data"} or {MASTER_TRACKS})')
    a = load_audio(f).mean(1); y = np.tile(a, int(np.ceil(N / len(a))))[:N]
    print('recorded music:', f.name)
    return np.tanh(y / (np.sqrt(np.mean(y ** 2)) + 1e-9) * 0.2)


def music_score(moods):
    """Score that follows the story: script.json "moods": [{"line": 0, "mood": "calm"}, {"line": 2, "mood": "tense"}, ...]
    calm = tanpura + bansuri-like flute · tense = low drone, komal (minor) pulses, slow heartbeat drum · epic = dhol-style drums,
    bright drone, fast tabla. Layers crossfade at each line start. Synthesized here for "score"; "kaggle" plays the recorded tracks instead."""
    t = np.arange(N) / SR; sa = 146.83
    def pluck(f, d, dec):
        tt_ = tt(d); return sum(np.sin(2 * np.pi * f * h * tt_ + h) / h ** 1.1 for h in range(1, 8)) * np.exp(-tt_ * dec) * np.minimum(1, tt_ / 0.01)
    def place(x, y, at, g=1.0):
        i = int(at * SR); n = min(len(y), N - i)
        if n > 0 and i >= 0: x[i:i + n] += y[:n] * g
    # calm
    calm = np.zeros(N)
    for k in range(int(DUR / 0.62) + 1): place(calm, pluck([sa * 1.5, sa * 2, sa * 2, sa][k % 4], 2.4, 1.3), k * 0.62, 0.16)
    scale = [1, 9/8, 5/4, 3/2, 5/3, 2]; cur = 0.6; prev = None
    phrase = [(3, 1.2), (4, 0.6), (5, 1.6), (4, 0.6), (3, 0.6), (2, 1.8), (1, 0.6), (2, 0.6), (3, 2.4)]
    while cur < DUR - 1:
        for deg, d in phrase:
            if cur >= DUR - 1: break
            f = sa * 2 * scale[deg]; i = int(cur * SR); n = min(int(d * SR), N - i); tt_ = np.arange(n) / SR
            ff = f * (1 + 0.006 * np.sin(2 * np.pi * 5.2 * tt_) * np.minimum(1, tt_ / 0.4))
            if prev: ff = ff * (1 + (prev / f - 1) * np.exp(-tt_ / 0.05))
            ph = 2 * np.pi * np.cumsum(ff) / SR; e = np.minimum(1, tt_ / 0.08) * np.minimum(1, (d - tt_) / 0.12)
            calm[i:i + n] += (np.sin(ph) + 0.18 * np.sin(2 * ph)) * e * 0.2; cur += d; prev = f
        cur += 0.8
    # tense
    tense = sum(np.sin(2 * np.pi * f * t + np.sin(t * 0.4) * 0.6) * g for f, g in [(sa / 2, 0.45), (sa / 2 * 1.5, 0.22), (sa * 16 / 15, 0.08)])
    tense *= 0.6 + 0.4 * np.sin(2 * np.pi * t / 3) ** 2
    beat = 60 / 72
    for k in range(int(DUR / beat) + 1):
        tt_ = tt(0.45); thump = np.sin(2 * np.pi * np.cumsum(55 + 40 * np.exp(-tt_ * 20)) / SR) * np.exp(-tt_ * 9)
        place(tense, thump, k * beat, 0.6); place(tense, thump * 0.6, k * beat + 0.22, 0.4)
        if k % 2 == 0: place(tense, pluck(sa * (16 / 15 if k % 4 == 0 else 6 / 5), 1.4, 2.5), k * beat, 0.12)
    # epic
    epic = sum(np.sign(np.sin(2 * np.pi * f * t)) * g for f, g in [(sa / 2, 0.08), (sa * 0.75, 0.05), (sa, 0.04)])
    epic = lp(epic, 900) + sum(np.sin(2 * np.pi * f * t) * g for f, g in [(sa / 4, 0.4), (sa / 2, 0.25)])
    beat = 60 / 120
    for k in range(int(DUR / (beat / 2)) + 1):
        tt_ = tt(0.6); dhol = np.sin(2 * np.pi * np.cumsum(60 + 70 * np.exp(-tt_ * 25)) / SR) * np.exp(-tt_ * 6)
        tt2 = tt(0.15); na = (np.sin(2 * np.pi * 700 * tt2) + 0.4 * np.sin(2 * np.pi * 1400 * tt2)) * np.exp(-tt2 * 28)
        if k % 4 in (0, 3): place(epic, dhol, k * beat / 2, 0.9)
        else: place(epic, na, k * beat / 2, 0.3)
    layers = {'calm': calm / (np.abs(calm).max() + 1e-9), 'tense': tense / (np.abs(tense).max() + 1e-9), 'epic': epic / (np.abs(epic).max() + 1e-9)}
    if script.get('music', 'kaggle') == 'kaggle':   # recorded tracks replace the synth layers (default; Pankaj picked this sound 2026-12-24)
        sty = os.environ.get('MUSIC_STYLE') or script.get('music_style') or 'cinematic'
        for md in {m['mood'] for m in moods if not m.get('style')}: layers[md] = recorded_track(sty, md)
    for m in moods:   # a mood may name its own style, so one long video can change instruments: {"line": 4, "mood": "tense", "style": "cinematic"}
        if m.get('style'): layers[m['mood'] + '@' + m['style']] = recorded_track(m['style'], m['mood'])
    LJ = json.loads((P / 'data/lines.json').read_text())['lines']
    starts = [(max(0.0, LJ[m['line']]['start'] - 0.1 - float(m.get('early', 0))), m['mood'] + ('@' + m['style'] if m.get('style') else '')) for m in moods]
    out = np.zeros(N); xf = int(float(script.get('music_xfade', 0.35)) * SR)
    for k, (st, md) in enumerate(starts):
        a = int(st * SR); b = int(starts[k + 1][0] * SR) if k + 1 < len(starts) else N
        g = np.zeros(N); g[a:b] = 1
        if k > 0: g[a:a + xf] = np.linspace(0, 1, min(xf, N - a))[:len(g[a:a + xf])]
        if k + 1 < len(starts): e = min(N, b + xf); g[b:e] = np.linspace(1, 0, e - b)
        out += layers[md] * g * {'calm': 0.8, 'tense': 0.9, 'epic': 1.0}[md.split('@')[0]]
        if md == 'epic' and k > 0 and script.get('music_boom', True):   # big boom on arrival
            tt_ = tt(1.6); boom = np.sin(2 * np.pi * np.cumsum(40 + 50 * np.exp(-tt_ * 8)) / SR) * np.exp(-tt_ * 2.5); place(out, boom, st + 0.1, 1.2)
    out = lp(out, 7000); fade = np.ones(N); fo = int(1.5 * SR); fade[-fo:] = np.linspace(1, 0, fo); fi = int(0.2 * SR); fade[:fi] *= np.linspace(0, 1, fi)
    return out / (np.abs(out).max() + 1e-9) * fade

def load_audio(f):
    out = subprocess.run(['ffmpeg', '-v', 'error', '-i', str(f), '-f', 'f32le', '-ac', '2', '-ar', str(SR), '-'], capture_output=True, check=True).stdout
    a = np.frombuffer(out, dtype=np.float32).reshape(-1, 2).astype(np.float64); return a


def studio_voice(v):
    """script.json "studio": true or 0..1 = studio polish on the narration (tools/soundlab/studio.py; needs pedalboard + pyloudnorm),
    blended with the raw voice by that amount. Per line "fx": "divine|demon|whisper|memory" + "fx_amount" (default 0.5)."""
    sys.path.insert(0, str(Path(__file__).resolve().parent / 'soundlab')); from studio import chain
    x = v.mean(1); rms = np.sqrt(np.mean(x ** 2) + 1e-12); lines = json.loads((P / 'data/lines.json').read_text())['lines']
    ren = lambda fx: (lambda y: y * rms / np.sqrt(np.mean(y ** 2) + 1e-12))(np.asarray(chain(x, SR, fx), dtype=np.float64).reshape(-1)[:N])
    amt = float(script['studio']); out = x * (1 - amt) + ren('none') * amt; done = {}
    for i, ln in enumerate(script['lines']):
        fx = ln.get('fx', 'none')
        if fx == 'none': continue
        if fx not in done: done[fx] = ren(fx)
        a = lines[i]['start'] - 0.05; b = (lines[i + 1]['start'] - 0.06) if i + 1 < len(lines) else DUR     # keep the reverb tail in the pause
        t_ = np.arange(N) / SR; g = np.clip((t_ - a) / 0.04, 0, 1) * np.clip((b - t_) / 0.12, 0, 1) * float(ln.get('fx_amount', 0.5))
        out = out * (1 - g) + done[fx] * g
    return np.stack([out, out], 1)
def smooth_db(target, att, rel):
    """slew a dB curve at 100 Hz: fast down (att s per 10 dB), slow up (rel s per 10 dB)"""
    y = target.copy(); dn, up = 0.1 / att, 0.1 / rel
    for k in range(1, len(y)): y[k] = max(target[k], y[k - 1] - dn) if target[k] < y[k - 1] else min(target[k], y[k - 1] + up)
    return y
def line_gain(duck_db, swell_db, dips):
    """music gain (linear, per sample) that follows the narration: -duck_db under each line, +swell_db in long pauses (>= 0.62 s; short ones stay
    ducked so the music does not pump),
    and near-silence for the last d seconds before each "hush" line (the reveal)."""
    lines = json.loads((P / 'data/lines.json').read_text())['lines']; n = int(DUR * 100) + 20; g = np.full(n, 0.0)
    for k, l in enumerate(lines): g[max(0, int((l['start'] - 0.12) * 100)):int((l['end'] + 0.02) * 100)] = -duck_db
    for a, b in zip(lines, lines[1:]):
        gap_ = b['start'] - a['end']; g[int(a['end'] * 100):int(b['start'] * 100)] = -duck_db
        if gap_ >= 0.62: g[int((a['end'] + 0.02) * 100):int((b['start'] - 0.12) * 100)] = swell_db
    g[int((lines[-1]['end'] + 0.02) * 100):] = swell_db
    g = smooth_db(g, 0.12, 0.35)
    for i, d in dips:                                                             # applied last, so the hush is always reached
        s0 = lines[i]['start']; g[max(0, int((s0 - d) * 100)):int(s0 * 100)] = -30
    k = np.hanning(9); g = np.convolve(np.pad(g, 4, mode='edge'), k / k.sum(), 'valid')
    return db(np.interp(np.arange(N) / SR, np.arange(n) / 100, g))
HUSH = [(i, float(l['hush'])) for i, l in enumerate(script['lines']) if l.get('hush')]   # per line "hush": 0.4 = music + beds drop out before it


mix = np.zeros((N, 2))
# voice
vf = P / 'data/narration.wav'
voice = None
if vf.exists():
    v = load_audio(vf)[:N]; voice = np.zeros((N, 2)); voice[:len(v)] = v
    if script.get('studio'): voice = studio_voice(voice)
    rms = np.sqrt(np.mean(voice ** 2) + 1e-12); voice *= db(-19) / rms
    mix += voice
stem_voice = mix.copy()
# music
mus = script.get('music', 'kaggle' if script.get('moods') else 'bed')
if mus and mus != 'none':
    m = music_score(script['moods']) if mus in ('score', 'kaggle') else music_bed() if mus == 'bed' else music_tension() if mus == 'tension' else music_raga() if mus == 'raga' else None
    if m is None:
        a = load_audio(P / mus)[:N]; m = np.zeros(N); m[:len(a)] = a.mean(1); m /= np.abs(m).max() + 1e-9
    m = np.stack([m, m], 1) * db(float(script.get('music_db', -22)) if voice is not None else -18)   # music_db: dBFS RMS-ish level (default -22)
    if voice is not None and script.get('duck_db'): m *= line_gain(float(script['duck_db']), float(script.get('swell_db', 0)), HUSH)[:, None]   # "duck_db": 9
    elif voice is not None:                                                      # duck under the voice
        lev = np.abs(voice.mean(1)); lev = signal.lfilter([1 - 0.9995], [1, -0.9995], lev); lev /= lev.max() + 1e-9
        m *= (1 - 0.55 * np.clip(lev * 3, 0, 1))[:, None]
    mix += m

stem_music = mix.copy() - stem_voice
# ---------- sample SFX library: one-shots (cue type "sfx") and looped ambience beds (script.json "ambience") ----------
SFX_DIR = Path(__file__).resolve().parent.parent / 'assets/sfx'; _sfx = {}
def sfx_clip(name):
    if name not in _sfx:
        f = next((SFX_DIR / f'{name}{e}' for e in ('.ogg', '.wav', '.mp3', '.flac') if (SFX_DIR / f'{name}{e}').exists()), None)
        if f is None: raise SystemExit(f'sfx not found in assets/sfx: {name}')
        a = load_audio(f).mean(1); act = np.abs(a) > 0.05 * np.abs(a).max(); _sfx[name] = a / (np.sqrt(np.mean(a[act] ** 2)) + 1e-12)   # active-part RMS = 1
    return _sfx[name]
def sfx_fit(a, dur, loop, xf=1.0):
    """trim to dur, or loop with equal-power crossfades (seamless beds)"""
    n = int(dur * SR)
    if len(a) >= n and not loop: return a[:n].copy()
    c = min(int(xf * SR), len(a) // 3); hop = len(a) - c; out = np.zeros(n + len(a)); pos = 0; k = 0
    while pos < n:
        seg = a.copy()
        if k > 0: seg[:c] *= np.sin(np.linspace(0, np.pi / 2, c))
        if pos + len(seg) < n + len(a): seg[-c:] *= np.cos(np.linspace(0, np.pi / 2, c))
        out[pos:pos + len(seg)] += seg; pos += hop; k += 1
    return out[:n]
def sfx_put(name, t, db_, dur=None, loop=False, pan=0.0, fade=0.12, off=0.0, duck=0.0):
    a = sfx_clip(name)[int(off * SR):]
    if dur or loop: a = sfx_fit(a, dur or len(a) / SR, loop)
    fi = min(len(a) // 2, int((fade if loop else 0.004) * SR)); fo = min(len(a) // 2, int(fade * SR))
    a = a.copy(); a[:fi] *= np.linspace(0, 1, fi); a[len(a) - fo:] *= np.linspace(1, 0, fo)
    a *= db(-19 + db_); i = int(t * SR)
    if i < 0: a = a[-i:]; i = 0
    n = min(len(a), N - i)
    if n <= 0: return
    g = np.ones(n)
    if duck and voice is not None: g = 1 - duck * np.clip(lev[i:i + n] * 3, 0, 1)
    if loop and HUSH: g = g * BEDHUSH[i:i + n]
    y = a[:n] * g
    mix[i:i + n, 0] += y * (1 - max(0, pan)); mix[i:i + n, 1] += y * (1 + min(0, pan))
lev = None
if voice is not None: lev = np.abs(voice.mean(1)); lev = signal.lfilter([1 - 0.9995], [1, -0.9995], lev); lev /= lev.max() + 1e-9
LJ2 = json.loads((P / 'data/lines.json').read_text())['lines'] if (P / 'data/lines.json').exists() else []
BEDHUSH = line_gain(0, 0, HUSH) if HUSH else None
for b in script.get('ambience', []):
    t0 = b['from'] if 'from' in b else LJ2[b['from_line']]['start'] - 0.2
    t1 = b['to'] if 'to' in b else LJ2[b['to_line']]['end'] + b.get('tail', 0.3)
    sfx_put(b['file'], max(0, t0), b.get('db', -30), dur=t1 - max(0, t0), loop=True, pan=b.get('pan', 0.0), fade=b.get('fade', 1.4), duck=b.get('duck', 0.3))
nsfx = 0
# word-anchored one-shots in script.json (2026-12-16 re-render batch, no shots.js edit needed):
#   "sfx": [{"word": "fire", "line": 7, "dt": -0.1, "file": "fire_whoosh", "db": -25, "dur": 2.0, "pan": 0.2, "off": 0}]
WJ = json.loads((P / 'data/words.json').read_text()) if (P / 'data/words.json').exists() else []
_nw = lambda w: re.sub(r"[^\w\u0900-\u097F']+|_", '', str(w).lower())   # Unicode: Hindi sfx anchors work too
for c in script.get('sfx', []):
    hit = next((w for w in WJ if w['line'] == c['line'] and _nw(w['w']).startswith(_nw(c.get('word', '')))), None)
    if hit is None:
        if c['line'] >= len(LJ2): print('sfx skipped (no line):', c); continue
        print('sfx word not found, using line start:', c.get('word'), c['line']); t = LJ2[c['line']]['start']
    else: t = hit['s']
    sfx_put(c['file'], max(0, t + c.get('dt', 0)), c.get('db', -26), dur=c.get('dur'), pan=c.get('pan', 0.0), off=c.get('off', 0.0)); nsfx += 1
# effects (tonal cues alarm/sparkle/tock sounded like a repeating piano beat to Pankaj, 2026-12-09: off by default;
# MIX_SKIP='' brings them back, or list other types to drop)
SKIP = set(filter(None, os.environ.get('MIX_SKIP', script.get('mix_skip', 'alarm,sparkle,tock')).split(',')))
for c in cj['cues']:
    if c['type'] == 'sfx':
        sfx_put(c['file'], c['t'], c.get('db', -24) + 20 * np.log10(c.get('gain', 1.0)), dur=c.get('dur'), loop=c.get('loop', False), pan=c.get('pan', 0.0), fade=c.get('fade', 0.12), off=c.get('off', 0.0)); nsfx += 1; continue
    fn = FX.get(c['type'])
    if not fn: print('unknown cue type, skipped:', c['type']); continue
    if c['type'] in SKIP: continue
    x = fn(**({'d': c['dur']} if c.get('dur') else {}))
    x = lp(x, 5000) * db(LEVEL[c['type']]) * c.get('gain', 1.0) / (np.abs(x).max() + 1e-9) * 0.9
    i = int(c['t'] * SR); n = min(len(x), N - i)
    if n > 0 and i >= 0: pan = c.get('pan', 0.0); mix[i:i + n, 0] += x[:n] * (1 - max(0, pan)); mix[i:i + n, 1] += x[:n] * (1 + min(0, pan))
if os.environ.get('MIX_STEMS'):   # QA: data/stems.npz with voice / music / sfx (pre-master) to measure levels
    np.savez_compressed(P / 'data/stems.npz', voice=stem_voice, music=stem_music, sfx=mix - stem_voice - stem_music)
# master: gentle soft-clip, peak -1 dBFS
mix = np.tanh(mix * 1.2) / 1.2
mix *= db(-1) / (np.abs(mix).max() + 1e-9)
wavfile.write(P / 'data/mix.wav', SR, (mix * 32767).astype(np.int16))
print(f"data/mix.wav: {DUR:.2f} s · voice: {'yes' if voice is not None else 'NO (captions-only)'} · music: {mus} · {len(cj['cues'])} cues · {nsfx} sample sfx · {len(script.get('ambience', []))} ambience beds")
