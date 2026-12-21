# How this video was made: eQR3pgMiUF0.mp4

**How it was made**: Mixed production: live action or AI, to confirm 79% + 3D render 21%

- 0:45 · vertical 9:16 · 14 shots, 3.2s each on average
- Confidence 34%, based on: tool measurements
- ⚠️ **No image model has looked at the picture yet**: live action / AI / 3D / code render come from pixel statistics only and are often wrong across the board after platform transcoding. Turn on a VLM or have an agent review the shots before remaking from this report
- ⚠️ 16 points are uncertain, see “Open questions”

![storyboard](storyboard.jpg)

# Part one · Breakdown: how this video is built

## Production pipeline at a glance

| Stage | What this video uses | Remake approach |
|---|---|---|
| **Base picture** | live action 9 shots (79%), to confirm, 3D render 5 shots (21%); includes real material in 9 shots (79%) | filmed in 3 scenes; AI in 3 generations |
| **Packaging** | Possible SFX hits (unconfirmed signal candidates) on: cut ×3 | export `packaging/timeline.json` for timeline alignment |
| **Sound** | voice（human recording）, 11 sound effects | voice: record it yourself; effects: add from a library at the listed times |

## Content and structure

- The whole video's content was not analysed this time (needs AI image reading); subtitle text is under “Packaging layer”

- No narrative line this time (what each shot is doing in the story needs AI image reading); the “Picture” column of the shot list is a start

## Shot list

