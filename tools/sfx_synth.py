"""Synthesizes the sound effects that have no legal CC0 recording (numpy only, no samples, no licence issues).
  python3 tools/sfx_synth.py [outdir=assets/sfx]  -> 48 kHz mono 16-bit WAVs (rounded, nothing harsh above ~7 kHz)
Real CC0 recordings (forest birds, wind) are listed in assets/sfx/LICENSES.md and are not made here."""
import sys
from pathlib import Path
import numpy as np
from scipy import signal
from scipy.io import wavfile

SR = 48000
rng = np.random.default_rng(53)
OUT = Path(sys.argv[1] if len(sys.argv) > 1 else 'assets/sfx'); OUT.mkdir(parents=True, exist_ok=True)

def lp(x, f, o=2): b, a = signal.butter(o, min(f, SR / 2 - 100) / (SR / 2), 'low'); return signal.lfilter(b, a, x)
def hp(x, f, o=2): b, a = signal.butter(o, f / (SR / 2), 'high'); return signal.lfilter(b, a, x)
def bp(x, f0, f1, o=2): b, a = signal.butter(o, [f0 / (SR / 2), min(f1, SR / 2 - 100) / (SR / 2)], 'band'); return signal.lfilter(b, a, x)
def noise(d): return rng.standard_normal(int(round(d * SR)))
def tt(d): return np.arange(int(round(d * SR))) / SR
def env(n, a=0.003, r=8.0):
    e = np.ones(n); na = max(1, int(a * SR)); e[:na] = np.linspace(0, 1, na); rest = n - na
    if rest > 0: e[na:] = np.exp(-np.linspace(0, r, rest))
    return e
def put(x, y, at, g=1.0):
    i = int(at * SR)
    if i < 0: return
    n = min(len(y), len(x) - i)
    if n > 0: x[i:i + n] += y[:n] * g
def norm(x, peak=0.8): return x / (np.abs(x).max() + 1e-9) * peak
def loopify(x, xf=1.0):
    """seamless loop: crossfade the tail into the head"""
    n = int(xf * SR); body = x[:-n].copy(); body[:n] = body[:n] * np.linspace(0, 1, n) + x[-n:] * np.linspace(1, 0, n); return body
