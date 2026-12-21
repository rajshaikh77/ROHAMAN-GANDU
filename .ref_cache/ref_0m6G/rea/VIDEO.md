---
videomd: 1
name: video
description: '“video”. Made with (inferred): 3D render 100%'
source:
  file: video.mp4
  sha256: f809ff38422529199156abb1be2599569583e05b62a41bf4373d34c1259fb19f
  duration: 60.5
  size: 608x1080
  fps: 30.0
  aspect: '9:16'
shots: 20
lang: en
made_mix:
  cg_3d: 1.0
confidence: 0.398
readers:
- tools
open_questions: 21
generator:
  name: rea-video
  version: 0.1.0
---

# video.mp4

**Verdict** (inferred): 3D render 100%; audio: voice + 13 possible sound effects (unconfirmed signal candidates)
**Made with** (inferred, by duration): 3D render 100%
**Remake**: 20 3D render shots → 7 generation units, 7 MiniMax H3 / H3 Max calls

## Next steps

- No VLM ran: if you can see images, review first: `rea-video review <this dir>` → fill `review_answers.json` → `rea-video apply-review <this dir>`
- Remake: Capsule Cinema does the generation, assembly and checks. `rea-video remake <this dir>` hands over to it, does what can be done automatically and keeps the original elsewhere; `remake/status.md` says per shot what is left. Add incoming clips to `remake/mine.json` and run it again
- AI shots: prompts are in the generation units of `video/remake.md`; for automatic generation use Capsule Cinema: `scripts/remake_reference.py prepare <this dir>`, then `run <jobs.json> --dry-run` (paid: ask the user first)

## Open questions

- The VLM did not run (No VLM; live action / AI / 3D are told apart from pixel statistics only, so confidence is limited. An agent that can see images: run rea-vi…
- Shot #1 (0.0–1.3s): 3D render at only 37% confidence, runner-up AI-generated video
- Shot #2 (1.3–2.1s): 3D render at only 48% confidence, runner-up code / template render
- Shot #3 (2.1–9.5s): 3D render at only 37% confidence, runner-up AI-generated video
- Shot #4 (9.5–13.8s): 3D render at only 40% confidence, runner-up AI-generated video
- Shot #5 (13.8–16.1s): 3D render at only 48% confidence, runner-up code / template render
- Shot #6 (16.1–17.5s): 3D render at only 47% confidence, runner-up AI-generated video
- Shot #7 (17.5–19.2s): 3D render at only 56% confidence, runner-up code / template render
- 13 more, see the `flag` lines in `video/timeline.md`

## Map

Read this page first; for detail, open only the file you need. Each line is `path | ~tokens | what is in it · when to read it`; paths are relative to this directory.

```videomd-map
video/timeline.md | 1188 | Timeline: one line per shot · what a stretch says, which shots need review, how a shot was made
video/content.md | 75 | Content and structure · what it says, the narrative line, structure, the script
video/cast.md | 49 | Cast, scenes and props · reference images for characters, first-frame prompts
video/sound.md | 494 | Sound · voice, music, sound effects, beats and sources
video/rhythm.md | 923 | Rhythm and key frames · when cuts and transitions happen, shot lengths, the change curve, key frames of each shot
video/remake.md | 4234 | Remake plan · generation units, shoots, code builds, real material to collect, acting and emotion
video/shots/*.md | 444 | Per-shot detail, tokens per file on average · checking one shot: what is seen, the inference and its basis, prompts, frames
breakdown.json | 52875 | Full raw data · for programs; a model rarely needs it
shots/ | - | contact sheet, first and last frame of each shot · checking by eye
storyboard.jpg | - | storyboard of the whole video · the whole video at a glance
stems/ | - | voice, music and effects stems · listening, remaking the sound
sfx/ | - | a clip of each sound effect · finding matching effects
audio.png | - | waveform and beat chart · seeing the rhythm
```

## How to read

- One shot per line: `#<n> start-end (s) | key value | …`. A key ending in `~` is the tools' inference; keys without it are visible on screen or measured directly.
- `story` job in the story and the point · `seen` what is on screen · `act` acting (emotion, strength, face) · `camera` camera move · `overlay` overlays · `made~` how it was made (inferred) · `material~` where the material came from (inferred) · `remake` remake route · `flag` needs a second look
- Full detail for a shot is in `video/shots/<n>.md` (e.g. `video/shots/07.md`).
- What is “seen” can be checked against the frames; what is “inferred” is the tools' and image readers' judgement, with the basis in each shot file. When they disagree, trust the frames.