| # | Frame | Time | Picture | Camera | Made with |
|---|---|---|---|---|---|
| 1 | ![#1](shots/shot_001_first.jpg) | 0:00.0 · 1.9s | — | smooth move | 3D render |
| 2 | ![#2](shots/shot_002_first.jpg) | 0:01.9 · 0.5s | — | smooth move | 3D render |
| 3 | ![#3](shots/shot_003_first.jpg) | 0:02.5 · 2.1s | — | smooth move | live action |
| 4 | ![#4](shots/shot_004_first.jpg) | 0:04.6 · 0.4s | — | smooth move | live action |
| 5 | ![#5](shots/shot_005_first.jpg) | 0:05.0 · 5.4s | — | smooth move | live action |
| 6 | ![#6](shots/shot_006_first.jpg) | 0:10.5 · 3.4s | — | smooth move | live action |
| 7 | ![#7](shots/shot_007_first.jpg) | 0:13.9 · 2.6s | — | smooth move | live action |
| 8 | ![#8](shots/shot_008_first.jpg) | 0:16.5 · 2.5s | — | smooth move | live action |
| 9 | ![#9](shots/shot_009_first.jpg) | 0:18.9 · 5.2s | — | smooth move | live action |
| 10 | ![#10](shots/shot_010_first.jpg) | 0:24.1 · 2.9s | — | smooth move | 3D render |
| 11 | ![#11](shots/shot_011_first.jpg) | 0:27.0 · 10.2s | — | smooth move | live action |
| 12 | ![#12](shots/shot_012_first.jpg) | 0:37.2 · 3.7s | — | smooth move | live action |
| 13 | ![#13](shots/shot_013_first.jpg) | 0:40.8 · 2.8s | — | smooth move | 3D render |
| 14 | ![#14](shots/shot_014_first.jpg) | 0:43.6 · 1.4s | — | smooth move | 3D render |

## Cast, scenes and props

- No cast extracted this time (needs AI image reading); shots where the face detector saw a face (person or character): #12

## Camera and lighting

- Framing: shot size medium close-up 93%, medium shot 7%; subject is the in-focus region (no face; shot size is an estimate)
- Camera: moving camera (gimbal / handheld pan) 100%; typical move push-in
- Lighting: three-quarter key + fill (standard set-up). Key light frame left, three-quarter front, at subject height; lighting ratio about 1.4:1 (0.4 stops); soft light (wide lit-to-shadow ramp); colour temperature cool (daylight / cool-white LED); background clearly blurred (shallow depth of field / portrait mode)
- Grade: vivid, high saturation; high saturation, normal contrast, normal blacks, overall cool
- Format: handheld product shots (unboxing / selling / POV) (face as subject 0%, objects / hands as subject 100%, handheld 100%)

<details class="ref"><summary>Per-item measurements and image readings (6)</summary>

| Aspect | Item | Verdict | Sources |
|---|---|---|---|
| Framing | shot size | medium close-up | measured |
| Camera | camera support | moving camera (gimbal / handheld pan) | measured |
| Lighting | soft / hard | soft light (wide lit-to-shadow ramp) | measured |
| Lighting | colour temperature | cool (daylight / cool-white LED) | measured |
| Grade | colour grade | vivid, high saturation | measured |
| Format | video format | handheld product shots (unboxing / selling / POV) | measured |

- Note: lighting ratio, soft / hard, colour temperature and shot size are measured on the subject's pixels (the face when there is one, otherwise the in-focus region, which is an estimate); platform transcodes crush the shadows, so hardness and fill read conservative; camera angle, light source, catchlight and rim light follow the image readers. Where measurement and readers disagree, both are listed.

</details>

## Sound

**Voice**

- female-leaning
- Source: human recording
- Remake: record it yourself: phone or lavalier mic close to the mouth, in a quiet room; rewrite the lines from the script table

**Sound effects** (11)

| Time | Listen | Type | Description | On screen |
|---|---|---|---|---|
| 2.45s | [listen](sfx/sfx_01.wav) | whoosh | — | cut |
| 8.20s | [listen](sfx/sfx_02.wav) | whoosh | — | — |
| 12.48s | [listen](sfx/sfx_03.wav) | ding | — | — |
| 16.48s | [listen](sfx/sfx_04.wav) | ding | — | cut |
| 16.58s | [listen](sfx/sfx_05.wav) | whoosh | — | cut |
| 17.18s | [listen](sfx/sfx_06.wav) | whoosh | — | — |
| 26.30s | [listen](sfx/sfx_07.wav) | whoosh | — | — |
| 26.80s | [listen](sfx/sfx_08.wav) | whoosh | — | — |
| 34.04s | [listen](sfx/sfx_09.wav) | pop | — | cut |
| 35.26s | [listen](sfx/sfx_10.wav) | ding | — | — |
| 35.57s | [listen](sfx/sfx_11.wav) | pop | — | — |

- Remake: take a similar effect from your editor's library and place it at that time

<details class="ref"><summary>Sound measurements and evidence</summary>

![audio](audio.png)

- Loudness -17.6 dBFS, peak -2.1 dBFS
- sound runs across cuts, laid in post as one bed (background changes 7.0dB at cuts vs 6.2dB within shots)
- Voice on 71% of the duration, pitch about 208.0Hz
- Voice source: human recording (human recording 73%, TTS voice-over 20%, native dialogue from the AI video model 7%)
  - 79% of the picture leans live footage (not yet confirmed by an image reader): the voice is most likely location sound or a human voice-over
- Effects source: location sound (location sound 65%, added in post from an SFX library / editor 24%, generated with the picture by the video model (native audio) 12%)
  - The picture is mostly live footage: the ambience is most likely location sound
  - Cartoon SFX in 3D / animated videos are also often procedurally synthesised or added from a library (e.g. the capsule-cinema plush recipe synthesises them)

</details>

## Open questions

- The VLM did not run (No VLM; live action / AI / 3D are told apart from pixel statistics only, so confidence is limited. An agent that can see images: run rea-video review, look at each shot and merge with apply-review; otherwise configure a VLM: set GEMINI_API_KEY to use Gemini directly; for another multimodal model (GPT-4o, Doubao, Qwen-VL...), set REA_VLM_BASE_URL, REA_VLM_API_KEY and REA_VLM_MODEL. Then rerun with --vlm): live action / AI / 3D is decided by signal forensics alone; configure a multimodal model and rerun with --vlm, or have an agent review the frames
- Shot #1 (0.0–1.9s): 3D render at only 33% confidence, runner-up live action
- Shot #2 (1.9–2.5s): 3D render at only 44% confidence, runner-up live action
- Shot #3 (2.5–4.6s): Live action or AI, to confirm by an image model: no VLM or image-reading agent has looked at the frames yet, and frame rate, noise and device tags can all be changed by frame interpolation, re-encodes or a phone export
- Shot #4 (4.6–5.0s): Live action or AI, to confirm by an image model: no VLM or image-reading agent has looked at the frames yet, and frame rate, noise and device tags can all be changed by frame interpolation, re-encodes or a phone export
- Shot #5 (5.0–10.5s): Live action or AI, to confirm by an image model: no VLM or image-reading agent has looked at the frames yet, and frame rate, noise and device tags can all be changed by frame interpolation, re-encodes or a phone export
- Shot #6 (10.5–13.9s): Live action or AI, to confirm by an image model: no VLM or image-reading agent has looked at the frames yet, and frame rate, noise and device tags can all be changed by frame interpolation, re-encodes or a phone export
- Shot #7 (13.9–16.5s): Live action or AI, to confirm by an image model: no VLM or image-reading agent has looked at the frames yet, and frame rate, noise and device tags can all be changed by frame interpolation, re-encodes or a phone export
- Shot #8 (16.5–18.9s): Live action or AI, to confirm by an image model: no VLM or image-reading agent has looked at the frames yet, and frame rate, noise and device tags can all be changed by frame interpolation, re-encodes or a phone export
- Shot #9 (18.9–24.1s): Live action or AI, to confirm by an image model: no VLM or image-reading agent has looked at the frames yet, and frame rate, noise and device tags can all be changed by frame interpolation, re-encodes or a phone export
- Shot #10 (24.1–27.0s): 3D render at only 29% confidence, runner-up live action
- Shot #11 (27.0–37.2s): Live action or AI, to confirm by an image model: no VLM or image-reading agent has looked at the frames yet, and frame rate, noise and device tags can all be changed by frame interpolation, re-encodes or a phone export
- Shot #12 (37.2–40.8s): Live action or AI, to confirm by an image model: no VLM or image-reading agent has looked at the frames yet, and frame rate, noise and device tags can all be changed by frame interpolation, re-encodes or a phone export
- Shot #13 (40.8–43.6s): 3D render at only 39% confidence, runner-up live action
- Shot #14 (43.6–45.0s): 3D render at only 34% confidence, runner-up live action
- No AI listened to the soundtrack: real voice versus TTS is inferred from the waveform; the effects were picked off the mix where the sound jumps, so plosives and drum hits can be counted too. Play the stems and each effect under “Sound” to check

# Part two · Remake plan

Planned for **MiniMax H3 / H3 Max**: ≤15 s per call, several shots per call, takes reference video (3 clips, ≤15 s in all), ≤9 reference images, first / last frame, native sound. Name another model and the split, lengths and prompts are redone for it.

## Remake it yourself: do it in this order

Copy the method and the rhythm, not the pictures: keep what each part does and fill it with your own content and material.

This is a tabletop / unboxing / product. Do the steps in this order; the detail for each is in the matching subsection below.

1. **Write the content**: one picture of your own for each of the 14 shots in the shot list
2. **Shoot**: 3 scenes, shoot each scene in one go; phone held vertical, mostly medium close-up; light: three-quarter key + fill (standard set-up) — key from the front-side of the subject, fill light or bounce board on the other side lifting the shadows, key: LED + softbox from 45° high on one side of the desk; grade: vivid, high saturation (setups under “Shoot”)
3. **Fill in the prompts**: this run had no image reading, so the shot descriptions in the units are empty; have the agent read the shots first
4. **Generate**: 3 calls (10 s), several shots each. Each shot gets one source frame for composition (subtitles erased, in `remake/refs/`), the swapped-in people, animals and products get reference images, and the prompt lists the shots in order
5. **Adapt the prompts to your model**: each unit's draft is already laid out in MiniMax H3 / H3 Max's shot, tag and audio format; refine it against the model's prompt guide before generating, or have the agent rewrite it against the guide
6. **Voice**: the original is human recording; record it yourself or use TTS
7. **Edit**: follow the order and lengths in the shot list; the original has 14 shots at 3.2s each; 8 transitions under “Edit”
8. **Subtitles and styled text**: timing and style under “Packaging layer”
9. **Sound effects**: 11; place similar ones from a library at the times under “Sound”
10. **Put it together and compare**: hand the shots you made to the agent; it places them on the original timeline, keeps the original where yours are missing, and renders a side-by-side comparison with the original

### Shoot

Shoot every shot of one scene before moving to the next; within a scene, shoot the wider sizes first and the close-ups last so the lighting is set only once. Leave about 1s of handle at both ends of every take.

**S1**: shots #3 (2.13s on screen)
- Lighting: night / low-light ambient, no dedicated fill, key light frame right, three-quarter front, cool (daylight / cool-white LED)
- Setup medium close-up · moving camera (gimbal / handheld pan) · pull-out: shots #3, 2.13s on screen, shoot about 4.1s

**S2**: shots #4, #5, #7–#9 (16.13s on screen)
- Lighting: soft frontal light (flat light), key light frontal, warm (about 3000–4000K)
- Setup medium shot · moving camera (gimbal / handheld pan) · pull-out: shots #7, 2.6s on screen, shoot about 4.6s
- Setup medium close-up · moving camera (gimbal / handheld pan) · push-in: shots #4, #5, #8, #9, 13.53s on screen, shoot about 21.5s

**S3**: shots #6, #11, #12 (17.23s on screen)
- Lighting: soft frontal light (flat light), key light frontal, cool (daylight / cool-white LED)
- Setup medium close-up · moving camera (gimbal / handheld pan) · push-in: shots #6, #11, #12, 17.23s on screen, shoot about 23.2s

Gear (inferred from the measured light):
- key: LED + softbox from 45° high on one side of the desk
- white card / bounce board as fill on the other side
- optional: a rim light from behind for edge

### AI generation

**3 generations, 10 s in total**

> ⚠️ G1, G2, G3: the prompts are the tool's drafts, already in MiniMax H3 / H3 Max's layout. Check them against the model's conventions and good prompts for similar shots, then put the finals into `remake/prompts.json` and have the agent check the format.

- **How it is generated**: multi-shot from key frames

| Part | Shots | Time | Length | Prepare |
|---|---|---|---|---|
| G1 | #1, #2 | 0.0–2.5s | generate 4s, trim to 2.5s | reference images |
| G2 | #10 | 24.1–27.0s | generate 4s, trim to 2.9s | reference images |
| G3 | #13, #14 | 40.8–45.0s | generate 5s, trim to 4.2s | reference images |

<details class="ref"><summary>Why it is split this way</summary>

- Grouping: consecutive shots share a call where they fit, ≤10s per call, ≤4 shots; a long stretch is cut at a scene change first
- Inputs: the model also takes reference video, but key frames are used here: one key frame per shot fixes composition and look, swapped-in things get their own images
- Audio: the model can generate action sound effects and ambience along with the picture; the voice was recorded by a person: record it separately and mix it in rather than having the video model speak, so copy and timing stay editable

</details>

<details><summary>Frames to make first (5)</summary>

When swapping people or products, or switching to shot-by-shot image-to-video, prepare each shot's first frame as below:

| Shot | Role | How | Reference images | Save as |
|---|---|---|---|---|
| #1 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_001_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot001.png` |
| #2 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_002_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot002.png` |
| #10 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_010_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot010.png` |
| #13 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_013_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot013.png` |
| #14 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_014_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot014.png` |

- **#1 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Vertical 9:16. medium close-up, subject centred in frame, camera push-in
- **#2 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Vertical 9:16. medium close-up, subject in the left of the frame, camera pull-out
- **#10 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Vertical 9:16. medium close-up, subject in the right of the frame, camera push-in
- **#13 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Vertical 9:16. medium close-up, subject centred in frame, camera push-in
- **#14 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Vertical 9:16. medium close-up, subject centred in frame, camera pull-out

</details>

<details><summary>G1 · shots #1, #2 · 2.5s</summary>

- reference images: source frames of shots #1, #2 (subtitles erased)

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Vertical 9:16; soft frontal light, cool tones, background clearly blurred.
[Shot 1] (no description: write one in the image review) (composition: <Picture 1>)
[Shot 2] At 00:01.933, the camera cuts to: (no description: write one in the image review) (composition: <Picture 2>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

</details>

<details><summary>G2 · shots #10 · 2.9s</summary>

- reference images: source frames of shots #10 (subtitles erased)

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Vertical 9:16; soft frontal light, cool tones, background clearly blurred.
[Shot 1] (no description: write one in the image review) (composition: <Picture 1>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

</details>

<details><summary>G3 · shots #13, #14 · 4.2s</summary>

- reference images: source frames of shots #13, #14 (subtitles erased)

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Vertical 9:16; soft frontal light, cool tones, background clearly blurred.
[Shot 1] (no description: write one in the image review) (composition: <Picture 1>)
[Shot 2] At 00:02.800, the camera cuts to: (no description: write one in the image review) (composition: <Picture 2>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

</details>

<details><summary>Prompt guides for MiniMax H3 / H3 Max</summary>

- https://huggingface.co/MiniMaxAI/MiniMax-H3/raw/main/docs/VIDEO_PROMPT_WRITING_GUIDE_base_en.md
- https://huggingface.co/MiniMaxAI/MiniMax-H3/raw/main/docs/VIDEO_PROMPT_WRITING_GUIDE_ref_en.md
- https://platform.minimax.io/docs/api-reference/video-generation-v2-create
- https://docs.comfy.org/tutorials/video/minimax/minimax-h3-prompt-guide.md
- https://github.com/MiniMax-AI/MiniMax-H3/blob/main/skills/h3-prompt-writing/SKILL.md
- https://fuser.studio/articles/minimax-h3-prompt-guide
- https://fal.ai/learn/devs/minimax-h3-prompting-guide

</details>

### Edit

- Cut in the order and lengths of the shot list
- Rhythm: 17.3 cuts per minute, 3.94s average live-action shot; 4 camera set-up(s) / location(s); 0 jump cut(s) and 0 punch-in(s) within the same set-up; inserts (screenshots / screen recordings / cards / stock) take 21%; 14% of cuts land in pauses of the speech; transitions cut×5, dissolve×7, zoom transition×1

**Transitions**

| Time | Into shot | Transition |
|---|---|---|
| 1.9–2.1s | #2 | dissolve, 0.2s |
| 13.8–14.0s | #7 | dissolve, 0.2s |
| 15.0–17.9s | #8 | zoom transition, 2.9s |
| 18.9–19.0s | #9 | dissolve, a few frames |
| 24.0–24.2s | #10 | dissolve, 0.2s |
| 37.0–37.2s | #12 | dissolve, 0.2s |
| 40.8–40.9s | #13 | dissolve, 0.1s |
| 43.5–43.7s | #14 | dissolve, 0.2s |

## Appendix

### Shot by shot

Each shot has two parts: what is visible on screen, and how the tools infer it was made (with the basis); remake prompts last. Folded by default.

<details class="ref"><summary>#1 00:00.000–00:01.933 · 3D render</summary>

![shot_001](shots/shot_001.jpg)

**Visible on screen** (check against the frames)
- Framing / light: medium close-up; centred; camera push-in; key light frontal (from the camera side; both sides of the subject about equally bright); soft light (almost no lit / shadow edge); cool tone

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: 3D render 33%, live action 26%, AI-generated video 24% (deterministic)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - The whole file is native 30fps and photographic shots carry no 24fps-source duplicate frames (100% of the duration): common in straight-from-phone footage, but generators can output 30fps and frame interpolation leaves no duplicates, so this is weak evidence
  - Platform transcode (YouTube) has compressed the sensor noise away, but the file and this shot are native 30fps with no 24fps-source duplicate frames: a slight lean to phone footage (generators can output 30fps too, and frame interpolation leaves no duplicates)

- Remake: 3D render: a video model gives an approximation (see the generation units); for precise multiple angles, model in 3D and render in Blender

</details>

<details class="ref"><summary>#2 00:01.933–00:02.467 · 3D render</summary>

![shot_002](shots/shot_002.jpg)

**Visible on screen** (check against the frames)
- Framing / light: medium close-up; left of centre; camera pull-out; key light frontal (from the camera side; both sides of the subject about equally bright); soft light (wide lit-to-shadow ramp); cool tone

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: 3D render 44%, live action 18%, AI-generated video 16% (deterministic)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - The whole file is native 30fps and photographic shots carry no 24fps-source duplicate frames (100% of the duration): common in straight-from-phone footage, but generators can output 30fps and frame interpolation leaves no duplicates, so this is weak evidence
  - Platform transcode (YouTube) has compressed the sensor noise away, but the file and this shot are native 30fps with no 24fps-source duplicate frames: a slight lean to phone footage (generators can output 30fps too, and frame interpolation leaves no duplicates)

- Remake: 3D render: a video model gives an approximation (see the generation units); for precise multiple angles, model in 3D and render in Blender

</details>

<details class="ref"><summary>#3 00:02.467–00:04.600 · live action; brings in real material (live footage (whether it is filmed at all, and own footage or a film / drama clip, confirm by looking))</summary>

![shot_003](shots/shot_003.jpg)

**Visible on screen** (check against the frames)
- Camera / lighting: medium close-up; moving camera (gimbal / handheld pan); night / low-light ambient, no dedicated fill; key light frame right, three-quarter front; lighting ratio about 2.1:1 (1.1 stops); soft light (wide lit-to-shadow ramp)

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: live action 33%, AI-generated video 31%, 3D render 23% (deterministic)
- ⚠️ To confirm: Live action or AI, to confirm by an image model: no VLM or image-reading agent has looked at the frames yet, and frame rate, noise and device tags can all be changed by frame interpolation, re-encodes or a phone export
- Material: the user's real material (whether it is filmed at all, and own footage or a film / drama clip, confirm by looking): live footage (whether it is filmed at all, and own footage or a film / drama clip, confirm by looking)
- Basis (tool measurements, not necessarily visible to the eye):
  - Photographic texture: noise σ=0.15, 400 colours, 20% flat blocks
  - The whole file is native 30fps and photographic shots carry no 24fps-source duplicate frames (100% of the duration): common in straight-from-phone footage, but generators can output 30fps and frame interpolation leaves no duplicates, so this is weak evidence
  - Platform transcode (YouTube) has compressed the sensor noise away, but the file and this shot are native 30fps with no 24fps-source duplicate frames: a slight lean to phone footage (generators can output 30fps too, and frame interpolation leaves no duplicates)

- Remake: Source is live action: reshoot per the shooting plan (shot size / camera setup / lighting); it can also be remade with AI instead; real material the user must supply: live footage (whether it is filmed at all, and own footage or a film / drama clip, confirm by looking) (whole frame)

</details>

<details class="ref"><summary>#4 00:04.600–00:05.033 · live action + code / editor overlays (static graphics); brings in real material (live footage (whether it is filmed at all, and own footage or a film / drama clip, confirm by looking))</summary>

![shot_004](shots/shot_004.jpg)

**Visible on screen** (check against the frames)
- Camera / lighting: medium close-up; moving camera (gimbal / handheld pan); soft frontal light (flat light); key light frontal (from the camera side; both sides of the subject about equally bright); lighting ratio about 1.1:1 (0.1 stops); soft light (almost no lit / shadow edge)

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: live action 40%, AI-generated video 37%, 3D render 12% (deterministic)
- ⚠️ To confirm: Live action or AI, to confirm by an image model: no VLM or image-reading agent has looked at the frames yet, and frame rate, noise and device tags can all be changed by frame interpolation, re-encodes or a phone export
- Material: the user's real material (whether it is filmed at all, and own footage or a film / drama clip, confirm by looking): live footage (whether it is filmed at all, and own footage or a film / drama clip, confirm by looking)
- Basis (tool measurements, not necessarily visible to the eye):
  - Photographic texture: noise σ=0.18, 188 colours, 9% flat blocks
  - The whole file is native 30fps and photographic shots carry no 24fps-source duplicate frames (100% of the duration): common in straight-from-phone footage, but generators can output 30fps and frame interpolation leaves no duplicates, so this is weak evidence
  - Platform transcode (YouTube) has compressed the sensor noise away, but the file and this shot are native 30fps with no 24fps-source duplicate frames: a slight lean to phone footage (generators can output 30fps too, and frame interpolation leaves no duplicates)

- Remake: Source is live action: reshoot per the shooting plan (shot size / camera setup / lighting); it can also be remade with AI instead; real material the user must supply: live footage (whether it is filmed at all, and own footage or a film / drama clip, confirm by looking) (whole frame)

</details>

<details class="ref"><summary>#5 00:05.033–00:10.467 · live action; brings in real material (live footage (whether it is filmed at all, and own footage or a film / drama clip, confirm by looking))</summary>

![shot_005](shots/shot_005.jpg)

**Visible on screen** (check against the frames)
- Camera / lighting: medium close-up; moving camera (gimbal / handheld pan); soft frontal light (flat light); key light frontal (from the camera side; both sides of the subject about equally bright); lighting ratio about 1.3:1 (0.4 stops); hard light (sharp shadow edge)

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: live action 42%, AI-generated video 39%, 3D render 8% (deterministic)
- ⚠️ To confirm: Live action or AI, to confirm by an image model: no VLM or image-reading agent has looked at the frames yet, and frame rate, noise and device tags can all be changed by frame interpolation, re-encodes or a phone export
- Material: the user's real material (whether it is filmed at all, and own footage or a film / drama clip, confirm by looking): live footage (whether it is filmed at all, and own footage or a film / drama clip, confirm by looking)
- Basis (tool measurements, not necessarily visible to the eye):
  - Photographic texture: noise σ=0.22, 257 colours, 11% flat blocks
  - The whole file is native 30fps and photographic shots carry no 24fps-source duplicate frames (100% of the duration): common in straight-from-phone footage, but generators can output 30fps and frame interpolation leaves no duplicates, so this is weak evidence
  - Platform transcode (YouTube) has compressed the sensor noise away, but the file and this shot are native 30fps with no 24fps-source duplicate frames: a slight lean to phone footage (generators can output 30fps too, and frame interpolation leaves no duplicates)

- Remake: Source is live action: reshoot per the shooting plan (shot size / camera setup / lighting); it can also be remade with AI instead; real material the user must supply: live footage (whether it is filmed at all, and own footage or a film / drama clip, confirm by looking) (whole frame)

</details>

<details class="ref"><summary>#6 00:10.467–00:13.867 · live action; brings in real material (live footage (whether it is filmed at all, and own footage or a film / drama clip, confirm by looking))</summary>

![shot_006](shots/shot_006.jpg)

**Visible on screen** (check against the frames)
- Camera / lighting: medium close-up; moving camera (gimbal / handheld pan); soft frontal light (flat light); key light frontal (from the camera side; both sides of the subject about equally bright); lighting ratio about 1.3:1 (0.4 stops); soft light (wide lit-to-shadow ramp)

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: live action 34%, AI-generated video 32%, 3D render 22% (deterministic)
- ⚠️ To confirm: Live action or AI, to confirm by an image model: no VLM or image-reading agent has looked at the frames yet, and frame rate, noise and device tags can all be changed by frame interpolation, re-encodes or a phone export
- Material: the user's real material (whether it is filmed at all, and own footage or a film / drama clip, confirm by looking): live footage (whether it is filmed at all, and own footage or a film / drama clip, confirm by looking)
- Basis (tool measurements, not necessarily visible to the eye):
  - Photographic texture: noise σ=0.19, 408 colours, 15% flat blocks
  - The whole file is native 30fps and photographic shots carry no 24fps-source duplicate frames (100% of the duration): common in straight-from-phone footage, but generators can output 30fps and frame interpolation leaves no duplicates, so this is weak evidence
  - Platform transcode (YouTube) has compressed the sensor noise away, but the file and this shot are native 30fps with no 24fps-source duplicate frames: a slight lean to phone footage (generators can output 30fps too, and frame interpolation leaves no duplicates)

- Remake: Source is live action: reshoot per the shooting plan (shot size / camera setup / lighting); it can also be remade with AI instead; real material the user must supply: live footage (whether it is filmed at all, and own footage or a film / drama clip, confirm by looking) (whole frame)

</details>

<details class="ref"><summary>#7 00:13.867–00:16.467 · live action; brings in real material (live footage (whether it is filmed at all, and own footage or a film / drama clip, confirm by looking))</summary>

![shot_007](shots/shot_007.jpg)

**Visible on screen** (check against the frames)
- Camera / lighting: medium shot; moving camera (gimbal / handheld pan); night / low-light ambient, no dedicated fill; key light frame left, three-quarter front; lighting ratio about 1.4:1 (0.4 stops); soft light (wide lit-to-shadow ramp)

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: live action 36%, AI-generated video 34%, 3D render 18% (deterministic)
- ⚠️ To confirm: Live action or AI, to confirm by an image model: no VLM or image-reading agent has looked at the frames yet, and frame rate, noise and device tags can all be changed by frame interpolation, re-encodes or a phone export
- Material: the user's real material (whether it is filmed at all, and own footage or a film / drama clip, confirm by looking): live footage (whether it is filmed at all, and own footage or a film / drama clip, confirm by looking)
- Basis (tool measurements, not necessarily visible to the eye):
  - Photographic texture: noise σ=0.19, 248 colours, 16% flat blocks
  - The whole file is native 30fps and photographic shots carry no 24fps-source duplicate frames (100% of the duration): common in straight-from-phone footage, but generators can output 30fps and frame interpolation leaves no duplicates, so this is weak evidence
  - Platform transcode (YouTube) has compressed the sensor noise away, but the file and this shot are native 30fps with no 24fps-source duplicate frames: a slight lean to phone footage (generators can output 30fps too, and frame interpolation leaves no duplicates)

- Remake: Source is live action: reshoot per the shooting plan (shot size / camera setup / lighting); it can also be remade with AI instead; real material the user must supply: live footage (whether it is filmed at all, and own footage or a film / drama clip, confirm by looking) (whole frame)

</details>

<details class="ref"><summary>#8 00:16.467–00:18.933 · live action; brings in real material (live footage (whether it is filmed at all, and own footage or a film / drama clip, confirm by looking))</summary>

![shot_008](shots/shot_008.jpg)

**Visible on screen** (check against the frames)
- Camera / lighting: medium close-up; moving camera (gimbal / handheld pan); soft frontal light (flat light); key light frontal (from the camera side; both sides of the subject about equally bright); lighting ratio about 1.1:1 (0.1 stops); soft light (almost no lit / shadow edge)

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: live action 40%, AI-generated video 37%, 3D render 12% (deterministic)
- ⚠️ To confirm: Live action or AI, to confirm by an image model: no VLM or image-reading agent has looked at the frames yet, and frame rate, noise and device tags can all be changed by frame interpolation, re-encodes or a phone export
- Material: the user's real material (whether it is filmed at all, and own footage or a film / drama clip, confirm by looking): live footage (whether it is filmed at all, and own footage or a film / drama clip, confirm by looking)
- Basis (tool measurements, not necessarily visible to the eye):
  - Photographic texture: noise σ=0.24, 300 colours, 12% flat blocks
  - The whole file is native 30fps and photographic shots carry no 24fps-source duplicate frames (100% of the duration): common in straight-from-phone footage, but generators can output 30fps and frame interpolation leaves no duplicates, so this is weak evidence
  - Platform transcode (YouTube) has compressed the sensor noise away, but the file and this shot are native 30fps with no 24fps-source duplicate frames: a slight lean to phone footage (generators can output 30fps too, and frame interpolation leaves no duplicates)

- Remake: Source is live action: reshoot per the shooting plan (shot size / camera setup / lighting); it can also be remade with AI instead; real material the user must supply: live footage (whether it is filmed at all, and own footage or a film / drama clip, confirm by looking) (whole frame)

</details>

<details class="ref"><summary>#9 00:18.933–00:24.133 · live action; brings in real material (live footage (whether it is filmed at all, and own footage or a film / drama clip, confirm by looking))</summary>

![shot_009](shots/shot_009.jpg)

**Visible on screen** (check against the frames)
- Camera / lighting: medium close-up; moving camera (gimbal / handheld pan); soft frontal light (flat light); key light frontal (from the camera side; both sides of the subject about equally bright); lighting ratio about 1.2:1 (0.3 stops); soft light (almost no lit / shadow edge)

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: live action 30%, AI-generated video 28%, 3D render 26% (deterministic)
- ⚠️ To confirm: Live action or AI, to confirm by an image model: no VLM or image-reading agent has looked at the frames yet, and frame rate, noise and device tags can all be changed by frame interpolation, re-encodes or a phone export
- Material: the user's real material (whether it is filmed at all, and own footage or a film / drama clip, confirm by looking): live footage (whether it is filmed at all, and own footage or a film / drama clip, confirm by looking)
- Basis (tool measurements, not necessarily visible to the eye):
  - Photographic texture: noise σ=0.20, 344 colours, 14% flat blocks
  - The whole file is native 30fps and photographic shots carry no 24fps-source duplicate frames (100% of the duration): common in straight-from-phone footage, but generators can output 30fps and frame interpolation leaves no duplicates, so this is weak evidence
  - Platform transcode (YouTube) has compressed the sensor noise away, but the file and this shot are native 30fps with no 24fps-source duplicate frames: a slight lean to phone footage (generators can output 30fps too, and frame interpolation leaves no duplicates)

- Remake: Source is live action: reshoot per the shooting plan (shot size / camera setup / lighting); it can also be remade with AI instead; real material the user must supply: live footage (whether it is filmed at all, and own footage or a film / drama clip, confirm by looking) (whole frame)

</details>

<details class="ref"><summary>#10 00:24.133–00:27.000 · 3D render</summary>

![shot_010](shots/shot_010.jpg)

**Visible on screen** (check against the frames)
- Framing / light: medium close-up; right of centre; camera push-in; key light frontal (from the camera side; both sides of the subject about equally bright); soft light (wide lit-to-shadow ramp); warm tone

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: 3D render 29%, live action 28%, AI-generated video 26% (deterministic)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - Photographic texture: noise σ=0.18, 272 colours, 16% flat blocks
  - The whole file is native 30fps and photographic shots carry no 24fps-source duplicate frames (100% of the duration): common in straight-from-phone footage, but generators can output 30fps and frame interpolation leaves no duplicates, so this is weak evidence
  - Platform transcode (YouTube) has compressed the sensor noise away, but the file and this shot are native 30fps with no 24fps-source duplicate frames: a slight lean to phone footage (generators can output 30fps too, and frame interpolation leaves no duplicates)

- Remake: 3D render: a video model gives an approximation (see the generation units); for precise multiple angles, model in 3D and render in Blender

</details>

<details class="ref"><summary>#11 00:27.000–00:37.167 · live action; brings in real material (live footage (whether it is filmed at all, and own footage or a film / drama clip, confirm by looking))</summary>

![shot_011](shots/shot_011.jpg)

**Visible on screen** (check against the frames)
- Camera / lighting: medium close-up; moving camera (gimbal / handheld pan); three-quarter key + fill (standard set-up); key light frame left, three-quarter front; lighting ratio about 1.5:1 (0.6 stops); soft light (wide lit-to-shadow ramp)
- Motion beats within the shot: 33.60s, 34.13s

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: live action 28%, 3D render 28%, AI-generated video 26% (deterministic)
- ⚠️ To confirm: Live action or AI, to confirm by an image model: no VLM or image-reading agent has looked at the frames yet, and frame rate, noise and device tags can all be changed by frame interpolation, re-encodes or a phone export
- Material: the user's real material (whether it is filmed at all, and own footage or a film / drama clip, confirm by looking): live footage (whether it is filmed at all, and own footage or a film / drama clip, confirm by looking)
- Basis (tool measurements, not necessarily visible to the eye):
  - Photographic texture: noise σ=0.15, 219 colours, 15% flat blocks
  - The whole file is native 30fps and photographic shots carry no 24fps-source duplicate frames (100% of the duration): common in straight-from-phone footage, but generators can output 30fps and frame interpolation leaves no duplicates, so this is weak evidence
  - Platform transcode (YouTube) has compressed the sensor noise away, but the file and this shot are native 30fps with no 24fps-source duplicate frames: a slight lean to phone footage (generators can output 30fps too, and frame interpolation leaves no duplicates)

- Remake: Source is live action: reshoot per the shooting plan (shot size / camera setup / lighting); it can also be remade with AI instead; real material the user must supply: live footage (whether it is filmed at all, and own footage or a film / drama clip, confirm by looking) (whole frame)

</details>

<details class="ref"><summary>#12 00:37.167–00:40.833 · live action; brings in real material (live footage (whether it is filmed at all, and own footage or a film / drama clip, confirm by looking))</summary>

![shot_012](shots/shot_012.jpg)

**Visible on screen** (check against the frames)
- Camera / lighting: medium close-up; moving camera (gimbal / handheld pan); coloured ambient light (RGB lights / neon); key light frame left, three-quarter front; lighting ratio about 1.7:1 (0.8 stops); soft light (wide lit-to-shadow ramp)

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: live action 31%, AI-generated video 29%, 3D render 27% (deterministic)
- ⚠️ To confirm: Live action or AI, to confirm by an image model: no VLM or image-reading agent has looked at the frames yet, and frame rate, noise and device tags can all be changed by frame interpolation, re-encodes or a phone export
- Material: the user's real material (whether it is filmed at all, and own footage or a film / drama clip, confirm by looking): live footage (whether it is filmed at all, and own footage or a film / drama clip, confirm by looking)
- Basis (tool measurements, not necessarily visible to the eye):
  - Photographic texture: noise σ=0.17, 397 colours, 17% flat blocks
  - The whole file is native 30fps and photographic shots carry no 24fps-source duplicate frames (100% of the duration): common in straight-from-phone footage, but generators can output 30fps and frame interpolation leaves no duplicates, so this is weak evidence
  - Platform transcode (YouTube) has compressed the sensor noise away, but the file and this shot are native 30fps with no 24fps-source duplicate frames: a slight lean to phone footage (generators can output 30fps too, and frame interpolation leaves no duplicates)

- Remake: Source is live action: reshoot per the shooting plan (shot size / camera setup / lighting); it can also be remade with AI instead; real material the user must supply: live footage (whether it is filmed at all, and own footage or a film / drama clip, confirm by looking) (whole frame)

</details>

<details class="ref"><summary>#13 00:40.833–00:43.633 · 3D render</summary>

![shot_013](shots/shot_013.jpg)

**Visible on screen** (check against the frames)
- Framing / light: medium close-up; centred; camera push-in; key light frontal (from the camera side; both sides of the subject about equally bright); soft light (almost no lit / shadow edge); cool tone

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: 3D render 39%, live action 21%, AI-generated video 20% (deterministic)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - The whole file is native 30fps and photographic shots carry no 24fps-source duplicate frames (100% of the duration): common in straight-from-phone footage, but generators can output 30fps and frame interpolation leaves no duplicates, so this is weak evidence
  - Platform transcode (YouTube) has compressed the sensor noise away, but the file and this shot are native 30fps with no 24fps-source duplicate frames: a slight lean to phone footage (generators can output 30fps too, and frame interpolation leaves no duplicates)

- Remake: 3D render: a video model gives an approximation (see the generation units); for precise multiple angles, model in 3D and render in Blender

</details>

<details class="ref"><summary>#14 00:43.633–00:45.033 · 3D render + code / editor overlays (static graphics)</summary>

![shot_014](shots/shot_014.jpg)

**Visible on screen** (check against the frames)
- Framing / light: medium close-up; centred; camera pull-out; key light frame left, three-quarter front; hard light (sharp shadow edge); cool tone

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: 3D render 34%, live action 25%, AI-generated video 23% (deterministic)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - The whole file is native 30fps and photographic shots carry no 24fps-source duplicate frames (100% of the duration): common in straight-from-phone footage, but generators can output 30fps and frame interpolation leaves no duplicates, so this is weak evidence
  - Platform transcode (YouTube) has compressed the sensor noise away, but the file and this shot are native 30fps with no 24fps-source duplicate frames: a slight lean to phone footage (generators can output 30fps too, and frame interpolation leaves no duplicates)

- Remake: 3D render: a video model gives an approximation (see the generation units); for precise multiple angles, model in 3D and render in Blender

</details>

### Metadata clues

- Encoder: `Lavf63.16.100`
- platform: YouTube

### Notes

- Deterministic forensics is reliable on motion, whole-frame pan/zoom, rendered texture and 24→30 fps conversion; telling live action from AI from 3D needs image reading (a VLM or an AI assistant's review), and a look at the frames yourself.
- Platform transcoding usually strips metadata; missing metadata proves nothing.
- The full data is in `breakdown.json`; the package for models starts at `VIDEO.md`.

---

Made with [REA-VIDEO](https://github.com/JuneYaooo/rea-video) · https://github.com/JuneYaooo/rea-video
