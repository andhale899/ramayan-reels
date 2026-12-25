# Sound sample v3: native Hindi voices (Dec 25, 2026)

Why: v1 and v2 (ZONOS3-Mini) had good backgrounds, but Pankaj said the dialogue did not sound like real Hindi. v3 has the
same short family scene in everyday spoken Hindi (`dlg.py`), read by several open-source tools, as a numbered comparison.

| Tool | Script | Notes |
|---|---|---|
| Indic Parler-TTS (Apache, gated) | `parler.py`, Action `indic-parler` with `dialogue=1` | Clearest words. Say age and pitch in the voice description or the father sounds young. Can return an empty clip: it retries. |
| Svara-TTS v1 (Apache) | `llm.py svara 0 3` | Good words; the `<fear>` tag added junk and raised the pitch, so leave it out. 30-40 s per second of speech on 4 CPUs. |
| VoxCPM2 (Apache, 48 kHz) | `vox.py 0 4`, Action `voice-lab` | Voice designed from a text description, then reused for every line (refs in docs/voice-compare/scenes3/vox). Fast in the cloud session: 7-18 s a line. Some takes run on into gibberish after the line: cut at the pause or drop them. The GitHub run was still going after 95 minutes, so record locally. |
| Veena (Apache) | `llm.py veena 0 4`, Action `voice-lab` | Left out: the same named voice changed pitch from take to take. |

Work folder is `/tmp/v3` (takes in `/tmp/v3/<tool>/<line>_<take>.*`); it reuses the mixer and helpers from `../scenes` in `/tmp/snd`.
Order: record, `pick.py <tool>` (word check, voice pitch in the right range for the character), merge the `pick_<tool>.json`
files into `pick.json`, `mix3.py <tool,tool>`, `node page3.js`, `vid3.py`.

Word checks and pitch numbers do not show whether speech sounds native. Only a listener can judge that, so send numbered options.
Pankaj chose open-source tools only (no Google AI key) on Dec 25.
