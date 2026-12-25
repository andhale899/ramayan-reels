"""Pitch measurements of a voice clip (Praat)."""
import numpy as np
import parselmouth


def f0(x, sr=None, lo=65, hi=520):
    s = parselmouth.Sound(x) if sr is None else parselmouth.Sound(np.asarray(x, float), sr)
    p = s.to_pitch_ac(time_step=.01, pitch_floor=lo, pitch_ceiling=hi, octave_jump_cost=.9, octave_cost=.02, voicing_threshold=.5)
    return p.xs(), p.selected_array['frequency'], s


def feats(x, sr=None):
    """sd / rng = pitch movement in semitones, end = how far the last syllable rises above the words before it, dyn = loudness swing."""
    t, f, s = f0(x, sr)
    v = f > 0
    if v.sum() < 15:
        return None
    st = 12 * np.log2(f[v] / 100)
    med = np.median(st)
    ok = abs(st - med) < 12
    st, tt = st[ok], t[v][ok]
    tail = st[tt > tt[-1] - .18]
    pre = st[(tt <= tt[-1] - .18) & (tt > tt[-1] - .6)]
    i = s.to_intensity(minimum_pitch=75).values[0]
    i = i[i > i.max() - 35]
    return dict(med=100 * 2 ** (med / 12), sd=st.std(), rng=np.percentile(st, 95) - np.percentile(st, 5),
                end=np.max(tail) - (np.median(pre) if len(pre) else med),
                dyn=np.percentile(i, 95) - np.percentile(i, 20), dur=tt[-1] - tt[0])
