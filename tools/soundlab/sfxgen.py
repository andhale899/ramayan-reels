"""Generate the wider sound-effect library with Stable Audio 3 Small SFX (CPU), several seeds per sound, and keep the take
that CLAP (audio-text model) says matches the prompt best. Run by the `sfxgen` Action (the model is gated: HF_TOKEN).
  python tools/soundlab/sfxgen.py assets/sfx [name,name]      -> assets/sfx/sa3_<name>.ogg + sa3_scores.json
CLAP score = cosine similarity to the prompt; "rank" = how the right prompt ranks among ALL prompts (1 = clearly that sound)."""
import json, subprocess, sys
from pathlib import Path
import numpy as np

SEEDS = 4
LIB = {  # name: (seconds, prompt)   *_loop = bed, kept full length
    # foley
    'climb_rock': (4, 'Heavy footsteps climbing up a rocky mountain slope, gravel and small stones sliding, close, dry'),
    'walk_forest': (4, 'Slow footsteps of one man walking on dry leaves and twigs in a forest, close recording'),
    'leap_land': (2, 'Heavy body jumping and landing hard on earth, single deep thud with dust'),
    'cloth_swish': (2, 'Quick swish of heavy cotton cloth, single movement, close, dry'),
    'cloth_unwrap': (3, 'Hands slowly unwrapping a cloth bundle, soft fabric rustle, close'),
    'armor_bow': (2, 'Leather quiver and wooden bow creaking and rattling as a warrior moves, close, dry'),
    'hand_grip': (1.5, 'Two hands clasping firmly, single skin slap and grip, close, dry'),
    'staff_tap': (2, 'Wooden walking staff tapping on packed earth twice, close, dry'),
    'fire_ignite': (3, 'Fire igniting with a big soft whoosh, then crackling wood'),
    'jewels_spill': (3, 'Gold jewelry and coins gently spilling onto cloth, delicate metallic clinks'),
    'anklet_bells': (3, 'Indian dancer ankle bells, ghungroo, soft delicate jingle, slow'),
    'sword_draw': (2, 'Metal sword drawn from a scabbard, single long ring'),
    'branch_snap': (2, 'Dry branch snapping in a quiet forest, leaves rustling'),
    'horses_chariot': (5, 'Horses galloping pulling a wooden chariot, wheels rattling on dirt road, passing by'),
    # animals and creatures
    'monkeys_call': (4, 'Troop of monkeys calling and hooting in a jungle, distant'),
    'eagle_cry': (3, 'Single eagle screech, high in the open sky, echoing over mountains'),
    'demon_roar': (3, 'Huge monster roar, deep and guttural, cinematic'),
    # impacts and tension
    'boom_deep': (4, 'Deep cinematic impact boom, sub bass hit with long soft tail'),
    'taiko_hit': (3, 'Single huge low war drum hit with natural hall reverb'),
    'riser_soft': (4, 'Soft cinematic riser, airy reversed swell building tension, ends abruptly'),
    'heartbeat': (4, 'Slow human heartbeat, deep and muffled, two beats'),
    'whoosh_air': (2, 'Fast deep air whoosh passing by, cinematic, no music'),
    'shimmer': (4, 'Gentle magical shimmer, soft airy bell sparkles fading out'),
    # India and worship
    'conch': (5, 'Conch shell horn blown once, long sustained note, Indian temple shankha'),
    'temple_bell': (5, 'Large bronze temple bell struck once, long ringing decay'),
    # beds
    'campfire_loop': (20, 'Campfire crackling at night, steady close wood fire, no voices'),
    'mountain_wind_loop': (20, 'Wind blowing across a high mountain ridge, steady, no music'),
    'jungle_day_loop': (20, 'Indian forest in the daytime, exotic birds and insects, steady ambience'),
    'night_loop': (20, 'Quiet night in the forest, crickets and a distant owl, steady ambience'),
    'rain_thunder_loop': (20, 'Heavy rain with rolling distant thunder, steady ambience'),
    'crowd_loop': (15, 'Large ancient crowd murmuring in an open courtyard, no clear words'),
    # real-life scenes (four-voice Hindi sound sample, 2026-12-25)
    'india_street_loop': (20, 'Busy Indian city street, motorcycles, auto rickshaws and cars passing, many horns honking, steady ambience'),
    'car_horns': (3, 'Two short car horn honks on a city street'),
    'scooter_horn': (2, 'Small scooter horn, high pitched double beep'),
    'rickshaw_pass': (5, 'Auto rickshaw with a puttering two-stroke engine driving past from left to right'),
    'bicycle_bell': (2, 'Old bicycle bell, two quick rings'),
    'tea_pour': (4, 'Hot tea poured from a height into a small glass, close'),
    'tea_glasses': (2, 'Small tea glasses clinking on a metal tray, close'),
    'cow_bells': (5, 'Cows walking slowly with soft wooden and brass cow bells, quiet village'),
    'rooster': (3, 'Single rooster crowing in the distance, early morning village'),
    'rain_roof_loop': (20, 'Heavy night rain on a tin roof heard from inside a small house, steady ambience'),
    'thunder_crack': (6, 'Single loud thunder crack close by, then a long rolling rumble'),
    'door_creak': (3, 'Old wooden door slowly creaking open'),
    'cart_wheel': (4, 'Heavy wooden cart wheel turning slowly, creaking wood on stone'),
    'army_cheer': (5, 'Huge army of men cheering and shouting in victory, open field'),
}