def save(name, x, peak=0.8):
    x = norm(x, peak); fade = min(len(x) // 20, 400); x[:fade] *= np.linspace(0, 1, fade) if not name.endswith('_loop') else 1
    wavfile.write(OUT / (name + '.wav'), SR, (x * 32767).astype(np.int16)); print(name, f'{len(x) / SR:.1f}s')

def step_leaf(hard=1.0):
    """one footfall on dry leaves: soft thud + many tiny crackles"""
    d = 0.32; x = np.zeros(int(d * SR))
    thud = np.sin(2 * np.pi * (90 + 60 * np.exp(-tt(0.12) * 40)) * tt(0.12)) * env(int(0.12 * SR), 0.002, 9); put(x, thud, 0, 0.5)
    for _ in range(int(rng.integers(14, 24))):
        at = abs(rng.normal(0.03, 0.06)); n = int(round(rng.uniform(0.004, 0.02) * SR))
        g = bp(noise(n / SR), rng.uniform(1800, 3500), rng.uniform(4500, 7000), 2) * env(n, 0.0005, 5); put(x, g, at, rng.uniform(0.3, 1.0) * hard)
    return x
def step_gravel(hard=1.0):
    d = 0.3; x = np.zeros(int(d * SR))
    put(x, np.sin(2 * np.pi * (80 + 50 * np.exp(-tt(0.1) * 40)) * tt(0.1)) * env(int(0.1 * SR), 0.002, 9), 0, 0.45)
    for _ in range(int(rng.integers(30, 50))):
        at = abs(rng.normal(0.02, 0.05)); n = int(round(rng.uniform(0.002, 0.008) * SR))
        g = bp(noise(n / SR), rng.uniform(900, 2200), rng.uniform(3000, 6500), 2) * env(n, 0.0003, 6); put(x, g, at, rng.uniform(0.3, 1.0) * hard)
    return x
def walk(stepfn, n, period, jitter=0.05, fade=True):
    x = np.zeros(int((n * period + 0.6) * SR))
    for k in range(n):
        g = 0.6 + 0.4 * np.sin(np.pi * (k + 0.5) / n) if fade else 1.0
        put(x, stepfn(rng.uniform(0.8, 1.1)), k * period + rng.normal(0, jitter), g)
    return x

def leaves_rustle():
    d = 1.6; n = bp(noise(d), 1500, 6500); k = np.zeros(len(n))
    for _ in range(40): put(k, np.hanning(int(rng.uniform(0.02, 0.09) * SR)), rng.uniform(0, d - 0.1), rng.uniform(0.3, 1))
    return n * (0.2 + k) * np.sin(np.pi * np.linspace(0, 1, len(n))) ** 1.5
def cloth_rustle():
    d = 0.9; n = bp(noise(d), 700, 4200); e = lp(np.abs(noise(d)), 25) * 12; e = np.clip(e / (e.max() + 1e-9), 0, 1)
    return n * e * np.sin(np.pi * np.linspace(0, 1, len(n))) ** 0.8
def hand_clasp():
    d = 0.35; x = np.zeros(int(d * SR))
    put(x, lp(noise(0.08), 1800) * env(int(0.08 * SR), 0.001, 9) * 0.8, 0); put(x, np.sin(2 * np.pi * 110 * tt(0.2)) * env(int(0.2 * SR), 0.002, 9), 0, 0.5)
    put(x, bp(noise(0.5), 500, 2500) * np.hanning(int(0.5 * SR)) * 0.15, 0.04); return x
def bow_handle():
    """wood creak + grip: short low squeak + knock"""
    d = 0.9; x = np.zeros(int(d * SR)); t = tt(0.35)
    creak = np.sin(2 * np.pi * np.cumsum(280 + 90 * np.sin(2 * np.pi * 7 * t) + 120 * t) / SR) * np.hanning(len(t)); put(x, bp(creak + 0.4 * noise(0.35), 200, 1800) * 0.35, 0.05)
    put(x, np.sin(2 * np.pi * 130 * tt(0.15)) * env(int(0.15 * SR), 0.002, 10) + lp(noise(0.15), 900) * env(int(0.15 * SR), 0.001, 12) * 0.5, 0.45, 0.6); return x
def bow_twang():
    """Karplus-Strong string, ~150 Hz, plus a short airy whoosh"""
    d = 1.2; n = int(d * SR); f = 150.0; N = int(SR / f); buf = lp(noise(N / SR), 2500) ; buf = buf[:N] if len(buf) >= N else np.resize(buf, N); y = np.zeros(n)
    for i in range(n): y[i] = buf[i % N]; buf[i % N] = 0.5 * (buf[i % N] + buf[(i + 1) % N]) * 0.9965
    y = lp(y, 3200); w = bp(noise(0.3), 800, 4000) * np.sin(np.pi * np.linspace(0, 1, int(0.3 * SR))) ** 2 * 0.25; put(y, w, 0.02); return y
def arrow_nock():
    d = 0.4; x = np.zeros(int(d * SR)); put(x, bp(noise(0.05), 1500, 5000) * env(int(0.05 * SR), 0.001, 8), 0, 0.5); put(x, np.sin(2 * np.pi * 420 * tt(0.08)) * env(int(0.08 * SR), 0.001, 14), 0.01, 0.3)
    put(x, bp(noise(0.25), 600, 3000) * np.hanning(int(0.25 * SR)), 0.1, 0.2); return x
def fire_whoosh():
    d = 2.2; n = bp(noise(d), 120, 2500); k = np.linspace(0, 1, len(n)); return n * np.minimum(1, k * 3) ** 1.5 * np.exp(-k * 1.2)
def jewel_clink():
    """small metal beads touching: short inharmonic ring-downs, random pitches (not a melody)"""
    d = 1.8; x = np.zeros(int(d * SR))
    for at in [0.0, 0.17, 0.31, 0.62, 0.8]:
        f0 = rng.uniform(2300, 3900); t = tt(0.5)
        y = sum(np.sin(2 * np.pi * f0 * r * t + rng.uniform(0, 6)) * a for r, a in [(1, 1), (2.76, 0.5), (5.4, 0.25)]) * env(len(t), 0.0007, 11) * rng.uniform(0.3, 0.9); put(x, y, at)
    return lp(x, 7000)
def monkey_chatter():
    """langur-style 'hoo-hoo, ak-ak-ak': glottal-pulse source through two vowel formants, pitch glides"""
    d = 2.6; x = np.zeros(int(d * SR))
    def syl(f0a, f0b, dur, forms, amp=1.0, breath=0.12):
        n = int(dur * SR); f = np.linspace(f0a, f0b, n) * (1 + 0.02 * np.sin(2 * np.pi * 14 * np.arange(n) / SR)); ph = np.cumsum(f) / SR
        src = (signal.sawtooth(2 * np.pi * ph, 0.2) + breath * rng.standard_normal(n)); y = sum(bp(src, a, b, 2) * g for a, b, g in forms)
        return y * np.sin(np.pi * np.linspace(0, 1, n)) ** 0.7 * amp
    hoo = [(350, 650, 1.0), (900, 1300, 0.4)]; ak = [(700, 1100, 1.0), (1500, 2300, 0.5)]
    for at, a in [(0.1, 0.7), (0.55, 0.9)]: put(x, syl(330, 250, 0.32, hoo, a), at)
    for k in range(6): put(x, syl(rng.uniform(520, 640), rng.uniform(380, 460), 0.09, ak, 0.8 - 0.05 * k, 0.4), 1.15 + k * 0.17)
    return lp(x, 4500) * 0.8
def fire_loop():
    d = 11.0; n = int(d * SR); x = lp(noise(d), 260) * 0.5 * (0.7 + 0.3 * lp(noise(d), 3, 1) / (np.abs(lp(noise(d), 3, 1)).max() + 1e-9))
    for _ in range(int(d * 22)):   # crackles
        L = int(rng.uniform(0.002, 0.03) * SR); g = bp(noise(L / SR), rng.uniform(1200, 3000), rng.uniform(3500, 7000), 2) * env(L, 0.0004, 6)
        put(x, g, rng.uniform(0, d - 0.05), rng.uniform(0.15, 1.0) * (1.6 if rng.random() < 0.12 else 0.7))
    for _ in range(int(d * 2)):    # soft pops
        L = int(0.05 * SR); put(x, np.sin(2 * np.pi * rng.uniform(150, 320) * tt(0.05)) * env(L, 0.001, 9), rng.uniform(0, d - 0.1), rng.uniform(0.2, 0.5))
    return loopify(x, 1.0)
def stream_loop():
    d = 13.0; n = noise(d); out = bp(n, 350, 2200) * 0.6 + bp(n, 2200, 6500) * 0.5 * (0.6 + 0.4 * lp(noise(d), 6, 1) / 0.0003)
    for _ in range(int(d * 14)):   # babble: tiny rising 'bloops'
        L = int(0.05 * SR); f = rng.uniform(500, 1400); t = tt(0.05); b = np.sin(2 * np.pi * np.cumsum(f * (1 + 2.5 * t / 0.05)) / SR) * env(L, 0.004, 5)
        put(out, b, rng.uniform(0, d - 0.1), rng.uniform(0.03, 0.14))
    return loopify(out / (np.abs(out).max() + 1e-9), 1.2)
def crickets_loop():
    d = 12.0; x = np.zeros(int(d * SR))
    for v in range(7):                       # 7 insects, each with its own pitch and chirp rhythm
        f = rng.uniform(3900, 4900); per = rng.uniform(0.55, 0.9); ph = rng.uniform(0, per); g = rng.uniform(0.35, 1.0); pan_g = 1.0
        for k in range(int(d / per)):
            at = ph + k * per
            for p in range(3):               # 3 pulses per chirp
                L = int(0.028 * SR); t = tt(0.028); pulse = np.sin(2 * np.pi * f * t) * np.sin(np.pi * np.linspace(0, 1, L)) ** 1.5; put(x, pulse, at + p * 0.045, g * 0.5)
    x = lp(bp(x, 3000, 6500, 2), 6500) + lp(noise(d), 500) * 0.02
    return loopify(x, 1.0)

save('footsteps_leaves', walk(step_leaf, 6, 0.52))
save('footsteps_gravel', walk(step_gravel, 6, 0.48))
save('climb_steps_gravel', walk(step_gravel, 9, 0.4, 0.03), 0.8)
save('leaves_rustle', leaves_rustle(), 0.6)
save('cloth_rustle', cloth_rustle(), 0.6)
save('hand_clasp', hand_clasp(), 0.7)
save('bow_handle', bow_handle(), 0.6)
save('bow_twang', bow_twang(), 0.7)
save('arrow_nock', arrow_nock(), 0.6)
save('fire_whoosh', fire_whoosh(), 0.6)
save('jewel_clink', jewel_clink(), 0.6)
save('monkey_chatter', monkey_chatter(), 0.7)
save('fire_crackle_loop', fire_loop(), 0.7)
save('crickets_loop', crickets_loop(), 0.6)
