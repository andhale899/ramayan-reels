# Better animation: research and a first sample (2026-12-25)

Pankaj's ask: find a NEW way to make very good quality animation with code or free tools, not the current engine
(flat 2D drawn on a canvas in headless Chrome). He wants **3D, real-life look, full control**.
Rule followed: small sample first; the episode pipeline and all queued posts are untouched.

## Short answer

Use a **two-step "3D block-out, then AI repaint" pipeline**:

1. **Blender, driven by code** builds each shot as a plain grey 3D scene: where every character stands, how they
   move, where the camera goes, how long it lasts. This step is 100% under our control and repeatable.
2. An **open AI video model repaints that grey clip as realistic footage**, keeping the same camera, layout and
   timing. The look comes from a text description (and later from reference pictures of each character).

This is how the strongest "AI film" makers switched to working in 2026, because it fixes the big weakness of plain
text-to-video (you cannot direct it). Everything in the chain is free and open, and runs on Kaggle's free GPU.

## What people use today (what was checked)

| Method | Look | Control | Cost | Verdict for us |
|---|---|---|---|---|
| Code-drawn 2D (our current engine; Remotion, Motion Canvas, Manim are the same family) | flat cartoon / explainer | total | free | What we have. Cannot look 3D or real. |
| Pure Blender 3D, scripted (Python `bpy`, or Claude + Blender MCP) | clean 3D, "game" look | total | free | Great for sets, cameras, props. Realistic humans (faces, cloth, hair) are the weak point: needs artist-made rigs and long renders. |
| Unreal Engine + MetaHuman | very realistic humans | total | free, but needs a strong NVIDIA PC | Not possible on the laptop (Intel graphics only). |
| Text-to-video or image-to-video AI (Wan 2.2, LTX-2.3, MiniMax H3 open; Kling, Veo, Seedance paid) | realistic or any style | weak: camera and acting are a lottery, faces drift between shots | free (open) or paid per second | What most faceless "AI story" channels do: one AI picture per shot, then animate it. Fast, but little control. |
| **3D block-out + AI render-to-real** (Blender + LTX-2.3 with the 3DREAL LoRA; also Wan 2.2 Fun/VACE depth control, MiniMax H3 video reference) | realistic | strong: camera, layout, timing fixed by the 3D clip | free on Kaggle | **Recommended.** Matches "3D, real-life, full control". |
| 2.5D: AI-painted layers moved in 3D space (parallax) | illustrated, some depth | good | free | Cheap upgrade for the current style, but not real-life. Backup option. |

Notes on the open video models (December 2026):
- **LTX-2.3** (Lightricks, 22B): fast, strong camera motion, makes sound too. Free for businesses under $10M revenue. Has the open **3DREAL** LoRA (by fal) made exactly for "grey 3D render in, realistic video out". Our pick.
- **Wan 2.2** (Alibaba, Apache 2.0, the most permissive): best physics and people in plain image-to-video; depth/pose control through Fun Control / VACE. Good second choice.
- **MiniMax H3** (open weights Aug 2026): takes a Blender playblast as a reference and can do 15 s clips, but its licence excludes use in the US, EU, UK and South Korea and requires showing "MiniMax H3"; avoided.
- Wan 2.5 / 2.6 and LTX hosted "quality" endpoints are paid APIs, not open.

## Hardware

- Pankaj's Windows laptop (Mi NoteBook Pro): Intel i5-11300H, 16 GB RAM, **Intel Iris Xe graphics only, no NVIDIA card**, 93 GB free disk. It cannot run AI video models or Unreal. Nothing was installed on it.
- Blender block-outs render fine on plain CPUs (this sample: 97 frames in about 8 minutes on 4 cores).
- The AI repaint runs on **Kaggle's free GPU** (T4, 16 GB), started by a GitHub Action, like the audio jobs.

## The sample

Shot: Ram on a sea cliff at dawn raises his bow, draws, and releases; the camera pushes in (4 s, 576x1024, 24 fps).

- Scene code: `lab/anim3d/scene_ram_archer.py` (mannequin from simple parts, two-bone arm IK, bow that bends, arrow flight, camera path; all numbers in code).
- Plain 3D clip + settings: `lab/anim3d/shots/ram-archer/` (`clay.mp4`, `shot.json` with the prompt).
- AI repaint job: `kaggle/video_job.py`, built by `kaggle/build_video_kernel.py`, started by the Action `kaggle-video` (input: shot id). Results are committed to `lab/anim3d/shots/<shot>/out/`.

