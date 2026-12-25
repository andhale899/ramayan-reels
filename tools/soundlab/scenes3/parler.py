"""Indic Parler-TTS takes of the dialogue in dlg.py -> <out>/<line>_<take>.flac  (gated model: HF_TOKEN)."""
import os, sys
from pathlib import Path
import soundfile as sf, torch
from parler_tts import ParlerTTSForConditionalGeneration
from transformers import AutoTokenizer
sys.path.insert(0, str(Path(__file__).parent))
from dlg import D
VOICE = {'S': ('Rohit', 'a young, slightly high-pitched male voice'), 'F': ('Aman', 'a deep, low-pitched, mature male voice'), 'M': ('Divya', 'a clearly female, high-pitched, sweet motherly voice'), 'B': ('Rohit', 'a bright, fast, high-pitched young male voice')}
out = Path(sys.argv[1]); out.mkdir(parents=True, exist_ok=True); tok_ = os.environ['HF_TOKEN']; mid = 'ai4bharat/indic-parler-tts'
m = ParlerTTSForConditionalGeneration.from_pretrained(mid, token=tok_); tok = AutoTokenizer.from_pretrained(mid, token=tok_)
dtok = AutoTokenizer.from_pretrained(m.config.text_encoder._name_or_path)
for k in range(int(sys.argv[2])):
    for i, (who, text, feel, _) in enumerate(D):
        torch.manual_seed(150 + 10 * k + i); name, voice = VOICE[who]
        d = (f"{name} speaks in {voice} with a highly expressive, emotional tone: {feel}. The delivery has lively pitch movement, like a film actor. "
             "The recording is very high quality, close-sounding, with no background noise.")
        a, p = dtok(d, return_tensors='pt'), tok(text, return_tensors='pt')
        g = m.generate(input_ids=a.input_ids, attention_mask=a.attention_mask, prompt_input_ids=p.input_ids, prompt_attention_mask=p.attention_mask)
        w = g.cpu().numpy().squeeze(); sf.write(out / f'{i}_{k}.flac', w, m.config.sampling_rate); print(i, k, round(len(w) / m.config.sampling_rate, 1), flush=True)
