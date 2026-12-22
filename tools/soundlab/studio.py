"""Voice studio chain (docs/SOUND_FRAMEWORK.md, layer 3): makes raw TTS narration sound studio-recorded.

  python tools/soundlab/studio.py in.wav out.wav [fx]        fx = none | divine | demon | whisper | memory

Chain: high-pass 70 Hz -> warmth + presence EQ -> de-ess -> gentle compressor -> small room reverb -> limiter,
then loudness to -16 LUFS (the final mix is mastered later). Needs: pedalboard, pyloudnorm, soundfile, numpy.
"""
import sys
import numpy as np
import soundfile as sf


def deess(x, sr, f0=6000.0, thresh_db=-28.0, ratio=4.0):
    """Split-band de-esser: compress only the band above f0 when it gets loud."""
    from scipy import signal
    b, a = signal.butter(2, f0 / (sr / 2), 'high')
    hi = signal.lfilter(b, a, x); lo = x - hi
    win = int(0.005 * sr)
    env = np.sqrt(signal.lfilter(np.ones(win) / win, [1], hi ** 2) + 1e-12)
    over = np.maximum(20 * np.log10(env) - thresh_db, 0)
    return lo + hi * 10 ** (-over * (1 - 1 / ratio) / 20)


def chain(x, sr, fx='none'):
    from pedalboard import (Pedalboard, HighpassFilter, LowShelfFilter, PeakFilter, HighShelfFilter, Compressor, Reverb,
                            Limiter, PitchShift, Delay, Gain)
    import pyloudnorm as pyln
    x = x.astype(np.float32)
    pre = [HighpassFilter(70), LowShelfFilter(160, gain_db=1.5), PeakFilter(320, gain_db=-1.5, q=1.0),
           PeakFilter(3400, gain_db=2.5, q=0.9), HighShelfFilter(9500, gain_db=1.5)]
    if fx == 'demon':
        pre = [PitchShift(-2.0), LowShelfFilter(120, gain_db=4.0)] + pre
    x = Pedalboard(pre)(x, sr)
    x = deess(x.astype(np.float64), sr).astype(np.float32)
    room = {'none': Reverb(room_size=0.18, damping=0.6, wet_level=0.07, dry_level=0.93, width=0.8),
            'divine': Reverb(room_size=0.85, damping=0.25, wet_level=0.28, dry_level=0.8, width=1.0),
            'demon': Reverb(room_size=0.6, damping=0.7, wet_level=0.16, dry_level=0.9, width=1.0),
            'whisper': Reverb(room_size=0.08, damping=0.8, wet_level=0.02, dry_level=1.0),
            'memory': Reverb(room_size=0.5, damping=0.5, wet_level=0.18, dry_level=0.85)}[fx]
    post = [Compressor(threshold_db=-20, ratio=3.0, attack_ms=8, release_ms=120), Gain(3.0)]
    if fx == 'memory':
        post.append(Delay(delay_seconds=0.26, feedback=0.25, mix=0.18))
    post += [room, Limiter(threshold_db=-1.5, release_ms=80)]
    x = Pedalboard(post)(x, sr)
    lufs = pyln.Meter(sr).integrated_loudness(x.astype(np.float64))
    if np.isfinite(lufs):
        x = x * 10 ** ((-16.0 - lufs) / 20)
    return np.clip(x, -0.97, 0.97)


if __name__ == '__main__':
    w, sr = sf.read(sys.argv[1], dtype='float32')
    if w.ndim > 1: w = w.mean(1)
    sf.write(sys.argv[2], chain(w, sr, sys.argv[3] if len(sys.argv) > 3 else 'none'), sr)