Result: see "Sample result" at the end of this file.

## Honest limits and open questions

- **Same face in every shot** is the hard part. The answer people use: one approved reference picture per character, given to the model as the first frame of each shot (3DREAL supports this), or a small LoRA trained per character. Not tested yet.
- This breaks the current repo rule "no AI images/video for characters". That rule exists because AI faces drift; it would need Pankaj's OK to change, after he sees consistency work on 2-3 shots.
- Speed: each 4-5 s shot is a GPU job of many minutes on the free T4, and Kaggle gives 30 GPU hours a week, shared with audio. A 60 s reel is about 12-15 shots.
- Depicting Ram, Sita and Hanuman realistically needs care: respectful, no odd AI artefacts on faces or hands. Every shot needs a human look before posting.
- YouTube asks creators to label realistic AI-made video ("altered or synthetic content").

## Suggested next steps (small, in order)

1. Pankaj looks at the sample and says whether this is the look he means.
2. If yes: make one reference portrait each for Ram, Sita, Lakshman, Hanuman, and test that the face holds across 3 different shots.
3. Then one full 30 s famous-moment scene (about 6-8 shots) with the studio audio from the audio thread.

## Sources

- fal, "From clay 3D render to a real action short": https://blog.fal.ai/from-clay-3d-render-to-a-real-action-short-a-3d-to-ai-pipeline-with-total-control/
- 3DREAL LoRA (weights, ComfyUI workflow): https://huggingface.co/fal/LTX-2.3-3DREAL-LoRA
- LTX-2 code and model list: https://github.com/Lightricks/LTX-2
- Blender playblast to AI render with MiniMax H3: https://gachoki.com/you-can-now-render-blender-animations-with-ai-for-free-on-your-computer/
- MiniMax H3 licence: https://musetta.ai/blog/minimax-h3-comfyui-review
- Local video model comparisons: https://www.earngenix.com/workflows/best-local-ai-video-model-2026 , https://builderai.tools/blog/best-open-source-video-generation-stack-2026 , https://www.thundercompute.com/blog/wan-2-2-comfyui-ai-video-model
- Claude + Blender MCP, what works and what does not: https://www.mindstudio.ai/blog/claude-blender-mcp-real-world-performance
- 2.5D with Claude + Blender: https://pasqualepillitteri.it/en/news/31182/how-to-make-25d-animated-videos-claude-blender
- 3D models for consistent AI characters: https://goremy.ai/blog/articles/3d-to-ai-video-pipeline-artlist-models-cozy-clay

## Sample result (2026-12-25)

It works. File for Pankaj: project files `reels/samples-3d/SAMPLE-3D-real-ram-archer.mp4` (and `SAMPLE-3D-real-side-by-side.mp4`).
Repo copies: `lab/anim3d/shots/ram-archer/out/strong-v2-key.mp4` (576x1024, 4 s), `key.jpg` (the first picture).

What the three tries showed:

| Try | What changed | Result |
|---|---|---|
| 1 | clay clip + text prompt only | Pose, bow move and camera followed exactly; the person became real, but the set stayed grey and only the half-size pass fit in memory (288x512). |
| 2a | an open image model (FLUX.2 klein 4B) repaints clay frame 0 as a realistic still | Excellent stills in about 1 minute each, same pose and framing as the clay frame. 4 options made, option 0 picked. |
| 2b | clay clip + that still as first frame + tiled full-size pass | Realistic 576x1024 clip: dawn sea, rocks, saffron dhoti, the draw and release, the camera push-in, with wave sound. |

So the recipe is: **clay clip (motion) + one realistic first picture (look) -> video**. The picture is the key; text alone is not enough.

Flaws seen in the sample: a faint vertical seam in the sky in the second half (from tiling the full-size pass), the drawing hand is mushy at the release, and the face is "a handsome man", not yet a fixed Ram.

Cost on the free Kaggle T4 for one 4 s shot: about 70 minutes (20 min first pass, 42 min full-size pass, the rest downloads and loading), plus about 10 minutes for the first pictures. A 30 s scene (7 shots) is roughly 8 GPU hours, a quarter of the weekly free quota. A stronger GPU (24 GB) would do the same shot in a few minutes.

