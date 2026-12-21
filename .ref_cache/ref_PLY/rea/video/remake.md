---
videomd: 1
part: remake
tokens: 1962
---

## Remake plan

### Step by step

This is a talking head. Do the steps in this order; the detail for each is in the matching subsection below. 32% of the time is a 3D / animation; its steps are included.

1. **Write the content**: one picture of your own for each of the 7 shots in the shot list
2. **Collect material**: the real material in the picture (live footage) needs the original files, listed under “What to prepare”
3. **Fill in the prompts**: this run had no image reading, so the shot descriptions in the units are empty; have the agent read the shots first
4. **Generate**: 2 calls (12 s), several shots each. Each shot gets one source frame for composition (subtitles erased, in `remake/refs/`), the swapped-in people, animals and products get reference images, and the prompt lists the shots in order
5. **Adapt the prompts to your model**: each unit's draft is already laid out in MiniMax H3 / H3 Max's shot, tag and audio format; refine it against the model's prompt guide before generating, or have the agent rewrite it against the guide
6. **Shoot**: 3 scenes, shoot each scene in one go; phone held vertical, mostly close-up; light: night / low-light ambient, no dedicated fill — the key is whatever is there (street lamps, signs, ceiling lights, screens), phone night / portrait mode; use a street lamp or sign as the key, subject just off-axis below it; grade: vivid, high saturation (setups under “Shoot”)
7. **Voice**: the original is human recording; record it yourself or use TTS
8. **Edit**: follow the order and lengths in the shot list; the original has 7 shots at 5.6s each; 4 transitions under “Edit”
9. **Sound effects**: 3; place similar ones from a library at the times under “Sound”
10. **Put it together and compare**: hand the shots you made to the agent; it places them on the original timeline, keeps the original where yours are missing, and renders a side-by-side comparison with the original

**3 3D render shots → 2 generation units, 2 MiniMax H3 / H3 Max calls; live action 4 shots → 3 scenes, 4 camera setups**

### Generation units

- **How it is generated**: multi-shot from key frames

| Part | Shots | Time | Length | Prepare |
|---|---|---|---|---|
| G1 | #4 | 23.9–28.7s | 4.8s | reference images |
| G2 | #6, #7 | 31.6–39.1s | generate 8s, trim to 7.5s | reference images |

**Why it is split this way**

- Grouping: consecutive shots share a call where they fit, ≤10s per call, ≤4 shots; a long stretch is cut at a scene change first
- Inputs: the model also takes reference video, but key frames are used here: one key frame per shot fixes composition and look, swapped-in things get their own images
- Audio: the model can generate action sound effects and ambience along with the picture; the voice was recorded by a person: record it separately and mix it in rather than having the video model speak, so copy and timing stay editable

**Frames to make first (3)**

When swapping people or products, or switching to shot-by-shot image-to-video, prepare each shot's first frame as below:

| Shot | Role | How | Reference images | Save as |
|---|---|---|---|---|
| #4 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_004_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot004.png` |
| #6 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_006_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot006.png` |
| #7 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_007_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot007.png` |

- **#4 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Vertical 9:16. medium close-up, subject centred in frame, camera push-in
- **#6 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Vertical 9:16. medium close-up, subject centred in frame, camera push-in
- **#7 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Vertical 9:16. medium close-up, subject in the left of the frame, camera push-in

**G1 · shots #4 · 4.8s**

- reference images: source frames of shots #4 (subtitles erased)

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Vertical 9:16; night / low-light ambient, no dedicated fill, soft light, neutral tones, background clearly blurred.
[Shot 1] (no description: write one in the image review) (composition: <Picture 1>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

**G2 · shots #6, #7 · 7.5s**

- reference images: source frames of shots #6, #7 (subtitles erased)

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Vertical 9:16; night / low-light ambient, no dedicated fill, soft light, neutral tones, background clearly blurred.
[Shot 1] (no description: write one in the image review) (composition: <Picture 1>)
[Shot 2] At 00:01.100, the camera cuts to: (no description: write one in the image review) (composition: <Picture 2>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

**Prompt guides for MiniMax H3 / H3 Max**

- https://huggingface.co/MiniMaxAI/MiniMax-H3/raw/main/docs/VIDEO_PROMPT_WRITING_GUIDE_base_en.md
- https://huggingface.co/MiniMaxAI/MiniMax-H3/raw/main/docs/VIDEO_PROMPT_WRITING_GUIDE_ref_en.md
- https://platform.minimax.io/docs/api-reference/video-generation-v2-create
- https://docs.comfy.org/tutorials/video/minimax/minimax-h3-prompt-guide.md
- https://github.com/MiniMax-AI/MiniMax-H3/blob/main/skills/h3-prompt-writing/SKILL.md
- https://fuser.studio/articles/minimax-h3-prompt-guide
- https://fal.ai/learn/devs/minimax-h3-prompting-guide

### Shooting scenes

Shoot every shot of one scene before moving to the next; within a scene, shoot the wider sizes first and the close-ups last so the lighting is set only once. Leave about 1s of handle at both ends of every take.

**S1**: shots #1, #2 (10.73s on screen)
- Lighting: three-quarter key + fill (standard set-up), key light frame left, three-quarter front, neutral (about 5000K)
- Setup medium close-up · moving camera (gimbal / handheld pan) · push-in: shots #1, 4.0s on screen, shoot about 6.0s
- Setup close-up · moving camera (gimbal / handheld pan) · push-in: shots #2, 6.73s on screen, shoot about 8.7s

**S2**: shots #3 (13.13s on screen)
- Lighting: night / low-light ambient, no dedicated fill, key light frontal, cool (daylight / cool-white LED)
- Setup close-up · moving camera (gimbal / handheld pan) · push-in: shots #3, 13.13s on screen, shoot about 15.1s

**S3**: shots #5 (2.87s on screen)
- Lighting: soft frontal light (flat light), key light frontal, warm (about 3000–4000K)
- Setup medium shot · moving camera (gimbal / handheld pan) · push-in: shots #5, 2.87s on screen, shoot about 4.9s

### Real material in the picture (the original files are needed)

4 shots, 26.73s (68%) contain real material (screen recordings, screenshots, photos, embedded video); a model cannot stand in for them:

- **live footage (whether it is filmed at all, and own footage or a film / drama clip, confirm by looking)** (whole frame): shots #1–#3, #5, 26.7s in all