def main():
    import torch, soundfile as sf
    from scipy.signal import resample_poly
    from stable_audio_3 import StableAudioModel
    from transformers import ClapModel, ClapProcessor
    out = Path(sys.argv[1]); out.mkdir(parents=True, exist_ok=True)
    names = sys.argv[2].split(',') if len(sys.argv) > 2 and sys.argv[2] else list(LIB)
    m = StableAudioModel.from_pretrained('small-sfx', device='cpu'); sr = int(m.model_config['sample_rate'])
    cid = 'laion/clap-htsat-unfused'; clap = ClapModel.from_pretrained(cid).eval(); proc = ClapProcessor.from_pretrained(cid)
    unit = lambda v: v / v.norm(dim=-1, keepdim=True)
    vec = lambda o: o if torch.is_tensor(o) else o.pooler_output
    with torch.no_grad(): T = unit(vec(clap.get_text_features(**proc(text=[p for _, p in LIB.values()], return_tensors='pt', padding=True))))
    keys = list(LIB); sp = out / 'sa3_scores.json'; scores = json.loads(sp.read_text()) if sp.exists() else {}
    for n in names:
        d, prompt = LIB[n]; best = None
        for s in range(SEEDS):
            a = m.generate(prompt=prompt, duration=d, seed=1000 + s)[0].float().cpu().numpy().mean(0)
            pk = np.abs(a).max()
            if not np.isfinite(pk) or pk < 1e-3: continue
            a = a / pk
            if not n.endswith('_loop'):                      # trim silence around one-shots
                i = np.flatnonzero(np.abs(a) > 0.02); a = a[max(0, i[0] - int(.01 * sr)): i[-1] + int(.05 * sr)]
            w = resample_poly(a, 48000, sr).astype(np.float32); c = w[:480000]
            with torch.no_grad():
                try: f = proc(audio=c, sampling_rate=48000, return_tensors='pt')
                except (TypeError, ValueError): f = proc(audios=c, sampling_rate=48000, return_tensors='pt')
                sim = (unit(vec(clap.get_audio_features(**f))) @ T.T)[0].numpy()
            k = keys.index(n); rank = int((sim > sim[k]).sum()) + 1
            if best is None or (rank, -sim[k]) < best[0]: best = ((rank, -sim[k]), w, s, float(sim[k]), rank, keys[int(sim.argmax())])
        if best is None: print(n, 'NO USABLE TAKE', flush=True); continue
        _, w, s, sc, rank, top = best
        w = w / np.abs(w).max() * 0.8; fo = min(len(w) // 4, 4800); w[-fo:] *= np.linspace(1, 0, fo)
        sf.write('/tmp/x.wav', w, 48000)
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', '/tmp/x.wav', '-c:a', 'libvorbis', '-q:a', '5', str(out / f'sa3_{n}.ogg')], check=True)
        scores[n] = {'clap': round(sc, 3), 'rank': rank, 'sounds_most_like': top, 'seed': 1000 + s, 'seconds': round(len(w) / 48000, 2), 'prompt': prompt}
        print(n, scores[n], flush=True); sp.write_text(json.dumps(scores, indent=1))


if __name__ == '__main__': main()