How to re-run: edit `lab/anim3d/shots/<shot>/shot.json` (`only_keyframes: true` makes only the first pictures; copy the picked one to `key.jpg`, keep it small because Kaggle refuses kernel sources over about 1 MB; then `only_keyframes: false`) and start the Action `kaggle-video` with the shot id.

## Audit of the sample (2026-12-25, after Pankaj called it "very bad")

He is right. Looked at every 8th frame and every frame around the release. Faults, worst first:

1. **Floating blob after the release.** The drawing hand turns into a flesh-coloured ball hanging behind his head for the last second. Cause: in the clay scene the hand is a sphere that flies back while the arm is hidden behind the body, and the AI painted exactly that.
2. **Stiff, robotic motion.** Only the arms move. No weight shift, no breathing, no cloth or hair in the wind, no recoil. Cause: the hand-made mannequin animation; the AI copies motion, it does not add acting.
3. **The arrow never flies.** It is on the string, then it is gone. The string ghosts and vanishes. The bow barely flexes and changes length.
4. **The picture gets worse over time.** Frame 1 is sharp (it is the still). By the middle the sun is gone, the sky is washed out, skin looks waxy, and the far island changes shape and size.
5. **Visible seam.** A vertical band in the sky from rendering the full-size pass in tiles on the small free GPU.
6. **Face drifts** within 4 seconds, with a blank expression. It is "a man", not Ram.
7. **Glowing orange patch** between the legs under the dhoti, in every frame (came from the first picture).
8. Rocks morph as the camera moves in. Output is 576x1024 stretched to 1080x1920, so it is soft. Only 4 seconds, looped twice in the file sent.

Not judged: the generated wave sound.

Mistake in the hand-over: the reply called this "realistic" and named only two small flaws after looking at six small frames. Rule from now: audit at full size, every frame around any fast action, before showing a sample.

What this means:
- The **stills** (first pictures) are the strong part: sharp, correct pose, about 1 minute each, free.
- **AI video of body action** on the free T4 is the weak part: 8-step distilled model, tiles, 70 minutes a shot, artefacts.
- The crude block-out is as much to blame as the AI: real motion needs a real rigged human with motion-capture data (free: MPFB human + Mixamo/CMU mocap), not hand-keyed cylinders.

## Remake: stills with gentle motion (Pankaj's pick after the audit, 2026-12-25)

He chose "Stills with gentle motion" on the card. Result: `reels/samples-3d/SAMPLE-stills-gentle-motion-ram-archer.mp4` in project files (12.8 s, 1080x1920, 4 shots, hard cuts, no sound).

How it is made:
1. FLUX.2 klein 4B makes each picture on Kaggle (`kaggle/stills_job.py`, Action `kaggle-video` with shot `ram-stills`), always with the hero picture as reference so the man, clothes and place match. About 110 s per picture.
2. `lab/anim3d/upscale.py` enlarges 576x1024 to 1152x2048 (Real-ESRGAN x2, CPU, 20 s).
3. `lab/anim3d/motion.py depth` makes a depth map (Depth Anything V2 Small, CPU), then `motion.py render plan.json out.mp4` moves a slow camera through the picture with depth parallax, plus mist, light specks and grain. Plan: `lab/anim3d/shots/ram-stills/plan.json`. 2 minutes for 13 s on 4 cores.

Limits found:
- The T4 only fits 576x1024 with about 4600 picture tokens (output plus references). 720x1280 and larger ran out of memory, and after one failure the GPU must be freed (`pipe.maybe_free_model_hooks()`), or every later picture fails too.
- Pictures need picking: of 18 made, 4 were used. Typical faults: two arrows, feathers on both ends of the arrow, a second bowstring, odd draw-hand fingers, a leather belt that the hero does not have. "Edit the hero picture" prompts for a new pose failed 3 of 3; "clay pose + hero look" worked 2 of 3.
- Honest audit of the clip: sharp and stable, no morphing, hands and bow correct. But nothing in the scene itself moves (waves, cloth and the arrow are frozen; only the camera, mist and light move), the man in the draw shot looks a few years older than in the close-up, and there is no sound. It is a moving photo, not animation.
